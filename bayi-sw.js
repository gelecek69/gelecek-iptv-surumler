// Bayi aracı: bir kez açıldıktan sonra internet olmadan da çalışsın (yalnız bayi.html + manifest + simge)
var AD = 'bayi-v1', DOSYALAR = ['bayi.html', 'bayi.webmanifest', 'bayi-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(AD).then(function (c) { return c.addAll(DOSYALAR); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== AD; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !/\/bayi(\.html|\.webmanifest|-icon\.png)?$/.test(u.pathname)) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(AD).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('bayi.html'); }); }));
});
