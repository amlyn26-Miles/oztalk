const T = require('./test.js');
const results = [];
function ok(name, cond, info) { console.log((cond ? 'PASS ' : 'FAIL ') + name + (info ? ' :: ' + info : '')); results.push((cond ? 'PASS ' : 'FAIL ') + name + (info ? ' :: ' + info : '')); }
(async () => {
  const browser = await T.chromium.launch();

  if (!process.env.ONLYG) {
  // A. full course, all 32 units (offline scoring engine)
  {
    const page = await T.newPage(browser, { cfg: { mic: true, offline: 'ready' } });
    await T.onboard(page);
    for (let u = 0; u < 32; u++) for (let d = 0; d < 5; d++) {
      await T.click(page, `.node[data-u="${u}"][data-d="${d}"]`);
      await T.click(page, '[data-a="startDay"]');
      await T.solveLesson(page, u % 3 === 0 ? 'wrong-first' : 'right');
      await T.click(page, '[data-a="lessonDone"]');
    }
    const st = await page.evaluate(() => ({ passed: Prog.unitsPassed(), cards: Object.keys(S.cards).length, xp: S.xp, cur: Prog.current() }));
    ok('A full course 32 units', st.passed === 32 && st.cards === 512, JSON.stringify(st));
    await page.screenshot({ path: T.SHOTS + 'A_end.png' });
    // review with forced due
    await page.evaluate(() => { Object.keys(S.cards).forEach(id => S.cards[id].due = Date.now() - 1000); Store.save(); App.tab = 'review'; App.render(); });
    await page.screenshot({ path: T.SHOTS + 'H_review.png' });
    await T.click(page, '[data-a="startReview"]');
    await page.screenshot({ path: T.SHOTS + 'H_review_q.png' });
    await T.solveLesson(page, 'right');
    await T.click(page, '[data-a="lessonDone"]');
    const due = await page.evaluate(() => Items.due().length);
    ok('H review reduces due', due === 492, 'due=' + due);
    // me page
    await T.click(page, '[data-a="tab"][data-v="me"]');
    await page.screenshot({ path: T.SHOTS + 'H_me.png', fullPage: true });
    ok('A errors', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }

  // B. no TTS, no ASR, mic permanently denied
  {
    const page = await T.newPage(browser, { cfg: { tts: false, asr: false, mic: false, grant: false, canAsk: false } });
    await T.click(page, '[data-a="ob"][data-v="1"]'); await T.click(page, '[data-a="setPurpose"][data-v="travel"]'); await T.click(page, '[data-a="ob"][data-v="2"]'); await T.click(page, '[data-a="ob"][data-v="3"]');
    await page.screenshot({ path: T.SHOTS + 'B_check.png' });
    await T.click(page, '[data-a="ob"][data-v="4"]'); await T.click(page, '[data-a="obDone"]');
    await T.click(page, '.node[data-u="0"][data-d="0"]'); await T.click(page, '[data-a="startDay"]');
    await T.click(page, '#lfoot [data-a="next"]'); // scene
    await T.click(page, '[data-a="dlgPlay"]'); await T.sleep(500);
    const sheet = await page.$('#overlay.show');
    ok('B tts-missing sheet shown', !!sheet);
    await page.screenshot({ path: T.SHOTS + 'B_tts_missing.png' });
    await T.click(page, '[data-a="openTts"]');
    const calls = await page.evaluate(() => window.__calls.filter(c => c[0] === 'openTts').length);
    ok('B open tts settings called', calls === 1);
    await page.evaluate(() => { const p = Prog.unit('u1'); p.done[0] = true; Store.save(); Lesson.quit(); });
    await T.click(page, '.node[data-u="0"][data-d="1"]'); await T.click(page, '[data-a="startDay"]');
    await T.click(page, '#lfoot [data-a="next"]'); // tip
    const mode = await page.evaluate(() => ASR.resolveMode());
    ok('B record mode when no ASR', mode === 'record', mode);
    await T.click(page, '#micBtn'); // ask mic
    await page.screenshot({ path: T.SHOTS + 'B_mic_ask.png' });
    await T.click(page, '[data-a="micAllow"]'); await T.sleep(300);
    await page.screenshot({ path: T.SHOTS + 'B_mic_denied.png' });
    const txt = await page.textContent('#overlay');
    ok('B denied -> settings sheet', txt.includes('去设置'), txt.slice(0, 40));
    await T.click(page, '[data-a="openAppSettings"]');
    await T.click(page, '[data-a="speakSkip"]');
    await T.click(page, '[data-a="noSpeak"]');
    const st = await page.evaluate(() => { const L = Lesson._dbg(); return L && L.items[L.idx].type; });
    ok('B noSpeak skips speak items', st !== 'speak', st);
    await T.solveLesson(page, 'right');
    ok('B lesson completes without mic', !!(await page.$('[data-a="lessonDone"]')));
    ok('B errors', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }

  // C. ASR available but fails with language error -> degrade to record
  {
    const page = await T.newPage(browser, { cfg: { asr: true, asrMode: 'unavailable', mic: true } });
    await T.onboard(page);
    await page.evaluate(() => { Prog.unit('u1').done[0] = true; Store.save(); App.render(); });
    await T.click(page, '.node[data-u="0"][data-d="1"]'); await T.click(page, '[data-a="startDay"]');
    await T.click(page, '#lfoot [data-a="next"]');
    await T.click(page, '#micBtn'); await T.sleep(400);
    const m = await page.evaluate(() => ASR.resolveMode());
    const recBtn = await page.$('#micBtn[data-a="recTap"]');
    ok('C degrade to record on ASR error', m === 'record' && !!recBtn, m);
    await T.click(page, '#micBtn'); await T.sleep(150); await T.click(page, '#micBtn'); await T.sleep(300);
    await page.screenshot({ path: T.SHOTS + 'C_record.png' });
    ok('C compare panel visible', await page.isVisible('#cmp'));
    ok('C errors', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }

  // D. ASR returns bad text -> low score -> fail after 2 tries; nomatch handled
  {
    const page = await T.newPage(browser, { cfg: { asr: true, asrMode: 'bad', mic: true } });
    await T.onboard(page);
    await page.evaluate(() => { Prog.unit('u1').done[0] = true; Store.save(); App.render(); });
    await T.click(page, '.node[data-u="0"][data-d="1"]'); await T.click(page, '[data-a="startDay"]');
    await T.click(page, '#lfoot [data-a="next"]');
    await T.click(page, '#micBtn'); await T.sleep(400);
    await page.screenshot({ path: T.SHOTS + 'D_try1.png' });
    const fb1 = await page.$('.feedback.show');
    await T.click(page, '#micBtn'); await T.sleep(400);
    const fb2 = await page.$('.feedback.show.no');
    ok('D low score retry then fail', !fb1 && !!fb2);
    await page.screenshot({ path: T.SHOTS + 'D_fail.png' });
    ok('D errors', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }

  // E. small screen + dark + large font, and tablet
  for (const env of [{ name: 'E_small_dark', vp: { width: 360, height: 640 }, dpr: 3, cfg: { dark: true, mic: true }, fs: 18 }, { name: 'E_tablet', vp: { width: 800, height: 1280 }, dpr: 2, cfg: { mic: true } }]) {
    const page = await T.newPage(browser, { vp: env.vp, dpr: env.dpr, cfg: env.cfg });
    await T.onboard(page);
    if (env.fs) await page.evaluate(fs => { S.settings.fs = fs; Store.save(); App.applyTheme(); App.render(); }, env.fs);
    await page.screenshot({ path: T.SHOTS + env.name + '_home.png' });
    await T.click(page, '[data-a="tab"][data-v="practice"]');
    await page.screenshot({ path: T.SHOTS + env.name + '_practice.png' });
    await T.click(page, '[data-a="go"][data-v="dialogues"]'); await T.click(page, '[data-a="go"][data-v="dialogue"][data-arg="3"]');
    await page.screenshot({ path: T.SHOTS + env.name + '_dialogue.png' });
    await T.click(page, '[data-a="back"]'); await T.click(page, '[data-a="back"]');
    await T.click(page, '[data-a="tab"][data-v="learn"]');
    await T.click(page, '.node[data-u="0"][data-d="0"]'); await T.click(page, '[data-a="startDay"]');
    for (let i = 0; i < 6; i++) { await page.evaluate(() => 0); const t = await page.evaluate(() => Lesson._dbg().items[Lesson._dbg().idx].type); if (t === 'intro') break; await T.click(page, '#lfoot [data-a="next"]').catch(async () => { await T.click(page, '.opt[data-i="0"]'); await T.click(page, '#checkBtn'); await T.click(page, '.feedback.show [data-a="next"]'); }); }
    await page.screenshot({ path: T.SHOTS + env.name + '_lesson.png' });
    // check horizontal overflow
    const ov = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1 || U.$('#view').scrollWidth > window.innerWidth + 1);
    ok(env.name + ' no horizontal overflow', !ov);
    const theme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    ok(env.name + ' theme', env.cfg.dark ? theme === 'dark' : theme === 'light', theme);
    ok(env.name + ' errors', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }

  // F. corrupted storage
  {
    const page = await T.newPage(browser, { storage: '{"broken json', cfg: {} });
    const ob = await page.$('[data-a="ob"]');
    ok('F corrupted storage -> fresh start', !!ob);
    const saved = await page.evaluate(() => localStorage.getItem('oztalk.v1.corrupt'));
    ok('F corrupt backup kept', saved === '{"broken json');
    // old partial state missing keys
    await page.context().close();
    const page2 = await T.newPage(browser, { storage: JSON.stringify({ v: 1, onboarded: true, xp: 50, settings: { rate: 1 } }), cfg: {} });
    const st = await page2.evaluate(() => ({ goal: S.goal, sfx: S.settings.sfx, cards: typeof S.cards, xp: S.xp }));
    ok('F partial state migrated', st.goal === 20 && st.sfx === true && st.cards === 'object' && st.xp === 50, JSON.stringify(st));
    ok('F errors', page2._errors.length === 0, page2._errors.join(' | '));
    await page2.context().close();
  }

  }
  // G. back button behaviour + practice modules + persistence across reload
  {
    const page = await T.newPage(browser, { cfg: { mic: true } });
    await T.onboard(page);
    const back = () => page.evaluate(() => App.onBack());
    await T.click(page, '[data-a="tab"][data-v="practice"]');
    await T.click(page, '[data-a="go"][data-v="words"]');
    await T.click(page, '[data-a="go"][data-v="wordGroup"][data-arg="x:1"]');
    await page.screenshot({ path: T.SHOTS + 'G_group.png' });
    let r = await back(); let pg = await page.evaluate(() => App.stack.length);
    ok('G back pops page', r === true && pg === 1);
    await back(); r = await back();
    ok('G back from practice -> learn', r === true && (await page.evaluate(() => App.tab)) === 'learn');
    r = await back();
    ok('G back on home exits (false)', r === false);
    // learn a word group
    await T.click(page, '[data-a="tab"][data-v="practice"]'); await T.click(page, '[data-a="go"][data-v="words"]');
    await T.click(page, '[data-a="go"][data-v="wordGroup"][data-arg="x:1"]');
    await T.click(page, '[data-a="learnGroup"]');
    await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
    let n = await page.evaluate(() => Object.keys(S.cards).filter(k => k.startsWith('x:food')).length);
    ok('G learn word group adds 8 cards', n === 8, n);
    // lesson back -> quit confirm
    await T.click(page, '[data-a="learnGroup"]');
    await T.click(page, '#lfoot [data-a="next"]'); await T.click(page, '#lfoot [data-a="next"]');
    r = await back();
    ok('G back in lesson shows confirm', r === true && !!(await page.$('#overlay.show'))); await T.sleep(400);
    await T.click(page, '[data-a="lessonQuit"]');
    ok('G quit lesson returns to page', (await page.evaluate(() => App.mode)) === 'main');
    // phrases segs
    await T.click(page, '[data-a="back"]'); await T.click(page, '[data-a="back"]');
    await T.click(page, '[data-a="go"][data-v="phrases"]');
    for (const s of ['c', 't', 's']) { await T.click(page, `[data-a="phSeg"][data-v="${s}"]`); await page.screenshot({ path: T.SHOTS + 'G_phrases_' + s + '.png' }); }
    await T.click(page, '[data-a="learnGroup"]'); await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
    await T.click(page, '[data-a="back"]');
    // scenarios
    await T.click(page, '[data-a="go"][data-v="scenarios"]'); await T.click(page, '[data-a="startScenario"][data-u="6"]');
    await T.solveLesson(page, 'wrong-first'); await T.click(page, '[data-a="lessonDone"]');
    ok('G scenario best score saved', (await page.evaluate(() => S.unit.u7.sc)) > 0);
    await T.click(page, '[data-a="back"]');
    // dialogue play all + hide + roleplay + shadow
    await T.click(page, '[data-a="go"][data-v="dialogues"]'); await T.click(page, '[data-a="go"][data-v="dialogue"][data-arg="2"]');
    await T.click(page, '[data-a="dlgHide"]'); await T.click(page, '[data-a="dlgPlay"]'); await T.sleep(600);
    await page.screenshot({ path: T.SHOTS + 'G_dialogue_play.png' });
    const spoken = await page.evaluate(() => window.__calls.filter(c => c[0] === 'speak').length);
    ok('G dialogue playing', spoken > 2, spoken);
    await T.click(page, '[data-a="rolePlay"]'); await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
    await T.click(page, '[data-a="shadowDlg"]'); await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
    await T.click(page, '[data-a="back"]'); await T.click(page, '[data-a="back"]');
    // pron, methods, grammar
    await T.click(page, '[data-a="go"][data-v="pron"]'); await T.click(page, '[data-a="go"][data-v="pronDetail"][data-arg="3"]');
    await page.screenshot({ path: T.SHOTS + 'G_pron.png' });
    await T.click(page, '[data-a="startPron"]'); await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
    await T.click(page, '[data-a="back"]'); await T.click(page, '[data-a="back"]');
    await T.click(page, '[data-a="go"][data-v="methods"]'); await page.screenshot({ path: T.SHOTS + 'G_methods.png' }); await T.click(page, '[data-a="back"]');
    await T.click(page, '[data-a="go"][data-v="grammar"]'); await page.screenshot({ path: T.SHOTS + 'G_grammar.png' }); await T.click(page, '[data-a="back"]');
    // settings
    await T.click(page, '[data-a="tab"][data-v="me"]');
    await T.click(page, '[data-a="set"][data-k="theme"][data-v="dark"]');
    ok('G theme dark set', (await page.evaluate(() => document.documentElement.getAttribute('data-theme'))) === 'dark');
    await page.screenshot({ path: T.SHOTS + 'G_me_dark.png' });
    ok('G no self-rating setting', !(await page.$('[data-a="set"][data-k="speak"]')) && !(await page.$('[data-a="selfRate"]')));
    // skip test on locked unit
    await T.click(page, '[data-a="tab"][data-v="learn"]');
    await T.click(page, '.node[data-u="4"][data-d="0"]');
    await T.click(page, '[data-a="skipTest"]'); await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
    const cur = await page.evaluate(() => Prog.current());
    ok('G skip test unlocks unit 5', cur.u === 4 && cur.d === 0, JSON.stringify(cur));
    await page.screenshot({ path: T.SHOTS + 'G_after_skip.png' });
    // reload persistence
    const xp = await page.evaluate(() => S.xp);
    await page.reload(); await T.sleep(300);
    ok('G persist after reload', (await page.evaluate(() => S.xp)) === xp && (await page.evaluate(() => S.onboarded)));
    // reset
    await T.click(page, '[data-a="tab"][data-v="me"]'); await T.click(page, '[data-a="resetAsk"]'); await T.click(page, '[data-a="resetDo"]');
    ok('G reset', (await page.evaluate(() => S.xp === 0 && !S.onboarded)));
    ok('G errors', page._errors.length === 0, page._errors.join(' | '));
    await page.context().close();
  }

  // I. browser mode without native at all
  {
    const page = await T.newPage(browser, { native: false });
    await T.onboard(page);
    await T.click(page, '.node[data-u="0"][data-d="0"]'); await T.click(page, '[data-a="startDay"]');
    await T.solveLesson(page, 'right'); await T.click(page, '[data-a="lessonDone"]');
    ok('I no-native lesson ok', (await page.evaluate(() => S.unit.u1.done[0])));
    ok('I errors', page._errors.filter(e => !/speechSynthesis|AudioContext/.test(e)).length === 0, page._errors.join(' | '));
    await page.context().close();
  }
  console.log(results.join('\n'));
  await browser.close();
})().catch(e => { console.log(results.join('\n')); console.error('FAIL', e); process.exit(1); });
