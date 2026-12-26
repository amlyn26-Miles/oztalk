const T = require('./test.js');
let fails = 0;
function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
(async () => {
  const browser = await T.chromium.launch();
  for (const vp of [{ width: 412, height: 915 }, { width: 360, height: 640 }]) {
    const page = await T.newPage(browser, { cfg: { mic: true }, vp: vp, dark: vp.width === 360 });
    const errs = []; page.on('pageerror', e => errs.push(e.message));
    await T.onboard(page);
    await page.evaluate(() => { Placement.apply ? Placement.apply(6) : PT.apply(6); App.scrollToCur = true; App.render(); });
    await page.waitForTimeout(400);
    const st = await page.evaluate(() => document.querySelector('#view').scrollTop);
    ok('scrolled to current unit ' + vp.width, st > 500, 'scrollTop=' + st);
    const pill = await page.evaluate(() => { const b = document.querySelector('.ds-pill'); if (!b) return null; const r = b.getBoundingClientRect(); return { top: r.top, right: r.right, w: innerWidth }; });
    ok('daily pill visible in topbar', pill && pill.top >= 0 && pill.top < 60 && pill.right <= pill.w, JSON.stringify(pill));
    await page.screenshot({ path: T.SHOTS + 'L_pill_' + vp.width + '.png' });
    await T.click(page, '.ds-pill');
    await page.waitForTimeout(500);
    const sh = await page.evaluate(() => { const s = document.querySelector('#overlay .ds-sheet'); return s ? { en: s.querySelector('.en').textContent, words: s.querySelectorAll('.ds-word').length, ex: !!s.querySelector('.ds-ex') } : null; });
    ok('daily sheet opens with words or dialogue', sh && sh.en.length > 5 && (sh.words > 0 || sh.ex), JSON.stringify(sh));
    await page.screenshot({ path: T.SHOTS + 'L_sheet_' + vp.width + '.png' });
    const add = await page.$('#overlay .ds-sheet [data-a="addCardKeep"]');
    if (add) { await add.click(); await page.waitForTimeout(300);
      const chip = await page.evaluate(() => !!document.querySelector('#overlay .ds-sheet .chip:not(.gold)'));
      ok('add to review updates sheet', chip); }
    await T.click(page, '#overlay [data-a="sheetClose"]');
    await page.waitForTimeout(300);
    ok('sheet closes', await page.evaluate(() => !document.querySelector('#overlay').classList.contains('show')));
    ok('no page errors', errs.length === 0, errs.join(' | '));
    await page.close();
  }
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
