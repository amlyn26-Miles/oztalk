/* OzTalk lesson engine: exercise types, feedback, speaking, builders */
(function () {
"use strict";
var G = window, esc = U.esc, I = U.icon;

var L = null; // active lesson
var Lesson = G.Lesson = {};

Lesson.active = function () { return !!L; };
Lesson._dbg = function () { return L; };

Lesson.start = function (opt) {
  TTS.stop();
  var list = opt.exercises.filter(Boolean);
  L = {
    title: opt.title || "", kind: opt.kind || "learn", items: list, idx: 0, total: list.length,
    correct: 0, wrong: 0, graded: 0, combo: 0, maxCombo: 0, requeue: opt.requeue !== false, retried: {},
    passMark: opt.passMark || 0, onFinish: opt.onFinish, t0: Date.now(), xp: opt.xp || 10, speakSkip: false
  };
  G.App.enterLesson();
  render();
};

Lesson.quit = function () {
  TTS.stop(); ASR.cancel();
  if (Rec.state === "rec") Rec.stop();
  L = null; G.App.exitLesson();
};

Lesson.onBack = function () {
  var fb = U.$(".feedback.show");
  confirmQuit();
  return true;
};

function confirmQuit() {
  if (!L) return;
  if (L.idx === 0 && L.graded === 0) { Lesson.quit(); return; }
  G.App.sheet('<h3>确定要退出吗？</h3><p>这一课的进度不会保存。坚持一下，马上就学完了！</p>' +
    '<button class="btn" data-a="sheetClose">继续学习</button>' +
    '<button class="btn ghost" data-a="lessonQuit">退出</button>');
}

function cur() { return L.items[L.idx]; }
function isGraded(ex) { return ["mc", "build", "match", "speak", "roleplay", "recall", "scenario"].indexOf(ex.type) >= 0; }

// ------------------------------------------------------------------ render
function render() {
  if (!L) return;
  if (L.idx >= L.items.length) { finish(); return; }
  var ex = cur();
  ex._s = { sel: null, done: false };
  var pct = Math.round(100 * L.idx / Math.max(1, L.items.length));
  var html = '<div class="lesson-wrap"><div class="lesson">' +
    '<div class="lesson-top"><button class="icon-btn" data-a="lessonClose" aria-label="退出">' + I("x") + '</button>' +
    '<div class="prog"><div style="width:' + pct + '%"></div></div>' +
    '<div class="combo">' + (L.combo >= 3 ? I("bolt", "fill") + L.combo : "") + '</div></div>' +
    '<div class="lesson-body" id="lbody">' + T[ex.type].body(ex) + '</div>' +
    '<div class="lesson-foot" id="lfoot">' + foot(ex) + '</div></div>' +
    '<div class="feedback" id="fb"></div></div>';
  U.$("#view").innerHTML = html;
  U.$("#lbody").scrollTop = 0;
  if (T[ex.type].mount) T[ex.type].mount(ex);
}

function foot(ex) {
  if (T[ex.type].foot) return T[ex.type].foot(ex);
  if (!isGraded(ex)) return '<button class="btn" data-a="next">继续</button>';
  return '<button class="btn" id="checkBtn" data-a="check" disabled>检查</button>';
}
function enableCheck(on) { var b = U.$("#checkBtn"); if (b) b.disabled = !on; }

function feedback(ok, html, opts) {
  opts = opts || {};
  var ex = cur(); ex._s.done = true;
  if (opts.graded !== false) grade(ex, ok);
  var fb = U.$("#fb");
  var title = ok ? (opts.title || praise()) : (opts.title || "正确答案：");
  fb.className = "feedback " + (ok ? "ok" : "no");
  fb.innerHTML = '<h4>' + I(ok ? "check" : "x") + esc(title) + '</h4>' +
    (html ? '<div class="fb-body">' + html + '</div>' : '') +
    '<button class="btn ' + (ok ? "" : "red") + '" data-a="next">继续</button>';
  requestAnimationFrame(function () { fb.classList.add("show"); });
  U.$("#lfoot").style.visibility = "hidden";
  G.SFX(ok ? "ok" : "no"); G.haptic(ok ? "tap" : "long");
}
function praise() { var p = ["答对了！", "太棒了！", "Good on ya!", "漂亮！", "Too easy!", "很好！"]; return p[Math.floor(Math.random() * p.length)]; }

function grade(ex, ok) {
  if (ex._graded) return; ex._graded = true;
  L.graded++; S.stats.answered++;
  if (ok) { L.correct++; L.combo++; S.stats.correct++; L.maxCombo = Math.max(L.maxCombo, L.combo); }
  else {
    L.wrong++; L.combo = 0;
    if (L.requeue && !L.retried[L.idx] && ex.type !== "speak" && ex.type !== "roleplay") {
      L.retried[L.idx] = true;
      var copy = {}; for (var k in ex) if (k.charAt(0) !== "_") copy[k] = ex[k];
      copy.retry = true; L.items.push(copy);
    }
  }
  if (ex.cardId && ex.type !== "recall") {
    S.cards[ex.cardId] = FSRS.review(S.cards[ex.cardId], ok ? 3 : 1);
    if (L.kind === "review") S.stats.reviews++;
  }
}

function next() {
  TTS.stop();
  if (!L) return;
  L.idx++;
  // skip speaking tasks if user turned speaking off
  while (L && L.idx < L.items.length && L.items[L.idx].type === "speak" && Date.now() < S.noSpeakUntil) L.idx++;
  render();
}

function finish() {
  var ms = Date.now() - L.t0;
  var score = L.graded ? Math.round(100 * (L.graded - L.wrong) / L.graded) : 100;
  if (L.kind === "test") score = L.graded ? Math.round(100 * L.correct / L.graded) : 0;
  var passed = !L.passMark || score >= L.passMark;
  var perfect = L.wrong === 0 && L.graded > 0;
  var xp = passed ? L.xp + (perfect ? 5 : 0) : 3;
  S.stats.lessons++; if (perfect) S.stats.perfect++;
  S.stats.minutes += Math.round(ms / 60000);
  var r = Prog.addXP(xp);
  var res = { score: score, passed: passed, perfect: perfect, xp: xp, ms: ms, correct: L.correct, graded: L.graded };
  var cb = L.onFinish;
  if (cb) try { cb(res); } catch (e) { console.error(e); }
  Store.save();
  var secs = Math.round(ms / 1000), time = Math.floor(secs / 60) + ":" + U.pad(secs % 60);
  var head = L.kind === "test" ? (passed ? "测验通过！" : "差一点点！") : (perfect ? "完美一课！" : "课程完成！");
  var emoji = L.kind === "test" ? (passed ? "🏆" : "💪") : (perfect ? "🌟" : "🎉");
  var sub = L.kind === "test" ? (passed ? "得分 " + score + " 分，下一单元已解锁。" : "得分 " + score + " 分，70 分过关。再听一遍对话，明天再来！") : (r.goalHit ? "今日目标达成！连续学习 " + Prog.streak() + " 天 🔥" : "坚持就是胜利，明天继续！");
  U.$("#view").innerHTML = '<div class="lesson"><div class="done-screen">' +
    '<div class="trophy">' + emoji + '</div><h2>' + esc(head) + '</h2><div class="muted">' + esc(sub) + '</div>' +
    '<div class="stat-boxes"><div class="stat-box"><div class="t">经验值</div><div class="v">+' + xp + '</div></div>' +
    '<div class="stat-box g"><div class="t">' + (L.kind === "test" ? "得分" : "正确率") + '</div><div class="v">' + score + (L.kind === "test" ? "" : "%") + '</div></div>' +
    '<div class="stat-box b"><div class="t">用时</div><div class="v">' + time + '</div></div></div>' +
    '<button class="btn" data-a="lessonDone" style="max-width:420px">继续</button></div></div>';
  G.SFX(passed ? "win" : "no");
  L = null;
}

// ------------------------------------------------------------------ helpers
function audioBtns(text, big) {
  return '<button class="speak-btn' + (big ? " big" : "") + '" data-a="say" data-t="' + esc(text) + '" aria-label="播放">' + I("vol") + '</button>' +
    '<button class="speak-btn slow" data-a="saySlow" data-t="' + esc(text) + '" aria-label="慢速">' + I("slow") + '</button>';
}
function miniSay(text) { return '<button class="mini" data-a="say" data-t="' + esc(text) + '" aria-label="播放">' + I("vol") + '</button>'; }
Lesson.audioBtns = audioBtns; Lesson.miniSay = miniSay;
function autoSay(text) { if (S.settings.autoplay && text) setTimeout(function () { if (L) TTS.speak(text); }, 250); }
function toks(s) { return String(s).replace(/[.,!?;:]+(\s|$)/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean); }
function normEq(a, b) { return Score.norm(a).join(" ") === Score.norm(b).join(" "); }
function sentencePool() {
  var p = [];
  UNITS.forEach(function (u) { u.chunks.forEach(function (c) { p.push(c.en); }); });
  return p;
}

// ------------------------------------------------------------------ exercise types
var T = {};

T.scene = {
  body: function (ex) {
    var u = ex.unit, d = u.dialogue;
    return '<div class="center" style="margin-top:10px"><div style="font-size:56px">' + G.App.unitEmoji(u) + '</div>' +
      '<div class="chip pri" style="margin:8px 0">第 ' + u.n + ' 单元 · ' + esc(u.level) + '</div>' +
      '<div class="q-title" style="margin-bottom:4px">' + esc(u.title) + '</div><div class="muted en">' + esc(u.titleEn) + '</div></div>' +
      '<div class="box note" style="margin-top:20px"><div class="lbl">' + I("target") + '学完能做到</div>' + esc(u.goal) + '</div>' +
      '<div class="box" style="margin-top:10px"><div class="lbl">' + I("map") + '场景：' + esc(d.title) + '</div>' + esc(d.scene) +
      '<div class="small muted" style="margin-top:6px">角色：' + esc(d.roles.A) + ' ／ ' + esc(d.roles.B) + '</div></div>' +
      '<div class="box tip" style="margin-top:10px"><div class="lbl">' + I("bulb") + '学习方法</div>先完整听一遍，不懂没关系，抓住关键词猜意思。这叫“可理解输入”，听懂再开口。</div>';
  }
};

T.dialog = {
  body: function (ex) {
    return '<div class="q-title">听对话：' + esc(ex.unit.dialogue.title) + '</div>' +
      '<div class="toolbar"><button class="toggle" id="dlPlay" data-a="dlgPlay">' + I("play") + '播放全部</button>' +
      '<button class="toggle ' + (S.settings.zh ? "on" : "") + '" data-a="dlgZh">中文</button>' +
      '<button class="toggle" data-a="dlgSlow">' + I("slow") + '慢速</button></div>' +
      G.App.dialogHTML(ex.unit, { zh: S.settings.zh });
  },
  mount: function () { G.App.dialogMount(); }
};

T.intro = {
  body: function (ex) {
    var it = ex.item, kindName = it.root ? "词根 " + it.root + " = " + it.rootMean : it.kind === "idiom" ? (it.oz ? "澳洲习语" : "地道习语") : ({ word: "新单词", chunk: "新句块", aussie: "澳洲说法", upgrade: "词汇升级" }[it.kind] || "新内容");
    var h = '<div class="intro-card"><div class="kind"><span class="chip ' + (it.kind === "aussie" || it.oz ? "gold" : "pri") + '">' + esc(kindName) + '</span></div>';
    if (it.kind === "upgrade") h += Lesson.sayCard(it);
    h += '<div class="row" style="justify-content:center">' + audioBtns(it.en) + '</div>' +
      '<div class="word en">' + esc(it.en) + '</div>' + (it.ipa ? '<div class="ipa">/' + esc(it.ipa) + '/</div>' : '') +
      '<div class="meaning">' + esc(it.zh) + '</div>';
    if (it.parts) h += '<div class="box root-box"><div class="lbl">' + I("bulb") + '词根拆解</div>' + esc(it.parts) + '</div>';
    if (it.ex) h += '<div class="box"><div class="lbl">例句</div><div class="ex-line">' + miniSay(it.ex) + '<div><div class="en">' + esc(it.ex) + '</div>' + (it.exZh ? '<div class="small muted">' + esc(it.exZh) + '</div>' : '') + '</div></div></div>';
    if (it.note) h += '<div class="box note"><div class="lbl">' + I("info") + '用法</div>' + esc(it.note) + '</div>';
    if (it.tip && !it.parts) h += '<div class="box tip"><div class="lbl">' + I("bulb") + '记忆技巧</div>' + esc(it.tip) + '</div>';
    return h + '</div>';
  },
  mount: function (ex) { autoSay(ex.item.en); }
};

T.tip = {
  body: function (ex) {
    return '<div class="center" style="font-size:52px;margin-top:10px">💡</div><div class="q-title center">' + esc(ex.title) + '</div>' +
      '<div class="box tip" style="font-size:16px;line-height:1.7">' + esc(ex.body) + '</div>';
  }
};

T.pattern = {
  body: function (ex) {
    var p = ex.p;
    var h = '<div class="q-title">句型替换</div><div class="pattern-chip en">' + esc(p.p).replace(/___/g, '<span class="blank">___</span>') + '<div class="small muted" style="font-weight:600;margin-top:4px">' + esc(p.zh) + '</div></div>' +
      '<div class="muted small" style="margin-bottom:6px">听示范，替换空格里的词，再大声说一遍：</div><div class="card flat" style="padding:4px 14px">';
    p.slots.forEach(function (s) {
      var en = Lesson.fill(p.p, s[0]), zh = Lesson.fill(p.zh, s[1]);
      h += '<div class="sub-row">' + miniSay(en) + '<div class="grow"><div class="en" style="font-weight:700">' + esc(en) + '</div><div class="small muted">' + esc(zh) + '</div></div></div>';
    });
    return h + '</div><div class="box tip"><div class="lbl">' + I("bulb") + '为什么练替换？</div>固定句型 + 替换词 = 无限句子。先把句型说熟，再换词，开口就不用想语法。</div>';
  },
  mount: function (ex) { autoSay(Lesson.fill(ex.p.p, ex.p.slots[0][0])); }
};
Lesson.fill = function (pat, slot) {
  var parts = String(slot).split(" / "), i = 0;
  return pat.replace(/___/g, function () { var v = parts[i] != null ? parts[i] : parts[parts.length - 1]; i++; return v; });
};

// multiple choice
T.mc = {
  body: function (ex) {
    var h = '<div class="q-title">' + esc(ex.q) + '</div>';
    if (ex.ctx) h += '<div class="q-ctx">' + I("map") + '<div>' + esc(ex.ctx) + '</div></div>';
    if (ex.audio) h += '<div class="prompt-box">' + audioBtns(ex.audio) + (ex.showText ? '<div class="bubble en grow">' + esc(ex.audio) + '</div>' : '') + '</div>';
    else if (ex.prompt) h += '<div class="prompt-box"><div class="bubble grow ' + (ex.promptLang === "en" ? "en" : "") + '" style="font-size:19px;font-weight:700">' + esc(ex.prompt) + '</div></div>';
    h += '<div class="opts">';
    ex.opts.forEach(function (o, i) { h += '<button class="opt ' + (ex.optLang === "en" ? "en" : "") + '" data-a="mcSel" data-i="' + i + '"><span class="k">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>'; });
    return h + '</div>';
  },
  mount: function (ex) { if (ex.audio) autoSay(ex.audio); },
  check: function (ex) {
    var ok = ex._s.sel === ex.ans;
    U.$$(".opt").forEach(function (b, i) { b.disabled = true; if (i === ex.ans) b.classList.add("good"); else if (i === ex._s.sel) b.classList.add("bad"); });
    var html = ok ? "" : '<div class="' + (ex.optLang === "en" ? "en" : "") + '">' + esc(ex.opts[ex.ans]) + '</div>';
    if (ex.why) html += '<div class="small" style="margin-top:4px">' + esc(ex.why) + '</div>';
    if (ex.optLang === "en") TTS.speak(ex.opts[ex.ans]);
    feedback(ok, html);
  }
};
T.scenario = {
  body: function (ex) {
    var h = '<div class="q-title">情景：你会怎么说？</div><div class="q-ctx">' + I("map") + '<div>' + esc(ex.ctx) + '</div></div>';
    if (ex.say) h += '<div class="dl A" style="margin-bottom:16px"><div class="av">' + I("users") + '</div><div class="bub"><div class="en">' + esc(ex.say) + '</div></div>' + miniSay(ex.say) + '</div>';
    h += '<div class="opts">';
    ex.order.forEach(function (oi, i) { h += '<button class="opt ' + (ex.zhOpts ? "" : "en") + '" data-a="mcSel" data-i="' + i + '"><span class="k">' + (i + 1) + '</span><span>' + esc(ex.opts[oi]) + '</span></button>'; });
    return h + '</div>';
  },
  mount: function (ex) { if (ex.say && ex.say.charAt(0) !== "(") autoSay(ex.say); },
  check: function (ex) {
    var correctPos = ex.order.indexOf(ex.a);
    var ok = ex._s.sel === correctPos;
    U.$$(".opt").forEach(function (b, i) { b.disabled = true; if (i === correctPos) b.classList.add("good"); else if (i === ex._s.sel) b.classList.add("bad"); });
    if (!ex.zhOpts) TTS.speak(ex.opts[ex.a]);
    feedback(ok, (ok ? "" : '<div class="en">' + esc(ex.opts[ex.a]) + '</div>') + '<div class="small" style="margin-top:4px">' + esc(ex.why) + '</div>');
  }
};

// build sentence from tiles
T.build = {
  body: function (ex) {
    if (!ex._tiles) {
      var words = toks(ex.target);
      var extra = [];
      sentencePool().forEach(function (s) { toks(s).forEach(function (w) { extra.push(w); }); });
      var lower = words.map(function (w) { return w.toLowerCase(); });
      extra = U.pick(extra.filter(function (w) { return lower.indexOf(w.toLowerCase()) < 0; }), Math.min(4, Math.max(2, Math.round(words.length / 2))));
      ex._tiles = U.shuffle(words.concat(extra));
    }
    ex._s.picked = [];
    var h = '<div class="q-title">' + (ex.listen ? "听写：点词组成你听到的句子" : "用英语怎么说？") + '</div>';
    if (ex.listen) h += '<div class="prompt-box">' + audioBtns(ex.target) + '</div>';
    else h += '<div class="prompt-box"><div class="bubble grow" style="font-size:18px;font-weight:700">' + esc(ex.zh) + '</div></div>';
    h += '<div class="answer-line en" id="ansLine"></div><div class="tiles en" id="tiles">';
    ex._tiles.forEach(function (w, i) { h += '<button class="tile" data-a="tile" data-i="' + i + '">' + esc(w) + '</button>'; });
    return h + '</div>';
  },
  mount: function (ex) { if (ex.listen) autoSay(ex.target); },
  check: function (ex) {
    var ans = ex._s.picked.map(function (i) { return ex._tiles[i]; }).join(" ");
    var ok = normEq(ans, ex.target);
    U.$$(".tile").forEach(function (b) { b.disabled = true; });
    TTS.speak(ex.target);
    feedback(ok, ok ? '<div class="en">' + esc(ex.target) + '</div>' + (ex.zh && ex.listen ? '<div class="small">' + esc(ex.zh) + '</div>' : '') : '<div class="en">' + esc(ex.target) + '</div>' + (ex.zh ? '<div class="small">' + esc(ex.zh) + '</div>' : ''));
  }
};
function renderAnswerLine(ex) {
  var line = U.$("#ansLine"); if (!line) return;
  line.innerHTML = ex._s.picked.map(function (i, k) { return '<button class="tile" data-a="untile" data-k="' + k + '">' + esc(ex._tiles[i]) + '</button>'; }).join("");
  U.$$("#tiles .tile").forEach(function (b) { b.classList.toggle("used", ex._s.picked.indexOf(+b.dataset.i) >= 0); });
  enableCheck(ex._s.picked.length > 0);
}

// match pairs
T.match = {
  body: function (ex) {
    if (!ex._L) { ex._L = U.shuffle(ex.pairs.map(function (p, i) { return i; })); ex._R = U.shuffle(ex.pairs.map(function (p, i) { return i; })); }
    ex._s.left = null; ex._s.right = null; ex._s.matched = {}; ex._s.miss = 0;
    var h = '<div class="q-title">配对：点击对应的中英文</div><div class="match-grid">';
    for (var r = 0; r < ex.pairs.length; r++) {
      h += '<button class="opt en" data-a="mL" data-i="' + ex._L[r] + '">' + esc(ex.pairs[ex._L[r]][0]) + '</button>';
      h += '<button class="opt" data-a="mR" data-i="' + ex._R[r] + '">' + esc(ex.pairs[ex._R[r]][1]) + '</button>';
    }
    return h + '</div>';
  },
  foot: function () { return '<button class="btn" disabled id="checkBtn">全部配对后自动继续</button>'; }
};
function matchTap(ex, side, i, btn) {
  if (ex._s.matched[i] && ex._s.matched[i][side]) return;
  U.$$('.opt[data-a="m' + side + '"]').forEach(function (b) { b.classList.remove("sel"); });
  btn.classList.add("sel");
  if (side === "L") { ex._s.left = i; TTS.speak(ex.pairs[i][0]); } else ex._s.right = i;
  if (ex._s.left != null && ex._s.right != null) {
    var l = ex._s.left, r = ex._s.right;
    var bl = U.$('.opt[data-a="mL"][data-i="' + l + '"]'), br = U.$('.opt[data-a="mR"][data-i="' + r + '"]');
    if (l === r) {
      [bl, br].forEach(function (b) { b.classList.remove("sel"); b.classList.add("good"); });
      setTimeout(function () { bl.classList.add("gone"); br.classList.add("gone"); bl.disabled = br.disabled = true; }, 250);
      ex._s.matched[l] = { L: 1, R: 1 }; G.SFX("ok");
      if (Object.keys(ex._s.matched).length === ex.pairs.length) setTimeout(function () { feedback(ex._s.miss <= 1, ex._s.miss ? "错了 " + ex._s.miss + " 次" : "", { title: ex._s.miss <= 1 ? "全部配对！" : "配对完成" }); }, 450);
    } else {
      ex._s.miss++;
      [bl, br].forEach(function (b) { b.classList.remove("sel"); b.classList.add("bad"); });
      setTimeout(function () { bl.classList.remove("bad"); br.classList.remove("bad"); }, 450);
      G.SFX("no"); G.haptic("long");
    }
    ex._s.left = ex._s.right = null;
  }
}

// speaking (shadowing / recall)
T.speak = {
  body: function (ex) {
    ex._s.tries = 0; ex._s.reveal = !ex.recall;
    var h = '<div class="q-title">' + (ex.recall ? "看中文，说英文" : (ex.who ? "跟读：" + esc(ex.who) + "说" : "大声跟读这句")) + '</div>';
    if (ex.recall) {
      h += '<div class="bubble" style="font-size:19px;font-weight:700;margin-bottom:12px">' + esc(ex.zh) + '</div>' +
        '<div id="revealBox">' + (ex._s.reveal ? revealHTML(ex) : '<button class="toggle" data-a="reveal">' + I("eye") + '看答案</button>') + '</div>';
    } else {
      h += '<div class="prompt-box">' + audioBtns(ex.en) + '<div class="grow"><div class="big-en en">' + G.App.kw(ex.en) + '</div><div class="muted small">' + esc(ex.zh) + '</div></div></div>';
    }
    return h + '<div id="speakArea">' + G.Speak.area(ex) + '</div>';
  },
  mount: function (ex) { if (!ex.recall) autoSay(ex.en); },
  foot: function (ex) {
    return '<div class="row"><button class="btn ghost grow" data-a="speakSkip">跳过</button></div>' +
      '<div class="center"><button class="link-btn" data-a="noSpeak">现在不方便说话（15 分钟内跳过口语题）</button></div>';
  }
};
function revealHTML(ex) { return '<div class="prompt-box">' + audioBtns(ex.en) + '<div class="grow big-en en">' + G.App.kw(ex.en) + '</div></div>'; }

// role-play line
T.roleplay = {
  body: function (ex) {
    var u = ex.unit, lines = u.dialogue.lines, li = ex.li, mode = ASR.resolveMode();
    var prev = li > 0 && lines[li - 1].r === "A" ? lines[li - 1] : null;
    var me = lines[li];
    ex.en = me.en; ex.zh = me.zh;
    var h = '<div class="q-title">角色扮演：轮到你了</div><div class="dlg" style="margin-bottom:12px">';
    if (prev) h += '<div class="dl A"><div class="av">' + esc(u.dialogue.roles.A.charAt(0)) + '</div><div class="bub"><div class="who">' + esc(u.dialogue.roles.A) + '</div><div class="en">' + G.App.kw(prev.en) + '</div><div class="zh">' + esc(prev.zh) + '</div></div>' + miniSay(prev.en) + '</div>';
    h += '<div class="dl B pending"><div class="av">你</div><div class="bub">你想说：' + esc(me.zh) + '</div></div></div>';
    ex._useChoice = mode !== "asr" || Date.now() < S.noSpeakUntil;
    if (ex._useChoice) {
      if (!ex._opts) {
        var pool = [];
        UNITS.forEach(function (x) { x.dialogue.lines.forEach(function (l) { if (l.r === "B" && l.en !== me.en) pool.push(l.en); }); });
        ex._opts = U.shuffle([me.en].concat(U.pick(pool, 2)));
      }
      h += '<div class="opts">';
      ex._opts.forEach(function (o, i) { h += '<button class="opt en" data-a="mcSel" data-i="' + i + '"><span class="k">' + (i + 1) + '</span><span>' + esc(o) + '</span></button>'; });
      h += '</div>';
    } else {
      ex._s.tries = 0;
      h += '<div class="box note" style="margin-bottom:6px"><div class="lbl">' + I("bulb") + '提示</div><span class="en">' + esc(hint(me.en)) + '</span></div><div id="speakArea">' + G.Speak.area(ex) + '</div>';
    }
    return h;
  },
  mount: function (ex) {
    var lines = ex.unit.dialogue.lines;
    if (ex.li > 0 && lines[ex.li - 1].r === "A") autoSay(lines[ex.li - 1].en);
  },
  foot: function (ex) {
    if (ex._useChoice) return '<button class="btn" id="checkBtn" data-a="check" disabled>检查</button>';
    return '<button class="btn ghost" data-a="speakSkip">我说不出来，看答案</button>';
  },
  check: function (ex) {
    var ok = ex._opts[ex._s.sel] === ex.en;
    U.$$(".opt").forEach(function (b, i) { b.disabled = true; if (ex._opts[i] === ex.en) b.classList.add("good"); else if (i === ex._s.sel) b.classList.add("bad"); });
    TTS.speak(ex.en);
    feedback(ok, '<div class="en">' + esc(ex.en) + '</div><div class="small">' + esc(ex.zh) + '</div>');
  }
};
function hint(en) { return toks(en).map(function (w, i) { return i < 2 ? w : w.charAt(0) + "…"; }).join(" "); }

// review flashcard (self-rated, FSRS)
T.recall = {
  body: function (ex) {
    var it = ex.item; ex._s.shown = false;
    return '<div class="q-title">回忆：' + (ex.dir === "en" ? "这是什么意思？" : "用英语怎么说？") + '</div>' +
      '<div class="flash"><div class="small faint" style="margin-bottom:6px">' + esc(Items.kindName[it.kind] || "") + ' · ' + esc(it.src || "") + '</div>' +
      (ex.dir === "en" ? '<div class="big-en en">' + esc(it.en) + '</div>' : '<div style="font-size:22px;font-weight:800">' + esc(it.zh) + '</div>') +
      '<div id="flashBack" class="hidden" style="margin-top:16px;border-top:1px dashed var(--line);padding-top:14px">' +
      '<div class="row" style="justify-content:center;margin-bottom:8px">' + audioBtns(it.en) + '</div>' +
      (ex.dir === "en" ? '<div style="font-size:20px;font-weight:800">' + esc(it.zh) + '</div>' : '<div class="big-en en">' + esc(it.en) + '</div>') +
      (it.ex ? '<div class="small muted en" style="margin-top:8px">' + esc(it.ex) + '</div>' : '') + '</div></div>' +
      '<div class="center small muted" style="margin-top:12px">先在心里（或大声）说出答案，再翻开核对</div>';
  },
  mount: function (ex) { if (ex.dir === "en") autoSay(ex.item.en); },
  foot: function (ex) {
    return '<div id="rateFoot"><button class="btn blue" data-a="flip">显示答案</button></div>';
  }
};
function rateRow(ex) {
  var c = S.cards[ex.cardId];
  var lab = [1, 2, 3, 4].map(function (g) {
    if (g === 1) return "10分钟";
    var copy = c ? JSON.parse(JSON.stringify(c)) : null;
    var n = FSRS.review(copy, g); var d = Math.max(1, Math.round((n.due - Date.now()) / 86400000));
    return d + "天";
  });
  return '<div class="rate-row"><button class="r1" data-a="rate" data-g="1">忘了<small>' + lab[0] + '</small></button>' +
    '<button class="r2" data-a="rate" data-g="2">模糊<small>' + lab[1] + '</small></button>' +
    '<button class="r3" data-a="rate" data-g="3">记得<small>' + lab[2] + '</small></button>' +
    '<button class="r4" data-a="rate" data-g="4">很熟<small>' + lab[3] + '</small></button></div>';
}

// ------------------------------------------------------------------ speaking widget (shared)
var Speak = G.Speak = {};
Speak.area = function (ex) {
  var mode = ASR.resolveMode();
  ex._mode = mode;
  if (mode === "asr" && ASR.needModel()) {
    return '<div class="mic-area">' + ASR.modelBox() + '<button class="btn ghost" data-a="skipSpeak" style="width:100%;margin-top:8px">这题先跳过（不计分）</button></div>';
  }
  if (mode === "asr") {
    return '<div class="mic-area"><button class="mic" id="micBtn" data-a="micTap" aria-label="说话">' + I("mic") + '</button>' +
      '<div class="small muted" id="micTip">点击麦克风，说完自动打分</div><div class="heard en" id="heard"></div></div>';
  }
  var why = '<div class="box note small" style="width:100%;margin-bottom:10px"><div class="lbl">' + I("bulb") + '自动评分暂不可用</div>' + (ASR.lastError === "offline" ? "离线评分引擎启动失败，重启 App 后会自动重试。" : "评分引擎还没准备好，可以先跟读练习，这题不计分。") + '</div>';
  if (mode === "record") {
    return '<div class="mic-area">' + why + '<button class="mic" id="micBtn" data-a="recTap" aria-label="录音">' + I("mic") + '</button>' +
      '<div class="small muted" id="micTip">点击录音，说完再点一次停止</div>' +
      '<div id="cmp" class="hidden" style="width:100%"><div class="cmp-row" style="margin:6px 0 14px">' +
      '<button class="btn sm ghost" data-a="playMine">' + I("play") + '听我的</button>' +
      '<button class="btn sm ghost" data-a="say" data-t="' + esc(ex.en) + '">' + I("vol") + '听原音</button></div></div>' +
      '<button class="btn ghost" data-a="skipSpeak" style="width:100%">跳过此题（不计分）</button></div>';
  }
  return '<div class="mic-area">' + why + '<button class="btn ghost" data-a="skipSpeak" style="width:100%">跳过此题（不计分）</button></div>';
};

Speak.refresh = function () {
  if (!L) { G.App.render(); return; }
  var ex = cur(); if (!ex) return;
  if (ex.type === "roleplay") { render(); return; }
  var a = U.$("#speakArea"); if (a) a.innerHTML = Speak.area(ex);
};
Speak.micTap = function (ex) {
  var btn = U.$("#micBtn");
  if (btn.classList.contains("on")) { ASR.stop(); return; }
  G.App.ensureMic(function (ok) {
    if (!ok) return;
    TTS.stop();
    btn.classList.add("on"); U.$("#micTip").textContent = "正在听… 说完稍停一下"; U.$("#heard").textContent = "";
    ASR.listen(function (partial) { var h = U.$("#heard"); if (h) h.textContent = partial[0] || ""; }, ex.en).then(function (r) {
      if (!L || cur() !== ex) return;
      btn.classList.remove("on");
      if (!r.ok) {
        if (r.code === "cancel") return;
        if (r.code === "permission") { U.$("#micTip").textContent = "没有麦克风权限"; G.App.ensureMic(function () {}); return; }
        if (r.code === "nomatch" || r.code === "timeout") { U.$("#micTip").textContent = "没听清，再说一次（离手机近一点）"; return; }
        if (r.code === "busy") { U.$("#micTip").textContent = "识别忙，稍等再试"; return; }
        if (r.code === "missing" || r.code === "downloading") { Speak.refresh(); return; }
        if (r.code === "loading") { U.$("#micTip").textContent = "离线评分引擎正在准备（首次约 5–10 秒），请稍后再点麦克风"; return; }
        if (r.code === "audio") { U.$("#micTip").textContent = "麦克风被占用，请关闭其他录音 App 后再试"; return; }
        if (r.engine !== "offline" && ASR.engine() === "offline" && r.code !== "offline") { U.$("#micTip").textContent = "没听清，再说一次"; return; }
        ASR.degrade(r.code);
        G.App.toast("自动评分暂不可用，这题可以先跳过");
        U.$("#speakArea").innerHTML = Speak.area(ex);
        if (ex.type === "roleplay") render();
        return;
      }
      if (r.engine !== "offline" && (r.texts || []).some(function (t) { return /[\u4e00-\u9fa5]/.test(t); })) {
        ASR.degrade("lang");
        G.App.toast("本机系统语音识别只支持中文，自动评分暂不可用");
        U.$("#speakArea").innerHTML = Speak.area(ex);
        if (ex.type === "roleplay") render();
        return;
      }
      S.stats.speak++;
      var res = Score.compare(ex.en, r.texts, { words: r.words, gwords: r.gwords });
      ex._s.tries++;
      var words = res.words.map(function (w) { return '<span class="w-' + (w.st || (w.ok ? "ok" : "no")) + '">' + esc(w.w) + '</span>'; }).join(" ");
      var probs = res.problems && res.problems.length ? '<div class="probs"><span class="small muted">重点练：</span>' + res.problems.slice(0, 5).map(function (p) { return '<button class="chip-btn" data-a="saySlow" data-t="' + esc(p) + '">' + I("vol") + esc(p) + '</button>'; }).join("") + '</div>' : "";
      var mine = r.engine === "offline" ? '<button class="btn sm ghost" data-a="playMine" style="margin-top:8px">' + I("play") + '听我的录音</button>' : "";
      var pass = res.score >= 70;
      var col = pass ? "var(--pri)" : (res.score >= 40 ? "var(--gold-d)" : "var(--red)");
      U.$("#micTip").innerHTML = '<span class="score" style="color:' + col + '">' + res.score + '</span> 分';
      U.$("#heard").innerHTML = words + '<div class="small faint" style="margin-top:4px">识别为：' + esc(res.heard) + '</div>' + probs + mine +
        '<div class="legend small faint"><span class="w-ok">绿</span>=准确 <span class="w-weak">黄</span>=不够清晰 <span class="w-no">红</span>=没读出来/读错 <span class="w-skip">灰</span>=澳洲特有词不计分</div>';
      if (ex.type === "roleplay" && !ex._s.reveal) { ex._s.reveal = true; }
      if (pass) {
        feedback(true, '<div>' + words + '</div>', { title: (res.score >= 90 ? "发音很地道！" : "说得好！") + res.score + " 分" });
      } else if (ex._s.tries >= 2) {
        feedback(false, '<div class="en">' + words + '</div><div class="small">' + (res.problems && res.problems.length ? "重点练：" + esc(res.problems.slice(0, 5).join("、")) + "。" : "") + '先点慢速听，再跟读。</div>', { title: "再接再厉：" + res.score + " 分" });
      } else {
        U.$("#micTip").innerHTML += '　<span class="small">（70 分过关，再试一次）</span>';
        if (ex.type === "roleplay" || ex.recall) { var rb = U.$("#revealBox"); if (rb) rb.innerHTML = revealHTML(ex); }
      }
    });
  });
};

Speak.recTap = function (ex) {
  var btn = U.$("#micBtn");
  if (Rec.state === "rec") {
    Rec.stop().then(function (d) {
      btn.classList.remove("on"); btn.innerHTML = I("mic");
      if (d.type === "stopped") { S.stats.speak++; U.$("#micTip").textContent = "录好了，听听看"; U.$("#cmp").classList.remove("hidden"); Rec.play(); }
      else U.$("#micTip").textContent = "录音太短，再录一次";
    });
    return;
  }
  G.App.ensureMic(function (ok) {
    if (!ok) return;
    TTS.stop();
    Rec.start().then(function (d) {
      if (d.type !== "started") { U.$("#micTip").textContent = "无法录音（麦克风被占用？）"; return; }
      btn.classList.add("on"); btn.innerHTML = I("stop"); U.$("#micTip").textContent = "录音中… 说完点一下停止";
    });
  });
};

// ------------------------------------------------------------------ actions (lesson scope)
var A = Lesson.actions = {
  lessonClose: confirmQuit,
  lessonQuit: function () { G.App.closeSheet(); Lesson.quit(); },
  lessonDone: function () { G.App.exitLesson(); },
  next: next,
  check: function () { var ex = cur(); if (ex._s.done) return; T[ex.type].check(ex); },
  mcSel: function (el) {
    var ex = cur(); if (ex._s.done) return;
    ex._s.sel = +el.dataset.i;
    U.$$(".opt").forEach(function (b) { b.classList.remove("sel"); }); el.classList.add("sel");
    if (ex.optLang === "en" || ex.type === "roleplay" || (ex.type === "scenario" && !ex.zhOpts)) TTS.speak(el.textContent.replace(/^\d/, ""));
    enableCheck(true); G.haptic();
  },
  tile: function (el) {
    var ex = cur(); if (ex._s.done) return; var i = +el.dataset.i;
    if (ex._s.picked.indexOf(i) >= 0) return;
    ex._s.picked.push(i); renderAnswerLine(ex); G.haptic();
  },
  untile: function (el) { var ex = cur(); if (ex._s.done) return; ex._s.picked.splice(+el.dataset.k, 1); renderAnswerLine(ex); },
  mL: function (el) { matchTap(cur(), "L", +el.dataset.i, el); },
  mR: function (el) { matchTap(cur(), "R", +el.dataset.i, el); },
  micTap: function () { Speak.micTap(cur()); },
  recTap: function () { Speak.recTap(cur()); },
  playMine: function () { TTS.stop(); Rec.play(); },
  skipSpeak: function () { var ex = cur(); if (ex._s.done) return; if (Rec.state === "rec") Rec.stop(); next(); },
  speakSkip: function () {
    var ex = cur(); if (ex._s.done) return;
    ASR.cancel(); if (Rec.state === "rec") Rec.stop();
    if (ex.type === "roleplay") { TTS.speak(ex.en); feedback(false, '<div class="en">' + esc(ex.en) + '</div><div class="small">' + esc(ex.zh) + '</div>', { title: "参考说法：" }); }
    else { L.idx++; render(); }
  },
  noSpeak: function () { S.noSpeakUntil = Date.now() + 15 * 60000; Store.save(); G.App.toast("15 分钟内跳过口语题"); ASR.cancel(); var ex = cur(); if (ex.type === "speak") next(); },
  reveal: function () { var ex = cur(); ex._s.reveal = true; U.$("#revealBox").innerHTML = revealHTML(ex); TTS.speak(ex.en); },
  flip: function () {
    var ex = cur(); U.$("#flashBack").classList.remove("hidden"); TTS.speak(ex.item.en);
    U.$("#rateFoot").innerHTML = rateRow(ex);
  },
  rate: function (el) {
    var ex = cur(); var g = +el.dataset.g;
    S.cards[ex.cardId] = FSRS.review(S.cards[ex.cardId], g);
    S.stats.reviews++;
    ex._graded = true; L.graded++; S.stats.answered++;
    if (g >= 3) { L.correct++; S.stats.correct++; L.combo++; } else { L.wrong++; L.combo = 0; }
    if (g === 1 && !L.retried[L.idx]) { L.retried[L.idx] = true; L.items.push({ type: "recall", item: ex.item, cardId: ex.cardId, dir: ex.dir }); }
    Store.saveSoon(); next();
  }
};

// ------------------------------------------------------------------ builders
var B = Lesson.build = {};
function zhPool(u) { var p = []; UNITS.forEach(function (x) { x.dialogue.lines.forEach(function (l) { p.push(l.zh); }); x.chunks.forEach(function (c) { p.push(c.zh); }); }); return p; }
function mcEn2Zh(item, pool, opts) {
  opts = opts || {};
  var d = U.pick(pool.filter(function (z) { return z !== item.zh; }), 3);
  var all = U.shuffle([item.zh].concat(d));
  return { type: "mc", q: opts.listen ? "听一听，选出正确的意思" : "这是什么意思？", audio: opts.listen ? item.en : null, prompt: opts.listen ? null : item.en, promptLang: "en", opts: all, ans: all.indexOf(item.zh), cardId: opts.cardId };
}
function mcZh2En(item, pool, cardId) {
  var d = U.pick(pool.filter(function (e) { return e !== item.en; }), 3);
  var all = U.shuffle([item.en].concat(d));
  return { type: "mc", q: "选择正确的英文", prompt: item.zh, opts: all, ans: all.indexOf(item.en), optLang: "en", cardId: cardId };
}
Lesson.mcEn2Zh = mcEn2Zh; Lesson.mcZh2En = mcZh2En;
function allWordsEn() { var p = []; UNITS.forEach(function (u) { u.words.forEach(function (w) { p.push(w.en); }); }); LIB.wordGroups.forEach(function (g) { g.items.forEach(function (w) { p.push(w.en); }); }); return p; }
function allWordsZh() { var p = []; UNITS.forEach(function (u) { u.words.forEach(function (w) { p.push(w.zh); }); }); LIB.wordGroups.forEach(function (g) { g.items.forEach(function (w) { p.push(w.zh); }); }); return p; }
function chunksEn() { var p = []; UNITS.forEach(function (u) { u.chunks.forEach(function (c) { p.push(c.en); }); }); return p; }
function chunksZh() { var p = []; UNITS.forEach(function (u) { u.chunks.forEach(function (c) { p.push(c.zh); }); }); return p; }

// Day 1: 听懂对话 + 6 句块
B.day1 = function (u) {
  var ex = [{ type: "scene", unit: u }, { type: "dialog", unit: u }];
  var lines = u.dialogue.lines, zp = lines.map(function (l) { return l.zh; });
  U.pick(lines.map(function (l, i) { return i; }), 3).forEach(function (i) {
    var l = lines[i]; var d = U.pick(zp.filter(function (z) { return z !== l.zh; }), 3); var all = U.shuffle([l.zh].concat(d));
    ex.push({ type: "mc", q: "听对话里的一句，选出意思", audio: l.en, opts: all, ans: all.indexOf(l.zh) });
  });
  var items = u.chunks.map(function (c, i) { return Items.get("c:" + u.id + ":" + i); });
  for (var i = 0; i < items.length; i += 2) {
    ex.push({ type: "intro", item: items[i] }); ex.push({ type: "intro", item: items[i + 1] });
    ex.push(mcEn2Zh(items[i], chunksZh(), { listen: true }));
    ex.push(mcZh2En(items[i + 1], chunksEn()));
  }
  U.pick(items, 2).forEach(function (it) { ex.push({ type: "build", target: it.en, zh: it.zh }); });
  return ex;
};
// Day 2: 影子跟读
B.day2 = function (u) {
  var ex = [{ type: "tip", title: "影子跟读法", body: "听一句，马上模仿一句，像影子一样紧跟。重点模仿节奏、重音和语调，不用追求每个音都完美。觉得快就先点乌龟按钮听慢速。" }];
  var roles = u.dialogue.roles;
  u.dialogue.lines.forEach(function (l, i) {
    ex.push({ type: "speak", en: l.en, zh: l.zh, who: l.r === "A" ? roles.A : "你" });
    if (i === 3) { var c = Items.get("c:" + u.id + ":0"); ex.push({ type: "build", target: c.en, zh: c.zh, listen: true }); }
  });
  var c2 = Items.get("c:" + u.id + ":" + (2 + Math.floor(Math.random() * 4)));
  ex.push({ type: "build", target: c2.en, zh: c2.zh, listen: true });
  ex.push({ type: "match", pairs: U.pick(u.chunks, 5).map(function (c) { return [c.en, c.zh]; }) });
  return ex;
};
// Day 3: 句型替换
B.day3 = function (u) {
  var ex = [];
  u.patterns.forEach(function (p) {
    ex.push({ type: "pattern", p: p });
    var k = Math.floor(Math.random() * p.slots.length);
    var en = Lesson.fill(p.p, p.slots[k][0]), zh = Lesson.fill(p.zh, p.slots[k][1]);
    var opts = p.slots.map(function (s) { return Lesson.fill(p.p, s[0]); });
    var sh = U.shuffle(opts);
    ex.push({ type: "mc", q: "选出对应的英文", prompt: zh, opts: sh, ans: sh.indexOf(en), optLang: "en" });
    var k2 = (k + 1) % p.slots.length;
    ex.push({ type: "speak", en: Lesson.fill(p.p, p.slots[k2][0]), zh: Lesson.fill(p.zh, p.slots[k2][1]) });
  });
  u.patterns.forEach(function (p) {
    var s = p.slots[Math.floor(Math.random() * p.slots.length)];
    ex.push({ type: "build", target: Lesson.fill(p.p, s[0]), zh: Lesson.fill(p.zh, s[1]) });
  });
  return ex;
};
// Day 4: 回忆巩固（单词 + 澳洲说法 + 小贴士 + 句块回忆）
B.day4 = function (u) {
  var ex = [];
  var ws = u.words.map(function (w, i) { return Items.get("w:" + u.id + ":" + i); });
  for (var i = 0; i < ws.length; i += 2) {
    ex.push({ type: "intro", item: ws[i] }); ex.push({ type: "intro", item: ws[i + 1] });
    ex.push(mcEn2Zh(ws[i], allWordsZh(), { listen: true }));
    ex.push(mcZh2En(ws[i + 1], allWordsEn()));
  }
  ex.push({ type: "match", pairs: U.pick(u.words, 5).map(function (w) { return [w.en, w.zh]; }) });
  u.aussie.forEach(function (a, j) {
    var it = Items.get("a:" + u.id + ":" + j);
    ex.push({ type: "intro", item: it });
  });
  var a0 = Items.get("a:" + u.id + ":0"), a1 = Items.get("a:" + u.id + ":1");
  var slangZh = LIB.slang.map(function (s) { return s.zh; });
  ex.push(mcEn2Zh(a0, slangZh, {})); ex.push(mcEn2Zh(a1, slangZh, { listen: true }));
  ex.push({ type: "tip", title: u.tip.title, body: u.tip.body });
  U.pick(u.chunks, 3).forEach(function (c) { ex.push({ type: "speak", en: c.en, zh: c.zh, recall: true }); });
  return ex;
};
// Day 5: 情景测验
B.day5 = function (u, opts) {
  opts = opts || {};
  var ex = [];
  if (!opts.skipDialog) ex.push({ type: "dialog", unit: u });
  u.quiz.forEach(function (q) { ex.push({ type: "scenario", ctx: q.ctx, say: q.say, opts: q.opts, a: q.a, why: q.why, order: U.shuffle(q.opts.map(function (o, i) { return i; })), zhOpts: /[一-龥]/.test(q.opts[0]) }); });
  u.dialogue.lines.forEach(function (l, i) { if (l.r === "B") ex.push({ type: "roleplay", unit: u, li: i }); });
  return ex;
};
B.dayNames = ["听懂对话", "影子跟读", "句型替换", "回忆巩固", "情景测验"];
B.dayIcons = ["headphones", "mic", "replay", "brain", "trophy"];

// practice: learn a set of items (words / phrases / slang)
B.itemsLesson = function (items) {
  var ex = [];
  var isWord = items[0].kind === "word";
  var enPool = isWord ? allWordsEn() : items.concat(LIB.sentences).map(function (x) { return x.en; });
  var zhPoolArr = isWord ? allWordsZh() : items.concat(LIB.slang).concat(LIB.sentences).map(function (x) { return x.zh; });
  for (var i = 0; i < items.length; i += 2) {
    var a = items[i], b = items[i + 1];
    ex.push({ type: "intro", item: a }); if (b) ex.push({ type: "intro", item: b });
    ex.push(mcEn2Zh(a, zhPoolArr, { listen: true }));
    if (b) ex.push(mcZh2En(b, enPool));
  }
  if (items.length >= 4) ex.push({ type: "match", pairs: U.pick(items, Math.min(5, items.length)).map(function (x) { return [x.en, x.zh]; }) });
  U.pick(items, 2).forEach(function (x) { ex.push({ type: "speak", en: x.ex && isWord ? x.ex : x.en, zh: x.ex && isWord ? x.exZh : x.zh }); });
  return ex;
};
Lesson.sayCard = function (it) {
  return '<div class="say-card"><div class="sc-col"><span class="sc-tag no">Don\'t say</span><div class="sc-w en">' + esc(it.plain) + '</div></div>' +
    '<div class="sc-arrow">→</div><div class="sc-col"><span class="sc-tag yes">Say</span><div class="sc-w en yes">' + esc(it.en) + '</div></div></div>';
};
function mcUpgrade(it, pool, cardId) {
  var d = U.pick(pool.filter(function (e) { return e !== it.en; }), 3), all = U.shuffle([it.en].concat(d));
  return { type: "mc", q: "别再说 “" + it.plain + "”，换成更地道的说法：", prompt: it.zh, opts: all, ans: all.indexOf(it.en), optLang: "en", cardId: cardId, why: it.note };
}
function upgradePool() { var p = []; (LIB.upgrades || []).forEach(function (g) { g.items.forEach(function (x) { p.push(x.en); }); }); return p; }
function idiomPool(f) { var p = []; (LIB.idioms || []).forEach(function (g) { g.items.forEach(function (x) { p.push(x[f]); }); }); return p; }
// 词汇升级 / 词根 / 习语 卡片课
B.cardLesson = function (items, family) {
  var ex = [], kind = items[0].kind;
  var enPool = kind === "upgrade" ? upgradePool() : kind === "idiom" ? idiomPool("en") : (family || []).map(function (x) { return x.en; }).concat(allWordsEn());
  var zhPool = kind === "idiom" ? idiomPool("zh") : kind === "word" && family ? family.map(function (x) { return x.zh; }).concat(allWordsZh()) : allWordsZh();
  if (kind === "word" && family) { var r = items[0]; ex.push({ type: "tip", title: "词根 " + r.root + " = " + r.rootMean, body: "记住一个词根，就能猜出一串单词的意思。这一组单词都带 “" + r.root + "”：" + family.map(function (x) { return x.en; }).join("、") + "。先看拆解，再听、再说。" }); }
  for (var i = 0; i < items.length; i += 2) {
    var a = items[i], b = items[i + 1];
    ex.push({ type: "intro", item: a }); if (b) ex.push({ type: "intro", item: b });
    if (kind === "upgrade") { ex.push(mcUpgrade(a, enPool)); if (b) ex.push(mcEn2Zh(b, zhPool, { listen: true })); }
    else { ex.push(mcEn2Zh(a, zhPool, { listen: true })); if (b) ex.push(mcZh2En(b, enPool)); }
  }
  if (items.length >= 4) ex.push({ type: "match", pairs: U.pick(items, Math.min(5, items.length)).map(function (x) { return [kind === "upgrade" ? x.plain : x.en, kind === "upgrade" ? x.en : x.zh]; }) });
  U.pick(items, Math.min(3, items.length)).forEach(function (x) { ex.push({ type: "speak", en: x.ex || x.en, zh: x.exZh || x.zh }); });
  return ex;
};
// review session from due cards
B.review = function (ids) {
  var ex = [];
  ids.forEach(function (id, k) {
    var it = Items.get(id); if (!it) return;
    var r = k % 3;
    if (it.kind === "upgrade" && r !== 2) ex.push(mcUpgrade(it, upgradePool(), id));
    else if (it.kind === "idiom" && r === 0) ex.push(mcEn2Zh(it, idiomPool("zh"), { listen: true, cardId: id }));
    else if (it.kind === "idiom" && r === 1) ex.push(mcZh2En(it, idiomPool("en"), id));
    else if (it.kind === "word" && r === 0) ex.push(mcEn2Zh(it, allWordsZh(), { listen: true, cardId: id }));
    else if (it.kind === "word" && r === 1) ex.push(mcZh2En(it, allWordsEn(), id));
    else if (it.kind === "chunk" && r === 1 && toks(it.en).length <= 9) { ex.push({ type: "build", target: it.en, zh: it.zh, cardId: id }); }
    else ex.push({ type: "recall", item: it, cardId: id, dir: (k % 2 ? "zh" : "en") });
  });
  return ex;
};
// pronunciation drill
B.pron = function (p) {
  var ex = [{ type: "tip", title: p.title, body: p.body }];
  p.items.forEach(function (it, i) { ex.push({ type: "speak", en: it[0], zh: it[1] }); if (i === 1) { var all = U.shuffle(p.items.map(function (x) { return x[0]; })).slice(0, 4); if (all.indexOf(p.items[2][0]) < 0) all[0] = p.items[2][0]; all = U.shuffle(all); ex.push({ type: "mc", q: "听一听，是哪一个？", audio: p.items[2][0], opts: all, ans: all.indexOf(p.items[2][0]), optLang: "en" }); } });
  return ex;
};
// scenario simulation (all quiz + roleplay with choices)
B.scenario = function (u) { return B.day5(u, { skipDialog: true }); };
// dialogue roleplay only
B.roleplay = function (u) { var ex = []; u.dialogue.lines.forEach(function (l, i) { if (l.r === "B") ex.push({ type: "roleplay", unit: u, li: i }); }); return ex; };

})();
