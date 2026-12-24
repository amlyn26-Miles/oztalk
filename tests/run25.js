// run25 · 口语必背 1000 句：注册、去重、错句已改、今日必背卡、每天新句、复习间隔更短、穿插进其他课
const T = require('./test.js'); let fails = 0; const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + (d || ''))); if (!c) fails++; };
(async () => { const browser = await T.chromium.launch(); const errs = [];
 for (const v of [{ w: 412, h: 915, dark: false }, { w: 360, h: 760, dark: true }]) { const tag = v.w;
  const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', whisper: 'ready', offMode: 'echo', dark: v.dark }, vp: { width: v.w, height: v.h }, dark: v.dark });
  page.on('pageerror', e => errs.push(String(e)));
  await T.onboard(page);
  const r = await page.evaluate(() => { const a = Must.all(); const k = a.map(x => x.en.toLowerCase().replace(/[^a-z ]/g, '').trim()); const dup = k.filter((x, i) => k.indexOf(x) !== i);
   const bad = a.filter(x => /Count me on|comer|at little|has be come|She has been to school/.test(x.en)).map(x => x.en);
   const uw = a.find(x => /under the weather/.test(x.en));
   const oov = [].concat(...a.map(x => Score.norm(x.en).filter(w => !Score.phones(w))));
   return { n: a.length, dup, bad, uw: uw && uw.zh, noZh: a.filter(x => !x.zh).length, nos: a[999] && a[999].no, oov: [...new Set(oov)].slice(0, 20) }; });
  ok('1000 sentences, no dups, numbered ' + tag, r.n === 1000 && !r.dup.length && !r.noZh && r.nos === 1000, JSON.stringify(r.dup.slice(0, 5)));
  ok('source mistakes fixed ' + tag, !r.bad.length && /身体/.test(r.uw), JSON.stringify(r));
  ok('all words in phoneme dict ' + tag, !r.oov.length, r.oov.join(','));
  await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.tab = 'learn'; App.render(); window.scrollTo(0, 0); }); await T.sleep(200);
  const c = await page.evaluate(() => { const m = document.querySelector('.must-card'); return m && { t: m.textContent, top: m.getBoundingClientRect().top < innerHeight }; });
  ok('learn page has today card on first screen ' + tag, c && /今日必背/.test(c.t) && /新句 10/.test(c.t) && c.top, JSON.stringify(c));
  await page.screenshot({ path: T.SHOTS + 'M_learn_' + tag + '.png' });
  const log = [];
  await T.click(page, '.must-card [data-a="mustToday"]'); await T.solveLesson(page, 'wrong-first', log);
  const s1 = await page.evaluate(() => ({ learned: Must.learned().length, today: Must.today(), next: Must.next(1)[0].no }));
  ok('learned 10 new today ' + tag, s1.learned === 10 && s1.today === 10 && s1.next === 11 && log.includes('speak'), JSON.stringify(s1) + ' ' + log.join(','));
  await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.tab = 'learn'; App.render(); });
  ok('card shows done after quota ' + tag, await page.evaluate(() => /今天完成/.test(document.querySelector('.must-card').textContent)));
  // 复习间隔：必背句比普通内容短，最长 21 天
  const iv = await page.evaluate(() => { const id = Must.learned()[0].id; const c = S.cards[id]; c.s = 100; c.reps = 5; c.last = Date.now() - 50 * 86400000; c.due = Date.now();
   const n = FSRS.review(JSON.parse(JSON.stringify(c)), 3); S.cards[id] = n; const plain = (n.due - n.last) / 86400000; Must.tighten(id); return { plain, must: (S.cards[id].due - S.cards[id].last) / 86400000 }; });
  ok('must interval shorter and capped ' + tag, iv.must <= 21 && iv.must < iv.plain, JSON.stringify(iv));
  // 普通课最后顺便刷两句必背；快练也带上
  await page.evaluate(() => { App.mode = 'main'; });
  const inj = await page.evaluate(() => { let n = 0; const o = Must.pick; Must.pick = function (k) { n++; return o(k); }; Lesson.start({ title: 't', exercises: [{ type: 'tip', title: 'x', body: 'y' }], kind: 'learn' }); Must.pick = o; try { Lesson.quit(); } catch (e) {} App.mode = 'main'; return n; });
  ok('regular lessons add must sentences ' + tag, inj === 1, inj);
  const q = await page.evaluate(() => { const ids = Items.quick(8); return Lesson.build.quick(ids).filter(e => e.cardId && e.cardId.startsWith('m:')).length; });
  ok('quick practice includes must sentences ' + tag, q >= 1, q);
  await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.tab = 'practice'; App.render(); });
  ok('practice module ' + tag, await page.evaluate(() => !!document.querySelector('.mod[data-v="must"]')));
  await T.click(page, '.mod[data-v="must"]'); await T.sleep(200);
  ok('must page lists groups ' + tag, await page.evaluate(() => document.querySelectorAll('[data-v="wordGroup"][data-arg^="n:"]').length === LIB.must.length));
  await page.screenshot({ path: T.SHOTS + 'M_page_' + tag + '.png' });
  await page.evaluate(() => { App.go('wordGroup', 'n:3'); }); await T.sleep(150); await T.click(page, '[data-a="learnGroup"]'); const gl = []; await T.solveLesson(page, 'normal', gl);
  ok('learn a group directly ' + tag, await page.evaluate(() => LIB.must[3].items.filter(x => S.cards[x.id]).length === 8), gl.join(','));
  await page.close();
 }
 ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
 await browser.close(); console.log(fails ? 'FAILS ' + fails : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
