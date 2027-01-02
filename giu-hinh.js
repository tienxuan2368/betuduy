// Cất khung trang, các đề và hình trên máy để lần sau mở là hiện ngay, mạng chập chờn vẫn vào được. Chỉ giữ file của chính trang này.
// Khung trang có dấu riêng cho từng file (dong-goi.mjs ghi): đủ và đúng bản mới thì mới thay bản cũ, không bao giờ lẫn hai bản.
const HINH = "hinh-10";
const BAN = "9725f02d59", SO_CHINH = 15, VO = {"index.html":"7369d2008c0f3eb2","app.js":"6501fa5b3b95dfce","danh-muc.js":"54654b72a71617a5","gioi-thieu.js":"f7421fea65bb457a","am-thanh.js":"6e248d9d17d48eba","ve.js":"e8753de4ece67971","ve2.js":"50cdf27f9afd893a","ve3.js":"25db650dd1ca5e42","ve4.js":"5464d6fc744dc8f6","ve5.js":"ed591357eaceab21","ve6.js":"76247fe738d494da","kieu.css":"1395ae526a9fd7be","trang.css":"ced67cc30fb74cd7","hinh/dom-than.webp":"655d5080428bbfde","hinh/dom-tay.webp":"f6e3040e0442b28b","de/de-01.js":"d4d542cdb667ebbe","de/de-02.js":"76ce8c257a9489ca","de/de-03.js":"334c62c584c50ef5","de/de-04.js":"c7236da759f3fa82","de/de-05.js":"95d4503e86f29632","de/de-06.js":"3d4adfa0b9e1b244","de/de-07.js":"639aad0f7f45d2ed","de/de-08.js":"1d86235587b3394d","de/de-09.js":"9142322e2de08058","de/de-10.js":"4dd01c158bdf4f76","de/de-11.js":"379dc7bf65bb8adf","de/de-12.js":"60bfc8135af6f9ec","de/de-13.js":"3a81cdbe3e241cca","de/de-14.js":"d8080e9d01652f7e","de/de-15.js":"1da44aaa2ad168ba","de/de-16.js":"d60bca50291be1cd","de/de-17.js":"6a006649b5793d9e","de/de-18.js":"1c6412782630d602","de/de-19.js":"97d60084df6203f1","de/de-20.js":"dc41c6192eb9a475","de/de-21.js":"cf043b1cecf5ee88","de/de-22.js":"f53b6088561c8328","de/de-23.js":"7a9a2b6f3ac7cc88","de/de-24.js":"384b9f20b646136d","de/de-25.js":"d150394c6b15efb4","de/de-26.js":"71f54aba900fda64","de/de-27.js":"b47b6219070da6df","de/de-28.js":"884a170ec62620de","de/de-29.js":"8ce0e62e56394028","de/de-30.js":"3c2e90de8cc6b337","de/de-31.js":"226ee748209ad5b9","de/de-32.js":"de703c03603dbcc8","de/de-33.js":"1513288dff140f3b","de/de-34.js":"682fa2084a80137a","de/de-35.js":"cc1de1d7e576b74a","de/de-36.js":"709c7c6fc03826c3","de/de-37.js":"50285dc44e1d1a12","de/de-38.js":"209329ab75c6651e","de/de-39.js":"a77d919f38c9f513","de/de-40.js":"7e6b2958ed5a156d","de/de-41.js":"251b096461ead74d","de/de-42.js":"af3f2d4862aad2b9","de/de-43.js":"f850ae6d03a81908","de/de-44.js":"01d167fac0e33cdf","de/de-45.js":"3f149b00b08445b7","de/de-46.js":"3261b4170b862b79","de/de-47.js":"0d9136619c822759","de/de-48.js":"d08b65417e6e2590","de/de-49.js":"945c8a05421d9731","de/de-50.js":"e962125e2ba01e65","de/de-51.js":"2626329f8bd05fc7","de/de-52.js":"7c4e6eabd090b9b4","de/de-53.js":"774cdbf5f65f8463","de/de-54.js":"8d07d3115d4ccd7e","de/de-55.js":"2d2a6253ae3639cb","de/de-56.js":"92c62f4e4d1393fe","de/de-57.js":"62f0d2629676dc26","de/de-58.js":"7e120450c1c59e9e","de/de-59.js":"3b3a4f7edfe84cff","de/de-60.js":"29acf3b467a0a8ee","de/de-61.js":"40545e425aa29b40","de/de-62.js":"c057d58893c822e6","de/de-63.js":"de13ea6d09ebaa02","de/de-64.js":"507755fb47fdf727","de/de-65.js":"ed5ef7ac9ce8541c","de/de-66.js":"4498bafb1a2dfcf2","de/de-67.js":"db2c56ffa6b2cc67","de/de-68.js":"f719983cdc737b7f","de/de-69.js":"cab1ca3ee760bd91","de/de-70.js":"a4e6c701ae91b2e1"};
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
// Hai bản ra sát nhau: bản trước dọn kho lúc bản sau đang cất dở là xoá mất kho của bản sau. Nên đang có bản sau thì khoan dọn, và lên thay thì soát lại, thiếu file nào bù file đó (tối đa 4 giây)
addEventListener("activate", (e) => e.waitUntil((async () => {
  const kho = await caches.open(KHUNG), bu = async (f) => { if (!(await kho.match(f))) await kho.put(f, await dungBan(f)); };
  await Promise.race([Promise.allSettled(TEN.map(bu)), cho(4000)]);
  if (!registration.installing) await Promise.all((await caches.keys()).filter((x) => x !== HINH && x !== KHUNG).map((x) => caches.delete(x)));
  await clients.claim();
})()));
addEventListener("fetch", (e) => {
  const rq = e.request, u = new URL(rq.url); if (rq.method !== "GET" || u.origin !== location.origin) return;
  const f = u.pathname === "/" ? "index.html" : decodeURIComponent(u.pathname.slice(1)), laHinh = f.startsWith("hinh/") && !VO[f];
  if (!VO[f] && !laHinh) return; // giọng đọc và nhạc đi theo cách thường
  e.respondWith((async () => {
    const kho = await caches.open(laHinh ? HINH : KHUNG), cu = await kho.match(f); if (cu) return cu;
    const r = await lay(rq); if (r.ok && (laHinh || (await dau(r)) === VO[f])) e.waitUntil(kho.put(f, r.clone())); return r;
  })());
});
