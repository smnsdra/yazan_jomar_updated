(()=>{
'use strict';
const {$,$$,T,makeMarquee,makeImageCarousel,photoItems}=window.YazanSite;
const ORGS=[["Kamanjaty Organization","منظمة الكمنجاتي"],["Oudeen Online Institute","معهد عودين الإلكتروني"],["Al Sama Organization","منظمة السما"],["Salam LADC","سلام LADC"],["LPI Corp","LPI Corp"],["Yalla Organization","منظمة يلا"],["Al Akhaa Organization","منظمة الإخاء"],["Salhi Al Wadi Music Institute","معهد صالحي الوادي للموسيقى"],["Al Shabiba Organization","منظمة الشبيبة"]];
const orgs=$('#orgs');
if(orgs)orgs.innerHTML=ORGS.map(([english,arabic])=>`<li>${T(english,arabic)}</li>`).join('');
makeMarquee(orgs,'Teaching organizations');
makeMarquee($('.page-teaching .instr'),'Instruments and music theory');
const teachPhotos=['IMG_2498.webp','IMG_2499.webp','IMG_2500.webp','IMG_2501.webp','teach1.jpeg','IMG_2503.webp','IMG_2504.webp','IMG_2506.webp','IMG_2510.webp','IMG_2512.webp','IMG_2513.webp','IMG_2514.webp','IMG_2515.webp'].map(file=>`img/teach/${file}`);
const gallery=$('#teachStrip');
if(gallery)makeImageCarousel(gallery,photoItems(teachPhotos),'Teaching photo gallery');

/* ---- teaching video gallery (local mp4 or YouTube, loaded only on click) ---- */
const vids=(window.YazanData&&window.YazanData.TEACH_VIDEOS)||[];
const vbox=$('#teachVideos');
if(vbox){
 if(!vids.length){
  vbox.innerHTML=`<div class="tv-empty"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path d="M26 20l20 12-20 12z"/></svg><p>${T('Teaching videos will appear here.','ستظهر هنا فيديوهات التدريس.')}</p></div>`;
 }else{
  vbox.innerHTML=`<div class="tv-stage"><div class="tv-frame"></div><div class="tv-info"><p class="eyebrow"></p><h4></h4><p class="tv-desc"></p></div></div><div class="tv-list" role="group" aria-label="Choose a teaching video">${vids.map((v,i)=>`<button type="button" class="tv-item" aria-pressed="false" data-i="${i}">${v.poster?`<img src="${v.poster}" alt="" loading="lazy" decoding="async">`:`<i>${String(i+1).padStart(2,'0')}</i>`}<span>${T(v.en,v.ar||v.en)}</span></button>`).join('')}</div>`;
  const frame=$('.tv-frame',vbox),eb=$('.eyebrow',vbox),h4=$('h4',vbox),dd=$('.tv-desc',vbox);
  const show=(i,play)=>{
   const v=vids[i];
   $$('.tv-item',vbox).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
   h4.innerHTML=T(v.en,v.ar||v.en);
   eb.innerHTML=v.cat?T(v.cat[0],v.cat[1]):'';
   dd.innerHTML=v.dEn?T(v.dEn,v.dAr||v.dEn):'';
   if(v.yt){
    frame.innerHTML=`<button type="button" class="tv-poster" aria-label="Play">${v.poster?`<img src="${v.poster}" alt="">`:''}<b></b></button>`;
    const go=()=>{frame.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0" title="${v.en}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`};
    $('.tv-poster',frame).addEventListener('click',go);if(play)go();
   }else{
    frame.innerHTML=`<video controls preload="metadata" playsinline ${v.poster?`poster="${v.poster}"`:''} src="${v.src}"></video>`;
    const el=$('video',frame);el.addEventListener('play',()=>$$('video,audio').forEach(m=>{if(m!==el)m.pause()}));
    if(play)el.play().catch(()=>{});
   }
  };
  vbox.addEventListener('click',e=>{const b=e.target.closest('.tv-item');if(b)show(+b.dataset.i,true)});
  show(0,false);
 }
}
})();
