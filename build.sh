#!/bin/bash
set -e
cd /home/user/app
B=build; J=tools/android.jar; LIBS=""
# 离线识别模型（Vosk small en-us 0.15）：源码包里不含，首次构建自动下载
if [ ! -f assets/vosk-model/am/final.mdl ]; then
  mkdir -p /tmp/vm && curl -sL -o /tmp/vm/m.tgz https://raw.githubusercontent.com/ccoreilly/vosk-browser/gh-pages/models/vosk-model-small-en-us-0.15.tar.gz && tar xzf /tmp/vm/m.tgz -C /tmp/vm && rm -rf assets/vosk-model && cp -r /tmp/vm/vosk-model-small-en-us-0.15 assets/vosk-model
fi
# 高级评分引擎 sherpa-onnx（k2-fsa）的安卓库：从 pub.dev 的 sherpa_onnx_android 1.12.36 取 arm64 的 .so（与 jni/sherpa/c-api.h 同版本）
if [ ! -f native/arm64-v8a/libsherpa-onnx-c-api.so ]; then
  mkdir -p /tmp/sopkg && curl -sL -o /tmp/sopkg/so.tgz https://pub.dev/api/archives/sherpa_onnx_android-1.12.36.tar.gz && tar -xzf /tmp/sopkg/so.tgz -C /tmp/sopkg android/src/main/jniLibs/arm64-v8a && cp /tmp/sopkg/android/src/main/jniLibs/arm64-v8a/libonnxruntime.so /tmp/sopkg/android/src/main/jniLibs/arm64-v8a/libsherpa-onnx-c-api.so native/arm64-v8a/
fi
# 识别引擎的 JNI 接口（直接调用 libvosk，不用 JNA）
if command -v clang >/dev/null; then JI=$(dirname $(dirname $(readlink -f $(which javac))))/include; clang --target=aarch64-linux-android26 -shared -nostdlib -fPIC -O2 -fno-stack-protector -ffreestanding -Ijni/fakeinc -I$JI -I$JI/linux -o native/arm64-v8a/libvoskjni.so jni/vosk_jni.c -Lnative/arm64-v8a -lvosk -fuse-ld=lld -Wl,-soname,libvoskjni.so -Wl,-z,max-page-size=16384 -Wl,-z,noexecstack
  clang --target=aarch64-linux-android26 -shared -nostdlib -fPIC -O2 -fno-stack-protector -ffreestanding -Ijni/fakeinc -Ijni -I$JI -I$JI/linux -o native/arm64-v8a/libsherpajni.so jni/sherpa_jni.c -Lnative/arm64-v8a -lsherpa-onnx-c-api -fuse-ld=lld -Wl,-soname,libsherpajni.so -Wl,-z,max-page-size=16384 -Wl,-z,noexecstack; fi
rm -rf $B/gen $B/classes $B/apk; mkdir -p $B/gen $B/classes $B/apk
aapt package -f -m -J $B/gen -M AndroidManifest.xml -S res -I $J --min-sdk-version 26 --target-sdk-version 34 2>&1 | grep -v "^$" || true
# 编译失败必须让打包停下：以前 "|| true" 吞掉了错误，打出了缺类的安装包（v2.2.2/2.2.3 一打开就闪退）
if ! javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath $J -d $B/classes $(find src $B/gen -name '*.java') > $B/javac.log 2>&1; then grep -v "Picked up" $B/javac.log; echo "JAVAC FAILED"; exit 1; fi
for c in MainActivity OfflineAsr OfflineAsr\$Sess VoskNative SherpaNative WhisperEngine Reminder R; do test -f "$B/classes/com/oztalk/app/$c.class" || { echo "MISSING CLASS $c"; exit 1; }; done
dalvik-exchange --dex --min-sdk-version=26 --output=$B/apk/classes.dex $B/classes 2>&1 | grep -v "Picked up" || true
# 默认打精简版（评分模型在 App 内下载）；FULL=1 ./build.sh 打包含模型的完整版
ASSETS=assets
if [ "$FULL" != "1" ]; then rm -rf $B/assets_light && mkdir -p $B/assets_light && cp -r assets/www $B/assets_light/ && ASSETS=$B/assets_light; fi
aapt package -f -M AndroidManifest.xml -S res -A $ASSETS -I $J --min-sdk-version 26 --target-sdk-version 34 -F $B/unsigned.apk 2>&1 | grep -v "^$" || true
mkdir -p $B/apk/lib && cp -r native/arm64-v8a $B/apk/lib/
cd $B/apk && aapt add ../unsigned.apk classes.dex lib/arm64-v8a/libvosk.so lib/arm64-v8a/libvoskjni.so lib/arm64-v8a/libonnxruntime.so lib/arm64-v8a/libsherpa-onnx-c-api.so lib/arm64-v8a/libsherpajni.so >/dev/null && cd ../..
zipalign -f -p 4 $B/unsigned.apk $B/aligned.apk
if [ ! -f tools/release.keystore ]; then
  keytool -genkeypair -keystore tools/release.keystore -storepass oztalk123 -keypass oztalk123 -alias oztalk -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=OzTalk, O=OzTalk, C=AU" 2>&1 | grep -v "Picked up" || true
fi
apksigner sign --ks tools/release.keystore --ks-pass pass:oztalk123 --key-pass pass:oztalk123 --ks-key-alias oztalk --min-sdk-version 26 --out $B/OzTalk.apk $B/aligned.apk 2>&1 | grep -v "Picked up" || true
apksigner verify --verbose $B/OzTalk.apk 2>&1 | grep -E "Verifie|DOES|ERROR|WARN" | head
ls -la $B/OzTalk.apk
