/* Shared site interactions */
document.addEventListener('DOMContentLoaded',()=>{
  const menuButton=document.querySelector('.menu-toggle');
  const navigation=document.querySelector('.navlinks');
  if(menuButton&&navigation){
    const closeMenu=()=>{navigation.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation menu');};
    menuButton.addEventListener('click',()=>{
      const open=menuButton.getAttribute('aria-expanded')!=='true';
      menuButton.setAttribute('aria-expanded',String(open));
      menuButton.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');
      navigation.classList.toggle('is-open',open);
    });
    navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
    document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
    window.addEventListener('resize',()=>{if(window.innerWidth>800)closeMenu();});
  }
  document.querySelectorAll('.year').forEach(node=>node.textContent=String(new Date().getFullYear()));
  const gallery=document.querySelector('.project-gallery');
  if(gallery){
    const slides=[...gallery.querySelectorAll('.gallery-shot')];
    const dots=[...gallery.querySelectorAll('.gallery-dot')];
    const previous=gallery.querySelector('.gallery-prev');
    const next=gallery.querySelector('.gallery-next');
    if(slides.length){
      let active=0;
      let timer=null;
      const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const show=index=>{
        active=(index+slides.length)%slides.length;
        slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===active));
        dots.forEach((dot,i)=>{
          dot.classList.toggle('is-active',i===active);
          if(i===active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');
        });
      };
      const stop=()=>{if(timer){window.clearInterval(timer);timer=null;}};
      const start=()=>{stop();if(!reduced&&!document.hidden)timer=window.setInterval(()=>show(active+1),5000);};
      dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);start();}));
      previous?.addEventListener('click',()=>{show(active-1);start();});
      next?.addEventListener('click',()=>{show(active+1);start();});
      gallery.addEventListener('mouseenter',stop);
      gallery.addEventListener('mouseleave',start);
      gallery.addEventListener('focusin',stop);
      gallery.addEventListener('focusout',start);
      document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
      show(0);start();
    }
  }
});