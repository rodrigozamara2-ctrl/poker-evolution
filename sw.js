// Online-first beta: no caching of account data or authenticated responses.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
 if (event.request.mode === 'navigate') event.respondWith(fetch(event.request).catch(() => new Response('RZ PokerLab precisa de internet. Reconecte e tente novamente.', {headers:{'Content-Type':'text/plain; charset=utf-8'},status:503})));
});
