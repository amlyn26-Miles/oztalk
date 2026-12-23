// 逐一完成全部分级情景关卡。可分片并行：node run15.js <第几片> <共几片>
const T = require('./test.js');
(async () => {
  const browser = await T.chromium.launch();
  const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', offMode: 'echo' } });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await T.onboard(page);
  const ids = await page.evaluate(() => LIB.levels.map(l => l.id)).then(a => a.filter((x, i) => i % (+process.argv[3] || 1) === (+process.argv[2] || 0)));
  let fails = 0;
  for (const id of ids) {
    try {
      await page.evaluate((id) => { App.mode = 'main'; App.stack = []; App.go('scenarios'); }, id);
      await T.sleep(150);
      await T.click(page, `[data-a="startLevel"][data-l="${id}"]`);
      const log = []; await T.solveLesson(page, 'normal', log);
      const sc = await page.evaluate((id) => S.lv[id], id);
      if (!(sc >= 90)) { fails++; console.log('FAIL ' + id + ' score ' + sc); }
      await T.click(page, '[data-a="lessonDone"]').catch(() => {});
    } catch (e) { fails++; console.log('FAIL ' + id + ' ' + e.message.slice(0, 120)); await page.evaluate(() => { try { Lesson.quit(); } catch (e) {} }); }
  }
  console.log('levels done ' + ids.length + ' errors ' + JSON.stringify(errs));
  console.log(fails || errs.length ? 'FAILURES ' + fails : 'ALL PASS');
  await browser.close();
})();
