// Lantern Deep offline cache. Bump VERSION when you upload a new build.
const VERSION = 'ld-13.4-08d0550a';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
// The cube models and the music have their version in their address, so they stay when the game is updated: only the changed
// ones are fetched again.
const ART = 'ld-cubes', isArt = u => /\/((cubes|live)\/\w[\w-]*\.js|music\/[\w-]+\.mp3)\?v=/.test(u);
async function tidy() {
  for (const k of await caches.keys()) if (k !== VERSION && k !== ART) await caches.delete(k);
  const page = await (await caches.open(VERSION)).match('./index.html'), text = page ? await page.text() : '', art = await caches.open(ART);
  if (text) for (const r of await art.keys()) if (!text.includes(r.url.split('/').slice(-2).join('/'))) await art.delete(r);
}
self.addEventListener('activate', e => {
  e.waitUntil(tidy().then(() => self.clients.claim()));
});
// Network first so updates show up, cache as fallback for offline play
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (isArt(e.request.url)) {
    e.respondWith(caches.open(ART).then(async c => {
      const had = await c.match(e.request);
      if (had) return had;
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone()).catch(() => {});
      return r;
    }));
    return;
  }
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) {
        const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || caches.match('./index.html')))
  );
});
