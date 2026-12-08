/* Shule OS service worker — offline-first shell.
   Strategy:
   - navigations: network-first, fall back to the cached app shell
   - static assets: stale-while-revalidate (cache instantly, refresh in background)
   ignoreVary: the preview server stamps `Vary: Origin` on assets, which would
   otherwise make request-object matches miss what string matches find.
   After one visit the whole app loads with zero connectivity. */

const CACHE = "shule-os-v3";
const SHELL = ["/", "/index.html", "/icon.svg", "/manifest.webmanifest"];
const NO_VARY = { ignoreVary: true };

/* Precache the shell *and* the hashed build assets referenced by index.html,
   so the very first visit already leaves everything needed to boot offline. */
const warmShell = async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(SHELL);
  const html = await (await fetch("/index.html")).text();
  const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
  await Promise.all(assets.map((url) => cache.add(url).catch(() => {})));
};

self.addEventListener("install", (event) => {
  event.waitUntil(warmShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  // App shell: try the network, fall back to the cache when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("/index.html", copy));
          return res;
        } catch {
          const shell =
            (await caches.match("/index.html", NO_VARY)) || (await caches.match("/", NO_VARY));
          return shell || Response.error();
        }
      })(),
    );
    return;
  }

  // Hashed assets: serve instantly from cache, refresh in the background.
  event.respondWith(
    (async () => {
      const cached = await caches.match(req, NO_VARY);
      if (cached) {
        // background revalidation — never blocks, never breaks the response
        event.waitUntil(
          fetch(req)
            .then((res) => {
              if (res.ok) return caches.open(CACHE).then((c) => c.put(req, res.clone()));
            })
            .catch(() => {}),
        );
        return cached;
      }
      try {
        return await fetch(req);
      } catch {
        return Response.error();
      }
    })(),
  );
});
