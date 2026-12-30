// BOTANICA web release. Validate the HTML before replacing a complete offline copy.
const CACHE = 'botanica-2.13.1-web1';
const PRE = [
  "index.html",
  "manifest.webmanifest",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "sfx/achievement.mp3",
  "sfx/animal-cat.mp3",
  "sfx/animal-chick.mp3",
  "sfx/animal-cow.mp3",
  "sfx/animal-dog.mp3",
  "sfx/animal-hamster.mp3",
  "sfx/animal-pig.mp3",
  "sfx/animal-pony.mp3",
  "sfx/animal-sheep.mp3",
  "sfx/click.mp3",
  "sfx/coin.mp3",
  "sfx/coinBig.mp3",
  "sfx/day.mp3",
  "sfx/discover.mp3",
  "sfx/error.mp3",
  "sfx/fertilize.mp3",
  "sfx/gavel.mp3",
  "sfx/harvest.mp3",
  "sfx/levelup.mp3",
  "sfx/outbid.mp3",
  "sfx/plant.mp3",
  "sfx/pod.mp3",
  "sfx/stage.mp3",
  "sfx/unlock.mp3",
  "sfx/water.mp3",
  "canopy/catalog.css?v=213",
  "canopy/catalog.js?v=213",
  "canopy/conservatory.webp",
  "canopy/entry.css?v=213",
  "canopy/entry.js?v=213",
  "canopy/farm.css?v=213",
  "canopy/farm.js?v=213",
  "canopy/field.css?v=213",
  "canopy/field.js?v=213",
  "canopy/greenhouse.css?v=213",
  "canopy/greenhouse.js?v=213",
  "canopy/look.js?v=213",
  "canopy/mobile.css?v=213",
  "canopy/pasture.webp",
  "canopy/trail.css?v=213",
  "canopy/trail.js?v=213",
  "canopy/valley.webp",
  "canopy/village.css?v=213",
  "canopy/village.js?v=213",
  "canopy/water.css?v=213",
  "canopy/water.js?v=213",
  "canopy/window.webp",
  "merchants/harbor.webp",
  "merchants/in-happy.webp",
  "merchants/in.webp",
  "merchants/it-happy.webp",
  "merchants/it.webp",
  "merchants/mx-happy.webp",
  "merchants/mx.webp",
  "merchants/nl-happy.webp",
  "merchants/nl.webp",
  "merchants/own-0.webp",
  "merchants/own-1.webp",
  "merchants/own-2.webp",
  "merchants/pe-happy.webp",
  "merchants/pe.webp",
  "merchants/ship-in.webp",
  "merchants/ship-it.webp",
  "merchants/ship-mx.webp",
  "merchants/ship-nl.webp",
  "merchants/ship-pe.webp",
  "merchants/ship-th.webp",
  "merchants/stall-in.webp",
  "merchants/stall-it.webp",
  "merchants/stall-mx.webp",
  "merchants/stall-nl.webp",
  "merchants/stall-pe.webp",
  "merchants/stall-th.webp",
  "merchants/th-happy.webp",
  "merchants/th.webp"
];
const page = 'index.html';

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(PRE.map(path => new Request(path, {cache:'reload'})));
  const html = await cache.match(page);
  if (!html || !(await html.text()).includes('canopy/entry.js?v=213')) {
    throw Error('Web release not yet available');
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => k.startsWith('botanica-') && k !== CACHE);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin ||
      url.pathname.endsWith('/version.json') || req.headers.has('Range')) return;
  const game = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (game || req.mode === 'navigate') {
      const key = game ? page : req;
      try {
        const response = await fetch(req);
        if (response.ok) {
          const copy = response.clone();
          // During a rolling deployment keep the HTML in sync with the installed bundle.
          if (!game || (await response.clone().text()).includes('canopy/entry.js?v=213')) {
            await cache.put(key,copy).catch(()=>{});
          }
        } else if (response.status >= 500) {
          return await cache.match(key) || response;
        }
        return response;
      } catch {
        return await cache.match(key) || await cache.match(page) || Response.error();
      }
    }
    const hit = await cache.match(req);
    if (hit) return hit;
    const response = await fetch(req);
    if (response.status === 200) await cache.put(req,response.clone()).catch(()=>{});
    return response;
  })());
});
