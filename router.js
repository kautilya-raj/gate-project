'use strict';
function resources(x,mode='all',seen=new Set()){
 const {ch,l}=x;
 const pdfs=l.dppPdfs.length?l.dppPdfs:ch.dppPdfs;
 const vids=l.dppVideos.length?l.dppVideos:ch.dppVideos;
 const row=(id,title)=>`<div class="file"><a href="${driveView(id)}" target="_blank" rel="noopener">${safe(title)}<small>Open PDF ↗</small></a><a aria-label="Download ${safe(title)}" href="${driveDownload(id)}" target="_blank" rel="noopener">↓</a></div>`;
 const notes=mode==='dpp'?'':row(l.notesId,`${pad(l.num)} · ${l.title} — Class notes`);
 if(mode==='notes')return notes;
  const uniquePdfs=pdfs.filter(d=>!seen.has(d.id)&&seen.add(d.id));
  return notes+uniquePdfs.map(d=>row(d.id,d.title)).join('')+vids.map((v,j)=>{
   if(seen.has(v))return '';
   seen.add(v);
   return `<a class="file" href="${x.url}/dpp/${j}">${icon('play',16)} ${safe(l.dppVideos.length?l.title:ch.name)} · Solution ${j+1}</a>`;
  }).join('');
}
function attachments(k){
 const x=catalog.find(x=>x.key===k);
 dialog('Attachments',resources(x));
}
let tab='all';
function lectures(s,c){
 const ch=s.chapters[c];
 main.innerHTML=`<section class="wrap course">
 <a class="back" href="#/subjects">${icon('left',18)} All subjects</a>
 <h1>${safe(s.name)}</h1>
 <div class="course-layout"><aside class="chapters"><h3>Chapters</h3>${s.chapters.map((v,j)=>`<a class="${j===c?'active':''}" href="#/lectures/${s.id}/${j}"><small>${pad(j+1)}</small>${safe(v.name)}</a>`).join('')}</aside>
 <div><select aria-label="Choose chapter" onchange="location.hash='#/lectures/${s.id}/'+this.value">${s.chapters.map((v,j)=>`<option value="${j}" ${j===c?'selected':''}>${pad(j+1)} · ${safe(v.name)}</option>`).join('')}</select>
 <h2>${safe(ch.name)}</h2>
 <div class="tabs" id="filters"></div><div id="rows"></div></div></div></section>`;
 function filter(mode){
  tab=mode;
  $('filters').innerHTML=['All','Videos','Notes','DPP'].map(t=>`<button aria-pressed="${tab===t.toLowerCase()}">${t}</button>`).join('');
  $('filters').querySelectorAll('button').forEach(b=>b.onclick=()=>filter(b.textContent.toLowerCase()));
  const list=catalog.filter(x=>x.ch===ch);
  if(mode==='dpp'||mode==='notes'){
   const seen=new Set();
   $('rows').innerHTML=list.map(x=>resources(x,mode,seen)).join('')||'<p>No practice materials for this chapter.</p>';
   return;
  }
  $('rows').innerHTML=list.map(x=>`<article class="lecture"><a href="${x.url}" class="lecture-title"><span class="symbol">${icon('play',18)}</span><span><small>LECTURE ${pad(x.l.num)}</small>${safe(x.l.title)}</span></a>
   <div class="buttons">${mode==='all'?`<button onclick="attachments('${x.key}')">Attachments</button>`:''}${doneButton(x)}</div></article>`).join('');
 }
 filter(tab);
}
function route(){
 if($('popup').open)$('popup').close();
 stopPlayer();
 const [dest,id,chapter,num,type,which]=location.hash.replace(/^#\/?/,'').split('/');
 const s=SUBJECTS.find(x=>x.id===id),c=Number(chapter);
 let page=dest;
 if(page==='batches')page='subjects';
 if(!['subjects','progress','demo','lectures','player'].includes(page))page='home';
 if(['player','lectures'].includes(page)&&!s?.chapters[c])page='subjects';
 const x=catalog.find(x=>x.s===s&&x.c===c&&x.l.num===Number(num));
 if(page==='player'&&!x)page='lectures';
 const before=document.body.dataset.page;
 document.body.dataset.page=page;
 document.querySelectorAll('nav a').forEach(a=>{
  const current=page==='home'||page==='progress'?page:page==='demo'?'home':'subjects';
  if(a.hash==='#/'+current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 if(s)featured=SUBJECTS.indexOf(s);
 if(page==='home')home();
 if(page==='subjects'||page==='progress')library(page==='progress');
 if(page==='lectures'){if(before!=='lectures')tab='all';lectures(s,c)}
 if(page==='player')openStudy(x,type==='dpp'?Number(which):null);
 if(page==='demo')openStudy(null);
 if(!reduced.matches)main.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:305,easing:'ease-out'});
 document.title=(page==='demo'?'Binary lesson':s?s.name:page==='home'?'GATE CS & IT':page==='progress'?'My progress':'Subjects')+' · GATE Studio';
 window.scrollTo(0,0);
 main.focus({preventScroll:true});
 updateMotion();
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#/"]');
 if(a&&a.hash===location.hash&&!e.ctrlKey&&!e.metaKey){e.preventDefault();route()}
});
window.addEventListener('hashchange',route);
if(!location.hash)history.replaceState(null,'','#/home');
route();
