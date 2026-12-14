/* Shared content data (used by Home "Music Around the World" and the Live Performances page).
   Only facts already present in the original site are used. To enrich an event later, fill in
   `photos` (array of image paths), `videos` (array of {src,en,ar}), `dEn`/`dAr` (short description). */
window.YazanData=Object.freeze({
/* Teaching videos. Add items like {src:'media/video/lesson1.mp4',en:'Title',ar:'العنوان',dEn:'',dAr:'',cat:['Lesson','درس'],poster:'img/teach/IMG_2498.webp'}
   or a YouTube clip: {yt:'VIDEO_ID',en:'Title',ar:'العنوان'} */
TEACH_VIDEOS:[],

PERF:[
 {id:'riyadh-2025',year:'2025',en:'Riyadh Season 2025',ar:'موسم الرياض 2025',city:['Riyadh','الرياض'],country:['Saudi Arabia','المملكة العربية السعودية'],roleEn:'With Bissan Ismail · Role: Band Leader',roleAr:'مع بيسان إسماعيل · الدور: قائد الفرقة الموسيقية',feat:1,world:1,photos:[],videos:[],dEn:'',dAr:'',art:'img/hero/yazan_on_stage2.jpg'},
 {id:'dubai-2024',year:'2024',en:'Dubai 2024',ar:'دبي 2024',city:['Dubai','دبي'],country:['United Arab Emirates','الإمارات العربية المتحدة'],roleEn:'With Soul Artist · Role: Oud Player',roleAr:'مع Soul Artist · الدور: عازف عود',feat:1,world:1,photos:[],videos:[],dEn:'',dAr:'',art:'img/hero/yazan_on_stage1.jpg'},
 {id:'sharjah-2024',year:'2024',en:'Sharjah University 2024',ar:'جامعة الشارقة 2024',city:['Sharjah','الشارقة'],country:['United Arab Emirates','الإمارات العربية المتحدة'],roleEn:'Role: Oud Player',roleAr:'الدور: عازف عود',feat:1,world:1,photos:[],videos:[],dEn:'',dAr:'',art:'img/hero/yazan_on_stage4.jpg'},
 {id:'ehden',year:'',en:'Ehden Concert',ar:'حفل إهدن',city:['Ehden','إهدن'],country:['Lebanon','لبنان'],roleEn:'With Shadi Jamil',roleAr:'مع شادي جميل',feat:1,world:1,photos:[],videos:[],dEn:'',dAr:'',art:'img/hero/yazan_on_stage3.jpg'},
 {id:'aub',year:'',en:'AUB Oriental Concert',ar:'الحفل الشرقي في الجامعة الأميركية في بيروت',city:['Beirut','بيروت'],country:['Lebanon','لبنان'],roleEn:'',roleAr:'',feat:1,world:1,
  photos:['img/aub/IMG_2452.webp','img/aub/IMG_2456.webp','img/aub/IMG_2480.webp','img/aub/poster.webp'],
  videos:[{src:'media/video/aub-taqasim.mp4',en:'Solo Oud Taqasim',ar:'تقاسيم عود منفردة'}],dEn:'',dAr:'',art:'img/aub/IMG_2456.webp',real:1},
 {id:'baalbeck',year:'',en:'Baalbeck General Concert',ar:'الحفل العام في بعلبك',city:['Baalbeck','بعلبك'],country:['Lebanon','لبنان'],roleEn:'',roleAr:'',feat:0,world:1,photos:[],videos:[],dEn:'',dAr:'',art:'img/hero/yazan_on_stage2019.png'},
 {id:'universal-cultural-day',year:'',en:'Universal Cultural Day Concert',ar:'حفل اليوم الثقافي العالمي',city:null,roleEn:'',roleAr:'',feat:0,photos:[],videos:[]},
 {id:'hersh-beirut',year:'',en:'Hersh Beirut Concert',ar:'حفل حرش بيروت',city:['Beirut','بيروت'],country:['Lebanon','لبنان'],roleEn:'',roleAr:'',feat:0,photos:[],videos:[]},
 {id:'orchestra',year:'',en:'Syrian Official Orchestra & Easter Orchestra',ar:'الأوركسترا السورية الرسمية وأوركسترا إيستر',city:null,roleEn:'',roleAr:'',feat:0,photos:[],videos:[]},
 {id:'nabad',year:'',en:'Nabad Band Performances',ar:'عروض فرقة نبض',city:null,roleEn:'',roleAr:'',feat:0,photos:[],videos:[]},
 {id:'coca-cola-2016',year:'2016',en:'Coca-Cola Eastern Advertisement — 2016',ar:'إعلان كوكاكولا الشرقي — 2016',city:null,roleEn:'Role: Solo Musician',roleAr:'الدور: عازف منفرد',feat:0,photos:[],videos:[]}
]});
