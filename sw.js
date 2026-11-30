const CACHE = 'ocl-beta-shell-release-100';
const SHELL = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(path=>new Request(path,{cache:"reload"})))));});
self.addEventListener('activate', event => {event.waitUntil((async()=>{for(const key of await caches.keys()) if(key.startsWith('ocl-beta-shell-') && key!==CACHE) await caches.delete(key); await self.clients.claim();})());});
self.addEventListener('fetch', event => {
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith(caches.open(CACHE).then(cache=>cache.match('./index.html')).then(response=>response||fetch(req)));return;}
 if(SHELL.some(path=>new URL(path,self.registration.scope).href===req.url)) event.respondWith(caches.open(CACHE).then(cache=>cache.match(req)).then(response=>response||fetch(req)));
});
