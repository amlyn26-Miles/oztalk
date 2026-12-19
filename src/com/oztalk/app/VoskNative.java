package com.oztalk.app;

/** 直接调用 libvosk 的 JNI 接口（libvoskjni.so）。不用 JNA：JNA 在没有 D8 脱糖的安装包里无法在安卓上初始化。 */
final class VoskNative {
    private VoskNative() {}
    static native void setLogLevel(int level);
    static native long modelNew(String path);
    static native void modelFree(long model);
    static native long recNew(long model, float rate, String grammarJson);
    static native void recSetWords(long rec, boolean words);
    static native void recSetMaxAlternatives(long rec, int n);
    static native boolean recAccept(long rec, byte[] data, int len);
    static native String recPartial(long rec);
    static native String recFinal(long rec);
    static native void recFree(long rec);
}
