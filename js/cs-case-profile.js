/* ============================================================
   📁 Case Profile: the trainee's assigned case as a reference dossier (LSH Nexus Client / Case Profile view).
   The case is the one the Lien Desk plays (LNDesk.caseOf(): assigned by the trainer in Admin → Trainees → Case,
   or the trainee's own case), so the profile, the emails, the Net Sheet and the grader never disagree.
   Twelve tabs, in two rows of six. A trainer can open any of the cases; only a trainer sees the case's
   answer key (its challenges): a trainee gets neutral cues of what to check.
   Visual layer only: it reads the case data and LN_FIRM, and writes nothing.
   ============================================================ */
(function(){
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const F = () => window.LN_FIRM || {};
  const UI = { tab: "first", pick: "" };
  const st = () => window.state || {};
  const billed = (p) => (p.lines || []).reduce((a, l) => a + (Number(l.amount) || 0), 0);
  const isLien = (p) => !!p.lien;

  const TABS = [
    ["first", "📌", "Read This First"], ["snap", "🗂", "Case Snapshot"], ["musts", "⛔", "Non-Negotiables & Deadlines"],
    ["why", "🧩", "Why This Case Is Complex"], ["parties", "👥", "Parties & Counsel Directory"], ["standing", "📋", "Standing Case Instructions"],
    ["facts", "⚖️", "Liability & Facts Summary"], ["tx", "🩺", "Injuries & Treatment Timeline"], ["ins", "🛡", "Insurance & Coverage Limits"],
    ["liens", "💵", "Damages & Liens Breakdown"], ["docs", "📎", "Key Documents & Evidence"], ["dos", "✅", "Quick Reference: Do's and Don'ts"]
  ];
  function theCase(){
    const all = (window.LNDesk && LNDesk.cases) || window.LN_CASES || [];
    if(st().isAdmin && UI.pick) return all.find((c) => c.id === UI.pick) || all[0];
    return (window.LNDesk && LNDesk.caseOf()) || all[0];
  }
  const name = (c) => `${c.client.first} ${c.client.last}`;
  const hl = (t) => `<b class="cp-hl">${E(t)}</b>`;
  const kv = (rows) => `<dl class="cp-kv">${rows.filter((r) => r && r[1] != null && r[1] !== "").map(([k, v]) => `<dt>${E(k)}</dt><dd>${v}</dd>`).join("")}</dl>`;
  const list = (items) => `<ul class="cp-list">${items.filter(Boolean).map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const gross = (c) => c.settlements.reduce((a, s) => a + (Number(s.amount) || 0), 0);

  // What makes the file harder than it looks, without giving the answer away (the trainer sees the key below it).
  function cues(c){
    const out = [];
    if(c.client.spouse) out.push(`${hl(c.client.spouse)} joins the release (loss of consortium): the release, the closing statement and the payment name both of them.`);
    if(c.settlements.length > 1) out.push(`There is more than one settlement (${c.settlements.map((s) => E(s.type)).join(" + ")}): each has its own release, carrier and claim number.`);
    if(c.payees.some((p) => p.onFile && !p.lien)) out.push("At least one provider's bill on file is not current: request an updated bill before you put a balance on the Net Sheet.");
    if(c.payees.some((p) => p.onFile && (p.onFile.extraLines || p.onFile.extra))) out.push("A bill or lien itemization on file may carry charges that don't belong to this accident: read every line.");
    if(c.payees.some((p) => p.lien && /funding/i.test(p.type + p.name))) out.push("A pre-settlement funding company holds a lien: check the payoff date on its letter.");
    if(c.payees.some((p) => p.lien && /health|erisa|medicare|medicaid|tricare|plan/i.test(p.type + " " + (p.plan || "")))) out.push("A health plan paid part of the care and asserts reimbursement: identify the plan type (ERISA self-funded, fully insured, Medicare, Medicaid …) before you negotiate.");
    if(c.payees.some((p) => p.reduce && p.reduce.policy === "statute")) out.push("A statutory lien (child support) is on the file: it is paid as the notice states.");
    if(c.payees.some((p) => p.reduce && p.reduce.policy === "zero")) out.push("Not every provider is owed something: square each one with the PIP log and the health payments first.");
    if(c.pip) out.push(`PIP (${E(c.pip.carrier)}) paid part of the bills: every PIP payment on the log comes off that provider's balance.`);
    return out;
  }

  function tabBody(c, k){
    const f = F(), g = gross(c), med = c.payees.filter((p) => !isLien(p)), liens = c.payees.filter(isLien);
    switch(k){
      case "first": return `<p>This is ${hl(name(c))}'s file, and it is ${hl("your case for the whole track")}: every email, the Net Sheet, your reduction requests and the Closing Statement are worked on it in the 🗂 Lien Desk. Keep this profile open beside your work and check every name, date and figure against it.</p>
        ${kv([["Client", E(name(c)) + (c.client.spouse ? ` and ${E(c.client.spouse)}` : "")], ["Case No.", `<span class="mono">${E(c.caseNo)}</span>`], ["Date of loss", E(c.dol)], ["Settled for", money(g)], ["Your attorney", E(f.attorney || "")], ["Your firm", E(f.name || "")]])}
        <p class="cp-note">📌 One source of truth: if a document you receive disagrees with this profile, the document is what you check, request again or flag to your attorney.</p>`;
      case "snap": return kv([["Client", E(name(c))], ["Date of birth", E(c.client.dob)], ["Phone", E(c.client.phone)], ["Email", E(c.client.email)], ["Address", E(c.client.address)],
          ["Venue", c.venue ? `${E(c.venue.county)} County, ${E(c.venue.state)}` : ""], ["Date of loss", E(c.dol)], ["What happened", E(c.facts)], ["Injuries", E(c.injury)],
          ["Settlement", c.settlements.map((s) => `${E(s.type)} · ${E(s.carrier)} · ${money(s.amount)}`).join("<br>")], ["Attorney's fee", `${E(c.fee.pct)} <small>(${E(c.fee.why || "")})</small>`],
          ["Providers", `${med.length} treating · ${liens.length} lienholder${liens.length === 1 ? "" : "s"}`]]);
      case "musts": return list([
          `${hl("No disbursement")} until every lien and balance on this file is resolved in writing (a reduction letter, a final payoff or a $0.00 bill).`,
          `The ${hl("fully executed release")} is back before anything is paid.`,
          `The ${hl("Closing Statement matches the final Net Sheet")} to the cent, and the client signs it before funds go out.`,
          `Every provider gets a ${hl("current")} bill or payoff: an out-of-date statement is never paid from.`,
          `You draft and calculate; ${hl("the attorney approves")} every reduction and the closing.`,
          `Day 4: the release round-trip, the initial Net Sheet and the reduction requests. Day 5: updated bills, the final Net Sheet and the Closing Statement sent to the client.`]);
      case "why": return `${list(cues(c))}${st().isAdmin && (c.challenges || []).length ? `<div class="cp-key"><b>🔒 Trainer key (trainees don't see this)</b>${list(c.challenges.map(E))}</div>` : ""}`;
      case "parties": return `<table class="cp-t"><tr><th>Role</th><th>Name</th><th>Contact</th></tr>
          <tr><td>Client</td><td>${E(name(c))}</td><td>${E(c.client.email)} · ${E(c.client.phone)}</td></tr>
          ${c.client.spouse ? `<tr><td>Spouse (joins the release)</td><td>${E(c.client.spouse)}</td><td>through the client</td></tr>` : ""}
          <tr><td>Attorney</td><td>${E(f.attorney)}</td><td>${E(f.name)} · ${E(f.phone)}</td></tr>
          <tr><td>Your trainer</td><td>${E((f.trainer || {}).name)}</td><td>${E((f.trainer || {}).email)}</td></tr>
          ${c.settlements.map((s) => `<tr><td>${E(s.type)} carrier</td><td>${E(s.carrier)}</td><td>Adjuster ${E(s.adjuster)} · Claim ${E(s.claimNo)}</td></tr>`).join("")}
          ${c.payees.map((p) => `<tr><td>${E(p.type)}</td><td>${E(p.name)}</td><td>${E(p.email)}</td></tr>`).join("")}</table>`;
      case "standing": return list([
          `Reduction request file name: <span class="mono">MED - Provider's name - Reduction Request (your first name)</span>.`,
          `Email subject to a provider: <span class="mono">Billing Reduction Request | ${E(c.client.last.toUpperCase())}, ${E(c.client.first.toUpperCase())}</span>.`,
          `Closing Statement file name: <span class="mono">${E(name(c))} – Closing Statement (your name)</span>.`,
          `To the client: <span class="mono">${E(c.client.last.toUpperCase())}, ${E(c.client.first.toUpperCase())} - Closing Statement and Settlement Release Form/s</span>.`,
          `Every request carries the client's full name and date of loss (${E(c.dol)}).`,
          `Log every request and reply in Notes the same day.`]);
      case "facts": return `${kv([["Date of loss", E(c.dol)], ["Venue", c.venue ? `${E(c.venue.county)} County, ${E(c.venue.state)}` : ""], ["What happened", E(c.facts)]])}
          <h4>Settlement</h4>${c.settlements.map((s) => kv([["Type", E(s.type)], ["Carrier", E(s.carrier)], ["Insured", E(s.insured)], ["Claim No.", `<span class="mono">${E(s.claimNo)}</span>`], ["Amount", money(s.amount)], ["Settled", E(s.date)], ["Adjuster", E(s.adjuster)], ["Note", E(s.note || "")]])).join("")}`;
      case "tx": return `<p>${hl("Injuries:")} ${E(c.injury)}</p><table class="cp-t"><tr><th>Provider</th><th>Type</th><th>Dates of service</th><th class="m">Billed</th></tr>
          ${med.map((p) => `<tr><td>${E(p.name)}</td><td>${E(p.type)}</td><td>${E(p.dos || "")}</td><td class="m">${money(billed(p))}</td></tr>`).join("")}</table>`;
      case "ins": return `${c.settlements.map((s) => kv([[`${s.type} coverage`, `${E(s.carrier)} · settled for ${money(s.amount)}`]])).join("")}
          ${kv([["PIP", c.pip ? `${E(c.pip.carrier)} · limit ${money(c.pip.limit)} · ${c.pip.payments.length} payments on the PIP log` : "No PIP on this file"],
            ["Health plan", liens.filter((p) => p.plan).map((p) => `${E(p.name)}: ${E(p.plan)}`).join("<br>") || "No health plan lien on file"]])}`;
      case "liens": return `<table class="cp-t"><tr><th>Payee</th><th>Type</th><th>What's on file</th></tr>
          ${c.payees.map((p) => `<tr><td>${E(p.name)}</td><td>${E(p.type)}</td><td>${isLien(p) ? `Lien notice${p.onFile && p.onFile.asOf ? ` (as of ${E(p.onFile.asOf)})` : ""}` : `Bill, ${money(billed(p))} charged${p.onFile && p.onFile.asOf ? ` · statement dated ${E(p.onFile.asOf)}` : ""}`}</td></tr>`).join("")}</table>
          <p class="cp-note">Balances owed come from current bills, the PIP log and the health payments: work them out on your Net Sheet, not from this list.</p>`;
      case "docs": return list([
          `${hl("Settlement Release Form(s)")}: ${c.settlements.map((s) => E(s.type)).join(", ")} (to the trainer, then the fully executed release back).`,
          `${hl("Medical bills")} from ${med.length} provider${med.length === 1 ? "" : "s"} (check each statement's date).`,
          c.pip ? `${hl("PIP log")}: ${c.pip.payments.length} payments from ${E(c.pip.carrier)}.` : "",
          liens.length ? `${hl("Lien notices and payoff letters")}: ${liens.map((p) => E(p.name)).join(", ")}.` : "",
          `${hl("Cost ledger")}: ${c.costs.length} receipted expense${c.costs.length === 1 ? "" : "s"}.`,
          `${hl("Retainer")}: the fee tier (${E(c.fee.pct)}).`,
          `All of them are in the 🗂 Lien Desk → 📁 Case File.`]);
      case "dos": return `<div class="cp-2"><div><h4>✅ Do</h4>${list(["Square every balance with the PIP log and the health payments.", "Ask for an updated bill or payoff when a statement is old.", "Put a reason and the math in every reduction request.", "Match the Closing Statement to the Net Sheet exactly.", "Use the naming conventions and subject lines every time."])}</div>
          <div><h4>⛔ Don't</h4>${list(["Pay from a statement you haven't confirmed is current.", "Disburse before every lien is resolved in writing.", "Promise the client a number before the attorney approves it.", "Send a reduction request to the wrong provider or without the DOL.", "Leave a lien off the Net Sheet because it 'won't reduce'."])}</div></div>`;
    }
    return "";
  }

  function html(){
    const c = theCase(); if(!c) return `<div class="card empty">No case yet.</div>`;
    const k = TABS.some((t) => t[0] === UI.tab) ? UI.tab : "first", t = TABS.find((x) => x[0] === k);
    const all = (window.LNDesk && LNDesk.cases) || [];
    const s0 = c.settlements[0] || {};
    return `<section class="cp">
      ${st().isAdmin ? `<div class="cp-admin"><label>Preview a case <select onchange="CSCaseProfile.pick(this.value)">${all.map((x) => `<option value="${E(x.id)}"${x.id === c.id ? " selected" : ""}>${E(x.client.first + " " + x.client.last)} · ${E(x.caseNo)}</option>`).join("")}</select></label><span>Trainers assign a case to each trainee in 🛡 Admin → Trainees → Case; the trainee sees only theirs.</span></div>` : ""}
      <header class="cp-hero"><div class="cp-emblem" aria-hidden="true">⚖️</div><div>
        <h1>${E(name(c))} v. ${E(String(s0.insured || s0.carrier || "Defendant").replace(/\s*\(.*\)\s*$/, ""))}</h1>
        <p class="cp-sub">Personal Injury · ${E((c.facts || "").split(/[.;]/)[0])} · ${c.venue ? `${E(c.venue.county)} County, ${E(c.venue.state)}` : ""} · Case ${E(c.caseNo)}</p>
        <p class="cp-epi">"Settled for ${money(gross(c))} · ${c.payees.filter(isLien).length} lien${c.payees.filter(isLien).length === 1 ? "" : "s"} and ${c.payees.filter((p) => !isLien(p)).length} provider${c.payees.filter((p) => !isLien(p)).length === 1 ? "" : "s"} to resolve before closing"</p></div></header>
      <nav class="cp-tabs" role="tablist">${TABS.map(([id, ic, label]) => `<button type="button" role="tab" aria-selected="${id === k}" class="${id === k ? "on" : ""}" onclick="CSCaseProfile.tab('${id}')">${id === k ? "📌 " : ""}${E(label)}</button>`).join("")}</nav>
      <article class="cp-card"><div class="cp-eye">${t[1]} ${E(t[2])}</div><h2>${E(t[2] === "Read This First" ? "Your Case for the Whole Track" : t[2])}</h2>${tabBody(c, k)}</article>
    </section>`;
  }

  const CSS = `
.cp{max-width:1280px;margin:0 auto;display:flex;flex-direction:column;gap:12px;font-family:'Plus Jakarta Sans', Inter, system-ui, sans-serif;}
.cp-admin{display:flex;gap:14px;align-items:center;flex-wrap:wrap;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:12px;padding:8px 14px;font-size:13.5px;color:#1E293B;font-weight:600;}
.cp-admin select{margin-left:6px;padding:4px 8px;border-radius:8px;border:1px solid #CBD5E1;font:inherit;}
.cp-hero{display:flex;gap:20px;align-items:center;background:#1A2238;border-radius:14px;padding:18px 24px;color:#fff;box-shadow:0 10px 30px -18px rgba(26,34,56,.7);background-image:radial-gradient(circle at 100% 50%, rgba(217,119,36,.25), transparent 45%);}
.cp-emblem{width:88px;height:88px;flex:none;border-radius:10px;border:1.5px solid #E8B84B;background:#1E2742;display:grid;place-items:center;font-size:44px;}
.cp-hero h1{font-family:Merriweather, Georgia, serif;font-weight:700;font-size:clamp(22px, 2vw, 28px);color:#fff;margin:0 0 4px;}
.cp-sub{margin:0 0 4px;color:#E2E8F0;font-size:14.5px;font-weight:600;}
.cp-epi{margin:0;color:#E8B84B;font-size:13px;font-weight:600;font-style:italic;}
.cp-tabs{display:grid;grid-template-columns:repeat(6, minmax(0, 1fr));gap:10px;}
.cp-tabs button{height:40px;border-radius:10px;border:1px solid #E2E8F0;background:#fff;color:#1A2238;font:700 12.5px 'Plus Jakarta Sans', Inter, sans-serif;cursor:pointer;padding:0 6px;line-height:1.15;}
.cp-tabs button:hover{border-color:#E8B84B;}
.cp-tabs button.on{background:#1A2238;color:#fff;border-color:#1A2238;}
.cp-card{background:#fff;border-radius:14px;border:1px solid #E2E8F0;border-top:3px solid #E8B84B;box-shadow:0 4px 20px rgba(26,34,56,.06);padding:20px 28px;color:#1E293B;font-size:15px;line-height:1.6;font-weight:500;}
.cp-eye{font-size:12px;font-weight:700;color:#B45309;}
.cp-card h2{font-family:Merriweather, Georgia, serif;font-weight:700;font-size:21px;color:#1A2238;margin:4px 0 12px;}
.cp-card h4{margin:12px 0 4px;color:#1A2238;font-size:15px;}
.cp-card p{margin:0 0 10px;}
.cp-hl{color:#B45309;font-weight:700;}
.cp-kv{display:grid;grid-template-columns:minmax(140px, max-content) 1fr;gap:4px 18px;margin:0 0 10px;}
.cp-kv dt{color:#64748B;font-weight:700;font-size:13.5px;} .cp-kv dd{margin:0;font-weight:600;}
.cp-list{margin:0 0 10px;padding-left:20px;} .cp-list li{margin:3px 0;}
.cp-note{background:#FFFBEB;border:1px solid #FDE68A;border-radius:8px;padding:8px 12px;font-size:14px;}
.cp-key{background:#EFF6FF;border:1px solid #BFDBFE;border-radius:8px;padding:8px 12px;margin-top:8px;font-size:14px;}
.cp-t{width:100%;border-collapse:collapse;font-size:14px;} .cp-t th{text-align:left;background:#F4F6F9;color:#1A2238;padding:6px 10px;font-size:12.5px;text-transform:uppercase;letter-spacing:.03em;}
.cp-t td{padding:5px 10px;border-bottom:1px solid #E2E8F0;} .cp-t .m{text-align:right;font-variant-numeric:tabular-nums;}
.cp-2{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
@media (max-width:999px){ .cp-tabs{grid-template-columns:repeat(2, minmax(0, 1fr));} .cp-2{grid-template-columns:1fr;} .cp-hero{flex-direction:column;align-items:flex-start;} }
`;
  if(typeof document !== "undefined" && document.createElement && document.head && !document.getElementById("cp-style")){ const s = document.createElement("style"); s.id = "cp-style"; s.textContent = CSS; document.head.appendChild(s); }

  window.CSCaseProfile = {
    html, tabs: TABS,
    tab(k){ UI.tab = k; if(window.render) window.render(); },
    pick(id){ UI.pick = id; if(window.render) window.render(); }
  };
})();
