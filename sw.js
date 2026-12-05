self.addEventListener('install', function(e) {
  self.skipWaiting();
});
self.addEventListener('fetch', function(e) {
  e.respondWith(fetch(e.request).catch(function() {
    return new Response('目前無網路連線');
  }));
});
