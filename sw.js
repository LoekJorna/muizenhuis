// Houdt de app offline beschikbaar. VERSIE wordt bij elke build ingevuld.
const CACHE = 'muizenhuis-33b6c98b15', BESTANDEN = ['./', 'manifest.webmanifest', 'icoon-192.png', 'icoon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BESTANDEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('muizenhuis-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const pagina = e.request.mode === 'navigate';
  // Pagina: eerst het net (nieuwste versie), anders de bewaarde kopie. Overig: eerst de kopie.
  e.respondWith(pagina
    ? fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put('./', k))); } return r; }).catch(() => caches.match('./'))
    : caches.match(e.request).then((r) => r || fetch(e.request)));
});
