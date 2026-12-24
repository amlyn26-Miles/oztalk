// run24 · 题库里不能有“题干和选项都没有英语”的题（每道题都要练到英语）
const T = require('./test.js');
(async () => { const b = await T.chromium.launch(); const page = await T.newPage(b, { cfg: { mic: true, offline: 'ready', offMode: 'echo' } }); await T.onboard(page);
 const r = await page.evaluate(() => { const lat = s => /[A-Za-z]{2,}/.test(String(s)); const out = []; const seen = new Set();
  function walk(o, path) { if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
   if (Array.isArray(o)) { if (o.length >= 3 && typeof o[0] === 'string' && Array.isArray(o[1]) && typeof o[2] === 'number' && o[1].every(x => typeof x === 'string')) { if (!o[1].some(lat) && !lat(o[0])) out.push(path + ' ' + o[0]); }
    o.forEach((x, i) => walk(x, path + '[' + i + ']')); return; }
   if (Array.isArray(o.opts) && o.opts.every(x => typeof x === 'string')) { const q = [o.ctx, o.q, o.say, o.prompt, o.en].join(' '); if (!o.opts.some(lat) && !lat(q)) out.push(path + ' ' + q); }
   Object.keys(o).forEach(k => walk(o[k], path + '.' + k)); }
  walk(window.LIB, 'LIB'); walk(window.UNITS, 'UNITS'); return out; });
 // 每个单元的情景测验真正出题时也检查一遍
 const ex = await page.evaluate(() => { const bad = []; UNITS.forEach((u, i) => { try { Lesson.build.day(i, 4).exercises.forEach(e => { if (e.opts && !e.opts.some(x => /[A-Za-z]{2,}/.test(x)) && !/[A-Za-z]{2,}/.test([e.q, e.prompt, e.ctx, e.en].join(' '))) bad.push(u.id + ' ' + (e.q || e.ctx)); }); } catch (err) {} }); return bad; });
 const ok = !r.length && !ex.length; console.log(ok ? 'PASS no Chinese-only questions' : 'FAIL ' + r.concat(ex).slice(0, 10).join(' | '));
 await b.close(); console.log(ok ? 'ALL PASS' : 'FAILS 1'); process.exit(ok ? 0 : 1); })();
