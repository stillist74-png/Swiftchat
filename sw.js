self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  var r = e.request;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r, {cache: 'no-store'}).catch(function(){ return fetch(r); }));
  }
});
