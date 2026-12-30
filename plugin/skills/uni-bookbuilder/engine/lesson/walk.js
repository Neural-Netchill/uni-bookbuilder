// walk.js: clicks through a packed lesson in a browser. node walk.js a|b LESSON.html OUT_DIR
// a = wide screen, step by step, types the first typical mistake everywhere. b = phone width, Exam mode, the other number style.
let pw;for(const m of ['playwright','playwright-core'])try{pw=pw||require(m)}catch{}
if(!pw){console.log('no browser test: Playwright is not installed. Open the file and click through it yourself.');process.exit(3)}
const path=require('path'),[,,mode,file,out]=process.argv,wide=mode==='a',w=wide?1100:380;
(async()=>{let b;for(const o of [{},{executablePath:'/opt/pw-browsers/chromium'},{channel:'chrome'},{channel:'msedge'}])try{b=b||await pw.chromium.launch(o)}catch{}
 if(!b){console.log('no browser test: no browser found for Playwright.');process.exit(3)}
 const p=await b.newPage({viewport:{width:w,height:820},reducedMotion:'reduce'}),bad=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>bad.push('script error: '+e.message));p.on('console',m=>m.type()==='error'&&bad.push('console: '+m.text()));
 await p.goto('file://'+path.resolve(file));const L=await p.evaluate(()=>JSON.parse(JSON.stringify(LESSON)));const st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('lesson-'+LESSON.id)));
 const shot=n=>p.screenshot({path:path.join(out,`${mode}-${n}.png`),fullPage:true});await shot('00-start');if(!wide&&await p.isVisible('#pace-fast'))await p.click('#pace-fast');await p.click('#st');let n=0;
 try{for(;n<200;n++){const at=(await st()).at;if(!at)break;const s=L.screens.find(x=>x.id===at);
  if(s){if(s.k==='choice')await p.click(`.opts button[data-i="${s.opts.findIndex(o=>o.ok)}"]`);
   if(s.k==='film'){const c=await p.evaluate(k=>FILMS[k].steps.length,s.film);for(let i=0;i<c;i++){if(wide)await p.locator('.film').screenshot({path:path.join(out,`film-${s.film}-${i}.png`)});await p.click('[data-f=next]')}}
   if(s.w==='sorter')for(let i=0;i<s.data.length;i++)await p.click(`[data-i="${i}"] [data-c="${s.data[i].ok}"]`);
   for(const q of s.parts||[]){if(q.g)continue;const r=p.locator(`[data-p="${q.id}"]`);if(!await r.count())continue;if(q.pick){await r.locator(`[data-o="${q.ok}"]`).click();continue}
     const i=r.locator('input');if(wide&&q.traps){await i.fill(String(q.traps[0][0]));await r.locator('[data-check]').click();if(await r.locator('.fb').textContent()!==q.traps[0][1])bad.push(`${q.id}: the message for the mistake ${q.traps[0][0]} does not appear`)}
     await i.fill(q.ans.toLocaleString(wide?'en-US':'da-DK'));await i.press('Enter');if(!/ok/.test(await r.locator('.fb').getAttribute('class')))bad.push(`${q.id}: the right answer is refused`)}
   if(s.k==='write'){await p.fill('#wr','word '.repeat(60));await p.click('#wr-m')}
   if(s.k==='order')for(let i=0;i<s.steps.length;i++)await p.click(`.ord [data-i="${i}"]`);
   if(s.k==='drill')for(const it of s.items){await p.click(`[data-j="${it[1]}"]`);await p.click('#nx button')}
   if(s.k==='mock'){await p.click('#ms');for(const [i,q] of s.items.entries()){if(wide&&!i)continue;const r=p.locator(`[data-q="${i}"]`);q.opts?await r.locator(`[data-o="${q.ok}"]`).click():await r.locator('input').fill(String(q.ans))}await shot(`${String(n+1).padStart(2,'0')}-${at}-test`);await p.click('#mh');if(wide)await p.click('#mh');
     const R=(await st()).r[s.id],t=s.items.reduce((a,q)=>a+(q.pts||1),0),want=t-(wide?s.items[0].pts||1:0);if(R.p!==want)bad.push(`${at}: the test gives ${R.p} points instead of ${want}`)}}
  await p.waitForTimeout(150);const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(over>0)bad.push(`${at}: ${over} px too wide`);
  await shot(`${String(n+1).padStart(2,'0')}-${at}`);const t=(await p.innerText('body')).match(/undefined|NaN|\[object|=> `|\{\d\}/);if(t)bad.push(`${at}: broken text "${t[0]}"`);
  if(await p.evaluate(()=>document.querySelector('#next').className!=='go'))bad.push(`${at}: cannot be finished`);
  if(at===L.screens.at(-1).id){n++;break}await p.click('#end button')}
  const done=Object.keys((await st()).done).length;await p.reload();if((await st()).at!==L.screens.at(-1).id||Object.keys((await st()).done).length!==done)bad.push('progress is lost after a reload')}catch(e){bad.push('stopped: '+e.message.split('\n')[0])}
 console.log(`${wide?'wide screen, step by step':'phone, exam mode'}: ${n} pages`,bad.length?'\nERROR     '+bad.join('\nERROR     '):'ok');await b.close();process.exit(bad.length?1:0)})();
