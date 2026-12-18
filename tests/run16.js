// v1.8.0：每日打卡、日历、奖章、补签卡、庆祝
const T = require('./test.js');
let fails = 0;
function ok(n, c, i) { if (!c) fails++; console.log((c ? 'PASS ' : 'FAIL ') + n + (i ? ' :: ' + i : '')); }
function day(off) { const d = new Date(); d.setDate(d.getDate() + off); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
(async () => {
  const browser = await T.chromium.launch();
  for (const vp of [{ width: 412, height: 915 }, { width: 360, height: 640 }]) {
    const tag = vp.width;
    // 老用户：有 12 天学习历史（其中 2 天没达标），昨天前天都打了卡
    const hist = {}; for (let i = 1; i <= 12; i++) hist[day(-i)] = (i === 5 || i === 9) ? 5 : 40;
    const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready', offMode: 'echo' }, vp, dark: tag === 360, celebrate: true });
    const errs = []; page.on('pageerror', e => errs.push(e.message));
    await T.onboard(page);
    await page.evaluate((h) => { S.days = h; S.goal = 20; delete S.ci; S.stats.lessons = 3; Store.save(); App.render(); }, hist);
    const st0 = await page.evaluate(() => ({ streak: Checkin.streak(), total: Checkin.total(), best: Checkin.data().best, earned: Object.keys(Checkin.data().earned) }));
    ok('backfill from history ' + tag, st0.streak === 4 && st0.total === 10 && st0.best === 4 && st0.earned.includes('s3') && st0.earned.includes('t10') && st0.earned.includes('l1'), JSON.stringify(st0));
    ok('learn card shows ' + tag, await page.evaluate(() => /还差 20 XP/.test(document.querySelector('.checkin-card').textContent) && document.querySelectorAll('.checkin-card .wd').length === 7));
    await page.screenshot({ path: T.SHOTS + 'K_learn_' + tag + '.png' });
    // 做一课 → 达标打卡 → 退出后弹庆祝
    await T.click(page, '.quick-card [data-a="startQuick"]').catch(async () => { await page.evaluate(() => App.actions.startQuick()); });
    await T.sleep(300);
    if (!(await page.evaluate(() => Lesson.active()))) { await page.evaluate(() => { Items.learn(Items.all().slice(0, 10).map(x => x.id)); App.actions.startQuick(); }); }
    await page.evaluate(() => { S.days[U.today()] = 15; });
    await T.solveLesson(page, 'normal', []);
    await T.click(page, '[data-a="lessonDone"]'); await T.sleep(600);
    const cel = await page.evaluate(() => { const s = document.querySelector('#overlay .celebrate'); return s ? s.textContent : ''; });
    ok('celebrate after goal ' + tag, /打卡成功/.test(cel) && /连续打卡 5 天/.test(cel), cel.slice(0, 80));
    await page.screenshot({ path: T.SHOTS + 'K_celebrate_' + tag + '.png' });
    // 打开日历
    await T.click(page, '#overlay [data-a="openCheckin"]'); await T.sleep(300);
    const cal = await page.evaluate(() => ({ on: document.querySelectorAll('.cd.on').length, part: document.querySelectorAll('.cd.part').length, today: !!document.querySelector('.cd.today.on'), badges: document.querySelectorAll('.badges.b3 .badge').length }));
    ok('calendar page ' + tag, cal.today && cal.on >= 1 && cal.badges === 34, JSON.stringify(cal));
    await page.screenshot({ path: T.SHOTS + 'K_cal_' + tag + '.png', fullPage: false });
    await page.evaluate(() => document.querySelector('.badges.b3').scrollIntoView());
    await page.screenshot({ path: T.SHOTS + 'K_badges_' + tag + '.png' });
    await T.click(page, '[data-a="calMove"][data-v="-1"]'); await T.sleep(200);
    ok('prev month nav ' + tag, await page.evaluate(() => App.seg.calOff === -1 && !!document.querySelector('[data-a="calMove"][data-v="1"]')));
    // 补签卡：连续 7 天得一张；漏一天第二天自动补
    const fr = await page.evaluate(() => {
      const c = Checkin.data(); c.days = {}; c.freezes = 0; c.freezeAt = '';
      for (let i = 1; i <= 6; i++) c.days[U.addDays(U.today(), -i)] = 1;
      S.days[U.today()] = 0; Checkin.after(); const before = c.freezes;
      S.days[U.today()] = 30; Checkin.after(); const got = c.freezes, st7 = Checkin.streak();
      // 模拟：今天打卡，昨天漏了，前天有
      c.days = {}; c.freezes = 1; c.days[U.addDays(U.today(), -2)] = 1; c.days[U.addDays(U.today(), -3)] = 1;
      Checkin.after();
      return { before, got, st7, saved: c.days[U.addDays(U.today(), -1)], left: c.freezes, streak: Checkin.streak() };
    });
    ok('freeze earn and use ' + tag, fr.before === 0 && fr.got === 1 && fr.st7 === 7 && fr.saved === 2 && fr.left === 0 && fr.streak === 4, JSON.stringify(fr));
    // 我的页面
    await page.evaluate(() => { App.closeSheet && App.closeSheet(); App.mode = 'main'; App.stack = []; App.tab = 'me'; App.render(); });
    ok('me card ' + tag, await page.evaluate(() => !!document.querySelector('[data-a="openCheckin"]') && /打卡和奖章/.test(document.body.textContent)));
    await page.screenshot({ path: T.SHOTS + 'K_me_' + tag + '.png' });
    // 全勤周/月
    const fw = await page.evaluate(() => { const c = Checkin.data(); c.days = {}; const d = new Date(2026, 10, 1); for (let i = 0; i < 30; i++) { const k = d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate()); c.days[k] = 1; d.setDate(d.getDate() + 1); } const nb = Checkin.scan().map(b => b.id); return nb; });
    ok('full week/month badges ' + tag, fw.includes('w1') && fw.includes('w4') && fw.includes('m1'), fw.join(','));
    ok('no page errors ' + tag, errs.length === 0, errs.join(' | '));
    await page.close();
  }
  await browser.close();
  console.log(fails ? 'FAILURES ' + fails : 'ALL PASS');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
