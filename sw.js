// Guarda el juego para abrirlo sin internet. La página siempre busca primero la versión nueva.
const C='tira-cafe-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icono-180.png','manifest.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
 const u=new URL(r.url),fuente=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(u.origin!=location.origin&&!fuente)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok||res.type=='opaque'){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
