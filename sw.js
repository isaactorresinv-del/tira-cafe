// Tira Café sin internet: guarda todo el juego en el iPad la primera vez que se abre.
const C='tira-cafe-620987cc',TODO=["./", "cabin-sketch-700.woff2", "caveat-700.woff2", "caveat-brush-400.woff2", "fuentes.css", "grandstander-600.woff2", "grandstander-800.woff2", "icono-180.png", "icono-192.png", "icono-512.png", "icono-mask.png", "index.html", "mali-500.woff2", "mali-700.woff2", "manifest.webmanifest", "sacramento-400.woff2", "sansita-swashed-700.woff2", "sansita-swashed-800.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(TODO)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode=='navigate'?caches.match('index.html'):Response.error()))))});
