// Akmal Tower PWA, versi 180089a81c
const V = 'akmal-180089a81c'; const ASAS = ["./", "index.html", "app.js", "style.css", "manifest.webmanifest", "icon-192.png", "icon-512.png", "favicon.png", "akmal-banner.jpg", "akmal-logo-fasad.png", "akmal-nama.png", "akmal-papan.jpg", "akmal-tanda.png"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(ASAS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== V).map((n) => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url);
  const sendiri = u.origin === location.origin; const cdn = /cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host);
  if (!sendiri && !cdn) return;
  if (sendiri && (r.mode === 'navigate' || /\.(js|css|json|webmanifest)$/.test(u.pathname))) {
    // rangkaian dulu supaya versi baru cepat sampai, cache bila offline
    e.respondWith(fetch(r).then((res) => { const c = res.clone(); caches.open(V).then((x) => x.put(r, c)); return res; }).catch(() => caches.match(r).then((m) => m || caches.match('index.html'))));
    return;
  }
  // model 3D, gambar, three.js, font: cache dulu
  e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => { if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(V).then((x) => x.put(r, c)); } return res; })));
});
