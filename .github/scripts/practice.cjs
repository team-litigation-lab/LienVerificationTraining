// 🎯 The practice sessions and simulations (js/cs-practice.js): every sim plays end to end in the day's step with the
// right answers and scores 100, a wrong answer shows its correction, and the best score is saved to the trainee's account.
// Usage: node .github/scripts/practice.cjs http://localhost:8787/   (the site served by .github/scripts/server.mjs)
const { chromium } = require('playwright');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const BASE = process.argv[2] || 'http://localhost:8787/';
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ticket = (t) => { const p = b64u(JSON.stringify(t)); return `${p}.${b64u(crypto.createHmac('sha256', 'portal-sso:ci-portal').update(p).digest())}`; };

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(BASE + '?ticket=' + encodeURIComponent(ticket({ first: 'Pat', last: 'Practice', b: 'B100926', exp: Date.now() + 300000 })));
  await p.waitForSelector('.day-card');
  const mods = await p.evaluate(() => COURSE.days.flatMap((d) => d.modules.filter((m) => m.kind === 'practice').map((m) => ({ day: d.day, id: m.id, label: m.label }))));
  const dayNums = await p.evaluate(() => COURSE.days.map((d) => d.day));
  for (const d of dayNums) assert.ok(mods.some((m) => m.day === d && /check/.test(m.id)), `Day ${d} ends with a Knowledge Check`);
  const jobs = []; let qaN = 0, wrongId = null;   // the first Q&A run (a Knowledge Check) answers one question wrong on purpose
  for (const [n, m] of mods.entries()) {
    if (/check/.test(m.id)) {   // ✍️ the Knowledge Check: the day's last step
      await p.click('.nav button:has-text("Dashboard")'); await p.waitForSelector('.day-card'); await p.click(`#day-${m.day} .module-start-btn`); await p.waitForSelector('.obj-list');
      await p.click('.stage-bar .btn-primary'); await p.click('text=Slide Map');
      await p.evaluate((id) => { const d = dayByNum(state.dayNum); stepTo(stepsOf(d).findIndex((s) => s.type === 'module' && s.module.id === id)); }, m.id);   // straight to the module
    } else {   // 🧪 a simulation: on the Practice Lab page, not in the day's steps
      assert.equal(await p.evaluate((id) => stepsOf(dayByNum(COURSE.days.find((d) => d.modules.some((x) => x.id === id)).day)).some((s) => s.type === 'module' && s.module.id === id), m.id), false, `${m.id} is not a day step`);
      await p.click('.nav button:has-text("Practice Lab")'); await p.waitForSelector('.lab-card');
      await p.click(`.lab-card[onclick*="'${m.id}'"] .lab-open`);
      // 🧰 with a Lien Desk, the Practice Lab is the job itself: a work order done in the desk's tools, graded from the work
      if (await p.evaluate((id) => !!(window.CSJobs && HAS_DESK() && CSJobs.has(moduleById(id))), m.id)) {
        await p.waitForSelector('.jb');
        assert.equal(await p.locator('.jb .px-opt, .jb input[type=radio]').count(), 0, `${m.id}: no questions, the job is done in the desk`);
        assert.ok(await p.locator('.jb-steps li').count() >= 2, `${m.id}: the work order lists its steps`);
        assert.match(await p.textContent('.jb-ask'), /\w/, `${m.id}: the attorney's ask`);
        const go = await p.getAttribute('.jb-steps li.next button', 'onclick');
        await p.click('.jb-steps li.next button'); await p.waitForSelector('.jb-bar');   // "Do it" opens the right tool in the desk
        assert.match(go, /CSJobs\.open\('[^']+','(file|mail|drafts|sheet)'\)/);
        await p.click('.jb-bar .back-link'); await p.waitForSelector('.jb');
        await p.click('.jb-score .btn-primary');   // 📤 Submit to the attorney: a run on the record
        await p.waitForFunction((id) => (state.progress.practice[id] || {}).submitted, m.id);
        jobs.push(m.id);
        continue;
      }
    }
    await p.waitForSelector(`#px-${m.id}`);
    await p.click(`#px-${m.id} :is(.px-intro, .px-kc-intro) button.btn-primary`);
    let wrongShown = false;
    for (;;) {
      const w = await p.evaluate((id) => CSPractice.where(id), m.id);
      if (w.at >= w.n) break;
      const st = w.step, box = `#px-${m.id}`;
      if (st.t === 'choice') {
        // On the first sim, answer one question wrong on purpose: its correction shows, and the score drops below 100.
        const right = st.options.findIndex((o) => o.ok), pick = qaN === 0 && !wrongShown && st.options.length > 1 ? (right + 1) % st.options.length : right;
        await p.locator(`${box} .px-opt`).nth(pick).click();
        if (pick !== right) { wrongShown = true; assert.match(await p.textContent(`${box} .px-fb.bad`), /✗/, 'a wrong answer shows its correction'); }
      } else if (st.t === 'fields') {
        for (const [i, f] of st.fields.entries()) await p.fill(`#px-${m.id}-f${i}`, f.answer.replace(/\(your first name\)/, '(Pat)'));
        await p.click(`${box} button:has-text("Check")`);
        assert.equal(await p.locator(`${box} .px-fb.bad`).count(), 0, `${m.id}: the model answers pass their rules`);
      } else if (st.t === 'number') {
        await p.fill(`#px-${m.id}-n`, String(st.answer)); await p.click(`${box} button:has-text("Check")`);
      } else if (st.t === 'order') {
        for (const item of st.items) await p.locator(`${box} .px-opt`, { hasText: item }).first().click();
      }
      await p.click(`${box} .px-next button`);
    }
    const score = await p.evaluate((id) => CSPractice.score(id), m.id);
    assert.equal(score, qaN === 0 ? Math.round(100 * (await p.evaluate((id) => { const sim = CS_PRACTICE[COURSE.days.flatMap((d) => d.modules).find((x) => x.id === id).sim]; const w = CSPractice.steps(sim).reduce((a, s) => a + (s.st.t === 'fields' ? s.st.fields.length : s.st.t === 'order' ? s.st.items.length : 1), 0); return (w - 1) / w; }, m.id))) : 100, `${m.id}: scored`);
    assert.match(await p.textContent(`#px-${m.id} .px-done h3`), /\/100/);
    if (qaN === 0) wrongId = m.id;
    qaN++;
    await p.click(`#px-${m.id} button:has-text("Try again")`);
    assert.equal(await p.locator(`#px-${m.id} .px-step`).count(), 1, 'Try again starts over');
  }
  await p.waitForTimeout(900);   // the save is debounced
  await p.reload(); await p.waitForFunction(() => window.state && state.progress && state.progress.practice);   // (it resumes on the last step)
  const saved = await p.evaluate(() => state.progress.practice);
  assert.equal(Object.keys(saved).length, mods.length, 'every run is saved to the account');
  for (const m of mods) if (!jobs.includes(m.id) && m.id !== wrongId) assert.equal(saved[m.id].best, 100, `${m.id}: the right answers score 100`);
  console.log(`(${jobs.length} Practice Lab activities are hands-on jobs in the Lien Desk)`);
  assert.deepEqual(errors, [], 'no page errors');
  await browser.close();
  console.log('OK: every practice session plays end to end, corrects a wrong answer and saves the best score.');
})().catch((e) => { console.error(e); process.exit(1); });
