// Offline copy of the Gyansurya presentation.
// The page itself fills the cache when "Save for offline" is pressed; this worker only serves it.
// Scope is /gyansurya, so the rest of indostage.in is never touched.
const CACHE = "gyansurya-offline-v1";
const PAGE = "/gyansurya";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(openPage(req));
    return;
  }
  // Files are content-hashed (/_next/static) or fixed images, so the saved copy is safe to use first.
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});

// Use the network when it answers quickly; otherwise (no internet, or venue Wi-Fi that hangs) the saved page.
async function openPage(req) {
  try {
    const res = await Promise.race([
      fetch(req),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 4000)),
    ]);
    if (res.ok) return res;
    throw new Error(String(res.status));
  } catch {
    const saved = await caches.match(PAGE, { ignoreSearch: true });
    return saved || Response.error();
  }
}
