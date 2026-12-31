/* Doğrama Programı: önce internetten (güncel sürüm), internet yoksa son kopyadan aç.
   p2.bin burada saklanmaz: çevrimdışı kopyayı, anahtarıyla eşleşsin diye index.html "dograma-yerel" önbelleğine koyar.
   Önbellek adı değişmez: 186'dan kalan p.bin kopyası eski çevrimdışı girişler için durmalı. */
const C="dograma-web-1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","amblem-kr.png","manifest.webmanifest"])).catch(()=>{}));});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.endsWith("/p2.bin"))return;
  const anahtar=new Request(u.origin+u.pathname);
  e.respondWith(fetch(u.origin+u.pathname+u.search,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(anahtar,k));}return r;})
    .catch(()=>caches.match(anahtar).then(r=>r||Response.error())));});
