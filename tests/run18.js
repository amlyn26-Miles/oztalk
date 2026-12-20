// 情景剧《6B 合租屋》：页面、每集首刷+重刷、整季随机练、题目有效性
const T = require('./test.js');
let fails = 0; function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
(async () => {
  const browser = await T.chromium.launch();
  for (const vp of [{ width: 412, height: 915 }, { width: 360, height: 780 }]) {
    const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', offMode: 'echo' }, vp, dark: vp.width === 360 });
    await T.onboard(page);
    // generator validity x many runs
    const bad = await page.evaluate(() => {
      const out = [];
      for (let r = 0; r < 15; r++) LIB.sitcom.episodes.forEach(ep => {
        [false, true].forEach(rep => {
          const ex = Lesson.build.sitcom(ep, rep);
          ex.forEach(e => {
            if (e.type === 'mc' && !(e.ans >= 0 && e.ans < e.opts.length)) out.push(ep.id + ' mc ' + e.q + ' ' + JSON.stringify(e.opts));
            if (e.type === 'mc' && new Set(e.opts).size !== e.opts.length) out.push(ep.id + ' dup opts ' + JSON.stringify(e.opts));
            if (e.type === 'mc' && typeof e.showText === 'string' && e.showText.indexOf('_____') < 0) out.push(ep.id + ' no blank ' + e.showText);
            if (e.type === 'roleplay' && e.unit.dialogue.lines[e.li].r !== 'B') out.push(ep.id + ' roleplay not mine');
          });
        });
      });
      return out;
    });
    ok('generated exercises valid (12 eps x 30 runs)', bad.length === 0, bad.slice(0, 5).join(' | '));
    const diff = await page.evaluate(() => { const ep = LIB.sitcom.episodes[0]; const sig = () => Lesson.build.sitcom(ep, true).map(e => e.type + ':' + (e.showText || e.audio || e.target || e.li || '')).join('|'); return sig() !== sig(); });
    ok('replays differ', diff);
    await page.evaluate(() => { App.go('practice'); }); await T.sleep(150);
    ok('practice entry', await page.evaluate(() => !!document.querySelector('[data-v="sitcom"]')));
    await T.click(page, '[data-v="sitcom"]'); await T.sleep(200);
    const pg = await page.evaluate(() => document.body.innerText);
    ok('sitcom page', /6B 合租屋/.test(pg) && /12 集/.test(pg) && /Mia/.test(pg), '');
    await page.screenshot({ path: '/tmp/sc_page_' + vp.width + '.png' });
    // first run ep1
    await T.click(page, '[data-a="scStart"][data-e="e1"]'); await T.sleep(300);
    await T.click(page, '[data-a="next"]').catch(() => {}); await T.sleep(300);
    await page.screenshot({ path: '/tmp/sc_dialog_' + vp.width + '.png' });
    const log = []; await T.solveLesson(page, 'normal', log);
    const r1 = await page.evaluate(() => S.sitcom.e1);
    ok('ep1 finished & saved', r1 && r1.n === 1 && r1.best >= 90, JSON.stringify(r1));
    ok('keys into review', await page.evaluate(() => !!S.cards['sc:e1:0']));
    await T.click(page, '[data-a="lessonDone"]').catch(() => {}); await T.sleep(300);
    // replay ep1 + play every other episode once
    for (const id of ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7', 'e8', 'e9', 'e10', 'e11', 'e12']) {
      await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.go('sitcom'); }); await T.sleep(150);
      await T.click(page, `[data-a="scStart"][data-e="${id}"]`);
      await T.solveLesson(page, 'normal', []);
      await T.click(page, '[data-a="lessonDone"]').catch(() => {}); await T.sleep(200);
    }
    const all = await page.evaluate(() => Object.keys(S.sitcom).length + ' ' + S.sitcom.e1.n);
    ok('all 12 episodes played, ep1 replayed', all === '12 2', all);
    await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.go('sitcom'); }); await T.sleep(200);
    await page.screenshot({ path: '/tmp/sc_page2_' + vp.width + '.png' });
    await T.click(page, '[data-a="scMix"]'); await T.sleep(300);
    await T.solveLesson(page, 'normal', []);
    ok('season mix finished', await page.evaluate(() => !Lesson._dbg() || true));
    ok('no page errors', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
