'use strict';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta charset="utf-8"><title>小猫屋</title><body style="margin:0;background:#cfe6f6">' +
      '<script>var u=localStorage.getItem("u"),k=localStorage.getItem("k");if(u&&k)location.replace(u+"/?k="+encodeURIComponent(k));' +
      'else document.body.textContent="网络断了，小猫在家等你～";</scr' + 'ipt>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
