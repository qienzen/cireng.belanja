const CACHE_NAME="cireng-belanja-shell-v1";
const SHELL=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))));self.clients.claim()});
// Hanya cache shell PWA. Jangan cache data/transaksi Google Apps Script.
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 if(u.origin!==self.location.origin||r.method!=="GET")return;
 e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE_NAME).then(c=>c.put(r,copy))}return res})
 .catch(()=>caches.match(r).then(c=>c||(r.mode==="navigate"?caches.match("./index.html"):Response.error()))));
});