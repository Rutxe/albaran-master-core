// Service worker de Albaranes Master Core: hace la app instalable y
// permite abrirla sin conexión. Red primero para no servir versiones viejas.
const CACHE = "albaranes-master-core-v1";
const ARCHIVOS = ["./", "index.html", "manifest.json", "icon.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((respuesta) => {
        const copia = respuesta.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia)).catch(() => {});
        return respuesta;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
