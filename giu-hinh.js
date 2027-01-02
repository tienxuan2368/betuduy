// Cất khung trang, các đề và hình trên máy để lần sau mở là hiện ngay, mạng chập chờn vẫn vào được. Chỉ giữ file của chính trang này.
// Khung trang có dấu riêng cho từng file (dong-goi.mjs ghi): đủ và đúng bản mới thì mới thay bản cũ, không bao giờ lẫn hai bản.
const HINH = "hinh-12";
const BAN = "207f743bb8", SO_CHINH = 15, VO = {"index.html":"7369d2008c0f3eb2","app.js":"6501fa5b3b95dfce","danh-muc.js":"1376f1e15768a5f5","gioi-thieu.js":"f7421fea65bb457a","am-thanh.js":"6e248d9d17d48eba","ve.js":"bb5d254d00db2e69","ve2.js":"50cdf27f9afd893a","ve3.js":"9acbac38290a23cb","ve4.js":"46f70c6ed85cea64","ve5.js":"a7585b3179c29d8c","ve6.js":"9d75f1b3a93e06fe","kieu.css":"1395ae526a9fd7be","trang.css":"ced67cc30fb74cd7","hinh/dom-than.webp":"655d5080428bbfde","hinh/dom-tay.webp":"f6e3040e0442b28b","de/de-01.js":"7d268298860969bb","de/de-02.js":"6e6266b2420c8831","de/de-03.js":"1381591d8b946f7e","de/de-04.js":"81330b022258314d","de/de-05.js":"3ebed97fbf39ea50","de/de-06.js":"44c00569186c75ca","de/de-07.js":"b3a117e46a08fd91","de/de-08.js":"5f0f41158cc416a5","de/de-09.js":"4c96f0682279b043","de/de-10.js":"92489136624b0c1f","de/de-11.js":"12a57bfe7273d367","de/de-12.js":"f7e084d025206864","de/de-13.js":"0d70cfd6981a2574","de/de-14.js":"cef56758bf5e5457","de/de-15.js":"5d8a9bb5430ef1f1","de/de-16.js":"dc491873d8711189","de/de-17.js":"13939448bb13e4aa","de/de-18.js":"5ac2f73259819a5e","de/de-19.js":"83eeaad3cbe40fa3","de/de-20.js":"d270a2c32e77f6dd","de/de-21.js":"a1b7b1078dcfb204","de/de-22.js":"98c80c4986cede5e","de/de-23.js":"12a8828507ad7ba1","de/de-24.js":"b052205f4d81f8f2","de/de-25.js":"6488c869574871c7","de/de-26.js":"d0628dcb3d19157c","de/de-27.js":"84011a51a5036f39","de/de-28.js":"abb195d1ea7700b1","de/de-29.js":"5133ac3cbf12f040","de/de-30.js":"ccdf51b6bf4ddde0","de/de-31.js":"d7e85078e178f8d4","de/de-32.js":"db73e93f3b72c4c8","de/de-33.js":"4049236b3cb243fb","de/de-34.js":"5e9525fe193aa9c2","de/de-35.js":"44849cdae370384b","de/de-36.js":"79831f7b8fc28175","de/de-37.js":"447bd98451476100","de/de-38.js":"dc49ab5ed5a60b64","de/de-39.js":"98b6331da69b6dbc","de/de-40.js":"3c2f1f06419c72ee","de/de-41.js":"5d49bb149189ce34","de/de-42.js":"d6ff1e1b174688e4","de/de-43.js":"11b2ba3b8e37e31d","de/de-44.js":"ddc063e10752f398","de/de-45.js":"db4028581f7f5637","de/de-46.js":"1ce905f9957d5b66","de/de-47.js":"cb14b90373cc848a","de/de-48.js":"499425d4d46813b8","de/de-49.js":"783b7b8510109cad","de/de-50.js":"90992d108277e5ab","de/de-51.js":"18038f8e0a5e5999","de/de-52.js":"daef7caea783aaed","de/de-53.js":"4ff0b1b452ca0aa8","de/de-54.js":"638d9687c654d071","de/de-55.js":"28bd0ca799bf0aa8","de/de-56.js":"b78eb41d5ff79c75","de/de-57.js":"f3906e6d5914a068","de/de-58.js":"eace80cac5fef32b","de/de-59.js":"250419090a165b49","de/de-60.js":"3cdb845b8dfff9ed","de/de-61.js":"0a170948aa8e8e70","de/de-62.js":"a191592f5f2e2668","de/de-63.js":"2405120de805d134","de/de-64.js":"4c58ed02cc68a66a","de/de-65.js":"025181550157c8f6","de/de-66.js":"b76d143d4e062c14","de/de-67.js":"5240667e9e70e91c","de/de-68.js":"cd57673acd68b87b","de/de-69.js":"4a60768834e7a745","de/de-70.js":"6f47e3a4ed41af96","de/de-71.js":"4aaa1bd0f777565a","de/de-72.js":"1364036f854797b7","de/de-73.js":"b988a980fde7b20f","de/de-74.js":"0358809b4a839b44","de/de-75.js":"66acfe57c9b7dcb8","de/de-76.js":"0bb91432af1a61d0","de/de-77.js":"3749ed745939e6b7","de/de-78.js":"c413a90fc3a0db50","de/de-79.js":"5bd6cdcaf4a97dc9","de/de-80.js":"2022825a5140fd94","de/de-81.js":"85b8723f3941076c","de/de-82.js":"3fb1c4508e46b899","de/de-83.js":"3e0c7455dd55bff9","de/de-84.js":"e9930a6ef17c0ea4","de/de-85.js":"d3dd5e3c7e523608"};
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
