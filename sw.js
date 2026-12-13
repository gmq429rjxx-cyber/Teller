// Teller Service Worker: hält die App offline verfügbar. Einträge liegen in IndexedDB, nicht hier.
// Bei jedem Release CACHE und version.json gemeinsam erhöhen.
const CACHE = 'teller-2026.12.13-10';
const SHELL = ['./', './index.html', './app.css', './boot.js', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const fresh = async (req, key) => {                       // erst Netz, offline aus dem Cache
  const c = await caches.open(CACHE);
  try {
    const r = await Promise.race([fetch(req, {cache: 'no-store'}), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))]);
    if (!r.ok) throw new Error('status ' + r.status);
    c.put(key || req, r.clone()); return r;
  } catch (_) { return (await c.match(key || req, {ignoreSearch: true})) || (await c.match('./')) || Response.error(); }
};
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;   // API-Aufrufe nie cachen
  if (url.pathname.endsWith('/version.json')) return;
  if (req.mode === 'navigate') { e.respondWith(fresh(req, './index.html')); return; }
  if (/\.(js|css|webmanifest)$/.test(url.pathname)) { e.respondWith(fresh(req)); return; }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, {ignoreSearch: true});
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
