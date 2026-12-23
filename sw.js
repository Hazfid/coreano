// Guarda la app en el equipo para que abra sin internet.
// armar_web.ps1 cambia la versión sola cuando cambia el contenido.
const VERSION = "tarjetas-coreano-a00e5c161c";
const ARCHIVOS = ["./", "manifest.webmanifest", "icono-192.png", "icono-512.png", "icono-maskable-512.png", "icono-180.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("tarjetas-coreano-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Primero lo guardado; la versión nueva se baja por detrás y se ve al abrir otra vez
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const pedido = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(caches.open(VERSION).then(c => c.match(pedido)).then(r => r || fetch(e.request)));
});
