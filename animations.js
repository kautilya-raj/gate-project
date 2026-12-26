const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const film = document.getElementById('orbit');
const stage = document.getElementById('stage');
let motion = !reduced.matches, scrubbing = false, scrubEnd, soundOn = false, audioCtx;
function updateMotion() {
  const onHome = document.body.dataset.page === 'home';
  stage.hidden = !onHome;
  if (onHome && motion && !scrubbing && !document.hidden && scrollY < innerHeight) {
    film.play().catch(() => {});
  } else film.pause();
  const btn = document.getElementById('motion');
  if (btn) {
    btn.innerHTML = icon(motion ? 'pause' : 'play');
    btn.title = motion ? 'Pause background video' : 'Play background video';
    btn.setAttribute('aria-label',btn.title);
  }
}
document.addEventListener('visibilitychange', updateMotion);
reduced.addEventListener('change',()=>{motion=!reduced.matches; updateMotion()});
addEventListener('pointermove',e=>{
  if (!motion || stage.hidden || e.pointerType !== 'mouse') return;
  stage.style.setProperty('--dx', (e.clientX / innerWidth - .5) * 28 + 'px');
  stage.style.setProperty('--dy', (e.clientY / innerHeight - .5) * 22 + 'px');
},{passive:true});
addEventListener('scroll',()=>{
  if (stage.hidden || !motion || !Number.isFinite(film.duration)) return;
  scrubbing=true;
  film.pause();
  film.currentTime=Math.min(1,Math.max(0,scrollY / innerHeight))*(film.duration-.06);
  clearTimeout(scrubEnd);
  scrubEnd=setTimeout(()=>{scrubbing=false;updateMotion()},240);
},{passive:true});
function selectScene(i) {
  stage.style.setProperty('--hue', (i*48)%360+'deg');
  if (motion && Number.isFinite(film.duration)) film.currentTime=(i*.189%1)*film.duration;
}
// A quiet, non-musical click. No audio starts until the user opts in.
function tick() {
  if(!soundOn || !window.AudioContext)return;
  audioCtx ??= new AudioContext();
  if(audioCtx.state==='suspended')audioCtx.resume();
  const b=audioCtx.createBuffer(1,Math.floor(audioCtx.sampleRate*.042),audioCtx.sampleRate);
  const samples=b.getChannelData(0);
  for(let i=0;i<samples.length;i++) samples[i]=(Math.random()-.5)*.26*Math.exp(-8*i/samples.length);
  const src=audioCtx.createBufferSource(), filter=audioCtx.createBiquadFilter();
  filter.type='lowpass';filter.frequency.value=2100;src.buffer=b;src.connect(filter).connect(audioCtx.destination);src.start();
}
document.addEventListener('click',e=>{if(e.target.closest('button,a'))tick()});
