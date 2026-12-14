(()=>{
'use strict';
const {$}=window.YazanSite;
addEventListener('load',()=>{
 const intro=$('#intro');
 if(!intro)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let first=true;
 try{first=!sessionStorage.getItem('yz-logo-seen');sessionStorage.setItem('yz-logo-seen','1');}catch(e){}
 let closed=false;
 const close=()=>{
  if(closed)return;closed=true;
  intro.classList.add('done');
  setTimeout(()=>intro.remove(),1200); // stop the intro logo's animation loop for good
 };
 if(reduce||!first){setTimeout(close,reduce?0:900);return;}
 // first visit: let the animated logo draw itself, then reveal the page
 addEventListener('message',e=>{if(e.data==='yazan-logo-ready')setTimeout(close,500);});
 setTimeout(close,6500); // safety net
});
})();
