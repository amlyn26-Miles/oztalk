// run20 · v2.1：Whisper 双引擎打分、按读音比对、复习全部答题、记忆方法
const T = require('./test.js'); let fails = 0; const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + (d || ''))); if (!c) fails++; };
(async () => { const browser = await T.chromium.launch(); const errs = [];
 for (const vp of [{ width: 412, height: 915 }, { width: 360, height: 760 }]) { const tag = vp.width;
  // 1) 打分单元测试
  let page = await T.newPage(browser, { vp, cfg: { mic: true, offline: 'ready', whisper: 'ready', offMode: 'echo' } }); page.on('pageerror', e => errs.push(String(e)));
  await T.onboard(page);
  const u = await page.evaluate(() => {
   const J = (t, r) => Score.judge(t, r).score;
   return {
    streetVoskOnly: J('street', { texts: ['st'], words: [{ word: 'st', conf: 0.9 }] }),
    streetWhisper: J('street', { texts: ['st'], words: [{ word: 'st', conf: 0.9 }], wtext: 'Street.' }),
    homophone: Score.compare('Bye!', ['by']).score,
    shipSheep: Score.compare('ship', ['sheep']).score,
    wrongSent: J('Could you speak a bit more slowly, please?', { texts: ['banana'], words: [{ word: 'banana', conf: 0.9 }], wtext: 'Banana split.' }),
    goodSent: J('Could you speak a bit more slowly, please?', { texts: ['could you speak a bit more slowly please'], wtext: 'Could you speak a bit more slowly, please?' }),
    halfSent: J('I would like a flat white, please.', { texts: ['i would like a flat'], wtext: 'I would like a flight.' }),
    voskEmpty: J('street', { texts: [''], wtext: 'Street' })
   }; });
  ok('street: vosk writes it "st" (abbreviation) -> phonetic match passes ' + tag, u.streetVoskOnly >= 90, JSON.stringify(u));
  ok('street: whisper rescues correct word ' + tag, u.streetWhisper >= 90, JSON.stringify(u));
  ok('homophone by/bye = 100 ' + tag, u.homophone === 100, JSON.stringify(u));
  ok('ship vs sheep only partial ' + tag, u.shipSheep > 0 && u.shipSheep < 70, JSON.stringify(u));
  ok('wrong sentence low ' + tag, u.wrongSent < 30, JSON.stringify(u));
  ok('good sentence high ' + tag, u.goodSent >= 90, JSON.stringify(u));
  ok('half sentence middle ' + tag, u.halfSent >= 40 && u.halfSent < 90, JSON.stringify(u));
  ok('vosk empty uses whisper ' + tag, u.voskEmpty >= 90, JSON.stringify(u));
  // 2) 口语题：评分中提示、出分后麦克风锁定
  await page.evaluate(() => Lesson.start({ title: 't', exercises: [{ type: 'speak', en: 'street', zh: '街道', recall: true }, { type: 'tip', title: 'x', body: 'y' }], kind: 'learn' }));
  await T.sleep(300); await T.click(page, '#micBtn'); await T.sleep(700);
  const sp = await page.evaluate(() => ({ fb: !!document.querySelector('.feedback.show'), dis: document.querySelector('#micBtn').disabled, on: document.querySelector('#micBtn').classList.contains('on'), tip: document.querySelector('#micTip').textContent }));
  ok('speak scored and mic locked ' + tag, sp.fb && sp.dis && !sp.on, JSON.stringify(sp));
  await page.evaluate(() => document.querySelector('#micBtn').click()); await T.sleep(300);
  ok('tapping locked mic does nothing ' + tag, await page.evaluate(() => !document.querySelector('#micBtn').classList.contains('on')));
  await page.screenshot({ path: T.SHOTS + 'W_speak_' + tag + '.png' });
  await page.close();
  // 3) 未下载高级引擎：口语题和“我的”页有下载入口，下载后启用
  page = await T.newPage(browser, { vp, cfg: { mic: true, offline: 'ready', whisper: 'missing', offMode: 'echo' } }); page.on('pageerror', e => errs.push(String(e)));
  await T.onboard(page);
  await page.evaluate(() => { App.tab = 'me'; App.render(); });
  ok('me page shows whisper box ' + tag, await page.evaluate(() => !!document.querySelector('.wh-box #whBtn')));
  await page.evaluate(() => document.querySelector('#whBtn').scrollIntoView({ block: 'center' })); await page.screenshot({ path: T.SHOTS + 'W_me_' + tag + '.png' });
  await T.click(page, '#whBtn'); await T.sleep(800);
  ok('whisper download -> enabled ' + tag, await page.evaluate(() => /已启用/.test(document.querySelector('.wh-box').textContent)));
  await page.evaluate(() => { App.render(); });
  ok('me page shows engine enabled row ' + tag, await page.evaluate(() => /高级评分引擎/.test(document.body.textContent) && !document.querySelector('#whBtn')));
  await page.close();
  // 4) 复习：没有自评按钮，全部答题；答错的换题型再出现；排期由答题决定
  page = await T.newPage(browser, { vp, cfg: { mic: true, offline: 'ready', whisper: 'ready', offMode: 'echo' } }); page.on('pageerror', e => errs.push(String(e)));
  await T.onboard(page);
  const rv = await page.evaluate(() => {
   const ids = Items.all().filter(x => !x.id.startsWith('f:')).slice(0, 400).map(x => x.id);
   const now = Date.now(); let types = {}, recall = 0, bad = [];
   for (let rep = 0; rep < 6; rep++) { ids.forEach(id => { S.cards[id] = { reps: rep, s: 1, d: 5, due: now - 1000, lapses: 0, last: now - 86400000 }; });
    Lesson.build.review(ids).forEach(e => { types[e.type + (e.spell ? ':spell' : '')] = (types[e.type + (e.spell ? ':spell' : '')] || 0) + 1; if (e.type === 'recall') recall++; if (!['mc', 'build', 'speak', 'scenario', 'match', 'order', 'roleplay'].includes(e.type)) bad.push(e.type); }); }
   return { types, recall, bad: bad.slice(0, 5) }; });
  ok('review never self-rated ' + tag, rv.recall === 0 && !rv.bad.length && rv.types['build:spell'] > 0, JSON.stringify(rv));
  // 做一次真实复习：先错两题，看再学习和排期
  const ids = await page.evaluate(() => { S.cards = {}; const ids = Items.all().filter(x => x.kind === 'word' && /^[a-z]{4,10}$/.test(x.en)).slice(0, 6).map(x => x.id); Items.learn(ids); ids.forEach(id => { S.cards[id].due = Date.now() - 1000; S.cards[id].reps = 2; S.cards[id].last = Date.now() - 3 * 86400000; S.cards[id].s = 3; }); Store.save(); return ids; });
  await page.evaluate(() => { App.tab = 'learn'; App.render(); });
  ok('learn page review button ' + tag, await page.evaluate(() => !!document.querySelector('.hero-top [data-a="startReview"]')));
  await T.click(page, '.hero-top [data-a="startReview"]'); await T.sleep(300);
  const n0 = await page.evaluate(() => Lesson._dbg().items.length);
  const log = []; await T.solveLesson(page, 'wrong-first', log);
  ok('no rate buttons shown ' + tag, !log.includes('recall'), log.join(','));
  const after = await page.evaluate((ids) => ({ due: ids.map(id => Math.round((S.cards[id].due - Date.now()) / 3600000)), dbg: ids.map(id => JSON.stringify(S.cards[id])).slice(0, 2) }), ids);
  ok('wrong answers come back sooner ' + tag, after.due.some(h => h < 1) && after.due.some(h => h >= 24), JSON.stringify(after.due) + ' n0=' + n0 + ' log=' + log.length);
  ok('relearn added items ' + tag, log.length > n0, 'n0=' + n0 + ' log=' + log.length);
  // 5) 记忆方法页
  await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.tab = 'practice'; App.render(); App.go('methods'); });
  const mm = await page.evaluate(() => ({ n: document.querySelectorAll('.mem-tip').length, src: (document.body.textContent.match(/出处：/g) || []).length }));
  ok('methods page has science section ' + tag, mm.src === 10 && mm.n >= 22, JSON.stringify(mm));
  await page.screenshot({ path: T.SHOTS + 'W_methods_' + tag + '.png' });
  await page.close();
 }
 ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
 console.log(fails ? 'FAILURES ' + fails : 'ALL PASS'); await browser.close(); })();
