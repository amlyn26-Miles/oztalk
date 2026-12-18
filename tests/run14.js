// v1.6.0：情景分级、对话排序、限时快速反应、只听不看、5 分钟快练、易错本、记忆技巧、每日提醒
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
    const reg = await page.evaluate(() => {
      const lv = LIB.levels, items = Items.all().filter(x => x.id.startsWith('l:'));
      const units = new Set(lv.map(x => x.u)), bad = [];
      lv.forEach(x => { if (!UNITS.find(u => u.id === x.u) && !LIB.scenes.find(c => c.id === x.u)) bad.push('unit ' + x.u); if (lv.filter(y => y.id === x.id).length > 1) bad.push('dup ' + x.id); x.quiz.forEach((q, i) => { if (q[2].length !== 3 || q[3] < 0 || q[3] > 2) bad.push(x.id + ' q' + i); }); if (x.lines.some(l => !['A', 'B'].includes(l[0]) || !l[1] || !l[2])) bad.push(x.id + ' line'); if (x.keys.length !== 5) bad.push(x.id + ' keys'); });
      return { n: lv.length, units: units.size, items: items.length, bad, tips: LIB.memTips.length, ex: items.filter(x => x.ex).length };
    });
    ok('levels registered ' + tag, reg.n === 112 && reg.units === 48 && reg.items === 560 && !reg.bad.length && reg.tips === 12, JSON.stringify(reg));
    // scenarios page shows tier rows
    await page.evaluate(() => { App.tab = 'practice'; App.render(); });
    await T.click(page, '[data-v="scenarios"]'); await T.sleep(300);
    ok('scenarios page tiers', await page.evaluate(() => document.querySelectorAll('[data-a="startLevel"]').length === 112 && document.querySelectorAll('.tier-btn.t1').length === 48 && document.querySelectorAll('.scene-card').length === 48));
    await page.screenshot({ path: T.SHOTS + 'G_scen_' + tag + '.png' });
    await T.click(page, '[data-a="scCat"][data-v="安全和紧急"]'); await T.sleep(200);
    ok('category filter', await page.evaluate(() => document.querySelectorAll('.scene-card').length === 4), await page.evaluate(() => document.querySelectorAll('.scene-card').length));
    await page.screenshot({ path: T.SHOTS + 'G_cat_' + tag + '.png' });
    await T.click(page, '[data-a="scCat"][data-v="全部"]'); await T.sleep(200);
    // play every level? two per viewport + spot check
    const ids = tag === 412 ? ['u2-2', 'u2-3', 'police-1', 'police-3', 'scam-2', 'u30-3', 'u17-3', 'burglary-3', 'tafe-1'] : ['u9-3', 'u11-2', 'u15-3', 'ed-2', 'u25-2', 'driving-2'];
    for (const id of ids) {
      await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.go('scenarios'); }); await T.sleep(200);
      await T.click(page, `[data-a="startLevel"][data-l="${id}"]`); await T.sleep(300);
      if (id === 'u2-3') await page.screenshot({ path: T.SHOTS + 'G_tip_' + tag + '.png' });
      const shots = {};
      const log = []; let guard = 0;
      // screenshot first of each new type
      const orig = log.push.bind(log);
      log.push = (t) => { orig(t); if (!shots[t] && ['order', 'scenario', 'roleplay', 'dialog'].includes(t) && id === 'u2-3') { shots[t] = 1; return page.screenshot({ path: T.SHOTS + 'G_' + t + '_' + tag + '.png' }); } };
      const types = await page.evaluate(() => Lesson._dbg().items.map(e => e.type + (e.timer ? ':t' : '') + (e.hide ? ':h' : '')));
      await T.solveLesson(page, 'wrong-first', log);
      await T.sleep(400);
      const r = await page.evaluate((id) => ({ sc: S.lv[id], cards: Object.keys(S.cards).filter(k => k.startsWith('l:' + id + ':')).length }), id);
      ok('level ' + id + ' ' + tag, r.sc > 0 && r.cards === 5 && types.includes('order') && (types.includes('scenario:t') || types.includes('scenario:h')) && types.includes('roleplay') && types.includes('match'), JSON.stringify(r) + ' ' + [...new Set(types)].join(','));
      await T.click(page, '[data-a="lessonDone"]').catch(() => {});
    }
    // timeout path on timed question
    const to = await page.evaluate(async () => {
      Lesson.start({ title: 't', exercises: [{ type: 'mc', q: 'x', opts: ['a', 'b'], ans: 0, timer: 1, optLang: 'en' }], kind: 'learn', requeue: false });
      await new Promise(r => setTimeout(r, 1500));
      const fb = document.querySelector('.feedback.show h4'); return fb ? fb.textContent : '';
    });
    ok('timer expires -> wrong', /时间到/.test(to), to);
    await page.evaluate(() => Lesson.quit());
    // unit page + learn path tier card
    await page.evaluate(() => { Prog.unit('u2').done = [true, true, true, true, true]; App.mode = 'main'; App.stack = []; App.tab = 'learn'; App.render(); });
    ok('learn path tier card', await page.evaluate(() => document.querySelectorAll('.tier-card [data-a="startLevel"]').length >= 2));
    await page.evaluate(() => document.querySelector('.tier-card').scrollIntoView());
    await page.screenshot({ path: T.SHOTS + 'G_path_' + tag + '.png' });
    await page.evaluate(() => { App.go('unitInfo', String(UNITS.findIndex(u => u.id === 'u8'))); });
    await T.sleep(200);
    ok('unitInfo tiers', await page.evaluate(() => document.querySelectorAll('[data-a="startLevel"]').length === 2));
    // quick card on learn page
    await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.tab = 'learn'; App.render(); });
    ok('quick card', await page.evaluate(() => !!document.querySelector('.quick-card [data-a="startQuick"]') && !!document.querySelector('.quick-card').parentElement.querySelector('.box.tip')));
    await page.screenshot({ path: T.SHOTS + 'G_learn_' + tag + '.png' });
    await T.click(page, '.quick-card [data-a="startQuick"]'); await T.sleep(300);
    const qn = await page.evaluate(() => Lesson._dbg().items.length);
    const ql = []; await T.solveLesson(page, 'normal', ql);
    ok('quick session', qn >= 8 && qn <= 10 && ql.includes('scenario'), qn + ' ' + ql.join(','));
    await T.click(page, '[data-a="lessonDone"]').catch(() => {});
    // leeches
    await page.evaluate(() => { const ks = Object.keys(S.cards).slice(0, 4); ks.forEach(k => S.cards[k].lapses = 3); App.mode = 'main'; App.stack = []; App.tab = 'review'; App.render(); });
    ok('review page leech', await page.evaluate(() => /易错本 4/.test(document.querySelector('[data-a="startLeech"]').textContent)));
    await page.screenshot({ path: T.SHOTS + 'G_review_' + tag + '.png' });
    await T.click(page, '[data-a="startLeech"]'); await T.sleep(300);
    const ll = []; await T.solveLesson(page, 'normal', ll);
    ok('leech session', ll[0] === 'tip' && ll.length >= 5, ll.join(','));
    await T.click(page, '[data-a="lessonDone"]').catch(() => {});
    // fast type appears in varied review for mature cards
    const vt = await page.evaluate(() => { const id = Object.keys(S.cards).find(k => k.startsWith('l:')); const out = []; for (let r = 2; r < 10; r++) { S.cards[id].reps = r; out.push(Lesson.build.review([id])[0].vt); } return out; });
    ok('fast in rotation', vt.includes('fast'), vt.join(','));
    // methods page
    await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.go('methods'); }); await T.sleep(200);
    ok('memory tips page', await page.evaluate(() => document.querySelectorAll('.mem-tip').length === 12 && !!document.querySelector('[data-a="startQuick"]')));
    await page.screenshot({ path: T.SHOTS + 'G_methods_' + tag + '.png' });
    // reminder
    await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.tab = 'me'; App.render(); });
    await T.click(page, '[data-a="remindToggle"]'); await T.sleep(200);
    await T.click(page, '[data-a="remindTime"][data-h="7"]'); await T.sleep(200);
    const rm = await page.evaluate(() => ({ s: S.remind, calls: (window.__calls || []).filter(c => /Reminder/.test(c[0])) }));
    ok('reminder state', rm.s.on && rm.s.h === 7 && rm.s.m === 30 && rm.calls.length === 2 && rm.calls[1][1] === 7, JSON.stringify(rm));
    await page.evaluate(() => document.querySelector('[data-a="remindToggle"]').scrollIntoView());
    await page.screenshot({ path: T.SHOTS + 'G_remind_' + tag + '.png' });
    ok('no page errors ' + tag, errs.length === 0, errs.join(' | '));
    await page.close();
  }
  await browser.close();
  console.log(fails ? 'FAILURES ' + fails : 'ALL PASS');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
