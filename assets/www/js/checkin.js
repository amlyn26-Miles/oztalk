/* OzTalk 每日打卡：完成每日目标 = 打卡成功；打卡日历；分阶段奖章；补签卡；庆祝弹窗 */
(function () {
"use strict";
var G = window, esc = U.esc, I = U.icon;
var Checkin = G.Checkin = {};
var WK = ["一", "二", "三", "四", "五", "六", "日"];

function ci() {
  if (!S.ci) {
    // 老用户：按历史学习记录补全打卡（当天经验达到当前每日目标）
    S.ci = { days: {}, times: {}, freezes: 0, freezeAt: "", earned: {}, best: 0, seen: false };
    Object.keys(S.days || {}).forEach(function (d) { if (S.days[d] >= S.goal) S.ci.days[d] = 1; });
    Object.keys(BADGES_BY_ID()).forEach(function (id) { var b = BADGES_BY_ID()[id]; if (b.metric() >= b.target) S.ci.earned[id] = U.today(); });
    S.ci.best = Checkin.bestRun();
  }
  return S.ci;
}
Checkin.data = ci;
function dkey(d) { return d.getFullYear() + "-" + U.pad(d.getMonth() + 1) + "-" + U.pad(d.getDate()); }
function parse(k) { var p = k.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
function mondayOf(k) { var d = parse(k), w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return dkey(d); }

Checkin.checked = function (k) { return !!ci().days[k]; };
Checkin.todayDone = function () { return Checkin.checked(U.today()); };
// 当前连续打卡：今天打了从今天算，否则从昨天算
Checkin.streak = function () {
  var c = ci(), k = U.today(), n = 0;
  if (!c.days[k]) k = U.addDays(k, -1);
  while (c.days[k]) { n++; k = U.addDays(k, -1); }
  return n;
};
Checkin.bestRun = function () {
  var c = S.ci, keys = Object.keys(c.days).sort(), best = 0, run = 0, prev = "";
  keys.forEach(function (k) { run = prev && U.addDays(prev, 1) === k ? run + 1 : 1; prev = k; if (run > best) best = run; });
  return best;
};
Checkin.total = function () { var c = ci(); return Object.keys(c.days).filter(function (k) { return c.days[k] === 1; }).length; };
function fullWeeks() {
  var c = ci(), mons = {}, n = 0;
  Object.keys(c.days).forEach(function (k) { mons[mondayOf(k)] = 1; });
  Object.keys(mons).forEach(function (m) { var ok = true; for (var i = 0; i < 7; i++) if (!c.days[U.addDays(m, i)]) ok = false; if (ok) n++; });
  return n;
}
function fullMonths() {
  var c = ci(), ms = {}, n = 0;
  Object.keys(c.days).forEach(function (k) { ms[k.slice(0, 7)] = 1; });
  Object.keys(ms).forEach(function (m) {
    var p = m.split("-"), days = new Date(+p[0], +p[1], 0).getDate(), ok = true;
    for (var i = 1; i <= days; i++) if (!c.days[m + "-" + U.pad(i)]) ok = false;
    if (ok) n++;
  });
  return n;
}
function countTimes(fn) { var c = ci(), n = 0; Object.keys(c.times).forEach(function (k) { if (fn(c.times[k])) n++; }); return n; }
function weekends() {
  var c = ci(), n = 0;
  Object.keys(c.days).forEach(function (k) { if (parse(k).getDay() === 6 && c.days[U.addDays(k, 1)]) n++; });
  return n;
}
function freezeUsed() { var c = ci(); return Object.keys(c.days).filter(function (k) { return c.days[k] === 2; }).length; }
function levelsDone() { return Object.keys(S.lv || {}).filter(function (k) { return S.lv[k] > 0; }).length; }

// ---- 奖章：分组、分阶段
var BADGES = [
  // 连续打卡（连续冠军）
  ["s3", "🔥", "初露锋芒", "连续打卡 3 天", "连续打卡", function () { return Math.max(ci().best || 0, Checkin.streak()); }, 3],
  ["s7", "🥉", "一周冠军", "连续打卡 7 天", "连续打卡", function () { return Math.max(ci().best || 0, Checkin.streak()); }, 7],
  ["s14", "🥈", "两周连冠", "连续打卡 14 天", "连续打卡", function () { return Math.max(ci().best || 0, Checkin.streak()); }, 14],
  ["s30", "🥇", "月度冠军", "连续打卡 30 天", "连续打卡", function () { return Math.max(ci().best || 0, Checkin.streak()); }, 30],
  ["s60", "🏅", "双月连冠", "连续打卡 60 天", "连续打卡", function () { return Math.max(ci().best || 0, Checkin.streak()); }, 60],
  ["s100", "🏆", "百日冠军", "连续打卡 100 天", "连续打卡", function () { return Math.max(ci().best || 0, Checkin.streak()); }, 100],
  ["s365", "👑", "年度冠军", "连续打卡 365 天", "连续打卡", function () { return Math.max(ci().best || 0, Checkin.streak()); }, 365],
  // 全勤
  ["w1", "📅", "周全勤", "一周 7 天天天打卡（周一到周日）", "全勤", fullWeeks, 1],
  ["w4", "🗓️", "四周全勤", "累计 4 个全勤周", "全勤", fullWeeks, 4],
  ["m1", "🌕", "月全勤", "一个自然月天天打卡", "全勤", fullMonths, 1],
  ["m3", "💎", "季度全勤", "累计 3 个全勤月", "全勤", fullMonths, 3],
  // 累计打卡
  ["t10", "🌱", "坚持 10 天", "累计打卡 10 天", "累计打卡", Checkin.total, 10],
  ["t50", "🌿", "坚持 50 天", "累计打卡 50 天", "累计打卡", Checkin.total, 50],
  ["t100", "🌳", "坚持 100 天", "累计打卡 100 天", "累计打卡", Checkin.total, 100],
  ["t200", "🏔️", "坚持 200 天", "累计打卡 200 天", "累计打卡", Checkin.total, 200],
  // 好习惯
  ["early", "🌅", "早起的鸟儿", "早上 8 点前完成打卡 5 次", "好习惯", function () { return countTimes(function (h) { return h < 8; }); }, 5],
  ["night", "🌙", "睡前三句", "晚上 9 点后完成打卡 5 次", "好习惯", function () { return countTimes(function (h) { return h >= 21; }); }, 5],
  ["wkend", "🏖️", "周末不停歇", "周六、周日都打卡 4 次", "好习惯", weekends, 4],
  ["back", "🧊", "失而复得", "用补签卡保住连续打卡", "好习惯", freezeUsed, 1],
  // 学习成就
  ["l1", "🐣", "初来乍到", "完成第一课", "学习成就", function () { return S.stats.lessons; }, 1],
  ["u1", "👋", "第一单元通关", "通过第 1 单元测验", "学习成就", function () { return Prog.unitsPassed(); }, 1],
  ["u5", "🦘", "通关 5 单元", "通过 5 个单元测验", "学习成就", function () { return Prog.unitsPassed(); }, 5],
  ["u10", "🎓", "第一阶段毕业", "通过 10 个单元测验", "学习成就", function () { return Prog.unitsPassed(); }, 10],
  ["uall", "🎖️", "全部课程毕业", "通过全部单元测验", "学习成就", function () { return Prog.unitsPassed(); }, UNITS.length],
  ["lv10", "🎭", "情景达人", "完成 10 关分级情景", "学习成就", levelsDone, 10],
  ["lv50", "🎬", "情景高手", "完成 50 关分级情景", "学习成就", levelsDone, 50],
  ["lvall", "🌏", "生活通", "完成全部分级情景", "学习成就", levelsDone, (LIB.levels || []).length],
  ["v100", "📚", "词库 100", "复习计划里有 100 条", "学习成就", function () { return Items.learnedCount(); }, 100],
  ["v500", "📖", "词库 500", "复习计划里有 500 条", "学习成就", function () { return Items.learnedCount(); }, 500],
  ["sp100", "🎙️", "开口 100 次", "录音打分 100 次", "学习成就", function () { return S.stats.speak; }, 100],
  ["sp500", "📣", "开口 500 次", "录音打分 500 次", "学习成就", function () { return S.stats.speak; }, 500],
  ["rv200", "🧠", "复习 200 次", "复习 200 次", "学习成就", function () { return S.stats.reviews; }, 200],
  ["pf5", "🌟", "5 节完美课", "5 节课全对", "学习成就", function () { return S.stats.perfect; }, 5],
  ["xp1k", "⚡", "1000 经验", "累计 1000 XP", "学习成就", function () { return S.xp; }, 1000]
].map(function (b) { return { id: b[0], icon: b[1], name: b[2], desc: b[3], group: b[4], metric: b[5], target: b[6] }; });
var _by = null;
function BADGES_BY_ID() { if (!_by) { _by = {}; BADGES.forEach(function (b) { _by[b.id] = b; }); } return _by; }
Checkin.BADGES = BADGES;
Checkin.earnedCount = function () { return Object.keys(ci().earned).filter(function (k) { return BADGES_BY_ID()[k]; }).length; };

var pending = [];
// 检查新奖章
Checkin.scan = function () {
  var c = ci(), out = [];
  BADGES.forEach(function (b) { if (!c.earned[b.id] && b.metric() >= b.target) { c.earned[b.id] = U.today(); out.push(b); } });
  return out;
};
// 每次加经验后调用：达标就打卡
Checkin.after = function () {
  var c = ci(), t = U.today();
  if (!c.days[t] && (S.days[t] || 0) >= S.goal) {
    var y = U.addDays(t, -1), y2 = U.addDays(t, -2), saved = false;
    if (!c.days[y] && c.days[y2] && c.freezes > 0) { c.days[y] = 2; c.freezes--; saved = true; }
    c.days[t] = 1; c.times[t] = new Date().getHours();
    var st = Checkin.streak(), gotFreeze = false;
    if (st > 0 && st % 7 === 0 && c.freezeAt !== t && c.freezes < 2) { c.freezes++; c.freezeAt = t; gotFreeze = true; }
    if (st > (c.best || 0)) c.best = st;
    pending.push({ type: "checkin", streak: st, saved: saved, freeze: gotFreeze });
  }
  Checkin.scan().forEach(function (b) { pending.push({ type: "badge", b: b }); });
  G.Store.save();
};
var ENCOURAGE = ["每天一点点，积少成多。", "坚持本身就是最难的，你做到了！", "今天的你比昨天多会了几句。", "忙碌中挤出的时间最珍贵。", "Good on ya! 明天继续。", "记忆靠重复，你在做对的事。"];
Checkin.celebrate = function () {
  if (!pending.length || G.Lesson.active()) return;
  if (G.__noCelebrate) { pending.length = 0; return; }
  var items = pending.splice(0), ck = items.filter(function (x) { return x.type === "checkin"; })[0], bs = items.filter(function (x) { return x.type === "badge"; });
  var h = '<div class="celebrate">';
  if (ck) {
    h += '<div class="stamp">打卡成功</div><h3 class="center">连续打卡 ' + ck.streak + ' 天 🔥</h3>' +
      '<div class="center muted">' + esc(ENCOURAGE[ck.streak % ENCOURAGE.length]) + '</div>' + weekStrip() +
      (ck.saved ? '<div class="box note small"><div class="lbl">🧊 补签卡生效</div>昨天没打卡，用了一张补签卡，连续天数保住了。</div>' : '') +
      (ck.freeze ? '<div class="box tip small"><div class="lbl">🎁 获得补签卡</div>连续打卡满 ' + ck.streak + ' 天，奖励一张补签卡（最多存 2 张）。哪天太忙漏了一天，它会自动帮你补上。</div>' : '');
  }
  if (bs.length) {
    h += '<div class="sec-title center" style="margin-top:14px">获得新奖章</div><div class="badges">' + bs.map(function (x) { return '<div class="badge new"><div class="e">' + x.b.icon + '</div><b>' + esc(x.b.name) + '</b><div class="small muted">' + esc(x.b.desc) + '</div></div>'; }).join("") + '</div>';
  }
  h += '</div><button class="btn" data-a="sheetClose">太好了</button><button class="btn ghost" data-a="openCheckin">查看打卡日历</button>';
  G.App.sheet(h);
  G.SFX && G.SFX("win");
};
// 本周七天
function weekStrip() {
  var c = ci(), m = mondayOf(U.today()), h = '<div class="week-strip">';
  for (var i = 0; i < 7; i++) {
    var k = U.addDays(m, i), st = c.days[k], fut = k > U.today(), today = k === U.today(), xp = S.days[k] || 0;
    h += '<div class="wd' + (today ? " today" : "") + '"><div class="small muted">' + WK[i] + '</div><div class="dot ' + (st === 1 ? "on" : st === 2 ? "frz" : fut ? "fut" : xp ? "part" : "") + '">' + (st === 1 ? I("check") : st === 2 ? "🧊" : "") + '</div></div>';
  }
  return h + '</div>';
}
Checkin.weekStrip = weekStrip;
// 学习页卡片
Checkin.card = function () {
  var c = ci(), done = Checkin.todayDone(), st = Checkin.streak(), left = Math.max(0, S.goal - (S.days[U.today()] || 0));
  return '<button class="card checkin-card" data-a="openCheckin" style="width:100%;text-align:left"><div class="row"><span class="emoji">' + (done ? "✅" : "📅") + '</span><div class="grow"><b>' + (done ? "今日已打卡 · 连续 " + st + " 天" : "今日打卡：还差 " + left + " XP") + '</b><div class="small muted">' +
    (done ? "明天继续保持！" : st ? "已连续打卡 " + st + " 天，今天别断了" : "完成每日目标（" + S.goal + " XP）就算打卡成功") + (c.freezes ? ' · 🧊 补签卡 ' + c.freezes : '') + '</div></div><span class="chev">' + I("chev") + '</span></div>' + weekStrip() + '</button>';
};
// 打卡日历页
App.Pages.checkin = function () {
  var c = ci(), now = new Date(), off = App.seg.calOff || 0;
  var base = new Date(now.getFullYear(), now.getMonth() + off, 1), y = base.getFullYear(), mo = base.getMonth();
  var first = (base.getDay() + 6) % 7, days = new Date(y, mo + 1, 0).getDate(), t = U.today(), monthDone = 0;
  var h = sub("打卡日历") + '<div class="wrap">';
  h += '<div class="grid2" style="margin-bottom:12px">' +
    '<div class="kpi"><span class="emoji">🔥</span><div><div class="v">' + Checkin.streak() + '</div><div class="l">连续打卡</div></div></div>' +
    '<div class="kpi"><span class="emoji">🏆</span><div><div class="v">' + Math.max(c.best || 0, Checkin.streak()) + '</div><div class="l">最长连续</div></div></div>' +
    '<div class="kpi"><span class="emoji">📅</span><div><div class="v">' + Checkin.total() + '</div><div class="l">累计打卡</div></div></div>' +
    '<div class="kpi"><span class="emoji">🧊</span><div><div class="v">' + c.freezes + '</div><div class="l">补签卡</div></div></div></div>';
  var cells = "";
  for (var i = 0; i < first; i++) cells += '<div class="cd empty"></div>';
  for (var d = 1; d <= days; d++) {
    var k = y + "-" + U.pad(mo + 1) + "-" + U.pad(d), s = c.days[k], xp = S.days[k] || 0, fut = k > t;
    if (s) monthDone++;
    cells += '<div class="cd ' + (s === 1 ? "on" : s === 2 ? "frz" : fut ? "fut" : xp ? "part" : "miss") + (k === t ? " today" : "") + '"><span>' + d + '</span>' + (s === 1 ? '<i>✓</i>' : s === 2 ? '<i>🧊</i>' : xp && !fut ? '<i class="xp">' + xp + '</i>' : '') + '</div>';
  }
  h += '<div class="card"><div class="row"><button class="icon-btn" data-a="calMove" data-v="-1" aria-label="上个月">' + I("back") + '</button><b class="grow center">' + y + ' 年 ' + (mo + 1) + ' 月 · 打卡 ' + monthDone + ' 天</b>' +
    (off < 0 ? '<button class="icon-btn" data-a="calMove" data-v="1" aria-label="下个月" style="transform:rotate(180deg)">' + I("back") + '</button>' : '<span style="width:40px"></span>') + '</div>' +
    '<div class="cal-head">' + WK.map(function (w) { return '<div>' + w + '</div>'; }).join("") + '</div><div class="cal">' + cells + '</div>' +
    '<div class="cal-legend small muted"><span><i class="lg on"></i>打卡成功</span><span><i class="lg part"></i>学了但没达标</span><span><i class="lg frz"></i>补签</span></div></div>';
  h += '<div class="box tip"><div class="lbl">' + I("bulb") + '打卡规则</div>完成每日目标（' + S.goal + ' XP，大约一节课或 5 分钟快练两次）就算打卡成功。连续打卡满 7 天奖励一张补签卡，最多存 2 张；哪天太忙漏了一天，第二天打卡时会自动补上。</div>';
  // 奖章墙
  var groups = [];
  BADGES.forEach(function (b) { if (groups.indexOf(b.group) < 0) groups.push(b.group); });
  h += '<div class="sec-title">我的奖章 ' + Checkin.earnedCount() + ' / ' + BADGES.length + '</div>';
  groups.forEach(function (g) {
    h += '<div class="card"><b>' + esc(g) + '</b><div class="badges b3" style="margin-top:10px">' + BADGES.filter(function (b) { return b.group === g; }).map(function (b) {
      var on = !!c.earned[b.id], m = Math.min(b.metric(), b.target);
      return '<div class="badge ' + (on ? "" : "off") + '"><div class="e">' + b.icon + '</div><b>' + esc(b.name) + '</b><div class="small muted">' + esc(b.desc) + '</div>' +
        (on ? '<div class="small" style="color:var(--pri-d)">' + esc(c.earned[b.id].slice(5).replace("-", "/")) + ' 获得</div>' : '<div class="bprog"><div style="width:' + Math.round(100 * m / b.target) + '%"></div></div><div class="small faint">' + m + ' / ' + b.target + '</div>') + '</div>';
    }).join("") + '</div></div>';
  });
  return h + '<div style="height:16px"></div></div>';
};
function sub(title) { return '<div class="subbar"><button class="icon-btn" data-a="back" aria-label="返回">' + I("back") + '</button><h2>' + esc(title) + '</h2></div>'; }
// 我的页面小卡片
Checkin.meCard = function () {
  var c = ci(), last = BADGES.filter(function (b) { return c.earned[b.id]; }).sort(function (a, b) { return c.earned[b.id] < c.earned[a.id] ? -1 : 1; }).slice(0, 4);
  return '<button class="card" data-a="openCheckin" style="width:100%;text-align:left"><div class="row"><b class="grow">打卡和奖章</b><span class="small muted">' + Checkin.earnedCount() + ' / ' + BADGES.length + ' 枚</span><span class="chev">' + I("chev") + '</span></div>' +
    '<div class="small muted" style="margin-top:4px">连续打卡 ' + Checkin.streak() + ' 天 · 累计 ' + Checkin.total() + ' 天</div>' +
    (last.length ? '<div class="badges" style="margin-top:10px">' + last.map(function (b) { return '<div class="badge"><div class="e">' + b.icon + '</div>' + esc(b.name) + '</div>'; }).join("") + '</div>' : '<div class="small muted" style="margin-top:6px">完成今天的目标，拿第一枚奖章吧</div>') + '</button>';
};

// ---- 挂钩：加经验后打卡；退出课程后庆祝
var addXP = Prog.addXP;
Prog.addXP = function (n) { var r = addXP(n); try { Checkin.after(); } catch (e) { console.error(e); } return r; };
var exitLesson = App.exitLesson;
App.exitLesson = function () { exitLesson(); setTimeout(Checkin.celebrate, 250); };
App.actions.openCheckin = function () { App.closeSheet(); App.seg.calOff = 0; App.go("checkin"); };
App.actions.calMove = function (el) { App.seg.calOff = Math.min(0, (App.seg.calOff || 0) + (+el.dataset.v)); App.render(); };
})();
