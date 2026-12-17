const T = require('./test.js');
let fails = 0;
function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
(async () => {
  const browser = await T.chromium.launch();
  for (const vp of [{ width: 412, height: 915 }, { width: 360, height: 640 }]) {
    const page = await T.newPage(browser, { cfg: { mic: true }, viewport: vp });
    await T.onboard(page);
    const sh = await page.evaluate(() => [...document.querySelectorAll('.stage-head b')].map(e => e.textContent));
    ok('stage headers ' + vp.width, sh.length === 4, sh.join(','));
    const heads = await page.evaluate(() => document.querySelectorAll('.unit-head').length);
    ok('32 unit heads', heads === 32);
    await page.screenshot({ path: T.SHOTS + 'K_learn_' + vp.width + '.png' });
    await page.evaluate(() => { const e = document.querySelectorAll('.stage-head')[1]; e.scrollIntoView(); });
    await page.screenshot({ path: T.SHOTS + 'K_stage2_' + vp.width + '.png' });
    // dialogue page of unit 12 (pharmacy), tap keyword
    await page.evaluate(() => { App.go('dialogue', 11); });
    await page.waitForTimeout(300);
    const nkw = await page.evaluate(() => document.querySelectorAll('.kw').length);
    ok('dialogue has keywords', nkw > 0, 'n=' + nkw);
    await page.screenshot({ path: T.SHOTS + 'K_dialog_' + vp.width + '.png' });
    const before = await page.evaluate(() => (window.__spoken || []).length);
    await T.click(page, '.kw');
    await page.waitForTimeout(400);
    const sheet = await page.evaluate(() => { const s = document.querySelector('.kw-card'); return s ? { ipa: s.querySelector('.kw-ipa').textContent, zh: s.querySelector('.kw-zh').textContent } : null; });
    ok('kw sheet shows ipa+zh', sheet && /\/.+\//.test(sheet.ipa) && sheet.zh.length > 0, JSON.stringify(sheet));
    await page.screenshot({ path: T.SHOTS + 'K_kwsheet_' + vp.width + '.png' });
    // line click didn't also fire? dlLine plays line -> check active line count 0
    const act = await page.evaluate(() => document.querySelectorAll('.dl.active').length);
    ok('kw click does not trigger line play', act === 0, 'active=' + act);
    await T.click(page, '.kw-card [data-a="addCard"]');
    const nc = await page.evaluate(() => Object.keys(S.cards).length);
    ok('kw add to review', nc === 1, 'cards=' + nc);
    // hard word group page
    await page.evaluate(() => { App.go('words'); });
    await page.waitForTimeout(200);
    const groups = await page.evaluate(() => document.querySelectorAll('[data-v="wordGroup"]').length);
    ok('word groups listed', groups >= 23, 'groups=' + groups);
    await page.screenshot({ path: T.SHOTS + 'K_words_' + vp.width + '.png', fullPage: true });
    const hi = await page.evaluate(() => LIB.wordGroups.findIndex(g => g.id === 'hard'));
    await page.evaluate((hi) => App.go('wordGroup', 'x:' + hi), hi);
    await page.waitForTimeout(200);
    const ipaRows = await page.evaluate(() => document.querySelectorAll('.ipa-s').length);
    ok('hard group shows ipa', ipaRows >= 90, 'n=' + ipaRows);
    await page.screenshot({ path: T.SHOTS + 'K_hard_' + vp.width + '.png' });
    // overflow check on all new units info + scenarios/dialogues/phrases pages
    for (const v of ['scenarios', 'dialogues', 'phrases', 'grammar', 'pron', 'slangX']) {
      if (v === 'slangX') continue;
      await page.evaluate((v) => App.go(v), v); await page.waitForTimeout(150);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      ok('no overflow ' + v + ' ' + vp.width, !ov);
    }
    // lesson in a new unit (u18) with keywords in shadow
    await page.evaluate(() => { S.prog = S.prog || {}; });
    ok('errors ' + vp.width, page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  // all units: each dialogue line renders, every word has ipa, quiz answer indices valid, pattern slots count
  {
    const page = await T.newPage(browser, { cfg: { mic: true } });
    const r = await page.evaluate(() => {
      const bad = [];
      UNITS.forEach(u => {
        if (u.words.some(w => !w.ipa)) bad.push(u.id + ' ipa');
        u.quiz.forEach((q, i) => { if (!(q.a >= 0 && q.a < q.opts.length)) bad.push(u.id + ' quiz' + i); });
        u.patterns.forEach((p, i) => { if ((p.p.match(/___/g) || []).length !== 1 && !p.slots[0][0].includes(' / ')) bad.push(u.id + ' pat' + i); });
        if (!u.stage) bad.push(u.id + ' stage');
        u.dialogue.lines.forEach(l => { if (!l.en || !l.zh || !/^[AB]$/.test(l.r)) bad.push(u.id + ' line'); });
      });
      const ids = new Set(); Items.all().forEach(it => { if (!it.en || !it.zh) bad.push('item ' + it.id); });
      return { bad, items: Items.all().length };
    });
    ok('data integrity', r.bad.length === 0, JSON.stringify(r));
    await page.context().close();
  }
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
