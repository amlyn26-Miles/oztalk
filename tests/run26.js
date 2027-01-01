// run26 · 经典对白句：注册、不重复、每日一句来自对白、加入复习、练习模块、学一组、复习间隔缩短
const T = require('./test.js'); let fails = 0; const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + (d || ''))); if (!c) fails++; };
(async () => { const browser = await T.chromium.launch(); const errs = [];
 for (const v of [{ w: 412, h: 915, dark: false }, { w: 360, h: 760, dark: true }]) { const tag = v.w;
  const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', whisper: 'ready', offMode: 'echo', dark: v.dark }, vp: { width: v.w, height: v.h }, dark: v.dark });
  page.on('pageerror', e => errs.push(String(e)));
  await T.onboard(page);
  const r = await page.evaluate(() => { let a = []; LIB.plain.forEach(g => a = a.concat(g.items));
   const k = a.map(x => x.en.toLowerCase().replace(/[^a-z ]/g, '').trim()); const dup = k.filter((x, i) => k.indexOf(x) !== i);
   const mk = new Set(Must.all().map(x => x.en.toLowerCase().replace(/[^a-z ]/g, '').trim())); const dm = k.filter(x => mk.has(x));
   const oov = [].concat(...a.map(x => Score.norm(x.en).filter(w => !Score.phones(w))));
   const aw = a.find(x => /^Always have, always will/.test(x.en));
   return { n: a.length, dup, dm, oov: [...new Set(oov)], noEx: a.filter(x => !x.ex || !x.zh || !(x.note || x.scene)).map(x => x.en), aw: aw && aw.zh, reg: a.every(x => Items.get(x.id) === x && x.hot), drills: LIB.plain.every(g => g.drill.length >= 3) }; });
  ok('dialogue lines registered ' + tag, r.n >= 130 && r.reg && r.drills && !r.dup.length && !r.dm.length, JSON.stringify(r));
  ok('every line has dialogue, Chinese and note ' + tag, !r.noEx.length && /一直/.test(r.aw), JSON.stringify(r.noEx.slice(0, 5)));
  ok('all words in phoneme dict ' + tag, !r.oov.length, r.oov.join(','));
  // 每日一句来自经典对白，带小对话；可加入复习
  await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.tab = 'learn'; App.render(); window.scrollTo(0, 0); }); await T.sleep(200);
  const d = await page.evaluate(() => { const c = document.querySelector('.card.dsent'); const en = c.querySelector('.en').textContent.trim(); let a = []; LIB.plain.forEach(g => a = a.concat(g.items));
   return { en, inPlain: a.some(x => x.en === en), top: c.getBoundingClientRect().top < innerHeight, hasEx: !!c.querySelector('.ds-ex') }; });
  ok('daily sentence is a dialogue line ' + tag, d.inPlain && d.top && d.hasEx, JSON.stringify(d));
  await page.evaluate(() => document.querySelector('.card.dsent details').open = true); await T.sleep(100);
  await page.screenshot({ path: T.SHOTS + 'P_learn_' + tag + '.png' });
  await T.click(page, '.card.dsent [data-a="addCardKeep"]'); await T.sleep(150);
  ok('daily sentence added to review ' + tag, await page.evaluate(() => { const id = document.querySelector('.card.dsent') && Object.keys(S.cards).find(k => k.startsWith('d:')); return !!id; }));
  // 从每日一句弹窗跳到模块，弹窗关闭
  await page.evaluate(() => { App.mode = 'main'; App.stack = []; App.tab = 'learn'; App.render(); }); await T.click(page, '[data-a="showDaily"]'); await T.sleep(300);
  await T.click(page, '#overlay [data-a="go"][data-v="plain"]'); await T.sleep(300);
  ok('more link opens module and closes sheet ' + tag, await page.evaluate(() => !document.querySelector('#overlay').classList.contains('show') && document.querySelectorAll('[data-v="wordGroup"][data-arg^="d:"]').length === LIB.plain.length));
  await page.screenshot({ path: T.SHOTS + 'P_page_' + tag + '.png' });
  await page.evaluate(() => { App.stack = []; App.tab = 'practice'; App.render(); });
  ok('practice module ' + tag, await page.evaluate(() => !!document.querySelector('.mod[data-v="plain"]')));
  await page.evaluate(() => { App.go('wordGroup', 'd:1'); }); await T.sleep(150); await T.click(page, '[data-a="learnGroup"]'); const gl = []; await T.solveLesson(page, 'wrong-first', gl);
  const learned = await page.evaluate(() => LIB.plain[1].items.filter(x => S.cards[x.id]).length);
  ok('learn a group ' + tag, learned === 8 && gl.includes('speak'), learned + ' ' + gl.join(','));
  const iv = await page.evaluate(() => { const id = LIB.plain[1].items[0].id; const c = S.cards[id]; c.s = 100; c.reps = 5; c.last = Date.now() - 50 * 86400000; c.due = Date.now();
   const n = FSRS.review(JSON.parse(JSON.stringify(c)), 3); S.cards[id] = n; const plain = (n.due - n.last) / 86400000; Must.tighten(id); return { plain, hot: (S.cards[id].due - S.cards[id].last) / 86400000 }; });
  ok('dialogue interval shorter and capped ' + tag, iv.hot <= 21 && iv.hot < iv.plain, JSON.stringify(iv));
  const rv = await page.evaluate(() => { const id = LIB.plain[1].items[0].id; S.cards[id].due = 0; return Lesson.build.review([id]).length > 0; });
  ok('review builds for dialogue lines ' + tag, rv);
  await page.close();
 }
 ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
 await browser.close(); console.log(fails ? 'FAILS ' + fails : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
