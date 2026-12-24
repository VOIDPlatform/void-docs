const button=document.querySelector('#probe'),output=document.querySelector('#result');
button.onclick=()=>{
 button.disabled=true;output.textContent='Checking…';
 const ws=new WebSocket('wss://void-backend-w4c8.onrender.com');
 let finished=false;
 function finish(text){if(finished)return;finished=true;clearTimeout(timer);output.textContent=text;button.disabled=false;ws.close()}
 const timer=setTimeout(()=>finish('No response in 25 seconds. Try again later.'),25000);
 ws.onopen=()=>ws.send(JSON.stringify({type:'hello'}));
 ws.onmessage=({data})=>{try{const m=JSON.parse(data);finish(m.type==='hello'&&m.service==='void-community'&&m.protocol===1?'VOID is answering · '+new Date().toLocaleTimeString():'VOID gave an unexpected answer')}catch{finish('VOID gave an unexpected answer')}};
 ws.onclose=ws.onerror=()=>finish('Unable to confirm connectivity from this browser.');
}