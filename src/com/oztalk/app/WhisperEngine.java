package com.oztalk.app;

import android.content.Context;
import org.json.JSONObject;
import java.io.File;
import java.io.InputStream;
import java.io.RandomAccessFile;

/**
 * 高级评分引擎：sherpa-onnx + OpenAI Whisper base.en（int8，约 160MB，手机上离线运行）。
 * 在 5000 条中国人读英语的真实录音（speechocean762）上，和原来的 Vosk 小模型合用时，
 * 打分和老师人工评分的相关度最高。模型第一次使用前在 App 里下载（可断点续传）。
 */
public class WhisperEngine {
    private static final String REPO = "csukuangfj/sherpa-onnx-whisper-base.en";
    private static final String[] MIRRORS = { "https://huggingface.co/", "https://hf-mirror.com/" };
    private static final String[] FILES = { "base.en-tokens.txt", "base.en-encoder.int8.onnx", "base.en-decoder.int8.onnx" };
    private static final long[] SIZES = { 835554L, 29120534L, 130669978L };
    private static final long TOTAL = 835554L + 29120534L + 130669978L;

    private final Context ctx;
    private final OfflineAsr.Sink sink;
    private volatile String state = "idle"; // idle | missing | downloading | dlerror | loading | ready | error
    private volatile String error = "";
    private volatile int progress = 0;
    private long rec = 0;
    private static boolean libsOk = false;

    /** 闪退保护：进入原生代码（加载模型、识别）前记下阶段，正常返回后清掉。
     *  如果 App 在原生代码里崩了，下次启动会看到残留的阶段，就自动停用高级引擎，保证 App 能正常打开。 */
    private final String crashedIn;
    private android.content.SharedPreferences guard() { return ctx.getSharedPreferences("whguard", Context.MODE_PRIVATE); }
    private void mark(String phase) { try { guard().edit().putString("phase", phase).commit(); } catch (Throwable ignored) {} }

    public WhisperEngine(Context ctx, OfflineAsr.Sink sink) {
        this.ctx = ctx; this.sink = sink;
        String p = "";
        try { p = guard().getString("phase", ""); if (p.length() > 0) guard().edit().putString("phase", "").putInt("crashes", guard().getInt("crashes", 0) + 1).commit(); } catch (Throwable ignored) {}
        crashedIn = p;
    }
    public String crashedIn() { return crashedIn; }

    private File dir() { return new File(ctx.getFilesDir(), "whisper"); }
    private boolean installed() {
        for (int i = 0; i < FILES.length; i++) { File f = new File(dir(), FILES[i]); if (!f.exists() || f.length() != SIZES[i]) return false; }
        return true;
    }
    public boolean ready() { return "ready".equals(state) && rec != 0; }

    public String info() {
        try {
            JSONObject o = new JSONObject();
            o.put("state", state); o.put("progress", progress); o.put("error", error); o.put("mb", TOTAL / 1048576);
            return o.toString();
        } catch (Exception e) { return "{}"; }
    }

    private void emit(String type, String extra) { sink.emit("whisper", "{\"type\":\"" + type + "\"" + (extra == null ? "" : "," + extra) + "}"); }

    private static synchronized void loadLibs(Context ctx) {
        if (libsOk) return;
        String dir = ctx.getApplicationInfo().nativeLibraryDir;
        String[] libs = { "onnxruntime", "sherpa-onnx-c-api", "sherpajni" };
        for (String l : libs) {
            try { System.loadLibrary(l); } catch (UnsatisfiedLinkError e) { System.load(dir + "/lib" + l + ".so"); }
        }
        libsOk = true;
    }

    /** 已下载就加载；没下载就标记 missing，等用户点“下载”。 */
    public String state() { return state; }

    public synchronized void prepare() { prepare(false); }
    /** force=true：用户在页面上点了“重试”，即使上次闪退过也再试一次。 */
    public synchronized void prepare(boolean force) {
        if ("ready".equals(state) || "loading".equals(state) || "downloading".equals(state)) return;
        if (!installed()) { state = "missing"; return; }
        if (!force && crashedIn.length() > 0) {
            state = "error";
            error = "上次" + ("decode".equals(crashedIn) ? "用高级引擎评分" : "启动高级引擎") + "时 App 闪退了，已自动停用，现在只用基础引擎打分。可以点“重试”再试一次。";
            return;
        }
        state = "loading"; error = "";
        new Thread(null, new Runnable() { @Override public void run() { load(); } }, "whisper-load", 32L << 20).start();
    }

    private void load() {
        try {
            loadLibs(ctx);
            File d = dir();
            int threads = Math.max(2, Math.min(4, Runtime.getRuntime().availableProcessors() / 2));
            mark("load");
            long r = SherpaNative.whisperNew(new File(d, FILES[1]).getAbsolutePath(), new File(d, FILES[2]).getAbsolutePath(), new File(d, FILES[0]).getAbsolutePath(), threads);
            if (r == 0) throw new java.io.IOException("whisper create failed");
            // 预热一次（第一次推理较慢）
            SherpaNative.decode(r, new float[16000], 16000);
            mark("");
            rec = r; state = "ready";
            emit("ready", null);
        } catch (Throwable t) {
            mark("");
            state = "error"; error = OfflineAsr.describe(t);
            emit("error", "\"code\":" + JSONObject.quote(error));
        }
    }

    /** 下载模型（约 160MB），两个下载源依次尝试，断点续传。 */
    public synchronized void download() {
        if ("ready".equals(state) || "loading".equals(state) || "downloading".equals(state)) return;
        state = "downloading"; error = ""; progress = 0;
        new Thread(new Runnable() { @Override public void run() {
            String last = "";
            for (int m = 0; m < MIRRORS.length; m++) {
                try {
                    dir().mkdirs();
                    long done = 0;
                    for (int i = 0; i < FILES.length; i++) {
                        File f = new File(dir(), FILES[i]);
                        if (f.exists() && f.length() == SIZES[i]) { done += SIZES[i]; continue; }
                        fetch(MIRRORS[m] + REPO + "/resolve/main/" + FILES[i], f, SIZES[i], done);
                        done += SIZES[i];
                    }
                    if (!installed()) throw new java.io.IOException("size mismatch");
                    progress = 100; emit("progress", "\"p\":100");
                    state = "loading"; load();
                    return;
                } catch (Throwable t) { last = String.valueOf(t.getMessage()); }
            }
            state = "dlerror"; error = last;
            emit("dlerror", "\"code\":" + JSONObject.quote(last));
        }}, "whisper-dl").start();
    }

    private void fetch(String url, File out, long size, long before) throws Exception {
        File part = new File(out.getPath() + ".part");
        long have = part.exists() ? part.length() : 0;
        if (have > size) { part.delete(); have = 0; }
        java.net.HttpURLConnection c = null;
        for (int hop = 0; hop < 6; hop++) {
            c = (java.net.HttpURLConnection) new java.net.URL(url).openConnection();
            c.setConnectTimeout(15000); c.setReadTimeout(30000);
            c.setInstanceFollowRedirects(false);
            c.setRequestProperty("User-Agent", "OzTalk/2.1");
            if (have > 0) c.setRequestProperty("Range", "bytes=" + have + "-");
            int code = c.getResponseCode();
            if (code >= 300 && code < 400 && c.getHeaderField("Location") != null) { url = new java.net.URL(new java.net.URL(url), c.getHeaderField("Location")).toString(); c.disconnect(); continue; }
            if (code == 200) { have = 0; }
            else if (code != 206) throw new java.io.IOException("HTTP " + code);
            break;
        }
        if (String.valueOf(c.getContentType()).contains("text/html")) throw new java.io.IOException("html");
        InputStream in = c.getInputStream();
        RandomAccessFile o = new RandomAccessFile(part, "rw");
        o.setLength(have); o.seek(have);
        byte[] b = new byte[131072]; int n; long got = have; int lastP = -1;
        while ((n = in.read(b)) > 0) {
            o.write(b, 0, n); got += n;
            int p = (int) ((before + got) * 100 / TOTAL);
            if (p != lastP) { lastP = p; progress = Math.min(99, p); emit("progress", "\"p\":" + progress); }
        }
        o.close(); in.close(); c.disconnect();
        if (got != size) throw new java.io.IOException("incomplete " + got + "/" + size);
        if (out.exists()) out.delete();
        if (!part.renameTo(out)) throw new java.io.IOException("rename");
    }

    /** 识别整段录音（16kHz 单声道 16 位 PCM）。去掉 Whisper 在杂音上编出来的 [..]、(..)。 */
    public String transcribe(byte[] pcm, int len) {
        if (!ready()) return null;
        int n = Math.min(len / 2, 16000 * 28); // Whisper 一次最多 30 秒，超出的部分不送进去
        float[] f = new float[n + 4800];
        for (int i = 0; i < n; i++) f[i] = (short) ((pcm[2 * i] & 0xff) | (pcm[2 * i + 1] << 8)) / 32768f;
        String t;
        synchronized (this) { mark("decode"); try { t = SherpaNative.decode(rec, f, f.length); } finally { mark(""); } }
        if (t == null) return null;
        return t.replaceAll("\\[[^\\]]*\\]|\\([^)]*\\)|\\*[^*]*\\*", " ").replaceAll("\\s+", " ").trim();
    }
}
