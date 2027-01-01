// Giữ hình trên máy để lần sau mở nhanh. Chỉ giữ hình của chính trang này; mã và giọng đọc luôn lấy theo cách thường để không bị cũ.
const KHO = "hinh-4";
addEventListener("install", () => skipWaiting());
addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== KHO).map((x) => caches.delete(x)))).then(() => clients.claim())));
addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || !u.pathname.startsWith("/hinh/")) return;
  e.respondWith(caches.open(KHO).then(async (kho) => {
    const cu = await kho.match(e.request), moi = fetch(e.request).then((r) => { if (r.ok) kho.put(e.request, r.clone()); return r; });
    if (cu) { e.waitUntil(moi.catch(() => {})); return cu; }
    return moi;
  }));
});
