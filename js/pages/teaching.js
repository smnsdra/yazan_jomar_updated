(()=>{
'use strict';
const {$,$$,T,makeMarquee,makeImageCarousel,photoItems}=window.YazanSite;
const ORGS=[["Kamanjaty Organization","منظمة الكمنجاتي"],["Oudeen Online Institute","معهد عودين الإلكتروني"],["Al Sama Organization","منظمة السما"],["Salam LADC","سلام LADC"],["LPI Corp","LPI Corp"],["Yalla Organization","منظمة يلا"],["Al Akhaa Organization","منظمة الإخاء"],["Salhi Al Wadi Music Institute","معهد صالحي الوادي للموسيقى"],["Al Shabiba Organization","منظمة الشبيبة"]];
const orgs=$('#orgs');
if(orgs)orgs.innerHTML=ORGS.map(([english,arabic])=>`<li>${T(english,arabic)}</li>`).join('');
makeMarquee(orgs,'Teaching organizations');
makeMarquee($('.page-teaching .instr'),'Instruments and music theory');
const teachPhotos=['IMG_2498.webp','IMG_2499.webp','IMG_2500.webp','IMG_2501.webp','IMG_2502.webp','IMG_2503.webp','IMG_2504.webp','IMG_2506.webp','IMG_2510.webp','IMG_2512.webp','IMG_2513.webp','IMG_2514.webp','IMG_2515.webp'].map(file=>`img/teach/${file}`);
const gallery=$('#teachStrip');
if(gallery)makeImageCarousel(gallery,photoItems(teachPhotos),'Teaching photo gallery');
})();
