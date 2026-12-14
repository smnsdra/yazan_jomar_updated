(()=>{
'use strict';
const {$,$$,T}=window.YazanSite;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Features: one playing media at a time; the record spins while it plays ---------- */
const stopOthers=el=>$$('video,audio').forEach(m=>{if(m!==el)m.pause()});
$$('.feat video').forEach(v=>v.addEventListener('play',()=>stopOthers(v)));
const disc=$('[data-feat-disc]');
if(disc){
 const audio=$('audio',disc),btn=$('.fd-play',disc);
 const sync=()=>{const on=!audio.paused&&!audio.ended;disc.classList.toggle('is-playing',on);btn.setAttribute('aria-pressed',String(on));
  btn.innerHTML=on?T('Pause','إيقاف مؤقت'):T('Play','تشغيل')};
 btn.addEventListener('click',()=>{if(audio.paused){stopOthers(audio);audio.play().catch(()=>{})}else audio.pause()});
 ['play','pause','ended'].forEach(e=>audio.addEventListener(e,sync));
 audio.addEventListener('play',()=>stopOthers(audio));
 sync();
}

/* ---------- Music Around the World ---------- */
const grid=$('#worldGrid');
const data=(window.YazanData&&window.YazanData.PERF||[]).filter(e=>e.world&&e.city);
if(grid&&data.length){
 const order=['dubai-2024','riyadh-2025','sharjah-2024','aub','ehden','baalbeck'];
 data.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
 grid.innerHTML=`<ol class="w-route" role="tablist" aria-label="Locations">${data.map((e,i)=>`<li role="presentation"><button type="button" role="tab" id="wt-${e.id}" aria-selected="${i===0}" aria-controls="w-panel" tabindex="${i===0?0:-1}" data-i="${i}"><b class="w-node" aria-hidden="true"></b><span class="w-city">${T(e.city[0],e.city[1])}</span><small>${T(e.country[0],e.country[1])}${e.year?' · '+e.year:''}</small></button></li>`).join('')}</ol>
 <div class="w-panel" id="w-panel" role="tabpanel" aria-live="polite"><div class="w-photo"><img alt="" decoding="async"><span class="w-city-big" aria-hidden="true"></span></div><div class="w-info"><p class="eyebrow w-where"></p><h3 class="w-title"></h3><p class="w-role"></p><p class="w-note"></p><a class="feat-link" href="live-performances.html"><span class="en">Open in Live Performances</span><span class="ar">افتح في الحفلات الحيّة</span><b aria-hidden="true">↗</b></a></div></div>`;
 const tabs=$$('.w-route button',grid),panel=$('.w-panel',grid),img=$('img',panel),big=$('.w-city-big',panel),where=$('.w-where',panel),title=$('.w-title',panel),role=$('.w-role',panel),note=$('.w-note',panel),link=$('.feat-link',panel);
 const show=(i,focus)=>{
  const e=data[i];
  tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1});
  panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap');
  img.src=e.art;
  big.innerHTML=T(e.city[0],e.city[1]);
  where.innerHTML=T(e.city[0]+', '+e.country[0]+(e.year?' · '+e.year:''),e.city[1]+'، '+e.country[1]+(e.year?' · '+e.year:''));
  title.innerHTML=T(e.en,e.ar);
  role.innerHTML=e.roleEn?T(e.roleEn,e.roleAr):'';
  note.innerHTML=e.real?'':T('Photograph from the stage archive','صورة من أرشيف الحفلات');
  link.href='live-performances.html#ev-'+e.id;
  panel.setAttribute('aria-labelledby','wt-'+e.id);
  if(focus)tabs[i].focus();
 };
 tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>show(i));
  t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(i)});
  t.addEventListener('keydown',e=>{
   const rtl=document.documentElement.dir==='rtl',n=tabs.length;let j=null;
   if(e.key==='ArrowDown'||e.key==='ArrowRight'&&!rtl||e.key==='ArrowLeft'&&rtl)j=(i+1)%n;
   else if(e.key==='ArrowUp'||e.key==='ArrowLeft'&&!rtl||e.key==='ArrowRight'&&rtl)j=(i-1+n)%n;
   else if(e.key==='Home')j=0;else if(e.key==='End')j=n-1;
   if(j!==null){e.preventDefault();show(j,true)}
  });
 });
 show(0);
}
})();
