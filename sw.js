// Keeps the app opening with no signal. Own files: newest first, saved copy if offline.
const CACHE = "brain-dump-v1";
const FB = "https://www.gstatic.com/firebasejs/13.5.1/";
const SHELL = ["./", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const LIBS = ["app", "auth", "firestore", "ai", "app-check"].map(n => FB + "firebase-" + n + ".js");

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(SHELL);
    await Promise.allSettled(LIBS.map(u => c.add(u)));
  }));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("brain-dump-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  const lib = r.url.startsWith(FB) || u.host === "fonts.googleapis.com" || u.host === "fonts.gstatic.com";
  if (!lib && u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = () => c.match(r, { ignoreSearch: !lib });
    if (lib) { const h = await hit(); if (h) return h; }
    try {
      const res = await fetch(r);
      if (res.ok || res.type === "opaque") c.put(r, res.clone());
      return res;
    } catch (err) {
      const h = await hit() || (r.mode === "navigate" && await c.match("./"));
      if (h) return h;
      throw err;
    }
  })());
});
