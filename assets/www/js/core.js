/* OzTalk core: utils, store, FSRS, items, audio (TTS), speech (ASR), recorder, scoring */
(function () {
"use strict";
var G = window;

// ------------------------------------------------------------------ utils
var U = G.U = {};
U.$ = function (s, r) { return (r || document).querySelector(s); };
U.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
U.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
U.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
U.pick = function (a, n, exclude) {
  var pool = a.filter(function (x) { return !exclude || exclude.indexOf(x) < 0; });
  var out = [], seen = {};
  pool = U.shuffle(pool);
  for (var i = 0; i < pool.length && out.length < n; i++) { var x = pool[i]; var k = (x && typeof x === "object") ? (x.id || x.en || JSON.stringify(x)) : String(x).toLowerCase(); if (!seen[k]) { seen[k] = 1; out.push(pool[i]); } }
  return out;
};
U.pad = function (n) { return n < 10 ? "0" + n : "" + n; };
U.dayStr = function (d) { d = d || new Date(); return d.getFullYear() + "-" + U.pad(d.getMonth() + 1) + "-" + U.pad(d.getDate()); };
U.today = function () { return U.dayStr(new Date()); };
U.addDays = function (str, n) { var p = str.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return U.dayStr(d); };
U.daysBetween = function (a, b) { var pa = a.split("-"), pb = b.split("-"); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 86400000); };
U.hash = function (s) { var h = 0; for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; } return Math.abs(h); };
U.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
U.debounce = function (fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; };

// ------------------------------------------------------------------ icons (hand-drawn line icons)
var P = {
  learn: '<path d="M3 10.5 12 4l9 6.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
  practice: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  review: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  vol: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
  slow: '<text x="12" y="17.5" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" stroke="none">慢</text>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  play: '<path d="M7 5v14l12-7z"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  chev: '<path d="M9 5l7 7-7 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 3 0-3 0-5.5 1-8.5z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 1h13"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5 2"/><path d="M10 9a2 2 0 0 1 4 0"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  trophy: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
  brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h0a3 3 0 0 1-3-3"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 4.4-1"/>',
  replay: '<path d="M4 12a8 8 0 1 0 2.3-5.7"/><path d="M4 4v5h5"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .7 3.2 2.2 3.8 5"/>',
  wave: '<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10"/><path d="M10 9.5V4a1.5 1.5 0 0 1 3 0v6"/><path d="M13 9.5V5.5a1.5 1.5 0 0 1 3 0V13"/><path d="M7 11.5V9a1.5 1.5 0 0 0-3 0v4a8 8 0 0 0 8 8h1a6 6 0 0 0 6-6v-5.5a1.5 1.5 0 0 0-3 0"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>'
};
U.icon = function (name, cls) { return '<svg class="i ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || P.info) + "</svg>"; };

// ------------------------------------------------------------------ store
var KEY = "oztalk.v1";
function defaults() {
  return {
    v: 1, created: U.today(), onboarded: false, goal: 20, level: 0,
    xp: 0, days: {}, streak: { count: 0, last: "" }, best: 0,
    unit: {},           // unitId -> { done: [bool x5], quiz: best score }
    cards: {},          // id -> fsrs card
    seen: {},           // practice-lesson learned flags
    stats: { lessons: 0, perfect: 0, speak: 0, correct: 0, answered: 0, reviews: 0, minutes: 0 },
    purpose: null, placement: null, stageTests: {}, hidePT: false,
    settings: { rate: 0.95, slow: 0.6, autoplay: true, theme: "system", speak: "auto", sfx: true, haptic: true, zh: true, fs: 16 },
    noSpeakUntil: 0,
    lv: {},             // 情景进阶 id -> best score
    sitcom: {},         // 情景剧 集 id -> { best, n }
    remind: { on: false, h: 20, m: 0 }
  };
}
var S;
function load() {
  var raw = null;
  try { raw = localStorage.getItem(KEY); } catch (e) {}
  if (raw) {
    try {
      var o = JSON.parse(raw);
      var d = defaults();
      for (var k in d) if (!(k in o)) o[k] = d[k];
      for (var k2 in d.settings) if (!(k2 in o.settings)) o.settings[k2] = d.settings[k2];
      for (var k3 in d.stats) if (!(k3 in o.stats)) o.stats[k3] = d.stats[k3];
      if (!o.streak || typeof o.streak !== "object") o.streak = d.streak;
      return o;
    } catch (e) {
      try { localStorage.setItem(KEY + ".corrupt", raw); } catch (e2) {}
    }
  }
  return defaults();
}
S = G.S = load();
G.Store = {
  save: function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn("save failed", e); } },
  reset: function () { S = G.S = defaults(); G.Store.save(); },
  defaults: defaults
};
G.Store.saveSoon = U.debounce(G.Store.save, 300);

// ------------------------------------------------------------------ progress helpers
var Prog = G.Prog = {};
Prog.todayXP = function () { return S.days[U.today()] || 0; };
Prog.streak = function () {
  var t = U.today();
  if (S.streak.last === t || S.streak.last === U.addDays(t, -1)) return S.streak.count;
  return 0;
};
Prog.addXP = function (n) {
  var t = U.today();
  var before = Prog.todayXP();
  S.xp += n; S.days[t] = before + n;
  if (S.streak.last !== t) {
    S.streak.count = (S.streak.last === U.addDays(t, -1)) ? S.streak.count + 1 : 1;
    S.streak.last = t;
    if (S.streak.count > S.best) S.best = S.streak.count;
  }
  G.Store.save();
  return { goalHit: before < S.goal && before + n >= S.goal };
};
Prog.unit = function (id) { if (!S.unit[id]) S.unit[id] = { done: [false, false, false, false, false], quiz: 0 }; return S.unit[id]; };
// linear unlocking: returns {u, d} of the first not-done node
Prog.current = function () {
  for (var i = 0; i < UNITS.length; i++) {
    var p = Prog.unit(UNITS[i].id);
    for (var d = 0; d < 5; d++) if (!p.done[d]) return { u: i, d: d };
  }
  return { u: UNITS.length, d: 0 };
};
Prog.isUnlocked = function (ui, d) {
  var c = Prog.current();
  if (ui < c.u) return true;
  if (ui === c.u) return d <= c.d;
  return false;
};
Prog.unitsPassed = function () { var n = 0; UNITS.forEach(function (u) { if (Prog.unit(u.id).done[4]) n++; }); return n; };

// ------------------------------------------------------------------ FSRS (v4.5 default parameters)
var W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
var DECAY = -0.5, FACTOR = 19 / 81, DAY = 86400000;
var FSRS = G.FSRS = {};
// 目标记忆保持率 0.92（默认 0.9）：复习来得更勤，适合需要反复巩固的成年学习者
FSRS.RET = 0.92;
FSRS.retr = function (t, s) { return Math.pow(1 + FACTOR * t / s, DECAY); };
FSRS.interval = function (s) { return Math.max(1, Math.round(s / FACTOR * (Math.pow(FSRS.RET, 1 / DECAY) - 1))); };
function d0(g) { return U.clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10); }
FSRS.review = function (c, g, now) {
  now = now || Date.now();
  if (!c || !c.reps) {
    c = { s: W[g - 1], d: d0(g), reps: 1, lapses: g === 1 ? 1 : 0, last: now };
  } else {
    var elapsed = Math.max(0, (now - c.last) / DAY);
    var r = FSRS.retr(elapsed, c.s);
    var nd = c.d - W[6] * (g - 3);
    nd = W[7] * d0(4) + (1 - W[7]) * nd;
    c.d = U.clamp(nd, 1, 10);
    if (elapsed < 0.5) {
      // same-day review: short-term stability update
      c.s = c.s * (g === 1 ? 0.5 : (g === 2 ? 1 : (g === 3 ? 1.2 : 1.5)));
    } else if (g === 1) {
      c.s = Math.min(c.s, W[11] * Math.pow(c.d, -W[12]) * (Math.pow(c.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
      c.lapses = (c.lapses || 0) + 1;
    } else {
      var hard = g === 2 ? W[15] : 1, easy = g === 4 ? W[16] : 1;
      c.s = c.s * (Math.exp(W[8]) * (11 - c.d) * Math.pow(c.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy + 1);
    }
    c.s = Math.max(0.1, c.s);
    c.reps++; c.last = now;
  }
  if (g === 1) c.due = now + 10 * 60000;           // relearn in 10 minutes
  else c.due = now + FSRS.interval(c.s) * DAY;
  return c;
};
FSRS.strength = function (c) {
  if (!c) return 0;
  var t = (Date.now() - c.last) / DAY;
  return U.clamp(FSRS.retr(t, c.s) * Math.min(1, c.s / 21 + 0.25), 0, 1);
};

// ------------------------------------------------------------------ item registry
var Items = G.Items = {};
var REG = {};
function parse(str) { var p = str.split("|"); return { en: p[0], zh: p[1], ex: p[2] || "", exZh: p[3] || "" }; }
Items.build = function () {
  UNITS.forEach(function (u) {
    u.words.forEach(function (w, i) { REG["w:" + u.id + ":" + i] = { id: "w:" + u.id + ":" + i, kind: "word", en: w.en, zh: w.zh, ipa: w.ipa, ex: w.ex, exZh: w.exZh, tip: w.tip, src: u.title }; });
    u.chunks.forEach(function (c, i) { REG["c:" + u.id + ":" + i] = { id: "c:" + u.id + ":" + i, kind: "chunk", en: c.en, zh: c.zh, note: c.note, src: u.title }; });
    u.aussie.forEach(function (a, i) { REG["a:" + u.id + ":" + i] = { id: "a:" + u.id + ":" + i, kind: "aussie", en: a.en, zh: a.zh, note: a.note, ex: a.ex, src: u.title }; });
  });
  LIB.wordGroups.forEach(function (g) {
    g.items = g.items.map(function (s, i) { var o = typeof s === "string" ? parse(s) : s; o.id = "x:" + g.id + ":" + i; o.kind = "word"; o.src = g.name; REG[o.id] = o; return o; });
  });
  LIB.slang = LIB.slang.map(function (s, i) { if (typeof s !== "string") return s; var o = parse(s); o.id = "s:" + i; o.kind = "aussie"; o.src = "澳洲口语"; REG[o.id] = o; return o; });
  LIB.sentences = LIB.sentences.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|"); var o = { id: "t:" + i, kind: "chunk", en: p[0], zh: p[1], note: p[2] || "", src: "常用句" }; REG[o.id] = o; return o; });
  (LIB.upgrades || []).forEach(function (g) {
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|");
      var o = { id: "v:" + g.id + ":" + i, kind: "upgrade", plain: p[0], en: p[1], ipa: p[2], zh: p[3], ex: p[4], exZh: p[5], note: p[6] || "", soft: !!g.soft, src: "词汇升级 · " + g.name }; REG[o.id] = o; return o; });
  });
  (LIB.roots || []).forEach(function (r, ri) {
    var rid = r.root.split(" ")[0];
    r.items = r.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|");
      var o = { id: "r:" + rid + ":" + i, kind: "word", root: r.root, rootMean: r.mean, parts: p[0], en: p[1], ipa: p[2], zh: p[3], ex: p[4], exZh: p[5], tip: p[0], src: "词根 " + r.root + "（" + r.mean + "）" }; REG[o.id] = o; return o; });
  });
  (LIB.idioms || []).forEach(function (g) {
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|");
      var o = { id: "i:" + g.id + ":" + i, kind: "idiom", oz: g.id === "oz", en: p[0], ipa: p[1], zh: p[2], ex: p[3], exZh: p[4], note: p[5] || "", src: "习语 · " + g.name }; REG[o.id] = o; return o; });
  });
  (LIB.tafe || []).forEach(function (g) {
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|"), id = "f:" + g.id + ":" + i, src = "TAFE · " + g.name, o;
      if (g.kind === "upgrade") o = { id: id, kind: "upgrade", plain: p[0], en: p[1], ipa: p[2], zh: p[3], ex: p[4], exZh: p[5], note: p[6] || "", src: src, tafe: g.id };
      else o = { id: id, kind: g.kind, en: p[0], ipa: p[1] || "", zh: p[2], ex: p[3] || "", exZh: p[4] || "", note: p[5] || "", src: src, tafe: g.id };
      REG[id] = o; return o; });
  });
  // 生活小知识卡（短视频知识点整理）：字段同 LIB.tafe
  (LIB.cards || []).forEach(function (g) {
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|");
      var o = { id: "k:" + g.id + ":" + i, kind: g.kind, en: p[0], ipa: p[1] || "", zh: p[2], ex: p[3] || "", exZh: p[4] || "", note: p[5] || "", src: "小知识卡 · " + g.name, tafe: g.id };
      REG[o.id] = o; return o; });
  });
  // 口语必背 1000 句：按顺序编号，每天安排新句，复习间隔比普通内容短（见 Must.tighten）
  var mno = 0;
  (LIB.must || []).forEach(function (g) {
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|");
      var o = { id: "m:" + g.id + ":" + i, kind: "chunk", en: p[0], ipa: "", zh: p[1], ex: "", exZh: "", note: p[2] || "", src: "必背 1000 句 · " + g.name, tafe: g.id, must: true, no: ++mno };
      REG[o.id] = o; return o; });
  });
  // 经典对白句：单词都认识、合起来不懂的短句。字段同 LIB.tafe；hot = 复习间隔同必背句一样缩短
  (LIB.plain || []).forEach(function (g) {
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|");
      var o = { id: "d:" + g.id + ":" + i, kind: "chunk", en: p[0], ipa: p[1] || "", zh: p[2], ex: p[3] || "", exZh: p[4] || "", note: p[5] || "", src: "经典对白 · " + g.name, tafe: g.id, hot: true };
      REG[o.id] = o; return o; });
  });
  // 万能句型：每组一个句型，例句里 [方括号] 是可替换部分；去掉方括号注册，并自动出“换词填空”题
  (LIB.patterns || []).forEach(function (g) {
    var slots = [];
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|"), m = /\[([^\]]+)\]/.exec(p[0]);
      var o = { id: "y:" + g.id + ":" + i, kind: "chunk", en: p[0].replace(/[\[\]]/g, ""), ipa: "", zh: p[1], ex: "", exZh: "", note: p[2] || "", src: "万能句型 · " + g.pat, tafe: g.id, hot: true, slot: m ? m[1] : "", frame: m ? p[0].replace(/\[[^\]]+\]/, "___") : "" };
      if (o.slot) slots.push(o.slot); REG[o.id] = o; return o; });
    g.name = g.pat; g.sub = g.zh; g.kind = "chunk"; g.icon = (LIB.patCats[g.cat] || [])[1] || "🧩"; g.plain = true;
    g.drill = g.items.filter(function (x) { return x.slot; }).map(function (x) {
      var others = slots.filter(function (s) { return s !== x.slot; }); others = U.shuffle(others).slice(0, 2);
      return ["换词填空：" + x.zh + "\n" + x.frame, [x.slot].concat(others), 0, x.en + (x.note ? "　" + x.note : "")];
    });
  });
  // 昆士兰生活英语：字段同 LIB.tafe，复习时按组出题（tafe 字段存组 id）
  (LIB.qld || []).forEach(function (g) {
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|");
      var o = { id: "q:" + g.id + ":" + i, kind: g.kind, en: p[0], ipa: p[1] || "", zh: p[2], ex: p[3] || "", exZh: p[4] || "", note: p[5] || "", src: "昆州 · " + g.name, tafe: g.id };
      REG[o.id] = o; return o; });
  });
  (LIB.levels || []).forEach(function (lv) {
    lv.id = lv.u + "-" + lv.tier;
    lv.items = lv.keys.map(function (k, i) { var id = "l:" + lv.id + ":" + i;
      var o = { id: id, kind: "chunk", en: k[0], zh: k[1], note: k[2] || "", src: (["", "基础情景 · ", "进阶情景 · ", "高阶情景 · "][lv.tier]) + lv.title, lv: lv.id };
      lv.lines.forEach(function (l) { if (!o.ex && l[1] !== o.en && l[1].toLowerCase().indexOf(o.en.replace(/[.?!…]+$/, "").replace(/\s*…$/, "").toLowerCase().slice(0, 18)) >= 0) { o.ex = l[1]; o.exZh = l[2]; } });
      REG[id] = o; return o; });
  });
  // 情景喜剧《6B 合租屋》的重点表达
  if (LIB.sitcom) LIB.sitcom.episodes.forEach(function (ep, n) {
    ep.n = n + 1;
    ep.items = ep.keys.map(function (k, i) { var id = "sc:" + ep.id + ":" + i;
      var o = { id: id, kind: "chunk", en: k[0], zh: k[1], note: k[2] || "", src: "情景剧 · " + ep.title, sc: ep.id };
      var key = o.en.replace(/[.?!…,]+$/, "").replace(/…/g, "").toLowerCase().trim().slice(0, 18);
      ep.lines.forEach(function (l) { if (!o.ex && l[1].toLowerCase().indexOf(key) >= 0) { o.ex = l[1]; o.exZh = l[2]; } });
      REG[id] = o; return o; });
  });
  // 核心词 900（按天分组）
  (LIB.coreWords || []).forEach(function (g) {
    g.items = g.items.map(function (s, i) { if (typeof s !== "string") return s; var p = s.split("|");
      var o = { id: "z:" + g.id + ":" + i, kind: "word", en: p[0], ipa: p[1] || "", zh: p[2], ex: "", exZh: "", src: "核心词 900 · " + g.name }; REG[o.id] = o; return o; });
  });
  // 单词记忆方法 LIB.mem[小写单词] = ["类型：内容", ...]
  if (LIB.mem) Object.keys(REG).forEach(function (id) { var o = REG[id]; if (o.kind !== "word") return; var m = LIB.mem[String(o.en).toLowerCase()]; if (m) o.mem = m; if (!o.ipa && LIB.ipaFix && LIB.ipaFix[o.en]) o.ipa = LIB.ipaFix[o.en]; });
  // 句子详解：什么时候说、例句、同类说法（按英文原句匹配，补到所有模块的同一句上）
  if (LIB.rich) { var RK = {}; Object.keys(LIB.rich).forEach(function (k) { RK[Items.key(k)] = LIB.rich[k]; });
    Object.keys(REG).forEach(function (id) { var o = REG[id]; if (o.kind === "word") return; var r = RK[Items.key(o.en)]; if (!r) return;
      o.scene = r[0]; o.alt = r[3]; if (!o.ex || o.ex === o.en) { o.ex = r[1]; o.exZh = r[2]; } });
  }
};
Items.key = function (s) { return String(s || "").toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z' ]/g, "").replace(/\s+/g, " ").trim(); };
Items.get = function (id) { return REG[id]; };
// 选项互译：答完题后每个选项下面标出对应的中文或英文
var GL = null;
Items.gloss = function (s, toEn) { if (!GL) { GL = { e: {}, z: {} }; var addGl = function (en, zh) { if (typeof en !== "string" || typeof zh !== "string" || !en || !zh) return; var ek = Items.key(en); if (!GL.e[ek]) GL.e[ek] = zh; if (!GL.z[zh]) GL.z[zh] = en; };
    Object.keys(REG).forEach(function (id) { var o = REG[id]; addGl(o.en, o.zh); });
    // 对话、情景关卡、情景剧、故事里的句子不是条目，也要能互译
    var seen = [], walk = function (o, d) { if (!o || typeof o !== "object" || d > 8 || seen.indexOf(o) >= 0) return; seen.push(o); if (Array.isArray(o)) { o.forEach(function (x) { walk(x, d + 1); }); return; } addGl(o.en, o.zh); Object.keys(o).forEach(function (k) { if (o[k] && typeof o[k] === "object") walk(o[k], d + 1); }); };
    try { walk(typeof UNITS !== "undefined" ? UNITS : null, 0); walk(G.LIB, 0); } catch (e) {} }
  return toEn ? (GL.z[s] || "") : (GL.e[Items.key(s)] || ""); };
Items.all = function () { return Object.keys(REG).map(function (k) { return REG[k]; }); };
Items.learn = function (ids, grade) {
  var now = Date.now();
  ids.forEach(function (id) { if (!S.cards[id]) S.cards[id] = FSRS.review(null, grade || 2, now); });
  G.Store.save();
};
// ---------- 必背句：每天固定几句新句 + 到期复习 + 额外多刷几句已学的
var Must = G.Must = {};
Must.all = function () { var a = []; (LIB.must || []).forEach(function (g) { a = a.concat(g.items); }); return a; };
Must.perDay = function () { return S.mustPer || 10; };
Must.today = function () { var m = S.mustLog || {}; return m[U.today()] || 0; };
Must.next = function (n) { return Must.all().filter(function (x) { return !S.cards[x.id]; }).slice(0, n); };
Must.learned = function () { return Must.all().filter(function (x) { return S.cards[x.id]; }); };
Must.due = function () { var now = Date.now(); return Must.learned().filter(function (x) { return S.cards[x.id].due <= now; }).map(function (x) { return x.id; }); };
Must.markNew = function (n) { var m = S.mustLog || (S.mustLog = {}), k = U.today(); m[k] = (m[k] || 0) + n; };
// 必背句的下次复习比普通内容早一半，最长不超过 21 天：多见几次，记得更牢
Must.tighten = function (id) { var it = Items.get(id), c = S.cards[id]; if (!it || !(it.must || it.hot) || !c || !c.last) return; var gap = c.due - c.last; if (gap > 3600000) c.due = c.last + Math.min(gap * 0.5, 21 * DAY); };
// 从已学的必背句里挑几句（先挑到期的，再挑最不稳的），插到别的练习里顺便刷
Must.pick = function (n) {
  var due = Must.due(), rest = Must.learned().map(function (x) { return x.id; }).filter(function (id) { return due.indexOf(id) < 0; });
  rest.sort(function (a, b) { return FSRS.strength(S.cards[a]) - FSRS.strength(S.cards[b]); });
  return due.concat(rest).slice(0, n);
};
Items.due = function () {
  var now = Date.now();
  return Object.keys(S.cards).filter(function (id) { return REG[id] && S.cards[id].due <= now; }).sort(function (a, b) { return S.cards[a].due - S.cards[b].due; });
};
// 易错本：忘过 2 次以上的内容
Items.leeches = function () {
  return Object.keys(S.cards).filter(function (id) { return REG[id] && (S.cards[id].lapses || 0) >= 2; }).sort(function (a, b) { return S.cards[b].lapses - S.cards[a].lapses || S.cards[a].s - S.cards[b].s; });
};
// 5 分钟快练：最急的待复习 + 易错 + 最不稳的，最多 n 条
Items.quick = function (n) {
  n = n || 8; var due = Items.due(), out = due.slice(0, n);
  Items.leeches().forEach(function (id) { if (out.length < n && out.indexOf(id) < 0) out.push(id); });
  if (out.length < n) Object.keys(S.cards).filter(function (id) { return REG[id] && out.indexOf(id) < 0; }).sort(function (a, b) { return S.cards[a].s - S.cards[b].s; }).slice(0, n - out.length).forEach(function (id) { out.push(id); });
  return out;
};
Items.learnedCount = function () { return Object.keys(S.cards).filter(function (id) { return REG[id]; }).length; };
Items.kindName = { word: "单词", chunk: "句块", aussie: "澳洲说法", upgrade: "词汇升级", idiom: "习语" };

// ------------------------------------------------------------------ native bridge plumbing
var NB = G.NativeBridge || null;
G.hasNative = !!NB;
var listeners = {};
G.onNative = function (type, fn) { (listeners[type] = listeners[type] || []).push(fn); };
G.__native = function (type, data) {
  (listeners[type] || []).slice().forEach(function (fn) { try { fn(data); } catch (e) { console.error(e); } });
};
G.native = function (method) {
  if (!NB || typeof NB[method] !== "function") return undefined;
  try { return NB[method].apply(NB, Array.prototype.slice.call(arguments, 1)); } catch (e) { console.warn("native " + method + " failed", e); return undefined; }
};
G.nativeJSON = function (method) { var r = G.native(method); if (!r) return null; try { return JSON.parse(r); } catch (e) { return null; } };

// ------------------------------------------------------------------ TTS
var TTS = G.TTS = { info: { ready: false, lang: "", engine: "", error: "" }, browserVoice: null };
var pending = {}, seq = 0, cur = null;
TTS.init = function () {
  if (G.hasNative) {
    var i = G.nativeJSON("ttsInfo"); if (i) TTS.info = i;
    G.onNative("tts", function (d) { TTS.info = d; G.App && G.App.onTtsInfo && G.App.onTtsInfo(); });
    G.onNative("ttsDone", function (id) { if (pending[id]) { var f = pending[id]; delete pending[id]; f(); } });
  } else if ("speechSynthesis" in G) {
    var pickVoice = function () {
      var vs = speechSynthesis.getVoices() || [];
      var pref = ["en-AU", "en_AU", "en-GB", "en_GB", "en-NZ", "en-US", "en_US", "en"];
      for (var p = 0; p < pref.length; p++) for (var i = 0; i < vs.length; i++) if ((vs[i].lang || "").replace("_", "-").indexOf(pref[p].replace("_", "-")) === 0) { TTS.browserVoice = vs[i]; TTS.info = { ready: true, lang: vs[i].lang, engine: "browser", voice: vs[i].name }; return; }
      TTS.info = { ready: vs.length > 0, lang: vs.length ? "default" : "", engine: "browser", error: vs.length ? "" : "no_voices" };
    };
    pickVoice();
    try { speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
  } else {
    TTS.info = { ready: false, lang: "", engine: "none", error: "no_engine" };
  }
};
TTS.accent = function () {
  var l = (TTS.info.lang || "").toLowerCase().replace("-", "_");
  if (!TTS.info.ready) return "不可用";
  if (l.indexOf("en_au") === 0) return "澳洲口音";
  if (l.indexOf("en_gb") === 0) return "英式口音";
  if (l.indexOf("en_nz") === 0) return "新西兰口音";
  if (l.indexOf("en_us") === 0) return "美式口音";
  return "英语";
};
TTS.stop = function () {
  if (G.hasNative) G.native("stopSpeak"); else if ("speechSynthesis" in G) speechSynthesis.cancel();
  Object.keys(pending).forEach(function (k) { var f = pending[k]; delete pending[k]; f(); });
  cur = null;
};
// 发音词典：澳洲俚语、缩写和特殊拼写，在朗读前替换成 TTS 能正确读出的拼写（屏幕上的文字不变）
var SAYFIX = [
  [/\bg['’]day\b/gi, "gidday"], [/\bgday\b/gi, "gidday"],
  [/\bEFTPOS\b/g, "eft pos"], [/\butes?\b/gi, function (m) { return m.length > 3 ? "yoots" : "yoot"; }],
  [/\brego\b/gi, "redge oh"], [/\bavo\b/gi, "avvo"], [/\bavos\b/gi, "avvos"], [/\bmacca['’]?s\b/gi, "mackers"],
  [/\bTAFE\b/g, "tayf"], [/\bmyGov\b/g, "my gov"], [/\bPayID\b/g, "pay I D"], [/\bChrissie\b/g, "Krissie"],
  [/\b[Tt]a\b(?=[.!,]|$)/g, "tah"], [/\bya\b/g, "yuh"],
  [/\bbottle-o\b/gi, "bottle oh"], [/\bdevo\b/gi, "devvo"], [/\bpovo\b/gi, "povvo"], [/\bdefo\b/gi, "deffo"],
  [/\bsmoko\b/gi, "smoke oh"], [/\bStraya\b/g, "Strayah"], [/\bbikkie\b/gi, "bickie"], [/\bbrekky\b/gi, "brekkie"],
  [/\bwoop woop\b/gi, "whoop whoop"], [/\btriple zero\b/gi, "triple zero"], [/\b000\b/g, "triple zero"],
  [/\bWWCC\b/g, "Working with Children Check"], [/\bentrée/gi, "ontray"], [/\bJP\b/g, "J P"], [/\bRBT\b/g, "R B T"],
  [/\bU-ey\b/g, "you-ee"], [/\bATO\b/g, "A T O"], [/\bGP\b/g, "G P"], [/\bEkka\b/g, "Ekkah"], [/\bEAL\b/g, "E A L"], [/\bETA\b/g, "E T A"], [/\bEDP\b/g, "E D P"], [/\bEDT\b/g, "E D T"], [/\bservo\b/gi, "servvo"], [/\bsanga\b/gi, "sanger"], [/\bchook(s?)\b/gi, "chook$1"], [/\bCostco\b/g, "Cost co"],
  [/\bM4\b/g, "M four"], [/\bAMEP\b/g, "A M E P"], [/\bIELTS\b/g, "eye elts"], [/\bNRL\b/g, "N R L"], [/\bAFL\b/g, "A F L"]
];
TTS.fix = function (text) { var t = String(text || ""); SAYFIX.forEach(function (r) { t = t.replace(r[0], r[1]); }); return t; };
TTS.speak = function (text, slow) {
  text = TTS.fix(String(text || "").replace(/___/g, "blank").replace(/\s*\/\s*/g, ", "));
  var rate = slow ? S.settings.slow : S.settings.rate;
  TTS.stop();
  return new Promise(function (resolve) {
    var id = "u" + (++seq);
    var done = false;
    var fin = function () { if (done) return; done = true; if (cur === id) cur = null; resolve(); };
    cur = id;
    // safety timeout based on text length
    setTimeout(fin, 1500 + text.length * 110 / rate);
    if (G.hasNative) {
      pending[id] = fin;
      if (!TTS.info.ready) { delete pending[id]; G.App && G.App.ttsMissing && G.App.ttsMissing(); setTimeout(fin, 300); return; }
      G.native("speak", text, rate, id);
    } else if ("speechSynthesis" in G && TTS.info.ready) {
      try {
        var u = new SpeechSynthesisUtterance(text);
        if (TTS.browserVoice) { u.voice = TTS.browserVoice; u.lang = TTS.browserVoice.lang; } else u.lang = "en-AU";
        u.rate = rate; u.onend = fin; u.onerror = fin;
        speechSynthesis.speak(u);
      } catch (e) { setTimeout(fin, 200); }
    } else {
      setTimeout(fin, 300);
    }
  });
};

// ------------------------------------------------------------------ sound effects (generated, no files)
var actx = null;
G.SFX = function (kind) {
  if (!S.settings.sfx) return;
  try {
    actx = actx || new (G.AudioContext || G.webkitAudioContext)();
    var notes = kind === "ok" ? [[660, 0], [880, 0.09]] : kind === "no" ? [[300, 0], [220, 0.12]] : [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.3]];
    notes.forEach(function (n) {
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === "no" ? "triangle" : "sine"; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, actx.currentTime + n[1]);
      g.gain.exponentialRampToValueAtTime(0.18, actx.currentTime + n[1] + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + n[1] + 0.22);
      o.connect(g); g.connect(actx.destination); o.start(actx.currentTime + n[1]); o.stop(actx.currentTime + n[1] + 0.25);
    });
  } catch (e) {}
};
G.haptic = function (k) { if (S.settings.haptic) G.native("haptic", k || "tap"); };

// ------------------------------------------------------------------ speech recognition
var ASR = G.ASR = { mode: null, lastError: "" };
// 识别引擎：offline = 内置离线英语识别（Vosk，不需要谷歌和网络）；system = 系统语音识别
ASR.offline = function () { if (!G.hasNative) return null; var i = G.nativeJSON("offlineInfo"); return i && i.state ? i : null; };
// 只要 App 带了离线引擎，就只用它（ColorOS 的系统识别只认中文，不能用来给英语打分）
ASR.engine = function () { return ASR.offline() ? "offline" : "system"; };
ASR.available = function () {
  if (G.hasNative) { if (ASR.engine() === "offline") return true; var i = G.nativeJSON("speechInfo"); return !!(i && i.available); }
  return !!(G.webkitSpeechRecognition || G.SpeechRecognition);
};
// resolved speaking mode: "asr" | "record" | "self"
ASR.resolveMode = function () {
  // 所有口语题都由 App 自动评分。每次都重新判断，评分引擎准备好后立刻切回自动打分（不再“一次失败就一直不计分”）
  if (!G.hasNative) return ASR.available() ? "asr" : "self";
  if (ASR.mode) return ASR.mode; // 只有“系统识别只认中文”时才会固定
  var o = ASR.offline();
  if (o && o.state === "error") return "fix";
  return ASR.available() ? "asr" : (o ? "fix" : "record");
};
ASR.degrade = function (code) { ASR.mode = G.hasNative ? "record" : "self"; ASR.lastError = code; };
// 评分引擎问题日志：保存在本机，“我的”页可以随时查看（提示一闪而过也能看到原因）
ASR.log = function (code, detail) {
  try {
    var a = S.asrLog || (S.asrLog = []);
    var d = new Date(), t = (d.getMonth() + 1) + "/" + d.getDate() + " " + U.pad(d.getHours()) + ":" + U.pad(d.getMinutes());
    var msg = String(code || "") + (detail ? ": " + String(detail).slice(0, 800) : "");
    if (a.length && a[a.length - 1].m === msg) { a[a.length - 1].t = t; a[a.length - 1].n = (a[a.length - 1].n || 1) + 1; }
    else a.push({ t: t, m: msg });
    if (a.length > 12) a.splice(0, a.length - 12);
    Store.save();
  } catch (e) {}
};
ASR.retry = function () { ASR.mode = null; ASR.lastError = ""; G.native("offlinePrepare"); };
ASR.diag = function () { var d = G.hasNative ? G.nativeJSON("offlineDiag") : null; return d || {}; };
// 评分引擎启动失败时显示：错误原因 + 一键重试（不让用户自己评分）
ASR.fixBox = function () {
  var o = ASR.offline() || {}, d = ASR.diag();
  var loading = o.state === "loading";
  return '<div class="box note fix-box" style="width:100%"><div class="lbl">' + U.icon("alert") + (loading ? "评分引擎正在启动…" : "评分引擎启动失败") + '</div>' +
    '<div class="small">' + (loading ? "首次启动要准备约 40MB 的识别模型，大约 5–20 秒，好了会自动切换到自动打分。" : "点下面的按钮重新启动。如果还是不行，请把这一页截图发给我们。") + '</div>' +
    (loading ? '' : '<div class="small faint en" style="margin-top:6px;word-break:break-all">' + U.esc((o.error || d.error || "unknown") + " · " + (d.abi || "") + " · SDK " + (d.sdk || "") + " · model " + (d.model || "") + " · libs " + (d.libs || "") + " · free " + (d.free || "") + "MB · v" + ((G.nativeJSON("appInfo") || {}).version || "?")) + '</div>') +
    '<button class="btn' + (loading ? " hidden" : "") + '" data-a="asrRetry" style="margin-top:8px">重新启动评分引擎</button></div>';
};
var asrActive = null;
// 语法表：只含目标句的词，用于第二路“对照识别”，判断每个词读得准不准
// 评分模型下载（精简版安装包里不带模型）
ASR.needModel = function () { var o = ASR.offline(); return !!(o && (o.state === "missing" || o.state === "dlerror" || o.state === "downloading")); };
ASR.modelBox = function () {
  var o = ASR.offline() || {};
  var dl = o.state === "downloading";
  return '<div class="box note model-box" style="width:100%"><div class="lbl">' + U.icon("bulb") + '先下载发音评分模型</div>' +
    '<div class="small">App 要用它给你的发音自动打分。约 40MB，只需下载一次，之后完全离线使用。连着 Wi‑Fi 时会自动下载。</div>' +
    '<div class="dl-bar' + (dl ? "" : " hidden") + '"><div id="dlFill" style="width:' + (o.progress || 0) + '%"></div></div>' +
    '<div class="small muted" id="dlTxt">' + (dl ? "下载中… " + (o.progress || 0) + "%" : (o.state === "dlerror" ? "上次下载失败：网络连不上下载源。可以换个网络（或开代理）后重试。" : "")) + '</div>' +
    '<button class="btn' + (dl ? " hidden" : "") + '" id="dlBtn" data-a="dlModel" style="margin-top:8px">' + (o.state === "dlerror" ? "重试下载" : "下载评分模型（约 40MB）") + '</button></div>';
};
// ---------- 高级评分引擎（Whisper base.en，经 sherpa-onnx 离线运行）
ASR.whisper = function () { if (!G.hasNative) return null; var i = G.nativeJSON("whisperInfo"); return i && i.state ? i : null; };
ASR.whisperBox = function (compact) {
  var w = ASR.whisper(); if (!w || w.state === "ready") return "";
  var dl = w.state === "downloading" || w.state === "loading";
  return '<div class="box tip wh-box" style="width:100%;text-align:left"><div class="lbl">' + U.icon("bolt") + '升级高级评分引擎（推荐）</div>' +
    (compact ? '' : '<div class="small">用 OpenAI Whisper 识别模型，单词、短句和中式口音都认得更准，读对了不会再被误判。约 ' + (w.mb || 160) + 'MB，只下载一次，之后完全离线。连着 Wi‑Fi 时 App 会自动下载，也可以点下面的按钮马上下载。</div>') +
    '<div class="dl-bar' + (dl ? "" : " hidden") + '"><div id="whFill" style="width:' + (w.progress || 0) + '%"></div></div>' +
    '<div class="small muted" id="whTxt">' + (w.state === "downloading" ? "下载中… " + (w.progress || 0) + "%" : w.state === "loading" ? "正在启动…" : w.state === "dlerror" ? "下载失败，换个网络再试（会接着上次的进度下载）" : w.state === "error" ? "启动失败：" + U.esc(String(w.error || "").slice(0, 160)) : "") + '</div>' +
    '<button class="btn sm' + (dl ? " hidden" : "") + '" id="whBtn" data-a="whDownload" style="margin-top:8px;width:100%">' + (w.state === "dlerror" || w.state === "error" ? "重试" : "下载高级评分引擎（约 " + (w.mb || 160) + "MB）") + '</button></div>';
};
// 自动下载：连着 Wi‑Fi 时 App 自己在后台下载（原生端负责，断了续传）；用手机流量时问一次
ASR.net = function () { return G.hasNative ? G.nativeJSON("netInfo") || {} : {}; };
ASR.needAny = function () { var w = ASR.whisper(), o = ASR.offline(); return !!((w && (w.state === "missing" || w.state === "dlerror")) || (o && (o.state === "missing" || o.state === "dlerror"))); };
ASR.askDownload = function () {
  if (ASR._asked || !ASR.needAny()) return;
  var n = ASR.net(); if (!n.online || n.wifi || n.metered) return;
  if (S.dlAsk && Date.now() - S.dlAsk < 3 * 86400000) return;
  ASR._asked = true;
  var w = ASR.whisper() || {}, o = ASR.offline() || {}, mb = (w.state === "missing" || w.state === "dlerror" ? (w.mb || 160) : 0) + (o.state === "missing" || o.state === "dlerror" ? 40 : 0);
  App.sheet('<div class="center" style="font-size:44px">⚡</div><h3 class="center">下载发音评分引擎</h3><p>App 要用它给你的发音自动打分，约 ' + mb + 'MB，只下载一次，之后离线也能用。</p>' +
    '<p class="small muted">连上 Wi‑Fi 时 App 会自动在后台下载，不用你操作。你现在用的是手机流量。</p>' +
    '<button class="btn" style="width:100%" data-a="dlMetered">现在用流量下载</button><button class="btn ghost" style="width:100%;margin-top:8px" data-a="dlLater">等连上 Wi‑Fi 自动下载</button>');
};
ASR.whDownload = function () { if (G.hasNative) G.native("whisperDownload"); var b = U.$("#whBtn"); if (b) b.classList.add("hidden"); var f = U.$("#whFill"); if (f) f.parentNode.classList.remove("hidden"); var t = U.$("#whTxt"); if (t) t.textContent = "开始下载…"; };
// 上次如果闪退了，把系统给的原因记进出错记录（“我的”页可以看到）
setTimeout(function () { try { if (G.hasNative && G.S && G.NativeBridge && G.NativeBridge.lastExit) { var m = G.native("lastExit"); if (m) ASR.log("exit", m); } } catch (e) {} }, 1500);
G.onNative("whisper", function (d) {
  var f = U.$("#whFill"), t = U.$("#whTxt");
  if (d.type === "progress") { if (f) { f.style.width = d.p + "%"; f.parentNode.classList.remove("hidden"); } if (t) t.textContent = d.p >= 100 ? "下载完成，正在启动…" : "下载中… " + d.p + "%"; }
  else if (d.type === "ready") { U.$$(".wh-box").forEach(function (b) { b.innerHTML = '<div class="lbl">' + U.icon("check") + '高级评分引擎已启用</div>'; }); }
  else if (d.type === "dlerror" || d.type === "error") { if (t) t.textContent = d.type === "dlerror" ? "下载失败，换个网络再试（会接着上次的进度下载）" : "启动失败"; var b = U.$("#whBtn"); if (b) { b.classList.remove("hidden"); b.textContent = "重试"; } }
});
G.onNative("offline", function (d) {
  var fill = U.$("#dlFill"), txt = U.$("#dlTxt"), btn = U.$("#dlBtn");
  if (d.type === "progress") {
    if (fill) { fill.style.width = d.p + "%"; fill.parentNode.classList.remove("hidden"); }
    if (txt) txt.textContent = d.p >= 100 ? "下载完成，正在准备…" : "下载中… " + d.p + "%" + (d.src > 1 ? "（换用备用下载源 " + d.src + "）" : "");
    if (btn) btn.classList.add("hidden");
  } else if (d.type === "dlerror") {
    if (txt) txt.textContent = "下载失败：网络连不上下载源。可以换个网络（或开代理）后重试。";
    if (btn) { btn.classList.remove("hidden"); btn.textContent = "重试下载"; }
    if (fill) fill.parentNode.classList.add("hidden");
  } else if (d.type === "error") {
    ASR.log("load", d.code);
    if (U.$(".fix-box") && G.Speak && G.Speak.refresh) G.Speak.refresh();
  } else if (d.type === "ready") {
    if (U.$(".fix-box")) { if (G.App && G.App.toast) G.App.toast("评分引擎好了，可以开始说了"); if (G.Speak && G.Speak.refresh) G.Speak.refresh(); else if (G.App) G.App.render(); }
    if (U.$(".model-box")) { if (G.App && G.App.toast) G.App.toast("评分模型准备好了，可以开始说了"); if (G.Speak && G.Speak.refresh) G.Speak.refresh(); else if (G.App) G.App.render(); }
  }
});
// 启动后留意评分引擎：失败原因记进日志（事件可能在页面加载前就发出了）
(function () {
  if (!G.hasNative) return;
  var n = 0, t = setInterval(function () {
    var o = ASR.offline(); n++;
    if (!o || o.state === "ready" || n > 60) { clearInterval(t); return; }
    if (o.state === "error") { clearInterval(t); if (G.S) ASR.log("load", o.error); }
  }, 2000);
})();
ASR.grammar = function (target) {
  if (!target) return "";
  var raw = String(target).toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z' \-]+/g, " ").replace(/-/g, " ").split(/\s+/).filter(Boolean);
  var set = {}; raw.concat(Score.norm(target)).forEach(function (w) { w = w.replace(/^'+|'+$/g, ""); if (w && !Score.OOV[w.replace(/'/g, "")]) set[w] = 1; });
  return JSON.stringify(Object.keys(set).concat(["[unk]"]));
};
ASR.listen = function (onPartial, target) {
  return new Promise(function (resolve) {
    var finished = false;
    var finish = function (r) { if (finished) return; finished = true; asrActive = null; clearTimeout(to); resolve(r); };
    var to = setTimeout(function () { ASR.stop(); finish({ ok: false, code: "timeout" }); }, 45000);
    if (G.hasNative) {
      asrActive = function (d) {
        if (d.type === "partial" && onPartial) onPartial(d.texts || []);
        else if (d.type === "result") finish({ ok: true, texts: d.texts || [], words: d.words || null, gwords: d.gwords || null, wtext: d.wtext || null, wnote: d.wnote || "", wms: d.wms || 0, engine: d.engine || "system" });
        else if (d.type === "scoring" && onPartial) onPartial(null, "scoring");
        else if (d.type === "error") finish({ ok: false, code: d.code, detail: d.detail });
      };
      var o0 = ASR.offline();
      if (o0 && o0.state === "error") { ASR.log("engine", o0.error); finish({ ok: false, code: "engine" }); return; }
      if (ASR.engine() === "offline") {
        var oi = ASR.offline();
        if (oi.state !== "ready") {
          if (oi.state === "missing" || oi.state === "dlerror") { finish({ ok: false, code: "missing" }); return; }
          if (oi.state === "downloading") { finish({ ok: false, code: "downloading" }); return; }
          G.native("offlinePrepare"); finish({ ok: false, code: "loading" }); return;
        }
        ASR._eng = "offline";
        G.native("offlineStart", ASR.grammar(target));
      } else { ASR._eng = "system"; G.native("startListen", "en-AU"); }
    } else {
      var R = G.webkitSpeechRecognition || G.SpeechRecognition;
      if (!R) { finish({ ok: false, code: "unavailable" }); return; }
      try {
        var r = new R(); r.lang = "en-AU"; r.interimResults = true; r.maxAlternatives = 5;
        r.onresult = function (e) {
          var res = e.results[e.results.length - 1]; var t = [];
          for (var i = 0; i < res.length; i++) t.push(res[i].transcript);
          if (res.isFinal) finish({ ok: true, texts: t }); else if (onPartial) onPartial(t);
        };
        r.onerror = function (e) { finish({ ok: false, code: e.error === "not-allowed" ? "permission" : (e.error === "no-speech" ? "nomatch" : e.error) }); };
        r.onend = function () { finish({ ok: false, code: "nomatch" }); };
        ASR._r = r; r.start();
      } catch (e) { finish({ ok: false, code: "unavailable" }); }
    }
  });
};
ASR.stop = function () { if (G.hasNative) G.native(ASR._eng === "offline" ? "offlineStop" : "stopListen"); else if (ASR._r) try { ASR._r.stop(); } catch (e) {} };
ASR.cancel = function () { if (G.hasNative) { G.native("cancelListen"); G.native("offlineCancel"); } else if (ASR._r) try { ASR._r.abort(); } catch (e) {} if (asrActive) asrActive({ type: "error", code: "cancel" }); };
G.onNative("speech", function (d) { if (asrActive) asrActive(d); });

// ------------------------------------------------------------------ recorder
var Rec = G.Rec = { state: "idle", has: false };
var recWait = null;
G.onNative("rec", function (d) { if (recWait) { var f = recWait; recWait = null; f(d); } });
function recCall(method) {
  return new Promise(function (resolve) {
    var t = setTimeout(function () { recWait = null; resolve({ type: "error", code: "timeout" }); }, method === "playRec" ? 25000 : 4000);
    recWait = function (d) { clearTimeout(t); resolve(d); };
    G.native(method);
  });
}
Rec.start = function () { return recCall("startRec").then(function (d) { Rec.state = d.type === "started" ? "rec" : "idle"; return d; }); };
Rec.stop = function () { return recCall("stopRec").then(function (d) { Rec.state = "idle"; if (d.type === "stopped") Rec.has = true; return d; }); };
Rec.play = function () { return recCall("playRec"); };

// ------------------------------------------------------------------ microphone permission
var permWait = null;
G.onNative("perm", function (d) { if (permWait) { var f = permWait; permWait = null; f(d); } });
G.Mic = {
  granted: function () { return !G.hasNative || !!G.native("micGranted"); },
  request: function () {
    return new Promise(function (resolve) {
      if (!G.hasNative) { resolve({ granted: true }); return; }
      permWait = resolve; G.native("requestMic");
    });
  }
};

// ------------------------------------------------------------------ scoring
var NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
var TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function n2w(n) {
  n = parseInt(n, 10);
  if (isNaN(n)) return "";
  if (n < 20) return NUM[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + NUM[n % 10] : "");
  if (n < 1000) return NUM[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + n2w(n % 100) : "");
  return String(n);
}
var Score = G.Score = {};
Score.norm = function (s) {
  s = String(s || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[éèê]/g, "e");
  s = s.replace(/\$?(\d+)[.:](\d\d)/g, function (m, a, b) { return n2w(a) + " " + (b === "00" ? "" : (b.charAt(0) === "0" ? "oh " + n2w(b.charAt(1)) : n2w(b))); });
  s = s.replace(/\d+/g, function (m) { return n2w(m); });
  s = s.replace(/g'day/g, "gday").replace(/good day/g, "gday").replace(/\bokay\b/g, "ok");
  s = s.replace(/can't/g, "can not").replace(/won't/g, "will not").replace(/n't/g, " not").replace(/'m/g, " am").replace(/'re/g, " are").replace(/'ve/g, " have").replace(/'ll/g, " will").replace(/'d/g, " would").replace(/(\w)'s/g, "$1 is");
  s = s.replace(/-/g, " ").replace(/[^a-z' ]+/g, " ").replace(/'/g, "");
  s = s.replace(/\bneighbour/g, "neighbor").replace(/\bmum(s?)\b/g, "mom$1");
  return s.split(/\s+/).filter(Boolean);
};
function lev(a, b) {
  if (a === b) return 0; var m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  var prev = [], curr = []; for (var j = 0; j <= n; j++) prev[j] = j;
  for (var i = 1; i <= m; i++) { curr = [i]; for (var k = 1; k <= n; k++) curr[k] = Math.min(prev[k] + 1, curr[k - 1] + 1, prev[k - 1] + (a[i - 1] === b[k - 1] ? 0 : 1)); prev = curr; }
  return prev[n];
}
// 读音键：把拼写折成“辅音骨架”，用来判断两个词是不是听起来一样（by/bye、tai/thai、two/to）。
// 识别引擎常把读对的词写成同音词，按读音比就不会冤枉学习者。
var PK = {};
function pkey(w) {
  if (PK[w] != null) return PK[w];
  var s = w.toLowerCase().replace(/[^a-z]/g, "");
  s = s.replace(/^kn|^gn|^pn/, "n").replace(/^wr/, "r").replace(/^wh/, "w").replace(/^x/, "s").replace(/mb$/, "m");
  s = s.replace(/ph/g, "f").replace(/gh(?=[^aeiou]|$)/g, "").replace(/ck/g, "k").replace(/sch/g, "sk").replace(/tch/g, "ch").replace(/dg(?=[eiy])/g, "j");
  s = s.replace(/c(?=[eiy])/g, "s").replace(/c/g, "k").replace(/q/g, "k").replace(/x/g, "ks").replace(/z/g, "s").replace(/th/g, "t").replace(/sh/g, "S").replace(/ch/g, "C");
  s = s.replace(/d/g, "t").replace(/v/g, "f").replace(/w(?![aeiou])/g, "").replace(/h(?![aeiou])/g, "");
  s = s.replace(/(.)\1+/g, "$1");
  var head = /^[aeiouy]/.test(s) ? "A" : "";
  s = head + s.replace(/[aeiouy]+/g, "");
  PK[w] = s; return s;
}
Score.pkey = pkey;
function same(a, b) { if (a === b) return true; if (a.length >= 4 && b.length >= 4 && lev(a, b) <= 1) return true; if (a.length >= 7 && lev(a, b) <= 2) return true; return false; }
// 离线识别模型词表里没有的澳洲词（这些词不计分，显示为灰色）
Score.OOV = {};
"abouts,emoji,brissie,fnq,schoolies,tuckshop,pallarenda,centrelink,policelink,beenleigh,cakeage,colorbond,ppsr,qbcc,regas,scamwatch,workcover,barramundi,cleaner,flybuys,lucy,lucys,afterpay,gutser,chooks,chippie,ekka,housefly,houseflies,eal,erhu,lamington,showbags,hillview,bogong,policelink,sunnybank,unpatrolled,ambo,ambos,amep,bikkie,blacktown,blowie,blowies,bonzer,brekkie,brekky,bsb,bunnings,bushwalk,centrelink,chatswood,choccy,chockers,cobber,cossie,dacks,daintree,defo,didja,dinkum,doona,dunny,eftpos,entr,esky,galah,garbos,gday,ielts,kookaburras,maccas,mfour,mozzie,mozzies,mygov,nbn,ninea,panadol,parkrun,payid,payslip,povo,pressie,rbt,rdo,redback,redbacks,rellie,rellies,relo,rockmelon,smoko,snorkelled,spag,straya,sunnies,tafe,tfn,toastie,trackie,trackies,trackwork,tradie,troppo,tuckshop,vinnies,wwcc,yakka".split(",").forEach(function (w) { Score.OOV[w] = 1; });
// 功能词（冠词、介词、助动词等）权重减半：外国人最容易被吞掉，也最不影响听懂
var FUNC = {};
"a,an,the,at,to,of,for,in,on,and,or,is,are,am,was,i,it,do,does,did,can,could,would,will,be,you,me,my,your,have,has,had,that,this,with,from,by,as,so,but,there,we,he,she,they,them,us,just,some,any,not".split(",").forEach(function (w) { FUNC[w] = 1; });
function align(t, h) {
  // h: [{w, c}] -> returns per-t index the matched h item or null (LCS)
  var m = t.length, n = h.length, dp = [], i, j;
  for (i = 0; i <= m; i++) { dp[i] = []; for (j = 0; j <= n; j++) dp[i][j] = 0; }
  for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) dp[i][j] = same(t[i - 1], h[j - 1].w) ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  var res = []; for (i = 0; i < m; i++) res[i] = null;
  var x = m, y = n;
  while (x > 0 && y > 0) { if (same(t[x - 1], h[y - 1].w)) { res[x - 1] = h[y - 1]; x--; y--; } else if (dp[x - 1][y] >= dp[x][y - 1]) x--; else y--; }
  return { m: res, matched: dp[m][n] };
}
function toks(text, words) {
  // normalised hypothesis tokens with confidence
  var out = [];
  if (words && words.length) words.forEach(function (x) { if (x.word === "[unk]") { out.push({ w: "\u0000", c: 0 }); return; } Score.norm(x.word).forEach(function (p) { out.push({ w: p, c: x.conf == null ? 1 : x.conf }); }); });
  else Score.norm(text).forEach(function (p) { out.push({ w: p, c: 1 }); });
  return out;
}
// target: 目标句；texts: 识别文本候选；opt: { words: 自由识别的逐词置信度, gwords: 对照识别结果 }
// 综合打分：Vosk（逐词置信度 + 目标词对照）和 Whisper（更强的识别）各打一次分。
// 在 speechocean762（5000 条中国人读英语录音，带老师评分）上：句子取平均，和老师评分最接近；
// 三个词以内的短句和单词取较高的一个，读对了不容易被误判。
// 单词提示的标签：真是记忆方法（拆词、联想、同音、发音窍门）才叫“记忆技巧”，否则叫“用法和小知识”
G.tipLabel = function (t) { return /→|\+|=|联想|同音|不发音|字面|首字母|想象|成对记|源自|同源|读“|读 [A-Z]|接近“|所以叫/.test(String(t || "")) ? "记忆技巧" : "用法和小知识"; };
// 这次评分用了哪些引擎、各自听到了什么（显示在分数下面，方便真机排查）
Score.diag = function (r) {
  var v = (r.texts || [])[0] || "", w = r.wtext, n = String(r.wnote || "");
  var why = { none: "", "state:missing": "还没下载", "state:downloading": "还在下载", "state:loading": "还在启动", "state:error": "启动失败", "state:dlerror": "下载失败", empty: "没听出内容", "null": "没有返回结果" }[n];
  if (why == null) why = /^short/.test(n) ? "录音太短" : /^err/.test(n) ? "出错：" + n.slice(4, 120) : n.indexOf("state:") === 0 ? n.slice(6) : "";
  if (w) return "高级引擎（Whisper）听到：“" + w + "”" + (r.wms ? "，用时 " + (r.wms / 1000).toFixed(1) + " 秒" : "") + "\n基础引擎（Vosk）听到：“" + v + "”";
  return "基础引擎（Vosk）听到：“" + v + "”" + (why ? "\n高级引擎这次没参与：" + why : "");
};
Score.judge = function (target, r) {
  if (r.wnote && /^(err|state:error|null)/.test(r.wnote) && ASR.log) ASR.log("whisper", r.wnote);
  var v = Score.compare(target, r.texts || [], { words: r.words, gwords: r.gwords });
  if (!r.wtext) return v;
  var w = Score.compare(target, [r.wtext], {});
  var vEmpty = !(r.texts || []).some(function (x) { return String(x || "").trim(); });
  var n = Score.norm(target).length;
  var score = vEmpty || n <= 3 ? Math.max(w.score, v.score) : Math.round((w.score + v.score) / 2);
  var best = w.score >= v.score ? w : v;
  return { score: score, words: best.words, heard: r.wtext || v.heard, heard2: v.heard, problems: score >= 90 ? [] : best.problems, engine: "whisper" };
};
// ---------- 按音素比对（CMU 发音词典）：识别引擎写成同音词、或只差一个音时，按读音给分，而不是按拼写判错
var PH = null;
function phones(w) {
  if (!PH) { PH = {}; String(G.PHDICT || "").split(";").forEach(function (e) { var i = e.indexOf("="); if (i > 0) PH[e.slice(0, i)] = e.slice(i + 1).split(","); }); }
  return PH[w] || null;
}
Score.phones = phones;
// 容易混的近音（中式口音常见）：算半对。IH/IY、AE/EH、B/P、D/T、TH/S、V/W、L/R、N/NG 等（编码见 phdict.js）
var NEAR = {};
["qr", "bk", "ad", "ca", "cd", "gA", "iE", "ot", "ji", "jL", "FC", "FE", "IJ", "In", "CL", "DC", "wx", "uB", "GH", "mk", "yd", "hD", "sM", "vw", "lc", "is", "Eh"].forEach(function (p) { NEAR[p] = NEAR[p.charAt(1) + p.charAt(0)] = 1; });
function phAlign(T, H) {
  // T: [{p, wi}] 目标音素；H: 识别音素串。返回每个目标音素得分 0 / 0.5 / 1
  var m = T.length, n = H.length, D = [], B = [], i, j;
  for (i = 0; i <= m; i++) { D[i] = []; B[i] = []; for (j = 0; j <= n; j++) { D[i][j] = 0; B[i][j] = 0; } }
  for (i = 1; i <= m; i++) { D[i][0] = i; B[i][0] = 1; }
  for (j = 1; j <= n; j++) { D[0][j] = j * 0.5; B[0][j] = 2; }
  for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
    var a = T[i - 1].p, b = H[j - 1], sub = a === b ? 0 : NEAR[a + b] ? 0.5 : 1;
    var c0 = D[i - 1][j - 1] + sub, c1 = D[i - 1][j] + 1, c2 = D[i][j - 1] + (i === m ? 0.5 : 0.8);
    if (c0 <= c1 && c0 <= c2) { D[i][j] = c0; B[i][j] = 0; } else if (c1 <= c2) { D[i][j] = c1; B[i][j] = 1; } else { D[i][j] = c2; B[i][j] = 2; }
  }
  var sc = []; for (i = 0; i < m; i++) sc[i] = 0;
  i = m; j = n;
  while (i > 0 || j > 0) {
    var bt = i > 0 && j > 0 ? B[i][j] : (i > 0 ? 1 : 2);
    if (bt === 0) { var a2 = T[i - 1].p, b2 = H[j - 1]; sc[i - 1] = a2 === b2 ? 1 : NEAR[a2 + b2] ? 0.5 : 0; i--; j--; }
    else if (bt === 1) i--; else j--;
  }
  return sc;
}
// 每个目标词的读音吻合度（0–1）；没有发音词典的词返回 null
Score.phoneMatch = function (t, hypWords) {
  var T = [], has = [];
  for (var k = 0; k < t.length; k++) { var pv = phones(t[k]); has[k] = !!pv; if (pv) pv[0].split("").forEach(function (p) { T.push({ p: p, wi: k }); }); }
  var H = "";
  hypWords.forEach(function (w) { var pv = phones(w); H += pv ? pv[0] : ""; });
  var sc = T.length ? phAlign(T, H.split("")) : [], sum = [], cnt = [];
  T.forEach(function (x, i) { sum[x.wi] = (sum[x.wi] || 0) + sc[i]; cnt[x.wi] = (cnt[x.wi] || 0) + 1; });
  var out = [];
  for (k = 0; k < t.length; k++) {
    if (!has[k]) { out.push(null); continue; }
    var r = sum[k] / cnt[k];
    // 同音词（by/bye）：识别里有任何一个词和目标的某个读音完全一样，就算全对
    var pv2 = phones(t[k]); if (r < 1 && hypWords.some(function (w) { var q = phones(w); return q && q.some(function (x) { return pv2.indexOf(x) >= 0; }); })) r = 1;
    out.push(r);
  }
  return out;
};
Score.compare = function (target, texts, opt) {
  opt = opt || {};
  var t = Score.norm(target);
  if (!t.length) return { score: 0, words: [], heard: "" };
  var best = null;
  (texts || []).forEach(function (h, k) {
    var hyp = toks(h, k === 0 ? opt.words : null);
    var a = align(t, hyp);
    var g = opt.gwords && k === 0 ? align(t, toks("", opt.gwords)).m : null;
    var st = [], wsum = 0, got = 0;
    // 自由识别听出了目标句多少（按词加权）。对照识别只认目标词，说错句子时也会“硬套”出目标词，
    // 所以只有自由识别也基本听到了这句话，才采信对照识别的结果。
    var cw = 0, ch = 0;
    for (var j = 0; j < t.length; j++) { if (Score.OOV[t[j]]) continue; var w0 = FUNC[t[j]] ? 0.5 : 1; cw += w0; if (a.m[j]) ch += w0; }
    var cov = cw ? ch / cw : 1;
    var pm = Score.phoneMatch(t, hyp.map(function (x) { return x.w; }));
    // 单词和三个词以内的短语：识别引擎没有上下文，常把读对的词拆成几个小词（overdrawn → “oh er jo”）。
    // 这时对照识别（只认目标词）认出了目标词、自由识别的读音也大体对得上，就算读对。
    var short = t.length <= 3;
    for (var i = 0; i < t.length; i++) {
      var s;
      if (Score.OOV[t[i]]) s = "skip";
      else {
        var fc = a.m[i] ? a.m[i].c : -1, gc = g && g[i] ? g[i].c : -1;
        if (fc >= 0.6 || (fc >= 0 && !opt.gwords)) s = "ok";
        else if (gc >= 0.8) s = cov >= 0.45 || (short && pm[i] != null && pm[i] >= 0.3) ? "ok" : cov >= 0.25 ? "weak" : "no";
        else if (fc >= 0 || gc >= 0.5) s = cov >= 0.25 ? "weak" : "no";
        else s = "no";
        // 拼写没对上，但读音几乎一样（同音词、只差一个近音）：按读音给分
        if (s !== "ok" && pm[i] != null) { if (pm[i] >= 0.85) s = "ok"; else if (pm[i] >= (short ? 0.4 : 0.6) && s === "no") s = "weak"; }
      }
      st.push(s);
      if (s === "skip") continue;
      var wt = FUNC[t[i]] ? 0.5 : 1;
      wsum += wt; got += wt * (s === "ok" ? 1 : s === "weak" ? 0.6 : 0);
    }
    var score = wsum ? Math.round(100 * got / wsum) : 100;
    // 说了很多目标句以外的内容（系统识别没有置信度时）适当扣分
    var okN = st.filter(function (x) { return x === "ok"; }).length;
    var extra = Math.max(0, hyp.length - Math.max(a.matched, okN));
    if (!opt.gwords) score -= Math.min(15, extra * 4);
    score = U.clamp(score, 0, 100);
    if (!best || score > best.score) best = { score: score, st: st, heard: h };
  });
  if (!best) return { score: 0, words: [], heard: "" };
  var rank = { no: 3, weak: 2, ok: 1, skip: 0 };
  var disp = String(target).split(/\s+/).filter(Boolean);
  var words = [], k = 0, problems = [];
  disp.forEach(function (dw) {
    var parts = Score.norm(dw), s = parts.length ? "skip" : "ok";
    for (var p = 0; p < parts.length; p++) { var x = best.st[k + p]; if (rank[x] > rank[s]) s = x; }
    k += parts.length;
    words.push({ w: dw, ok: s !== "no", st: s });
    if (s === "no" || s === "weak") problems.push(dw.replace(/[^A-Za-z'’-]/g, ""));
  });
  return { score: best.score, words: words, heard: best.heard, problems: problems.filter(Boolean) };
};

})();
