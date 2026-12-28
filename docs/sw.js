const PREFIX = "kr-coast-2027-01-";
const CACHE = PREFIX + "v10";
const CORE = [
  "./",
  "./index.html",
  "./app.js",
  "./trip-data.js",
  "./coast.js",
  "./style.css",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./vendor/leaflet.js",
  "./vendor/leaflet.css",
  "./vendor/trip.woff2",
  "./vendor/pen.woff2",
];
importScripts("./trip-data.js");
for (const id of Object.keys(trip.photoCredits)) CORE.push("./assets/" + id + ".jpg");
for (const id of Object.keys(trip.restaurants)) CORE.push("./assets/menu/" + id + ".jpg");
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (event) => {
  const req = event.request,
    url = new URL(req.url);
  if (req.method !== "GET") return;
  const local = url.origin === location.origin;
  if (!local && !["search.pstatic.net", "ldb-phinf.pstatic.net"].includes(url.hostname)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req);
      if (cached && (!local || /\.(jpg|png|woff2)$/.test(url.pathname))) return cached;
      try {
        const res = await fetch(req);
        if (res.ok || res.type === "opaque") await cache.put(req, res.clone()).catch(() => {});
        return res;
      } catch {
        return cached || (req.mode === "navigate" && (await cache.match("./index.html"))) || Response.error();
      }
    })(),
  );
});
