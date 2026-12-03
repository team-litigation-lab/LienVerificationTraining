// 🏅 Scorecards picks up every new trainee and every new batch by itself: each approved trainee once, in their batch,
// while the page is open, whatever else is in the store. The trainer's 🏅 Scorecards is the standard LSH Scorecard
// (js/lsh-scorecard.js, set up by js/cs-scorecard-setup.js): it lists every trainee:<id> record and reads their grades.
// Nothing is registered by hand: a trainee the LSH Training Portal signs in gets an approved trainee:<id> record
// (worker.js /api/auth/portal), and from then on they must be on the Scorecard. Checked, as a trainer:
//   1. trainees in an existing batch and in a brand-new batch (its Batch ID typed "b 11-28-26", and day-first B281126)
//      are each listed once, under B112826, and the batch picker offers B112826 once;
//   2. a trainee not yet approved, a rejected one and an archived one are not listed;
//   3. with the page open, a trainee who signs in from the Portal for the first time is listed on the next background
//      read (LSHScorecard.reload(), what the page does once a minute), and so is the practice score they then earn,
//      with no ↻ Refresh; their own 🏅 Scorecard shows the same score;
//   4. a key the store lists with no record behind it (KV's list runs behind a delete) never stops the page from
//      taking in a new trainee, on a background read or a first one.
// Usage: node .github/scripts/scorecard-new-trainees.cjs http://localhost:8787/
//   (server.mjs with MASTER_ADMIN_PASSWORD=ci-admin and PORTAL_SSO_SECRET=ci-portal)
const { chromium } = require('playwright');
const crypto = require('node:crypto');

const BASE = process.argv[2] || 'http://localhost:8787/';
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ticket = (t) => { const p = b64u(JSON.stringify(t)); return `${p}.${b64u(crypto.createHmac('sha256', 'portal-sso:ci-portal').update(p).digest())}`; };
const failures = []; const fail = (m) => failures.push(m);
const OLD = 'B092526', NEW = 'b 11-28-26', SHOW = 'B112826';
const T = (id, name, batch, extra) => Object.assign({ id, name, firstName: name.split(' ')[0], lastName: name.split(' ')[1], batch, registeredAt: new Date().toISOString(), approved: true, dayProgress: {} }, extra || {});

(async () => {
  const browser = await chromium.launch();
  const ctx = async () => { const c = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    await c.route(/canva\.com|drive\.google\.com|fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'stub' }));
    const p = await c.newPage(); p.on('pageerror', (e) => fail(`page error: ${e.message}`)); return p; };

  // the trainer signs in with the admin password
  const a = await ctx();
  await a.goto(BASE);
  await a.waitForSelector('#gate-apass');
  await a.fill('#gate-apass', 'ci-admin');
  await a.click('#gate-box .go');
  await a.waitForSelector('.day-card');
  const prac = await a.evaluate(() => { const d = LN_COURSE.days.find((x) => x.modules.some((m) => m.kind === 'practice')); return { day: d.day, id: d.modules.find((m) => m.kind === 'practice').id }; });
  const seed = [
    T('ana-old--b092526', 'Ana Old', OLD), T('bo-old--b092526', 'Bo Old', OLD),
    T('cal-new--b112826', 'Cal New', 'B281126'), T('dia-new--b112826', 'Dia New', NEW),
    T('eli-wait--b112826', 'Eli Wait', NEW, { approved: false }), T('fay-no--b112826', 'Fay No', NEW, { approved: false, rejected: true }),
    T('gus-gone--b112826', 'Gus Gone', NEW, { archived: true })
  ];
  await a.evaluate(async ({ seed, prac }) => {
    for (const r of seed) await kvSet('trainee:' + r.id, r);
    await kvSet('progress:ana-old--b092526', { practice: { [prac.id]: { best: 95, last: 95, runs: 1 } } });
  }, { seed, prac });
  const shown = () => a.evaluate(() => LSHScorecard.rows().map((r) => ({ id: r.id, name: r.name, batch: r.batch })));
  const want = (s, name, batch, L) => { const m = s.filter((r) => r.name === name);
    if (m.length !== 1) return fail(`${L}: ${name} should be listed once on 🏅 Scorecards: ${m.length} time(s)`);
    if (batch && m[0].batch !== batch) fail(`${L}: ${name} should be under batch ${batch}: "${m[0].batch}"`); };

  // 1–2. the first read, as the trainer opens 🏅 Scorecards from the top bar
  await a.click('.nav button:has-text("Scorecards")');
  await a.waitForSelector('.lsc-admin #lsc-scores', { timeout: 30000 }).catch(() => fail('🏅 Scorecards never drew its scores'));
  let s = await shown();
  want(s, 'Ana Old', OLD, 'first read'); want(s, 'Bo Old', OLD, 'first read'); want(s, 'Cal New', SHOW, 'first read'); want(s, 'Dia New', SHOW, 'first read');
  ['Eli Wait', 'Fay No', 'Gus Gone'].forEach((n) => { if (s.some((r) => r.name === n)) fail(`${n} (not approved, rejected or archived) should not be on 🏅 Scorecards`); });
  const picker = await a.$$eval('.lsc-pick select >> nth=0', (els) => [...els[0].options].map((o) => o.value)).catch(() => []);
  if (picker.filter((v) => v === SHOW).length !== 1) fail(`the batch picker should offer ${SHOW} once (its spellings are one batch): ${JSON.stringify(picker)}`);
  if (!/95%/.test(await a.textContent('#lsc-scores'))) fail("Ana Old's practice score (95) should be on 🏅 Scores");
  await a.selectOption('.lsc-pick select >> nth=0', SHOW);
  if ((await a.locator('#lsc-scores tbody tr').count()) !== 2) fail(`batch ${SHOW} should show its 2 approved trainees`);
  await a.selectOption('.lsc-pick select >> nth=0', '');

  // 3. with the page open: a new trainee signs in from the Portal for the first time, then earns a practice score
  const t = await ctx();
  await t.goto(BASE + '?ticket=' + encodeURIComponent(ticket({ first: 'Hal', last: 'Late', b: NEW, exp: Date.now() + 5 * 60 * 1000 })));
  await t.waitForSelector('.day-card');
  await t.waitForTimeout(600);   // the trainee record's save is debounced
  await a.evaluate(() => LSHScorecard.reload());
  s = await shown(); want(s, 'Hal Late', SHOW, 'a trainee who signed in with the page open');
  if (!(await a.locator('#lsc-scores td.lsc-name', { hasText: 'Hal Late' }).count())) fail('Hal Late should be drawn on 🏅 Scores with no ↻ Refresh');
  await t.evaluate(async (prac) => { state.progress.practice = Object.assign({}, state.progress.practice, { [prac.id]: { best: 88, last: 88, runs: 1 } }); await kvSet('progress:' + state.traineeId, state.progress); }, prac);
  await a.evaluate(() => LSHScorecard.reload());
  const cell = await a.evaluate((n) => { const hs = [...document.querySelectorAll('#lsc-scores thead tr.lsc-head th')].map((x) => x.textContent.trim()), i = hs.indexOf(`Day ${n} %`);
    const tr = [...document.querySelectorAll('#lsc-scores tbody tr')].find((x) => /Hal Late/.test(x.cells[0].textContent)); return tr && i >= 0 ? tr.cells[i].textContent.trim() : null; }, prac.day);
  if (cell !== '88%') fail(`Hal Late's practice score should reach their Day ${prac.day} cell without a ↻ Refresh: "${cell}"`);
  // 💬 📐 📚 Case Management's card features (the standard): the trainer's feedback on a graded piece (scfb:<id>: theirs to read,
  // never to write), the rubric profile, each day's progress line
  const halId = await t.evaluate(() => state.traineeId);
  await a.evaluate((id) => LSHScorecard.pick(id), halId);
  await a.waitForSelector('.lsc-admin .lsc-card .lsc-fb textarea', { state: 'attached', timeout: 10000 }).catch(() => fail("💬 a trainee's card should have a feedback box under each graded piece"));
  const card = await a.evaluate(() => ({ rub: [...document.querySelectorAll('.lsc-admin .lsc-card .lsc-rubric tbody tr')].map((x) => x.innerText.replace(/\s+/g, ' ').trim()),
    lines: [...document.querySelectorAll('.lsc-admin .lsc-card .lsc-dayline')].map((x) => x.innerText) }));
  if (card.rub.length !== 4 || !card.rub.some((x) => /\d+%/.test(x))) fail(`📐 the card should show the rubric profile, its four dimensions with an average: ${JSON.stringify(card.rub)}`);
  if (!card.lines.some((x) => /Steps \d+ \/ \d+/.test(x) && /graded piece/.test(x))) fail(`📚 each day should show its steps and its graded pieces done: ${JSON.stringify(card.lines)}`);
  await a.evaluate(() => document.querySelectorAll('.lsc-admin .lsc-card details.lsc-parts-d').forEach((d) => { d.open = true; }));
  const fbBox = a.locator('.lsc-admin .lsc-card details[open] .lsc-fb').filter({ has: a.locator('textarea') }).first();   // (in a day that is open: a day with nothing graded starts folded)
  await fbBox.locator('textarea').fill('Great start: keep the notes tight.');
  await fbBox.locator('button').click();
  await a.waitForFunction(() => [...document.querySelectorAll('.lsc-admin .lsc-card .lsc-fb-st')].some((x) => /Saved/.test(x.textContent)), null, { timeout: 10000 }).catch(() => fail('💬 Save feedback never said Saved'));
  // a trainee can't write their own feedback record
  const forged = await t.evaluate(async (id) => { try{ await api('/api/storage/set', { key: 'scfb:' + id, value: JSON.stringify({ pieces: { x: { text: 'forged' } } }) }); return 'written'; }catch(e){ return 'refused'; } }, halId);
  if (forged !== 'refused') fail('💬 a trainee must not be able to write their own scfb:<id>');
  const kept = await a.evaluate(async (id) => { const v = ((await api('/api/storage/get-many', { keys: ['scfb:' + id] })) || {}).values || {}; return v['scfb:' + id] || ''; }, halId);
  if (!/keep the notes tight/.test(kept) || /forged/.test(kept)) fail(`💬 scfb:<id> should hold the trainer's feedback, untouched: ${kept}`);
  // and their own 🏅 Scorecard
  await t.click('.nav button:has-text("Scorecard")');
  await t.waitForSelector('.lsc-mine #lsc-scores', { timeout: 10000 }).catch(() => fail("the trainee's 🏅 Scorecard never drew"));
  if (!/88%/.test((await t.textContent('.lsc-mine').catch(() => '')) || '')) fail("the trainee's 🏅 Scorecard should show the 88 they earned");
  if (!/Hal Late/.test((await t.textContent('.lsc-mine .lsc-hero').catch(() => '')) || '')) fail("the trainee's 🏅 Scorecard should name them");
  await t.waitForFunction(() => /keep the notes tight/.test((document.querySelector('.lsc-mine .lsc-fb-read') || {}).textContent || ''), null, { timeout: 10000 }).catch(() => {});
  const mineFb = await t.evaluate(() => ({ fb: (document.querySelector('.lsc-mine .lsc-fb-read') || {}).textContent || '', box: !!document.querySelector('.lsc-mine .lsc-fb textarea'), rub: !!document.querySelector('.lsc-mine .lsc-rubric') }));
  if (!/From your trainer/.test(mineFb.fb) || !/keep the notes tight/.test(mineFb.fb)) fail(`💬 the trainee should read their trainer's feedback under the piece: ${JSON.stringify(mineFb)}`);
  if (mineFb.box) fail('💬 a trainee should have no feedback box to write in');
  if (!mineFb.rub) fail("📐 the trainee's own card should show their rubric profile");

  // 4. the store lists a key with no record behind it (KV's list lags a delete): a new trainee is still taken in
  await a.evaluate(async () => {
    const l = CSScoreSource.list;
    CSScoreSource.list = async (p) => { const k = await l(p); return p === 'trainee:' ? k.concat(['trainee:gone-merged--b112826']) : k; };
    await kvSet('trainee:ivy-next--b112826', { id: 'ivy-next--b112826', name: 'Ivy Next', firstName: 'Ivy', lastName: 'Next', batch: 'B112826', registeredAt: new Date().toISOString(), approved: true });
  });
  await a.evaluate(() => LSHScorecard.reload());   // one background read, awaited: no second chance
  s = await shown(); want(s, 'Ivy Next', SHOW, 'a background read with a listed key that has no record');
  if (s.some((r) => /gone-merged/.test(r.id))) fail('a listed key with no record should not become a row');
  await a.evaluate(() => LSHScorecard.refresh());
  await a.waitForFunction(() => LSHScorecard.rows().some((r) => r.name === 'Ivy Next'), null, { timeout: 30000 }).catch(() => {});
  s = await shown(); want(s, 'Ivy Next', SHOW, 'a first read with a listed key that has no record'); want(s, 'Ana Old', OLD, 'a first read with a listed key that has no record');

  // the trainer's other tools still open: Admin's trainee list and one trainee's panel, with the standard card
  await a.click('.nav button:has-text("Admin")'); await a.click('.eash-pill:has-text("Admin Master Control")'); 
  await a.waitForFunction((n) => [...document.querySelectorAll('#ad-file-pick option')].some((o) => o.textContent.includes(n)), 'Ana Old'); await a.selectOption('#ad-file-pick', { label: (await a.$$eval('#ad-file-pick option', (os, n) => os.map((o) => o.textContent).find((t) => t.includes(n)), 'Ana Old')) }); await a.click('.ad-files button:has-text("Open")');
  await a.waitForSelector('#overlay .lsc-card').catch(() => fail("▸ Open's 🏅 Scorecard tab should show the trainee's card"));
  await a.click('#overlay .ad-tabs button:has-text("Answers")');
  await a.click('#overlay .ad-tabs button:has-text("Access")');
  if (!(await a.locator('#overlay button:has-text("Remove access")').count())) fail('▸ Open → 🔑 Access should still offer Remove access');

  await browser.close();
  if (failures.length) { console.log(failures.length + ' problem(s):'); failures.forEach((f, i) => console.log(`${i + 1}. ${f}`)); process.exit(1); }
  console.log(`OK: 🏅 Scorecards took in every new trainee by itself: an existing batch and a new one (typed "${NEW}" and B281126, shown ${SHOW}, in the picker once), nobody unapproved, rejected or archived, a trainee who signed in with the page open and the score they then earned, and the rest of the store past a listed key with no record.`);
})().catch((e) => { console.error(e); process.exit(1); });
