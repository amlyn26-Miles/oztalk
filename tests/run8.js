const T = require('./test.js');
let fails = 0;
function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
async function toSpeak(page) {
  // start unit1 day2 (shadowing) and go to first speak exercise
  await T.click(page, '.node[data-u="0"][data-d="0"]'); await T.click(page, '[data-a="startDay"]');
  await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
  await T.click(page, '.node[data-u="0"][data-d="1"]'); await T.click(page, '[data-a="startDay"]');
  for (let k = 0; k < 40; k++) {
    const t = await page.evaluate(() => { const L = Lesson._dbg(); return L.items[L.idx].type; });
    if (t === 'speak') return;
    await page.evaluate(() => { const L = Lesson._dbg(); L.idx++; Lesson._dbg().render && 0; });
  }
}
(async () => {
  const browser = await T.chromium.launch();
  for (const mode of ['echo', 'partial', 'bad']) {
    const page = await T.newPage(browser, { cfg: { mic: true, asr: false, offline: 'ready', offMode: mode } });
    await T.onboard(page);
    const eng = await page.evaluate(() => [ASR.engine(), ASR.resolveMode()]);
    ok('engine offline + mode asr (' + mode + ')', eng[0] === 'offline' && eng[1] === 'asr', eng.join());
    await T.click(page, '.node[data-u="0"][data-d="1"]').catch(() => {});
    await page.evaluate(() => { S.prog = S.prog; });
    // jump straight into a speak exercise via unit 4 day 2 (unlock by test helper)
    await page.evaluate(() => { App.closeSheet && App.closeSheet(); Lesson.start({ title: 't', exercises: [{ type: 'speak', en: "I've got a blocked nose and a really sore throat.", zh: '我鼻塞，嗓子疼。' }, { type: 'speak', en: "G'day! I'm Sarah. I live next door.", zh: '你好' }], kind: 'test', requeue: false }); });
    await T.sleep(400);
    await T.click(page, '#micBtn');
    await T.sleep(500);
    const r = await page.evaluate(() => ({ tip: (document.querySelector('#micTip') || {}).textContent, heard: (document.querySelector('#heard') || {}).innerHTML || '', fb: (document.querySelector('.feedback.show') || {}).textContent || '', grammar: (__calls.find(c => c[0] === 'offStart') || [])[1] }));
    const sc = parseInt((r.fb.match(/(\d+) 分/) || r.tip.match(/(\d+)/) || [])[1] || '-1', 10);
    if (mode === 'echo') ok('echo -> pass high score', sc >= 90 && /发音|说得好/.test(r.fb), 'score=' + sc + ' fb=' + r.fb.slice(0, 40));
    if (mode === 'partial') ok('partial -> mid score with problems', sc > 40 && sc < 95 && /重点练/.test(r.heard), 'score=' + sc + ' heard=' + r.heard.replace(/<[^>]+>/g, '').slice(0, 120));
    if (mode === 'bad') ok('bad -> low score, retry prompt', sc >= 0 && sc < 40, 'score=' + sc + ' tip=' + r.tip);
    ok('grammar passed (' + mode + ')', r.grammar && JSON.parse(r.grammar).includes('throat') && JSON.parse(r.grammar).includes('[unk]'), r.grammar);
    await page.screenshot({ path: T.SHOTS + 'L_score_' + mode + '.png' });
    if (mode === 'echo') {
      await T.click(page, '.feedback.show [data-a="next"]'); await T.sleep(300);
      await T.click(page, '#micBtn'); await T.sleep(500);
      const h = await page.evaluate(() => ({ skip: document.querySelectorAll('#heard .w-skip').length, g: (__calls.filter(c => c[0] === 'offStart').pop() || [])[1], fb: (document.querySelector('.feedback.show') || {}).textContent || '' }));
      ok("g'day OOV skipped & not in grammar", h.skip >= 1 && !/gday/.test(h.g), JSON.stringify(h).slice(0, 200));
    }
    ok('errors ' + mode, page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  // loading state
  {
    const page = await T.newPage(browser, { cfg: { mic: true, asr: false, offline: 'loading', offMode: 'echo' } });
    await T.onboard(page);
    await page.evaluate(() => { Lesson.start({ title: 't', exercises: [{ type: 'speak', en: 'Can I pay on EFTPOS?', zh: '能刷卡吗' }], kind: 'test', requeue: false }); });
    await T.sleep(300); await T.click(page, '#micBtn'); await T.sleep(200);
    const tip = await page.evaluate(() => document.querySelector('#micTip').textContent);
    ok('loading tip', /准备/.test(tip), tip);
    await T.sleep(400); await T.click(page, '#micBtn'); await T.sleep(500);
    const fb = await page.evaluate(() => (document.querySelector('.feedback.show') || {}).textContent || '');
    ok('after loading -> scores', /分/.test(fb), fb.slice(0, 50));
    const spoken = await page.evaluate(() => __calls.filter(c => c[0] === 'speak').map(c => c[1]));
    ok('TTS says eft pos', spoken.some(s => /eft pos/.test(s)), spoken.join(' | ').slice(0, 200));
    ok('errors loading', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  // offline error -> never self-rated: shows error + retry, then scores automatically
  {
    const page = await T.newPage(browser, { cfg: { mic: true, asr: false, offline: 'error', offMode: 'echo' } });
    await T.onboard(page);
    const m = await page.evaluate(() => [ASR.engine(), ASR.resolveMode()]);
    ok('offline error -> fix mode', m[0] === 'offline' && m[1] === 'fix', m.join());
    await page.evaluate(() => { Lesson.start({ title: 't', exercises: [{ type: 'speak', en: 'See you later!', zh: '回头见' }], kind: 'test', requeue: false }); });
    await T.sleep(300);
    const box = await page.evaluate(() => [(document.querySelector('.fix-box') || {}).textContent || '', !!document.querySelector('[data-a=recTap]'), !!document.querySelector('[data-a=playMine]')]);
    ok('fix box shows error, no self-rating', /启动失败/.test(box[0]) && /UnsatisfiedLinkError/.test(box[0]) && !box[1] && !box[2], box.join(' | ').slice(0, 160));
    await T.click(page, '[data-a=asrRetry]'); await T.sleep(200);
    const ld = await page.evaluate(() => [(ASR.offline() || {}).state, ((document.querySelector('.fix-box') || {}).textContent || '') + ((document.querySelector('#micTip') || {}).textContent || '')]);
    ok('retry -> loading', ld[0] === 'loading' && /正在启动|麦克风/.test(ld[1]), ld.join(' | ').slice(0, 80));
    await T.sleep(1200);
    ok('ready -> mic', await page.evaluate(() => !!document.querySelector('#micBtn[data-a=micTap]')));
    await T.click(page, '#micBtn'); await T.sleep(600);
    const fb = await page.evaluate(() => (document.querySelector('.feedback.show') || {}).textContent || '');
    ok('after retry -> auto score', /分/.test(fb), fb.slice(0, 50));
    ok('errors fix', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  // offline error while the phone has a (Chinese-only) system recogniser: must NOT fall back to it or to self-practice
  {
    const page = await T.newPage(browser, { cfg: { mic: true, asr: true, asrMode: 'chinese', offline: 'error', failAgain: true } });
    await T.onboard(page);
    await page.evaluate(() => { Lesson.start({ title: 't', exercises: [{ type: 'speak', en: 'Hi, how can I help you today?', zh: '您好' }], kind: 'test', requeue: false }); });
    await T.sleep(300);
    const r = await page.evaluate(() => [ASR.resolveMode(), !!document.querySelector('.fix-box'), !!document.querySelector('[data-a=recTap]'), __calls.filter(c => c[0] === 'listen').length]);
    ok('system ASR ignored, fix box shown', r[0] === 'fix' && r[1] && !r[2] && r[3] === 0, r.join());
    await page.evaluate(() => { ASR.log('load', 'UnsatisfiedLinkError: x'); Lesson.quit ? Lesson.quit() : 0; App.mode = 'main'; App.stack = []; App.tab = 'me'; App.render(); });
    await T.sleep(200);
    const me = await page.evaluate(() => document.body.innerText);
    ok('me page shows engine log', /评分引擎状态/.test(me) && /UnsatisfiedLinkError: x/.test(me), '');
    ok('errors sys', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  // retry fails again -> still error box on Me page
  {
    const page = await T.newPage(browser, { cfg: { mic: true, asr: false, offline: 'error', failAgain: true } });
    await T.onboard(page);
    await page.evaluate(() => { App.tab = 'me'; App.render(); }); await T.sleep(200);
    ok('me page fix box', await page.evaluate(() => !!document.querySelector('.fix-box [data-a=asrRetry]')));
    await T.click(page, '.fix-box [data-a=asrRetry]'); await T.sleep(1500);
    ok('fails again -> retry button back', await page.evaluate(() => !!document.querySelector('.fix-box [data-a=asrRetry]:not(.hidden)')));
    ok('errors me', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  await browser.close();
  console.log(fails ? 'FAILS ' + fails : 'ALL PASS');
})();
