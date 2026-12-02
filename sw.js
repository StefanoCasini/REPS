// Permette di aprire l'app anche senza connessione (es. in palestra).
// Strategia "prima la rete": se c'è internet si carica sempre l'ultima versione
// pubblicata su GitHub, altrimenti si usa la copia salvata.
const CACHE = "allenamento-v1";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const fromCache = () => caches.match(req, { ignoreSearch: true })
    .then(r => r || (req.mode === "navigate" ? caches.match("./index.html") : undefined));

  const net = fetch(req).then(res => {
    if (res && (res.ok || res.type === "opaque")) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
    }
    return res;
  });

  e.respondWith(new Promise(resolve => {
    let done = false;
    // con connessione lentissima, dopo 3 secondi usa la copia salvata
    const slow = setTimeout(() => {
      fromCache().then(r => { if (r && !done) { done = true; resolve(r); } });
    }, 3000);
    net.then(res => { if (!done) { done = true; clearTimeout(slow); resolve(res); } })
       .catch(() => {
         clearTimeout(slow);
         fromCache().then(r => { if (!done) { done = true; resolve(r || Response.error()); } });
       });
  }));
});
