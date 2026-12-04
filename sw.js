// RZ PokerLab 6.2.3 — online-first, no authenticated caching.
self.addEventListener('message', e => {if(e.data==='SKIP_WAITING') self.skipWaiting();});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {if(e.request.mode==='navigate') e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('RZ PokerLab precisa de internet. Reconecte e tente novamente.',{headers:{'Content-Type':'text/plain; charset=utf-8'},status:503})));});
