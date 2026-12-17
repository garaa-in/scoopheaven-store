(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const replay = document.createElement('button');
  replay.className = 'bunny-replay';
  replay.ariaLabel = 'Replay welcome with sound';
  replay.innerHTML = '<img src="images/builder-bunny.webp" alt=""><span aria-hidden="true">♫</span>';
  hero.append(replay);

  const intro = document.createElement('dialog');
  intro.id = 'welcome';
  intro.setAttribute('aria-label','Welcome to Scoopheaven!');
  intro.innerHTML = `
    <div class="welcome-scene">
      <div class="parcel" aria-hidden="true">
        <img class="peek" src="images/builder-bunny.webp" alt="">
        <img class="present" src="images/box-lavender.webp" alt="">
        <i>✦</i><i>♡</i><i>✦</i><i>✦</i><i>♡</i>
      </div>
      <div class="greeting"><small>Welcome to</small>Scoopheaven!</div>
    </div>
    <div class="intro-controls">
      <button class="chime">♫ Sound on</button>
      <button class="skip-intro">Skip ›</button>
    </div>`;
  document.body.append(intro);
  const sound = intro.querySelector('.chime');
  const bunny = intro.querySelector('.peek');
  let audio, timer, flight, started;
  function mute(){
    if(audio) audio.close().catch(()=>{});
    audio = null;
    sound.textContent = '♫ Sound on';
  }
  async function playNotes(){
    try {
      const ctx = audio = new (window.AudioContext || window.webkitAudioContext)();
      await ctx.resume();
      if(ctx !== audio || !intro.open) return;
      sound.textContent = '♫ Mute';
      [659.25, 830.61, 987.77].forEach((hz,i)=>{
        const tone = ctx.createOscillator(), gain = ctx.createGain();
        const t = ctx.currentTime + .05 + i*.15;
        tone.frequency.value = hz;
        gain.gain.setValueAtTime(0,t);
        gain.gain.linearRampToValueAtTime(.033,t+.025);
        gain.gain.exponentialRampToValueAtTime(.0001,t+.72);
        tone.connect(gain).connect(ctx.destination);
        tone.start(t);
        tone.stop(t+.75);
      });
    } catch { sound.hidden = true; }
  }
  function finish(){
    clearTimeout(timer);
    flight?.cancel();
    mute();
    intro.close();
    intro.classList.remove('leaving');
  }
  function settle(){
    if(reduced.matches || !bunny.animate) return finish();
    const from = bunny.getBoundingClientRect(), to = replay.querySelector('img').getBoundingClientRect();
    const dx = to.x + to.width/2 - from.x - from.width/2;
    const dy = to.y + to.height/2 - from.y - from.height/2;
    flight = bunny.animate([{transform:'none'}, {transform:`translate(${dx}px,${dy}px) scale(${to.width/from.width})`}],
      {duration:510,easing:'cubic-bezier(.45,0,.2,1)',fill:'forwards'});
    intro.classList.add('leaving');
    timer = setTimeout(finish,520);
  }
  function show(withSound){
    if(intro.open) return;
    started = performance.now();
    intro.showModal();
    if(withSound) playNotes();
    timer = setTimeout(settle,2150);
  }
  replay.onclick = ()=>show(true);
  sound.onclick = ()=>{
    if(audio) return mute();
    playNotes();
    clearTimeout(timer);
    timer = setTimeout(settle,Math.max(1300,2150 - (performance.now()-started)));
  };
  intro.querySelector('.skip-intro').onclick = finish;
  intro.oncancel = finish;
  document.addEventListener('visibilitychange',()=>{if(document.hidden && intro.open) finish()});
  if(!reduced.matches && !location.hash && !scrollY && !document.querySelector('dialog[open]')){
    try {
      if(!sessionStorage.getItem('scoop-welcome')){
        sessionStorage.setItem('scoop-welcome','1');
        show(false);
      }
    } catch {}
  }

  if(reduced.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('unwrapped');
    }
  },{rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll('.scoop-feature li,.shop-entry a,#scoops > *,#gallery-grid > *,#box-preview .photo-stage,#hamp > *')
    .forEach(el=>observer.observe(el));
})();
