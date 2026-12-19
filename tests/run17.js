const T = require('./test.js');
let fails = 0; function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
(async () => { const browser = await T.chromium.launch();
 for (const vp of [{ width: 412, height: 915 }, { width: 360, height: 780 }]) {
 const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready' }, vp, hasTouch: true });
 await T.onboard(page);
 await page.evaluate(() => { Lesson.start({ title: 't', exercises: [{ type: 'build', target: "There's a transaction that I don't recognise", zh: '有一笔我不认识的交易', listen: true }], kind: 'test', requeue: false }); });
 await T.sleep(400);
 const tileByWord = async (sel, w) => { const hs = await page.$$(sel); for (const h of hs) if ((await h.textContent()).trim() === w) return h; return null; };
 const center = async h => { const b = await h.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
 const drag = async (from, to) => { await page.mouse.move(from[0], from[1]); await page.mouse.down(); for (let k = 1; k <= 8; k++) await page.mouse.move(from[0] + (to[0] - from[0]) * k / 8, from[1] + (to[1] - from[1]) * k / 8); await T.sleep(50); await page.mouse.up(); await T.sleep(150); };
 const line = async () => page.evaluate(() => [...document.querySelectorAll('#ansLine .tile')].map(b => b.textContent).join(' '));
 // tap words like the user did (without "that")
 for (const w of ["There's", "a", "transaction", "I", "don't", "recognise"]) { await (await tileByWord('#tiles .tile:not(.used)', w)).click(); await T.sleep(60); }
 ok('tapped', (await line()) === "There's a transaction I don't recognise", await line());
 // drag "that" from the bank to just before "I"
 const thatT = await tileByWord('#tiles .tile:not(.used)', 'that'), iT = await tileByWord('#ansLine .tile', 'I');
 const ib = await iT.boundingBox();
 await drag(await center(thatT), [ib.x + 4, ib.y + ib.height / 2]);
 ok('drag from bank into middle', (await line()) === "There's a transaction that I don't recognise", await line());
 // reorder inside the line: move "a" to the end, then back
 const aT = await tileByWord('#ansLine .tile', 'a'), rT = await tileByWord('#ansLine .tile', 'recognise'); const rb = await rT.boundingBox();
 await drag(await center(aT), [rb.x + rb.width - 2, rb.y + rb.height / 2]);
 ok('reorder within line (to end)', (await line()) === "There's transaction that I don't recognise a", await line());
 const aT2 = await tileByWord('#ansLine .tile', 'a'), tT = await tileByWord('#ansLine .tile', 'transaction'); const tb = await tT.boundingBox();
 await drag(await center(aT2), [tb.x + 4, tb.y + tb.height / 2]);
 ok('reorder within line (back)', (await line()) === "There's a transaction that I don't recognise", await line());
 // drag a word out to remove, then tap it back
 const dT = await tileByWord('#ansLine .tile', "don't"); const pb = await (await page.$('#tiles')).boundingBox();
 await drag(await center(dT), [pb.x + pb.width / 2, pb.y + pb.height - 5]);
 ok('drag out removes', (await line()) === "There's a transaction that I recognise", await line());
 const dT2 = await tileByWord('#ansLine .tile', 'recognise'); const rb2 = await dT2.boundingBox();
 await drag(await center(await tileByWord('#tiles .tile:not(.used)', "don't")), [rb2.x + 4, rb2.y + rb2.height / 2]);
 ok('drag back in', (await line()) === "There's a transaction that I don't recognise", await line());
 // tapping a line tile still removes it; no ghost left over
 ok('no ghost', await page.evaluate(() => !document.querySelector('.tile-ghost')));
 await page.screenshot({ path: '/tmp/drag_' + vp.width + '.png' });
 await T.click(page, '[data-a="check"]'); await T.sleep(300);
 const fb = await page.evaluate(() => (document.querySelector('.feedback.show') || {}).className || '');
 ok("graded correct", /feedback ok/.test(fb), fb);
 ok('no errors', page._errors.length === 0, page._errors.join(' | '));
 await page.context().close(); }
 await browser.close(); console.log(fails ? 'FAILS ' + fails : 'ALL PASS'); })();
