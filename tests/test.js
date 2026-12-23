const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs');
const URL = 'file:///home/user/app/assets/www/index.html';
const SHOTS = '/home/user/scripts/shots/';
const mock = fs.readFileSync('/home/user/scripts/mock.js', 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function newPage(browser, opt) {
  opt = opt || {};
  const ctx = await browser.newContext({ viewport: opt.vp || { width: 412, height: 915 }, deviceScaleFactor: opt.dpr || 2, isMobile: true, hasTouch: true, colorScheme: opt.dark ? 'dark' : 'light' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()); });
  await page.addInitScript('window.__noCelebrate = ' + (opt.celebrate ? 'false' : 'true') + ';');
  if (opt.native !== false) await page.addInitScript('window.__mockCfg = ' + JSON.stringify(opt.cfg || {}) + ';\n' + mock);
  if (opt.storage) await page.addInitScript('try{localStorage.setItem("oztalk.v1", ' + JSON.stringify(opt.storage) + ')}catch(e){}');
  await page.goto(URL);
  await sleep(300);
  page._errors = errors;
  return page;
}
async function click(page, sel) { await page.click(sel, { timeout: 4000, force: true }); await sleep(120); }
async function onboard(page) {
  await click(page, '[data-a="ob"][data-v="1"]');
  await click(page, '[data-a="setPurpose"][data-v="life"]');
  await click(page, '[data-a="ob"][data-v="2"]');
  await click(page, '[data-a="obGoal"][data-v="30"]');
  await click(page, '[data-a="ob"][data-v="3"]');
  await click(page, '[data-a="ob"][data-v="4"]');
  await click(page, '[data-a="obDone"]');
}

// auto-solve current lesson; mode: 'right' | 'wrong-first'
async function solveLesson(page, mode, log) {
  let guard = 0, wrongDone = 0;
  while (guard++ < 200) {
    const st = await page.evaluate(() => {
      const L = Lesson._dbg();
      if (!L) return { done: true };
      const ex = L.items[L.idx];
      if (!ex) return { done: true };
      return { type: ex.type, timer: ex.timer || 0, nlines: ex.lines ? ex.lines.length : 0, ans: ex.ans, a: ex.a, order: ex.order, target: ex.target, spell: !!ex.spell, tiles: ex._tiles, en: ex.en, opts: ex._opts, useChoice: ex._useChoice, mode: ex._mode, pairs: ex.pairs ? ex.pairs.length : 0, nopts: ex.opts ? ex.opts.length : 0, idx: L.idx, n: L.items.length };
    });
    if (st.done) return;
    log && log.push(st.type);
    const fbShown = await page.$('.feedback.show');
    if (fbShown) { await click(page, '.feedback.show [data-a="next"]'); continue; }
    const wrong = mode === 'wrong-first' && wrongDone < 2 && ['mc', 'build', 'scenario', 'order'].includes(st.type);
    switch (st.type) {
      case 'mc':
        await click(page, `.opt[data-i="${wrong ? (st.ans + 1) % st.nopts : st.ans}"]`); if (wrong) wrongDone++;
        if (!st.timer) await click(page, '#checkBtn'); break;
      case 'scenario':
        await click(page, `.opt[data-i="${wrong ? (st.order.indexOf(st.a) + 1) % 3 : st.order.indexOf(st.a)}"]`); if (wrong) wrongDone++;
        if (!st.timer) await click(page, '#checkBtn'); break;
      case 'order':
        for (let i = 0; i < st.nlines; i++) await click(page, `#ordPool .ord-item[data-i="${wrong && i < 2 ? 1 - i : i}"]`);
        if (wrong) wrongDone++;
        await click(page, '#checkBtn'); break;
      case 'build': {
        let words = st.target.replace(/[.,!?;:]+(\s|$)/g, ' ').trim().split(/\s+/);
        if (st.spell) { words = []; let rest = st.target; const u2 = []; while (rest.length) { let bi = -1; st.tiles.forEach((t, k) => { if (!u2.includes(k) && rest.startsWith(t) && (bi < 0 || t.length > st.tiles[bi].length)) bi = k; }); if (bi < 0) break; u2.push(bi); words.push(st.tiles[bi]); rest = rest.slice(st.tiles[bi].length); } }
        const used = [];
        const seq = wrong ? [0] : words;
        if (wrong) { wrongDone++; await click(page, '#tiles .tile[data-i="' + st.tiles.findIndex(t => !words.includes(t)) + '"]'); }
        else for (const w of seq) { const i = st.tiles.findIndex((t, k) => t === w && !used.includes(k)); used.push(i); await click(page, `#tiles .tile[data-i="${i}"]`); }
        await click(page, '#checkBtn'); break;
      }
      case 'match':
        for (let i = 0; i < st.pairs; i++) { await click(page, `.opt[data-a="mL"][data-i="${i}"]`); await click(page, `.opt[data-a="mR"][data-i="${i}"]`); }
        await sleep(700); break;
      case 'speak':
      case 'roleplay':
        if (st.type === 'roleplay' && st.useChoice) { await click(page, `.opt[data-i="${st.opts.indexOf(st.en)}"]`); await click(page, '#checkBtn'); break; }
        if (await page.$('#micBtn[data-a="micTap"]')) { await click(page, '#micBtn'); await sleep(400); if (!(await page.$('.feedback.show'))) { await sleep(400); } }
        else if (await page.$('#micBtn[data-a="recTap"]')) { await click(page, '#micBtn'); await sleep(200); await click(page, '#micBtn'); await sleep(300); await click(page, '[data-a="skipSpeak"]'); }
        else if (await page.$('[data-a="skipSpeak"]')) { await click(page, '[data-a="skipSpeak"]'); }
        else { await click(page, '[data-a="speakSkip"]'); }
        break;
      case 'recall':
        await click(page, '[data-a="flip"]'); await click(page, '[data-a="rate"][data-g="3"]'); break;
      default:
        await click(page, '#lfoot [data-a="next"]');
    }
    await sleep(80);
  }
  throw new Error('lesson did not finish');
}
module.exports = { newPage, click, onboard, solveLesson, sleep, SHOTS, chromium };
