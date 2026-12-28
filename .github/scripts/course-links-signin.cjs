// Admin → Course Links after a trainer signs in with the admin password on the page (a direct visit, not from the Portal):
// the replacement addresses already saved are in their boxes and in the lessons. The page used to read them only at load,
// before the trainer had a token (a 401), so the boxes came back blank and saving them cleared every saved replacement.
// The sign-in page itself asks the Worker for nothing it can't read (no 401 before anyone signs in).
// Usage: node .github/scripts/course-links-signin.cjs http://localhost:8787/   (server.mjs with MASTER_ADMIN_PASSWORD=ci-admin)
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

const BASE = process.argv[2] || 'http://localhost:8787/';
const signIn = async (p) => {
  await p.goto(BASE);
  await p.waitForSelector('#gate-apass');
  await p.fill('#gate-apass', 'ci-admin');
  await p.click('#gate-box .go');
  await p.waitForSelector('.day-card');
};

(async () => {
  const browser = await chromium.launch();
  const page = async () => {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    await ctx.route(/canva\.com|drive\.google\.com|fonts\.(googleapis|gstatic)\.com|pages\.dev/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '' }));
    return ctx.newPage();
  };
  // a replacement address saved for one module (another module's own address, so it differs from the default)
  const a = await page();
  await signIn(a);
  const { id, link, before } = await a.evaluate(async () => {
    const ms = ALL_MODULES.filter(LINKED), m = ms[0], other = ms.find((x) => x.kind === m.kind && x.link !== m.link);
    const before = await kvGet('settings:course');
    const link = other ? other.link : m.link + '?replaced';
    await kvSet('settings:course', Object.assign({}, before || {}, { [m.id]: { link } }));
    return { id: m.id, link, before };
  });
  await a.context().close();

  const p = await page();
  const unauthorized = [];
  p.on('response', (r) => { if (r.status() === 401 && /\/api\/storage\//.test(r.url())) unauthorized.push(r.url()); });
  await signIn(p);
  assert.deepEqual(unauthorized, [], 'the sign-in page reads nothing it has no token for');
  await p.waitForFunction((x) => (state.courseLinks[x.id] || {}).link === x.link, { id, link }, { timeout: 5000 });
  assert.equal(await p.evaluate((x) => linkOf(ALL_MODULES.find((m) => m.id === x)), id), link, 'the lessons use the saved address');
  await p.click('.nav button:has-text("Admin")');
  await p.click('.eash-pill:has-text("Admin Master Control")');
  await p.click('.eash-sub-b:has-text("Course Links")');
  await p.waitForSelector(`#cl-${id}`);
  assert.equal(await p.inputValue(`#cl-${id}`), link, 'Admin → Course Links shows the saved address');
  await p.evaluate(async (b) => { await kvSet('settings:course', b || {}); }, before);
  await browser.close();
  console.log('OK: after a password sign-in, Course Links and the lessons show the addresses already saved.');
})().catch((e) => { console.error(e); process.exit(1); });
