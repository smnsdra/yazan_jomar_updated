(()=>{
'use strict';
const {$,makeImageCarousel,photoItems}=window.YazanSite;
const sabahPhotos=['8c352c88-4ccf-4efb-8ff0-6cc702cc0079.webp','IMG_2526.webp','IMG_2527.webp','IMG_2528.webp','IMG_2534.webp','IMG_2576.webp','IMG_2577.webp','IMG_2578.webp','IMG_2579.webp','IMG_2580.webp','IMG_2581.webp'].map(file=>`img/sabah/${file}`);
const gallery=$('#sabahStrip');
if(gallery)makeImageCarousel(gallery,photoItems(sabahPhotos),'Sabah El Nour photo gallery');
})();
