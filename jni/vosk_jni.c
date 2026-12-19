/* OzTalk: minimal JNI bridge to libvosk (replaces JNA, which fails on Android without D8 desugaring). */
#include <jni.h>
typedef struct VoskModel VoskModel;
typedef struct VoskRecognizer VoskRecognizer;
extern void vosk_set_log_level(int);
extern VoskModel *vosk_model_new(const char *path);
extern void vosk_model_free(VoskModel *m);
extern VoskRecognizer *vosk_recognizer_new(VoskModel *m, float rate);
extern VoskRecognizer *vosk_recognizer_new_grm(VoskModel *m, float rate, const char *grammar);
extern void vosk_recognizer_set_words(VoskRecognizer *r, int words);
extern void vosk_recognizer_set_max_alternatives(VoskRecognizer *r, int n);
extern int vosk_recognizer_accept_waveform(VoskRecognizer *r, const char *data, int len);
extern const char *vosk_recognizer_partial_result(VoskRecognizer *r);
extern const char *vosk_recognizer_final_result(VoskRecognizer *r);
extern void vosk_recognizer_free(VoskRecognizer *r);

#define FN(name) Java_com_oztalk_app_VoskNative_##name

JNIEXPORT void JNICALL FN(setLogLevel)(JNIEnv *e, jclass c, jint l) { vosk_set_log_level(l); }

JNIEXPORT jlong JNICALL FN(modelNew)(JNIEnv *e, jclass c, jstring path) {
    const char *p = (*e)->GetStringUTFChars(e, path, 0);
    if (!p) return 0;
    VoskModel *m = vosk_model_new(p);
    (*e)->ReleaseStringUTFChars(e, path, p);
    return (jlong)(long)m;
}
JNIEXPORT void JNICALL FN(modelFree)(JNIEnv *e, jclass c, jlong m) { if (m) vosk_model_free((VoskModel *)(long)m); }

JNIEXPORT jlong JNICALL FN(recNew)(JNIEnv *e, jclass c, jlong m, jfloat rate, jstring grammar) {
    VoskRecognizer *r;
    if (!m) return 0;
    if (grammar) {
        const char *g = (*e)->GetStringUTFChars(e, grammar, 0);
        if (!g) return 0;
        r = vosk_recognizer_new_grm((VoskModel *)(long)m, rate, g);
        (*e)->ReleaseStringUTFChars(e, grammar, g);
    } else {
        r = vosk_recognizer_new((VoskModel *)(long)m, rate);
    }
    return (jlong)(long)r;
}
JNIEXPORT void JNICALL FN(recSetWords)(JNIEnv *e, jclass c, jlong r, jboolean w) { if (r) vosk_recognizer_set_words((VoskRecognizer *)(long)r, w ? 1 : 0); }
JNIEXPORT void JNICALL FN(recSetMaxAlternatives)(JNIEnv *e, jclass c, jlong r, jint n) { if (r) vosk_recognizer_set_max_alternatives((VoskRecognizer *)(long)r, n); }
JNIEXPORT jboolean JNICALL FN(recAccept)(JNIEnv *e, jclass c, jlong r, jbyteArray data, jint len) {
    if (!r || !data) return JNI_FALSE;
    jbyte *b = (*e)->GetByteArrayElements(e, data, 0);
    if (!b) return JNI_FALSE;
    int res = vosk_recognizer_accept_waveform((VoskRecognizer *)(long)r, (const char *)b, len);
    (*e)->ReleaseByteArrayElements(e, data, b, JNI_ABORT);
    return res > 0 ? JNI_TRUE : JNI_FALSE;
}
JNIEXPORT jstring JNICALL FN(recPartial)(JNIEnv *e, jclass c, jlong r) { return r ? (*e)->NewStringUTF(e, vosk_recognizer_partial_result((VoskRecognizer *)(long)r)) : 0; }
JNIEXPORT jstring JNICALL FN(recFinal)(JNIEnv *e, jclass c, jlong r) { return r ? (*e)->NewStringUTF(e, vosk_recognizer_final_result((VoskRecognizer *)(long)r)) : 0; }
JNIEXPORT void JNICALL FN(recFree)(JNIEnv *e, jclass c, jlong r) { if (r) vosk_recognizer_free((VoskRecognizer *)(long)r); }
