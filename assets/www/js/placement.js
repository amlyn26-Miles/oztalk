/* OzTalk 水平测评：计算机自适应测试（CAT）
   参考开源心理测量方法（如 mirtCAT、pypsy）：3PL 项目反应理论 + EAP 能力估计 + 最大 Fisher 信息量选题 + 标准误停止规则。
   题型：词汇、听力、情景、跟读（App 自动打分）。结果映射到 CEFR 等级，决定起点单元。 */
(function () {
"use strict";
var G = window, esc = U.esc, I = U.icon;

var PT = G.Placement = { active: false };
var B = { "Pre-A1": -1.6, "A1": -0.6, "A2": 0.4, "B1": 1.4, "B2": 2.2 };
var LEVELS = [
  { max: -1.1, cefr: "Pre-A1", name: "入门", start: 0, desc: "英语基础比较少。从第 1 单元打招呼和购物开始，先把最常用的句子说顺。" },
  { max: -0.2, cefr: "A1", name: "基础", start: 2, desc: "能听懂简单的日常用语。前两个单元已为你解锁，可以从点餐和看病开始。" },
  { max: 0.6, cefr: "A2", name: "基础+", start: 6, desc: "能应付大部分简单的日常对话。从交通、租房和上班开始，巩固生活必备场景。" },
  { max: 1.1, cefr: "A2+", name: "进阶", start: 10, desc: "生活基础已经不错。直接进入第二阶段：银行、药房、餐厅、投诉、紧急求助。" },
  { max: 1.9, cefr: "B1", name: "中级", start: 17, desc: "日常交流没问题。直接进入第三阶段：求职面试、政府服务、保险、租房申请和文化。" },
  { max: 99, cefr: "B2", name: "中高级", start: 24, desc: "英语已经相当好。直接进入第四阶段高阶表达：职场自我介绍、礼貌争论、谈判、演讲和深度讨论。" }
];
PT.LEVELS = LEVELS;
var PURPOSE = {
  life: { name: "移民 / 日常生活", icon: "🏡", units: ["u1", "u2", "u3", "u4", "u7", "u8", "u11", "u12", "u17", "u19", "u21", "u29", "u31"] },
  work: { name: "找工作 / 上班", icon: "💼", units: ["u1", "u5", "u9", "u15", "u18", "u19", "u20", "u25", "u27", "u28"] },
  travel: { name: "旅游 / 探亲", icon: "✈️", units: ["u1", "u3", "u7", "u13", "u14", "u22", "u23"] },
  social: { name: "交朋友 / 融入社区", icon: "🤝", units: ["u1", "u6", "u10", "u16", "u23", "u24", "u26", "u30", "u32"] },
  exam: { name: "考试（雅思口语等）", icon: "🎓", units: ["u9", "u10", "u18", "u23", "u24", "u25", "u26", "u30", "u32"] }
};
PT.PURPOSE = PURPOSE;
PT.recommended = function (uid) { var p = PURPOSE[S.purpose]; return !!(p && p.units.indexOf(uid) >= 0); };

// ---------------------------------------------------------------- IRT
var GRID = []; for (var g = -3; g <= 3.0001; g += 0.1) GRID.push(Math.round(g * 10) / 10);
function P(it, th) { return it.c + (1 - it.c) / (1 + Math.exp(-1.7 * it.a * (th - it.b))); }
function info(it, th) {
  var p = P(it, th), q = 1 - p;
  return Math.pow(1.7 * it.a, 2) * (q / p) * Math.pow((p - it.c) / (1 - it.c), 2);
}
function eap(resp) {
  var post = GRID.map(function (th) { var l = Math.exp(-th * th / 2); resp.forEach(function (r) { var p = P(r.it, th); l *= r.ok ? p : 1 - p; }); return l; });
  var s = 0, m = 0; post.forEach(function (w, i) { s += w; m += w * GRID[i]; });
  m /= s; var v = 0; post.forEach(function (w, i) { v += w * Math.pow(GRID[i] - m, 2); });
  return { theta: m, se: Math.sqrt(v / s) };
}
PT._eap = eap; PT._P = P;
PT.levelOf = function (th) { for (var i = 0; i < LEVELS.length; i++) if (th < LEVELS[i].max) return i; return LEVELS.length - 1; };

// ---------------------------------------------------------------- item bank (generated from course content)
function lvB(u) { var b = B[u.level] != null ? B[u.level] : 0; if (u.stage === 2) b += 0.35; return b; }
function bank() {
  var items = [];
  UNITS.forEach(function (u, ui) {
    var b = lvB(u);
    var others = U.shuffle(UNITS.filter(function (x) { return x !== u && Math.abs(lvB(x) - b) < 0.8; }));
    // 词汇：看英文选中文
    U.shuffle(u.words.slice()).slice(0, 2).forEach(function (w) {
      var wrong = U.shuffle(others.reduce(function (a, x) { return a.concat(x.words.map(function (y) { return y.zh; })); }, []).filter(function (z) { return z !== w.zh; })).slice(0, 3);
      items.push({ type: "vocab", b: b - 0.1, a: 1.3, c: 0.15, q: "这个词是什么意思？", prompt: w.en, ipa: w.ipa, opts: U.shuffle(wrong.concat([w.zh])), ans: w.zh, say: w.en });
    });
    // 听力：只听不看，选意思
    var lines = u.dialogue.lines.filter(function (l) { var n = l.en.split(" ").length; return n >= 5 && n <= 14; });
    U.shuffle(lines).slice(0, 1).forEach(function (l) {
      var wrong = U.shuffle(others.map(function (x) { return U.shuffle(x.dialogue.lines.slice())[0].zh; })).slice(0, 3);
      items.push({ type: "listen", b: b + 0.2, a: 1.3, c: 0.15, q: "听录音，选出意思", audio: l.en, opts: U.shuffle(wrong.concat([l.zh])), ans: l.zh });
    });
    // 情景：选最地道的说法
    var q = U.shuffle(u.quiz.filter(function (x) { return x.opts.length === 3 && x.opts[x.a].length > 6 && /[a-z]/i.test(x.opts[x.a]); })).slice(0, 1)[0];
    if (q) items.push({ type: "scenario", b: b + 0.1, a: 1.2, c: 0.2, q: "这种情况下怎么说？", ctx: q.ctx, sayLine: q.say, opts: U.shuffle(q.opts.slice()), ans: q.opts[q.a] });
    // 跟读：App 自动打分
    var ch = U.shuffle(u.chunks.filter(function (c) { return c.en.split(" ").length >= 4; })).slice(0, 1)[0];
    if (ch) items.push({ type: "speak", b: b, a: 1.0, c: 0.05, q: "大声读出这句，App 自动打分", en: ch.en, zh: ch.zh });
  });
  // 进阶难词
  var hard = (LIB.wordGroups.filter(function (x) { return x.id === "hard"; })[0] || { items: [] }).items;
  U.shuffle(hard.slice()).slice(0, 8).forEach(function (w) {
    var wrong = U.shuffle(hard.filter(function (x) { return x !== w; }).map(function (x) { return x.zh; })).slice(0, 3);
    items.push({ type: "vocab", b: 2.0, a: 1.3, c: 0.15, q: "这个词是什么意思？", prompt: w.en, ipa: w.ipa, opts: U.shuffle(wrong.concat([w.zh])), ans: w.zh, say: w.en });
  });
  return items;
}

var T = null; // current test
var SEQ = ["vocab", "listen", "scenario", "vocab", "speak", "listen", "scenario", "vocab", "listen", "scenario", "speak", "vocab", "listen", "scenario", "vocab", "listen", "scenario", "vocab"];
var MIN_N = 10, MAX_N = 16, SE_STOP = 0.38;

function canSpeak() { return ASR.resolveMode() === "asr" && !ASR.needModel() && Mic.granted(); }

PT.start = function (kind) {
  TTS.stop();
  T = { kind: kind || "first", pool: bank(), resp: [], n: 0, cur: null, sel: null, speakOk: canSpeak(), t0: Date.now() };
  PT.active = true;
  G.App.enterLesson();
  next();
};
function pick() {
  var est = eap(T.resp).theta;
  var want = SEQ[T.n % SEQ.length];
  if (want === "speak" && !T.speakOk) want = "vocab";
  if (want === "listen" && !TTS.info.ready && G.hasNative) want = "scenario";
  var cand = T.pool.filter(function (it) { return !it.used && it.type === want; });
  if (!cand.length) cand = T.pool.filter(function (it) { return !it.used && it.type !== "speak"; });
  // 最大信息量选题；在前 3 个里随机挑一个，避免每次题目一样
  cand.sort(function (x, y) { return info(y, est) - info(x, est); });
  return cand[Math.floor(Math.random() * Math.min(3, cand.length))];
}
function next() {
  var e = eap(T.resp);
  if (T.n >= MAX_N || (T.n >= MIN_N && e.se < SE_STOP)) { result(); return; }
  var it = pick(); if (!it) { result(); return; }
  it.used = true; T.cur = it; T.sel = null; T.n++;
  render();
}
function render() {
  var it = T.cur;
  var pct = Math.round(100 * (T.n - 1) / MAX_N);
  var h = '<div class="lesson-wrap"><div class="lesson"><div class="lesson-top"><button class="icon-btn" data-a="ptClose" aria-label="退出">' + I("x") + '</button>' +
    '<div class="prog"><div style="width:' + pct + '%"></div></div><div class="combo small muted">' + T.n + '</div></div><div class="lesson-body" id="lbody">';
  h += '<div class="chip gold" style="margin-bottom:10px">' + ({ vocab: "词汇", listen: "听力", scenario: "情景", speak: "口语" })[it.type] + '</div><div class="q-title">' + esc(it.q) + '</div>';
  if (it.type === "vocab") h += '<div class="prompt-box">' + Lesson.miniSay(it.say) + '<div class="grow"><div class="big-en en">' + esc(it.prompt) + '</div>' + (it.ipa ? '<div class="kw-ipa small">/' + esc(it.ipa) + '/</div>' : '') + '</div></div>';
  if (it.type === "listen") h += '<div class="prompt-box">' + Lesson.audioBtns(it.audio) + '<div class="grow small muted">' + (TTS.info.ready || !G.hasNative ? "可以多听几遍，不显示原文" : esc(it.audio)) + '</div></div>';
  if (it.type === "scenario") h += '<div class="q-ctx">' + I("map") + '<div>' + esc(it.ctx) + (it.sayLine ? '<div class="en" style="margin-top:4px">“' + esc(it.sayLine) + '”</div>' : '') + '</div></div>';
  if (it.type === "speak") {
    h += '<div class="prompt-box">' + Lesson.audioBtns(it.en) + '<div class="grow"><div class="big-en en">' + esc(it.en) + '</div><div class="muted small">' + esc(it.zh) + '</div></div></div>' +
      '<div class="mic-area"><button class="mic" id="micBtn" data-a="ptMic" aria-label="说话">' + I("mic") + '</button><div class="small muted" id="micTip">点击麦克风，读完自动打分</div><div class="heard en" id="heard"></div></div>';
  } else {
    var opts = it.opts.concat(["不知道"]);
    h += '<div class="opts">' + opts.map(function (o, i) { return '<button class="opt ' + (it.type === "scenario" ? "en" : "") + (i === opts.length - 1 ? " idk" : "") + '" data-a="ptSel" data-i="' + i + '"><span class="k">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>'; }).join("") + '</div>';
  }
  h += '</div><div class="lesson-foot" id="lfoot">' + (it.type === "speak" ? '<button class="btn ghost" data-a="ptSkip">现在不方便说话，跳过</button>' : '<button class="btn" id="checkBtn" data-a="ptNext" disabled>下一题</button>') + '</div></div></div>';
  U.$("#view").innerHTML = h;
  if (it.type === "listen") setTimeout(function () { TTS.speak(it.audio); }, 250);
  if (it.type === "vocab" && S.settings.autoplay) setTimeout(function () { TTS.speak(it.say); }, 250);
}
function answer(ok, extra) {
  T.resp.push({ it: T.cur, ok: !!ok, type: T.cur.type, extra: extra });
  next();
}
function result() {
  var e = eap(T.resp), li = PT.levelOf(e.theta), lv = LEVELS[li];
  var sk = {}; T.resp.forEach(function (r) { var k = r.type; sk[k] = sk[k] || [0, 0]; sk[k][1]++; if (r.ok) sk[k][0]++; });
  var prev = S.placement;
  S.placement = { theta: Math.round(e.theta * 100) / 100, se: Math.round(e.se * 100) / 100, level: lv.cefr, li: li, date: U.today(), n: T.resp.length, skills: sk, kind: T.kind,
    history: ((prev && prev.history) || []).concat([{ d: U.today(), th: Math.round(e.theta * 100) / 100, lv: lv.cefr, k: T.kind }]).slice(-12) };
  if (/^stage/.test(T.kind)) { S.stageTests = S.stageTests || {}; S.stageTests[T.kind] = U.today(); }
  G.Store.save();
  var cur = Prog.current().u;
  var canJump = lv.start > cur;
  var names = { vocab: "词汇", listen: "听力", scenario: "情景应对", speak: "口语" };
  var pos = Math.round((e.theta + 3) / 6 * 100);
  var h = '<div class="lesson-wrap"><div class="lesson"><div class="lesson-body" style="padding-top:28px">' +
    '<div class="center"><div style="font-size:54px">📊</div><div class="muted">测评完成 · ' + T.resp.length + ' 题</div>' +
    '<div class="lv-badge">' + esc(lv.cefr) + '</div><h2 style="margin:4px 0">你的水平：' + esc(lv.name) + '</h2></div>' +
    '<div class="lv-scale"><div class="lv-track">' + LEVELS.map(function (x, i) { return '<span class="' + (i === li ? "on" : "") + '">' + x.cefr + '</span>'; }).join("") + '</div><div class="lv-dot" style="left:' + U.clamp(pos, 3, 97) + '%"></div></div>' +
    (prev && prev.theta != null && T.kind !== "first" ? '<div class="small center muted" style="margin:6px 0">上次 ' + esc(prev.level) + '（' + esc(prev.date) + '）→ 这次 ' + esc(lv.cefr) + (e.theta > prev.theta + 0.15 ? ' 📈 进步了！' : '') + '</div>' : '') +
    '<div class="card"><div style="line-height:1.7">' + esc(lv.desc) + '</div></div>' +
    '<div class="card"><b>各项表现</b>' + Object.keys(names).filter(function (k) { return sk[k]; }).map(function (k) {
      var r = sk[k][0] / sk[k][1];
      return '<div class="sk-row"><span>' + names[k] + '</span><div class="sk-bar"><div style="width:' + Math.round(r * 100) + '%"></div></div><span class="small muted">' + sk[k][0] + '/' + sk[k][1] + '</span></div>';
    }).join("") + weakTip(sk) + '</div>';
  if (S.purpose && PURPOSE[S.purpose]) {
    var rec = PURPOSE[S.purpose].units.map(function (id) { return UNITS.filter(function (u) { return u.id === id; })[0]; }).filter(Boolean);
    h += '<div class="card"><b>' + PURPOSE[S.purpose].icon + ' 按你的目标“' + esc(PURPOSE[S.purpose].name) + '”，重点推荐</b><div class="rec-list">' + rec.map(function (u) { return '<span class="chip">' + G.App.unitEmoji(u) + ' ' + u.n + '. ' + esc(u.title) + '</span>'; }).join("") + '</div><div class="small muted" style="margin-top:6px">学习路线上会用 ⭐ 标出来。</div></div>';
  }
  h += '</div><div class="lesson-foot">' +
    (canJump ? '<button class="btn" data-a="ptApply" data-s="' + lv.start + '">从第 ' + UNITS[lv.start].n + ' 单元开始（' + esc(UNITS[lv.start].title) + '）</button><button class="btn ghost" data-a="ptDone">' + (cur === 0 ? "还是从第 1 单元开始" : "保持现在的进度") + '</button>'
      : '<button class="btn" data-a="ptDone">继续学习</button>') + '</div></div></div>';
  U.$("#view").innerHTML = h;
  G.SFX("win");
}
function weakTip(sk) {
  var tips = { vocab: "词汇偏弱：多用“练习 → 单词”和复习功能，每天学 8 个新词。", listen: "听力偏弱：每课先用“盲听”模式听对话，再看中文。", scenario: "情景应对偏弱：多做“练习 → 情景模拟”。", speak: "口语偏弱：每天做影子跟读，红色的词点开慢速听。" };
  var worst = null, wr = 2;
  Object.keys(sk).forEach(function (k) { var r = sk[k][0] / sk[k][1]; if (sk[k][1] >= 2 && r < wr) { wr = r; worst = k; } });
  return worst && wr < 0.7 ? '<div class="box tip small" style="margin-top:10px"><div class="lbl">' + I("bulb") + '建议</div>' + tips[worst] + '</div>' : '';
}
PT.apply = function (start) {
  for (var i = 0; i < start; i++) {
    var p = Prog.unit(UNITS[i].id);
    if (!p.done[4]) { for (var d = 0; d < 5; d++) p.done[d] = true; p.skipped = true; }
  }
  G.Store.save();
};
PT.close = function () {
  PT.active = false; T = null; TTS.stop(); ASR.cancel();
  G.App.closeSheet();
  if (!S.onboarded) { S.onboarded = true; G.Store.save(); }
  G.App.tab = "learn"; G.App.exitLesson();
};
PT.onBack = function () {
  if (!T || T.n <= 1 || !T.cur) { PT.close(); return true; }
  G.App.sheet('<h3>退出测评？</h3><p>测评不保存进度，下次需要重新开始。</p><button class="btn" data-a="sheetClose">继续测评</button><button class="btn ghost" data-a="ptQuit">退出</button>');
  return true;
};
PT._dbg = function () { return T; };

function micTap() {
  var btn = U.$("#micBtn"); if (!btn) return;
  if (btn.classList.contains("on")) { ASR.stop(); return; }
  var it = T.cur;
  TTS.stop(); btn.classList.add("on"); U.$("#micTip").textContent = "正在录音… 整句读完后再点一下麦克风提交";
  ASR.listen(function (p, st) { if (st === "scoring") { var tp = U.$("#micTip"); if (tp) tp.textContent = "正在评分…"; return; } var h = U.$("#heard"); if (h) h.textContent = (p || [])[0] || ""; }, it.en).then(function (r) {
    if (!T || T.cur !== it) return;
    btn.classList.remove("on");
    if (!r.ok) {
      if (r.code === "cancel") return;
      if (r.code === "nomatch" || r.code === "timeout") { U.$("#micTip").textContent = "没听清，再读一次（离手机近一点）"; return; }
      U.$("#micTip").textContent = "评分暂不可用，这题跳过"; setTimeout(function () { if (T && T.cur === it) { T.speakOk = false; T.n--; next(); } }, 900); return;
    }
    var res = Score.judge(it.en, r);
    S.stats.speak++;
    U.$("#micTip").innerHTML = '<span class="score">' + res.score + '</span> 分';
    U.$("#heard").innerHTML = res.words.map(function (w) { return '<span class="w-' + (w.st || (w.ok ? "ok" : "no")) + '">' + esc(w.w) + '</span>'; }).join(" ");
    setTimeout(function () { if (T && T.cur === it) answer(res.score >= 70, res.score); }, 1100);
  });
}

Object.assign(G.App.actions, {
  ptStart: function (el) { G.App.closeSheet(); PT.start(el.dataset.k || "first"); },
  ptSel: function (el) {
    T.sel = +el.dataset.i;
    U.$$(".opt").forEach(function (b) { b.classList.remove("sel"); }); el.classList.add("sel");
    U.$("#checkBtn").disabled = false; G.haptic();
  },
  ptNext: function () {
    if (!T || T.sel == null) return;
    var opts = T.cur.opts.concat(["不知道"]);
    answer(opts[T.sel] === T.cur.ans);
  },
  ptSkip: function () { if (!T) return; ASR.cancel(); T.speakOk = false; T.n--; T.cur.used = true; next(); },
  ptMic: micTap,
  ptClose: function () { PT.onBack(); },
  ptQuit: function () { PT.close(); },
  ptApply: function (el) { PT.apply(+el.dataset.s); G.App.toast("已为你解锁前面的单元"); PT.close(); },
  ptDone: function () { PT.close(); },
  setPurpose: function (el) { S.purpose = el.dataset.v; G.Store.save(); G.App.render(); }
});
})();
