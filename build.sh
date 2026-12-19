#!/bin/bash
set -e
cd /home/user/app
B=build; J=tools/android.jar; LIBS=tools/libs/vosk-core-0.3.75.jar:tools/libs/jna-5.18.1-android.jar
# 离线识别模型（Vosk small en-us 0.15）：源码包里不含，首次构建自动下载
if [ ! -f assets/vosk-model/am/final.mdl ]; then
  mkdir -p /tmp/vm && curl -sL -o /tmp/vm/m.tgz https://raw.githubusercontent.com/ccoreilly/vosk-browser/gh-pages/models/vosk-model-small-en-us-0.15.tar.gz && tar xzf /tmp/vm/m.tgz -C /tmp/vm && rm -rf assets/vosk-model && cp -r /tmp/vm/vosk-model-small-en-us-0.15 assets/vosk-model
fi
rm -rf $B/gen $B/classes $B/apk; mkdir -p $B/gen $B/classes $B/apk
aapt package -f -m -J $B/gen -M AndroidManifest.xml -S res -I $J --min-sdk-version 26 --target-sdk-version 34 2>&1 | grep -v "^$" || true
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath $J -cp $LIBS -d $B/classes $(find src $B/gen -name '*.java') 2>&1 | grep -v "Picked up" || true
test -f $B/classes/com/oztalk/app/MainActivity.class
dalvik-exchange --dex --min-sdk-version=26 --output=$B/apk/classes.dex $B/classes tools/libs/vosk-core-0.3.75.jar tools/libs/jna-5.18.1-android.jar 2>&1 | grep -v "Picked up" || true
# 默认打精简版（评分模型在 App 内下载）；FULL=1 ./build.sh 打包含模型的完整版
ASSETS=assets
if [ "$FULL" != "1" ]; then rm -rf $B/assets_light && mkdir -p $B/assets_light && cp -r assets/www $B/assets_light/ && ASSETS=$B/assets_light; fi
aapt package -f -M AndroidManifest.xml -S res -A $ASSETS -I $J --min-sdk-version 26 --target-sdk-version 34 -F $B/unsigned.apk 2>&1 | grep -v "^$" || true
mkdir -p $B/apk/lib && cp -r native/arm64-v8a $B/apk/lib/
cd $B/apk && aapt add ../unsigned.apk classes.dex lib/arm64-v8a/libvosk.so lib/arm64-v8a/libjnidispatch.so >/dev/null && cd ../..
zipalign -f -p 4 $B/unsigned.apk $B/aligned.apk
if [ ! -f tools/release.keystore ]; then
  keytool -genkeypair -keystore tools/release.keystore -storepass oztalk123 -keypass oztalk123 -alias oztalk -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=OzTalk, O=OzTalk, C=AU" 2>&1 | grep -v "Picked up" || true
fi
apksigner sign --ks tools/release.keystore --ks-pass pass:oztalk123 --key-pass pass:oztalk123 --ks-key-alias oztalk --min-sdk-version 26 --out $B/OzTalk.apk $B/aligned.apk 2>&1 | grep -v "Picked up" || true
apksigner verify --verbose $B/OzTalk.apk 2>&1 | grep -E "Verifie|DOES|ERROR|WARN" | head
ls -la $B/OzTalk.apk
