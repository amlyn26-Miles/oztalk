// run23 · 学习页：继续学习卡和每日一句一屏同时看到；点继续直接开始当前关卡；在路线上看
const T = require('./test.js'); let fails = 0; const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + (d || ''))); if (!c) fails++; };
(async () => { const browser = await T.chromium.launch(); const errs = [];
 for (const v of [{ w: 412, h: 915, dark: false }, { w: 360, h: 760, dark: true }]) { const tag = v.w;
  const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', whisper: 'ready', offMode: 'echo', dark: v.dark }, vp: { width: v.w, height: v.h }, dark: v.dark });
  page.on('pageerror', e => errs.push(String(e)));
  await T.onboard(page);
  await page.evaluate(() => { for (let i = 0; i < 11; i++) Prog.unit(UNITS[i].id).done = [1, 1, 1, 1, 1]; Prog.unit(UNITS[11].id).done = [1, 1, 1, 1, 0]; Store.save(); App.mode = 'main'; App.stack = []; App.tab = 'learn'; App.render(); window.scrollTo(0, 0); });
  await T.sleep(300);
  const r = await page.evaluate(() => { const vh = innerHeight - (document.querySelector('#tabbar').getBoundingClientRect().height || 0); const c = document.querySelector('.cont-card'), d = document.querySelector('.dsent');
   const cb = c && c.getBoundingClientRect(), db = d && d.getBoundingClientRect(), en = d && d.querySelector('.en').getBoundingClientRect();
   return { c: !!c, txt: c && c.textContent, cIn: cb && cb.bottom <= vh, dIn: en && en.bottom <= vh, more: !!(d && d.querySelector('details.ds-more:not([open])')) }; });
  ok('continue card names unit and step ' + tag, r.c && /第 12 单元/.test(r.txt) && /情景测验/.test(r.txt), r.txt);
  ok('continue card + daily sentence both on first screen ' + tag, r.cIn && r.dIn, JSON.stringify(r));
  ok('daily words collapsed ' + tag, r.more);
  await page.screenshot({ path: T.SHOTS + 'L_top_' + tag + '.png' });
  await T.click(page, '[data-a="toCur"]'); await T.sleep(900);
  const cur = await page.evaluate(() => { const b = document.querySelector('.start-tip').getBoundingClientRect(); return b.top > 0 && b.bottom < innerHeight; });
  ok('scroll to current step ' + tag, cur);
  // 路线中间点顶栏“每日一句”：直接弹出完整句子（含重点词）
  await T.click(page, '[data-a="showDaily"]'); await T.sleep(300);
  ok('daily sheet in middle of path ' + tag, await page.evaluate(() => { const s = document.querySelector('#overlay.show .ds-sheet'); return !!s && !s.querySelector('details'); }));
  await page.screenshot({ path: T.SHOTS + 'L_mid_' + tag + '.png' });
  await page.evaluate(() => App.closeSheet());
  // “开始”气泡不压上一个节点的文字
  const gap = await page.evaluate(() => { const tip = document.querySelector('.start-tip').getBoundingClientRect(); const w = document.querySelector('.node-wrap.has-tip').previousElementSibling; const lb = w.querySelector('.node-label').getBoundingClientRect(); return tip.top - lb.bottom; });
  ok('start bubble clear of previous label ' + tag, gap >= 4, gap);
  await page.evaluate(() => window.scrollTo(0, 0)); await T.click(page, '.cont-card [data-a="node"]'); await T.sleep(400);
  ok('continue opens current step ' + tag, await page.evaluate(() => /情景测验/.test(document.body.textContent) && (App.mode === 'lesson' || !!document.querySelector('#overlay.show'))));
  await page.close();
 }
 ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
 await browser.close(); console.log(fails ? 'FAILS ' + fails : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
