(()=>{
'use strict';
const {$,$$,T,makeImageCarousel}=window.YazanSite;
const PERF=(window.YazanData&&window.YazanData.PERF)||[];
const performances=$('#perf');
const icoPlay='';
const eventRow=e=>{
 const place=e.city?T(e.city[0]+', '+e.country[0],e.city[1]+'، '+e.country[1]):'';
 const role=e.roleEn?T(e.roleEn,e.roleAr):'';
 const hasMedia=(e.photos&&e.photos.length)||(e.videos&&e.videos.length);
 const desc=e.dEn?`<p class="ev-desc">${T(e.dEn,e.dAr||e.dEn)}</p>`:'';
 const more=hasMedia?`<details class="ev-more" data-ev="${e.id}"><summary><span class="en">Photos${e.videos&&e.videos.length?' &amp; video':''}</span><span class="ar">${e.videos&&e.videos.length?'الصور والفيديو':'الصور'}</span></summary><div class="ev-body">${desc}<div class="strip ev-strip"></div><div class="ev-videos"></div></div></details>`:'';
 return `<li id="ev-${e.id}" class="${e.feat?'feat':''}${hasMedia?' has-media':''}"><span class="yr">${e.year||''}</span><span class="big">${T(e.en,e.ar)}${place?`<small class="ev-loc">${place}</small>`:''}</span><span>${role}</span>${more}</li>`;
};
if(performances){
 performances.innerHTML=PERF.map(eventRow).join('');
 PERF.filter(e=>(e.photos&&e.photos.length)||(e.videos&&e.videos.length)).forEach(e=>{
  const box=$('[data-ev="'+e.id+'"]',performances);if(!box)return;
  box.addEventListener('toggle',()=>{
   if(!box.open||box.dataset.ready)return;box.dataset.ready='1';
   if(e.photos.length)makeImageCarousel($('.ev-strip',box),e.photos.map(src=>({src,alt:''})),e.en+' photo gallery');else $('.ev-strip',box).remove();
   const v=$('.ev-videos',box);
   v.innerHTML=(e.videos||[]).map(x=>`<figure class="ev-video"><video controls preload="metadata" playsinline src="${x.src}"></video><figcaption>${T(x.en,x.ar)}</figcaption></figure>`).join('');
   v.addEventListener('play',ev=>{$$('video,audio').forEach(m=>{if(m!==ev.target)m.pause()})},true);
  });
 });
 // deep link from the home page (live-performances.html#ev-aub opens the entry)
 const open=()=>{const t=location.hash&&$(location.hash+' .ev-more',performances);if(t){t.open=true;t.closest('li').scrollIntoView({block:'center'})}};
 addEventListener('hashchange',open);setTimeout(open,400);
}
$$('.page-performances .strip').forEach(container=>{
 const images=$$('img',container).map(image=>({src:image.getAttribute('src'),alt:image.alt}));
 makeImageCarousel(container,images,'Performance photo gallery');
});
})();
