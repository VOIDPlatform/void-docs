'use strict';
(()=>{
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=s=>[...document.querySelectorAll(s)];
 if('IntersectionObserver' in window&&!calm){
  const seen=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting){x.target.classList.add('in');seen.unobserve(x.target)}},{rootMargin:'0px 0px -8% 0px'});
  for(const el of $$('[data-reveal]'))if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');seen.observe(el)}
 }
 const menu=document.querySelector('.menu');menu?.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&menu)menu.open=false});
 const top=document.querySelector('.top');if(top){const mark=()=>top.classList.toggle('stuck',scrollY>12);addEventListener('scroll',mark,{passive:true});mark()}
 // The evening: on a wide screen one window stays in place and changes as each part of the text arrives.
 const story=document.querySelector('.story'),wide=matchMedia('(min-width:1001px)');
 if(story&&'IntersectionObserver' in window){
  const steps=[...story.querySelectorAll('li')],stage=story.querySelector('.stage');
  const start=()=>{if(!wide.matches||stage.children.length)return;story.classList.add('pinned');for(const s of steps){const c=s.querySelector('.win').cloneNode(true);stage.append(c)}
   const show=n=>{steps.forEach((s,i)=>s.classList.toggle('on',i===n));[...stage.children].forEach((c,i)=>c.classList.toggle('on',i===n))};show(0);
   const o=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting)show(steps.indexOf(x.target))},{rootMargin:'-48% 0px -48% 0px'});steps.forEach(s=>o.observe(s))};
  start();wide.addEventListener('change',start);
 }
 // Films: a large play button over the picture, and one film at a time.
 for(const v of $$('.film video')){
  const box=v.parentElement,b=document.createElement('button');b.type='button';b.className='play';b.setAttribute('aria-label','Play '+v.getAttribute('aria-label'));b.innerHTML='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5.2v13.6L19 12z" fill="currentColor"/></svg>';
  b.onclick=()=>{v.play();v.focus()};box.append(b);
  v.addEventListener('play',()=>{box.classList.add('started');for(const o of $$('video'))if(o!==v)o.pause()});
  v.addEventListener('ended',()=>{box.classList.remove('started');v.load()});
 }
 // Feature list: mark the part being read.
 const chips=$$('.chips a');
 if(chips.length&&'IntersectionObserver' in window){const o=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting)for(const c of chips){const on=c.hash==='#'+x.target.id;c.toggleAttribute('data-on',on);if(on&&c.parentElement.scrollWidth>c.parentElement.clientWidth)c.parentElement.scrollTo({left:c.offsetLeft-40,behavior:calm?'auto':'smooth'})}},{rootMargin:'-40% 0px -55% 0px'});for(const c of chips)o.observe(document.querySelector(c.hash))}
})();
