const T = require('./test.js');
let fails = 0;
function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
// simulated learner with true ability theta answers with IRT probability
async function runTest(page, theta, shots) {
  for (let k = 0; k < 30; k++) {
    const st = await page.evaluate(() => { const T = Placement._dbg(); if (!T || !Placement.active) return null; if (document.querySelector('[data-a="ptApply"],[data-a="ptDone"]')) return { done: true }; const it = T.cur; return { type: it.type, b: it.b, a: it.a, c: it.c, ans: it.ans, opts: it.opts, n: T.n }; });
    if (!st || st.done) return;
    if (shots && k < 4) await page.screenshot({ path: T.SHOTS + 'P_q' + k + '_' + st.type + '.png' });
    const p = 1 / (1 + Math.exp(-1.7 * st.a * (theta - st.b)));
    const right = Math.random() < p;
    if (st.type === 'speak') { await page.evaluate((r) => { window.__mockCfg && 0; }, right); await T.click(page, '#micBtn'); await T.sleep(1700); continue; }
    const i = right ? st.opts.indexOf(st.ans) : (st.opts.indexOf(st.ans) + 1) % st.opts.length;
    await T.click(page, `.opt[data-i="${i}"]`); await T.click(page, '#checkBtn');
  }
}
(async () => {
  const browser = await T.chromium.launch();
  // first-run onboarding with placement, several simulated abilities
  const res = [];
  for (const [theta, label] of [[-2.2, 'novice'], [0.2, 'mid'], [2.4, 'strong']]) {
    const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', offMode: theta > 0 ? 'echo' : 'bad' } });
    await T.click(page, '[data-a="ob"][data-v="1"]'); await T.click(page, '[data-a="setPurpose"][data-v="work"]');
    await T.click(page, '[data-a="ob"][data-v="2"]'); await T.click(page, '[data-a="ob"][data-v="3"]'); await T.click(page, '[data-a="ob"][data-v="4"]');
    if (label === 'mid') await page.screenshot({ path: T.SHOTS + 'P_offer.png' });
    await T.click(page, '[data-a="ptStart"]');
    await runTest(page, theta, label === 'mid');
    if (!(await page.evaluate(() => S.placement))) { console.log('DBG', label, await page.evaluate(() => { const T = Placement._dbg(); return JSON.stringify({ active: Placement.active, n: T && T.n, cur: T && T.cur && T.cur.type, tip: (document.querySelector('#micTip')||{}).textContent, view: document.querySelector('#view').textContent.slice(0, 200) }); })); await page.screenshot({ path: '/tmp/ptstuck.png' }); }
    const r = await page.evaluate(() => ({ pl: S.placement, apply: !!document.querySelector('[data-a="ptApply"]'), applyS: (document.querySelector('[data-a="ptApply"]') || {}).dataset ? (document.querySelector('[data-a="ptApply"]') || { dataset: {} }).dataset.s : null }));
    await page.screenshot({ path: T.SHOTS + 'P_result_' + label + '.png', fullPage: true });
    res.push(label + ':' + r.pl.level + ' th=' + r.pl.theta + ' n=' + r.pl.n);
    if (label === 'novice') ok('novice -> Pre-A1/A1, no jump beyond u3', ['Pre-A1', 'A1'].includes(r.pl.level), JSON.stringify(r.pl).slice(0, 160));
    if (label === 'strong') ok('strong -> A2+/B1/B2 and can jump', ['A2+', 'B1', 'B2'].includes(r.pl.level) && r.apply, JSON.stringify(r.pl).slice(0, 160));
    ok('n within 10..16 (' + label + ')', r.pl.n >= 10 && r.pl.n <= 16, 'n=' + r.pl.n);
    if (r.apply) {
      await T.click(page, '[data-a="ptApply"]'); await T.sleep(300);
      const cur = await page.evaluate(() => [Prog.current().u, S.onboarded, App.mode, document.querySelectorAll('.rec-star').length]);
      ok('apply moves start (' + label + ')', cur[0] === +r.applyS && cur[1] && cur[2] === 'main', JSON.stringify(cur));
      ok('purpose stars shown', cur[3] >= 5, 'stars=' + cur[3]);
      await page.screenshot({ path: T.SHOTS + 'P_learn_after_' + label + '.png' });
      // start a lesson in the new start unit
      await T.click(page, `.node[data-u="${r.applyS}"][data-d="0"]`); await T.click(page, '[data-a="startDay"]');
      await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
      ok('lesson in start unit works (' + label + ')', await page.evaluate((s) => Prog.unit(UNITS[s].id).done[0], +r.applyS));
    } else { await T.click(page, '[data-a="ptDone"]'); }
    // me page shows level
    await T.click(page, '[data-a="tab"][data-v="me"]');
    const me = await page.evaluate(() => document.querySelector('#view').textContent.includes(S.placement.level));
    ok('me page shows level (' + label + ')', me);
    if (label === 'mid') await page.screenshot({ path: T.SHOTS + 'P_me.png' });
    ok('errors ' + label, page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  console.log(res.join(' | '));
  // accuracy: simulate many learners in-page (pure IRT engine) to check level recovery
  {
    const page = await T.newPage(browser, { cfg: { mic: true } });
    await T.onboard(page);
    const acc = await page.evaluate(async () => {
      const out = [];
      for (const th of [-2, -1, 0, 1, 2]) {
        let sum = 0, hits = 0, N = 30;
        for (let r = 0; r < N; r++) {
          Placement.start('sim');
          let guard = 0;
          while (Placement.active && guard++ < 40) {
            const T = Placement._dbg(); if (!T || document.querySelector('[data-a="ptDone"]')) break;
            const it = T.cur; const p = Placement._P(it, th); const right = Math.random() < p;
            if (it.type === 'speak') { App.actions.ptSkip(); continue; }
            const opts = it.opts.concat(['不知道']); T.sel = right ? opts.indexOf(it.ans) : opts.length - 1;
            App.actions.ptNext();
          }
          sum += S.placement.theta; if (Math.abs(S.placement.theta - th) < 0.8) hits++;
          Placement.close();
        }
        out.push(th + '→' + (sum / N).toFixed(2) + ' (±0.8 内 ' + hits + '/' + N + ')');
      }
      return out;
    });
    console.log('ability recovery: ' + acc.join(', '));
    await page.context().close();
  }
  // stage retest card + back during test
  {
    const page = await T.newPage(browser, { cfg: { mic: true } });
    await T.onboard(page);
    ok('placement prompt card for existing users', !!(await page.$('.pt-card')));
    await page.evaluate(() => { for (let i = 0; i < 10; i++) { const p = Prog.unit(UNITS[i].id); p.done = [true, true, true, true, true]; } S.placement = { theta: 0, level: 'A2', li: 2, date: U.today(), history: [] }; Store.save(); App.render(); });
    const t = await page.evaluate(() => (document.querySelector('.pt-card') || {}).textContent || '');
    ok('stage1 retest card', /第一阶段学完了/.test(t), t.slice(0, 30));
    await T.click(page, '.pt-card [data-a="ptStart"]');
    await T.click(page, '.opt[data-i="0"]'); await T.click(page, '#checkBtn');
    const back = await page.evaluate(() => App.onBack() && !!document.querySelector('[data-a="ptQuit"]'));
    ok('back during test asks confirm', back);
    await T.sleep(500); await T.click(page, '[data-a="ptQuit"]');
    ok('quit returns to learn', await page.evaluate(() => App.mode === 'main' && !Placement.active));
    ok('errors stage', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
