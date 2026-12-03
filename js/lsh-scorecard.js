/* ============================================================
   🏅 LSH SCORECARD: THE STANDARD SCORECARD OF EVERY LINEAR LSH COURSE (all but Foundational Training)
   The same file in every course repo: change it in one, copy it to all. A course plugs in what it grades with one
   call, LSHScorecard.setup({...}) in its own js/<course>-scorecard-setup.js; everything else is here:

   📥 EVERY TRAINEE, BY THEMSELVES. A trainee the LSH Training Portal signs in gets an approved trainee:<id> record
      (the course's Worker); from then on they are on the Scorecard with nothing done by hand:
      · every trainee:<id> record is read (the store's list, then 100 at a time), and each one's other records (setup keys);
      · approved, not rejected, not archived, not merged into another account (merged:<id>), each counted once;
      · a key the list names with no record behind it (KV's list runs up to a minute behind a delete, a merged account
        removed) is left out, never taken for a failed read, so the trainee who registered meanwhile is still taken in;
        a read is failed only when a whole 100-key request went unanswered, and then the rows shown stay;
      · while the trainer's page is open it is read again once a minute, and redrawn only when something changed, so a
        new trainee, a new batch or a new score shows by itself (↻ Refresh reads at once).
   🏷 ONE BATCH PER DATE. Batch IDs are B + the date the batch started (MMDDYY): b 11-28-26, B112826, B281126 (day-first)
      and B11282026 are one batch, shown as B112826; a code that isn't a date is shown as typed.
   🏅 THE TRAINER'S PAGE (Admin → 🏅 Scorecards): a navy hero (the course, the batch picker, the count of trainees and
      passing, ⬇ Download, ↻ Refresh), 🏅 Scores (a row per trainee: each day's score, the Overall and the Result, sorted
      best first), then one trainee's card (the row picked, or the hero's picker): their days, each with its score,
      result and remark, and every graded piece under it with why it scored what it did.
   🙋 THE TRAINEE'S PAGE (🏅 My Scorecard): the pass mark, their Overall and Result, their row and their card.

   setup({
     course: "Lien Verification Training",        the hero's title line
     pass: 80,                                    the pass mark (a day's and the Overall's)
     days: () => [{n: 1, title: "…"}, …],          the course's days, in order
     keys: id => ["progress:" + id],              the other records of a trainee to read (with trainee:<id>)
     compute: (rec, extra) => ({                   rec: trainee:<id>; extra: {key: value} of keys(id)
       days: [{n, score, result, remark, pieces: [{name, sub, score, why: [], great: [], wrong: [], better: []}]}],
       overall, result                            score: 0–100 or null; result: "Passed", "Needs work", "In progress",
     }),                                          "Not started" (a day) or the course's own word for the whole
     list: prefix => keys,  getMany: keys => values (null where nothing; a failed 100-key request: null for each),
     me: () => ({rec, extra}) or a Promise of it (the signed-in trainee's own records), for 🏅 My Scorecard
     redraw: () => …                              redraws the page (the course's render())
     (optional) set: (key, obj) => Promise         saves a record (the trainer's feedback); else sharedSet, else api()
     (optional) dims: [{id, icon, label}]          the rubric's dimensions (default: the Case Management rubric's four)
     (optional) dimsOf: piece => ["pc", …]         a piece's dimensions (default: piece.dims, else read from its name)
     (optional) show: v => "4.5", unit: "1–5", passText: "3.5 / 5"   how a 0–100 score is shown, its column label and the
                                                  pass mark as shown (default: a percentage, "%" and "<pass>%")
   })
   A day may also carry `progress` (a line such as "📚 Slides 12 / 30") and a piece `dims`. And, as Case Management's Scorecard has them (the standard every course follows):
   💬 TRAINER FEEDBACK on each graded piece: a trainer writes it under the piece on the trainee's card (Save); it is kept
      in scfb:<id> ({pieces: {"<day>|<piece>": {text, at}}}: a trainer writes it, the trainee only reads it: each course's
      Worker lets a trainee read their own scfb:<id> and refuses their write) and the trainee reads it on 🏅 My Scorecard.
   📐 RUBRIC PROFILE on every card: each dimension's average over the graded pieces that feed it.
   📚 THE DAY'S PROGRESS on every card: the day's own progress line (a day's `progress`, e.g. "📚 Slides 12 / 30") and how
      many of its graded pieces are done.
   ============================================================ */
(function(){
"use strict";
if(typeof window === "undefined" || window.LSHScorecard) return;
const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[c]);
const fin = v => typeof v === "number" && isFinite(v);
const pct = v => !fin(v) ? "—" : C && C.show ? C.show(v) : Math.max(0, Math.min(100, Math.round(v))) + "%";
const csvN = v => C && C.show ? C.show(v) : Math.round(v);
const unit = () => (C && C.unit) || "%";
const passTxt = () => (C && C.passText) || (((C && C.pass) || 80) + "%");
let C = null;   // the course's setup

/* ---------- 🏷 the Batch ID: B + MMDDYY, whatever was typed (the same rule as every LSH platform's canonicalBatch) ---------- */
const realDay = (mm, dd, yy) => { const d = new Date(Date.UTC(2000 + yy, mm - 1, dd)); return mm >= 1 && mm <= 12 && dd >= 1 && d.getUTCMonth() === mm - 1; };
function canonicalBatch(raw){
  const v = String(raw || "").toUpperCase().replace(/[\s\-]/g, "");
  const m = /^B?(\d{2})(\d{2})(\d{4}|\d{2})(?:LSH[A-Z]*\d+)?$/.exec(v); if(!m) return "";
  const yy = m[3].slice(-2);
  if(!realDay(+m[1], +m[2], +yy) && !realDay(+m[2], +m[1], +yy)) return "";
  return "B" + m[1] + m[2] + yy;
}
// shown month-first: a batch saved day-first (the day over 12) shows as B + MMDDYY
function batchShow(b){
  const c = canonicalBatch(b);
  if(!c) return String(b || "").trim();
  return +c.slice(1, 3) > 12 ? "B" + c.slice(3, 5) + c.slice(1, 3) + c.slice(5) : c;
}

/* ---------- 📥 reading every trainee ---------- */
const S = {rows: null, loading: false, failed: false, at: 0, batch: "", pick: "", seen: new Set(), sig: ""};
const FRESH_MS = 60000, LOAD_MS = 45000;
const inTime = (p, ms) => Promise.race([p, new Promise((res, rej) => setTimeout(() => rej(new Error("timed out")), ms))]);
// a read where every 100-key request was answered: a failed request answers null for every one of its keys
const answered = (keys, got) => Array.isArray(got) && got.length === keys.length && keys.every((k, i) => i % 100 || got.slice(i, i + 100).some(v => v != null));
const asObj = v => { if(v && typeof v === "string"){ try{ v = JSON.parse(v); }catch(e){ return null; } } return v && typeof v === "object" ? v : null; };
async function loadAll(){
  if(!C || S.loading) return;
  S.loading = true; S.at = Date.now();
  const had = S.rows, bg = !!had;
  let rows = null;
  try{
    const keys = ((await inTime(Promise.resolve(C.list("trainee:")), LOAD_MS)) || []).map(k => typeof k === "string" ? k : k && (k.name || k.key)).filter(k => /^trainee:[^:]+$/.test(k || ""));
    const got = keys.length ? await inTime(Promise.resolve(C.getMany(keys)), LOAD_MS) : [];
    // a 100-key block that came back empty is asked once more; a short block (5 keys or fewer) still empty is keys the list
    // names with no record behind them (a merged account removed a moment ago, KV's list lagging), not a failed read
    for(let i = 0; Array.isArray(got) && i < keys.length; i += 100){
      const blk = keys.slice(i, i + 100); if(got.slice(i, i + 100).some(v => v != null)) continue;
      let again = null; try{ again = await inTime(Promise.resolve(C.getMany(blk)), LOAD_MS); }catch(e){}
      if(Array.isArray(again) && again.length === blk.length && again.some(v => v != null)) again.forEach((v, j) => { got[i + j] = v; });
      else if(blk.length <= 5) blk.forEach((k, j) => { got[i + j] = got[i + j] === undefined ? null : got[i + j]; });
      else throw new Error("the trainee records didn't come back");
    }
    if(keys.length && !(Array.isArray(got) && got.length === keys.length)) throw new Error("the trainee records didn't come back");
    // merged into another account: not a second row (merged:<id> = {into})
    let merged = new Set();
    try{ const mk = ((await inTime(Promise.resolve(C.list("merged:")), LOAD_MS)) || []).map(k => typeof k === "string" ? k : k && (k.name || k.key)).filter(Boolean);
      merged = new Set(mk.map(k => k.slice(7))); }catch(e){}
    const people = (got || []).map(asObj).filter(r => r && r.id && r.approved === true && !r.rejected && !r.archived && !merged.has(r.id));
    // (trainee:<id> is read again with the grades: it always exists, so a 100-key read that comes back all empty is a failed
    // one, never a block of trainees who simply have no grades yet)
    const want = []; people.forEach(r => ["trainee:" + r.id, "scfb:" + r.id].concat((C.keys ? C.keys(r.id) : []).filter(k => k !== "trainee:" + r.id && k !== "scfb:" + r.id)).forEach(k => want.push([r.id, k])));
    const vals = want.length ? await inTime(Promise.resolve(C.getMany(want.map(x => x[1]))), LOAD_MS * 2) : [];
    // a background read whose grades came back empty where the last read found some: failed, the rows shown stay
    if(bg && want.length && !answered(want, vals)) throw new Error("the grades didn't come back");
    const extra = {}; want.forEach(([id, k], i) => { (extra[id] = extra[id] || {})[k] = asObj(vals[i]); });
    rows = people.map(r => rowOf(r, extra[r.id] || {}));
  }catch(e){ rows = null; }
  S.loading = false;
  if(!rows){ if(!had){ S.failed = true; redraw(); } return; }
  S.failed = false;
  const sig = JSON.stringify(rows.map(r => [r.id, r.name, r.batch, r.c.overall, r.c.result, r.c.days.map(d => [d.score, d.result, d.progress, (d.pieces || []).map(p => p.score)]), r.fb]));
  S.rows = rows;
  if(sig !== S.sig){ S.sig = sig; redraw(); }
}
function rowOf(rec, extra){
  let c = null; try{ c = C.compute(rec, extra) || null; }catch(e){ console.warn("[scorecard]", rec.id, e); }
  c = c || {days: [], overall: null, result: "Not started"};
  c.days = Array.isArray(c.days) ? c.days : [];
  const fb = asObj((extra || {})["scfb:" + rec.id]) || {}; fb.pieces = fb.pieces && typeof fb.pieces === "object" ? fb.pieces : {};
  return {id: rec.id, name: rec.fullName || rec.name || rec.id, batch: batchShow(rec.batch), rec, extra, c, fb};
}
const onPage = () => !!document.querySelector(".lsc-page");
const typingFb = () => { const a = document.activeElement; return !!(a && a.closest && a.closest(".lsc-fb") && /^(TEXTAREA|INPUT)$/.test(a.tagName)); };
function redraw(force){ if(onPage() && C && typeof C.redraw === "function" && (force || !typingFb())) try{ C.redraw(); }catch(e){} }
// once a minute while the page is open (the course's page may not redraw by itself)
setInterval(() => { if(onPage() && document.querySelector(".lsc-admin") && !S.loading && Date.now() - S.at > FRESH_MS && !document.hidden) loadAll(); }, 15000);

/* ---------- 🏅 the trainer's page ---------- */
const days = () => (C && C.days ? C.days() : []) || [];
const tierOf = v => !fin(v) ? "none" : v >= (C.pass || 80) ? "ok" : v >= (C.pass || 80) - 15 ? "mid" : "bad";
const RES = {"Passed": "ok", "Needs work": "bad", "In progress": "mid", "Not started": "none"};
const resPill = t => `<span class="lsc-res lsc-${RES[t] || (/ready|pass|certif/i.test(t) ? "ok" : /work|fail/i.test(t) ? "bad" : /progress/i.test(t) ? "mid" : "none")}">${E(t || "Not started")}</span>`;
const dayOf = (r, n) => r.c.days.find(d => Number(d.n) === Number(n)) || {};
const shown = () => (S.rows || []).filter(r => !S.batch || r.batch === S.batch)
  .sort((a, b) => (fin(b.c.overall) - fin(a.c.overall)) || ((b.c.overall || 0) - (a.c.overall || 0)) || a.name.localeCompare(b.name));
function scoresHtml(rows, mine){
  const D = days();
  const head = `<tr><th class="lsc-name">Trainee</th>${mine ? "" : "<th>Batch</th>"}${D.map(d => `<th title="${E(d.title || "")}">Day ${E(d.n)} ${E(unit())}</th>`).join("")}<th>Overall ${E(unit())}</th><th>Result</th></tr>`;
  const body = rows.map(r => `<tr${mine ? "" : ` tabindex="0" onclick="LSHScorecard.pick('${E(r.id)}')" onkeydown="if(event.key==='Enter')LSHScorecard.pick('${E(r.id)}')"`} class="${r.id === S.pick ? "on" : ""}">
    <td class="lsc-name">${E(r.name)}</td>${mine ? "" : `<td>${E(r.batch)}</td>`}
    ${D.map(d => { const x = dayOf(r, d.n); return `<td class="lsc-n lsc-t-${tierOf(x.score)}" title="${E((x.result || "Not started") + (x.remark ? " · " + x.remark : ""))}">${pct(x.score)}</td>`; }).join("")}
    <td class="lsc-n lsc-t-${tierOf(r.c.overall)}"><b>${pct(r.c.overall)}</b></td><td>${resPill(r.c.result)}</td></tr>`).join("");
  return `<section class="lsc-sec" id="lsc-scores"><h3>🏅 Scores <span>${rows.length} trainee${rows.length === 1 ? "" : "s"}</span></h3>
    ${mine ? "" : `<p class="lsc-note">Click a trainee for their card. Hover a day for its result and what's left. ${E(passTxt())} passes.</p>`}
    <div class="lsc-wrap"><table class="lsc-t"><thead>${head}</thead><tbody>${body || `<tr><td colspan="${D.length + 4}" class="lsc-none">No approved trainee in this batch yet.</td></tr>`}</tbody></table></div></section>`;
}
const list = (k, xs) => (xs || []).length ? `<div class="lsc-why-${k}"><b>${{why: "🧾 Why this score", great: "⭐ Done well", wrong: "❌ What was wrong", better: "💡 To do better"}[k]}</b><ul>${xs.map(x => `<li>${E(x)}</li>`).join("")}</ul></div>` : "";
/* 📐 the rubric: the Case Management rubric's four dimensions unless the course gives its own */
const DIMS = () => (C && C.dims) || [
  {id: "pc", icon: "⏱", label: "Procedural Compliance & Timeliness"}, {id: "na", icon: "🔍", label: "Needs Assessment & Risk Identification"},
  {id: "cp", icon: "🗺", label: "Care/Action Plan Quality"}, {id: "cd", icon: "✉️", label: "Communication & Documentation"}];
// a piece's dimensions: the course's own (dimsOf, or the piece's dims), else read from what the piece is
function dimsOf(p){
  if(C && typeof C.dimsOf === "function"){ try{ const d = C.dimsOf(p); if(Array.isArray(d)) return d; }catch(e){} }
  if(Array.isArray(p.dims)) return p.dims;
  const t = `${p.name || ""} ${p.sub || ""}`.toLowerCase();
  if(/knowledge check|quick check|quiz|process question|test\b/.test(t)) return ["pc"];
  if(/email|letter|memo|note|message|follow.?up|outreach|response|draft|writ/.test(t)) return ["cd"];
  if(/net ?sheet|ledger|reconcil|audit|invoice|verif|lien|risk|complian/.test(t)) return ["na", "pc"];
  if(/call|roleplay|interview|negotiat|gatekeep|client/.test(t)) return ["cd", "na"];
  if(/plan|case|desk|lab|practice|skill|simulat|build|calendar|schedul/.test(t)) return ["cp", "na"];
  return ["cp"];
}
function rubricHtml(r){
  const acc = {}; r.c.days.forEach(d => (d.pieces || []).forEach(p => { if(!fin(p.score)) return; dimsOf(p).forEach(k => { (acc[k] = acc[k] || []).push(p.score); }); }));
  const rows = DIMS().map(x => { const v = acc[x.id] || []; return {x, n: v.length, avg: v.length ? v.reduce((a, b) => a + b, 0) / v.length : null}; });
  if(!rows.some(y => y.n)) return "";
  return `<div class="lsc-rubric"><b class="lsc-rub-h">📐 Rubric profile</b><table class="lsc-t"><thead><tr><th>Dimension</th><th>Average</th><th>Graded pieces</th></tr></thead><tbody>${rows.map(y =>
    `<tr><td class="lsc-rub-d">${E(y.x.icon || "")} ${E(y.x.label)}</td><td class="lsc-n lsc-t-${tierOf(y.avg)}"><b>${pct(y.avg)}</b><span class="lsc-bar"><i style="width:${fin(y.avg) ? Math.max(0, Math.min(100, Math.round(y.avg))) : 0}%"></i></span></td><td class="lsc-n">${y.n}</td></tr>`).join("")}</tbody></table></div>`;
}
const fmtDay = at => { try{ return at ? new Date(at).toLocaleDateString(undefined, {month: "short", day: "numeric"}) : ""; }catch(e){ return ""; } };
/* 💬 the trainer's feedback on one piece: a box for the trainer, the words for the trainee */
function fbHtml(r, d, p, mine){
  const k = `${d.n}|${p.name}`, f = r.fb.pieces[k];
  if(mine) return f && f.text ? `<div class="lsc-fb lsc-fb-read"><b>💬 From your trainer</b><p>${E(f.text)}</p>${f.at ? `<small>${E(fmtDay(f.at))}</small>` : ""}</div>` : "";
  return `<div class="lsc-fb" data-id="${E(r.id)}" data-k="${E(k)}"><b>💬 Your feedback to ${E(r.name.split(" ")[0])}</b>
    <textarea rows="2" placeholder="What they did well and what to work on (the trainee sees this on their Scorecard)">${E((f && f.text) || "")}</textarea>
    <span class="lsc-fb-row"><button type="button" onclick="LSHScorecard.saveFb(this)">💾 Save feedback</button><small class="lsc-fb-st">${f && f.at ? `Saved ${E(fmtDay(f.at))}` : ""}</small></span></div>`;
}
function cardHtml(r, mine){
  const D = days(); r.fb = r.fb || {pieces: {}};
  return `<section class="lsc-sec lsc-card" id="lsc-card-${E(r.id)}"><h3>👤 ${E(r.name)} <span>${E(r.batch)}</span></h3>
    <div class="lsc-sum"><div><small>Overall</small><b class="lsc-t-${tierOf(r.c.overall)}">${pct(r.c.overall)}</b></div><div><small>Result</small>${resPill(r.c.result)}</div>
      <div><small>Days passed</small><b>${r.c.days.filter(d => d.result === "Passed").length} / ${D.length}</b></div><div><small>Pass mark</small><b>${E(passTxt())}</b></div></div>
    ${rubricHtml(r)}
    ${D.map(d => { const x = dayOf(r, d.n), ps = x.pieces || [], done = ps.filter(p => fin(p.score)).length;
      return `<details class="lsc-day"${x.score != null || ps.some(p => p.score != null) ? " open" : ""}><summary><span class="lsc-dn">Day ${E(d.n)}</span><span class="lsc-dt">${E(d.title || "")}</span>
        <b class="lsc-n lsc-t-${tierOf(x.score)}">${pct(x.score)}</b>${resPill(x.result || "Not started")}</summary>
        <p class="lsc-dayline">${x.progress ? `<span>${E(x.progress)}</span>` : ""}<span>🧩 ${done} of ${ps.length} graded piece${ps.length === 1 ? "" : "s"} done</span></p>
        ${x.remark ? `<p class="lsc-remark">${E(x.remark)}</p>` : ""}
        ${ps.length ? `<table class="lsc-t lsc-pieces"><thead><tr><th>Graded piece</th><th>Score</th><th>Why, and what's next</th></tr></thead><tbody>${ps.map(p => `<tr><td><b>${E(p.name)}</b>${p.sub ? `<small>${E(p.sub)}</small>` : ""}</td>
          <td class="lsc-n lsc-t-${tierOf(p.score)}">${pct(p.score)}</td><td class="lsc-why">${list("why", p.why)}${list("great", p.great)}${list("wrong", p.wrong)}${list("better", p.better)}${fbHtml(r, x.n != null ? x : d, p, mine)}</td></tr>`).join("")}</tbody></table>` : `<p class="lsc-remark">Nothing graded on this day yet.</p>`}
      </details>`; }).join("")}</section>`;
}
function hero(title, sub, tools, chips){
  return `<div class="lsc-hero"><div><p class="lsc-k">Legal Support Help · ${E(C.course || "Training")}</p><h2>🏅 ${E(title)}</h2><p class="lsc-sub">${sub}</p>${tools ? `<div class="lsc-tools">${tools}</div>` : ""}</div>${chips ? `<div class="lsc-chips">${chips}</div>` : ""}</div>`;
}
function adminHtml(){
  if(!C) return "";
  if(!S.rows && !S.loading) loadAll();
  else if(S.rows && !S.loading && Date.now() - S.at > FRESH_MS) loadAll();   // in the background: the rows shown stay
  if(!S.rows) return `<div class="lsc-page lsc-admin">${hero("Scorecards", S.failed ? "The trainees couldn't be read just now (the connection didn't answer)." : "Collecting every trainee's grades…", S.failed ? `<button type="button" onclick="LSHScorecard.refresh()">↻ Try again</button>` : "", "")}</div>`;
  const batches = [...new Set(S.rows.map(r => r.batch).filter(Boolean))].sort((a, b) => b.localeCompare(a));
  const rows = shown(), on = rows.find(r => r.id === S.pick) || rows[0] || null;
  const tools = `<label class="lsc-pick">Batch <select onchange="LSHScorecard.batch(this.value)"><option value="">All batches</option>${batches.map(b => `<option value="${E(b)}"${b === S.batch ? " selected" : ""}>${E(b)}</option>`).join("")}</select></label>
    ${rows.length ? `<label class="lsc-pick">Trainee <select onchange="LSHScorecard.pick(this.value)">${rows.map(r => `<option value="${E(r.id)}"${on && r.id === on.id ? " selected" : ""}>${E(r.name)}</option>`).join("")}</select></label>` : ""}
    <button type="button" onclick="LSHScorecard.csv()">⬇ Download</button><button type="button" onclick="LSHScorecard.refresh()">↻ Refresh</button>`;
  const chips = `<span>${rows.length} trainee${rows.length === 1 ? "" : "s"}</span><span>${rows.filter(r => /pass|ready|certif/i.test(r.c.result || "")).length} passing</span>`;
  return `<div class="lsc-page lsc-admin">${hero("Scorecards", S.batch ? `Batch <b>${E(S.batch)}</b>` : "All batches", tools, chips)}
    ${scoresHtml(rows, false)}${on ? cardHtml(on, false) : ""}</div>`;
}

/* ---------- 🙋 the trainee's own page ---------- */
const M = {row: null, loading: false, at: 0};
async function loadMine(){
  if(!C || !C.me || M.loading) return;
  M.loading = true; M.at = Date.now();
  try{ const x = await Promise.resolve(C.me());
    if(x && x.rec){ const id = x.rec.id || "me", extra = Object.assign({}, x.extra || {});
      // 💬 their trainer's feedback (scfb:<id>, theirs to read)
      if(!extra["scfb:" + id] && C.getMany){ try{ const v = await inTime(Promise.resolve(C.getMany(["scfb:" + id])), LOAD_MS); extra["scfb:" + id] = (v || [])[0] || null; }catch(e){} }
      M.row = rowOf(Object.assign({id}, x.rec), extra); } }catch(e){}
  M.loading = false; redraw();
}
function mineHtml(){
  if(!C) return "";
  if(!M.loading && (!M.row || Date.now() - M.at > 20000)) loadMine();
  if(!M.row) return `<div class="lsc-page lsc-mine">${hero("My Scorecard", "Collecting your grades…", "", "")}</div>`;
  const r = M.row;
  return `<div class="lsc-page lsc-mine">${hero("My Scorecard", `${E(r.name)}${r.batch ? ` · Batch <b>${E(r.batch)}</b>` : ""}`, `<button type="button" onclick="window.print()">🖨 Print</button>`,
    `<span>Overall ${pct(r.c.overall)}</span><span>${E(r.c.result || "Not started")}</span>`)}
    <p class="lsc-passline">✅ <b>${E(passTxt())}</b> passes, a day and the course. Your Overall: <b>${pct(r.c.overall)}</b>.</p>
    ${scoresHtml([r], true)}${cardHtml(r, true)}</div>`;
}

/* ---------- ⬇ Download: 🏅 Scores, then each graded piece ---------- */
function csv(){
  const D = days(), rows = shown(), q = v => { const t = String(v == null ? "" : v); return `"${(/^[=+\-@\t\r]/.test(t) ? "'" + t : t).replace(/"/g, '""')}"`; };
  const lines = [["Trainee", "Batch"].concat(D.map(d => `Day ${d.n} ${unit()}`), [`Overall ${unit()}`, "Result"]).map(q).join(",")];
  rows.forEach(r => lines.push([r.name, r.batch].concat(D.map(d => { const x = dayOf(r, d.n); return fin(x.score) ? csvN(x.score) : ""; }), [fin(r.c.overall) ? csvN(r.c.overall) : "", r.c.result || ""]).map(q).join(",")));
  lines.push("", ["Trainee", "Batch", "Day", "Graded piece", "Score", "Day result"].map(q).join(","));
  rows.forEach(r => r.c.days.forEach(d => (d.pieces || []).forEach(p => lines.push([r.name, r.batch, d.n, p.name, fin(p.score) ? csvN(p.score) : "", d.result || ""].map(q).join(",")))));
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], {type: "text/csv"}));
  a.download = `Scorecards${S.batch ? " - " + S.batch : ""}.csv`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* 💾 a trainer's feedback on one piece, into scfb:<id> */
async function setRec(key, obj){
  if(C && typeof C.set === "function") return C.set(key, obj);
  if(typeof window.sharedSet === "function") return window.sharedSet(key, obj);
  if(typeof window.api === "function") return window.api("/api/storage/set", {key, value: JSON.stringify(obj)});
  throw new Error("nowhere to save");
}
async function saveFb(btn){
  const box = btn && btn.closest(".lsc-fb"); if(!box) return;
  const id = box.dataset.id, k = box.dataset.k, text = String((box.querySelector("textarea") || {}).value || "").trim().slice(0, 4000);
  const r = (S.rows || []).find(x => x.id === id), st = box.querySelector(".lsc-fb-st"); if(!r) return;
  const fb = JSON.parse(JSON.stringify(r.fb || {pieces: {}})); fb.pieces = fb.pieces || {};
  if(text) fb.pieces[k] = {text, at: new Date().toISOString()}; else delete fb.pieces[k];
  btn.disabled = true; if(st) st.textContent = "Saving…";
  try{ await setRec("scfb:" + id, fb); r.fb = fb; r.extra = Object.assign({}, r.extra, {["scfb:" + id]: fb}); if(st) st.textContent = text ? "Saved ✓" : "Removed ✓"; }
  catch(e){ if(st) st.textContent = "Not saved: " + (e && e.message ? e.message : "try again"); }
  btn.disabled = false;
}

window.LSHScorecard = {
  setup(cfg){ C = cfg || null; S.rows = null; S.sig = ""; M.row = null; },
  adminHtml, mineHtml, cardHtml, scoresHtml, saveFb, dimsOf, rubricHtml,
  batch(b){ S.batch = b || ""; S.pick = ""; redraw(); },
  pick(id){ S.pick = id || ""; redraw(); setTimeout(() => { const c = document.querySelector(".lsc-card"); if(c) c.scrollIntoView({behavior: "smooth", block: "start"}); }, 30); },
  refresh(){ S.rows = null; S.failed = false; S.sig = ""; M.row = null; loadAll(); redraw(); },
  reload: () => loadAll(), reloadMine: () => loadMine(),
  rows: () => S.rows || [], shown, csv, canonicalBatch, batchShow
};

const st = document.createElement("style"); st.id = "lsh-scorecard"; st.textContent = `
.lsc-page{max-width:1400px;margin:0 auto;display:flex;flex-direction:column;gap:16px;font-family:'Inter',Arial,sans-serif;color:#1E2340;}
.lsc-hero{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;padding:18px 22px;border-radius:16px;background:linear-gradient(135deg,#1E2340 0%,#2B3266 100%);color:#fff;}
.lsc-hero .lsc-k{margin:0 0 2px;font:800 13px/1.3 'Inter',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#F2C08A;}
.lsc-hero h2{margin:0;font:900 28px/1.2 'Poppins','Inter',sans-serif;color:#fff;} .lsc-hero .lsc-sub{margin:4px 0 0;font:700 16px/1.4 'Inter',sans-serif;color:#DDE1EE;}
.lsc-tools{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center;}
.lsc-tools button,.lsc-tools select{font:800 15px/1 'Inter',sans-serif;padding:9px 14px;border-radius:10px;border:0;background:#fff;color:#1E2340;cursor:pointer;}
.lsc-pick{display:flex;align-items:center;gap:6px;font:800 15px/1 'Inter',sans-serif;color:#fff;}
.lsc-chips{display:flex;gap:8px;flex-wrap:wrap;} .lsc-chips span{padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.35);font:800 14px/1 'Inter',sans-serif;}
.lsc-sec{background:#fff;border-radius:14px;box-shadow:0 10px 26px -18px rgba(20,24,48,.6);overflow:hidden;}
.lsc-sec > h3{display:flex;align-items:baseline;gap:10px;margin:0;padding:10px 16px;background:#1E2340;color:#fff;font:900 20px/1.2 'Poppins','Inter',sans-serif;}
.lsc-sec > h3 span{font:700 14px/1 'Inter',sans-serif;color:#C9CFE0;}
.lsc-note,.lsc-remark,.lsc-passline{margin:10px 16px;font:700 15px/1.45 'Inter',sans-serif;color:#2B3147;}
.lsc-passline{margin:0;padding:12px 16px;border-radius:12px;background:#fff;}
.lsc-wrap{overflow-x:auto;padding:0 16px 14px;}
.lsc-t{width:100%;border-collapse:collapse;font:700 15px/1.35 'Inter',sans-serif;}
.lsc-t th{background:#F1F3F8;color:#1E2340;font-weight:800;padding:9px 10px;border:1px solid #DDE1EA;text-align:center;white-space:nowrap;}
.lsc-t td{padding:8px 10px;border:1px solid #E3E6EE;vertical-align:middle;}
.lsc-t .lsc-name{text-align:left;position:sticky;left:0;background:#fff;font-weight:800;}
.lsc-t tbody tr[tabindex]{cursor:pointer;} .lsc-t tbody tr[tabindex]:hover td,.lsc-t tbody tr.on td{background:#FFF7EE;}
.lsc-n{text-align:center;white-space:nowrap;}
.lsc-t-ok{color:#166534;} .lsc-t-mid{color:#92400E;} .lsc-t-bad{color:#B42318;} .lsc-t-none{color:#8A90A6;}
.lsc-res{display:inline-block;padding:3px 10px;border-radius:999px;font:800 13px/1.3 'Inter',sans-serif;white-space:nowrap;}
.lsc-res.lsc-ok{background:#DCFCE7;color:#166534;} .lsc-res.lsc-bad{background:#FDECEC;color:#B42318;} .lsc-res.lsc-mid{background:#FEF3C7;color:#92400E;} .lsc-res.lsc-none{background:#EEF0F6;color:#4A5170;}
td.lsc-none{text-align:center;font-style:italic;}
.lsc-sum .lsc-res{align-self:flex-start;}
.lsc-sum{display:flex;flex-wrap:wrap;gap:10px;padding:12px 16px;}
.lsc-sum > div{flex:1 1 150px;padding:10px 14px;border-radius:12px;background:#F6F7FB;display:flex;flex-direction:column;gap:4px;}
.lsc-sum small{font:800 13px/1 'Inter',sans-serif;color:#4A5170;text-transform:uppercase;letter-spacing:.04em;} .lsc-sum b{font:900 22px/1.1 'Inter',sans-serif;}
.lsc-day{margin:0 16px 10px;border:1px solid #E3E6EE;border-radius:12px;overflow:hidden;}
.lsc-day > summary{display:flex;align-items:center;gap:12px;padding:10px 14px;background:#F8F9FC;cursor:pointer;list-style:none;font:800 16px/1.3 'Inter',sans-serif;}
.lsc-day > summary::-webkit-details-marker{display:none;}
.lsc-dn{padding:3px 10px;border-radius:8px;background:#1E2340;color:#fff;font:800 14px/1.3 'Inter',sans-serif;white-space:nowrap;} .lsc-dt{flex:1;min-width:0;}
.lsc-dayline{display:flex;flex-wrap:wrap;gap:6px 14px;margin:10px 16px 0;font:800 14px/1.4 'Inter',sans-serif;color:#2B3147;}
.lsc-dayline span{padding:3px 10px;border-radius:999px;background:#EEF0F6;}
.lsc-rubric{margin:0 16px 12px;} .lsc-rub-h{display:block;margin:0 0 6px;font:900 16px/1.3 'Inter',sans-serif;color:#1E2340;}
.lsc-rubric td.lsc-rub-d{font-weight:800;} .lsc-rubric .lsc-bar{display:block;height:6px;margin-top:4px;border-radius:3px;background:#E3E6EE;overflow:hidden;} .lsc-rubric .lsc-bar i{display:block;height:100%;background:#1E2340;}
.lsc-fb{margin:8px 0 2px;padding:8px 10px;border-radius:10px;background:#FFF8EE;border:1px solid #F2D9B8;display:flex;flex-direction:column;gap:6px;}
.lsc-fb b{font:800 14px/1.3 'Inter',sans-serif;color:#8E3A0B;} .lsc-fb p{margin:0;font:700 15px/1.45 'Inter',sans-serif;color:#1E2340;white-space:pre-wrap;}
.lsc-fb textarea{width:100%;box-sizing:border-box;font:700 15px/1.4 'Inter',sans-serif;padding:8px 10px;border:1.5px solid #E2C9A6;border-radius:8px;resize:vertical;}
.lsc-fb-row{display:flex;align-items:center;gap:10px;} .lsc-fb button{font:800 14px/1 'Inter',sans-serif;padding:8px 12px;border:0;border-radius:8px;background:#1E2340;color:#fff;cursor:pointer;}
.lsc-fb small{font:700 13px/1.3 'Inter',sans-serif;color:#5F6368;}
.lsc-pieces{margin:0 0 4px;} .lsc-pieces td small{display:block;font:700 13px/1.3 'Inter',sans-serif;color:#5F6368;}
.lsc-why > div{margin:2px 0 6px;} .lsc-why b{font:800 14px/1.3 'Inter',sans-serif;} .lsc-why ul{margin:2px 0 0 18px;padding:0;font:600 14px/1.4 'Inter',sans-serif;}
@media print{ .lsc-tools{display:none;} .lsc-day{break-inside:avoid;} }
`;
document.head.appendChild(st);
})();
