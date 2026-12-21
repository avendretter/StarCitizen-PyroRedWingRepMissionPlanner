(()=>{
const ships={"100i": 2, "125a": 2, "135c": 6, "300i": 8, "315p": 12, "325a": 4, "350r": 4, "400i": 42, "600i": 44, "600i 2951 BIS": 44, "600i Executive Edition": 44, "600i Touring": 20, "890 Jump": 388, "A2 Hercules Starlifter": 216, "A2 Hercules Starlifter Wikelo War Special": 216, "Apollo Medivac": 32, "Apollo Triage": 32, "Apollo Triage Wikelo Sneak Special": 32, "Asgard": 180, "Asgard Wikelo War Special": 180, "Aurora Mk I CL": 6, "Aurora Mk I ES": 3, "Aurora Mk I LN": 3, "Aurora Mk I LX": 3, "Aurora Mk I MR": 3, "Aurora Mk I SE": 6, "Aurora Mk II": 2, "Avenger Titan": 8, "Avenger Titan Renegade": 8, "C1 Spirit": 64, "C1 Spirit Wikelo Special": 64, "C2 Hercules Starlifter": 696, "C8 Pisces": 4, "C8X Pisces Expedition": 4, "CSV-SM": 4, "Carrack": 456, "Carrack Expedition": 456, "Caterpillar": 576, "Caterpillar Pirate": 576, "Clipper": 12, "Clipper Wikelo War Special": 12, "Constellation Mk IV Andromeda": 96, "Constellation Mk IV Aquila": 96, "Constellation Mk IV Phoenix": 80, "Constellation Mk IV Taurus": 174, "Constellation Mk IV Taurus Wikelo War Special": 174, "Constellation Mk V Centaurus": 240, "Corsair": 72, "Corsair PYAM Exec": 72, "Cutlass Black": 46, "Cutlass Black PYAM Exec": 46, "Cutlass Blue": 12, "Cutlass Red": 12, "Cutter": 4, "Cutter Rambler": 2, "Cutter Scout": 2, "Cyclone": 1, "F7C Hornet Mk II": 2, "Galaxy": 64, "Golem OX": 64, "Hammerhead": 64, "Hermes": 288, "Hyun": 32, "Idris-M": 1326, "Idris-P": 1374, "Idris-P Wikelo War Special": 1374, "Intrepid": 8, "Intrepid Wikelo Work Special": 8, "Ironclad": 2200, "Ironclad Assault": 1440, "Liberator": 400, "M2 Hercules Starlifter": 522, "M80": 2, "MISC Fortune": 16, "MISC Fortune Wikelo Special": 16, "MISC Freelancer": 66, "MISC Freelancer DUR": 36, "MISC Freelancer MAX": 120, "MISC Freelancer MIS": 36, "MISC Hull A": 64, "MISC Hull B": 512, "MISC Hull C": 4608, "MISC Reliant Kore": 6, "MISC Reliant Tana": 1, "MISC Starfarer": 291, "MISC Starfarer Gemini": 291, "MISC Starlancer MAX": 224, "MISC Starlancer MAX Wikelo Work Special": 224, "MISC Starlancer TAC": 96, "MISC Starlancer TAC Wikelo War Special": 96, "MOLE": 32, "MOLE Alliance": 32, "MOTH": 224, "MPUV Cargo": 2, "MPUV Tractor": 16, "Mercury Star Runner": 114, "Mule": 1, "Mustang Alpha": 4, "Mustang CitizenCon 2948 Edition": 4, "Nomad": 24, "Paladin": 4, "Perseus": 96, "Polaris": 576, "Prowler Utility": 32, "Prowler Utility Wikelo Work Special": 32, "RAFT": 192, "RAFT Wikelo Work Special": 192, "Railen": 640, "Reclaimer": 420, "Reclaimer 2949 Best In Show Edition": 420, "Redeemer": 2, "SRV": 12, "Salvation": 6, "Shiv": 32, "Syulen": 6, "Syulen PYAM Exec": 6, "Tiburon": 64, "Tyilui": 96, "UTV": 1, "Valkyrie": 90, "Vulture": 12, "Zeus Mk II CL": 128, "Zeus Mk II ES": 32, "Zeus Mk II ES Wikelo Work Special": 32, "Galaxy Cargo": 720, "Galaxy Medical": 68}, names=["Ruin Station","Megumi Refuelling","Stanton Gateway","Orbituary","Starlight","Checkmate","Patch City","Rod’s Fuel & Supplies","Endgame","Gaslight","Nyx Gateway","Dudley & Daughters","Rat’s Nest","The Golden Riviera","Last Landings","Seer’s Canyon","Fallow Field"], docks=[0,1,2,3,5,9,10], sizes=[32,24,16,8,4,2,1]
const boxes=(n,m)=>sizes.map(k=>{if(k>m)return 0;let a=Math.floor(n/k);n%=k;return a})
const sum=a=>a.reduce((x,y)=>x+y,0), init=()=>({ship:'MISC Hull B',cap:512,pos:0,dir:0,jobs:[],next:1})
function onboard(jobs){
return jobs.flatMap(j=>{let picked=j.rows.filter(r=>r.status===1)
return j.total&&j.rows.some(r=>!r.n)?(picked.length?[{id:j.id,b:picked[0].b,n:j.total,total:j.total}]:[]):picked.map(r=>({...r,id:j.id,max:j.max}))})}
const used=jobs=>sum(onboard(jobs).map(r=>r.n))
function plan(s,d){
 let jobs=structuredClone(s.jobs),load=used(jobs),peak=load,stops=[],distance=0
 let cursor=s.pos<13?s.pos:0
 for(;;){
 const pending=jobs.flatMap(j=>j.rows).filter(r=>r.status<2)
 if(!pending.length)break
 const pickups=[...new Set(pending.filter(r=>!r.status&&r.a!==r.b).map(r=>r.a))]
 const blocked=new Set(pending.filter(r=>!r.status&&r.a!==r.b).map(r=>r.b))
 const candidates=[...new Set([...pickups,...pending.map(r=>r.b)])].filter(p=>!blocked.has(p))
 // A dependency cycle needs a pickup-only visit before any delivery.
 const available=candidates.length?candidates:pickups
 const cost=p=>p>=13?(p===s.pos&&!stops.length?0:13):(13+(p-cursor)*d)%13
 const p=available.sort((a,b)=>cost(a)-cost(b))[0]
 distance+=cost(p)
 if(p<13)cursor=p
 const deliver=!blocked.has(p)
 let out=[],take=[],local=[]
 for(let j of jobs){
 let item=r=>({...r,id:j.id,max:j.max,total:j.total})
 if(j.total){
 let hub=j.rows[0].b
 if(p!==hub){
 for(let r of j.rows)if(!r.status&&r.a===p){take.push(item(r));r.status=1}
 }else if(deliver&&j.rows.every(r=>r.status||r.a===hub)&&j.rows.some(r=>r.status<2)){
 if(j.rows.some(r=>r.a===hub))local.push(j.id)
 out.push({...item(j.rows[0]),n:j.total,here:sum(j.rows.filter(r=>r.a===p).map(r=>r.n))})
 j.rows.forEach(r=>r.status=2)
 }
 }else for(let r of j.rows){
 if(deliver&&r.b===p&&(r.status===1||(!r.status&&r.a===p))){if(!r.status)local.push(j.id);out.push(item(r));r.status=2}
 else if(!r.status&&r.a===p&&r.b!==p){take.push(item(r));r.status=1}
 }
 }
 if(!out.length&&!take.length)throw Error("No eligible stop")
 load=used(jobs);peak=Math.max(peak,load,...out.filter(r=>r.total).map(r=>r.total))
 stops.push({p,out,take,local,load,after:structuredClone(jobs)})
 }
 return {stops,peak,distance,d}
}
const css=`
:host{display:block;color-scheme:dark;--a:#60e6db;--l:#273846;--m:#99afbf;--o:#ffb575;font:14px/1.45 system-ui,sans-serif;color:#edf6fb;container-type:inline-size}
*{box-sizing:border-box}main,dialog{background:#0b121d;color:inherit}main{max-width:1310px;margin:auto;padding:22px;border:1px solid var(--l);border-radius:18px}
header,.flex,.bar,nav,footer{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.bar,footer{justify-content:space-between}.grow{flex:1}
h1,h2,h3,p{margin:0}h1{font-size:21px;letter-spacing:-.7px}h2{font-size:18px}h3{font-size:16px}
small,.mono,footer{font:11px/1.6 monospace;letter-spacing:1px;color:var(--m);text-transform:uppercase}
b,.teal{color:var(--a)}.orange{color:var(--o)}.muted,p{color:var(--m)}
button,select,input,.file{font:inherit;color:inherit;background:#162331;border:1px solid #304354;padding:10px 13px;border-radius:8px;max-width:100%;min-width:0}
button,.file,select{cursor:pointer}button,.file{font-weight:600}button:hover,.file:hover,select:hover{border-color:var(--a);filter:brightness(1.15)}
.primary{background:var(--a);color:#082024;border:0;padding:12px 17px}.plain{background:none;border-color:transparent;padding:6px;color:var(--m)}
.stats{display:grid;grid-template-columns:2fr repeat(3,1fr);margin:22px 0;gap:1px;background:var(--l);border:1px solid var(--l);border-radius:12px;overflow:hidden}
.stats>div{background:#111c29;padding:15px 20px}.num{font-size:25px;font-weight:650;font-variant-numeric:tabular-nums}.num span{font-size:14px;color:var(--m);font-weight:400}
progress{display:block;width:100%;height:5px;border:none;margin-top:8px;background:#293946;border-radius:5px;overflow:hidden}progress::-webkit-progress-bar{background:#293946}progress::-webkit-progress-value{background:var(--a)}progress::-moz-progress-bar{background:var(--a)}
.layout{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(312px,1fr);gap:16px}
section,article{background:#101a27;border:1px solid var(--l);border-radius:12px;overflow:hidden;min-width:0}
.map{background:radial-gradient(ellipse at 45% 45%,#132e42,#09121f 70%);display:flex;flex-direction:column;justify-content:space-between}
.pad{padding:16px}.map [data-act=replan]{color:var(--a);font-size:13px;padding:7px 10px}.map .controls{gap:6px;max-width:100%}#replanned:not(:empty){padding:0 16px 10px;color:var(--a);font-size:13px}.map select{font-size:13px;padding:7px}.map svg{width:100%;display:block}
.legend{justify-content:center;gap:16px;color:#b1c2d0;font-size:12px}
nav{gap:0;border-bottom:1px solid var(--l)}nav button{flex:1;border:0;background:none;color:var(--m);border-radius:0;padding:16px 3px}
nav .on{color:var(--a);box-shadow:inset 0 -2px var(--a)}
.scroll{max-height:550px;overflow:auto;scrollbar-width:thin}
article{margin:12px;padding:14px;background:#142332}article.active{background:linear-gradient(130deg,#13343e,#11232f);border-color:#327270}
.row{padding:12px 0;border-bottom:1px solid var(--l)}.row:last-child{border:none}.wide{width:100%;margin-top:12px}
.stop{display:flex;text-align:left;width:100%;align-items:center;gap:12px;padding:13px;background:none;border:0;border-bottom:1px solid var(--l);border-radius:0}
.badge{font:12px monospace;border:1px solid #395363;border-radius:50%;padding:7px;color:var(--m)}
footer{margin-top:16px;letter-spacing:.5px}footer button{font:13px system-ui}
dialog{width:min(490px,96%);border:1px solid #385366;border-radius:15px;padding:20px;max-height:92dvh}dialog::backdrop{background:#020811bf;backdrop-filter:blur(4px)}
[hidden]{display:none!important}label{display:block;margin:14px 0 6px;color:#b6c8d6}label input,label select,textarea{width:100%;margin-top:5px}textarea{background:#111e2c;color:white}
.line{display:grid;grid-template-columns:1fr 90px 30px;gap:6px;margin:6px 0}.line>*{width:100%;padding:8px}.alert{background:#36271f;color:#ffd2a5;padding:11px;border-radius:8px;margin:10px 0}
details{margin-top:12px}summary{cursor:pointer}a{color:var(--a)}.point{cursor:pointer}.point:hover text{fill:white;text-decoration:underline}
@container(max-width:850px){.layout{grid-template-columns:1fr}.stats{grid-template-columns:1.5fr 1fr}.scroll{max-height:none}main{padding:12px}.stats>div{padding:10px}.map svg{max-height:500px}}
@container(max-width:540px){header .primary{flex:1}header .grow{min-width:70%}.pad{padding:10px}.num{font-size:21px}.map svg text.station{font-size:16px}.legend{gap:7px;font-size:11px}.stats{margin:12px 0}main{padding:7px}.map .bar{gap:6px}.map select{max-width:56%}}
`
const logo='<svg width="43" height="46" viewBox="0 0 48 52" aria-hidden="true"><path fill="#60e6db" d="M24 1L30 32 24 48 18 32Z"/><path fill="#edf6fb" d="M20 2L13 28H4L12 14 10 23H12L15 7ZM28 2L35 28H44L36 14 38 23H36L33 7ZM1 31H15L18 37H11L18 51ZM47 31H33L30 37H37L30 51Z"/></svg>'
function map(s,t){
let pts=names.slice(0,13).map((_,i)=>[360+220*Math.sin(i*2*Math.PI/13),221-170*Math.cos(i*2*Math.PI/13)])
let seed=34,rnd=()=> (seed=seed*16807%2147483647)/2147483647
return `<svg viewBox="0 0 720 445" role="group" aria-label="Pyro Roundabout">
<defs><radialGradient id="sun" cx=".2" cy=".2"><stop stop-color="#ffe4ab"/><stop offset=".45" stop-color="#da7444"/><stop offset=".76" stop-color="#652f2a"/><stop offset="1" stop-color="#191a25"/></radialGradient>
<radialGradient id="halo"><stop stop-color="#f38549" stop-opacity=".45"/><stop offset="1" stop-color="#f38549" stop-opacity="0"/></radialGradient>
<filter id="dust"><feTurbulence baseFrequency=".05 .14" numOctaves="4" seed="3"/><feColorMatrix type="saturate" values="0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
${Array.from({length:400},()=>`<circle cx="${rnd()*720}" cy="${rnd()*445}" r="${rnd()*1.1}" fill="#bdeaff" opacity="${rnd()*.7}"/>`).join('')}
<g fill="none" stroke="#304758" opacity=".65" transform="rotate(-16 360 207)"><ellipse cx="360" cy="207" rx="340" ry="118"/><ellipse cx="360" cy="207" rx="175" ry="82" stroke-dasharray="3 6"/><ellipse cx="360" cy="207" rx="152" ry="75"/></g>
<circle cx="360" cy="204" r="118" fill="url(#halo)"/><circle cx="360" cy="204" r="56" fill="url(#sun)"/><circle cx="360" cy="204" r="56" filter="url(#dust)" opacity=".42" style="mix-blend-mode:overlay"/>
<text x="360" y="296" fill="#ecb48d" text-anchor="middle" font-size="15" letter-spacing="6">PYRO</text>
${pts.map(([x,y],i)=>{let [u,v]=pts[(i+t.d+13)%13],on=!t.stops.some(x=>x.p>=13)&&s.pos<13&&(13+(i-s.pos)*t.d)%13<t.distance,c=on?'#5adacf':'#496475';return `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="2" ${on?'':'stroke-dasharray="4 5"'}/><path d="M-4 -4L3 0 -4 4" transform="translate(${(x+u)/2} ${(y+v)/2}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})" fill="none" stroke="${c}" stroke-width="2"/>`}).join('')}
${pts.map(([x,y],i)=>{let k=t.stops.findIndex(a=>a.p===i),c=k===0?'#ffb575':k>0?'#60e6db':'#9bb2c4',side=i>6?-1:1,words=names[i].split(/ (?=Refuelling|Gateway|&)/)
return `<g class="point" data-site="${i}" tabindex="0" role="button" transform="translate(${x} ${y})">${s.pos===i?'<circle r="22" stroke="white" fill="none" stroke-dasharray="3 3"/>':''}<circle r="${k<0?7:15}" stroke="${c}" stroke-width="2" fill="${k<0?'#102230':c}"/>${docks.includes(i)?'<circle cy="-12" cx="12" r="5" fill="#9bec90" stroke="#0b1821"/>':''}${k>=0?`<text text-anchor="middle" y="5" font-weight="800" fill="#081826">${k+1}</text>`:''}
<text class="station" text-anchor="${i===0||i===6||i===7?'middle':side<0?'end':'start'}" fill="${c}" font-weight="600" font-size="15" stroke="#091421" stroke-width="4" paint-order="stroke">${words.map((w,j)=>`<tspan x="${!i?0:i===6||i===7?side*43:side*21}" y="${(!i?-27:i===6||i===7?31:4)+j*19}">${w}</tspan>`).join('')}</text></g>`}).join('')}</svg>`
}
const btn=(a,t,c='')=>`<button type="button" class="${c}" data-act="${a}">${t}</button>`,opts=p=>names.map((n,i)=>`<option value="${i}" ${p===i?'selected':''}>${n}</option>`).join('')
const dock=p=>p>=13?"Off route":docks.includes(p)?'External loading dock':'No external loading dock'
const valid=s=>{let int=Number.isSafeInteger,site=x=>int(x)&&!!names[x];return site(s.pos)&&[-1,0,1].includes(s.dir)&&Object.hasOwn(ships,s.ship)&&int(s.cap)&&s.cap>0&&int(s.next)&&Array.isArray(s.jobs)&&new Set(s.jobs.map(j=>j.id)).size===s.jobs.length&&s.jobs.every(j=>int(j.id)&&j.id>0&&j.id<s.next&&[4,8,32].includes(j.max)&&typeof j.multi==='boolean'&&Array.isArray(j.rows)&&j.rows.length&&(!j.total||(sum(j.rows.map(r=>r.n||1))<=j.total&&(j.rows.some(r=>!r.n)||sum(j.rows.map(r=>r.n))===j.total)))&&j.rows.every(r=>site(r.a)&&site(r.b)&&(j.total?j.multi&&int(j.total)&&j.total>0&&j.total<=99999&&r.n>=0:j.multi||r.a!==r.b)&&r[j.multi?'b':'a']===j.rows[0][j.multi?'b':'a']&&int(r.n)&&(j.total||r.n>0)&&r.n<=99999&&[0,1,2].includes(r.status)))}
class Cargo extends HTMLElement{
connectedCallback(){
if(this.shadowRoot)return
let root=this.attachShadow({mode:'open'}),key='fc.pyro.v1.'+(this.getAttribute('storage-key')||'default'),s=init(),tab=0,t,undo,mem=false
try{let v=JSON.parse(localStorage.getItem(key));if(v&&valid(v))s=v}catch{mem=true}
root.innerHTML='<style>'+css+'</style><main lang="en"></main><dialog lang="en"></dialog>'
const $=q=>root.querySelector(q),dlg=$('dialog'),show=(title,body)=>{dlg.innerHTML=`<div class="bar"><h2>${title}</h2>${btn('close','✕','plain')}</div>`+body;dlg.showModal()}
dlg.onclose=()=>{dlg.onpaste=null};const save=fn=>{undo=structuredClone(s);fn();try{localStorage.setItem(key,JSON.stringify(s));mem=false}catch{mem=true}dlg.close();render()}
const info=(a,i)=>`<small>Stop ${i+1} · ${dock(a.p)}</small><h2>${names[a.p]}</h2>`+[a.out,a.take].map((rs,k)=>rs.map(r=>r.total?`<div class="row"><b>#${r.id} · ${k?'↑ Pick up'+(r.n?' '+r.n+' SCU':''):'↓ Deliver '+r.total+' SCU'}</b><p>${k?'To '+names[r.b]+' · '+r.total+' SCU total':a.local.includes(r.id)?'Collect '+(r.here?r.here+' SCU':'the local cargo')+' here first, then deliver the full shipment.':'Deliver the full shipment'}</p></div>`:`<div class="row"><div class="bar"><strong class="${k?'teal':'orange'}">${k?'↑ Load':'↓ Unload'} · ${r.n} SCU</strong><small>#${r.id}</small></div><p>${r.a===r.b?'Collect here before delivery':k?'To '+names[r.b]:'From '+names[r.a]}</p>${boxes(r.n,r.max).map((v,j)=>v?v+' × '+sizes[j]:'').filter(Boolean).join(' · ')} SCU</div>`).join('')).join('')+`<p>Used or reserved after this stop · ${a.load} SCU</p>`
function render(){
let a=plan(s,1),b=plan(s,-1)
t=s.dir===1?a:s.dir===-1?b:[a,b].sort((x,y)=>Math.max(0,x.peak-s.cap)-Math.max(0,y.peak-s.cap)||x.stops.length-y.stops.length||x.distance-y.distance||x.peak-y.peak)[0]
let rows=s.jobs.flatMap(j=>j.rows.map(r=>({...r,max:j.max,id:j.id}))),on=onboard(s.jobs),load=sum(on.map(r=>r.n)),next=t.stops[0],over=t.stops.find(x=>x.load>s.cap||x.out.some(r=>r.total>s.cap)),count=s.jobs.filter(j=>j.rows.some(r=>r.status<2)).length
$('main').innerHTML=`<header>${logo}<div class="grow"><small class="teal">Frontier Consolidated</small><h1>Cargo Tracker</h1></div>${btn('settings',s.ship+' ⌄')}${btn('job','＋ Add contract','primary')}</header>
<div class="stats"><div><small>${on.some(r=>r.total)?'Used and reserved':'Cargo hold'}</small><div class="num">${load} <span>/ ${s.cap} SCU</span></div><progress max="${s.cap}" value="${load}"></progress></div><div><small>Peak load</small><div class="num ${t.peak>s.cap?'orange':'teal'}">${t.peak} <span>SCU</span></div></div><div><small>Active contracts</small><div class="num">${count}</div></div><div><small>Stops left</small><div class="num">${t.stops.length}</div></div></div>
${t.peak>s.cap?`<div class="alert">⚠ Up to ${t.peak-s.cap} SCU over capacity · ${load>s.cap?'Already over capacity':'First over capacity at '+names[over.p]}. A single drop-off may require a larger ship. Check the load before departure.</div>`:''}
<div class="layout"><section class="map"><div class="bar pad"><h3>Roundabout</h3><div class="flex controls"><button type="button" data-act="replan" title="Switch to Auto and compare both directions from your current location">↻ Replan route</button><select id="dir" aria-label="Direction">${['Auto '+(t.d===1?'↻':'↺'),'↻ Clockwise','↺ Counterclockwise'].map((n,i)=>`<option value="${[0,1,-1][i]}" ${s.dir===[0,1,-1][i]?'selected':''}>${n}</option>`).join('')}</select></div></div><div role="status" id="replanned"></div>
${map(s,t)}
${t.stops.some(x=>x.p>=13)?'<p class="pad">Off-route stops appear in the list in contract order. The map shows the station loop only.</p>':''}
<div class="flex pad legend"><span>◌ Current location</span><span class="orange">● Next stop</span><span style="color:#9bec90">● External loading dock</span></div></section>
<section><nav>${['Route','Contracts','Cargo'].map((n,i)=>btn('tab'+i,n,tab===i?'on':'')).join('')}</nav><div class="scroll">
${tab===0?`<div class="bar pad"><small>Current location</small><select id="pos" aria-label="Current location">${opts(s.pos)}</select></div>`+(next?`<article class="active">${info(next,0)}${btn('done','✓ Complete stop','primary wide')}</article>`+t.stops.slice(1).map((x,i)=>btn('stop'+(i+1),`<span class="badge">${String(i+2).padStart(2,'0')}</span><span class="grow">${names[x.p]}<br><small>${x.load} SCU planned</small></span><span>${x.out.length?'<span class="orange">↓ '+sum(x.out.map(r=>r.n))+'</span> ':''}${x.take.length?'<b>↑ '+(x.take.some(r=>!r.n)?'Pickup':sum(x.take.map(r=>r.n)))+'</b>':''}</span>`,'stop')).join(''):`<article><h2>${rows.length?'Run complete':'Your first run'}</h2><p class="row">${rows.length?'All deliveries complete.':'Choose your current location and add a contract to see your route on the map.'}</p>${btn('job','＋ New contract','primary wide')}${rows.length?'':btn('demo','Load sample run','wide')}</article>`):tab===1?s.jobs.map(j=>`<article><small>#${j.id} · ${j.multi?'Many-to-One':'One-to-Many'} · Max. ${j.max} ${j.total?'· '+j.total+' SCU total':''}</small><h3>${j.multi?'To '+names[j.rows[0].b]:'From '+names[j.rows[0].a]}</h3>${j.rows.map(r=>`<div class="row">${names[j.multi?r.a:r.b]} ${!r.n?'':'· '+r.n+' SCU'}<p>${['Pending','On board','✓ Delivered'][r.status]}</p></div>`).join('')}${j.rows.every(r=>!r.status)?btn('edit'+j.id,'Edit','plain'):''}${btn('del'+j.id,'Remove','plain')}</article>`).join('')||'<p class="pad">No contracts yet.</p>':`<article><small>Used and reserved space</small><h2>${load} SCU</h2>${on.map(r=>r.total?`<div class="row">#${r.id} → ${names[r.b]} · ${r.total} SCU reserved</div>`:`<div class="row">#${r.id} → ${names[r.b]} · ${r.n} SCU<p>${boxes(r.n,r.max).map((v,i)=>v?v+' × '+sizes[i]:'').filter(Boolean).join(' · ')} SCU</p></div>`).join('')}<p class="row">Capacity is based on volume only. Check that the containers fit your cargo grid.</p></article>`}
</div></section></div><footer><span>${mem?'⚠ Changes will be lost on reload':'● Local browser storage'}</span><div>${undo?btn('undo','↶ Undo','plain'):''}${btn('settings','Settings','plain')}</div></footer>`
$('#dir').onchange=e=>save(()=>s.dir=+e.target.value)
if($('#pos'))$('#pos').onchange=e=>save(()=>s.pos=+e.target.value)
}
function settings(){
show('Settings',`<label>Find a ship<input id="search" placeholder="e.g. Hull"></label><select class="wide" id="ship" aria-label="Ship"></select><label>Capacity (SCU)<input id="cap" type="number" min="1" required value="${s.cap}"></label>${btn('apply','Apply','primary wide')}
<article>All deliveries to the same destination are grouped after the required pickups. Auto compares clockwise and counterclockwise routes. It prioritizes staying within capacity, then fewer legs. It does not estimate flight time.</article>
<div class="flex">${btn('export','Export')}<label class="file" style="margin:0">Import<input hidden id="import" type="file" accept=".json"></label>${btn('reset','Reset','plain')}</div><p class="row">Vehicle data · <a target="_blank" rel="noopener" href="https://api.star-citizen.wiki/vehicles">Star Citizen Wiki</a> · 18 Dec 2026</p>`)
let list=()=>{$('#ship').innerHTML=Object.keys(ships).filter(n=>n.toLowerCase().includes($('#search').value.toLowerCase())).map(n=>`<option value="${n}" ${n===s.ship?'selected':''}>${n} · ${ships[n]} SCU</option>`).join('')}
list();$('#ship').onchange=()=>$('#cap').value=ships[$('#ship').value]||'';$('#search').oninput=()=>{list();$('#ship').onchange()}
$('#import').onchange=async e=>{try{let v=JSON.parse(await e.target.files[0].text());if(!valid(v))throw Error();if(confirm('Replace your current run with the imported run?'))save(()=>s=v)}catch{alert('Invalid run file.')}}
}
function job(j){
show(j?'Edit contract':'Add contract',`<form><label>Contract type<select id="type"><option>One-to-Many · Distribute</option><option>Many-to-One · Collect</option></select></label><label><span id="from"></span><select id="hub">${opts(j?(j.multi?j.rows[0].b:j.rows[0].a):s.pos)}</select></label><label>Maximum container size<select id="max"><option value="32">32 SCU</option><option value="8">8 SCU</option><option value="4">4 SCU</option></select></label>
<label id="agg" hidden>Total delivery volume (SCU)<input id="amount" type="number" min="1" max="99999" placeholder="e.g. 481"><p>Enter the delivery total and select the pickup stations. Leave unknown pickup amounts blank.</p></label><div class="bar"><small id="to"></small><small>SCU　　 </small></div><div id="rows"></div>${btn('add','＋ Add station','plain')}<div id="total" class="row"></div>
<details><summary>Import screenshot or text · Beta</summary><p class="row">Paste a screenshot or text from Primary Objectives. If the layout differs, crop the image to that section. Image recognition loads Tesseract.js from jsDelivr or unpkg. Your image stays on this device.</p><label class="file">Choose screenshot<input hidden type="file" id="pic" accept="image/*"></label><p id="msg" role="status" style="white-space:pre-line;overflow-wrap:anywhere">Press Ctrl + V to paste a screenshot</p><label for="txt">Recognized objectives · edit before retrying</label><textarea id="txt" rows="5" placeholder="Checkmate 210 SCU"></textarea>${btn('parse','Read objectives')}</details>
<button class="primary wide">Save contract</button></form>`)
const multi=()=>!!$('#type').selectedIndex,rows=()=>Array.from(root.querySelectorAll('.line'),el=>{let p=+el.firstChild.value,h=+$('#hub').value;return {a:multi()?p:h,b:multi()?h:p,n:+el.children[1].value,status:0}})
function update(){let r=rows(),total=multi()?+$('#amount').value:0
let assigned=sum(r.map(x=>x.n)),unknown=r.filter(x=>!x.n).length
let error=total&&(assigned>total||(!unknown&&assigned!==total)||assigned+unknown>total)?'Pickup amounts must add up to the delivery total. Leave room for each unfilled pickup.':''
$('#amount').setCustomValidity(error)
$('#agg').hidden=!multi();$('#amount').disabled=!multi()
root.querySelectorAll('.line input').forEach(el=>{el.required=!total&&!($('#amount').required&&multi());el.placeholder=!el.required?'Optional':'SCU'})
$('#from').textContent=multi()?'Drop-off station':'Pickup station';$('#to').textContent=multi()?'Pickup stations':'Drop-off stations';if(total){
let free=s.cap-total,available=s.cap-used(s.jobs)-total
$('#total').innerHTML=`<strong class="${free<0?'orange':'teal'}">${s.ship} · ${total} / ${s.cap} SCU · ${free<0?-free+' SCU over capacity':free+' SCU free'}</strong>
${available<0&&free>=0?'<p>Additional space needed with the current load: '+(-available)+' SCU.</p>':''}
<p>${error||(!assigned?'Only the delivery total is needed.':assigned+' of '+total+' SCU assigned.')}</p><p>${unknown?'Space for the full shipment is reserved from the first pickup.':'All pickup amounts entered.'}</p>${r.some(x=>x.a===x.b)?'<b>At the destination, collect the local cargo before unloading.</b>':''}`;return}
if(multi()&&$('#amount').required){$('#total').innerHTML='<b>Stations imported. Enter the total SCU from the game to check capacity.</b>';return}
let n=sum(r.map(x=>x.n)),free=s.cap-used(s.jobs)-n
$('#total').textContent=n+' SCU · '+sum(r.map(x=>sum(boxes(x.n,+$('#max').value))))+' containers · '+s.ship+' · '+Math.abs(free)+(free<0?' SCU over capacity':' SCU free')}
function add(p=(+$('#hub').value+1)%13,n=''){
let el=document.createElement('div');el.className='line';el.innerHTML=`<select aria-label="Station">${opts(p)}</select><input type="number" aria-label="SCU" placeholder="SCU" required min="1" max="99999" value="${n}"><button type="button" aria-label="Remove row">×</button>`;el.lastChild.onclick=()=>{el.remove();update()};$('#rows').append(el);update()}
if(j){$('#amount').value=j.total||'';$('#type').selectedIndex=+j.multi;$('#max').value=j.max;j.rows.forEach(r=>add(j.multi?r.a:r.b,r.n||""))}else add()
$('form').oninput=update;$('[data-act=add]').onclick=()=>add()
$('form').onsubmit=e=>{e.preventDefault();let r=rows(),total=multi()?+$("#amount").value:0;if(!r.length||!total&&!multi()&&r.some(x=>x.a===x.b))return alert('Add at least one route with different pickup and drop-off stations.')
let obj={total,multi:multi(),max:+$('#max').value,rows:r};save(()=>{if(j)Object.assign(j,obj);else s.jobs.push({...obj,id:s.next++});tab=0})}
$('form').prepend($('details'))
let msg=$('#msg'),txt=$('#txt')
async function read(file){
if(!file)return
msg.textContent='Reading objectives …'
let stage='opening the screenshot',worker,img
try{
img=await createImageBitmap(file)
let canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
for(const base of ['https://cdn.jsdelivr.net/npm/','https://unpkg.com/']){
try{
stage='loading the OCR library'
const dist=base+'tesseract.js@5.1.1/dist/'
if(!window.Tesseract)await new Promise((ok,no)=>{let script=document.createElement('script');script.src=dist+'tesseract.min.js';script.onload=ok;script.onerror=()=>no(Error('Check your connection or browser content settings.'));document.head.append(script)})
stage='starting OCR or loading English language data'
worker=await new Promise((resolve,reject)=>{
let expired=false
const timer=setTimeout(()=>{expired=true;reject(Error('Loading timed out.'))},20000)
window.Tesseract.createWorker('eng',1,{workerPath:dist+'worker.min.js',corePath:base+'tesseract.js-core@5.1.1',langPath:base+'@tesseract.js-data/eng@1.0.0/4.0.0_best_int',cacheMethod:'none',errorHandler:reject}).then(w=>{clearTimeout(timer);if(expired)w.terminate();else resolve(w)},reject)
})
break
}catch(err){if(base.includes('unpkg'))throw err}
}
stage='recognizing text'
async function scan(x,y,w,h){
canvas.width=Math.round(img.width*w*1.6);canvas.height=Math.round(img.height*h*1.6)
ctx.filter='grayscale(1) invert(1) contrast(180%)'
ctx.drawImage(img,img.width*x,img.height*y,img.width*w,img.height*h,0,0,canvas.width,canvas.height)
return (await worker.recognize(canvas)).data.text}
let str=img.width/img.height>1.3?await scan(.48,.16,.50,.70):''
if(!/primary\s+objectives/i.test(str))str=await scan(0,0,1,1)
txt.value=str.split(/primary\s+objectives/i).pop().trim()
stage='reading the contract details'
if(txt.isConnected)parse()
 }catch(err){msg.textContent='Error '+stage+'. '+(err.message||String(err)).slice(0,180)+' You can also paste the objective text.'}
finally{img?.close();if(worker)await worker.terminate()}}
$('#pic').onchange=e=>read(e.target.files[0])
dlg.onpaste=e=>{let f=e.clipboardData.files[0];if(f?.type.startsWith('image/')){e.preventDefault();$('details').open=true;read(f)}}
$('[data-act=parse]').onclick=parse
function parse(){
let str=txt.value.split(/primary\s+objectives/i).pop()
str=str.replace(/\bde[l1i][i1l]ver\b/gi,'Deliver').replace(/\bc[o0][l1i][l1i]ect\b/gi,'Collect').replace(/\bfr[o0]m\b/gi,'from').replace(/\bt0\b/gi,'to').replace(/\bs\s*c\s*u\b/gi,'SCU')
function issue(reason,fragment){
 const snippet=(fragment||'').trim().replace(/\s+/g,' ').slice(0,120)
 msg.textContent=reason+(snippet?'\n“'+snippet+'”':'')+'\nEdit the text below and select Read objectives.'
}
if(!str.trim())return issue('No objective text found. Paste the Deliver and Collect lines.')
function readDelivery(text){
 const volume=text.match(/\b(?:[o0-9]+\s*\/\s*)?(\d{1,5})\s*scu\b/i)
 const destination=text.match(/\bto\s+([\s\S]+)/i)
 return {n:Number(volume?.[1]),target:destination?station(destination[1]):-1}
}
let station=line=>{
 let clean=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'').replace('refuelling','refueling')
 let key=clean(line)
 return names.findIndex((n,i)=>key.startsWith(clean(n))||({1:'megumi',2:'stantongate',7:'rodsfuel',11:'dudleyanddaughters',13:'goldenriviera'})[i]&&key.startsWith(({1:'megumi',2:'stantongate',7:'rodsfuel',11:'dudleyanddaughters',13:'goldenriviera'})[i]))
}
let blocks=str.split(/\bdeliver\b/i).slice(1)
if(blocks.length>1){
 let entries=blocks.map(block=>{
 let [delivery,...pickups]=block.split(/\bcollect\b/i)
 const m=readDelivery(delivery)
 let source=pickups[0]?.match(/\bfrom\s+([\s\S]+)/i)
 if(!m.n||!source||pickups.length!==1||m.target<0||station(source[1])<0)return null
 return {a:station(source[1]),b:m.target,n:m.n}
 })
 const bad=entries.indexOf(null)
 if(bad>=0)return issue('Check delivery '+(bad+1)+' for a valid SCU amount, destination and pickup station.',blocks[bad])
 if(entries.some(x=>!x||x.a<0||x.b<0||x.a===x.b||x.a!==entries[0].a)||str.split(/\bcollect\b/i).length!==entries.length+1){
 msg.textContent='Check each delivery amount, destination and shared pickup. Unknown stations must be added to the catalog first.';return}
 $('#type').selectedIndex=0;$('#amount').required=false;$('#amount').value='';$('#hub').value=entries[0].a
 $('#rows').replaceChildren();entries.forEach(x=>add(x.b,x.n))
 msg.textContent='One-to-Many · Check the delivery amounts and select the maximum container size.'
 update();return
}
if(/deliver|collect/i.test(str)){
const {target,n}=readDelivery((blocks[0]||'').split(/\bcollect\b/i)[0])
let parts=str.split(/\bcollect\b/i).slice(1),pick=parts.map(x=>station(x.split(/\bfrom\s+/i).pop()))
const delivery=blocks[0]?.split(/\bcollect\b/i)[0]
if(!delivery)return issue('Missing Deliver line.',str)
if(target<0)return issue('Unknown destination. Check the station name after “to” against the station list.',delivery)

if(!parts.length)return issue('No pickup found. Include the Collect lines with “from” and the station name.',delivery)
if(pick.includes(-1))return issue('Unknown pickup station in Collect line '+(pick.indexOf(-1)+1)+'. Check the name against the station list.',parts[pick.indexOf(-1)])
$('#type').selectedIndex=1;$('#hub').value=target;$('#amount').value=n||'';$('#amount').required=!n
$('#rows').replaceChildren();for(let p of new Set(pick))add(p)
update()
if(!n){
 msg.textContent='Stations imported. The delivery amount is unclear or cut off. Check the game and enter the total SCU below.'
 $('#amount').focus()
 $('#amount').scrollIntoView({block:'center'})
}else msg.textContent='Check the pickups and destination, then select the container size.'
return}

let found=[]
for(let line of txt.value.split('\n')){
let m=line.match(/(\d{1,5})\s*SCU/i),p=names.findIndex(n=>line.toLowerCase().includes(n.split(' ')[0].split('’')[0].toLowerCase()))
if(m&&p>=0&&p!==+$('#hub').value)found.push([p,+m[1]])}
if(found.length){$('#amount').required=false;$('#amount').value='';$('#rows').replaceChildren();found.forEach(x=>add(...x))}
msg.textContent=found.length+' rows detected. Check for missing entries.'}
}
root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.hasAttribute('data-site'))e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))})
root.addEventListener('click',e=>{
let el=e.target.closest('[data-act],[data-site]');if(!el)return
if(el.hasAttribute('data-site')){
let p=+el.dataset.site;show(names[p],`<p>${dock(p)}</p>`+t.stops.map((x,i)=>x.p===p?'<article>'+info(x,i)+'</article>':'').join('')+btn('here'+p,'Set as current location','wide'));return}
let k=el.dataset.act,i=+k.replace(/\D/g,''),j=s.jobs.find(x=>x.id===i)
if(k==='replan'){
 const before=t.stops.map(x=>x.p).join(',')
 tab=0
 if(s.dir&&t.stops.length)save(()=>s.dir=0)
 else render()
 const changed=before!==t.stops.map(x=>x.p).join(',')
 $('#replanned').textContent=t.stops.length?
 'Replanned from '+names[s.pos]+' · '+(changed?'New stop order':'Stop order unchanged')+' · Next stop: '+names[t.stops[0].p]:
 'No remaining stops to plan.'
 $('[data-act=replan]').focus({preventScroll:true})
}
if(k.startsWith('tab')){tab=i;render()}
if(k.startsWith('here'))save(()=>s.pos=i)
if(k.startsWith('stop'))show('Stop details',info(t.stops[i],i))
if(k.startsWith('edit'))job(j)
if(k.startsWith('del')&&confirm('Remove this contract and its cargo?'))save(()=>s.jobs=s.jobs.filter(x=>x!==j))
if(k==='close')dlg.close()
if(k==='settings')settings()
if(k==='job')job()
if(k==='apply'&&$('#cap').reportValidity()&&$('#ship').value&&Number.isSafeInteger(+$('#cap').value))save(()=>{s.ship=$('#ship').value;s.cap=+$('#cap').value})
if(k==='done'){let x=t.stops[0];if(x.load>s.cap||x.out.some(r=>r.total>s.cap))return alert('Cargo exceeds capacity. Change the contract, direction or ship.')
save(()=>{s.pos=x.p;s.jobs=x.after})}
if(k==='demo')save(()=>{s.pos=0;s.jobs=[{id:s.next++,max:32,multi:false,rows:[[12,150],[4,118],[5,210]].map(([b,n])=>({a:0,b,n,status:0}))},{id:s.next++,max:8,multi:true,rows:[[3,64],[5,48],[6,32]].map(([a,n])=>({a,b:9,n,status:0}))}]})
if(k==='undo'){let old=undo;save(()=>s=old);undo=null;render()}
if(k==='reset'&&confirm('Reset all local contracts and settings?'))save(()=>{s=init();tab=0})
if(k==='export'){let link=document.createElement('a');link.download='Pyro-Run.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)}
})
render()
}}
if(!customElements.get('cargo-tracker'))customElements.define('cargo-tracker',Cargo)
})()
