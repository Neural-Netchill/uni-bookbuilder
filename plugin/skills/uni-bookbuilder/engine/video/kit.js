// kit.js: the drawing kit of the videos. Never edit it for one video; change colours in video.js: Object.assign(C, { red: '#0055aa' }).
// A picture = one() big square or two() squares of 800 x 800. The player puts them beside each other on a wide screen and below each other on a phone.
// Times are parts of the spoken line: 0 = its start, .5 = halfway, 1 = its end. So a picture fits every voice and every language.
const C={ink:'#14141f',red:'#d3122f',blue:'#2747d8',green:'#0a7d55',amber:'#ffb01f',grey:'#6a6a78',white:'#ffffff',sky:'#d9ebff',mint:'#d3f3e3',rose:'#ffdfe2',sand:'#fbf0d7',lilac:'#e6e1ff'};
const now={s:0,D:1,P:false,t:0};                                                        // seconds in this line, its length, phone?, film time. Set by the player
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ease=x=>{x=clamp(x);return x*x*(3-2*x)}, mix=(a,b,p)=>a+(b-a)*p;
const after=(at,dur=.5)=>ease((now.s-at*now.D)/dur);                                      // 0 before the moment, 1 when it is done (dur in seconds)
const move=(from,to,at=0,dur=.9)=>mix(from,to,after(at,dur));                            // a number that changes: move(100, 600, .3)
const num=v=>Math.round(v).toLocaleString((VIDEO.numbers||'en-US'));                     // num(move(0, 7200, .2)) counts up
const esc=s=>String(s).replace(/&(?!#?\w+;)/g,'&amp;').replace(/</g,'&lt;');
const LINE='stroke="'+C.ink+'" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';
const at=(x,y,h,k=1,r=0,o=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" opacity="${o}">${h}</g>`;    // put a drawing somewhere: size k, turn r
const show=(when,h)=>{const p=after(when,.4);return p?`<g opacity="${p}" transform="translate(0 ${(1-p)*36})">${h}</g>`:''};    // slides in
const pop=(when,x,y,h,k=1)=>{const q=clamp((now.s-when*now.D)/.45);if(q<=0)return '';return at(x,y,h,k*(1+2.2*(q-1)**3+1.2*(q-1)**2))};   // jumps in
const hide=(when,h)=>{const p=1-after(when,.35);return p?`<g opacity="${p}">${h}</g>`:''};
// text: a string, or a list for several lines. Sizes: 120 result, 76 title, 54 normal, 44 smallest
const text=(x,y,t,size=54,color=C.ink,anchor='middle')=>[].concat(t).map((l,i)=>`<text x="${x}" y="${y+i*size*1.15}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${esc(l)}</text>`).join('');
const rect=(x,y,w,h,fill,line)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" ${line?LINE:''}/>`;
const card=(x,y,w,h,title,lines,color=C.blue)=>rect(x,y,w,h,C.white,1)+`<path d="M${x+4} ${y+84}v-62q0 -18 18 -18h${w-44}q18 0 18 18v62z" fill="${color}"/>`+text(x+w/2,y+62,title,46,C.white)+text(x+w/2,y+150,lines,50);
const arrow=(x1,y1,x2,y2,when=0,color=C.ink)=>{const p=after(when,.6);if(!p)return '';const x=mix(x1,x2,p),y=mix(y1,y2,p),a=Math.atan2(y2-y1,x2-x1)*180/Math.PI;return `<path d="M${x1} ${y1}L${x} ${y}" stroke="${color}" stroke-width="12" stroke-linecap="round"/>`+at(x,y,`<path d="M18 0l-34 -24v48z" fill="${color}"/>`,1,a)};
const bar=(x,y,w,h,color,label,value)=>text(x,y-22,label,46,C.ink,'start')+rect(x,y,Math.max(w,2),h,color)+text(x+24,y+h/2+22,value,62,C.white,'start');
const bubble=(x,y,w,lines,tail=-1,size=50)=>{const n=[].concat(lines),h=n.length*size*1.15+60;return at(x,y,`<path d="M${tail*w/4-26} ${h/2-4}l${tail*34+10} 58l48 -58z" fill="${C.white}" ${LINE}/>`+rect(-w/2,-h/2,w,h,C.white,1)+`<path d="M${tail*w/4-22} ${h/2-1}h44" stroke="${C.white}" stroke-width="12"/>`+text(0,-h/2+30+size*.85,n,size))};
// a sum that appears part by part: sum(450, ['20', 'price'], '−', ['12', 'cost'], '=', ['8', 'left'])
const sum=(y,...p)=>{const W=p.map(x=>Array.isArray(x)?Math.max(String(x[0]).length*52,String(x[1]||'').length*23,90):70),tot=W.reduce((a,b)=>a+b+14,-14),k=Math.min(1,760/tot);let x=-tot/2;return at(400,y,p.map((q,i)=>{const c=x+W[i]/2;x+=W[i]+14;const last=i===p.length-1;return show(.1+.7*i/p.length,Array.isArray(q)?text(c,20,q[0],92,last?C.red:C.ink)+(q[1]?text(c,78,q[1],44,C.grey):''):text(c,16,q,80))}).join(''),k)};
// people. person(x, { shirt, hair, style: 'short'|'bun'|'long'|'cap', skin, mood: 'smile'|'sad'|'angry'|'oh', talk: 1, left: [x,y], right: [x,y] }): feet at y 800, hands relative to the middle of the person
const person=(x,o={},k=1,y=800)=>{const c={shirt:C.blue,skin:'#eeb48c',hair:'#4a2a1a',style:'short',mood:'smile',...o},b=Math.sin(now.t*2+x)*4,blink=(now.t*.31+x*.013)%1>.965,open=c.talk&&now.s<now.D&&Math.sin(now.t*17)>-.1;
 const arm=(s,h)=>{if(!h)return '';const [hx,hy]=h,ex=(s+hx)/2+(s<0?-34:34),ey=Math.max(-400,(-400+hy)/2+45),d=`M${s} -395Q${ex} ${ey} ${hx} ${hy}`;return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="58" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c.shirt}" stroke-width="45" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="27" fill="${c.skin}" ${LINE}/>`};
 const back=c.style==='long'?`<path d="M-108 -560q-10 -150 108 -150q118 0 108 150l14 190h-244z" fill="${c.hair}" ${LINE}/>`:c.style==='bun'?`<circle cx="0" cy="-708" r="42" fill="${c.hair}" ${LINE}/>`:'';
 const top=c.style==='cap'?`<path d="M-98 -612q4 -96 98 -96q94 0 98 96z" fill="${C.amber}" ${LINE}/><path d="M0 -612h140q-8 -30 -52 -30" fill="${C.amber}" ${LINE}/>`:`<path d="M-98 -590c-10 -92 44 -124 98 -124c58 0 108 32 98 124c-14 -34 -26 -52 -44 -62c-40 16 -90 12 -116 2c-16 12 -28 30 -36 60z" fill="${c.hair}" ${LINE}/>`;
 const brow={angry:'M-58 -606l42 17M58 -606l-42 17',sad:'M-58 -590l40 -14M58 -590l-40 -14'}[c.mood]||'M-56 -604q18 -12 36 -2M20 -606q18 -10 36 2';
 const mouth=open?`<ellipse cx="0" cy="-508" rx="22" ry="17" fill="${C.ink}"/>`:c.mood==='oh'?`<circle cx="0" cy="-507" r="13" fill="${C.ink}"/>`:`<path d="${c.mood==='smile'?'M-34 -520q34 34 68 0':'M-30 -500q30 -20 60 0'}" fill="none" ${LINE}/>`;
 return at(x,y,at(0,b,`${back}<path d="M-132 4v-334q0 -108 132 -108t132 108v334z" fill="${c.shirt}" ${LINE}/><path d="M-28 -480h56v52q-28 22 -56 0z" fill="${c.skin}" ${LINE}/><ellipse cx="0" cy="-570" rx="96" ry="112" fill="${c.skin}" ${LINE}/>${top}<ellipse cx="-36" cy="-568" rx="9" ry="${blink?2:13}" fill="${C.ink}"/><ellipse cx="36" cy="-568" rx="9" ry="${blink?2:13}" fill="${C.ink}"/><path d="${brow}" fill="none" ${LINE}/>${mouth}`)+arm(-108,c.left)+arm(108,c.right),k)};
// things. Each is drawn around (0, 0); place it with at() or pop()
const coin=(t='kr')=>`<circle r="62" fill="${C.amber}" ${LINE}/>`+text(0,20,t,54);
const tag=(t,color=C.amber)=>`<path d="M-150 -62h240l60 62l-60 62h-240z" fill="${color}" ${LINE}/><circle cx="98" r="11" fill="${C.ink}"/>`+text(-34,24,t,66);
const paper=(title,t,color=C.red)=>`<path d="M-110 -140h220v280l-27 -18l-28 18l-27 -18l-28 18l-27 -18l-28 18l-27 -18l-28 18z" fill="${C.white}" ${LINE}/>`+text(0,-76,title,44)+`<path d="M-70 -46h140M-70 -22h90" ${LINE}/>`+text(0,62,t,60,color);
const box=(t,color=C.sand)=>`<path d="M-100 -70h200v140h-200zM-100 -70l34 -36h200l-34 36M100 70l34 -36v-140" fill="${color}" ${LINE}/>`+text(0,20,t,50);
const shop=(t)=>`<path d="M-170 150v-210h340v210z" fill="${C.white}" ${LINE}/><path d="M-190 -60l30 -90h320l30 90z" fill="${C.red}" ${LINE}/><path d="M-40 150v-120h80v120" fill="${C.sky}" ${LINE}/>`+text(0,-90,t,48,C.white);
const tick=`<path d="M-50 0l34 40l70 -84" fill="none" stroke="${C.green}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>`, cross=`<path d="M-42 -42l84 84M42 -42l-84 84" stroke="${C.red}" stroke-width="26" stroke-linecap="round"/>`;
// the same thing many times: many(12, i => at(0, 0, coin(), .5), 4) = rows of 4
const many=(n,f,per=5,w=150,x=400,y=200)=>Array.from({length:n},(_,i)=>pop(.05+.6*i/n,x+(i%per-(Math.min(n,per)-1)/2)*w,y+Math.floor(i/per)*w,f(i))).join('');
// frames: the only things a picture may return
const frame=(bg,h,floor)=>{const [w,H]=now.P?[800,1400]:[1600,900];return `<svg viewBox="0 0 ${w} ${H}" role="img" aria-label="Picture for the spoken sentence"><rect width="${w}" height="${H}" fill="${bg}"/>${floor?`<path d="M0 ${H*.86}h${w}v${H*.14}h-${w}z" fill="${C.ink}" opacity=".12"/>`:''}${h}</svg>`};
const one=(bg,h,floor)=>frame(bg,now.P?at(0,300,h):at(400,40,h),floor);
const two=(bg,a,b,floor)=>frame(bg,now.P?at(85,20,a,.79)+at(85,690,b,.79):at(20,40,a,.96)+at(812,40,b,.96),floor);
