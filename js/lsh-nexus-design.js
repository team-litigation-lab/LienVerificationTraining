/* ============================================================
   🎨 LSH Nexus design standard: the look, and only the look (every LSH course)
   ------------------------------------------------------------
   The brand tokens, type and frames of the LSH Nexus portal, laid over whatever the course's engine draws.
   Presentation only: no route, link, onclick, tab state, saved key, API call or score is touched; every rule is
   CSS on classes the pages already render, so a page this file has never heard of keeps its own look.

     • Colors   Deep Midnight Navy #1A2238 / #1E2742 (bars, heroes, active tabs), Slate Navy #253052 / #2B3654
                (sub-banners, hovers), white cards, canvas #F4F6F9; LSH burnt orange #D97724; gold #E8B84B and the
                gold gradient (active nav tab, Start / Next CTAs).
     • Type     League Spartan in the lesson content (the slides, their header and dock, the Practice Lab pages);
                Plus Jakarta Sans for the rest of the interface and its reading copy; Merriweather 700 for the flagship headers
                only (the module hero title, the Case / Client Profile name, a dossier section heading, the
                Knowledge Check title, the Batch Sheet and Scorecard headers). Tabular numbers on counters.
     • Radii    14px outer cards, 12px lesson / directory cards, 10px dossier tabs and portrait frames, 8px inner
                bars and text boxes, full pills for tags and navigation.
     • Brand    the LSH mark top-left in the bar on every page, and at 64px in the module hero.

   A course's own font file (js/cm-font.js and the like) forces its family with an id-level rule, so the rules
   that set a family here carry the same weight (X below) and come later.
   The same file in every LSH course repo; change it in all of them. Each course adds the selectors of its own
   markup (here: the dashboard's .dash-top banner and .day-card cards, the .stage lesson steps and .player-bar dock,
   the .px-kcsheet Knowledge Check, the .cp Case Profile, the .lsc-hero / .eash-banner Scorecard and Admin headers).
   ============================================================ */
(function(){
"use strict";
if(document.getElementById("lshNexusDesign")) return;
var link = document.createElement("link");
link.rel = "stylesheet"; link.id = "lshNexusFonts";
link.href = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Merriweather:wght@700;900&family=League+Spartan:wght@400;500;600;700;800;900&display=swap";
document.head.appendChild(link);

// id-level weight, more than a course's own "everything in one family" rule, without !important wars on specificity
var X = ":not(#lshNx):not(.lshNx1):not(.lshNx2):not(.lshNx3):not(.lshNx4)";
var SANS = "'Plus Jakarta Sans','Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
var LESSON = "'League Spartan','Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
var SERIF = "'Merriweather',Georgia,'Times New Roman',serif";
// this course's lesson content (League Spartan): the steps on the stage, the day's header over them, the Previous / Next dock,
// and the practice and Knowledge Check pages shown inside the deck
var LESSON_SEL = [".stage", ".main-player .day-headline", ".player-bar", ".px-box", ".px-kcsheet"];
// the flagship headers that take the serif
var SERIF_SEL = [
  ".dash-hero h1", ".dash-hero h1 *", ".dash-top h1", ".dash-top h1 *", // module hero title
  ".cf-file-who h1", ".cf-file-who h1 *",                     // Case Profile name / caption
  ".cp-hero h1", ".cp-hero h1 *", ".client-hero h1", ".profile-hero h1",
  ".cpx-col > h3", ".cpx-tab h2", ".cp-card > h2", ".lshx-serif", // dossier section headings
  ".cf-kc-head b", ".kc-title", ".quiz-title", ".px-kc-hero h2",   // Knowledge Check title
  ".scx-banner h2", ".ft-banner h2", ".bs-head h2", ".bs-title", ".lsc-hero h2", ".eash-banner h2", // Scorecard / Batch Sheet header
  ".lab-hub > h1"                                              // the Practice Lab's title
];
// twice the weight: above the "everything in Plus Jakarta Sans" rule below, which carries X once
function scoped(list){ return list.map(function(s){ return "html body " + s + X + X + X; }).join(",\n"); }
function lesson(list){ return list.map(function(s){ return "html body " + s + X + X + ", html body " + s + " :not(code):not(pre):not(kbd):not(samp):not(.mono):not(input):not(textarea)" + X + X; }).join(",\n"); }
var css = `
:root{
  --lshx-navy:#1A2238; --lshx-navy2:#1E2742; --lshx-slate:#253052; --lshx-slate2:#2B3654;
  --lshx-white:#FFFFFF; --lshx-canvas:#F4F6F9;
  --lshx-orange:#D97724; --lshx-gold:#E8B84B; --lshx-gold2:#E5A93B;
  --lshx-gold-grad:linear-gradient(135deg,#E8B84B 0%,#D49A2A 100%);
  --lshx-ink:#1A2238; --lshx-copy:#1E293B; --lshx-muted:#64748B; --lshx-on-dark:#CBD5E1; --lshx-amber:#B45309;
  --lshx-line:#E2E8F0; --lshx-line2:#CBD5E1;
  --lshx-shadow:0 4px 20px rgba(26,34,56,.06);
  --lshx-r-outer:14px; --lshx-r-card:12px; --lshx-r-tab:10px; --lshx-r-bar:8px; --lshx-r-pill:9999px;
  --font-ui:${SANS};
}

/* ---------- type: Plus Jakarta Sans everywhere a course had its own family; Merriweather on the flagship headers */
html body${X}, html body :not(code):not(pre):not(kbd):not(samp):not(.mono):not(.cert-sig):not(.wd-page):not(.wd-page *)${X}{font-family:${SANS} !important;}
/* the lesson content keeps the course's standard lesson face, League Spartan: the slides, their header and dock, and the 🧪 Practice Lab pages they open */
html body .lesson-stage${X}${X}, html body .lesson-stage :not(code):not(pre):not(kbd):not(samp)${X}${X},
${lesson(LESSON_SEL)}{font-family:${LESSON} !important;}
${scoped(SERIF_SEL)}{font-family:${SERIF} !important;letter-spacing:0 !important;}
html body{background-color:var(--lshx-canvas);}
html body .slide-nav .step-pick, html body .slide-nav [class*="step"], html body .rmx-dn, html body .rmx-kick,
html body [class*="pct"], html body [class*="score"], html body .bs-num, html body .kpi b,
html body .step-count, html body .px-kc-count, html body .lsc-t td, html body .lsc-pt-k, html body .completion-ribbon, html body [class*="stat"] b{font-variant-numeric:tabular-nums;}

/* ---------- the top bar: Deep Midnight Navy, 56px, the mark top-left on every page, gold track title */
html body .topbar{background:var(--lshx-navy) !important;border-bottom:1px solid rgba(232,184,75,.22) !important;}
html body .topbar-inner{min-height:56px !important;padding-top:6px !important;padding-bottom:6px !important;}
html body.lsh-logo-in-hero .topbar .brand-mark{display:block !important;}
html body .topbar .brand{gap:14px !important;align-items:center;}
html body .topbar .brand .brand-mark, html body .topbar .brand .brand-mark.brand-logo{height:36px !important;width:auto !important;}
html body .topbar .brand-text b{color:var(--lshx-gold) !important;font-weight:800 !important;font-size:12px !important;
  letter-spacing:.08em !important;text-transform:uppercase;white-space:nowrap;}
html body .topbar .brand-text b{background:none !important;-webkit-text-fill-color:currentColor !important;}
@media(max-width:1099px){ html body .topbar .brand-text{display:none !important;} }
html body .topbar .nav{background:rgba(255,255,255,.04);border-radius:var(--lshx-r-pill);}
html body .topbar .nav > button, html body .topbar .nav > a, html body .topbar .nav .lsh-grp > button{border-radius:var(--lshx-r-pill) !important;}
html body .topbar .nav > button.active, html body .topbar .nav .lsh-grp.active > button{background:var(--lshx-gold-grad) !important;
  color:var(--lshx-navy) !important;border-color:transparent !important;font-weight:800 !important;}

/* ---------- the module hero: navy, 14px, a warm amber glow on the right edge, the mark at 64px */
html body .dash-hero{background:radial-gradient(120% 140% at 100% 50%, rgba(217,119,36,.28) 0%, rgba(217,119,36,0) 45%), var(--lshx-navy) !important;
  border-radius:var(--lshx-r-outer) !important;}
html body .dash-hero.has-lsh-logo{padding-left:140px !important;}
html body .dash-hero.has-lsh-logo > .lsh-hero-logo{height:64px !important;left:48px !important;}
html body .dash-hero h1${X}{color:#FFFFFF !important;font-weight:700 !important;font-size:clamp(22px,2.1vw,30px) !important;line-height:1.25 !important;}
html body .dash-hero p, html body .dash-hero .dash-hero-sub{color:#E2E8F0;}
@media(max-width:1000px){ html body .dash-hero.has-lsh-logo{padding-left:120px !important;} html body .dash-hero.has-lsh-logo > .lsh-hero-logo{left:32px !important;} }
@media(max-width:560px){ html body .dash-hero.has-lsh-logo{padding-left:96px !important;} html body .dash-hero.has-lsh-logo > .lsh-hero-logo{height:48px !important;left:16px !important;} }
/* this course's banner: .dash-top is the navy card, its .dash-hero the row inside it (no second card), the title in white serif */
html body .dash-top{background:radial-gradient(120% 140% at 100% 50%, rgba(217,119,36,.28) 0%, rgba(217,119,36,0) 45%), var(--lshx-navy) !important;
  border-radius:var(--lshx-r-outer) !important;border-color:rgba(232,184,75,.22) !important;}
html body .dash-top .dash-hero{background:none !important;border-radius:0 !important;}
html body .dash-top .dash-hero h1${X}${X}{color:#FFFFFF !important;font-weight:700 !important;font-size:clamp(20px,1.8vw,26px) !important;}

/* ---------- the dashboard's Day cards: 14px outer cards, the Start band a gold CTA */
html body .day-card{border-radius:var(--lshx-r-outer) !important;}
html body .day-card .module-head{border-radius:calc(var(--lshx-r-outer) - 4px) calc(var(--lshx-r-outer) - 4px) 0 0;}
html body .day-card .module-start-btn{background:var(--lshx-gold-grad) !important;color:var(--lshx-navy) !important;font-weight:800 !important;}
html body .day-card .module-start-btn:hover{filter:brightness(1.05);}
html body .lab-card{border-radius:var(--lshx-r-card) !important;}

/* ---------- gold CTAs: Start, Next, Open */
html body .slide-nav .btn-next${X}, html body .slide-nav button.btn-primary${X}, html body .lshx-cta${X},
html body .player-bar .next-btn${X}, html body .player-bar .next-btn:not([disabled]):hover${X}, html body .stage-bar .btn-primary${X}, html body .stage-bar .btn-primary:hover${X}{
  background:var(--lshx-gold-grad) !important;color:var(--lshx-navy) !important;border-color:transparent !important;font-weight:800 !important;}

/* ---------- the Case / Client Profile hero: navy, 14px, an 88px emblem in a gold frame, the serif caption */
html body .cf-file-hero{background:var(--lshx-navy) !important;border-radius:var(--lshx-r-outer) !important;padding:20px 24px !important;}
html body .cf-file-head{display:flex !important;flex-direction:row !important;flex-wrap:nowrap !important;align-items:center !important;gap:20px !important;}
html body .cf-file-head > .cf-file-who{flex:1 1 auto !important;min-width:0;width:auto !important;}
html body .cf-file-head::before{order:-1;}
html body .cf-file-head::before{content:"⚖️";flex:0 0 88px;width:88px;height:88px;border-radius:var(--lshx-r-tab);border:1.5px solid var(--lshx-gold);
  background:radial-gradient(circle at 70% 30%, rgba(217,119,36,.35), rgba(217,119,36,0) 60%), var(--lshx-navy2);
  display:flex;align-items:center;justify-content:center;font-size:42px;line-height:1;}
html body .cf-file-who h1${X}{color:#FFFFFF !important;font-weight:700 !important;font-size:clamp(22px,2vw,28px) !important;}
html body .cf-file-hero .lshx-sub{color:#E2E8F0;font-weight:600;font-size:14.5px;margin:4px 0 0;}
html body .cf-file-hero .lshx-epi{color:var(--lshx-gold);font-weight:600;font-style:italic;font-size:13px;margin:2px 0 0;}
/* the case's facts (date of loss … SOL) on one line, every chip whole (nothing cut short); below 1100px they wrap */
html body .cf-file-hero .cpx-head{flex-wrap:wrap;min-width:0;}
html body .cf-file-hero .cpx-facts > div{padding:3px 9px !important;}
html body .cf-file-hero .cpx-facts dd{white-space:nowrap;font-size:12.5px !important;}
html body .cf-file-hero .cpx-facts dt{font-size:10px !important;white-space:nowrap;}
@media(min-width:1100px){ html body .cf-file-hero .cpx-facts{flex-wrap:nowrap !important;gap:6px !important;} html body .cf-file-hero .cpx-facts > div{flex:none;} }
@media(max-width:1099px){ html body .cf-file-hero .cpx-facts dd{white-space:normal;} }
@media(max-width:700px){ html body .cf-file-head::before{flex-basis:56px;width:56px;height:56px;font-size:28px;} }

/* ---------- the dossier as one deck, as on EA PA's Client Profile: the hero, the tab buttons and the open card sit inside
   one light frame (the page's own sentence under the hero gives way: Read This First says it) */
html body .cf-file-page{background:var(--lshx-canvas);border:1px solid var(--lshx-line);border-radius:18px;
  padding:6px;box-shadow:0 10px 30px rgba(26,34,56,.12);}
/* solid cards: the open dossier card and the trainer's key facts read on white, nothing showing through */
html body .cf-file-page .cpx-tab, html body .cf-file-page .cf-file-cols{background:#FFFFFF !important;border:1px solid var(--lshx-line) !important;
  border-top:3px solid var(--lshx-gold) !important;border-radius:var(--lshx-r-outer) !important;box-shadow:var(--lshx-shadow) !important;}
html body .cf-file-cols .cf-file-sec h3{color:var(--lshx-navy) !important;}
html body .cf-file-cols li{color:var(--lshx-copy) !important;}
/* the trainer's key tabs fill one screen: the hero gives back its subtitle and posture lines and a smaller emblem */
html body .cf-file-page:has(.cf-file-cols) .cf-file-hero .lshx-sub, html body .cf-file-page:has(.cf-file-cols) .cf-file-hero .lshx-epi{display:none !important;}
html body .cf-file-page:has(.cf-file-cols) .cf-file-hero{padding:10px 18px !important;}
html body .cf-file-page:has(.cf-file-cols) .cf-file-head::before{flex-basis:52px;width:52px;height:52px;font-size:26px;}
html body .cf-file-page:has(.cf-file-cols) .cf-file-tabs > button{min-height:28px !important;padding:4px 8px !important;}
html body .cf-file-page:has(.cf-file-cols){padding:4px !important;}
html body .cf-file-page:has(.cf-file-cols) .cf-file-hero{padding:6px 16px !important;margin-bottom:4px !important;}
html body .cf-file-page:has(.cf-file-cols) .cf-file-who h1${X}{font-size:22px !important;margin:0 !important;}
html body .cf-file-page:has(.cf-file-cols) .cf-file-head::before{flex-basis:44px;width:44px;height:44px;font-size:22px;}
html body .cf-file-page:has(.cf-file-cols) .cf-file-tabs{gap:4px !important;margin-bottom:4px !important;}
html body .cf-file-page:has(.cf-file-cols) .cf-file-tabs > .cf-file-switch{top:10px;}
html body .cf-file-page > .cf-file-hero{margin:0 0 6px !important;}
html body .cf-file-hero > .cf-note{display:none !important;}
html body .cf-file-page .cf-file-tabs{margin:0 0 6px !important;gap:6px !important;}
html body .cf-file-page .cf-file-tabs > button{min-height:36px !important;}
html body .cf-file-page .cpx-tab{margin:0 !important;}

/* ---------- dossier tabs: a full-width grid, 10px tabs, the active one navy with a pin */
html body .cf-file-tabs{display:grid !important;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px;margin:14px 0;}
/* the Case Profile · Documents switch rides in the hero's top-right corner, out of the tab grid */
html body .cf-file-page{position:relative;}
html body .cf-file-tabs > .cf-file-switch{position:absolute !important;top:20px;right:24px;margin:0 !important;z-index:3;}
@media(max-width:900px){ html body .cf-file-tabs > .cf-file-switch{position:static !important;grid-column:1 / -1;justify-self:end;order:-1;} }
html body .cf-file-tabs > button{border-radius:var(--lshx-r-tab) !important;min-height:40px;font-size:12.5px !important;font-weight:700 !important;
  background:#FFFFFF !important;color:var(--lshx-navy) !important;border:1px solid var(--lshx-line) !important;box-shadow:none !important;
  padding:6px 10px !important;line-height:1.2;text-align:center;}
html body .cf-file-tabs > button:hover{border-color:var(--lshx-gold) !important;}
html body .cf-file-tabs > button.on{background:var(--lshx-navy) !important;color:#FFFFFF !important;border-color:var(--lshx-navy) !important;}
html body .cf-file-tabs > button.on::before{content:"📌 ";}
@media(max-width:900px){ html body .cf-file-tabs{grid-template-columns:repeat(3,minmax(0,1fr));} }
@media(max-width:520px){ html body .cf-file-tabs{grid-template-columns:repeat(2,minmax(0,1fr));} }

/* ---------- the dossier card: white, 14px, a 3px gold top edge, amber eyebrow, serif heading */
html body .cpx-tab, html body .cf-file-card{background:#FFFFFF !important;border-radius:var(--lshx-r-outer) !important;
  border:1px solid var(--lshx-line) !important;border-top:3px solid var(--lshx-gold) !important;box-shadow:var(--lshx-shadow) !important;}
html body .cpx-tab .lshx-eyebrow, html body .cf-file-card .lshx-eyebrow{color:var(--lshx-orange);font-size:12px;font-weight:700;margin:0;}
html body .cpx-tab .lshx-serif, html body .cpx-col > h3, html body .cf-file-card .lshx-serif{color:var(--lshx-navy) !important;font-size:20px !important;font-weight:700 !important;margin:6px 0 12px !important;}
html body .cpx-tab p, html body .cpx-tab li, html body .cf-file-card p, html body .cf-file-card li{color:var(--lshx-copy);line-height:1.65;}
html body .lshx-hl{color:var(--lshx-amber);font-weight:700;}

/* ---------- this course's Case Profile (.cp): the hero, the twelve tabs and the open card framed in one solid panel */
html body .cp{background:var(--lshx-canvas);border:1px solid var(--lshx-line);border-radius:18px;padding:10px;box-shadow:0 10px 30px rgba(26,34,56,.12);}
html body .cp-hero{background:radial-gradient(circle at 100% 50%, rgba(217,119,36,.25), transparent 45%), var(--lshx-navy) !important;border-radius:var(--lshx-r-outer) !important;}
html body .cp-emblem{border-radius:var(--lshx-r-tab) !important;border:1.5px solid var(--lshx-gold) !important;background:var(--lshx-navy2) !important;}
html body .cp-hero h1${X}{color:#FFFFFF !important;font-weight:700 !important;}
html body .cp-sub{color:#E2E8F0 !important;} html body .cp-epi{color:var(--lshx-gold) !important;font-style:italic;}
html body .cp-tabs button{border-radius:var(--lshx-r-tab) !important;background:#FFFFFF;color:var(--lshx-navy);border:1px solid var(--lshx-line);}
html body .cp-tabs button.on{background:var(--lshx-navy) !important;color:#FFFFFF !important;border-color:var(--lshx-navy) !important;}
html body .cp-card{background:#FFFFFF !important;border-radius:var(--lshx-r-outer) !important;border:1px solid var(--lshx-line) !important;
  border-top:3px solid var(--lshx-gold) !important;box-shadow:var(--lshx-shadow) !important;}
html body .cp-eye{color:var(--lshx-orange) !important;} html body .cp-card > h2${X}{color:var(--lshx-navy) !important;}
html body .cp-note, html body .cp-key, html body .cp-admin select{border-radius:var(--lshx-r-bar) !important;}

/* ---------- lesson deck: the title block with its 60×3 gold bar, the slate sub-banner, the light dock */
html body .cfx-deck-head{font-weight:800 !important;color:#FFFFFF !important;}
html body .cfx-ribbon{background:var(--lshx-slate2) !important;border-bottom:2px solid var(--lshx-gold) !important;border-radius:var(--lshx-r-bar) !important;}
html body .cfx-ribbon .cfx-what-k, html body .cfx-ribbon > span > i, html body .cfx-ribbon small{color:var(--lshx-gold) !important;letter-spacing:.08em;text-transform:uppercase;}
html body .lesson-stage .slide-nav{background:#F8FAFC !important;border-radius:var(--lshx-r-pill) !important;border:1px solid var(--lshx-line) !important;}
html body .lesson-stage .slide-nav .btn-ghost{border-radius:var(--lshx-r-pill) !important;}
html body .lesson-stage .slide-nav .cfx-next-up, html body .lesson-stage .slide-nav [class*="next-up"]{background:var(--lshx-navy) !important;border-radius:var(--lshx-r-pill) !important;}
html body .lesson-stage .slide-nav [class*="next-up"] b, html body .lesson-stage .slide-nav [class*="next-up"] small{color:var(--lshx-gold) !important;}
html body .player-bar{background:#F8FAFC !important;}
html body .player-bar .btn-ghost, html body .player-bar .btn-orange, html body .player-bar .next-btn{border-radius:var(--lshx-r-pill) !important;}
html body .stage .stage-title{border-radius:var(--lshx-r-bar);}


/* ---------- Knowledge Check: the serif title with its writing hand */
html body .cf-kc-head b${X}{font-size:24px !important;color:var(--lshx-navy) !important;}
html body .cf-kc-head b::before{content:"✍️ ";}
html body textarea{border-radius:var(--lshx-r-bar);}
/* this course's Knowledge Check sheet: the navy title card (its ✍️ is in the title), the serif title, the white card with a gold edge */
html body .px-kc-hero{background:radial-gradient(120% 160% at 100% 50%, rgba(217,119,36,.22) 0%, rgba(217,119,36,0) 45%), var(--lshx-navy) !important;border-radius:var(--lshx-r-outer) !important;}
html body .px-kc-hero h2${X}{color:#FFFFFF !important;font-weight:700 !important;}
html body .px-kc-card{border-radius:var(--lshx-r-outer) !important;border-top:3px solid var(--lshx-gold) !important;}

/* ---------- Training Roadmap: navy head, gold kicker, the day you're on outlined in gold */
html body .rmx-head{background:var(--lshx-navy) !important;color:#FFFFFF !important;border-radius:var(--lshx-r-outer) var(--lshx-r-outer) 0 0;}
html body .rmx-head h2{color:#FFFFFF !important;}
html body .rmx-head .rmx-kick{color:var(--lshx-gold) !important;font-weight:700 !important;letter-spacing:.08em;text-transform:uppercase;font-size:12px !important;}
html body .rmx-head .rmx-sub{color:var(--lshx-on-dark) !important;}
html body .rmx-box{border-radius:var(--lshx-r-outer) !important;overflow:hidden;}
html body .rmx-day.here .rmx-dn{box-shadow:0 0 0 2px var(--lshx-gold);}

/* ---------- Scorecard / Batch Sheet header: navy banner, serif title, gold kicker */
html body .ft-banner.scx-banner{background:var(--lshx-navy) !important;border-radius:var(--lshx-r-outer) !important;}
html body .ft-banner.scx-banner h2${X}{color:#FFFFFF !important;font-size:24px !important;font-weight:700 !important;}
html body .ft-banner.scx-banner .ft-banner-k{color:var(--lshx-gold) !important;letter-spacing:.08em;text-transform:uppercase;font-weight:700;}
/* this course's 🏅 Scorecard and 🛡 Admin headers (.lsc-hero, .eash-banner) */
html body .lsc-hero, html body .eash-banner{background:radial-gradient(120% 140% at 100% 50%, rgba(217,119,36,.22) 0%, rgba(217,119,36,0) 45%), var(--lshx-navy) !important;
  border-radius:var(--lshx-r-outer) !important;}
html body .lsc-hero h2${X}, html body .eash-banner h2${X}{color:#FFFFFF !important;font-weight:700 !important;letter-spacing:0;}
html body .lsc-hero .lsc-k, html body .eash-banner .eash-k{color:var(--lshx-gold) !important;}
html body .lsc-sec{border-radius:var(--lshx-r-outer) !important;}

/* ---------- status pills, ready for any page that tags a module or a lesson */
.lshx-pill{display:inline-flex;align-items:center;gap:6px;border-radius:var(--lshx-r-pill);padding:3px 10px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;}
.lshx-pill.available{background:#DCFCE7;color:#15803D;}
.lshx-pill.soon{background:#F1F5F9;color:#64748B;}
.lshx-pill.free{background:#FEF3C7;color:#B45309;}
.lshx-pill.online{background:#064E3B;color:#FFFFFF;text-transform:none;letter-spacing:0;}
.lshx-pill.online::before{content:"";width:7px;height:7px;border-radius:50%;background:#34D399;box-shadow:0 0 6px #34D399;}
.lshx-callout-coach{background:#FFFBEB;border:1px solid #FDE68A;border-radius:var(--lshx-r-bar);}
.lshx-callout-ref{background:#EFF6FF;border:1px solid #BFDBFE;border-radius:var(--lshx-r-bar);}
`;
var st = document.createElement("style"); st.id = "lshNexusDesign"; st.textContent = css;
// last in <head>, after the course styles other scripts add as the page starts (moved again once it has loaded)
document.head.appendChild(st);
var last = function(){ document.head.appendChild(st); };
document.addEventListener("DOMContentLoaded", last);
window.addEventListener("load", last);
})();
