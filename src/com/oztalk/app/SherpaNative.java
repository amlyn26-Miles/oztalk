package com.oztalk.app;
/** JNI bridge to sherpa-onnx (offline Whisper). */
public final class SherpaNative {
    private SherpaNative() {}
    public static native long whisperNew(String encoder, String decoder, String tokens, int threads);
    public static native String decode(long rec, float[] samples, int n);
    public static native void free(long rec);
}
