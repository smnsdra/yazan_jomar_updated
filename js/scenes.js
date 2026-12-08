/* ==========================================================================
   YAZAN JOMAR — SCENES ENGINE
   GSAP + ScrollTrigger (vendored in js/vendor). Everything degrades:
   no GSAP  -> the page still works (content visible, IntersectionObserver reveal).
   reduced motion -> no loader, no wipe, no scrub, no pinned passage.
   ========================================================================== */
(()=>{
'use strict';
const doc=document,root=doc.documentElement;
const $=(s,r=doc)=>r.querySelector(s),$$=(s,r=doc)=>[...r.querySelectorAll(s)];
if(!window.gsap||!window.ScrollTrigger){console.warn('GSAP unavailable: static fallback.');return}
const {gsap,ScrollTrigger}=window;
gsap.registerPlugin(ScrollTrigger);
root.classList.add('has-gsap');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const isRTL=()=>root.dir==='rtl';
const page=(doc.body.className.match(/page-([a-z]+)/)||[])[1]||'home';
const store={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}},del(k){try{sessionStorage.removeItem(k)}catch(e){}}};

/* ---------- 1. injected layers ---------- */
const stage=doc.createElement('div');
stage.className='stage';stage.setAttribute('aria-hidden','true');
stage.innerHTML='<i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i><svg class="stage-staff" viewBox="0 0 1600 900" preserveAspectRatio="none"><g id="stageStaff"></g></svg><div class="grain"></div>';
doc.body.prepend(stage);
const wipe=doc.createElement('div');
wipe.className='wipe';wipe.setAttribute('aria-hidden','true');wipe.innerHTML='<i></i><i></i><i></i><i></i><i></i>';
const wipeMark=doc.createElement('div');
wipeMark.className='wipe-mark';wipeMark.setAttribute('aria-hidden','true');
wipeMark.innerHTML='<span>Yazan <em>Jomar</em></span>';
doc.body.append(wipe,wipeMark);

/* ---------- 2. SVG morph engine (real path interpolation) ---------- */
const W=1600,H=900,PTS=9;
const smooth=(pts)=>{ // Catmull-Rom -> cubic bezier
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for(let i=0;i<pts.length-1;i++){
    const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
    d+=`C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
};
// Three musical states, defined per line (0..4) and per sample point (0..PTS-1)
const stateY={
  staff:(i,t,cy)=>cy+(i-2)*34,
  strings:(i,t,cy)=>{const spread=46-34*t;return cy+(i-2)*spread+Math.sin(t*Math.PI)*(-26)*(1-Math.abs(i-2)*.15)},
  wave:(i,t,cy)=>{const env=Math.sin(t*Math.PI);return cy+(i-2)*26+Math.sin(t*Math.PI*5+i*.7)*38*env+Math.sin(t*Math.PI*11+i)*10*env},
  groove:(i,t,cy)=>cy+(i-2)*30+Math.sin(t*Math.PI*2+i*.4)*14
};
const stateW={staff:i=>1,strings:i=>1.2+i*.5,wave:i=>1.8,groove:i=>1.3};
const buildState=(name,cy)=>Array.from({length:5},(_,i)=>Array.from({length:PTS},(_,k)=>{const t=k/(PTS-1);return [t*(W+80)-40,stateY[name](i,t,cy)]}));
const createStaff=(group,sequence,{cy=H*.5,stroke='var(--amber)',baseOpacity=1}={})=>{
  const states=sequence.map(n=>buildState(n,cy));
  const paths=Array.from({length:5},()=>{const p=doc.createElementNS('http://www.w3.org/2000/svg','path');p.style.stroke=stroke;group.appendChild(p);return p});
  const set=(prog)=>{
    const max=states.length-1,p=Math.max(0,Math.min(max,prog)),a=Math.floor(Math.min(p,max-1e-6)),b=Math.min(a+1,max);
    const e=gsap.parseEase('power2.inOut')(p-a);
    paths.forEach((path,i)=>{
      const pts=states[a][i].map((pt,k)=>[pt[0],pt[1]+(states[b][i][k][1]-pt[1])*e]);
      path.setAttribute('d',smooth(pts));
      const wa=stateW[sequence[a]](i),wb=stateW[sequence[b]](i);
      path.style.strokeWidth=(wa+(wb-wa)*e).toFixed(2);
      path.style.opacity=baseOpacity*(.55+.45*(i+1)/5);
    });
  };
  set(0);
  return {set,paths};
};
// Closed 4-segment bezier shapes for image masks (objectBoundingBox units)
const MASKS={
  circle:[[.5,.125],[.7761,.125],[1,.2929],[1,.5],[1,.7071],[.7761,.875],[.5,.875],[.2239,.875],[0,.7071],[0,.5],[0,.2929],[.2239,.125]],
  oud:[[.5,.05],[.7667,.15],[.9667,.375],[.9333,.65],[.9,.875],[.7,.975],[.5,.975],[.3,.975],[.1,.875],[.0667,.65],[.0333,.375],[.2333,.15]]
};
const maskD=(m)=>{const q=m;return `M${q[0][0]} ${q[0][1]}C${q[1][0]} ${q[1][1]} ${q[2][0]} ${q[2][1]} ${q[3][0]} ${q[3][1]}C${q[4][0]} ${q[4][1]} ${q[5][0]} ${q[5][1]} ${q[6][0]} ${q[6][1]}C${q[7][0]} ${q[7][1]} ${q[8][0]} ${q[8][1]} ${q[9][0]} ${q[9][1]}C${q[10][0]} ${q[10][1]} ${q[11][0]} ${q[11][1]} ${q[0][0]} ${q[0][1]}Z`};
const morphMask=(pathEl,from,to,t)=>{pathEl.setAttribute('d',maskD(from.map((pt,i)=>[pt[0]+(to[i][0]-pt[0])*t,pt[1]+(to[i][1]-pt[1])*t])))};
// Vinyl grooves
const grooves=(g,{from=30,to=140,step=5,accent=4,big=false}={})=>{
  let html=big?'<circle r="149" fill="#091114" stroke="#0B4A5A" stroke-width="2"/><circle r="148" fill="url(#none)" />':'';
  for(let r=from,n=0;r<=to;r+=step,n++){html+=`<circle r="${r}" stroke="${n%accent===0?'#D9933B':'#E4E8EB'}" stroke-width="${n%accent===0?1.1:.6}" opacity="${n%accent===0?.7:.32}"/>`}
  html+='<circle r="26" fill="#0F1215" stroke="#D9933B" stroke-width="1.2"/><circle r="5" fill="#D9933B"/>';
  g.innerHTML=html;
};

/* ---------- 3. text splitting (Arabic stays whole-word: never break joined letters) ---------- */
const splitNode=(node,chars)=>{
  const out=[];
  [...node.childNodes].forEach(child=>{
    if(child.nodeType===3){
      const parts=child.textContent.split(/(\s+)/);
      const frag=doc.createDocumentFragment();
      parts.forEach(part=>{
        if(!part)return;
        if(/^\s+$/.test(part)){frag.appendChild(doc.createTextNode(' '));return}
        const w=doc.createElement('span');w.className='sp-w';
        if(chars){
          part.split('').forEach(ch=>{const s=doc.createElement('span');s.className='sp';s.textContent=ch;w.appendChild(s);out.push(s)});
        }else{const s=doc.createElement('span');s.className='sp';s.textContent=part;w.appendChild(s);out.push(s)}
        frag.appendChild(w);
      });
      child.replaceWith(frag);
    }else if(child.nodeType===1){out.push(...splitNode(child,chars))}
  });
  return out;
};
const splitHeading=(el)=>{
  const mode=el.dataset.split||'words';
  const parts={en:[],ar:[]};
  $$('.en',el).forEach(n=>parts.en.push(...splitNode(n,mode==='chars')));
  $$('.ar',el).forEach(n=>parts.ar.push(...splitNode(n,false)));
  if(!$('.en',el)&&!$('.ar',el))parts.en.push(...splitNode(el,mode==='chars'));
  el.setAttribute('aria-label',(el.textContent||'').replace(/\s+/g,' ').trim());
  return parts;
};
const activeParts=(parts)=>root.lang==='ar'?parts.ar:parts.en;

/* ---------- 4. mood (ambient lighting follows the scene) ---------- */
root.dataset.mood='dark';
const moodTriggers=()=>{
  $$('[data-mood]').forEach(sec=>{
    ScrollTrigger.create({trigger:sec,start:'top 55%',end:'bottom 45%',onToggle:self=>{if(self.isActive)root.dataset.mood=sec.dataset.mood}});
  });
};

/* ---------- 5. global morphing staff (staff -> strings -> waveform -> grooves -> staff) ---------- */
const stageMorph=createStaff($('#stageStaff'),['staff','strings','wave','groove','staff'],{stroke:'var(--ivory)',baseOpacity:1});
const bindStageMorph=()=>{
  if(reduce){stageMorph.set(0);return}
  ScrollTrigger.create({trigger:doc.body,start:0,end:'bottom bottom',scrub:.6,onUpdate:s=>stageMorph.set(s.progress*4)});
};

/* ---------- warm up internal pages before navigation ---------- */
const prefetchedPages=new Set();
const prefetchPage=url=>{
  try{
    const target=new URL(url,location.href);
    if(target.origin!==location.origin||target.pathname===location.pathname||prefetchedPages.has(target.href))return;
    if(!/\.html?$|\/$/.test(target.pathname))return;
    prefetchedPages.add(target.href);
    const link=doc.createElement('link');
    link.rel='prefetch';
    link.href=target.href;
    link.as='document';
    doc.head.appendChild(link);
  }catch(error){}
};
doc.querySelectorAll('.nav a[data-page]').forEach(link=>{
  const warm=()=>prefetchPage(link.href);
  link.addEventListener('pointerenter',warm,{passive:true});
  link.addEventListener('focus',warm,{passive:true});
  link.addEventListener('touchstart',warm,{passive:true});
});

/* ---------- 6. page transitions ---------- */
let leaving=false;
const leave=(url)=>{
  if(leaving)return;leaving=true;
  if(reduce){location.href=url;return}
  store.set('yj-nav','1');
  wipe.classList.add('is-on');
  gsap.timeline({onComplete:()=>{location.href=url}})
    .set($$('i',wipe),{transformOrigin:isRTL()?'100% 50%':'0 50%'})
    .to($$('i',wipe),{scaleX:1,duration:.38,ease:'power3.inOut',stagger:.045})
    .to(wipeMark,{opacity:1,duration:.22,ease:'power2.out'},'-=.16');
  setTimeout(()=>{if(location.href!==url)location.href=url},1300);
};
doc.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');
  if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(a.target&&a.target!=='_self')return;
  if(a.hasAttribute('download'))return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||!/\.html?$|\/$/.test(u.pathname))return;
  if(u.pathname===location.pathname){ // same page: let the hash/scroll behave normally
    return;
  }
  e.preventDefault();leave(u.href);
});
addEventListener('pageshow',e=>{if(e.persisted){leaving=false;wipe.classList.remove('is-on');gsap.set($$('i',wipe),{scaleX:0});gsap.set(wipeMark,{opacity:0});root.classList.remove('is-arriving')}});
const arrive=()=>new Promise(resolve=>{
  const arriving=store.get('yj-nav')==='1';store.del('yj-nav');
  if(!arriving||reduce){root.classList.remove('is-arriving');resolve();return}
  wipe.classList.add('is-on');
  gsap.set($$('i',wipe),{scaleX:1,transformOrigin:isRTL()?'0 50%':'100% 50%'});
  gsap.set(wipeMark,{opacity:1});
  root.classList.remove('is-arriving');
  gsap.timeline({onComplete:()=>{wipe.classList.remove('is-on');resolve()}})
    .to(wipeMark,{opacity:0,duration:.18,ease:'power2.in'})
    .to($$('i',wipe),{scaleX:0,duration:.42,ease:'power3.inOut',stagger:.045},'-=.05');
  setTimeout(resolve,1000);
});

/* ---------- 7. typewriter loader (first visit in a session) ---------- */
const runLoader=()=>new Promise(resolve=>{
  if(reduce||store.get('yj-seen')||store.get('yj-nav')==='1'){resolve();return}
  store.set('yj-seen','1');
  const ar=root.lang==='ar',phrase=ar?'يزن جومر':'Yazan Jomar';
  const L=doc.createElement('div');
  L.className='loader';L.setAttribute('role','status');L.setAttribute('aria-label',ar?'جارٍ التحميل':'Loading');
  const ys=[20,40,60,80,100];
  const notes=[[44,80],[104,60],[164,70],[224,40],[284,60],[344,50],[404,80],[464,40],[524,60]];
  L.innerHTML=`<svg class="loader-staff" viewBox="0 0 560 120" aria-hidden="true">${ys.map(y=>`<line class="ln" x1="0" y1="${y}" x2="560" y2="${y}"/>`).join('')}${notes.map(n=>`<g class="nt"><ellipse class="note" cx="${n[0]}" cy="${n[1]}" rx="9" ry="6.5" transform="rotate(-18 ${n[0]} ${n[1]})"/><line class="stem" x1="${n[0]+8}" y1="${n[1]-2}" x2="${n[0]+8}" y2="${n[1]-40}"/></g>`).join('')}</svg><div class="loader-type" aria-hidden="true"><span class="tx"></span><i class="caret"></i></div><button class="loader-skip" type="button">${ar?'تخطي':'Skip'}</button>`;
  doc.body.append(L);
  const lines=$$('.ln',L),nts=$$('.nt',L),tx=$('.tx',L);
  lines.forEach(l=>{const len=560;l.style.strokeDasharray=len;l.style.strokeDashoffset=len});
  let done=false;
  const finish=()=>{
    if(done)return;done=true;
    gsap.timeline({onComplete:()=>{L.remove();resolve()}})
      .to(L,{yPercent:-100,duration:.95,ease:'power4.inOut'});
  };
  const tl=gsap.timeline({onComplete:()=>gsap.delayedCall(.25,finish)});
  tl.to(lines,{strokeDashoffset:0,duration:.7,ease:'power2.out',stagger:.06})
    .to({n:0},{n:phrase.length,duration:Math.min(1.6,.16*phrase.length),ease:`steps(${phrase.length})`,onUpdate:function(){tx.textContent=phrase.slice(0,Math.round(this.targets()[0].n))}},'-=.2');
  nts.forEach((g,i)=>tl.to($$('.note,.stem',g),{opacity:1,duration:.01},.7+i*.17));
  L.addEventListener('click',finish);
  addEventListener('keydown',finish,{once:true});
  $('.loader-skip',L).addEventListener('click',finish);
  setTimeout(finish,3600);
});

/* ---------- 8. reveals ---------- */
const initReveals=()=>{
  if(reduce){$$('.reveal').forEach(el=>{el.style.opacity=1;el.style.transform='none'});return}
  // text reveals — different treatment per editorial moment
  $$('[data-split]').forEach((el,idx)=>{
    const parts=splitHeading(el);
    const mode=el.dataset.split;
    const run=()=>{
      const t=activeParts(parts);
      if(!t.length)return;
      const vars=mode==='chars'?{yPercent:115,rotate:6,opacity:0,stagger:.028,duration:1.1,ease:'expo.out'}
        :idx%2?{yPercent:105,skewY:5,opacity:0,stagger:.09,duration:1.15,ease:'expo.out'}
        :{yPercent:110,opacity:0,stagger:.08,duration:1.2,ease:'power4.out'};
      gsap.from(t,{...vars,scrollTrigger:{trigger:el,start:'top 82%',once:true}});
    };
    run();
  });
  // image reveals
  $$('[data-reveal=mask]').forEach(el=>gsap.fromTo(el,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 85%',once:true}}));
  $$('[data-reveal=rise]').forEach(el=>gsap.from(el,{y:80,opacity:0,scale:.94,duration:1.3,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  $$('[data-reveal=circle]').forEach(el=>gsap.from(el,{y:70,opacity:0,duration:1.3,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  // generic .reveal — staggered batch, varied by position
  const rv=$$('.reveal');
  if(rv.length){gsap.set(rv,{opacity:0,y:46});}
  if(rv.length)ScrollTrigger.batch(rv,{start:'top 90%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:1.1,ease:'power3.out',stagger:.12,overwrite:true})});
  // parallax layers
  $$('[data-speed]').forEach(el=>{
    const s=parseFloat(el.dataset.speed)||.1;
    gsap.fromTo(el,{y:()=>-s*220},{y:()=>s*220,ease:'none',scrollTrigger:{trigger:el.closest('.scene,.sec,section')||el,start:'top bottom',end:'bottom top',scrub:true,invalidateOnRefresh:true}});
  });
};

/* ---------- 9. magnetic buttons ---------- */
const initMagnetic=()=>{
  if(!fine||reduce)return;
  $$('.magnetic,.cta,.btn.amber,.gallery-step').forEach(el=>{
    const xs=gsap.quickTo(el,'x',{duration:.5,ease:'power3.out'}),ys=gsap.quickTo(el,'y',{duration:.5,ease:'power3.out'});
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();xs((e.clientX-(r.left+r.width/2))*.25);ys((e.clientY-(r.top+r.height/2))*.3)});
    el.addEventListener('pointerleave',()=>{xs(0);ys(0)});
  });
};

/* ---------- 10. HOME ---------- */
const heroEntrance=()=>{
  const hero=$('.scene-hero');if(!hero||reduce)return;
  const back=$$('.hl-word-back .en,.hl-word-back .ar',hero),front=$$('.hl-word-front em',hero);
  if(reduce)return;
  const tl=gsap.timeline({defaults:{ease:'expo.out'}});
  tl.from($('.hl-photo',hero),{opacity:0,scale:1.15,duration:2.2,ease:'power2.out'},0)
    .from($('.hl-glow',hero),{opacity:0,scale:.6,duration:2.2},0.1)
    .from($('.hl-rosette',hero),{opacity:0,scale:.7,rotate:-30,duration:2.4},0.1)
    .from(back,{yPercent:30,opacity:0,duration:1.9},.2)
    .from($('.hl-subject',hero),{yPercent:7,opacity:0,duration:1.9},.45)
    .to($$('.front-line',hero),{strokeDashoffset:0,duration:2.2,ease:'power2.inOut',stagger:.2},.6)
    .from(front,{yPercent:60,opacity:0,duration:1.6},.85)
    .from($$('.hl-note',hero),{opacity:0,duration:1.6,stagger:.25},1.2)
    .from($$('.hero-meta,.hero-pretitle,.hero-role,.hero-quote,.hero-actions .button,.hero-scroll',hero),{y:30,opacity:0,duration:1.2,stagger:.07},1.05)
    .from($('.hero-vertical',hero),{opacity:0,duration:1.6},1.4);
  gsap.to($('.hl-rosette',hero),{rotate:'+=360',duration:160,repeat:-1,ease:'none'});
  // staff paths draw in
  heroStaff.paths.forEach((p,i)=>{const len=p.getTotalLength?p.getTotalLength():2000;p.style.strokeDasharray=len;p.style.strokeDashoffset=len;tl.to(p,{strokeDashoffset:0,duration:2.4,ease:'power2.inOut'},.35+i*.1)});
};
let heroStaff;
const initHome=()=>{
  const hero=$('.scene-hero');if(!hero)return;
  heroStaff=createStaff($('.staff-g',hero),['staff','strings','wave'],{cy:H*.58,stroke:'var(--amber)',baseOpacity:.95});
  if(!reduce){
    // scroll-driven morph of the hero staff, plus depth parallax between layers
    ScrollTrigger.create({trigger:hero,start:'top top',end:'bottom top',scrub:.5,onUpdate:s=>heroStaff.set(s.progress*2)});
    const depth=[['.hl-photo',.14],['.hl-glow',.3],['.hl-rosette',.22],['.hl-word-back',.18],['.hl-subject',.06],['.hl-word-front',.32],['.hero-copy',.1]];
    depth.forEach(([sel,k])=>{const el=$(sel,hero);if(el)gsap.to(el,{yPercent:k*-60,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}})});
    gsap.to($('.hl-word-back',hero),{xPercent:isRTL()?10:-8,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
    if(fine){
      const layers=$$('[data-depth]',hero).map(el=>({el,d:parseFloat(el.dataset.depth),qx:gsap.quickTo(el,'x',{duration:1.2,ease:'power3.out'}),qy:gsap.quickTo(el,'y',{duration:1.2,ease:'power3.out'})}));
      hero.addEventListener('pointermove',e=>{
        const nx=(e.clientX/innerWidth-.5),ny=(e.clientY/innerHeight-.5);
        layers.forEach(l=>{l.qx(-nx*l.d);l.qy(-ny*l.d*.6)});
      });
      hero.addEventListener('pointerleave',()=>layers.forEach(l=>{l.qx(0);l.qy(0)}));
    }
  }
  // scene 2 : circle -> oud-body mask morph, rosette -> vinyl disc
  const maskPath=$('#clipOudPath');
  if(maskPath){
    maskPath.setAttribute('d',maskD(MASKS.circle));
    if(reduce)maskPath.setAttribute('d',maskD(MASKS.oud));
    else{
      const o={t:0};
      gsap.to(o,{t:1,ease:'none',scrollTrigger:{trigger:'.scene-life',start:'top 70%',end:'top 10%',scrub:.8},onUpdate:()=>morphMask(maskPath,MASKS.circle,MASKS.oud,o.t)});
    }
  }
  const disc=$('[data-disc]');
  if(disc){
    grooves($('.disc-grooves',disc),{from:30,to:140,step:5});
    if(!reduce){
      const tl=gsap.timeline({scrollTrigger:{trigger:'.scene-life',start:'top bottom',end:'bottom top',scrub:.8}});
      tl.fromTo($('.disc-rosette',disc),{opacity:1,scale:1,rotate:0,svgOrigin:'0 0'},{opacity:0,scale:.6,rotate:90,svgOrigin:'0 0',ease:'power1.inOut',duration:.5},0)
        .fromTo($('.disc-grooves',disc),{opacity:0,scale:1.2,svgOrigin:'0 0'},{opacity:1,scale:1,svgOrigin:'0 0',ease:'power1.inOut',duration:.5},.15)
        .to(disc,{rotate:180,ease:'none',duration:1},0);
    }else{gsap.set($('.disc-rosette',disc),{opacity:0})}
  }
  $$('[data-vinyl]').forEach(v=>grooves(v,{from:34,to:146,step:6,accent:3}));
  // scene 3 : pinned horizontal passage (desktop) / vertical stack (mobile)
  const track=$('.chapters-track'),pin=$('.chapters-pin');
  if(track&&pin){
    const mm=gsap.matchMedia();
    mm.add('(min-width:901px)',()=>{
      if(reduce){gsap.set(track,{x:0});return}
      const count=$('.chapters-count'),bar=$('.chapters-progress span'),chs=$$('.chapter',track);
      const dist=()=>Math.max(0,track.scrollWidth-innerWidth+parseFloat(getComputedStyle(track).paddingInlineStart)*2);
      const dir=()=>isRTL()?1:-1;
      gsap.to(track,{x:()=>dir()*dist(),ease:'none',scrollTrigger:{trigger:pin,pin:true,start:'top top',end:()=>'+='+dist(),scrub:.8,invalidateOnRefresh:true,anticipatePin:1,onUpdate:s=>{
        const i=Math.min(chs.length,Math.floor(s.progress*chs.length*.999)+1);
        count.textContent=`0${i} / 0${chs.length}`;
        bar.style.transform=`scaleX(${Math.max(.04,s.progress)})`;
      }}});
      chs.forEach(ch=>{const art=$('.ch-art',ch);gsap.from(art,{clipPath:'inset(0 0 100% 0)',duration:1.2,ease:'expo.out',scrollTrigger:{trigger:ch,containerAnimation:null,start:'left 120%',once:true}})});
    });
    mm.add('(max-width:900px)',()=>{
      $$('.chapter').forEach(ch=>gsap.from(ch,{y:70,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:ch,start:'top 88%',once:true}}));
    });
  }
};


/* ---------- 11. SUB-PAGE HEROES ---------- */
let subStaff=null;
const initSub=()=>{
  const hero=$('.subhero');if(!hero)return;
  const g=$('.staff-g',hero);
  const seqs={music:['groove','wave','strings'],perf:['wave','strings','staff'],media:['staff','wave','groove'],about:['staff','strings','wave']};
  const key=hero.classList.contains('sh-music')?'music':hero.classList.contains('sh-perf')?'perf':hero.classList.contains('sh-media')?'media':'about';
  subStaff=createStaff(g,seqs[key]||seqs.about,{cy:H*.66,stroke:'var(--amber)',baseOpacity:.9});
  $$('[data-vinyl-big]',hero).forEach(v=>grooves(v,{from:34,to:146,step:4,accent:5,big:true}));
  if(!reduce){
    ScrollTrigger.create({trigger:hero,start:'top top',end:'bottom top',scrub:.5,onUpdate:s=>subStaff.set(s.progress*2)});
    $$('.shl',hero).forEach(el=>{
      const d=parseFloat(el.dataset.depth)||12;
      gsap.to(el,{yPercent:-d*.5,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
    });
    if(fine){
      const layers=$$('[data-depth]',hero).map(el=>({d:parseFloat(el.dataset.depth),qx:gsap.quickTo(el,'x',{duration:1.2,ease:'power3.out'}),qy:gsap.quickTo(el,'y',{duration:1.2,ease:'power3.out'})}));
      hero.addEventListener('pointermove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;layers.forEach(l=>{l.qx(-nx*l.d);l.qy(-ny*l.d*.6)})});
    }
  }
  // TV timecode (design flourish — counts up from page load, not synced to media)
  const code=$('[data-timecode]',hero);
  if(code&&!reduce){const t0=performance.now();setInterval(()=>{const t=(performance.now()-t0)/1000,f=Math.floor((t%1)*25);const pad=n=>String(n).padStart(2,'0');code.textContent=`${pad(Math.floor(t/3600))}:${pad(Math.floor(t/60)%60)}:${pad(Math.floor(t)%60)}:${pad(f)}`},80)}
};
const subEntrance=()=>{
  const hero=$('.subhero');if(!hero||reduce)return;
  const tl=gsap.timeline({defaults:{ease:'expo.out'}});
  const add=(sel,vars,pos)=>{const n=$$(sel,hero);if(n.length)tl.from(n,vars,pos)};
  add('.sh-word .en,.sh-word .ar',{yPercent:25,opacity:0,duration:1.8},0);
  add('.sh-subject,.sh-tv,.sh-vinyl,.sh-vinyl-photo,.sh-rosette',{opacity:0,scale:.9,duration:1.9},.1);
  add('.sh-cover,.sh-ph',{opacity:0,y:70,duration:1.5,stagger:.12},.3);
  add('.sh-photo',{opacity:0,scale:1.12,duration:2.2,ease:'power2.out'},0);
  add('.sh-copy .kicker,.sh-lead,.sh-copy .button',{y:30,opacity:0,duration:1.2,stagger:.1},.7);
  if(subStaff)subStaff.paths.forEach((p,i)=>{const len=p.getTotalLength?p.getTotalLength():2000;p.style.strokeDasharray=len;p.style.strokeDashoffset=len;tl.to(p,{strokeDashoffset:0,duration:2.2,ease:'power2.inOut'},.3+i*.1)});
};


/* ---------- 12. generic image-mask morph (circle -> oud body) ---------- */
let maskSeq=0;
const initMasks=()=>{
  $$('img[data-morph-mask]').forEach(img=>{
    if(img.closest('.scene-life'))return; // home scene already wired
    const id='clipM'+(++maskSeq),ns='http://www.w3.org/2000/svg';
    const svg=doc.createElementNS(ns,'svg');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.setAttribute('aria-hidden','true');svg.style.position='absolute';
    svg.innerHTML=`<defs><clipPath id="${id}" clipPathUnits="objectBoundingBox"><path d="${maskD(reduce?MASKS.oud:MASKS.circle)}"/></clipPath></defs>`;
    doc.body.appendChild(svg);
    img.style.clipPath=`url(#${id})`;
    const pth=$('path',svg);
    if(!reduce){const o={t:0};gsap.to(o,{t:1,ease:'none',scrollTrigger:{trigger:img,start:'top 85%',end:'top 25%',scrub:.8},onUpdate:()=>morphMask(pth,MASKS.circle,MASKS.oud,o.t)})}
  });
};

/* ---------- 13. MUSIC: real playback dock (reads the actual media element) ---------- */
const initDock=()=>{
  if(page!=='music')return;
  const ar=()=>root.lang==='ar';
  const dock=doc.createElement('div');
  dock.className='dock';dock.hidden=true;dock.setAttribute('role','region');dock.setAttribute('aria-label','Now playing');
  dock.innerHTML='<svg class="dock-disc" viewBox="-150 -150 300 300" aria-hidden="true"></svg><div class="dock-meta"><span class="dock-label"></span><b class="dock-title"></b></div><button class="dock-btn" type="button"></button><div class="dock-bar"><span></span></div><time class="dock-time">0:00</time>';
  doc.body.appendChild(dock);
  grooves($('.dock-disc',dock),{from:40,to:146,step:10,accent:3,big:true});
  const btn=$('.dock-btn',dock),bar=$('.dock-bar span',dock),time=$('.dock-time',dock),title=$('.dock-title',dock),label=$('.dock-label',dock);
  const ICON={play:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',pause:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>'};
  let media=null;
  const fmt=t=>isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
  const nameOf=m=>{
    const host=m.closest('.rel,.featured-perf,.video-carousel');
    const h=host&&(host.querySelector('.video-title')||host.querySelector('h4'));
    const span=h&&(h.querySelector(ar()?'.ar':'.en')||h);
    return (span&&span.textContent.trim())||(ar()?'قيد التشغيل':'Now playing');
  };
  const sync=()=>{
    if(!media)return;
    const playing=!media.paused&&!media.ended;
    dock.classList.toggle('is-playing',playing);
    btn.innerHTML=playing?ICON.pause:ICON.play;
    btn.setAttribute('aria-label',playing?(ar()?'إيقاف مؤقت':'Pause'):(ar()?'تشغيل':'Play'));
    label.textContent=ar()?'قيد التشغيل':'Now playing';
    title.textContent=nameOf(media);
    bar.style.transform=`scaleX(${media.duration?media.currentTime/media.duration:0})`;
    time.textContent=fmt(media.currentTime);
  };
  doc.addEventListener('play',e=>{
    if(!(e.target instanceof HTMLMediaElement))return;
    media=e.target;dock.hidden=false;sync();
    gsap.fromTo(dock,{y:60,opacity:0},{y:0,opacity:1,duration:.7,ease:'expo.out',overwrite:true});
  },true);
  ['pause','ended','timeupdate','loadedmetadata'].forEach(ev=>doc.addEventListener(ev,e=>{if(e.target===media)sync()},true));
  btn.addEventListener('click',()=>{if(!media)return;media.paused?media.play():media.pause()});
  $('.dock-bar',dock).addEventListener('click',e=>{if(media&&media.duration){const r=e.currentTarget.getBoundingClientRect();let f=(e.clientX-r.left)/r.width;if(root.dir==='rtl')f=1-f;media.currentTime=Math.max(0,Math.min(1,f))*media.duration}});
  if($('#lang'))$('#lang').addEventListener('click',()=>setTimeout(sync,60));
};

/* ---------- boot ---------- */
const boot=async()=>{
  initHome();
  initSub();
  initMasks();
  initDock();
  initReveals();
  initMagnetic();
  moodTriggers();
  bindStageMorph();
  await runLoader();
  await arrive();
  heroEntrance();
  subEntrance();
  ScrollTrigger.refresh();
};
// Refresh after fonts + images so pins/measurements are right
if(doc.fonts&&doc.fonts.ready)doc.fonts.ready.then(()=>ScrollTrigger.refresh());
addEventListener('load',()=>ScrollTrigger.refresh());
let langTimer;
const langBtn=$('#lang');
if(langBtn)langBtn.addEventListener('click',()=>{clearTimeout(langTimer);langTimer=setTimeout(()=>ScrollTrigger.refresh(),80)});
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',boot);else boot();
window.YJScenes={gsap,ScrollTrigger,createStaff,grooves,MASKS,maskD,morphMask,splitHeading,page,reduce,fine};
})();
