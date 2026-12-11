const CACHE="watchlist-v1";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// App files: network first so updates arrive, cache when offline. Poster images: cache first.
self.addEventListener("fetch",e=>{
  const r=e.request, own=new URL(r.url).origin===location.origin;
  if(r.method!=="GET" || (!own && r.destination!=="image")) return;
  const net=()=>fetch(r).then(res=>{ if(res.ok||res.type==="opaque"){const copy=res.clone(); caches.open(CACHE).then(c=>c.put(r,copy));} return res; });
  e.respondWith(own ? net().catch(()=>caches.match(r)) : caches.match(r).then(hit=>hit||net()));
});
