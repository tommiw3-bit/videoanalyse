// Service Worker der Videoanalyse-App: speichert alle Dateien beim ersten Aufruf (offline nutzbar).
// Der Cache-Name enthält die Versionsnummer – bei einer neuen Version wird neu geladen.
// Es werden nur Dateien der eigenen Adresse zwischengespeichert; Videos und Messwerte verlassen das Gerät nie.
const CACHE = 'videoanalyse-4.1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('videoanalyse-') && k !== CACHE).map(k => caches.delete(k)))));
});

// Die Seite schickt „skipWaiting“, wenn die Nutzerin bzw. der Nutzer „Seite neu laden“ antippt.
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

// zuerst aus dem Zwischenspeicher, sonst aus dem Netz (nur eigene Adresse)
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/download/')) return;   // PC-Download (ZIP) nie zwischenspeichern – immer die aktuelle Fassung
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
