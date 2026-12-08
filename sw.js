const CACHE = "allenamenti-in-viaggio-v1";
const ROOT = new URL("./", self.location.href);
const FILES = [
  ROOT.href,
  new URL("index.html", ROOT).href,
  new URL("manifest.webmanifest", ROOT).href,
  new URL("icons/icon-192.png", ROOT).href,
  new URL("icons/icon-512.png", ROOT).href,
  new URL("icons/apple-touch-icon.png", ROOT).href
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok && new URL(request.url).pathname.startsWith(new URL(ROOT).pathname)) {
        const cache = await caches.open(CACHE);
        cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") return caches.match(new URL("index.html", ROOT).href);
      throw _;
    }
  })());
});
