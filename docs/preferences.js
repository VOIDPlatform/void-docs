'use strict';
(()=>{
 const key='void.site.volume.v1',status=document.querySelector('#storageStatus');
 function read(){
  try{
   const raw=localStorage.getItem(key);
   if(!raw)return null;
   const obj=JSON.parse(raw);
   if(obj.version===1&&obj.allowed===true&&obj.until>Date.now()&&Number.isFinite(obj.volume)&&obj.volume>=0&&obj.volume<=1)return obj;
   localStorage.removeItem(key);
  }catch{}
  return null;
 }
 function render(){
  const pref=read();
  if(status)status.textContent=pref?'Remembering volume until '+new Date(pref.until).toLocaleDateString()+'.':'Optional storage is off.';
 }
 document.querySelector('#enableVolume')?.addEventListener('click',()=>{
  try{
   localStorage.setItem(key,JSON.stringify({version:1,allowed:true,volume:1,until:Date.now()+90*86400000}));
   render();
  }catch{status.textContent='Browser storage is unavailable. Volume will not be saved.'}
 });
 document.querySelector('#forgetVolume')?.addEventListener('click',()=>{
  try{localStorage.removeItem(key);render()}catch{status.textContent='Unable to clear storage. Check browser settings.'}
 });
 window.addEventListener('storage',render);
 window.addEventListener('pageshow',render);
 render();
 for(const video of document.querySelectorAll('video')){
  const pref=read();
  if(pref)video.volume=pref.volume;
  video.addEventListener('volumechange',()=>{
   const current=read();
   if(current)try{localStorage.setItem(key,JSON.stringify({...current,volume:video.volume}))}catch{}
  });
 }
})();