/* OzTalk: minimal JNI bridge to sherpa-onnx C API (offline Whisper) for pronunciation scoring. */
#include <jni.h>
#include "sherpa/c-api.h"

#define FN(name) Java_com_oztalk_app_SherpaNative_##name

static SherpaOnnxOfflineRecognizerConfig cfg; /* zero-initialised (.bss), so no memset needed */

JNIEXPORT jlong JNICALL FN(whisperNew)(JNIEnv *e, jclass c, jstring enc, jstring dec, jstring tok, jint threads) {
    const char *a = (*e)->GetStringUTFChars(e, enc, 0);
    const char *b = (*e)->GetStringUTFChars(e, dec, 0);
    const char *t = (*e)->GetStringUTFChars(e, tok, 0);
    const SherpaOnnxOfflineRecognizer *r = 0;
    if (a && b && t) {
        cfg.feat_config.sample_rate = 16000;
        cfg.feat_config.feature_dim = 80;
        cfg.model_config.whisper.encoder = a;
        cfg.model_config.whisper.decoder = b;
        cfg.model_config.whisper.language = "en";
        cfg.model_config.whisper.task = "transcribe";
        cfg.model_config.whisper.tail_paddings = -1;
        cfg.model_config.tokens = t;
        cfg.model_config.num_threads = threads;
        cfg.model_config.provider = "cpu";
        cfg.decoding_method = "greedy_search";
        r = SherpaOnnxCreateOfflineRecognizer(&cfg);
    }
    if (a) (*e)->ReleaseStringUTFChars(e, enc, a);
    if (b) (*e)->ReleaseStringUTFChars(e, dec, b);
    if (t) (*e)->ReleaseStringUTFChars(e, tok, t);
    return (jlong)(long)r;
}

JNIEXPORT jstring JNICALL FN(decode)(JNIEnv *e, jclass c, jlong rec, jfloatArray samples, jint n) {
    const SherpaOnnxOfflineRecognizer *r = (const SherpaOnnxOfflineRecognizer *)(long)rec;
    if (!r) return 0;
    jfloat *s = (*e)->GetFloatArrayElements(e, samples, 0);
    if (!s) return 0;
    const SherpaOnnxOfflineStream *st = SherpaOnnxCreateOfflineStream(r);
    SherpaOnnxAcceptWaveformOffline(st, 16000, s, n);
    (*e)->ReleaseFloatArrayElements(e, samples, s, JNI_ABORT);
    SherpaOnnxDecodeOfflineStream(r, st);
    const SherpaOnnxOfflineRecognizerResult *res = SherpaOnnxGetOfflineStreamResult(st);
    jstring out = (*e)->NewStringUTF(e, res && res->text ? res->text : "");
    if (res) SherpaOnnxDestroyOfflineRecognizerResult(res);
    SherpaOnnxDestroyOfflineStream(st);
    return out;
}

JNIEXPORT void JNICALL FN(free)(JNIEnv *e, jclass c, jlong rec) {
    if (rec) SherpaOnnxDestroyOfflineRecognizer((const SherpaOnnxOfflineRecognizer *)(long)rec);
}
