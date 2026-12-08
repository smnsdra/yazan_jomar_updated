(()=>{
'use strict';
const {$,T,makeMarquee}=window.YazanSite;
const BG=[["Oud performance and solo improvisation.","عزف العود والتقاسيم المنفردة.","oud"],["Arabic and Oriental musical traditions.","الموسيقى العربية والشرقية.","theory"],["Musical composition and arrangement.","التأليف والتوزيع الموسيقي.","music"],["Live performances and ensemble playing.","الحفلات الحية والعزف ضمن الفرق الموسيقية.","microphone"],["Recording collaborations with singers and artists.","التسجيلات والتعاون مع المطربين والفنانين.","microphone"],["Music education and teaching.","التعليم والتدريس الموسيقي.","piano"]];
const EDU=[["2016–2018","Music Studies","دراسات موسيقية","Alaraby Institute","معهد العربي"],["2014–2015","Workshops and Musical Training","ورشات وتدريبات موسيقية","Higher Institute of Music","المعهد العالي للموسيقى"],["2012–2018","B.S. in Banking and Insurance","إجازة في المصارف والتأمين","Damascus University","جامعة دمشق"]];
const EXP=[
["2025–Present","الآن","Oud, Piano & Guitar Teacher · Choir Leader","مدرّس عود وبيانو وغيتار · قائد كورال","Al Sama Organization","منظمة السما"],
["2024–Present","الآن","Arabic Teacher for Non-Arabic Speakers","مدرّس لغة عربية للناطقين بغيرها","Yalla Arabi Academy · Online","أكاديمية يلا عربي · عن بُعد"],
["2021–Present","الآن","Oud Education Coordinator","منسّق تعليم العود","Kamanjaty Organization","منظمة الكمنجاتي"],
["2021–Present","الآن","Oud Teacher","مدرّس عود","Oudeen Online Institute","معهد عودين الإلكتروني"],
["2019–2024","","Music Teacher — Piano, Oud & Buzuq","مدرّس موسيقى — بيانو وعود وبزق","Salam LADC · Bekaa, Lebanon","سلام LADC · البقاع، لبنان"],
["2019–2024","","Music Teacher — Piano, Oud & Oriental Music Theory","مدرّس موسيقى — بيانو وعود ونظريات موسيقية شرقية","LPI Corp · Bekaa, Lebanon","LPI Corp · البقاع، لبنان"],
["2019–2022","","Oriental Music Theory Teacher","مدرّس نظريات موسيقية شرقية","Yalla Organization · Aley, Lebanon","منظمة يلا · عاليه، لبنان"],
["2020–2022","","Music Presenter and Musical Contributor","مقدّم ومساهم موسيقي","Sabah El Nour Program · Al Araby TV","برنامج صباح النور · قناة العربي"],
["2018–2019","","Music Teacher for Special Needs","مدرّس موسيقى لذوي الاحتياجات الخاصة","Al Akhaa Organization · Damascus, Syria","منظمة الإخاء · دمشق، سوريا"],
["2017–2018","","Oud Teacher","مدرّس عود","Salhi Al Wadi Music Institute · Damascus","معهد صالحي الوادي للموسيقى · دمشق"],
["2017–2018","","Oud Teacher","مدرّس عود","Al Shabiba Organization · Damascus","منظمة الشبيبة · دمشق"],
["2016–2018","","Oud Player","عازف عود","Nabad Band · Damascus","فرقة نبض · دمشق"],
["2016–2018","","Musician","عازف موسيقي","Syrian Official Orchestra & Easter Orchestra","الأوركسترا السورية الرسمية وأوركسترا إيستر"],
["2016","","Solo Musician","عازف منفرد","Coca-Cola Eastern Advertisement","إعلان كوكاكولا الشرقي"]];
const timeline=(rows,experience)=>rows.map(row=>`<div class="tl${experience&&/Present/.test(row[0])?' now':''}"><div class="y">${T(row[0],row[0].replace('Present','الآن'))}</div><div><h4>${T(row[experience?2:1],row[experience?3:2])}</h4><p>${T(row[experience?4:3],row[experience?5:4])}</p></div></div>`).join('');
const background=$('#bgList');
if(background){
 background.innerHTML=BG.map((item,index)=>`<li data-icon="${item[2]}"><span class="bg-number">${String(index+1).padStart(2,'0')}</span>${T(item[0],item[1])}</li>`).join('');
 $('#edu').innerHTML=timeline(EDU,false);
 $('#exp').innerHTML=timeline(EXP,true);
 makeMarquee(background,'Musical background');
}
})();
