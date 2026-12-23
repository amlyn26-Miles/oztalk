// 昆士兰专区：页面、27 关情景、16 组词句、8 篇听力阅读、学习方法、网站
// 可分片并行：node run19.js <0|1|2>；不带参数跑全部
const T = require('./test.js');
const part = process.argv[2];
let fails = 0;
function ok(n, c, i) { if (!c) { fails++; } if (!c || !/^(level|learn|story)/.test(n)) console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
async function home(page, p, arg) { await page.evaluate(([p, arg]) => { App.mode = 'main'; App.stack = []; App.tab = 'practice'; App.render(); if (p) App.go(p, arg); }, [p, arg]); await T.sleep(120); }
async function pages(browser) {
  for (const v of [{ w: 412, h: 915, dark: false, fs: 16 }, { w: 360, h: 640, dark: true, fs: 18 }, { w: 800, h: 1100, dark: false, fs: 16 }]) {
    const tag = v.w;
    const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', offMode: 'echo', dark: v.dark }, vp: { width: v.w, height: v.h }, dark: v.dark });
    const errs = []; page.on('pageerror', e => errs.push(e.message));
    await T.onboard(page);
    ok('theme ' + tag, (await page.evaluate(() => document.documentElement.dataset.theme)) === (v.dark ? 'dark' : 'light'));
    await page.evaluate((fs) => { S.settings.fs = fs; document.documentElement.style.fontSize = fs + 'px'; }, v.fs);
    const reg = await page.evaluate(() => { const a = Items.all().filter(x => x.id.startsWith('q:')); return { n: a.length, g: LIB.qld.length, dup: LIB.tafe.filter(t => LIB.qld.some(q => q.id === t.id)).length, clash: Object.keys(LIB.qldStories).filter(k => LIB.tafeStories[k]).length, noEx: LIB.levels.filter(l => LIB.scenes.some(s => s.id === l.u && s.from === '昆州')).reduce((n, l) => n + l.items.filter(i => !i.en || !i.zh).length, 0) }; });
    ok('registered ' + tag, reg.n === 170 && reg.g === 16 && !reg.dup && !reg.clash && !reg.noEx, JSON.stringify(reg));
    await home(page);
    await page.screenshot({ path: T.SHOTS + 'Q_practice_' + tag + '.png', fullPage: false });
    await T.click(page, '[data-v="qld"]');
    const tracks = await page.evaluate(() => LIB.qldTracks.map(t => t.id));
    for (const p of [['qld'], ['qldMethods'], ['qldSites'], ['qldScene', 'storm'], ['wordGroup', 'q:4'], ['scenarios']]) {
      await home(page, p[0], p[1]);
      const o = await page.evaluate(() => { const v = document.querySelector('#view'); return { over: v.scrollWidth - v.clientWidth, len: v.innerText.length, undef: /undefined|NaN|\[object/.test(v.innerText) }; });
      ok('page ' + p.join(':') + ' ' + tag, o.over <= 1 && o.len > 50 && !o.undef, JSON.stringify(o));
      await page.screenshot({ path: T.SHOTS + 'Q_' + p[0] + '_' + tag + '.png' });
    }
    await home(page, 'qld');
    for (const t of tracks) { await T.click(page, `[data-a="qldTrack"][data-v="${t}"]`); ok('track ' + t + ' ' + tag, await page.evaluate(() => { const n = document.querySelectorAll('#view .list-item').length; return n >= 5 && n <= 12; })); }
    for (let i = 0; i < 8; i++) {
      await home(page, 'qldMethods'); await T.click(page, `[data-a="qldGo"][data-i="${i}"]`);
      ok('method ' + i + ' ' + tag, await page.evaluate(() => !document.querySelector('#view [data-a="qldGo"]') || !!Lesson._dbg()));
      await page.evaluate(() => { try { Lesson.quit(); } catch (e) {} });
    }
    await home(page, 'qldSites');
    const links = await page.evaluate(() => [...document.querySelectorAll('.qld-links a')].map(a => a.getAttribute('href')));
    ok('links ' + tag, links.length >= 22 && links.every(u => /^https:\/\/|^tel:\d+$/.test(u)), links.length);
    ok('no errors ' + tag, !errs.length, errs.join('|'));
    await page.close();
  }
}
async function lessons(browser, which) {
  const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', offMode: 'echo' }, dpr: 1 });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await T.onboard(page);
  let n = 0;
  if (which === 'levels') {
    const ids = await page.evaluate(() => LIB.levels.filter(l => LIB.scenes.some(s => s.id === l.u && s.from === '昆州')).map(l => l.id));
    for (const id of ids) {
      try {
        await home(page, 'qldScene', id.split('-')[0]);
        await T.click(page, `[data-a="startLevel"][data-l="${id}"]`);
        await T.solveLesson(page, 'normal', []);
        const sc = await page.evaluate((i) => S.lv[i], id); ok('level ' + id, sc >= 90, sc); n++;
      } catch (e) { ok('level ' + id, false, e.message.slice(0, 120)); await page.evaluate(() => { try { Lesson.quit(); } catch (e) {} }); }
    }
  } else {
    for (let i = 0; i < 16; i++) {
      try {
        await home(page, 'wordGroup', 'q:' + i); await T.click(page, '[data-a="learnGroup"]');
        await T.solveLesson(page, i % 2 ? 'wrong-first' : 'normal', []);
        const k = await page.evaluate((i) => LIB.qld[i].items.filter(x => S.cards[x.id]).length, i); ok('learn group ' + i, k === 8, k); n++;
      } catch (e) { ok('learn group ' + i, false, e.message.slice(0, 120)); await page.evaluate(() => { try { Lesson.quit(); } catch (e) {} }); }
    }
    for (const k of await page.evaluate(() => Object.keys(LIB.qldStories))) {
      await home(page, 'qld'); await T.click(page, `[data-a="startStory"][data-s="${k}"]`);
      const log = []; await T.solveLesson(page, 'normal', log); ok('story ' + k, log.includes('mc') && log.includes('speak'), log.join(',')); n++;
    }
    // 学过的内容进入复习，并按组换题型
    const vt = await page.evaluate(() => { const ids = Object.keys(S.cards).filter(k => k.startsWith('q:')); const t = {}; Lesson.build.review(ids).forEach(e => { t[e.vt] = 1; if (e.opts && new Set(e.opts).size !== e.opts.length) t.DUPOPT = 1; }); return Object.keys(t); });
    ok('review mixes', vt.length >= 5 && !vt.includes('DUPOPT'), vt.join(','));
  }
  ok(which + ' finished ' + n, !errs.length, errs.join('|'));
  await page.close();
}
(async () => {
  const browser = await T.chromium.launch();
  if (!part || part === '0') await pages(browser);
  if (!part || part === '1') await lessons(browser, 'levels');
  if (!part || part === '2') await lessons(browser, 'groups');
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
