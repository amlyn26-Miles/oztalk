const T = require('./test.js');
(async () => {
  const browser = await T.chromium.launch();
  const page = await T.newPage(browser, { cfg: { mic: true, lang: 'en_US' } });
  await T.onboard(page);
  await T.click(page, '.node[data-u="0"][data-d="0"]'); await T.click(page, '[data-a="startDay"]'); await T.solveLesson(page,'right'); await T.click(page, '[data-a="lessonDone"]');
  await T.click(page, '[data-a="tab"][data-v="me"]');
  for (let i = 0; i < 3; i++) { await page.evaluate(y => U.$('#view').scrollTop = y, i * 800); await T.sleep(100); await page.screenshot({ path: T.SHOTS + 'me_' + i + '.png' }); }
  await browser.close();
})();
