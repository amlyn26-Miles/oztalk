/* 昆士兰生活英语：专区首页、按人群推荐、学习方法、免费学习网站 */
(function (G) {
var App = G.App, U = G.U, I = U.icon, esc = U.esc, LIB = G.LIB;
function sub(title) { return '<div class="subbar"><button class="icon-btn" data-a="back" aria-label="返回">' + I("back") + '</button><h2>' + esc(title) + '</h2></div>'; }
function groupIdx(id) { var k = -1; LIB.qld.forEach(function (g, i) { if (g.id === id) k = i; }); return k; }
function sceneOf(id) { var s = null; (LIB.scenes || []).forEach(function (x) { if (x.id === id) s = x; }); return s; }
function row(attrs, icon, title, desc) {
  return '<button class="list-item" style="width:100%;text-align:left" ' + attrs + '><span class="emoji">' + icon + '</span><div class="grow"><b>' + esc(title) + '</b><div class="small muted">' + esc(desc) + '</div></div><span class="chev">' + I("chev") + '</span></button>';
}
function groupRow(id) {
  var i = groupIdx(id), g = LIB.qld[i], n = g.items.filter(function (x) { return S.cards[x.id]; }).length;
  return row('data-a="go" data-v="wordGroup" data-arg="q:' + i + '"', g.icon, g.name, g.lv + ' · ' + n + ' / ' + g.items.length + ' 已学 · ' + g.sub);
}
function sceneRow(id) {
  var s = sceneOf(id), done = [1, 2, 3].filter(function (t) { return S.lv[id + "-" + t]; }).length;
  return row('data-a="go" data-v="qldScene" data-arg="' + id + '"', s.emoji, s.title, '情景 · 三关 · 已完成 ' + done + ' / 3');
}
function storyRow(k) {
  var st = LIB.qldStories[k];
  return row('data-a="startStory" data-s="' + k + '"', st.kind === "listen" ? "🎧" : "📄", st.title, (st.kind === "listen" ? "听力" : "阅读") + ' · ' + st.questions.length + ' 题 + 跟读');
}
function scenes() { return (LIB.scenes || []).filter(function (s) { return s.from === "昆州"; }); }

App.Pages.qld = function () {
  var cur = App.seg.qld || "all", h = sub("昆士兰生活英语") + '<div class="wrap">', tr = null;
  h += '<div class="box tip" style="margin-bottom:12px"><div class="lbl">' + I("bulb") + '这里学什么</div>住在昆州天天用得上的英语：暴雨警报、租房、护士热线、孩子上学、高温天干活。先选最像你的一类，照着推荐的顺序学。学过的内容会自动进入复习。</div>';
  h += '<div class="chips-scroll">' + [{ id: "all", icon: "🍍", n: "全部" }].concat(LIB.qldTracks).map(function (t) { return '<button class="cat-chip' + (cur === t.id ? " on" : "") + '" data-a="qldTrack" data-v="' + t.id + '">' + t.icon + ' ' + t.n + '</button>'; }).join("") + '</div>';
  App.after = function () { var c = U.$(".cat-chip.on"); if (c && c.parentNode) c.parentNode.scrollLeft = Math.max(0, c.offsetLeft - 16); };
  LIB.qldTracks.forEach(function (t) { if (t.id === cur) tr = t; });
  if (tr) h += '<div class="small muted" style="margin:0 4px 10px">' + esc(tr.d) + '</div>';
  h += '<div class="sec-title">词句</div><div class="list">' + (tr ? tr.g : LIB.qld.map(function (g) { return g.id; })).map(groupRow).join("") + '</div>';
  h += '<div class="sec-title">情景</div><div class="list">' + (tr ? tr.s : scenes().map(function (s) { return s.id; })).map(sceneRow).join("") + '</div>';
  h += '<div class="sec-title">听力和阅读</div><div class="list">' + (tr ? tr.t : Object.keys(LIB.qldStories)).map(storyRow).join("") + '</div>';
  h += '<div class="sec-title">学习方法和资源</div><div class="list">' +
    row('data-a="go" data-v="qldMethods"', "🧭", LIB.qldMethods.length + " 个公共课堂的学习方法", "TAFE、图书馆和 SBS 怎么教，你在家怎么学") +
    row('data-a="go" data-v="qldSites"', "🔗", "免费学习网站和电话", "TAFE、图书馆、政府网站，点开就能用") + '</div>';
  return h + '<div class="small faint" style="margin:14px 4px 24px;line-height:1.6">' + esc(LIB.qldCredit) + '</div></div>';
};
App.Pages.qldScene = function (id) {
  var s = sceneOf(id), h = sub(s.title) + '<div class="wrap"><div class="list">';
  (LIB.levels || []).forEach(function (lv) {
    if (lv.u !== id) return;
    var sc = S.lv[lv.id];
    h += row('data-a="startLevel" data-l="' + lv.id + '"', ["", "🟢", "🟠", "🟣"][lv.tier], G.Lesson.tierName(lv.tier) + "：" + lv.title, (sc ? "最高 " + sc + " 分 · " : "") + lv.scene);
  });
  return h + '</div></div>';
};
App.Pages.qldMethods = function () {
  var h = sub("公共课堂的学习方法") + '<div class="wrap">';
  LIB.qldMethods.forEach(function (m, i) {
    h += '<div class="card mem-tip"><span class="ic">' + m.icon + '</span><div class="grow"><b>' + esc(m.t) + '</b><div class="small" style="line-height:1.7;margin-top:4px">' + esc(m.d) + '</div>' +
      '<div class="small faint" style="margin-top:4px">参考：' + esc(m.from) + '</div><div class="box tip small"><div class="lbl">' + I("check") + '现在就做</div>' + esc(m.todo) + '</div>' +
      '<button class="btn sm" style="margin-top:10px" data-a="qldGo" data-i="' + i + '">去练</button></div></div>';
  });
  return h + '<div style="height:20px"></div></div>';
};
App.Pages.qldSites = function () {
  var h = sub("免费学习网站和电话") + '<div class="wrap"><div class="small muted" style="margin:0 4px 6px;line-height:1.6">点“打开网站”会用手机浏览器打开。标 📷 的来自TAFE 课堂讲义。</div>';
  LIB.qldSites.forEach(function (c) {
    h += '<div class="sec-title">' + esc(c.cat) + '</div>';
    c.items.forEach(function (x) {
      h += '<div class="card qld-site"><div class="row"><b class="grow">' + (x.photo ? "📷 " : "") + esc(x.n) + '</b><span class="chip blue">' + esc(x.who) + '</span></div>' +
        '<div class="small" style="line-height:1.7;margin:6px 0 10px">' + esc(x.d) + '</div><div class="row qld-links"><a class="btn sm" href="' + esc(x.u) + '" target="_self" rel="noopener">打开网站</a>' +
        (x.tel ? '<a class="btn sm ghost" href="tel:' + x.tel.replace(/\s/g, "") + '">📞 ' + esc(x.tel) + '</a>' : '') + '</div></div>';
    });
  });
  return h + '<div class="small faint" style="margin:14px 4px 24px;line-height:1.6">网站内容归各机构所有，这里只提供链接和简介。课程资格、时间和费用以官网为准（2026 年 12 月核对）。</div></div>';
};
App.actions.qldTrack = function (el) { App.seg.qld = el.dataset.v; App.render(); };
App.actions.qldGo = function (el) {
  var g = LIB.qldMethods[+el.dataset.i].go;
  if (g[0] === "wordGroup") App.go("wordGroup", "q:" + groupIdx(g[1]));
  else if (g[0] === "scene") App.go("qldScene", g[1]);
  else if (g[0] === "page") App.go(g[1]);
  else if (g[0] === "tab") { App.stack = []; App.tab = g[1]; App.render(); }
  else App.actions.startStory({ dataset: { s: g[1] } });
};
})(window);
