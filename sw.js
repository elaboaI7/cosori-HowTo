const CACHE='cosori-guide-v1.0.0';
const ROOT=new URL('./',self.location.href).href;
const FILES=['./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cosori-guide-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match(new URL('index.html',ROOT).href)));return;}if(FILES.includes(e.request.url))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
