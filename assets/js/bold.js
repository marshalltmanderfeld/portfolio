'use strict';
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  let observer;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
      });
    }, {threshold:0.08});
    document.querySelectorAll('.project-card, .about-grid, .resume-content > section, .project-collection, .experience-item').forEach((el,i) => {
      el.style.setProperty('--reveal-delay',`${(i%3)*80}ms`);
      el.classList.add('reveal-ready');observer.observe(el);
    });
    // Filtering regenerates project cards; their default state remains visible.
  }
  const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
  let pending=false;
  const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;pending=false;};
  const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update);}};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();
  motion.addEventListener('change',()=>{if(motion.matches){observer?.disconnect();document.querySelectorAll('.reveal-ready').forEach(el=>el.classList.add('is-visible'));progress.hidden=true;}});
})();
