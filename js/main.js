(()=>{
'use strict';
/* ---------- shared helpers ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T=(en,ar)=>`<span class="en">${en}</span><span class="ar">${ar}</span>`;
const ICON_PATHS={
 youtube:'<path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.8V8.2l6.5 3.8-6.5 3.8Z"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/>',
 facebook:'<path fill="currentColor" stroke="none" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.8-.1-1.6-.2-2.4-.2-2.5 0-4.2 1.5-4.2 4.3V10H7.4v3h2.8v8h3.3Z"/>',
 oud:'<path d="M24 3c-1 6-1.6 9.5-1.8 12.5-.1 1.4-.7 2-2 2.5C14 20.2 10 26 10 33c0 7.3 5.8 12 14 12s14-4.7 14-12c0-7-4-12.8-10.2-15-1.3-.5-1.9-1.1-2-2.5C25.6 12.5 25 9 24 3Z"/><path d="M24 4v37"/><circle cx="19" cy="31" r="2.5"/><circle cx="29" cy="31" r="2.5"/>',
 piano:'<rect x="3" y="6" width="18" height="12" rx="1.5" fill="currentColor" stroke="none"/><path d="M6.6 6v12m3.6-12v12m3.6-12v12m3.6-12v12" stroke="#0F1215" stroke-width="1"/><path d="M5.2 6h2v5h-2zm4.8 0h2v5h-2zm7.2 0h2v5h-2z" fill="#0F1215" stroke="none"/>',
 buzuq:'<path d="M22 3h4l-1 18.5c4.6 1.8 7.5 5.5 7.5 10.2 0 5.3-3.8 9.3-9.5 9.3s-9.5-4-9.5-9.3c0-4.7 2.9-8.4 7.5-10.2L22 3Z"/><path d="M24 4v35"/><circle cx="24" cy="31" r="2"/>',
 theory:'<path d="M3 5h18M3 10h18M3 15h18M3 20h18"/><path d="M8 5v7l-2 1m11-3v7l-2 1"/><circle cx="6" cy="14" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.5" fill="currentColor" stroke="none"/>',
 music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor" stroke="none"/><circle cx="18" cy="16" r="3" fill="currentColor" stroke="none"/>',
 microphone:'<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V22m-4 0h8"/>',
 email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
 phone:'<path d="M7 3h3l1.5 4-2 1.5a15 15 0 0 0 6 6l1.5-2 4 1.5v3c0 1.1-.9 2-2 2A16 16 0 0 1 5 5c0-1.1.9-2 2-2Z"/>',
 location:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 person:'<circle cx="12" cy="8" r="3.5"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 subject:'<path d="M4 5h16M4 10h16M4 15h10"/><path d="M17 17h4m-2-2v4"/>',
 message:'<path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 9 9 0 0 1-4-.9L4 20l1.2-3.3A7.2 7.2 0 0 1 4 12c0-4.2 3.6-7.5 8-7.5s8 2.8 8 7Z"/>',
 'arrow-left':'<path d="M19 12H5m7 7-7-7 7-7"/>',
 'arrow-right':'<path d="M5 12h14m-7-7 7 7-7 7"/>',
 play:'<path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/>',
 pause:'<path fill="currentColor" stroke="none" d="M6 5h4v14H6zm8 0h4v14h-4z"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>'
};
const iconSVG=(name,extraClass='')=>{
 const viewBox=name==='oud'||name==='buzuq'?'0 0 48 48':'0 0 24 24';
 return ICON_PATHS[name]?`<svg class="ui-icon${extraClass?' '+extraClass:''}" viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`:'';
};
const decorateIcons=()=>{
 $$('[data-icon]').forEach(element=>{
  if(element.querySelector('.ui-icon'))return;
  const icon=iconSVG(element.dataset.icon);
  if(!icon)return;
  element.insertAdjacentHTML('afterbegin',icon);
  element.classList.add('icon-label');
 });
 $$('a[href]').forEach(link=>{
  const host=link.hostname.toLowerCase();
  const name=host==='youtu.be'||host.endsWith('youtube.com')?'youtube':host.endsWith('instagram.com')?'instagram':host.endsWith('facebook.com')?'facebook':'';
  if(!name||link.querySelector('.ui-icon'))return;
  link.insertAdjacentHTML('afterbegin',iconSVG(name));
  link.classList.add('icon-link');
 });
};
document.addEventListener('DOMContentLoaded',decorateIcons,{once:true});

/* ---------- render ---------- */
const autoplayControl=`<button class="carousel-autoplay" type="button" aria-label="Pause automatic carousel" aria-pressed="true">${iconSVG('pause')}</button>`;
const configureAutoplay=(container,advance)=>{
 const button=$('.carousel-autoplay',container);
 if(!button)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let userPaused=motion.matches,hovered=false,focused=false,interacting=false,visible=false,timer=null;
 const playingMedia=()=>$$('video,audio',container).some(media=>!media.paused&&!media.ended);
 const sync=()=>{
  clearInterval(timer);
  timer=null;
  button.disabled=motion.matches;
  button.setAttribute('aria-pressed',String(!userPaused));
  button.setAttribute('aria-label',motion.matches?'Automatic carousel disabled by motion preference':userPaused?'Play automatic carousel':'Pause automatic carousel');
  const icon=$('svg',button);
  if(icon)icon.outerHTML=iconSVG(userPaused?'play':'pause');
  if(!userPaused&&!hovered&&!focused&&!interacting&&!playingMedia()&&visible&&!document.hidden)timer=setInterval(advance,7000);
 };
 button.addEventListener('click',()=>{
  userPaused=!userPaused;
  if(!userPaused)focused=false;
  sync();
 });
 container.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=true;sync()}});
 container.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){hovered=false;sync()}});
 container.addEventListener('focusin',()=>{focused=true;sync()});
 container.addEventListener('focusout',event=>{
  if(!container.contains(event.relatedTarget)){focused=false;sync()}
 });
 container.addEventListener('pointerdown',()=>{interacting=true;sync()});
 container.addEventListener('pointerup',()=>{interacting=false;sync()});
 container.addEventListener('pointercancel',()=>{interacting=false;sync()});
 document.addEventListener('visibilitychange',sync);
 $$('video,audio',container).forEach(media=>['play','playing','pause','ended'].forEach(event=>media.addEventListener(event,sync)));
 const visibility=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.2});
 visibility.observe(container);
 if(motion.addEventListener)motion.addEventListener('change',()=>{userPaused=motion.matches;sync()});
 sync();
};
const makeMarquee=(element,label)=>{
 if(!element||!element.children.length)return;
 const viewport=document.createElement('div');
 viewport.className='marquee-viewport';
 viewport.setAttribute('role','region');
 viewport.setAttribute('aria-label',label);
 viewport.tabIndex=0;
 element.parentNode.insertBefore(viewport,element);
 viewport.appendChild(element);
 const originals=[...element.children];
 originals.forEach(item=>{
  const clone=item.cloneNode(true);
  clone.setAttribute('aria-hidden','true');
  clone.dataset.marqueeClone='true';
  clone.querySelectorAll('a,button,input,textarea,select,[tabindex]').forEach(control=>control.tabIndex=-1);
  element.appendChild(clone);
 });
 element.classList.add('marquee-track');
};
const imageGalleries=new Map();
let gallerySequence=0;
const makeImageCarousel=(container,images,label)=>{
 if(!container||!images.length)return;
 const id=`photo-gallery-${++gallerySequence}`;
 imageGalleries.set(id,images);
 container.classList.add('image-carousel');
 container.dataset.galleryId=id;
 container.setAttribute('role','region');
 container.setAttribute('aria-roledescription','carousel');
 container.setAttribute('aria-label',label);
 container.innerHTML=`<div class="gallery-stage"></div><div class="gallery-controls"><button class="gallery-step gallery-previous" type="button" aria-label="Previous photo">${iconSVG('arrow-left')}</button><span class="gallery-count" aria-live="polite"></span><button class="gallery-step gallery-next" type="button" aria-label="Next photo">${iconSVG('arrow-right')}</button>${autoplayControl}</div><div class="carousel-progress" aria-hidden="true"><span></span></div>`;
 const stage=$('.gallery-stage',container);
 let active=0,suppressClick=false,startX=null;
 const render=()=>{
  stage.innerHTML=[active-1,active,active+1].map((index,position)=>{
   if(index<0||index>=images.length)return'<div class="gallery-void" aria-hidden="true"></div>';
   const image=images[index],alt=image.alt||`Photo ${index+1} of ${images.length}`;
   return`<button class="gallery-panel ${position===1?'is-active':position===0?'is-previous':'is-next'}" type="button" data-index="${index}" aria-label="${position===1?'View':'Go to'} ${alt}"><img class="zoomable" src="${image.src}" alt="${alt}" loading="${position===1?'eager':'lazy'}"></button>`;
  }).join('');
  $('.gallery-count',container).textContent=`${String(active+1).padStart(2,'0')} / ${String(images.length).padStart(2,'0')}`;
  $('.gallery-previous',container).disabled=active===0;
  $('.gallery-next',container).disabled=active===images.length-1;
  $('.carousel-progress span',container).style.width=`${((active+1)/images.length)*100}%`;
 };
 const setActive=index=>{active=Math.max(0,Math.min(index,images.length-1));render()};
 container.addEventListener('click',event=>{
  if(suppressClick){event.preventDefault();suppressClick=false;return}
  const panel=event.target.closest('.gallery-panel');
  if(!panel)return;
  event.stopPropagation();
  const index=Number(panel.dataset.index);
  if(index===active)openLightbox(images,index,panel);
  else setActive(index);
 });
 stage.addEventListener('pointerdown',event=>{startX=event.clientX});
 stage.addEventListener('pointerup',event=>{
  if(startX===null)return;
  const distance=event.clientX-startX;
  startX=null;
  if(Math.abs(distance)<55)return;
  setActive(active+(distance<0?1:-1));
  suppressClick=true;
  setTimeout(()=>{suppressClick=false},0);
 });
 stage.addEventListener('pointercancel',()=>{startX=null});
 $('.gallery-previous',container).addEventListener('click',()=>setActive(active-1));
 $('.gallery-next',container).addEventListener('click',()=>setActive(active+1));
 render();
 configureAutoplay(container,()=>setActive((active+1)%images.length));
 container.addEventListener('keydown',event=>{
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
  const activePanel=container.querySelector('.gallery-panel.is-active');
  const current=Number(activePanel?.dataset.index||0);
  const next=Math.max(0,Math.min(current+(event.key==='ArrowRight'?1:-1),images.length-1));
  if(next===current)return;
  event.preventDefault();
  const target=container.querySelector(`.gallery-panel[data-index="${next}"]`);
  if(target){target.click();requestAnimationFrame(()=>container.querySelector('.gallery-panel.is-active')?.focus())}
 });
};
const photoItems=files=>files.map(src=>({src,alt:''}));
$$('.zoomable').filter(image=>!image.closest('[data-gallery-id]')).forEach(image=>{
 image.tabIndex=0;
 image.setAttribute('role','button');
 image.setAttribute('aria-label',image.alt?`View image: ${image.alt}`:'View image');
 image.addEventListener('keydown',event=>{
  if(event.key==='Enter'||event.key===' '){event.preventDefault();image.click()}
 });
});
// only one playing thing at a time (audio + videos)
document.addEventListener('play',e=>{$$('video,audio').forEach(m=>{if(m!==e.target)m.pause()})},true);

/* ---------- nav, language, reveal, lightbox ---------- */
const nav=$('#nav'),menu=$('#menu'),burger=$('#burger');
if(nav)addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>60),{passive:true});
const updateBurgerLabel=()=>{
 if(!burger)return;
 const isOpen=burger.getAttribute('aria-expanded')==='true',isArabic=document.documentElement.lang==='ar';
 burger.setAttribute('aria-label',isOpen?(isArabic?'إغلاق القائمة':'Close menu'):(isArabic?'فتح القائمة':'Open menu'));
};
const setMenuOpen=open=>{
 if(!menu||!burger)return;
 menu.classList.toggle('open',open);
 burger.setAttribute('aria-expanded',String(open));
 document.body.classList.toggle('menu-open',open);
 updateBurgerLabel();
};
if(burger&&menu)burger.addEventListener('click',()=>setMenuOpen(!menu.classList.contains('open')));
if(menu)$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenuOpen(false)));
addEventListener('keydown',event=>{
 if(event.key==='Escape'&&menu&&menu.classList.contains('open')){setMenuOpen(false);if(burger)burger.focus()}
});
document.addEventListener('pointerdown',event=>{
 if(menu&&burger&&nav&&menu.classList.contains('open')&&!nav.contains(event.target))setMenuOpen(false);
});
addEventListener('resize',()=>{if(innerWidth>1120&&menu&&menu.classList.contains('open'))setMenuOpen(false)});
const currentPage=location.pathname.split('/').pop()||'index.html';
$$('#menu a[data-page]').forEach(a=>{
  const page=a.getAttribute('href').split('#')[0].split('/').pop();
  const active=page===currentPage;
  a.classList.toggle('active',active);
  if(active)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
});
const lang=$('#lang');
const setLang=l=>{document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';lang.textContent=l==='ar'?'English':'العربية';updateBurgerLabel();try{localStorage.setItem('lang',l)}catch(e){}};
setLang((()=>{try{return localStorage.getItem('lang')}catch(e){}})()||((navigator.language||'').startsWith('ar')?'ar':'en'));
lang.addEventListener('click',()=>setLang(document.documentElement.lang==='ar'?'en':'ar'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
$$('.reveal').forEach(el=>io.observe(el));
const lb=$('#lb');
let lightboxItems=[],lightboxIndex=0,lightboxTrigger=null;
const closeLightbox=()=>{
 if(!lb||lb.hidden)return;
 lb.hidden=true;
 document.body.classList.remove('lightbox-open');
 if(lightboxTrigger)lightboxTrigger.focus();
};
const updateLightbox=()=>{
 if(!lb||!lightboxItems.length)return;
 const item=lightboxItems[lightboxIndex];
 $('.lightbox-image',lb).src=item.src;
 $('.lightbox-image',lb).alt=item.alt||`Photo ${lightboxIndex+1} of ${lightboxItems.length}`;
 $('.lightbox-count',lb).textContent=`${String(lightboxIndex+1).padStart(2,'0')} / ${String(lightboxItems.length).padStart(2,'0')}`;
 $('.lightbox-previous',lb).disabled=lightboxIndex===0;
 $('.lightbox-next',lb).disabled=lightboxIndex===lightboxItems.length-1;
};
const openLightbox=(items,index,trigger)=>{
 if(!lb||!items.length)return;
 if(!$('.lightbox-image',lb)){
  lb.innerHTML=`<button class="lightbox-close" type="button" aria-label="Close image viewer">${iconSVG('close')}</button><button class="lightbox-step lightbox-previous" type="button" aria-label="Previous image">${iconSVG('arrow-left')}</button><figure class="lightbox-figure"><img class="lightbox-image" alt=""><figcaption class="lightbox-count" aria-live="polite"></figcaption></figure><button class="lightbox-step lightbox-next" type="button" aria-label="Next image">${iconSVG('arrow-right')}</button>`;
  lb.setAttribute('role','dialog');
  lb.setAttribute('aria-modal','true');
  lb.setAttribute('aria-label','Image viewer');
  $('.lightbox-close',lb).addEventListener('click',closeLightbox);
  $('.lightbox-previous',lb).addEventListener('click',()=>{lightboxIndex=Math.max(0,lightboxIndex-1);updateLightbox()});
  $('.lightbox-next',lb).addEventListener('click',()=>{lightboxIndex=Math.min(lightboxItems.length-1,lightboxIndex+1);updateLightbox()});
  lb.addEventListener('click',event=>{if(event.target===lb)closeLightbox()});
 }
 lightboxItems=items;
 lightboxIndex=index;
 lightboxTrigger=trigger;
 lb.hidden=false;
 document.body.classList.add('lightbox-open');
 updateLightbox();
 $('.lightbox-close',lb).focus();
};
if(lb){
 document.addEventListener('click',event=>{
  const image=event.target.closest('.zoomable');
  if(!image)return;
  const gallery=image.closest('[data-gallery-id]');
  if(gallery){
   const items=imageGalleries.get(gallery.dataset.galleryId);
   if(items)openLightbox(items,Number(image.closest('.gallery-panel').dataset.index),image);
   return;
  }
  const images=$$('.zoomable').filter(item=>!item.closest('[data-gallery-id]')).map(item=>({src:item.currentSrc||item.src,alt:item.alt}));
  openLightbox(images,images.findIndex(item=>item.src===(image.currentSrc||image.src)),image);
 });
 addEventListener('keydown',event=>{
  if(event.key==='Escape')closeLightbox();
  if(lb.hidden)return;
  if(event.key==='ArrowLeft'){lightboxIndex=Math.max(0,lightboxIndex-1);updateLightbox()}
  if(event.key==='ArrowRight'){lightboxIndex=Math.min(lightboxItems.length-1,lightboxIndex+1);updateLightbox()}
 });
}
/* ---------- final interaction polish ---------- */
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && matchMedia('(hover:hover) and (pointer:fine)').matches){
  let pointerFrame=0,px=0,py=0;
  document.addEventListener('pointermove',event=>{
    px=(event.clientX/innerWidth-.5)*2;
    py=(event.clientY/innerHeight-.5)*2;
    if(pointerFrame)return;
    pointerFrame=requestAnimationFrame(()=>{
      document.documentElement.style.setProperty('--pointer-x',`${px.toFixed(3)}`);
      document.documentElement.style.setProperty('--pointer-y',`${py.toFixed(3)}`);
      pointerFrame=0;
    });
  },{passive:true});
}
/* A restrained musical staff ornament on selected page sections. */
$$('main > section.sec').forEach((section,index)=>{
  if(index===0 || section.querySelector('.strings'))return;
  const ornament=document.createElement('div');
  ornament.className='staff-ornament';
  ornament.setAttribute('aria-hidden','true');
  ornament.innerHTML='<svg viewBox="0 0 420 74" preserveAspectRatio="none"><path d="M0 12 C110 4 210 20 420 10 M0 25 C110 17 210 33 420 23 M0 38 C110 30 210 46 420 36 M0 51 C110 43 210 59 420 49 M0 64 C110 56 210 72 420 62"/><path d="M72 3 C95 20 54 45 88 69 M265 2 C236 21 291 48 260 71"/></svg>';
  section.appendChild(ornament);
});
if(lb){
  lb.addEventListener('keydown',event=>{
    if(event.key!=='Tab'||lb.hidden)return;
    const focusable=$$('button:not(:disabled)',lb);
    if(!focusable.length)return;
    const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  });
}
/* Keep page motion and decoration lightweight on reduced-motion devices. */
if(reduceMotion){
  document.documentElement.classList.add('reduced-motion');
}
window.YazanSite=Object.freeze({$, $$, T, iconSVG, decorateIcons, autoplayControl, configureAutoplay, makeMarquee, makeImageCarousel, photoItems});
})();
