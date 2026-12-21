const CACHE_NAME = "dunia-sdnseddur1-v2";
const ASET_UTAMA = [
  "./",
  "./index.html",
  "./manifest.json",
  "./kelas1.js",
  "./kelas2.js",
  "./kelas3.js",
  "./kelas4.js",
  "./kelas5.js",
  "./kelas6.js"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASET_UTAMA).catch(() => {}))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchBaru = fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const salinan = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, salinan));
        }
        return res;
      }).catch(() => cached);
      return cached || fetchBaru;
    })
  );
});
