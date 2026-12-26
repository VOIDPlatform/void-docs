// Shows one YouTube video in YouTube's official player and passes play, pause and position to the VOID app that opened this page.
// It keeps nothing, sets no cookies of its own and talks only to the window it was opened in.
(function(){
'use strict';
var id=new URLSearchParams(location.search).get('v')||'',box=document.getElementById('p'),player=null,ended=false;
if(!/^[\w-]{11}$/.test(id)||parent===window){box.innerHTML='<p>This page is the video player for Watch together in the VOID app.</p>';return}
function tell(o){o.void=1;parent.postMessage(o,'*')}
function state(){
 if(!player||!player.getPlayerState)return;var s=player.getPlayerState();
 tell({t:player.getCurrentTime()||0,d:player.getDuration()||0,paused:s!==1&&s!==3,busy:s===-1||s===3,ended:s===0});
}
window.onYouTubeIframeAPIReady=function(){
 player=new YT.Player(box,{host:'https://www.youtube-nocookie.com',videoId:id,width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,origin:location.origin},events:{
  onReady:function(){state();setInterval(state,1000)},onStateChange:state,onError:function(e){tell({error:e.data||1})}}});
};
addEventListener('message',function(e){
 var m=e.data;if(e.source!==parent||!m||m.void!==1||!player||!player.playVideo)return;
 if(m.name==='play')player.playVideo();
 else if(m.name==='pause')player.pauseVideo();
 else if(m.name==='seek'&&isFinite(m.value))player.seekTo(Math.max(0,+m.value),true);
 else if(m.name==='volume'&&isFinite(m.value)){player.setVolume(Math.max(0,Math.min(100,+m.value)));if(+m.value)player.unMute()}
});
var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=function(){tell({error:1})};document.head.append(s);
})();
