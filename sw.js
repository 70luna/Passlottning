/* Svarar alltid med den sparade versionen. Nya versioner hämtas bara av knappen i appen. */
const C = 'passlottning', FILER = ['./', 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(async c => {
  for (const f of FILER) if (!(await c.match(new URL(f, self.registration.scope).href))) await c.add(new Request(f, { cache: 'reload' }));
}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/version.json') || e.request.headers.has('x-hamta')) return;
  const nyckel = e.request.mode === 'navigate' ? self.registration.scope : u.origin + u.pathname;
  e.respondWith(caches.open(C).then(c => c.match(nyckel)).then(r => r || fetch(e.request)));
});
