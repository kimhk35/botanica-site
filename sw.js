// BOTANICA 웹 앱 — 자동 생성(scripts/make-web.mjs)
const CACHE = 'botanica-2.11.0-1795520297945';
const PRE = ["./","index.html","manifest.webmanifest","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","sfx/achievement.mp3","sfx/animal-cat.mp3","sfx/animal-chick.mp3","sfx/animal-cow.mp3","sfx/animal-dog.mp3","sfx/animal-hamster.mp3","sfx/animal-pig.mp3","sfx/animal-pony.mp3","sfx/animal-sheep.mp3","sfx/click.mp3","sfx/coin.mp3","sfx/coinBig.mp3","sfx/day.mp3","sfx/discover.mp3","sfx/error.mp3","sfx/fertilize.mp3","sfx/gavel.mp3","sfx/harvest.mp3","sfx/levelup.mp3","sfx/outbid.mp3","sfx/plant.mp3","sfx/pod.mp3","sfx/stage.mp3","sfx/unlock.mp3","sfx/water.mp3"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('version.json')) return; // 새 판 확인은 늘 인터넷에서
  const isGame = url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
  if (req.mode === 'navigate' || isGame) {
    // 게임 화면은 index.html 자리에, 다른 페이지(/download 등)는 제 주소에 담는다
    const key = isGame ? 'index.html' : req;
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; }).catch(() => caches.match(key).then(hit => hit || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok && r.status === 200) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return r; })));
});
