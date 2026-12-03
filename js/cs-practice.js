/* ============================================================
   🎯 Practice sessions and simulations, played inside a day's steps (module kind "practice", sim: <id>).

   A sim is a run of scenarios; a scenario is a case brief and its steps, answered one at a time, each with
   feedback before the next. Step kinds:
     choice — a question (optionally a line someone says to you: who + line) and options; one is right (ok: true).
              Every option has feedback (fb). Worth 1 point.
     fields — boxes to type in (a file name, a subject line, a Notes entry …). Each box is checked against its
              rule (re: a regular expression, matched case-insensitively after the text is tidied: dashes made
              plain, spaces squeezed). Worth 1 point per box. answer: what a right answer looks like.
     number — a figure to work out. answer, tol (how close counts), unit ("$" or "%"). Worth 1 point.
     order  — steps to put in order (items, listed in the right order; the page shuffles them). Worth 1
              point per item in its right place.
   The score is the points earned out of the points there are, out of 100. Each run is saved to the trainee's
   progress:<id> as practice[<module id>] = { best, last, runs, at }, and Admin → Trainees → ✍️ Answers shows it.
   ============================================================ */
window.CS_PRACTICE = {
  lv: {
    title: "LV Request Drill",
    intro: "Three of John Doe's lien balance verification requests, worked the way the LV Guide sets them out: draft, name, send and log each one, then check what comes back. Today's date in these cases is 11/26/2026, and (your first name) is your own first name.",
    scenarios: [
      {
        title: "John Doe · Riverside Orthopedics",
        brief: ["Client: John Doe · DOB 04/18/1985 · DOL 06/03/2026 · Claim No. AC-552871 · Case No. 26-0418",
          "Meds tab: Riverside Orthopedics, treating on a lien",
          "Dates of service: 06/10/2026 – 09/22/2026 · Amount billed to date: $7,850.00",
          "Riverside's billing office takes requests by e-mail: billing@riversideortho.example",
          "Today: 11/26/2026"],
        steps: [
          { t: "choice", q: "You open John's file in the CMS to start the request. Where do you build the letter?", options: [
            { a: "Meds tab → Medical LOR & Lien Balance Verification → Lien BV for Provider and Lien Holder → the \"Lien BV v2 – Provider and Lien Holder (Date)\" template", ok: true, fb: "Right. Start from Riverside's entry in the Meds tab and use the Lien BV v2 template, so every request looks the same and nothing is left out." },
            { a: "Write a fresh e-mail to the billing office from your inbox", fb: "The request is built in the CMS from the Lien BV v2 template in the Meds tab, so it's on file and complete." },
            { a: "Re-use the Letter of Representation that went to Riverside at intake", fb: "An LOR announces representation; it doesn't ask for a balance. Use the Lien BV v2 template in the Meds tab." }
          ] },
          { t: "choice", q: "Your draft shows John's name, the DOL and Riverside's name. What else goes in before it's sent?", options: [
            { a: "John's claim number, date of birth and case number, the dates of service, and the amount claimed to date", ok: true, fb: "Right. The billing office needs enough to find the account and check the figure: full name, claim number, DOB, case number, the dates of service and the amount claimed." },
            { a: "Nothing: the name and DOL are enough to find him", fb: "A name and DOL often aren't enough. Add the claim number, DOB, case number, dates of service and the amount claimed." },
            { a: "The settlement amount, so they know what's available", fb: "An LV request asks for the balance; it doesn't share the settlement. Add the identifiers and service details instead." }
          ] },
          { t: "fields", q: "Name the file and write the e-mail's subject line.", fields: [
            { label: "File name", re: "^med - riverside orthopedics - lien balance verification 11\\.26\\.2026 \\([a-z][a-z .'-]*\\)$", answer: "MED - Riverside Orthopedics - Lien Balance Verification 11.26.2026 (your first name)" },
            { label: "Subject line", re: "^john doe - riverside orthopedics - request for lien verification$", answer: "John Doe - Riverside Orthopedics - Request for Lien Verification" }
          ] },
          { t: "fields", q: "The request is sent. Write the Notes and Tasks entries.", fields: [
            { label: "Notes tab", re: "^sent med - riverside orthopedics - lien balance verification 11\\.26\\.2026\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "Sent MED - Riverside Orthopedics - Lien Balance Verification 11.26.2026. Saved in Meds and Docs tab. Thank you. (your first name)" },
            { label: "Tasks tab", re: "^11/26/2026 sent lv request to riverside orthopedics\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "11/26/2026 Sent LV request to Riverside Orthopedics. Saved in Meds and Docs tab. Thank you. (your first name)" }
          ] },
          { t: "order", q: "Put Riverside's request in order, from the file to the tracker.", items: [
            "Locate Riverside Orthopedics in the Meds tab",
            "Open the Lien BV v2 template",
            "Fill in John's identifiers, the dates of service and the amount",
            "E-mail the request with the subject line",
            "Save the letter in the Meds and Docs tab",
            "Log the Notes and Tasks entries",
            "Update the Balance Verification Tracker"
          ] }
        ]
      },
      {
        title: "John Doe · Coastal Pain Center (NPIM)",
        brief: ["Client: John Doe · DOL 06/03/2026",
          "Lien holder: Coastal Pain Center, an NPIM provider · Treating doctor: Dr. Alvarez",
          "Today: 11/26/2026"],
        steps: [
          { t: "fields", q: "Name the file. Remember the NPIM rule.", fields: [
            { label: "File name", re: "^med - coastal pain center ?\\(npim dr\\.? alvarez\\) - lien balance verification 11\\.26\\.2026 \\([a-z][a-z .'-]*\\)$", answer: "MED - Coastal Pain Center(NPIM Dr. Alvarez) - Lien Balance Verification 11.26.2026 (your first name)" }
          ] },
          { t: "choice", q: "How do you send the request?", options: [
            { a: "By e-mail or e-filing, then apply the Notes and Tasks templates", ok: true, fb: "Right: e-mail or e-filing, and the request isn't done until Notes and Tasks are logged." },
            { a: "By phone, and log it later in the week", fb: "An LV request is sent in writing (e-mail or e-filing) and logged the same day." },
            { a: "Ask John to call the provider for his balance", fb: "Verifying the lien balance is our job, in writing, so the figure is on file." }
          ] },
          { t: "choice", q: "You're writing the Notes entry. Where does the internal link go?", options: [
            { a: "On the filename: highlight it, right-click and paste the internal link", ok: true, fb: "Right. The link sits on the filename, not loose in the entry." },
            { a: "At the end of the entry, after your name", fb: "Highlight the filename itself and paste the internal link there." },
            { a: "Nowhere: the Notes entry is text only", fb: "The Notes entry links the saved file: on the filename." }
          ] },
          { t: "choice", who: "Coastal Pain Center billing", line: "I can see John Doe's account. His balance is $3,240.00. I can't e-mail a ledger until next week.", q: "What do you do with the figure?", options: [
            { a: "Send a confirmation e-mail that puts the $3,240.00 in writing, and keep the request open until the ledger comes", ok: true, fb: "Right. A balance given by phone isn't documentation. Confirm it in writing so the file has a record." },
            { a: "Enter $3,240.00 on the tracker as verified and close the request", fb: "A phone figure isn't verified until it's in writing. Send a confirmation e-mail first." },
            { a: "Ignore it and wait for the ledger", fb: "Use what you were told: confirm it in writing now, and check it against the ledger when it arrives." }
          ] },
          { t: "number", q: "The Final Lien Ledger arrives: charges $450.00 (06/12/2026 consult) + $3,800.00 (07/08/2026 lumbar ESI) + $350.00 (08/19/2026 follow-up) + $1,000.00 (09/16/2026 trigger point injections); PIP payment 07/20/2026 $1,960.00; contractual adjustment 08/01/2026 $400.00. The ledger's \"Balance due\" says $3,640.00. Work the balance yourself: what should it be?", answer: 3240, tol: 0.01, unit: "$", fb: "$450.00 + $3,800.00 + $350.00 + $1,000.00 = $5,600.00 in charges. $5,600.00 − $1,960.00 − $400.00 = $3,240.00. That matches the phone figure; the ledger's $3,640.00 left out the $400.00 adjustment." },
          { t: "choice", q: "The ledger says $3,640.00, but its own lines come to $3,240.00. It's also unsigned. What do you do?", options: [
            { a: "Raise the $400.00 discrepancy with Coastal, and ask for a corrected, signed and dated ledger before you save it as final", ok: true, fb: "Right. Check the client's name, the provider, the last day of treatment, the final balance and the date signed. A ledger with a discrepancy is never filed as final." },
            { a: "Save it as final: it's the provider's document", fb: "The final ledger is a reference for closing the case. A $400.00 error and no signature date means it isn't final yet." },
            { a: "Correct the balance on the ledger yourself and save it", fb: "Never edit the provider's ledger. Ask Coastal to send a corrected, signed one." }
          ] }
        ]
      },
      {
        title: "John Doe · Two liens for one MRI",
        brief: ["Two lien letters are on John's file for the same service:",
          "Metro Imaging · DOS 07/15/2026 · MRI lumbar spine · Invoice #4471 · $2,400.00",
          "RDG Holdings, LLC · \"Assignee of Metro Imaging\" · DOS 07/15/2026 · Invoice #4471 · $2,400.00",
          "Today: 11/26/2026"],
        steps: [
          { t: "number", q: "If both letters were paid as written, how much would leave John's settlement for this one MRI?", answer: 4800, tol: 0.01, unit: "$", fb: "$2,400.00 × 2 = $4,800.00: John would pay the same $2,400.00 bill twice. Only one lien holder is valid for one set of services." },
          { t: "choice", q: "What do you do first?", options: [
            { a: "Ask both for their lien documentation (the lien agreement and the proof of assignment), and confirm with Metro Imaging who now holds the debt", ok: true, fb: "Right. Compare the documents' dates and details, and let the original provider confirm the assignment, so only the legitimate lien holder is paid." },
            { a: "Pay Metro Imaging: it's the provider that did the MRI", fb: "If Metro sold the invoice, its right to be paid moved to RDG. Check the assignment before you pay anyone." },
            { a: "Split the $2,400.00 between them", fb: "Only one of them is owed. Find out which one from the documents and the original provider." }
          ] },
          { t: "choice", who: "Metro Imaging billing", line: "We sold invoice #4471 to RDG Holdings on 08/01/2026. Our balance for John Doe is zero.", q: "What do you do?", options: [
            { a: "Ask Metro to confirm the zero balance and the sale in writing, and send the LV request to RDG Holdings", ok: true, fb: "Right. Get Metro's zero balance in writing for the file, and verify the balance with RDG, the lien holder now." },
            { a: "Note it on the tracker and close Metro's lien", fb: "A zero balance given by phone still needs to be confirmed in writing before the lien is closed." },
            { a: "Send the LV request to Metro anyway", fb: "Metro no longer holds the debt. The request goes to RDG Holdings." }
          ] },
          { t: "fields", q: "Write the request to RDG Holdings: the file name (the lien holder, then the provider), the subject line and the Tasks entry.", fields: [
            { label: "File name", re: "^med - rdg holdings(,? llc)? ?\\(metro imaging\\) - lien balance verification 11\\.26\\.2026 \\([a-z][a-z .'-]*\\)$", answer: "MED - RDG Holdings(Metro Imaging) - Lien Balance Verification 11.26.2026 (your first name)" },
            { label: "Subject line", re: "^john doe - rdg holdings(,? llc)? - request for lien verification$", answer: "John Doe - RDG Holdings - Request for Lien Verification" },
            { label: "Tasks tab", re: "^11/26/2026 sent lv request to rdg holdings(,? llc)?\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "11/26/2026 Sent LV request to RDG Holdings. Saved in Meds and Docs tab. Thank you. (your first name)" }
          ] },
          { t: "choice", q: "It's your recorded LV demo. At 38 minutes the request is sent, but Notes and Tasks aren't logged yet. What do you do?", options: [
            { a: "Log the Notes and Tasks entries now, with the link on the filename, and finish inside 45 minutes", ok: true, fb: "Right. The request isn't done until it's logged, and the ideal time is 45 minutes: going beyond it is a significant deduction." },
            { a: "Stop: the letter is sent, so the demo is complete", fb: "Logging is part of the request, and the demo grades the Notes and Tasks templates. Finish them." },
            { a: "Re-draft the letter to make it perfect, however long it takes", fb: "The letter is sent. Log Notes and Tasks, and keep inside 45 minutes." }
          ] }
        ]
      }
    ]
  },

  plans: {
    title: "Health Subrogation Simulation",
    intro: "Three of John Doe's health plan liens: work Global Health Blue-Shield's Notice of Lien to the final payoff, set up and audit Peach State's claim, then handle the ERISA and government plan letters that land on the file.",
    scenarios: [
      {
        title: "Global Health Blue-Shield: Notice of Lien to final payoff",
        brief: ["Client: John Doe · Date of loss: 02/14/2026",
          "Global Health Blue-Shield's Subrogation Dept. asserts a First-Priority Lien for DOS 02/14/2026 – 05/30/2026:",
          "02/14/2026 Metro General ER · Emergency trauma care · $4,200.00",
          "03/10/2026 Metropolis Radiology · MRI lumbar/cervical · $850.00",
          "05/12/2026 Metro Surgical Ctr · Microdiscectomy (facility) · $6,150.00",
          "\"Do not issue settlement proceeds without a final payoff letter from this office.\""],
        steps: [
          { t: "number", q: "Check the plan's total. What does the lien come to?", answer: 11200, tol: 0.01, unit: "$", fb: "$4,200.00 + $850.00 + $6,150.00 = $11,200.00. It matches the notice's total, so save it in the health insurance tab and update the lien amount." },
          { t: "choice", who: "Member services", line: "Thanks for calling. Can you give me the other driver's insurance company and claim number?", q: "What do you say?", options: [
            { a: "You can't give out the defendant's insurance or claim number; you're calling about sending the LOR and HIPAA and whether they handle subrogation", ok: true, fb: "Right. Never provide the defendant's insurance, claim number or other pertinent information." },
            { a: "Give it to them: it helps the plan", fb: "Do not provide the defendant's insurance, claim number or other pertinent information." },
            { a: "Hang up", fb: "Stay on the call: you need to know how to send the LOR and HIPAA, and whether they handle subrogation." }
          ] },
          { t: "choice", q: "John's orthopedic bill shows Global Health paid $1,320.00 on 04/02/2026, but that claim isn't on the lien. What do you send?", options: [
            { a: "An Abundance Letter with the medical bill", ok: true, fb: "Right. When a bill shows a health insurance payment that isn't on the lien, send an Abundance Letter with the bill." },
            { a: "A Removal Request", fb: "A Removal Request takes an unrelated claim off. This one is related and missing." },
            { a: "Nothing: a smaller lien is better for the client", fb: "Every related claim belongs on the lien. Leaving one off now means a surprise at the final payoff." }
          ] },
          { t: "choice", q: "The updated ledger adds a 01/20/2026 dermatology visit, $1,450.00, from before the accident. What do you do?", options: [
            { a: "Send a Subrogation Removal Request for the unrelated claim", ok: true, fb: "Right. Unrelated claims come off the lien with a Removal Request." },
            { a: "Leave it: the plan decides what's on its lien", fb: "Dates and services must link to the incident. Ask for the unrelated claim to be removed." },
            { a: "Subtract it yourself on the Net Sheet", fb: "Get it removed in writing by the plan; the Net Sheet follows the plan's corrected lien." }
          ] },
          { t: "number", q: "Global Health's corrected ledger adds the $1,320.00 orthopedic claim and removes the dermatology visit. What is the lien now?", answer: 12520, tol: 0.01, unit: "$", fb: "$11,200.00 + $1,320.00 = $12,520.00 (the $1,450.00 dermatology visit is off). Save the corrected ledger and update the lien amount." },
          { t: "choice", q: "A $38.00 pharmacy charge looks unrelated, but proving it means requesting records that take weeks. What do you do?", options: [
            { a: "Weigh the cost-benefit: if removing it costs more time than it's worth, let it go and note why", ok: true, fb: "Right. Pick your battles: some bills cost more in time to remove than they're worth." },
            { a: "Always fight every unrelated charge, whatever it takes", fb: "Do a cost-benefit analysis: a $38.00 charge isn't worth weeks of records requests." },
            { a: "Ask the client to pay it separately", fb: "Weigh whether it's worth removing; don't hand the client a bill." }
          ] },
          { t: "choice", q: "The case moves to settlement. What's next with Global Health?", options: [
            { a: "Request the final lien (with the settlement information if they ask), and update the disbursement sheet", ok: true, fb: "Right. The final lien letter confirms the amount to repay; no proceeds go out without the final payoff letter." },
            { a: "Pay the $12,520.00 on the corrected ledger", fb: "A ledger isn't a final payoff. Request the final lien first." },
            { a: "Disburse to the client and pay Global Health later", fb: "The notice is clear: no settlement proceeds without a final payoff letter." }
          ] },
          { t: "choice", who: "Global Health Subrogation Dept.", line: "We can't accept your reduction as asked. We'll take $9,000.00 if you send us the settlement information.", q: "The attorney approved up to $9,500.00 for Global Health. What do you do?", options: [
            { a: "It's within your approved figure: send the settlement information and get $9,000.00 confirmed in a written final payoff letter", ok: true, fb: "Right. A counter offer inside the approved figure can be accepted, but nothing is paid until the agreed amount is in writing." },
            { a: "Pay $9,000.00 today so the offer doesn't lapse", fb: "No payment goes out on a verbal figure. Get the $9,000.00 in a final payoff letter first." },
            { a: "Refuse: you asked for a bigger reduction", fb: "$9,000.00 is inside what the attorney approved. Accept it, in writing, rather than risk the counter offer." }
          ] }
        ]
      },
      {
        title: "Peach State Health Plan: set up and audit",
        brief: ["New file. Client: John Doe · Date of loss: 03/14/2026",
          "Intake MVA questionnaire: taken by ambulance to the ER · HI card: Peach State Health Plan, fully insured group policy GRP-41208",
          "Six weeks later, Peach State's itemization claims $2,070.00:",
          "03/14/2026 Emergency department · $1,240.00 · 03/28/2026 Orthopedic visit · $410.00",
          "01/09/2026 Annual physical · $210.00 · 04/11/2026 Physical therapy · $210.00"],
        steps: [
          { t: "order", q: "Put Peach State's setup in order, from the new case to the final lien.", items: [
            "Check the intake for the MVA questionnaire",
            "Confirm whether the client was transported to the hospital",
            "Get the health insurance information from member services",
            "Set up the health subro in the CMS",
            "Generate the Letter of Subrogation with the signed HIPAA",
            "Send the letter with the HI card",
            "Confirm receipt within 15 to 30 days",
            "Review the subro lien against the bills",
            "Request the final lien when the case moves to settlement"
          ] },
          { t: "choice", who: "Peach State Subrogation", line: "We received your letter. We can't open the file without the first-party and third-party insurance information.", q: "What do you send?", options: [
            { a: "A Lien Protection Letter, guaranteeing the lien will be settled when the case resolves", ok: true, fb: "Right. When a company requires 1P/3P information, the Lien Protection Letter protects their claim without handing over the defendant's insurance details." },
            { a: "The defendant's carrier and claim number", fb: "Don't share the defendant's auto insurance details. Send a Lien Protection Letter instead." },
            { a: "Nothing until they open the file", fb: "Without a case set up, there's no lien to review later. Send the Lien Protection Letter." }
          ] },
          { t: "number", q: "Audit the itemization against the date of loss. What should Peach State's corrected lien be?", answer: 1860, tol: 0.01, unit: "$", fb: "The 01/09/2026 annual physical ($210.00) is before the accident and unrelated. $2,070.00 − $210.00 = $1,860.00. Request the corrected lien in writing." },
          { t: "number", q: "The case settles for $15,000.00: fee $5,000.00 (33⅓%), costs $400.00. Peach State is fully insured, so the state's common-fund rule lets you ask it to share the procurement costs pro rata. What payoff do you ask for?", answer: 1190.4, tol: 0.5, unit: "$", fb: "($5,000.00 + $400.00) ÷ $15,000.00 = 36%. $1,860.00 × (1 − 0.36) = $1,190.40. That's the ask, with the math shown." },
          { t: "choice", q: "You have the corrected lien and the pro-rata figure. How do you ask?", options: [
            { a: "Send the reduction request in writing with the reason and the math, and get the agreed figure back in writing", ok: true, fb: "Right. A reduction needs a reason and supporting documents, in writing, and a written confirmation back." },
            { a: "Call and ask them nicely to lower it", fb: "'Asking nicely' is not a reduction. Put the reason and the math in writing." },
            { a: "Pay $1,860.00 so the file can close", fb: "The state's rules give John a reduction argument. Request it first." }
          ] }
        ]
      },
      {
        title: "The letters on the file: ERISA and government plans",
        brief: ["Three more of John Doe's files, one letter each:",
          "File A · EOB: \"Administered by BCBS of Georgia · Plan Sponsor: Hartwell Logistics, Inc. · Self-funded group health plan\"",
          "File B · Settlement $60,000.00 · Fee $20,000.00 · Costs $1,500.00 · Medicare Conditional Payment Letter: $9,400.00, including $650.00 of diabetic supplies dated 11/2025, before the accident",
          "File C · Notice of Lien: State Department of Community Health (Medicaid) · Recipient: John Doe"],
        steps: [
          { t: "choice", q: "The EOB shows a self-funded employer plan. What do you do before any reduction talk?", options: [
            { a: "Request the plan documents (the SPD and the full plan document) and an itemized lien, and flag the ERISA lien to the attorney", ok: true, fb: "Right. A self-funded plan's rights come from its plan document, so get it first. Narrow unrelated charges, and negotiate only with approval." },
            { a: "Cite the state's made-whole rule in a reduction letter", fb: "Federal ERISA can override state lien rules, and made-whole may not apply. Get the plan documents first." },
            { a: "Tell John it's an ERISA lien so he can't reduce it", fb: "Don't promise outcomes or share ERISA opinions with the client. Gather the plan documents and escalate to the attorney." }
          ] },
          { t: "choice", q: "What do you do with Medicare's Conditional Payment Letter?", options: [
            { a: "Dispute the $650.00 of unrelated supplies with records, then wait for Medicare's final demand before disbursing", ok: true, fb: "Right. Review the CPL for unrelated services, dispute them with records, and hold the amount until the final demand. An unpaid Medicare lien can cost up to three times the amount." },
            { a: "Pay the $9,400.00 now and close Medicare out", fb: "The CPL isn't the final amount, and $650.00 of it is unrelated. Dispute it and wait for the final demand." },
            { a: "Disburse and let Medicare bill John", fb: "Medicare's claim follows the settlement, and the firm can be liable. Resolve it before money goes out." }
          ] },
          { t: "number", q: "After the dispute, Medicare's related payments are $8,750.00. Its final demand takes off its share of the procurement costs (fee + costs, as a share of the settlement). Estimate the final demand.", answer: 5614.58, tol: 0.5, unit: "$", fb: "($20,000.00 + $1,500.00) ÷ $60,000.00 = 35.83%. $8,750.00 × 35.83% = $3,135.42 is Medicare's share of the costs. $8,750.00 − $3,135.42 = $5,614.58. Check it against the final demand letter when it arrives." },
          { t: "choice", who: "State Medicaid Recovery Unit", line: "Before we can give you a final lien amount, we need the settlement details.", q: "What goes to the Medicaid Recovery Unit?", options: [
            { a: "The settlement breakdown: the total recovery, the attorney fees and the case expenses", ok: true, fb: "Right. Medicaid uses the breakdown to set its final lien under the state's rules. After you pay it, get the lien release." },
            { a: "Only the gross settlement amount", fb: "Medicaid needs the full breakdown (total recovery, fees and expenses) to work out the final lien." },
            { a: "Nothing: Medicaid's notice amount is final", fb: "The notice isn't the final amount. Send the settlement details and get the final lien in writing." }
          ] }
        ]
      }
    ]
  },

  negotiation: {
    title: "Reduction Call Simulation",
    intro: "John Doe's case has settled, and Riverton Spine & Rehab wants to be paid in full. Square the bill and work out the figures, take the call with the billing office, then work the payoff letter that comes back.",
    scenarios: [
      {
        title: "Square the bill and run the numbers",
        brief: ["Client: John Doe · DOL 05/02/2026 · Gross settlement: $25,000.00",
          "Attorney fee (33⅓%): $8,333.33 · Case costs: $650.00 · Other agreed lien (health plan): $2,100.00",
          "Riverton Spine & Rehab ledger: charges $9,850.00 · PIP payment 08/14/2026 $2,000.00 · adjustment $450.00 · balance $7,400.00",
          "PIP log, Riverton: 08/14/2026 $2,000.00 · 10/15/2026 $1,000.00"],
        steps: [
          { t: "number", q: "Square Riverton's bill with the PIP log (charges − PIP − other payments − adjustments). What does John owe Riverton?", answer: 6400, tol: 0.01, unit: "$", fb: "$9,850.00 − $3,000.00 PIP − $0.00 − $450.00 = $6,400.00. The PIP log shows a second payment Riverton hasn't posted." },
          { t: "choice", q: "Riverton's ledger says $7,400.00. What do you do?", options: [
            { a: "Use the squared $6,400.00 on the Net Sheet, and ask Riverton to post the 10/15/2026 PIP payment and send an updated ledger", ok: true, fb: "Right. The provider's ledger can lag behind the PIP log. Ask for the updated bill so the figures agree in writing." },
            { a: "Use $7,400.00: it's the provider's figure", fb: "Squaring with the PIP log shows $1,000.00 Riverton hasn't posted. Don't negotiate from an overstated balance." },
            { a: "Ask John whether he paid Riverton anything", fb: "The PIP log already shows the missing payment. Get Riverton to post it." }
          ] },
          { t: "number", q: "The procurement costs (fee + costs) are what share of the gross settlement? (to two decimals)", answer: 35.93, tol: 0.02, unit: "%", fb: "($8,333.33 + $650.00) ÷ $25,000.00 = 35.93%." },
          { t: "number", q: "A pro-rata reduction asks the provider to share those costs. What payoff do you ask for?", answer: 4100.27, tol: 1, unit: "$", fb: "$6,400.00 × $16,016.67 ÷ $25,000.00 = $4,100.27. That's the ask, with the math shown." }
        ]
      },
      {
        title: "The call: Tammy Greer, Riverton Spine & Rehab",
        brief: ["You're calling Riverton's billing office about John Doe's balance of $6,400.00.", "The max offer the attorney approved on the Net Sheet for Riverton is $4,600.00."],
        steps: [
          { t: "choice", who: "Tammy Greer", line: "Riverton Spine & Rehab billing, this is Tammy.", q: "How do you open?", options: [
            { a: "Give your name and firm, John Doe's full name and DOL, and say you're calling about a reduction of the balance on a settled case", ok: true, fb: "Right. Identify the client and DOL first, so she can find the account, then say why you're calling." },
            { a: "\"Can you lower our client's bill?\"", fb: "She can't find the account without the client's name and DOL, and you haven't given a reason." },
            { a: "\"If you don't reduce it, the client won't be able to pay anything.\"", fb: "Don't open with pressure. Identify the case, then make the request with its reason." }
          ] },
          { t: "choice", who: "Tammy Greer", line: "We don't usually reduce more than 10%.", q: "What do you say?", options: [
            { a: "Explain the limited settlement and the pro-rata math, and offer to send the request in writing", ok: true, fb: "Right. The reason and the math are what move a provider: a limited settlement shared fairly among the liens." },
            { a: "Accept 10% to keep things friendly", fb: "10% leaves $5,760.00, above your max offer. Make the case with the math first." },
            { a: "Tell her John will pay the rest himself later", fb: "That's not your call to make, and it leaves the client exposed. Negotiate the balance." }
          ] },
          { t: "fields", who: "Tammy Greer", line: "Send me something in writing and I'll take it to my manager.", q: "Name the Bill Reduction Request and write the e-mail's subject line.", fields: [
            { label: "File name", re: "^med - riverton spine (&|and) rehab - reduction request \\([a-z][a-z .'-]*\\)$", answer: "MED - Riverton Spine & Rehab - Reduction Request (your first name)" },
            { label: "Subject line", re: "^billing reduction request ?\\| ?doe,? john$", answer: "Billing Reduction Request | DOE, JOHN" }
          ] },
          { t: "choice", q: "John told you he's behind on rent since the accident. Should the request include a hardship letter?", options: [
            { a: "Only with John's consent, using no more health information than needed, alongside the settlement amount and the pro-rata math", ok: true, fb: "Right. Hardship is something providers weigh, but the letter goes only with the client's consent." },
            { a: "Yes: write it from what he told you and send it", fb: "A hardship letter is sent with the client's consent. Ask John first." },
            { a: "No: hardship never matters to a provider", fb: "Client hardship is one of the things providers weigh. It can go in, with John's consent." }
          ] },
          { t: "choice", who: "Tammy Greer", line: "My manager can do $4,800.00.", q: "Your max offer is $4,600.00. What do you do?", options: [
            { a: "Counter within your max offer, restating the reason and the math", ok: true, fb: "Right. $4,800.00 is above your max offer, so you can't accept it. Counter, and escalate to the attorney if they won't move." },
            { a: "Accept: it's a big reduction from $6,400.00", fb: "It's above the max offer on your Net Sheet. Accepting it changes the client's net without approval." },
            { a: "Hang up and pay the full balance", fb: "Keep negotiating within your authority. Paying in full gives the client's money away." }
          ] },
          { t: "choice", who: "Tammy Greer", line: "Fine, $4,500.00. We're done here.", q: "Before you close the call?", options: [
            { a: "Ask for the agreed $4,500.00 in a written payoff letter, and update the Net Sheet when it arrives", ok: true, fb: "Right. No written payoff, no reduction: the closing statement uses the figure in the letter." },
            { a: "Thank her and put $4,500.00 on the closing statement", fb: "Get it in writing first. A verbal figure isn't a payoff." },
            { a: "Tell John the bill is settled", fb: "Not until you have the written payoff and the balance is paid from the settlement." }
          ] }
        ]
      },
      {
        title: "The payoff letter",
        brief: ["Riverton Spine & Rehab, letter dated 11/24/2026:",
          "\"Riverton Spine & Rehab agrees to accept $4,500.00 as payment in full for services to John Doe, DOL 05/02/2026, provided payment is received within 30 days of the date of this letter.\"",
          "Lakeside Chiropractic, John's other provider, has refused any reduction on its $1,200.00 bill, by phone, after your written request, and on supervisor review."],
        steps: [
          { t: "number", q: "By what percentage did you reduce Riverton's squared balance? (to two decimals)", answer: 29.69, tol: 0.02, unit: "%", fb: "($6,400.00 − $4,500.00) ÷ $6,400.00 = 29.69%: $1,900.00 more for John." },
          { t: "number", q: "Update the Net Sheet: settlement $25,000.00, fee $8,333.33, costs $650.00, health plan $2,100.00, Riverton $4,500.00, Lakeside $1,200.00. What is John's net?", answer: 8216.67, tol: 0.01, unit: "$", fb: "$25,000.00 − $8,333.33 − $650.00 − $2,100.00 − $4,500.00 − $1,200.00 = $8,216.67." },
          { t: "choice", q: "The settlement funds may not clear before 12/24/2026. What do you do about Riverton's 30-day window?", options: [
            { a: "Track the deadline, and if payment can't reach Riverton by 12/24/2026, ask in writing for the payoff to be extended before it lapses", ok: true, fb: "Right. A payoff can go out of date. Keep the agreed figure alive in writing rather than lose the reduction." },
            { a: "Pay Riverton before the funds clear, so you don't miss the window", fb: "Nothing is paid before the funds clear in trust. Ask for an extension instead." },
            { a: "Do nothing: an agreed reduction can't be withdrawn", fb: "The letter makes the reduction conditional on payment within 30 days. Watch the date." }
          ] },
          { t: "choice", q: "Lakeside won't move after the call, the written request and supervisor review. What's next?", options: [
            { a: "Escalate to the attorney with the request, the math and Lakeside's responses", ok: true, fb: "Right. When a provider won't move, the next step is the attorney, with the paper trail." },
            { a: "Offer Lakeside less than the bill on your own, to close it", fb: "Offers outside what's been approved aren't yours to make. Escalate to the attorney." },
            { a: "Leave Lakeside off the Net Sheet until it agrees", fb: "Every bill and lien belongs on the Net Sheet. Keep it at $1,200.00 and escalate." }
          ] }
        ]
      }
    ]
  },

  settlement: {
    title: "Settlement Negotiation Simulation",
    intro: "An offer comes in on John Doe's case. Prepare what the attorney needs, handle John's questions, and review the release, keeping to your role: the amount, offers and counteroffers are the attorney's decisions, and whether to settle is John's.",
    scenarios: [
      {
        title: "The offer: $40,000.00",
        brief: ["Client: John Doe · BI claim · Fee agreement: 33⅓%",
          "The adjuster e-mails a $40,000.00 offer on the BI claim, below the demand.",
          "Case costs: $486.75 · Health lien (agreed): $1,240.00 · Provider payoffs (agreed): $4,580.00"],
        steps: [
          { t: "choice", who: "Adjuster", line: "We can offer $40,000.00 to resolve the claim. Let me know.", q: "What do you do?", options: [
            { a: "Log the offer, prepare the Net Sheet at $40,000.00, and send both to the attorney for the decision", ok: true, fb: "Right. You prepare the figures; accepting, rejecting or countering is the attorney's call, with the client." },
            { a: "Counter at the demand amount", fb: "Offers and counteroffers belong to the attorney. Prepare the file and flag the decision." },
            { a: "Accept: the client needs the money", fb: "You never accept an offer. That decision is the attorney's, with the client." }
          ] },
          { t: "number", q: "Start the Net Sheet: what is the attorney fee at $40,000.00?", answer: 13333.33, tol: 0.01, unit: "$", fb: "$40,000.00 × 33⅓% = $13,333.33." },
          { t: "number", q: "What would John net at $40,000.00?", answer: 20359.92, tol: 0.01, unit: "$", fb: "$40,000.00 − $13,333.33 − $486.75 − $1,240.00 − $4,580.00 = $20,359.92." },
          { t: "number", q: "The attorney counters, and the adjuster comes back at $45,000.00. Prepare the Net Sheet at the new figure: what would John net?", answer: 23693.25, tol: 0.01, unit: "$", fb: "Fee: $45,000.00 × 33⅓% = $15,000.00. $45,000.00 − $15,000.00 − $486.75 − $1,240.00 − $4,580.00 = $23,693.25." },
          { t: "choice", who: "Adjuster", line: "So does your client take the $45,000.00? I need an answer today.", q: "How do you answer the adjuster?", options: [
            { a: "That the attorney will respond once John has decided, and pass the deadline to the attorney right away", ok: true, fb: "Right. Acceptance comes from the attorney, on the client's decision, and is confirmed in writing." },
            { a: "\"Yes, he'll take it\"", fb: "You can't accept for John. The decision is his, with the attorney's advice." },
            { a: "\"Not unless you go to $50,000.00\"", fb: "Counteroffers belong to the attorney. Pass it on." }
          ] },
          { t: "order", q: "Put the settlement steps in order.", items: [
            "The offer is logged and the Net Sheet prepared at the offer",
            "The attorney decides with the client",
            "Acceptance is confirmed in writing",
            "The release is reviewed with the client and signed",
            "The settlement check is received",
            "The funds clear in the trust account"
          ] }
        ]
      },
      {
        title: "Settlement resistance",
        brief: ["John has seen the Net Sheet at $40,000.00: net $20,359.92."],
        steps: [
          { t: "choice", who: "John Doe", line: "My cousin got $100,000 for his accident. Why am I only getting $20,000?", q: "How do you respond?", options: [
            { a: "Walk him through the Net Sheet line by line, and tell him the attorney will discuss the offer and the decision with him", ok: true, fb: "Right. Be transparent about every deduction, and leave the advice and the decision to the attorney and the client." },
            { a: "Tell him it's a good offer and he should take it", fb: "Advising on value or pushing acceptance is the attorney's role, and pressure crosses the ethical line." },
            { a: "Tell him his cousin's case doesn't matter", fb: "Acknowledge the concern and explain the figures. The decision stays with the client and the attorney." }
          ] },
          { t: "choice", who: "John Doe", line: "Can you just make the lien go away so I get more?", q: "How do you answer John about the lien?", options: [
            { a: "Explain that the lien has to be repaid from the settlement, and show him the reduction already agreed in writing", ok: true, fb: "Right. Liens are paid before the client, but you work to reduce them, and you show the agreed figures." },
            { a: "Promise to get it waived", fb: "Don't promise an outcome you can't guarantee." },
            { a: "Leave it off the closing statement", fb: "Leaving a lien unpaid exposes the client and the firm. Every lien is on the statement." }
          ] },
          { t: "choice", who: "John Doe", line: "And what's this $486.75? Nobody told me about that.", q: "How do you answer?", options: [
            { a: "Show him each case cost, itemized from the cost ledger, and how the fee agreement provides for them", ok: true, fb: "Right. Itemize every deduction, with no lump sums, and answer every question." },
            { a: "Tell him costs are standard and not worth worrying about", fb: "Transparency builds trust. Show him what each cost was for." },
            { a: "Offer to take the costs off so he's happy", fb: "That isn't your decision. Explain the itemized costs; if he disputes one, raise it with the attorney." }
          ] },
          { t: "choice", who: "John Doe", line: "Just tell me: should I take it or not?", q: "How do you answer John's question about the offer?", options: [
            { a: "That the decision is his, and you'll set up a call with the attorney, who will advise him", ok: true, fb: "Right. You prepare and explain the figures; the attorney advises; the client decides." },
            { a: "\"Take it, you won't get more\"", fb: "That's advice, and it's the attorney's to give. The decision is John's." },
            { a: "\"The firm won't release any money until you agree\"", fb: "Never hold funds or use pressure to force a decision. That crosses the ethical line." }
          ] }
        ]
      },
      {
        title: "The release",
        brief: ["John accepted $45,000.00, confirmed in writing by the attorney. The defense sends its release. It reads, in part:",
          "\"Releasor shall indemnify and hold Releasee harmless from all liens and claims for medical expenses arising from the accident.\"",
          "\"…releases Releasee and all other persons, firms, corporations and insurers, including any claim for uninsured or underinsured motorist benefits.\"",
          "John's UM claim with his own carrier is still open."],
        steps: [
          { t: "choice", q: "What do you do with the indemnity clause?", options: [
            { a: "Flag it for attorney review, and make sure it's explained to John before he signs", ok: true, fb: "Right. An indemnity clause makes the client responsible for any lien left unpaid. The attorney approves it, and the client must understand it." },
            { a: "Have John sign: releases are standard", fb: "The client gives up rights in a release. Terms like this are reviewed by the attorney and explained first." },
            { a: "Delete the clause and send it back", fb: "You don't edit the release yourself. Flag it for the attorney." }
          ] },
          { t: "choice", q: "The release also lets go of \"all other persons … and insurers\", including UM benefits, while John's UM claim is open. What do you do?", options: [
            { a: "Flag it for the attorney before anything is signed: a general release could give up the UM claim", ok: true, fb: "Right. Check whether a release is general or limited, and whether it releases UM/UIM or other parties. The attorney decides." },
            { a: "Nothing: the UM claim is with a different carrier", fb: "This wording releases other insurers too, which could end the UM claim. Flag it." },
            { a: "Cross out the UM wording before John signs", fb: "Never edit the release yourself. Flag it for the attorney." }
          ] },
          { t: "choice", who: "John Doe", line: "If my back gets worse next year, can I come back for more?", q: "How do you answer John about future claims?", options: [
            { a: "Tell him plainly that once signed the release is final, future claims included, and that the attorney will go over it with him before he signs", ok: true, fb: "Right. A client who signs without understanding is surprised later. Make sure he knows before he signs." },
            { a: "\"Yes, within 30 days\"", fb: "A signed release is final and binding. Don't give him wrong information." },
            { a: "\"Don't worry about it, just sign\"", fb: "The release covers future claims from the accident too. He needs to understand that before he signs." }
          ] },
          { t: "choice", who: "Adjuster", line: "I can't issue the check until I have what I need from your office.", q: "What do you send?", options: [
            { a: "The signed release and the firm's W-9", ok: true, fb: "Right. The carrier usually needs the signed release and the firm's W-9 before it issues the check." },
            { a: "The Net Sheet and closing statement", fb: "Those are internal and for the client. The carrier needs the signed release and the W-9." },
            { a: "John's medical records", fb: "The carrier has its records. To issue the check it needs the signed release and the W-9." }
          ] }
        ]
      }
    ]
  },

  disbursement: {
    title: "Disbursement Simulation",
    intro: "John Doe's case is settled for $40,000.00 and the payoffs are coming in. Square the final figures, check the Closing Statement against the payoff letters, and disburse in the right order. (your first name) is your own first name.",
    scenarios: [
      {
        title: "Square the final figures",
        brief: ["Client: John Doe · BI settlement: $40,000.00 · Fee (33⅓%): $13,333.33",
          "Cost ledger: medical records $311.75 · police report $25.00 · filing fee $150.00",
          "Final lien letter, Global Health Blue-Shield: $1,240.00",
          "Payoff letters: Riverton Spine & Rehab $3,100.00 · Metro Imaging $1,480.00"],
        steps: [
          { t: "number", q: "What are the case costs for the Net Sheet?", answer: 486.75, tol: 0.01, unit: "$", fb: "$311.75 + $25.00 + $150.00 = $486.75. Itemize each cost on the Closing Statement too." },
          { t: "number", q: "What do the medical bills and liens come to, at the agreed amounts?", answer: 5820, tol: 0.01, unit: "$", fb: "$1,240.00 + $3,100.00 + $1,480.00 = $5,820.00." },
          { t: "number", q: "What is John's net on the final Net Sheet?", answer: 20359.92, tol: 0.01, unit: "$", fb: "$40,000.00 − $13,333.33 − $486.75 − $5,820.00 = $20,359.92." },
          { t: "fields", q: "Name the Closing Statement and the release, and write the subject line of the e-mail that sends them to John.", fields: [
            { label: "Closing Statement file name", re: "^john doe - closing statement \\([a-z][a-z .'-]*\\)$", answer: "John Doe - Closing Statement (your first name)" },
            { label: "Settlement Release Form file name", re: "^john doe - settlement release form bi$", answer: "John Doe - Settlement Release Form BI" },
            { label: "Subject line", re: "^doe,? john - closing statement and settlement release form(/?s)?$", answer: "DOE, JOHN - Closing Statement and Settlement Release Form/s" }
          ] }
        ]
      },
      {
        title: "Check the Closing Statement",
        brief: ["Your draft Closing Statement for John Doe:",
          "Gross settlement $40,000.00 · Attorney fee $13,333.33 · Case costs $486.75",
          "Global Health Blue-Shield $1,240.00 · Riverton Spine & Rehab $3,100.00 · Metro Imaging $1,840.00",
          "Client net $19,999.92",
          "Riverton's payoff letter is dated 11/02/2026 and is good for 30 days."],
        steps: [
          { t: "choice", q: "Check the draft against the payoff letters. What's wrong?", options: [
            { a: "Metro Imaging is $1,840.00, but its payoff letter agrees $1,480.00: correct it to the letter before John signs", ok: true, fb: "Right. The Closing Statement must match the Net Sheet and the written payoffs exactly. Fix any mismatch before the client signs." },
            { a: "The fee is wrong: it should be on the net, not the gross", fb: "The fee is 33⅓% of the gross under the fee agreement: $13,333.33 is right. Check each payoff line against its letter." },
            { a: "Nothing: the figures add up", fb: "They add up, but one line doesn't match its payoff letter. Check every line against the letters." }
          ] },
          { t: "number", q: "How much would the draft have shorted John?", answer: 360, tol: 0.01, unit: "$", fb: "$1,840.00 − $1,480.00 = $360.00. The draft shows $19,999.92; the right net is $20,359.92." },
          { t: "choice", q: "It's 12/04/2026 and the funds haven't cleared. What about Riverton's payoff letter?", options: [
            { a: "It lapsed on 12/02/2026: ask Riverton for an updated payoff in writing before you pay it", ok: true, fb: "Right. A payoff can be out of date. Request an updated one, so the statement and the payment use a current figure." },
            { a: "Pay the $3,100.00 anyway: an agreement is an agreement", fb: "The letter was good for 30 days. Get an updated payoff in writing before paying." },
            { a: "Pay Riverton's original bill to be safe", fb: "That gives up the reduction. Ask for an updated payoff." }
          ] },
          { t: "choice", who: "John Doe", line: "The check came in today, right? Can I get my money this afternoon?", q: "What do you say?", options: [
            { a: "Not until the funds clear in the trust account; you'll let him know as soon as they do", ok: true, fb: "Right. No disbursement goes out before the funds clear." },
            { a: "Yes, you'll cut the check today", fb: "Disbursing before the funds clear pays out money the trust account doesn't have yet." },
            { a: "Pay half now and half later", fb: "Nothing goes out, in part or in full, until the funds clear." }
          ] },
          { t: "choice", q: "The day before disbursement, a child support agency's notice arrives: John owes $2,150.00 in past-due support. What do you do?", options: [
            { a: "Hold $2,150.00 in trust, get the agency's written payoff, and flag it to the attorney: John's net changes", ok: true, fb: "Right. Past-due child support is a statutory lien that can attach to the settlement, sometimes just before disbursement. Hold it until the payoff is in writing." },
            { a: "Disburse as planned: the notice came too late", fb: "A child support lien attaches to the settlement whenever it arrives before the money goes out. Hold the amount." },
            { a: "Tell John to sort it out with the agency himself", fb: "The firm must protect known third-party claims. Hold it in trust and get the payoff." }
          ] }
        ]
      },
      {
        title: "Disburse and close",
        brief: ["John has signed the corrected Closing Statement. The funds have cleared in trust: $40,000.00.",
          "Riverton's updated payoff letter confirms $3,100.00. Metro Imaging's final payoff letter hasn't arrived yet."],
        steps: [
          { t: "order", q: "Put the closing steps in order.", items: [
            "Finalize the Net Sheet with the agreed payoffs",
            "Draft the Closing Statement to match the Net Sheet exactly",
            "The client signs the Closing Statement and the Settlement Release Form(s)",
            "The settlement funds clear in the trust account",
            "Pay the liens and providers from their payoff letters",
            "Disburse the client's net",
            "Reconcile the trust ledger to $0.00",
            "Send the closing letter and close the file"
          ] },
          { t: "choice", q: "Everything is ready except Metro Imaging's final payoff letter. What happens to its amount?", options: [
            { a: "Hold $1,480.00 in trust until the written payoff arrives; disburse everything else", ok: true, fb: "Right. The unconfirmed amount stays in trust until the payoff letter is in." },
            { a: "Release it to John to save time", fb: "If Metro later claims it, John and the firm are exposed. Hold it in trust." },
            { a: "Pay Metro the original balance", fb: "Wait for the written payoff. Paying the original balance gives up the reduction." }
          ] },
          { t: "number", q: "You pay the fee, the costs, Global Health, Riverton and John's net. What does the trust ledger show for John's case?", answer: 1480, tol: 0.01, unit: "$", fb: "$40,000.00 − $13,333.33 − $486.75 − $1,240.00 − $3,100.00 − $20,359.92 = $1,480.00: Metro Imaging's amount, held until its payoff letter arrives." },
          { t: "choice", q: "Metro's payoff letter arrives at $1,480.00 and you pay it. The ledger is at $0.00. What's left before the file closes?", options: [
            { a: "Get receipts or acknowledgments of satisfaction, and save the final disbursement sheet, payoff letters and receipts in the case file", ok: true, fb: "Right. Confirm every lien is resolved, and keep the paper trail for audit, then send the closing letter." },
            { a: "Nothing: the ledger is at $0.00", fb: "A $0.00 ledger isn't the end. Get proof each lien is satisfied and save the documents." },
            { a: "Delete the payoff letters: they're paid", fb: "Keep them. The final disbursement sheet, payoff letters and receipts stay in the case file." }
          ] }
        ]
      }
    ]
  }
};

(function(){
  const E = (t) => window.esc(t);
  const tidy = (t) => String(t == null ? "" : t).replace(/[‐-―−]/g, "-").replace(/\s+/g, " ").trim();
  const sims = () => window.CS_PRACTICE;
  const runs = {};   // module id -> { si, k, got: [[earned, worth] per step], answered, input }
  function simOf(m){ return sims()[m.sim]; }
  function steps(sim){ return sim.scenarios.flatMap((s, si) => s.steps.map((st, k) => ({ si, k, st }))); }
  function worth(st){ return st.t === "fields" ? st.fields.length : st.t === "order" ? st.items.length : 1; }
  function run(id){ return runs[id] || (runs[id] = { at: 0, got: [], answered: false, input: null }); }
  function saved(id){ return (((window.state || {}).progress || {}).practice || {})[id] || null; }
  const money = (n) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmt = (st, v) => st.unit === "$" ? money(v) : st.unit === "%" ? Number(v).toFixed(2) + "%" : String(v);
  // The shuffled order of an order step's items, kept for the run (indices into items).
  function shuffled(r, n){ if(!r.perm || r.perm.length !== n){ const p = [...Array(n).keys()]; for(let i = n - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } if(p.every((x, i) => x === i) && n > 1) [p[0], p[1]] = [p[1], p[0]]; r.perm = p; } return r.perm; }

  function scoreOf(r){ const e = r.got.reduce((a, g) => a + g[0], 0), w = r.got.reduce((a, g) => a + g[1], 0); return w ? Math.round(100 * e / w) : 0; }

  // ✍️ a Knowledge Check (questions on the lessons) vs 🎯 a simulation (the real work, on a real file)
  const isCheck = (sim) => /knowledge check/i.test(sim.title || "");
  const icon = (sim) => isCheck(sim) ? "✍️" : "🎯";
  function html(m){
    const sim = simOf(m);
    if(!sim) return `<div class="empty">This practice session isn't set up yet.</div>`;
    const r = run(m.id), all = steps(sim), prev = saved(m.id);
    if(r.at >= all.length) return doneHtml(m, sim, r);
    if(r.at === 0 && !r.started) return `<div class="px-card px-intro"><h3>${icon(sim)} ${E(sim.title)}</h3><p>${E(sim.intro)}</p>
      <p class="px-meta">${isCheck(sim) ? `${all.filter((x) => !x.st.proc).length} questions + ${all.filter((x) => x.st.proc).length} process questions` : `${sim.scenarios.length} scenario${sim.scenarios.length === 1 ? "" : "s"} · ${all.length} step${all.length === 1 ? "" : "s"}`} · scored out of 100${prev ? ` · your best so far: <b>${prev.best}</b>` : ""}</p>
      <button class="btn btn-primary" type="button" onclick="CSPractice.start('${m.id}')">${isCheck(sim) ? "Start the Knowledge Check" : "Start the simulation"} →</button></div>`;
    const cur = all[r.at], sc = sim.scenarios[cur.si], st = cur.st;
    return `<div class="px-head"><span class="mono">${isCheck(sim) ? `Question ${r.at + 1} of ${all.length}` : `Scenario ${cur.si + 1} of ${sim.scenarios.length} · Step ${r.at + 1} of ${all.length}`}</span><span class="mono">Score so far: ${scoreOf(r)}</span></div>
      <div class="px-card px-brief"><b>${E(sc.title)}</b><ul>${sc.brief.map((b) => `<li>${E(b)}</li>`).join("")}</ul></div>
      <div class="px-card px-step">${st.who ? `<div class="px-line"><span class="px-who">${E(st.who)}</span><span class="px-say">${E(st.line)}</span></div>` : ""}
        ${st.proc ? `<div class="px-tag">🧭 Process question</div>` : ""}<p class="px-q">${E(st.q)}</p>${stepHtml(m, r, st)}</div>`;
  }

  function stepHtml(m, r, st){
    const id = m.id, done = r.answered;
    if(st.t === "choice"){
      return `<div class="px-opts" role="group" aria-label="Answers">${st.options.map((o, i) => {
        const cls = !done ? "" : o.ok ? " ok" : r.input === i ? " bad" : "";
        return `<button class="px-opt${cls}" type="button" ${done ? "disabled" : `onclick="CSPractice.choose('${id}', ${i})"`}>${E(o.a)}</button>`; }).join("")}</div>
        ${done ? `<div class="px-fb ${st.options[r.input].ok ? "ok" : "bad"}">${st.options[r.input].ok ? "✅ " : "✗ "}${E(st.options[r.input].fb)}</div>${nextBtn(id)}` : ""}`;
    }
    if(st.t === "fields"){
      return `<div class="px-fields">${st.fields.map((f, i) => {
        const v = done ? r.input[i] : "", ok = done && fieldOk(f, v);
        return `<label class="field"><span>${E(f.label)}</span><input id="px-${id}-f${i}" ${done ? `value="${E(v)}" disabled` : ""} spellcheck="false" autocomplete="off"></label>
          ${done ? `<div class="px-fb ${ok ? "ok" : "bad"}">${ok ? "✅ Right." : "✗ Expected: <span class=\"mono\">" + E(f.answer) + "</span>"}</div>` : ""}`; }).join("")}</div>
        ${done ? nextBtn(id) : `<button class="btn btn-primary" type="button" onclick="CSPractice.checkFields('${id}')">Check</button>`}`;
    }
    if(st.t === "number"){
      const ok = done && Math.abs(r.input - st.answer) <= st.tol;
      return `<label class="field px-num"><span>${st.unit === "$" ? "Amount ($)" : st.unit === "%" ? "Percent (%)" : "Answer"}</span><input id="px-${id}-n" inputmode="decimal" ${done ? `value="${E(r.input)}" disabled` : ""} autocomplete="off"></label>
        ${done ? `<div class="px-fb ${ok ? "ok" : "bad"}">${ok ? "✅ " : `✗ The answer is ${E(fmt(st, st.answer))}. `}${E(st.fb)}</div>${nextBtn(id)}` : `<button class="btn btn-primary" type="button" onclick="CSPractice.checkNumber('${id}')">Check</button>`}`;
    }
    if(st.t === "order"){
      const perm = shuffled(r, st.items.length), picked = r.pick || [];
      if(done) return `<ol class="px-order">${st.items.map((t, i) => { const ok = r.input[i] === i; return `<li class="${ok ? "ok" : "bad"}">${ok ? "✅" : "✗"} ${E(st.items[r.input[i]])}${ok ? "" : ` <span class="px-should">(should be: ${E(t)})</span>`}</li>`; }).join("")}</ol>${nextBtn(id)}`;
      return `<p class="px-meta">Click the steps in the order they happen.${picked.length ? ` <button class="btn btn-sm btn-ghost" type="button" onclick="CSPractice.unpick('${id}')">↶ Undo</button>` : ""}</p>
        <ol class="px-order">${picked.map((i) => `<li>${E(st.items[i])}</li>`).join("")}</ol>
        <div class="px-opts">${perm.filter((i) => !picked.includes(i)).map((i) => `<button class="px-opt" type="button" onclick="CSPractice.pick('${id}', ${i})">${E(st.items[i])}</button>`).join("")}</div>`;
    }
    return "";
  }
  function fieldOk(f, v){ try{ return new RegExp(f.re, "i").test(tidy(v).replace(/\s*-\s*/g, " - ")); }catch(e){ return false; } }
  function nextBtn(id){ return `<div class="px-next"><button class="btn btn-primary" type="button" onclick="CSPractice.next('${id}')">Next question →</button></div>`; }

  function doneHtml(m, sim, r){
    const s = scoreOf(r), prev = saved(m.id);
    return `<div class="px-card px-done"><h3>${icon(sim)} ${E(sim.title)}: ${s}/100</h3>
      <p>${s >= 80 ? "Well done: you're ready for the live work." : "Go back over the feedback, then try again: aim for 80 or more."}${prev ? ` Your best: <b>${prev.best}</b> (${prev.runs} run${prev.runs === 1 ? "" : "s"}).` : ""}</p>
      <button class="btn btn-ghost" type="button" onclick="CSPractice.reset('${m.id}')">↻ Try again</button></div>`;
  }

  // Draws the run again; after an answer the feedback and Next are scrolled into view, on a new step the first box is focused.
  function redraw(id){
    const el = document.getElementById("px-" + id), m = window.moduleById(id); if(!el || !m) return;
    el.innerHTML = html(m);
    const after = el.querySelector(".px-next, .px-done"), f = el.querySelector("input:not([disabled])");
    if(after && after.scrollIntoView) after.scrollIntoView({ block: "nearest" });
    else if(f) f.focus({ preventScroll: false });
    else { const st = el.querySelector(".px-step"); if(st && st.scrollIntoView) st.scrollIntoView({ block: "nearest" }); }
  }
  function record(id, st, earned){ const r = run(id); r.got[r.at] = [earned, worth(st)]; r.answered = true; }
  function current(id){ const m = window.moduleById(id), sim = simOf(m); return steps(sim)[run(id).at].st; }
  function finish(id){
    const m = window.moduleById(id), r = run(id), s = scoreOf(r), st = window.state;
    if(st.isAdmin || !st.progress) return;
    st.progress.practice = st.progress.practice || {};
    const p = st.progress.practice[id] || { best: 0, runs: 0 };
    st.progress.practice[id] = { best: Math.max(p.best || 0, s), last: s, runs: (p.runs || 0) + 1, at: new Date().toISOString(), sim: m.sim };
    window.saveProgress();
  }

  window.CSPractice = {
    sims: () => sims(), steps: (sim) => steps(sim), fieldOk,
    html: (m) => `<div class="px-box" id="px-${m.id}">${html(m)}</div>`,
    start(id){ const r = run(id); r.started = true; redraw(id); },
    choose(id, i){ const st = current(id), r = run(id); if(r.answered) return; r.input = i; record(id, st, st.options[i].ok ? 1 : 0); redraw(id); },
    checkFields(id){ const st = current(id), r = run(id); const v = st.fields.map((f, i) => (document.getElementById(`px-${id}-f${i}`) || {}).value || "");
      if(v.some((x) => !x.trim())){ window.toast("Fill in every box first."); return; }
      r.input = v; record(id, st, st.fields.filter((f, i) => fieldOk(f, v[i])).length); redraw(id); },
    checkNumber(id){ const st = current(id), r = run(id), raw = ((document.getElementById(`px-${id}-n`) || {}).value || "").replace(/[$,%\s]/g, "");
      if(raw === "" || isNaN(Number(raw))){ window.toast("Enter a number."); return; }
      r.input = Number(raw); record(id, st, Math.abs(r.input - st.answer) <= st.tol ? 1 : 0); redraw(id); },
    pick(id, i){ const st = current(id), r = run(id); r.pick = (r.pick || []).concat(i);
      if(r.pick.length === st.items.length){ r.input = r.pick; record(id, st, r.pick.filter((x, j) => x === j).length); }
      redraw(id); },
    unpick(id){ const r = run(id); r.pick = (r.pick || []).slice(0, -1); redraw(id); },
    next(id){ const r = run(id), m = window.moduleById(id), n = steps(simOf(m)).length;
      r.at++; r.answered = false; r.input = null; r.pick = null; r.perm = null;
      if(r.at >= n) finish(id); redraw(id); },
    reset(id){ runs[id] = { at: 0, got: [], answered: false, input: null, started: true }; redraw(id); },
    score: (id) => scoreOf(run(id)),
    // Where a run is: the step index, how many steps, and the step itself (the checks play every sim with it).
    where(id){ const m = window.moduleById(id), all = steps(simOf(m)), r = run(id); return { at: r.at, n: all.length, started: !!r.started, step: all[r.at] ? all[r.at].st : null }; }
  };
})();
