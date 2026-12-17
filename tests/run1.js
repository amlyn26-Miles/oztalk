const T = require('./test.js');
(async () => {
  const browser = await T.chromium.launch();
  const page = await T.newPage(browser, { cfg: { mic: false } });
  await page.screenshot({ path: T.SHOTS + '01_onboard.png' });
  await T.click(page, '[data-a="ob"][data-v="1"]');
  await page.screenshot({ path: T.SHOTS + '02_purpose.png' });
  await T.click(page, '[data-a="setPurpose"][data-v="work"]');
  await T.click(page, '[data-a="ob"][data-v="2"]');
  await page.screenshot({ path: T.SHOTS + '02_goal.png' });
  await T.click(page, '[data-a="obGoal"][data-v="30"]');
  await T.click(page, '[data-a="ob"][data-v="3"]');
  await page.screenshot({ path: T.SHOTS + '03_check.png' });
  await T.click(page, '[data-a="obMic"]');
  await T.click(page, '[data-a="micAllow"]');
  await T.sleep(300);
  await T.click(page, '[data-a="ob"][data-v="4"]');
  await page.screenshot({ path: T.SHOTS + '03b_pt_offer.png' });
  await T.click(page, '[data-a="obDone"]');
  await page.screenshot({ path: T.SHOTS + '04_home.png' });
  // day 1
  for (let d = 0; d < 5; d++) {
    await T.click(page, `.node[data-u="0"][data-d="${d}"]`);
    if (d === 0) await page.screenshot({ path: T.SHOTS + '05_sheet.png' });
    await T.click(page, '[data-a="startDay"]');
    const log = [];
    let shot = 0;
    page.on('framenavigated', () => {});
    await T.solveLesson(page, d === 0 ? 'wrong-first' : 'right', log);
    await page.screenshot({ path: T.SHOTS + `06_done_d${d}.png` });
    console.log('day', d + 1, 'exercises', log.length, [...new Set(log)].join(','));
    await T.click(page, '[data-a="lessonDone"]');
  }
  const st = await page.evaluate(() => ({ unit: S.unit.u1, xp: S.xp, cards: Object.keys(S.cards).length, streak: Prog.streak(), cur: Prog.current() }));
  console.log(JSON.stringify(st));
  await page.screenshot({ path: T.SHOTS + '07_home_after.png', fullPage: false });
  console.log('ERRORS:', page._errors);
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
