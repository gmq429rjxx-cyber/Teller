{
const APP_VERSION='2026.12.20-1';
const SLOTS=[['arbeit','Frühstück'],['mittag','Mittag'],['jause','Abend'],['snack','Snack'],['drink','Getränk']];
const SL=Object.fromEntries(SLOTS);
const AMP={gruen:'Grün',gelb:'Gelb',rot:'Rot'};
const DEF={height:null,weight:null,target:null,age:null,sex:'m',act:1.35,deficit:500,burn:50,manual:null,gf:false,info:'',coach:null};
/* Keine eingebaute Lebensmittel-Datenbank: die Liste füllt sich aus dem, was du einträgst. */
const FOODS=[];
const EX={
march:['Marschieren auf der Stelle','Locker gehen, Arme mitschwingen. Zum Aufwärmen und zum Erholen zwischen den Übungen.'],
stepjack:['Step-Jacks','Hampelmann ohne Sprung: seitlich steppen, Arme über den Kopf. Leise für die Nachbarn.'],
squat:['Kniebeugen','Füße schulterbreit, Po nach hinten, Knie über den Zehen, Rücken gerade.'],
pushup:['Liegestütz erhöht','Hände auf Couch- oder Tischkante, Körper eine Linie. Leichter: an Tisch oder Wand abstützen, Tempo langsam.'],
lunge:['Ausfallschritt rückwärts','Abwechselnd nach hinten steigen, hinteres Knie Richtung Boden.'],
plank:['Unterarmstütz','Ellbogen unter den Schultern, Bauch fest, Becken nicht durchhängen lassen.'],
bridge:['Glute Bridge','Rückenlage, Füße aufgestellt. Becken heben, bis Knie, Hüfte und Schulter eine Linie bilden.'],
deadbug:['Dead Bug','Rückenlage, Arme hoch, Beine 90°. Gegengleich Arm und Bein strecken, unterer Rücken bleibt am Boden.'],
climber:['Bergsteiger langsam','Liegestützposition (gern an der Couch), Knie abwechselnd zur Brust, kontrolliert.'],
superman:['Superman','Bauchlage, Arme und Beine leicht abheben, 2 Sekunden halten, ablegen.'],
side:['Seitstütz','Halbe Zeit je Seite, Hüfte hoch. Leichter: Knie am Boden.'],
stretch:['Dehnen','Oberschenkel vorne und hinten, Brust, Hüfte. Ruhig atmen.'],
arms:['Armkreisen','Große Kreise vorwärts und rückwärts, Schultern und Brust lockern.'],
pushwide:['Liegestütz breit','Hände deutlich breiter als die Schultern auf Couch- oder Tischkante. Brust zur Kante, 2 s runter, kräftig hoch. Trifft die äußere Brust.'],
pushclose:['Liegestütz eng','Hände schulterbreit oder enger, Ellbogen nah am Körper. Trifft innere Brust und Trizeps. Leichter: höher abstützen.'],
pushneg:['Negativ-Liegestütz','3 Sekunden ganz langsam ablassen, dann auf die Knie und hochdrücken. Baut am schnellsten Brustkraft auf.'],
crunch:['Crunch','Rückenlage, Beine aufgestellt, Hände an den Schläfen. Schulterblätter abheben, Bauch fest, nicht am Nacken ziehen.'],
revcrunch:['Reverse Crunch','Rückenlage, Knie 90°. Becken leicht Richtung Brust einrollen, langsam ablegen. Schont den Nacken.'],
twist:['Russian Twist','Sitzen, Oberkörper leicht nach hinten, Füße am Boden. Oberkörper abwechselnd links und rechts drehen. Seitliche Bauchmuskeln.'],
taps:['Schulter-Taps im Stütz','Liegestützposition an der Couch, abwechselnd mit einer Hand die andere Schulter antippen. Becken ruhig halten.'],
rest:['Pause','Locker atmen, Wasser trinken.']};
const R2=(n,c)=>Array.from({length:n},()=>c);
const PROGS=[
{id:'e10',lvl:1,name:'Einstieg Ganzkörper',desc:'Der sanfte Start: jede Körperregion nur einmal pro Runde, dazwischen lockeres Marschieren.',w:30,r:30,warm:[['march',60]],rounds:[['squat','pushup','march','deadbug'],['bridge','pushup','march','deadbug']],cool:[['stretch',60]]},
{id:'ebb',lvl:1,name:'Einstieg Brust & Bauch',desc:'Brust nur alle 4 Minuten, dazwischen Beine, Bauch und Marschieren zum Erholen.',w:30,r:30,warm:[['march',60],['arms',60]],rounds:[['pushwide','bridge','crunch','march'],['pushclose','squat','deadbug','march']],cool:[['stretch',60]]},
{id:'p10',lvl:2,name:'Kurz & kompakt',desc:'2 Runden, Beine – Brust – Beine – Rumpf im Wechsel.',w:40,r:20,warm:[['march',60]],rounds:R2(2,['squat','pushup','lunge','plank']),cool:[['stretch',60]]},
{id:'bb15',lvl:2,name:'Brust & Bauch',desc:'3 Runden, Brust abwechselnd breit und eng, dazwischen immer Beine und Bauch.',w:40,r:20,rb:40,warm:[['march',60],['arms',60]],rounds:[['pushwide','bridge','crunch'],['pushclose','squat','deadbug'],['pushwide','bridge','revcrunch']],cool:[['stretch',60]]},
{id:'p15',lvl:2,name:'Ganzkörper',desc:'3 Runden, schont Knie und Rücken.',w:40,r:20,warm:[['march',60],['stepjack',60]],rounds:R2(3,['squat','pushup','bridge','deadbug']),cool:[['stretch',60]]},
{id:'bb20',lvl:3,name:'Brust & Bauch intensiv',desc:'Zwischen zwei Brustübungen liegen immer 2 andere Übungen.',w:40,r:20,warm:[['march',60],['arms',60]],rounds:R2(3,['pushwide','squat','revcrunch','pushneg','bridge','twist']),cool:[]},
{id:'p20',lvl:3,name:'Kraft & Kreislauf',desc:'3 Runden mit 6 Übungen.',w:40,r:20,warm:[['march',60],['stepjack',60]],rounds:R2(3,['squat','pushup','lunge','climber','superman','side']),cool:[]}];

const STAND={h:[100,22],s:[100,34],p:[100,64],k:[100,86],f:[100,108],e:[100,50],w:[100,64]};
const STF={...STAND,e:[92,50],w:[90,66],e2:[108,50],w2:[110,66],k:[96,86],f:[95,108],k2:[104,86],f2:[105,108]};
const st=o=>({...STAND,...o}),sf=o=>({...STF,...o});
const PU_A={h:[148,53],s:[140,60],p:[117,80],k:[100,94],f:[84,108],e:[143,74],w:[145,88]};
const PU_B={h:[160,71],s:[150,76],p:[123,89],k:[103,98],f:[84,108],e:[139,65],w:[145,88]};
const LIE={h:[48,103],s:[60,104],p:[90,105]};
const PL={h:[151,85],s:[140,88],p:[111,96],k:[90,102],f:[69,108],e:[140,104],w:[156,106]};
const FIG={
march:{t:1.3,poses:[st({k:[110,72],f:[108,92],e:[92,48],w:[96,60],e2:[108,48],w2:[106,60],k2:[100,86],f2:[100,108]}),st({k2:[110,72],f2:[108,92],e2:[92,48],w2:[96,60],e:[108,48],w:[106,60]})]},
stepjack:{t:1.6,poses:[STF,sf({f:[78,108],k:[86,86],e:[84,24],w:[78,8],e2:[116,24],w2:[122,8]}),STF,sf({f2:[122,108],k2:[114,86],e:[84,24],w:[78,8],e2:[116,24],w2:[122,8]})]},
arms:{t:2.4,poses:[st({e:[100,20],w:[100,6]}),st({e:[114,34],w:[128,34]}),st({e:[100,48],w:[100,62]}),st({e:[86,34],w:[72,34]})]},
squat:{t:2.6,poses:[st({e:[112,44],w:[126,44]}),{h:[106,40],s:[100,52],p:[76,82],k:[106,84],f:[100,108],e:[112,56],w:[126,54]}]},
pushup:{t:2.6,bench:1,poses:[PU_A,PU_B]},pushwide:{t:2.6,bench:1,poses:[PU_A,PU_B]},pushclose:{t:2.6,bench:1,poses:[PU_A,PU_B]},
pushneg:{t:4,bench:1,poses:[PU_A,PU_B]},
lunge:{t:2.6,poses:[STAND,{h:[96,38],s:[96,50],p:[96,80],k:[118,84],f:[118,108],k2:[86,102],f2:[66,106],e:[96,64],w:[96,78]}]},
plank:{t:3,poses:[PL,{...PL,p:[111,98],k:[90,103]}]},
side:{t:3,poses:[{...PL,e2:[128,80],w2:[114,90]},{...PL,p:[110,101],k:[89,104],e2:[127,83],w2:[113,94]}]},
bridge:{t:2.6,poses:[{...LIE,k:[108,91],f:[120,108],e:[76,107],w:[92,107]},{...LIE,h:[48,102],s:[60,102],p:[88,88],k:[110,86],f:[120,108],e:[76,107],w:[92,107]}]},
deadbug:{t:3,poses:[{...LIE,k:[90,83],f:[112,83],e:[60,90],w:[60,76]},{...LIE,k:[111,98],f:[133,100],k2:[90,83],f2:[112,83],e:[60,90],w:[60,76],e2:[46,99],w2:[32,96]}]},
crunch:{t:2.4,poses:[{...LIE,k:[108,90],f:[118,108],e:[54,94],w:[48,98]},{h:[56,88],s:[66,96],p:[90,105],k:[108,90],f:[118,108],e:[60,84],w:[54,90]}]},
revcrunch:{t:2.6,poses:[{...LIE,k:[92,83],f:[114,84],e:[76,107],w:[92,107]},{...LIE,p:[92,100],k:[80,80],f:[100,72],e:[76,107],w:[92,107]}]},
twist:{t:2.4,poses:[{h:[94,63],s:[96,75],p:[100,100],k:[90,84],f:[86,106],k2:[110,84],f2:[114,106],e:[84,80],w:[76,92],e2:[92,84],w2:[78,94]},{h:[106,63],s:[104,75],p:[100,100],k:[90,84],f:[86,106],k2:[110,84],f2:[114,106],e:[116,80],w:[124,92],e2:[108,84],w2:[122,94]}]},
climber:{t:1.6,bench:1,poses:[{...PU_A,k:[124,100],f:[104,104],k2:PU_A.k,f2:PU_A.f},{...PU_A,k2:[124,100],f2:[104,104]}]},
taps:{t:1.6,bench:1,poses:[{...PU_A,e2:[150,62],w2:[141,60]},{...PU_A,e:[150,62],w:[141,60],e2:PU_A.e,w2:PU_A.w}]},
superman:{t:2.6,poses:[{h:[160,100],s:[148,104],p:[118,105],k:[96,106],f:[74,107],e:[162,106],w:[176,106]},{h:[161,94],s:[148,99],p:[118,105],k:[96,103],f:[74,98],e:[162,96],w:[176,91]}]},
stretch:{t:4,poses:[STAND,st({k2:[102,86],f2:[88,74],e2:[96,62],w2:[88,74]})]},
rest:{t:3.2,poses:[STAND,st({h:[100,21],s:[100,33]})]}};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const full=p=>({...p,k2:p.k2||p.k,f2:p.f2||p.f,e2:p.e2||p.e,w2:p.w2||p.w});
function figSVG(key){const F=FIG[key]||FIG.rest;return `<svg viewBox="0 0 200 116" class="fig-anim" data-fig="${key in FIG?key:'rest'}" aria-hidden="true"><line x1="10" y1="111" x2="190" y2="111" class="floor"/>${F.bench?'<rect x="135" y="89" width="55" height="21" rx="4" class="bench"/>':''}<g class="back"><polyline data-j="leg2"/><polyline data-j="arm2"/></g><polyline data-j="leg1"/><line data-j="torso"/><polyline data-j="arm1"/><circle r="8" data-j="head"/></svg>`}
function poseAt(F,t){const n=F.poses.length;if(RM)return full(F.poses[n>1?1:0]);const ph=((t/F.t)%1)*n,i=Math.floor(ph)%n,u=ph-Math.floor(ph),a=full(F.poses[i]),b=full(F.poses[(i+1)%n]),e=(1-Math.cos(Math.PI*u))/2,o={};for(const k in a)o[k]=[a[k][0]+(b[k][0]-a[k][0])*e,a[k][1]+(b[k][1]-a[k][1])*e];return o}
const pt=(P,...ks)=>ks.map(k=>P[k][0].toFixed(1)+','+P[k][1].toFixed(1)).join(' ');
function drawFig(svg,t){const P=poseAt(FIG[svg.dataset.fig],t),J=svg._j||(svg._j={}),q=j=>J[j]||(J[j]=svg.querySelector(`[data-j=${j}]`));
  q('leg2').setAttribute('points',pt(P,'p','k2','f2'));q('arm2').setAttribute('points',pt(P,'s','e2','w2'));q('leg1').setAttribute('points',pt(P,'p','k','f'));q('arm1').setAttribute('points',pt(P,'s','e','w'));
  const tl=q('torso');tl.setAttribute('x1',P.s[0]);tl.setAttribute('y1',P.s[1]);tl.setAttribute('x2',P.p[0]);tl.setAttribute('y2',P.p[1]);const h=q('head');h.setAttribute('cx',P.h[0]);h.setAttribute('cy',P.h[1])}
let figRun=false,figLast=0;const figOn=()=>!document.hidden&&tab==='training';
const figVis=new WeakSet(),figSeen=new WeakSet(),figIO=window.IntersectionObserver?new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?figVis.add(e.target):figVis.delete(e.target)}):null;
function figLoop(ts){if(!figOn()){figRun=false;return}if(ts-figLast>50){figLast=ts;for(const s of document.querySelectorAll('#t-training svg.fig-anim')){if(figIO&&!figSeen.has(s)){figSeen.add(s);figIO.observe(s)}if(!figIO||figVis.has(s))drawFig(s,ts/1000)}}requestAnimationFrame(figLoop)}
function figStart(){if(!figRun&&figOn()){figRun=true;requestAnimationFrame(figLoop)}}
const vid=k=>'https://www.youtube.com/results?search_query='+encodeURIComponent(EX[k][0]+' Übung richtig ausführen');

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{if(v===null||v===undefined||v==='')return null;const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};
const ds=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const today=()=>ds(new Date());
const addD=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return ds(d)};
const fmtD=s=>new Date(s+'T12:00:00').toLocaleDateString('de-AT',{weekday:'short',day:'numeric',month:'numeric'});
const fmt=n=>Math.round(+n||0).toLocaleString('de-AT');
const amp=a=>AMP[a]?a:'gelb';
const noDrink=t=>String(t||'').split(/(?<=[.;!])\s+|,\s*|\s+und\s+(?=Wasser|Limo)/).filter(x=>x.trim()&&!/limo|wasser|cola|getränk|saft|drink/i.test(x)).join(', ').replace(/,\s*([.!])/g,'$1').trim();
const cut=(v,n)=>{v=String(v||'').trim();if(v.length<=n)return v;const c=v.slice(0,n),i=c.lastIndexOf(' ');return (i>n*.6?c.slice(0,i):c).replace(/[,;:\s]+$/,'')+' …'};
const arr=a=>Array.isArray(a)?a.map(x=>cut(x,500)).slice(0,5):[];

let S={profile:{...DEF},days:{},menu:null,foods:{mine:{},hide:[],bf:0}},date=today(),tab='heute',db=null,uid=null,sample=null,canImg=false,pending=null,range=7,photoFiles=[],migrated=false,undo=null;

function normDay(m){m.meals=Array.isArray(m.meals)?m.meals.filter(x=>x&&Array.isArray(x.items)):[];m.workouts=Array.isArray(m.workouts)?m.workouts:[];return m}
/* ---------- Speicher: alles in IndexedDB auf diesem Gerät ---------- */
let idbP=null;
function idb(){return idbP||(idbP=new Promise((res,rej)=>{const r=indexedDB.open('teller',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
async function kvAll(){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('kv'),st=t.objectStore('kv'),o={},c=st.openCursor();c.onsuccess=()=>{const x=c.result;if(x){o[x.key]=x.value;x.continue()}else res(o)};c.onerror=()=>rej(c.error)})}
async function kvGet(k){const d=await idb();return new Promise((res,rej)=>{const r=d.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function kvSet(k,v){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');v===undefined?t.objectStore('kv').delete(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
const META=['settings','snapshots','appVersion'];
/* Erster Start einer neuen Version: Stand sichern, bevor etwas umgebaut wird. Behält die letzten zwei Stände. */
async function snapshotBeforeUpdate(o){try{const last=o.appVersion;if(last===APP_VERSION)return;const data={};for(const k in o)if(!META.includes(k))data[k]=o[k];
  if(Object.keys(data).some(k=>k.startsWith('day-'))){const sn=(o.snapshots||[]).slice(0,1);sn.unshift({at:new Date().toISOString(),from:last||'',to:APP_VERSION,data});await kvSet('snapshots',sn)}
  await kvSet('appVersion',APP_VERSION)}catch(e){}}
async function loadAll(){const o=await kvAll();await snapshotBeforeUpdate(o);
  if(!o.migPrev1){const F=['sleepH','sleepS','stress','steps','energy','sleepQ','floors'];for(const k of Object.keys(o).filter(k=>k.startsWith('day-')).sort()){const d=o[k];if(!d||typeof d!=='object')continue;const pk='day-'+addD(k.slice(4),-1);let moved=false;
      for(const f of F)if(d[f]!=null&&d[f]!==''){const p=o[pk]||(o[pk]={date:pk.slice(4),meals:[],workouts:[]});if(p[f]==null||p[f]===''){p[f]=d[f];d[f]=null;moved=true}}
      if(moved){await kvSet(pk,o[pk]);await kvSet(k,d)}}
    await kvSet('migPrev1',1)}if(o.profile)S.profile={...DEF,...o.profile};if(o.menu)S.menu=o.menu;if(o.foods)S.foods=normFoods(o.foods);if(o.settings)Object.assign(SET,o.settings);if(Array.isArray(o.favs))S.favs=o.favs;S.snaps=Array.isArray(o.snapshots)?o.snapshots.map(x=>({at:x.at,from:x.from})):[];
  for(const k in o)if(k.startsWith('day-')&&o[k]&&typeof o[k]==='object')S.days[k.slice(4)]=normDay(o[k])}
function saveLocal(){}function saveNow(){}
const chains={},tmr={};
function persist(key,data){if(!data)return;const body=JSON.parse(JSON.stringify(data));
  chains[key]=(chains[key]||Promise.resolve()).then(()=>kvSet(key,body)).catch(e=>toast('Speichern fehlgeschlagen – Speicher am iPhone voll? Bitte Backup machen.'))}
const cleanDay=(d,k)=>{const o={...d,date:k};delete o.tage;delete o.woche;delete o.portion;return o};
function saveDay(d){if(S.days[d])S.days[d]=cleanDay(S.days[d],d),S.days[d].u=Date.now();saveLocal();persist('day-'+d,S.days[d])}
function flush(){for(const k in tmr)if(tmr[k]){clearTimeout(tmr[k]);tmr[k]=null;persist('day-'+k,S.days[k])}}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
function saveProfile(){persist('profile',S.profile)}
function day(d){return S.days[d]||(S.days[d]={date:d,meals:[],weight:null,sleepH:null,sleepQ:null,energy:null,workouts:[]})}
function goal(){const p=S.profile,pw=num(p.weight)||num(p.startW);if(num(p.manual))return Math.round(num(p.manual));if(!(pw&&p.height&&p.age))return 2000;
  const bmr=10*pw+6.25*p.height-5*p.age+(p.sex==='w'?-161:5);return Math.max(p.sex==='w'?1200:1500,Math.round((bmr*(+p.act||1.35)-(+p.deficit||500))/10)*10)}
const burnK=k=>{const d=S.days[k];return d?(d.workouts||[]).reduce((a,w)=>a+(num(w.kcal)||0),0):0};
const bonus=k=>Math.round(burnK(k)*(S.profile.burn??50)/100/10)*10;
const dGoal=k=>goal()+bonus(k);
function pGoal(){const w=num(S.profile.target)||num(S.profile.weight)||num(S.profile.startW);return w?Math.round(w*1.6/5)*5:120}
const nz=(v,mx)=>Math.max(0,Math.min(mx,Math.round(num(v)||0)));const r1=(v,mx)=>Math.max(0,Math.min(mx,Math.round((num(v)||0)*10)/10));const nn=(v,mx)=>num(v)===null?null:r1(v,mx);
function dayTot(d){const r={tot:0,prot:0,pk:0,kh:0,fett:0,ballast:0,miss:0,gruen:0,gelb:0,rot:0,slot:{}};for(const m of (d.meals||[]))for(const it of m.items){const k=+it.kcal||0;r.tot+=k;r.prot+=+it.eiweiss||0;if(it.kh==null){if(k>0)r.miss++}else{r.pk+=+it.eiweiss||0;r.kh+=+it.kh||0;r.fett+=+it.fett||0;r.ballast+=+it.ballast||0}r[amp(it.ampel)]+=k;r.slot[m.slot]=(r.slot[m.slot]||0)+k}return r}
function curSlot(){const h=new Date().getHours();return h<11?'arbeit':h<15?'mittag':h>=17?'jause':'snack'}
let toastT;function toast(msg,act){const t=$('#toast');t.innerHTML='';const s=document.createElement('span');s.textContent=msg;t.append(s);
  if(act){const b=document.createElement('button');b.textContent=act[0];b.onclick=()=>{act[1]();t.style.display='none'};t.append(b)}
  t.style.display='flex';clearTimeout(toastT);toastT=setTimeout(()=>t.style.display='none',act?6000:3200)}
let errT=0;function onErr(e){console.error(e);const n=Date.now();if(n-errT<8000)return;errT=n;toast('Da ist etwas schiefgelaufen. Falls die Seite nicht reagiert: neu laden – deine Daten sind gespeichert.')}
addEventListener('error',e=>onErr(e.error||e.message));addEventListener('unhandledrejection',e=>onErr(e.reason));
const safe=f=>{try{f()}catch(e){onErr(e)}};
function setSync(s){$('#sync').textContent=s;$('#syncLong').textContent='Alle Einträge liegen nur auf diesem iPhone. Nach außen geht nur, was du schätzen lässt: Fotos und Beschreibung direkt an Claude (Anthropic API), mit deinem Key.'}

/* ---------- Kopf ---------- */
function streakNow(){let n=0,k=addD(today(),-1);while(n<3650){const d=S.days[k],r=d&&(d.meals||[]).length?dayTot(d):null;if(!r||r.tot<800||r.tot>dGoal(k)*1.05)break;n++;k=addD(k,-1)}return n}
function renderHeader(){const r=dayTot(day(date)),g=dGoal(date),bn=bonus(date),R=52,C=2*Math.PI*R,scale=Math.max(g,r.tot);let off=0,arcs='';
  for(const k of ['gruen','gelb','rot']){const len=C*r[k]/scale;if(len>0.5){arcs+=`<circle r="${R}" cx="60" cy="60" fill="none" stroke="var(--${k})" stroke-width="14" stroke-dasharray="${len.toFixed(1)} ${(C-len).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 60 60)"/>`;off+=len}}
  $('#plate').innerHTML=`<circle r="60" cx="60" cy="60" fill="var(--surface-2)"/><circle r="${R}" cx="60" cy="60" fill="none" stroke="var(--surface-2)" stroke-width="14"/>${arcs}`;
  const rest=g-r.tot;$('#kcalBig').textContent=fmt(r.tot);$('#kcalGoal').textContent='von '+fmt(g)+' kcal';
  const kr=$('#kcalRest');kr.textContent=(rest>=0?'noch '+fmt(rest)+' kcal':fmt(-rest)+' kcal über Ziel');kr.className='num'+(rest<0?' over':'');{const kb=$('#kcalBonus');kb.hidden=!bn;kb.textContent=bn?`inkl. +${fmt(bn)} kcal Training`:''}
  $('#protLine').textContent='Eiweiß '+fmt(r.prot)+' / '+fmt(pGoal())+' g';{const sl=$('#streakLine'),n=date===today()?streakNow():0;sl.hidden=n<2;sl.textContent=n>=2?n+' Tage in Folge im Ziel':''}
  $('#ampLine').innerHTML=['gruen','gelb','rot'].map(k=>`<span><i class="dot ${k}"></i>${AMP[k]} ${r.tot?Math.round(r[k]/r.tot*100):0} %</span>`).join('');
  $('#dateLbl').textContent=date===today()?'Heute':date===addD(today(),-1)?'Gestern':fmtD(date);$('#nextD').disabled=date>=today()}

/* ---------- Heute ---------- */
function renderSlots(){const c=curSlot();$('#slots').innerHTML=SLOTS.map(([k,l])=>`<label><input type="radio" name="slot" value="${k}"${k===c?' checked':''}><span>${l}</span></label>`).join('')}
const selSlot=()=>($('input[name=slot]:checked')||{}).value||curSlot();
const CF=[['kcal','kcal','tot'],['eiweiss','Eiw.','prot'],['kh','KH','kh'],['fett','Fett','fett'],['ballast','Bst.','ballast']],FO={};
document.addEventListener('toggle',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.fo;if(k)FO[k]=e.target.open},true);
function conHTML(items,dt,key){const G=[goal(),pGoal(),khGoal(),fGoal(),BGOAL],v=x=>x==null||x===''?'–':fmt(x),P=(a,b)=>b?Math.round(a/b*100):0,sm=CF.map(([f])=>items.reduce((a,i)=>a+(num(i[f])||0),0)),td=x=>`<td class="r num">${x}</td>`,
  N=['Kalorien','Eiweiß','Kohlenhydrate','Fett','Ballaststoffe'],U=['kcal','g','g','g','g'],C=['var(--pri)','var(--gruen)','var(--gelb)','var(--rot)','var(--sav)'],
  F=items.filter(i=>i.kh!=null),fs=f=>F.reduce((a,i)=>a+(num(i[f])||0),0),pk=fs('eiweiss'),kh=fs('kh'),ft=fs('fett'),en=pk*4+kh*4+ft*9,pe=x=>en?Math.round(x/en*100):0;
  return `<details class="fold sub" data-fo="${esc(key)}"${FO[key]?' open':''}><summary><span>Tagespensum dieser Mahlzeit</span></summary><div class="ct">
  ${N.map((l,j)=>{const m=sm[j],t=dt[CF[j][2]],o=Math.max(0,t-m),p=P(m,G[j]);return `<div class="nr"><div class="nl"><span>${l}</span><span class="num">${fmt(m)} / ${fmt(G[j])} ${U[j]} · <b>${p} %</b></span></div><div class="nb two"><i style="width:${Math.min(100,P(o,G[j]))}%;background:${C[j]};opacity:.3"></i><i style="width:${Math.min(100-Math.min(100,P(o,G[j])),p)}%;background:${C[j]}"></i></div>${(()=>{const c=items.map(i=>[i.name,num(i[CF[j][0]])||0]).filter(x=>Math.round(x[1])>0).sort((x,y)=>y[1]-x[1]);return c.length?`<div class="cby">${c.map(x=>`<span><b class="num">${fmt(x[1])} ${U[j]}</b> ${esc(x[0])}</span>`).join('')}</div>`:''})()}<small class="nex">Tag gesamt ${fmt(t)} ${U[j]} · ${P(t,G[j])} %</small></div>`}).join('')}
  <div class="nl" style="margin-top:14px"><span>Kalorien-Anteile</span><span class="num note" style="margin:0">Ziel ca. 30 / 40 / 30 %</span></div>
  <div class="split">${en?`<i class="sg" style="width:${pe(pk*4)}%;background:var(--gruen)">${pe(pk*4)>9?'Eiweiß '+pe(pk*4)+' %':''}</i><i class="sy" style="width:${pe(kh*4)}%;background:var(--gelb)">${pe(kh*4)>9?'KH '+pe(kh*4)+' %':''}</i><i class="sr" style="width:${pe(ft*9)}%;background:var(--rot)">${pe(ft*9)>9?'Fett '+pe(ft*9)+' %':''}</i>`:'<span class="note" style="margin:auto;color:var(--mute)">noch keine Nährwerte</span>'}</div>
  <p class="note" style="margin:6px 0 0">Heller Balkenteil = übrige Mahlzeiten des Tages.</p>
  <h4 class="cth">Beitrag je Lebensmittel</h4><table><thead><tr><th>Lebensmittel</th>${CF.map(c=>`<th class="r">${c[1]}</th>`).join('')}</tr></thead><tbody>
  ${items.map(i=>`<tr><td>${esc(i.name)}</td>${CF.map(([f])=>td(v(i[f]))).join('')}</tr>`).join('')}
  <tr class="tsum"><td>Mahlzeit</td>${sm.map(x=>td(fmt(x))).join('')}</tr></tbody></table>
  <p class="note">Eiw. = Eiweiß, KH = Kohlenhydrate, Bst. = Ballaststoffe, alles in g. „–“ = noch kein Wert.</p></div></details>`}
const okImg=t=>/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(t||'');
function mThumbs(m){const a=Array.isArray(m.thumbs)&&m.thumbs.length?m.thumbs:(m.thumb?[m.thumb]:[]);return a.filter(okImg).slice(0,4)}
function thumbsHTML(m){const a=mThumbs(m);return !a.length?'':a.length===1?`<img src="${a[0]}" alt="">`:`<span class="ths">${a.map(t=>`<img src="${t}" alt="">`).join('')}</span>`}
const SHARE={arbeit:.25,mittag:.35,jause:.3,snack:.1},OPEN={};
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const MICON={arbeit:SV('<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3"/>'),mittag:SV('<path d="M3 12h18a9 9 0 0 1-18 0zM7 8c0-2 2-2 2-4M12 8c0-2 2-2 2-4"/>'),jause:SV('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
 snack:SV('<path d="M12 7c-1.5-2-5-2.4-6.5.5C4 10.4 5.6 16 8 19c1.3 1.6 2.6 1.6 4 .8 1.4.8 2.7.8 4-.8 2.4-3 4-8.6 2.5-11.5C17 4.6 13.5 5 12 7z"/><path d="M12 7c0-2 .8-3.3 2.2-4"/>'),drink:SV('<path d="M6 3h12l-1.5 17a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1L6 3zM6.5 8h11"/>'),
 training:SV('<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>')};
const SLN={arbeit:'Frühstück',mittag:'Mittagessen',jause:'Abendessen',snack:'Snack',drink:'Getränke'};
function mealHTML(m,dt){return `<div class="meal">${thumbsHTML(m)}<div class="mi"><ul>${m.items.map(it=>`<li><i class="dot ${amp(it.ampel)}"></i><span class="nm">${esc(it.name)}${it.menge?` <small>${esc(it.menge)}</small>`:''}</span><span class="num">${fmt(it.kcal)}</span></li>`).join('')}</ul></div><div class="mact"><button class="x" data-edit="${esc(m.id)}" aria-label="Mahlzeit bearbeiten">✎</button><button class="x plus" data-nach="${esc(m.id)}" aria-label="2. Portion eintragen">+</button><button class="x star${isFav(m.id)?' on':''}" data-fav="${esc(m.id)}" aria-label="${isFav(m.id)?'Favorit entfernen':'Als Favorit merken'}">${isFav(m.id)?'★':'☆'}</button><button class="x" data-del="${esc(m.id)}" aria-label="Mahlzeit löschen">×</button></div><div class="mx">${m.abgleich?`<p class="tip abg"><b>Abgleich:</b> ${esc(m.abgleich)}</p>`:''}${noDrink(m.tipp)?`<p class="tip">${esc(noDrink(m.tipp))}</p>`:''}${conHTML(m.items,dt,'m'+m.id)}</div></div>`}
function renderMeals(){const d=day(date),dt=dayTot(d),g=dGoal(date);
  const rows=SLOTS.map(([k])=>{const ms=d.meals.filter(m=>m.slot===k),sum=ms.reduce((a,m)=>a+mealK(m.items),0),rec=SHARE[k]?Math.round(g*SHARE[k]/10)*10:null,op=OPEN[k]&&ms.length;
    const sub=rec?`<span class="num${sum>rec*1.1?' over':''}">${fmt(sum)} / ${fmt(rec)} kcal</span>`:`<span class="num">${sum?fmt(sum)+' kcal':'nichts eingetragen'}</span>`;
    return `<div class="mrow${op?' open':''}"><button class="mhead" data-toggle="${k}" aria-expanded="${!!op}"><span class="mpic mic">${MICON[k]}</span><span class="mt"><b>${SLN[k]}</b><small>${sub}${ms.length?` · ${ms.length} ${ms.length===1?'Eintrag':'Einträge'}`:''}</small>${rec?`<span class="mbar"><i style="width:${Math.min(100,sum/rec*100).toFixed(1)}%"${sum>rec*1.1?' class="over"':''}></i></span>`:''}</span></button><button class="madd" data-addslot="${k}" aria-label="${SLN[k]} eintragen">+</button>${op?`<div class="mbody">${ms.map(m=>mealHTML(m,dt)).join('')}</div>`:''}</div>`});
  const W=d.workouts||[],wmin=W.reduce((a,w)=>a+(+w.min||0),0),wk=W.reduce((a,w)=>a+(+w.kcal||0),0);
  rows.push(`<div class="mrow tr"><button class="mhead" data-goto="training"><span class="mpic mic">${MICON.training}</span><span class="mt"><b>Training</b><small>${W.length?esc(W.map(w=>w.p==='kraft'?w.name:w.p==='ext'?(w.name||'Training'):(PROGS.find(p=>p.id===w.p)||{name:'Training'}).name).join(', '))+` · ${wmin} min${wk?' · '+fmt(wk)+' kcal':''}`:'heute noch keins'}</small></span></button><button class="madd" data-goto="training" aria-label="Training starten">+</button></div>`);
  $('#meals').innerHTML=rows.join('')}
/* Eintragen als Blatt von unten: Formular oder „Prüfen & speichern“, nie dauerhaft unter der Liste */
let shT=0;
function sheetOpen(){const sh=$('#sheet');clearTimeout(shT);document.body.classList.add('noscroll');if(sh.hidden){sh.hidden=false;requestAnimationFrame(()=>sh.classList.add('on'))}else sh.classList.add('on')}
// Schließen gleitet nach unten – denselben Weg, auf dem das Blatt kam
function closeSheet(now){const sh=$('#sheet');sh.classList.remove('on');clearTimeout(shT);const fin=()=>{if(!sh.classList.contains('on'))sh.hidden=true};if(now===true||matchMedia('(prefers-reduced-motion: reduce)').matches)fin();else shT=setTimeout(fin,260);document.body.classList.remove('noscroll');pending=null;$('#pending').hidden=true;$('#pending').innerHTML='';resetForm()}
function openEntry(k){const r=$(`#slots input[value="${k}"]`);if(r)r.checked=true;pending=null;$('#pending').hidden=true;$('#entry').hidden=false;$('#entryTitle').textContent=(SLN[k]||'Mahlzeit')+' eintragen';renderQuick();sheetOpen();$('.sheetbox').scrollTop=0}
const WG=2000;
function renderWater(){const ml=+day(date).water||0,pc=Math.min(100,ml/WG*100);$('#wTxt').textContent=(ml/1000).toFixed(2).replace('.',',').replace(/0$/,'')+' / 2,0 l';$('#wFill').style.width=pc.toFixed(1)+'%';
  const h=new Date().getHours(),soll=date===today()?Math.max(0,Math.min(WG,(h-7)/10*WG)):WG;$('#wNote').textContent=ml>=WG?'Tagesziel erreicht.':date===today()&&ml<soll-250?`Laut Uhrzeit wären jetzt ca. ${(Math.round(soll/250)*0.25).toFixed(2).replace('.',',')} l gut – noch ${Math.ceil((soll-ml)/250)} Glas.`:`Noch ${Math.ceil((WG-ml)/250)} Glas bis 2 l.`}
const hm=v=>{const t=Math.round(v*60);return Math.floor(t/60)+' h'+(t%60?' '+(t%60)+' min':'')};
const DF=[['dSteps','steps'],['dWeight','weight'],['dSleepS','sleepS'],['dStress','stress'],['dEnergy','energy']];let dayOpenFor=null;
const prevOf=f=>f!=='weight';const tgtDate=f=>prevOf(f)?addD(date,-1):date;
function fillDay(){renderWater();const d=day(date),p=day(addD(date,-1)),miss=[];if(!d.weight)miss.push('Gewicht');if(!p.sleepH)miss.push('Schlaf');if(p.sleepS==null)miss.push('Schlafqualität');if(p.stress==null)miss.push('Stress');
  const a=[];if(d.weight)a.push(String(d.weight).replace('.',',')+' kg');if(p.sleepH)a.push(hm(p.sleepH));if(p.sleepS!=null)a.push('Schlaf '+p.sleepS);if(p.stress!=null)a.push('Stress '+p.stress);if(p.steps)a.push(fmt(p.steps)+' Schritte');
  $('#dSum').textContent=miss.length?'offen: '+miss.join(' · '):a.join(' · ');$('#dayCard').classList.toggle('miss',miss.length>0);if(dayOpenFor!==date){$('#dayCard').open=miss.length>0;dayOpenFor=date}
  $('#dPrevLbl').textContent=fmtD(addD(date,-1));{const a=new Date(addD(date,-1)+'T12:00:00'),b=new Date(date+'T12:00:00');$('#dNightLbl').textContent='Schlaf Nacht '+a.getDate()+'./'+b.getDate()+'.'+(b.getMonth()+1)+'.'}
  for(const [id,f] of DF){const el=$('#'+id),v=(prevOf(f)?p:d)[f];if(document.activeElement!==el)el.value=v==null?'':String(v).replace('.',',')}
  const sh=$('#dSleepH'),sm=$('#dSleepM');if(document.activeElement!==sh&&document.activeElement!==sm){const t=p.sleepH?Math.round(p.sleepH*60):null;sh.value=t==null?'':Math.floor(t/60);sm.value=t==null?'':t%60}}
function clean(i){return{name:String(i.name||'').trim().slice(0,80),menge:String(i.menge||'').slice(0,40),kcal:Math.max(0,Math.min(5000,Math.round(num(i.kcal)||0))),eiweiss:r1(i.eiweiss,300),kh:nn(i.kh,500),fett:nn(i.fett,300),ballast:nn(i.ballast,100),ampel:amp(i.ampel)}}
function renderPending(){const el=$('#pending');if(!pending){el.hidden=true;el.innerHTML='';$('#entry').hidden=false;return}$('#entry').hidden=true;sheetOpen();if(pending.nach){renderNach();return}el.hidden=false;
  el.innerHTML=`<h3><span>${pending.editId?'Mahlzeit bearbeiten':'Prüfen &amp; speichern'}</span><span class="num" id="pTot"></span></h3>
  <div class="pmeta"><select data-p="slot" aria-label="Mahlzeit">${SLOTS.map(([k,l])=>`<option value="${k}"${pending.slot===k?' selected':''}>${l}</option>`).join('')}</select><textarea data-p="text" placeholder="Beschreibung oder Korrektur für Claude, z.B. nur halbe Portion, ohne Sauce, dazu 1 Apfel">${esc(pending.text||'')}</textarea></div>
  <p class="note" id="pMac" style="margin:-4px 0 10px"></p>${sentHTML(pending.sent)}
  ${pending.items.map((it,i)=>{const v=x=>x==null?'':esc(String(x).replace('.',','));return `<div class="pos" data-i="${i}">
   <div class="pos1"><input data-f="name" value="${esc(it.name)}" placeholder="z.B. Skyr natur" aria-label="Position"><button class="x" data-rm="${i}" aria-label="Position entfernen">×</button></div>
   <div class="pos2"><label>Menge<input data-f="menge" value="${esc(it.menge||'')}" placeholder="z.B. 150 g"></label><label>kcal<input data-f="kcal" inputmode="numeric" value="${v(it.kcal)}" placeholder="0"></label><label>Ampel<select data-f="ampel">${Object.entries(AMP).map(([k,l])=>`<option value="${k}"${amp(it.ampel)===k?' selected':''}>${l}</option>`).join('')}</select></label></div>
   <div class="pos3"><label>Eiweiß g<input data-f="eiweiss" inputmode="decimal" value="${v(it.eiweiss)}" placeholder="–"></label><label>KH g<input data-f="kh" inputmode="decimal" value="${v(it.kh)}" placeholder="–"></label><label>Fett g<input data-f="fett" inputmode="decimal" value="${v(it.fett)}" placeholder="–"></label><label>Ballast g<input data-f="ballast" inputmode="decimal" value="${v(it.ballast)}" placeholder="–"></label></div></div>`}).join('')}
  <p class="note" style="margin:0 0 8px">Werte von der Packung? Einfach eintragen. Lässt du kcal leer, rechnet die App sie aus Eiweiß, KH und Fett.</p>
  ${pending.abgleich?`<p class="tip abg"><b>Abgleich Speiseplan:</b> ${esc(pending.abgleich)}</p>`:''}${noDrink(pending.tipp)?`<p class="tip">${esc(noDrink(pending.tipp))}</p>`:''}
  <div id="pCon"></div>
  <div class="row"><button class="ghost" data-act="add">+ Zeile</button><button class="ghost" data-act="recalc">Neu rechnen</button><span class="sp"></span><button class="ghost" data-act="cancel">${pending.editId?'Abbrechen':'Verwerfen'}</button><button class="pri" data-act="save">Speichern</button></div>`;pTot()}
function pTot(){const c=$('#pCon');if(c&&pending){const its=pending.nach?nachItems():pending.items.map(clean).filter(i=>i.name),D=day(pending.date||date);c.innerHTML=its.length?conHTML(its,dayTot({meals:D.meals.filter(m=>m.id!==pending.editId).concat([{slot:pending.slot,items:its}])}),'pend'):''}
  const e=$('#pTot');if(e&&pending){const sm=f=>pending.items.reduce((a,i)=>a+(pending.nach?(i.sel?(num(i[f])||0)*(+i.f||1):0):(num(i[f])||0)),0);e.textContent=fmt(sm('kcal'))+' kcal';const m=$('#pMac');if(m)m.textContent=pending.items.some(i=>i.kh!=null)?`Eiweiß ${fmt(sm('eiweiss'))} g · Kohlenhydrate ${fmt(sm('kh'))} g · Fett ${fmt(sm('fett'))} g · Ballaststoffe ${fmt(sm('ballast'))} g`:''}}
function resetForm(){$('#desc').value='';$('#photo').value='';photoFiles=[];renderPrev()}
function renderPrev(){const p=$('#prev');$$('#prev img').forEach(i=>{if(i.src.startsWith('blob:'))URL.revokeObjectURL(i.src)});p.innerHTML=photoFiles.map((f,i)=>`<span class="pv"><img src="${URL.createObjectURL(f)}" alt="Foto ${i+1}" decoding="async"><button type="button" data-rmph="${i}" aria-label="Foto entfernen">×</button></span>`).join('');p.classList.toggle('on',photoFiles.length>0)}
async function mkThumbs(){const r=[];for(const f of photoFiles){try{r.push(await shrink(f,140,.6,true))}catch(e){}}return r}
async function savePending(){const P=pending,items=pending.nach?nachItems():pending.items.map(clean).filter(i=>i.name);if(!items.length)return toast(pending.nach?'Mindestens eine Zutat auswählen':'Mindestens eine Position mit Namen eintragen');
  const pm=chkMeal(P.nach?null:P.items,items,P.date||date,P.editId);if(pm.length){const ok=await plausAsk(pm,$('#pending [data-act=save]'));if(pending!==P)return;if(!ok){const f=$('#pending input[data-f=kcal]')||$('#pending input');if(f)f.focus();return}}
  const t=new Date(),dd=pending.date||date,base={slot:pending.slot,text:String(pending.text||'').slice(0,300),thumb:(pending.thumbs&&pending.thumbs[0])||pending.thumb||'',thumbs:(pending.thumbs&&pending.thumbs.length>1)?pending.thumbs.slice(0,4):undefined,items,tipp:pending.tipp||'',abgleich:pending.abgleich||''},D=day(dd);
  if(pending.editId){const i=D.meals.findIndex(m=>m.id===pending.editId);if(i>=0)D.meals[i]={...D.meals[i],...base,edited:Date.now()};else D.meals.push({id:pending.editId,time:t.toTimeString().slice(0,5),...base})}
  else{D.meals.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),time:t.toTimeString().slice(0,5),...base});if(!pending.nach)learnFoods(items,dd,true,base.text)}
  const was=!!pending.editId,na=!!pending.nach;OPEN[base.slot]=true;saveDay(dd);pending=null;if(!was&&!na)resetForm();if(typeof wBlock==='function')wBlock(900);closeSheet();renderDyn();toast(was?'Änderung gespeichert':na?'2. Portion gespeichert':'Gespeichert')}
async function decodeImg(file){if(file.size>40e6)throw{message:'Foto ist zu groß (über 40 MB).'};
  if(window.createImageBitmap){try{return await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){try{return await createImageBitmap(file)}catch(e2){}}}
  const url=URL.createObjectURL(file);try{const i=new Image();i.decoding='async';i.src=url;if(i.decode)await i.decode();else await new Promise((res,rej)=>{i.onload=res;i.onerror=rej});return i}catch(e){throw{message:'Bild konnte nicht gelesen werden'}}finally{setTimeout(()=>URL.revokeObjectURL(url),1000)}}
// specs: [[max,q,asUrl],...] – Foto wird nur einmal dekodiert, kleinere Größen aus der größeren berechnet
async function shrinkMany(file,specs){const img=await decodeImg(file);try{let src=img,sw=img.naturalWidth||img.width,sh=img.naturalHeight||img.height;const res=[],ord=specs.map((x,i)=>i).sort((a,b)=>specs[b][0]-specs[a][0]);
  for(const i of ord){const [max,q,asUrl]=specs[i],f=Math.min(1,max/Math.max(sw,sh)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(sw*f));c.height=Math.max(1,Math.round(sh*f));
    c.getContext('2d').drawImage(src,0,0,c.width,c.height);res[i]=asUrl?c.toDataURL('image/jpeg',q):await new Promise(r=>c.toBlob(r,'image/jpeg',q));src=c;sw=c.width;sh=c.height;await new Promise(r=>setTimeout(r))}
  return res}finally{if(img.close)img.close()}}
async function shrink(file,max,q,asUrl){return (await shrinkMany(file,[[max,q,asUrl]]))[0]}
function menuCtx(slot){if(slot!=='mittag'||date!==today())return '';const t=menuDays().find(isToday);if(!t)return '';const G=(t.gerichte||[]).map(dish),b=G[+t.beste];
  return `\nLaut Kantinen-Speiseplan gab es heute: ${G.map(g=>`${g.name} (klein ca. ${g.kk} kcal, groß ca. ${g.kg} kcal)`).join('; ')}. Empfohlen war: ${b?b.name:'–'}, ${t.portion==='gross'?'große':'kleine'} Portion.
Erkenne, welches Gericht und welche Portion das ist, und nutze die Planwerte als Ausgangspunkt. Was du siehst, hat Vorrang vor dem Plan: berücksichtige Abweichungen (z.B. Wedges statt Pommes, mehr Sauce, Salat dazu) in den kcal.
Fülle zusätzlich das Feld "abgleich": max. 25 Wörter – welches Plangericht und welche Portion, sichtbare Abweichungen vom Plan, und kcal-Unterschied zur Empfehlung.`}
function aPrompt(slot,text,nImg){const hasImg=nImg>0;const mc=menuCtx(slot);return `Du bist Ernährungsberater in Österreich. Analysiere diese Mahlzeit (${SL[slot]})${text?` – Beschreibung der Person: "${text}"`:''}${nImg>1?` anhand der ${nImg} Fotos. Die Fotos gehören alle zur selben Mahlzeit (z.B. Teller und Speisekarte/Menütafel/Verpackung): nutze sie gemeinsam – Texte auf Karte oder Verpackung für Gericht, Zutaten und Nährwerte, das Tellerfoto für Portion und tatsächlich Gegessenes. Zähle nichts doppelt.`:hasImg?' anhand des Fotos':''}.
Schätze realistische Portionen (österreichische Kantine, Bäckerei, Supermarkt). Zerlege in einzelne Positionen. Bewerte jede Position mit einer Ampel für eine Abnehmphase:
gruen = niedrige Energiedichte, eiweiß- oder ballaststoffreich, sättigt gut (Gemüse, Salat, Obst, Skyr, Topfen, mageres Fleisch, Fisch, Eier, Hülsenfrüchte, Wasser);
gelb = in Maßen ok (Brot, Weckerl, Beilagen, Käse, Nüsse, Milchkaffee);
rot = hohe Energiedichte oder leere Kalorien (Frittiertes, Panier, fette Wurst, Leberkäs, Gebäck, Süßes, zuckerhaltige Getränke, Alkohol).
${S.profile.gf?'Die Person isst glutenfrei: falls etwas glutenhaltig ist, erwähne es im Tipp.\n':''}${S.profile.info?'Hintergrund zur Person (für den Tipp): '+String(S.profile.info).slice(0,600)+'\n':''}${mc}
Keine Tipps zu Getränken (z.B. Limo, Wasser).
Antworte NUR mit JSON in diesem Format:
{${mc?'"abgleich":"…",':''}"items":[{"name":"kurzer Name","menge":"z.B. 1 Stück / 150 g","kcal":0,"eiweiss":0,"kh":0,"fett":0,"ballast":0,"ampel":"gruen|gelb|rot"}],"tipp":"ein konkreter Tausch-Vorschlag auf Deutsch, max. 20 Wörter, mit ungefährer kcal-Ersparnis; leer wenn alles passt"}`}
async function analyze(){const text=$('#desc').value.trim(),slot=selSlot();if(!text&&!photoFiles.length)return toast('Beschreib dein Essen oder wähl ein Foto');
  if(text&&!photoFiles.length){const r=localParse(text);if(r.items.length&&!r.miss.length){pending={slot,text,thumb:'',items:r.items,tipp:''};renderPending();toast('Aus deiner Liste übernommen – ohne Claude');return}}
  if(!sample)return toast('Erst den Claude-API-Key unter Profil hinterlegen');
  const btn=$('#analyze');btn.disabled=true;$('#status').textContent='Claude schätzt …';
  try{const blobs=[],thumbs=[];if(photoFiles.length){if(!canImg&&!text)throw{message:'Fotos kann Claude hier nicht lesen – beschreib das Essen kurz in Worten.'};for(const f of photoFiles){if(canImg){const [b,t]=await shrinkMany(f,[[photoFiles.length>2?900:1024,.82,false],[140,.6,true]]);blobs.push(b);thumbs.push(t)}else thumbs.push(await shrink(f,140,.6,true))}}
    const thumb=thumbs[0]||'',opts={modelTier:'default'};if(blobs.length)opts.images=blobs;
    const r=await ask(aPrompt(slot,text,blobs.length),opts);
    const items=(r&&Array.isArray(r.items)?r.items:[]).map(clean).filter(i=>i.name);
    if(!items.length)throw{message:'Nichts erkannt – bitte genauer beschreiben.'};
    pending={slot,text,thumb,thumbs,items,tipp:cut(r&&r.tipp,500),abgleich:cut(r&&r.abgleich,500),sent:[blobs.length?(blobs.length>1?blobs.length+' Fotos':'Foto'):'',text?'Beschreibung':'',S.profile.gf?'glutenfrei':'',S.profile.info?'Infos für Claude':'',menuCtx(slot)?'Speisekarte von heute':'']};renderPending();$('#pending').scrollIntoView({behavior:'smooth',block:'nearest'})}
  catch(e){if(e&&e.code==='not_granted'){sample=null;updateAI()}toast((e&&e.message)||'Schätzung fehlgeschlagen – bitte nochmal');}
  finally{btn.disabled=false;$('#status').textContent=''}}
function updateAI(){$('#aiNote').textContent=!sample?'Für „kcal schätzen“ deinen Claude-API-Key unter Profil hinterlegen. Mit „Eintragen“ oder der Lebensmittel-Liste geht es auch ohne.':canImg?'Tipp: Foto plus ein paar Worte („große Portion“, „ohne Sauce“) gibt die genaueste Schätzung.':'Claude schätzt aus deiner Beschreibung. Ein Foto wird als Erinnerung gespeichert.';$('#coachBtn').disabled=!sample;$('#ideasBtn').disabled=!sample;$('#mGo').disabled=!sample}

/* ---------- Auswertung ---------- */
function renderStats(){const g=goal(),days=[];for(let i=range-1;i>=0;i--){const k=addD(today(),-i);days.push(S.days[k]||{date:k,meals:[],workouts:[]})}
  const T=days.map(d=>({d,r:dayTot(d)})),L=T.filter(x=>x.d.meals&&x.d.meals.length),n=L.length||1;
  const avg=L.reduce((a,x)=>a+x.r.tot,0)/n,prot=L.reduce((a,x)=>a+x.r.prot,0)/n,LM=L.filter(x=>!x.r.miss),nm=LM.length||1,khA=LM.reduce((a,x)=>a+x.r.kh,0)/nm,fA=LM.reduce((a,x)=>a+x.r.fett,0)/nm,bA=LM.reduce((a,x)=>a+x.r.ballast,0)/nm,sum={gruen:0,gelb:0,rot:0},slot={};
  for(const x of L){for(const k in sum)sum[k]+=x.r[k];for(const s in x.r.slot)slot[s]=(slot[s]||0)+x.r.slot[s]}
  const all=sum.gruen+sum.gelb+sum.rot,redP=all?Math.round(sum.rot/all*100):0;
  const sl=days.filter(d=>num(d.sleepH)),sleep=sl.length?sl.reduce((a,d)=>a+num(d.sleepH),0)/sl.length:null;
  const avgOf=f=>{const q=days.filter(d=>num(d[f])!==null&&d[f]!=='');return q.length?q.reduce((a,d)=>a+num(d[f]),0)/q.length:null},sScore=avgOf('sleepS'),stress=avgOf('stress');
  const en=days.filter(d=>num(d.energy)),energy=en.length?en.reduce((a,d)=>a+num(d.energy),0)/en.length:null;
  const wo=days.reduce((a,d)=>a+((d.workouts||[]).length),0),wmin=days.reduce((a,d)=>a+(d.workouts||[]).reduce((b,w)=>b+(+w.min||0),0),0);
  const reds={};for(const x of L)for(const m of x.d.meals)for(const it of m.items)if(amp(it.ampel)==='rot'){const k=it.name.trim().toLowerCase();reds[k]=reds[k]||{name:it.name,kcal:0,n:0};reds[k].kcal+=+it.kcal||0;reds[k].n++}
  const top=Object.values(reds).sort((a,b)=>b.kcal-a.kcal).slice(0,6);
  const ins=[];
  if(!L.length)ins.push(['','Noch keine Einträge in diesem Zeitraum. Nach 3–4 Tagen siehst du hier deine Muster.']);
  else{const diff=avg-g;
    ins.push(diff>100?['bad',`Im Schnitt ${fmt(diff)} kcal über deinem Ziel von ${fmt(g)} kcal – noch kein Defizit.`]:diff<-700?['warn',`Im Schnitt ${fmt(-diff)} kcal unter Ziel. Zu wenig macht müde und hungrig – Ziel ist ca. ${fmt(g)} kcal.`]:['good',`Ø ${fmt(avg)} kcal pro Tag – im Zielbereich.`]);
    if(redP>30&&top[0])ins.push(['bad',`${redP} % deiner Kalorien sind rot. Größter Brocken: ${esc(top[0].name)} (${fmt(top[0].kcal)} kcal in ${top[0].n}×).`]);else ins.push(['good',`Rot-Anteil ${redP} % – gut im Griff.`]);
    if(LM.length&&bA<20)ins.push(['warn',`Ballaststoffe Ø ${fmt(bA)} g, Ziel 30 g. Mehr Gemüse, Beeren, Apfel, Vollkorn oder Linsen – das hält länger satt.`]);
    if(LM.length&&fA>fGoal()*1.2)ins.push(['warn',`Fett Ø ${fmt(fA)} g, Ziel ca. ${fmt(fGoal())} g. Weniger Wurst, Käse, Panier und Öl – Putenschinken, Topfen und Huhn statt dessen.`]);
    if(prot<pGoal()*.8)ins.push(['warn',`Eiweiß Ø ${fmt(prot)} g, Ziel ${fmt(pGoal())} g. Skyr, Topfen, Eier oder Hülsenfrüchte ergänzen – das sättigt länger.`]);
    const a=s=>(slot[s]||0)/n;
    if(a('arbeit')>450)ins.push(['warn',`Frühstück Ø ${fmt(a('arbeit'))} kcal. Skyr oder ein Schinken-Vollkornbrot statt Gebäck spart 150–300 kcal.`]);
    if(a('jause')>avg*.4)ins.push(['warn',`Das Abendessen ist mit Ø ${fmt(a('jause'))} kcal deine größte Mahlzeit. Weniger Brot, mehr Gemüse und Topfen.`]);
    if(a('drink')>150)ins.push(['bad',`Getränke bringen Ø ${fmt(a('drink'))} kcal am Tag. Auf Wasser, Tee oder Zero umstellen.`]);
    if(a('snack')>300)ins.push(['warn',`Snacks Ø ${fmt(a('snack'))} kcal. Obst oder Joghurt statt Süßem und Chips.`]);}
  if(sleep!==null)ins.push(sleep<7?['warn',`Schlaf Ø ${hm(sleep)}. Unter 7 h steigt der Hunger am nächsten Tag messbar.`]:['good',`Schlaf Ø ${hm(sleep)} – passt.`]);
  if(sScore!==null&&sScore<70)ins.push(['warn',`Schlafqualität Ø ${fmt(sScore)}/100. Später Bildschirm und spätes Essen drücken den Wert – 2–3 h vor dem Schlafen fertig essen.`]);
  if(stress!==null)ins.push(stress>50?['warn',`Stress Ø ${fmt(stress)}/100 – eher hoch. Hoher Stress macht Heißhunger wahrscheinlicher; ein Spaziergang nach dem Essen hilft.`]:['good',`Stress Ø ${fmt(stress)}/100 – im ruhigen Bereich.`]);
  const wt=days.filter(d=>+d.water),water=wt.length?wt.reduce((a,d)=>a+(+d.water),0)/wt.length:null;
  if(water!==null)ins.push(water<1800?['warn',`Ø ${(water/1000).toFixed(1).replace('.',',')} l Wasser. Ziel 2 l – Durst wird oft als Hunger und Müdigkeit gespürt.`]:['good',`Ø ${(water/1000).toFixed(1).replace('.',',')} l Wasser – passt.`]);
  const stp=days.filter(d=>num(d.steps)),steps=stp.length?stp.reduce((a,d)=>a+num(d.steps),0)/stp.length:null;
  if(steps!==null)ins.push(steps<8000?['warn',`Ø ${fmt(steps)} Schritte. Ziel 8.000 – ein 20-Minuten-Spaziergang bringt rund 2.000.`]:['good',`Ø ${fmt(steps)} Schritte – Ziel erreicht.`]);
  const tw=Math.max(1,Math.round(range/7*3));ins.push(wo>=tw?['good',`${wo} Trainings (${wmin} min) – Ziel erreicht.`]:['warn',`${wo} von ${tw} Trainings. Plan dir die Termine fix ein.`]);
  const mx=Math.max(g*1.25,...T.map(x=>x.r.tot)),gp=g/mx*100;
  const bars=T.map(x=>`<div class="br"><span>${esc(fmtD(x.d.date))}</span><div class="track">${['gruen','gelb','rot'].map(k=>`<i style="width:${(x.r[k]/mx*100).toFixed(1)}%;background:var(--${k})"></i>`).join('')}<span class="goal" style="left:${gp.toFixed(1)}%"></span></div><span class="num" style="text-align:right">${x.r.tot?fmt(x.r.tot):'–'}</span></div>`).join('');
  const ws=days.filter(d=>num(d.weight)).map(d=>({d:d.date,w:num(d.weight)}));
  $('#stats').innerHTML=`<div class="kpis">
   <div class="kpi"><b class="num">${L.length?fmt(avg):'–'}</b><span>Ø kcal / Tag (Ziel ${fmt(g)})</span></div>
   <div class="kpi"><b class="num" style="color:var(--${redP>30?'rot':'gruen'})">${L.length?redP+' %':'–'}</b><span>Rot-Anteil</span></div>
   <div class="kpi"><b class="num">${L.length?fmt(prot)+' g':'–'}</b><span>Ø Eiweiß (Ziel ${fmt(pGoal())} g)</span></div>
   <div class="kpi"><b class="num">${LM.length?fmt(khA)+' g':'–'}</b><span>Ø Kohlenhydrate (Ziel ${fmt(khGoal())} g)</span></div>
   <div class="kpi"><b class="num">${LM.length?fmt(fA)+' g':'–'}</b><span>Ø Fett (Ziel ${fmt(fGoal())} g)</span></div>
   <div class="kpi"><b class="num">${LM.length?fmt(bA)+' g':'–'}</b><span>Ø Ballaststoffe (Ziel 30 g)</span></div>
   <div class="kpi"><b class="num">${sleep!==null?hm(sleep):'–'}</b><span>Ø Schlaf</span></div>
   <div class="kpi"><b class="num">${sScore!==null?fmt(sScore):'–'}</b><span>Ø Schlafqualität (0–100)</span></div>
   <div class="kpi"><b class="num">${stress!==null?fmt(stress):'–'}</b><span>Ø Stress (0–100)</span></div>
   <div class="kpi"><b class="num">${water!==null?(water/1000).toFixed(1).replace('.',',')+' l':'–'}</b><span>Ø Wasser (Ziel 2 l)</span></div>
   <div class="kpi"><b class="num">${steps!==null?fmt(steps):'–'}</b><span>Ø Schritte (Ziel 8.000)</span></div>
   <div class="kpi"><b class="num">${energy!==null?energy.toFixed(1).replace('.',','):'–'}</b><span>Ø Energie (1–5)</span></div>
   <div class="kpi"><b class="num">${wo}×</b><span>Training, ${wmin} min</span></div></div>
  <div class="card"><h2>Was dir die Zahlen sagen</h2><ul class="ins">${ins.map(([c,t])=>`<li class="${c}">${t}</li>`).join('')}</ul></div>
  <div class="card"><h2>Kalorien pro Tag</h2><div class="bars">${bars}</div><p class="note">Strich = dein Ziel. Farben = Ampel-Anteile.</p></div>
  ${top.length?`<div class="card"><h2>Deine roten Kalorienquellen</h2><table><thead><tr><th>Lebensmittel</th><th class="r">Mal</th><th class="r">kcal gesamt</th></tr></thead><tbody>${top.map(t=>`<tr><td>${esc(t.name)}</td><td class="r num">${t.n}</td><td class="r num">${fmt(t.kcal)}</td></tr>`).join('')}</tbody></table><p class="note">Hier liegt dein größter Hebel. Tausch-Ideen findest du unter Lebensmittel.</p></div>`:''}`;
  $('#stats').insertAdjacentHTML('afterbegin',`<div class="card"><div class="kb"><div><small>Wochenabschluss</small><b>KW ${kwNum(isoWeek(addD(isoMon(today()),-7)))}</b><small>Schnitt, Gewicht, Training, Fokus</small></div><button class="ghost" data-week="${addD(isoMon(today()),-7)}">Ansehen</button></div></div>`+monthCard()+weightCard()+patternCard());drawWeight();
  renderCoach()}
function wData(){const pts=[];for(let i=89;i>=0;i--){const k=addD(today(),-i),d=S.days[k];if(d&&plW(num(d.weight)))pts.push({x:-i,w:num(d.weight),k})}
  const av=(a,b)=>{const q=pts.filter(p=>p.x>a&&p.x<=b);return q.length?q.reduce((s,p)=>s+p.w,0)/q.length:null};
  const r=pts.filter(p=>p.x>-29);let slope=null;
  if(r.length>=5&&r[r.length-1].x-r[0].x>=7){const n=r.length,mx=r.reduce((s,p)=>s+p.x,0)/n,my=r.reduce((s,p)=>s+p.w,0)/n;let sxy=0,sxx=0;for(const p of r){sxy+=(p.x-mx)*(p.w-my);sxx+=(p.x-mx)**2}slope=sxx?sxy/sxx:null}
  return{pts,cur:av(-7,0),prev:av(-14,-7),slope}}
const kgf=v=>(+v).toFixed(1).replace('.',',');
const mon=n=>{const d=new Date();d.setDate(d.getDate()+Math.round(n));return d.toLocaleDateString('de-AT',{month:'short',year:'numeric'})};
function weightCard(){const W=wData(),t=num(S.profile.target),last=W.pts.length?W.pts[W.pts.length-1].w:(plW(num(S.profile.weight))?num(S.profile.weight):null),base=W.cur!==null?W.cur:last;if(!base)return'';
  const rest=t?base-t:null,def=+S.profile.deficit||500,row=(l,v,sub)=>`<div class="kpi"><b class="num">${v}</b><span>${l}${sub?'<br>'+sub:''}</span></div>`;let prog='';
  if(t&&rest>0){prog=row('Ziel laut Plan',mon(rest/(def/7700)),`bei ${def} kcal Defizit`);
    prog+=W.slope===null?row('Ziel laut Messungen','–','ab 5 Messungen über 1 Woche'):W.slope<-0.005?row('Ziel laut Messungen',rest/(-W.slope)>730?'über 2 Jahre':mon(rest/(-W.slope)),`Tempo ${kgf(W.slope*7)} kg/Woche`):row('Ziel laut Messungen','–',`Tempo ${W.slope>=0?'+':''}${kgf(W.slope*7)} kg/Woche`)}
  else if(t)prog=row('Ziel','erreicht','');
  const d=W.cur!==null&&W.prev!==null?W.cur-W.prev:null;
  return `<div class="card"><h2>Gewicht &amp; Prognose</h2><div class="kpis" style="margin-bottom:8px">${row(W.cur!==null?'Ø letzte 7 Tage':'Startgewicht',kgf(base)+' kg','')}${row('vs. Vorwoche',d===null?'–':(d>0?'+':'')+kgf(d)+' kg','')}${(()=>{const sw=num(S.profile.startW);if(!plW(sw)||!last)return'';const df=last-sw;return row('seit Start',(df>0?'+':'')+kgf(df)+' kg','Start '+kgf(sw)+' kg'+(S.profile.startD?' am '+fmtD(S.profile.startD):''))})()}${row('bis zum Ziel',t?kgf(Math.max(0,rest))+' kg':'–',t?'Ziel '+kgf(t)+' kg':'')}${(()=>{const b=bmiOf(last);if(!b)return row('BMI','–','Größe im Profil eintragen');const sw=num(S.profile.startW),bs=plW(sw)?bmiOf(sw):null,bt=t?bmiOf(t):null;
    return row('BMI aktuell',b1(b),bmiCat(b)+(bs?' · Start '+b1(bs):'')+(bt?' · Ziel '+b1(bt):''))})()}${prog}</div>
  ${W.pts.length>=2?`${hM()?`<div class="seg wseg" role="group" aria-label="Kurve zeigt"><button data-wmode="kg" aria-pressed="${wMode==='kg'}">Gewicht</button><button data-wmode="bmi" aria-pressed="${wMode==='bmi'}">BMI</button></div>`:''}<div class="fig" style="min-height:200px"><svg id="wsvg"></svg></div><p class="note">${wMode==='bmi'&&hM()?'BMI = Gewicht ÷ Größe². Linien bei 25 (Übergewicht) und 30 (Adipositas). Linie = 7-Tage-Schnitt.':'Punkte = Messungen, Linie = 7-Tage-Schnitt. Einzelne Tage schwanken 1–2 kg, es zählt der Trend.'}</p>`:'<p class="note">Jeden Morgen wiegen und eintragen: ab 2 Messungen siehst du die Kurve, ab 5 Messungen über eine Woche die Prognose.</p>'}</div>`}
let wObs=null,wMode='kg';
const hM=()=>{const h=num(S.profile.height);return h>=120&&h<=230?h/100:null};
const bmiOf=w=>{const h=hM();return h&&w?w/(h*h):null};
const bmiCat=b=>b<18.5?'Untergewicht':b<25?'Normalgewicht':b<30?'Übergewicht':b<35?'Adipositas Grad 1':b<40?'Adipositas Grad 2':'Adipositas Grad 3';
const b1=v=>(+v).toFixed(1).replace('.',',');
function drawWeight(){const s=$('#wsvg');if(!s)return;const bm=wMode==='bmi'&&hM(),cv=v=>bm?bmiOf(v):v,P=wData().pts.map(p=>({...p,w:cv(p.w)})),t0=num(S.profile.target),t=t0?cv(t0):null,ff=bm?b1:kgf;
  const ma=P.map(p=>{const q=P.filter(o=>o.x>p.x-7&&o.x<=p.x);return{x:p.x,w:q.reduce((a,o)=>a+o.w,0)/q.length}});
  let lw=0,lh=0;const draw=()=>{if(!s.isConnected)return;const Wd=s.clientWidth,H=s.clientHeight;if(!Wd||!H||(Wd===lw&&H===lh))return;lw=Wd;lh=H;const pl=34,pr=12,pt=16,pb=24;const pad=bm?.4:1;let lo=Math.min(...P.map(p=>p.w))-pad,hi=Math.max(...P.map(p=>p.w))+pad;const showT=t&&t>=lo-(bm?1:3);if(showT)lo=Math.min(lo,t-pad/2);
    const x0=P[0].x,x1=Math.max(P[P.length-1].x,x0+1),X=v=>pl+(v-x0)/(x1-x0)*(Wd-pl-pr),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);let g='';
    for(const v of [...new Set(bm?[Math.ceil(lo*2)/2,Math.round((lo+hi))/2,Math.floor(hi*2)/2]:[Math.ceil(lo),Math.round((lo+hi)/2),Math.floor(hi)])])g+=`<line x1="${pl}" x2="${Wd-pr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="var(--line)"/><text x="${pl-6}" y="${(Y(v)+4).toFixed(1)}" font-size="11" fill="var(--mute)" text-anchor="end">${bm?String(v).replace('.',','):v}</text>`;
    if(bm)for(const [v,l] of [[25,'25 Übergewicht'],[30,'30 Adipositas']])if(v>lo&&v<hi)g+=`<line x1="${pl}" x2="${Wd-pr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="var(--gelb)" stroke-dasharray="2 4" stroke-width="1.5"/><text x="${pl+4}" y="${(Y(v)-5).toFixed(1)}" font-size="11" fill="var(--gelb)">${l}</text>`;
    if(showT)g+=`<line x1="${pl}" x2="${Wd-pr}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}" stroke="var(--gruen)" stroke-dasharray="5 4" stroke-width="2"/><text x="${Wd-pr}" y="${(Y(t)-6).toFixed(1)}" font-size="11" fill="var(--gruen)" text-anchor="end">Ziel ${ff(t)}</text>`;
    g+=P.map(p=>`<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.w).toFixed(1)}" r="3.5" fill="var(--mute)" opacity=".55"/>`).join('');
    g+=`<polyline fill="none" stroke="var(--pri)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${ma.map(p=>X(p.x).toFixed(1)+','+Y(p.w).toFixed(1)).join(' ')}"/>`;
    g+=`<text x="${pl}" y="${H-6}" font-size="11" fill="var(--mute)">${esc(fmtD(P[0].k))}</text><text x="${Wd-pr}" y="${H-6}" font-size="11" fill="var(--mute)" text-anchor="end">${esc(fmtD(P[P.length-1].k))}</text>`;s.innerHTML=g};
  if(wObs)wObs.disconnect();let rq=0;wObs=new ResizeObserver(()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;draw()})});wObs.observe(s);draw()}
/* ---------- Monatsübersicht ---------- */
let mMon=null;
function monthCard(){const t=today(),cm=t.slice(0,7);if(!mMon)mMon=cm;const [y,m]=mMon.split('-').map(Number),n=new Date(y,m,0).getDate(),g=goal(),pg=pGoal(),z1=Math.round(g*1.05),z2=Math.round(g*1.15);let gs=0,bd=0;
  const c={ok:0,leicht:0,grob:0,un:0},LB={ok:'im Ziel',leicht:'leicht drüber',grob:'deutlich drüber',un:'unvollständig',leer:'nichts eingetragen',fut:''};let prot=0,train=0,run=0,best=0,sum=0,cnt=0,cells='';
  for(let i=0;i<(new Date(y,m-1,1).getDay()+6)%7;i++)cells+='<span class="mc pad"></span>';
  for(let i=1;i<=n;i++){const k=mMon+'-'+String(i).padStart(2,'0'),d=S.days[k],fut=k>t,r=d&&(d.meals||[]).length?dayTot(d):null,dg=dGoal(k),b=bonus(k);
    const cat=fut?'fut':!r?'leer':r.tot<800?'un':r.tot<=dg*1.05?'ok':r.tot<=dg*1.15?'leicht':'grob',done=!fut&&k!==t,pr=r&&r.prot>=pg*.9,tr=d&&(d.workouts||[]).length>0;
    if(done){if(cat in c)c[cat]++;if(cat==='ok'){run++;best=Math.max(best,run)}else run=0;if(pr)prot++;if(tr)train++;if(r&&r.tot>=800){sum+=r.tot;cnt++;gs+=dg;if(b)bd++}}
    cells+=fut?`<span class="mc fut"><span>${i}</span></span>`:`<button class="mc ${cat}${k===t?' td':''}" data-mday="${k}" aria-label="${esc(fmtD(k))}: ${LB[cat]}${r?', '+fmt(r.tot)+' von '+fmt(dg)+' kcal':''}${b?' inkl. Training':''}${pr?', Eiweiß erreicht':''}${tr?', Training':''}"><span>${i}</span>${{ok:'<em class="ms" aria-hidden="true">✓</em>',leicht:'<em class="ms" aria-hidden="true">+</em>',grob:'<em class="ms" aria-hidden="true">++</em>'}[cat]||''}<i>${pr?'<b class="dp"></b>':''}${tr?'<b class="dt"></b>':''}</i></button>`}
  const rated=c.ok+c.leicht+c.grob,q=rated?Math.round(c.ok/rated*100):null,lbl=new Date(y,m-1,1).toLocaleDateString('de-AT',{month:'long',year:'numeric'}),kpi=(l,v,s)=>`<div class="kpi"><b class="num">${v}</b><span>${l}${s?'<br>'+s:''}</span></div>`,tg=x=>x+(x===1?' Tag':' Tage');
  const minM=addD(t,-730).slice(0,7);
  return `<div class="card" id="monCard"><div class="mnav"><button class="ghost" data-mnav="-1" aria-label="Vormonat"${mMon<=minM?' disabled':''}>‹</button><h2>${esc(lbl)}</h2><button class="ghost" data-mnav="1" aria-label="Nächster Monat"${mMon>=cm?' disabled':''}>›</button></div>
   <div class="mwd">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<span>${x}</span>`).join('')}</div><div class="mgrid">${cells}</div>
   <div class="mleg"><span><i class="ok">✓</i>im Ziel ≤ ${fmt(z1)}</span><span><i class="leicht">+</i>leicht drüber ≤ ${fmt(z2)}</span><span><i class="grob">++</i>deutlich drüber</span><span><i class="un"></i>unter 800 kcal</span><span><b class="dp"></b>Eiweiß ≥ ${fmt(Math.round(pg*.9))} g</span><span><b class="dt"></b>Training</span></div>
   ${rated?`<div class="kpis" style="margin:12px 0 0">${kpi('Tage im Ziel',q+' %',c.ok+' von '+rated+' Tagen')}${kpi('leicht drüber',tg(c.leicht),'bis +15 %')}${kpi('deutlich drüber',tg(c.grob),'mehr als +15 %')}${kpi('Ø kcal',fmt(sum/cnt),'Ziel Ø '+fmt(cnt?gs/cnt:g))}${kpi('Eiweiß erreicht',tg(prot),'')}${kpi('beste Serie',tg(best),'im Ziel am Stück')}</div>`:'<p class="empty" style="margin-top:10px">In diesem Monat noch kein abgeschlossener Tag.</p>'}
   <p class="note">Bewertet mit deinem aktuellen Tagesziel (${fmt(g)} kcal)${(S.profile.burn??50)?` plus ${S.profile.burn??50} % der Trainings-kcal am jeweiligen Tag – Grenzen in der Legende ohne Training`:''}. Heute zählt erst, wenn der Tag vorbei ist. Tipp auf einen Tag öffnet ihn.${train?` · ${tg(train).replace('Tag','Trainingstag')}`:''}</p></div>`}
/* ---------- Deine Muster (lokal, ohne KI) ---------- */
const PMIN=5;
function patDays(){const out=[];for(let i=1;i<=90;i++){const k=addD(today(),-i),d=S.days[k];if(!d||!(d.meals||[]).length)continue;const r=dayTot(d);if(r.tot<800)continue;
  let ep=0;for(const m of d.meals)if(m.slot==='arbeit'||m.slot==='mittag')for(const it of m.items)ep+=+it.eiweiss||0;
  out.push({k,d,r,p:S.days[addD(k,-1)]||{},ep,late:(r.slot.jause||0)+(r.slot.snack||0)})}return out}
function patWeeks(){const out=[],wv=m=>{const q=[0,1,2,3,4,5,6].map(i=>num((S.days[addD(m,i)]||{}).weight)).filter(plW);return q.length>=2?q.reduce((a,v)=>a+v,0)/q.length:null};
  for(let i=1;i<=16;i++){const m=addD(isoMon(today()),-7*i),a=wv(m),b=wv(addD(m,-7));if(a===null||b===null)continue;
    const n=[0,1,2,3,4,5,6].reduce((s,j)=>s+((S.days[addD(m,j)]||{}).workouts||[]).length,0);out.push({n,dw:a-b})}return out}
function patterns(){const D=patDays(),Wk=patWeeks(),sh=x=>num(x.p.sleepH),sq=x=>num(x.p.sleepS),st=x=>num(x.d.stress),kc=x=>x.r.tot;
  const P=[
   {t:'Schlafdauer → Essen am Tag danach',L:D,a:['nach unter 6½ h',x=>sh(x)!==null&&sh(x)<6.5],b:['nach 7 h oder mehr',x=>sh(x)>=7],v:kc,bad:1},
   {t:'Schlafqualität → Essen am Tag danach',L:D,a:['nach Qualität unter 70',x=>sq(x)!==null&&sq(x)<70],b:['nach Qualität ab 80',x=>sq(x)>=80],v:kc,bad:1},
   {t:'Stress → Essen am selben Tag',L:D,a:['Stress ab 60',x=>st(x)>=60],b:['Stress bis 40',x=>st(x)!==null&&st(x)<=40],v:kc,bad:1},
   {t:'Eiweiß bis mittags → Abend und Snacks',L:D,a:['ab 40 g Eiweiß bis mittags',x=>x.ep>=40],b:['unter 25 g Eiweiß bis mittags',x=>x.ep<25],v:x=>x.late,good:1},
   {t:'Training → Essen am selben Tag',L:D,a:['Trainingstage',x=>(x.d.workouts||[]).length>0],b:['Ruhetage',x=>!(x.d.workouts||[]).length],v:kc},
   {t:'Training → Gewicht pro Woche',L:Wk,a:['Wochen mit 3+ Trainings',x=>x.n>=3],b:['Wochen mit 0–1 Training',x=>x.n<=1],v:x=>x.dw,kg:1,min:4}];
  return P.map(p=>{const A=p.L.filter(p.a[1]),B=p.L.filter(p.b[1]),mn=p.min||PMIN,av=q=>q.reduce((s,x)=>s+p.v(x),0)/q.length;
    if(A.length<mn||B.length<mn)return{...p,wait:true,na:A.length,nb:B.length,mn};const ma=av(A),mb=av(B);return{...p,na:A.length,nb:B.length,ma,mb,mn}})}
function patternCard(){const R=patterns(),ok=R.filter(r=>!r.wait),W=R.filter(r=>r.wait),unit=r=>r.kg?' Wochen':' Tage';
  const one=r=>{const d=r.ma-r.mb,big=r.kg?Math.abs(d)>=.15:Math.abs(d)>=150||Math.abs(d)/Math.max(1,r.mb)>=.08;
    const cls=!big?'':r.kg?(d<0?'good':'warn'):r.bad?(d>0?'warn':'good'):r.good?(d<0?'good':'warn'):'';
    const f=v=>r.kg?(v>0?'+':'')+kgf(v)+' kg/Woche':fmt(v)+' kcal',tag=!big?'kaum Unterschied':r.kg?(d>0?'+':'')+kgf(d)+' kg':(d>0?'+':'−')+fmt(Math.abs(d))+' kcal';
    const mx=Math.max(Math.abs(r.ma),Math.abs(r.mb))||1,bar=(l,v,n)=>`<div class="pbar"><span>${esc(l)}</span><div class="track"><i style="width:${(Math.abs(v)/mx*100).toFixed(1)}%;background:var(--${cls==='warn'&&v===r.ma?'gelb':'pri'})"></i></div><span class="num">${f(v)}</span></div>`;
    return `<div class="pat"><div class="pth"><b>${esc(r.t)}</b><span class="ptag ${cls}">${tag}</span></div>${bar(r.a[0],r.ma)}${bar(r.b[0],r.mb)}<small>${r.na} gegen ${r.nb}${unit(r)}${r.t.includes('Abend')?' · Abendessen + Snacks':''}</small></div>`};
  const wait=W.length?`<p class="note" style="margin:12px 0 4px">Noch zu wenig Daten (je Gruppe mind. ${PMIN} Tage, bei Wochen 4):</p><ul class="pwait">${W.map(r=>`<li><span>${esc(r.t)}</span><span class="num">${Math.min(r.na,r.mn)+Math.min(r.nb,r.mn)}/${2*r.mn}</span></li>`).join('')}</ul>`:'';
  return `<div class="card" id="patCard"><h2>Deine Muster</h2><p class="note" style="margin:0 0 10px">Aus deinen letzten 90 Tagen, nur auf dem iPhone gerechnet. Zeigt Zusammenhänge, keine Beweise. Tage unter 800 kcal zählen nicht (wohl unvollständig eingetragen).</p>${ok.map(one).join('')||'<p class="empty">Noch kein Muster sicher genug. Trag Essen und Tageswerte ein paar Wochen konsequent ein.</p>'}${wait}</div>`}

/* ---------- Kraftkurve ---------- */
let kpSel=null,kObs=null;
const e1=(kg,r)=>r>0?(kg>0?kg*(1+Math.min(r,15)/30):0):0;
function kSeries(){const M={};for(const k of Object.keys(S.days).sort())for(const w of (S.days[k].workouts||[]))if(w.p==='kraft')for(const x of (w.ex||[])){const key=x.n.trim().toLowerCase();if(!key)continue;
    const m=M[key]||(M[key]={n:x.n.trim(),pts:{}}),kgMax=Math.max(0,...x.sets.map(t=>num(t.kg)||0)),bw=kgMax<=0;
    const v=bw?Math.max(0,...x.sets.map(t=>num(t.r)||0)):Math.max(0,...x.sets.map(t=>e1(num(t.kg)||0,num(t.r)||0)));if(!v)continue;
    const o=m.pts[k];if(!o||v>o.v)m.pts[k]={k,v,bw,top:bw?null:x.sets.reduce((b,t)=>e1(num(t.kg)||0,num(t.r)||0)>e1(num(b.kg)||0,num(b.r)||0)?t:b)}}
  return Object.values(M).map(m=>({n:m.n,pts:Object.values(m.pts).sort((a,b)=>a.k<b.k?-1:1)})).filter(m=>m.pts.length).sort((a,b)=>b.pts.length-a.pts.length||a.n.localeCompare(b.n))}
function wNear(k){let best=null;for(let i=-4;i<=4;i++){const d=S.days[addD(k,i)];if(d&&plW(num(d.weight))&&(!best||Math.abs(i)<best.i))best={i:Math.abs(i),w:num(d.weight)}}return best?best.w:null}
function renderKProg(){const el=$('#kprog');if(!el)return;const L=kSeries();
  if(!L.length){el.innerHTML='<h2>Kraftfortschritt</h2><p class="empty">Nach deinem ersten Krafttraining siehst du hier pro Übung, wie deine Kraft wächst.</p>';return}
  let m=L.find(x=>x.n.toLowerCase()===kpSel)||L[0];kpSel=m.n.toLowerCase();const P=m.pts,bw=P[P.length-1].bw,u=bw?' Wdh.':' kg',f=v=>bw?fmt(v):kgf(v);
  const last=P[P.length-1],best=P.reduce((b,p)=>p.v>b.v?p:b),first=P[0],ch=P.length>1?(last.v-first.v)/first.v*100:null;
  let verdict='';if(P.length>1&&!bw){const w0=wNear(first.k),w1=wNear(last.k),dw=w0&&w1?w1-w0:null,pc=Math.round(ch);
    verdict=pc>=-3?['good',`Kraft ${pc>0?'+':''}${pc} %${dw!==null?` bei ${dw>0?'+':''}${kgf(dw)} kg Körpergewicht`:''} – du ${pc>2?'legst zu':'hältst deine Kraft'}${dw!==null&&dw<0?' trotz Abnehmen':''}.`]:['warn',`Kraft ${pc} %${dw!==null?` bei ${dw>0?'+':''}${kgf(dw)} kg Körpergewicht`:''}. Eiweiß-Ziel und Defizit prüfen – zu viel Defizit kostet Muskeln.`]}
  const kpi=(l,v,s)=>`<div class="kpi"><b class="num">${v}</b><span>${l}${s?'<br>'+s:''}</span></div>`;
  el.innerHTML=`<h2>Kraftfortschritt</h2><select id="kpSel" aria-label="Übung">${L.map(x=>`<option value="${esc(x.n.toLowerCase())}"${x===m?' selected':''}>${esc(x.n)} (${x.pts.length}×)</option>`).join('')}</select>
   <div class="kpis" style="margin:10px 0 8px">${kpi(bw?'beste Wdh. zuletzt':'Max geschätzt',f(last.v)+u,fmtD(last.k)+(last.top?' · '+String(last.top.kg).replace('.',',')+'×'+last.top.r:''))}${kpi('Bestwert',f(best.v)+u,fmtD(best.k))}${kpi('seit Beginn',ch===null?'–':(ch>0?'+':'')+Math.round(ch)+' %',P.length+' Einheiten')}</div>
   ${verdict?`<ul class="ins"><li class="${verdict[0]}">${verdict[1]}</li></ul>`:''}
   ${P.length>=2?'<div class="fig" style="min-height:180px"><svg id="ksvg"></svg></div>':''}
   <p class="note">${bw?'Ohne Zusatzgewicht: Kurve zeigt deine meisten Wiederholungen pro Einheit.':P.length<2?'Ab 2 Einheiten siehst du die Kurve.':'Max geschätzt = was du 1× schaffen würdest, aus Gewicht × Wiederholungen (Epley-Formel). Bester Satz pro Einheit.'}</p>`;
  if(P.length>=2)drawK(P,f)}
function drawK(P,f){const s=$('#ksvg');if(!s)return;const t0=new Date(P[0].k+'T12:00:00'),X0=p=>Math.round((new Date(p.k+'T12:00:00')-t0)/864e5);let lw=0,lh=0;
  const draw=()=>{if(!s.isConnected)return;const Wd=s.clientWidth,H=s.clientHeight;if(!Wd||!H||(Wd===lw&&H===lh))return;lw=Wd;lh=H;const pl=38,pr=12,pt=16,pb=24;
    const vs=P.map(p=>p.v),pad=Math.max(1,(Math.max(...vs)-Math.min(...vs))*.15),lo=Math.min(...vs)-pad,hi=Math.max(...vs)+pad,x1=Math.max(1,X0(P[P.length-1]));
    const X=v=>pl+v/x1*(Wd-pl-pr),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);let g='';
    for(const v of [...new Set([Math.ceil(lo),Math.round((lo+hi)/2),Math.floor(hi)])])g+=`<line x1="${pl}" x2="${Wd-pr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="var(--line)"/><text x="${pl-6}" y="${(Y(v)+4).toFixed(1)}" font-size="11" fill="var(--mute)" text-anchor="end">${v}</text>`;
    g+=`<polyline fill="none" stroke="var(--pri)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${P.map(p=>X(X0(p)).toFixed(1)+','+Y(p.v).toFixed(1)).join(' ')}"/>`;
    g+=P.map(p=>`<circle cx="${X(X0(p)).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="4" fill="var(--pri)"/>`).join('');
    g+=`<text x="${pl}" y="${H-6}" font-size="11" fill="var(--mute)">${esc(fmtD(P[0].k))}</text><text x="${Wd-pr}" y="${H-6}" font-size="11" fill="var(--mute)" text-anchor="end">${esc(fmtD(P[P.length-1].k))}</text>`;s.innerHTML=g};
  if(kObs)kObs.disconnect();let rq=0;kObs=new ResizeObserver(()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;draw()})});kObs.observe(s);draw()}

/* ---------- Kantine ---------- */
const WD=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];let mFiles=[];
const DOFF={mo:0,di:1,mi:2,do:3,fr:4,sa:5,so:6};
const isoMon=x=>addD(x,-((new Date(x+'T12:00:00').getDay()+6)%7));
const monOf=x=>{const w=new Date(x+'T12:00:00').getDay();return addD(x,w===0?1:w>=5?8-w:1-w)};
const menuStart=()=>S.menu?(S.menu.start||monOf(String(S.menu.date||today()))):today();
const dOff=t=>DOFF[String(t.tag||'').trim().toLowerCase().slice(0,2)];
const dayDate=t=>dOff(t)===undefined?null:addD(menuStart(),dOff(t));
const menuDays=()=>S.menu&&Array.isArray(S.menu.tage)?S.menu.tage.filter(t=>dOff(t)!==undefined):[];
const menuFresh=()=>!!S.menu&&today()<=addD(menuStart(),6);
const isToday=t=>dayDate(t)===today();
const dish=g=>{const kg=Math.round(num(g.kcal_gross)??num(g.kcal)??0),kk=Math.round(num(g.kcal_klein)??kg*.7),eg=Math.round(num(g.eiweiss_gross)??num(g.eiweiss)??0),ek=Math.round(num(g.eiweiss_klein)??eg*.7);
  return{name:String(g.name||'').trim().slice(0,80),ampel:amp(g.ampel),kk:Math.max(0,Math.min(3000,kk)),kg:Math.max(0,Math.min(3000,kg)),ek:Math.max(0,Math.min(200,ek)),eg:Math.max(0,Math.min(200,eg)),khg:nn(g.kh_gross,500),fg:nn(g.fett_gross,300),bg:nn(g.ballast_gross,100)}};
function renderMenu(){const el=$('#menuOut'),T=menuDays();if(!T.length||!menuFresh()){el.innerHTML='';return}
  const st=menuStart();el.innerHTML=`<p class="note" style="margin:0 0 10px">${esc(S.menu.woche||'Speisekarte')}${T.length>1?' · Woche ab '+esc(fmtD(st)):''}${today()<st?' · gilt ab Montag':''}</p>`+sentHTML(S.menu.sent)+T.map((t,ti)=>{const G=(Array.isArray(t.gerichte)?t.gerichte:[]).map(dish),now=isToday(t),b=+t.beste,pz=t.portion==='gross'?'g':'k';
    const body=`${G.map((g,i)=>`<div class="dish${i===b?' best':''}"><div class="dn"><i class="dot ${g.ampel}"></i>${esc(g.name)}${i===b?`<span class="badge">Beste Wahl · ${pz==='k'?'klein':'groß'}</span>`:''}</div><div class="dp"><button class="psz${i===b&&pz==='k'?' rec':''}" data-dish="${ti}:${i}:k"><b>Klein</b><span class="num">${fmt(g.kk)} kcal · ${g.ek} g E</span></button><button class="psz${i===b&&pz==='g'?' rec':''}" data-dish="${ti}:${i}:g"><b>Groß</b><span class="num">${fmt(g.kg)} kcal · ${g.eg} g E</span></button></div></div>`).join('')}${noDrink(t.tipp)?`<p class="tip">${esc(noDrink(t.tipp))}</p>`:''}`;
    if(dayDate(t)<today()){const bb=G[b];return `<details class="card past"><summary><b>${esc(t.tag)}</b><span>${esc(fmtD(dayDate(t)))}</span><span class="pn">${bb?'· '+esc(bb.name):''}</span></summary><div class="pb">${body}</div></details>`}
    return `<div class="card${now?' today':''}"><h2>${esc(t.tag)} <small class="note" style="font-weight:600">${esc(fmtD(dayDate(t)))}</small>${now?'<span class="badge">heute</span>':''}</h2>${body}</div>`}).join('')+'<p class="note">Tipp auf Klein oder Groß trägt das Gericht als Mittag ein.</p>'}
function renderKToday(){const el=$('#kToday'),T=menuDays(),ti=T.findIndex(isToday),t=T[ti];
  if(!t||date!==today()||new Date().getHours()>=15||day(date).meals.some(m=>m.slot==='mittag')){el.hidden=true;return}
  const g0=(t.gerichte||[])[+t.beste];if(!g0){el.hidden=true;return}const b=dish(g0),k=t.portion!=='gross';el.hidden=false;
  el.innerHTML=`<div class="kb"><div><small>Speisekarte heute – beste Wahl, ${k?'kleine':'große'} Portion · oder Teller fotografieren, Claude gleicht ab</small><b><i class="dot ${b.ampel}"></i>${esc(b.name)}</b><small>${fmt(k?b.kk:b.kg)} kcal · ${k?b.ek:b.eg} g Eiweiß${noDrink(t.tipp)?' · '+esc(noDrink(t.tipp)):''}</small></div><button class="pri" data-dish="${ti}:${+t.beste}:${k?'k':'g'}">Eintragen</button></div>`}
async function readMenu(){const text=$('#mText').value.trim();if(!mFiles.length&&!text)return toast('Foto wählen oder Text einfügen');
  if(!sample)return toast('Erst den Claude-API-Key unter Profil hinterlegen');if(mFiles.length&&!canImg&&!text)return toast('Bilder kann Claude hier nicht lesen – bitte Text einfügen');
  const btn=$('#mGo');btn.disabled=true;$('#mStatus').textContent='Claude liest den Speiseplan …';
  try{const imgs=[];if(canImg)for(const f of mFiles)imgs.push(await shrink(f,1600,.85,false));const p=S.profile;
    const r=await ask(`Heute ist ${WD[new Date().getDay()]}, ${today()}. Das ist eine Speisekarte: Restaurant-Karte, Tageskarte oder Wochenplan einer Kantine${imgs.length?' (siehe Bild)':''}${text?`. Text: „${text.slice(0,4000)}“`:''}.
Rechne jedes Gericht als kleine und als große Portion. Extrahiere alle Hauptgerichte (Suppen und Desserts nur, wenn sie das Hauptgericht sind). Schätze inkl. Beilage kcal und Eiweiß in g für die kleine Portion (meist ca. 65–75 % der großen) und die große Portion (übliche volle Portion). Ampel für eine Abnehmphase: gruen = viel Gemüse oder mageres Eiweiß, wenig Fett; gelb = ok mit kleiner Beilage; rot = frittiert, paniert, viel Sauce, Käse oder Rahm, Mehlspeise als Hauptgericht.
Wähle pro Tag die beste Wahl und die passende Portion für ${p.sex==='w'?'eine Frau':'einen Mann'} mit Ziel ${goal()} kcal pro Tag (Mittag idealerweise 500–700 kcal), die/der viel Eiweiß braucht${p.info?` (Alltag und Vorlieben: ${String(p.info).slice(0,600)})`:''}. Große Portion nur empfehlen, wenn das Gericht grün ist und die große Portion unter 750 kcal liegt. Gib dazu einen konkreten Tipp (z.B. Salat dazu, Sauce extra, Beilage halbieren), max. 18 Wörter, Deutsch. Keine Tipps zu Getränken.
Antworte NUR mit JSON: {"woche":"z.B. KW 48 oder Datumsbereich, sonst leer","tage":[{"tag":"Montag","gerichte":[{"name":"kurzer Name","ampel":"gruen|gelb|rot","kcal_klein":0,"eiweiss_klein":0,"kcal_gross":0,"eiweiss_gross":0,"kh_gross":0,"fett_gross":0,"ballast_gross":0}],"beste":0,"portion":"klein|gross","tipp":""}]}. "beste" ist der Index im Array gerichte. Ist es ein Wochenplan, gib jeden Wochentag als eigenen Eintrag an. Hat die Karte keine Wochentage (Restaurant, Tageskarte), gib genau einen Eintrag mit "tag":"${WD[new Date().getDay()]}" zurück. Zusätzlich auf oberster Ebene "montag":"Datum des Montags dieser Planwoche als YYYY-MM-DD, falls auf dem Plan erkennbar, sonst leer".`,imgs.length?{modelTier:'default',images:imgs}:{modelTier:'default'});
    const tage=(r&&Array.isArray(r.tage)?r.tage:[]).slice(0,7).map(t=>{const g=(Array.isArray(t.gerichte)?t.gerichte:[]).slice(0,8).map(dish).filter(x=>x.name).map(x=>({name:x.name,ampel:x.ampel,kcal_klein:x.kk,eiweiss_klein:x.ek,kcal_gross:x.kg,eiweiss_gross:x.eg,kh_gross:x.khg,fett_gross:x.fg,ballast_gross:x.bg}));let b=Math.round(num(t.beste)??0);if(!(b>=0&&b<g.length))b=0;return{tag:String(t.tag||'').slice(0,20),gerichte:g,beste:b,portion:t.portion==='gross'?'gross':'klein',tipp:cut(t.tipp,500)}}).filter(t=>t.gerichte.length);
    if(!tage.length)throw{message:'Kein Speiseplan erkannt – Foto schärfer machen oder Text einfügen.'};
    const mo=String((r&&r.montag)||''),dw=new Date(today()+'T12:00:00').getDay();
    const tg=tage.filter(t=>dOff(t)!==undefined);const start=/^\d{4}-\d{2}-\d{2}$/.test(mo)&&new Date(mo+'T12:00:00').getDay()===1&&Math.abs(new Date(mo)-new Date(today()))<21*864e5?mo:(dw===6||dw===0)&&tg.length>1&&tg.every(t=>dOff(t)<5)?addD(isoMon(today()),7):isoMon(today());if(!tg.length)throw{message:'Keine Gerichte erkannt – Foto schärfer machen oder Text einfügen.'};
    S.menu={sent:[imgs.length?'Foto der Karte':'',text?'Text der Karte':'','Geschlecht, Kalorienziel',p.info?'Infos für Claude':''],date:today(),start,woche:cut(r&&r.woche,500),tage:tg};persist('menu',S.menu);renderMenu();renderKToday();
    $('#mText').value='';$('#mFiles').value='';mFiles=[];$('#mCount').textContent='';toast('Speisekarte gespeichert')}
  catch(e){if(e&&e.code==='not_granted'){sample=null;updateAI()}toast((e&&e.message)||'Auswerten fehlgeschlagen')}
  finally{btn.disabled=!sample;$('#mStatus').textContent=''}}
/* ---------- Nährwerte ---------- */
const fGoal=()=>Math.round(goal()*0.30/9);
const khGoal=()=>Math.max(80,Math.round((goal()-pGoal()*4-fGoal()*9)/4));
const BGOAL=30;
const NEX={Eiweiß:'Skyr, Magertopfen, Hüttenkäse, Eier, Putenschinken, Huhn, Thunfisch, Linsen',Kohlenhydrate:'Vollkornbrot, Kartoffeln, Reis, Haferflocken, Obst, Hülsenfrüchte – Semmel, Pommes, Süßes meiden',Fett:'gut: Nüsse (30 g), Olivenöl (1 EL), Lachs – wenig: Wurst, Käse, Panier, Mayo',Ballaststoffe:'Gemüse, Beeren, Apfel, Linsen, Vollkornbrot, Haferflocken'};
// [Name, kcal, Eiweiß, KH, Fett, Ballaststoffe]
const SUG={arbeit:[['Skyr 200 g mit Beeren',165,23,15,1,4],['Hüttenkäse 200 g mit Paprika',230,25,12,9,3],['Rührei aus 3 Eiern mit Gemüse',260,21,4,17,2],['Thunfischsalat (abgetropft) mit Tomate',245,28,6,11,3],['Vollkornweckerl mit Putenschinken und Gurke',230,17,28,3,5]],
 mittag:[['Kantine kleine Portion Fleisch mit Gemüse',450,30,40,15,6],['Hühnerbrust 150 g, Reis 150 g, Salat',520,42,55,12,4],['Klare Suppe mit Fleisch, 1 Scheibe Brot',310,27,25,8,3],['Linsensalat mit Ei und Gemüse',480,26,50,15,14]],
 jause:[['Topfen-Kräuter-Aufstrich 200 g, 2 Eier, Gemüse, 1 Scheibe GF-Brot',470,41,30,14,6],['Hühnerbrust 150 g mit Ofengemüse',300,37,15,8,6],['Räucherlachs 100 g, Hüttenkäse 100 g, Gurke',330,33,8,17,2],['Thunfischsalat mit Tomate und Zwiebel',245,28,6,11,3],['Gemüsesuppe mit 2 Eiern',215,15,12,11,4],['Skyr 150 g mit Zimt',95,16,6,0,0]]};
function nextSlot(){const d=day(date),h=date===today()?new Date().getHours():20,has=s=>d.meals.some(m=>m.slot===s);if(!has('arbeit')&&h<11)return'arbeit';if(!has('mittag')&&h<15&&new Date(date+'T12:00:00').getDay()>0)return'mittag';return'jause'}
function sugHTML(r){const sl=nextSlot(),restK=dGoal(date)-r.tot,restP=Math.max(0,pGoal()-r.prot),restB=Math.max(0,BGOAL-r.ballast);
  const bud=sl==='arbeit'?Math.min(320,restK):sl==='mittag'?Math.min(720,restK-450):Math.min(650,restK);
  let L=SUG[sl].filter(x=>x[1]<=bud+40);L.sort((a,b)=>restP>40?b[2]/b[1]-a[2]/a[1]:b[5]-a[5]);L=L.slice(0,3);
  const ttl={arbeit:'Frühstück',mittag:'Mittagessen',jause:'Abendessen'}[sl];
  return `<div class="sug"><h3>Vorschlag ${ttl}</h3><p class="note" style="margin:0 0 6px">Noch offen: ${fmt(Math.max(0,restK))} kcal · ${fmt(restP)} g Eiweiß · ${fmt(restB)} g Ballaststoffe</p>
  ${L.length?L.map(x=>`<div class="sgi"><div><b>${esc(x[0])}</b><small>${x[1]} kcal · ${x[2]} g Eiweiß · ${x[3]} g KH · ${x[4]} g Fett · ${x[5]} g Ballaststoffe</small></div><button class="add" data-sug="${sl}:${SUG[sl].indexOf(x)}" aria-label="Eintragen">+</button></div>`).join(''):'<p class="tip">Tagesziel fast erreicht. Wenn noch Hunger: Gemüsesticks, Essiggurkerl oder Kräutertee.</p>'}
  <p class="note" style="margin:6px 0 0">Mehr Ideen passend zu deinem Essen: „Ideen holen“ weiter unten.</p></div>`}
function renderNutri(){const el=$('#nutri'),r=dayTot(day(date)),g=dGoal(date);
  const rows=[['Kalorien',r.tot,g,'kcal','var(--pri)'],['Eiweiß',r.prot,pGoal(),'g','var(--gruen)'],['Kohlenhydrate',r.kh,khGoal(),'g','var(--gelb)'],['Fett',r.fett,fGoal(),'g','var(--rot)'],['Ballaststoffe',r.ballast,BGOAL,'g','var(--sav)']];
  const en=r.pk*4+r.kh*4+r.fett*9,pc=v=>en?Math.round(v/en*100):0;
  $('#nutriSum').textContent=`E ${fmt(r.prot)}/${fmt(pGoal())} · KH ${fmt(r.kh)} · F ${fmt(r.fett)} g`;
  el.innerHTML=`${rows.map(([l,v,z,u,c])=>{const p=z?Math.round(v/z*100):0;return `<div class="nr"><div class="nl"><span>${l}</span><span class="num">${fmt(v)} / ${fmt(z)} ${u} · <b>${p} %</b></span></div><div class="nb"><i style="width:${Math.min(100,p)}%;background:${c}"></i></div>${NEX[l]?`<small class="nex">${NEX[l]}</small>`:''}</div>`}).join('')}
  <div class="nl" style="margin-top:14px"><span>Kalorien-Anteile</span><span class="num note" style="margin:0">Ziel ca. 30 / 40 / 30 %</span></div>
  <div class="split">${en?`<i style="width:${pc(r.pk*4)}%;background:var(--gruen)">${pc(r.pk*4)>9?'Eiweiß '+pc(r.pk*4)+' %':''}</i><i style="width:${pc(r.kh*4)}%;background:var(--gelb)">${pc(r.kh*4)>9?'KH '+pc(r.kh*4)+' %':''}</i><i style="width:${pc(r.fett*9)}%;background:var(--rot)">${pc(r.fett*9)>9?'Fett '+pc(r.fett*9)+' %':''}</i>`:`<span class="note" style="margin:auto;color:var(--mute)">${r.miss?'erst Nährwerte nachschätzen':'noch keine Daten'}</span>`}</div>${en&&r.miss?'<p class="note" style="margin:6px 0 0">Anteile nur aus Positionen mit vollständigen Nährwerten.</p>':''}
  <details class="fold sub" data-fo="sug"${FO.sug?' open':''}><summary><span>Was noch passt: Vorschläge</span></summary><div class="ct">${sugHTML(r)}</div></details>${r.miss?`<div class="fillbox"><p class="note" style="margin:0">${r.miss} ${r.miss===1?'Position hat':'Positionen haben'} noch keine Werte für Kohlenhydrate, Fett und Ballaststoffe.</p><button class="ghost" id="fillN">Nährwerte nachschätzen</button></div>`:''}`}
async function fillNutri(){if(!sample)return toast('Erst den Claude-API-Key unter Profil hinterlegen');const d=day(date),list=[];d.meals.forEach((m,mi)=>m.items.forEach((it,ii)=>{if(it.kh==null)list.push({id:mi+'-'+ii,name:it.name,menge:it.menge||'',kcal:it.kcal,eiweiss:it.eiweiss})}));if(!list.length)return;
  const b=$('#fillN');b.disabled=true;b.textContent='Schätze …';
  try{const r=await ask(`Ergänze für diese Lebensmittel-Positionen (österreichische Küche) Kohlenhydrate, Fett und Ballaststoffe in g, passend zu den angegebenen kcal und Eiweiß. JSON-Liste: ${JSON.stringify(list)}
Antworte NUR mit JSON: {"werte":[{"id":"…","kh":0,"fett":0,"ballast":0}]}`,{modelTier:'quick'});
    for(const w of (r&&Array.isArray(r.werte)?r.werte:[])){const [mi,ii]=String(w.id).split('-').map(Number),it=d.meals[mi]&&d.meals[mi].items[ii];if(it){it.kh=nz(w.kh,500);it.fett=nz(w.fett,300);it.ballast=nz(w.ballast,100)}}
    saveDay(date);renderDyn();toast('Nährwerte ergänzt')}catch(e){toast((e&&e.message)||'Schätzen fehlgeschlagen')}finally{const x=$('#fillN');if(x){x.disabled=false;x.textContent='Nährwerte nachschätzen'}}}
function renderIdeas(){const el=$('#ideasOut'),I=S.profile.ideas;$('#ideasSum').textContent=I?'Stand '+fmtD(String(I.date)):'';if(!I){el.innerHTML='';return}
  const blk=(t,a)=>Array.isArray(a)&&a.length?`<h3>${t}</h3>${a.slice(0,4).map(x=>`<div class="idea"><b>${esc(x.name)}</b><span class="num">${fmt(x.kcal)} kcal · ${fmt(x.eiweiss)} g Eiweiß · ${fmt(x.kh)} g KH</span><small>${esc(x.zutaten)}</small></div>`).join('')}`:'';
  el.innerHTML=`<p class="note">Stand ${esc(fmtD(String(I.date)))}</p>${sentHTML(I.sent)}${I.hinweis?`<p class="tip">${esc(I.hinweis)}</p>`:''}${blk('Frühstück',I.neun)}${blk('Abend',I.abend)}`}
async function ideas(){if(!sample)return toast('Erst den Claude-API-Key unter Profil hinterlegen');const btn=$('#ideasBtn');btn.disabled=true;btn.textContent='Claude überlegt …';
  const freq={};for(let i=0;i<14;i++){const d=S.days[addD(today(),-i)];if(!d)continue;for(const m of d.meals)if(m.slot==='arbeit'||m.slot==='jause'||m.slot==='snack')for(const it of m.items){const k=SL[m.slot]+': '+it.name;freq[k]=(freq[k]||0)+1}}
  const r0=dayTot(day(today())),p=S.profile;
  try{const r=await ask(`Du bist ein praktischer Ernährungscoach in Österreich. Person: ${p.sex==='w'?'Frau':'Mann'}${bodyOK()?`${p.age?`, ${p.age} J.`:''}${p.weight?`, ${p.weight} kg`:''}${p.target?`, Ziel ${p.target} kg`:''}`:''}, Tagesziel ${goal()} kcal, Eiweiß ${pGoal()} g, Kohlenhydrate ca. ${khGoal()} g, Fett ca. ${fGoal()} g, Ballaststoffe 30 g.${p.gf?' Isst glutenfrei.':''} ${p.info?'Alltag und Vorlieben (unbedingt beachten): '+String(p.info).slice(0,600):''}
Bisher heute gegessen: ${fmt(r0.tot)} kcal, ${fmt(r0.prot)} g Eiweiß, ${fmt(r0.kh)} g KH.
Was er in den letzten 14 Tagen bei Frühstück, Abendessen und Snacks gegessen hat (Anzahl): ${JSON.stringify(freq)}
Schlage je 3 konkrete, einfache Ideen vor: fürs Frühstück (250–450 kcal, mind. 15 g Eiweiß, auch kalte Varianten, schnell gemacht) und fürs Abendessen (350–500 kcal, mind. 30 g Eiweiß, viel Gemüse, wenig Brot). Baue auf dem auf, was er schon gerne isst, und mache es besser. Keine Getränke-Tipps.
Antworte NUR mit JSON: {"hinweis":"1 kurzer Satz, max. 25 Wörter: was er bei Frühstück und Abendessen bisher gut macht oder ändern sollte","neun":[{"name":"","zutaten":"Zutaten mit Mengen","kcal":0,"eiweiss":0,"kh":0}],"abend":[{"name":"","zutaten":"","kcal":0,"eiweiss":0,"kh":0}]}`,{modelTier:'default'});
    const cl=a=>(Array.isArray(a)?a:[]).slice(0,4).map(x=>({name:String(x.name||'').slice(0,80),zutaten:cut(x.zutaten,500),kcal:nz(x.kcal,2000),eiweiss:nz(x.eiweiss,200),kh:nz(x.kh,400)})).filter(x=>x.name);
    S.profile.ideas={sent:['Geschlecht','Tagesziele',bodyOK()?'Alter, Gewicht, Zielgewicht':'',p.gf?'glutenfrei':'',p.info?'Infos für Claude':'','Frühstück, Abend und Snacks der letzten 14 Tage (Namen)','heute gegessen (Summen)'],date:today(),hinweis:cut(r&&r.hinweis,500),neun:cl(r&&r.neun),abend:cl(r&&r.abend)};saveProfile();renderIdeas()}
  catch(e){toast((e&&e.message)||'Fehlgeschlagen')}finally{btn.disabled=!sample;btn.textContent='Ideen holen'}}
async function recalc(){if(!sample)return toast('Erst den Claude-API-Key unter Profil hinterlegen');const its0=pending.items.filter(i=>String(i.name||'').trim());if(!its0.length&&!pending.text.trim())return toast('Erst Positionen oder eine Beschreibung eintragen');
  const b=$('[data-act=recalc]');b.disabled=true;b.textContent='Rechne …';
  try{const r=await ask(`Du bist Ernährungsberater in Österreich. Berechne die Nährwerte dieser Mahlzeit (${SL[pending.slot]}) neu.
Aktuelle Positionen: ${JSON.stringify(its0.map(i=>({name:i.name,menge:i.menge||''})))}
${pending.text.trim()?`Beschreibung bzw. Korrektur der Person (hat Vorrang): „${pending.text.trim().slice(0,400)}“`:''}
Übernimm die Positionen, ergänze Fehlendes aus der Beschreibung, entferne was laut Beschreibung nicht gegessen wurde und passe Mengen an. Realistische Portionen (österreichische Küche). Ampel für eine Abnehmphase: gruen = niedrige Energiedichte, eiweiß- oder ballaststoffreich; gelb = in Maßen ok (Brot, Beilagen, Käse, Nüsse); rot = Frittiertes, Panier, fette Wurst, Gebäck, Süßes, Alkohol. Keine Tipps zu Getränken.
Antworte NUR mit JSON: {"items":[{"name":"kurzer Name","menge":"z.B. 150 g","kcal":0,"eiweiss":0,"kh":0,"fett":0,"ballast":0,"ampel":"gruen|gelb|rot"}],"tipp":"ein konkreter Tausch-Vorschlag, max. 20 Wörter; leer wenn alles passt"}`,{modelTier:'default'});
    const its=(r&&Array.isArray(r.items)?r.items:[]).map(clean).filter(i=>i.name);if(!its.length)throw{message:'Nichts erkannt – bitte genauer beschreiben.'};
    pending.items=its;pending.tipp=cut(r&&r.tipp,500);pending.sent=['Positionen (Name, Menge)',pending.text.trim()?'Beschreibung':''];renderPending();toast('Neu berechnet – prüfen und speichern')}
  catch(e){if(e&&e.code==='not_granted'){sample=null;updateAI()}toast((e&&e.message)||'Berechnen fehlgeschlagen')}
  finally{const x=$('[data-act=recalc]');if(x){x.disabled=false;x.textContent='Neu rechnen'}}}
const SET={apiKey:'',model:'claude-sonnet-5-5',backupEncrypt:true,sendBody:true};
const bodyOK=()=>SET.sendBody!==false;
const sentHTML=a=>a&&a.length?`<p class="note sent">An Claude gesendet: ${esc(a.filter(Boolean).join(' · '))}</p>`:'';
const MODELS={'claude-sonnet-5-5':'Sonnet 5.5 – genauer, ca. 1 Cent pro Foto','claude-haiku-5-5':'Haiku 5.5 – schnell, unter 0,1 Cent pro Foto'};
const toB64=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=()=>rej(r.error);r.readAsDataURL(b)});
async function apiJSON(prompt,o){o=o||{};const content=[];for(const b of (o.images||[]))content.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:await toB64(b)}});content.push({type:'text',text:prompt});
  const model=o.modelTier==='quick'?'claude-haiku-5-5':(SET.model||'claude-sonnet-5-5');let res;
  try{res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:o.signal,referrerPolicy:'no-referrer',headers:{'content-type':'application/json','x-api-key':SET.apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model,max_tokens:8000,messages:[{role:'user',content}]})})}
  catch(e){if(e&&e.name==='AbortError')throw e;throw{message:'Keine Verbindung zu Claude – Internet prüfen.'}}
  let body=null;try{body=await res.json()}catch(e){}
  if(!res.ok){const t=body&&body.error&&body.error.type,m=(body&&body.error&&body.error.message)||'';
    if(res.status===401||res.status===403||t==='authentication_error'||t==='permission_error')throw{message:'API-Key ungültig – unter Profil prüfen.'};
    if(/credit|billing|spend|limit/i.test(m)&&res.status===400)throw{message:'API-Guthaben aufgebraucht – in der Claude Console aufladen.'};
    if(res.status===429)throw{message:'Zu viele Anfragen – kurz warten und nochmal.'};
    if(res.status===529||t==='overloaded_error')throw{message:'Claude ist gerade überlastet – gleich nochmal versuchen.'};
    throw{message:'Claude-Fehler '+res.status+(m?': '+m.slice(0,100):'')}}
  const text=((body&&body.content)||[]).filter(c=>c.type==='text').map(c=>c.text).join('\n'),fence=text.match(/```(?:json)?\s*([\s\S]*?)```/),o1=text.indexOf('{');
  try{const v=JSON.parse(fence?fence[1]:text.slice(o1,text.lastIndexOf('}')+1));if(v&&typeof v==='object')return v}catch(e){}
  throw{message:'Antwort von Claude nicht lesbar – bitte nochmal.'}}
const mkSample=()=>SET.apiKey?{limits:async()=>({images:true}),json:apiJSON}:null;
async function deliverFile(filename,data,mime){const file=new File([data],filename,{type:mime});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return true}catch(e){if(e&&e.name==='AbortError')return false}}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);return true}
const saveSET=()=>kvSet('settings',{apiKey:SET.apiKey,model:SET.model,backupEncrypt:SET.backupEncrypt!==false,sendBody:SET.sendBody!==false});
function fillAI(){const sb=$('#ai-body');if(sb)sb.checked=bodyOK();const k=$('#ai-key');if(document.activeElement!==k)k.value=SET.apiKey?'••••••••'+SET.apiKey.slice(-4):'';$('#ai-model').innerHTML=Object.entries(MODELS).map(([v,l])=>`<option value="${v}"${SET.model===v?' selected':''}>${esc(l)}</option>`).join('');
  $('#aiState').textContent=SET.apiKey?'Key hinterlegt – Schätzen per Foto und Text ist aktiv.':'Noch kein Key: Eintragen per Hand und die Lebensmittel-Liste gehen trotzdem.'}
async function saveAI(){const v=$('#ai-key').value.trim();if(v&&!v.startsWith('••')){if(!/^sk-ant-/.test(v))return toast('Der Key beginnt mit sk-ant-');SET.apiKey=v}SET.model=$('#ai-model').value;
  await saveSET();sample=mkSample();canImg=!!sample;updateAI();fillAI();toast(SET.apiKey?'Gespeichert – KI ist aktiv':'Gespeichert')}
async function delAI(){SET.apiKey='';await saveSET();sample=null;canImg=false;updateAI();fillAI();toast('Key entfernt')}
function ask(p,o){const ac=new AbortController(),t=setTimeout(()=>ac.abort(),90000);return sample.json(p,{...(o||{}),signal:ac.signal}).catch(e=>{throw ac.signal.aborted?{message:'Claude antwortet nicht – bitte nochmal versuchen.'}:e}).finally(()=>clearTimeout(t))}
const NF=[['0.5','½'],['1','1×'],['1.5','1½'],['2','2×']];
function renderNach(){const el=$('#pending');el.hidden=false;
  el.innerHTML=`<h3><span>2. Portion · ${esc(SL[pending.slot])}</span><span class="num" id="pTot"></span></h3>
  <p class="note" style="margin:-4px 0 10px">Wähl aus, was du nochmal gegessen hast und wie viel davon. „Alles“ + „1×“ = die ganze Mahlzeit nochmal.</p>
  <div class="row" style="margin:0 0 10px"><button class="ghost" data-act="all">Alles</button><button class="ghost" data-act="none">Nichts</button><span class="sp"></span>${NF.map(([v,l])=>`<button class="ghost sm" data-act="fall" data-v="${v}" aria-label="Alle ausgewählten ${l}">${l}</button>`).join('')}</div>
  ${pending.items.map((it,i)=>`<label class="nrow" data-i="${i}"><input type="checkbox" data-f="sel"${it.sel?' checked':''}><span class="nm"><i class="dot ${amp(it.ampel)}"></i>${esc(it.name)}${it.menge?` <small>${esc(it.menge)}</small>`:''}</span><select data-f="f" aria-label="Menge">${NF.map(([v,l])=>`<option value="${v}"${String(it.f)===v?' selected':''}>${l}</option>`).join('')}</select><span class="num nk">${fmt((+it.kcal||0)*(+it.f||1))}</span></label>`).join('')}
  <p class="note" id="pMac" style="margin:8px 0 0"></p><div id="pCon"></div>
  <div class="row"><span class="sp"></span><button class="ghost" data-act="cancel">Verwerfen</button><button class="pri" data-act="save">Portion eintragen</button></div>`;pTot()}
function nachItems(){return pending.items.filter(i=>i.sel).map(i=>{const f=+i.f||1,sc=v=>v==null?null:Math.round(v*f);return clean({name:i.name,menge:(f===1?'':'×'+String(f).replace('.',',')+' ')+(i.menge||''),kcal:sc(+i.kcal||0),eiweiss:sc(+i.eiweiss||0),kh:sc(i.kh),fett:sc(i.fett),ballast:sc(i.ballast),ampel:i.ampel})}).filter(i=>i.name)}
async function allDays(){return S.days}
/* ---------- Backup-Verschlüsselung: AES-256-GCM, Schlüssel per PBKDF2 aus dem Passwort. Das Passwort wird nie gespeichert. ---------- */
const B64={enc(u8){let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)},dec(t){const r=atob(t),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a}};
const KDF_ITER=600000;
async function bkKey(pw,salt,iter){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:iter},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function encryptBackup(json,pw){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await bkKey(pw,salt,KDF_ITER),new TextEncoder().encode(json)));
  return JSON.stringify({app:'mein-teller',kind:'encrypted',v:1,kdf:{name:'PBKDF2',hash:'SHA-256',iterations:KDF_ITER,salt:B64.enc(salt)},cipher:'AES-256-GCM',iv:B64.enc(iv),data:B64.enc(ct)})}
async function decryptBackup(d,pw){const it=Number(d.kdf&&d.kdf.iterations);if(!(it>=10000&&it<=5000000))throw new Error('kdf');
  const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:B64.dec(d.iv)},await bkKey(pw,B64.dec(d.kdf.salt),it),B64.dec(d.data));return JSON.parse(new TextDecoder().decode(pt))}
/* Kleines Fenster für Passwort & Bestätigungen (eigener Dialog statt prompt/confirm) */
function dlg(html,bind){const o=$('#plaus');o.innerHTML=`<div class="pbox" role="dialog" aria-modal="true">${html}</div>`;o.hidden=false;const close=()=>{o.hidden=true;o.innerHTML='';document.removeEventListener('keydown',kd,true)};
  const kd=e=>{if(e.key==='Escape'){e.preventDefault();close()}};document.addEventListener('keydown',kd,true);o.onclick=e=>{if(e.target===o||e.target.closest('[data-dx]'))close()};bind(o.firstElementChild,close);const f=o.querySelector('input');if(f)f.focus()}
const pwIn=(id,l,ac)=>`<label class="dl">${l}<input type="password" id="${id}" autocomplete="${ac}" autocapitalize="off" autocorrect="off" spellcheck="false"></label>`;
function backupData(){return JSON.stringify({app:'mein-teller',version:1,appVersion:APP_VERSION,exported:new Date().toISOString(),profile:S.profile,menu:S.menu,foods:foodsDoc(),favs:S.favs,days:S.days})}
async function backupDone(n){S.profile.lastBackup=today();saveProfile();fillBackup();renderBk();toast(`Backup gespeichert: ${n} Tage. In „Dateien“ oder iCloud Drive ablegen.`)}
async function backup(){const n=Object.keys(S.days).length,json=backupData(),stamp=today();
  if(SET.backupEncrypt===false){if(await deliverFile('teller-backup-'+stamp+'.json',json,'application/json'))backupDone(n);return}
  dlg(`<h2 style="font-size:18px">Backup verschlüsseln</h2><form id="bkF" class="dform" novalidate>${pwIn('bk1','Passwort (mindestens 8 Zeichen)','new-password')}${pwIn('bk2','Passwort wiederholen','new-password')}
   <p class="note" style="margin:0">Ohne dieses Passwort lässt sich das Backup nicht mehr öffnen. Die App speichert es nicht – am besten im iPhone-Passwortspeicher ablegen.</p><p class="note" id="bkE" role="alert" hidden></p>
   <div class="row"><button type="button" class="ghost" data-dx>Abbrechen</button><button class="pri" type="submit">Verschlüsseln</button></div></form>`,(box,close)=>{
    const f=box.querySelector('#bkF'),say=t=>{const e=box.querySelector('#bkE');e.hidden=false;e.textContent=t};
    f.addEventListener('submit',async ev=>{ev.preventDefault();const a=box.querySelector('#bk1').value,b=box.querySelector('#bk2').value;if(a.length<8)return say('Bitte mindestens 8 Zeichen.');if(a!==b)return say('Die beiden Passwörter sind nicht gleich.');
      say('Verschlüssele …');f.querySelector('[type=submit]').disabled=true;let enc;try{enc=await encryptBackup(json,a)}catch(e){f.querySelector('[type=submit]').disabled=false;return say('Verschlüsseln ist auf diesem Gerät nicht möglich.')}
      /* eigener Tipp zum Sichern: das Teilen-Menü braucht eine frische Eingabe */
      f.innerHTML=`<p class="note" style="margin:0">Backup ist verschlüsselt (${Math.max(1,Math.round(enc.length/1024))} KB).</p><div class="row"><button type="button" class="pri" id="bkSave">Verschlüsseltes Backup sichern</button></div>`;
      box.querySelector('#bkSave').onclick=async()=>{if(await deliverFile('teller-backup-'+stamp+'-verschluesselt.json',enc,'application/json')){close();backupDone(n)}}})})}
function askUnlock(name){return new Promise(res=>{let done=false;dlg(`<h2 style="font-size:18px">Backup entsperren</h2><form id="buF" class="dform" novalidate><p class="note" style="margin:0">${esc(name)} ist verschlüsselt.</p>${pwIn('bu1','Passwort','current-password')}<p class="note" id="buE" role="alert" hidden></p>
   <div class="row"><button type="button" class="ghost" data-dx>Abbrechen</button><button class="pri" type="submit">Entsperren</button></div></form>`,(box,close)=>{const o=$('#plaus'),oc=o.onclick;o.onclick=e=>{oc(e);if(o.hidden&&!done){done=true;res(null)}};
    box.querySelector('#buF').addEventListener('submit',ev=>{ev.preventDefault();done=true;const v=box.querySelector('#bu1').value;close();res(v)})})})}
async function restore(file){try{let j=JSON.parse(await file.text());
    if(j&&j.kind==='encrypted'){for(;;){const pw=await askUnlock(file.name);if(pw===null)return;try{j=await decryptBackup(j,pw);break}catch(e){toast('Passwort falsch – nochmal versuchen')}}}
    if(!j||j.app!=='mein-teller'||typeof j.days!=='object')throw{message:'Das ist keine Teller-Backup-Datei.'};
    if(Array.isArray(j.favs)&&!S.favs.length){S.favs=j.favs;persist('favs',S.favs)}
    if(j.foods&&!Object.keys(S.foods.mine).length){S.foods=normFoods(j.foods);persist('foods',foodsDoc())}
    let n=0;for(const [k,v] of Object.entries(j.days)){if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||!v||!Array.isArray(v.meals))continue;const L=S.days[k];if(!L||!(L.meals||[]).length&&!L.weight||(v.u||0)>(L.u||0)){S.days[k]=cleanDay(v,k);persist('day-'+k,S.days[k]);n++}}
    if(j.profile&&!(S.profile.weight&&S.profile.height)){S.profile={...DEF,...j.profile};saveProfile();fillProfile()}
    if(j.menu&&!S.menu){S.menu=j.menu;persist('menu',S.menu)}
    saveLocal();renderDyn();toast(`${n} Tage wiederhergestellt`)}catch(e){toast((e&&e.message)||'Datei konnte nicht gelesen werden')}}
function fillBackup(){const l=S.profile.lastBackup,el=$('#bkInfo');if(!el)return;el.textContent=l?`Letztes Backup: ${fmtD(l)}${l<addD(today(),-30)?' – Zeit für ein neues':''}`:'Noch kein Backup erstellt.'}
function coachHTML(c,noF){const li=a=>arr(a).map(x=>`<li>${esc(x)}</li>`).join('');
  return `${noF?'':`<p class="note">Stand ${esc(fmtD(String(c.date)))}</p>`}${sentHTML(c.sent)}${c.fokus&&!noF?`<p class="tip"><b>Fokus nächste Woche:</b> ${esc(c.fokus)}</p>`:''}
  ${arr(c.gut).length?`<h3>Läuft gut</h3><ul>${li(c.gut)}</ul>`:''}${arr(c.besser).length?`<h3>Besser machen</h3><ul>${li(c.besser)}</ul>`:''}${arr(c.meiden).length?`<h3>Weglassen oder ersetzen</h3><ul>${li(c.meiden)}</ul>`:''}`}
function renderCoach(){const c=S.profile.coach,el=$('#coach');$('#coachSum').textContent=c?'Stand '+fmtD(String(c.date)):'';el.innerHTML=c?coachHTML(c):''}
async function coach(btn,out){btn=btn&&btn.nodeType?btn:$('#coachBtn');const fail=m=>{if(out)out.innerHTML=`<p class="tip">${esc(m)}</p>`;else toast(m);return null};
  if(!sample)return fail('Erst den Claude-API-Key unter Profil hinterlegen');
  const data=[];for(let i=13;i>=0;i--){const d=S.days[addD(today(),-i)];if(!d)continue;const r=dayTot(d);if(!d.meals.length&&!d.sleepH&&!(d.workouts||[]).length)continue;
    data.push({datum:d.date,wochentag:new Date(d.date+'T12:00:00').toLocaleDateString('de-AT',{weekday:'long'}),kcal:Math.round(r.tot),eiweiss:Math.round(r.prot),kohlenhydrate:Math.round(r.kh),fett:Math.round(r.fett),ballaststoffe:Math.round(r.ballast),mahlzeiten:d.meals.map(m=>({wann:SL[m.slot],was:m.items.map(i=>`${i.name} ${i.kcal} kcal ${i.ampel}`)})),schlafStunden:d.sleepH,schlafQualitaet0bis100:d.sleepS,stress0bis100:d.stress,schritte:d.steps,wasserMl:d.water,energie:d.energy,trainingMin:(d.workouts||[]).reduce((a,w)=>a+(+w.min||0),0),krafttraining:(d.workouts||[]).filter(w=>w.p==='kraft').map(w=>w.name+': '+(w.ex||[]).map(x=>x.n+' '+x.sets.map(t=>t.kg+'×'+t.r).join('/')).join('; ')),gewicht:bodyOK()?d.weight:undefined})}
  if(data.length<2)return fail(`Erst ${data.length?'einen weiteren Tag':'zwei Tage'} eintragen – Claude braucht mindestens 2 Tage aus den letzten 14, sonst ist das Feedback geraten.`);
  const p=S.profile,old=btn.textContent;btn.disabled=true;btn.textContent='Claude wertet aus …';if(out)out.innerHTML='<p class="note">Claude liest deine letzten 14 Tage – das dauert ein paar Sekunden …</p>';
  try{const r=await ask(`Du bist ein direkter, praktischer Ernährungs- und Fitnesscoach in Österreich. Person: ${p.sex==='w'?'Frau':'Mann'}${bodyOK()?`${p.age?`, ${p.age} Jahre`:''}${p.height?`, ${p.height} cm`:''}${p.weight?`, ${p.weight} kg`:''}${p.target?`, Ziel ${p.target} kg`:''}`:''}. Ziel ${goal()} kcal pro Tag, Eiweiß ${pGoal()} g. Unzufrieden mit Gewicht, Müdigkeit und Schlaf.
Alltag und Gewohnheiten: ${p.info?String(p.info).slice(0,600):'keine Angaben'}. Training: siehe trainingMin und krafttraining in den Daten.${p.gf?' Isst glutenfrei – nur glutenfreie Vorschläge.':''}
Daten der letzten 14 Tage (JSON): ${JSON.stringify(data)}
Antworte NUR mit JSON: {"gut":["max. 3 kurze Punkte"],"besser":["max. 3 konkrete Tausch-Vorschläge passend zu diesem Alltag, je mit ungefährer kcal-Ersparnis"],"meiden":["max. 4 konkrete Lebensmittel oder Getränke aus den Daten, die weggelassen oder ersetzt werden sollten, je mit Ersatz"],"fokus":"ein Satz: der eine Fokus für die nächste Woche"}. Deutsch, kurz, direkt, keine Floskeln. Keine Tipps zu Getränken (z.B. Limo, Wasser).`,{modelTier:'default'});
    S.profile.coach={sent:['Geschlecht','Tagesziele',bodyOK()?'Alter, Größe, Gewicht, Zielgewicht, Gewichtsverlauf':'',p.gf?'glutenfrei':'',p.info?'Infos für Claude':'','14 Tage: Mahlzeiten, Schlaf, Stress, Schritte, Energie, Training'],date:today(),gut:arr(r&&r.gut),besser:arr(r&&r.besser),meiden:arr(r&&r.meiden),fokus:cut(r&&r.fokus,500)};saveProfile();renderCoach();return S.profile.coach}
  catch(e){if(e&&e.code==='not_granted'){sample=null;updateAI()}return fail((e&&e.message)||'Feedback fehlgeschlagen – bitte nochmal')}
  finally{btn.disabled=!sample;btn.textContent=old}}

/* ---------- Lebensmittel ---------- */
const KATS=['Obst','Gemüse & Salat','Milchprodukte & Eier','Fleisch, Wurst & Fisch','Brot & Gebäck','Beilagen & Getreide','Hülsenfrüchte & Nüsse','Gerichte & Kantine','Süßes & Snacks','Getränke','Dips, Saucen & Aufstriche','Sonstiges'];
const KW=[[8,/schoko|keks|kuchen|torte|chips|\beis\b|gummi|riegel|süßigkeit|süßes|süßspeise|plunder|golatsche|kipferl|croissant|krapfen|strudel|muffin|praline|nutella|marmelade|honig|waffel|snickers|mannerschnitten|bauernbrötchen|mürbteig|lebkuchen|vanillekipferl/],
 [10,/aufstrich|ketchup|\bsenf\b|mayo|majo|aioli|remoulade|sauce|soße|sosse|pesto|\bdip\b|tzatziki|chutney|relish|\bkren\b|barbecue|bbq/],
 [7,/kantine|teller|gulasch|schnitzel|pizza|burger|lasagne|auflauf|eintopf|suppe|krainer|kebab|döner|pommes|schweinsbraten|\bbraten\b|risotto|spaghetti|gericht|wrap|bowl|curry|knödel|nockerl|laibchen|spätzle|paella|cordon/],
 [4,/semmel|weckerl|brot|flesserl|toast|baguette|brezel|gebäck|stangerl|knäcke|kornspitz|salzstang/],
 [3,/schinken|wurst|würst|salami|leberkäs|huhn|hühn|hähnchen|pute|rind|schwein|fleisch(?!ig)|speck|lachs|thunfisch|fisch|garnele|forelle|kabeljau|faschiert|steak|hendl|kotelett|sardine|makrele|hering|chorizo|kabanos|cabanossi|prosciutto|mortadella|pancetta/],
 [9,/wasser|\btee\b|kaffee|cappuccino|espresso|latte|bier|\bwein\b|spritzer|cola|limo|\bsaft\b|fruchtsaft|orangensaft|apfelsaft|getränk|smoothie|radler|sirup|kakao/],
 [6,/linse|bohne|kichererbse|hummus|nuss|nüsse|mandel|kerne|samen|tofu|erbse/],
 [2,/skyr|topfen|joghurt|jogurt|kefir|käse|cottage|cheese|milch|quark|\bei\b|eier|butter|rahm|obers|mozzarella|feta|liptauer|protein/],
 [5,/kartoffel|erdäpfel|reis|nudel|pasta|hafer|müsli|porridge|couscous|bulgur|quinoa|polenta|cornflakes|granola|püree/],
 [0,/apfel|äpfel|banane|beere|birne|orange|mandarine|kiwi|traube|obst|melone|ananas|mango|zwetsch|kirsch|pfirsich|marille|frucht|feige|dattel/],
 [1,/gemüse|salat|karotte|paprika|gurke|tomate|radieschen|zucchini|brokkoli|kraut|spinat|zwiebel|pilz|champignon|sellerie|kohl|fenchel|rucola|lauch|kürbis|mais|spargel|rote rübe|avocado/]];
const COND=/^(ketchup|senf|mayo|majo|mayonnaise|aioli|remoulade|kren|barbecue|bbq)/;
const mealKat=t=>{const s=String(t||'').toLowerCase();for(const [i,r] of KW){if(i===7||i===8){if(r.test(s))return i}}return null};
const katOfF=x=>{if(x.kat!=null&&KATS[x.kat])return +x.kat;const n=String(x.name||'').toLowerCase();if(COND.test(n))return 10;if(x.mk!=null&&(x.mc||0)*2>=Math.max(1,(x.n||1)-(x.mn||0)))return x.mk;return katOf(n)};
const katOf=n=>{const s=String(n||'').toLowerCase();for(const [i,r] of KW)if(r.test(s))return i;return 11};
const fKey=n=>String(n||'').trim().toLowerCase().replace(/\s+/g,' ').slice(0,80);
const foodsDoc=()=>({items:Object.entries(S.foods.mine).map(([k,v])=>({...v,k})),hide:S.foods.hide,bf:S.foods.bf});
function normFoods(o){const m=o&&o.mine&&typeof o.mine==='object'?{...o.mine}:{};if(o&&Array.isArray(o.items))for(const v of o.items)if(v&&v.name){const x={...v};delete x.k;m[v.k||fKey(v.name)]=x}return{mine:m,hide:Array.isArray(o&&o.hide)?o.hide.map(String).slice(0,500):[],bf:+(o&&o.bf)||0}}
function learnFoods(items,dd,save,txt,skipH){const M=S.foods.mine,mk=mealKat(txt);for(const it of items){const k=fKey(it.name);if(!k||skipH&&S.foods.hide.includes(k))continue;const o=M[k],nw=!o||(dd||'')>=(o.last||'');
  M[k]={...(o||{}),...(nw?{name:it.name,menge:it.menge||'',kcal:+it.kcal||0,eiweiss:+it.eiweiss||0,kh:it.kh??null,fett:it.fett??null,ballast:it.ballast??null,ampel:amp(it.ampel),last:dd||''}:{}),n:((o&&o.n)||0)+1};if(mk!=null){if(M[k].mk!==mk)M[k].mc=0;M[k].mk=mk;M[k].mc=(M[k].mc||0)+1}else if(/^\s*\d+\.\s*portion/i.test(txt||''))M[k].mn=(M[k].mn||0)+1;
  S.foods.hide=S.foods.hide.filter(h=>h!==k)}if(save!==false){persist('foods',foodsDoc());if(tab==='essen')renderFoods()}}
async function backfillFoods(){const D=await allDays(),M=S.foods.mine;for(const k in M){M[k].n=0;delete M[k].mk;delete M[k].mc;delete M[k].mn}for(const k of Object.keys(D).sort()){const d=D[k];for(const m of (d&&d.meals)||[])learnFoods((m.items||[]).map(clean).filter(i=>i.name),k,false,m.text,true)}for(const k in M)if(!M[k].n)delete M[k];S.foods.bf=2;persist('foods',foodsDoc());if(tab==='essen')renderFoods()}
let FL=[];
function foodList(){const M=S.foods.mine,hide=new Set(S.foods.hide),L=[];
  for(const k in M){const x=M[k];if(x&&x.name)L.push({k,name:x.name,menge:x.menge||'',kcal:+x.kcal||0,eiweiss:+x.eiweiss||0,kh:x.kh??null,fett:x.fett??null,ballast:x.ballast??null,ampel:amp(x.ampel),n:+x.n||1,gl:0,kat:x.kat,mk:x.mk,mc:x.mc,mn:x.mn})}
  for(const x of FOODS){const k=fKey(x[0]);if(M[k]||hide.has(k))continue;L.push({k,name:x[0],menge:x[1],kcal:x[2],eiweiss:x[3],ampel:x[4],gl:x[5],kh:x[6]??null,fett:x[7]??null,ballast:x[8]??null,n:0})}
  return L}
function renderFoods(){const q=$('#fq').value.trim().toLowerCase(),f=($('input[name=ff]:checked')||{}).value||'',gf=S.profile.gf;
  FL=foodList();const G=KATS.map(()=>[]);FL.forEach((x,i)=>{if((!f||x.ampel===f)&&(!q||x.name.toLowerCase().includes(q)))G[katOfF(x)].push(i)});
  const hid=S.foods.hide.filter(k=>FOODS.some(x=>fKey(x[0])===k)).length;
  $('#foods').innerHTML=(G.map((ids,ki)=>{if(!ids.length)return'';ids.sort((a,b)=>FL[b].n-FL[a].n||FL[a].name.localeCompare(FL[b].name,'de'));const own=ids.filter(i=>FL[i].n).length,key='fk'+ki;
    return `<details class="fold sub fcat" data-fo="${key}"${q||FO[key]?' open':''}><summary><span>${KATS[ki]}</span><span class="fs">${ids.length}${own?` · ${own} von dir`:''}</span></summary><div class="ct">${ids.map(i=>{const x=FL[i];return `<div class="food"><div><span class="fn"><i class="dot ${x.ampel}"></i>${esc(x.name)}</span>${gf&&x.gl?'<span class="gl">Gluten</span>':''}<small>${x.n?`<span class="own">${x.n}× gegessen</span><select class="fkat" data-fkat="${i}" aria-label="Kategorie ändern">${KATS.map((c,ci)=>`<option value="${ci}"${ci===ki?' selected':''}>${c}</option>`).join('')}</select> `:''}${esc(x.menge)}${x.menge?' · ':''}${fmt(x.eiweiss)} g Eiweiß${x.kh!=null?` · ${fmt(x.kh)} g KH · ${fmt(x.fett)} g Fett`:''}</small></div><span class="num">${fmt(x.kcal)} kcal</span><button class="add" data-food="${i}" aria-label="${esc(x.name)} hinzufügen">+</button><button class="x" data-fdel="${i}" aria-label="${esc(x.name)} ${x.n?'löschen':'ausblenden'}">×</button></div>`}).join('')}</div></details>`}).join('')||(FL.length?'<p class="empty">Nichts gefunden.</p>':'<p class="empty">Noch leer. Alles, was du einträgst – per Foto, Text oder Claude – landet automatisch hier und ist danach mit einem Tipp wieder eingetragen.</p>'))
  +(hid?`<p class="note"><button class="ghost sm" id="fUnhide">${hid} ausgeblendete Standard-Einträge wieder anzeigen</button></p>`:'')}


/* ---------- Training ---------- */
function steps(p){const W=p.w||40,Rs=p.r||20,R=p.rounds,st=[];for(const [e,s] of p.warm)st.push({e,s,k:'Aufwärmen'});
  R.forEach((c,ri)=>{const lab=`Runde ${ri+1} von ${R.length}`;c.forEach((e,j)=>{const ex=e==='march';st.push({e,s:W,k:ex?lab+' · locker':lab});st.push({e:'rest',s:Rs,k:lab,nx:c[j+1]||(R[ri+1]?R[ri+1][0]:(p.cool[0]||[])[0])})});
    if(p.rb&&ri<R.length-1){st[st.length-1].s+=p.rb;st[st.length-1].k='Rundenpause'}});
  for(const [e,s] of p.cool)st.push({e,s,k:'Ausklang'});if(st[st.length-1].e==='rest')st.pop();return st}
PROGS.forEach(p=>p.min=Math.round(steps(p).reduce((a,x)=>a+x.s,0)/60));
const LVL={1:['Stufe 1 – Einstieg','30 s Übung, 30 s Pause. Bleib hier 2–3 Wochen, bis alles sauber und ohne Schnaufen geht.'],2:['Stufe 2 – Aufbau','40 s Übung, 20 s Pause.'],3:['Stufe 3 – Fortgeschritten','40 s Übung, 20 s Pause, 6 Übungen pro Runde.']};
function renderPrograms(){
  $('#programs').innerHTML=[1,2,3].map(l=>`<h2 class="lvlh">${LVL[l][0]}</h2><p class="note" style="margin:-6px 0 10px">${LVL[l][1]}</p>`+PROGS.filter(p=>p.lvl===l).map(p=>`<div class="card prog"><div><h3>${p.name} · ${p.min} min</h3><p>${p.desc}</p><p>${p.rounds[0].filter(e=>e!=='march').map(e=>EX[e][0]).join(' · ')}${p.rounds.length>1&&p.rounds[1].join()!==p.rounds[0].join()?' / '+p.rounds[1].filter(e=>e!=='march').map(e=>EX[e][0]).join(' · '):''}</p></div><button class="pri" data-prog="${p.id}">Start</button></div>`).join('')).join('')}
function askKcal(k,i,after){const w=((S.days[k]||{}).workouts||[])[i];if(!w)return;const pc=S.profile.burn??50;
  dlg(`<h2 style="font-size:18px">Verbrauch laut Uhr</h2><p class="note" style="margin:6px 0 10px">${esc(fmtD(k))} · ${esc(w.p==='kraft'?(w.name||'Krafttraining'):w.name||((PROGS.find(p=>p.id===w.p)||{}).name)||'Training')} · ${fmt(w.min)} min</p>
   <label>kcal (aktiv, von der COROS)<input id="wkIn" inputmode="numeric" value="${w.kcal||''}" placeholder="z.B. 380"></label>
   <p class="note" style="margin:8px 0 0">${pc?`${pc} % davon kommen als Plus auf dein Tagesziel.`:'Wird im Profil gerade nicht aufs Ziel angerechnet.'}</p>
   <div class="row"><button class="ghost" data-dx>${after?'Überspringen':'Abbrechen'}</button><button class="pri" id="wkOk2">kcal speichern</button></div>`,(box,close)=>{const inp=box.querySelector('#wkIn');setTimeout(()=>inp.focus(),50);
    box.querySelector('#wkOk2').onclick=async()=>{const v=num(inp.value);if(v!==null&&(v<0||v>3000))return toast('Bitte 0 bis 3000 kcal');if(v>1500&&!(await plausAsk([`${fmt(v)} kcal für ein Training – stimmt das?`])))return;w.kcal=v||null;saveDay(k);close();renderHist();renderDyn();if(v)toast(`+${fmt(Math.round(v*pc/100/10)*10)} kcal aufs Tagesziel`)}})}
function renderHist(){safe(renderKProg);const rows=[];for(let i=0;i<14;i++){const k=addD(today(),-i),d=S.days[k];((d&&d.workouts)||[]).forEach((w,i)=>rows.push([k,w,i]))}
  $('#whist').innerHTML=rows.length?`<table><thead><tr><th>Tag</th><th>Programm</th><th class="r">min</th><th class="r">kcal</th></tr></thead><tbody>${rows.map(([k,w,i])=>`<tr><td>${esc(fmtD(k))}</td><td>${w.p==='kraft'?esc(w.name||'Krafttraining')+' · '+kSets(w)+' Sätze · '+fmt(kVol(w))+' kg':w.p==='ext'?esc(w.name||'Training')+(w.note?' · '+esc(w.note):'')+'':esc((PROGS.find(p=>p.id===w.p)||{name:'Training'}).name)}</td><td class="r num">${fmt(w.min)}</td><td class="r"><button class="wk${w.kcal?'':' none'}" data-wkcal="${k}|${i}" aria-label="Trainings-kcal ${w.kcal?'ändern':'eintragen'}">${w.kcal?fmt(w.kcal):'+'}</button></td></tr>`).join('')}</tbody></table>`:'<p class="empty">Noch kein Training in den letzten 14 Tagen.</p>'}
let TM=null,ac=null;
function beep(f,d,v){try{if(!ac)return;const t=ac.currentTime,g=ac.createGain();g.gain.setValueAtTime(v||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+d);g.connect(ac.destination);for(const [ty,ff] of v>.5?[['square',f],['sawtooth',f*1.005]]:[['sine',f]]){const o=ac.createOscillator();o.type=ty;o.frequency.value=ff;o.connect(g);o.start(t);o.stop(t+d)}}catch(e){}}
let wl=null;function setWl(ok){const e=$('#tmWake');if(e)e.textContent=ok?'Bildschirm bleibt während des Trainings an.':'Der Bildschirm kann hier nicht wachgehalten werden – stell am Handy die Bildschirm-Zeitüberschreitung kurz auf 10 Minuten.'}
async function wakeOn(){try{if(navigator.wakeLock){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null});setWl(true)}else setWl(false)}catch(e){setWl(false)}}
function wakeOff(){try{if(wl)wl.release()}catch(e){}wl=null}
document.addEventListener('visibilitychange',()=>{if(TM&&!document.hidden&&!wl)wakeOn()});
function startProg(id){const p=PROGS.find(x=>x.id===id);if(!p)return;if(TM)clearInterval(TM.iv);try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume()}catch(e){}
  const st=steps(p);TM={p,st,i:0,end:Date.now()+st[0].s*1000,left:null,last:-1,total:st.reduce((a,x)=>a+x.s,0)};$('#timer').hidden=false;$('#programs').hidden=true;wakeOn();
  $('#timer').innerHTML=`<p class="phase" id="tmPhase"></p><div class="tm-fig" id="tmFig"></div><div class="big" id="tmBig"></div><div class="exn" id="tmEx"></div><p class="hint" id="tmHint"></p><a class="tmvid" id="tmVid" target="_blank" rel="noopener"></a><div class="prog-bar"><i id="tmBar"></i></div><p class="note" id="tmWake" style="color:rgba(255,255,255,.75);margin:10px 0 0"></p><div class="row"><button class="ghost" data-tm="stop">Abbrechen</button><button class="ghost" data-tm="skip">Weiter ›</button><button class="pri" data-tm="pause" id="tmPause">Pause</button></div>`;
  beep(660,.35,1);TM.iv=setInterval(tick,200);tick();$('#timer').scrollIntoView({behavior:'smooth',block:'start'})}
function tick(){if(!TM||TM.left!==null)return;let rem=Math.ceil((TM.end-Date.now())/1000);if(rem<=0){nextStep();return}
  const s=TM.st[TM.i];if(rem<=3&&rem!==TM.last)beep(620,.18,1);TM.last=rem;
  const fk=s.e==='rest'?(s.nx||'rest'):s.e;if(TM.fig!==fk){TM.fig=fk;$('#tmFig').innerHTML=figSVG(fk);const a=$('#tmVid');if(EX[fk]&&fk!=='rest'){a.hidden=false;a.href=vid(fk);a.textContent=(s.e==='rest'?'Nächste Übung ansehen: ':'So geht’s: ')+EX[fk][0]+' – Video ›'}else a.hidden=true}
  $('#tmPhase').textContent=s.k;$('#tmBig').textContent=rem;$('#tmEx').textContent=EX[s.e][0];
  $('#tmHint').textContent=s.e==='rest'?(s.nx?'Als Nächstes: '+EX[s.nx][0]:'Gleich geschafft'):EX[s.e][1];
  const done=TM.st.slice(0,TM.i).reduce((a,x)=>a+x.s,0)+(s.s-rem);$('#tmBar').style.width=(done/TM.total*100).toFixed(1)+'%'}
function nextStep(){TM.i++;TM.last=-1;if(TM.i>=TM.st.length){finishProg();return}TM.end=Date.now()+TM.st[TM.i].s*1000;beep(TM.st[TM.i].e==='rest'?440:880,.45,1);tick()}
function stopProg(){wakeOff();if(TM)clearInterval(TM.iv);TM=null;$('#timer').hidden=true;$('#timer').innerHTML='';$('#programs').hidden=false}
function finishProg(){const p=TM.p;stopProg();beep(990,.7,1);const d=day(today());d.workouts=d.workouts||[];d.workouts.push({p:p.id,min:p.min,t:new Date().toTimeString().slice(0,5)});saveDay(today());renderDyn();toast(`Geschafft: ${p.name}, ${p.min} min eingetragen`);askKcal(today(),d.workouts.length-1,1)}

/* ---------- Profil ---------- */
const PF=['height','weight','startW','startD','target','age','sex','act','deficit','burn','manual'];
function fillProfile(){for(const f of PF){const el=$('#pf-'+f),v=S.profile[f];if(document.activeElement!==el)el.value=v==null?'':['weight','startW','target'].includes(f)?String(v).replace('.',','):v}$('#pf-gf').checked=!!S.profile.gf;fillBackup();{const el=$('#pf-info');if(document.activeElement!==el)el.value=S.profile.info||''}$('#pf-act').value=String(S.profile.act||1.35);$('#pf-deficit').value=String(S.profile.deficit||500);showGoal()}
function showGoal(){const p=S.profile;$('#pfGoal').textContent=((p.weight||p.startW)&&p.height&&p.age)||num(p.manual)?`Dein Tagesziel: ${fmt(goal())} kcal · ${fmt(pGoal())} g Eiweiß`:'Noch dein Alter eintragen – dann wird dein Ziel genau berechnet (bis dahin 2.000 kcal).'}


/* ---------- Plausibilität ---------- */
const plW=w=>w!=null&&w>=30&&w<=300;
const kg1=v=>String(Math.round(v*10)/10).replace('.',',');
function refW(dt){for(let i=1;i<=30;i++){const k=addD(dt,-i),d=S.days[k];if(d&&plW(num(d.weight)))return{w:num(d.weight),gap:i,lbl:'am '+fmtD(k)}}
  for(let i=1;i<=30;i++){const k=addD(dt,i);if(k>today())break;const d=S.days[k];if(d&&plW(num(d.weight)))return{w:num(d.weight),gap:i,lbl:'am '+fmtD(k)}}
  const p=num(S.profile.weight);return plW(p)?{w:p,gap:99,lbl:'im Profil'}:null}
function chkWeight(v,dt){if(!plW(v))return[`Gewicht ${kg1(v)} kg liegt außerhalb von 30–300 kg.`];const r=refW(dt);if(!r)return[];
  const lim=r.gap<=7?3:5,df=v-r.w;return Math.abs(df)>lim?[`Gewicht ${kg1(v)} kg weicht ${df>0?'+':'−'}${kg1(Math.abs(df))} kg vom letzten Wert ab (${kg1(r.w)} kg ${r.lbl}). Mehr als ${lim} kg ${r.gap<=7?'in wenigen Tagen ':''}ist unwahrscheinlich – Tippfehler?`]:[]}
function chkDay(f,v,dt){if(v===null)return[];if(v<0)return['Negative Werte sind nicht möglich.'];
  if(f==='weight')return chkWeight(v,dt);
  if(f==='sleepH')return v>24?[`Schlaf ${hm(v)} – mehr als 24 h geht nicht.`]:v<3||v>12?[`Schlaf ${hm(v)} ist ungewöhnlich (üblich 3–12 h). Tippfehler?`]:[];
  if(f==='sleepS'||f==='stress')return v>100?[`${f==='stress'?'Stress':'Schlafqualität'} geht von 0 bis 100.`]:v%1?['Bitte als ganze Zahl eintragen.']:[];
  if(f==='steps')return v>40000?[`${fmt(v)} Schritte sind sehr viel (über 40.000 ≈ 30 km).`]:v%1?['Schritte bitte als ganze Zahl eintragen.']:[];
  return[]}
function chkProfile(p){const m=[],h=num(p.height),w=num(p.weight),t=num(p.target),a=num(p.age),mk=num(p.manual);
  if(h!==null&&(h<120||h>230))m.push(`Größe ${String(h).replace('.',',')} cm – realistisch sind 120–230 cm.${h<3?' Bitte in cm eintragen, nicht in m.':''}`);
  if(w!==null){if(!plW(w))m.push(`Gewicht ${kg1(w)} kg liegt außerhalb von 30–300 kg.`);else{let r=null;for(let i=0;i<=14&&!r;i++){const d=S.days[addD(today(),-i)];if(d&&plW(num(d.weight)))r={w:num(d.weight),k:addD(today(),-i)}}
    if(r&&Math.abs(w-r.w)>5)m.push(`Profilgewicht ${kg1(w)} kg weicht ${kg1(Math.abs(w-r.w))} kg von deiner letzten Messung ab (${kg1(r.w)} kg am ${fmtD(r.k)}).`)}}
  {const sw=num(p.startW);if(sw!==null&&!plW(sw))m.push(`Startgewicht ${kg1(sw)} kg liegt außerhalb von 30–300 kg.`)}
  if(t!==null){if(!plW(t))m.push(`Zielgewicht ${kg1(t)} kg liegt außerhalb von 30–300 kg.`);else{
    if(h>=120&&h<=230){const bmi=t/((h/100)**2);if(bmi<18.5)m.push(`Zielgewicht ${kg1(t)} kg entspricht BMI ${bmi.toFixed(1).replace('.',',')} – das wäre Untergewicht.`)}
    if(plW(w)&&t>w+0.5)m.push(`Zielgewicht ${kg1(t)} kg liegt über dem aktuellen Gewicht (${kg1(w)} kg). Ist Zunehmen das Ziel?`);
    else if(plW(w)&&w-t>w*0.35)m.push(`Zielgewicht ${kg1(t)} kg liegt mehr als 35 % unter dem aktuellen Gewicht (${kg1(w)} kg).`)}}
  if(a!==null&&(a<14||a>100||a%1))m.push(`Alter ${String(a).replace('.',',')} – bitte ganze Jahre zwischen 14 und 100.`);
  if(mk!==null&&(mk<1200||mk>4500))m.push(`Eigenes kcal-Ziel ${fmt(mk)} kcal – üblich sind 1.200–4.500 kcal.`);
  return m}
const LIM={kcal:[5000,'kcal'],eiweiss:[300,'g Eiweiß'],kh:[500,'g Kohlenhydrate'],fett:[300,'g Fett'],ballast:[100,'g Ballaststoffe']};
function chkMeal(raw,items,dd,editId){const m=[],q=s=>'„'+String(s).slice(0,40)+'“';let tot=0;
  for(const r of raw||[]){if(!String(r.name||'').trim())continue;for(const f in LIM){const v=num(r[f]);if(v===null)continue;if(v<0)m.push(`${q(r.name)}: negativer Wert bei ${LIM[f][1].replace(/^g /,'')} wird auf 0 gesetzt.`);else if(v>LIM[f][0])m.push(`${q(r.name)}: ${fmt(v)} ${LIM[f][1]} ist unrealistisch und wird auf ${fmt(LIM[f][0])} begrenzt.`)}}
  for(const i of items){tot+=i.kcal;const alk=/bier|wein|spritzer|sekt|schnaps|radler|cocktail|likör|alkohol/i.test(i.name);
    if(!i.kcal){if(!/wasser|tee|zero|light|mineral|espresso|kaffee schwarz|gewürz|salz|pfeffer/i.test(i.name))m.push(`${q(i.name)} hat 0 kcal – vergessen?`);continue}
    if(i.kcal>2000)m.push(`${q(i.name)} mit ${fmt(i.kcal)} kcal ist sehr viel für eine Position.`);
    if(i.eiweiss*4>i.kcal*1.1+20)m.push(`${q(i.name)}: ${fmt(i.eiweiss)} g Eiweiß sind allein schon ${fmt(i.eiweiss*4)} kcal – mehr als die eingetragenen ${fmt(i.kcal)} kcal.`);
    else if(i.kh!=null&&!alk&&i.kcal>=80){const mk=i.eiweiss*4+(i.kh||0)*4+(i.fett||0)*9;if(Math.abs(mk-i.kcal)>Math.max(80,i.kcal*.35))m.push(`${q(i.name)}: Eiweiß/KH/Fett ergeben ca. ${fmt(mk)} kcal, eingetragen sind ${fmt(i.kcal)} kcal.`)}
    if(i.kh!=null&&i.ballast>Math.max(15,(i.kh||0)))m.push(`${q(i.name)}: ${fmt(i.ballast)} g Ballaststoffe sind mehr als die Kohlenhydrate – Tippfehler?`)}
  if(tot>3000)m.push(`Die Mahlzeit hat zusammen ${fmt(tot)} kcal.`);
  const o=dayTot({meals:day(dd).meals.filter(x=>x.id!==editId)}).tot;if(o+tot>6000)m.push(`Der Tag käme damit auf ${fmt(o+tot)} kcal.`);
  return m}
function chkWorkout(min,kcal){const m=[],mi=num(min),k=num(kcal);
  if(mi!==null&&mi>300)m.push(`${fmt(mi)} Minuten – wird auf 300 begrenzt.`);else if(mi!==null&&mi>180)m.push(`${fmt(mi)} Minuten Training sind sehr lang (über 3 h).`);
  if(k!==null&&mi)if(k>Math.min(mi,300)*15)m.push(`${fmt(k)} kcal in ${fmt(Math.min(mi,300))} min wären über 15 kcal pro Minute – das schafft kaum jemand.`);else if(k>0&&k<Math.min(mi,300)*1.5)m.push(`${fmt(k)} kcal in ${fmt(mi)} min ist auffällig wenig.`);
  return m}
// Meldung mit Bestätigen/Korrigieren – liefert true (speichern) oder false (korrigieren)
let plOpen=null;window.addEventListener('error',e=>{try{toast('Fehler: '+String(e.message||'unbekannt').slice(0,120))}catch(x){}});window.addEventListener('unhandledrejection',e=>{try{toast('Fehler: '+String((e.reason&&e.reason.message)||e.reason||'unbekannt').slice(0,120))}catch(x){}});
function plausAsk(list,anchor){if(plOpen)plOpen(false);return new Promise(res=>{
  const html=`<h2 id="plH" style="font-size:18px">Bitte kurz prüfen</h2><ul>${list.map(m=>`<li>${esc(m)}</li>`).join('')}</ul><div class="row"><button type="button" class="ghost" data-pl="0">Korrigieren</button><button type="button" class="pri" data-pl="1">Stimmt so – speichern</button></div>`;
  let o,box;const row=anchor&&anchor.isConnected?anchor.closest('.row'):null;
  if(row){box=document.createElement('div');box.className='pbox plin';box.setAttribute('role','alertdialog');box.setAttribute('aria-labelledby','plH');box.innerHTML=html;row.before(box);o=box}
  else{o=$('#plaus');o.innerHTML=`<div class="pbox" role="alertdialog" aria-modal="true" aria-labelledby="plH">${html}</div>`;o.hidden=false;box=o.querySelector('.pbox')}
  const done=v=>{if(plOpen!==done)return;plOpen=null;if(row)box.remove();else{o.hidden=true;o.innerHTML=''}document.removeEventListener('keydown',kd,true);res(v)};
  const kd=e=>{if(e.key==='Escape'){e.preventDefault();done(false)}};document.addEventListener('keydown',kd,true);plOpen=done;
  o.onclick=e=>{e.stopPropagation();const b=e.target.closest('[data-pl]');if(b)done(b.dataset.pl==='1');else if(!row&&e.target===o)done(false)};
  if(row)try{box.scrollIntoView({block:'nearest'})}catch(e){}
  o.querySelector('[data-pl="0"]').focus({preventScroll:true})})}
function refocus(el,val){if(val!==undefined)el.value=val??'';el.focus();if(el.select)try{el.select()}catch(e){}}
// Bestehende Werte prüfen (z. B. Tippfehler von früher)
const plOk=()=>{try{return JSON.parse(localStorage.getItem('mein-teller-ok')||'[]')}catch(e){return[]}};
function plFind(){const out=[],ok=new Set(plOk()),W=[];for(let i=0;i<60;i++){const k=addD(today(),-i),d=S.days[k];if(d&&num(d.weight)!==null)W.push({k,w:num(d.weight)})}
  const good=W.filter(x=>plW(x.w)).map(x=>x.w).sort((a,b)=>a-b),med=good.length?good[good.length>>1]:null;
  for(const x of W){const id='w:'+x.k+':'+x.w;if(ok.has(id))continue;if(!plW(x.w))out.push({id,k:x.k,t:`${fmtD(x.k)}: Gewicht ${kg1(x.w)} kg`});else if(good.length>=4&&Math.abs(x.w-med)>8)out.push({id,k:x.k,t:`${fmtD(x.k)}: Gewicht ${kg1(x.w)} kg (sonst um ${kg1(med)} kg)`})}
  const pw=num(S.profile.weight),pid='p:'+pw;if(pw!==null&&!ok.has(pid)&&(!plW(pw)||med!==null&&good.length>=4&&Math.abs(pw-med)>8))out.push({id:pid,prof:1,t:`Profil: Gewicht aktuell ${kg1(pw)} kg${med!==null?` (Messungen um ${kg1(med)} kg)`:''}`});
  return out}
function renderPlCheck(){const el=$('#plCheck'),L=plFind();if(!L.length){el.hidden=true;el.innerHTML='';return}el.hidden=false;
  el.innerHTML=`<h2>Unplausible Werte gefunden</h2><p class="note" style="margin:0">Diese Einträge verfälschen Auswertung und Ziele. Bitte korrigieren – oder bestätigen, wenn sie stimmen.</p><ul>${L.map(x=>`<li>${esc(x.t)} <button class="ghost sm" data-plgo="${esc(x.prof?'p':x.k)}">Korrigieren</button> <button class="ghost sm" data-plok="${esc(x.id)}">Stimmt</button></li>`).join('')}</ul>`}

/* ---------- Update & Sicherheit (wie Mike) ---------- */
let lastCheck=0,updateReady=null;
async function checkUpdate(force){if(!force&&(Date.now()-lastCheck<10*60*1000||location.protocol!=='https:'))return false;lastCheck=Date.now();
  try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'}),v=(await r.json()).version;if(v&&v!==APP_VERSION){updateReady=v;renderBanners();return true}}catch(e){}return false}
function bkDays(){const l=S.profile.lastBackup;return l?Math.round((new Date(today()+'T12:00:00')-new Date(l+'T12:00:00'))/864e5):null}
function renderBanners(){const el=$('#banners'),h=[];
  if(updateReady)h.push(`<div class="banner"><span>Neue Version ${esc(updateReady)} ist da.</span><button class="pri" id="updGo">Neu laden</button></div>`);
  const n=Object.values(S.days).filter(d=>(d.meals||[]).length).length,d=bkDays();
  if(n>=5&&(d===null||d>=7)&&S.bkSnooze!==today())h.push(`<div class="banner warn"><span>${d===null?'Es gibt noch kein Backup.':'Letztes Backup vor '+d+' Tagen.'} Deine Daten liegen nur auf diesem iPhone.</span><button class="pri" id="bkNow">Backup</button><button class="ghost sm" id="bkLater" aria-label="Heute nicht mehr erinnern">Später</button></div>`);
  el.innerHTML=h.join('');el.hidden=!h.length}
const renderBk=renderBanners;
function fillData(){$('#verLine').textContent='Teller Version '+APP_VERSION;const sn=(S.snaps||[])[0],b=$('#snapBox');
  b.innerHTML=sn?`<p class="note" style="margin:0 0 8px">Vor dem letzten Update (${esc(fmtD(String(sn.at).slice(0,10)))}) wurde dein Stand automatisch gesichert.</p><button class="ghost" id="snapGo">Stand vor dem Update wiederherstellen</button>`:''}
async function restoreSnap(){const sn=((await kvGet('snapshots'))||[])[0];if(!sn)return;
  dlg(`<h2 style="font-size:18px">Stand wiederherstellen?</h2><p style="margin:8px 0">Alle Einträge werden auf den Stand vom ${esc(fmtD(String(sn.at).slice(0,10)))} zurückgesetzt. Was du seitdem eingetragen hast, geht verloren.</p><div class="row"><button class="ghost" data-dx>Aktuellen Stand behalten</button><button class="pri" id="snYes">Wiederherstellen</button></div>`,(box,close)=>{
    box.querySelector('#snYes').onclick=async()=>{const o=await kvAll();for(const k in o)if(!META.includes(k))await kvSet(k,undefined);for(const k in sn.data)await kvSet(k,sn.data[k]);close();location.reload()}})}
function wipeAll(){dlg(`<h2 style="font-size:18px">Wirklich alles löschen?</h2><p style="margin:8px 0">Alle Einträge, Profil, Speiseplan und der API-Key werden von diesem iPhone gelöscht. Das lässt sich nicht rückgängig machen – mach vorher ein Backup.</p><div class="row"><button class="ghost" data-dx>Daten behalten</button><button class="pri" id="wpYes" style="background:var(--rot);border-color:var(--rot);color:var(--on-rot)">Alles löschen</button></div>`,(box,close)=>{
    box.querySelector('#wpYes').onclick=async()=>{const d=await idb();await new Promise(r=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').clear();t.oncomplete=t.onerror=r});try{localStorage.removeItem('mein-teller-ok')}catch(e){}close();location.reload()}})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate()});
document.addEventListener('click',async e=>{const t=e.target.closest('#updGo,#bkNow,#bkLater,#snapGo,#updCheck,#wipeGo');if(!t)return;
  if(t.id==='updGo')location.reload();else if(t.id==='bkNow')backup();else if(t.id==='bkLater'){S.bkSnooze=today();renderBanners()}else if(t.id==='snapGo')restoreSnap();else if(t.id==='wipeGo')wipeAll();
  else if(t.id==='updCheck'){t.disabled=true;const u=await checkUpdate(true);t.disabled=false;toast(u?'Neue Version gefunden – oben „Neu laden“ tippen':'Du hast die neueste Version ('+APP_VERSION+')')}});
$('#bkEnc').addEventListener('change',e=>{SET.backupEncrypt=e.target.checked;saveSET()});
(()=>{try{const seen=localStorage.getItem('teller-version');if(seen&&seen!==APP_VERSION)setTimeout(()=>toast('Aktualisiert auf Version '+APP_VERSION),800);localStorage.setItem('teller-version',APP_VERSION)}catch(e){}})();

/* ---------- Krafttraining: Split nach Plan, Sätze mit kg und Wdh ---------- */
const DEFPLAN=[
 {id:'ua',name:'Upper A',ex:[['Bankdrücken',3,'6–8'],['Rudern vorgebeugt',3,'6–8'],['Schulterdrücken',3,'8–10'],['Latzug',3,'8–10'],['Bizepscurls',2,'10–12'],['Trizepsdrücken am Kabel',2,'10–12']]},
 {id:'la',name:'Lower A',ex:[['Kniebeugen',3,'6–8'],['Rumänisches Kreuzheben',3,'8–10'],['Beinpresse',2,'10–12'],['Beinbeuger',2,'10–12'],['Wadenheben',3,'12–15']]},
 {id:'ub',name:'Upper B',ex:[['Schrägbankdrücken Kurzhantel',3,'8–10'],['Klimmzüge oder Latzug eng',3,'6–8'],['Kabelrudern',3,'10–12'],['Seitheben',3,'12–15'],['Face Pulls',2,'12–15'],['Dips',2,'8–12']]},
 {id:'lb',name:'Lower B',ex:[['Kreuzheben',3,'4–6'],['Bulgarian Split Squat',3,'8–10'],['Hip Thrust',3,'8–10'],['Beinstrecker',2,'12–15'],['Plank (Sekunden)',3,'30–60']]}];
const mkPlan=P=>P.map(d=>({id:d.id,name:d.name,ex:d.ex.map(x=>Array.isArray(x)?{n:x[0],s:x[1],r:x[2]}:{...x})}));
const plan=()=>Array.isArray(S.profile.plan)&&S.profile.plan.length?S.profile.plan:mkPlan(DEFPLAN);
const kSets=w=>(w.ex||[]).reduce((a,x)=>a+x.sets.length,0),kVol=w=>(w.ex||[]).reduce((a,x)=>a+x.sets.reduce((b,t)=>b+(num(t.kg)||0)*(num(t.r)||0),0),0);
const repTop=r=>{const m=String(r).match(/(\d+)\D*$/);return m?+m[1]:0};
let SES=null,PED=null,restEnd=0,restIv=null;
try{SES=JSON.parse(localStorage.getItem('teller-session')||'null')}catch(e){}
const sesSave=()=>{try{SES?localStorage.setItem('teller-session',JSON.stringify(SES)):localStorage.removeItem('teller-session')}catch(e){}};
function kHist(){const L=[];for(const k of Object.keys(S.days).sort().reverse())for(const w of [...(S.days[k].workouts||[])].reverse())if(w.p==='kraft')L.push({k,w});return L}
function lastEx(n){const key=n.trim().toLowerCase();for(const {k,w} of kHist()){const x=(w.ex||[]).find(e=>e.n.trim().toLowerCase()===key);if(x&&x.sets.length)return{k,sets:x.sets}}return null}
/* Bestwert je Übung: bester Satz nach geschätztem Maximum (Epley); ohne Zusatzgewicht die meisten Wiederholungen */
const setV=t=>{const kg=num(t.kg)||0,r=num(t.r)||0;return kg>0?e1(kg,r):r};
const beats=(t,b)=>{const kg=num(t.kg)||0;return b.kg>0?kg>0&&setV(t)>b.v:kg>0||setV(t)>b.v};
const setTxt=b=>b.kg>0?kgf(b.kg).replace(',0','')+'×'+b.r:b.r+' Wdh.';
function bestEx(n){const key=n.trim().toLowerCase();let b=null;for(const {k,w} of kHist()){const x=(w.ex||[]).find(e=>e.n.trim().toLowerCase()===key);if(!x)continue;
  for(const t of x.sets){const v=setV(t);if(v>0&&(!b||beats(t,b)))b={k,kg:num(t.kg)||0,r:num(t.r)||0,v}}}return b}
function nextPlan(){const P=plan(),h=kHist()[0];if(!h)return P[0];const i=P.findIndex(d=>d.id===h.w.plan);return P[(i+1)%P.length]||P[0]}
function startKraft(id){const d=plan().find(x=>x.id===id);if(!d)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume()}catch(e){}
  SES={pid:d.id,name:d.name,start:Date.now(),ex:d.ex.map(x=>({n:x.n,s:+x.s||3,r:x.r,sets:Array.from({length:+x.s||3},()=>({kg:'',r:'',ok:false}))}))};sesSave();wakeOn();renderKraft();scrollTo(0,0)}
function exHint(x,l){if(!l)return'';const top=repTop(x.r),lk=Math.max(...l.sets.map(t=>num(t.kg)||0));
  return l.sets.length>=x.s&&top&&l.sets.every(t=>(num(t.r)||0)>=top)&&lk?`<span class="up">Ziel geschafft → heute ${kgf(lk+2.5).replace(',0','')} kg</span>`:''}
function renderKraft(){const el=$('#kraft');if(!el)return;
  if(SES){const mins=Math.max(0,Math.round((Date.now()-SES.start)/60000));
    el.innerHTML=`<div class="card ses"><div class="sesh"><h2>${esc(SES.name)}</h2><span class="num note" style="margin:0">${mins} min</span></div>
    ${SES.ex.map((x,i)=>{const l=lastEx(x.n),bw=bestEx(x.n);return `<div class="ex" data-e="${i}"><div class="exh"><b>${esc(x.n)}</b><small>Ziel ${x.s} × ${esc(x.r)}${l?' · zuletzt '+l.sets.map(t=>esc(String(t.kg).replace('.',','))+'×'+esc(t.r)).join(' · '):''}${bw?' · Bestwert '+esc(setTxt(bw)):''}</small>${exHint(x,l)}</div>
      ${x.sets.map((t,j)=>{const lt=l&&(l.sets[j]||l.sets[l.sets.length-1]);return `<div class="set${t.ok?' ok':''}" data-s="${j}"><span class="sn">${j+1}</span><input data-k="kg" inputmode="decimal" aria-label="Gewicht in kg Satz ${j+1}" placeholder="${lt?esc(String(lt.kg).replace('.',',')):'kg'}" value="${esc(String(t.kg).replace('.',','))}"><span>kg</span><input data-k="r" inputmode="numeric" aria-label="Wiederholungen Satz ${j+1}" placeholder="${lt?esc(lt.r):'Wdh'}" value="${esc(t.r)}"><span>Wdh</span><button class="ck" data-ok aria-label="Satz ${j+1} erledigt">✓</button></div>`}).join('')}
      <button class="ghost sm addset" data-add>+ Satz</button></div>`}).join('')}
    <div class="row"><button class="ghost" data-rest>Pause 90 s</button><span class="num" id="restT"></span><span class="sp"></span><button class="ghost" data-ses="cancel">Abbrechen</button><button class="pri" data-ses="done">Training beenden</button></div></div>`;return}
  const P=plan(),nx=nextPlan(),H=kHist();
  el.innerHTML=`<div class="card"><h2>Dein Split</h2><p class="note" style="margin:0 0 12px">Als Nächstes: <b>${esc(nx.name)}</b>${H[0]?' · zuletzt '+esc(H[0].w.name)+' am '+esc(fmtD(H[0].k)):''}</p>
    <div class="splitgrid">${P.map(d=>{const l=H.find(x=>x.w.plan===d.id);return `<button class="look${d.id===nx.id?' nx':''}" data-start="${esc(d.id)}"><span><b>${esc(d.name)}</b><small>${d.ex.length} Übungen${l?' · '+esc(fmtD(l.k)):''}</small></span></button>`}).join('')}</div>
    <details class="fold sub" id="planFold"${PED?' open':''}><summary><span>Plan bearbeiten</span></summary><div class="ct" id="planEd"></div></details></div>`;
  if(PED)renderPlanEd()}
function renderPlanEd(){const P=PED||(PED=JSON.parse(JSON.stringify(plan())));
  $('#planEd').innerHTML=P.map((d,i)=>`<div class="pday" data-d="${i}"><div class="prow2"><input data-pk="name" value="${esc(d.name)}" aria-label="Name Trainingstag"><button class="x" data-pdel aria-label="Trainingstag entfernen">×</button></div>
    ${d.ex.map((x,j)=>`<div class="pex" data-x="${j}"><input data-pk="n" value="${esc(x.n)}" aria-label="Übung"><input data-pk="s" inputmode="numeric" value="${esc(x.s)}" aria-label="Sätze"><input data-pk="r" value="${esc(x.r)}" aria-label="Wiederholungen"><button class="x" data-xdel aria-label="Übung entfernen">×</button></div>`).join('')}
    <button class="ghost sm" data-xadd>+ Übung</button></div>`).join('')+`<div class="row"><button class="ghost sm" data-padd>+ Trainingstag</button><button class="ghost sm" data-pdef>Standard</button><span class="sp"></span><button class="pri" data-psave>Plan speichern</button></div><p class="note">Spalten: Übung · Sätze · Wiederholungen (z.B. 6–8).</p>`}
function restTick(){const r=Math.ceil((restEnd-Date.now())/1000),el=$('#restT');if(r<=0){clearInterval(restIv);restIv=null;if(el)el.textContent='';beep(880,.45,1);toast('Pause vorbei – nächster Satz');return}if(el)el.textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0')}
function startRest(){restEnd=Date.now()+90000;clearInterval(restIv);restIv=setInterval(restTick,500);restTick()}
$('#kraft').addEventListener('input',e=>{const t=e.target;if(SES&&t.dataset.k){const x=+t.closest('[data-e]').dataset.e,j=+t.closest('[data-s]').dataset.s;SES.ex[x].sets[j][t.dataset.k]=t.value.trim();sesSave();return}
  if(PED&&t.dataset.pk){const d=PED[+t.closest('[data-d]').dataset.d],xi=t.closest('[data-x]');if(xi)d.ex[+xi.dataset.x][t.dataset.pk]=t.dataset.pk==='s'?(nz(t.value,10)||''):t.value;else d.name=t.value}});
$('#kraft').addEventListener('toggle',e=>{if(e.target.id==='planFold'){if(e.target.open&&!PED)renderPlanEd();if(!e.target.open)PED=null}},true);
$('#kraft').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const ds=b.dataset;
  if(ds.start)return startKraft(ds.start);
  if(SES){const exi=b.closest('[data-e]');
    if('ok' in ds){const x=SES.ex[+exi.dataset.e],j=+b.closest('[data-s]').dataset.s,t=x.sets[j],row=b.closest('.set');
      for(const k of ['kg','r'])if(!t[k]){const ph=row.querySelector(`[data-k=${k}]`).placeholder;if(/\d/.test(ph))t[k]=ph}
      if(!t.r)return toast('Erst Wiederholungen eintragen');t.ok=!t.ok;sesSave();renderKraft();if(t.ok)startRest();return}
    if('add' in ds){const x=SES.ex[+exi.dataset.e];x.sets.push({kg:'',r:'',ok:false});sesSave();renderKraft();return}
    if('rest' in ds)return startRest();
    if(ds.ses==='cancel'){dlg(`<h2 style="font-size:18px">Training abbrechen?</h2><p style="margin:8px 0">Die eingetragenen Sätze werden nicht gespeichert.</p><div class="row"><button class="ghost" data-dx>Weiter trainieren</button><button class="pri" id="sesNo">Training verwerfen</button></div>`,(box,close)=>{box.querySelector('#sesNo').onclick=()=>{SES=null;sesSave();wakeOff();clearInterval(restIv);close();renderKraft()}});return}
    if(ds.ses==='done'){const ex=SES.ex.map(x=>({n:x.n,sets:x.sets.filter(t=>num(t.r)>0).map(t=>({kg:num(t.kg)||0,r:num(t.r)}))})).filter(x=>x.sets.length);
      if(!ex.length)return toast('Noch kein Satz eingetragen');const pr=ex.filter(x=>{const b=bestEx(x.n);return b&&x.sets.some(t=>beats(t,b))}).map(x=>x.n);const w={p:'kraft',plan:SES.pid,name:SES.name,min:Math.max(1,Math.round((Date.now()-SES.start)/60000)),ex,t:new Date().toTimeString().slice(0,5)};
      const d=day(today());d.workouts=d.workouts||[];d.workouts.push(w);saveDay(today());SES=null;sesSave();wakeOff();clearInterval(restIv);renderKraft();renderHist();renderDyn();askKcal(today(),d.workouts.length-1,1);
      toast(pr.length?`Neuer Bestwert: ${pr.join(', ')}`:`Gespeichert: ${w.name}, ${kSets(w)} Sätze, ${fmt(kVol(w))} kg bewegt`);return}}
  if(PED){const di=b.closest('[data-d]'),d=di&&PED[+di.dataset.d];
    if('xadd' in ds){d.ex.push({n:'',s:3,r:'8–10'});renderPlanEd();return}
    if('xdel' in ds){d.ex.splice(+b.closest('[data-x]').dataset.x,1);renderPlanEd();return}
    if('pdel' in ds){if(PED.length<2)return toast('Mindestens ein Trainingstag');PED.splice(+di.dataset.d,1);renderPlanEd();return}
    if('padd' in ds){PED.push({id:'t'+Date.now().toString(36),name:'Tag '+(PED.length+1),ex:[{n:'',s:3,r:'8–10'}]});renderPlanEd();return}
    if('pdef' in ds){PED=mkPlan(DEFPLAN);renderPlanEd();return}
    if('psave' in ds){const P=PED.map(d=>({id:d.id,name:String(d.name||'').trim().slice(0,30)||'Training',ex:d.ex.map(x=>({n:String(x.n||'').trim().slice(0,50),s:Math.max(1,Math.min(10,+x.s||3)),r:String(x.r||'').trim().slice(0,12)||'8–10'})).filter(x=>x.n)})).filter(d=>d.ex.length);
      if(!P.length)return toast('Plan ist leer');S.profile.plan=P;saveProfile();PED=null;renderKraft();toast('Plan gespeichert')}}});
setInterval(()=>{if(SES&&tab==='training'){const m=$('.sesh .note');if(m)m.textContent=Math.max(0,Math.round((Date.now()-SES.start)/60000))+' min'}},30000);

/* ---------- Wochenabschluss (Sonntag bis Dienstag, oder jederzeit unter Statistik) ---------- */
function isoWeek(x){const d=new Date(x+'T12:00:00'),t=new Date(d);t.setDate(d.getDate()+3-(d.getDay()+6)%7);const y=new Date(t.getFullYear(),0,4);return t.getFullYear()+'-W'+String(1+Math.round(((t-y)/864e5-3+(y.getDay()+6)%7)/7)).padStart(2,'0')}
const kwNum=k=>+k.split('-W')[1];
function weekStats(mon){const D=[];for(let i=0;i<7;i++){const k=addD(mon,i);D.push({k,d:S.days[k]||{meals:[],workouts:[]}})}
  const L=D.filter(x=>(x.d.meals||[]).length),T=L.map(x=>({k:x.k,r:dayTot(x.d)})),n=T.length||1,g=T.length?Math.round(T.reduce((a,x)=>a+dGoal(x.k),0)/T.length):goal(),avg=T.reduce((a,x)=>a+x.r.tot,0)/n,prot=T.reduce((a,x)=>a+x.r.prot,0)/n;
  const all=T.reduce((a,x)=>a+x.r.tot,0),red=T.reduce((a,x)=>a+x.r.rot,0),redP=all?Math.round(red/all*100):0;
  const W=D.flatMap(x=>x.d.workouts||[]),kr=W.filter(w=>w.p==='kraft').length,wmin=W.reduce((a,w)=>a+(+w.min||0),0);
  const wv=a=>{const q=a.map(x=>num(x.d.weight)).filter(plW);return q.length?q.reduce((s,v)=>s+v,0)/q.length:null},prevD=[];for(let i=-7;i<0;i++){const k=addD(mon,i);prevD.push({d:S.days[k]||{}})}
  const w1=wv(D),w0=wv(prevD),best=[...T].sort((a,b)=>Math.abs(a.r.tot-g)-Math.abs(b.r.tot-g))[0];
  const reds={};for(const x of L)for(const m of x.d.meals)for(const it of m.items)if(amp(it.ampel)==='rot'){const k=it.name.trim().toLowerCase();reds[k]=reds[k]||{name:it.name,kcal:0};reds[k].kcal+=+it.kcal||0}
  const top=Object.values(reds).sort((a,b)=>b.kcal-a.kcal)[0];
  let fokus='Halten: Kalorien, Eiweiß und Training passen – genau so weiter.';
  if(L.length&&avg>g+100)fokus=`Ø ${fmt(avg-g)} kcal über Ziel. Fokus: jeden Tag unter ${fmt(g)} kcal bleiben${top?' – zuerst '+top.name+' ersetzen':''}.`;
  else if(L.length&&prot<pGoal()*.85)fokus=`Eiweiß nur Ø ${fmt(prot)} g. Fokus: jeden Tag ${fmt(pGoal())} g – Skyr, Topfen oder Huhn zu jeder Mahlzeit.`;
  else if(redP>30&&top)fokus=`${redP} % rote Kalorien. Fokus: ${top.name} durch eine grüne Alternative ersetzen.`;
  else if(W.length<3)fokus=`Nur ${W.length} Training${W.length===1?'':'s'}. Fokus: 3 Termine fix in den Kalender – ${nextPlan().name} als Erstes.`;
  return{days:L.length,avg,prot,redP,W:W.length,kr,wmin,w1,w0,best,fokus}}
function weekDue(){const t=today(),dw=new Date(t+'T12:00:00').getDay();const mon=dw===0?isoMon(t):(dw===1||dw===2)?addD(isoMon(t),-7):null;if(!mon)return null;
  const key=isoWeek(mon);if(S.profile.weekDone===key)return null;const n=[0,1,2,3,4,5,6].filter(i=>((S.days[addD(mon,i)]||{}).meals||[]).length).length;return n>=3?mon:null}
function renderWeek(){const c=$('#weekCard'),f=$('#focusLine');if(!c)return;const mon=date===today()?weekDue():null;
  c.hidden=!mon;if(mon)c.innerHTML=`<div class="kb"><div><small>Wochenabschluss</small><b>KW ${kwNum(isoWeek(mon))} ist ${new Date(today()+'T12:00:00').getDay()===0?'fast ':''}vorbei</b><small>Schnitt, Gewicht, Training und dein Fokus für nächste Woche.</small></div><button class="pri" data-week="${mon}">Ansehen</button></div>`;
  const wf=S.profile.weekFocus;f.hidden=!(wf&&wf.key===isoWeek(date)&&date===today());if(!f.hidden)f.innerHTML=`<b>Fokus diese Woche:</b> ${esc(wf.text)}`}
function openWeek(mon){const w=weekStats(mon),key=isoWeek(mon),g=goal(),row=(l,v,sub)=>`<div class="kpi"><b class="num">${v}</b><span>${l}${sub?'<br>'+sub:''}</span></div>`,nx=isoWeek(addD(mon,7));
  dlg(`<h2 style="font-size:19px">Wochenabschluss KW ${kwNum(key)}</h2><p class="note" style="margin:2px 0 12px">${esc(fmtD(mon))} – ${esc(fmtD(addD(mon,6)))} · ${w.days} von 7 Tagen erfasst</p>
   <div class="kpis wk">${row('Ø kcal',w.days?fmt(w.avg):'–','Ziel '+fmt(g))}${row('Ø Eiweiß',w.days?fmt(w.prot)+' g':'–','Ziel '+fmt(pGoal())+' g')}${row('Rot-Anteil',w.days?w.redP+' %':'–','')}${row('Training',w.W+'×',w.kr?w.kr+'× Kraft · '+w.wmin+' min':w.wmin+' min')}${row('Gewicht Ø',w.w1?kgf(w.w1)+' kg':'–',w.w1&&w.w0?((w.w1-w.w0)>0?'+':'')+kgf(w.w1-w.w0)+' kg zur Vorwoche':'')}${row('Bester Tag',w.best?esc(fmtD(w.best.k)):'–',w.best?fmt(w.best.r.tot)+' kcal':'')}</div>
   <p class="tip" style="margin:12px 0 0"><b>Fokus nächste Woche:</b> <span id="wkF">${esc(w.fokus)}</span></p>
   <div id="wkC" class="wkc"></div>
   <div class="row"><button class="ghost" data-wcoach${sample?'':' disabled'}>Mit Claude besprechen</button><span class="sp"></span><button class="pri" id="wkOk">Fokus übernehmen</button></div>`,(box,close)=>{
    let fokus=w.fokus;box.querySelector('#wkOk').onclick=()=>{S.profile.weekFocus={key:nx,text:fokus};S.profile.weekDone=key;saveProfile();close();renderWeek();toast('Fokus für KW '+kwNum(nx)+' gespeichert')};
    box.querySelector('[data-wcoach]').onclick=async e=>{const b=e.currentTarget,out=box.querySelector('#wkC');const c=await coach(b,out);if(!c||!out.isConnected)return;
      out.innerHTML=coachHTML(c,true);if(c.fokus){fokus=c.fokus;box.querySelector('#wkF').textContent=fokus}b.textContent='Nochmal fragen';out.scrollIntoView({block:'nearest',behavior:'smooth'})}})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-week]');if(b)openWeek(b.dataset.week)});

/* ---------- Schnell erfassen: Favoriten, Wie gestern, Text ohne Claude ---------- */
S.favs=[];
const isFav=id=>S.favs.some(f=>f.src===id);
const mealName=m=>(String(m.text||'').trim()||m.items.map(i=>i.name).join(', ')).slice(0,40);
const mealK=items=>items.reduce((a,i)=>a+(+i.kcal||0),0);
const cloneItems=items=>JSON.parse(JSON.stringify(items)).map(clean);
function toggleFav(id){const i=S.favs.findIndex(f=>f.src===id);if(i>=0){S.favs.splice(i,1);toast('Favorit entfernt')}else{const m=day(date).meals.find(x=>x.id===id);if(!m)return;
  S.favs.unshift({id:Date.now().toString(36),src:id,name:mealName(m),slot:m.slot,items:cloneItems(m.items)});S.favs=S.favs.slice(0,30);toast('Als Favorit gemerkt – oben bei „Mahlzeit eintragen“')}
  persist('favs',S.favs);renderMeals();renderQuick()}
function renderQuick(){const el=$('#quick');if(!el)return;const sl=selSlot(),ym=day(addD(date,-1)).meals.filter(m=>m.slot===sl),h=[];
  if(ym.length){const its=ym.flatMap(m=>m.items);h.push(`<button class="qc" data-q="y">↺ Wie gestern <small class="num">${fmt(mealK(its))} kcal</small></button>`)}
  const F=[...S.favs].sort((a,b)=>(b.slot===sl)-(a.slot===sl));
  for(const f of F)h.push(`<span class="qc fav"><button data-q="f:${esc(f.id)}">★ ${esc(f.name)} <small class="num">${fmt(mealK(f.items))} kcal</small></button><button class="qx" data-qx="${esc(f.id)}" aria-label="Favorit ${esc(f.name)} entfernen">×</button></span>`);
  el.innerHTML=h.join('');el.hidden=!h.length}
function quickPick(q){const sl=selSlot();if(q==='y'){const its=day(addD(date,-1)).meals.filter(m=>m.slot===sl).flatMap(m=>m.items);if(!its.length)return;pending={slot:sl,text:'Wie gestern',thumb:'',items:cloneItems(its),tipp:''}}
  else{const f=S.favs.find(x=>'f:'+x.id===q);if(!f)return;pending={slot:sl,text:f.name,thumb:'',items:cloneItems(f.items),tipp:''}}
  renderPending();const pe=$('#pending');if(pe.scrollIntoView)pe.scrollIntoView({behavior:'smooth',block:'nearest'})}
$('#quick').addEventListener('click',e=>{const x=e.target.closest('[data-qx]');if(x){const i=S.favs.findIndex(f=>f.id===x.dataset.qx);if(i<0)return;const [f]=S.favs.splice(i,1);persist('favs',S.favs);renderQuick();renderMeals();
    toast('Favorit entfernt',['Rückgängig',()=>{S.favs.splice(i,0,f);persist('favs',S.favs);renderQuick();renderMeals()}]);return}
  const b=e.target.closest('[data-q]');if(b)quickPick(b.dataset.q)});
$('#slots').addEventListener('change',renderQuick);
/* Text ohne Claude erkennen: „Skyr 200 g, 2 Eier, Apfel“ → Werte aus der Lebensmittel-Liste, Menge umgerechnet */
const QRE=/(\d+(?:[.,]\d+)?)\s*(kg|gramm|gr|g|ml|liter|l|stück|stk|x|scheiben|scheibe|portionen|portion|dosen|dose|tassen|tasse|eier)?(?![a-zäöüß])/i;
function baseQ(menge){const m=String(menge).match(/(\d+(?:[.,]\d+)?)\s*(g|ml|l)(?![a-zäöüß])/i);if(m)return{v:num(m[1])*(m[2].toLowerCase()==='l'?1000:1),mass:true};const c=String(menge).match(/(\d+(?:[.,]\d+)?)/);return{v:c?num(c[1]):1,mass:false}}
function findFood(q){const t=String(q).toLowerCase().replace(/[^a-zäöüß ]/g,' ').split(/\s+/).filter(w=>w.length>=3);if(!t.length)return null;let best=null,bs=-1e9;
  for(const f of foodList()){const n=f.name.toLowerCase();if(!t.every(w=>n.includes(w)||(w.length>4&&n.includes(w.replace(/(en|n|e|s)$/,'')))))continue;const sc=(f.n?1000+f.n:0)-n.length/10;if(sc>bs){bs=sc;best=f}}return best}
const MASS=/^(kg|gramm|gr|g|ml|liter|l)$/;
/* Faktor zwischen gespeicherter Portion (base) und neuer Menge, z.B. 50 g → 25 g = 0,5. null = nicht umrechenbar */
function qtyFactor(base,baseName,txt){const m=String(txt||'').match(QRE);if(!m)return null;let b=baseQ(base);if(!b.mass&&!/\d/.test(String(base||''))){const bn=baseQ(baseName);if(bn.mass||/\d/.test(String(baseName||'')))b=bn}
  const q=num(m[1]),u=(m[2]||'').toLowerCase(),mass=MASS.test(u),qv=/^(kg|liter|l)$/.test(u)?q*1000:q;let fac=null;
  if(mass&&b.mass)fac=qv/b.v;else if(!u&&b.mass&&q>=20)fac=q/b.v;else if(!mass)fac=b.mass?q:q/(b.v||1);
  return fac&&isFinite(fac)?Math.max(.05,Math.min(20,fac)):null}
const scaleItem=(f,fac,menge)=>{const sc=(v,d)=>v==null||v===''?null:d?Math.round(num(v)*fac*10)/10:Math.round(num(v)*fac);
  return{name:f.name,menge,kcal:sc(f.kcal),eiweiss:sc(f.eiweiss,1),kh:sc(f.kh,1),fett:sc(f.fett,1),ballast:sc(f.ballast,1),ampel:f.ampel,_base:{menge:f.menge,name:f.name,kcal:f.kcal,eiweiss:f.eiweiss,kh:f.kh,fett:f.fett,ballast:f.ballast}}};
function localParse(text){const parts=[],items=[],miss=[];
  for(const p of String(text).split(/\s*(?:,|;|\n|\+|\bund\b)\s*/i).map(x=>x.trim()).filter(Boolean)){const sub=p.split(/\s+mit\s+/i).map(x=>x.trim()).filter(Boolean);
    /* „mit“ nur trennen, wenn jeder Teil schon in der Liste steht – sonst bleibt „Poulet mit Reis“ ein Gericht */
    if(sub.length>1&&sub.every(x=>{const m=x.match(QRE);return findFood(m?x.replace(m[0],' '):x)}))parts.push(...sub);else parts.push(p)}
  for(const p of parts){const m=p.match(QRE),rest=m?p.replace(m[0],' ').replace(/\s+/g,' ').trim():p,f=findFood(rest)||findFood(p);
    if(!f){miss.push({name:(rest||p).slice(0,80),menge:m?m[0].trim():''});continue}
    const fac=m?qtyFactor(f.menge,f.name,m[0]):1;items.push(scaleItem(f,fac||1,m&&fac?m[0].trim():f.menge))}
  return{items,miss}}

/* ---------- Design: Graphit (Standard) oder Kräutergrün ---------- */
const lookNow=()=>document.documentElement.getAttribute('data-look')==='gruen'?'gruen':'graphit';
function fillLook(){for(const b of $$('#looks [data-look]'))b.setAttribute('aria-pressed',String(b.dataset.look===lookNow()))}
function setLook(l){if(l==='gruen')document.documentElement.setAttribute('data-look','gruen');else document.documentElement.removeAttribute('data-look');try{localStorage.setItem('teller-look',l)}catch(e){}
  const dark=matchMedia('(prefers-color-scheme: dark)').matches;for(const m of $$('meta[name=theme-color]'))m.setAttribute('content',l==='gruen'?(m.media.includes('dark')?'#14261e':'#1d5c47'):(m.media.includes('dark')?'#0C0C0E':'#F3F3F5'));
  fillLook();renderHeader()}
$('#looks').addEventListener('click',e=>{const b=e.target.closest('[data-look]');if(b)setLook(b.dataset.look)});
if(lookNow()==='gruen')setLook('gruen');fillLook();

/* ---------- allgemein ---------- */
let dynQ=false;function scheduleDyn(){if(dynQ)return;dynQ=true;requestAnimationFrame(()=>{dynQ=false;renderDyn()});setTimeout(()=>{if(dynQ){dynQ=false;renderDyn()}},300)}
function renderDyn(){{const p=S.profile;$('#setupHint').hidden=!!((p.weight||p.startW)&&p.height&&p.age)}for(const f of [renderQuick,renderWeek,renderHeader,renderNutri,renderIdeas,renderKToday,renderMeals,fillDay,renderPlCheck,renderBanners])safe(f);if(tab==='auswertung')safe(renderStats);if(tab==='training')safe(renderHist)}
function show(t){tab=t;$('#dayHead').hidden=t!=='heute';scrollTo(0,0);for(const b of $$('nav.tabs button'))b.setAttribute('aria-selected',String(b.dataset.tab===t));for(const s of $$('main>section'))s.hidden=s.id!=='t-'+t;
  if(t==='auswertung')renderStats();if(t==='training'){renderHist();renderKraft();figStart()}if(t==='essen'){renderFoods();renderMenu();renderHebel()}if(t==='profil'){fillProfile();fillData();$('#bkEnc').checked=SET.backupEncrypt!==false}}

$('#plCheck').addEventListener('click',e=>{const ok=e.target.closest('[data-plok]');if(ok){const a=plOk();a.push(ok.dataset.plok);try{localStorage.setItem('mein-teller-ok',JSON.stringify(a.slice(-200)))}catch(x){}renderPlCheck();return}
  const g=e.target.closest('[data-plgo]');if(!g)return;if(g.dataset.plgo==='p'){show('profil');refocus($('#pf-weight'));return}date=g.dataset.plgo;renderDyn();const el=$('#dWeight'),dt=el.closest('details');if(dt)dt.open=true;el.scrollIntoView({behavior:'smooth',block:'center'});refocus(el)});
$('nav.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)show(b.dataset.tab)});
$('#goProfil').onclick=()=>show('profil');
$('#entryX').onclick=closeSheet;$('#sheet').addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeSheet()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden&&$('#plaus').hidden)closeSheet()});
$('#slots').addEventListener('change',()=>{$('#entryTitle').textContent=(SLN[selSlot()]||'Mahlzeit')+' eintragen'});
$('#plusBtn').onclick=()=>{const i=$('#camIn');i.value='';i.click()};
$('#camIn').onchange=e=>{const f=[...e.target.files][0];e.target.value='';if(!f)return;if(tab!=='heute')show('heute');if(date!==today()){date=today();renderDyn()}
  renderSlots();openEntry(curSlot());photoFiles=[f];renderPrev();if(sample){analyze()}else{toast('Foto gespeichert – beschreib kurz, was es war, und tipp „Eintragen“');$('#desc').focus()}};
$('#prevD').onclick=()=>{date=addD(date,-1);renderDyn()};
$('#nextD').onclick=()=>{if(date<today()){date=addD(date,1);renderDyn()}};
$('#photo').onchange=e=>{const add=[...e.target.files];e.target.value='';if(!add.length)return;photoFiles=photoFiles.concat(add);if(photoFiles.length>4){photoFiles=photoFiles.slice(0,4);toast('Maximal 4 Fotos pro Mahlzeit')}renderPrev()};
$('#prev').addEventListener('click',e=>{const b=e.target.closest('[data-rmph]');if(!b)return;e.preventDefault();photoFiles.splice(+b.dataset.rmph,1);renderPrev()});
$('#analyze').onclick=analyze;
$('#manual').onclick=async()=>{const text=$('#desc').value.trim();const thumbs=await mkThumbs(),thumb=thumbs[0]||'';
  let items=[{name:text.slice(0,80),menge:'',kcal:0,eiweiss:0,ampel:'gelb'}];
  if(text){const r=localParse(text);items=r.items.concat(r.miss.map(x=>({name:x.name,menge:x.menge,kcal:'',eiweiss:'',kh:'',fett:'',ballast:'',ampel:'gelb',_auto:true})));
    if(r.items.length&&r.miss.length)toast('Neu: '+r.miss.map(x=>x.name).join(', ')+' – Werte eintragen'+(sample?' oder „Neu rechnen“':''));else if(r.items.length)toast('Aus deiner Liste übernommen')}
  pending={slot:selSlot(),text,thumb,thumbs,items,tipp:''};renderPending();const z=[...$$('#pending [data-f=kcal]')].find(x=>!+x.value)||$('#pending input');if(z)z.focus()};
$('#pending').addEventListener('input',e=>{if(pending&&pending.nach)return;if(pending&&e.target.dataset.p==='text'){pending.text=e.target.value;return}const r=e.target.closest('[data-i]');if(!r||!pending)return;const it=pending.items[+r.dataset.i],f=e.target.dataset.f;it[f]=e.target.value;
  if(f==='menge'&&it._base){const fac=qtyFactor(it._base.menge,it._base.name,e.target.value);if(fac){const n=scaleItem(it._base,fac,e.target.value);for(const k of ['kcal','eiweiss','kh','fett','ballast']){it[k]=n[k];const x=r.querySelector(`[data-f=${k}]`);if(x)x.value=n[k]==null?'':String(n[k]).replace('.',',')}}}
  if(f==='kcal')it._auto=!String(e.target.value).trim();else if(['eiweiss','kh','fett'].includes(f)&&(it._auto||!(+it.kcal))){it._auto=true;const k=Math.round((num(it.eiweiss)||0)*4+(num(it.kh)||0)*4+(num(it.fett)||0)*9);it.kcal=k||'';const kc=r.querySelector('[data-f=kcal]');if(kc)kc.value=k||''}
  pTot()});
$('#pending').addEventListener('change',e=>{if(pending&&pending.nach){const r=e.target.closest('[data-i]');if(!r)return;const it=pending.items[+r.dataset.i];if(e.target.dataset.f==='sel')it.sel=e.target.checked;else if(e.target.dataset.f==='f')it.f=+e.target.value;r.querySelector('.nk').textContent=fmt((+it.kcal||0)*(+it.f||1));pTot();return}if(pending&&e.target.dataset.p==='slot'){pending.slot=e.target.value;return}const r=e.target.closest('[data-i]');if(r&&pending)pending.items[+r.dataset.i][e.target.dataset.f]=e.target.value});
$('#pending').addEventListener('click',e=>{if(!pending)return;const rm=e.target.closest('[data-rm]'),a=e.target.closest('[data-act]');
  if(rm){pending.items.splice(+rm.dataset.rm,1);if(!pending.items.length)pending.items.push({name:'',menge:'',kcal:0,eiweiss:0,ampel:'gelb'});renderPending()}
  else if(a){const v=a.dataset.act;if(v==='add'){pending.items.push({name:'',menge:'',kcal:0,eiweiss:0,ampel:'gelb'});renderPending();$$('#pending [data-f=name]').pop().focus()}else if(v==='all'||v==='none'){pending.items.forEach(i=>i.sel=v==='all');renderPending()}else if(v==='fall'){pending.items.forEach(i=>{if(i.sel)i.f=+a.dataset.v});renderPending()}else if(v==='cancel'){closeSheet()}else if(v==='recalc')recalc();else if(v==='save')savePending().catch(err=>{console.error(err);toast('Speichern fehlgeschlagen: '+((err&&err.message)||err))})}});
let wLock=0,wDown=null,wDownT=0;const wBlock=ms=>{wLock=Math.max(wLock,Date.now()+ms)};for(const ev of['pointerdown','touchstart','click'])$('#pending').addEventListener(ev,()=>wBlock(900),{capture:true,passive:true});if(window.visualViewport)visualViewport.addEventListener('resize',()=>wBlock(600));$('.water').addEventListener('pointerdown',e=>{wDown=e.target.closest('[data-w]');wDownT=Date.now()});$('.water').addEventListener('click',async e=>{const b=e.target.closest('[data-w]');if(!b)return;if(e.detail!==0&&(Date.now()<wLock||wDown!==b||Date.now()-wDownT>1500)){e.preventDefault();e.stopPropagation();return}wDown=null;const dt=date,cur=+day(dt).water||0,nw=cur+(+b.dataset.w);if(nw>5000&&cur<=5000&&!(await plausAsk([`Damit wären es ${(nw/1000).toFixed(2).replace('.',',')} l Wasser an einem Tag – stimmt das?`])))return;const d=day(dt);if(dt!==date)return;d.water=Math.max(0,Math.min(6000,(+d.water||0)+(+b.dataset.w)));saveDay(date);renderWater()});
$('#meals').addEventListener('click',e=>{const tg=e.target.closest('[data-toggle]');if(tg){const k=tg.dataset.toggle;if(day(date).meals.some(m=>m.slot===k)){OPEN[k]=!OPEN[k];renderMeals()}else openEntry(k);return}
  const ad=e.target.closest('[data-addslot]');if(ad){openEntry(ad.dataset.addslot);return}const gt=e.target.closest('[data-goto]');if(gt){show(gt.dataset.goto);return}
  const fv=e.target.closest('[data-fav]');if(fv){toggleFav(fv.dataset.fav);return}const na=e.target.closest('[data-nach]');if(na){const m=day(date).meals.find(x=>x.id===na.dataset.nach);if(!m)return;pending={nach:true,date,slot:m.slot,text:'2. Portion',thumb:'',items:m.items.map(i=>({...JSON.parse(JSON.stringify(i)),sel:true,f:1})),tipp:''};renderPending();const pe=$('#pending');if(pe.scrollIntoView)pe.scrollIntoView({behavior:'smooth',block:'start'});return}const ed=e.target.closest('[data-edit]');if(ed){const m=day(date).meals.find(x=>x.id===ed.dataset.edit);if(!m)return;pending={editId:m.id,date,slot:m.slot,text:m.text||'',thumb:m.thumb||'',thumbs:mThumbs(m),items:JSON.parse(JSON.stringify(m.items)),tipp:m.tipp||'',abgleich:m.abgleich||''};renderPending();const pe=$('#pending');if(pe.scrollIntoView)pe.scrollIntoView({behavior:'smooth',block:'start'});return}const b=e.target.closest('[data-del]');if(!b)return;const d=day(date),i=d.meals.findIndex(m=>m.id===b.dataset.del);if(i<0)return;
  const [m]=d.meals.splice(i,1),dt=date;saveDay(dt);renderDyn();toast('Gelöscht',['Rückgängig',()=>{day(dt).meals.splice(i,0,m);saveDay(dt);renderDyn()}])});
for(const [id,f] of DF)$('#'+id).addEventListener('change',async e=>{const el=e.target,dt=tgtDate(f),vd=date,v=num(el.value),old=day(dt)[f];
  if(String(el.value).trim()&&v===null){toast('Bitte eine Zahl eintragen');return refocus(el,old)}
  const m=chkDay(f,v,dt);if(m.length&&!(await plausAsk(m)))return refocus(el,date===vd?old:undefined);
  const d=day(dt);d[f]=v;if(f==='weight'&&v&&dt===today()&&plW(v)){S.profile.weight=v;saveProfile()}saveDay(dt);if(date===vd){renderHeader();fillDay();renderPlCheck()}});
async function sleepChange(e){const vd=date,dt=addD(date,-1),H=$('#dSleepH'),M=$('#dSleepM'),hv=H.value.trim(),mv=M.value.trim(),old=day(dt).sleepH;
  if(!hv&&!mv){const d=day(dt);d.sleepH=null;saveDay(dt);fillDay();return}
  const h=num(hv||0),m=num(mv||0);if(h===null||m===null||h%1||m%1||m>59||h<0||m<0){toast('Schlaf als ganze Stunden und Minuten (0–59)');return refocus(e.target)}
  const v=h+m/60,ms=chkDay('sleepH',v,dt);if(ms.length&&!(await plausAsk(ms)))return refocus(e.target);const d=day(dt);d.sleepH=Math.round(v*100)/100;saveDay(dt);if(date===vd)fillDay()}
$('#dSleepH').addEventListener('change',sleepChange);$('#dSleepM').addEventListener('change',sleepChange);
$('#kprog').addEventListener('change',e=>{if(e.target.id==='kpSel'){kpSel=e.target.value;renderKProg()}});
$('#stats').addEventListener('click',e=>{const mn=e.target.closest('[data-mnav]');if(mn){const [y,m]=mMon.split('-').map(Number),d=new Date(y,m-1+(+mn.dataset.mnav),1);mMon=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');renderStats();return}
  const md=e.target.closest('[data-mday]');if(md){date=md.dataset.mday;show('heute');renderDyn();return}const b=e.target.closest('[data-wmode]');if(!b)return;wMode=b.dataset.wmode;renderStats()});
$('#t-auswertung .seg').addEventListener('click',e=>{const b=e.target.closest('[data-range]');if(!b)return;range=+b.dataset.range;for(const x of $$('[data-range]'))x.setAttribute('aria-pressed',String(x===b));renderStats()});
$('#coachBtn').onclick=coach;
$('#exSave').onclick=async()=>{const m=nz($('#exMin').value,300);if(!m)return toast('Minuten eintragen');
  const wm=chkWorkout($('#exMin').value,$('#exKcal').value);if(wm.length&&!(await plausAsk(wm)))return refocus(wm[0].includes('kcal')?$('#exKcal'):$('#exMin'));const d=day(today());d.workouts=d.workouts||[];
  d.workouts.push({p:'ext',name:$('#exName').value.trim().slice(0,40)||'Training',note:$('#exNote').value.trim().slice(0,60),min:m,kcal:nz($('#exKcal').value,3000)||null,t:new Date().toTimeString().slice(0,5)});
  saveDay(today());$('#exMin').value='';$('#exKcal').value='';$('#exNote').value='';renderDyn();renderHist();toast(`Training eingetragen: ${m} min`)};
$('#goProf').onclick=()=>show('profil');
$('#ideasBtn').onclick=ideas;
$('#nutri').addEventListener('click',e=>{if(e.target.closest('#fillN'))return fillNutri();const b=e.target.closest('[data-sug]');if(!b)return;const [sl,i]=b.dataset.sug.split(':'),x=SUG[sl][+i];if(!x)return;
  pending={slot:sl,text:'',thumb:'',items:[{name:x[0],menge:'',kcal:x[1],eiweiss:x[2],kh:x[3],fett:x[4],ballast:x[5],ampel:'gruen'}],tipp:''};renderPending();const pe=$('#pending');if(pe.scrollIntoView)pe.scrollIntoView({behavior:'smooth',block:'nearest'})});
$('#mFiles').onchange=e=>{mFiles=[...e.target.files].slice(0,6);$('#mCount').textContent=mFiles.length?mFiles.length+' Bild(er) gewählt':''};
$('#mGo').onclick=readMenu;
document.addEventListener('click',e=>{const b=e.target.closest('[data-dish]');if(!b)return;const pr=b.dataset.dish.split(':'),ti=+pr[0],i=+pr[1],k=pr[2]!=='g',t=menuDays()[ti],g0=t&&(t.gerichte||[])[i];if(!g0)return;const g=dish(g0);
  pending={slot:'mittag',text:g.name,thumb:'',items:[(()=>{const f=k&&g.kg?g.kk/g.kg:1,sc=v=>v==null?null:Math.round(v*f);return{name:g.name,menge:k?'kleine Portion':'große Portion',kcal:k?g.kk:g.kg,eiweiss:k?g.ek:g.eg,kh:sc(g.khg),fett:sc(g.fg),ballast:sc(g.bg),ampel:g.ampel}})()],tipp:i===+t.beste?cut(noDrink(t.tipp),500):''};if(tab!=='heute')show('heute');renderPending();const pe=$('#pending');if(pe.scrollIntoView)pe.scrollIntoView({behavior:'smooth',block:'nearest'})});

let fqT;$('#fq').addEventListener('input',()=>{clearTimeout(fqT);fqT=setTimeout(renderFoods,150)});$('#ff').addEventListener('change',renderFoods);
$('#foods').addEventListener('change',e=>{const sl=e.target.closest('[data-fkat]');if(!sl)return;const x=FL[+sl.dataset.fkat],o=x&&S.foods.mine[x.k];if(!o)return;o.kat=+sl.value;persist('foods',foodsDoc());renderFoods();toast(`${x.name} → ${KATS[o.kat]}`)});
$('#foods').addEventListener('click',e=>{if(e.target.closest('#fUnhide')){const keep=new Set(FOODS.map(x=>fKey(x[0])));S.foods.hide=S.foods.hide.filter(k=>!keep.has(k));persist('foods',foodsDoc());renderFoods();return toast('Standard-Einträge wieder sichtbar')}
  const dl=e.target.closest('[data-fdel]');if(dl){const x=FL[+dl.dataset.fdel];if(!x)return;const prevM=S.foods.mine[x.k],prevH=[...S.foods.hide];delete S.foods.mine[x.k];if(!S.foods.hide.includes(x.k))S.foods.hide.push(x.k);persist('foods',foodsDoc());renderFoods();
    return toast(`${x.name} ${x.n?'gelöscht':'ausgeblendet'}`,['Rückgängig',()=>{if(prevM)S.foods.mine[x.k]=prevM;S.foods.hide=prevH;persist('foods',foodsDoc());renderFoods()}])}
  const b=e.target.closest('[data-food]');if(!b)return;const x=FL[+b.dataset.food];if(!x)return;addFood(x)});
function addFood(x){
  if(!pending)pending={slot:selSlot(),text:'',thumb:'',items:[],tipp:''};pending.items=pending.items.filter(i=>i.name||+i.kcal);
  pending.items.push(scaleItem(x,1,x.menge));renderPending();toast(`${x.name} hinzugefügt (${pending.items.length} Positionen)`,['Zum Speichern',()=>{show('heute');$('#pending').scrollIntoView({behavior:'smooth'})}])}
/* ---------- Deine Hebel: aus den eigenen Daten statt allgemeiner Tipps ---------- */
function renderHebel(){const el=$('#hebel');if(!el)return;const agg={};let days=0;
  for(let i=0;i<14;i++){const d=S.days[addD(today(),-i)];if(!d||!(d.meals||[]).length)continue;days++;for(const m of d.meals)for(const it of m.items){const k=fKey(it.name);const a=agg[k]||(agg[k]={name:it.name,kcal:0,n:0,ampel:amp(it.ampel)});a.kcal+=+it.kcal||0;a.n++}}
  if(days<2){el.innerHTML='<h2>Deine Hebel</h2><p class="empty">Sobald du zwei, drei Tage einträgst, zeigt dir die App hier, was bei dir am meisten Kalorien bringt, was dich am günstigsten mit Eiweiß versorgt und was heute noch passt.</p>';return}
  const L=foodList().filter(x=>x.n>0),byK=Object.fromEntries(L.map(x=>[x.k,x])),btn=x=>x&&byK[x.k||fKey(x.name)]?`<button class="add" data-hfood="${esc(x.k||fKey(x.name))}" aria-label="${esc(x.name)} eintragen">+</button>`:'';
  const top=Object.values(agg).sort((a,b)=>b.kcal-a.kcal).slice(0,3);
  const prot=L.filter(x=>x.eiweiss>=8&&x.kcal>0).sort((a,b)=>b.eiweiss/b.kcal-a.eiweiss/a.kcal).slice(0,3);
  const r=dayTot(day(today())),restK=dGoal(today())-r.tot,restP=Math.max(0,pGoal()-r.prot);
  const fit=restK>80?L.filter(x=>x.kcal>0&&x.kcal<=restK&&amp(x.ampel)!=='rot').sort((a,b)=>(restP>15?b.eiweiss/b.kcal-a.eiweiss/a.kcal:b.n-a.n)).slice(0,3):[];
  const row=(x,sub,nb)=>`<div class="hrow"><div><b>${esc(x.name)}</b><small>${sub}</small></div>${nb?'':btn(x)}</div>`;
  el.innerHTML=`<h2>Deine Hebel <small class="note" style="font-weight:600">letzte 14 Tage</small></h2>
   <h3 class="hh">Größte Kalorienquellen</h3>${top.map(x=>row(x,`<i class="dot ${x.ampel}"></i>${fmt(x.kcal)} kcal in ${x.n}× · Ø ${fmt(x.kcal/days)} kcal pro Tag${x.ampel==='rot'?' – hier sparst du am meisten':''}`,1)).join('')}
   <h3 class="hh">Dein bestes Eiweiß pro Kalorie</h3>${prot.length?prot.map(x=>row(x,`${fmt(x.eiweiss)} g Eiweiß für ${fmt(x.kcal)} kcal · ${fmt(x.eiweiss/x.kcal*100)} g pro 100 kcal`)).join(''):'<p class="note" style="margin:0">Noch nichts mit viel Eiweiß in deiner Liste.</p>'}
   <h3 class="hh">Passt heute noch</h3>${restK<=80?'<p class="note" style="margin:0">Tagesziel erreicht.</p>':`<p class="note" style="margin:0 0 4px">Noch ${fmt(restK)} kcal und ${fmt(restP)} g Eiweiß offen.</p>`+(fit.length?fit.map(x=>row(x,`${fmt(x.kcal)} kcal · ${fmt(x.eiweiss)} g Eiweiß`)).join(''):'<p class="note" style="margin:0">Nichts aus deiner Liste passt mehr rein.</p>')}`}
$('#hebel').addEventListener('click',e=>{const b=e.target.closest('[data-hfood]');if(!b)return;const x=foodList().find(f=>f.k===b.dataset.hfood);if(x)addFood(x)});
$('#programs').addEventListener('click',e=>{const b=e.target.closest('[data-prog]');if(b)startProg(b.dataset.prog)});
$('#timer').addEventListener('click',e=>{const b=e.target.closest('[data-tm]');if(!b||!TM)return;const v=b.dataset.tm;
  if(v==='stop')stopProg();else if(v==='skip')nextStep();else if(TM.left===null){TM.left=TM.end-Date.now();b.textContent='Weiter'}else{TM.end=Date.now()+TM.left;TM.left=null;b.textContent='Pause'}});
for(const f of PF)$('#pf-'+f).addEventListener('input',()=>{const v=$('#pf-'+f).value;S.profile[f]=f==='sex'||f==='startD'?(v||null):num(v);showGoal()});
$('#pf-sex').addEventListener('change',e=>{S.profile.sex=e.target.value;showGoal()});
$('#pf-act').addEventListener('change',e=>{S.profile.act=num(e.target.value);showGoal()});
$('#pf-deficit').addEventListener('change',e=>{S.profile.deficit=num(e.target.value);showGoal()});
// iOS zeigt :active nur, wenn es einen touchstart-Empfänger gibt
// Blatt mit dem Finger nach unten wischen: folgt 1:1, Schwung entscheidet über Schließen
(()=>{const box=$('.sheetbox'),bg=$('.sheetbg'),rub=(o,d)=>o*d*.55/(d+.55*o);let y0=0,x0=0,dy=0,cand=false,drag=false,hist=[];
  box.addEventListener('touchstart',e=>{cand=false;if(e.touches.length!==1||box.scrollTop>0||e.target.closest('input,textarea,select'))return;cand=true;drag=false;dy=0;y0=e.touches[0].clientY;x0=e.touches[0].clientX;hist=[[performance.now(),y0]]},{passive:true});
  box.addEventListener('touchmove',e=>{if(!cand)return;const y=e.touches[0].clientY,x=e.touches[0].clientX;
    if(!drag){const d=y-y0;if(Math.abs(x-x0)>10&&Math.abs(x-x0)>Math.abs(d)){cand=false;return}if(d<-10){cand=false;return}if(d<10||box.scrollTop>0)return;drag=true;y0=y;box.style.transition='none';bg.style.transition='none'}
    e.preventDefault();dy=y-y0;const H=box.offsetHeight;box.style.transform=`translateY(${dy<0?-rub(-dy,H):dy}px)`;bg.style.opacity=String(Math.max(0,1-Math.max(0,dy)/H));hist.push([performance.now(),y]);if(hist.length>6)hist.shift()},{passive:false});
  const end=()=>{if(!cand)return;cand=false;if(!drag)return;drag=false;const [t1,y1]=hist[0],[t2,y2]=hist[hist.length-1],v=t2>t1?(y2-y1)/(t2-t1)*1000:0,H=box.offsetHeight;
    const proj=dy+v/1000*.998/(1-.998),shut=proj>H*.45||v>900,dist=shut?H-dy:dy,dur=Math.max(.15,Math.min(.35,Math.abs(v)>60?dist/Math.abs(v):.3));
    box.style.transition=`transform ${dur}s cubic-bezier(.2,.8,.2,1)`;bg.style.transition=`opacity ${dur}s`;
    if(shut){box.style.transform='translateY(100%)';bg.style.opacity='0';setTimeout(()=>{box.style.cssText='';bg.style.cssText='';closeSheet(true)},dur*1000)}
    else{box.style.transform='';bg.style.opacity='';setTimeout(()=>{box.style.transition='';bg.style.transition=''},dur*1000)}};
  box.addEventListener('touchend',end);box.addEventListener('touchcancel',end)})();
document.addEventListener('touchstart',()=>{},{passive:true});
{const nf=$('#nutriF');try{nf.open=localStorage.getItem('teller-nutri')==='1'}catch(e){}nf.addEventListener('toggle',()=>{try{localStorage.setItem('teller-nutri',nf.open?'1':'0')}catch(e){}})}
$('#whist').addEventListener('click',e=>{const b=e.target.closest('[data-wkcal]');if(!b)return;const [k,i]=b.dataset.wkcal.split('|');askKcal(k,+i)});
$('#pf-burn').addEventListener('change',e=>{S.profile.burn=num(e.target.value)??50;saveProfile();renderDyn()});
$('#pfSave').onclick=async()=>{const pm=chkProfile(S.profile);if(pm.length&&!(await plausAsk(pm))){const bad=['height','target','age','manual','weight'].find(f=>pm.some(t=>t.toLowerCase().includes({height:'größe',weight:'gewicht',target:'zielgewicht',age:'alter',manual:'kcal-ziel'}[f])));return refocus($('#pf-'+(bad||'weight')))}S.profile.gf=$('#pf-gf').checked;S.profile.info=$('#pf-info').value.slice(0,600);saveProfile();renderDyn();toast('Ziel gespeichert: '+fmt(goal())+' kcal')};
$('#bkBtn').onclick=backup;
$('#bkFile').onchange=e=>{const f=e.target.files[0];if(f)restore(f);e.target.value=''};
$('#exportBtn').onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(S,null,1));toast('Daten in die Zwischenablage kopiert')}catch(e){toast('Kopieren nicht möglich')}};

document.addEventListener('visibilitychange',figStart);
renderSlots();renderPrograms();fillProfile();updateAI();renderDyn();setSync('Lade …');
$('#ai-save').onclick=saveAI;$('#ai-body').addEventListener('change',e=>{SET.sendBody=e.target.checked;saveSET();toast(e.target.checked?'Körperdaten gehen an Claude mit':'Alter, Größe und Gewicht bleiben am iPhone')});$('#ai-del').onclick=delAI;$('#ai-key').addEventListener('focus',e=>{if(e.target.value.startsWith('••'))e.target.value=''});
(async()=>{try{await loadAll()}catch(e){toast('Gespeicherte Daten konnten nicht geladen werden.')}
  if(S.profile.startW==null){const k=Object.keys(S.days).sort().find(k=>plW(num(S.days[k].weight)));const w=k?num(S.days[k].weight):num(S.profile.weight);if(plW(w)){S.profile.startW=w;S.profile.startD=k||today();saveProfile()}}
  dayOpenFor=null;sample=mkSample();canImg=!!sample;fillProfile();fillAI();fillData();$('#bkEnc').checked=SET.backupEncrypt!==false;setTimeout(()=>checkUpdate(),3000);updateAI();renderDyn();setSync('Auf diesem iPhone');if(tab!=='heute')show(tab);
  if((S.foods.bf||0)<2)backfillFoods();
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})})();
}
