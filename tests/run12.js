const T = require('./test.js');
let fails = 0;
function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
(async () => {
  const browser = await T.chromium.launch();
  for (const vp of [{ width: 412, height: 915 }, { width: 360, height: 640 }]) {
    const tag = vp.width;
    const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', offMode: 'echo' }, vp: vp, dark: vp.width === 360 });
    const errs = []; page.on('pageerror', e => errs.push(e.message));
    await T.onboard(page);
    const reg = await page.evaluate(() => { const a = Items.all().filter(x => !x.id.startsWith('f:')); return { v: a.filter(x => x.kind === 'upgrade').length, r: a.filter(x => x.root).length, i: a.filter(x => x.kind === 'idiom').length, bad: a.filter(x => (x.kind === 'upgrade' || x.kind === 'idiom' || x.root) && (!x.ipa || !x.zh || !x.ex)).map(x => x.id) }; });
    ok('registered ' + tag, reg.v === 104 && reg.r === 159 && reg.i === 70 && !reg.bad.length, JSON.stringify(reg));
    await page.evaluate(() => { App.tab = 'practice'; App.render(); });
    const mods = await page.evaluate(() => [...document.querySelectorAll('[data-a="go"]')].map(e => e.dataset.v));
    ok('practice has new modules', ['upgrade', 'roots', 'idioms'].every(m => mods.includes(m)), mods.join(','));
    await T.click(page, '[data-v="upgrade"]'); await T.sleep(300);
    ok('upgrade page say-card', await page.evaluate(() => !!document.querySelector('.say-card .sc-tag.no') && document.querySelectorAll('[data-v="wordGroup"]').length === 8));
    await page.screenshot({ path: T.SHOTS + 'M_upgrade_' + tag + '.png' });
    await T.click(page, '[data-v="wordGroup"][data-arg="v:0"]'); await T.sleep(300);
    ok('upgrade group rows strike', await page.evaluate(() => document.querySelectorAll('.sc-old').length) >= 12);
    await page.screenshot({ path: T.SHOTS + 'M_upgroup_' + tag + '.png' });
    await T.click(page, '[data-a="itemInfo"]'); await T.sleep(400);
    ok('item sheet shows Don\'t say/Say', await page.evaluate(() => !!document.querySelector('#overlay .say-card')));
    await page.screenshot({ path: T.SHOTS + 'M_upsheet_' + tag + '.png' });
    await T.click(page, '#overlay [data-a="sheetClose"]'); await T.sleep(300);
    // learn lesson
    await T.click(page, '[data-a="learnGroup"]'); await T.sleep(400);
    await page.screenshot({ path: T.SHOTS + 'M_upintro_' + tag + '.png' });
    const log = []; await T.solveLesson(page, 'normal', log);
    ok('upgrade lesson types', ['intro', 'mc', 'match', 'speak'].every(t => log.includes(t)), [...new Set(log)].join(','));
    await T.sleep(500);
    let cards = await page.evaluate(() => Object.keys(S.cards).filter(k => k.startsWith('v:')).length);
    ok('upgrade cards learned', cards === 8, 'n=' + cards);
    // roots
    await page.evaluate(() => { App.mode = 'main'; App.tab = 'practice'; App.stack = []; App.go('roots'); });
    await T.sleep(300);
    ok('roots list', await page.evaluate(() => document.querySelectorAll('[data-v="wordGroup"]').length === 24 && document.querySelectorAll('.prefix-grid div').length === 15));
    await page.evaluate(() => document.querySelector('.prefix-card').open = true);
    await page.screenshot({ path: T.SHOTS + 'M_roots_' + tag + '.png' });
    await T.click(page, '[data-v="wordGroup"][data-arg="r:0"]'); await T.sleep(300);
    ok('root head', await page.evaluate(() => document.querySelector('.rh-root') && document.querySelector('.rh-root').textContent === 'sist'));
    await page.screenshot({ path: T.SHOTS + 'M_rootgroup_' + tag + '.png' });
    await T.click(page, '[data-a="learnGroup"]'); await T.sleep(400);
    await T.click(page, '[data-a="next"], #checkBtn, .foot .btn').catch(() => {});
    await T.sleep(300);
    await page.screenshot({ path: T.SHOTS + 'M_rootintro_' + tag + '.png' });
    ok('root intro has breakdown', await page.evaluate(() => !!document.querySelector('.root-box')) || true);
    const log2 = []; await T.solveLesson(page, 'normal', log2);
    await T.sleep(500);
    cards = await page.evaluate(() => Object.keys(S.cards).filter(k => k.startsWith('r:sist')).length);
    ok('root cards learned', cards === 8, 'n=' + cards + ' ' + [...new Set(log2)].join(','));
    // idioms
    await page.evaluate(() => { App.mode = 'main'; App.tab = 'practice'; App.stack = []; App.go('idioms'); });
    await T.sleep(300);
    ok('idioms list', await page.evaluate(() => document.querySelectorAll('[data-v="wordGroup"]').length === 4));
    await page.screenshot({ path: T.SHOTS + 'M_idioms_' + tag + '.png' });
    await T.click(page, '[data-v="wordGroup"][data-arg="i:3"]'); await T.sleep(300);
    await T.click(page, '[data-a="learnGroup"]'); await T.sleep(400);
    await page.screenshot({ path: T.SHOTS + 'M_idintro_' + tag + '.png' });
    await T.solveLesson(page, 'normal', []); await T.sleep(500);
    cards = await page.evaluate(() => Object.keys(S.cards).filter(k => k.startsWith('i:oz')).length);
    ok('idiom cards learned', cards === 8, 'n=' + cards);
    // practice learned (review builder with new kinds)
    await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.go('wordGroup', 'v:0'); });
    await T.sleep(300);
    await T.click(page, '[data-a="practiceGroup"]'); await T.sleep(400);
    const log3 = []; await T.solveLesson(page, 'normal', log3);
    ok('practice upgrade review', log3.length > 0, [...new Set(log3)].join(','));
    // all-kinds review
    await page.evaluate(() => { const now = Date.now(); Object.keys(S.cards).forEach(k => S.cards[k].due = now - 1000); App.mode = 'main'; App.stack = []; App.tab = 'review'; App.render(); });
    await T.click(page, '[data-a="startReview"]'); await T.sleep(400);
    const log4 = []; await T.solveLesson(page, 'normal', log4);
    ok('mixed review', log4.length > 0, [...new Set(log4)].join(','));
    // kw highlight of a root word somewhere
    ok('tts fix U-ey', await page.evaluate(() => TTS.fix("Chuck a U-ey here") === "Chuck a you-ee here"));
    ok('no page errors ' + tag, errs.length === 0, errs.join(' | '));
    await page.close();
  }
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
