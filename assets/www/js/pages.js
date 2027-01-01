/* OzTalk pages & app shell */
(function () {
"use strict";
var G = window, esc = U.esc, I = U.icon, tipLabel = function (t) { return G.tipLabel(t); };

var App = G.App = { tab: "learn", stack: [], mode: "main", seg: {} };
var EMOJI = { wave: "👋", cart: "🛒", coffee: "☕", health: "🩺", phone: "📞", school: "🏫", bus: "🚌", home: "🏠", work: "💼", bbq: "🍖", food: "🥑", money: "💳", sun: "☀️",
  bank: "🏦", pill: "💊", dinner: "🍽️", "return": "🔁", wifi: "📶", scissors: "✂️", siren: "🚨", brief: "🤝", gov: "🏛️", car: "🚗", key: "🔑", plane: "✈️", footy: "🏉", party: "🎉",
  people: "👨‍👩‍👧", town: "🏙️", weather: "🌦️", body: "🫀", clothes: "👕", kitchen: "🍳", feel: "😊", time: "🗓️", nature: "🌿", animal: "🐨", tech: "📱", law: "⚖️", edu: "🎓", sport: "⚽", jobs: "🧰", verbs: "🏃", adj: "✨", trip: "🧳", hard: "🎯", spotlight: "🎤", debate: "⚖️", meeting: "📋", handshake: "🤝", shield: "🛡️", speech: "🥂", townhall: "🏛️", thought: "💭" };
var STAGES = { 1: ["第一阶段 · 生活基础", "Pre-A1 → A2 · 打招呼、购物、看病、交通、租房、工作等 10 个日常场景"], 2: ["第二阶段 · 生活进阶", "A2 · 银行、药房、餐厅、退换货、手机网络、生活服务、紧急求助"], 3: ["第三阶段 · 工作与社会", "B1 · 求职面试、政府服务、开车保险、租房申请、旅行、运动和节日文化"], 4: ["第四阶段 · 高阶表达", "B1+ → B2 · 职场自我介绍、礼貌争论、会议发言、谈判加薪、维权、演讲致辞、社区发言、深度讨论"] };
App.STAGES = STAGES;
// ------------------------------------------------------------------ key words: 难词/重点词可点击，显示音标和中文
var KW = null, KW_EASY = { name: 1, street: 1, welcome: 1, family: 1, knock: 1, moved: 1, menu: 1, order: 1, bill: 1, stop: 1, shift: 1, invite: 1, guest: 1, host: 1, weather: 1, main: 1, data: 1, team: 1, match: 1, gate: 1, score: 1, role: 1, trim: 1, cash: 1, special: 1, frozen: 1, spell: 1, term: 1, fare: 1, rent: 1, cancel: 1, service: 1, tablet: 1, layers: 1, notice: 1, cleaner: 1, celebrate: 1, tradition: 1, income: 1, proof: 1, deposit: 1, dent: 1, mobile: 1, message: 1, available: 0 };
function kwBuild() {
  var map = {}, list = [];
  function add(it) { if (!it || !it.ipa) return; var k = it.en.toLowerCase(); if (map[k] || KW_EASY[k] || k.length < 4) return; map[k] = it.id; list.push(k); }
  LIB.wordGroups.forEach(function (g) { if (g.id === "hard") g.items.forEach(add); });
  Items.all().forEach(function (it) { if (it.kind === "word") add(it); });
  list.sort(function (a, b) { return b.length - a.length; });
  var re = new RegExp("\\b(" + list.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")(s|es|d|ed|ing)?\\b", "gi");
  KW = { map: map, re: re };
}
App.kw = function (text, skipId) {
  if (!text) return "";
  if (!KW) kwBuild();
  var out = "", last = 0, m, seen = {};
  KW.re.lastIndex = 0;
  while ((m = KW.re.exec(text))) {
    var id = KW.map[m[1].toLowerCase()];
    if (!id || id === skipId || seen[id]) continue;
    seen[id] = 1;
    out += esc(text.slice(last, m.index)) + '<span class="kw" data-a="kw" data-id="' + esc(id) + '">' + esc(m[0]) + '</span>';
    last = m.index + m[0].length;
  }
  return out + esc(text.slice(last));
};
App.unitEmoji = function (u) { return EMOJI[u.icon] || "📘"; };

// ------------------------------------------------------------------ shell
App.render = function () {
  var v = U.$("#view");
  if (App.mode === "lesson") return;
  if (!S.onboarded) { renderTabs(false); v.innerHTML = Pages.onboard(); return; }
  var top = App.stack[App.stack.length - 1];
  var html;
  if (top) { html = Pages[top.page](top.arg); renderTabs(false); }
  else { html = Pages[App.tab](); renderTabs(true); }
  v.innerHTML = html;
  if (!top && App.tab === "learn" && App.scrollToCur) { App.scrollToCur = false; var tip = U.$(".start-tip"); if (tip && (Prog.current().u > 0 || Prog.current().d > 1)) tip.parentNode.scrollIntoView({ block: "center" }); }
  if (App.after) { var f = App.after; App.after = null; f(); }
  if (!top && App.tab === "learn") ASR.askDownload();
};
function renderTabs(show) {
  var tb = U.$("#tabbar");
  document.body.classList.toggle("has-tabs", show);
  tb.classList.toggle("hidden", !show);
  if (!show) return;
  var due = Items.due().length;
  var tabs = [["learn", "learn", "学习"], ["practice", "practice", "练习"], ["review", "review", "复习"], ["me", "me", "我的"]];
  tb.innerHTML = tabs.map(function (t) {
    return '<button class="tab ' + (App.tab === t[0] ? "on" : "") + '" data-a="tab" data-v="' + t[0] + '">' + I(t[1]) + '<span>' + t[2] + '</span>' +
      (t[0] === "review" && due ? '<span class="dot">' + (due > 99 ? "99+" : due) + '</span>' : '') + '</button>';
  }).join("");
}
App.go = function (page, arg) { TTS.stop(); App.stack.push({ page: page, arg: arg, scroll: U.$("#view").scrollTop }); App.render(); U.$("#view").scrollTop = 0; };
App.back = function () { TTS.stop(); var p = App.stack.pop(); App.render(); if (p) U.$("#view").scrollTop = p.scroll || 0; };
App.enterLesson = function () { App.mode = "lesson"; renderTabs(false); };
App.exitLesson = function () { App.mode = "main"; TTS.stop(); if (!App.stack.length) App.scrollToCur = true; App.render(); };
App.onBack = function () {
  if (U.$("#overlay").classList.contains("show")) { App.closeSheet(); return true; }
  if (Lesson.active()) return Lesson.onBack();
  if (G.Placement && Placement.active) return Placement.onBack();
  if (App.mode === "lesson") { App.exitLesson(); return true; }
  if (App.stack.length) { App.back(); return true; }
  if (S.onboarded && App.tab !== "learn") { App.tab = "learn"; App.render(); return true; }
  return false;
};

App.sheet = function (html, onClose) {
  var o = U.$("#overlay");
  o.innerHTML = '<div class="sheet">' + html + '</div>';
  o.classList.add("show"); App._onSheetClose = onClose || null;
};
App.closeSheet = function () { var o = U.$("#overlay"); o.classList.remove("show"); o.innerHTML = ""; var f = App._onSheetClose; App._onSheetClose = null; if (f) f(); };
var toastT;
App.toast = function (msg) { var t = U.$("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2600); };

App.applyTheme = function () {
  var th = S.settings.theme, dark;
  if (th === "dark") dark = true; else if (th === "light") dark = false;
  else dark = G.hasNative ? !!G.native("systemDark") : (G.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  document.documentElement.style.setProperty("--fs", (S.settings.fs || 16) + "px");
  G.native("setBars", dark ? "#0E1116" : "#F6F7F9", !dark);
};

// microphone permission flow
App.ensureMic = function (cb) {
  if (Mic.granted()) { cb(true); return; }
  App.sheet('<div class="center" style="font-size:44px">🎙️</div><h3 class="center">需要麦克风权限</h3>' +
    '<p class="center">口语练习要听你说话，App 才能自动给你的发音打分。录音只保存在手机本地，不会上传。</p>' +
    '<button class="btn" data-a="micAllow">允许麦克风</button><button class="btn ghost" data-a="sheetClose">暂不开启</button>', function () { if (App._micCb) { var f = App._micCb; App._micCb = null; f(false); } });
  App._micCb = cb;
};
App.micAllow = function () {
  var cb = App._micCb; App._micCb = null; App.closeSheet();
  Mic.request().then(function (d) {
    if (d.granted) { App.toast("麦克风已开启"); cb && cb(true); return; }
    if (d.canAskAgain === false) {
      App.sheet('<h3>麦克风权限被关闭了</h3><p>请在系统设置里打开：设置 → 应用 → OzTalk澳式英语 → 权限 → 麦克风 → 允许。</p>' +
        '<button class="btn" data-a="openAppSettings">去设置</button><button class="btn ghost" data-a="sheetClose">先跳过口语</button>');
    } else App.toast("未获得麦克风权限，可以先点“跳过”");
    cb && cb(false);
  });
};

var ttsWarned = false;
App.ttsMissing = function () {
  if (ttsWarned) return; ttsWarned = true;
  App.sheet('<div class="center" style="font-size:44px">🔇</div><h3 class="center">没找到英语朗读引擎</h3>' + ttsHelp() +
    '<button class="btn" data-a="openTts">打开语音设置</button><button class="btn ghost" data-a="sheetClose">知道了</button>');
};
App.onTtsInfo = function () { if (!Lesson.active() && App.mode === "main" && (App.tab === "me" || !S.onboarded)) App.render(); };
function ttsHelp() {
  return '<p>OzTalk 用手机自带的“文字转语音”朗读英语。ColorOS 设置方法：<br>1. 应用商店搜索安装 <b>“Google 文字转语音”</b>（Speech Services by Google）；<br>2. 设置 → 系统设置 → 无障碍 → 文字转语音输出 → 首选引擎选它；<br>3. 在引擎设置里“安装语音数据”，选 <b>English (Australia)</b>。<br>回到 App 会自动检测。</p>';
}

// ------------------------------------------------------------------ dialogue player (shared by lesson & dialogue page)
var DP = { token: 0, slow: false, hide: false, zh: true, unit: null };
App.dialogHTML = function (u, opt) {
  opt = opt || {}; DP.unit = u; DP.zh = opt.zh !== false; DP.hide = !!opt.hide;
  var d = u.dialogue;
  return '<div class="dlg" id="dlg">' + d.lines.map(function (l, i) {
    var who = l.who || (l.r === "A" ? d.roles.A : d.roles.B);
    return '<div class="dl ' + l.r + (DP.hide ? " blur" : "") + (l.c != null ? " c" + l.c : "") + '" data-li="' + i + '"><div class="av">' + (l.r === "A" || d.roles.B !== "你" ? esc(who.charAt(0)) : "你") + '</div>' +
      '<div class="bub" data-a="dlLine" data-li="' + i + '"><div class="who">' + esc(who) + '</div><div class="en en-t">' + App.kw(l.en) + '</div>' +
      '<div class="zh' + (DP.zh ? "" : " hidden") + '">' + esc(l.zh) + '</div></div></div>';
  }).join("") + '</div>';
};
App.dialogMount = function () { DP.token++; };
function dlgStop() { DP.token++; TTS.stop(); U.$$(".dl.active").forEach(function (e) { e.classList.remove("active"); }); var b = U.$("#dlPlay"); if (b) b.innerHTML = I("play") + "播放全部"; }
function dlgPlayAll() {
  var b = U.$("#dlPlay");
  if (b && b.dataset.on === "1") { b.dataset.on = "0"; dlgStop(); return; }
  var tok = ++DP.token, lines = DP.unit.dialogue.lines, i = 0;
  if (b) { b.dataset.on = "1"; b.innerHTML = I("stop") + "停止"; }
  (function step() {
    if (tok !== DP.token || i >= lines.length) { if (tok === DP.token) { if (b) b.dataset.on = "0"; dlgStop(); } return; }
    U.$$(".dl.active").forEach(function (e) { e.classList.remove("active"); });
    var el = U.$('.dl[data-li="' + i + '"]'); if (!el) return;
    el.classList.add("active"); el.scrollIntoView({ block: "center", behavior: "smooth" });
    TTS.speak(lines[i].en, DP.slow).then(function () { i++; setTimeout(step, 380); });
  })();
}

// ------------------------------------------------------------------ helpers
function daily() {
  // 每日一句：优先从“经典对白句”里选，每天一句，带小对话和“字面 vs 真正意思”
  var pl = []; (LIB.plain || []).forEach(function (g) { pl = pl.concat(g.items); });
  if (pl.length) { var x = pl[U.hash(U.today()) % pl.length]; return { en: x.en, zh: x.zh, note: x.note, ex: x.ex, exZh: x.exZh, id: x.id }; }
  var pool = [];
  UNITS.forEach(function (u) { u.chunks.forEach(function (c) { pool.push({ en: c.en, zh: c.zh, note: c.note }); }); });
  LIB.sentences.forEach(function (s) { pool.push({ en: s.en, zh: s.zh, note: s.note }); });
  LIB.slang.slice(0, 40).forEach(function (s) { pool.push({ en: s.ex || s.en, zh: s.exZh || s.zh, note: s.en + " = " + s.zh }); });
  // 只选含有重点词（带音标和记忆方法）的句子
  var good = pool.filter(function (x) { return App.kwList(x.en).length > 0; });
  if (good.length) pool = good;
  return pool[U.hash(U.today()) % pool.length];
}
App.kwList = function (text) {
  if (!KW) kwBuild();
  var ids = [], m; KW.re.lastIndex = 0;
  while ((m = KW.re.exec(text || ""))) { var id = KW.map[m[1].toLowerCase()]; if (id && ids.indexOf(id) < 0 && Items.get(id) && Items.get(id).tip) ids.push(id); }
  return ids;
};
function dsBody(ds, compact) {
  var head = '<div class="row"><span class="chip gold">每日一句</span><div class="grow"></div>' + Lesson.miniSay(ds.en) + '</div><div class="en">' + App.kw(ds.en) + '</div><div class="small muted">' + esc(ds.zh) + '</div>';
  var more = (ds.ex ? '<div class="ds-ex"><div class="small">' + esc(ds.ex) + '</div><div class="small muted">' + esc(ds.exZh || "") + '</div></div>' : '') +
    (ds.note ? '<div class="small faint" style="margin-top:4px">' + (ds.id ? '字面 vs 真正意思：' : '') + esc(ds.note) + '</div>' : '') + dsWords(ds.en) +
    (ds.id ? '<div class="row" style="gap:8px;margin-top:8px">' + (S.cards[ds.id] ? '<span class="chip">已加入复习</span>' : '<button class="chip-btn" data-a="addCardKeep" data-id="' + esc(ds.id) + '">+ 加入复习</button>') + '<button class="chip-btn" data-a="go" data-v="plain">更多经典对白 ›</button></div>' : '');
  if (!compact) return head + more;
  // 学习页上默认收起：只占两三行，“继续学习”和每日一句一屏都能看到；点开再看重点词、音标和记忆技巧
  var n = App.kwList(ds.en).length;
  return head + (more ? '<details class="ds-more"><summary class="small">' + (ds.id ? '什么时候说、为什么这么说' : n ? '重点词 ' + n + ' 个：音标、中文和记法' : '用法说明') + '</summary>' + more + '</details>' : '');
}
// 今日必背：每天固定几句新句 + 到期复习，一次刷完
function mustCard() {
  if (!LIB.must) return "";
  var all = Must.all(), learned = Must.learned().length, per = Must.perDay(), left = Math.max(0, per - Must.today()), nx = Must.next(left), due = Must.due().length;
  var done = !nx.length && !due;
  var prev = nx.slice(0, 1).map(function (x) { return '<div class="must-prev"><span class="must-no">' + x.no + '</span><span class="en">' + esc(x.en) + '</span><span class="small muted">' + esc(x.zh) + '</span></div>'; }).join("");
  return '<div class="card must-card"><div class="row"><span class="emoji">📌</span><div class="grow"><b>今日必背</b><div class="small muted">口语必背 1000 句 · 已学 ' + learned + ' / ' + all.length + '</div></div>' +
    '<span class="chip ' + (done ? "pri" : "gold") + '">' + (done ? "今天完成 ✓" : (nx.length ? "新句 " + nx.length : "") + (nx.length && due ? " · " : "") + (due ? "复习 " + due : "")) + '</span></div>' + prev +
    '<button class="btn ' + (done ? "ghost " : "") + '" style="width:100%;margin-top:10px" data-a="mustToday">' + (done ? "再刷一遍已学的（加深记忆）" : "开始今天的必背") + '</button></div>';
}
function contCard() {
  var c = Prog.current(); if (c.u >= UNITS.length) return "";
  var u = UNITS[c.u], p = Prog.unit(u.id), n = p.done.filter(Boolean).length, names = Lesson.build.dayNames;
  return '<div class="card cont-card"><div class="row" style="gap:12px"><span class="cont-ic" style="background:' + u.color + '">' + App.unitEmoji(u) + '</span><div class="grow"><div class="small muted">继续学习 · 第 ' + u.n + ' 单元 · ' + n + '/5</div><b class="cont-t">' + esc(u.title) + ' · ' + esc(names[c.d]) + '</b></div></div>' +
    '<div class="row" style="gap:8px;margin-top:10px"><button class="btn grow" data-a="node" data-u="' + c.u + '" data-d="' + c.d + '">' + I("play") + '继续：' + esc(names[c.d]) + '</button><button class="btn ghost sm" data-a="toCur">在路线上看</button></div></div>';
}
App.dailyBody = function () { return dsBody(daily()); };
function dsWords(text) {
  return App.kwList(text).map(function (id) {
    var it = Items.get(id);
    return '<div class="ds-word"><div class="row" style="gap:8px">' + Lesson.miniSay(it.en) + '<b class="en">' + esc(it.en) + '</b><span class="kw-ipa small">/' + esc(it.ipa) + '/</span><div class="grow"></div>' +
      (S.cards[id] ? '<span class="chip">已加入复习</span>' : '<button class="chip-btn" data-a="addCardKeep" data-id="' + esc(id) + '">+ 复习</button>') + '</div>' +
      '<div class="ds-zh">' + esc(it.zh) + '</div><div class="ds-tip"><span class="lbl">' + tipLabel(it.tip) + '</span>' + esc(it.tip) + '</div></div>';
  }).join("");
}
function ptCard() {
  var st = S.stageTests || {};
  var u10 = Prog.unit("u10"), u17 = Prog.unit("u17"), u24 = Prog.unit("u24");
  if (u24.done[4] && !u24.skipped && !st.stage3) return '<div class="card pt-card"><div class="row"><span class="emoji">🏅</span><div class="grow"><b>第三阶段学完了！做个阶段测评</b><div class="small muted">看看进步多少，再进入高阶表达</div></div></div><button class="btn sm" data-a="ptStart" data-k="stage3" style="margin-top:10px">开始阶段测评（约 5 分钟）</button></div>';
  if (u17.done[4] && !u17.skipped && !st.stage2) return '<div class="card pt-card"><div class="row"><span class="emoji">🏅</span><div class="grow"><b>第二阶段学完了！做个阶段测评</b><div class="small muted">看看进步多少，自动调整后面的学习起点</div></div></div><button class="btn sm" data-a="ptStart" data-k="stage2" style="margin-top:10px">开始阶段测评（约 5 分钟）</button></div>';
  if (u10.done[4] && !u10.skipped && !st.stage1) return '<div class="card pt-card"><div class="row"><span class="emoji">🏅</span><div class="grow"><b>第一阶段学完了！做个阶段测评</b><div class="small muted">看看进步多少，自动调整后面的学习起点</div></div></div><button class="btn sm" data-a="ptStart" data-k="stage1" style="margin-top:10px">开始阶段测评（约 5 分钟）</button></div>';
  if (!S.placement && !S.hidePT) return '<div class="card pt-card"><div class="row"><span class="emoji">📊</span><div class="grow"><b>测一下你的英语水平</b><div class="small muted">5 分钟自适应测评，按水平定起点，会的单元直接跳过</div></div><button class="icon-btn" data-a="hidePT" aria-label="关闭">' + I("x") + '</button></div><button class="btn sm" data-a="ptStart" data-k="first" style="margin-top:10px">开始测评</button></div>';
  return "";
}
function ring(val, max, color) {
  var r = 24, c = 2 * Math.PI * r, p = Math.min(1, val / Math.max(1, max));
  return '<div class="ring"><svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="' + r + '" stroke="var(--card2)" stroke-width="7" fill="none"/>' +
    '<circle cx="28" cy="28" r="' + r + '" stroke="' + (color || "var(--gold)") + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - p)) + '"/></svg>' +
    '<div class="lbl">' + (p >= 1 ? "✓" : Math.round(p * 100) + "%") + '</div></div>';
}
function sub(title, right) { return '<div class="subbar"><button class="icon-btn" data-a="back" aria-label="返回">' + I("back") + '</button><h2>' + esc(title) + '</h2>' + (right || "") + '</div>'; }
function itemRow(it, extra) {
  var c = S.cards[it.id];
  return '<div class="list-item"><button class="speak-btn slow" style="width:40px;height:40px" data-a="say" data-t="' + esc(it.en) + '">' + I("vol") + '</button>' +
    '<div class="grow" data-a="itemInfo" data-id="' + esc(it.id) + '"><div class="en" style="font-weight:700">' + (it.kind === "upgrade" ? '<span class="sc-old">' + esc(it.plain) + '</span> → ' + esc(it.en) + ' <span class="ipa-s">/' + esc(it.ipa) + '/</span>' : (it.kind === "word" || it.kind === "idiom") ? esc(it.en) + (it.ipa ? ' <span class="ipa-s">/' + esc(it.ipa) + '/</span>' : '') : App.kw(it.en)) + '</div><div class="small muted">' + esc(it.zh) + '</div></div>' +
    (c ? '<div class="strength" title="记忆强度"><div style="width:' + Math.round(FSRS.strength(c) * 100) + '%"></div></div>' : '<span class="chip">未学</span>') + (extra || "") + '</div>';
}
App.itemInfo = function (id) {
  var it = Items.get(id); if (!it) return;
  var c = S.cards[id];
  App.sheet((it.kind === "upgrade" ? Lesson.sayCard(it) : '') + '<div class="row" style="margin-bottom:8px">' + Lesson.audioBtns(it.en) + '<div class="grow"><div class="big-en en">' + esc(it.en) + '</div>' + (it.ipa ? '<div class="faint small">/' + esc(it.ipa) + '/</div>' : '') + '</div></div>' +
    '<div style="font-size:18px;font-weight:700;margin-bottom:8px">' + esc(it.zh) + '</div>' +
    (it.ex ? '<div class="box"><div class="lbl">例句</div><div class="ex-line">' + Lesson.miniSay(it.ex) + '<div><div class="en">' + App.kw(it.ex, id) + '</div><div class="small muted">' + esc(it.exZh || "") + '</div></div></div></div>' : '') +
    (it.note ? '<div class="box note"><div class="lbl">用法</div>' + esc(it.note) + '</div>' : '') +
    (it.tip ? '<div class="box tip"><div class="lbl">' + tipLabel(it.tip) + '</div>' + esc(it.tip) + '</div>' : '') +
    '<div class="small faint" style="margin:12px 0">' + esc(Items.kindName[it.kind]) + ' · ' + esc(it.src) + (c ? ' · 下次复习：' + dueText(c) : ' · 还没学') + '</div>' +
    (c ? '' : '<button class="btn" data-a="addCard" data-id="' + esc(id) + '">加入复习计划</button>') +
    '<button class="btn ghost" data-a="sheetClose">关闭</button>');
  TTS.speak(it.en);
};
App.kwInfo = function (id) {
  var it = Items.get(id); if (!it) return;
  var c = S.cards[id];
  App.sheet('<div class="kw-card"><div class="row">' + Lesson.audioBtns(it.en) + '<div class="grow"><div class="big-en en">' + esc(it.en) + '</div>' +
    '<div class="kw-ipa">/' + esc(it.ipa || "") + '/ <span class="chip">澳式</span></div></div></div>' +
    '<div class="kw-zh">' + esc(it.zh) + '</div>' +
    (it.ex ? '<div class="box"><div class="lbl">例句</div><div class="ex-line">' + Lesson.miniSay(it.ex) + '<div><div class="en">' + esc(it.ex) + '</div><div class="small muted">' + esc(it.exZh || "") + '</div></div></div></div>' : '') +
    (it.tip ? '<div class="box tip"><div class="lbl">' + tipLabel(it.tip) + '</div>' + esc(it.tip) + '</div>' : '') +
    '<div class="small faint" style="margin:10px 0">' + esc(it.src) + (c ? ' · 已在复习计划，下次：' + dueText(c) : '') + '</div>' +
    (c ? '' : '<button class="btn" data-a="addCard" data-id="' + esc(id) + '">加入复习计划</button>') +
    '<button class="btn ghost" data-a="sheetClose">关闭</button></div>');
  TTS.speak(it.en);
  S.stats.kw = (S.stats.kw || 0) + 1;
};
function dueText(c) { var d = Math.round((c.due - Date.now()) / 86400000); if (c.due <= Date.now()) return "现在"; if (d <= 0) return "今天"; if (d === 1) return "明天"; return d + " 天后"; }

// ------------------------------------------------------------------ pages
var Pages = App.Pages = {};

Pages.onboard = function () {
  var st = App.obStep || 0;
  if (st === 0) return '<div class="onb"><div class="grow"></div><div class="hero"><div class="logo">Oz</div>' +
    '<h1 style="margin:0 0 6px;font-size:28px">OzTalk 澳式英语</h1><div class="muted">地道澳洲生活英语 · 听得懂 · 说得出</div></div>' +
    '<div class="card" style="margin-top:22px">' +
    '<div class="row" style="margin-bottom:12px"><span class="emoji">🎧</span><div><b>听说优先</b><div class="small muted">先听懂对话，再影子跟读、角色扮演</div></div></div>' +
    '<div class="row" style="margin-bottom:12px"><span class="emoji">🦘</span><div><b>澳洲标准</b><div class="small muted">G\'day、arvo、bulk bill… 真实生活场景</div></div></div>' +
    '<div class="row"><span class="emoji">🧠</span><div><b>科学记忆</b><div class="small muted">FSRS 间隔复习 + 句块记忆，忘之前提醒你复习</div></div></div></div>' +
    '<div class="grow"></div><button class="btn" data-a="ob" data-v="1">开始学习</button></div>';
  if (st === 1) {
    var PU = Placement.PURPOSE;
    return '<div class="onb"><div class="q-title" style="font-size:24px;margin-top:20px">你学英语主要为了什么？</div><div class="muted" style="margin-bottom:18px">会按你的目标推荐重点单元。随时可以在“我的”里修改。</div>' +
      Object.keys(PU).map(function (k) { return '<button class="choice ' + (S.purpose === k ? "on" : "") + '" data-a="setPurpose" data-v="' + k + '"><span class="emoji">' + PU[k].icon + '</span><div class="grow"><div class="t">' + esc(PU[k].name) + '</div></div></button>'; }).join("") +
      '<div class="grow"></div><button class="btn" data-a="ob" data-v="2"' + (S.purpose ? '' : ' disabled') + '>继续</button></div>';
  }
  if (st === 2) {
    var goals = [[10, "轻松", "每天约 5 分钟"], [20, "常规", "每天约 10 分钟（推荐）"], [30, "认真", "每天约 15 分钟"], [50, "冲刺", "每天 20 分钟以上"]];
    return '<div class="onb"><div class="q-title" style="font-size:24px;margin-top:20px">每天学多少？</div><div class="muted" style="margin-bottom:18px">小目标更容易坚持。随时可以在“我的”里修改。</div>' +
      goals.map(function (g) { return '<button class="choice ' + (S.goal === g[0] ? "on" : "") + '" data-a="obGoal" data-v="' + g[0] + '"><span class="emoji">' + (g[0] <= 10 ? "🌱" : g[0] <= 20 ? "🌿" : g[0] <= 30 ? "🌳" : "🚀") + '</span><div class="grow"><div class="t">' + g[1] + ' · ' + g[0] + ' XP</div><div class="d">' + g[2] + '</div></div></button>'; }).join("") +
      '<div class="grow"></div><button class="btn" data-a="ob" data-v="3">继续</button></div>';
  }
  if (st === 4) {
    return '<div class="onb"><div class="grow"></div><div class="center"><div style="font-size:60px">📊</div><h2 style="margin:8px 0">先测一下你的水平？</h2>' +
      '<div class="muted" style="line-height:1.7">约 5 分钟，10–16 题：词汇、听力、情景和跟读。<br>题目难度会根据你的答题自动调整，<br>测完按水平给你定起点，会的单元直接跳过。</div></div>' +
      '<div class="grow"></div><button class="btn" data-a="ptStart" data-k="first">开始测评（推荐）</button><button class="btn ghost" data-a="obDone">跳过，从第 1 单元开始</button></div>';
  }
  var ok = TTS.info.ready, acc = TTS.accent();
  return '<div class="onb"><div class="q-title" style="font-size:24px;margin-top:20px">检查一下声音和麦克风</div>' +
    '<div class="card"><div class="row"><span class="emoji">🔊</span><div class="grow"><b>朗读语音</b><div class="small ' + (ok ? "muted" : "") + '" style="' + (ok ? "" : "color:var(--red)") + '">' + (ok ? "已就绪：" + esc(acc) : "未检测到英语朗读引擎") + '</div></div>' +
    '<button class="btn sm blue" data-a="say" data-t="G\'day! How are you going? Welcome to OzTalk.">试听</button></div>' +
    (ok && acc !== "澳洲口音" ? '<div class="small muted" style="margin-top:8px">提示：没有找到澳洲口音语音包，暂时用' + esc(acc) + '。可在“我的 → 语音设置”安装 English (Australia)。</div>' : '') +
    (ok ? '' : '<div class="small" style="margin-top:8px">' + ttsHelp() + '<button class="btn sm ghost" data-a="openTts">打开语音设置</button></div>') + '</div>' +
    '<div class="card"><div class="row"><span class="emoji">🎙️</span><div class="grow"><b>麦克风</b><div class="small muted">口语自动打分需要</div></div>' +
    (Mic.granted() ? '<span class="chip pri">' + I("check") + '已允许</span>' : '<button class="btn sm" data-a="obMic">允许</button>') + '</div>' +
    (ASR.needModel() ? '<div style="margin-top:10px">' + ASR.modelBox() + '<div class="small faint" style="margin-top:6px">可以先进入 App 学习，下载会在后台继续。</div></div>' : '') + '</div>' +
    '<div class="grow"></div><button class="btn" data-a="ob" data-v="4">继续</button></div>';
};

// ---- v1.6 情景分级、5 分钟快练、易错本、记忆技巧
function levelsOf(uid) { return (LIB.levels || []).filter(function (lv) { return lv.u === uid; }); }
function unitIndex(uid) { var k = -1; UNITS.forEach(function (u, i) { if (u.id === uid) k = i; }); return k; }
var UNIT_CAT = { u1: "社交和文化", u2: "日常生活", u3: "日常生活", u4: "医疗和健康", u5: "日常生活", u6: "家庭和孩子", u7: "交通和出行", u8: "住房和家居", u9: "学习和工作", u10: "社交和文化", u11: "钱和账单", u12: "医疗和健康", u13: "日常生活", u14: "日常生活", u15: "钱和账单", u16: "日常生活", u17: "安全和紧急", u18: "学习和工作", u19: "社区和政府", u20: "交通和出行", u21: "住房和家居", u22: "交通和出行", u23: "社交和文化", u24: "社交和文化", u25: "学习和工作", u26: "社交和文化", u27: "学习和工作", u28: "学习和工作", u29: "学习和工作", u30: "社交和文化", u31: "社区和政府", u32: "社交和文化" };
var SCENE_CATS = ["日常生活", "医疗和健康", "家庭和孩子", "住房和家居", "交通和出行", "学习和工作", "钱和账单", "社区和政府", "安全和紧急", "社交和文化"];
// 所有场景：课程单元里的 + 独立场景（LIB.scenes）
function allScenes() {
  var out = [];
  UNITS.forEach(function (u) { if (levelsOf(u.id).length) out.push({ id: u.id, title: u.title, emoji: App.unitEmoji(u), cat: UNIT_CAT[u.id] || "日常生活", unit: true }); });
  (LIB.scenes || []).forEach(function (s) { out.push({ id: s.id, title: s.title, emoji: s.emoji, cat: s.cat, from: s.from }); });
  return out;
}
App.allScenes = allScenes;
function tierRow(uid) {
  var ui = unitIndex(uid), lvs = levelsOf(uid); if (!lvs.length) return "";
  if (ui < 0) return '<div class="tier-row">' + lvs.map(function (lv) { var sc = S.lv[lv.id]; return '<button class="tier-btn t' + lv.tier + (sc ? " done" : "") + '" data-a="startLevel" data-l="' + lv.id + '"><b>' + Lesson.tierName(lv.tier) + '</b>' + (sc ? sc + " 分" : esc(lv.title)) + '</button>'; }).join("") + '</div>';
  var b = Prog.unit(uid).sc || Prog.unit(uid).quiz || 0;
  return '<div class="tier-row"><button class="tier-btn t1' + (b ? " done" : "") + '" data-a="startScenario" data-u="' + ui + '"><b>基础</b>' + (b ? b + " 分" : "标准对话") + '</button>' +
    lvs.map(function (lv) { var sc = S.lv[lv.id]; return '<button class="tier-btn t' + lv.tier + (sc ? " done" : "") + '" data-a="startLevel" data-l="' + lv.id + '"><b>' + Lesson.tierName(lv.tier) + '</b>' + (sc ? sc + " 分" : esc(lv.title)) + '</button>'; }).join("") + '</div>';
}
function memTipToday() { var t = LIB.memTips || []; if (!t.length) return null; var d = new Date(); return t[(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % t.length]; }
function quickCard() {
  if (!Items.learnedCount()) return "";
  var due = Items.due().length, mt = memTipToday();
  return '<div class="card"><div class="quick-card"><span class="emoji">⏱️</span><div class="grow"><b>5 分钟快练</b><div class="small muted">' + (due ? "挑最急的 " + Math.min(8, due) + " 条，换题型练一遍" : "没有到期的，练练最不稳的几条") + '，等车、排队时就能做完</div></div><button class="btn sm" data-a="startQuick">开始</button></div>' +
    (mt ? '<div class="box tip small" style="margin-top:10px"><div class="lbl">' + mt.icon + ' 今日记忆技巧：' + esc(mt.t) + '</div>' + esc(mt.d) + '</div>' : '') + '</div>';
}
Pages.learn = function () {
  var st = Prog.streak(), tx = Prog.todayXP(), due = Items.due().length, ds = daily();
  var hr = new Date().getHours(), hi = hr < 5 ? "夜深了" : hr < 11 ? "早上好" : hr < 13 ? "中午好" : hr < 18 ? "下午好" : "晚上好";
  var lvName = S.placement ? S.placement.level : "";
  var h = '<div class="ht-row ht-bar"><div class="ht-brand"><span class="ht-logo">Oz</span><span class="ht-name">OzTalk</span></div><span class="grow"></span>' +
    '<span class="stat-pill glass ' + (st ? "fire" : "off") + '">' + I("flame", "fill") + st + '</span><span class="stat-pill glass xp">' + I("bolt", "fill") + S.xp + '</span><button class="stat-pill glass ds-pill" data-a="showDaily" aria-label="每日一句">' + I("book") + '每日一句</button></div><div class="hero-top">' +
    '<div class="ht-hi">' + hi + ' 👋</div><div class="ht-sub">' + (lvName ? '当前水平 ' + esc(lvName) + ' · ' : '') + '每天几分钟，说一口地道澳洲英语</div>' +
    '<div class="ht-goal">' + ring(tx, S.goal, "#FFD25E") + '<div class="grow"><div class="ht-gt">今日目标 ' + tx + ' / ' + S.goal + ' XP</div><div class="ht-gs">' +
    (tx >= S.goal ? "今天的目标完成啦！继续保持 🔥" : (st ? "已连续学习 " + st + " 天，别断了！" : "学一课就能开始连续打卡")) + '</div></div>' +
    (due ? '<button class="btn sm gold" data-a="startReview">复习 ' + due + '</button>' : '') + '</div></div><div class="wrap">';
  h += contCard();
  h += '<div class="card dsent">' + dsBody(ds, true) + '</div>';
  h += mustCard();
  h += Checkin.card();
  h += quickCard();
  h += ptCard();
  var c = Prog.current();
  UNITS.forEach(function (u, ui) {
    var p = Prog.unit(u.id), locked = !Prog.isUnlocked(ui, 0);
    if (!ui || UNITS[ui - 1].stage !== u.stage) { var sg = STAGES[u.stage] || ["", ""]; h += '<div class="stage-head"><div class="stage-line"></div><b>' + esc(sg[0]) + '</b><div class="small muted">' + esc(sg[1]) + '</div></div>'; }
    h += '<div class="unit-head ' + (locked ? "locked" : "") + '" style="background:' + u.color + '" data-a="unitInfo" data-u="' + ui + '">' +
      '<div class="lv">第 ' + u.n + ' 单元 · ' + esc(u.level) + (p.done[4] ? (p.skipped ? " · 已跳过" : " · 已通关 ✓") : "") + (Placement.recommended(u.id) ? ' <span class="rec-star">⭐ 推荐</span>' : '') + '</div><h3>' + esc(u.title) + '</h3><p>' + esc(u.goal) + '</p><div class="big">' + App.unitEmoji(u) + '</div></div>';
    h += '<div class="path">';
    for (var d = 0; d < 5; d++) {
      var done = p.done[d], isCur = c.u === ui && c.d === d, unl = Prog.isUnlocked(ui, d);
      var cls = done ? "done" : (isCur ? "cur" : (unl ? "cur" : "locked"));
      var off = [0, -60, -80, -60, 0][d] * (ui % 2 ? -1 : 1);
      h += '<div class="node-wrap' + (isCur ? ' has-tip' : '') + '" style="transform:translateX(' + off + 'px)">' + (isCur ? '<div class="start-tip">开始</div>' : '') +
        '<button class="node ' + cls + '" data-a="node" data-u="' + ui + '" data-d="' + d + '" aria-label="' + Lesson.build.dayNames[d] + '">' +
        (done ? I("check") : (unl ? I(Lesson.build.dayIcons[d]) : I("lock"))) + '</button>' +
        '<div class="node-label ' + (isCur ? "cur" : "") + '">' + Lesson.build.dayNames[d] + '</div></div>';
    }
    h += '</div>';
    if (p.done[4] && levelsOf(u.id).length) h += '<div class="card tier-card"><div class="row"><b class="grow">🎢 情景升级</b><span class="small muted">同一场景，更真实、更难</span></div>' + tierRow(u.id) + '</div>';
  });
  h += '<div class="card center" style="margin-top:16px"><div style="font-size:40px">🏁</div><b>全部课程终点</b><div class="small muted">学完 ' + UNITS.length + ' 个单元，你就能应付澳洲生活、工作和社交的大部分场景。建议同时报名政府免费的 AMEP 成人英语课程，把 OzTalk 当课后陪练。</div></div>';
  return h + '</div>';
};

Pages.practice = function () {
  var mods = {
    sitcom: ["📺", "澳洲情景喜剧", "看剧、填空、谁说的、听写、角色扮演", "#7C5CFC"],
    scenarios: ["🎭", "情景模拟", allScenes().length + " 个生活场景 × 三关", "#F97316"],
    dialogues: ["🗣️", "英语对话", "听对话、跟读、角色扮演", "#2F80ED"],
    tafe: ["🎓", "TAFE 课堂笔记", "俚语、语法、听力阅读", "#0EA5A4"],
    qld: ["🍍", "昆士兰生活英语", "租房、暴雨、看病、上学、免费网站", "#B4235A"],
    cards: ["📸", "生活小知识卡", "电器说法、口头禅、报号码…", "#0891B2"],
    patterns: ["🧩", "万能句型", "一个句型换词说出很多句", "#0D9488"],
    plain: ["🎬", "经典对白句", "单词都认识，合起来却听不懂", "#9333EA"],
    must: ["📌", "口语必背 1000 句", "每天 10 句，反复刷到背熟", "#DC2626"],
    words: ["📖", "单词", "单元词汇 + 扩展词库", "#12A16B"],
    upgrade: ["🔼", "词汇升级", "Don't say “very angry”", "#E5484D"],
    roots: ["🌱", "词根记单词", "记一个词根，认一串词", "#3F9D2F"],
    idioms: ["🎯", "地道习语", "常用 + 澳洲特色习语", "#DB2777"],
    phrases: ["💬", "常用短语", "句块、常用句、澳洲口语", "#0284C7"],
    pron: ["🦘", "澳音训练", "8 节课听懂澳洲口音", "#D97706"],
    grammar: ["🧩", "实用语法", "15 个口语语法点", "#6366F1"],
    methods: ["🧠", "记忆方法", "碎片时间也能记得牢", "#C026D3"]
  };
  var groups = [["情景和对话", ["scenarios", "dialogues", "tafe", "qld"]], ["词汇", ["must", "patterns", "plain", "cards", "words", "upgrade", "roots", "idioms", "phrases"]], ["发音、语法和记忆", ["pron", "grammar", "methods"]]];
  var sc = LIB.sitcom, seen = Object.keys(S.sitcom || {}).length;
  var h = '<div class="topbar"><h1>练习</h1></div><div class="wrap">';
  h += '<button class="feat" data-a="go" data-v="sitcom"><div class="feat-tag">情景剧 · 第一季</div><div class="feat-t">' + esc(sc.title) + '</div><div class="feat-en en">' + esc(sc.titleEn) + '</div>' +
    '<div class="feat-d">老友记风格的原创情景喜剧，跟着 6 个室友学地道口语</div><div class="feat-go">' + (seen ? '继续看 · 已看 ' + seen + ' / ' + sc.episodes.length + ' 集' : '开始看第 1 集') + ' ' + I("chev") + '</div><div class="feat-emo">📺</div></button>';
  groups.forEach(function (g) {
    h += '<div class="sec-title">' + g[0] + '</div><div class="mod-grid">';
    g[1].forEach(function (k) { var m = mods[k]; h += '<button class="mod" style="--c:' + m[3] + '" data-a="go" data-v="' + k + '"><span class="mod-ic">' + m[0] + '</span><b>' + m[1] + '</b><span class="mod-d">' + m[2] + '</span></button>'; });
    h += '</div>';
  });
  return h + '</div>';
};

Pages.review = function () {
  var due = Items.due(), learned = Items.learnedCount();
  var buckets = { n: 0, m: 0, s: 0 };
  Object.keys(S.cards).forEach(function (id) { if (!Items.get(id)) return; var c = S.cards[id]; if (c.s < 3) buckets.n++; else if (c.s < 21) buckets.m++; else buckets.s++; });
  var h = '<div class="topbar"><h1>复习</h1></div><div class="wrap">';
  h += '<div class="card center rv-hero' + (due.length ? ' due' : '') + '"><div class="rv-emo">' + (due.length ? "🧠" : "✅") + '</div>' +
    (due.length ? '<h3>' + due.length + ' 张卡片该复习了</h3><div class="small muted" style="margin-bottom:14px">每张都要答题，答对答错自动决定下次什么时候再见（FSRS 间隔重复）</div><button class="btn" data-a="startReview">开始复习</button>'
      : (learned ? '<h3>今天的复习都完成了</h3><div class="small muted" style="margin-bottom:14px">下一批会在合适的时间出现。想多练可以随机练习。</div><button class="btn ghost" data-a="randomPractice">随机练习 10 题</button>'
        : '<h3>还没有要复习的内容</h3><div class="small muted">学完课程后，单词和句块会自动加入复习计划。</div>')) + '</div>';
  if (learned) {
    var lc = Items.leeches().length;
    h += '<div class="grid2" style="margin-bottom:12px"><button class="card center" style="margin:0" data-a="startQuick"><div style="font-size:28px">⏱️</div><b>5 分钟快练</b><div class="small muted">碎片时间练 8 条</div></button>' +
      '<button class="card center" style="margin:0" data-a="startLeech"><div style="font-size:28px">📕</div><b>易错本 ' + lc + '</b><div class="small muted">' + (lc ? "忘过 2 次以上的" : "暂时没有，很棒") + '</div></button></div>';
    h += '<div class="grid2" style="margin-bottom:12px"><div class="kpi"><span class="emoji">🌱</span><div><div class="v">' + buckets.n + '</div><div class="l">刚学会</div></div></div><div class="kpi"><span class="emoji">🌿</span><div><div class="v">' + buckets.m + '</div><div class="l">巩固中</div></div></div>' +
      '<div class="kpi"><span class="emoji">🌳</span><div><div class="v">' + buckets.s + '</div><div class="l">已掌握</div></div></div><div class="kpi"><span class="emoji">📚</span><div><div class="v">' + learned + '</div><div class="l">总词库</div></div></div></div>';
    var q = App.seg.q || "";
    h += '<div class="sec-title">我的词库</div><input class="search" id="vocabSearch" placeholder="搜索英文或中文" value="' + esc(q) + '">' +
      '<div class="list" style="margin-top:10px" id="vocabList">' + vocabList(q) + '</div>';
  }
  return h + '</div>';
};
function vocabList(q) {
  q = (q || "").toLowerCase();
  var ids = Object.keys(S.cards).filter(function (id) { var it = Items.get(id); return it && (!q || it.en.toLowerCase().indexOf(q) >= 0 || it.zh.indexOf(q) >= 0); });
  ids.sort(function (a, b) { return S.cards[a].due - S.cards[b].due; });
  if (!ids.length) return '<div class="list-item muted">没有找到</div>';
  return ids.slice(0, 200).map(function (id) { return itemRow(Items.get(id)); }).join("");
}
App.vocabSearch = function (q) { App.seg.q = q; var l = U.$("#vocabList"); if (l) l.innerHTML = vocabList(q); };

var BADGES = [
  ["🐣", "初来乍到", function () { return S.stats.lessons >= 1; }],
  ["🔥", "连续 3 天", function () { return S.best >= 3; }],
  ["⚡", "连续 7 天", function () { return S.best >= 7; }],
  ["🏅", "连续 30 天", function () { return S.best >= 30; }],
  ["👋", "第一单元通关", function () { return Prog.unit("u1").done[4]; }],
  ["🦘", "通关 5 单元", function () { return Prog.unitsPassed() >= 5; }],
  ["🏆", "第一阶段毕业", function () { return Prog.unitsPassed() >= 10; }],
  ["🎓", "全部课程毕业", function () { return Prog.unitsPassed() >= UNITS.length; }],
  ["📖", "词库 500", function () { return Items.learnedCount() >= 500; }],
  ["🌟", "5 节完美课", function () { return S.stats.perfect >= 5; }],
  ["🎙️", "开口 100 次", function () { return S.stats.speak >= 100; }],
  ["📚", "词库 100", function () { return Items.learnedCount() >= 100; }],
  ["🧠", "复习 200 次", function () { return S.stats.reviews >= 200; }],
  ["💎", "1000 XP", function () { return S.xp >= 1000; }]
];

Pages.me = function () {
  var st = Prog.streak(), acc = S.stats.answered ? Math.round(100 * S.stats.correct / S.stats.answered) : 0;
  var lvl = Math.floor(Math.sqrt(S.xp / 50)) + 1, lo = 50 * (lvl - 1) * (lvl - 1), hiX = 50 * lvl * lvl;
  var h = '<div class="topbar"><h1>我的</h1></div><div class="wrap">';
  h += '<div class="me-hero"><div class="me-av">🦘</div><div class="grow"><div class="me-name">' + (S.placement ? '英语水平 ' + esc(S.placement.level) : '澳洲英语学习者') + '</div><div class="me-lv">等级 Lv.' + lvl + ' · 再得 ' + (hiX - S.xp) + ' XP 升级</div>' +
    '<div class="me-bar"><div style="width:' + Math.round(100 * (S.xp - lo) / (hiX - lo)) + '%"></div></div></div></div>';
  h += '<div class="grid2" style="margin-bottom:12px">' +
    '<div class="kpi"><span class="emoji">🔥</span><div><div class="v">' + st + '</div><div class="l">连续天数（最长 ' + S.best + '）</div></div></div>' +
    '<div class="kpi"><span class="emoji">⚡</span><div><div class="v">' + S.xp + '</div><div class="l">总经验</div></div></div>' +
    '<div class="kpi"><span class="emoji">📚</span><div><div class="v">' + Items.learnedCount() + '</div><div class="l">学会的词句</div></div></div>' +
    '<div class="kpi"><span class="emoji">🎯</span><div><div class="v">' + acc + '%</div><div class="l">正确率</div></div></div></div>';
  // placement
  var pl = S.placement, PU = Placement.PURPOSE;
  h += '<div class="card"><div class="row"><span class="emoji">📊</span><div class="grow"><b>英语水平</b><div class="small muted">' +
    (pl ? esc(pl.level) + ' · ' + esc(Placement.LEVELS[pl.li].name) + ' · ' + esc(pl.date) + ' 测评' : '还没做过测评') + '</div></div>' +
    '<button class="btn sm' + (pl ? ' ghost' : '') + '" data-a="ptStart" data-k="retest">' + (pl ? "重新测评" : "开始测评") + '</button></div>' +
    (pl && pl.history && pl.history.length > 1 ? '<div class="small muted" style="margin-top:8px">历史：' + pl.history.map(function (x) { return esc(x.d.slice(5)) + ' ' + esc(x.lv); }).join(" → ") + '</div>' : '') +
    '<div class="small" style="margin:10px 0 6px"><b>学习目标</b></div><div class="seg wrap-seg">' + Object.keys(PU).map(function (k) { return '<button class="' + (S.purpose === k ? "on" : "") + '" data-a="setPurpose" data-v="' + k + '">' + PU[k].icon + ' ' + esc(PU[k].name) + '</button>'; }).join("") + '</div></div>';
  // 7-day chart
  var days = [], max = S.goal;
  for (var i = 6; i >= 0; i--) { var d = U.addDays(U.today(), -i); var v = S.days[d] || 0; days.push([d, v]); if (v > max) max = v; }
  var wk = ["日", "一", "二", "三", "四", "五", "六"];
  h += '<div class="card"><div class="row"><b class="grow">最近 7 天</b><span class="small muted">目标 ' + S.goal + ' XP/天</span></div><div class="bars">' +
    days.map(function (x) { var p = x[0].split("-"); var dd = new Date(+p[0], +p[1] - 1, +p[2]); return '<div class="bar"><div class="n">' + (x[1] || "") + '</div><div class="b ' + (x[1] ? "" : "zero") + '" style="height:' + Math.max(3, Math.round(80 * x[1] / max)) + 'px;' + (x[1] >= S.goal ? "" : (x[1] ? "opacity:.55" : "")) + '"></div><div class="d">' + (x[0] === U.today() ? "今天" : "周" + wk[dd.getDay()]) + '</div></div>'; }).join("") + '</div></div>';
  h += Checkin.meCard();
  // voice status
  var acc2 = TTS.accent(), asr = ASR.available(), mode = ASR.resolveMode();
  h += '<div class="sec-title">语音</div>';
  if (!TTS.info.ready) h += '<div class="warn">' + I("alert") + '<div><b>没有可用的英语朗读引擎</b>' + ttsHelp() + '</div></div>';
  else if (acc2 !== "澳洲口音") h += '<div class="warn">' + I("info") + '<div>当前朗读是<b>' + esc(acc2) + '</b>。想听澳洲口音：在语音设置里选 Google 文字转语音引擎，并安装 English (Australia) 语音数据。</div></div>';
  h += '<div class="list">' +
    '<div class="list-item"><span class="emoji">🔊</span><div class="grow"><b>朗读引擎</b><div class="small muted">' + esc(acc2) + (TTS.info.engine ? ' · ' + esc(ttsName(TTS.info.engine)) : '') + '</div></div><button class="btn sm ghost" data-a="say" data-t="G\'day mate! How ya going?">试听</button></div>' +
    '<div class="list-item"><span class="emoji">⚙️</span><div class="grow"><b>系统语音设置</b><div class="small muted">选择引擎、下载澳洲口音</div></div><button class="btn sm ghost" data-a="openTts">打开</button></div>' +
    '<div class="list-item"><span class="emoji">🎙️</span><div class="grow"><b>口语评测</b><div class="small muted">' + (mode === "asr" ? (ASR.engine() === "offline" ? "App 自动打分（内置离线英语识别，不需要网络和谷歌服务）" : "系统语音识别打分（en-AU）") : mode === "fix" ? ((ASR.offline() || {}).state === "loading" ? "评分引擎正在启动…" : "评分引擎启动失败，请点“重新启动”") : "评分引擎不可用（可跳过口语题）") + (asr ? "" : " · 本机无语音识别服务") + '</div></div>' +
    (Mic.granted() ? '<span class="chip pri">麦克风已允许</span>' : '<button class="btn sm" data-a="askMic">允许麦克风</button>') + '</div>' + (ASR.needModel() ? '<div style="padding:0 4px 8px">' + ASR.modelBox() + '</div>' : (mode === "fix" ? '<div style="padding:0 4px 8px">' + ASR.fixBox() + '</div>' : '')) + whStatusHTML() + asrLogHTML() + '</div>';
  // settings
  var rm = S.remind || { on: false, h: 20, m: 0 };
  h += '<div class="sec-title">每日提醒</div><div class="card"><div class="row"><div class="grow"><b>每天提醒我学 5 分钟</b><div class="small muted">' + (rm.on ? "每天 " + U.pad(rm.h) + ":" + U.pad(rm.m) + " 通知提醒" : "关闭") + (G.hasNative ? "" : " · 仅手机 App 可用") + '</div></div><button class="switch ' + (rm.on ? "on" : "") + '" data-a="remindToggle" aria-label="每日提醒"></button></div>' +
    (rm.on ? '<div class="seg" style="margin-top:10px">' + [[7, 30, "早 7:30"], [12, 30, "午 12:30"], [18, 0, "晚 6:00"], [20, 0, "晚 8:00"], [21, 30, "晚 9:30"]].map(function (t) { return '<button class="' + (rm.h === t[0] && rm.m === t[1] ? "on" : "") + '" data-a="remindTime" data-h="' + t[0] + '" data-m="' + t[1] + '">' + t[2] + '</button>'; }).join("") + '</div>' : '') + '</div>';
  h += '<div class="sec-title">设置</div><div class="card">' +
    setSeg("每日目标", "goal", [[10, "10"], [20, "20"], [30, "30"], [50, "50"]], S.goal) +
    setSeg("朗读语速", "rate", [[0.8, "慢"], [0.95, "正常"], [1.1, "快"]], S.settings.rate) +

    setSeg("外观", "theme", [["system", "跟随系统"], ["light", "浅色"], ["dark", "深色"]], S.settings.theme) +
    setSeg("字体", "fs", [[15, "小"], [16, "标准"], [18, "大"]], S.settings.fs) +
    setSw("自动播放发音", "autoplay") + setSw("对话显示中文", "zh") + setSw("音效", "sfx") + setSw("震动反馈", "haptic") + '</div>';
  var ai = G.nativeJSON("appInfo") || {};
  h += '<div class="sec-title">关于</div><div class="list">' +
    '<div class="list-item"><span class="emoji">🦘</span><div class="grow"><b>OzTalk 澳式英语</b><div class="small muted">版本 ' + esc(ai.version || "1.0.0") + ' · 课程：澳洲生活英语 32 单元（Pre-A1 → B2）</div></div></div>' +
    '<button class="list-item" style="width:100%;text-align:left" data-a="resetAsk"><span class="emoji">🗑️</span><div class="grow"><b style="color:var(--red)">重置学习进度</b><div class="small muted">清除所有进度和复习记录</div></div></button></div>';
  return h + '<div style="height:20px"></div></div>';
};
function ttsName(p) { p = String(p); return /google/.test(p) ? "Google 语音" : /oplus|coloros|oppo|heytap/.test(p) ? "手机自带语音（OPPO/一加）" : /samsung/.test(p) ? "三星语音" : /xiaomi|miui/.test(p) ? "小米语音" : /huawei|hihonor/.test(p) ? "华为/荣耀语音" : p; }
function whStatusHTML() {
  var w = ASR.whisper(); if (!w) return "";
  if (w.state === "ready") return '<div class="list-item"><span class="emoji">⚡</span><div class="grow"><b>高级评分引擎</b><div class="small muted">Whisper base.en + Vosk 双引擎打分，单词和短句更准（离线）</div></div><span class="chip pri">已启用</span></div>';
  return '<div style="padding:4px 4px 8px">' + ASR.whisperBox(false) + '</div>';
}
function asrLogHTML() {
  var a = S.asrLog || [], o = ASR.offline() || {}, w = ASR.whisper();
  return '<div class="list-item" style="display:block"><div class="row"><b class="grow">评分引擎状态</b><span class="chip ' + (o.state === "ready" ? "pri" : "") + '">' + esc({ ready: "正常", loading: "启动中", error: "启动失败", missing: "未下载", downloading: "下载中", dlerror: "下载失败" }[o.state] || (o.state || "无")) + '</span></div>' +
    (w && w.state === "ready" ? '<div class="small muted" style="margin-top:4px">高级引擎（Whisper）：已启用，每次评分下面会显示两个引擎各自听到了什么</div>' : '') +
    (!a.length ? '<div class="small muted" style="margin-top:4px">没有出错记录</div>' :
      (o.state === "ready" ? '<details style="margin-top:6px"><summary class="small muted">以前的出错记录（' + a.length + ' 条，已经不影响使用）</summary>' : '<div>') +
      '<div class="small faint en" style="margin-top:6px;word-break:break-all">' + a.slice(-5).reverse().map(function (x) { return esc(x.t + "  " + x.m + (x.n > 1 ? " ×" + x.n : "")); }).join("<br>") + '</div>' +
      (o.state === "ready" ? '<button class="btn sm ghost" data-a="clearAsrLog" style="margin-top:8px">清空记录</button></details>' : '</div>')) + '</div>';
}
function setSeg(label, key, opts, val) {
  return '<div style="margin-bottom:14px"><div class="small muted" style="margin-bottom:6px;font-weight:700">' + label + '</div><div class="seg">' +
    opts.map(function (o) { return '<button class="' + (String(o[0]) === String(val) ? "on" : "") + '" data-a="set" data-k="' + key + '" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join("") + '</div></div>';
}
function setSw(label, key) { return '<div class="row" style="padding:8px 0"><div class="grow" style="font-weight:600">' + label + '</div><button class="switch ' + (S.settings[key] ? "on" : "") + '" data-a="toggleSet" data-k="' + key + '" aria-label="' + label + '"></button></div>'; }

// --- module pages
Pages.words = function () {
  var h = sub("单词") + '<div class="wrap"><div class="sec-title">单元词汇</div><div class="list">';
  UNITS.forEach(function (u, i) {
    var n = u.words.filter(function (w, k) { return S.cards["w:" + u.id + ":" + k]; }).length;
    h += '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="wordGroup" data-arg="u:' + i + '"><span class="emoji">' + App.unitEmoji(u) + '</span><div class="grow"><b>' + esc(u.title) + '</b><div class="small muted">' + n + ' / ' + u.words.length + ' 已学</div></div><span class="chev">' + I("chev") + '</span></button>';
  });
  h += '</div><div class="sec-title">核心词 900（每天 45 个）</div><div class="list">';
  (LIB.coreWords || []).forEach(function (g, i) {
    var n = g.items.filter(function (w) { return S.cards[w.id]; }).length;
    h += '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="wordGroup" data-arg="z:' + i + '"><span class="emoji">📗</span><div class="grow"><b>' + esc(g.name) + '</b><div class="small muted">' + esc(g.sub) + ' · ' + n + ' / ' + g.items.length + ' 已学</div></div><span class="chev">' + I("chev") + '</span></button>';
  });
  h += '</div><div class="sec-title">扩展词库</div><div class="list">';
  LIB.wordGroups.forEach(function (g, i) {
    var n = g.items.filter(function (w) { return S.cards[w.id]; }).length;
    h += '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="wordGroup" data-arg="x:' + i + '"><span class="emoji">' + (EMOJI[g.icon] || "📘") + '</span><div class="grow"><b>' + esc(g.name) + '</b><div class="small muted">' + n + ' / ' + g.items.length + ' 已学</div></div><span class="chev">' + I("chev") + '</span></button>';
  });
  return h + '</div></div>';
};
function storyOf(k) { return LIB.tafeStories[k] || LIB.qldStories[k]; }
function groupItems(arg) {
  var p = String(arg).split(":"), i = +p[1];
  if (p[0] === "u") { var u = UNITS[i]; return { title: u.title + " · 单词", items: u.words.map(function (w, k) { return Items.get("w:" + u.id + ":" + k); }) }; }
  if (p[0] === "x") { var g = LIB.wordGroups[i]; return { title: g.name, items: g.items }; }
  if (p[0] === "c") { var u2 = UNITS[i]; return { title: u2.title + " · 句块", items: u2.chunks.map(function (c, k) { return Items.get("c:" + u2.id + ":" + k); }) }; }
  if (p[0] === "v") { var vg = LIB.upgrades[i]; return { title: vg.name, items: vg.items, lesson: function (its) { return Lesson.build.cardLesson(its); }, desc: "先看 Don't say / Say 对比，再听、选、跟读，自动打分" }; }
  if (p[0] === "r") { var rg = LIB.roots[i]; return { title: "词根 " + rg.root + "（" + rg.mean + "）", items: rg.items, root: rg, lesson: function (its) { return Lesson.build.cardLesson(its, rg.items); }, desc: "同一个词根的单词放在一起学，选项也来自同一词族，逼你看清前缀" }; }
  if (p[0] === "i") { var ig = LIB.idioms[i]; return { title: ig.name, items: ig.items, lesson: function (its) { return Lesson.build.cardLesson(its); }, desc: "每个习语都有音标、中文、例句和用法，跟读例句自动打分" }; }
  if (p[0] === "f") { var fg = LIB.tafe[i]; return { title: fg.name, items: fg.items, tafe: fg, lesson: function (its) { return Lesson.build.tafeLesson(its, fg); }, desc: "每组先看课堂要点，再听、选、填空、拼句、开口说；复习时同一个点会换题型反复出现" }; }
  if (p[0] === "q") { var qg = LIB.qld[i]; return { title: qg.name, items: qg.items, tafe: qg, lesson: function (its) { return Lesson.build.tafeLesson(its, qg); }, desc: "先看要点，再听、选、拼句、开口说；复习时会换题型反复出现" }; }
  if (p[0] === "n") { var ng = LIB.must[i]; return { title: ng.name, items: ng.items, tafe: ng, lesson: function (its) { return Lesson.build.tafeLesson(its, ng); }, desc: "先听、看中文、选、拼句、开口说；学过的进复习，复习间隔更短，反复出现" }; }
  if (p[0] === "z") { var zg = LIB.coreWords[i]; return { title: "核心词 · " + zg.name, items: zg.items }; }
  if (p[0] === "y") { var yg = LIB.patterns[i]; return { title: yg.pat, items: yg.items, tafe: yg, lesson: function (its) { return Lesson.build.tafeLesson(its, yg); }, desc: "先看句型说明，再换词填空、选句、拼句、开口说；学过的复习间隔更短，反复出现" }; }
  if (p[0] === "d") { var dg = LIB.plain[i]; return { title: dg.name, items: dg.items, tafe: dg, lesson: function (its) { return Lesson.build.tafeLesson(its, dg); }, desc: "先看小对话和“字面 vs 真正意思”，再听、选、拼句、跟读；学过的复习间隔更短，反复出现" }; }
  if (p[0] === "k") { var kg = LIB.cards[i]; return { title: kg.name, items: kg.items, tafe: kg, lesson: function (its) { return Lesson.build.tafeLesson(its, kg); }, desc: "先看要点，再听、选、拼句、开口说；复习时会换题型反复出现" }; }
  if (p[0] === "s") return { title: "澳洲口语", items: LIB.slang };
  if (p[0] === "t") return { title: "常用句", items: LIB.sentences };
  return { title: "", items: [] };
}
Pages.wordGroup = function (arg) {
  var g = groupItems(arg), unlearned = g.items.filter(function (x) { return !S.cards[x.id]; });
  var h = sub(g.title) + '<div class="wrap">';
  if (g.root) h += '<div class="card root-head"><div class="rh-root en">' + esc(g.root.root) + '</div><div class="grow"><b>= ' + esc(g.root.mean) + '</b><div class="small muted">' + esc(g.root.from) + '</div></div></div>';
  h += '<div class="card"><div class="row"><div class="grow"><b>' + (g.items.length - unlearned.length) + ' / ' + g.items.length + ' 已学</b><div class="small muted">' + esc(g.desc || "每次学 8 个") + '；学完自动进入复习计划</div></div></div><div class="row" style="margin-top:12px">' +
    (unlearned.length ? '<button class="btn grow" data-a="learnGroup" data-arg="' + esc(arg) + '">学新的 ' + Math.min(8, unlearned.length) + ' 个</button>' : '') +
    (g.items.length - unlearned.length >= 4 ? '<button class="btn ghost grow" data-a="practiceGroup" data-arg="' + esc(arg) + '">练习已学</button>' : '') + '</div></div>';
  if (g.tafe && g.tafe.story) { var st = storyOf(g.tafe.story); h += '<button class="list-item" style="width:100%;text-align:left" data-a="startStory" data-s="' + esc(g.tafe.story) + '"><span class="emoji">' + (st.kind === "listen" ? "🎧" : "📄") + '</span><div class="grow"><b>' + (st.kind === "listen" ? "听力练习：" : "阅读练习：") + esc(st.title) + '</b><div class="small muted">' + st.questions.length + ' 道理解题 + 跟读</div></div><span class="chev">' + I("chev") + '</span></button>'; }
  if (g.tafe && g.tafe.drill) h += '<button class="list-item" style="width:100%;text-align:left" data-a="tafeDrill" data-arg="' + esc(arg) + '"><span class="emoji">✏️</span><div class="grow"><b>语法小测</b><div class="small muted">' + g.tafe.drill.length + ' 道题，答错的会再出现</div></div><span class="chev">' + I("chev") + '</span></button>';
  if (g.tafe && g.tafe.tip) h += '<details class="card tafe-tip"><summary><b>💡 课堂要点</b></summary><div class="small" style="white-space:pre-line;line-height:1.7;margin-top:8px">' + esc(g.tafe.tip) + '</div></details>';
  h += '<div class="list">' + g.items.map(function (it) { return itemRow(it); }).join("") + '</div>';
  return h + '</div>';
};
Pages.tafe = function () {
  var h = sub("TAFE 课堂笔记") + '<div class="wrap"><div class="box tip" style="margin-bottom:12px"><div class="lbl">' + I("bulb") + '怎么学</div>这里是你在 TAFE 的笔记和讲义，整理成了 ' + LIB.tafe.length + ' 组练习（笔误已更正，讲义改写成了原创练习）。每组学一次不算完：学过的内容会进入复习，每次换一种题型出现——听辨、选英文、填空、拼句、看中文说英文、跟读、语法题，直到真正记住。</div>';
  h += '<div class="sec-title">听力和阅读</div><div class="list">' + Object.keys(LIB.tafeStories).map(function (k) { var st = LIB.tafeStories[k]; return '<button class="list-item" style="width:100%;text-align:left" data-a="startStory" data-s="' + k + '"><span class="emoji">' + (st.kind === "listen" ? "🎧" : "📄") + '</span><div class="grow"><b>' + esc(st.title) + '</b><div class="small muted">' + (st.kind === "listen" ? "听力" : "阅读") + ' · ' + st.questions.length + ' 题</div></div><span class="chev">' + I("chev") + '</span></button>'; }).join("") + '</div>';
  h += '<div class="sec-title">发音规则</div><div class="list">' + LIB.tafePron.map(function (p) { var i = LIB.pron.indexOf(p); return '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="pronDetail" data-arg="' + i + '"><span class="emoji">🔤</span><div class="grow"><b>' + esc(p.title) + '</b><div class="small muted">' + esc(p.sub) + '</div></div><span class="chev">' + I("chev") + '</span></button>'; }).join("") + '</div>';
  h += '<div class="sec-title">笔记分组</div>' + libList(LIB.tafe, "f");
  return h + '</div>';
};
Pages.must = function () {
  var all = Must.all(), learned = Must.learned().length, per = Must.perDay();
  var h = sub("口语必背 1000 句") + '<div class="wrap"><div class="card"><div class="row"><div class="grow"><b>已学 ' + learned + ' / ' + all.length + '</b><div class="small muted">到期待复习 ' + Must.due().length + ' 句</div></div></div>' +
    '<div class="dl-bar" style="margin-top:8px"><div style="width:' + Math.round(learned * 100 / all.length) + '%"></div></div>' +
    '<button class="btn" style="width:100%;margin-top:12px" data-a="mustToday">开始今天的必背</button></div>';
  h += '<div class="box tip" style="margin-bottom:12px"><div class="lbl">' + I("bulb") + '怎么背得牢</div>每天学几句新的，学过的按遗忘规律安排复习，必背句的复习间隔只有普通内容的一半，最长 21 天就会再出现一次。平时上课、5 分钟快练的最后也会顺便刷两三句。每句都要开口说，App 自动打分。</div>';
  h += setSeg("每天新学几句", "mustPer", [[5, "5 句"], [10, "10 句"], [15, "15 句"], [20, "20 句"]], per);
  h += '<div class="small muted" style="margin:0 4px 12px;line-height:1.6">常见的错误说法都标出来了（比如 Count me on 应为 Count me in，under the weather 是身体不舒服），过时或生硬的说法换成了澳洲人现在真会说的，每句都有用法说明。</div>';
  h += '<div class="sec-title">全部分组</div>' + libList(LIB.must, "n");
  return h + '</div>';
};
Pages.patterns = function () {
  var all = []; LIB.patterns.forEach(function (g) { all = all.concat(g.items); });
  var n = all.filter(function (x) { return S.cards[x.id]; }).length;
  var h = sub("万能句型") + '<div class="wrap"><div class="box tip" style="margin-bottom:12px"><div class="lbl">' + I("bulb") + '怎么学</div>记住一个句型，换几个词就能说出很多句话。每个句型先看说明和例句，再做“换词填空”，最后用自己的话说出来。学过的句型复习间隔比普通内容短，会反复出现。</div>';
  h += '<div class="small muted" style="margin:0 4px 12px">' + LIB.patterns.length + ' 个句型 · ' + all.length + ' 个例句 · 已学 ' + n + ' 句</div>';
  LIB.patCats.forEach(function (c, ci) {
    var gs = []; LIB.patterns.forEach(function (g, gi) { if (g.cat === ci) gs.push(gi); });
    h += '<div class="sec-title">' + c[1] + ' ' + esc(c[0]) + '</div>';
    gs.forEach(function (gi) { var g = LIB.patterns[gi], k = g.items.filter(function (x) { return S.cards[x.id]; }).length;
      h += '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="wordGroup" data-arg="y:' + gi + '"><div class="grow"><b class="en">' + esc(g.pat) + '</b><div class="small muted">' + esc(g.zh) + ' · ' + k + ' / ' + g.items.length + '</div></div><span class="chev">' + I("chev") + '</span></button>'; });
  });
  return h + '</div>';
};
Pages.plain = function () {
  var all = []; LIB.plain.forEach(function (g) { all = all.concat(g.items); });
  var n = all.filter(function (x) { return S.cards[x.id]; }).length;
  var h = sub("经典对白句") + '<div class="wrap"><div class="box tip" style="margin-bottom:12px"><div class="lbl">' + I("bulb") + '为什么要学这些</div>像 “Always have, always will.”、“Tell me about it.”、“I\'m good.” 这样的句子，每个单词都认识，合在一起意思却完全不同。电影、电视剧和澳洲人日常聊天里天天出现，听不懂就接不上话。<br>每句都配一段小对话，说明什么时候用，再对比“字面意思”和“真正意思”。学过的句子复习间隔比普通内容短，会反复出现。</div>';
  h += '<div class="small muted" style="margin:0 4px 12px">已学 ' + n + ' / ' + all.length + ' 句 · 学习页的“每日一句”也从这里选</div>';
  h += '<div class="sec-title">全部分组</div>' + libList(LIB.plain, "d");
  return h + '</div>';
};
Pages.cards = function () {
  var h = sub("生活小知识卡") + '<div class="wrap"><div class="box tip" style="margin-bottom:12px"><div class="lbl">' + I("bulb") + '怎么学</div>你在短视频里看到的实用知识点，按澳洲的说法重新整理成练习。每组先看要点，再听、选、拼、说；学过的会进复习，换题型反复出现。</div>';
  h += '<div class="sec-title">知识卡</div>' + libList(LIB.cards, "k");
  return h + '</div>';
};
Pages.phrases = function () {
  var seg = App.seg.ph || "c";
  var h = sub("常用短语") + '<div class="wrap"><div class="seg" style="margin-bottom:14px">' +
    [["c", "单元句块"], ["t", "常用句"], ["s", "澳洲口语"]].map(function (s) { return '<button class="' + (seg === s[0] ? "on" : "") + '" data-a="phSeg" data-v="' + s[0] + '">' + s[1] + '</button>'; }).join("") + '</div>';
  if (seg === "c") {
    h += '<div class="list">';
    UNITS.forEach(function (u, i) {
      var n = u.chunks.filter(function (c, k) { return S.cards["c:" + u.id + ":" + k]; }).length;
      h += '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="wordGroup" data-arg="c:' + i + '"><span class="emoji">' + App.unitEmoji(u) + '</span><div class="grow"><b>' + esc(u.title) + '</b><div class="small muted">' + n + ' / 6 已学 · ' + esc(u.chunks[0].en) + '</div></div><span class="chev">' + I("chev") + '</span></button>';
    });
    h += '</div>';
  } else {
    var arg = seg === "t" ? "t:0" : "s:0", g = groupItems(arg), unl = g.items.filter(function (x) { return !S.cards[x.id]; }).length;
    h += '<div class="card"><div class="row"><div class="grow"><b>' + (g.items.length - unl) + ' / ' + g.items.length + ' 已学</b><div class="small muted">' + (seg === "s" ? "澳洲人天天挂在嘴边的说法，先听懂再会用" : "生活里随时用得上的万能句") + '</div></div></div>' +
      '<div class="row" style="margin-top:12px">' + (unl ? '<button class="btn grow" data-a="learnGroup" data-arg="' + arg + '">学新的 8 个</button>' : '') + (g.items.length - unl >= 4 ? '<button class="btn ghost grow" data-a="practiceGroup" data-arg="' + arg + '">练习已学</button>' : '') + '</div></div>';
    h += '<div class="list">' + g.items.map(function (it) { return itemRow(it); }).join("") + '</div>';
  }
  return h + '</div>';
};
function libList(groups, arg, count) {
  return '<div class="list">' + groups.map(function (g, i) {
    var n = g.items.filter(function (x) { return S.cards[x.id]; }).length;
    return '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="wordGroup" data-arg="' + arg + ':' + i + '"><span class="emoji">' + (g.icon || "🌱") + '</span><div class="grow"><b>' + esc(g.name || ("词根 " + g.root + " · " + g.mean)) + '</b><div class="small muted">' + n + ' / ' + g.items.length + ' 已学 · ' + esc(g.sub || g.items.slice(0, 4).map(function (x) { return x.en; }).join(", ")) + '</div></div><span class="chev">' + I("chev") + '</span></button>';
  }).join("") + '</div>';
}
Pages.upgrade = function () {
  var h = sub("词汇升级") + '<div class="wrap"><div class="card say-demo">' + Lesson.sayCard({ plain: "Very busy", en: "Hectic" }) +
    '<div class="small muted" style="margin-top:8px">母语者很少一直用 very + 普通形容词。把常用的 very 换成一个更准确的词，说出来立刻更地道。每张卡都有音标、中文、例句和用法，跟读例句由 App 自动打分。</div></div>';
  return h + libList(LIB.upgrades, "v") + '</div>';
};
Pages.roots = function () {
  var h = sub("词根记单词") + '<div class="wrap"><div class="box tip" style="margin-bottom:12px"><div class="lbl">' + I("bulb") + '怎么用</div>英语里大量单词 = 前缀 + 词根 + 后缀。比如 sist（站）：in 里面 + sist → insist 坚持；re 反着 + sist → resist 抵抗。记住一个词根，看到生词也能猜出意思。</div>' +
    '<details class="card prefix-card"><summary><b>常见前缀速查</b></summary><div class="prefix-grid">' + LIB.prefixes.map(function (p) { return '<div><b class="en">' + esc(p[0]) + '</b><span class="small muted">' + esc(p[1]) + '</span></div>'; }).join("") + '</div></details>';
  return h + libList(LIB.roots, "r") + '</div>';
};
Pages.idioms = function () {
  var h = sub("地道习语") + '<div class="wrap"><div class="box note" style="margin-bottom:12px"><div class="lbl">' + I("info") + '提示</div>习语的意思不能按字面猜，要整句记。先听懂，再挑几个自己真会用的反复跟读。🦘 澳洲特色习语在澳洲之外很少听到。</div>';
  return h + libList(LIB.idioms, "i") + '</div>';
};
Pages.scenarios = function () {
  var h = sub("情景模拟") + '<div class="wrap"><div class="box tip" style="margin-bottom:12px"><div class="lbl">' + I("bulb") + '怎么练</div>把自己放进场景里：先读情景，听对方说什么，再选最自然、最地道的回答。每题都有解析，告诉你澳洲人为什么这么说。</div>';
  var scs = allScenes(), cur = App.seg.sc || "全部", done = 0;
  App.after = function () { var c = U.$(".cat-chip.on"); if (c && c.parentNode) c.parentNode.scrollLeft = Math.max(0, c.offsetLeft - 16); };
  scs.forEach(function (s) { levelsOf(s.id).forEach(function (lv) { if (S.lv[lv.id]) done++; }); });
  h += '<div class="sec-title">' + scs.length + ' 个生活场景 · 每个三关：基础 → 进阶 → 高阶</div><div class="small muted" style="margin:0 4px 10px">现实生活不会照着课本走：价格扫错、送错货、被警察拦下、押金被扣、接到诈骗电话……越往后越真实，需要你说明情况、讲道理、坚持立场。已完成 ' + done + ' 关。</div>';
  h += '<div class="chips-scroll">' + ["全部"].concat(SCENE_CATS).map(function (c) { var n = c === "全部" ? scs.length : scs.filter(function (s) { return s.cat === c; }).length; return n ? '<button class="cat-chip' + (cur === c ? " on" : "") + '" data-a="scCat" data-v="' + c + '">' + c + ' ' + n + '</button>' : ''; }).join("") + '</div>';
  SCENE_CATS.forEach(function (c) {
    if (cur !== "全部" && cur !== c) return;
    var list = scs.filter(function (s) { return s.cat === c; }); if (!list.length) return;
    h += '<div class="sec-title">' + c + '</div>';
    list.forEach(function (s) { h += '<div class="card scene-card"><div class="row"><span class="emoji">' + s.emoji + '</span><b class="grow">' + esc(s.title) + '</b>' + (s.from ? '<span class="chip gold">' + esc(s.from) + '</span>' : '') + '</div>' + tierRow(s.id) + '</div>'; });
  });
  h += '<div class="sec-title">全部单元的基础情景</div><div class="list">';
  UNITS.forEach(function (u, i) {
    var best = Prog.unit(u.id).sc || 0;
    h += '<button class="list-item" style="width:100%;text-align:left" data-a="startScenario" data-u="' + i + '"><span class="emoji">' + App.unitEmoji(u) + '</span><div class="grow"><b>' + esc(u.dialogue.title) + '</b><div class="small muted">' + esc(u.title) + ' · ' + (u.quiz.length + u.dialogue.lines.filter(function (l) { return l.r === "B"; }).length) + ' 题' + (best ? ' · 最佳 ' + best + ' 分' : '') + '</div></div><span class="chev">' + I("chev") + '</span></button>';
  });
  return h + '</div></div>';
};
Pages.dialogues = function () {
  var h = sub("英语对话") + '<div class="wrap"><div class="list">';
  UNITS.forEach(function (u, i) {
    h += '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="dialogue" data-arg="' + i + '"><span class="emoji">' + App.unitEmoji(u) + '</span><div class="grow"><b>' + esc(u.dialogue.title) + '</b><div class="small muted en">' + esc(u.dialogue.lines[0].en) + '</div></div><span class="chev">' + I("chev") + '</span></button>';
  });
  return h + '</div></div>';
};
Pages.dialogue = function (i) {
  var u = UNITS[+i];
  App.after = function () { App.dialogMount(); };
  return sub(u.dialogue.title) + '<div class="wrap"><div class="q-ctx">' + I("map") + '<div>' + esc(u.dialogue.scene) + '</div></div>' +
    '<div class="toolbar"><button class="toggle" id="dlPlay" data-a="dlgPlay">' + I("play") + '播放全部</button>' +
    '<button class="toggle ' + (S.settings.zh ? "on" : "") + '" data-a="dlgZh">中文</button>' +
    '<button class="toggle" data-a="dlgHide">' + I("eyeoff") + '盲听</button>' +
    '<button class="toggle" data-a="dlgSlow">' + I("slow") + '慢速</button></div>' +
    App.dialogHTML(u, { zh: S.settings.zh }) +
    '<div class="small muted center" style="margin:10px 0">点任意一句单独播放 · 盲听模式下点一下显示英文</div>' +
    '<button class="btn blue" data-a="shadowDlg" data-u="' + i + '">' + I("mic") + '逐句跟读</button>' +
    '<button class="btn" style="margin-top:10px" data-a="rolePlay" data-u="' + i + '">' + I("users") + '角色扮演（你演“你”）</button></div>';
};
Pages.pron = function () {
  var h = sub("澳音训练") + '<div class="wrap"><div class="box note" style="margin-bottom:12px"><div class="lbl">' + I("info") + '目标</div>先听懂澳洲口音的规律。自己说的时候清楚自然最重要，不必刻意模仿得很夸张。</div><div class="list">';
  LIB.pron.forEach(function (p, i) {
    h += '<button class="list-item" style="width:100%;text-align:left" data-a="go" data-v="pronDetail" data-arg="' + i + '"><span class="emoji">' + (i + 1) + '</span><div class="grow"><b>' + esc(p.title) + '</b><div class="small muted">' + esc(p.sub) + '</div></div><span class="chev">' + I("chev") + '</span></button>';
  });
  return h + '</div></div>';
};
Pages.pronDetail = function (i) {
  var p = LIB.pron[+i];
  return sub(p.title) + '<div class="wrap"><div class="card"><div class="chip blue" style="margin-bottom:8px">' + esc(p.sub) + '</div><div style="line-height:1.7">' + esc(p.body) + '</div></div>' +
    '<div class="list">' + p.items.map(function (it) { return '<div class="list-item"><button class="speak-btn slow" style="width:40px;height:40px" data-a="say" data-t="' + esc(it[0]) + '">' + I("vol") + '</button><div class="grow"><div class="en" style="font-weight:700">' + esc(it[0]) + '</div><div class="small muted">' + esc(it[1]) + '</div></div><button class="icon-btn" data-a="saySlow" data-t="' + esc(it[0]) + '">' + I("slow") + '</button></div>'; }).join("") + '</div>' +
    '<button class="btn" data-a="startPron" data-i="' + i + '">' + I("mic") + '开始跟读练习</button></div>';
};
Pages.methods = function () {
  var h = sub("记忆方法和技巧") + '<div class="wrap"><div class="box note" style="margin-bottom:12px"><div class="lbl">' + I("info") + '写给忙碌的你</div>上班、照顾家人，很难有整块时间。好消息是：记忆靠的不是时间长，而是“快忘时再见一次”和“换着法子用”。下面这些技巧都能用碎片时间做到。</div>';
  h += '<button class="card quick-card" style="width:100%;text-align:left" data-a="startQuick"><span class="emoji">⏱️</span><div class="grow"><b>现在就来 5 分钟快练</b><div class="small muted">待复习 + 易错的，换题型练一遍</div></div><span class="chev">' + I("chev") + '</span></button>';
  h += '<div class="sec-title">有研究支持的记忆方法（App 已内置）</div>';
  (LIB.memScience || []).forEach(function (m) { h += '<div class="card mem-tip"><span class="ic">' + m.icon + '</span><div><b>' + esc(m.t) + '</b><div class="small" style="line-height:1.7;margin-top:4px">' + esc(m.d) + '</div><div class="box tip small" style="margin-top:8px"><div class="lbl">App 里怎么用</div>' + esc(m.app) + '</div><div class="tiny faint" style="margin-top:6px">出处：' + esc(m.src) + '</div></div></div>'; });
  h += '<div class="sec-title">12 个记忆技巧</div>';
  (LIB.memTips || []).forEach(function (m) { h += '<div class="card mem-tip"><span class="ic">' + m.icon + '</span><div><b>' + esc(m.t) + '</b><div class="small" style="line-height:1.7;margin-top:4px">' + esc(m.d) + '</div></div></div>'; });
  h += '<div class="sec-title">学习方法原理</div>';
  LIB.methods.forEach(function (m) {
    h += '<div class="card"><div class="row" style="margin-bottom:8px"><span class="emoji" style="color:var(--pri)">' + I(m.icon) + '</span><h3 style="margin:0">' + esc(m.title) + '</h3></div><div style="line-height:1.7">' + esc(m.body) + '</div><div class="box tip"><div class="lbl">' + I("check") + '在 OzTalk 里怎么用</div>' + esc(m.how) + '</div></div>';
  });
  return h + '</div>';
};
Pages.grammar = function () {
  var h = sub("实用语法") + '<div class="wrap"><div class="muted small" style="margin:0 4px 12px">只讲开口最常用的 15 个点。先会用，再追求完美。</div>';
  LIB.grammar.forEach(function (g, i) {
    h += '<div class="card"><div class="row"><span class="chip pri">' + (i + 1) + '</span><b class="en grow">' + esc(g.t) + '</b><span class="small muted">' + esc(g.zh) + '</span></div>' +
      '<div class="ex-line" style="margin-top:8px">' + Lesson.miniSay(g.ex) + '<div class="en">' + esc(g.ex) + '</div></div><div class="small muted" style="margin-top:4px">' + esc(g.note) + '</div></div>';
  });
  return h + '</div>';
};
Pages.unitInfo = function (i) {
  var u = UNITS[+i];
  var h = sub("第 " + u.n + " 单元 · " + u.title) + '<div class="wrap">';
  h += '<div class="card"><b>学完能做到</b><div class="muted">' + esc(u.goal) + '</div></div>';
  h += '<div class="sec-title">6 个句块</div><div class="list">' + u.chunks.map(function (c, k) { return itemRow(Items.get("c:" + u.id + ":" + k)); }).join("") + '</div>';
  h += '<div class="sec-title">3 个句型</div><div class="card">' + u.patterns.map(function (p) { return '<div class="sub-row">' + Lesson.miniSay(Lesson.fill(p.p, p.slots[0][0])) + '<div class="grow"><div class="en" style="font-weight:700">' + esc(p.p) + '</div><div class="small muted">' + esc(p.zh) + ' · 例：' + esc(p.slots.map(function (s) { return s[0]; }).join(" / ")) + '</div></div></div>'; }).join("") + '</div>';
  h += '<div class="sec-title">8 个单词</div><div class="list">' + u.words.map(function (w, k) { return itemRow(Items.get("w:" + u.id + ":" + k)); }).join("") + '</div>';
  h += '<div class="sec-title">澳洲说法</div><div class="list">' + u.aussie.map(function (a, k) { return itemRow(Items.get("a:" + u.id + ":" + k)); }).join("") + '</div>';
  if (levelsOf(u.id).length) h += '<div class="sec-title">情景升级</div><div class="card"><div class="small muted">同一场景的进阶、高阶版本：更真实、更复杂的情况</div>' + tierRow(u.id) + '</div>';
  h += '<div class="sec-title">小贴士</div><div class="box tip"><div class="lbl">' + esc(u.tip.title) + '</div>' + esc(u.tip.body) + '</div>';
  return h + '<div style="height:16px"></div></div>';
};

// ------------------------------------------------------------------ actions
function startDay(ui, d) {
  var u = UNITS[ui], B = Lesson.build;
  var ex = B["day" + (d + 1)](u);
  var test = d === 4;
  Lesson.start({
    title: B.dayNames[d], exercises: ex, kind: test ? "test" : "learn", requeue: !test, passMark: test ? 70 : 0, xp: test ? 20 : 10,
    onFinish: function (r) {
      var p = Prog.unit(u.id);
      if (test) { p.quiz = Math.max(p.quiz || 0, r.score); if (r.passed) p.done[4] = true; }
      else p.done[d] = true;
      if (d === 0) Items.learn(u.chunks.map(function (c, k) { return "c:" + u.id + ":" + k; }));
      if (d === 3) Items.learn(u.words.map(function (w, k) { return "w:" + u.id + ":" + k; }).concat(u.aussie.map(function (a, k) { return "a:" + u.id + ":" + k; })));
    }
  });
}
function skipTest(ui) {
  var u = UNITS[ui];
  Lesson.start({
    title: "跳级测验", exercises: Lesson.build.day5(u, { skipDialog: true }), kind: "test", requeue: false, passMark: 80, xp: 20,
    onFinish: function (r) {
      if (!r.passed) return;
      for (var i = 0; i <= ui; i++) {
        var p = Prog.unit(UNITS[i].id);
        var lim = i < ui ? 5 : 0;
        for (var d = 0; d < lim; d++) p.done[d] = true;
        if (i < ui) Items.learn(UNITS[i].chunks.map(function (c, k) { return "c:" + UNITS[i].id + ":" + k; }), 3);
      }
    }
  });
}

var ACT = App.actions = {
  tab: function (el) { App.tab = el.dataset.v; App.stack = []; App.render(); U.$("#view").scrollTop = 0; },
  go: function (el) { if (U.$("#overlay").classList.contains("show")) App.closeSheet(); App.go(el.dataset.v, el.dataset.arg); },
  back: function () { App.back(); },
  say: function (el) { TTS.speak(el.dataset.t); },
  saySlow: function (el) { TTS.speak(el.dataset.t, true); },
  sheetClose: function () { App.closeSheet(); },
  micAllow: function () { App.micAllow(); },
  openAppSettings: function () { App.closeSheet(); G.native("openAppSettings"); },
  openTts: function () { App.closeSheet(); if (G.hasNative) G.native("openTtsSettings"); else App.toast("请在系统设置中配置文字转语音"); },
  askMic: function () { App.ensureMic(function () { App.render(); }); },
  ob: function (el) { App.obStep = +el.dataset.v; App.render(); },
  obGoal: function (el) { S.goal = +el.dataset.v; Store.save(); App.render(); },
  obMic: function () { App.ensureMic(function () { App.render(); }); },
  obDone: function () { S.onboarded = true; Store.save(); App.tab = "learn"; App.render(); },
  node: function (el) {
    var ui = +el.dataset.u, d = +el.dataset.d, u = UNITS[ui], B = Lesson.build;
    var unl = Prog.isUnlocked(ui, d), done = Prog.unit(u.id).done[d];
    var desc = ["完整听一遍对话，学 6 个核心句块", "逐句影子跟读，练发音和语感", "3 个句型，每个替换练习", "8 个单词 + 2 个澳洲说法 + 句块回忆", "情景题 + 角色扮演，70 分过关"][d];
    if (!unl) {
      App.sheet('<div class="center" style="font-size:40px">🔒</div><h3 class="center">' + B.dayNames[d] + ' · 还没解锁</h3><p class="center">按顺序学完前面的内容就能解锁。</p>' +
        (ui > Prog.current().u ? '<p class="center small">如果你已经掌握前面的内容，可以参加第 ' + u.n + ' 单元的跳级测验（80 分通过），直接跳到这里。</p><button class="btn gold" data-a="skipTest" data-u="' + ui + '">参加跳级测验</button>' : '') +
        '<button class="btn ghost" data-a="sheetClose">好的</button>');
      return;
    }
    App.sheet('<div class="row" style="margin-bottom:6px"><span class="emoji" style="background:' + u.color + ';color:#fff">' + I(B.dayIcons[d]) + '</span><div class="grow"><div class="small muted">第 ' + u.n + ' 单元 · 第 ' + (d + 1) + ' 天</div><h3 style="margin:0">' + B.dayNames[d] + '</h3></div></div>' +
      '<p>' + desc + (d === 4 && Prog.unit(u.id).quiz ? '（最佳 ' + Prog.unit(u.id).quiz + ' 分）' : '') + '</p>' +
      '<button class="btn" data-a="startDay" data-u="' + ui + '" data-d="' + d + '">' + (done ? "再练一次 +XP" : "开始 +" + (d === 4 ? 20 : 10) + " XP") + '</button>' +
      '<button class="btn ghost" data-a="sheetClose">稍后</button>');
  },
  startDay: function (el) { App.closeSheet(); startDay(+el.dataset.u, +el.dataset.d); },
  skipTest: function (el) { App.closeSheet(); skipTest(+el.dataset.u); },
  unitInfo: function (el) { App.go("unitInfo", el.dataset.u); },
  startReview: function () {
    var due = Items.due().slice(0, 20);
    if (!due.length) { App.toast("现在没有要复习的内容"); return; }
    Lesson.start({ title: "复习", exercises: Lesson.build.review(due), kind: "review", requeue: false, xp: 5 + Math.round(due.length / 2) });
  },
  randomPractice: function () {
    var ids = U.pick(Object.keys(S.cards).filter(function (id) { return Items.get(id); }), 10);
    if (!ids.length) return;
    Lesson.start({ title: "随机练习", exercises: Lesson.build.review(ids), kind: "review", requeue: false, xp: 5 });
  },
  itemInfo: function (el) { App.itemInfo(el.dataset.id); },
  kw: function (el) { App.kwInfo(el.dataset.id); },
  hidePT: function () { S.hidePT = true; Store.save(); App.render(); },
  asrRetry: function () { ASR.retry(); App.render(); var n = 0; var t = setInterval(function () { var o = ASR.offline() || {}; if (o.state !== "loading" || ++n > 60) { clearInterval(t); App.render(); } }, 1000); },
  whDownload: function () { ASR.whDownload(); },
  dlMetered: function () { App.closeSheet(); if (G.hasNative) G.native("allowMetered"); App.toast("开始下载，可以先学习，下载在后台进行"); },
  clearAsrLog: function () { S.asrLog = []; Store.save(); App.render(); },
  mustToday: function () {
    var per = Must.perDay(), left = Math.max(0, per - Must.today()), nx = Must.next(left), due = Must.due().slice(0, 20), ex = [], B = Lesson.build;
    if (nx.length) ex = ex.concat(B.tafeLesson(nx, { name: "今日必背", drill: [] }));
    var rv = due.length ? due : (nx.length ? [] : Must.pick(10));
    // 新句学完马上再用别的题型考一遍（当天的第二次见面）
    if (nx.length) rv = rv.concat(nx.slice(0, 5).map(function (x) { return x.id; }));
    if (rv.length) ex = ex.concat(B.review(rv.filter(function (id, i, a) { return a.indexOf(id) === i; }).filter(function (id) { return S.cards[id] || nx.some(function (x) { return x.id === id; }); })));
    if (!ex.length) { App.toast("今天的必背句都完成啦"); return; }
    Lesson.start({ title: "今日必背", exercises: ex, kind: nx.length ? "learn" : "review", noMust: true, requeue: true, xp: 10, onFinish: function () { if (nx.length) { Items.learn(nx.map(function (x) { return x.id; })); Must.markNew(nx.length); Store.save(); } } });
  },
  dlLater: function () { S.dlAsk = Date.now(); Store.save(); App.closeSheet(); App.toast("好的，连上 Wi‑Fi 会自动下载"); },
  dlModel: function () { G.native("offlineDownload"); var b = U.$("#dlBtn"); if (b) b.classList.add("hidden"); var t = U.$("#dlTxt"); if (t) t.textContent = "正在连接下载源…"; },
  toCur: function () { var t = U.$(".start-tip"); if (t) t.parentNode.scrollIntoView({ block: "center" }); },
  showDaily: function () { App.sheet('<div class="dsent ds-sheet">' + App.dailyBody() + '</div><button class="btn ghost" data-a="sheetClose" style="margin-top:12px">关闭</button>'); },
  addCardKeep: function (el) { Items.learn([el.dataset.id]); App.toast("已加入复习计划"); var y = U.$("#view").scrollTop; App.render(); U.$("#view").scrollTop = y;
    var ds = U.$("#overlay .ds-sheet"); if (ds) ds.innerHTML = App.dailyBody(); },
  addCard: function (el) { Items.learn([el.dataset.id]); App.closeSheet(); App.toast("已加入复习计划"); App.render(); },
  learnGroup: function (el) {
    var g = groupItems(el.dataset.arg);
    var items = g.items.filter(function (x) { return !S.cards[x.id]; }).slice(0, 8);
    if (!items.length) return;
    Lesson.start({ title: g.title, exercises: g.lesson ? g.lesson(items) : Lesson.build.itemsLesson(items), kind: "learn", xp: 10, onFinish: function () { Items.learn(items.map(function (x) { return x.id; })); } });
  },
  practiceGroup: function (el) {
    var g = groupItems(el.dataset.arg);
    var ids = U.pick(g.items.filter(function (x) { return S.cards[x.id]; }).map(function (x) { return x.id; }), 10);
    var exs = Lesson.build.review(ids);
    if (g.tafe && g.tafe.drill) U.pick(g.tafe.drill, 3).forEach(function (d, k) { exs.splice(Math.min(exs.length, 2 + k * 3), 0, Lesson.drillEx(d)); });
    Lesson.start({ title: g.title, exercises: exs, kind: "review", requeue: false, xp: 5 });
  },
  scCat: function (el) { App.seg.sc = el.dataset.v; App.render(); },
  startLevel: function (el) {
    var lv = null; (LIB.levels || []).forEach(function (x) { if (x.id === el.dataset.l) lv = x; }); if (!lv) return;
    dlgStop();
    Lesson.start({ title: Lesson.tierName(lv.tier) + "情景", exercises: Lesson.build.level(lv), kind: "learn", requeue: true, xp: [0, 10, 15, 20][lv.tier],
      onFinish: function (r) { S.lv[lv.id] = Math.max(S.lv[lv.id] || 0, r.score); Items.learn(lv.items.map(function (x) { return x.id; })); } });
  },
  startQuick: function () {
    var ids = Items.quick(8);
    if (!ids.length) { App.toast("先学一课，再来快练"); return; }
    Lesson.start({ title: "5 分钟快练", exercises: Lesson.build.quick(ids), kind: "review", requeue: false, xp: 8 });
  },
  startLeech: function () {
    var ids = Items.leeches().slice(0, 10);
    if (!ids.length) { App.toast("易错本是空的：还没有忘过 2 次以上的内容"); return; }
    var ex = [{ type: "tip", title: "易错本", body: "这些是你忘过 2 次以上的内容。\n先别急着答：每一条看完答案后，大声说一遍，再想一个自己生活里会用到它的场景。\n联系到自己的经历，最容易记住。" }];
    Lesson.start({ title: "易错本", exercises: ex.concat(Lesson.build.review(ids)), kind: "review", requeue: false, xp: 8 });
  },
  remindToggle: function () {
    var rm = S.remind = S.remind || { on: false, h: 20, m: 0 }; rm.on = !rm.on; Store.save();
    if (G.hasNative) G.native(rm.on ? "setReminder" : "cancelReminder", rm.h, rm.m);
    App.toast(rm.on ? "已开启：每天 " + U.pad(rm.h) + ":" + U.pad(rm.m) + " 提醒你" : "已关闭每日提醒"); App.render();
  },
  remindTime: function (el) {
    var rm = S.remind; rm.h = +el.dataset.h; rm.m = +el.dataset.m; Store.save();
    if (G.hasNative) G.native("setReminder", rm.h, rm.m);
    App.toast("提醒时间：每天 " + U.pad(rm.h) + ":" + U.pad(rm.m)); App.render();
  },
  startStory: function (el) { var st = storyOf(el.dataset.s); dlgStop(); Lesson.start({ title: st.title, exercises: Lesson.build.story(st), kind: "learn", requeue: false, xp: 10 }); },
  tafeDrill: function (el) { var g = groupItems(el.dataset.arg); Lesson.start({ title: "语法小测", exercises: U.shuffle(g.tafe.drill.slice()).map(function (d) { return Lesson.drillEx(d); }), kind: "learn", requeue: true, xp: 8 }); },
  phSeg: function (el) { App.seg.ph = el.dataset.v; App.render(); },
  startScenario: function (el) {
    var u = UNITS[+el.dataset.u];
    Lesson.start({ title: "情景模拟", exercises: Lesson.build.scenario(u), kind: "test", requeue: false, xp: 10, onFinish: function (r) { var p = Prog.unit(u.id); p.sc = Math.max(p.sc || 0, r.score); } });
  },
  shadowDlg: function (el) {
    var u = UNITS[+el.dataset.u], roles = u.dialogue.roles;
    dlgStop();
    Lesson.start({ title: "逐句跟读", exercises: u.dialogue.lines.map(function (l) { return { type: "speak", en: l.en, zh: l.zh, who: l.r === "A" ? roles.A : "你" }; }), kind: "learn", requeue: false, xp: 10 });
  },
  rolePlay: function (el) { var u = UNITS[+el.dataset.u]; dlgStop(); Lesson.start({ title: "角色扮演", exercises: Lesson.build.roleplay(u), kind: "learn", requeue: false, xp: 10 }); },
  startPron: function (el) { Lesson.start({ title: "澳音训练", exercises: Lesson.build.pron(LIB.pron[+el.dataset.i]), kind: "learn", requeue: false, xp: 10 }); },
  dlgPlay: function () { dlgPlayAll(); },
  dlgZh: function (el) { DP.zh = !DP.zh; el.classList.toggle("on", DP.zh); U.$$(".dl .zh").forEach(function (z) { z.classList.toggle("hidden", !DP.zh); }); },
  dlgHide: function (el) { DP.hide = !DP.hide; el.classList.toggle("on", DP.hide); U.$$(".dl").forEach(function (d) { d.classList.toggle("blur", DP.hide); }); },
  dlgSlow: function (el) { DP.slow = !DP.slow; el.classList.toggle("on", DP.slow); },
  dlLine: function (el) {
    var i = +el.dataset.li, line = U.$('.dl[data-li="' + i + '"]');
    if (line && line.classList.contains("blur")) { line.classList.remove("blur"); }
    var b = U.$("#dlPlay"); if (b) b.dataset.on = "0";
    dlgStop(); line.classList.add("active");
    TTS.speak(DP.unit.dialogue.lines[i].en, DP.slow).then(function () { line.classList.remove("active"); });
  },
  set: function (el) {
    var k = el.dataset.k, v = el.dataset.v;
    if (k === "goal") S.goal = +v;
    else if (k === "mustPer") S.mustPer = +v;
    else if (k === "rate" || k === "fs") S.settings[k] = +v;
    else S.settings[k] = v;
    if (k === "speak") ASR.mode = null;
    Store.save(); App.applyTheme(); App.render();
    if (k === "rate") TTS.speak("How are you going?");
  },
  toggleSet: function (el) { var k = el.dataset.k; S.settings[k] = !S.settings[k]; Store.save(); el.classList.toggle("on", S.settings[k]); },
  resetAsk: function () {
    App.sheet('<h3>重置全部进度？</h3><p>经验值、连续天数、课程进度和复习记录都会被清除，不能恢复。</p><button class="btn red" data-a="resetDo">确认重置</button><button class="btn ghost" data-a="sheetClose">取消</button>');
  },
  resetDo: function () { Store.reset(); App.closeSheet(); App.obStep = 0; App.stack = []; App.tab = "learn"; App.applyTheme(); App.render(); App.toast("进度已重置"); }
};

})();
