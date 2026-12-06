(() => {
  const root = document.querySelector('.palab-showcase');
  if (!root) return;
  const slides = [...root.querySelectorAll('.palab-showcase-slide')];
  if (slides.length < 2) return;
  const controls = root.querySelector('.palab-showcase-controls');
  const dots = root.querySelector('.palab-showcase-dots');
  const play = root.querySelector('[data-play]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, timer, paused = motion.matches, hover = false, focused = false;
  const buttons = slides.map((slide,i) => {
    const b = document.createElement('button'); b.type='button';
    b.setAttribute('aria-label', slide.dataset.label || `Season ${slide.dataset.season} 보기`);
    b.addEventListener('click', () => show(i)); dots.append(b); return b;
  });
  function schedule() {
    clearTimeout(timer);
    if (!paused && !hover && !focused && !document.hidden) timer=setTimeout(()=>show(index+1),10000);
  }
  function show(i, animate=true) {
    index=(i+slides.length)%slides.length;
    slides.forEach((slide,j)=>{
      slide.hidden=j!==index; slide.inert=j!==index;
      slide.classList.remove('is-entering');
      buttons[j].setAttribute('aria-current',String(j===index));
    });
    if(animate && !motion.matches) { void slides[index].offsetWidth; slides[index].classList.add('is-entering'); }
    schedule();
  }
  function updatePlay() { play.textContent=paused?'▶':'Ⅱ'; play.setAttribute('aria-label',paused?'자동 전환 시작':'자동 전환 일시정지'); schedule(); }
  root.querySelector('[data-prev]').addEventListener('click',()=>show(index-1));
  root.querySelector('[data-next]').addEventListener('click',()=>show(index+1));
  play.addEventListener('click',()=>{paused=!paused; updatePlay();});
  root.addEventListener('mouseenter',()=>{hover=true;schedule();});
  root.addEventListener('mouseleave',()=>{hover=false;schedule();});
  root.addEventListener('focusin',()=>{focused=true;schedule();});
  root.addEventListener('focusout',e=>{focused=root.contains(e.relatedTarget);schedule();});
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',e=>{if(e.matches)paused=true;updatePlay();});
  root.querySelectorAll('[data-show-season]').forEach(link=>link.addEventListener('click',e=>{
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const target=slides.findIndex(s=>s.dataset.season===link.dataset.showSeason);
    if(target<0) return;
    e.preventDefault(); show(target); buttons[target].focus();
  }));
  controls.hidden=false; show(0,false); updatePlay();
})();
