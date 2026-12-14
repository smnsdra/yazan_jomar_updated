(()=>{
'use strict';
const {$,$$,T,iconSVG,autoplayControl,configureAutoplay}=window.YazanSite;
const COLLABS=[["Huthayan Arqam","هذيان أرقام","Hussein Al Jassmi","حسين الجسمي","https://youtu.be/31Z0_AsGHwg?is=bKrajtgMTZr04flJ"],["Sahak El Shawq","صحاك الشوق","Fadel Shaker","فضل شاكر","https://youtu.be/pDy8B_r81vY?is=Ht5C0M4UxFR0rzDB"],["Hada Aref","حدا عارف","Adam","آدم","https://youtu.be/N1JWUo7zjz4?is=cyyPto_1qWZ03b4k"],["Albi Mertah","قلبي مرتاح","Adam","آدم","https://youtu.be/oB5q2qpRxKA?is=onK8KwErkJCLSDbz"],["Qahwa","قهوة","Badr Hakim","بدر حكيم","https://youtu.be/tCUN1ukVXww?is=zTA7ZA7DU84pqRHt"],["Zelzal","زلزال","Rabeh Saqer","رابح صقر","https://youtu.be/uJfrv_754fk?is=UNJ-gCvvBYvbVk_w"]];
const TAQ=[["Hijaz Taqasim","تقاسيم حجاز","An oud improvisation built around the Hijaz maqam.","تقاسيم على آلة العود في مقام الحجاز.","hijaz"],["Bayat Taqasim","تقاسيم بيات","","","bayat"]];
const COV=[["يا طير — صباح النور","","ya-tayr"],["على جسر اللوزية","","jisr-lawzieh"],["وغلبني","","wghalabni"],["قالولي هان الود عليه","","qalouli"],["نسم علينا الهوى","","nassam"],["مقطوعة نداء — عبده داغر","","nida"]];
const STUDIO=[["fadelchaker_houssamsaabi"],["omar_sabbagh_studio"]];
const REL=[
 {id:'hallucinations',en:'Hallucinations',ar:'هلوسات',dEn:'An original instrumental composition by Yazan Jomar.',dAr:'مقطوعة موسيقية آلية من تأليف يزن جومر.',tag:['Original composition','مقطوعة أصلية']},
 {id:'yatoul',en:'يطول عمرك أم زياد',ar:'يطول عمرك أم زياد',dEn:'Yazan contributed to the composition and arrangement.',dAr:'شارك يزن في التلحين والتوزيع الموسيقي.',tag:['Nabad Band','فرقة نبض']},
 {id:'lira',en:'الليرة',ar:'الليرة',dEn:'A musical work from Nabad Band’s repertoire. Lyrics by Mona Al-Sheikh Ibrahim.',dAr:'عمل موسيقي من أعمال فرقة نبض. كلمات الأغنية: منى الشيخ إبراهيم.',tag:['Nabad Band','فرقة نبض']},
 {id:'amfakker',en:'عم فكر فل عم فكر ضل',ar:'عم فكر فل عم فكر ضل',dEn:'Yazan contributed to the composition and arrangement. Lyrics by Rami Koussa.',dAr:'شارك يزن في التلحين والتوزيع الموسيقي. الكلمات: رامي كوسا.',tag:['Nabad Band','فرقة نبض']},
 {id:'madfoun',en:'What Is Buried Must Remain',ar:'ما دُفن يجب أن يبقى',dEn:'A film project featuring Yazan’s musical contribution through studio-based music work.',dAr:'مشروع سينمائي ساهم فيه يزن من خلال العمل الموسيقي داخل الاستوديو.',tag:['Film Music · 2022','الموسيقى السينمائية · 2022'],noAudio:true}];

const playIcon=iconSVG('play','p1'),pauseIcon=iconSVG('pause','p2');
const formatTime=seconds=>isFinite(seconds)?Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0'):'0:00';
const localizedText=(en,ar)=>document.documentElement.dir==='rtl'?ar:en;
const BAR_COUNT=72;
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let audioContext;

const attachWaveformPlayer=(media,host,release)=>{
 const isVideo=media instanceof HTMLVideoElement;
 const controls=document.createElement('div');
 controls.className='waveform-controls';
 controls.innerHTML=`<div class="ctl"><button class="play" type="button">${playIcon}${pauseIcon}</button><span class="t cur">0:00</span><div class="waveform-track"><canvas aria-hidden="true"></canvas><input class="prog" type="range" min="0" max="1000" value="0"></div><span class="t dur">0:00</span><button class="media-mute" type="button"></button>${isVideo?'<button class="media-fullscreen" type="button"></button>':''}</div>`;
 host.append(controls);
 media.controls=false;

 const canvas=$('canvas',controls),context=canvas.getContext('2d'),button=$('.play',controls),progress=$('.prog',controls),current=$('.cur',controls),duration=$('.dur',controls),mute=$('.media-mute',controls);
 const track=$('.waveform-track',controls);
 let analyser,data,animationFrame,pendingSeek=null;
 const seed=Array.from(media.currentSrc||media.src).reduce((total,character)=>total+character.charCodeAt(0),0);
 const heights=Array.from({length:BAR_COUNT},(_,index)=>{
  const envelope=.24+.76*Math.abs(Math.sin(index*.115+seed*.013));
  const detail=.3+.7*Math.abs(Math.sin((index+seed)*12.9898)*Math.cos((index+seed)*4.1414));
  return Math.max(.16,envelope*detail);
 });
 const resizeCanvas=()=>{
  const rect=track.getBoundingClientRect(),ratio=devicePixelRatio||1;
  canvas.width=Math.round(rect.width*ratio);
  canvas.height=Math.round(rect.height*ratio);
 };
 const drawWaveform=()=>{
  const width=canvas.width,height=canvas.height;
  if(!width||!height)return;
  context.clearRect(0,0,width,height);
  const animate=analyser&&!media.paused&&!reducedMotion.matches;
  if(animate)analyser.getByteFrequencyData(data);
  const barWidth=width/BAR_COUNT,played=pendingSeek!==null?pendingSeek:media.duration?media.currentTime/media.duration:0;
  for(let index=0;index<BAR_COUNT;index++){
   let value=heights[index];
   if(animate){
    const bin=Math.floor(Math.pow(index/BAR_COUNT,1.6)*data.length*.7);
    value=Math.max(.16,value*.4+(data[bin]/255)*.75);
   }
   const barHeight=Math.max(2,value*height*.86);
   context.fillStyle=index/BAR_COUNT<=played?'rgba(217,147,59,.95)':'rgba(228,232,235,.3)';
   context.fillRect(index*barWidth+barWidth*.2,(height-barHeight)/2,barWidth*.6,barHeight);
  }
  if(animate)animationFrame=requestAnimationFrame(drawWaveform);
 };
 const updateControls=()=>{
  const isPlaying=!media.paused&&!media.ended;
  const currentTime=pendingSeek!==null&&media.duration?pendingSeek*media.duration:media.currentTime;
  controls.classList.toggle('is-playing',isPlaying);
  button.setAttribute('aria-label',localizedText(isPlaying?'Pause':'Play',isPlaying?'إيقاف مؤقت':'تشغيل'));
  progress.setAttribute('aria-label',localizedText('Seek playback','تحريك التشغيل'));
  current.textContent=formatTime(currentTime);
  duration.textContent=formatTime(media.duration);
  if(pendingSeek===null)progress.value=media.duration?media.currentTime/media.duration*1000:0;
  progress.setAttribute('aria-valuetext',`${formatTime(currentTime)} / ${formatTime(media.duration)}`);
  mute.textContent=localizedText(media.muted?'Unmute':'Mute',media.muted?'إلغاء الكتم':'كتم');
  mute.setAttribute('aria-label',localizedText(media.muted?'Unmute audio':'Mute audio',media.muted?'إلغاء كتم الصوت':'كتم الصوت'));
  if(fullscreen)fullscreen.setAttribute('aria-label',localizedText('Fullscreen','ملء الشاشة'));
  drawWaveform();
 };
 const setupAnalyser=()=>{
  if(analyser||reducedMotion.matches||!location.protocol.startsWith('http'))return;
  try{
   audioContext=audioContext||new(window.AudioContext||window.webkitAudioContext)();
   const source=audioContext.createMediaElementSource(media);
   analyser=audioContext.createAnalyser();
   analyser.fftSize=512;
   analyser.smoothingTimeConstant=.8;
   data=new Uint8Array(analyser.frequencyBinCount);
   source.connect(analyser);
   analyser.connect(audioContext.destination);
  }catch(error){console.error('Unable to create media waveform analyser.',error)}
 };
 const play=async()=>{
  if(media.paused){
   setupAnalyser();
   if(audioContext&&audioContext.state==='suspended'){
    try{await audioContext.resume()}catch(error){console.error('Unable to resume audio analysis.',error)}
   }
   try{await media.play()}catch(error){if(error.name!=='AbortError')console.error('Unable to play media.',error)}
  }else media.pause();
 };
 button.addEventListener('click',play);
 media.addEventListener('click',()=>{if(isVideo)play()});
 $('.media-mute',controls).addEventListener('click',()=>{media.muted=!media.muted;updateControls()});
 const fullscreen=$('.media-fullscreen',controls);
 if(fullscreen)fullscreen.addEventListener('click',()=>{
  if(media.requestFullscreen)media.requestFullscreen().catch(error=>console.error('Unable to enter fullscreen.',error));
 });
 progress.addEventListener('input',()=>{
  if(media.duration){
   pendingSeek=Number(progress.value)/1000;
   media.currentTime=pendingSeek*media.duration;
  }
  updateControls();
 });
 media.addEventListener('seeked',()=>{pendingSeek=null;updateControls()});
 media.addEventListener('loadstart',()=>{pendingSeek=null;updateControls()});
 media.addEventListener('play',()=>{
  $$('audio,video').forEach(other=>{if(other!==media)other.pause()});
  if(release){
   release.classList.add('playing','spinning');
   $('.vinyl',release).style.animationPlayState='running';
  }
  updateControls();
 });
 media.addEventListener('playing',()=>{cancelAnimationFrame(animationFrame);drawWaveform()});
 media.addEventListener('pause',()=>{
  cancelAnimationFrame(animationFrame);
  if(release){
   release.classList.remove('playing');
   $('.vinyl',release).style.animationPlayState='paused';
  }
  updateControls();
 });
 media.addEventListener('ended',()=>{
  media.currentTime=0;
  if(release){
   release.classList.remove('playing','spinning');
   $('.vinyl',release).style.animationPlayState='';
  }
  updateControls();
 });
 ['loadedmetadata','durationchange','timeupdate','volumechange'].forEach(event=>media.addEventListener(event,updateControls));
 if('ResizeObserver' in window){
  const observer=new ResizeObserver(()=>{resizeCanvas();drawWaveform()});
  observer.observe(track);
 }else addEventListener('resize',()=>{resizeCanvas();drawWaveform()});
 document.addEventListener('musicpanelchange',()=>{
  if(track.getBoundingClientRect().width){resizeCanvas();drawWaveform()}
 });
 if(isVideo)media.preload=media.preload||'metadata';
 updateControls();
 return play;
};

const renderVideoCarousel=(container,items,label)=>{
 if(!container||!items.length)return;
 container.classList.add('video-carousel');
 container.setAttribute('role','region');
 container.setAttribute('aria-roledescription','carousel');
 container.setAttribute('aria-label',label);
 container.innerHTML=`<div class="video-feature"><div class="video-screen"><video class="video-player" preload="metadata" playsinline></video></div><div class="video-caption"><p class="eyebrow">${T('Featured recording','تسجيل مختار')}</p><p class="video-count" aria-live="polite"></p><h4 class="video-title"></h4><p class="video-description"></p></div></div><div class="video-collection"><button class="video-step video-previous" type="button" aria-label="Previous video">${iconSVG('arrow-left')}</button><div class="video-items" role="group" aria-label="Choose a video"></div><button class="video-step video-next" type="button" aria-label="Next video">${iconSVG('arrow-right')}</button>${autoplayControl}</div><div class="carousel-progress" aria-hidden="true"><span></span></div>`;
 const player=$('.video-player',container),title=$('.video-title',container),description=$('.video-description',container),count=$('.video-count',container),itemsNode=$('.video-items',container);
 const playVideo=attachWaveformPlayer(player,$('.video-screen',container));
 let active=-1,dragStartX=null,dragStartScroll=0,dragged=false;
 const setActive=(index,startPlayback=false)=>{
  const next=Math.max(0,Math.min(index,items.length-1));
  if(next===active){
   if(startPlayback)playVideo();
   return;
  }
  active=next;
  const item=items[active];
  player.pause();
  player.src=`media/video/${item[4]}.mp4`;
  player.load();
  title.innerHTML=T(item[0],item[1]||item[0]);
  description.innerHTML=item[2]||item[3]?T(item[2]||'',item[3]||item[2]||''):'';
  count.textContent=`${String(active+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`;
  $$('.video-choice',itemsNode).forEach((button,index)=>button.setAttribute('aria-pressed',String(index===active)));
  $$('.video-choice',itemsNode)[active]?.scrollIntoView({behavior:reducedMotion.matches?'auto':'smooth',block:'nearest',inline:'nearest'});
  $('.video-previous',container).disabled=active===0;
  $('.video-next',container).disabled=active===items.length-1;
  $('.carousel-progress span',container).style.width=`${((active+1)/items.length)*100}%`;
  if(startPlayback)playVideo();
 };
 itemsNode.innerHTML=items.map((item,index)=>`<button class="video-choice" type="button" aria-pressed="false"><span class="video-choice-number">${String(index+1).padStart(2,'0')}</span><span>${T(item[0],item[1]||item[0])}</span></button>`).join('');
 itemsNode.addEventListener('click',event=>{
  if(dragged){event.preventDefault();dragged=false;return}
  const button=event.target.closest('.video-choice');
  if(button)setActive($$('.video-choice',itemsNode).indexOf(button),true);
 });
 itemsNode.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='mouse'||event.button!==0)return;
  dragStartX=event.clientX;
  dragStartScroll=itemsNode.scrollLeft;
  dragged=false;
 });
 itemsNode.addEventListener('pointermove',event=>{
  if(dragStartX===null)return;
  const distance=event.clientX-dragStartX;
  if(Math.abs(distance)>5)dragged=true;
  if(dragged)itemsNode.scrollLeft=dragStartScroll-distance;
 });
 const endDrag=()=>{dragStartX=null;if(dragged)setTimeout(()=>{dragged=false},0)};
 itemsNode.addEventListener('pointerup',endDrag);
 itemsNode.addEventListener('pointercancel',endDrag);
 $('.video-previous',container).addEventListener('click',()=>setActive(active-1,true));
 $('.video-next',container).addEventListener('click',()=>setActive(active+1,true));
 setActive(0);
 configureAutoplay(container,()=>setActive((active+1)%items.length));
};

renderVideoCarousel($('#taqasim'),TAQ,'Oud and taqasim videos');
renderVideoCarousel($('#covers'),COV.map(item=>[item[0],item[1]||item[0],'','',item[2]]),'Oud cover videos');
renderVideoCarousel($('#studio'),STUDIO.map(item=>['Studio session','جلسة استوديو','','',item[0]]),'Studio videos');
const collaborations=$('#collabs');
if(collaborations)collaborations.innerHTML=COLLABS.map(item=>`<li><div><h4>${T(item[0]+' — '+item[2],item[1]+' — '+item[3])}</h4><small>${T('Role: Oud Player','الدور: عازف عود')}</small></div><a class="btn" target="_blank" rel="noopener" href="${item[4]}">${T('Listen Now','استمع الآن')}</a></li>`).join('');

const tabs=$$('.music-tab',$('.music-tabs')||document);
if(tabs.length){
 const activateTab=(index,moveFocus=false)=>{
  const activeTab=tabs[index];
  if(!activeTab)return;
  tabs.forEach((tab,tabIndex)=>{
   const selected=tabIndex===index;
   tab.setAttribute('aria-selected',String(selected));
   tab.tabIndex=selected?0:-1;
   const panel=document.getElementById(tab.getAttribute('aria-controls'));
   if(panel)panel.hidden=!selected;
  });
  document.dispatchEvent(new Event('musicpanelchange'));
  if(moveFocus)activeTab.focus();
 };
 tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activateTab(index));
  tab.addEventListener('keydown',event=>{
   const rtl=document.documentElement.dir==='rtl';
   let nextIndex;
   if(event.key==='ArrowRight')nextIndex=(index+(rtl?-1:1)+tabs.length)%tabs.length;
   else if(event.key==='ArrowLeft')nextIndex=(index+(rtl?1:-1)+tabs.length)%tabs.length;
   else if(event.key==='Home')nextIndex=0;
   else if(event.key==='End')nextIndex=tabs.length-1;
   else return;
   event.preventDefault();
   activateTab(nextIndex,true);
  });
 });
 const selectedIndex=tabs.findIndex(tab=>tab.getAttribute('aria-selected')==='true');
 activateTab(selectedIndex<0?0:selectedIndex);
}

const releases=$('#releases');
if(releases)releases.innerHTML=REL.map(release=>`<article class="rel" data-id="${release.id}">
<div class="sleeve"><div class="vinyl"></div><img class="cover" src="img/covers/${release.id}.webp" alt="${release.en}"></div>
<div><p class="eyebrow">${T(release.tag[0],release.tag[1])}</p><h4>${T(release.en,release.ar)}</h4>${release.alt?`<p class="alt">${release.alt}</p>`:''}<p>${T(release.dEn,release.dAr)}</p><p class="small">Yazan Jomar · يزن جومر</p>
<div class="player">${release.noAudio?`<span class="soon">${T('Audio coming soon','الصوت قريبًا')}</span>`:`<audio preload="metadata" src="media/audio/${release.id}.mp3"></audio>`}</div></div></article>`).join('');
$$('.rel').forEach(release=>{
 const audio=$('audio',release);
 if(!audio)return;
 attachWaveformPlayer(audio,$('.player',release),release);
});

const featuredVideo=$('.featured-perf video');
if(featuredVideo){
 const featuredMedia=document.createElement('div');
 featuredMedia.className='featured-media';
 featuredVideo.before(featuredMedia);
 featuredMedia.append(featuredVideo);
 attachWaveformPlayer(featuredVideo,featuredMedia);
}
})();
