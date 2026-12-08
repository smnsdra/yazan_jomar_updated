(()=>{
'use strict';
const {$,$$,T,makeImageCarousel}=window.YazanSite;
const PERF=[
["2025","Riyadh Season 2025","موسم الرياض 2025","With Bissan Ismail · Role: Band Leader","مع بيسان إسماعيل · الدور: قائد الفرقة الموسيقية",1],
["2024","Dubai 2024","دبي 2024","With Soul Artist · Role: Oud Player","مع Soul Artist · الدور: عازف عود",1],
["2024","Sharjah University 2024","جامعة الشارقة 2024","Role: Oud Player","الدور: عازف عود",1],
["","Ehden Concert","حفل إهدن","With Shadi Jamil","مع شادي جميل",1],
["","AUB Oriental Concert","الحفل الشرقي في الجامعة الأميركية في بيروت","","",1],
["","Universal Cultural Day Concert","حفل اليوم الثقافي العالمي","","",0],
["","Hersh Beirut Concert","حفل حرش بيروت","","",0],
["","Baalbeck General Concert","الحفل العام في بعلبك","","",0],
["","Syrian Official Orchestra & Easter Orchestra","الأوركسترا السورية الرسمية وأوركسترا إيستر","","",0],
["","Nabad Band Performances","عروض فرقة نبض","","",0],
["2016","Coca-Cola Eastern Advertisement — 2016","إعلان كوكاكولا الشرقي — 2016","Role: Solo Musician","الدور: عازف منفرد",0]];
const performances=$('#perf');
if(performances)performances.innerHTML=PERF.map(item=>`<li class="${item[5]?'feat':''}"><span class="yr">${item[0]}</span><span class="big">${T(item[1],item[2])}</span><span>${item[3]?T(item[3],item[4]):''}</span></li>`).join('');
$$('.page-performances .strip').forEach(container=>{
 const images=$$('img',container).map(image=>({src:image.getAttribute('src'),alt:image.alt}));
 makeImageCarousel(container,images,'Performance photo gallery');
});
})();
