const T = require('./test.js');
(async () => {
  const browser = await T.chromium.launch();
  const page = await T.newPage(browser, { cfg: { asr: true, asrMode: 'chinese', mic: true } });
  await T.onboard(page);
  await page.evaluate(() => { Prog.unit('u1').done[0] = true; Store.save(); App.render(); });
  await T.click(page, '.node[data-u="0"][data-d="1"]'); await T.click(page, '[data-a="startDay"]');
  await T.click(page, '#lfoot [data-a="next"]');
  await T.click(page, '#micBtn'); await T.sleep(500);
  console.log('mode after CJK:', await page.evaluate(() => ASR.resolveMode()), !!(await page.$('#micBtn[data-a="recTap"]')));
  await page.evaluate(() => { Lesson.quit(); App.tab = 'me'; App.render(); });
  await page.screenshot({ path: T.SHOTS + 'me_full.png', fullPage: true });
  console.log('ERR', page._errors);
  await browser.close();
})();
