(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');
const F=window.__FLUX_FILES__||{};
const load=async(p,j)=>{const t=location.protocol==='file:'&&p in F?F[p]:await fetch(p).then(r=>{if(!r.ok)throw Error(p);return r.text()});return j?JSON.parse(t):t};
const ls={get(k,d){try{const v=localStorage.getItem('flux:'+k);return v===null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('flux:'+k,JSON.stringify(v))}catch{}}};
const ph=t=>`<span class="ph">${esc(t)}</span>`;
const link=(u,t,c='btn')=>u&&u!=='#'?`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`:`<span class="${c} off">${esc(t)} (enlace pendiente)</span>`;
const app=$('#app');let SITE,EPS,BIB,cleanup=null;
const flat=()=>EPS.arcs.flatMap(a=>a.episodes.filter(e=>e.file&&e.status!=='draft').map(e=>({...e,arc:a})));
const etitle=e=>e.title||'[Título pendiente]';
const pct=k=>Math.round((ls.get('pos:'+k,0))*100);

const episodeList=a=>`<ul class="eps editorial-list">${a.episodes.map((e,i)=>{const n=String(i+1).padStart(2,'0'),draft=!e.file||e.status==='draft',label=`<span class="n">${n}</span><span class="episode-name"><small>EPISODIO ${n}</small><strong>${esc(etitle(e))}</strong></span><span class="p">${draft?'EN DESARROLLO':pct(a.id+'/'+e.id)?pct(a.id+'/'+e.id)+'% LEÍDO':'PUBLICADO'}</span><span class="arrow" aria-hidden="true">${draft?'—':'↗'}</span>`;return `<li>${draft?`<div class="episode-draft">${label}</div>`:`<a href="#/leer/${a.id}/${e.id}">${label}</a>`}</li>`}).join('')}</ul>`;
function home(){
 const a=EPS.arcs[0],f=flat()[0],last=ls.get('last'),le=last&&flat().find(e=>e.arc.id+'/'+e.id===last);
 return `<div class="home"><section class="wrap hero"><div class="hero-copy"><div class="eyebrow"><span class="dot"></span> CIENCIA FICCIÓN FANTÁSTICA <span class="rule"></span> OBRA ORIGINAL</div><h1>FLUX<span>.</span></h1><div class="hero-tagline">El equilibrio universal<br>tiene un precio.</div><p class="syn">${esc(SITE.home.synopsis)}</p><div class="acts"><a class="btn" href="#/leer/${f.arc.id}/${f.id}">Comenzar a leer <span>↗</span></a><a class="btn alt" href="#/universo">Explorar el universo</a>${le&&pct(last)>0&&pct(last)<98?`<a class="continue" href="#/leer/${last}">Continuar lectura · ${pct(last)}%</a>`:''}</div><div class="hero-meta"><span>ARCO 01 / ${esc(a.title.toUpperCase())}</span><span>ACCESO LIBRE</span></div></div><div class="hero-poster"><div class="poster-caption"><span>ARCHEON</span><span>01 / FLUJO</span></div><img src="assets/emblema.webp" class="poster-emblem" alt="Escudo de Archeon"><div class="poster-type">EL EQUILIBRIO<br>ES DE TODOS<span>.</span></div><div class="poster-bottom"><span>CONTRIBUCIÓN AL<br>EQUILIBRIO UNIVERSAL</span><span class="barcode" aria-hidden="true"></span></div></div></section><div class="hazard" aria-hidden="true"></div><section class="wrap directory"><div class="section-head"><div><div class="eyebrow">ARCHEON / DIRECTORIO</div><h2>Explora FLUX</h2></div></div><div class="directory-links">${[['01','historia','Episodios','Elementary Lessons'],['02','personajes','Personajes','Expedientes de ciudadanos'],['03','universo','Universo','Archivo institucional'],['04','biblia','Biblia del Flujo','Investigaciones científicas'],['05','comunidad','Comunidad','Comunicaciones y Discord'],['06','sobre','Sobre FLUX','Información del proyecto']].map(([n,r,t,d])=>`<a href="#/${r}"><span class="directory-no">${n}</span><span><strong>${t}</strong><small>${d}</small></span><span class="arrow" aria-hidden="true">↗</span></a>`).join('')}</div></section></div>`;
}
function story(){return `<div class="wrap page"><div class="eyebrow">ARCHIVO NARRATIVO / 01</div><h2>Episodios</h2>${EPS.arcs.map(a=>`<section class="catalog"><h3>${esc(a.title)}</h3><p class="lead">${esc(a.synopsis||'')}</p>${episodeList(a)}</section>`).join('')}</div>`;}
const UP='A-ZÁÉÍÓÚÜÑ';
function parseScript(md){
 const noteMatch=md.match(/<!-- archive-note:start -->([\s\S]*?)<!-- archive-note:end -->/);
 const note=noteMatch?noteMatch[1].trim().split(/\r?\n\s*\r?\n/):[];
 if(noteMatch)md=md.replace(noteMatch[0],'');
 const L=md.replace(/<!--[^]*?-->/g,'').replace(/\r/g,'').split('\n'),out=[];let title='',dlg=false,m;
 for(const raw of L){let l=raw.trim().replace(/\\\*/g,'*').replace(/&#x20;|&nbsp;/g,' ').replace(/\\$/,'').trim();if(!l){dlg=false;continue;}
 if(/^#\s+FLUX$/i.test(l)||/^\*\*FLUX\*\*$/i.test(l)||/^\*\*ARCO\s+\d/i.test(l))continue;
 if(m=l.match(/^\*\*Episodio\s+\d+:\s*(.*?)\*\*$/i)){title=m[1];continue;}
 if(m=l.match(/^#\s+(.+)/)){title=m[1];continue;}
 if(m=l.match(/^\*\*([^*]+?)\*\*\s*:?\s*(.+)$/)){if(m[1].endsWith(':')||/^[A-ZÁÉÍÓÚÜÑ?0-9 .()’'-]+$/.test(m[1])){out.push(['char',m[1].replace(/:$/,'')],['dlg',m[2].replace(/^:\s*/, '')]);continue;}}
 if(m=l.match(/^\*\*([^*]+)\*\*$/)){out.push([/^V[IÍ]CTIMAS RESTANTES/i.test(m[1])?'trans':/^[A-ZÁÉÍÓÚÜÑ0-9 :.,—–-]+$/.test(m[1])?'scene':'desc',m[1]]);continue;}
 if(/^(##\s+|(INT|EXT|INT\.?\/EXT|I\/E)\b[.\s])/i.test(l)){out.push(['scene',l.replace(/^##\s+/, '')]);continue;}
 if(l[0]==='>'){out.push(['trans',l.replace(/^>\s*/, '')]);continue;}
 if(m=l.match(/^@?([A-ZÁÉÍÓÚÜÑ?][A-ZÁÉÍÓÚÜÑ?0-9 .()’'-]{0,45}):\s*(.+)$/)){out.push(['char',m[1]],['dlg',m[2]]);continue;}
 if(l[0]==='@'){out.push(['char',l.slice(1)]);dlg=true;continue;}
 if(/^[A-ZÁÉÍÓÚÜÑ0-9 .—–-]{3,}$/.test(l)){out.push(['scene',l]);continue;}
 if(l[0]==='*'&&!l.endsWith('*'))l+='*';
 out.push([dlg?'dlg':'desc',l]);
 }return {title,out,note};
}
async function reader(aid,eid){
  const all=flat(),i=all.findIndex(e=>e.arc.id==aid&&e.id==eid);if(i<0)return nf();
  const e=all[i],key=aid+'/'+eid;let md=null;try{md=await load(e.file)}catch{}
  const body=md===null?`<p class="s-desc">No se encontró el archivo <code>${esc(e.file)}</code>. Revisa la ruta en content/episodes.json.</p>`
   :parseScript(md).out.map(([t,x])=>`<div class="s-${t}">${inl(x)}</div>`).join('');
  const ttl=(md&&parseScript(md).title)||etitle(e);
  const note=md===null?[]:parseScript(md).note;
  const noteHtml=note.length?`<aside class="archive-note">${note.map(p=>`<p>${esc(p)}</p>`).join('')}</aside>`:'';
  document.body.dataset.rt=ls.get('theme','dark');document.body.classList.add('reading');
  const nav=(x,l)=>x?`<a class="btn alt" href="#/leer/${x.arc.id}/${x.id}">${l}</a>`:'<span></span>';
  app.innerHTML=`<div class="rbar"><a class="btn sm alt" href="#/historia">← Catálogo</a><span class="rt">${esc(e.arc.title)} · Ep. ${i+1} · ${esc(etitle(e))}</span>
  <div class="ctl"><button class="btn sm" id="fm" aria-label="Reducir texto">A−</button><button class="btn sm" id="fp" aria-label="Aumentar texto">A+</button><button class="btn sm" id="th">Claro/Oscuro</button><button class="btn sm" id="fo">Sin distracciones</button></div></div>
  <div class="prog" role="progressbar" aria-label="Progreso de lectura"><i id="pb"></i></div>
  <article class="doc" style="--fs:${ls.get('fs',18)}px"><h1>${esc(ttl)}</h1>${noteHtml}${body}</article>
  <nav class="pn">${nav(all[i-1],'← Episodio anterior')}${nav(all[i+1],'Episodio siguiente →')}</nav>`;
  const doc=$('.doc');
  $('#fm').onclick=()=>fs(-2);$('#fp').onclick=()=>fs(2);
  const fs=d=>{const v=Math.max(14,Math.min(30,ls.get('fs',18)+d));ls.set('fs',v);doc.style.setProperty('--fs',v+'px')};
  $('#th').onclick=()=>{const t=ls.get('theme','dark')=='dark'?'light':'dark';ls.set('theme',t);document.body.dataset.rt=t};
  const foc=on=>{document.body.classList.toggle('focus',on)};
  $('#fo').onclick=()=>foc(true);$('#exitfocus').onclick=()=>foc(false);
  const key2=ev=>{if(ev.key==='Escape')foc(false)};addEventListener('keydown',key2);
  const p0=ls.get('pos:'+key,0);
  requestAnimationFrame(()=>{if(p0>.01&&p0<.98)scrollTo(0,p0*(document.documentElement.scrollHeight-innerHeight));
    let t=0;const on=()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;const mx=document.documentElement.scrollHeight-innerHeight,p=mx>0?Math.min(1,scrollY/mx):1;const bar=$('#pb');if(!bar)return;bar.style.width=p*100+'%';ls.set('pos:'+key,p);ls.set('last',key)})};
    addEventListener('scroll',on,{passive:true});on();cleanup=()=>{removeEventListener('scroll',on);removeEventListener('keydown',key2);document.body.classList.remove('focus','reading');delete document.body.dataset.rt};});
  document.title=`${etitle(e)} — FLUX`;
}
function chars(){
  return `<div class="wrap page"><div class="eyebrow">ARCHIVO DE CIUDADANOS / 02</div><h2>Personajes</h2><p class="lead">${esc(SITE.characters.intro)}</p><div class="grid" style="margin-top:28px">`+SITE.characters.list.map(c=>`<article class="panel"><div class="art">${c.image?`<img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy">`:'[Ilustración pendiente]'}</div>
  <h3>${c.placeholder?ph(c.name):esc(c.name)}</h3>${c.role?`<p class="ph">${esc(c.role)}</p>`:''}<p>${c.placeholder?ph(c.bio):inl(c.bio)}</p></article>`).join('')+`</div></div>`;
}
function universe(){
  return `<div class="wrap page"><div class="eyebrow">ARCHIVO INSTITUCIONAL / 03</div><h2>Universo</h2><p class="lead">${esc(SITE.universe.intro)}</p><div class="grid" style="margin-top:28px;grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">`+SITE.universe.sections.map(s=>`<section class="panel"><h3>${esc(s.title)}</h3><p>${s.placeholder?ph(s.text):inl(s.text)}</p></section>`).join('')+`</div></div>`;
}
function md2html(md){
  const L=md.replace(/\r/g,'').split('\n');let h='',i=0,pa=[],m;
  const il=s=>{const mt=[];let t=esc(s).replace(/\$([^$\n]+?)\$/g,(_,x)=>{mt.push(x);return '\u0000'+(mt.length-1)+'\u0000'});
    t=t.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');return t.replace(/\u0000(\d+)\u0000/g,(_,n)=>`<span class="math" data-m="${mt[n]}"></span>`)};
  const fl=()=>{if(pa.length){h+=`<p>${il(pa.join(' '))}</p>`;pa=[]}};
  while(i<L.length){const l=L[i];
    if(!l.trim()){fl();i++;continue}
    if(m=l.match(/^(#{1,4})\s+(.*)/)){fl();const n=m[1].length+1;h+=`<h${n}>${il(m[2])}</h${n}>`;i++;continue}
    if(l.startsWith('$$')){fl();let s=l.slice(2);while(!s.includes('$$')&&++i<L.length)s+=' '+L[i];i++;h+=`<div class="math" data-d="1" data-m="${esc(s.split('$$')[0].trim())}"></div>`;continue}
    if(l.startsWith('|')&&/^\|?[\s:|-]+\|?$/.test(L[i+1]||'')){fl();const row=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
      let t='<div class="tw"><table><thead><tr>'+row(l).map(c=>`<th>${il(c)}</th>`).join('')+'</tr></thead><tbody>';i+=2;
      while(i<L.length&&L[i].startsWith('|')){t+='<tr>'+row(L[i]).map(c=>`<td>${il(c)}</td>`).join('')+'</tr>';i++}h+=t+'</tbody></table></div>';continue}
    if(/^(-|\d+\.)\s/.test(l)){fl();const o=/^\d/.test(l)?'ol':'ul';h+=`<${o}>`;while(i<L.length&&/^(-|\d+\.)\s/.test(L[i])){h+=`<li>${il(L[i].replace(/^(-|\d+\.)\s/,''))}</li>`;i++}h+=`</${o}>`;continue}
    if(l[0]=='>'){fl();h+=`<blockquote>${il(l.replace(/^>\s?/,''))}</blockquote>`;i++;continue}
    pa.push(l.trim());i++;
  }
  fl();return h;
}
async function math(root){
  const els=$$('.math',root);if(!els.length)return;
  try{if(!window.katex)await new Promise((ok,no)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css';document.head.appendChild(l);
    const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
    els.forEach(e=>katex.render(e.dataset.m,e,{displayMode:!!e.dataset.d,throwOnError:false}))}
  catch{els.forEach(e=>{e.textContent=e.dataset.m;e.style.fontFamily='monospace'})}
}
async function biblia(id){
  const P=BIB.papers||[];
  if(id){const p=P.find(x=>x.id==id);if(!p)return nf();let md='';try{md=await load(p.file)}catch{md='*No se encontró el archivo de esta investigación.*'}
    app.innerHTML=`<div class="wrap page"><a class="btn sm alt" href="#/biblia">← Biblia del Flujo</a><article class="paper" style="margin-top:24px"><h2>${esc(p.title)}</h2>
    <div class="meta">${esc((p.authors||[]).join(', '))} · ${esc(p.date||'')} · ${esc(p.discipline||'')}</div>${p.abstract?`<p><b>Resumen.</b> ${esc(p.abstract)}</p>`:''}${md2html(md)}</article></div>`;
    math(app);document.title=p.title+' — Biblia del Flujo';return}
  const ds=[...new Set(P.map(p=>p.discipline).filter(Boolean))].sort();
  app.innerHTML=`<div class="wrap page"><h2>La Biblia del Flujo</h2><p class="lead">${esc(BIB.intro||'')}</p>`+(P.length?`<div class="filters"><input id="q" type="search" placeholder="Buscar por título o autor" aria-label="Buscar"><select id="d" aria-label="Disciplina"><option value="">Todas las disciplinas</option>${ds.map(d=>`<option>${esc(d)}</option>`).join('')}</select></div><ul class="eps" id="bl"></ul>`
   :`<div class="panel" style="margin-top:28px"><h3>Archivo en preparación</h3><p class="ph">Todavía no hay investigaciones publicadas. Cuando se añadan, aparecerán aquí organizadas por disciplina, autor y fecha.</p></div>`)+`</div>`;
  if(P.length){const draw=()=>{const q=$('#q').value.toLowerCase(),d=$('#d').value;
    $('#bl').innerHTML=P.filter(p=>(!d||p.discipline==d)&&(p.title+(p.authors||[]).join(' ')).toLowerCase().includes(q)).sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(p=>`<li><a href="#/biblia/${esc(p.id)}"><span class="n">${esc(p.date||'')}</span><span>${esc(p.title)}<br><small class="p">${esc((p.authors||[]).join(', '))}</small></span><span class="p">${esc(p.discipline||'')}</span></a></li>`).join('')||'<li class="ph" style="padding:14px">Sin resultados.</li>'};
    $('#q').oninput=draw;$('#d').onchange=draw;draw()}
}
function community(){
  const c=SITE.community;
  return `<div class="wrap page"><div class="eyebrow">COMUNICACIONES / 04</div><h2>Comunidad</h2><p class="lead">${esc(c.intro)}</p><div class="grid" style="margin-top:28px;grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">
  <section class="panel"><h3>Discord oficial</h3><p>Opcional. Puedes leer todo FLUX sin entrar al servidor.</p>${link(c.discord,'Unirse a Discord')}</section>
  <section class="panel"><h3>Redes sociales</h3><p style="display:flex;gap:8px;flex-wrap:wrap">${c.socials.map(s=>link(s.url,s.name,'btn alt sm')).join('')}</p></section>
  <section class="panel"><h3>Colaborar</h3><p>${c.collab_placeholder?ph(c.collab):inl(c.collab)}</p></section></div></div>`;
}
function about(){
  const a=SITE.about;
  return `<div class="wrap page"><h2>Sobre el proyecto</h2><div style="max-width:68ch">${a.sections.map(s=>`<h3>${esc(s.title)}</h3><p>${s.placeholder?ph(s.text):inl(s.text)}</p>`).join('')}</div></div>`;
}
const nf=()=>{app.innerHTML=`<div class="wrap page"><h2>Página no encontrada</h2><p><a href="#/">Volver al inicio</a></p></div>`};
const titles={'':'FLUX — Historia original de SPARTAC',historia:'Historia',personajes:'Personajes',universo:'Universo',biblia:'La Biblia del Flujo',comunidad:'Comunidad',sobre:'Sobre el proyecto'};
async function route(){
  if(cleanup){cleanup();cleanup=null}
  let [r='',a,b]=location.hash.replace(/^#\/?/,'').split('/');if(r==='episodios')r='historia';
  $$('#nav a').forEach(x=>{const active=x.dataset.r===r||(r==='leer'&&x.dataset.r==='historia');x.classList.toggle('on',active);if(active)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});
  $('#nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false');
  document.title=(titles[r]&&r?titles[r]+' — FLUX':titles['']);
  window.scrollTo(0,0);
  if(r=='leer')return reader(a,b);
  if(r=='biblia')return biblia(a);
  const pg={'':home,historia:story,personajes:chars,universo:universe,comunidad:community,sobre:about}[r];
  pg?app.innerHTML=pg():nf();app.focus({preventScroll:true});window.scrollTo(0,0);
}
$('.menu').onclick=e=>{const o=$('#nav').classList.toggle('open');e.target.setAttribute('aria-expanded',o)};
(async()=>{try{[SITE,EPS,BIB]=await Promise.all([load('content/site.json',1),load('content/episodes.json',1),load('content/biblia/index.json',1)]);
  addEventListener('hashchange',route);route()}
 catch(e){app.innerHTML=`<div class="wrap page"><h2>No se pudo cargar el contenido</h2><p>Si abriste index.html haciendo doble clic, ábrelo desde GitHub Pages o con un servidor local (los navegadores bloquean la lectura de archivos locales). Archivo con problema: ${esc(e.message)}</p></div>`}})();
})();
