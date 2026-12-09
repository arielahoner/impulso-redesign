{
const MOSTRAR_PRECIO=false;
const P={lev:0,dir:0,eq:0,acomp:0,acompH:4,clinica:0.75,grupoDir:12,grupoEq:15,semLev:2};
const WEEKS=46,JORNADA=42;
const UF=41474; /* UF del 5-dic-2026, Banco Central de Chile */

const COS=[
 {id:'revtech',name:'Revtech',lines:['Revtech'],color:'#D07A45',ang:-60},
 {id:'trongkai',name:'Trongkai',lines:['Trongkai'],color:'#B76A93',ang:0},
 {id:'evoque',name:'Evoque Energy',lines:['Evoque','Energy'],color:'#4FB0C6',ang:60},
 {id:'rho',name:'Rho Generación',lines:['Rho','Generación'],color:'#E7B640',ang:120},
 {id:'dte',name:'DTE Consulting',lines:['DTE','Consulting'],color:'#C2A57A',ang:180},
 {id:'csl',name:'Climate Smart Leasing',lines:['Climate Smart','Leasing'],color:'#6DBB78',ang:240}
];
const FUND={id:'cehta',name:'Cehta Capital',color:'#E9EFEA'};
const ALL=[FUND,...COS];

const TOOLS=['ChatGPT','Claude','Gemini','Copilot','Perplexity','Otra','Ninguna'];
const LEVELS=[['No la usan','Nunca o casi nunca.'],['Preguntan cosas','La usan como buscador o para dudas sueltas.'],['En su trabajo','Redactan, resumen o analizan con ella varias veces por semana.'],['Delegan','Tienen instrucciones guardadas o asistentes propios.']];
const USES=[['docs','Documentos y redacción'],['res','Resúmenes e investigación'],['pres','Presentaciones'],['dis','Diseño y material visual'],['prop','Propuestas comerciales'],['data','Análisis de información'],['proj','Control de proyectos'],['fondos','Postular y rendir fondos'],['norma','Normativa y cumplimiento'],['rep','Reportes al directorio']];
const WORRIES=[['conf','Confidencialidad'],['cal','Calidad de las respuestas'],['tiempo','Tiempo para aprender'],['lic','Costo de licencias'],['adop','Que el equipo no la adopte']];
/* tracks: dónde se puede tomar; req: obligatorio; use: lo activa ese uso; dirToo: el uso también lo activa en dirección; dirDef: recomendado siempre a la dirección */
const GROUPS=[['base','Base · para todos','Lo primero, en cualquier nivel.'],['uso','Según lo que hace cada uno','Después de Fundamentos. Los elige el levantamiento.'],['dir','Solo dirección',''],['avz','Para avanzar','Para quien ya la usa en su trabajo. Deja al grupo autónomo.'],['cierre','Cierre','']];
const MODS=[
 {id:'fund',s:'Fundamentos',g:'base',name:'Fundamentos: de preguntar a delegar',h:2,tracks:['dir','eq'],req:['dir','eq'],desc:'Cómo darle contexto a la IA, revisar lo que entrega y armar su primer asistente.'},
 {id:'seg',s:'Uso seguro',g:'base',name:'Uso seguro: qué información sí y cuál no',h:1,tracks:['dir','eq'],req:['dir','eq'],desc:'Patentes, datos de inversionistas y datos personales: qué herramienta para qué.'},
 {id:'niv',s:'Nivelación',g:'base',lvl:'ini',name:'Nivelación: primeros pasos',h:2,tracks:['dir','eq'],desc:'Para quien casi no la usa: cuentas, primeras instrucciones y buenos hábitos. Se toma antes de Fundamentos.'},
 {id:'docs',s:'Documentos',g:'uso',name:'Documentos y redacción',h:2,tracks:['dir','eq'],use:'docs',desc:'Informes, cartas, actas y correos a partir de notas y plantillas.'},
 {id:'res',s:'Resúmenes',g:'uso',name:'Resúmenes e investigación',h:2,tracks:['dir','eq'],use:'res',dirToo:true,desc:'Leer bases, normas y estudios largos y quedarse con lo importante.'},
 {id:'pres',s:'Presentaciones',g:'uso',name:'Presentaciones',h:2,tracks:['dir','eq'],use:'pres',dirToo:true,desc:'De un documento a una presentación clara, con la estructura correcta.'},
 {id:'dis',s:'Diseño',g:'uso',name:'Diseño y material visual',h:2,tracks:['dir','eq'],use:'dis',desc:'Imágenes, diagramas y piezas simples sin depender de un diseñador.'},
 {id:'prop',s:'Propuestas',g:'uso',name:'Propuestas comerciales',h:2,tracks:['dir','eq'],use:'prop',desc:'Propuestas adaptadas a cada cliente, desde una plantilla y los datos de la reunión.'},
 {id:'data',s:'Análisis de datos',g:'uso',name:'Análisis de información y planillas',h:2,tracks:['dir','eq'],use:'data',desc:'Ordenar, cruzar y graficar datos de operación, laboratorio o ventas sin fórmulas complejas.'},
 {id:'proj',s:'Proyectos',g:'uso',name:'Control de proyectos',h:2,tracks:['dir','eq'],use:'proj',desc:'Seguimiento de tareas, minutas y alertas a partir de reuniones y planillas.'},
 {id:'fondos',s:'Fondos públicos',g:'uso',name:'Fondos públicos: postular y rendir',h:2,tracks:['dir','eq'],use:'fondos',desc:'Secciones de postulación, listas de anexos y rendiciones desde los respaldos.'},
 {id:'norma',s:'Normativa',g:'uso',name:'Normativa y cumplimiento',h:2,tracks:['dir','eq'],use:'norma',desc:'Ley REP, permisos, bonos de carbono y Empresa B: requisitos y borradores.'},
 {id:'rep',s:'Reportes',g:'dir',name:'Reportes al directorio y al fondo',h:2,tracks:['dir'],dirDef:true,desc:'El reporte mensual a partir de los avances de cada área o empresa.'},
 {id:'dec',s:'Decidir con IA',g:'dir',name:'Decidir con IA',h:2,tracks:['dir'],dirDef:true,desc:'Análisis de propuestas, contratos y escenarios; preparar negociaciones y reuniones con inversionistas.'},
 {id:'gob',s:'Gobierno de IA',g:'dir',name:'Gobierno de IA: política del grupo y tablero',h:2,tracks:['dir'],req:['dir'],desc:'La política de uso común y el tablero de impacto que verá el fondo.'},
 {id:'agentes',s:'Asistentes propios',g:'avz',lvl:'avz',name:'Asistentes propios y conectores',h:2,tracks:['dir','eq'],desc:'Asistentes con las instrucciones y documentos de cada área, conectados al correo, el calendario y las planillas.'},
 {id:'fin',s:'Proyecto final',g:'cierre',name:'Proyecto final: su proceso, resuelto y medido',h:2,tracks:['eq'],req:['eq'],desc:'Cada persona muestra su proceso resuelto y las horas que recupera.'}
];
const DEF={cehta:3,revtech:5,trongkai:5,evoque:5,rho:5,dte:5,csl:5,hrs:3,costUF:1.5,pdir:9,pdirW:9,peq:24,peqAuto:true,meses:3,adop:60,fx:1025,
  lev:{tools:['ChatGPT','Copilot'],ldir:1,leq:1,uses:['docs','res','prop','data','fondos'],worries:['conf','adop']},mods:null};

const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=new Intl.NumberFormat('es-CL');
const nf1=new Intl.NumberFormat('es-CL',{minimumFractionDigits:1,maximumFractionDigits:1});
const nfh=new Intl.NumberFormat('es-CL',{maximumFractionDigits:2});
const usd=v=>'US$ '+nf.format(Math.round(v));
const clpM=v=>v>=1e8?'$'+nf.format(Math.round(v/1e6))+'\u00a0M':v>=1e6?'$'+nf1.format(v/1e6)+'\u00a0M':'$'+nf.format(Math.round(v));
const ufs=v=>nf.format(Math.round(v/UF))+'\u00a0UF';
const uf2=v=>new Intl.NumberFormat('es-CL',{minimumFractionDigits:2,maximumFractionDigits:2}).format(v/UF)+' UF';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let fast=reduce||/[?&]rapido/.test(location.search);
{const q=new URLSearchParams(location.search).get('paleta');if(q==='mineral')document.documentElement.removeAttribute('data-paleta');else if(q==='cehta'||q==='iecx')document.documentElement.dataset.paleta=q}
document.addEventListener('keydown',e=>{if(e.key==='r'&&!(e.target.closest&&e.target.closest('input,textarea,button')))fast=!fast});
const clone=o=>JSON.parse(JSON.stringify(o));
let heroDone=false;
let S=clone(DEF);
try{const k=JSON.parse(localStorage.getItem('cehta-v4')||'null');if(k&&typeof k==='object'){for(const x in DEF){if(x==='lev'||x==='mods')continue;if(typeof k[x]===typeof DEF[x])S[x]=k[x]}if(k.lev&&Array.isArray(k.lev.tools))S.lev=k.lev;if(k.mods&&typeof k.mods==='object')S.mods=k.mods}}catch(e){}
const save=()=>{try{localStorage.setItem('cehta-v4',JSON.stringify(S))}catch(e){}};

/* ---------- portafolio ---------- */
const pplTotal=()=>ALL.reduce((a,c)=>a+S[c.id],0);
/* costo hora en UF: el control pone 1,5 UF al centro (0,5 a 1,5 en la mitad izquierda, 1,5 a 4 en la derecha) */
const costCLP=()=>Math.round(S.costUF*UF);
const uf2pos=u=>u<=1.5?(u-0.5)/1*50:50+(u-1.5)/2.5*50;
const pos2uf=p=>Math.round((p<=50?0.5+p/50*1:1.5+(p-50)/50*2.5)*10)/10;
const nfu=new Intl.NumberFormat('es-CL',{minimumFractionDigits:1,maximumFractionDigits:1});
const calc=()=>{const ppl=pplTotal();const week=ppl*S.hrs;const year=week*WEEKS;return{ppl,week,year,fte:week/JORNADA,val:year*costCLP()}};
const W=760,H=620,CX=380,CY=310,R=200;
const pt=(r,a)=>[CX+r*Math.cos(a*Math.PI/180),CY+r*Math.sin(a*Math.PI/180)];
const arc=(a0,a1)=>{const[x0,y0]=pt(R,a0),[x1,y1]=pt(R,a1);return`M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`};
const rings=[];
function buildRing(el,kind){
  let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Anillo del portafolio: seis empresas alrededor de Cehta Capital"><circle class="track" cx="${CX}" cy="${CY}" r="${R}"/><circle class="inner" cx="${CX}" cy="${CY}" r="${R-46}"/>`;
  COS.forEach((c,i)=>{const d=arc(c.ang-26,c.ang+26);s+=`<path class="seg-base" d="${d}" stroke="${c.color}" pathLength="100" style="--i:${i}"/><path class="seg-fill" data-fill="${c.id}" d="${d}" stroke="${c.color}" pathLength="100" style="--i:${i};stroke-dasharray:0 100"/>`});
  s+=`<g class="parts"></g>`;
  COS.forEach(c=>{const[x,y]=pt(R,c.ang);const[lx,ly]=pt(R+50,c.ang);const cs=Math.cos(c.ang*Math.PI/180);const an=Math.abs(cs)<.2?'middle':cs>0?'start':'end';
    s+=`<g class="node" data-co="${c.id}" tabindex="0" role="button" aria-label="${esc(c.name)}: ajustar personas"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="25" stroke="${c.color}"/><text class="nn" x="${x.toFixed(1)}" y="${(y+6).toFixed(1)}" data-n="${c.id}"></text></g>`;
    const n=c.lines.length,y0=ly+6-(n-1)*10;
    s+=`<text class="lbl" text-anchor="${an}" x="${lx.toFixed(1)}" y="${y0.toFixed(1)}">${c.lines.map((t,j)=>`<tspan x="${lx.toFixed(1)}" dy="${j?20:0}">${esc(t)}</tspan>`).join('')}</text>`});
  if(kind==='main'){s+=`<text class="c-big" x="${CX}" y="${CY+8}" id="c-year"></text><text class="c-mid" x="${CX}" y="${CY+42}">horas al año</text><text class="c-sm" x="${CX}" y="${CY+70}" id="c-fte"></text>`}
  else{s+=`<text class="c-mid" x="${CX}" y="${CY-6}" style="fill:var(--ink);font-weight:600;font-size:24px">Cehta Capital</text><text class="c-sm" x="${CX}" y="${CY+24}">seis empresas · un portafolio</text>`}
  s+='</svg>';el.innerHTML=s;
  const ring={el,g:el.querySelector('.parts'),parts:[],t:0};rings.push(ring);
  el.querySelectorAll('.node').forEach(n=>{const go=()=>focusCo(n.dataset.co);n.addEventListener('click',go);n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
}
function focusCo(id){
  if(location.hash!=='#portafolio'){location.hash='portafolio'}
  setTimeout(()=>{const r=document.querySelector(`.prow[data-row="${id}"]`);if(!r)return;r.scrollIntoView({behavior:fast?'auto':'smooth',block:'center'});r.classList.add('flash');setTimeout(()=>r.classList.remove('flash'),1400);const b=r.querySelector('button[data-d="1"]');if(b)b.focus({preventScroll:true})},60);
}
function setParts(ring,count){
  const NS='http://www.w3.org/2000/svg';
  while(ring.parts.length<count){const c=document.createElementNS(NS,'circle');c.setAttribute('r','3.4');c.setAttribute('class','part');ring.g.appendChild(c);ring.parts.push({c,off:Math.random()*360,sp:.6+Math.random()*.8})}
  while(ring.parts.length>count){ring.parts.pop().c.remove()}
  if(reduce)ring.parts.forEach((p,i)=>{p.off=i*360/count});
  placeParts(ring);
}
function placeParts(ring){ring.parts.forEach(p=>{const a=p.off+ring.t*p.sp;const[x,y]=pt(R,a);p.c.setAttribute('cx',x.toFixed(1));p.c.setAttribute('cy',y.toFixed(1));p.c.setAttribute('opacity',(.45+.5*Math.abs(Math.sin((a+p.off)*Math.PI/90))).toFixed(2))})}
let last=0;
function loop(ts){const dt=last?Math.min(ts-last,50):16;last=ts;
  rings.forEach(r=>{if(r.el.offsetParent!==null&&!reduce){r.t+=dt*.006*S.hrs;placeParts(r)}});
  requestAnimationFrame(loop)}

/* ---------- levantamiento ---------- */
function recommend(){
  const L=S.lev,rec={};
  MODS.forEach(m=>{rec[m.id]={dir:false,eq:false}});
  MODS.forEach(m=>{const r=rec[m.id];
    (m.req||[]).forEach(t=>r[t]=true);
    if(m.id==='niv'){if(L.ldir===0)r.dir=true;if(L.leq===0)r.eq=true}
    if(m.id==='agentes'){if(L.ldir>=2)r.dir=true;if(L.leq>=2)r.eq=true}
    if(m.use&&L.uses.includes(m.use)){if(m.tracks.includes('eq'))r.eq=true;if(m.dirToo)r.dir=true}
    if(m.dirDef)r.dir=true;
    if(m.id==='rep'&&L.uses.includes('rep'))r.dir=true;
  });
  return rec;
}
const segHours=()=>S.lev.worries.includes('conf')?2:1;
const modH=m=>m.id==='seg'?segHours():m.h;
function levRender(){
  const L=S.lev;
  $('#q-tools').innerHTML=TOOLS.map(t=>`<button type="button" class="chip" data-tool="${esc(t)}" aria-pressed="${L.tools.includes(t)}">${esc(t)}</button>`).join('');
  const segHTML=key=>LEVELS.map(([n],i)=>`<button type="button" data-lvl="${key}" data-i="${i}" aria-pressed="${L[key]===i}">${esc(n)}</button>`).join('');
  $('#q-ldir').innerHTML=segHTML('ldir');$('#q-leq').innerHTML=segHTML('leq');
  $('#q-uses').innerHTML=USES.map(([id,n])=>`<button type="button" class="chip" data-use="${id}" aria-pressed="${L.uses.includes(id)}">${esc(n)}</button>`).join('');
  $('#q-worries').innerHTML=WORRIES.map(([id,n])=>`<button type="button" class="chip" data-worry="${id}" aria-pressed="${L.worries.includes(id)}">${esc(n)}</button>`).join('');
  const tools=L.tools.filter(t=>t!=='Ninguna');
  $('#pf-tools').innerHTML=tools.length?tools.map(t=>`<span>${esc(t)}</span>`).join(''):'<span>Sin herramientas de IA hoy</span>';
  const bar=(lab,i,c)=>`<div class="pf-lvl"><span>${lab}</span><span class="bar" style="--c:${c}">${[1,2,3].map(k=>`<i class="${i>=k?'on':''}"></i>`).join('')}<b>${esc(LEVELS[i][0])}</b></span></div>`;
  $('#pf-lvls').innerHTML=bar('Dirección',L.ldir,'var(--sun)')+bar('Equipos',L.leq,'var(--leaf)');
  const rec=recommend();
  const col=(t,lab,c)=>{const ms=MODS.filter(m=>rec[m.id][t]);return`<div><h4><span class="dot" style="--c:${c}"></span>${lab} <small>${ms.length} módulos</small></h4><div class="mchips">${ms.map(m=>`<span>${esc(m.s)}</span>`).join('')}</div></div>`};
  $('#lev-mods').innerHTML=col('dir','Dirección','var(--sun)')+col('eq','Equipos','var(--leaf)');
  const notes=[];
  const base=L.tools.includes('Copilot')?'Copilot (ya trabajan con Microsoft)':L.tools.includes('Gemini')?'Gemini (ya trabajan con Google)':tools.length?`${tools[0]}, que ya conocen`:'la que mejor calce con lo que tienen';
  notes.push(['Herramienta base',base]);
  if(L.worries.includes('conf'))notes.push(['Confidencialidad','uso seguro de 2 h y política del grupo']);
  if(L.worries.includes('cal'))notes.push(['Calidad','cada módulo enseña a revisar lo que entrega']);
  if(L.worries.includes('tiempo'))notes.push(['Tiempo','una sesión de 2 h por semana, con trabajo real']);
  if(L.worries.includes('lic'))notes.push(['Licencias','partimos con lo que ya tienen']);
  if(L.worries.includes('adop'))notes.push(['Adopción','4 meses de acompañamiento y tablero']);
  $('#lev-notes').innerHTML=notes.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('');
}
function applyLev(){
  S.mods=recommend();
  if(S.lev.worries.includes('adop')&&S.meses<4)S.meses=4;
  save();
}
$('#lev-form').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const L=S.lev;
  const tog=(arr,v)=>{const i=arr.indexOf(v);if(i>=0)arr.splice(i,1);else arr.push(v)};
  if(b.dataset.tool){const t=b.dataset.tool;if(t==='Ninguna'){L.tools=L.tools.includes('Ninguna')?[]:['Ninguna']}else{L.tools=L.tools.filter(x=>x!=='Ninguna');tog(L.tools,t)}}
  else if(b.dataset.lvl){L[b.dataset.lvl]=Number(b.dataset.i)}
  else if(b.dataset.use){tog(L.uses,b.dataset.use)}
  else if(b.dataset.worry){tog(L.worries,b.dataset.worry)}
  else if(b.id==='lev-clear'){S.lev={tools:[],ldir:0,leq:0,uses:[],worries:[]}}
  else return;
  applyLev();levRender();update();
});
$('#lev-apply').addEventListener('click',()=>{applyLev();update()});

/* ---------- programa ---------- */
function prog(){
  if(!S.mods)S.mods=recommend();
  const hd=MODS.reduce((a,m)=>a+(S.mods[m.id]&&S.mods[m.id].dir?modH(m):0),0);
  const he=MODS.reduce((a,m)=>a+(S.mods[m.id]&&S.mods[m.id].eq?modH(m):0),0);
  const hdP=S.pdir>0?hd+P.clinica:0,heP=S.peq>0?he+P.clinica:0;
  const gd=S.pdir>0?Math.ceil(S.pdir/P.grupoDir):0,ge=S.peq>0?Math.ceil(S.peq/P.grupoEq):0;
  const sd=gd?Math.ceil(hd/2):0,se=ge?Math.ceil(he/2):0;
  const fac=hd*gd+he*ge+P.clinica*(S.pdir+S.peq);
  const acompH=S.meses*P.acompH;
  const wLev=P.semLev,wDir=sd,wEq=se,wAc=Math.round(S.meses*4.33);
  const endWeek=wLev+wDir+wEq;
  return{hd,he,hdP,heP,gd,ge,sd,se,fac,acompH,wLev,wDir,wEq,wAc,endWeek};
}
function progRender(){
  if(!S.mods)S.mods=recommend();
  const rec=recommend();
  let lastG='';
  $('#mods').innerHTML=MODS.map(m=>{const sel=S.mods[m.id]||{dir:false,eq:false};
    let head='';if(m.g!==lastG){lastG=m.g;const G=GROUPS.find(x=>x[0]===m.g);head=`<tr class="grp"><td colspan="4">${esc(G[1])}${G[2]?`<span>${esc(G[2])}</span>`:''}</td></tr>`}
    const badges=[];if((m.req||[]).length)badges.push('<span class="tag">Obligatorio</span>');else if(rec[m.id].dir||rec[m.id].eq)badges.push('<span class="tag e">Recomendado por el levantamiento</span>');
    if(m.lvl==='ini')badges.push('<span class="tag">Grupo inicial</span>');if(m.lvl==='avz')badges.push('<span class="tag d">Grupo avanzado</span>');
    const cell=t=>{if(!m.tracks.includes(t))return`<td class="t"><span class="tg na" aria-hidden="true">–</span></td>`;const req=(m.req||[]).includes(t);const on=req||sel[t];return`<td class="t"><button type="button" class="tg" data-mod="${m.id}" data-track="${t}" aria-pressed="${on}" ${req?'disabled':''} aria-label="${esc(m.name)} para ${t==='dir'?'dirección':'equipos'}">${on?'✓':'+'}</button></td>`};
    return head+`<tr><td><b>${esc(m.name)}<span class="hm">${nfh.format(modH(m))} h</span></b><small>${esc(m.desc)}</small>${badges.length?`<span class="badges">${badges.join('')}</span>`:''}</td><td class="h">${nfh.format(modH(m))} h</td>${cell('dir')}${cell('eq')}</tr>`}).join('');
}
$('#mods').addEventListener('click',e=>{const b=e.target.closest('button.tg');if(!b||b.disabled)return;const m=b.dataset.mod,t=b.dataset.track;S.mods[m]=S.mods[m]||{dir:false,eq:false};S.mods[m][t]=!S.mods[m][t];progRender();update()});
document.querySelector('#v-programa aside').addEventListener('click',e=>{const b=e.target.closest('button[data-p]');if(!b)return;const k=b.dataset.p;S[k]=Math.max(0,Math.min(80,S[k]+Number(b.dataset.d)));if(k==='pdir')S.pdirW=S.pdir;if(k==='peq')S.peqAuto=false;update()});
$('#meses').addEventListener('input',e=>{S.meses=Number(e.target.value);update()});

/* ---------- valorización ---------- */
function money(){
  const g=prog();
  const cDir=S.pdir*g.hdP*P.dir,cEq=S.peq*g.heP*P.eq,cAc=S.meses*P.acomp,cLev=P.lev;
  const inv=cLev+cDir+cEq+cAc;
  const ppl=S.pdir+S.peq;
  const annualH=ppl*S.hrs*WEEKS*(S.adop/100);
  const annualCLP=annualH*costCLP();
  const potCLP=ppl*S.hrs*WEEKS*costCLP();
  const invCLP=inv*S.fx;
  const m0=Math.ceil(g.endWeek/4.33);
  const monthly=annualCLP/12,monthlyH=annualH/12;
  const hInv=S.pdir*g.hdP+S.peq*g.heP;
  const payback=monthly>0?m0+Math.ceil(invCLP/monthly):null;
  const paybackH=monthlyH>0?m0+Math.ceil(hInv/monthlyH):null;
  const cum24=Math.max(0,24-m0)*monthly,cum24H=Math.max(0,24-m0)*monthlyH;
  return{g,cDir,cEq,cAc,cLev,inv,ppl,annualH,annualCLP,potCLP,invCLP,m0,monthly,monthlyH,hInv,payback,paybackH,cum24,cum24H,mult:invCLP>0?cum24/invCLP:0,multH:hInv>0?cum24H/hInv:0};
}
function valRender(){
  const v=money(),g=v.g,pr=MOSTRAR_PRECIO;
  $('#t-val').textContent=pr?'Valorización: inversión y retorno':'Valorización: esfuerzo e impacto';
  $('#val-lead').textContent=pr?'Lo que cuesta el programa configurado, comparado con el valor del tiempo que devuelve al grupo en el horizonte de dos años de Cehta.':'Lo que el programa le pide al grupo en horas, comparado con el tiempo que le devuelve en el horizonte de dos años de Cehta. La propuesta económica se envía después del levantamiento.';
  const k=pr?[
    ['hi',usd(v.inv),`inversión estimada, una vez (≈ ${clpM(v.invCLP)})`],
    ['',usd(v.ppl?(v.cDir+v.cEq)/v.ppl:0),'formación por persona, en promedio'],
    ['',v.payback?`mes ${v.payback}`:'—','en que el tiempo liberado iguala la inversión'],
    ['',`${nf1.format(v.mult)} veces`,'la inversión, en valor de tiempo liberado a 24 meses']
  ]:[
    ['hi',clpM(v.annualCLP),`en tiempo liberado para todo el grupo, con ${S.adop}% de adopción (≈\u00a0${ufs(v.annualCLP)}). Si todos la usan: ${clpM(v.potCLP)}`,'al año'],
    ['',v.paybackH?`mes ${v.paybackH}`:'—','en que las horas recuperadas igualan las invertidas'],
    ['',`${nf.format(Math.round(v.hInv))} h`,`de formación, sumando a las ${v.ppl} personas (≈ ${nf1.format(v.ppl?v.hInv/v.ppl:0)} h cada una)`],
    ['',clpM(v.ppl?v.annualCLP/v.ppl:0),'al año por persona, en tiempo liberado']];
  $('#kpis').innerHTML=k.map(([c,n,l,suf])=>`<div class="kpi ${c}"><span class="num">${esc(n)}${suf?` <small>${esc(suf)}</small>`:''}</span><span>${esc(l)}</span></div>`).join('');
  const rows=pr?[
    ['phase','Fase 1 · levantamiento y dirección'],
    ['','Levantamiento y diagnóstico',usd(v.cLev),'Encuesta a todo el grupo, entrevistas y mapa de IA'],
    ['','Formación de la dirección',usd(v.cDir),`${S.pdir} personas × ${nfh.format(g.hdP)} h × US$ ${P.dir}`],
    ['phase','Fase 2 · equipos'],
    ['','Formación de los equipos',usd(v.cEq),`${S.peq} personas × ${nfh.format(g.heP)} h × US$ ${P.eq}`],
    ['','Acompañamiento',usd(v.cAc),`${S.meses} meses × US$ ${P.acomp}`],
    ['tot','Total estimado',usd(v.inv),'']
  ]:[
    ['phase','Fase 1 · levantamiento y dirección'],
    ['','Levantamiento y diagnóstico',`${P.semLev} semanas`,'Encuesta de 5 minutos por persona y entrevista con cada gerente'],
    ['','Formación de la dirección',`${nf.format(Math.round(S.pdir*g.hdP))} h`,`${S.pdir} personas × ${nfh.format(g.hdP)} h`],
    ['phase','Fase 2 · equipos'],
    ['','Formación de los equipos',`${nf.format(Math.round(S.peq*g.heP))} h`,`${S.peq} personas × ${nfh.format(g.heP)} h`],
    ['','Acompañamiento',`${nf.format(g.acompH)} h`,`${S.meses} meses × ${P.acompH} h`],
    ['tot','Horas recuperadas al año',`${nf.format(Math.round(v.annualH))} h`,'']
  ];
  $('#bk').innerHTML=rows.map(r=>r[0]==='phase'?`<tr class="phase"><td colspan="2">${esc(r[1])}</td></tr>`:`<tr class="${r[0]}"><td>${esc(r[1])}${r[3]?`<br><span style="color:var(--faint);font-size:13.5px;font-weight:400">${esc(r[3])}</span>`:''}</td><td class="r num">${esc(r[2])}</td></tr>`).join('');
  $('#fx-row').style.display=pr?'':'none';
  $('#adop-o').textContent=S.adop+'%';$('#adop').value=S.adop;$('#fx').value=S.fx;
  $('#val-note').textContent=(pr?'Valores referenciales, por validar. La propuesta formal se envía después del levantamiento. ':'')+`Supuestos: ${nfh.format(S.hrs)} horas recuperadas por persona a la semana (Reserva Federal de St. Louis, 2025: ver Portafolio) y ${nfu.format(S.costUF)} UF por hora ($${nf.format(costCLP())}). Se cambian en Portafolio. El ahorro empieza al terminar la formación, en el mes ${v.m0}.`;
  $('#ch-title').textContent=pr?'Valor del tiempo liberado contra la inversión':'Horas recuperadas contra horas invertidas';
  $('#ch-cap').textContent=pr?`Con ${S.adop}% de adopción, el grupo recupera ${nf.format(Math.round(v.annualH))} horas al año, unos ${clpM(v.annualCLP)}. Cada hora de formación devuelve ${nf1.format(v.hInv?v.annualH/v.hInv:0)} horas al año.`:`Con ${S.adop}% de adopción, el grupo recupera ${nf.format(Math.round(v.annualH))} horas al año, unos ${clpM(v.annualCLP)}. Cada hora de formación devuelve ${nf1.format(v.hInv?v.annualH/v.hInv:0)} horas al año, y a 24 meses el grupo recupera ${nf1.format(v.multH)} veces las horas que invirtió.`;
  drawChart(v);
}
function drawChart(v){
  const el=$('#chart');const Wc=el.clientWidth,Hc=el.clientHeight;if(!Wc||!Hc)return;
  const pr=MOSTRAR_PRECIO,narrow=Wc<520;
  const inv=pr?v.invCLP:v.hInv,monthly=pr?v.monthly:v.monthlyH;
  const pts=[];for(let m=0;m<=24;m++)pts.push(Math.max(0,m-v.m0)*monthly);
  const ymax=Math.max(inv*1.15,pts[24]*1.05,1);
  const L=narrow?44:62,Rr=16,T=20,B=34,iw=Wc-L-Rr,ih=Hc-T-B;
  const x=m=>L+m/24*iw,y=val=>T+ih-(val/ymax)*ih;
  const fmt=val=>pr?(val>=1e6?'$'+nf.format(Math.round(val/1e6))+' M':'$'+nf.format(Math.round(val))):nf.format(Math.round(val))+' h';
  let s=`<svg viewBox="0 0 ${Wc} ${Hc}" role="img" aria-label="${pr?'Curva del valor acumulado del tiempo liberado frente a la inversión':'Curva de horas recuperadas acumuladas frente a las horas invertidas'}">`;
  for(let i=0;i<=4;i++){const val=ymax*i/4,yy=y(val);s+=`<line class="ax" x1="${L}" x2="${Wc-Rr}" y1="${yy.toFixed(1)}" y2="${yy.toFixed(1)}" opacity="${i?0.5:1}"/>`;if(i)s+=`<text class="axt" x="${L-8}" y="${(yy+4).toFixed(1)}" text-anchor="end">${esc(fmt(val))}</text>`}
  [0,6,12,18,24].forEach(m=>{s+=`<text class="axt" x="${x(m).toFixed(1)}" y="${Hc-10}" text-anchor="middle">${narrow&&m%12?'':(m===0?'Mes 0':m)}</text>`});
  const area=`M${x(0)} ${y(0)} `+pts.map((p,m)=>`L${x(m).toFixed(1)} ${y(p).toFixed(1)}`).join(' ')+` L${x(24)} ${y(0)} Z`;
  s+=`<path d="${area}" style="fill:var(--gain)" opacity=".14"/>`;
  s+=`<path d="M${pts.map((p,m)=>`${x(m).toFixed(1)} ${y(p).toFixed(1)}`).join(' L')}" fill="none" style="stroke:var(--gain)" stroke-width="3" stroke-linejoin="round"/>`;
  s+=`<line x1="${L}" x2="${Wc-Rr}" y1="${y(inv).toFixed(1)}" y2="${y(inv).toFixed(1)}" style="stroke:var(--ink)" stroke-width="2" stroke-dasharray="6 6"/>`;
  s+=`<text class="axt" x="${L+8}" y="${(y(inv)-8).toFixed(1)}" style="fill:var(--ink)">${pr?'Inversión':'Horas invertidas'} ${esc(fmt(inv))}</text>`;
  const pb=pr?v.payback:v.paybackH;
  if(pb&&pb<=24){const px=x(pb),py=y(inv);s+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="#E7B640"/><text class="axt" x="${(px+(px>Wc*0.7?-12:12)).toFixed(1)}" y="${(py+24).toFixed(1)}" text-anchor="${px>Wc*0.7?'end':'start'}" style="fill:var(--pay-t)">Se recupera en el mes ${pb}</text>`}
  s+=`<text class="axt" x="${(x(24)-4).toFixed(1)}" y="${(y(pts[24])-10).toFixed(1)}" text-anchor="end" style="fill:var(--gain-t)">${esc(fmt(pts[24]))} a 24 meses</text>`;
  s+='</svg>';el.innerHTML=s;
}
const chartRO=new ResizeObserver(()=>{if($('#v-valorizacion').classList.contains('on'))drawChart(money())});
chartRO.observe($('#chart'));
$('#adop').addEventListener('input',e=>{S.adop=Number(e.target.value);update()});
$('#fx').addEventListener('input',e=>{const n=Number(e.target.value);if(n>=500&&n<=2000){S.fx=n;update()}});

/* ---------- actualizar todo ---------- */
function update(){
  const r=calc();
  if(S.pdirW==null)S.pdirW=S.pdir;
  S.pdir=Math.min(S.pdirW,r.ppl);
  S.peq=S.peqAuto?Math.max(0,r.ppl-S.pdir):Math.min(S.peq,Math.max(0,r.ppl-S.pdir));
  rings.forEach(ring=>{
    COS.forEach(c=>{ring.el.querySelector(`[data-fill="${c.id}"]`).style.strokeDasharray=`${Math.min(100,S[c.id]/12*100).toFixed(1)} 100`;ring.el.querySelector(`[data-n="${c.id}"]`).textContent=S[c.id]});
    setParts(ring,Math.max(6,Math.min(60,Math.round(r.week/3))));
  });
  $('#c-year').textContent=nf.format(Math.round(r.year));$('#c-fte').textContent=`≈ ${nf1.format(r.fte)} personas a jornada completa`;
  $('#r-week').textContent=nf.format(Math.round(r.week));
  $('#r-year').textContent=nf.format(Math.round(r.year));
  $('#r-fte').textContent=nf1.format(r.fte);
  $('#r-val').textContent=clpM(r.val);$('#r-val-l').textContent=`pesos al año si todo el grupo la usa (≈ ${ufs(r.val)})`;$('#flow-adop').textContent=S.adop;
  $('#hrs-o').textContent=nfh.format(S.hrs)+' h';$('#cost-o').textContent=nfu.format(S.costUF)+' UF · $'+nf.format(costCLP());
  $('#hrs').value=S.hrs;$('#cost').value=Math.round(uf2pos(S.costUF));
  ALL.forEach(c=>{const o=document.querySelector(`[data-pv="${c.id}"]`);if(o)o.textContent=S[c.id]});
  if(heroDone)$('#hero-num').textContent=nf.format(Math.round(r.year));
  $('#hero-note').textContent=`Con ${r.ppl} personas que recuperan ${nfh.format(S.hrs)} horas a la semana. Supuestos editables en la vista Portafolio.`;
  /* programa */
  const g=prog();
  $('#pdir').textContent=S.pdir;$('#peq').textContent=S.peq;
  document.querySelectorAll('#v-programa [data-p][data-d="1"]').forEach(b=>{b.disabled=S.pdir+(b.dataset.p==='peq'?S.peq:(S.peqAuto?0:S.peq))>=r.ppl});
  document.querySelectorAll('#v-programa [data-p][data-d="-1"]').forEach(b=>{b.disabled=S[b.dataset.p]<=0});
  $('#meses').value=S.meses;$('#meses-o').textContent=S.meses===1?'1 mes':`${S.meses} meses`;
  $('#g-hdir').textContent=nfh.format(g.hdP);$('#g-heq').textContent=nfh.format(g.heP);
  $('#g-fac').textContent=nfh.format(g.fac);$('#g-fac-l').textContent=`horas de facilitación (${g.gd} ${g.gd===1?'grupo':'grupos'} de dirección, ${g.ge} de equipos)`;
  $('#g-acomp').textContent=nf.format(g.acompH);
  $('#g-cohort').textContent=`Grupos por nivel: el diagnóstico de cada persona arma ${g.gd} ${g.gd===1?'grupo':'grupos'} de dirección (hasta ${P.grupoDir} personas) y ${g.ge} de equipos (hasta ${P.grupoEq}). Quien parte de cero toma la nivelación; quien ya la usa en su trabajo suma asistentes propios. La clínica individual de 45 minutos cierra las brechas que queden.`;
  const parts=[['Levantamiento',g.wLev,'#C2A57A'],['Dirección',g.wDir,'#E7B640'],['Equipos',g.wEq,'#6DBB78'],['Acompañamiento',g.wAc,'#4FB0C6']].filter(p=>p[1]>0);
  const tot=parts.reduce((a,p)=>a+p[1],0);
  $('#g-weeks').textContent=`Duración estimada: ${tot} semanas, con una sesión por semana (${g.endWeek} de formación y ${g.wAc} de acompañamiento).`;
  $('#tl-bar').innerHTML=parts.map(p=>`<div style="flex-grow:${p[1]};flex-basis:0;background:${p[2]}">${p[1]>=3?p[1]+' sem':''}</div>`).join('');
  $('#tl-leg').innerHTML=parts.map(p=>`<span><span class="sq" style="--c:${p[2]}"></span>${esc(p[0])}</span>`).join('');
  if($('#v-valorizacion').classList.contains('on'))valRender();
  save();
}
function heroCount(){
  const target=Math.round(calc().year),el=$('#hero-num');
  if(fast){el.textContent=nf.format(target);return}
  const t0=performance.now(),d=1700;
  const step=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=nf.format(Math.round(target*e));if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

/* calculadora del portafolio */
$('#people').innerHTML=ALL.map(c=>`<div class="prow" data-row="${c.id}"><span class="dot" style="--c:${c.color}"></span><span class="nm">${esc(c.name)}</span><span class="step"><button type="button" data-d="-1" data-id="${c.id}" aria-label="Una persona menos en ${esc(c.name)}">−</button><span class="num" data-pv="${c.id}"></span><button type="button" data-d="1" data-id="${c.id}" aria-label="Una persona más en ${esc(c.name)}">+</button></span></div>`).join('');
$('#people').addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;const id=b.dataset.id;S[id]=Math.max(0,Math.min(30,S[id]+Number(b.dataset.d)));update()});
$('#hrs').addEventListener('input',e=>{S.hrs=Number(e.target.value);update()});
$('#cost').addEventListener('input',e=>{S.costUF=pos2uf(Number(e.target.value));update()});
$('#reset').addEventListener('click',()=>{const keep={lev:S.lev,mods:S.mods};S=clone(DEF);S.lev=keep.lev;S.mods=keep.mods;update()});
$('#legend').innerHTML=COS.map(c=>`<li><span class="dot" style="--c:${c.color}"></span>${esc(c.name)}</li>`).join('');

/* rutas */
const VIEWS=['inicio','portafolio','levantamiento','programa','valorizacion'];
function route(){
  let v=(location.hash||'#inicio').slice(1);
  if(!VIEWS.includes(v))v='inicio';
  VIEWS.forEach(x=>$('#v-'+x).classList.toggle('on',x===v));
  document.querySelectorAll('.nav a').forEach(a=>{if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(v==='levantamiento')levRender();
  if(v==='programa')progRender();
  if(v==='valorizacion')valRender();
  if(v==='inicio'&&!heroDone){heroDone=true;heroCount()}
  if(!fast){rings.forEach(r=>{if(r.el.offsetParent!==null){const s=r.el.querySelector('svg');s.classList.remove('draw');void s.getBoundingClientRect();s.classList.add('draw')}})}
  window.scrollTo(0,0);
}
buildRing($('#ring-hero'),'hero');
buildRing($('#ring-main'),'main');
const mq=matchMedia('(max-width:600px)');
const fit=()=>document.querySelectorAll('.fig>svg').forEach(v=>v.setAttribute('viewBox',mq.matches?`${CX-245} ${CY-245} 490 490`:`0 0 ${W} ${H}`));
fit();
try{mq.addEventListener('change',fit)}catch(e){mq.addListener(fit)}
if(!S.mods)applyLev();
update();
addEventListener('hashchange',route);
route();
requestAnimationFrame(loop);
}
