// helpers.js: small tools for the content files (lesson.js, films.js, widgets.js). Loaded first. Do not edit per lesson.
const SET = { lang:'en', ui:{}, numbers:'en-US' };                                    // changed at the top of lesson.js: language, translated interface, 1,000.5 or 'da-DK' 1.000,5
const fmt = (n,d) => (n<0?'−':'')+Math.abs(n).toLocaleString(SET.numbers,d==null?{maximumFractionDigits:3}:{minimumFractionDigits:d,maximumFractionDigits:d});
const T = (s,...a) => (SET.ui[s]||s).replace(/\{(\d)\}/g,(_,i)=>a[i]??'');            // interface text, translated by SET.ui

// ---- building blocks for text
// table: a row with one cell is a heading inside the table; sum = numbers of the rows to print bold
const tbl = (head, rows, sum=[]) => `<div class="scroll"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>r.length===1?`<tr class="unit"><th scope="rowgroup" colspan="${head.length}">${r[0]}</th></tr>`:`<tr${sum.includes(i)?' class="sum"':''}>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const frac = (a,b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const box = (h,t) => `<div class="st"><b>${h}</b><span>${t}</span></div>`;             // one stage of a case; put them in flow(...)
const duo = (a,b) => `<div class="duo">${a}${b}</div>`;                                // two boxes side by side
const cut = t => `<div class="cut">${t}</div>`;                                        // the point where something splits
const flow = (...x) => `<div class="flow">${x.join('')}</div>`;
const Q = (n,x) => `<p class="qn">Question ${n}</p><p class="qt">${x}</p>`;            // the printed question
const again = x => `<details><summary>${T('Read the whole assignment text again')}</summary>${x}</details>`;
const plan = a => `<h3>${T('Your plan')}</h3><ol>${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const ai = () => `<span class="ai">${T('AI-generated')}</span>`;                       // label for everything that is not from the course files

// ---- reading what the learner types: 25,160 · 25.160 · 25 160 · 24,44 · 58.7% · (160) · 5,000 × 7.50
const parse = t => {
  if(/\d\s*[xX]\s*\d/.test(t))return [];                                              // 5000x7 is a sum
  let x=String(t).replace(/[\s\u00a0$€£¥]/g,'').replace(/[−–—]/g,'-');if(/^\(.*\)$/.test(x))x='-'+x.slice(1,-1);
  let m=1;const k=x.match(/(?<=\d)(m|mio|mill|million)\.?$/i);if(k){m=1e6;x=x.slice(0,-k[0].length)}
  x=x.replace(/[\p{L}%]+\.?/gu,'');
  const c=[x.replace(/,/g,''),x.replace(/\./g,'').replace(/,/g,'.'),x.replace(/[.,]/g,'')];
  const v=[...new Set(c)].filter(y=>/^-?\d*\.?\d+$/.test(y)).map(Number);
  return m===1?v:k[1].length>1?v.map(y=>y*m):v.map(y=>y*m).concat(v)};               // 12 m = million or metres
// a sum. Own small parser, no eval. Returns the possible results, because 9,375 can be 9375 or 9.375
const calc = t => {
  let x=String(t).replace(/(?<=\d)\s*(mio|mill|million)\b\.?/gi,'m').replace(/(?<=[\d\s)])[xX](?=[\d\s(])/g,'*').replace(/(?<![\d\p{L}])\p{L}[\p{L}.]*|(?<=\d)\s*(?!m\b)\p{L}[\p{L}.]*/gu,'')
    .replace(/[\s\u00a0$€£¥]/g,'').replace(/[−–—]/g,'-').replace(/[×·]/g,'*').replace(/[÷:]/g,'/').replace(/\+-/g,'-');
  if(x.includes('=')){const s=x.split('=').filter(Boolean);x=s[s.length-1]||''}
  const K=x.match(/\d[\d.,]*m?|[-+*/()%]/gi)||[];if(!K.length||K.length>60||K.join('')!==x)return [];
  const R=K.map(k=>{if(!/^\d/.test(k))return k;const mil=/m/i.test(k)?1e6:1,s=k.replace(/m$/i,'').replace(/[.,]$/,''),p=s.replace(/\d/g,'');
    if(!p)return [+s*mil];const i=Math.max(s.lastIndexOf('.'),s.lastIndexOf(',')),all=+s.replace(/[.,]/g,''),dec=+(s.slice(0,i).replace(/[.,]/g,'')+'.'+s.slice(i+1));
    if(new Set(p).size>1)return [dec*mil];if(p.length>1)return [all*mil];return s.length-i-1===3&&!/^0/.test(s)?(p===','?[all*mil,dec*mil]:[dec*mil,all*mil]):[dec*mil]});
  const run=pick=>{let i=0;const V=R.map(a=>Array.isArray(a)?a[Math.min(pick(a),a.length-1)]:a);
    const atom=()=>{const k=V[i++];let v;if(k==='-')return -atom();if(k==='+')return atom();if(k==='('){v=sum();if(V[i++]!==')')throw 0}else if(typeof k==='number')v=k;else throw 0;while(V[i]==='%'){v/=100;i++}return v};
    const mul=()=>{let v=atom();while(V[i]==='*'||V[i]==='/'){const o=V[i++],w=atom();v=o==='*'?v*w:v/w}return v};
    const sum=()=>{let v=mul();while(V[i]==='+'||V[i]==='-'){const o=V[i++],w=mul();v=o==='+'?v+w:v-w}return v};
    const v=sum();if(i!==V.length||!isFinite(v))throw 0;return v};
  const amb=R.filter(a=>Array.isArray(a)&&a.length>1).length,out=[];
  for(let c=0;c<2**Math.min(amb,6);c++){let n=0;try{out.push(run(a=>a.length>1?(c>>Math.min(n++,5))&1:0))}catch{return []}}
  return [...new Set(out)]};
const near = (v,a,t) => Math.abs(v-a)<=t+1e-9;
const tolOf = p => p.tol??(p.pct?.05:Math.max(Math.abs(p.ans)<20?.005:.5,Math.abs(p.ans)*.0002));   // default: half a unit, finer for small answers
const hit = (vals,p,a,tol) => vals.some(v=>near(v,a,tol)||(p.pct&&near(v*100,a,tol)));

// ---- widgets
// A slider with a box for the exact number. dial() keeps both in step and returns a reader: val('id').
const slider = (id,label,min,max,step,val,unit='') => `<div class="sl"><label for="${id}">${label}</label><span class="ty"><input type="text" inputmode="decimal" autocomplete="off" id="${id}" value="${val}"><span>${unit}</span></span><input type="range" id="${id}-r" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${val}"><p class="fb" role="status"></p></div>`;
const dial = (el,draw) => { const V={};
  el.querySelectorAll('.sl').forEach(s=>{const n=s.querySelector('[type=text]'),g=s.querySelector('[type=range]'),f=s.querySelector('.fb'),lo=+g.min,hi=+g.max;
    const read=x=>parse(x.replace(/[.,]$/,'')).concat(calc(x)).find(y=>y>=lo&&y<=hi);   // the reading that fits the range
    V[n.id]=+g.value;n.value=fmt(V[n.id]);
    g.addEventListener('input',()=>{V[n.id]=+g.value;n.value=fmt(+g.value);f.textContent='';draw()});
    n.addEventListener('focus',()=>n.select());
    n.addEventListener('input',()=>{const v=read(n.value);if(v==null)return;V[n.id]=v;g.value=v;f.textContent='';draw()});
    n.addEventListener('change',()=>{if(read(n.value)==null){f.className='fb hint';f.textContent=T('Type a number from {0} to {1}.',fmt(lo),fmt(hi))}n.value=fmt(V[n.id])});
    n.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();n.blur()}})});
  return id=>V[id]};
const bar = (label,id,cls) => `<div><div class="n"><span>${label}</span><span id="${id}"></span></div><div class="t"><i class="${cls}" id="${id}-b"></i></div></div>`; // set the text of #id and the width of #id-b
const WIDGETS = {
  // sort each line into one of two groups. Screen: data [{t, ok:1|0, w: why}], sort: ['name of group 1','name of group 0']
  sorter(el,S,save,data,scr){ const [a,b]=scr.sort||[T('Counts'),T('Ignore')];
    el.innerHTML='<div class="sort">'+data.map((d,i)=>`<div data-i="${i}"><span>${d.t}</span><span class="row"><button type="button" class="small" data-c="1">${a}</button><button type="button" class="small" data-c="0">${b}</button></span><p class="fb" role="status"></p></div>`).join('')+'</div><div class="end"></div>';
    const n=new Set;el.addEventListener('click',e=>{const c=e.target.dataset.c;if(c==null)return;const r=e.target.closest('[data-i]'),d=data[r.dataset.i],ok=+c==d.ok,f=r.querySelector('.fb');
      r.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===e.target));f.className='fb '+(ok?'ok':'no');f.textContent=(ok?T('Right.'):T('Not quite.'))+' '+d.w;
      if(!ok)save.miss(scr.h+': '+d.t.replace(/<[^>]+>/g,''),d.w);n.add(r.dataset.i);if(n.size==data.length)el.querySelector('.end').innerHTML=scr.end||''});
  },
};
