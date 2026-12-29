// 🛡 No copying for a trainee (js/lsh-no-copy.js, told who is signed in by js/lsh-no-copy-wire.js), against
// .github/scripts/server.mjs started with MASTER_ADMIN_PASSWORD=ci-admin and PORTAL_SSO_SECRET=ci-portal:
// a trainee from the Portal gets a watermark with their name over the page; copying and right-click on lesson text and
// on a slide are stopped and printing is blank, while an e-mail they write in the Lien Desk still takes typing, copy and
// paste; Log out lifts it. The admin password opens the course with no watermark, and a trainer can copy.
// Usage: node .github/scripts/no-copy.cjs http://localhost:8787/
const { chromium } = require('playwright');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');

const BASE = process.argv[2] || 'http://localhost:8787/';
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ticket = (t) => { const p = b64u(JSON.stringify(t)); return `${p}.${b64u(crypto.createHmac('sha256', 'portal-sso:ci-portal').update(p).digest())}`; };

const mark = (p) => p.evaluate(() => { const m = document.getElementById('lsh-no-copy-mark'); return m ? decodeURIComponent(getComputedStyle(m).backgroundImage) : ''; });
// was the event's default (the copy, the menu) stopped?
const stopped = (p, sel, type) => p.evaluate(([sel, type]) => {
  const el = document.querySelector(sel); if (!el) throw new Error('no ' + sel);
  const e = type === 'contextmenu' ? new MouseEvent(type, { bubbles: true, cancelable: true }) : new ClipboardEvent(type, { bubbles: true, cancelable: true });
  el.dispatchEvent(e); return e.defaultPrevented;
}, [sel, type]);

// 🗂 the Lien Desk's Case File: is a document's ⬇ Download / Print button there to use? (a course document stays in the
// course: a trainee has none; a trainer does)
const deskPrint = async (p) => {
  await p.evaluate(() => { goto('desk'); LNDesk.tab('file'); });
  await p.waitForSelector('.ld-doc', { state: 'attached' });
  return p.evaluate(() => { const b = [...document.querySelectorAll('.ld-view-bar button')].find((x) => /Download \/ Print/.test(x.textContent)); return !!b && getComputedStyle(b).display !== 'none'; });
};

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const context = async () => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(BASE).origin });
    await ctx.route(/canva\.com|drive\.google\.com|fonts\.(googleapis|gstatic)\.com|cm-training-activity\.pages\.dev/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '' }));
    return ctx;
  };
  const watch = (p) => p.on('pageerror', (e) => errors.push(e.message));

  // A trainee from the Portal.
  const tctx = await context();
  const p = await tctx.newPage(); watch(p);
  await p.goto(BASE + '?ticket=' + encodeURIComponent(ticket({ first: 'Grace', last: 'Hopper', b: 'B200926', exp: Date.now() + 5 * 60 * 1000 })));
  await p.waitForSelector('.day-card');
  assert.match(await mark(p), /Grace Hopper/, 'the watermark carries the trainee\'s name');
  assert.equal(await p.evaluate(() => getComputedStyle(document.getElementById('lsh-no-copy-mark')).pointerEvents), 'none', 'the watermark lets clicks through');
  assert.ok(await stopped(p, '.dash-top h1', 'copy'), 'copying lesson text is stopped for a trainee');
  assert.ok(await stopped(p, '.day-card', 'contextmenu'), 'right-click on lesson text is stopped for a trainee');
  await p.emulateMedia({ media: 'print' });
  assert.equal(await p.evaluate(() => getComputedStyle(document.getElementById('app')).display), 'none', 'a printed page is blank for a trainee');
  await p.emulateMedia({ media: 'screen' });
  // 🖨 a trainee's own scorecard (🏅 My Scorecard) prints: its Print button calls lshNoCopy.printOwn (watermark and all);
  // printing anything else stays blank, and is blank again once that print is over
  await p.waitForFunction(() => window.LSHScorecard && /🖨 Print/.test(LSHScorecard.mineHtml()), null, { timeout: 15000 }).catch(() => {});
  await p.emulateMedia({ media: 'print' });
  const own = await p.evaluate(() => {
    const host = document.getElementById('app'), box = document.createElement('div');
    box.innerHTML = window.LSHScorecard ? LSHScorecard.mineHtml() : ''; host.appendChild(box);
    const btn = [...box.querySelectorAll('button')].find((b) => /Print/.test(b.textContent));
    const out = { btn: !!btn }, print0 = window.print;
    window.print = () => { const m = document.getElementById('lsh-no-copy-mark'); out.shown = getComputedStyle(host).display; out.mark = m ? getComputedStyle(m).display : 'none'; };
    if (btn) btn.click();
    window.print = print0; window.dispatchEvent(new Event('afterprint'));
    out.after = getComputedStyle(host).display; box.remove();
    return out;
  });
  await p.emulateMedia({ media: 'screen' });
  assert.ok(own.btn, "a trainee's My Scorecard has a 🖨 Print button");
  assert.notEqual(own.shown || 'none', 'none', 'a trainee printing their own scorecard gets it on paper');
  assert.notEqual(own.mark, 'none', "a trainee's printed scorecard carries the watermark");
  assert.equal(own.after, 'none', 'after printing their scorecard, a printed page is blank again for a trainee');
  // the README says what the 🖨 Print above does (a trainee's own scorecard prints; it doesn't print blank)
  assert.doesNotMatch(require('node:fs').readFileSync(require('node:path').join(__dirname, '../../README.md'), 'utf8'), /(scorecard|My Performance)[^.;]{0,40}prints (a )?blank/i, "README.md still says a trainee's own scorecard prints blank");
  // The day still works (clicks go through the watermark), and a slide image can't be saved from its menu or dragged out.
  await p.click('#day-1 .module-start-btn');
  await p.waitForSelector('.obj-list li');
  await p.click('.stage-bar .btn-primary');
  await p.waitForSelector('.stage');
  const slide = await p.evaluate(() => { const d = dayByNum(state.dayNum), st = stepsOf(d); for (let i = 0; i < st.length; i++) { stepTo(i); if (document.querySelector('#app img[src*="/decks/"]')) return true; } return false; });
  if (slide) {
    assert.ok(await stopped(p, '#app img[src*="/decks/"]', 'contextmenu'), 'right-click on a slide is stopped for a trainee');
    assert.ok(await p.evaluate(() => { const e = new DragEvent('dragstart', { bubbles: true, cancelable: true }); document.querySelector('#app img[src*="/decks/"]').dispatchEvent(e); return e.defaultPrevented; }), 'a slide can\'t be dragged out');
  }

  // An e-mail in the Lien Desk: typing, copy and paste still work in what the trainee writes.
  await p.evaluate(() => { goto('desk'); LNDesk.tab('mail'); LNDesk.compose({}); });
  await p.waitForSelector('#ldBody');
  assert.ok(!(await stopped(p, '#ldBody', 'copy')), 'copying inside an e-mail is allowed');
  assert.ok(!(await stopped(p, '#ldBody', 'contextmenu')), 'right-click inside an e-mail is allowed (spell check, paste)');
  await p.click('#ldBody');
  await p.keyboard.type('Lien first. ');
  await p.keyboard.press('Control+A');
  await p.keyboard.press('Control+C');
  await p.keyboard.press('End');
  await p.keyboard.press('Control+V');
  assert.equal(await p.inputValue('#ldBody'), 'Lien first. Lien first. ', 'an e-mail takes typing, copy and paste');

  // 🗂 a Lien Desk document has no ⬇ Download / Print for a trainee, and LNDesk.print() doesn't print it (no blank page)
  assert.equal(await deskPrint(p), false, 'a trainee sees no Download / Print on a Lien Desk document');
  assert.equal(await p.evaluate(() => { const w = document.querySelector('.ld-doc').contentWindow, p0 = w.print; let called = false;
    w.print = () => { called = true; }; LNDesk.print(); w.print = p0; return called; }), false, "LNDesk.print() doesn't print a course document for a trainee");

  // Log out lifts it.
  await p.evaluate(() => logout());
  await p.waitForFunction(() => window.state && state.view === 'login');
  assert.equal(await mark(p), '', 'signed out: no watermark');
  assert.ok(!(await stopped(p, 'body', 'copy')), 'signed out: copying is not stopped');
  await tctx.close();

  // A trainer (the admin password): no watermark, copying and right-click work.
  const actx = await context();
  const a = await actx.newPage(); watch(a);
  await a.goto(BASE);
  await a.waitForSelector('#gate-apass');
  await a.fill('#gate-apass', 'ci-admin');
  await a.click('#gate-box .go');
  await a.waitForSelector('.day-card');
  assert.equal(await mark(a), '', 'a trainer has no watermark');
  assert.ok(!(await stopped(a, '.dash-top h1', 'copy')), 'a trainer can copy lesson text');
  assert.ok(!(await stopped(a, '.day-card', 'contextmenu')), 'a trainer can right-click');
  await a.click('.nav button:has-text("Admin")');
  await a.waitForFunction(() => state.view === 'admin');
  assert.equal(await mark(a), '', 'a trainer in Admin has no watermark');
  assert.equal(await deskPrint(a), true, 'a trainer sees Download / Print on a Lien Desk document');
  await actx.close();

  await browser.close();
  assert.deepEqual(errors, [], 'no page errors');
  console.log(`✅ no-copy: a trainee gets the watermark with their name and can't copy, right-click or print lesson text${slide ? ' or save a slide' : ''}; their e-mails still take typing, copy and paste; a trainer is unrestricted`);
})().catch((e) => { console.error('❌', e.message); process.exit(1); });
