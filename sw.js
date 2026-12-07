/* Tellvious Docs service worker: keeps the whole app on the phone so it opens with no connection.
   When you change any file, bump VERSION so phones pick up the new files. */
const VERSION = 'tellvious-v1.0.0';
const FILES = [
  './', 'index.html', 'manifest.json', 'css/app.css',
  'js/db.js', 'js/defaults.js', 'js/pdf.js', 'js/app.js',
  'js/vendor/jspdf.umd.min.js', 'js/vendor/jspdf.plugin.autotable.min.js',
  'img/logo-lockup.png', 'img/logo-lockup.jpg', 'img/logo-stacked.png', 'img/logo-mark.png',
  'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-192.png', 'img/icon-maskable-512.png',
  'img/apple-touch-icon.png', 'img/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
  );
});
