// Keeps a copy of the app on the phone, so it opens without internet.
const NAME = 'smorses-1', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(all => Promise.all(all.filter(k => (k.startsWith('smorses-') || k.startsWith('baterka-')) && k !== NAME).map(k => caches.delete(k))))   // never touches the files of the other apps; baterka was this app's first name
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(NAME);
    const saved = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? await c.match('index.html') : undefined);
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!saved) return net;
    e.waitUntil(net.catch(() => {}));
    return Promise.race([net.then(r => r.ok ? r : saved, () => saved), new Promise(d => setTimeout(() => d(saved), 1200))]);   // slow signal: use the saved copy
  })());
});
