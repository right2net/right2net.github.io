// Written by build.mjs. Newest page when online, saved page when not.
const CACHE = 'r2n-0b7a531e68';
const FILES = ['./', 'index.html', 'start.html', 'tools.html', 'learn.html', 'courses.html', 'certified.html', 'kit.html', 'mentorship.html', 'mission.html', 'work.html', 'involved.html', 'privacy.html'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('r2n-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && e.request.mode === 'navigate') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('start.html') : Response.error()))));
});
