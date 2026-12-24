// run22 · 评分引擎自动下载：Wi‑Fi 下不打扰，用流量时问一次
const T = require('./test.js'); let fails = 0; const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + (d || ''))); if (!c) fails++; };
(async () => { const browser = await T.chromium.launch(); const errs = [];
 const sheet = (page) => page.evaluate(() => { const o = document.querySelector('#overlay.show'); return o ? o.textContent : ''; });
 // Wi‑Fi：不弹窗（原生端自动下载）
 let page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', whisper: 'missing', net: 'wifi', offMode: 'echo' } }); page.on('pageerror', e => errs.push(String(e)));
 await T.onboard(page); await page.evaluate(() => { App.tab = 'learn'; App.render(); }); await T.sleep(200);
 ok('wifi: no prompt', !/流量/.test(await sheet(page)));
 await page.evaluate(() => { App.tab = 'me'; App.render(); });
 ok('me page says auto on wifi', await page.evaluate(() => /自动下载/.test(document.querySelector('.wh-box').textContent)));
 await page.close();
 // 流量：问一次，选“用流量下载”
 page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', whisper: 'missing', net: 'cell', offMode: 'echo' } }); page.on('pageerror', e => errs.push(String(e)));
 await T.onboard(page); await page.evaluate(() => { App.tab = 'learn'; App.render(); }); await T.sleep(200);
 const t = await sheet(page); ok('cell: prompt shown with size', /流量/.test(t) && /155MB/.test(t), t);
 await page.screenshot({ path: T.SHOTS + 'D_prompt.png' });
 await T.click(page, '[data-a="dlMetered"]'); await T.sleep(700);
 ok('metered download started', await page.evaluate(() => window.__calls.some(c => c[0] === 'allowMetered') && window.__calls.some(c => c[0] === 'whDl')));
 await page.evaluate(() => { App.render(); }); await T.sleep(100);
 ok('not asked again', !(await sheet(page)));
 await page.close();
 // 流量：选“等 Wi‑Fi”，三天内不再问
 page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', whisper: 'missing', net: 'cell', offMode: 'echo' } }); page.on('pageerror', e => errs.push(String(e)));
 await T.onboard(page); await page.evaluate(() => { App.tab = 'learn'; App.render(); }); await T.sleep(200);
 await T.click(page, '[data-a="dlLater"]'); await T.sleep(200);
 const later = await page.evaluate(() => { ASR._asked = false; App.render(); return { asked: !!document.querySelector('#overlay.show'), t: S.dlAsk > 0, calls: window.__calls.filter(c => c[0] === 'whDl').length }; });
 ok('later: no download, no re-ask for 3 days', !later.asked && later.t && !later.calls, JSON.stringify(later));
 await page.close();
 // 已下载：不问
 page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', whisper: 'ready', net: 'cell', offMode: 'echo' } }); page.on('pageerror', e => errs.push(String(e)));
 await T.onboard(page); await page.evaluate(() => { App.tab = 'learn'; App.render(); }); await T.sleep(200);
 ok('ready: no prompt', !(await sheet(page)));
 await page.close();
 ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
 await browser.close(); console.log(fails ? 'FAILS ' + fails : 'ALL PASS'); process.exit(fails ? 1 : 0);
})();
