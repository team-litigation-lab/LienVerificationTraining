// 🧪 The staff edition's Practice Lab session in place of a demo (js/lsh-staff-lab.js): worked right (100) then wrong (the best stands), on a
// computer and a phone, on the scorecard; a trainee's day keeps its demo.
// Usage: node .github/scripts/staff-lab.cjs <baseUrl> <topic> <day> <module id>   (server.mjs with ci-admin / ci-portal)
const {chromium}=require('playwright'),crypto=require('crypto');const [,,BASE,P,DAY,ID]=process.argv;
const b64u=b=>Buffer.from(b).toString('base64url'),tk=t=>{const p=b64u(JSON.stringify(t));return p+'.'+crypto.createHmac('sha256','portal-sso:ci-portal').update(p).digest('base64url')};
(async()=>{const b=await chromium.launch();let bad=0;const ck=(c,m)=>{if(!c){bad++;console.log('FAIL '+m)}};
for(const [w,h] of [[1366,768],[390,844]]){const c=await b.newContext({viewport:{width:w,height:h}});await c.route(/fonts\.|cm-training|drive\.google|canva/,r=>r.fulfill({status:200,body:''}));const p=await c.newPage();p.on('pageerror',e=>ck(0,e.message));
 await p.goto(BASE+'?ticket='+encodeURIComponent(tk({p:'STAFF '+P,first:'Sam',last:'L'+ID.replace(/\W/g,'')+Date.now()%1e6+w,b:'B100926',exp:Date.now()+3e5})));await p.waitForSelector('.day-card');
 const m=await p.evaluate(([d,id])=>{const a=dayByNum(d).modules;return [a.some(x=>x.id===id),a.some(x=>/demo$/.test(x.id)),!!moduleById(id)]},[+DAY,ID]);ck(m[0]&&!m[1]&&m[2],'module '+m);
 await p.evaluate(([d,id])=>{typeof openModule==='function'?openModule(d,id):(()=>{state.dayNum=d;const st=stepsOf(dayByNum(d));state.step=st.findIndex(s=>s.type==='module'&&s.module.id===id);goto('player')})()},[+DAY,ID]);await p.waitForTimeout(500);
 for(const right of [true,false]){ if(right)await p.locator(`#px-${ID} button`,{hasText:/Start/}).click();else await p.locator(`#px-${ID} button`,{hasText:/again/i}).click();
  for(let g=0;g<40;g++){const s=await p.evaluate(id=>{const x=CSPractice.where(id);return x.step},ID);if(!s)break;
   if(s.t==='choice'){await p.locator('.px-opt',{hasText:s.options.find(o=>!!o.ok===right).a}).first().click()}
   if(s.t==='fields'){for(let i=0;i<s.fields.length;i++)await p.fill(`#px-${ID}-f${i}`,right?s.fields[i].answer.replace('(your first name)',w>1000?'(Sam)':'(José D’Ángelo)'):'nope');await p.locator(`#px-${ID} button`,{hasText:'Check'}).click()}
   if(s.t==='number'){await p.fill(`#px-${ID}-n`,right?String(s.answer):'1');await p.locator(`#px-${ID} button`,{hasText:'Check'}).click()}
   if(s.t==='order'){for(let i=0;i<s.items.length;i++)await p.locator('.px-opt',{hasText:s.items[right?i:(i+1)%s.items.length]}).first().click()}
   
   if(w>1000){const o=await p.evaluate(id=>{const h=document.getElementById('px-'+id).closest('.stage-body')||document.body;return h.scrollHeight-h.clientHeight},ID);ck(o<=2,`step ${g} scrolls ${o}`)}
   ck(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'wide step '+g);await p.locator('.px-next button').click()}
  const s=await p.evaluate(id=>state.progress.practice[id],ID);ck(right?s.last===100:(s.last===0&&s.best===100&&s.runs===2),'score '+JSON.stringify(s))}
 await p.waitForTimeout(1200);await p.evaluate(()=>goto('scorecard'));await p.waitForTimeout(700);ck(/Practice Lab: /.test(await p.textContent('body')),'on the scorecard');}
const p=await b.newPage();p.on('pageerror',e=>ck(0,'trainee '+e.message));await p.goto(BASE+'?ticket='+encodeURIComponent(tk({p:P,first:'Tom',last:'Lee',b:'B100926',exp:Date.now()+3e5})));await p.waitForSelector('.day-card');ck(await p.evaluate(([d,id])=>!dayByNum(d).modules.some(x=>x.id===id)&&dayByNum(d).modules.some(x=>/demo$/.test(x.id)),[+DAY,ID]),'trainee unchanged');
await b.close();console.log(ID,bad?bad+' FAILED':'OK');process.exit(bad?1:0)})().catch(e=>{console.log(String(e).slice(0,700));process.exit(1)});
