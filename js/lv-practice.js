/* ============================================================
   Lien Verification course: the knowledge checks and practical simulations for Days 1 to 3.
   Same format as js/cs-practice.js (see its header comment); this file only adds sims to window.CS_PRACTICE.
   Every fact comes from the day's deck (decks/lv-day1 … lv-day3) or the LV Guide in js/cs-course.js.
   Clients are always "John Doe"; every provider, funder and agency named here is fictional.
   Knowledge Checks: 20 knowledge questions + 5 process questions (proc: true).
   Practical Simulations: work on John Doe's file, from the documents in each brief.
   ============================================================ */
Object.assign(window.CS_PRACTICE, {

  /* ---------------- Day 1 ---------------- */
  "lv1-check": {
    title: "Day 1 Knowledge Check",
    intro: "Twenty questions on Day 1 (what a lien is, the types of liens, why we verify, the settlement math, the ROI) and five on the process, in order.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question from what the Day 1 deck teaches."],
        steps: [
          { t: "choice", q: "What is lien balance verification?", options: [
            { a: "Estimating what the client will probably owe, so the net sheet can be drafted early", fb: "We don't guess or estimate. The key word in the definition is accurate." },
            { a: "Confirming the accurate amount owed to healthcare providers, insurers or other third parties for services given to someone in a personal injury case", ok: true, fb: "Right. That confirmed figure comes straight out of the client's settlement, so it has to be the real one." },
            { a: "Asking every provider to lower its bill before the case settles", fb: "That's negotiation, which comes after verification. Verification confirms what is actually owed." }
          ] },
          { t: "choice", q: "Once a personal injury case settles, in what order is the money paid?", options: [
            { a: "The client is paid first, and the lienholders are paid from what's left", fb: "It's the other way round. The settlement is the asset the lien is placed against, so lienholders are paid first." },
            { a: "Lienholders and the client are paid at the same time, in equal shares", fb: "There's a fixed order: lienholders first, then the remaining amount goes to the client." },
            { a: "The lienholders are paid from the settlement first, then the remaining amount is disbursed to the client", ok: true, fb: "Right. That order is why verified balances must be ready before disbursement." }
          ] },
          { t: "choice", q: "What's in it for the client when liens are settled properly?", options: [
            { a: "A lower risk of bad credit, and all medical expenses covered once compensation is received", ok: true, fb: "Right. Careful verification is what keeps a collection notice from arriving months after the client got their check." },
            { a: "The client no longer needs a lawyer", fb: "That isn't a benefit the deck names. Settling liens reduces the risk of bad credit and covers the medical expenses." },
            { a: "The client can skip treatment until the case settles", fb: "Liens actually make timely treatment possible. The client's benefit here is less risk of bad credit and covered medical expenses." }
          ] },
          { t: "choice", q: "While the case was pending, John Doe took a cash advance from a funding company, to be repaid when the case settles. What type of lien is that?", options: [
            { a: "A medical lien", fb: "Medical liens are placed by healthcare providers for treatment. A funding company's advance is something else." },
            { a: "An attorney lien", fb: "Attorney liens are for unpaid legal services. This is a funding company's advance." },
            { a: "A pre-settlement lien", ok: true, fb: "Right. Clients sometimes don't think of these advances as debts, so ask directly whether they took any funding while the case was open." }
          ] },
          { t: "choice", q: "A notice on the file claims part of the settlement for unpaid child support. Where does that fall?", options: [
            { a: "A miscellaneous lien", ok: true, fb: "Right. Miscellaneous liens are claims that don't fit medical, attorney or pre-settlement liens, such as unpaid debts, child support or government claims." },
            { a: "A worker's compensation lien", fb: "That's an insurer recovering benefits paid to an injured employee. Child support is a miscellaneous lien." },
            { a: "It isn't a lien, so you can ignore it", fb: "It is a claim against the settlement. These are easy to miss because they don't come from treatment, so read every notice." }
          ] },
          { t: "choice", q: "John Doe was hurt on the job, and his employer's insurer paid his medical expenses and lost wages. He is now suing the third party who caused the accident. What should you watch for?", options: [
            { a: "Nothing: the insurer's payments were benefits, not loans", fb: "If the worker recovers from a third-party lawsuit, the insurer may place a lien for reimbursement." },
            { a: "A worker's compensation lien from the insurer", ok: true, fb: "Right. Whenever the injury happened on the job, flag the file for a possible workers' comp lien." },
            { a: "A pre-settlement lien from the employer", fb: "Pre-settlement liens come from funding companies. This is the workers' comp insurer recovering what it paid." }
          ] },
          { t: "choice", q: "Why does verifying lien balances help maximize the client's recovery?", options: [
            { a: "Because verified liens are always paid in full", fb: "Verification is what makes reductions possible, not full payment." },
            { a: "Because verification removes the attorney's fee", fb: "Fees are a separate line in the settlement calculation. Verification lets the attorneys negotiate lien reductions." },
            { a: "Because once balances are verified, the attorneys can negotiate reductions where they apply, and you can't negotiate a number you haven't confirmed", ok: true, fb: "Right. Verification is the foundation for every reduction request that follows." }
          ] },
          { t: "choice", q: "When does the lien balance verification process start?", options: [
            { a: "Under the lien negotiation phase: after the settlement and before negotiation", ok: true, fb: "Right: settlement, lien verification, then lien negotiation. Skip verification and you may negotiate against the wrong number." },
            { a: "On the date of loss, before the case is set up", fb: "Verification starts under the lien negotiation phase, once the case has settled." },
            { a: "After the client's disbursement", fb: "By then it's too late: lienholders are paid before the client, so balances must be verified first." }
          ] },
          { t: "choice", q: "Which of these is one of the four non-negotiables on every file?", options: [
            { a: "Get a reduction on every lien", fb: "Reductions are negotiated where they apply. The non-negotiables are: identify and compile the liens, verify them, resolve discrepancies, and do an accurate final review." },
            { a: "Resolve any discrepancies", ok: true, fb: "Right. The four are: accurately identify and compile liens, verify them, resolve any discrepancies, and conduct an accurate final review. Even when you're short on time, all four get done." },
            { a: "Call every provider before sending anything in writing", fb: "That isn't one of the four. They are: identify and compile, verify, resolve discrepancies, and an accurate final review." }
          ] },
          { t: "choice", q: "You're preparing the Release of Information (ROI) form. What must it include accurately?", options: [
            { a: "The defendant's insurance and claim number", fb: "That isn't on the ROI. It needs the provider's information, the date of service, the client's index information and the client's signature." },
            { a: "Only the client's name; the provider fills in the rest", fb: "If any item is wrong or missing, the provider can reject the form. Four things must be accurate." },
            { a: "The provider's information, the date of service, the client's index information and the client's signature", ok: true, fb: "Right. Check each against the file before the form goes out, or you lose days waiting for a corrected one." }
          ] },
          { t: "choice", q: "Harbor Point Chiropractic treated John Doe for four months after his accident and is waiting to be paid from the settlement. What type of lien is that?", options: [
            { a: "A miscellaneous lien", fb: "Miscellaneous liens don't come from treatment. A provider's claim for care after the accident is a medical lien." },
            { a: "A pre-settlement lien", fb: "Pre-settlement liens come from funding companies. Harbor Point treated John." },
            { a: "A medical lien", ok: true, fb: "Right. Medical liens are claims by healthcare providers for services given after the accident, attached to the settlement." }
          ] },
          { t: "choice", q: "John Doe's first law firm, Corley & Banks, claims fees for its work on his case before he changed firms. What type of lien is that?", options: [
            { a: "An attorney lien", ok: true, fb: "Right. An attorney lien makes sure the earlier attorney is paid for its work on the case. Watch the file history for prior representation." },
            { a: "A miscellaneous lien", fb: "There's a specific category for this: a claim by an attorney for unpaid legal services." },
            { a: "Nothing to account for: John has a new firm now", fb: "The earlier attorney's claim still has to be accounted for. It's an attorney lien." }
          ] },
          { t: "choice", q: "What's the risk of focusing only on the medical bills in a file?", options: [
            { a: "None: medical liens are the only ones that matter at closing", fb: "Other liens can sit on the same file. Missing a pre-settlement funding lien is a common mistake." },
            { a: "The case can't settle until every medical bill is reduced", fb: "That isn't the risk. The risk is missing a non-medical lien that has to be paid from the settlement." },
            { a: "You can miss liens such as a funding advance or a child support claim, and they surface after the client is paid", ok: true, fb: "Right. Medical liens are most of the work, but the others show up on the same file, so read the whole file and every notice." }
          ] },
          { t: "choice", q: "Which purpose of lien verification protects injured parties and their legal representatives from lawsuits or collection actions?", options: [
            { a: "Preventing settlement delays", fb: "That purpose is about getting funds distributed on time. Protection from lawsuits and collection actions is legal compliance." },
            { a: "Legal compliance", ok: true, fb: "Right. Providers, insurers and third parties can claim repayment from the settlement, and verifying those obligations protects the client and the firm." },
            { a: "Maximizing client recovery", fb: "That's about negotiating reductions. Protection from lawsuits and collection actions is legal compliance." }
          ] },
          { t: "choice", q: "How does accurate lien verification prevent settlement delays?", options: [
            { a: "Finalizing a settlement often depends on resolving all liens, and correct amounts let the funds go out without a hold-up", ok: true, fb: "Right. A wrong or missing balance found at the end holds up everyone's money while it's sorted out." },
            { a: "It lets the firm skip the final review", fb: "The accurate final review is a non-negotiable. Verification prevents delays because all liens must be resolved before funds go out." },
            { a: "It means lienholders no longer need to be paid", fb: "Lienholders are still paid. Verification makes sure they get the correct amount, so distribution isn't delayed." }
          ] },
          { t: "choice", q: "A client feels liens are just a burden. Why are they significant for clients?", options: [
            { a: "They let the firm charge a lower fee", fb: "That isn't it. Liens let the client get care without paying upfront." },
            { a: "They guarantee a larger settlement", fb: "Liens don't change the settlement amount. Their value is access to care without upfront payment." },
            { a: "They give access to timely medical care without upfront payment, ease the financial burden and support better health outcomes", ok: true, fb: "Right. Explaining this helps clients see liens with a more positive perspective." }
          ] },
          { t: "choice", q: "What is a Release of Information (ROI) form?", options: [
            { a: "The provider's final bill for the client's treatment", fb: "That's a billing statement. An ROI is the client's permission for a third party to share records." },
            { a: "A legal document that allows a third party, such as a healthcare provider or insurer, to share personal information or records", ok: true, fb: "Right. In personal injury cases it's used to get medical records and billing statements for claims, lien management and negotiations." },
            { a: "The firm's request to the provider for a lien reduction", fb: "That's a reduction request. The ROI authorizes a provider or insurer to share the client's information." }
          ] },
          { t: "choice", q: "What does regular communication with lienholders let you do, besides chasing answers?", options: [
            { a: "Skip the written balance verification request", fb: "The written request is still what produces the confirmed figure. Regular contact lets you track costs against the policy limits." },
            { a: "Assess the costs as they build up and compare them against the policy limits of the party managing the liability", ok: true, fb: "Right. If liens approach or exceed those limits, the attorney needs to know early." },
            { a: "Agree reductions without the attorney", fb: "Reductions follow the firm's process. Regular contact lets you compare costs against the policy limits." }
          ] },
          { t: "choice", q: "In the settlement calculation, what goes on the \"medical bills and expenses\" line?", options: [
            { a: "Costs for treatment that may not be covered under liens, such as out-of-pocket costs the client pays directly", ok: true, fb: "Right. Amounts owed to lienholders go on the separate liens line." },
            { a: "Every amount owed to medical providers that hold a lien", fb: "Those go on the liens line. This line is for costs not covered under liens, such as out-of-pocket expenses." },
            { a: "The attorney's fees", fb: "Fees have their own line. This one is for medical costs not covered under liens." }
          ] },
          { t: "choice", q: "A case settles for $25,000.00. Medical bills owed are $10,000.00, miscellaneous liens $1,000.00 and attorney's fees $2,000.00. What are the client's net proceeds?", options: [
            { a: "$13,000.00", fb: "$13,000.00 is what comes out of the settlement. The client's net is $25,000.00 − $13,000.00 = $12,000.00." },
            { a: "$15,000.00", fb: "That leaves out the miscellaneous liens and the fees. $25,000.00 − $10,000.00 − $1,000.00 − $2,000.00 = $12,000.00." },
            { a: "$12,000.00", ok: true, fb: "Right. Notice how much the medical bills drive the result, which is why verifying them matters." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Put the Day 1 workflow in order, and pick the next step."],
        steps: [
          { t: "order", proc: true, q: "Put the lien verification steps in order.", items: [
            "Collect coverage information",
            "Confirm treatments",
            "Verify the last day of treatment",
            "Verify lien balances",
            "Request final lien balances",
            "Lien negotiation"
          ] },
          { t: "order", proc: true, q: "Put the stages of a personal injury case in order, from the accident to the client's money.", items: [
            "Date of loss",
            "Case set up",
            "Treatment",
            "Settlement",
            "Lien negotiation",
            "Disbursement"
          ] },
          { t: "order", proc: true, q: "Put the framework of a medical lien in order.", items: [
            "Medical treatment and services provided",
            "Lien established",
            "Case settlement",
            "Lien payment",
            "Client disbursement"
          ] },
          { t: "choice", proc: true, q: "You've called the provider: a lien exists, you know who handles the balance and how they want requests. What's next?", options: [
            { a: "Note the call and wait for the provider to send the balance on its own", fb: "The phone call sets things up. You still have to send the written request." },
            { a: "Submit the balance verification request in writing, by email or fax, to confirm the balance", ok: true, fb: "Right. The written request is what produces the confirmed figure we rely on, so always follow the call with the request." },
            { a: "Start negotiating a reduction while you're on the phone", fb: "Negotiation comes after verification. First send the written request." }
          ] },
          { t: "choice", proc: true, q: "The provider emails back its written balance. What do you do next?", options: [
            { a: "Save the confirmation in your CMS or drives, so it's on file as proof", ok: true, fb: "Right. Get confirmation of every request, document and communication, and save it. If it isn't documented, assume it didn't happen." },
            { a: "Put the figure on the net sheet and delete the email", fb: "Save the confirmation first. If a lienholder later disputes the figure, it's your proof." },
            { a: "Send the request again to be sure", fb: "No need to resend. Save the confirmation in the CMS or drives." }
          ] }
        ]
      }
    ]
  },

  "lv1-sim": {
    title: "Day 1 Practical Simulation",
    intro: "Work John Doe's settled file: read what has come in and make the first calls, send and log the LV requests per the LV Guide, then check the balances that come back and work the settlement down to John's net. (your first name) is your own first name.",
    scenarios: [
      {
        title: "The file lands on your desk",
        brief: ["Client: John Doe · DOB 07/22/1988 · DOL 03/14/2026 · motor vehicle accident · settled 11/20/2026 for $40,000.00 · now in the lien negotiation phase · Today: 12/01/2026",
          "Intake sheet: Health insurance: (blank) · Treating providers: Harbor Point Chiropractic, Lakeview Imaging",
          "Fax from Harbor Point Chiropractic, dated 06/01/2026: DOS 03/16/2026 – 05/28/2026 · 22 visits · Balance due: $8,100.00 · \"Lien on file\"",
          "Email from Bridgeway Funding: \"Our records show an advance of $3,000.00 to John Doe on 05/02/2026, to be repaid from the settlement.\"",
          "Letter from Corley & Banks LLP: claims $1,500.00 for legal work on John's case before he changed firms",
          "Notice from the state child support agency: claims $1,150.00 of the settlement for unpaid child support",
          "Lakeview Imaging: MRI on 04/02/2026 · no bill in the file yet"],
        steps: [
          { t: "choice", q: "You're compiling John's lien list. Which claims go on it?", options: [
            { a: "Harbor Point and Lakeview only: they're the providers who treated him", fb: "That misses three claims on the settlement. Bridgeway, Corley & Banks and the child support agency all get paid from it too." },
            { a: "Harbor Point, Lakeview and Bridgeway; the law firm's letter and the state's notice go to the attorney instead", fb: "Flag them to the attorney if you like, but they still go on the list: an earlier attorney's fees and child support are paid from the settlement." },
            { a: "All five: Harbor Point, Lakeview, Bridgeway Funding, Corley & Banks and the child support claim", ok: true, fb: "Right. Accurately identifying and compiling every lien is the first non-negotiable. The non-medical ones are the ones that surface after the client is paid." }
          ] },
          { t: "choice", q: "Harbor Point's fax from 06/01/2026 says $8,100.00. Can that go on the net sheet?", options: [
            { a: "Yes: it's on Harbor Point's letterhead", fb: "It's a six-month-old figure. You need an accurate, up-to-date balance confirmed with Harbor Point." },
            { a: "No: request Harbor Point's current balance and use only the verified figure", ok: true, fb: "Right. Old figures from the file aren't verified balances. Every number on the net sheet should be confirmed, not estimated." },
            { a: "Yes, but subtract 10% to allow for later payments", fb: "Never estimate. Request the current balance and use the verified figure." }
          ] },
          { t: "choice", q: "The intake sheet leaves John's health insurance blank. What do you do?", options: [
            { a: "Reach out to the insurance provider or to John directly for the coverage type, deductibles and copayments", ok: true, fb: "Right. Coverage affects who paid what. Don't guess at it: a wrong assumption carries through every balance that follows." },
            { a: "Record \"no insurance\" and move on", fb: "Blank isn't the same as none. Ask the insurer or John." },
            { a: "Wait for one of the providers to mention it", fb: "Collecting coverage data is step one. If it isn't in the file, ask the insurer or the client." }
          ] },
          { t: "choice", who: "Lakeview Imaging billing", line: "I can't discuss the patient's account over the phone.", q: "How do you get Lakeview to release John's balance?", options: [
            { a: "Give them the defendant's insurance and claim number", fb: "That doesn't authorize anything. The provider needs the client's signed Release of Information form." },
            { a: "Ask John to call Lakeview himself and pass on the figure", fb: "Getting the balance is our job, and a figure passed on by the client isn't verified. Send the signed ROI." },
            { a: "Send a Release of Information form signed by John, in compliance with HIPAA", ok: true, fb: "Right. This is normal and protects the client's privacy. Having the signed form ready before you call saves back and forth." }
          ] },
          { t: "choice", q: "Your ROI for Lakeview reads: Provider: Lakeview Imaging · Date of service: 04/02/2026 · Client: John Doe, DOB 07/22/1988 · Signature: (blank). What do you do before it goes out?", options: [
            { a: "Send it now; John can sign the next one", fb: "An unsigned ROI will be rejected, and you lose days waiting for a corrected one." },
            { a: "Get John's signature on it first", ok: true, fb: "Right. The provider's information, date of service, index information and signature must all be accurate, or the provider can reject it." },
            { a: "Sign it on John's behalf to save time", fb: "Never. The ROI is the client's authorization: it needs John's own signature." }
          ] },
          { t: "choice", who: "Harbor Point Chiropractic billing", line: "Yes, there's a lien on John Doe's account.", q: "What do you ask next?", options: [
            { a: "Whether they'll accept half", fb: "You don't have a verified balance yet. First find out who manages it." },
            { a: "Whether a third-party handler manages the balances, and if so its name and contact information", ok: true, fb: "Right. Otherwise your request can sit with the provider while the company that holds the balance never sees it." },
            { a: "Nothing: the call is done once they confirm a lien", fb: "Ask whether a third-party handler manages the balance, and how they want requests, then send the written request." }
          ] }
        ]
      },
      {
        title: "Send and log the LV requests",
        brief: ["Today: 12/01/2026 · Client: John Doe",
          "Lakeview Imaging: no third-party handler · prefers requests by email · John's signed ROI is now in the file",
          "Harbor Point Chiropractic: an NPIM provider · treating doctor: Dr. Reyes · no third-party handler · prefers requests by email",
          "Both balance verification request forms have been created in the CMS"],
        steps: [
          { t: "choice", q: "What goes to Lakeview, and how?", options: [
            { a: "The balance verification request and the signed ROI, together, by email", ok: true, fb: "Right. Together, so Lakeview has everything it needs to answer in one go, and by the method it prefers." },
            { a: "The request by email now, and the ROI by fax next week", fb: "Send them together, or Lakeview can't release anything until the ROI arrives." },
            { a: "The ROI only: Lakeview already knows what you want", fb: "The written request is what produces the confirmed figure. Send both forms together." }
          ] },
          { t: "fields", q: "Lakeview Imaging: name the file, write the subject line, and write the Notes and Tasks entries.", fields: [
            { label: "File name", re: "^med ?- ?lakeview imaging ?- ?lien balance verification 12\\.01\\.2026 \\([a-z][a-z .'-]*\\)$", answer: "MED - Lakeview Imaging - Lien Balance Verification 12.01.2026 (your first name)" },
            { label: "Subject line", re: "^john doe ?- ?lakeview imaging ?- ?request for lien verification$", answer: "John Doe - Lakeview Imaging - Request for Lien Verification" },
            { label: "Notes tab", re: "^sent med ?- ?lakeview imaging ?- ?lien balance verification 12\\.01\\.2026\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "Sent MED - Lakeview Imaging - Lien Balance Verification 12.01.2026. Saved in Meds and Docs tab. Thank you. (your first name)" },
            { label: "Tasks tab", re: "^12/01/2026 sent lv request to lakeview imaging\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "12/01/2026 Sent LV request to Lakeview Imaging. Saved in Meds and Docs tab. Thank you. (your first name)" }
          ] },
          { t: "fields", q: "Harbor Point Chiropractic is NPIM. Name the file and write the Tasks entry.", fields: [
            { label: "File name", re: "^med ?- ?harbor point chiropractic ?\\(npim dr\\.? reyes\\) ?- ?lien balance verification 12\\.01\\.2026 \\([a-z][a-z .'-]*\\)$", answer: "MED - Harbor Point Chiropractic(NPIM Dr. Reyes) - Lien Balance Verification 12.01.2026 (your first name)" },
            { label: "Tasks tab", re: "^12/01/2026 sent lv request to harbor point chiropractic( ?\\(npim dr\\.? reyes\\))?\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "12/01/2026 Sent LV request to Harbor Point Chiropractic. Saved in Meds and Docs tab. Thank you. (your first name)" }
          ] },
          { t: "choice", q: "Both requests are out. What do you do so neither one stalls?", options: [
            { a: "Nothing more: the providers will answer when they're ready", fb: "A request that is never chased is one of the most common reasons a closing stalls." },
            { a: "Call both providers every hour until they answer", fb: "Follow up, but on a sensible schedule. Track each request and chase it when it's overdue." },
            { a: "Track both requests, set yourself a reminder, and follow up when one hasn't been answered", ok: true, fb: "Right. Keep track of every request so you always know where the case stands." }
          ] }
        ]
      },
      {
        title: "The answers come back",
        brief: ["12/08/2026: no reply from Lakeview. Your 12/01/2026 email bounced: \"address not found\". Lakeview's billing page lists a new billing email.",
          "12/09/2026: Harbor Point emails a signed balance verification: DOS 03/16/2026 – 05/28/2026 · Final lien balance: $6,800.00",
          "12/11/2026: Lakeview emails a written confirmation: MRI 04/02/2026 · Balance: $2,400.00",
          "Other liens, confirmed in writing: Bridgeway Funding $3,000.00 · Corley & Banks LLP $1,500.00 · State child support $1,150.00",
          "Settlement: $40,000.00 · John's out-of-pocket pharmacy costs (not under a lien): $600.00 · Attorney's fees, as agreed: $13,000.00"],
        steps: [
          { t: "choice", q: "It's 12/08/2026 and your email to Lakeview bounced. What do you do?", options: [
            { a: "Update Lakeview's verified contact details in the CMS, resend the request and ROI, and follow up", ok: true, fb: "Right. Contact details should always be verified and updated in the CMS. A wrong address can cost days on a closing." },
            { a: "Use $2,400.00 from the MRI order instead", fb: "That isn't a verified balance. Fix the contact details and resend." },
            { a: "Wait another week in case the email went through", fb: "A bounce means Lakeview never got it. Update the contact details and resend now." }
          ] },
          { t: "choice", who: "Lakeview Imaging billing", line: "Got it this time. The balance is $2,400.00. I'll email you a confirmation in a few days.", q: "What do you do?", options: [
            { a: "Close Lakeview out at $2,400.00 now: you heard it from billing", fb: "A phone figure isn't documentation. Keep the request open until the written confirmation arrives." },
            { a: "Note the call in the file, keep following up until the written confirmation arrives, then save it in the CMS", ok: true, fb: "Right. Get confirmation of every communication and save it. If it isn't documented, assume it didn't happen." },
            { a: "Ask John to confirm the $2,400.00", fb: "The provider confirms the balance, in writing. Follow up until it arrives." }
          ] },
          { t: "number", q: "Compare Harbor Point's old bill in the file with its verified balance. How much would John have lost if you had paid the old figure?", answer: 1300, tol: 0.01, unit: "$", fb: "$8,100.00 − $6,800.00 = $1,300.00. Every overpaid dollar comes out of the client's pocket, and getting it back afterwards is slow and difficult." },
          { t: "number", q: "Add up John's verified liens.", answer: 14850, tol: 0.01, unit: "$", fb: "$6,800.00 + $2,400.00 + $3,000.00 + $1,500.00 + $1,150.00 = $14,850.00." },
          { t: "number", q: "Work the deck's calculation. What is John's total net disbursement?", answer: 11550, tol: 0.01, unit: "$", fb: "Settlement − medical bills and expenses − liens − attorney's fees: $40,000.00 − $600.00 − $14,850.00 − $13,000.00 = $11,550.00." },
          { t: "choice", who: "John Doe", line: "Why is so much of my settlement going to these liens?", q: "How do you answer?", options: [
            { a: "\"That's just how the system works.\"", fb: "Explain their significance instead: access to care, less financial strain and better outcomes." },
            { a: "\"Don't worry, the firm will cover them from its fee.\"", fb: "Never promise that. Liens are paid from the settlement before the client's portion." },
            { a: "\"The liens let you get treatment right away without paying upfront, which eased the strain and helped your recovery. We verified each one, so you only pay what's actually owed.\"", ok: true, fb: "Right. Explaining the significance of liens helps clients see them with a more positive perspective." }
          ] }
        ]
      }
    ]
  },

  /* ---------------- Day 2 ---------------- */
  "lv2-check": {
    title: "Day 2 Knowledge Check",
    intro: "Twenty questions on Day 2 (the Lien Balance Verification request, the CMS steps, the Final Lien Ledger and tracking) and five on the process, in order.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question from what the Day 2 deck and the LV Guide teach."],
        steps: [
          { t: "choice", q: "In Step 1 of the request, which client details do you gather?", options: [
            { a: "Full name, claim number, date of birth and case number", ok: true, fb: "Right. Add the lienholder information and the service details (dates of service and the total claimed) before you draft." },
            { a: "Full name and phone number only", fb: "That's too little for the lienholder to find the account: you need full name, claim number, date of birth and case number." },
            { a: "The defendant's insurance and policy limits", fb: "Step 1 asks for the client's details: full name, claim number, date of birth and case number." }
          ] },
          { t: "choice", q: "Before you send the Request Letter for Lien Verification, what must you edit?", options: [
            { a: "Nothing: the letter is generated ready to send", fb: "The sample's callouts say to edit the mode of sending and the fax number or email, and add your initials." },
            { a: "The attorney's signature", fb: "The signature stays. Edit the mode of sending, the matching fax number or email, and add your initials beside SV's." },
            { a: "The mode of sending and the matching fax number or email address, and your initials beside SV's in small caps", ok: true, fb: "Right. A leftover fax number or name from the template is one of the most common mistakes on these letters." }
          ] },
          { t: "choice", q: "A provider has sent John Doe's account to a collections agency. What do you do?", options: [
            { a: "Mark the balance as $0.00: the provider closed the account", fb: "When an account moves to collections, the balance follows it. Contact the agency." },
            { a: "Contact the agency about the balance and request an email or fax confirmation that clearly shows it", ok: true, fb: "Right. Don't settle for a verbal figure: the file needs written proof of what the agency says is owed." },
            { a: "Ask the agency for the balance by phone and note it", fb: "A verbal figure isn't enough. Request an email or fax confirmation that clearly displays the balance." }
          ] },
          { t: "choice", q: "A billing representative verifies the balance over the phone. What's next?", options: [
            { a: "Send a confirmation letter or email that puts what you were told in writing", ok: true, fb: "Right. A phone call isn't documentation. The sample email says that if you don't hear otherwise within 10 business days, you treat the balance as correct and final." },
            { a: "Nothing more: a phone verification is enough", fb: "A phone call is not documentation. Confirm it in writing so the file has a record." },
            { a: "Ask the client to confirm the number", fb: "The provider confirms the balance. Put the phone verification in writing to the provider." }
          ] },
          { t: "choice", q: "How do you send the request in Step 3?", options: [
            { a: "Always by certified mail", fb: "Use whichever method the entity prefers: certified mail, email or fax." },
            { a: "By the entity's preferred method (certified mail, email or fax), keeping a record that it went out", ok: true, fb: "Right. The fax confirmation sheet or the saved sent email is what lets you follow up and show when the request was made." },
            { a: "By whatever is quickest for you, with no need to keep a record", fb: "Use the entity's preference, and keep a record for tracking and follow-up." }
          ] },
          { t: "choice", q: "The lienholder's response shows a balance higher than expected. What does Step 5 say?", options: [
            { a: "Pay it: the lienholder's figure is final", fb: "Step 4 is to review the response against your records; Step 5 is to negotiate if there are discrepancies or the lien is higher than expected." },
            { a: "Ignore the response and use your own figure", fb: "Don't overwrite the lienholder's figure yourself. Engage with them to resolve it." },
            { a: "Negotiate with the lienholder to resolve it, following the firm's approval process and getting any agreed amount in writing", ok: true, fb: "Right. Sometimes it's just correcting an error; sometimes it means a reduction request." }
          ] },
          { t: "choice", q: "Where do you find the template for the request in the CMS?", options: [
            { a: "In the Meds Tab: Medical LOR & Lien Balance Verification, then Lien BV for Provider and Lien Holder, template \"Lien BV v2 – Provider and Lien Holder (date)\"", ok: true, fb: "Right. Using the current template keeps every letter consistent and asks for all the right fields." },
            { a: "In the Intake section, under the client's questionnaire", fb: "The template is in the Meds Tab, in the Medical LOR & Lien Balance Verification section." },
            { a: "There's no template: draft every letter from scratch", fb: "Use the CMS template whenever it's available; draft from scratch only if it isn't." }
          ] },
          { t: "choice", q: "A lien has been fully paid. What should its Final Lien Ledger show?", options: [
            { a: "The original total charges", fb: "The ledger shows the charges, but once the lien is fully paid the balance should be $0." },
            { a: "A balance of $0, meaning the lien has been satisfied", ok: true, fb: "Right. The ledger also documents the original charges, the payments with dates and amounts, and any adjustments." },
            { a: "Only the last payment made", fb: "It summarizes every transaction, and once fully paid the balance should read $0." }
          ] },
          { t: "choice", q: "You've uploaded a confirmation to Processing Documents. When is the upload done?", options: [
            { a: "As soon as you click Upload", fb: "Don't assume an upload worked: confirm it on screen first." },
            { a: "When the provider emails to say they received it", fb: "This is your own upload to the CMS. Confirm the success banner, 100% complete, and the file in the list." },
            { a: "When you've seen the success message, the progress bar at 100% complete, and the file in the Processing Documents list", ok: true, fb: "Right. Only then treat it as done and record it in your tracker." }
          ] },
          { t: "choice", q: "Besides the Balance Verification Tracker, what does the deck strongly advise?", options: [
            { a: "Keep your own separate tracker as a backup", ok: true, fb: "Right. Systems go down and shared files change. A backup means you can still see where every request stands." },
            { a: "Keep balances only in your email inbox", fb: "Store confirmations in the CRM, and keep a separate tracker as your backup." },
            { a: "Nothing: one tracker is enough", fb: "The deck strongly advises a separate backup tracker, just in case." }
          ] },
          { t: "choice", q: "Which fields on the request form must be filled out before it's sent?", options: [
            { a: "Only the client's name", fb: "Fill out the necessary fields: date of service, account number, fax number, email and phone." },
            { a: "The final lien balance", fb: "That's what the lienholder fills in and sends back. You complete the DOS, account number, fax, email and phone." },
            { a: "Date of service, account number, fax number, email and phone", ok: true, fb: "Right. The billing office shouldn't have to call back to ask whose account this is." }
          ] },
          { t: "choice", q: "The LV Guide's Notes entry starts \"Sent\" and then the filename. Why does the filename appear there without your name?", options: [
            { a: "The template is \"Sent filename w/o va's name\": your first name goes once, at the end of the entry", ok: true, fb: "Right. Then highlight the filename, right-click and paste the internal link." },
            { a: "It's a mistake: copy the file name exactly, with your name", fb: "The Notes template says filename without the VA's name. Your name goes once, at the end." },
            { a: "The Notes tab doesn't allow parentheses", fb: "The template simply leaves your name off the filename, then signs off with (your first name)." }
          ] },
          { t: "choice", q: "The letter is sent and uploaded to Processing Documents. Which medical record fields do you update?", options: [
            { a: "None: uploading the letter is enough", fb: "Update the medical record's BV fields too, then save." },
            { a: "The BV requested date, the balance verified checkbox, the BV date and the BV notes, then save", ok: true, fb: "Right. Keeping these fields current lets everyone see the status at a glance." },
            { a: "Only the provider's phone number", fb: "Update the BV requested date, the balance verified checkbox, the BV date and the BV notes." }
          ] },
          { t: "choice", q: "A Final Lien Ledger arrives. Which details do you verify before you save it?", options: [
            { a: "Only the final lien balance", fb: "Check all five: the client's name, the provider's name, the LDT, the final lien balance and the date signed." },
            { a: "The provider's logo and letterhead", fb: "Check the five key details: client, provider, LDT, final lien balance and date signed." },
            { a: "The client's name, the medical provider's name, the last day of treatment, the final lien balance and the date signed", ok: true, fb: "Right. A ledger with the wrong client or the wrong provider should never be filed as final." }
          ] },
          { t: "choice", q: "A provider agrees to a negotiated discount on a lien. Where is that shown on the Final Lien Ledger?", options: [
            { a: "Under payments", fb: "Payments are money paid to the lienholder. A negotiated discount is an adjustment." },
            { a: "Under adjustments: reductions or negotiated discounts applied to the lien are documented there", ok: true, fb: "Right. The key points are outstanding charges, payments with dates and amounts, adjustments, and a $0 balance once fully paid." },
            { a: "Nowhere: discounts are agreed by phone only", fb: "Any agreed amount must be in writing, and the ledger documents it as an adjustment." }
          ] },
          { t: "choice", q: "What does the Lien Balance Verification request protect the firm and the client from?", options: [
            { a: "Medical expenses that surpass the established limits, which could mean bigger losses or liability at settlement", ok: true, fb: "Right. That's why the request is an essential step, not a formality." },
            { a: "Having to pay the attorney's fees", fb: "Fees aren't the point. The request protects against medical expenses that surpass the established limits." },
            { a: "Having to send an ROI", fb: "The ROI may still be needed. The request protects against medical expenses that surpass the established limits." }
          ] },
          { t: "choice", q: "How should the Lien Balance Verification request be written?", options: [
            { a: "As a long letter explaining the whole case history", fb: "Keep it formal and concise, with only the essential information the lienholder needs." },
            { a: "Informally, like a quick note to a colleague", fb: "It goes to an outside lienholder: formal, concise and complete." },
            { a: "Formal and concise, with the essential information the lienholder needs to process the verification", ok: true, fb: "Right. Clear, professional and complete, so the lienholder can process it efficiently." }
          ] },
          { t: "choice", q: "In Step 1, which service details do you gather?", options: [
            { a: "The client's employer and job title", fb: "Service details are about the treatment: the dates of service and the total amount claimed." },
            { a: "The dates of service or treatment, and the total amount claimed to be owed", ok: true, fb: "Right. Together with the client details and the lienholder information, that's what the lienholder needs to find the account." },
            { a: "The settlement amount and the attorney's fees", fb: "Those belong on the net sheet. Service details are the dates of service and the total claimed." }
          ] },
          { t: "choice", q: "What is a Final Lien Ledger?", options: [
            { a: "A detailed document summarizing every transaction on the lien (charges, credits, payments and adjustments) before it's closed out with a final payment", ok: true, fb: "Right. It's how you make sure every financial aspect of the lien is accounted for." },
            { a: "The firm's list of all clients with open liens", fb: "That's closer to a tracker. The ledger is the lienholder's summary of every transaction on one lien." },
            { a: "The first bill a provider sends after treatment", fb: "The ledger comes at the end: it summarizes charges, credits, payments and adjustments before the final payment." }
          ] },
          { t: "choice", q: "The sample provider balance verification form is clearly marked as not a medical records or bills request. Why?", options: [
            { a: "So the provider charges a records fee", fb: "The marking avoids the records department altogether. It's a balance request, not a records request." },
            { a: "Because the ROI already covers records", fb: "The point is routing: the marking keeps the provider from sending it to records." },
            { a: "So the provider doesn't route it to the records department instead of billing", ok: true, fb: "Right. The form asks for total charges, insurance available, the amount already paid and the payors on the account." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Put the Day 2 workflow in order, and pick the next step."],
        steps: [
          { t: "order", proc: true, q: "Put the steps of the Lien Balance Verification request in order.", items: [
            "Gather the relevant information",
            "Draft the request",
            "Send the request",
            "Review the lienholder's response",
            "Negotiate if necessary"
          ] },
          { t: "order", proc: true, q: "Put the CMS steps in order.", items: [
            "Locate the provider in the Meds Tab",
            "Extract the facility's contact information",
            "Open the Lien BV v2 – Provider and Lien Holder (date) template",
            "Download the file",
            "Update the highlighted fields in MS Word",
            "Send the letter to the appropriate entity",
            "Save the letter: upload it to Processing Documents",
            "Document all actions and update the BV fields"
          ] },
          { t: "choice", proc: true, q: "You've downloaded the Lien BV v2 letter. What's next?", options: [
            { a: "Send it as it is: it was generated from the file", fb: "Open it in MS Word and update the highlighted fields first. Don't leave template placeholders behind." },
            { a: "Open it in MS Word and update the highlighted fields with accurate information for this client and provider", ok: true, fb: "Right. Then read it once more: clear, professional and complete." },
            { a: "Print it and ask the attorney to fill it in", fb: "You complete it: open it in MS Word and update the highlighted fields." }
          ] },
          { t: "choice", proc: true, q: "You've gathered the client details, the lienholder information and the service details. What's next?", options: [
            { a: "Send the request by fax straight away", fb: "There's nothing to send yet. Draft the request first." },
            { a: "Call the lienholder and ask for a reduction", fb: "Negotiation comes last, and only if needed. Draft the request next." },
            { a: "Draft the request: prepare the form and fill out the DOS, account number, fax, email and phone", ok: true, fb: "Right. Step 2 is drafting; Step 3 is sending it by the entity's preferred method." }
          ] },
          { t: "order", proc: true, q: "A lienholder's response has arrived. Put what you do with it in order.", items: [
            "Review it against your records",
            "Upload it to Processing Documents",
            "Confirm the upload reached 100% complete",
            "Update the BV fields in the medical record",
            "Update the Balance Verification Tracker and your backup"
          ] }
        ]
      }
    ]
  },

  "lv2-sim": {
    title: "Day 2 Practical Simulation",
    intro: "Prepare, send and log John Doe's request to Summit Ridge Physical Therapy, deal with a balance given by phone after an account went to collections, then check the ledger that comes back. Today's date is 12/02/2026, and (your first name) is your own first name.",
    scenarios: [
      {
        title: "The request: John Doe · Summit Ridge Physical Therapy",
        brief: ["Client: John Doe · DOB 07/22/1988 · DOL 03/14/2026 · Claim no. CL-58210-26 · Case no. 2026-0471 · Today: 12/02/2026",
          "Lien holder (medical provider): Summit Ridge Physical Therapy · DOS 04/06/2026 – 10/14/2026 · Account no. SR-20931",
          "Meds Tab, red banner on Summit Ridge's record: \"Billing moved 11/15/2026. Send requests to billing@summitridgept.example · Fax (555) 014-2290\"",
          "The Lien BV v2 letter you downloaded reads: Mode of sending: Fax · Fax (555) 014-7700 · initials: SV/"],
        steps: [
          { t: "choice", q: "What do you change on the downloaded letter before it goes out?", options: [
            { a: "Nothing: it came from the template, so it's correct", fb: "The letter still has the template's fax number and mode. Edit them and add your initials." },
            { a: "Switch the mode to email, use billing@summitridgept.example from the banner, and add your initials beside SV's in small caps", ok: true, fb: "Right. A leftover fax number from the template is one of the most common mistakes. Use the current details from the banner." },
            { a: "Keep fax as the mode but change the number to (555) 014-2290", fb: "The number is right, but the banner says requests now go by email to billing. Edit the mode too, and add your initials." }
          ] },
          { t: "choice", who: "Kim, Summit Ridge billing", line: "Email is best. Put the account number on it, or it'll sit in the queue.", q: "The call is over. What do you do?", options: [
            { a: "Nothing: the request itself is the record", fb: "After every call, summarize the conversation and its outcome in the case notes." },
            { a: "Write it on your own notepad for when you send the request", fb: "Your notes belong in the CMS case notes, where the whole team can see them." },
            { a: "Summarize the call in the CMS case notes: you spoke with Kim, requests go by email, and the account number SR-20931 must be on it", ok: true, fb: "Right. Anyone picking up the file later knows exactly how Summit Ridge wants its requests." }
          ] },
          { t: "fields", q: "Name the file, write the subject line, and write the Notes and Tasks entries.", fields: [
            { label: "File name", re: "^med ?- ?summit ridge physical therapy ?- ?lien balance verification 12\\.02\\.2026 \\([a-z][a-z .'-]*\\)$", answer: "MED - Summit Ridge Physical Therapy - Lien Balance Verification 12.02.2026 (your first name)" },
            { label: "Subject line", re: "^john doe ?- ?summit ridge physical therapy ?- ?request for lien verification$", answer: "John Doe - Summit Ridge Physical Therapy - Request for Lien Verification" },
            { label: "Notes tab", re: "^sent med ?- ?summit ridge physical therapy ?- ?lien balance verification 12\\.02\\.2026\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "Sent MED - Summit Ridge Physical Therapy - Lien Balance Verification 12.02.2026. Saved in Meds and Docs tab. Thank you. (your first name)" },
            { label: "Tasks tab", re: "^12/02/2026 sent lv request to summit ridge physical therapy\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "12/02/2026 Sent LV request to Summit Ridge Physical Therapy. Saved in Meds and Docs tab. Thank you. (your first name)" }
          ] },
          { t: "choice", q: "You upload the sent letter to Processing Documents. The progress bar stops at 64% and no success message appears. What do you do?", options: [
            { a: "Upload it again, and treat it as done only when you see the success message, 100% complete and the file in the list", ok: true, fb: "Right. Then update the BV fields and your tracker." },
            { a: "Move on: it will finish in the background", fb: "Don't assume an upload worked. Confirm it on screen." },
            { a: "Log it in the Notes and Tasks tabs and come back later", fb: "The Notes entry says the file is saved. Make sure it really is: 100% complete and in the list." }
          ] }
        ]
      },
      {
        title: "A balance by phone: Lakeview Imaging",
        brief: ["12/02/2026, 2:15 PM, call with Dana, Lakeview Imaging billing: \"John Doe's MRI (DOS 04/02/2026) shows $0.00. The account went to collections at Crestline Recovery Services in September.\"",
          "Your Balance Verification Tracker still shows: Lakeview Imaging · $2,400.00 · LV requested 11/18/2026",
          "Crestline Recovery Services in the CMS: phone (555) 014-8836 · accounts@crestlinerecovery.example"],
        steps: [
          { t: "choice", q: "Lakeview now shows $0.00. What do you do?", options: [
            { a: "Update the tracker to $0.00 for Lakeview and close it out", fb: "When an account moves to collections, the balance follows it. Nothing has been paid." },
            { a: "Contact Crestline for the balance, ask for an email or fax confirmation, and update the tracker with the new holder", ok: true, fb: "Right. The tracker should show who holds the balance now and what it is." },
            { a: "Keep $2,400.00 on the tracker: the collections agency will bill the same amount", fb: "Don't assume. Confirm the balance with Crestline in writing." }
          ] },
          { t: "choice", who: "Crestline Recovery Services", line: "The balance is $2,486.50. That's all I can give you over the phone.", q: "What do you do?", options: [
            { a: "Put $2,486.50 on the tracker and close the account", fb: "A verbal figure isn't enough. Request an email or fax confirmation that clearly shows the balance." },
            { a: "Tell them you'll use Lakeview's $2,400.00 instead", fb: "Crestline holds the balance now. Get its figure confirmed in writing." },
            { a: "Ask them to send an email or fax confirmation that clearly displays John's balance", ok: true, fb: "Right. The file needs written proof of what the agency says is owed." }
          ] },
          { t: "choice", who: "Crestline Recovery Services", line: "Our email system is down this week. I can't send anything.", q: "You send Crestline your own confirmation email of the phone balance. What must it say?", options: [
            { a: "Just \"Thanks for the call.\"", fb: "A thank-you note doesn't document anything. Confirm the details and the balance." },
            { a: "That it confirms today's call, with John Doe's name and DOB, the accident date 03/14/2026 and the $2,486.50 balance, and that if you don't hear otherwise within 10 business days you'll treat it as correct and final", ok: true, fb: "Right. That puts the phone figure in writing, so the file has a record if the number is questioned later." },
            { a: "A request for a reduction of the $2,486.50", fb: "Confirm the balance first. Negotiation, if needed, comes later." }
          ] },
          { t: "choice", q: "You send the confirmation email on Wednesday, 12/02/2026. If Crestline doesn't reply, from what date do you treat $2,486.50 as correct and final?", options: [
            { a: "12/12/2026", fb: "That's 10 calendar days. The email says 10 business days: Thursday 12/03/2026 is day 1, so day 10 is Wednesday 12/16/2026." },
            { a: "12/14/2026", fb: "Count business days only: Thursday 12/03/2026 is day 1, so day 10 is Wednesday 12/16/2026." },
            { a: "12/16/2026", ok: true, fb: "Right. 10 business days after Wednesday 12/02/2026 is Wednesday 12/16/2026. Set a reminder for that date." }
          ] },
          { t: "number", q: "Your tracker note must be precise. By how much has the balance changed from the $2,400.00 on your tracker?", answer: 86.5, tol: 0.01, unit: "$", fb: "$2,486.50 − $2,400.00 = $86.50. Note the new holder (Crestline), the new balance and the date, so the next person sees exactly what changed." }
        ]
      },
      {
        title: "The ledger comes back",
        brief: ["12/09/2026: Summit Ridge Physical Therapy returns its Final Lien Ledger for John Doe:",
          "Charges, DOS 04/06/2026 – 10/14/2026: $7,450.00",
          "Payment 05/20/2026, Brightpath Health (health insurance): $2,180.00 · Adjustment (contractual): $1,020.00",
          "Last Day of Treatment: 10/14/2026 · Final Lien Balance: $4,520.00 · Signed and dated 12/09/2026"],
        steps: [
          { t: "number", q: "Check the math. What should the final lien balance be (charges − payments − adjustments)?", answer: 4250, tol: 0.01, unit: "$", fb: "$7,450.00 − $2,180.00 − $1,020.00 = $4,250.00. The ledger says $4,520.00, so the figures don't reconcile." },
          { t: "choice", q: "The stated balance ($4,520.00) doesn't match the charges, payments and adjustments ($4,250.00). What do you do?", options: [
            { a: "Use $4,520.00: it's the lienholder's number", fb: "Review the response against your records. A ledger that doesn't reconcile has a discrepancy to resolve first." },
            { a: "Use $4,250.00 and file the ledger as final", fb: "Don't correct it on your own. Raise the discrepancy with the lienholder and get a corrected figure in writing." },
            { a: "Raise the discrepancy with Summit Ridge and resolve it before the number is relied on or the ledger is filed as final", ok: true, fb: "Right. The ledger must be free of discrepancies, because it serves as a reference for resolving the case." }
          ] },
          { t: "choice", q: "12/11/2026: the corrected ledger shows a Final Lien Balance of $4,250.00, but its Last Day of Treatment reads 10/04/2026. Your file shows treatment through 10/14/2026. What do you do?", options: [
            { a: "Save it as final: the balance is right now", fb: "The LDT is one of the five details you verify. A wrong LDT is a discrepancy." },
            { a: "Ask Summit Ridge to confirm the last day of treatment and correct the ledger before you file it as final", ok: true, fb: "Right. Client, provider, LDT, final balance and date signed must all be right before the ledger is saved as final." },
            { a: "Change the date to 10/14/2026 yourself and save it", fb: "Never alter a lienholder's document. Ask Summit Ridge to correct it." }
          ] },
          { t: "number", q: "12/18/2026: Summit Ridge agrees in writing to a $500.00 reduction on the $4,250.00 balance. What is the new balance?", answer: 3750, tol: 0.01, unit: "$", fb: "$4,250.00 − $500.00 = $3,750.00. The $500.00 appears on the ledger as an adjustment." },
          { t: "choice", q: "Which note do you put on the Balance Verification Tracker for Summit Ridge?", options: [
            { a: "\"Balance updated.\"", fb: "Too vague. The next person needs to know what came back, when, and where it's saved." },
            { a: "\"See email.\"", fb: "Nobody should have to hunt through an inbox. Put the figures and the proof's location on the tracker." },
            { a: "\"12/18/2026 Summit Ridge PT: verified $4,250.00 (LDT 10/14/2026), $500.00 reduction agreed in writing, new balance $3,750.00. Ledger and agreement saved in Processing Documents.\"", ok: true, fb: "Right. Precise notes show the current number and the proof behind it, especially when a balance changes. Update your backup tracker too." }
          ] }
        ]
      }
    ]
  },

  /* ---------------- Day 3 ---------------- */
  "lv3-check": {
    title: "Day 3 Knowledge Check",
    intro: "Twenty questions on Day 3 (the entities that can hold a lien, funders, duplicate liens, ChartSwap and the key takeaways) and five on the process, in order.",
    scenarios: [
      {
        title: "Knowledge questions",
        brief: ["Answer each question from what the Day 3 deck teaches."],
        steps: [
          { t: "choice", q: "A health insurer wants back what it paid for the client's treatment, out of the settlement. What is that process called?", options: [
            { a: "Assignment", fb: "Assignment is how a provider transfers its right to be paid. The insurer's recovery is subrogation." },
            { a: "Subrogation", ok: true, fb: "Right. Subrogation lets the insurer reclaim its expenses from the settlement when the third party is deemed liable." },
            { a: "Disbursement", fb: "Disbursement is paying out the settlement. The deck names the insurer's recovery process subrogation." }
          ] },
          { t: "choice", q: "The client's own auto insurance paid some of his medical bills. Could it be a lienholder?", options: [
            { a: "Yes: an auto insurer may file a lien if it paid medical bills or other related costs that must be reimbursed", ok: true, fb: "Right. Look for any payments by an auto carrier, and ask whether a lien or reimbursement claim exists before funds go out." },
            { a: "No: only medical providers can hold liens", fb: "Several entities can hold liens, auto insurance companies among them." },
            { a: "Only if the client was at work", fb: "That's workers' compensation. An auto insurer may file a lien whenever it paid bills that must be reimbursed." }
          ] },
          { t: "choice", q: "A hospital's lien shows the full billed charges, though health insurance covered part of the bill. What do you do?", options: [
            { a: "Strike the lien: a hospital can't place one if insurance paid", fb: "In some cases a hospital may place a lien even when insurance covered some costs, depending on state law and specific agreements." },
            { a: "Pay the full billed charges", fb: "Don't assume. Confirm what is actually owed." },
            { a: "Verify what is actually owed, and flag anything unusual to the attorney", ok: true, fb: "Right. That's exactly why we verify instead of assuming." }
          ] },
          { t: "choice", q: "What is a third-party lien funder?", options: [
            { a: "A government program that paid for care", fb: "That's Medicare or Medicaid. A funder is a private company." },
            { a: "A private company that gives loans or cash advances for medical bills or legal fees in exchange for a claim against the settlement", ok: true, fb: "Right. It isn't the treating provider, so its paperwork and balances look different." },
            { a: "The client's health insurer", fb: "A funder is a private company that advances money in exchange for a claim on the settlement." }
          ] },
          { t: "choice", q: "You open a provider in the CMS, and a different company is listed in the lien holder field. What does that tell you?", options: [
            { a: "An additional company is involved, and you need to clarify all aspects before relying on any balance", ok: true, fb: "Right. The verification request may need to go to that company, not the clinic." },
            { a: "It's a data entry error: ignore it", fb: "Another entity in the lien holder field means another company is involved. Clarify it." },
            { a: "The provider has been paid in full", fb: "Not necessarily: the right to be paid may have moved to that company." }
          ] },
          { t: "choice", q: "Why do medical providers sell their invoices?", options: [
            { a: "To avoid HIPAA rules", fb: "That isn't the reason. It's common in personal injury cases where immediate payment isn't possible." },
            { a: "Because the client asked them to", fb: "Providers sell invoices when immediate payment isn't possible; the buyer then waits for the settlement." },
            { a: "Because immediate payment isn't possible, as in many personal injury claims; the buyer places a lien on the settlement and waits for the proceeds", ok: true, fb: "Right. So the company holding the lien may not be the one who treated the client, and it's the one you verify with." }
          ] },
          { t: "choice", q: "What's the rule on duplicate liens?", options: [
            { a: "Pay both lienholders and let them sort it out", fb: "Paying both reduces the client's net twice for the same treatment." },
            { a: "There must be only one valid lienholder for the same set of services", ok: true, fb: "Right. Watch for liens with the same dates of service and similar amounts from different companies." },
            { a: "Pay whichever lienholder contacted you first", fb: "Who called first doesn't decide it. Only one valid lienholder exists for a set of services; confirm which." }
          ] },
          { t: "choice", q: "When you suspect a duplicate, what documentation do you request?", options: [
            { a: "From every lien claimant: the lien agreement, proof of assignment from the medical provider, and supporting filings or notices", ok: true, fb: "Right. Then compare dates and details side by side to find inconsistencies or duplications." },
            { a: "Only the medical records", fb: "Request the lien documentation: the lien agreement, proof of assignment and supporting filings or notices." },
            { a: "Only from the claimant you think is wrong", fb: "Request it from all lien claimants, so you can compare them." }
          ] },
          { t: "choice", q: "When should duplicate lien issues be addressed?", options: [
            { a: "At disbursement, once the final numbers are in", fb: "A duplicate found at disbursement holds up the client's money while it's sorted out." },
            { a: "After the client has been paid", fb: "Too late. Address duplicates as early as possible." },
            { a: "As early as possible, ideally before settlement negotiations begin", ok: true, fb: "Right. Found early, a duplicate avoids delays and helps make sure funds are distributed appropriately." }
          ] },
          { t: "choice", q: "What is ChartSwap?", options: [
            { a: "A secure, HIPAA-compliant platform for exchanging medical records, bills and related documents between requesting parties and healthcare providers", ok: true, fb: "Right. Providers can also upload bills or lien information there for law firms to download and verify." },
            { a: "The firm's case management system", fb: "ChartSwap is a separate platform. Documents you download from it still get saved to the CMS." },
            { a: "A funder that buys providers' invoices", fb: "ChartSwap is a records-exchange platform, not a lienholder." }
          ] },
          { t: "choice", q: "John Doe receives Medicaid. What does that mean for the file?", options: [
            { a: "Medicaid can't claim anything from a settlement", fb: "Government programs like Medicare and Medicaid may file a lien for reimbursement." },
            { a: "Expect a possible reimbursement claim: government programs like Medicaid may file a lien, so note it early and verify it with the rest", ok: true, fb: "Right. Noting Medicare or Medicaid coverage early means those claims are identified and verified with everything else." },
            { a: "It only matters if John was hurt at work", fb: "That's workers' compensation. Medicaid is a government program that may file its own lien." }
          ] },
          { t: "choice", q: "On a ChartSwap request, what patient information do you enter?", options: [
            { a: "The patient's full name only", fb: "Enter the full name, date of birth and any other identifying information, so the provider doesn't return the wrong records." },
            { a: "The defendant's name and claim number", fb: "The request is about the patient: full name, date of birth and other identifying information." },
            { a: "The patient's full name, date of birth and any other identifying information", ok: true, fb: "Right. Accurate patient details keep the provider from returning the wrong records." }
          ] },
          { t: "choice", q: "You're about to reach out to a lienholder from its contact card in the CMS. What do you have ready?", options: [
            { a: "A reduction offer", fb: "First verify the balance. Have the case details and lien information ready." },
            { a: "The case details and lien information, including any relevant documentation", ok: true, fb: "Right. Then you can identify the client, the provider and the dates of service right away." },
            { a: "Nothing: they'll look the client up by name", fb: "Have the case details, lien information and documentation ready, so they can find the account at once." }
          ] },
          { t: "choice", q: "John Doe was hurt at work, and his employer's workers' compensation insurance paid benefits. Could that insurer hold a lien?", options: [
            { a: "No: workers' compensation benefits never have to be repaid", fb: "If workers' comp paid benefits for the injury, the insurer may place a lien to recover its costs." },
            { a: "Only if John took a cash advance", fb: "That's a funder. The workers' comp insurer may place its own lien to recover the benefits it paid." },
            { a: "Yes: it may place a lien on the claim to recover its costs", ok: true, fb: "Right. Whenever the injury happened on the job, look for a workers' comp lien." }
          ] },
          { t: "choice", q: "Why do you contact the original medical provider when two companies claim the same bills?", options: [
            { a: "To verify who the debt was assigned to, and whether multiple lienholders were assigned or an administrative error occurred", ok: true, fb: "Right. That makes sure only legitimate lienholders claim the payment." },
            { a: "To ask the provider to pay one of the claimants back", fb: "Your question is who the debt was assigned to, not who pays whom." },
            { a: "To ask the provider to accept a lower amount", fb: "That's negotiation. Here you're confirming who the valid lienholder is." }
          ] },
          { t: "choice", q: "Why compare the original medical billing statement against the lien claims?", options: [
            { a: "To find the highest charge and pay that first", fb: "The comparison is about duplicates: each lien should be tied to a distinct service or invoice." },
            { a: "To see whether several lienholders are pursuing the same bills, so each lien ties to a distinct service or invoice", ok: true, fb: "Right. If two claims point to the same invoice, you've found a possible duplicate." },
            { a: "To check the provider's address", fb: "The point is to spot multiple lienholders pursuing the same bills." }
          ] },
          { t: "choice", q: "How does ChartSwap help with lien documents?", options: [
            { a: "It pays the lienholders directly", fb: "ChartSwap doesn't pay anyone. It's where providers upload bills or lien information for firms to download." },
            { a: "It replaces the balance verification request", fb: "It's an exchange platform. Providers upload bills or lien information, and firms download them for verification." },
            { a: "Providers can upload bills or lien information, and law firms or lienholders can access and download them for verification", ok: true, fb: "Right. Once downloaded, the documents still get saved and reviewed like any other lien document." }
          ] },
          { t: "choice", q: "Why does ChartSwap make getting documents faster?", options: [
            { a: "Its cloud-based system gives electronic access and a direct digital connection between the provider and the requester, which cuts wait times", ok: true, fb: "Right. Records and bills are often needed urgently, and this removes much of the back and forth." },
            { a: "It skips the need for any authorization", fb: "Authorizations are still attached to the request. The speed comes from direct electronic access." },
            { a: "It sends every record by fax automatically", fb: "It works electronically, through a direct digital connection between provider and requester." }
          ] },
          { t: "choice", q: "Why keep a separate tracker of lien amounts and bills?", options: [
            { a: "Because the CMS doesn't store balances", fb: "The CMS does. The separate tracker is a safeguard to cross-reference against it." },
            { a: "To cross-reference amounts, as a safeguard in case the primary system has errors or data goes missing", ok: true, fb: "Right. That way you're always prepared if something goes wrong." },
            { a: "So you don't have to update the CMS", fb: "You update both. The tracker is a backup to cross-reference, not a replacement." }
          ] },
          { t: "choice", q: "Why log every step of lien verification, from the first contact to the confirmed balance?", options: [
            { a: "So the trainer can grade your notes", fb: "The log is for the case: a clear audit trail if a dispute or error comes up." },
            { a: "Because lienholders require a copy of your notes", fb: "Your notes are for the firm: a clear audit trail of actions and communications." },
            { a: "So there's a clear audit trail of the actions taken and communications had, if a dispute or error comes up at settlement", ok: true, fb: "Right. Call logs, written communication and lien status updates, kept structured and organized." }
          ] }
        ]
      },
      {
        title: "Process questions",
        brief: ["Put the Day 3 workflow in order, and pick the next step."],
        steps: [
          { t: "order", proc: true, q: "Put the deck's duplicate lien checks in order.", items: [
            "Request lien documentation from all lien claimants",
            "Verify the assigned debt party with the original provider",
            "Compare the original billing statement against the lien claims",
            "Review prior payments and lien resolutions",
            "Seek legal advice if the situation is complicated"
          ] },
          { t: "order", proc: true, q: "Put the ChartSwap steps in order, from logging in to recording the verification.", items: [
            "Sign up or log in to your ChartSwap dashboard",
            "Start a new request",
            "Enter the patient information",
            "Specify the records needed",
            "Identify the provider",
            "Attach authorizations",
            "Save the lien documents, named per the firm's convention",
            "Upload them to Processing Documents in the CMS",
            "Record the balance verification in the medical record"
          ] },
          { t: "choice", proc: true, q: "In the CMS, a provider's lien holder field names a funding company. What's your next step?", options: [
            { a: "Send the request to the provider as usual", fb: "The funder may now hold the balance. Clarify who holds the lien first." },
            { a: "Clarify the funder's involvement: open its contact card, have the case details and lien information ready, and verify the balance with the holder", ok: true, fb: "Right. The company holding the lien may not be the one who treated the client." },
            { a: "Mark the provider's balance as $0.00", fb: "Don't assume anything was paid. Clarify who holds the lien and verify with them." }
          ] },
          { t: "choice", proc: true, q: "On ChartSwap you've entered the patient information, specified the records needed and identified the provider. What's next?", options: [
            { a: "Attach the authorization or consent forms required, then submit", ok: true, fb: "Right. Without the right authorization, many providers won't release anything." },
            { a: "Upload the documents to Processing Documents", fb: "There's nothing to upload yet. Attach the authorizations and submit the request first." },
            { a: "Record the balance verification in the medical record", fb: "That's the last step, after the documents come back and are saved." }
          ] },
          { t: "choice", proc: true, q: "You've received and compared the lien documents from two claimants, and the original provider has confirmed the assignment. Which check comes next?", options: [
            { a: "Seek legal advice straight away", fb: "That's for complicated situations, after the other checks. Next, review prior payments." },
            { a: "Pay the claimant the provider named", fb: "Not yet. First review prior payments and lien resolutions." },
            { a: "Review existing settlement agreements and lien resolutions to confirm no claimant has already been paid", ok: true, fb: "Right. A duplicate lienholder that was already compensated has no valid claim now." }
          ] }
        ]
      }
    ]
  },

  "lv3-sim": {
    title: "Day 3 Practical Simulation",
    intro: "Find out who really holds John Doe's therapy lien and send the request to the right party, work through a duplicate claim with the deck's checks, then request and record Bayside's lien documents through ChartSwap. Today's date is 12/03/2026, and (your first name) is your own first name.",
    scenarios: [
      {
        title: "Who holds the lien?",
        brief: ["Client: John Doe · DOB 07/22/1988 · DOL 03/14/2026 · Today: 12/03/2026",
          "CMS, Medical Provider tab: Cedar Point Physical Therapy · DOS 03/02/2026 – 05/18/2026 · lien holder field: Northgate Medical Funding, LLC",
          "Intake: John's X-rays at Harborview Imaging ($1,850.00) were paid by his own auto insurer, Keystone Auto",
          "Northgate prefers requests by email"],
        steps: [
          { t: "choice", who: "Cedar Point billing", line: "Our system shows a $0.00 balance for John Doe.", q: "Does that mean nothing is owed for Cedar Point's care?", options: [
            { a: "Yes: close the provider out at $0.00", fb: "Not necessarily. If Cedar Point sold its invoices, the balance may now sit with the funder." },
            { a: "Not necessarily: Cedar Point may have sold its invoices, so the balance may sit with Northgate", ok: true, fb: "Right. When a provider sells its invoices, its right to reimbursement transfers to the third party." },
            { a: "Yes, and Northgate's listing is out of date", fb: "Another entity in the lien holder field means another company is involved. Clarify before you rely on any balance." }
          ] },
          { t: "choice", q: "Who do you send the verification request to?", options: [
            { a: "Cedar Point only: it treated John", fb: "The company holding the lien may not be the one who treated the client. Verify with the holder." },
            { a: "John, so he can confirm who he owes", fb: "Verify with the lienholder, not the client." },
            { a: "Northgate Medical Funding, the company holding the lien", ok: true, fb: "Right. A common mistake is paying the provider when the right to payment belongs to the funder." }
          ] },
          { t: "fields", q: "The LV Guide names the file \"MED – Lien Holder(Provider) – …\". Name the file, write the subject line and write the Tasks entry for the request to Northgate.", fields: [
            { label: "File name", re: "^med ?- ?northgate medical funding(,? llc)? ?\\(cedar point physical therapy\\) ?- ?lien balance verification 12\\.03\\.2026 \\([a-z][a-z .'-]*\\)$", answer: "MED - Northgate Medical Funding(Cedar Point Physical Therapy) - Lien Balance Verification 12.03.2026 (your first name)" },
            { label: "Subject line", re: "^john doe ?- ?northgate medical funding(,? llc)? ?\\(cedar point physical therapy\\) ?- ?request for lien verification$", answer: "John Doe - Northgate Medical Funding (Cedar Point Physical Therapy) - Request for Lien Verification" },
            { label: "Tasks tab", re: "^12/03/2026 sent lv request to northgate medical funding(,? llc)? ?\\(cedar point physical therapy\\)\\.? saved in meds and docs tab\\.? thank you\\.? \\([a-z][a-z .'-]*\\)$", answer: "12/03/2026 Sent LV request to Northgate Medical Funding (Cedar Point Physical Therapy). Saved in Meds and Docs tab. Thank you. (your first name)" }
          ] },
          { t: "choice", who: "Northgate Medical Funding", line: "We show $5,640.00 for Cedar Point's invoices. I can't email a statement until next week.", q: "What do you do?", options: [
            { a: "Send Northgate a confirmation email of the $5,640.00 it gave by phone, note the call, and track it until the written statement arrives", ok: true, fb: "Right. A phone figure isn't documentation until it's in writing, and every call is logged." },
            { a: "Put $5,640.00 on the net sheet as verified and close Northgate out", fb: "A phone figure isn't verified until it's confirmed in writing." },
            { a: "Ask Cedar Point to confirm Northgate's figure instead", fb: "Northgate holds the lien now. Confirm its figure with Northgate, in writing." }
          ] },
          { t: "choice", q: "Keystone Auto paid $1,850.00 for John's X-rays. What do you do about it?", options: [
            { a: "Nothing: auto insurers don't hold liens", fb: "An auto insurer may file a lien if it paid medical bills that must be reimbursed." },
            { a: "Pay Keystone the full $1,850.00 now", fb: "Confirm whether a lien exists and what is owed, in writing, before anything is paid." },
            { a: "Ask Keystone whether it has a lien or reimbursement claim before funds go out", ok: true, fb: "Right. An auto insurance company may file a lien when it paid medical bills or other related costs." }
          ] }
        ]
      },
      {
        title: "Two claims for the same therapy",
        brief: ["Two companies claim John Doe's Cedar Point Physical Therapy bills:",
          "Northgate Medical Funding, LLC: invoices #4471 ($3,120.00) and #4472 ($2,520.00), total $5,640.00 · proof of assignment from Cedar Point dated 04/30/2026, covering #4471 and #4472",
          "Ridgeline Capital Partners: invoice #4472 ($2,520.00) · proof of assignment from Cedar Point dated 06/15/2026, covering #4472",
          "Cedar Point's original billing statement lists two invoices: #4471 and #4472, total $5,640.00"],
        steps: [
          { t: "number", q: "If both claims were paid as asserted, how much would be paid twice for the same services?", answer: 2520, tol: 0.01, unit: "$", fb: "Invoice #4472, $2,520.00, is claimed by both Northgate and Ridgeline. Each lien should line up with a distinct service or invoice." },
          { t: "number", q: "If both claims were paid as asserted, how much would come out of the settlement for Cedar Point's care?", answer: 8160, tol: 0.01, unit: "$", fb: "$5,640.00 + $2,520.00 = $8,160.00, instead of $5,640.00: the client's net would be reduced twice for the same treatment." },
          { t: "choice", q: "You compare the two proofs of assignment side by side. What stands out?", options: [
            { a: "Nothing: Ridgeline's is newer, so it replaces Northgate's", fb: "A later date doesn't settle it. The same invoice appears in two assignments, which is the inconsistency to clarify." },
            { a: "Cedar Point appears to have assigned invoice #4472 twice (to Northgate on 04/30/2026 and to Ridgeline on 06/15/2026), so the same bill may have been sold to two parties", ok: true, fb: "Right. That's how duplicate liens arise. Only one valid lienholder can exist for the same set of services." },
            { a: "Invoice #4471 is the duplicate", fb: "Only Northgate claims #4471. Both claim #4472." }
          ] },
          { t: "choice", q: "What do you ask Cedar Point, the original provider?", options: [
            { a: "To confirm, in writing, who the debt was assigned to, and whether multiple lienholders were assigned or it was an administrative error", ok: true, fb: "Right. The provider's written confirmation is what lets you pay only the legitimate lienholder." },
            { a: "To pay Ridgeline back itself", fb: "Your question is who the debt was assigned to. Clarify, in writing." },
            { a: "Nothing: the provider is no longer involved once it sells its invoices", fb: "The provider is the best party to confirm who the debt was assigned to." }
          ] },
          { t: "choice", q: "In the file you find a lien resolution dated 09/10/2026 in which Ridgeline accepted $2,520.00 for invoice #4472. What does that mean?", options: [
            { a: "Pay Ridgeline again: the new claim replaces the old one", fb: "Paying a claim that was already satisfied comes straight out of the client's net." },
            { a: "Ridgeline's current claim may be invalid: a duplicate lienholder that was already compensated", ok: true, fb: "Right. Reviewing prior payments before treating a claim as owed keeps an already-satisfied claim out of the client's net." },
            { a: "Northgate's claim for #4472 is now invalid", fb: "The prior payment bears on Ridgeline's claim. Confirm the assignment with Cedar Point." }
          ] },
          { t: "choice", who: "Ridgeline Capital Partners", line: "That resolution was a mistake. We still hold #4472, and so does nobody else.", q: "Northgate says the same. Who decides?", options: [
            { a: "You do: pick the one with the earlier assignment date", fb: "Don't decide who is valid on your own. Document the conflict and escalate it." },
            { a: "Split the $2,520.00 between them", fb: "There's only one valid lienholder for a set of services. Escalate the conflict to the attorney." },
            { a: "Gather the documents, lay out the conflict clearly and bring it to the attorney; legal advice may be needed", ok: true, fb: "Right. Legal assistance may be needed to contest invalid liens or settle conflicts between competing lienholders." }
          ] }
        ]
      },
      {
        title: "ChartSwap: Bayside Orthopedic Group",
        brief: ["Bayside Orthopedic Group routes its records and lien requests through ChartSwap.",
          "Client: John Doe · DOB 07/22/1988 · Bayside DOS 04/09/2026 – 06/25/2026",
          "The file has no signed authorization for Bayside yet.",
          "12/07/2026: Bayside's lien document is ready on ChartSwap: Client: John Doe · Provider: Bayside Orthopedic Group · LDT 06/25/2026 · Total charges $5,400.00 · Paid by insurance $1,440.00 · Final lien balance $3,960.00 · Signed 12/07/2026"],
        steps: [
          { t: "fields", q: "Fill in the ChartSwap request: the patient, the records you need, and the date range.", fields: [
            { label: "Patient full name", re: "^john doe$", answer: "John Doe" },
            { label: "Date of birth", re: "^0?7/22/1988$", answer: "07/22/1988" },
            { label: "Records needed", re: "(lien|bill|balance|ledger)", answer: "Lien documents and itemized bills" },
            { label: "Date range", re: "^0?4/0?9/2026 ?(-|to|through) ?0?6/25/2026$", answer: "04/09/2026 - 06/25/2026" }
          ] },
          { t: "choice", q: "You're ready to submit, but there's no signed authorization in the file. What do you do?", options: [
            { a: "Submit anyway and send the authorization later", fb: "Without the right authorization, many providers won't release anything. Attach it before you submit." },
            { a: "Get the signed authorization and attach it before you submit", ok: true, fb: "Right. Check the file for a signed form first; if it isn't there, get it." },
            { a: "Use your ChartSwap login in place of an authorization", fb: "Your login isn't the patient's consent. Attach the authorization or consent forms required." }
          ] },
          { t: "number", q: "Check Bayside's lien document. What should the final lien balance be (total charges − paid by insurance)?", answer: 3960, tol: 0.01, unit: "$", fb: "$5,400.00 − $1,440.00 = $3,960.00. It matches the stated balance, and the client, provider, LDT and date signed are all right, so the document can be saved." },
          { t: "choice", q: "You download Bayside's lien document. Where does it end up?", options: [
            { a: "In your downloads folder, ready if anyone asks", fb: "A common mistake is leaving it in your downloads folder. Save it and upload it to the CMS." },
            { a: "Saved with a clear name, uploaded to Processing Documents in the CMS, then recorded in the BV fields", ok: true, fb: "Right. Confirm the upload reached 100% complete before you treat it as done." },
            { a: "Back on ChartSwap: it stays there", fb: "Save it, upload it to Processing Documents in the CMS, and record the verification." }
          ] },
          { t: "choice", q: "The document is uploaded and the BV fields are updated. What's left?", options: [
            { a: "Nothing: ChartSwap keeps the record", fb: "Record the balance on your trackers too, so you can cross-reference it if the system has errors." },
            { a: "Update the Balance Verification Tracker and your separate backup tracker with Bayside's $3,960.00 and where the document is saved", ok: true, fb: "Right. Preparedness: a separate tracker lets you resolve discrepancies if something goes wrong." },
            { a: "Email the balance to yourself so you remember it", fb: "Use the trackers, not your inbox: the Balance Verification Tracker and your backup." }
          ] }
        ]
      }
    ]
  }
});
