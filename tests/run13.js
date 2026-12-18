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
    const reg = await page.evaluate(() => { const a = Items.all().filter(x => x.id.startsWith('f:')); return { n: a.length, groups: LIB.tafe.length, bad: a.filter(x => !x.en || !x.zh || (x.kind === 'word' && !x.ipa)).map(x => x.id), stories: Object.keys(LIB.tafeStories).length, pron: LIB.pron.length }; });
    ok('tafe registered ' + tag, reg.n === 828 && reg.groups === 60 && !reg.bad.length && reg.stories === 14, JSON.stringify(reg));
    await page.evaluate(() => { App.tab = 'practice'; App.render(); });
    ok('practice has tafe', await page.evaluate(() => !!document.querySelector('[data-v="tafe"]')));
    await T.click(page, '[data-v="tafe"]'); await T.sleep(300);
    ok('tafe page lists', await page.evaluate(() => document.querySelectorAll('[data-v="wordGroup"]').length === 60 && document.querySelectorAll('[data-a="startStory"]').length === 14 && document.querySelectorAll('[data-v="pronDetail"]').length === 4));
    await page.screenshot({ path: T.SHOTS + 'F_tafe_' + tag + '.png' });
    // learn every group kind
    for (const gid of ['neg', 'slang', 'say', 'advhow', 'irr1', 'time']) {
      const i = await page.evaluate((g) => LIB.tafe.findIndex(x => x.id === g), gid);
      await page.evaluate((i) => { App.mode = 'main'; App.stack = []; App.go('wordGroup', 'f:' + i); }, i);
      await T.sleep(300);
      if (gid === 'neg') { await page.evaluate(() => document.querySelector('.tafe-tip').open = true); await page.screenshot({ path: T.SHOTS + 'F_group_' + tag + '.png' }); }
      await T.click(page, '[data-a="learnGroup"]'); await T.sleep(400);
      if (gid === 'neg') await page.screenshot({ path: T.SHOTS + 'F_tip_' + tag + '.png' });
      const log = []; await T.solveLesson(page, 'wrong-first', log);
      await T.sleep(400);
      const n = await page.evaluate((g) => Object.keys(S.cards).filter(k => k.startsWith('f:' + g + ':')).length, gid);
      ok('learn ' + gid + ' ' + tag, n === Math.min(8, await page.evaluate((g) => LIB.tafe.find(x => x.id === g).items.length, gid)) && log.includes('intro') && log.includes('mc') && log.includes('tip'), 'n=' + n + ' ' + [...new Set(log)].join(','));
    }
    // drill quiz
    await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.go('wordGroup', 'f:' + LIB.tafe.findIndex(x => x.id === 'irr1')); });
    await T.sleep(300);
    await T.click(page, '[data-a="tafeDrill"]'); await T.sleep(300);
    await page.screenshot({ path: T.SHOTS + 'F_drill_' + tag + '.png' });
    const dl = []; await T.solveLesson(page, 'wrong-first', dl);
    ok('drill quiz', dl.filter(x => x === 'mc').length >= 10, dl.length);
    // story
    for (const k of ['friend', 'car', 'myeng', 'police']) {
      await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.go('tafe'); }); await T.sleep(200);
      await T.click(page, '[data-a="startStory"][data-s="' + k + '"]'); await T.sleep(300);
      await T.click(page, '#lfoot [data-a="next"]'); await T.sleep(300);
      if (k === 'car') await page.screenshot({ path: T.SHOTS + 'F_story_' + tag + '.png' });
      ok('story dialog renders ' + k, await page.evaluate(() => document.querySelectorAll('.dl').length > 5));
      const sl = []; await T.solveLesson(page, 'normal', sl);
      ok('story done ' + k, sl.includes('mc') && sl.includes('speak'), [...new Set(sl)].join(','));
    }
    // varied review: same card reviewed several times -> different types
    const types = await page.evaluate(() => {
      const id = Object.keys(S.cards).find(k => k.startsWith('f:neg:')); const out = [];
      const P = null;
      for (let r = 0; r < 7; r++) { S.cards[id].reps = r; const e = Lesson.build.review([id])[0]; out.push(e.vt); }
      return out;
    });
    ok('rotating types', new Set(types).size >= 5, types.join(','));
    // all due review
    await page.evaluate(() => { const now = Date.now(); Object.keys(S.cards).forEach(k => S.cards[k].due = now - 1000); App.mode = 'main'; App.stack = []; App.tab = 'review'; App.render(); });
    await T.click(page, '[data-a="startReview"]'); await T.sleep(400);
    const vts = await page.evaluate(() => Lesson._dbg().items.map(e => e.vt));
    await page.screenshot({ path: T.SHOTS + 'F_review_' + tag + '.png' });
    const log4 = []; await T.solveLesson(page, 'normal', log4);
    ok('mixed review varied', new Set(vts).size >= 5, vts.join(','));
    // cloze check
    const cl = await page.evaluate(() => { const it = Items.all().find(x => x.id.startsWith('f:advhow:')); const ids = Items.all().filter(x => x.tafe === 'advhow').map(x => x.id); let found = null; for (let r = 0; r < 20 && !found; r++) { ids.forEach(id => { S.cards[id] = S.cards[id] || { reps: 0, due: 0 }; S.cards[id].reps = r; const e = Lesson.build.review([id])[0]; if (e.vt === 'cloze') found = e; }); } return found && { p: found.prompt, o: found.opts, a: found.ans }; });
    ok('cloze works', cl && /_____/.test(cl.p) && cl.o.length === 4, JSON.stringify(cl));
    // practice group with drill
    await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.go('wordGroup', 'f:' + LIB.tafe.findIndex(x => x.id === 'neg')); });
    await T.sleep(300);
    await T.click(page, '[data-a="practiceGroup"]'); await T.sleep(300);
    const pl = []; await T.solveLesson(page, 'normal', pl);
    ok('practice group', pl.length >= 8, pl.length);
    ok('fsrs retention', await page.evaluate(() => FSRS.RET === 0.92));
    ok('no page errors ' + tag, errs.length === 0, errs.join(' | '));
    await page.close();
  }
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
