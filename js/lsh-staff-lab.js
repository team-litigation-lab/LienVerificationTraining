/* 🧑‍💼 lsh-staff-lab.js — the Practice Lab sessions staff do in place of the demos (js/lsh-staff-demos.js puts them in the days).
   Each is a whole task from opening the file to the last entry, scored as it is worked and taken again as often as they like.
   Played by the course's practice engine (window.CS_PRACTICE; the step kinds are described in js/cs-practice.js). Every name,
   firm and figure is made up. The same file is in Settlements & Closing, Lien Negotiator and Lien Verification. */
(function(){
"use strict";
var P = window.CS_PRACTICE = window.CS_PRACTICE || {}, ME = " ?\\([a-z][a-z .'-]*\\)$";
P["staff-lv"] = {
  title: "Practice Lab: Send a Lien Balance Verification Request",
  intro: "Work one request from the first click to the reply. Open the right file, check the letter, name it, send it, save it, log it, then deal with what comes back. Where it says (your first name), type your own.",
  scenarios: [
    { title: "Nora Ellison · Send the request",
      brief: ["Client: Nora Ellison · Case No. 26-0931 · DOL 03/20/2026 · DOB 09/14/1988 · Claim No. HG-204417",
        "Case list: a second Nora Ellison matter is open, Case No. 24-0112 · DOL 08/02/2024",
        "Task: Send an LV request for the 03/20/2026 crash to the lien holder on the imaging bill",
        "Meds tab: Lakeside Imaging treated her · DOS 04/06/2026 · billed $3,960.00 · lien held by Harbor Medical Funding",
        "Contact card: Harbor Medical Funding, lien desk · liens@harborfunding.example",
        "Draft letter: Nora Ellison · DOL 03/02/2026 · DOB 09/14/1988 · Claim No. HG-204417 · DOS 04/06/2026 · $3,960.00",
        "Today: 01/11/2027"],
      steps: [
        { t: "choice", q: "Two matters are open for Nora Ellison. Which one do you work in?", options: [
          { a: "Case No. 24-0112, because it was opened first", fb: "That crash was on 08/02/2024. The task is for the 03/20/2026 crash: Case No. 26-0931." },
          { a: "Case No. 26-0931, because its DOL matches the task", ok: true, fb: "Right. When a client has more than one matter, the DOL tells you which one you're in." },
          { a: "Either one: the client is the same person", fb: "Each matter has its own bills and liens. Match the DOL: Case No. 26-0931." }] },
        { t: "choice", q: "Who does the request go to?", options: [
          { a: "Lakeside Imaging, because it treated her", fb: "Lakeside gave the treatment, but the lien is held by Harbor Medical Funding. The holder confirms the balance." },
          { a: "Nora, so she can ask for her balance", fb: "Verifying the balance is our job, in writing, with the lien holder: Harbor Medical Funding." },
          { a: "Harbor Medical Funding, because it holds the lien", ok: true, fb: "Right. The provider and the lien holder can be two different companies. The request goes to whoever holds the lien." }] },
        { t: "choice", q: "Compare the draft letter with the file. What has to be fixed before it goes out?", options: [
          { a: "The date of loss", ok: true, fb: "Right. The draft says 03/02/2026 and the file says 03/20/2026. Check every filled-in detail against the file." },
          { a: "The date of birth", fb: "The date of birth matches. The DOL doesn't: the draft says 03/02/2026 and the file says 03/20/2026." },
          { a: "Nothing: the template filled itself in", fb: "Templates can fill in a wrong detail. The DOL should be 03/20/2026, not 03/02/2026." }] },
        { t: "fields", q: "Name the letter and write the email's subject line. The lien holder comes first, then the provider in brackets.", fields: [
          { label: "File name", re: "^med - harbor medical funding ?\\(lakeside imaging\\) - lien balance verification 01\\.11\\.2027" + ME, answer: "MED - Harbor Medical Funding(Lakeside Imaging) - Lien Balance Verification 01.11.2027 (your first name)" },
          { label: "Subject line", re: "^nora ellison - harbor medical funding ?\\(lakeside imaging\\) - request for lien verification$", answer: "Nora Ellison - Harbor Medical Funding(Lakeside Imaging) - Request for Lien Verification" }] },
        { t: "fields", q: "It's sent. Write the two entries.", fields: [
          { label: "Notes tab", re: "^sent med - harbor medical funding ?\\(lakeside imaging\\) - lien balance verification 01\\.11\\.2027\\.? saved in (the )?meds and docs tab\\.? thank you\\.?" + ME, answer: "Sent MED - Harbor Medical Funding(Lakeside Imaging) - Lien Balance Verification 01.11.2027. Saved in Meds and Docs tab. Thank you. (your first name)" },
          { label: "Tasks tab", re: "^01/11/2027 -? ?sent lv request to harbor medical funding ?\\(lakeside imaging\\)\\.? saved in (the )?meds and docs tab\\.? thank you\\.?" + ME, answer: "01/11/2027 Sent LV request to Harbor Medical Funding(Lakeside Imaging). Saved in Meds and Docs tab. Thank you. (your first name)" }] },
        { t: "order", q: "Put the whole task in order.", items: ["Open the matter whose DOL matches the task", "Find who holds the lien in the Meds tab", "Fill in the letter and check it against the file", "Email it to the lien holder", "Save the letter in the Meds and Docs tab", "Log the Notes and Tasks entries"] }] },
    { title: "Nora Ellison · The reply",
      brief: ["Client: Nora Ellison · Case No. 26-0931 · DOL 03/20/2026",
        "Meds tab: Lakeside Imaging · billed $3,960.00 · lien held by Harbor Medical Funding",
        "Email from Harbor Medical Funding: “Our current balance for Nora Ellison is $4,385.00.” No ledger is attached.",
        "Today: 01/18/2027"],
      steps: [
        { t: "number", q: "How far is their balance above the bill on file?", answer: 425, tol: 0.005, unit: "$", fb: "$4,385.00 − $3,960.00 = $425.00." },
        { t: "choice", q: "What do you do about the difference?", options: [
          { a: "Change our figure to $4,385.00 and close the task", fb: "The $425.00 isn't explained yet. Ask for an itemized ledger before the figure is relied on." },
          { a: "Keep $3,960.00, since that is the bill we have", fb: "The holder claims a different amount. Both figures stay open until an itemized ledger explains the $425.00." },
          { a: "Ask in writing for an itemized ledger that explains it, and note both figures on the file", ok: true, fb: "Right. A difference is resolved in writing, and the file shows both figures until it is." }] },
        { t: "choice", who: "Harbor Medical Funding", line: "The extra $425.00 is a second scan on 05/18/2026. If you pay us this week, we can skip the paperwork.", q: "Nora's file shows no scan on 05/18/2026. What do you say?", options: [
          { a: "Thank them and add the scan to the file", fb: "Nothing on file supports that scan. Ask for the bill and record for 05/18/2026 first." },
          { a: "“Please email the bill and record for 05/18/2026. I'll take it to the attorney once we have them.”", ok: true, fb: "Right. A charge needs a bill and a record, and payment is never yours to promise." },
          { a: "“We'll pay $3,960.00 this week if you drop it.”", fb: "Offers and payments need the attorney's approval. Ask for the bill and record first." }] },
        { t: "fields", q: "A second request goes out today: the lien holder is RDG, and the treating doctor is Dr. Fabito of NPIM.", fields: [
          { label: "File name", re: "^med - rdg ?\\(npim dr\\.? fabito\\) - lien balance verification 01\\.18\\.2027" + ME, answer: "MED - RDG(NPIM Dr. Fabito) - Lien Balance Verification 01.18.2027 (your first name)" }] }] }
  ]
};
P["staff-closing"] = {
  title: "Practice Lab: Reduction Request and Closing Statement",
  intro: "Take one settled case from the reduction request to the Closing Statement. Check the bill, send the request, finish the Net Sheet and send the client their documents. Where it says (your first name), type your own.",
  scenarios: [
    { title: "Marcus Hale · The reduction request",
      brief: ["Client: Marcus Hale · DOL 02/11/2026 · Settled for $30,000.00 (BI)",
        "Bill on file: Medview Inc. · $6,650.00 · dated 07/01/2026",
        "Updated bill: Medview Inc. · $6,200.00 · dated 01/08/2027 · a duplicate charge of $450.00 was removed",
        "Note from the attorney: Ask Medview for a 40% reduction. Come back to me with whatever they offer.",
        "Today: 01/12/2027"],
      steps: [
        { t: "choice", q: "Which Medview figure does the request start from?", options: [
          { a: "$6,650.00, the bill already on file", fb: "That bill still has the duplicate charge. Use the updated bill: $6,200.00." },
          { a: "$6,200.00, the updated bill", ok: true, fb: "Right. A request built on an old bill asks for the wrong amount." },
          { a: "$5,750.00, taking the duplicate off again", fb: "The $450.00 is already off the updated bill. Start from $6,200.00." }] },
        { t: "number", q: "What amount do you ask Medview to accept?", answer: 3720, tol: 0.005, unit: "$", fb: "40% of $6,200.00 is $2,480.00. $6,200.00 − $2,480.00 = $3,720.00." },
        { t: "fields", q: "Save the request and start the email.", fields: [
          { label: "File name", re: "^med - medview,? inc\\.? - reduction request" + ME, answer: "MED - Medview Inc. - Reduction Request (your first name)" },
          { label: "Subject line", re: "^billing reduction request ?\\| ?hale ?,? ?marcus$", answer: "Billing Reduction Request | HALE, MARCUS" }] },
        { t: "choice", q: "What does the email itself need to say?", options: [
          { a: "Thank them for treating Marcus, give his name and DOL, ask for help reducing the bill, and point to the attached request", ok: true, fb: "Right. Polite, identified by name and DOL, with the request attached." },
          { a: "That Marcus settled for $30,000.00 and the bill is too high", fb: "The email doesn't share the settlement amount or complain. Thank them, give the name and DOL, and attach the request." },
          { a: "Only “See attached”", fb: "The billing office has to know who and what it's about: the client's name, the DOL and what you're asking for." }] },
        { t: "choice", via: "call", who: "Medview Inc. billing", line: "We can do $4,000.00, but only if you accept right now.", q: "What do you do?", options: [
          { a: "Accept: it's close to what we asked", fb: "The attorney asked to see any offer. Get it in writing and take it back." },
          { a: "Refuse and end the call", fb: "An offer is worth having. Ask for it in writing and take it to the attorney." },
          { a: "Ask for the offer in writing and take it to the attorney", ok: true, fb: "Right. The attorney decides. Your job is a clear offer in writing." }] }] },
    { title: "Marcus Hale · The final Net Sheet and Closing Statement",
      brief: ["Client: Marcus Hale · DOL 02/11/2026 · Settled for $30,000.00 (BI)",
        "Attorney fee: $10,000.00 · Case costs: $640.00",
        "Agreed in writing: Medview Inc. accepts $3,720.00",
        "Updated bill: Lyons Physical Therapy · $2,150.00 · no reduction",
        "Payoff letter: BrightPath Health Plan · final lien $1,480.00",
        "Today: 01/19/2027"],
      steps: [
        { t: "number", q: "What is the total owed to the two providers and the health plan?", answer: 7350, tol: 0.005, unit: "$", fb: "$3,720.00 + $2,150.00 + $1,480.00 = $7,350.00." },
        { t: "number", q: "What does Marcus receive?", answer: 12010, tol: 0.005, unit: "$", fb: "$30,000.00 − $10,000.00 − $640.00 − $7,350.00 = $12,010.00." },
        { t: "choice", q: "The Closing Statement you drafted shows $11,560.00 to the client. What do you do?", options: [
          { a: "Send it: the difference is small", fb: "The Closing Statement must match the final Net Sheet to the cent. Find the line that's different and correct it." },
          { a: "Change the Net Sheet so they match", fb: "The Net Sheet was built from the written figures. Check the statement line by line and correct that." },
          { a: "Compare it with the final Net Sheet line by line, correct it, and check it again", ok: true, fb: "Right. It has to match the final Net Sheet to the cent before the client sees it." }] },
        { t: "fields", q: "Save the documents and start the email to Marcus.", fields: [
          { label: "Closing Statement file name", re: "^marcus hale - closing statement" + ME, answer: "Marcus Hale - Closing Statement (your first name)" },
          { label: "Release form file name", re: "^marcus hale - settlement release form( \\(?bi\\)?)?$", answer: "Marcus Hale - Settlement Release Form BI" },
          { label: "Subject line", re: "^hale ?,? ?marcus - closing statement and settlement release form(/s|s)?$", answer: "HALE, MARCUS - Closing Statement and Settlement Release Form/s" }] },
        { t: "choice", who: "Marcus Hale", line: "Looks good to me. Can you just send my money today?", q: "He hasn't signed anything yet. What do you tell him?", options: [
          { a: "“Yes, it will go out today.”", fb: "Nothing is paid until he has signed and the settlement money has cleared. Don't promise a date." },
          { a: "“Please review and sign both documents and send them back. The payment follows once they're signed and the funds have cleared.”", ok: true, fb: "Right. Signed documents and cleared funds come first." },
          { a: "“Accounting decides. Please call them.”", fb: "He needs an answer from you: review, sign and return both documents first." }] },
        { t: "order", q: "Put the closing work in order.", items: ["Get updated bills and final payoffs", "Get each agreed reduction in writing", "Finish the final Net Sheet", "Draft the Closing Statement from it", "Send the Closing Statement and release form to the client", "Get the signed documents back"] }] }
  ]
};
})();
