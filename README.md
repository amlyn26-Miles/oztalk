# OzTalk 澳式英语

面向成人的澳洲生活英语学习 App（Android）。32 个场景单元（Pre-A1 → B2，第四阶段为演讲、自我介绍、争论、谈判等高阶情景），听说优先，FSRS 间隔复习，离线发音自动评分（Vosk），自适应水平测评（3PL IRT + EAP）；另有词汇升级（Don't say / Say）、词根记单词、地道习语三个练习模块。昆士兰生活英语专区（`qld-data.js`、`qld-scenes.js`、`qld.js`）按人群推荐词句、情景、听力阅读、学习方法和免费学习网站；部分内容改写自 © State of Queensland 的公开资料（CC BY 4.0），情景为原创。

## 下载
在 [apk 文件夹](apk) 下载最新 APK（手机浏览器登录 GitHub 后点文件，再点 “View raw” 或下载按钮）：
- `OzTalk-vX.Y.Z-full.apk`：完整版，含发音评分模型（约 46MB），推荐
- `OzTalk-vX.Y.Z-lite.apk`：精简版（约 3.6MB），评分模型首次使用时在 App 内下载

## 构建
需要 aapt、dalvik-exchange(dx)、zipalign、apksigner、JDK，以及 `tools/android.jar`（API 34）。
签名文件 `tools/release.keystore` 不在仓库里，需另外放入（更新安装必须用同一签名）。

```
./build.sh          # 精简版
FULL=1 ./build.sh   # 完整版（会自动下载评分模型到 assets/vosk-model）
```

## 测试
`tests/` 下是 Playwright 脚本，用模拟的 NativeBridge 在浏览器里跑整套课程。
