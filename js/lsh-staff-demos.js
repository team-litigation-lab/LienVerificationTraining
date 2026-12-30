/* 🧑‍💼 lsh-staff-demos.js — no demos in the self-paced staff edition (js/lsh-staff.js says who is staff).
   A demo is performed for a trainer, so staff don't get one, live or recorded: a scored Practice Lab session takes its place in
   the day (js/lsh-staff-lab.js), its heading, the questions about it and its button in the Lien Desk are gone, and what is left (the case, the letter templates, the tutorial videos) no
   longer says it prepares for one. For a trainee or a trainer the course is untouched: they read the very same objects as
   before. Loaded right after js/lsh-staff.js, before the page reads the course. The same file is in Settlements & Closing,
   Lien Negotiator and Lien Verification. */
(function(){
"use strict";
var C = window.LN_COURSE; if(!C || !window.lshStaff) return;
var on = window.lshStaff.on;
// what staff do instead: the same task, on a made-up case, scored as they work it. since: a day finished before it was added stays finished
var LV = {kind: "practice", sim: "staff-lv", title: "Practice Lab: Send a Lien Balance Verification Request", label: "Practice Lab", since: "2027-01-05", note: "Send one request from start to finish and handle the reply. Scored out of 100; take it again as often as you like."};
var LAB = {"d1-lv-demo": Object.assign({id: "d1-lv-session"}, LV), "d2-lv-demo": Object.assign({id: "d2-lv-session"}, LV),
  "d3-demo": {id: "d3-closing-session", kind: "practice", sim: "staff-closing", title: "Practice Lab: Reduction Request and Closing Statement", label: "Practice Lab", since: "2027-01-05", note: "Take one settled case from the reduction request to the Closing Statement. Scored out of 100; take it again as often as you like."}};
var DEMO = /\bdemos?\b/i, GONE = /^(d3-demo|d1-lv-demo|d2-lv-demo)$/, KEEP = /^(id|kind|sim|deck|link|u|src|stage|re|keys)$/;
var WORDS = [
  [/Process Questions, Live Demo & Shadowing/g, "Process Questions & Shadowing"], [/Closing & Settlement Demo/g, "Closing & Settlement"],
  [/Live Demo · /g, ""], [/^📁 Demo Reference Materials$/, "📁 Reference Materials"], [/\s*\(sample demo output\)/g, " (sample output)"], [/Demo Guide/g, "Reference Guide"],
  [/, step by step, just like the demo:/g, ", step by step:"], [/your process guide for the demo\./g, "your process guide for the simulation and your case."],
  [/Practice the LV request before your recorded demo:/g, "Practice the LV request:"], [/Questions on today's demo and the closing work/g, "Questions on today's closing work"],
  [/closing and disbursement, and the live demo \(/g, "closing and disbursement ("]
];
function text(s){ if(!DEMO.test(s)) return s; for(var i = 0; i < WORDS.length; i++) s = s.replace(WORDS[i][0], WORDS[i][1]); return s; }
function tidy(v, k){
  if(typeof v === "string") return KEEP.test(k || "") ? v : text(v);
  if(Array.isArray(v)) return v.map(function(x){ return tidy(x, k); });
  if(v && typeof v === "object"){ var o = {}; Object.keys(v).forEach(function(q){ o[q] = tidy(v[q], q); }); return o; }
  return v;
}
// obj[key] reads `staff` while staff are signed in, and the course's own value for everybody else
function split(obj, key, make){
  if(!obj || obj[key] == null) return;
  var own = obj[key], staff = make(own);
  Object.defineProperty(obj, key, {configurable: true, enumerable: true, get: function(){ return on() ? staff : own; }, set: function(v){ own = v; staff = make(v); }});
}
C.days.forEach(function(d){
  split(d, "title", text);
  split(d, "topics", function(a){ return a.filter(function(t){ return !/^(Live|Recorded) Demo\b/.test(t.h); }).map(function(t){ return tidy(t); })
    .concat(d.modules.some(function(m){ return GONE.test(m.id); }) ? [{h: "Practice Lab"}] : []); });
  ["objectives", "takeaways"].forEach(function(k){ split(d, k, function(a){ return a.filter(function(t){ return !DEMO.test(t); }); }); });
  split(d, "modules", function(a){
    // (the Reference Guide comes first: it has the file names and subject lines the closing session asks for)
    var k = a.findIndex(function(m){ return m.id === "d3-demo"; }); if(k >= 0 && a[k + 1] && a[k + 1].kind === "guide"){ a = a.slice(); a.splice(k, 2, a[k + 1], a[k]); }
    return a.map(function(m){ return GONE.test(m.id) ? Object.assign(m.group ? {group: "Practice Lab"} : {}, LAB[m.id]) : tidy(m); }); });
});
// a question about the person's own demo is not asked
var P = window.CS_PRACTICE || {};
Object.keys(P).forEach(function(id){
  split(P[id], "intro", text);
  (P[id].scenarios || []).forEach(function(s){ split(s, "brief", function(b){ return tidy(b); });
    split(s, "steps", function(a){ return a.filter(function(q){ return !(q.q && DEMO.test(q.q)); }).map(function(q){ return tidy(q); }); }); });
});
var css = document.createElement("style");
css.textContent = "html.lsh-staff [onclick*='LNDesk.demo']{display:none !important}";
document.head.appendChild(css);
// the page's flat list of modules, and the Lien Desk's own words
var was = false;
function sync(){
  var yes = on(), A = window.ALL_MODULES;
  if(A && yes !== was){ was = yes; A.splice.apply(A, [0, A.length].concat(C.days.reduce(function(r, d){ return r.concat(d.modules.map(function(m){ return Object.assign({day: d.day}, m); })); }, []))); }
  if(yes) [].forEach.call(document.querySelectorAll("h2"), function(h){ if(h.textContent === "How the demo does it") h.textContent = "How it is done"; });
}
new MutationObserver(sync).observe(document.documentElement, {childList: true, subtree: true});
})();
