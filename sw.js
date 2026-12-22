// Lightweight Offline-Ready PWA Service Worker for 雲嶺 3275 (/mountain/)
const CACHE_NAME = 'wuling-3275-pwa-v2';

function getCoreAssets() {
  const scope = self.registration.scope;
  return [
    new URL('./', scope).href,
    new URL('./index.html', scope).href,
    new URL('./manifest.json', scope).href,
    new URL('./assets/icons/icon-192.png', scope).href,
    new URL('./assets/icons/icon-512.png', scope).href,
    new URL('./assets/icons/icon-maskable-512.png', scope).href,
  ];
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          getCoreAssets().map((url) =>
            fetch(url, { cache: 'reload' })
              .then((res) => (res && res.ok ? cache.put(url, res) : undefined))
              .catch(() => undefined),
          ),
        ),
      )
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .catch(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/@') || url.pathname.endsWith('.ts') || url.pathname.includes('/node_modules/')) {
    return;
  }

  const scope = self.registration.scope;
  const fallbackIndexUrl = new URL('./index.html', scope).href;
  const fallbackRootUrl = new URL('./', scope).href;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const clone = res.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => {
                cache.put(req, clone).catch(() => undefined);
                cache.put(fallbackIndexUrl, res.clone()).catch(() => undefined);
              })
              .catch(() => undefined);
          }
          return res;
        })
        .catch(() =>
          caches
            .match(req, { ignoreSearch: true })
            .then((cached) => cached || caches.match(fallbackIndexUrl, { ignoreSearch: true }))
            .then((cached) => cached || caches.match(fallbackRootUrl, { ignoreSearch: true }))
            .then((cached) => cached || new Response('<!doctype html><meta charset="utf-8"><title>雲嶺 3275</title><body style="background:#101518;color:#eef2ef;font-family:sans-serif;display:grid;place-items:center;height:100vh;margin:0"><div style="text-align:center"><h2>暫時無法連線</h2><p>請連線後重新啟動「雲嶺 3275」</p></div></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })),
        ),
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const clone = res.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(req, clone))
            .catch(() => undefined);
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((cached) => cached || Response.error())),
  );
});
