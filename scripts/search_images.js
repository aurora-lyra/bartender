// Script to extract image IDs from Pexels search results
const imgs = document.querySelectorAll('img[src*="pexels-photo"]');
const ids = [];
for (let i = 0; i < Math.min(5, imgs.length); i++) {
    const src = imgs[i].src;
    const match = src.match(/pexels-photo-(\d+)/);
    if (match) {
        ids.push(match[1]);
    }
}
return JSON.stringify(ids);
