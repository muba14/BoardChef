// İnternetsiz çalışma. Önce ağdan alır ki yeni sürüm hemen görünsün, ağ yoksa ya da 4 saniyede cevap gelmezse kayıtlı kopyayı açar.
const CACHE = 'boardchef-3', FILES = ['./', 'css/style.css', 'logo.svg', 'manifest.webmanifest', 'icons/192.png', 'icons/512.png', 'icons/maskable.png', 'icons/apple-touch.png',
  ...['chess', 'checkers', 'quoridor', 'gizli', 'reversi', 'gomoku', 'hex', 'tavla-net', 'tavla', 'ai', 'worker', 'draw', 'share', 'analysis', 'online', 'learn-core', 'learn-data', 'matches', 'learn', 'review', 'stats', 'learn-en', 'i18n', 'app'].map(f => `js/${f}.js`)];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('boardchef-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (!font && u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), key = r.mode === 'navigate' ? './' : r, old = await c.match(key, {ignoreSearch: !font});
    if (font && old) return old; // yazı tipi değişmez
    const net = fetch(r.mode === 'navigate' ? r.url : r, font ? {} : {cache: 'no-cache'}).then(a => { if (a.ok || font && a.type === 'opaque') c.put(key, a.clone()); return a; });
    if (!old) return net;
    e.waitUntil(net.catch(() => {}));
    return Promise.race([net.then(a => a.ok ? a : old), new Promise(f => setTimeout(f, 4000, old))]).catch(() => old);
  })());
});
