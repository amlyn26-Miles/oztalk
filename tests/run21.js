// run21 · 生活小知识卡：电器说法、四句口头禅、报号码（double/triple）
const T = require('./test.js'); let fails = 0; const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + (d || ''))); if (!c) fails++; };
async function home(page, p, arg) { await page.evaluate(([p, arg]) => { App.mode = 'main'; App.stack = []; App.tab = 'practice'; App.render(); if (p) App.go(p, arg); }, [p, arg]); await T.sleep(150); }
(async () => { const browser = await T.chromium.launch(); const errs = [];
 for (const v of [{ w: 412, h: 915, dark: false }, { w: 360, h: 640, dark: true }]) { const tag = v.w;
  const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', whisper: 'ready', offMode: 'echo', dark: v.dark }, vp: { width: v.w, height: v.h }, dark: v.dark });
  page.on('pageerror', e => errs.push(String(e)));
  await T.onboard(page);
  const reg = await page.evaluate(() => { const a = Items.all().filter(x => x.id.startsWith('k:'));
   return { n: a.length, g: LIB.cards.length, noZh: a.filter(x => !x.zh || !x.ex || !x.exZh).length, noIpaWord: a.filter(x => x.en.split(' ').length <= 3 && !x.ipa).map(x => x.en),
    clash: LIB.cards.filter(c => LIB.tafe.concat(LIB.qld).some(t => t.id === c.id)).length,
    oov: [].concat(...a.map(x => (x.en + ' ' + x.ex).toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(w => w && !Score.phones(w)))),
    pp: a.some(x => x.en === 'power point' && /outlet/.test(x.note)), sg: a.find(x => x.en === 'Sounds good.').zh, tz: a.some(x => x.en === 'triple zero') }; });
  ok('registered ' + tag, reg.n === 34 && reg.g === 4 && !reg.noZh && !reg.noIpaWord.length && !reg.clash, JSON.stringify(reg));
  ok('all words in phoneme dict ' + tag, !reg.oov.length, reg.oov.join(','));
  ok('aussie terms + meanings ' + tag, reg.pp && /好啊/.test(reg.sg) && reg.tz, JSON.stringify(reg));
  await home(page);
  ok('practice page has module ' + tag, await page.evaluate(() => !!document.querySelector('.mod[data-v="cards"]')));
  await T.click(page, '.mod[data-v="cards"]'); await T.sleep(200);
  ok('cards page lists 4 groups ' + tag, await page.evaluate(() => document.querySelectorAll('[data-a="go"][data-v="wordGroup"]').length === 4));
  await page.screenshot({ path: T.SHOTS + 'K_cards_' + tag + '.png' });
  for (let i = 0; i < 4; i++) {
   await home(page, 'wordGroup', 'k:' + i);
   const pg = await page.evaluate(() => ({ tip: !!document.querySelector('.tafe-tip'), drill: !!document.querySelector('[data-a="tafeDrill"]') }));
   ok('group page tip+drill ' + i + ' ' + tag, pg.tip && pg.drill, JSON.stringify(pg));
   if (i === 2) { await page.evaluate(() => document.querySelector('.tafe-tip').open = true); await page.screenshot({ path: T.SHOTS + 'K_numbers_' + tag + '.png', fullPage: true }); }
   const log = [];
   await T.click(page, '[data-a="learnGroup"]'); await T.solveLesson(page, i % 2 ? 'wrong-first' : 'normal', log);
   const k = await page.evaluate((i) => LIB.cards[i].items.filter(x => S.cards[x.id]).length, i);
   ok('learn group ' + i + ' ' + tag, k === Math.min(8, [12, 6, 8, 8][i]) && log.includes('speak'), k + ' ' + log.join(','));
   await home(page, 'wordGroup', 'k:' + i); await T.click(page, '[data-a="tafeDrill"]'); const dl = []; await T.solveLesson(page, 'wrong-first', dl);
   ok('drill done ' + i + ' ' + tag, dl.filter(x => x === 'mc').length >= [5, 4, 5, 6][i], dl.join(','));
  }
  // 复习：学过的卡进入复习，全部答题
  const rv = await page.evaluate(() => { const ids = Object.keys(S.cards).filter(id => id.startsWith('k:')); const t = {}; for (let r = 0; r < 5; r++) { ids.forEach(id => { S.cards[id].reps = r; }); Lesson.build.review(ids).forEach(e => { t[e.type] = (t[e.type] || 0) + 1; }); } return t; });
  ok('review uses varied answer types ' + tag, !rv.recall && Object.keys(rv).length >= 3, JSON.stringify(rv));
  // 换个说法：不标“错”，port 词族含两个来源
  const up = await page.evaluate(() => { const g = LIB.upgrades.find(x => x.id === 'talk'); const it = g.items[0];
   const card = Lesson.sayCard(it); const r = LIB.roots.find(x => x.root === 'port');
   return { n: g.items.length, soft: it.soft, noDont: !/Don't say/.test(card), both: r.items.some(x => x.en === 'deport') && r.items.some(x => x.en === 'airport' && /portus|港口/.test(x.parts)), q: g.items.every(x => x.ipa && x.note) }; });
  ok('soft upgrade group + port family ' + tag, up.n === 11 && up.soft && up.noDont && up.both && up.q, JSON.stringify(up));
  await home(page, 'wordGroup', 'v:' + (await page.evaluate(() => LIB.upgrades.findIndex(x => x.id === 'talk'))));
  await T.click(page, '[data-a="learnGroup"]'); await T.sleep(300); await page.screenshot({ path: T.SHOTS + 'K_say_' + tag + '.png' });
  const ul = []; await T.solveLesson(page, 'wrong-first', ul);
  ok('learn soft upgrades ' + tag, await page.evaluate(() => LIB.upgrades.find(x => x.id === 'talk').items.filter(x => S.cards[x.id]).length === 8), ul.join(','));
  await page.close();
 }
 ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
 await browser.close(); console.log(fails ? 'FAILS ' + fails : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
