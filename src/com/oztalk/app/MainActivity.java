package com.oztalk.app;

import android.Manifest;
import android.app.Activity;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.content.res.Configuration;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.media.MediaRecorder;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity {

    private static final int REQ_MIC = 101;

    private WebView web;
    private final Handler ui = new Handler(Looper.getMainLooper());

    // TTS
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private String ttsLang = "";
    private String ttsEngine = "";
    private String ttsVoice = "";
    private String ttsError = "";

    // Speech recognition
    private SpeechRecognizer recognizer;
    private OfflineAsr offline;
    private WhisperEngine whisper;
    private boolean listening = false;

    // Recording
    private MediaRecorder recorder;
    private MediaPlayer player;
    private File recFile;
    private boolean recording = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        web.setBackgroundColor(Color.WHITE);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.addJavascriptInterface(new Bridge(), "NativeBridge");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if ("file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
                return true;
            }
        });
        setContentView(web);
        offline = new OfflineAsr(this, new OfflineAsr.Sink() { @Override public void emit(String t, String j) { MainActivity.this.emit(t, j); } });
        offline.prepare();
        whisper = new WhisperEngine(this, new OfflineAsr.Sink() { @Override public void emit(String t, String j) { MainActivity.this.emit(t, j); } });
        offline.whisper = whisper;
        // 高级引擎晚几秒再加载：先让基础引擎和页面起来，不和它们同时抢资源
        ui.postDelayed(new Runnable() { int tries = 0; @Override public void run() {
            if (offline != null && "loading".equals(offline.state()) && tries++ < 20) { ui.postDelayed(this, 1000); return; }
            if (whisper != null) whisper.prepare();
        } }, 4000);
        recordLastExit();
        // Java 层没接住的异常：先记下来（下次打开显示在出错记录里），再交给系统
        final Thread.UncaughtExceptionHandler prev = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler(new Thread.UncaughtExceptionHandler() {
            @Override public void uncaughtException(Thread t, Throwable e) {
                try { getSharedPreferences("exit", MODE_PRIVATE).edit().putString("java", t.getName() + ": " + OfflineAsr.describe(e)).commit(); } catch (Throwable ignored) {}
                if (prev != null) prev.uncaughtException(t, e);
            }
        });
        web.loadUrl("file:///android_asset/www/index.html");
        watchNetwork();
        ui.postDelayed(new Runnable() { @Override public void run() { autoFetch(); } }, 2500);
        initTts();
    }

    // ---------------------------------------------------------------- TTS
    private boolean hasPackage(String pkg) {
        try { getPackageManager().getPackageInfo(pkg, 0); return true; } catch (Exception e) { return false; }
    }

    private void initTts() {
        ttsReady = false;
        TextToSpeech.OnInitListener l = new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status != TextToSpeech.SUCCESS) {
                    ttsError = "init_failed";
                    emit("tts", "{\"ready\":false,\"error\":\"init_failed\"}");
                    return;
                }
                configureTts();
            }
        };
        try {
            if (hasPackage("com.google.android.tts")) {
                tts = new TextToSpeech(this, l, "com.google.android.tts");
            } else {
                tts = new TextToSpeech(this, l);
            }
        } catch (Exception e) {
            ttsError = "no_engine";
        }
    }

    private void configureTts() {
        try {
            ttsEngine = tts.getDefaultEngine();
            Locale[] prefs = new Locale[]{ new Locale("en", "AU"), new Locale("en", "GB"), new Locale("en", "NZ"), Locale.US, Locale.ENGLISH };
            String chosen = "";
            for (Locale loc : prefs) {
                int r = tts.isLanguageAvailable(loc);
                if (r >= TextToSpeech.LANG_AVAILABLE) {
                    int set = tts.setLanguage(loc);
                    if (set >= TextToSpeech.LANG_AVAILABLE) { chosen = loc.toString(); break; }
                }
            }
            // Prefer an offline en-AU voice when the engine exposes voices
            try {
                Set<Voice> vs = tts.getVoices();
                Voice best = null;
                if (vs != null) {
                    for (Voice v : vs) {
                        Locale vl = v.getLocale();
                        if (vl == null) continue;
                        if (!"en".equals(vl.getLanguage())) continue;
                        if (!"AU".equals(vl.getCountry())) continue;
                        Set<String> f = v.getFeatures();
                        if (f != null && f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                        if (best == null) best = v;
                        else if (best.isNetworkConnectionRequired() && !v.isNetworkConnectionRequired()) best = v;
                        else if (v.getQuality() > best.getQuality() && v.isNetworkConnectionRequired() == best.isNetworkConnectionRequired()) best = v;
                    }
                }
                if (best != null) {
                    tts.setVoice(best);
                    ttsVoice = best.getName();
                    chosen = "en_AU";
                }
            } catch (Exception ignored) {}
            ttsLang = chosen;
            ttsReady = chosen.length() > 0;
            if (!ttsReady) ttsError = "no_english";
            tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { emit("ttsStart", JSONObject.quote(id)); }
                @Override public void onDone(String id) { emit("ttsDone", JSONObject.quote(id)); }
                @Override public void onError(String id) { emit("ttsDone", JSONObject.quote(id)); }
            });
        } catch (Exception e) {
            ttsError = "config_failed";
        }
        emit("tts", ttsInfo());
    }

    private String ttsInfo() {
        try {
            JSONObject o = new JSONObject();
            o.put("ready", ttsReady);
            o.put("lang", ttsLang);
            o.put("engine", ttsEngine == null ? "" : ttsEngine);
            o.put("voice", ttsVoice);
            o.put("error", ttsError);
            o.put("googleTts", hasPackage("com.google.android.tts"));
            return o.toString();
        } catch (Exception e) { return "{}"; }
    }

    // ---------------------------------------------------------------- JS events
    private void emit(final String type, final String jsonPayload) {
        ui.post(new Runnable() {
            @Override public void run() {
                if (web == null) return;
                String js = "window.__native && window.__native(" + JSONObject.quote(type) + "," + jsonPayload + ")";
                web.evaluateJavascript(js, null);
            }
        });
    }

    // ---------------------------------------------------------------- Speech recognition
    private boolean micGranted() {
        return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    private ComponentName findGoogleRecognizer() {
        try {
            List<ResolveInfo> list = getPackageManager().queryIntentServices(new Intent("android.speech.RecognitionService"), 0);
            if (list == null) return null;
            for (ResolveInfo ri : list) {
                if (ri.serviceInfo != null && ri.serviceInfo.packageName != null && ri.serviceInfo.packageName.startsWith("com.google.android")) {
                    return new ComponentName(ri.serviceInfo.packageName, ri.serviceInfo.name);
                }
            }
        } catch (Exception ignored) {}
        return null;
    }

    private JSONArray recognizerServices() {
        JSONArray a = new JSONArray();
        try {
            List<ResolveInfo> list = getPackageManager().queryIntentServices(new Intent("android.speech.RecognitionService"), 0);
            if (list != null) for (ResolveInfo ri : list) if (ri.serviceInfo != null) a.put(ri.serviceInfo.packageName);
        } catch (Exception ignored) {}
        return a;
    }

    private void startListening(final String lang) {
        if (!micGranted()) { emit("speech", "{\"type\":\"error\",\"code\":\"permission\"}"); return; }
        if (!SpeechRecognizer.isRecognitionAvailable(this)) { emit("speech", "{\"type\":\"error\",\"code\":\"unavailable\"}"); return; }
        try {
            if (recognizer != null) { recognizer.destroy(); recognizer = null; }
            ComponentName g = findGoogleRecognizer();
            recognizer = g != null ? SpeechRecognizer.createSpeechRecognizer(this, g) : SpeechRecognizer.createSpeechRecognizer(this);
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle b) { emit("speech", "{\"type\":\"ready\"}"); }
                @Override public void onBeginningOfSpeech() { emit("speech", "{\"type\":\"begin\"}"); }
                @Override public void onRmsChanged(float v) { }
                @Override public void onBufferReceived(byte[] b) { }
                @Override public void onEndOfSpeech() { emit("speech", "{\"type\":\"end\"}"); }
                @Override public void onError(int error) {
                    listening = false;
                    String code;
                    switch (error) {
                        case SpeechRecognizer.ERROR_NO_MATCH: code = "nomatch"; break;
                        case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: code = "timeout"; break;
                        case SpeechRecognizer.ERROR_NETWORK:
                        case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: code = "network"; break;
                        case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: code = "permission"; break;
                        case SpeechRecognizer.ERROR_RECOGNIZER_BUSY: code = "busy"; break;
                        case SpeechRecognizer.ERROR_AUDIO: code = "audio"; break;
                        case 12: /* ERROR_LANGUAGE_NOT_SUPPORTED */
                        case 13: /* ERROR_LANGUAGE_UNAVAILABLE */ code = "language"; break;
                        default: code = "error" + error;
                    }
                    emit("speech", "{\"type\":\"error\",\"code\":\"" + code + "\"}");
                }
                @Override public void onResults(Bundle b) {
                    listening = false;
                    emit("speech", "{\"type\":\"result\",\"texts\":" + texts(b) + "}");
                }
                @Override public void onPartialResults(Bundle b) {
                    emit("speech", "{\"type\":\"partial\",\"texts\":" + texts(b) + "}");
                }
                @Override public void onEvent(int t, Bundle b) { }
            });
            Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang);
            i.putExtra("android.speech.extra.EXTRA_ADDITIONAL_LANGUAGES", new String[]{"en-GB", "en-US"});
            i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
            i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
            i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
            i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1500L);
            listening = true;
            recognizer.startListening(i);
        } catch (Exception e) {
            listening = false;
            emit("speech", "{\"type\":\"error\",\"code\":\"unavailable\"}");
        }
    }

    private String texts(Bundle b) {
        JSONArray a = new JSONArray();
        if (b != null) {
            ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
            if (r != null) for (String t : r) a.put(t);
        }
        return a.toString();
    }

    private void stopListening() {
        try { if (recognizer != null) recognizer.stopListening(); } catch (Exception ignored) {}
    }

    private void cancelListening() {
        try { if (recognizer != null) recognizer.cancel(); } catch (Exception ignored) {}
        listening = false;
    }

    // ---------------------------------------------------------------- Recorder
    private void startRecording() {
        if (!micGranted()) { emit("rec", "{\"type\":\"error\",\"code\":\"permission\"}"); return; }
        stopPlayback();
        try {
            if (recorder != null) { try { recorder.release(); } catch (Exception ignored) {} }
            recFile = new File(getCacheDir(), "my_voice.m4a");
            recorder = new MediaRecorder();
            recorder.setAudioSource(MediaRecorder.AudioSource.MIC);
            recorder.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
            recorder.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
            recorder.setAudioSamplingRate(44100);
            recorder.setAudioEncodingBitRate(96000);
            recorder.setMaxDuration(20000);
            recorder.setOutputFile(recFile.getAbsolutePath());
            recorder.setOnInfoListener(new MediaRecorder.OnInfoListener() {
                @Override public void onInfo(MediaRecorder mr, int what, int extra) {
                    if (what == MediaRecorder.MEDIA_RECORDER_INFO_MAX_DURATION_REACHED) stopRecording();
                }
            });
            recorder.prepare();
            recorder.start();
            recording = true;
            emit("rec", "{\"type\":\"started\"}");
        } catch (Exception e) {
            recording = false;
            emit("rec", "{\"type\":\"error\",\"code\":\"audio\"}");
        }
    }

    private void stopRecording() {
        if (!recording || recorder == null) return;
        recording = false;
        boolean ok = true;
        try { recorder.stop(); } catch (Exception e) { ok = false; }
        try { recorder.release(); } catch (Exception ignored) {}
        recorder = null;
        emit("rec", ok ? "{\"type\":\"stopped\"}" : "{\"type\":\"error\",\"code\":\"tooshort\"}");
    }

    private void playRecording() {
        File wf = offline != null ? offline.wavFile : null;
        if (wf != null && wf.exists() && wf.length() > 44 && (recFile == null || !recFile.exists() || wf.lastModified() > recFile.lastModified())) recFile = wf;
        if (recFile == null || !recFile.exists()) { emit("rec", "{\"type\":\"error\",\"code\":\"nofile\"}"); return; }
        stopPlayback();
        try {
            player = new MediaPlayer();
            player.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
            player.setDataSource(recFile.getAbsolutePath());
            player.setOnCompletionListener(new MediaPlayer.OnCompletionListener() {
                @Override public void onCompletion(MediaPlayer mp) { emit("rec", "{\"type\":\"playdone\"}"); stopPlayback(); }
            });
            player.prepare();
            player.start();
            emit("rec", "{\"type\":\"playing\"}");
        } catch (Exception e) {
            emit("rec", "{\"type\":\"error\",\"code\":\"play\"}");
        }
    }

    private void stopPlayback() {
        if (player != null) {
            try { player.stop(); } catch (Exception ignored) {}
            try { player.release(); } catch (Exception ignored) {}
            player = null;
        }
    }

    // ---------------------------------------------------------------- Permission
    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_MIC) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            boolean canAsk = shouldShowRequestPermissionRationale(Manifest.permission.RECORD_AUDIO);
            emit("perm", "{\"granted\":" + granted + ",\"canAskAgain\":" + canAsk + "}");
        }
    }

    // ---------------------------------------------------------------- Lifecycle
    @Override
    public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("(window.App && window.App.onBack) ? String(window.App.onBack()) : 'false'", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) {
                if (v == null || !v.contains("true")) {
                    moveTaskToBack(true);
                }
            }
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
        cancelListening();
        if (offline != null) offline.cancel();
        stopRecording();
        stopPlayback();
        emit("pause", "{}");
    }

    @Override
    protected void onResume() {
        super.onResume();
        emit("resume", "{\"mic\":" + micGranted() + "}");
        // User may have installed a TTS voice in settings meanwhile
        if (tts != null && !ttsReady) configureTts();
        autoFetch();
    }

    // ---------------------------------------------------------------- 评分模型自动下载
    // 连着 Wi‑Fi（不计流量的网络）时自动下载评分模型和高级评分引擎；用流量时要用户同意过才下载。
    // 断了会续传；网络一恢复就接着下。
    private ConnectivityManager cm() { return (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE); }
    private boolean online() {
        try { Network n = cm().getActiveNetwork(); NetworkCapabilities c = n == null ? null : cm().getNetworkCapabilities(n);
            return c != null && c.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET); } catch (Throwable t) { return false; }
    }
    private boolean unmetered() {
        try { Network n = cm().getActiveNetwork(); NetworkCapabilities c = n == null ? null : cm().getNetworkCapabilities(n);
            return c != null && c.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) && c.hasCapability(NetworkCapabilities.NET_CAPABILITY_NOT_METERED); } catch (Throwable t) { return false; }
    }
    /** 系统记录的上次退出原因（闪退、无响应等），存下来给页面显示在“出错记录”里。 */
    private void recordLastExit() {
        if (Build.VERSION.SDK_INT < 30) return;
        try {
            android.app.ActivityManager am = (android.app.ActivityManager) getSystemService(ACTIVITY_SERVICE);
            java.util.List<android.app.ApplicationExitInfo> l = am.getHistoricalProcessExitReasons(getPackageName(), 0, 1);
            if (l == null || l.isEmpty()) return;
            android.app.ApplicationExitInfo x = l.get(0);
            android.content.SharedPreferences sp = getSharedPreferences("exit", MODE_PRIVATE);
            if (x.getTimestamp() <= sp.getLong("seen", 0)) return;
            int r = x.getReason();
            String msg = "";
            if (r == android.app.ApplicationExitInfo.REASON_CRASH || r == android.app.ApplicationExitInfo.REASON_CRASH_NATIVE || r == android.app.ApplicationExitInfo.REASON_ANR || r == android.app.ApplicationExitInfo.REASON_LOW_MEMORY || r == android.app.ApplicationExitInfo.REASON_INITIALIZATION_FAILURE) {
                String w = whisper != null ? whisper.crashedIn() : "";
                msg = "上次退出：" + (r == 4 ? "原生代码闪退" : r == 2 ? "Java 闪退" : r == 6 ? "无响应" : r == 3 ? "内存不足" : "原因 " + r) + (w.length() > 0 ? "（当时在高级引擎 " + w + "）" : "") + " · " + String.valueOf(x.getDescription()) + " · pss " + (x.getPss() / 1024) + "MB";
            }
            sp.edit().putLong("seen", x.getTimestamp()).putString("msg", msg).apply();
        } catch (Throwable ignored) {}
    }

    private boolean meteredOk() { return getSharedPreferences("dl", MODE_PRIVATE).getBoolean("metered", false); }
    private static boolean needs(String s) { return "missing".equals(s) || "dlerror".equals(s); }
    private void autoFetch() {
        try {
            if (!online() || !(unmetered() || meteredOk())) return;
            if (offline != null && needs(offline.state())) offline.download();
            if (whisper != null && needs(whisper.state())) whisper.download();
        } catch (Throwable ignored) {}
    }
    private void watchNetwork() {
        try {
            cm().registerDefaultNetworkCallback(new ConnectivityManager.NetworkCallback() {
                @Override public void onCapabilitiesChanged(Network n, NetworkCapabilities c) {
                    ui.postDelayed(new Runnable() { @Override public void run() { autoFetch(); } }, 1500);
                }
            });
        } catch (Throwable ignored) {}
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        emit("theme", "{\"dark\":" + isSystemDark() + "}");
    }

    private boolean isSystemDark() {
        return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    @Override
    protected void onDestroy() {
        try { if (tts != null) { tts.stop(); tts.shutdown(); } } catch (Exception ignored) {}
        try { if (recognizer != null) recognizer.destroy(); } catch (Exception ignored) {}
        stopRecording();
        stopPlayback();
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }

    // ---------------------------------------------------------------- Bridge
    class Bridge {
        @JavascriptInterface public String ttsInfo() { return MainActivity.this.ttsInfo(); }

        @JavascriptInterface public void setReminder(final int h, final int m) {
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                ui.post(new Runnable() { @Override public void run() { requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 102); } });
            }
            Reminder.set(MainActivity.this, h, m);
        }
        @JavascriptInterface public void cancelReminder() { Reminder.cancel(MainActivity.this); }

        @JavascriptInterface public void speak(final String text, final float rate, final String id) {
            ui.post(new Runnable() { @Override public void run() {
                if (tts == null || !ttsReady) { emit("ttsDone", JSONObject.quote(id)); return; }
                try {
                    tts.setSpeechRate(Math.max(0.4f, Math.min(1.6f, rate)));
                    Bundle p = new Bundle();
                    tts.speak(text, TextToSpeech.QUEUE_FLUSH, p, id);
                } catch (Exception e) { emit("ttsDone", JSONObject.quote(id)); }
            }});
        }

        @JavascriptInterface public void stopSpeak() {
            ui.post(new Runnable() { @Override public void run() { try { if (tts != null) tts.stop(); } catch (Exception ignored) {} }});
        }

        @JavascriptInterface public void reinitTts() {
            ui.post(new Runnable() { @Override public void run() {
                try { if (tts != null) tts.shutdown(); } catch (Exception ignored) {}
                initTts();
            }});
        }

        @JavascriptInterface public String speechInfo() {
            try {
                JSONObject o = new JSONObject();
                o.put("available", SpeechRecognizer.isRecognitionAvailable(MainActivity.this));
                o.put("services", recognizerServices());
                o.put("mic", micGranted());
                return o.toString();
            } catch (Exception e) { return "{}"; }
        }

        @JavascriptInterface public String offlineInfo() { return offline == null ? "{\"state\":\"loading\"}" : offline.info(); }
        @JavascriptInterface public String offlineDiag() { return offline == null ? "{}" : offline.diag(); }
        @JavascriptInterface public String whisperInfo() { return whisper == null ? "{\"state\":\"idle\"}" : whisper.info(); }
        @JavascriptInterface public void whisperDownload() { if (whisper != null) whisper.download(); }
        @JavascriptInterface public void whisperPrepare() { if (whisper != null) whisper.prepare(true); }
        @JavascriptInterface public String lastExit() { android.content.SharedPreferences sp = getSharedPreferences("exit", MODE_PRIVATE); String s = sp.getString("msg", ""), j = sp.getString("java", ""); sp.edit().putString("msg", "").putString("java", "").apply(); return s + (j.length() > 0 ? (s.length() > 0 ? " | " : "") + "Java: " + j : ""); }
        @JavascriptInterface public String netInfo() { return "{\"online\":" + online() + ",\"wifi\":" + unmetered() + ",\"metered\":" + meteredOk() + "}"; }
        @JavascriptInterface public void allowMetered() { getSharedPreferences("dl", MODE_PRIVATE).edit().putBoolean("metered", true).apply(); ui.post(new Runnable() { @Override public void run() { autoFetch(); } }); }
        @JavascriptInterface public void offlinePrepare() { if (offline != null) offline.prepare(); }
        @JavascriptInterface public void offlineDownload() { if (offline != null) offline.download(); }
        @JavascriptInterface public void offlineStart(final String grammar) {
            ui.post(new Runnable() { @Override public void run() {
                try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
                if (!MainActivity.this.micGranted()) { emit("speech", "{\"type\":\"error\",\"code\":\"permission\"}"); return; }
                offline.start(grammar);
            }});
        }
        @JavascriptInterface public void offlineStop() { if (offline != null) offline.stop(); }
        @JavascriptInterface public void offlineCancel() { if (offline != null) offline.cancel(); }

        @JavascriptInterface public boolean micGranted() { return MainActivity.this.micGranted(); }

        @JavascriptInterface public void requestMic() {
            ui.post(new Runnable() { @Override public void run() {
                if (MainActivity.this.micGranted()) { emit("perm", "{\"granted\":true,\"canAskAgain\":true}"); return; }
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
            }});
        }

        @JavascriptInterface public void startListen(final String lang) {
            ui.post(new Runnable() { @Override public void run() {
                try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
                startListening(lang == null || lang.isEmpty() ? "en-AU" : lang);
            }});
        }

        @JavascriptInterface public void stopListen() {
            ui.post(new Runnable() { @Override public void run() { stopListening(); }});
        }

        @JavascriptInterface public void cancelListen() {
            ui.post(new Runnable() { @Override public void run() { cancelListening(); }});
        }

        @JavascriptInterface public void startRec() {
            ui.post(new Runnable() { @Override public void run() {
                try { if (tts != null) tts.stop(); } catch (Exception ignored) {}
                startRecording();
            }});
        }

        @JavascriptInterface public void stopRec() {
            ui.post(new Runnable() { @Override public void run() { stopRecording(); }});
        }

        @JavascriptInterface public void playRec() {
            ui.post(new Runnable() { @Override public void run() { playRecording(); }});
        }

        @JavascriptInterface public void stopPlay() {
            ui.post(new Runnable() { @Override public void run() { stopPlayback(); }});
        }

        @JavascriptInterface public void haptic(final String kind) {
            ui.post(new Runnable() { @Override public void run() {
                if (web == null) return;
                int c = HapticFeedbackConstants.VIRTUAL_KEY;
                if ("long".equals(kind)) c = HapticFeedbackConstants.LONG_PRESS;
                web.performHapticFeedback(c);
            }});
        }

        @JavascriptInterface public boolean systemDark() { return isSystemDark(); }

        @JavascriptInterface public void setBars(final String color, final boolean lightIcons) {
            ui.post(new Runnable() { @Override public void run() {
                try {
                    int c = Color.parseColor(color);
                    Window w = getWindow();
                    w.setStatusBarColor(c);
                    w.setNavigationBarColor(c);
                    View d = w.getDecorView();
                    int f = d.getSystemUiVisibility();
                    if (lightIcons) {
                        f |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                        if (Build.VERSION.SDK_INT >= 26) f |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                    } else {
                        f &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                        if (Build.VERSION.SDK_INT >= 26) f &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                    }
                    d.setSystemUiVisibility(f);
                    if (web != null) web.setBackgroundColor(c);
                } catch (Exception ignored) {}
            }});
        }

        @JavascriptInterface public void openTtsSettings() {
            ui.post(new Runnable() { @Override public void run() {
                try { startActivity(new Intent("com.android.settings.TTS_SETTINGS").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
                catch (Exception e) {
                    try { startActivity(new Intent(Settings.ACTION_SETTINGS)); } catch (Exception ignored) {}
                }
            }});
        }

        @JavascriptInterface public void openAppSettings() {
            ui.post(new Runnable() { @Override public void run() {
                try {
                    Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getPackageName(), null));
                    startActivity(i);
                } catch (Exception ignored) {}
            }});
        }

        @JavascriptInterface public String appInfo() {
            try {
                JSONObject o = new JSONObject();
                o.put("version", getPackageManager().getPackageInfo(getPackageName(), 0).versionName);
                o.put("sdk", Build.VERSION.SDK_INT);
                o.put("model", Build.MODEL);
                o.put("brand", Build.BRAND);
                return o.toString();
            } catch (Exception e) { return "{}"; }
        }

        @JavascriptInterface public void exitApp() {
            ui.post(new Runnable() { @Override public void run() { moveTaskToBack(true); }});
        }
    }
}
