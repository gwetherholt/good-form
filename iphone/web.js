/* Good form as a web app, for iPhone. It stands in for the parts that the Android app gets from the phone:
   a voice, sharing a message and finding the map square. Everything else is the same app. */
{
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
/* The voice. iPhones only let a page speak after a tap, so the first tap says nothing, out loud. */
const S=window.speechSynthesis;let open_=false,later=0;
const speak=t=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=1.1;S.speak(u)};
if(S)addEventListener('pointerup',()=>{if(open_)return;open_=true;const u=new SpeechSynthesisUtterance(' ');u.volume=0;S.speak(u)},{capture:true});
const api=window.goodformWeb={standalone,
  say:S?t=>{clearTimeout(later);t=String(t);if(S.speaking||S.pending){S.cancel();later=setTimeout(()=>speak(t),60)}else speak(t)}:null,
  share:t=>navigator.share?navigator.share({text:t}).catch(()=>{}):navigator.clipboard?.writeText(t),
  /* Only the number of the map square leaves this function, never the position. */
  askPlace:navigator.geolocation?()=>navigator.geolocation.getCurrentPosition(p=>{const n=2**11,a=p.coords.latitude*Math.PI/180;
      goodformApp.placed?.(Math.floor((p.coords.longitude+180)/360*n),Math.floor((1-Math.log(Math.tan(a)+1/Math.cos(a))/Math.PI)/2*n))},
    e=>goodformApp.placed?.(e.code===1?'no':'off'),{enableHighAccuracy:false,timeout:20000,maximumAge:36e5}):null};
if(S)addEventListener('pagehide',()=>S.cancel());document.addEventListener('visibilitychange',()=>{if(document.hidden)S?.cancel()});
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
navigator.storage?.persist?.().catch(()=>{});
/* Safari and the Home Screen don't share what they save, so on an iPhone it asks to be added before anything is typed in. */
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,droid=/Android/.test(navigator.userAgent);
let went=false;try{went=sessionStorage.getItem('gf-here')==='1'}catch{}
if((ios||droid)&&!standalone()&&!went){const d=document.createElement('div');d.id='add';
  d.innerHTML=ios?`<img src="icon-180.png" width="96" height="96" alt=""><h1>Put Good form on your iPhone</h1><ol class="steps3"><li><span>Tap <b>Share</b> in Safari. If you don’t see it, tap <b>•••</b> first.</span></li><li><span>Choose <b>Add to Home Screen</b>. It can be under <b>More</b>.</span></li><li><span>Leave <b>Open as Web App</b> on, tap <b>Add</b>, and open Good form from your Home Screen.</span></li></ol><p>Do this before you type anything in. What you save here doesn’t move over.</p><button class="line" id="here">Just look around here</button>`
    :`<img src="icon-180.png" width="96" height="96" alt=""><h1>There’s an Android app</h1><p>It has a widget, step counting and notifications, which this web version doesn’t.</p><a class="big plain" href="https://github.com/gwetherholt/good-form/releases/latest">Get the Android app</a><button class="line" id="here">Use this one anyway</button>`;
  addEventListener('DOMContentLoaded',()=>{document.body.append(d);d.querySelector('#here').onclick=()=>{try{sessionStorage.setItem('gf-here','1')}catch{}d.remove()}})}
}
