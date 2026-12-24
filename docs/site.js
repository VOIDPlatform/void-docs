'use strict';
(()=>{
 const items=document.querySelectorAll('[data-reveal]');
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const seen=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting){x.target.classList.add('in');seen.unobserve(x.target)}},{rootMargin:'0px 0px -8% 0px'});
  for(const el of items)if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');seen.observe(el)}
 }
 const menu=document.querySelector('.menu');menu?.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&menu)menu.open=false});
 // A phone held upright gets the vertical film where one is offered.
 for(const v of document.querySelectorAll('video'))v.addEventListener('play',()=>{for(const o of document.querySelectorAll('video'))if(o!==v)o.pause()});
})();
