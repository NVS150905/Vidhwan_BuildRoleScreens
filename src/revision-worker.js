/* The production build supplies the hashed asset list before this script. */
const home = self.registration.scope;
const cachePrefix = `vidhwan-shell:${home}:`;
const cacheName = cachePrefix + JSON.stringify(shellFiles);
const assets = new Set(shellFiles.map((path) => new URL(path, home).href));

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.addAll([home, ...assets].map((url) => new Request(url, { cache: "reload" })));
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const isHome = request.mode === "navigate" && `${url.origin}${url.pathname}` === home;
  if (!isHome && !assets.has(url.href)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      if (isHome) {
        try {
          return await fetch(request);
        } catch {
          return (await cache.match(home)) ?? Response.error();
        }
      }
      return (await cache.match(request)) ?? fetch(request);
    })(),
  );
});
