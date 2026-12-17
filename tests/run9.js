const T = require('./test.js');
let fails = 0;
function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
(async () => {
  const browser = await T.chromium.launch();
  const page = await T.newPage(browser, { cfg: { mic: true, asr: false, offline: 'missing', offMode: 'echo', dlFail: true } });
  await T.onboard(page);
  // me page shows model box
  await T.click(page, '[data-a="tab"][data-v="me"]');
  ok('me page model box', !!(await page.$('.model-box')));
  await page.screenshot({ path: T.SHOTS + 'N_me_missing.png' });
  await T.click(page, '[data-a="tab"][data-v="learn"]');
  await page.evaluate(() => { Lesson.start({ title: 't', exercises: [{ type: 'speak', en: 'Will this make me drowsy?', zh: '会犯困吗' }, { type: 'speak', en: 'Is the rent negotiable?', zh: '租金能谈吗' }], kind: 'test', requeue: false }); });
  await T.sleep(300);
  ok('speak shows download box', !!(await page.$('#speakArea .model-box')) && !(await page.$('#micBtn')));
  await page.screenshot({ path: T.SHOTS + 'N_speak_missing.png' });
  await T.click(page, '#dlBtn'); await T.sleep(700);
  const t1 = await page.evaluate(() => document.querySelector('#dlTxt').textContent);
  ok('download fails -> retry shown', /失败/.test(t1) && !(await page.$('#dlBtn.hidden')), t1);
  await page.screenshot({ path: T.SHOTS + 'N_dlfail.png' });
  await T.click(page, '#dlBtn'); await T.sleep(250);
  const mid = await page.evaluate(() => document.querySelector('#dlTxt').textContent);
  ok('progress text', /下载中/.test(mid), mid);
  await page.screenshot({ path: T.SHOTS + 'N_dlprogress.png' });
  await T.sleep(900);
  ok('after download mic appears', !!(await page.$('#micBtn[data-a="micTap"]')));
  await T.click(page, '#micBtn'); await T.sleep(500);
  const fb = await page.evaluate(() => (document.querySelector('.feedback.show') || {}).textContent || '');
  ok('scores after download', /分/.test(fb), fb.slice(0, 40));
  // skip in missing state
  const p2 = await T.newPage(browser, { cfg: { mic: true, asr: false, offline: 'missing' } });
  await T.onboard(p2);
  await p2.evaluate(() => { Lesson.start({ title: 't', exercises: [{ type: 'speak', en: 'Hi there.', zh: '你好' }, { type: 'speak', en: 'Bye.', zh: '再见' }], kind: 'test', requeue: false }); });
  await T.sleep(300); await T.click(p2, '[data-a="skipSpeak"]'); await T.sleep(300);
  const idx = await p2.evaluate(() => Lesson._dbg().idx);
  ok('skip works while missing', idx === 1, 'idx=' + idx);
  ok('errors', page._errors.length === 0 && p2._errors.length === 0, page._errors.concat(p2._errors).join(' | '));
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
