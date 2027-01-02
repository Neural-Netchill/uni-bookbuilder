// player.js: plays VIDEO (the words) with SHOT (the pictures). AUDIO = {src, cues} from video.py voice, or null: then the browser reads the words aloud.
{const $=q=>document.querySelector(q),L=VIDEO.lines,Y=window.speechSynthesis,UI={play:'Play or pause',back:'Back 10 seconds',next:'Forward 10 seconds',cc:'Subtitles',voice:'Voice',full:'Full screen',speed:'Speed',right:'Right!',wrong:'Not yet.',go:'Continue',...VIDEO.ui};
const cues={};let len=0;
if(AUDIO){Object.assign(cues,AUDIO.cues);len=AUDIO.length}else{let t=.4,ch='';for(const [id,c,x] of L){if(ch&&ch!==c)t+=.6;ch=c;const d=1+x.split(/\s+/).length*.38;cues[id]=[t,t+d];t+=d+.3}len=t+1}
// one clock for both kinds of sound
const A=AUDIO?new Audio(AUDIO.src):null;let clock=0,on=false,rate=1,cc=true,mute=false,last=-1,asked=false,tall=null,talking=-1,busy=false;
const time=()=>A?A.currentTime:clock,line=t=>{let i=0;while(i<L.length-1&&t>=cues[L[i+1][0]][0]-.12)i++;return i},fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const draw=t=>{const i=line(t),[id,ch,x]=L[i],[a,b]=cues[id];Object.assign(now,{s:!on&&t<.3?b-a:Math.max(0,t-a+.12),D:b-a,P:!!tall,t});$('#pic').innerHTML=SHOT[id](now);
 if(i!==last){last=i;$('#cap').textContent=x;document.querySelectorAll('#chs button').forEach(k=>k.setAttribute('aria-current',k.dataset.c===ch))}
 $('#cap').hidden=!cc;$('#done').style.width=clamp(t/len)*100+'%';$('#tm').textContent=fmt(t)+' / '+fmt(len);$('#seek').setAttribute('aria-valuenow',Math.round(t));$('#seek').setAttribute('aria-valuetext',fmt(t))};
const quiet=()=>{talking=-1;busy=false;try{Y&&Y.cancel()}catch{}};
const speak=i=>{talking=i;if(!Y||mute)return;const u=new SpeechSynthesisUtterance(L[i][2]);u.lang=VIDEO.lang||'en-GB';u.rate=rate;const v=Y.getVoices().find(v=>v.name===$('#vo').value);if(v)u.voice=v;busy=true;const me=i,end=()=>{if(talking===me)busy=false};u.onend=u.onerror=end;setTimeout(()=>{if(talking===me&&busy&&!Y.speaking)busy=false},1500);Y.speak(u)};
const icon=()=>{$('#pp').textContent=on?'❚❚':'▶';$('#big').hidden=on||!$('#quiz').hidden;last=-1;draw(time())};
const play=()=>{if(!$('#quiz').hidden)return;on=!on;if(on&&time()>=len-.1)jump(0);if(A)on?A.play().catch(()=>{on=false;icon()}):A.pause();else quiet();icon()};
const jump=t=>{quiet();$('#quiz').hidden=true;t=clamp(t,0,len-.05);if(A)A.currentTime=t;else clock=t;asked=!!VIDEO.quiz&&t>cues[VIDEO.quiz.after][1]+.1;last=-1;draw(t);icon()};
const quiz=()=>{const Q=VIDEO.quiz,q=$('#quiz');asked=true;on=false;A&&A.pause();quiet();q.hidden=false;icon();q.innerHTML=`<p>${esc(Q.q)}</p>`+Q.opts.map((o,i)=>`<button type="button" data-i="${i}">${esc(o.t)}</button>`).join('');
 q.onclick=e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(b.dataset.go){q.hidden=true;play();return}const o=Q.opts[b.dataset.i];q.innerHTML=`<p role="status"><b>${o.ok?UI.right:UI.wrong}</b> ${esc(o.why)}</p><button type="button" data-go="1">${UI.go}</button>`;q.querySelector('button').focus()}};
let lt=0;const loop=n=>{requestAnimationFrame(loop);const dt=Math.min(.1,(n-lt)/1000);lt=n;if(!on)return;
 if(!A){const i=line(clock),[a,b]=cues[L[i][0]];if(talking!==i&&clock>=a-.12)speak(i);if(!(busy&&clock>=b))clock+=dt*rate}
 const t=time();if(VIDEO.quiz&&!asked&&t>=cues[VIDEO.quiz.after][1]+.1&&!busy){quiz();return}if(t>=len-.05){on=false;A&&A.pause();icon();return}draw(t)};
const size=()=>{const x=innerWidth<620||innerHeight>innerWidth*1.15;if(x!==tall){tall=x;document.body.classList.toggle('tall',x);draw(time())}};
document.title=VIDEO.title;document.documentElement.lang=(VIDEO.lang||'en').slice(0,2);$('#h').textContent=VIDEO.title;$('#sb').textContent=[VIDEO.sub,VIDEO.course].filter(Boolean).join(' · ');$('#foot').textContent=VIDEO.credits||'';
const start=c=>cues[L.find(l=>l[1]===c)[0]][0];$('#chs').innerHTML=VIDEO.chapters.map(([c,n])=>`<li><button type="button" data-c="${c}"><time>${fmt(start(c))}</time> ${esc(n)}</button></li>`).join('');$('#chs').onclick=e=>{const b=e.target.closest('button');if(b){jump(start(b.dataset.c));on||play();scrollTo(0,0)}};
$('#seek').setAttribute('aria-valuemax',Math.round(len));for(const [id,k] of [['pp','play'],['bk','back'],['fw','next'],['cc','cc'],['fs','full'],['sp','speed'],['vo','voice'],['big','play']])$('#'+id).setAttribute('aria-label',UI[k]);$('#cc').textContent=UI.cc;$('#fs').textContent=UI.full;
$('#stage').onclick=$('#pp').onclick=play;$('#bk').onclick=()=>jump(time()-10);$('#fw').onclick=()=>jump(time()+10);$('#cc').onclick=e=>{cc=!cc;e.currentTarget.setAttribute('aria-pressed',cc);draw(time())};$('#sp').onchange=e=>{rate=+e.target.value;if(A)A.playbackRate=rate};
$('#fs').hidden=!document.fullscreenEnabled;$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#stage').requestFullscreen().catch(()=>{});
{const s=$('#seek'),to=e=>{const r=s.getBoundingClientRect();jump((e.clientX-r.left)/r.width*len)};let d=0;s.onpointerdown=e=>{d=1;s.setPointerCapture(e.pointerId);to(e)};s.onpointermove=e=>d&&to(e);s.onpointerup=s.onpointercancel=()=>d=0}
addEventListener('keydown',e=>{if(/SELECT|BUTTON/.test(e.target.tagName)&&e.key===' '||e.target.tagName==='SELECT')return;const k={' ':play,k:play,ArrowLeft:()=>jump(time()-5),ArrowRight:()=>jump(time()+5),f:()=>$('#fs').click(),c:()=>$('#cc').click()}[e.key];if(k){e.preventDefault();k()}});
const voices=()=>{const v=Y?Y.getVoices().filter(v=>v.lang.slice(0,2)===(VIDEO.lang||'en').slice(0,2)):[];$('#vo').hidden=!!A||v.length<2;$('#vo').innerHTML=v.map(x=>`<option>${esc(x.name)}</option>`).join('');const nice=v.find(x=>/natural|premium|enhanced|google/i.test(x.name));if(nice)$('#vo').value=nice.name};if(Y&&!A){voices();Y.onvoiceschanged=voices}else $('#vo').hidden=true;$('#vo').onchange=quiet;
if(A){A.preload='auto';A.onended=()=>{on=false;icon()}}
window.film={cues,len,lines:L,size:x=>{tall=x;document.body.classList.toggle('tall',x)},still:(t,sub=true)=>{$('#big').hidden=true;on=true;cc=sub;last=-1;draw(t);on=false}};      // for the picture check and the MP4
addEventListener('resize',size);size();icon();requestAnimationFrame(loop)}
