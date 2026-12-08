(()=>{
'use strict';
const {$}=window.YazanSite;
addEventListener('load',()=>{
 const intro=$('#intro');
 if(intro)setTimeout(()=>intro.classList.add('done'),matchMedia('(prefers-reduced-motion:reduce)').matches?0:900);
});
})();
