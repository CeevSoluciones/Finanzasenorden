// Permite abrir la app sin internet. Con conexión siempre usa la versión más nueva.
const CACHE="mis-finanzas-v3";
const ARCHIVOS=["./","index.html","nube.js","manifest.webmanifest","fuente.woff2","icono-192.png","icono-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting())));
// Solo borra cachés propias: las otras apps del mismo github.io comparten el almacenamiento.
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("mis-finanzas-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}))));
});
