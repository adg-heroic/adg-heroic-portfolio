/* Respectful scroll-reveal enhancement */
document.addEventListener('DOMContentLoaded',()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets=document.querySelectorAll('.section,.page-content > article,.page-content > .about-grid,.approach-card,.project,.contact');
  if(reduce||!('IntersectionObserver'in window)){targets.forEach(el=>el.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  targets.forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});
});