/* 情景喜剧《6B 合租屋》：剧集列表、进度、星级、整季随机练 */
(function (G) {
var App = G.App, U = G.U, I = U.icon, esc = U.esc, LIB = G.LIB, SC = LIB.sitcom;
function sub(title) { return '<div class="subbar"><button class="icon-btn" data-a="back" aria-label="返回">' + I("back") + '</button><h2>' + esc(title) + '</h2></div>'; }
function rec(id) { S.sitcom = S.sitcom || {}; return S.sitcom[id] || null; }
function stars(best) { return best >= 90 ? 3 : best >= 75 ? 2 : best >= 60 ? 1 : 0; }
function starHTML(n) { var h = ""; for (var i = 0; i < 3; i++) h += '<span class="sc-star' + (i < n ? " on" : "") + '">★</span>'; return h; }
function castOf(name) { var c = null; SC.cast.forEach(function (x, i) { if (x.name === name) c = { x: x, i: i }; }); return c; }
function watched() { return SC.episodes.filter(function (e) { return rec(e.id); }); }

App.Pages.sitcom = function () {
  var eps = SC.episodes, done = watched(), totalStars = 0;
  eps.forEach(function (e) { var r = rec(e.id); if (r) totalStars += stars(r.best); });
  var h = sub("澳洲情景喜剧") + '<div class="wrap">';
  h += '<div class="card sc-hero"><div class="row"><span style="font-size:40px">📺</span><div class="grow"><b style="font-size:19px">' + esc(SC.title) + '</b> <span class="small muted en">' + esc(SC.titleEn) + '</span>' +
    '<div class="small muted">第一季 · ' + eps.length + ' 集 · 已看 ' + done.length + ' 集 · ★ ' + totalStars + ' / ' + eps.length * 3 + '</div></div></div>' +
    '<div class="small" style="margin-top:8px">' + esc(SC.intro) + '</div>' +
    '<div class="sc-cast">' + SC.cast.map(function (c, i) { return '<div class="sc-person"><div class="av c' + i + '">' + esc(c.name.charAt(0)) + '</div><b class="en">' + esc(c.name) + '</b><div class="small faint">' + esc(c.role) + '</div></div>'; }).join("") + '</div>' +
    '<div class="small faint" style="margin-top:8px">老友记风格的原创剧本：角色和台词都是原创的，口语按澳洲英语。</div></div>';
  h += '<div class="box tip"><div class="lbl">' + I("bulb") + '怎么练最有效</div>每集先看剧，再学地道表达，然后填空、谁说的、排序、听写、跟读、角色扮演。每次进来台词和题目都会换，建议一集刷到 ★★★ 再看下一集；看过几集后用“整季随机练”混着复习。重点表达会自动进入复习计划。</div>';
  if (done.length) h += '<button class="btn" data-a="scMix" style="margin-bottom:14px">' + I("replay") + '整季随机练（' + done.length + ' 集混合出题）</button>';
  h += '<div class="list">';
  eps.forEach(function (e) {
    var r = rec(e.id), c = castOf(e.me);
    h += '<button class="list-item sc-ep" style="width:100%;text-align:left" data-a="scStart" data-e="' + e.id + '">' +
      '<div class="sc-num">' + e.n + '</div><div class="grow"><b>' + esc(e.title) + '</b> <span class="small muted en">' + esc(e.titleEn) + '</span>' +
      '<div class="small muted">你演 <span class="en">' + esc(e.me) + '</span>' + (c ? ' ' + c.x.emoji : '') + (r ? ' · 已练 ' + r.n + ' 次 · 最高 ' + r.best + ' 分' : ' · 未开始') + '</div></div>' +
      '<div class="sc-stars">' + starHTML(r ? stars(r.best) : 0) + '</div></button>';
  });
  return h + '</div><div style="height:20px"></div></div>';
};

var A = App.actions;
A.scStart = function (el) {
  var ep = null; SC.episodes.forEach(function (e) { if (e.id === el.dataset.e) ep = e; }); if (!ep) return;
  var r = rec(ep.id);
  G.Lesson.start({ title: "情景剧 · 第 " + ep.n + " 集", exercises: G.Lesson.build.sitcom(ep, !!r), kind: "learn", requeue: true, xp: r ? 12 : 15,
    onFinish: function (res) {
      S.sitcom = S.sitcom || {};
      var o = S.sitcom[ep.id] || { best: 0, n: 0 }; o.best = Math.max(o.best, res.score); o.n++; o.last = U.today(); S.sitcom[ep.id] = o;
      G.Items.learn(ep.items.map(function (x) { return x.id; }));
      G.Store.save();
    } });
};
A.scMix = function () {
  var eps = watched(); if (!eps.length) { App.toast("先看一集再来"); return; }
  G.Lesson.start({ title: "情景剧 · 整季随机练", exercises: G.Lesson.build.sitcomMix(eps), kind: "review", requeue: false, xp: 10 });
};
})(window);
