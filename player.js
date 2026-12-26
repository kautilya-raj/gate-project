'use strict';
// One review question per subject. These are not tied to unverified lecture timestamps.
const reviews={
 coa:['How many distinct addresses can a 16-bit address bus represent?',['16,384','65,536','32,768'],1,'There are 2¹⁶ possible bit patterns.'],
 os:['Which policy uses a fixed time quantum?',['Round robin','FCFS','Non-preemptive SJF'],0,'Round robin rotates ready processes after a time slice.'],
 cn:['Which layer routes IP packets between networks?',['Transport','Data link','Network'],2,'IP forwarding is a network layer function.'],
 ds:['Which structure follows FIFO order?',['Stack','Queue','Max heap'],1,'A queue removes the earliest inserted item first.'],
 algo:['What is the worst-case time for binary search on a sorted array?',['Θ(n)','Θ(log n)','Θ(1)'],1,'Each comparison discards about half of the remaining items.'],
 dbms:['A minimal superkey is called a…',['Candidate key','Foreign key','Partial dependency'],0,'Removing any attribute would break uniqueness.'],
 cd:['Which compiler phase groups characters into tokens?',['Parsing','Code generation','Lexical analysis'],2,'A lexer produces tokens for the parser.'],
 toc:['What class of languages can a DFA recognize?',['All context-free','Regular','All decidable'],1,'Finite automata recognize exactly the regular languages.'],
 dl:['Which gate outputs 1 for two unequal inputs?',['XOR','AND','XNOR'],0,'Exclusive OR is true when exactly one input is true.'],
 dm:['How many subsets does a set of five elements have?',['10','25','32'],2,'Each of five elements has two choices, giving 2⁵.'],
 la:['Which determinant makes a square matrix singular?',['1','0','−1'],1,'A zero determinant means the matrix has no inverse.'],
 calc:['What is the derivative of x³?',['3x²','x²','3x'],0,'Use the power rule and reduce the exponent by one.'],
 prob:['A fair coin is flipped twice independently. P(two heads)?',['1/2','1/4','3/4'],1,'Multiply the independent probabilities, ½ × ½.'],
 cprog:['Which operator takes the address of a variable in C?',['*','&','%'],1,'Unary & returns the address of its operand.'],
 fc:['What is the index of the first element of a C array?',['0','1','−1'],0,'The index gives the offset from the start.'],
 fem:['What is log₂ 64?',['4','8','6'],2,'2⁶ equals 64.'],
 ga:['A price rises by 20% then falls by 20%. What is the net change?',['No change','4% decrease','4% increase'],1,'Starting at 100 gives 120 and then 96.'],
 va:['Choose the correct word. Each of the students ___ a book.',['has','have','are'],0,'Each is singular.'],
 bcs:['Which is usually volatile memory?',['SSD','ROM','RAM'],2,'Ordinary RAM loses its contents when power is removed.']
};
const cues=[[0,'Binary digits','A bit can be 0 or 1.'],[5,'Place values','Start at 1 on the right. Double each weight as you move left.'],[12,'Select the ones','In 1011 the 4 is skipped. Keep 8, 2 and 1.'],[19,'Add the weights','8 + 2 + 1 = 11 in decimal.'],[25,'Practice with 1101','Use the 8, 4 and 1 positions.']];
const demoQuiz=[
 [11,'What is the weight of the third bit from the right?',['2','4','8'],1,'The first three weights from the right are 1, 2 and 4.'],
 [29,'What is 1101 in decimal?',['11','12','13'],2,'8 + 4 + 0 + 1 = 13.']
];
const stamp=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60));
let cleanup=()=>{};
function stopPlayer(){cleanup();cleanup=()=>{}}
function openStudy(x,dpp=null){
 const demo=!x,vids=demo?[]:x.l.dppVideos.length?x.l.dppVideos:x.ch.dppVideos;
 const solution=dpp!==null&&!!vids[dpp];
 const mediaId=demo?null:solution?vids[dpp]:x.l.videoId;
 const storageKey=demo?'binary':x.key+(solution?'-dpp-'+dpp:'');
 const marks=read('gate_notes_'+storageKey,[]);
 const list=demo?[]:catalog.filter(y=>y.ch===x.ch),idx=list.indexOf(x);
 const title=demo?'Binary to decimal in 32 seconds':solution?'DPP solution '+(dpp+1)+' · '+x.ch.name:x.l.title;
 if(!demo)save('gate_last',x.key);
 main.innerHTML=`<section class="study">
 <a class="back" href="${demo?'#/home':solution?x.url:'#/lectures/'+x.s.id+'/'+x.c}">${icon('left',18)} ${demo?'Home':solution?'Back to lecture':x.s.short+' · '+safe(x.ch.name)}</a>
 <div class="workbench"><div class="screen">
 <div id="media"></div>
 <div class="transport" id="transport"></div>
 <h1>${safe(title)}</h1>
 <div class="lesson-actions">${demo?'<a class="primary" href="#/subjects">Explore all subjects →</a>':`${idx>0?`<a href="${list[idx-1].url}">← Previous</a>`:''}${doneButton(x)}${idx<list.length-1?`<a href="${list[idx+1].url}">Next →</a>`:''}`}</div>
 <p id="sync"></p>
 </div>
 <aside class="panel"><div class="tabs" id="tools"></div><div id="toolBody"></div></aside></div>
 </section>`;
 let video=null,objectURL='',timer,tool='Notes',draft='',manual='',questions=[],answered=new Map(),asked=new Set(),playingBefore=false,tracked=0;
 const media=$('media'),panel=$('toolBody'),controls=$('transport');
 const activeTime=()=>video&&Number.isFinite(video.duration)?video.currentTime:null;
 const saveTime=()=>{
  if(activeTime()!==null&&!demo)save('gate_time_'+storageKey,video.ended?0:video.currentTime);
 };
 function release(){
  clearTimeout(timer);saveTime();playingBefore=false;
  if(video){video.ontimeupdate=null;video.onpause=null;video.onerror=null;video.onloadedmetadata=null;video.pause();video.removeAttribute('src');video.load();video=null}
  if(objectURL){URL.revokeObjectURL(objectURL);objectURL=''}
  media.replaceChildren();
 }
 window.addEventListener('pagehide',saveTime);
 cleanup=()=>{window.removeEventListener('pagehide',saveTime);release()};
 function transport(mode){
  if(demo){controls.innerHTML='<span>Interactive lesson · 2 checkpoints</span><button id="restart">Replay</button>'; $('restart').onclick=()=>{answered.clear();asked.clear();playingBefore=false;tracked=0;video.currentTime=0;video.play().catch(()=>{});showTool('Notes')};return}
  controls.innerHTML=`<button id="switch">${mode==='drive'?'Try direct stream':'Drive player'}</button><button id="openFile">Local video</button><input type="file" id="local" hidden accept="video/*"><a href="${driveView(mediaId)}" target="_blank" rel="noopener">Drive ↗</a><a href="${driveDownload(mediaId)}" target="_blank" rel="noopener">Download</a>`;
  $('switch').onclick=()=>mode==='drive'?native():embed();
  $('openFile').onclick=()=>$('local').click();
  $('local').onchange=e=>{const file=e.target.files[0];if(file)native(file)};
 }
 function embed(){
  release();transport('drive');
  const frame=document.createElement('iframe');frame.title=title;frame.allowFullscreen=true;
  frame.allow='autoplay; fullscreen; encrypted-media';frame.src=driveEmbed(mediaId);media.append(frame);
  $('sync').textContent='Drive controls playback. Enter note times manually or open a local copy for automatic syncing and quiz pauses.';
  questions=[[null,...reviews[x.s.id]]];showTool(tool);
 }
 function native(file){
  release();transport('native');
  const v=video=document.createElement('video');
  v.controls=true;v.playsInline=true;v.preload='auto';v.setAttribute('aria-label',title);
  media.append(v);
  $('sync').textContent=demo?'Select a timestamp to jump. The video pauses for two quick questions.':'Opening video…';
  questions=demo?demoQuiz:[[null,...reviews[x.s.id]]];
  let attempt=0;
  const urls=demo?['assets/binary.mp4']:file?[objectURL=URL.createObjectURL(file)]:[
   'https://drive.usercontent.google.com/download?id='+mediaId+'&export=download&confirm=t',
   'https://drive.google.com/uc?export=download&id='+mediaId
  ];
  function failed(){
   clearTimeout(timer);
   if(video!==v)return;
   if(++attempt<urls.length){load();return}
   if(!demo&&!file){embed();return}
   $('sync').textContent='Could not play this file. Try a browser-compatible MP4.';
  }
  function load(){
   v.onerror=failed;
   if(!demo&&!file)timer=setTimeout(failed,5500);
   v.src=urls[attempt];
  }
  v.onloadedmetadata=()=>{
   clearTimeout(timer);
   if(!demo){
    const resume=Number(read('gate_time_'+storageKey,0));
    if(resume>0&&resume<v.duration-2)v.currentTime=resume;
    questions=[[Math.floor(v.duration*.75),...reviews[x.s.id]]];
    $('sync').textContent='Notes sync to playback. A subject review pauses the video at 75%.';
   }
   tracked=v.currentTime;
   showTool(tool);
   v.play().catch(()=>{});
  };
  v.onpause=saveTime;
  v.ontimeupdate=()=>{
    const now=v.currentTime;
    highlight(now);
    const q=questions.findIndex(([at],i)=>at!=null&&now>=at&&tracked<at&&!asked.has(i)&&!answered.has(i)&&!v.seeking);
    tracked=now;
    if(q!==-1&&!v.paused){
     asked.add(q);playingBefore=true;v.pause();showTool('Quiz');
     panel.querySelectorAll('.question')[q]?.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
    }
  };
  load();showTool(tool);
 }
 function highlight(t){
  if(tool!=='Notes')return;
  const buttons=Array.from(panel.querySelectorAll('[data-at]'));
  const current=buttons.filter(b=>Number(b.dataset.at)<=t).at(-1);
  buttons.forEach(b=>b.classList.toggle('current',b===current));
  if($('now'))$('now').textContent=stamp(t);
 }
 function showTool(name){
  tool=name;
  const tools=demo?['Notes','Quiz']:['Notes','Quiz','Files','Playlist'];
  $('tools').innerHTML=tools.map(t=>`<button aria-pressed="${name===t}">${t}</button>`).join('');
  $('tools').querySelectorAll('button').forEach(b=>b.onclick=()=>showTool(b.textContent));
  if(name==='Files')panel.innerHTML=resources(x);
  if(name==='Playlist')panel.innerHTML=list.map((item,i)=>`<a class="file ${i===idx&&!solution?'active':''}" href="${item.url}">${pad(item.l.num)} · ${safe(item.l.title)}</a>`).join('');
  if(name==='Notes')notes();
  if(name==='Quiz')quiz();
 }
 function notes(){
  const synced=activeTime()!==null;
  const entries=[...(demo?cues:[]),...marks.map(([at,n],i)=>[at,n,'',i])].sort((a,b)=>a[0]-b[0]);
  panel.innerHTML=`<form id="noteForm"><h3>${synced?'Add note at <span id="now">'+stamp(video.currentTime)+'</span>':'Add a timestamped note'}</h3>
   ${synced?'':'<input id="manual" aria-label="Time in minutes and seconds" placeholder="Time (mm:ss)" required pattern="[0-9]+:[0-5][0-9]">'}
   <textarea rows="2" maxlength="1500" aria-label="Note" required placeholder="What do you want to remember?"></textarea>
   <button class="primary">Save note</button></form>
   <h3>${demo?'Lesson timeline':'My notes'}</h3>
   ${entries.length?entries.map(([at,label,body,id])=>`<div class="cue"><button data-at="${at}" ${synced?'':'disabled'}><time>${stamp(at)}</time><span>${safe(label)}${body?`<small>${safe(body)}</small>`:''}</span></button>${id===undefined?'':`<button data-delete="${id}" aria-label="Delete note">${icon('close',16)}</button>`}</div>`).join(''):'<p>Notes are saved in this browser for this video.</p>'}`;
  const form=$('noteForm'),area=form.querySelector('textarea');
  area.value=draft;area.oninput=()=>draft=area.value;
  if(!synced){$('manual').value=manual;$('manual').oninput=e=>manual=e.target.value}
  form.onsubmit=e=>{
   e.preventDefault();if(!draft.trim())return;
   const at=synced?Math.floor(video.currentTime):manual.split(':').reduce((a,v)=>a*60+Number(v),0);
   marks.push([at,draft.trim()]);save('gate_notes_'+storageKey,marks);draft='';manual='';notes();
  };
  panel.querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{video.currentTime=Number(b.dataset.at);highlight(video.currentTime)});
  panel.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Delete this note?')){marks.splice(Number(b.dataset.delete),1);save('gate_notes_'+storageKey,marks);notes()}});
  if(synced)highlight(video.currentTime);
 }
 function quiz(){
  const score=questions.filter((q,i)=>answered.get(i)===q[3]).length;
  panel.innerHTML=`<h3>${demo?'Binary checkpoints':x.s.short+' subject review'} · ${score}/${questions.length} correct</h3>
  ${questions.map(([at,q,choices,correct,why],i)=>`<div class="question">
  <small>${at==null?'Practice':stamp(at)} · Question ${i+1}</small>
  <b>${q}</b>${choices.map((choice,j)=>`<button data-q="${i}" data-answer="${j}" ${answered.has(i)?'disabled':''} class="${!answered.has(i)?'':j===correct?'right':j===answered.get(i)?'wrong':''}">${safe(choice)}</button>`).join('')}
  ${answered.has(i)?`<p role="status"><strong>${answered.get(i)===correct?'Correct.':'Answer — '+safe(choices[correct])+'.'}</strong> ${why}</p>`:''}
  </div>`).join('')}
  ${playingBefore?'<button id="continue" class="primary">Continue video</button>':''}
  ${answered.size===questions.length?'<button id="retry">Try again</button>':''}`;
  panel.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{answered.set(Number(b.dataset.q),Number(b.dataset.answer));quiz()});
  if($('continue'))$('continue').onclick=()=>{playingBefore=false;showTool('Notes');video?.play().catch(()=>{});media.scrollIntoView({block:'nearest'})};
  if($('retry'))$('retry').onclick=()=>{answered.clear();quiz()};
 }
 native();
}
