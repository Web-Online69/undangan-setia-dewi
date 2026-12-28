/* Wedding invitation PWA: cache only the public invitation and static images. */
const CACHE = "dewi-setia-pwa-v1";
const CORE = [
  "/", "/manifest.webmanifest",
  "/assets/pwa/ds-192.png", "/assets/pwa/ds-512.png",
  "/assets/pwa/ds-maskable-512.png", "/assets/pwa/ds-apple-180.png",
  "/assets/cover-setia-dewi-cinematic.webp"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("dewi-setia-pwa-") && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
async function publicNetworkFirst(request, key, event, cacheResponse) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok && cacheResponse && response.type === "basic") {
      event.waitUntil(cache.put(key, response.clone()).catch(() => {}));
    }
    if (response.status < 500) return response;
    return await cache.match(key) || response;
  } catch (error) {
    return await cache.match(key) || Response.error();
  }
}
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || request.headers.has("range")) return;
  // Do not intercept admin pages, database calls, audio or video.
  if (request.mode === "navigate" && (url.pathname === "/" || url.pathname === "/index.html")) {
    event.respondWith(publicNetworkFirst(request, "/", event, !url.search));
    return;
  }
  if (request.destination === "image" && /^\/(?:royal-3d\/)?assets\//.test(url.pathname)) {
    event.respondWith(publicNetworkFirst(request, request, event, true));
  }
});
