// BOTANICA web release. Validate the HTML before replacing a complete offline copy.
const CACHE = 'botanica-2.16.0-web1';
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
  "canopy/biomes.webp",
  "canopy/catalog.css?v=216",
  "canopy/catalog.js?v=216",
  "canopy/characters.css?v=216",
  "canopy/characters.js?v=216",
  "canopy/districts.webp",
  "canopy/entry.css?v=216",
  "canopy/entry.js?v=216",
  "canopy/farm.css?v=216",
  "canopy/farm.js?v=216",
  "canopy/field.css?v=216",
  "canopy/field.js?v=216",
  "canopy/flora.js?v=216",
  "canopy/furniture.js?v=216",
  "canopy/gallery.css?v=216",
  "canopy/gallery.js?v=216",
  "canopy/gifts.js?v=216",
  "canopy/glass.css?v=216",
  "canopy/glass.js?v=216",
  "canopy/glasshouse.webp",
  "canopy/greenhouse.css?v=216",
  "canopy/greenhouse.js?v=216",
  "canopy/house14.webp",
  "canopy/island.webp",
  "canopy/items.webp",
  "canopy/look.js?v=216",
  "canopy/meadow14.webp",
  "canopy/mobile.css?v=216",
  "canopy/museum.css?v=216",
  "canopy/museum.js?v=216",
  "canopy/orchard14.webp",
  "canopy/press.css?v=216",
  "canopy/press.js?v=216",
  "canopy/tabletop.css?v=216",
  "canopy/tabletop.js?v=216",
  "canopy/terrace.css?v=216",
  "canopy/terrace.js?v=216",
  "canopy/toolshed.css?v=216",
  "canopy/toolshed.js?v=216",
  "canopy/trail.css?v=216",
  "canopy/trail.js?v=216",
  "canopy/village.css?v=216",
  "canopy/village.js?v=216",
  "canopy/water.css?v=216",
  "canopy/water.js?v=216",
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
  "merchants/th.webp",
  "canopy/crop.css?v=216",
  "canopy/crop.js?v=216",
  "canopy/growth.css?v=216",
  "canopy/growth.js?v=216",
  "canopy/observation.css?v=216",
  "canopy/roots.css?v=216",
  "canopy/roots.js?v=216",
  "canopy/blossoms.js?v=216",
  "canopy/fruiting.js?v=216",
  "canopy/habit.js?v=216",
  "canopy/leaves.js?v=216",
  "canopy/orchard.js?v=216"
];
const page = 'index.html';

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(PRE.map(path => new Request(path, {cache:'reload'})));
  const html = await cache.match(page);
  if (!html || !(await html.text()).includes('canopy/entry.js?v=216')) {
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
          if (!game || (await response.clone().text()).includes('canopy/entry.js?v=216')) {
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
