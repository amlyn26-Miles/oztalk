package com.oztalk.app;

import android.content.Context;
import android.content.res.AssetManager;
import android.media.AudioFormat;
import android.media.AudioRecord;
import android.media.MediaRecorder;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.RandomAccessFile;

/**
 * 离线英语语音识别（Vosk，完全在手机本地运行，不需要谷歌服务和网络）。
 * 用于跟读和角色扮演的自动评分：返回识别文本和每个词的置信度。
 */
public class OfflineAsr {
    public interface Sink { void emit(String type, String json); }

    private static final String MODEL_ASSET = "vosk-model";
    private static final String MODEL_VERSION = "small-en-us-0.15";
    private static final int RATE = 16000;

    private final Context ctx;
    private final Sink sink;
    private volatile String state = "idle"; // idle | loading | ready | error
    private volatile String error = "";
    private long model = 0;
    private volatile boolean running = false;
    /** 每次录音一个会话：取消旧会话不会把新会话的标志位清掉（以前共用标志位，旧线程可能停不下来）。 */
    private static final class Sess { volatile boolean stop, cancel; }
    private volatile Sess cur = null;
    public WhisperEngine whisper;
    private Thread worker;
    public File wavFile;

    public OfflineAsr(Context ctx, Sink sink) { this.ctx = ctx; this.sink = sink; }

    public String info() {
        try {
            JSONObject o = new JSONObject();
            o.put("state", state);
            o.put("progress", progress);
            o.put("error", error);
            o.put("running", running);
            return o.toString();
        } catch (Exception e) { return "{}"; }
    }

    /** 首次使用时把模型从安装包复制到本地并加载（后台线程，约几秒）。 */
    private static final String[] SOURCES = {
        "https://raw.githubusercontent.com/ccoreilly/vosk-browser/gh-pages/models/vosk-model-small-en-us-0.15.tar.gz",
        "https://ghfast.top/https://raw.githubusercontent.com/ccoreilly/vosk-browser/gh-pages/models/vosk-model-small-en-us-0.15.tar.gz",
        "https://gh-proxy.com/https://raw.githubusercontent.com/ccoreilly/vosk-browser/gh-pages/models/vosk-model-small-en-us-0.15.tar.gz",
        "https://ccoreilly.github.io/vosk-browser/models/vosk-model-small-en-us-0.15.tar.gz",
        "https://alphacephei.com/vosk/models/vosk-model-small-en-us-0.15.zip"
    };
    private volatile int progress = 0;

    private File modelDir() { return new File(ctx.getFilesDir(), "vosk"); }
    private boolean installed() {
        File dir = modelDir();
        return MODEL_VERSION.equals(readSmall(new File(dir, ".version"))) && new File(dir, "am/final.mdl").exists();
    }
    private boolean bundled() {
        try { String[] l = ctx.getAssets().list(MODEL_ASSET); return l != null && l.length > 0; } catch (Exception e) { return false; }
    }

    /** 加载模型：安装包里带了就复制出来；精简版需要先下载（state=missing）。 */
    public String state() { return state; }

    public synchronized void prepare() {
        if ("ready".equals(state) || "loading".equals(state) || "downloading".equals(state)) return;
        if (!installed() && !bundled()) { state = "missing"; return; }
        state = "loading"; error = "";
        // 模型加载（Kaldi）用较大的线程栈，避免部分机型栈不够导致失败
        new Thread(null, new Runnable() { @Override public void run() { load(); } }, "vosk-load", 32L << 20).start();
    }

    private static boolean libsLoaded = false;
    /** 先用系统方式加载本地库，失败时从 APK 的 lib 目录按绝对路径再试一次。 */
    private void loadLibs() {
        if (libsLoaded) return;
        String dir = ctx.getApplicationInfo().nativeLibraryDir;
        for (String n : new String[] { "vosk", "voskjni" }) {
            try { System.loadLibrary(n); }
            catch (Throwable t) { System.load(new File(dir, "lib" + n + ".so").getAbsolutePath()); }
        }
        libsLoaded = true;
    }

    static String describe(Throwable t) {
        // 先写最深层的根本原因（带调用栈），再写外层
        java.util.ArrayList<Throwable> chain = new java.util.ArrayList<Throwable>();
        for (Throwable x = t; x != null && chain.size() < 10; x = x.getCause()) { chain.add(x); if (x.getCause() == x) break; }
        StringBuilder b = new StringBuilder();
        Throwable root = chain.get(chain.size() - 1);
        b.append("ROOT ").append(root.getClass().getName()).append(": ").append(String.valueOf(root.getMessage()));
        StackTraceElement[] st = root.getStackTrace();
        for (int i = 0; st != null && i < st.length && i < 10; i++)
            b.append(" | ").append(st[i].getClassName().replaceAll(".*\\.", "")).append(".").append(st[i].getMethodName()).append(":").append(st[i].getLineNumber());
        for (int k = chain.size() - 2; k >= 0; k--) {
            Throwable x = chain.get(k);
            b.append(" <<< ").append(x.getClass().getSimpleName()).append(": ").append(String.valueOf(x.getMessage()));
        }
        return b.length() > 1500 ? b.substring(0, 1500) : b.toString();
    }

    /** 诊断信息：失败时显示在 App 里，方便定位真机问题。 */
    public String diag() {
        try {
            JSONObject o = new JSONObject();
            o.put("state", state); o.put("error", error);
            o.put("abi", android.os.Build.SUPPORTED_ABIS.length > 0 ? android.os.Build.SUPPORTED_ABIS[0] : "");
            o.put("sdk", android.os.Build.VERSION.SDK_INT);
            String dir = ctx.getApplicationInfo().nativeLibraryDir;
            String[] l = new File(dir).list();
            o.put("libs", l == null ? "none" : java.util.Arrays.toString(l));
            o.put("model", installed() ? "installed" : (bundled() ? "bundled" : "missing"));
            o.put("free", ctx.getFilesDir().getUsableSpace() / 1048576L);
            return o.toString();
        } catch (Throwable e) { return "{}"; }
    }

    private void load() {
        try {
            File dir = modelDir();
            if (!installed()) {
                deleteRec(dir);
                copyAssetDir(ctx.getAssets(), MODEL_ASSET, dir);
                writeSmall(new File(dir, ".version"), MODEL_VERSION);
            }
            loadLibs();
            try { VoskNative.setLogLevel(-1); } catch (Throwable ignored) {}
            long m = VoskNative.modelNew(dir.getAbsolutePath());
            if (m == 0) {
                // 模型文件可能不完整（上次复制/下载被打断）：删掉重来一次
                deleteRec(dir);
                if (!bundled()) throw new java.io.IOException("model files damaged, please download again");
                copyAssetDir(ctx.getAssets(), MODEL_ASSET, dir);
                writeSmall(new File(dir, ".version"), MODEL_VERSION);
                m = VoskNative.modelNew(dir.getAbsolutePath());
                if (m == 0) throw new java.io.IOException("vosk_model_new failed: " + dir.getAbsolutePath());
            }
            model = m;
            state = "ready";
            sink.emit("offline", "{\"type\":\"ready\"}");
        } catch (Throwable t) {
            state = "error"; error = describe(t);
            sink.emit("offline", "{\"type\":\"error\",\"code\":" + JSONObject.quote(error) + "}");
        }
    }

    /** 下载评分模型（约 40MB，只需一次），多个下载源依次尝试。 */
    public synchronized void download() {
        if ("ready".equals(state) || "loading".equals(state) || "downloading".equals(state)) return;
        state = "downloading"; error = ""; progress = 0;
        new Thread(new Runnable() { @Override public void run() {
            File tmp = new File(ctx.getCacheDir(), "model.part");
            String last = "";
            for (int si = 0; si < SOURCES.length; si++) {
                String url = SOURCES[si];
                try {
                    sink.emit("offline", "{\"type\":\"progress\",\"p\":0,\"src\":" + (si + 1) + "}");
                    fetch(url, tmp);
                    File dir = modelDir();
                    deleteRec(dir); dir.mkdirs();
                    if (url.endsWith(".zip")) unzip(tmp, dir); else untgz(tmp, dir);
                    if (!new File(dir, "am/final.mdl").exists()) throw new java.io.IOException("bad archive");
                    writeSmall(new File(dir, ".version"), MODEL_VERSION);
                    tmp.delete();
                    state = "loading";
                    sink.emit("offline", "{\"type\":\"progress\",\"p\":100}");
                    load();
                    return;
                } catch (Throwable t) {
                    last = String.valueOf(t.getMessage());
                    tmp.delete();
                }
            }
            state = "dlerror"; error = last;
            sink.emit("offline", "{\"type\":\"dlerror\",\"code\":" + JSONObject.quote(last) + "}");
        }}, "vosk-dl").start();
    }

    private void fetch(String url, File out) throws Exception {
        java.net.HttpURLConnection c = null;
        for (int hop = 0; hop < 5; hop++) {
            c = (java.net.HttpURLConnection) new java.net.URL(url).openConnection();
            c.setConnectTimeout(10000); c.setReadTimeout(20000);
            c.setInstanceFollowRedirects(true);
            c.setRequestProperty("User-Agent", "OzTalk/1.1");
            int code = c.getResponseCode();
            if (code >= 300 && code < 400 && c.getHeaderField("Location") != null) { url = new java.net.URL(new java.net.URL(url), c.getHeaderField("Location")).toString(); c.disconnect(); continue; }
            if (code != 200) throw new java.io.IOException("HTTP " + code);
            break;
        }
        long total = c.getContentLengthLong();
        String type = String.valueOf(c.getContentType());
        if (type.contains("text/html")) throw new java.io.IOException("html");
        InputStream in = c.getInputStream();
        OutputStream o = new FileOutputStream(out);
        byte[] b = new byte[65536]; int n; long got = 0; int lastP = -1;
        while ((n = in.read(b)) > 0) {
            o.write(b, 0, n); got += n;
            int p = total > 0 ? (int) (got * 100 / total) : (int) Math.min(99, got * 100 / 41184862L);
            if (p != lastP) { lastP = p; progress = p; sink.emit("offline", "{\"type\":\"progress\",\"p\":" + Math.min(99, p) + "}"); }
        }
        o.close(); in.close(); c.disconnect();
        if (got < 30000000L) throw new java.io.IOException("too small " + got);
    }

    private static String stripFirst(String name) {
        int i = name.indexOf('/');
        return i >= 0 ? name.substring(i + 1) : "";
    }

    private static void untgz(File f, File dst) throws Exception {
        InputStream in = new java.io.BufferedInputStream(new java.util.zip.GZIPInputStream(new java.io.FileInputStream(f), 65536), 65536);
        byte[] h = new byte[512];
        byte[] buf = new byte[65536];
        while (true) {
            if (!readFully(in, h, 512)) break;
            boolean zero = true; for (int i = 0; i < 512; i++) if (h[i] != 0) { zero = false; break; }
            if (zero) break;
            String name = cstr(h, 0, 100);
            String prefix = cstr(h, 345, 155);
            if (prefix.length() > 0 && "ustar".equals(cstr(h, 257, 5))) name = prefix + "/" + name;
            long size = Long.parseLong(cstr(h, 124, 12).trim().isEmpty() ? "0" : cstr(h, 124, 12).trim(), 8);
            char type = (char) h[156];
            String rel = stripFirst(name);
            String base = rel.substring(rel.lastIndexOf('/') + 1);
            boolean file = (type == '0' || type == 0) && rel.length() > 0 && !base.startsWith("._");
            OutputStream o = null;
            if (file) { File out = new File(dst, rel); out.getParentFile().mkdirs(); o = new FileOutputStream(out); }
            long left = size;
            while (left > 0) {
                int n = in.read(buf, 0, (int) Math.min(buf.length, left));
                if (n < 0) throw new java.io.EOFException();
                if (o != null) o.write(buf, 0, n);
                left -= n;
            }
            if (o != null) o.close();
            long pad = (512 - (size % 512)) % 512;
            while (pad > 0) { long k = in.skip(pad); if (k <= 0) { if (in.read() < 0) break; k = 1; } pad -= k; }
        }
        in.close();
    }
    private static boolean readFully(InputStream in, byte[] b, int len) throws java.io.IOException {
        int off = 0; while (off < len) { int n = in.read(b, off, len - off); if (n < 0) return false; off += n; } return true;
    }
    private static String cstr(byte[] b, int off, int len) {
        int e = off; while (e < off + len && b[e] != 0) e++;
        try { return new String(b, off, e - off, "UTF-8"); } catch (Exception x) { return ""; }
    }
    private static void unzip(File f, File dst) throws Exception {
        java.util.zip.ZipInputStream z = new java.util.zip.ZipInputStream(new java.io.BufferedInputStream(new java.io.FileInputStream(f), 65536));
        java.util.zip.ZipEntry e; byte[] buf = new byte[65536];
        while ((e = z.getNextEntry()) != null) {
            String rel = stripFirst(e.getName());
            if (e.isDirectory() || rel.length() == 0 || rel.contains("..") || rel.substring(rel.lastIndexOf('/') + 1).startsWith("._")) continue;
            File out = new File(dst, rel); out.getParentFile().mkdirs();
            OutputStream o = new FileOutputStream(out); int n;
            while ((n = z.read(buf)) > 0) o.write(buf, 0, n);
            o.close();
        }
        z.close();
    }

    public boolean isRunning() { return running; }

    private String grammar = null;

    public void start(String grammarJson) {
        grammar = grammarJson == null || grammarJson.length() < 3 ? null : grammarJson;
        if (!"ready".equals(state) || model == 0) { sink.emit("speech", "{\"type\":\"error\",\"code\":\"loading\"}"); prepare(); return; }
        Sess old = cur;
        if (old != null) { old.cancel = true; old.stop = true; }
        Thread w = worker;
        if (w != null && w.isAlive()) { try { w.join(1500); } catch (InterruptedException ignored) {} }
        final Sess s = new Sess();
        cur = s; running = true;
        worker = new Thread(null, new Runnable() { @Override public void run() { loop(s); } }, "vosk-rec", 32L << 20);
        worker.start();
    }

    public void stop() { Sess s = cur; if (s != null) s.stop = true; }
    public void cancel() { Sess s = cur; if (s != null) { s.cancel = true; s.stop = true; } }

    private void loop(final Sess ss) {
        AudioRecord rec = null;
        long r = 0, g = 0;
        RandomAccessFile wav = null;
        long dataLen = 0;
        try {
            int min = AudioRecord.getMinBufferSize(RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
            int bufSize = Math.max(min, RATE / 5 * 2); // ~200ms
            rec = new AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, bufSize * 2);
            if (rec.getState() != AudioRecord.STATE_INITIALIZED) throw new IllegalStateException("audio");
            r = VoskNative.recNew(model, RATE, null);
            if (r == 0) throw new java.io.IOException("vosk_recognizer_new failed");
            VoskNative.recSetWords(r, true);
            VoskNative.recSetMaxAlternatives(r, 0);
            if (grammar != null) { try { g = VoskNative.recNew(model, RATE, grammar); if (g != 0) VoskNative.recSetWords(g, true); } catch (Throwable ignored) { g = 0; } }
            wavFile = new File(ctx.getCacheDir(), "my_voice.wav");
            wav = new RandomAccessFile(wavFile, "rw");
            wav.setLength(0);
            wav.write(new byte[44]);
            byte[] buf = new byte[bufSize];
            java.io.ByteArrayOutputStream pcm = new java.io.ByteArrayOutputStream(RATE * 2 * 12);
            rec.startRecording();
            sink.emit("speech", "{\"type\":\"ready\"}");
            long t0 = System.currentTimeMillis();
            long lastVoice = 0;
            boolean heard = false;
            String lastPartial = "";
            // 目标句越长，给的时间越多；以用户点“说完了”为准，自动结束只是兜底
            int words = 6;
            if (grammar != null) { try { words = Math.max(1, new org.json.JSONArray(grammar).length() - 1); } catch (Exception ignored) {} }
            long minMs = 1500 + 450L * words;        // 至少录这么久才允许自动结束
            long silenceMs = 3000;                     // 说过话之后连续安静 3 秒才自动结束
            int floor = Integer.MAX_VALUE;             // 环境噪声估计（自适应音量门限）
            boolean manual = false;
            while (true) {
                if (ss.stop) { manual = true; break; }
                int n = rec.read(buf, 0, buf.length);
                if (n <= 0) continue;
                wav.write(buf, 0, n); dataLen += n; pcm.write(buf, 0, n);
                long sum = 0; int cnt = n / 2;
                for (int i = 0; i + 1 < n; i += 2) { int s = (short) ((buf[i] & 0xff) | (buf[i + 1] << 8)); sum += Math.abs(s); }
                int level = cnt > 0 ? (int) (sum / cnt) : 0;
                if (level > 0 && level < floor) floor = level;
                int thr = Math.max(180, Math.min(900, floor * 3));
                long now = System.currentTimeMillis();
                if (level > thr) { lastVoice = now; if (!heard) { heard = true; sink.emit("speech", "{\"type\":\"begin\"}"); } }
                sink.emit("level", "{\"v\":" + Math.min(100, level / 60) + "}");
                VoskNative.recAccept(r, buf, n);
                if (g != 0) VoskNative.recAccept(g, buf, n);
                String p = new JSONObject(VoskNative.recPartial(r)).optString("partial", "");
                if (p.length() > 0 && !p.equals(lastPartial)) {
                    lastPartial = p; lastVoice = now; heard = true;   // 识别出新词也算在说话
                    sink.emit("speech", "{\"type\":\"partial\",\"texts\":[" + JSONObject.quote(p) + "]}");
                }
                if (heard && now - lastVoice > silenceMs && now - t0 > minMs) break;   // 说完并安静了
                if (!heard && now - t0 > 12000) break;                               // 一直没开口
                if (now - t0 > 40000) break;                                         // 最长 40 秒
            }
            // 点“说完了”时，最后一个音往往还在录音缓冲里：再收 0.35 秒，别把词尾（street 的 -reet）切掉
            if (manual && !ss.cancel) {
                long tEnd = System.currentTimeMillis() + 350;
                while (System.currentTimeMillis() < tEnd) {
                    int n = rec.read(buf, 0, buf.length); if (n <= 0) break;
                    wav.write(buf, 0, n); dataLen += n; pcm.write(buf, 0, n);
                    VoskNative.recAccept(r, buf, n); if (g != 0) VoskNative.recAccept(g, buf, n);
                }
            }
            try { rec.stop(); } catch (Exception ignored) {}
            finishWav(wav, dataLen); wav = null;
            if (ss.cancel) { sink.emit("speech", "{\"type\":\"error\",\"code\":\"cancel\"}"); return; }
            sink.emit("speech", "{\"type\":\"end\"}");
            // 末尾补 0.3 秒静音，让识别器把最后一个词说完整
            byte[] sil = new byte[RATE / 10 * 2 * 3];
            VoskNative.recAccept(r, sil, sil.length); if (g != 0) VoskNative.recAccept(g, sil, sil.length);
            JSONObject res = new JSONObject(VoskNative.recFinal(r));
            String text = res.optString("text", "").trim();
            if (text.length() == 0 && lastPartial.length() > 0) text = lastPartial;
            String wtext = null, wnote;
            long wms = 0;
            WhisperEngine we = whisper;
            // wnote：这次高级引擎有没有参与、为什么没参与，显示在评分结果下面，方便真机排查
            if (we == null) wnote = "none";
            else if (!we.ready()) wnote = "state:" + we.state();
            else if (pcm.size() <= RATE / 5) wnote = "short:" + pcm.size();
            else {
                long wt0 = System.currentTimeMillis();
                try { sink.emit("speech", "{\"type\":\"scoring\"}"); wtext = we.transcribe(pcm.toByteArray(), pcm.size()); wnote = wtext == null ? "null" : wtext.length() == 0 ? "empty" : "ok"; }
                catch (Throwable t) { wtext = null; wnote = "err:" + describe(t); }
                wms = System.currentTimeMillis() - wt0;
            }
            if (text.length() == 0 && (wtext == null || wtext.length() == 0)) { sink.emit("speech", "{\"type\":\"error\",\"code\":\"nomatch\"}"); return; }
            JSONObject out = new JSONObject();
            if (wtext != null) out.put("wtext", wtext);
            out.put("wnote", wnote); out.put("wms", wms); out.put("pcm", pcm.size() / 2 / (RATE / 1000));
            out.put("type", "result");
            out.put("engine", "offline");
            out.put("texts", new org.json.JSONArray().put(text));
            if (res.has("result")) out.put("words", res.getJSONArray("result"));
            if (g != 0) {
                JSONObject gr = new JSONObject(VoskNative.recFinal(g));
                out.put("gwords", gr.has("result") ? gr.getJSONArray("result") : new org.json.JSONArray());
            }
            sink.emit("speech", out.toString());
        } catch (Throwable t) {
            String code = t instanceof IllegalStateException ? "audio" : "offline";
            sink.emit("speech", "{\"type\":\"error\",\"code\":\"" + code + "\",\"detail\":" + JSONObject.quote(describe(t)) + "}");
        } finally {
            if (cur == ss) running = false;
            try { if (rec != null) rec.release(); } catch (Exception ignored) {}
            try { if (r != 0) VoskNative.recFree(r); } catch (Throwable ignored) {}
            try { if (g != 0) VoskNative.recFree(g); } catch (Throwable ignored) {}
            try { if (wav != null) finishWav(wav, dataLen); } catch (Exception ignored) {}
        }
    }

    private static void finishWav(RandomAccessFile f, long dataLen) throws java.io.IOException {
        f.seek(0);
        f.write(header(dataLen));
        f.close();
    }

    private static byte[] header(long dataLen) {
        long byteRate = RATE * 2;
        byte[] h = new byte[44];
        put(h, 0, "RIFF"); le32(h, 4, 36 + dataLen); put(h, 8, "WAVE"); put(h, 12, "fmt ");
        le32(h, 16, 16); le16(h, 20, 1); le16(h, 22, 1); le32(h, 24, RATE); le32(h, 28, byteRate); le16(h, 32, 2); le16(h, 34, 16);
        put(h, 36, "data"); le32(h, 40, dataLen);
        return h;
    }
    private static void put(byte[] b, int o, String s) { for (int i = 0; i < 4; i++) b[o + i] = (byte) s.charAt(i); }
    private static void le32(byte[] b, int o, long v) { for (int i = 0; i < 4; i++) b[o + i] = (byte) (v >> (8 * i)); }
    private static void le16(byte[] b, int o, int v) { b[o] = (byte) v; b[o + 1] = (byte) (v >> 8); }

    private static void copyAssetDir(AssetManager am, String path, File dst) throws java.io.IOException {
        String[] list = am.list(path);
        if (list == null || list.length == 0) {
            dst.getParentFile().mkdirs();
            InputStream in = am.open(path);
            OutputStream out = new FileOutputStream(dst);
            byte[] b = new byte[65536]; int n;
            while ((n = in.read(b)) > 0) out.write(b, 0, n);
            in.close(); out.close();
            return;
        }
        dst.mkdirs();
        for (String s : list) copyAssetDir(am, path + "/" + s, new File(dst, s));
    }
    private static void deleteRec(File f) {
        if (f.isDirectory()) { File[] l = f.listFiles(); if (l != null) for (File c : l) deleteRec(c); }
        f.delete();
    }
    private static String readSmall(File f) {
        try { byte[] b = new byte[(int) f.length()]; java.io.FileInputStream in = new java.io.FileInputStream(f); in.read(b); in.close(); return new String(b, "UTF-8"); } catch (Exception e) { return ""; }
    }
    private static void writeSmall(File f, String s) throws java.io.IOException {
        FileOutputStream o = new FileOutputStream(f); o.write(s.getBytes("UTF-8")); o.close();
    }
}
