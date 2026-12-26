'use strict';
const $=id=>document.getElementById(id);
const main=$('content');
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const pad=n=>String(n).padStart(2,'0');
const glyphs={
  play:'M6 4v16l14-8z',pause:'M8 5v14M16 5v14',
  right:'M4 12h16m-6-6 6 6-6 6',left:'M20 12H4m6-6-6 6 6 6',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
  mute:'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',sound:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12',
  close:'M6 6l12 12M18 6 6 18',check:'M4 12l5 5L20 6',
  book:'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14',
  video:'M3 4h18v16H3ZM10 9l5 3-5 3Z',progress:'M3 12a9 9 0 1 0 9-9M3 7l1-1M7 4l1-.5M8 12l3 3 5-6',
  coa:'M5 5h14v14H5ZM9 9h6v6H9ZM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
  os:'M2 4h20v13H2Zm6 17h8m-4-4v4M6 8l2 2-2 2m5 0h4',
  cn:'M9 2h6v6H9ZM2 16h6v6H2Zm14 0h6v6h-6ZM12 8v4m-7 4v-4h14v4',
  ds:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  algo:'M4 8a3 3 0 1 0 0-6 3 3 0 1 0 0 6Zm16 7a3 3 0 1 0 0-6 3 3 0 1 0 0 6ZM4 22a3 3 0 1 0 0-6 3 3 0 1 0 0 6ZM7 6l10 5M7 18l10-5M4 8v8',
  dbms:'M3 6a9 4 0 1 0 18 0A9 4 0 1 0 3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
  code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  math:'M18 4H6l7 8-7 8h12',grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z'
};
function icon(k,size=20){
 return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='pause'?3:1.7}" stroke-linejoin="round" stroke-linecap="round"><path d="${glyphs[k]||glyphs.grid}"/></svg>`;
}
const headings=['Computer|Architecture','Operating|Systems','Computer|Networks','Data|Structures','Algorithms','Database|Management','Compiler|Design','Theory of|Computation','Digital|Logic','Discrete|Mathematics','Linear|Algebra','Calculus &|Optimization','Probability &|Statistics','C Programming','Fundamentals|of C','Engineering|Mathematics','General|Aptitude','Verbal|Aptitude','Computer|Fundamentals'];
const colors=['#a6a0ff','#65d6ff','#67e5cb','#ffc080','#f691c9','#8badff'];
const symbol=i=>['coa','os','cn','ds','algo','dbms','code','algo','coa','math','grid','math','algo','code','code','math','grid','book','os'][i];
const key=(s,c,l)=>`${s.id}__${c}__${l.num}`;
const catalog=SUBJECTS.flatMap((s,i)=>s.chapters.flatMap((ch,c)=>ch.lectures.map(l=>({
 s,i,ch,c,l,key:key(s,c,l),url:`#/player/${s.id}/${c}/${l.num}`
}))));
function read(k,fallback){try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{notify('Device storage unavailable. Changes will only last this session.');return false}}
let toastTimer;
function notify(message){$('toast').textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',3300)}
const done=read('parakram_progress',{});
const stats=s=>{
 const list=catalog.filter(x=>!s||s===x.s),completed=list.filter(x=>done[x.key]).length;
 return {total:list.length,completed,pct:Math.round(completed/list.length*100)};
};
function toggleDone(k){
 if(done[k])delete done[k];else done[k]=1;
 save('parakram_progress',done);
 document.querySelectorAll('[data-done]').forEach(b=>{
  b.setAttribute('aria-pressed',!!done[b.dataset.done]);b.innerHTML=icon('check',16)+(done[b.dataset.done]?'Completed':'Mark done');
 });
}
const doneButton=x=>`<button data-done="${x.key}" aria-pressed="${!!done[x.key]}" onclick="toggleDone(this.dataset.done)">${icon('check',16)}${done[x.key]?'Completed':'Mark done'}</button>`;
const lastStudy=()=>catalog.find(x=>x.key===read('gate_last',''));
let featured=0;
function home(){
 main.innerHTML=`<div class="hero">
   <div id="feature" aria-live="polite"></div>
   <div class="scene-controls"><button id="motion"></button><input type="range" id="scrub" aria-label="Background video position" min="0" max="1000" value="0"></div>
   <section class="rail"><div class="rail-top"><h2>Explore subjects</h2>
   <div><span id="counter"></span><button aria-label="Previous subject" onclick="choose(featured-1)">${icon('left')}</button><button aria-label="Next subject" onclick="choose(featured+1)">${icon('right')}</button></div></div>
   <div id="strip"></div></section>
 </div>
 <section class="below wrap"><div class="eyebrow">GATE CS &amp; IT</div><h2>All subjects</h2>${grid()}</section>`;
 $('strip').innerHTML=SUBJECTS.map((s,i)=>`<button class="tile" style="--tone:${colors[i%6]}" onclick="choose(${i})"><span class="symbol">${icon(symbol(i),23)}</span><span>${headings[i].replace('|',' ')}<small>${stats(s).total} lectures</small></span></button>`).join('');
 $('motion').onclick=()=>{motion=!motion;updateMotion()};
 $('scrub').oninput=e=>{motion=false;updateMotion();if(isFinite(film.duration))film.currentTime=film.duration*e.target.value/1000};
 choose(featured,true);
}
film.ontimeupdate=()=>{if($('scrub')&&film.duration)$('scrub').value=Math.round(film.currentTime/film.duration*1000)};
function choose(idx,initial=false){
 featured=(idx+SUBJECTS.length)%SUBJECTS.length;
 const s=SUBJECTS[featured],st=stats(s),last=lastStudy();
 const title=s.id==='coa'?['GATE']:headings[featured].split('|');
 const resume=last?.s===s&&!done[last.key];
 $('feature').innerHTML=`<div class="eyebrow"><i></i> GATE CS &amp; IT <em></em> ${s.short}</div>
 <h1 class="${title.some(t=>t.length>11)?'long':''}">${title.length>1?title[0]+'<br>':''}<span>${title.at(-1)}</span></h1>
 <div class="metrics"><span>${icon('book',18)}${s.chapters.length} chapter${s.chapters.length===1?'':'s'}</span><span>${icon('video',18)}${st.total} lectures</span><span>${icon('progress',18)}${st.pct}% complete</span></div>
 <div class="actions"><a class="primary" href="${resume?last.url:'#/lectures/'+s.id+'/0'}">${resume?'Resume lecture':'Start learning'} ${icon('right')}</a><a class="ghost" href="#/demo">${icon('play',16)} Interactive demo</a></div>`;
 $('counter').textContent=pad(featured+1)+' / '+SUBJECTS.length;
 const strip=$('strip'),active=strip.children[featured];
 Array.from(strip.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===featured));
 const left=active.offsetLeft-strip.offsetLeft;
 if(initial||left<strip.scrollLeft||left+active.offsetWidth>strip.scrollLeft+strip.clientWidth+1)
  strip.scrollTo({left:Math.max(0,left-(strip.clientWidth-active.offsetWidth)/2),behavior:initial||reduced.matches?'instant':'smooth'});
 if(!initial&&!reduced.matches)$('feature').animate([{opacity:.2,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:340});
 selectScene(featured);
}
function grid(){
 return `<div class="grid">${SUBJECTS.map((s,i)=>{
  const st=stats(s);
  return `<a href="#/lectures/${s.id}/0" style="--tone:${colors[i%6]}"><span class="symbol">${icon(symbol(i),24)}</span><b>${safe(s.name)}</b><small>${st.completed} / ${st.total} lectures · ${s.chapters.length} chapters</small><progress value="${st.completed}" max="${st.total}"></progress></a>`;
 }).join('')}</div>`;
}
function library(progress){
 const st=stats(),last=lastStudy();
 main.innerHTML=`<section class="wrap"><div class="eyebrow">Parakram GATE 2026</div><h1>${progress?'My progress':'All subjects'}</h1>
 ${progress?`<div class="summary"><b>${st.pct}% complete</b><span>${st.completed} of ${st.total} lectures · ${SUBJECTS.filter(s=>stats(s).completed).length} of 19 subjects started</span><progress value="${st.completed}" max="${st.total}"></progress><small>Saved in this browser</small></div>`:''}
 ${last?`<a class="resume" href="${last.url}">${icon('play',16)} Last lecture · ${last.s.short} / ${safe(last.l.title)} ${icon('right')}</a>`:''}
 ${grid()}</section>`;
}
function dialog(title,body){
 $('dialogTitle').textContent=title;
 $('dialogBody').innerHTML=body;
 if(!$('popup').open)$('popup').showModal();
}
function search(){
 dialog('Search lectures','<input id="query" type="search" aria-label="Search subjects, chapters or lectures" placeholder="Try DBMS, cache or scheduling"><div id="results"></div>');
 const input=$('query');input.focus();
 input.oninput=()=>{
  const q=input.value.trim().toLowerCase();
  const hits=q?catalog.filter(({s,ch,l})=>[s.short,s.name,ch.name,l.title].some(t=>t.toLowerCase().includes(q))).sort((a,b)=>Number(b.s.short.toLowerCase()===q)-Number(a.s.short.toLowerCase()===q)).slice(0,40):[];
  $('results').innerHTML=!q?'<p>Search across all 19 subjects.</p>':hits.length?hits.map(x=>`<a href="${x.url}" onclick="$('popup').close()">${safe(x.l.title)}<small>${x.s.short} · ${safe(x.ch.name)} · Lecture ${x.l.num}</small></a>`).join(''):'<p>No lectures found. Try a different term.</p>';
 };
 input.oninput();
 $('dialogBody').onkeydown=e=>{
  const links=Array.from($('results').children).filter(a=>a.href);
  if(e.key==='Enter'&&e.target===input)links[0]?.click();
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();const next=links.indexOf(e.target)+(e.key==='ArrowDown'?1:-1);
   (next<0?input:links[next])?.focus();
  }
 };
}
$('popup').onclose=()=>{$('dialogBody').onkeydown=null};
$('popup').onclick=e=>{if(e.target===$('popup'))$('popup').close()};
$('search').onclick=search;
document.querySelectorAll('[data-icon]').forEach(b=>b.innerHTML=icon(b.dataset.icon));
function soundButton(){
 const b=$('sound');b.innerHTML=icon(soundOn?'sound':'mute');b.setAttribute('aria-pressed',soundOn);
 b.title=soundOn?'Mute sound effects':'Enable sound effects';b.setAttribute('aria-label',b.title);
}
$('sound').onclick=()=>{soundOn=!soundOn;soundButton()};soundButton();
function themeButton(){
 const light=document.documentElement.dataset.theme==='light';
 $('theme').innerHTML=icon(light?'moon':'sun');$('theme').title=light?'Use dark theme':'Use light theme';
}
try{document.documentElement.dataset.theme=localStorage.getItem('olp_theme')||'dark'}catch{}
$('theme').onclick=()=>{toggleTheme();themeButton()};themeButton();
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$('popup').open)search();return}
 if($('popup').open||e.target.closest('input,textarea,video,select,button'))return;
 if(document.body.dataset.page==='home'&&['ArrowRight','ArrowLeft'].includes(e.key))choose(featured+(e.key==='ArrowRight'?1:-1));
});
