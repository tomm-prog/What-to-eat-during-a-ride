// Speichert die Seite auf dem Gerät, damit sie ohne Internet läuft.
// Neue Versionen werden im Hintergrund geladen und beim nächsten Öffnen gezeigt.
const CACHE = 'bananen-rechner-1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'lilita.woff2', 'rubik.woff2', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const fresh = fetch(e.request, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fresh));
});