(() => {
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const root = document.documentElement;
  const paper = $('#paper'), studio = $('#studio');
  const slides = [
    {tag:'01 — FORM', kicker:'A STUDY IN EXPRESSION', title:'Form<br>in motion.', caption:'An idea is never still.'},
    {tag:'02 — SCALE', kicker:'A CHANGE OF PERSPECTIVE', title:'A shift<br>in scale.', caption:'Give an idea room to grow.'},
    {tag:'03 — ARRIVAL', kicker:'THE ART OF ARRIVING', title:'The final<br>frame.', caption:'Leave room for what comes next.'}
  ];
  let scene = 0, effect = 'morph', timer = null, animationTimer = null, duration = 800, snapshot = null, anims = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  function show(index) {
    const next = (index + slides.length) % slides.length;
    if (scene === next) return;
    const forward = (scene + 1) % slides.length === next;
    // Cancel only the current transition and remove its inert outgoing copy.
    anims.forEach(a=>a.cancel()); anims=[];
    if(snapshot){snapshot.remove();snapshot=null;}
    paper.classList.remove('effect-morph','effect-fade','effect-push');
    if(effect!=='morph' && !reduce.matches){
      snapshot=paper.cloneNode(true);
      snapshot.removeAttribute('id'); snapshot.removeAttribute('aria-live'); snapshot.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
      snapshot.setAttribute('aria-hidden','true'); snapshot.classList.add('snapshot');
      paper.parentNode.append(snapshot);
    }
    paper.classList.add('effect-'+effect);
    scene = next; const slide = slides[scene];
    paper.dataset.scene = String(scene);
    $('#slide-tag').textContent = slide.tag;
    $('#slide-kicker').textContent = slide.kicker;
    $('#slide-title').innerHTML = slide.title;
    $('#slide-caption').textContent = slide.caption;
    const number = String(scene+1).padStart(2,'0') + ' / 03';
    $('#slide-number').textContent = number;
    $('#counter').textContent = number;
    $$('.thumb').forEach((el,i) => {
      el.classList.toggle('selected', i === scene);
      if (i===scene) el.setAttribute('aria-current','true'); else el.removeAttribute('aria-current');
    });
    clearTimeout(animationTimer);
    if(snapshot){
      const copy=snapshot, easing='cubic-bezier(.22,.7,.2,1)';
      if(effect==='fade'){
        anims=[copy.animate([{opacity:1},{opacity:0}],{duration,easing,fill:'both'})];
      } else {
        const direction=forward?1:-1;
        anims=[copy.animate([{transform:'translateX(0)'},{transform:'translateX('+(-direction*100)+'%)'}],{duration,easing,fill:'both'}),paper.animate([{transform:'translateX('+(direction*100)+'%)'},{transform:'translateX(0)'}],{duration,easing,fill:'both'})];
      }
      animationTimer=setTimeout(()=>{if(snapshot===copy){anims.forEach(a=>a.cancel());anims=[];copy.remove();snapshot=null;}},duration+45);
    } else if(effect==='morph'&&!reduce.matches){
      // Shared artwork changes through CSS; the copy gently resolves.
      const copy=$('.slide-copy');
      anims=[copy.animate([{opacity:.45},{opacity:1}],{duration:Math.min(360,duration),easing:'ease-out'})];
    }

  }
  function togglePlay(on = timer === null) {
    if (timer) {clearInterval(timer);timer=null;}
    $('#play').setAttribute('aria-pressed',String(on));
    $('#play').setAttribute('aria-label', on ? 'Pause demo' : 'Play demo');
    $('#play').textContent = on ? '❚❚' : '▶';
    if(on) timer = setInterval(() => show(scene+1), 3600);
  }
  $$('.thumb').forEach(btn => btn.addEventListener('click', () => {togglePlay(false);show(Number(btn.dataset.slide));}));
  $('#prev').addEventListener('click', () => {togglePlay(false);show(scene-1);});
  $('#next').addEventListener('click', () => {togglePlay(false);show(scene+1);});
  $('#play').addEventListener('click', () => togglePlay());
  $$('.effect').forEach(btn => btn.addEventListener('click',() => {
    effect = btn.dataset.effect; $$('.effect').forEach(b => {
      b.classList.toggle('active', b===btn); b.setAttribute('aria-pressed',String(b===btn));
    });
  }));
  $('#duration').addEventListener('input', ev => {
    duration = Number(ev.target.value); studio.style.setProperty('--duration', duration+'ms'); $('#duration-read').textContent = (duration/1000).toFixed(1)+' s';
  });
  $$('.mode-switch button').forEach(btn => btn.addEventListener('click', () => {
    studio.classList.toggle('presenting',btn.dataset.mode==='present');
    $$('.mode-switch button').forEach(b => b.setAttribute('aria-pressed',String(b===btn)));
  }));
  studio.addEventListener('keydown',ev => {
    if(ev.target.matches('input'))return;
    if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
      ev.preventDefault();togglePlay(false);show(scene+(ev.key==='ArrowRight'?1:-1));
    } else if(ev.key==='Escape' && studio.classList.contains('presenting')){
      $('[data-mode=edit]').click();$('[data-mode=edit]').focus();
    }
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)togglePlay(false);});
  // Local language preference; no analytics or network calls.
  const labels = $$('[data-zh]');
  labels.forEach(el=>el.dataset.en=el.textContent.trim());
  function language(zh) {
    root.lang=zh?'zh-CN':'en';
    labels.forEach(el=>el.textContent=zh?el.dataset.zh:el.dataset.en);
    $$('.footer a[data-help]').forEach(link => {
      link.setAttribute('href', (zh ? '' : 'en/') + link.dataset.help + '/');
    });
    $('#language').textContent=zh?'EN':'简中';
    $('#language').setAttribute('aria-label',zh?'Switch to English':'切换为简体中文');
    document.title=zh?'Slide Studio — 让创意动起来。':'Slide Studio — Make ideas move.';
    try{localStorage.setItem('slide-studio-lang',zh?'zh':'en');}catch{}
  }
  let initial = navigator.language.toLowerCase().startsWith('zh');
  try{const v=localStorage.getItem('slide-studio-lang');if(v)initial=v==='zh';}catch{}
  language(initial);
  $('#language').addEventListener('click',()=>language(root.lang!=='zh-CN'));
  // Enhance native scrolling only; all text remains available without JavaScript.
  if('IntersectionObserver' in window && !reduce.matches){
    root.classList.add('js');
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.05});
    $$('.reveal').forEach(el=>io.observe(el));
    // Scroll-linked physical separation of paper layers; passive and frame-coalesced.
    const motion=$('.motion-cards'),layers=$('.layer-visual');let pending=false;
    const update=()=>{
      pending=false;
      for(const el of [motion,layers]){
        const r=el.getBoundingClientRect();
        if(r.bottom<0||r.top>innerHeight)continue;
        const p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
        if(el===motion)el.style.setProperty('--motion-y', ((p-.5)*26).toFixed(1)+'px');
        else {el.style.setProperty('--layer-top',(-p*23).toFixed(1)+'px');el.style.setProperty('--layer-bottom',(p*17).toFixed(1)+'px');}
      }
    };
    addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update);}},{passive:true});
    addEventListener('resize',update,{passive:true});update();

  }
})();
