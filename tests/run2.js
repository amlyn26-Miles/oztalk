// screenshot each exercise type + feedback, in light & dark
const T = require('./test.js');
(async () => {
  const browser = await T.chromium.launch();
  for (const dark of [false, true]) {
    const page = await T.newPage(browser, { cfg: { mic: true }, dark });
    await T.onboard(page);
    const seen = {};
    const orig = T.click;
    for (let d = 0; d < 5; d++) {
      await T.click(page, `.node[data-u="0"][data-d="${d}"]`);
      await T.click(page, '[data-a="startDay"]');
      // step through manually capturing each new type
      let guard = 0;
      while (guard++ < 200) {
        const st = await page.evaluate(() => { const L = Lesson._dbg(); if (!L) return null; const ex = L.items[L.idx]; return ex ? ex.type : null; });
        if (!st) break;
        const fb = await page.$('.feedback.show');
        const key = st + (fb ? '_fb' : '');
        if (!seen[key]) { seen[key] = 1; await T.sleep(350); await page.screenshot({ path: T.SHOTS + `t_${dark ? 'dark_' : ''}${key}.png` }); }
        // solve one step
        await solveOne(page);
      }
      await T.click(page, '[data-a="lessonDone"]');
    }
    console.log(dark ? 'dark' : 'light', Object.keys(seen).join(' '));
    console.log('ERRORS:', page._errors);
  }
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });

async function solveOne(page) {
  // reuse solver but break after one exercise
  const st = await page.evaluate(() => { const L = Lesson._dbg(); const ex = L.items[L.idx]; return { type: ex.type, ans: ex.ans, a: ex.a, order: ex.order, target: ex.target, tiles: ex._tiles, en: ex.en, opts: ex._opts, useChoice: ex._useChoice, pairs: ex.pairs ? ex.pairs.length : 0, idx: L.idx }; });
  if (await page.$('.feedback.show')) { await T.click(page, '.feedback.show [data-a="next"]'); return; }
  switch (st.type) {
    case 'mc': await T.click(page, `.opt[data-i="${(st.ans + 1) % st.ans + 0 === 0 ? st.ans : st.ans}"]`); await T.click(page, '#checkBtn'); break;
    case 'scenario': await T.click(page, `.opt[data-i="${st.order.indexOf(st.a)}"]`); await T.click(page, '#checkBtn'); break;
    case 'build': { const words = st.target.replace(/[.,!?;:]+(\s|$)/g, ' ').trim().split(/\s+/); const used = []; for (const w of words.slice(0, words.length)) { const i = st.tiles.findIndex((t, k) => t === w && !used.includes(k)); used.push(i); await T.click(page, `#tiles .tile[data-i="${i}"]`); } await T.click(page, '#checkBtn'); break; }
    case 'match': for (let i = 0; i < st.pairs; i++) { await T.click(page, `.opt[data-a="mL"][data-i="${i}"]`); if (i === 0) await page.screenshot({ path: T.SHOTS + 't_match_mid.png' }); await T.click(page, `.opt[data-a="mR"][data-i="${i}"]`); } await T.sleep(700); break;
    case 'speak': case 'roleplay':
      if (st.type === 'roleplay' && st.useChoice) { await T.click(page, `.opt[data-i="${st.opts.indexOf(st.en)}"]`); await T.click(page, '#checkBtn'); break; }
      await T.click(page, '#micBtn'); await T.sleep(500); break;
    case 'recall': await T.click(page, '[data-a="flip"]'); await T.click(page, '[data-a="rate"][data-g="3"]'); break;
    default: await T.click(page, '#lfoot [data-a="next"]');
  }
  await T.sleep(60);
}
