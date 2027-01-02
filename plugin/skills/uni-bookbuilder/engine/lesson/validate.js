// validate.js: reads a lesson without a browser and recomputes every sum. node validate.js LESSON_DIR [strings]
const fs=require('fs'),path=require('path'),vm=require('vm');
const dir=path.resolve(process.argv[2]),read=f=>fs.readFileSync(f,'utf8');
const c=vm.createContext({console});const load=f=>vm.runInContext(read(f),c,{filename:path.basename(f)});
const strings=[...new Set([...(read(path.join(__dirname,'helpers.js'))+read(path.join(__dirname,'engine.js'))).matchAll(/\bT\('((?:[^'\\]|\\.)*)'/g)].map(m=>m[1].replace(/\\'/g,"'")))];
const E=[],W=[],err=(w,t)=>E.push(w+': '+t),warn=(w,t)=>W.push(w+': '+t);
try{load(path.join(__dirname,'helpers.js'));for(const f of ['lesson.js','films.js','widgets.js'])load(path.join(dir,f))}catch(e){console.log('ERROR the files do not load:',e.message,(e.stack||'').split('\n')[0]);process.exit(1)}
const {L,F,G,SET,calc,tolOf}=vm.runInContext('({L:LESSON,F:FILMS,G:WIDGETS,SET,calc,tolOf})',c);
if(process.argv[3]==='strings'){console.log(JSON.stringify(Object.fromEntries(strings.filter(s=>!SET.ui[s]).map(s=>[s,''])),null,1));process.exit(0)}
const plain=s=>String(s??'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(), num=x=>typeof x==='number'&&isFinite(x);
for(const k of ['id','course','title','part','lead'])if(!L[k])err('LESSON',`"${k}" is missing`);
if(!/^[a-z0-9][a-z0-9-]*$/.test(L.id||''))err('LESSON','id may only hold a-z, 0-9 and -');
if(!/^en/.test(SET.lang)){const m=strings.filter(s=>!SET.ui[s]);if(m.length)err('SET.ui',`${m.length} interface texts are not translated yet (run: lesson.py strings), first: "${m[0]}"`)}
const ids=new Set,seen=(w,id)=>{if(!id)err(w,'has no id');else if(ids.has(id))err(w,`id "${id}" is used twice`);ids.add(id)};
// every "a + b = c" in an explanation is recomputed, with the rounding that the text shows
const sums=(w,t)=>{const found=[];for(const clause of plain(t).split(/,\s+|;\s*|\.\s+|\.$|:\s+/)){if(!clause.includes('='))continue;const side=clause.split('=').map(x=>x.trim());
  for(let i=1;i<side.length;i++){const a=calc(side[i-1]),b=calc(side[i]);if(!a.length||!b.length){if(/\d/.test(side[i-1])&&/\d/.test(side[i]))warn(w,`could not read the sum "${clause.trim()}"; check it by hand`);continue}
   const d=(side[i].match(/\d[\d.,]*/g)||['']).pop().replace(/[.,]$/,''),m=d.match(/[.,](\d+)$/),dec=m&&!(m[1].length===3&&b.some(x=>x>=1000))?m[1].length:0,pc=/%/.test(side[i])?.01:1,ok=a.some(x=>b.some(y=>Math.abs(x-y)<=.5*10**-dec*pc*(dec||/%/.test(side[i])?1:Number.isInteger(x)?0:1)+1e-7*Math.max(1,Math.abs(x))));
   if(!ok){const soft=[side[i-1],side[i]].some(x=>/\d[^=]*\p{L}{2,}[^=]*\d/u.test(x))||/^\p{L}{2,}/u.test(side[i-1])||a.some(x=>b.some(y=>Math.abs(Math.abs(x)-Math.abs(y))<=Math.abs(y)*1e-4));   // words between the numbers, a sign or a rounding: a person must look
     (soft?warn:err)(w,`${soft?'check by hand':'wrong sum'}: "${clause.trim()}" (left side is ${a[0]})`)}found.push(...b)}}
 return found};
const part=(w,p)=>{if(p.g)return;seen(w,p.id);w+=' '+p.id;for(const k of ['label','how','err'])if(!p[k])err(w,`"${k}" is missing`);
  if(p.pick){if(!(p.opts||[]).length||!p.opts[p.ok])err(w,'"ok" does not point to an option');sums(w,p.how);return}
  if(!num(p.ans)){err(w,'"ans" must be a number');return}
  if(!p.hint)err(w,'"hint" is missing');const tol=tolOf(p),nums=t=>(plain(t).match(/\d[\d.,]*/g)||[]).flatMap(x=>calc(x.replace(/[.,]$/,'')));
  if(nums(p.hint).some(x=>Math.abs(x-p.ans)<1e-9))warn(w,'the hint shows the answer');
  const got=sums(w,p.how);if(!got.concat(nums(p.how)).some(x=>Math.abs(x-p.ans)<=tol||p.pct&&Math.abs(x*100-p.ans)<=tol))err(w,`the explanation "${p.how}" never reaches the answer ${p.ans}`);
  if(!got.length)warn(w,'"how" shows no complete sum (a + b = c), so the answer was not recomputed');
  for(const t of p.traps||[]){if(!num(t[0])||!t[1])err(w,'a trap needs [number, message]');else if(Math.abs(t[0]-p.ans)<=tol)err(w,`trap ${t[0]} lies inside the tolerance of the answer`)}};
const SETS=[];let last=0,film=0,calcs=0;
if(!(L.stops||[]).length)err('LESSON','no stops');
(L.stops||[]).forEach((s,i)=>{for(const k of ['n','min','d','take'])if(!s[k])err(`stop ${i+1}`,`"${k}" is missing`);if(!L.screens.some(x=>x.stop===i))err(`stop ${i+1}`,'has no pages');if(s.min>40)warn(`stop ${i+1}`,`${s.min} minutes is long; split it`)});
const KINDS=['choice','film','widget','exam','write','order','drill','mock','sheet'];
for(const s of L.screens||[]){const w=`page ${s.id}`;seen(w,s.id);if(!KINDS.includes(s.k)){err(w,`unknown kind "${s.k}"`);continue}
  if(!s.h)err(w,'has no heading');if(!L.stops[s.stop])err(w,'stop does not exist');if(s.stop<last)err(w,'pages must follow the order of the stops');last=s.stop;
  const need=(...k)=>k.forEach(x=>{if(!s[x]||Array.isArray(s[x])&&!s[x].length)err(w,`"${x}" is missing`)});
  if(s.k==='choice'){need('opts');if((s.opts||[]).filter(o=>o.ok).length!==1)err(w,'exactly one option must be right');if((s.opts||[]).some(o=>!o.why))err(w,'every option needs a "why"');SETS.push([(s.opts||[]).map(o=>plain(o.t)),(s.opts||[]).findIndex(o=>o.ok)])}
  if(s.k==='film'){film++;const f=F[s.film];if(!f)err(w,`film "${s.film}" does not exist`);else{if(f.steps.length<3)warn(w,'film has fewer than 3 steps');for(const m of f.svg.matchAll(/data-s="([^"]*)"/g))if(!/^\d+-\d*$/.test(m[1])||+m[1].split('-')[0]>=f.steps.length)err(w,`data-s="${m[1]}" never shows or is written wrong`);if(!/aria-label=/.test(f.svg))warn(w,'the drawing has no aria-label')}}
  if(s.k==='widget'){if(s.w&&!G[s.w])err(w,`widget "${s.w}" does not exist`);if(!s.w&&!s.parts)err(w,'needs a widget or parts')}
  if(s.k==='exam'){need('given','parts','write','why','src','min');if(!s.paper&&!s.q)err(w,'needs the question: paper or q');if(!(s.parts||[]).some(p=>p.final))warn(w,'no part is marked final:1, so Exam mode shows every step')}
  if(s.k==='write'){need('rubric','model');if(!s.paper&&!s.q)err(w,'needs the question: paper or q')}
  if(s.k==='order'){need('html','steps');const n=(s.steps||[]).length;if(n<3||n>11)err(w,'3 to 11 steps');if(s.asks&&s.asks.length!==n)err(w,'"asks" needs one question per step');if(!s.asks)warn(w,'no "asks": a wrong tap gives no real help');(s.steps||[]).forEach(t=>sums(w,t))}
  if(s.k==='drill'){need('types','items');(s.items||[]).forEach((q,i)=>{if(!s.types[q[1]])err(w,`item ${i+1}: answer type does not exist`);if(!q[3])err(w,`item ${i+1}: no reason after the answer`);if(plain(q[0]).length<60)warn(w,`item ${i+1} is very short; can it be understood on its own?`)})}
  if(s.k==='mock'){need('items','min');(s.items||[]).forEach((q,i)=>{const v=`${w} question ${i+1}`;if(!q.t)err(v,'no topic "t"');if(!q.why)err(v,'no "why"');if(q.opts){if(!q.opts[q.ok])err(v,'"ok" does not point to an option');SETS.push([q.opts.map(plain),q.ok])}else if(!num(q.ans))err(v,'needs opts + ok, or ans');else{const got=sums(v,q.how);if(!got.some(x=>Math.abs(x-q.ans)<=tolOf(q)||q.pct&&Math.abs(x*100-q.ans)<=tolOf(q)))err(v,`"how" must be a complete sum that reaches ${q.ans}`)}})}
  if((s.parts||[]).some(p=>!p.g&&!p.pick)){calcs++;if(!s.form)err(w,'a page with calculations needs a formula box ("form")')}
  (s.parts||[]).forEach(p=>part(w,p));if(s.w==='sorter'&&(s.data||[]).some(d=>!d.w||!d.t))err(w,'every line to sort needs t, ok and w')}
if((L.screens||[]).at(-1)?.k!=='sheet')err('LESSON','the last page must be the error sheet (k: "sheet")');
const many=SETS.filter(([o])=>o.length>2),long=many.filter(([o,k])=>o.every((x,i)=>i===k||x.length<o[k].length));if(many.length>4&&long.length/many.length>.5)warn('choices',`the right option is the longest in ${long.length} of ${many.length}; learners notice that`);
const pos=many.map(([,k])=>k);if(pos.length>4&&pos.some(p=>pos.filter(x=>x===p).length/pos.length>.7))warn('choices','the right option is nearly always in the same place');
const all=['lesson.js','films.js','widgets.js'].map(f=>read(path.join(dir,f))).join('\n');
if(/\{\{|TODO|lorem ipsum/i.test(all))err('text','a placeholder is left ({{...}} or TODO)');
if(/<(?:img|script|iframe)[^>]+src=["']https?:/i.test(all))err('text','pictures and scripts from other sites do not load everywhere; put them in the folder');
Object.values(L.videos||{}).flat().forEach(v=>{if(!/^https:\/\//.test(v[1]))err('videos',`"${v[0]}" has no https link`)});
if(!film)warn('LESSON','no film');
// compact lessons: about 90 minutes, one main idea per page, a limited number of boxes
if(L.compact){const main=L.screens.filter(s=>!L.stops[s.stop]?.extra),box=main.flatMap(s=>s.parts||[]).filter(p=>!p.g&&!p.fastOnly).length,min=L.stops.reduce((a,s)=>a+(s.extra?0:s.min),0);
  if(main.length>18)warn('compact',`${main.length} pages; aim for 18 or fewer, or move some to a stop with extra: 1`);if(box>45)warn('compact',`${box} answer boxes; aim for 45 or fewer: solve half of each question in a table ("x")`);if(min>110)warn('compact',`${min} minutes; aim for about 90`);
  for(const s of main)if(!s.idea&&['film','widget','exam','write','order'].includes(s.k))err('page '+s.id,'"idea" is missing: the one sentence this page is about')}
for(const b of L.breaks||[])if(!L.stops[b]||b===L.stops.length-1)err('LESSON',`breaks: no stop comes after stop number ${b} (counted from 0)`);
// words that leave the learner guessing
for(const s of L.screens)for(const p of s.parts||[])for(const k of ['hint','err'])if(/\b(same again|do the same|as before|see above|like before|the same sum)\b/i.test(p[k]||''))warn('page '+s.id+' '+p.id,`"${k}" points to something the learner must search for; write the full instruction with the names of the numbers`);
console.log(`${L.title}: ${L.stops.length} stops, ${L.screens.length} pages, ${calcs} with calculations, ${film} films, ${L.stops.reduce((a,s)=>a+s.min,0)} minutes`);
W.forEach(x=>console.log('look at   ',x));E.forEach(x=>console.log('ERROR     ',x));console.log(E.length?`${E.length} errors`:'content ok');process.exit(E.length?1:0);
