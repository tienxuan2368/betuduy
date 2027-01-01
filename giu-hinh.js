// Cất khung trang, các đề và hình trên máy để lần sau mở là hiện ngay, mạng chập chờn vẫn vào được. Chỉ giữ file của chính trang này.
// Khung trang có dấu riêng cho từng file (dong-goi.mjs ghi): đủ và đúng bản mới thì mới thay bản cũ, không bao giờ lẫn hai bản.
const HINH = "hinh-7";
const BAN = "43c8cf1645", SO_CHINH = 13, VO = {"index.html":"2e88d3da13c21e90","app.js":"b9a935371ce8e829","danh-muc.js":"2db6cd35be1d0714","gioi-thieu.js":"ad4c07bb4e94cb93","am-thanh.js":"d0468cef850b9048","ve.js":"5fd3e467d2a94b15","ve2.js":"50cdf27f9afd893a","ve3.js":"25db650dd1ca5e42","ve4.js":"3e2c3da6c92a94b4","kieu.css":"c79801711a3bd36b","trang.css":"c58e01f7742d28aa","hinh/dom-than.webp":"655d5080428bbfde","hinh/dom-tay.webp":"f6e3040e0442b28b","de/de-01.js":"d4d542cdb667ebbe","de/de-02.js":"76ce8c257a9489ca","de/de-03.js":"334c62c584c50ef5","de/de-04.js":"c7236da759f3fa82","de/de-05.js":"95d4503e86f29632","de/de-06.js":"3d4adfa0b9e1b244","de/de-07.js":"639aad0f7f45d2ed","de/de-08.js":"1d86235587b3394d","de/de-09.js":"9142322e2de08058","de/de-10.js":"4dd01c158bdf4f76","de/de-11.js":"379dc7bf65bb8adf","de/de-12.js":"60bfc8135af6f9ec","de/de-13.js":"3a81cdbe3e241cca","de/de-14.js":"d8080e9d01652f7e","de/de-15.js":"1da44aaa2ad168ba","de/de-16.js":"d60bca50291be1cd","de/de-17.js":"6a006649b5793d9e","de/de-18.js":"1c6412782630d602","de/de-19.js":"ab83f90ae54301ab","de/de-20.js":"dc41c6192eb9a475","de/de-21.js":"cf043b1cecf5ee88","de/de-22.js":"f53b6088561c8328","de/de-23.js":"7a9a2b6f3ac7cc88","de/de-24.js":"384b9f20b646136d","de/de-25.js":"d150394c6b15efb4","de/de-26.js":"71f54aba900fda64","de/de-27.js":"1ed465ed3df1158b"};
const KHUNG = "khung-" + BAN, TEN = Object.keys(VO), cho = (ms) => new Promise((r) => setTimeout(r, ms));
const dau = async (r) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", await r.clone().arrayBuffer()))].slice(0, 8).map((x) => x.toString(16).padStart(2, "0")).join("");
// Máy chủ thỉnh thoảng đứng vài giây: quá 1,5 giây chưa trả lời, hoặc lỗi, thì hỏi thêm một lượt và lấy lượt nào về trước
const lay = (rq) => { let xong = false; return Promise.any([fetch(rq.clone()).then((r) => { xong = true; return r; }), cho(1500).then(() => (xong ? new Promise(() => {}) : fetch(rq.clone())))]); };
async function dungBan(f) { // bản đúng dấu: có sẵn trong máy thì dùng lại, không thì tải
  for (const k of await caches.keys()) if (k.startsWith("khung-")) { const c = await (await caches.open(k)).match(f); if (c && (await dau(c)) === VO[f]) return c; }
  const r = await lay(new Request(f, { cache: "no-cache" })); if (!r.ok || (await dau(r)) !== VO[f]) throw new Error("chưa khớp " + f); return r;
}
addEventListener("install", (e) => e.waitUntil((async () => {
  const kho = await caches.open(KHUNG), cat = async (f) => kho.put(f, await dungBan(f));
  await Promise.all(TEN.slice(0, SO_CHINH).map(cat)); await Promise.allSettled(TEN.slice(SO_CHINH).map(cat)); await skipWaiting();
})()));
addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== HINH && x !== KHUNG).map((x) => caches.delete(x)))).then(() => clients.claim())));
addEventListener("fetch", (e) => {
  const rq = e.request, u = new URL(rq.url); if (rq.method !== "GET" || u.origin !== location.origin) return;
  const f = u.pathname === "/" ? "index.html" : decodeURIComponent(u.pathname.slice(1)), laHinh = f.startsWith("hinh/") && !VO[f];
  if (!VO[f] && !laHinh) return; // giọng đọc và nhạc đi theo cách thường
  e.respondWith((async () => {
    const kho = await caches.open(laHinh ? HINH : KHUNG), cu = await kho.match(f); if (cu) return cu;
    const r = await lay(rq); if (r.ok && (laHinh || (await dau(r)) === VO[f])) e.waitUntil(kho.put(f, r.clone())); return r;
  })());
});
