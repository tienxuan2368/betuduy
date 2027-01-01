import { DANH_MUC } from "./danh-muc.js";
import { vat, canh } from "./ve.js";
import { tenFile, LOI_KET } from "./am-thanh.js";
import { gioiThieu, timHieu } from "./gioi-thieu.js";

const KHOA = "betuduy:v1", app = document.getElementById("app");
const SO_LAN_NHAY = 2, MOT_NHAY = 500; // số lần nháy và độ dài mỗi lần (ms)
const KHEN = ["Very good!", "You did it!", "Well done!", "Nice thinking!"];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const cho = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s, g = app) => g.querySelector(s), $$ = (s, g = app) => [...g.querySelectorAll(s)];

// ---- lưu trên máy của gia đình, không gửi đi đâu
let luuDuoc = true;
let de; // đề đang mở
const coDe = (ma) => DANH_MUC.some((d) => d.ma === ma);
function doc() { // phần nào hỏng thì bỏ riêng phần đó
  let d; try { d = JSON.parse(localStorage.getItem(KHOA)); } catch {}
  const s = { ten: typeof d?.ten === "string" ? d.ten.slice(0, 20) : "", de: coDe(d?.de) ? d.de : DANH_MUC[0].ma, bai: {} };
  for (const [m, b] of Object.entries(d?.bai ?? {})) if (/^de-\d+$/.test(m) && Array.isArray(b?.tl)) s.bai[m] = b;
  return s;
}
let S = doc();
const soatTl = (m, tl) => { const ok = []; for (const [i, t] of (tl ?? []).slice(0, m.cau.length).entries()) { if (!m.cau[i].chon[t?.chon]) break; ok.push({ chon: t.chon, dung: t.chon === m.cau[i].dung, giup: !!t.giup }); } return ok; };
async function moDe(ma) { // tải đề rồi soát lại kết quả đã lưu theo đúng đề đó
  de = (await import(`./de/${ma}.js`)).default; S.de = ma;
  const b = S.bai[ma], ok = soatTl(de, b?.tl);
  if (b) S.bai[ma] = { tl: ok, xong: ok.length === de.cau.length ? b.xong || true : null, lan: cacLan(b.lan) };
  if (S.bai[ma]?.xong && !S.bai[ma].lan.length) ghiLan();
}
// Mỗi lần làm xong một đề ghi một dòng. Lần 1 dùng tính điểm thưởng, các lần sau chỉ để thấy bé tiến bộ
const SO_LAN_GIU = 30;
const cacLan = (ds, so = de.cau.length) => (Array.isArray(ds) ? ds : []).filter((d) => [d?.n, d?.dung, d?.giup].every((x) => Number.isInteger(x) && x >= 0) && d.dung + d.giup <= so).map((d) => ({ n: d.n, dung: d.dung, giup: d.giup, luc: String(d.luc ?? "").slice(0, 24), kq: /^[01g]{1,40}$/.test(d.kq) ? d.kq : "" }));
function ghiLan() {
  const b = bai(); b.lan ??= [];
  b.lan.push({ n: (b.lan.at(-1)?.n ?? 0) + 1, dung: b.tl.filter((t) => t.dung && !t.giup).length, giup: b.tl.filter((t) => t.dung && t.giup).length, luc: typeof b.xong === "string" ? b.xong : "", kq: b.tl.map((t) => (!t.dung ? "0" : t.giup ? "g" : "1")).join("") });
  if (b.lan.length > SO_LAN_GIU) b.lan.splice(1, 1); // luôn giữ lần 1
}
const ngay = (luc) => { const d = new Date(luc); return luc && !isNaN(d) ? d.toLocaleDateString("vi-VN") : ""; };
const xongDe = (ma) => !!S.bai[ma]?.xong;
const bai = () => (S.bai[de.ma] ??= { tl: [], xong: null });
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(S)); luuDuoc = true; } catch { luuDuoc = false; } };
addEventListener("storage", (e) => { if (e.key === KHOA || e.key === null) { S = doc(); moDe(S.de).then(trangChu, () => {}); } }); // mở hai tab: theo tab vừa làm

// ---- âm thanh: mỗi lần chỉ một giọng, lượt mới huỷ hẳn lượt cũ
const loa = new Audio(); let luot = 0, huy = null;
function im() { luot++; huy?.(); loa.pause(); $$(".dang-doc").forEach((e) => e.classList.remove("dang-doc")); }
function doc1(t, cham, ma) {
  return new Promise((xong) => {
    if (ma !== luot) return xong(false);
    let roi = false; const het = (ok) => { if (roi) return; roi = true; huy = null; xong(ok && ma === luot); };
    huy = () => het(false); loa.onended = loa.onerror = () => het(true);
    loa.src = "am-thanh/" + tenFile(t);
    loa.preservesPitch = true; loa.defaultPlaybackRate = loa.playbackRate = cham ? 0.75 : 1;
    loa.play().catch((e) => { if (roi) return; if (e.name === "NotAllowedError") { const n = $(".cau .loi-nhan"); if (n && !n.textContent) n.textContent = "Chạm vào loa để nghe."; $("[data-v=nghe]")?.classList.add("goi"); het(false); } else het(true); });
  });
}
async function noi(ds, cham = false) {
  im(); const ma = luot;
  for (const t of [].concat(ds)) { if (!(await doc1(t, cham, ma))) return false; await cho(200); if (ma !== luot) return false; }
  return true;
}

// ---- biểu tượng
const I = (d, t = "") => `<svg class="bt" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}`;
const BT = {
  loa: I('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  rua: I('<path d="M4 15a7 6 0 0 1 14 0z" fill="currentColor"/><circle cx="20" cy="13" r="2.300" fill="currentColor"/><path d="M6.500 15v3M15 15v3" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>'),
  den: I('<path d="M12 3a6.500 6.500 0 0 0-3.800 11.800V17h7.600v-2.200A6.500 6.500 0 0 0 12 3z" fill="currentColor"/><path d="M9.500 20h5" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'),
  tiep: I('<path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>'),
  chon: I('<path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>'),
  tranh: I('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" fill="currentColor"/>'),
  nha: I('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="currentColor"/>'),
};
// Bốn chặng dùng chung cho trang web và mọi đề: mặt trời, kính lúp, ngôi sao, lá cờ
const HINH_CHANG = [
  I('<circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'),
  I('<circle cx="10.500" cy="10.500" r="6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15.500 15.500L21 21" stroke="currentColor" stroke-width="3.600" stroke-linecap="round"/>'),
  I('<path d="M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.800-6-3.400L6 21l1.300-6.800-5-4.700 6.800-.8z" fill="currentColor"/>'),
  I('<path d="M6 3v18" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/><path d="M7 4h12l-3 4.500 3 4.500H7z" fill="currentColor"/>'),
];
const goi = (t) => t.replaceAll("{bạn}", S.ten ? esc(S.ten) : "bạn"); // Đóm gọi bé bằng tên nếu máy đã lưu
const xongChang = (n) => { let t = 0, k = 0; for (const c of de.chang) { t += c.so; if (n >= t) k++; } return k; }; // đã qua mấy chặng
const hanhTrinh = (k) => `<ol class="hanh-trinh">${de.chang.map((c, j) => `<li class="c${j} ${j < k ? "qua" : j === k ? "nay" : ""}"><button ${j === k ? "data-v=vao" : "disabled"} aria-label="Chặng ${j + 1}: ${c.ten}${j < k ? ", đã xong" : ""}">${HINH_CHANG[j]}</button><b>${c.ten}</b></li>`).join("")}</ol>`;
const domDom = () => `<div class="dom-dom" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="--x:${(i * 37 + 9) % 97}%;--y:${(i * 53 + 7) % 88}%;--t:${3 + (i % 4)}s;--d:-${i * .7}s"></i>`).join("")}</div>`;
const ve = (html, lop) => { im(); app.className = lop; app.innerHTML = html; scrollTo(0, 0); };

const changCua = (i) => { let n = 0; for (let c = 0; c < de.chang.length; c++) { if (i < n + de.chang[c].so) return { c, dau: i === n, trong: i - n }; n += de.chang[c].so; } };
// mảnh chưa mở vẫn thấy tranh mờ và biểu tượng chặng, để không giống bị thiếu hình
const manhTranh = (mo) => `<div class="tranh" role="img" aria-label="Tranh đã mở ${mo} trên 4 mảnh">${[0, 1, 2, 3].map((i) => `<span class="manh c${i} ${i < mo ? "mo" : ""} ${i === mo - 1 ? "moi" : ""}" style="--bx:${(i % 2) * 100}%;--by:${Math.floor(i / 2) * 100}%;--anh:url(hinh/${de.tranh})">${i < mo ? "" : HINH_CHANG[i]}</span>`).join("")}</div>`;
const taiTruoc = (i) => { const c = de.cau[i]; if (c) for (const f of ((c.hinh ? canh(...c.hinh) : "") + c.chon.map((x) => (x.ve ? vat(...x.ve) : x.anh ? `"hinh/${x.anh}"` : "")).join("")).match(/hinh\/[\w/-]+\.webp/g) ?? []) new Image().src = f; }; // mạng chậm vẫn có hình ngay

// ---- trang chủ
// Lần đầu Đóm hỏi tên hoặc biệt danh; đã có tên thì gọi tên và để nút đổi tên. Không gõ tên vẫn chơi được.
let hoiTen = false, vuaLuu = false;
function luuTen(t) { S.ten = t.trim().slice(0, 20); luu(); hoiTen = false; vuaLuu = !!S.ten; }
function trangChu() {
  const hoi = hoiTen || !S.ten, moi = vuaLuu; vuaLuu = false;
  const b = bai(), lam = b.tl.length, dang = lam > 0 && !b.xong;
  ve(`${domDom()}<section class="chu">
    <header><b class="hieu">Bé Tư Duy</b>${DANH_MUC.length > 1 ? `<button class="nhe sang" data-v="kho">Chọn chuyện</button>` : ""}<button class="nhe" data-v="ba-me">Ba mẹ</button></header>
    <div class="chao"><img src="hinh/dom.webp" alt="Đóm" class="bay"><div class="bong"><h1>${goi("Chào {bạn}!")}</h1>${hoi ? `<p>Mình là Đóm, bạn mới của bạn nè.</p><form class="hoi-ten"><label for="biet-danh">Bạn tên là gì? Gõ tên hoặc biệt danh nhé!</label><span><input id="biet-danh" maxlength="20" autocomplete="off" enterkeyhint="done" value="${esc(S.ten)}"><button>Xong</button></span><small>Tên chỉ lưu trên máy này.</small></form>` : `<button class="doi-ten">Đổi tên</button>${moi ? "<p>Tên hay quá! Mình là Đóm, bạn mới của bạn nè.</p>" : ""}`}<p>${goi(de.chaoVi)}</p></div></div>
    ${hanhTrinh(xongChang(lam))}
    <button class="the-de" data-v="vao"><img src="hinh/${de.tranh}" alt=""><span><small>Đề ${de.so}</small><b>${de.ten}</b><em>${de.tenVi}</em><u>${dang ? `Làm tiếp câu ${lam + 1}` : b.xong ? "Làm lại" : "Bắt đầu"} ${BT.tiep}</u></span></button>
    <button class="xem-them" data-v="xem">Giới thiệu và cách chơi ${BT.tiep}</button>
    ${luuDuoc ? "" : `<p role="alert">Trình duyệt không cho lưu. Kết quả sẽ mất khi đóng trang; ba mẹ hãy tắt chế độ ẩn danh.</p>`}
  </section>${gioiThieu(nhanh, BT, DANH_MUC.length)}`, "dem trang-chu");
  const o = $("#biet-danh"), giu = () => { if (o && o.value.trim() && o.value.trim() !== S.ten) luuTen(o.value); }; // gõ tên rồi bấm Bắt đầu luôn thì vẫn lưu
  if (o) $(".hoi-ten").onsubmit = (e) => { e.preventDefault(); luuTen(o.value); trangChu(); }; else $(".doi-ten").onclick = () => { hoiTen = true; trangChu(); $("#biet-danh").select(); };
  $("[data-v=xem]").onclick = () => $("#gioi-thieu").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  $$("[data-v=vao]").forEach((e) => (e.onclick = () => { giu(); hoiTen = false; if (b.xong) { S.bai[de.ma] = { tl: [], xong: null, lan: b.lan }; luu(); } const n = bai().tl.length; n && !changCua(n).dau ? cauHoi(n) : vaoChang(n); }));
  $("[data-v=ba-me]").onclick = () => cong(); const k = $("[data-v=kho]"); if (k) k.onclick = () => chonDe();
}

// ---- chọn chuyện: mỗi đề một bức tranh, 6 tranh một trang, không phải cuộn
const MOI_TRANG = 6;
function chonDe(tr = Math.floor(DANH_MUC.findIndex((d) => d.ma === de.ma) / MOI_TRANG)) {
  const het = Math.ceil(DANH_MUC.length / MOI_TRANG), ds = DANH_MUC.slice(tr * MOI_TRANG, (tr + 1) * MOI_TRANG);
  ve(`${domDom()}<section class="chu"><header><button class="tron" data-v="nha" aria-label="Trang chủ">${BT.nha}</button><h1>Chọn chuyện</h1><span class="tron trong"></span></header>
    <div class="ke-de">${ds.map((d) => `<button class="${d.ma === de.ma ? "nay" : ""}" data-ma="${d.ma}"><img src="hinh/${d.tranh}" alt=""><b>${d.so}. ${d.tenVi}</b>${xongDe(d.ma) ? `<i aria-label="đã xong">✓</i>` : ""}</button>`).join("")}</div>
    ${het > 1 ? `<div class="hang"><button class="di lui" data-v="truoc" aria-label="Trang trước" ${tr ? "" : "disabled"}>${BT.tiep}</button><b>${tr + 1} / ${het}</b><button class="di" data-v="sau" aria-label="Trang sau" ${tr + 1 < het ? "" : "disabled"}>${BT.tiep}</button></div>` : ""}
    <p class="loi-nhan" aria-live="polite"></p></section>`, "dem");
  $("[data-v=nha]").onclick = trangChu;
  $$("[data-ma]").forEach((b) => (b.onclick = () => moDe(b.dataset.ma).then(() => { luu(); trangChu(); }, () => { $(".loi-nhan").textContent = "Chưa tải được chuyện này. Ba mẹ kiểm tra mạng rồi thử lại nhé."; })));
  if (het > 1) { $("[data-v=truoc]").onclick = () => chonDe(tr - 1); $("[data-v=sau]").onclick = () => chonDe(tr + 1); }
}

// ---- màn chuyển chặng
function vaoChang(i) {
  const { c } = changCua(i), ch = de.chang[c];
  ve(`${domDom()}<section class="chuyen">${manhTranh(c)}<div class="loi"><img src="hinh/${c ? "dom-vui" : "dom"}.webp" alt="Đóm" class="bay"><div class="bong"><p class="ten-chang c${c}">${HINH_CHANG[c]} Chặng ${c + 1}: ${ch.ten}</p><h1 lang="en">${ch.ke}</h1><p>${goi(ch.keVi)}</p></div></div>
    <div class="hang"><button class="nhe" data-v="nghi">${c ? "Nghỉ một chút" : "Trang chủ"}</button><button class="tron dam" data-v="nghe" aria-label="Nghe lại">${BT.loa}</button><button class="di" data-v="di" aria-label="Đi tiếp">${BT.tiep}</button></div></section>`, "dem");
  taiTruoc(i); const keChuyen = () => noi(ch.ke); $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); keChuyen(); };
  keChuyen(); $("[data-v=di]").onclick = () => cauHoi(i); $("[data-v=nghi]").onclick = trangChu;
}

// ---- câu hỏi: chỉ được chọn MỘT lần
function cauHoi(i) {
  const c = de.cau[i], { c: k } = changCua(i); let khoa = false, giup = false;
  let n = 0; const tien = de.chang.map((h, j) => `<span style="flex-grow:${h.so + 1}" class="c${j} ${j === k ? "day" : ""}">${HINH_CHANG[j]}${Array.from({ length: h.so }, () => { const j = n++; return `<i class="${j < i ? "qua" : j === i ? "nay" : ""}"></i>`; }).join("")}</span>`).join("");
  const o = (x, j) => `<div class="o"><button class="chon" data-j="${j}" aria-label="${"ABCD"[j]}${x.en ? ": " + esc(x.en) : x.so !== undefined ? ": " + x.so : ""}">${x.duong === undefined ? `<b class="chu-cai">${"ABCD"[j]}</b>` : ""}<span class="noi-dung">${x.ve ? vat(...x.ve) : x.duong !== undefined ? vat("duong", x.duong) : x.anh ? `<img src="hinh/${x.anh}" alt="">` : `<strong>${x.so}</strong>`}</span>${c.docChon ? `<span class="loi-chon" lang="en">${esc(x.en)}</span>` : ""}</button>${c.docChon ? `<button class="nghe-chon" data-n="${j}" aria-label="Nghe đáp án ${"ABCD"[j]}">${BT.loa}</button>` : ""}</div>`; // loa nằm dưới ô, không che hình
  ve(`<section class="cau ${c.hinh ? "co-hinh" : "khong-hinh"}">
    <header><button class="tron" data-v="nha" aria-label="Trang chủ">${BT.nha}</button><div class="tien" role="img" aria-label="Câu ${i + 1} trên ${de.cau.length}, chặng ${de.chang[k].ten}">${tien}</div></header>
    <div class="de"><div class="loi-dom"><img src="hinh/dom.webp" alt="Đóm hỏi"><h1 lang="en">${esc(c.en)}</h1></div><div class="nut-nghe"><button class="tron dam" data-v="nghe" aria-label="Nghe lại">${BT.loa}</button><button class="tron" data-v="cham" aria-label="Nghe chậm">${BT.rua}</button><button class="tron" data-v="giup" aria-label="Gợi ý">${BT.den}</button></div></div>
    ${c.hinh ? `<div class="hinh">${canh(...c.hinh)}</div>` : ""}
    <div class="dap-an so-${c.chon.length} ${c.docChon ? "kieu-doc" : c.chon[0].so !== undefined ? "kieu-so" : "kieu-tranh"}">${c.chon.map(o).join("")}</div>
    <footer><p class="loi-nhan" aria-live="polite"></p><button class="di" data-v="tiep" hidden aria-label="Câu tiếp theo">${BT.tiep}</button></footer>
  </section>`, "ngay");
  const nhan = $(".loi-nhan");
  const docDe = async (cham) => {
    if (!(await noi(c.en, cham)) || !c.docChon) return;
    const ma = luot;
    for (const [j, x] of c.chon.entries()) { const e = $(`.chon[data-j="${j}"]`); e.classList.add("dang-doc"); const ok = await doc1(x.en, cham, ma); e.classList.remove("dang-doc"); if (!ok) return; await cho(250); if (ma !== luot) return; }
  };
  $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); khoa ? noi(c.en) : docDe(false); }; $("[data-v=cham]").onclick = () => { $("[data-v=nghe]").classList.remove("goi"); khoa ? noi(c.en, true) : docDe(true); }; $("[data-v=nha]").onclick = trangChu;
  $("[data-v=giup]").onclick = () => { if (!khoa) { giup = true; nhan.textContent = c.vi + " " + c.goiYVi; noi(c.goiY); } };
  $$("[data-n]").forEach((b) => (b.onclick = () => { if (!khoa) noi(c.chon[b.dataset.n].en); }));
  $$(".chon").forEach((b) => (b.onclick = async () => {
    if (khoa) return; khoa = true;
    const j = +b.dataset.j, dung = j === c.dung;
    bai().tl[i] = { chon: j, dung, giup }; if (i === de.cau.length - 1) { bai().xong = new Date().toISOString(); ghiLan(); } luu();
    im(); $(".cau").classList.add("da-chon"); $("[data-v=giup]").disabled = true; $("[data-v=nghe]").classList.remove("goi"); nhan.textContent = "";
    b.style.setProperty("--nhay", SO_LAN_NHAY); b.style.setProperty("--mot", MOT_NHAY + "ms");
    b.classList.add(dung ? "dung" : "sai"); if (dung) $(".loi-dom img").src = "hinh/dom-vui.webp";
    noi(dung ? KHEN[i % KHEN.length] : "Good try! Keep going!");
    await cho(SO_LAN_NHAY * MOT_NHAY + 100);
    if (!b.isConnected) return;
    if (!dung) $(`.chon[data-j="${c.dung}"]`).classList.add("la-day");
    $(".cau").classList.add("giai"); nhan.textContent = dung ? "Giỏi quá!" : "Cố gắng tốt lắm! Mình đi tiếp nhé.";
    const t = $("[data-v=tiep]"); t.hidden = false; t.onclick = () => (i + 1 === de.cau.length ? ketThuc() : changCua(i + 1).dau ? vaoChang(i + 1) : cauHoi(i + 1));
  }));
  docDe(false); taiTruoc(i + 1);
}

// ---- kết thúc: khen nỗ lực, có điểm dừng, không đếm lỗi trước mặt bé
function ketThuc() {
  const [truoc, nay] = (bai().lan ?? []).slice(-2), hon = nay && nay.dung > truoc.dung;
  const khen = bai().tl.filter((t) => t.dung).length >= de.cau.length * .75; // dưới 9/12 thì động viên, không nói điểm với bé
  ve(`${domDom()}<section class="chuyen xong">${manhTranh(4)}<div class="loi"><img src="hinh/dom-vui.webp" alt="Đóm" class="bay"><div class="bong"><h1>${S.ten ? esc(S.ten) + " ơi! " : ""}${de.ket.tieuDe}</h1><p>${goi(de.ket.vi)}</p><p>${hon ? "<b>Lần này bạn làm tốt hơn lần trước đấy!</b>" : khen ? "<b>Bạn nghĩ giỏi quá!</b>" : "<b>Bạn đã cố gắng đến cùng, mình tự hào về bạn!</b> Câu nào khó, lần sau chúng mình cùng thử lại nhé."}</p><p><b>Việc nhỏ hôm nay:</b> ${de.nhiemVu.vi}</p></div></div>
    <div class="hang"><button class="nhe" data-v="ba-me">Ba mẹ xem kết quả</button><button class="tron dam" data-v="nghe" aria-label="Nghe lại">${BT.loa}</button><button class="di chu" data-v="nha">Xong rồi</button></div></section>`, "dem");
  const loiKet = () => noi([khen ? LOI_KET.khen : LOI_KET.dongVien, de.ket.en, de.nhiemVu.en, "See you next time!"]); $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); loiKet(); };
  loiKet(); $("[data-v=nha]").onclick = trangChu; $("[data-v=ba-me]").onclick = () => cong({ n: "kq", ma: de.ma });
}

// ---- cổng và trang ba mẹ
function cong(mo) {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  ve(`${domDom()}<section class="chuyen"><form class="cong"><h1>Dành cho ba mẹ</h1><label for="kq">${a} × ${b} = ?</label><input id="kq" inputmode="numeric" autocomplete="off"><p class="loi-nhan" aria-live="polite"></p><div class="hang"><button type="button" class="nhe">Quay lại</button><button class="di chu">Vào xem</button></div></form></section>`, "dem");
  $(".nhe").onclick = trangChu; $("#kq").focus();
  $("form").onsubmit = (e) => { e.preventDefault(); +$("#kq").value === a * b ? baMe(mo) : ($(".loi-nhan").textContent = "Chưa đúng, ba mẹ thử lại nhé."); };
}
// Cây thư mục: mỗi nhánh là một <details>, chỉ dựng nội dung đề khi ba mẹ mở nhánh đó
const THU_MUC = `<svg class="tm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`;
const nhanh = (ten, ben, trong, them = "") => `<details class="nhanh" ${them}><summary>${THU_MUC}<span>${ten}</span>${ben ? `<em>${ben}</em>` : ""}</summary><div class="trong">${trong}</div></details>`;
function baMe(mo) {
  const be = () => (S.ten ? esc(S.ten) : "Bé"), L = (j) => "ABCD"[j];
  const ds = DANH_MUC.map((d) => ({ ...d, lan: cacLan(S.bai[d.ma]?.lan, d.soCau), dang: S.bai[d.ma]?.tl.length ?? 0 })), lam = ds.filter((d) => d.lan.length || d.dang), chua = ds.length - lam.length;
  const diem = (d) => (d.lan.length ? `Lần 1: ${d.lan[0].dung}/${d.soCau}` : d.dang ? `Đang làm ${d.dang}/${d.soCau}` : "Chưa làm");
  const thanh = (n, so) => `<meter min="0" max="${so}" value="${n}"></meter>`;
  const kqDe = (d) => `${d.lan.length ? `<table><tbody>${d.lan.map((l) => `<tr><th>Lần ${l.n}</th><td>${thanh(l.dung, d.soCau)}</td><td><b>${l.dung}/${d.soCau}</b> tự đúng${l.giup ? `, thêm ${l.giup} câu nhờ gợi ý` : ""}<small>${ngay(l.luc)}</small></td></tr>`).join("")}</tbody></table>` : ""}${d.dang && !S.bai[d.ma].xong ? `<p>${be()} đang làm ${d.lan.length ? "lại " : ""}đề này, xong ${d.dang}/${d.soCau} câu.</p>` : ""}<button class="nhe toi" data-xoa="${d.ma}">Xoá kết quả đề này</button>`;
  const cauCay = (m, c, i, t) => nhanh(`Câu ${i + 1}. <span lang="en">${esc(c.en)}</span>`, !t ? "" : t.dung ? `<b class="nhan tot">${t.giup ? "Đúng, có gợi ý" : "Đúng"}</b>` : `<b class="nhan can">Cần ôn</b>`,
    `<p class="dich">${esc(c.vi)}</p><p><b>Đáp án ${L(c.dung)}${c.chon[c.dung].so !== undefined ? ": " + c.chon[c.dung].so : c.chon[c.dung].en ? `: <span lang="en">${esc(c.chon[c.dung].en)}</span>` : ""}.</b> ${t && !t.dung && t.chon >= 0 ? `${be()} chọn ${L(t.chon)}. ` : ""}${esc(c.giaiVi)}</p><p class="dich">Ba mẹ có thể nói với bé: <span lang="en">${esc(c.giai)}</span></p><p class="meo"><b>${esc(c.kyNang)}.</b> ${esc(c.neuSai)}</p>`);
  const cayDe = (m, tl) => { let n = 0; return m.chang.map((h, j) => { const dau = n, cau = m.cau.slice(n, n += h.so), sai = cau.filter((_, k) => tl[dau + k] && !tl[dau + k].dung).length; return nhanh(`${HINH_CHANG[j]} Chặng ${j + 1}: ${h.ten}`, sai ? `Cần ôn ${sai}` : `${h.so} câu`, cau.map((c, k) => cauCay(m, c, dau + k, tl[dau + k])).join(""), `data-c="c${j}"`); }).join("") + `<p class="meo"><b>Việc nhỏ hôm nay:</b> ${esc(m.nhiemVu.vi)}</p><button class="nhe toi" data-in="${m.ma}">In đáp án đề này</button>`; };
  const l1 = lam.filter((d) => d.lan.length), tong = l1.reduce((a, d) => a + d.lan[0].dung, 0), het = l1.reduce((a, d) => a + d.soCau, 0);
  ve(`<section class="ba-me"><header><h1>Góc ba mẹ</h1><button class="nhe toi" data-v="nha">Trang chủ</button></header>
    <div class="tom-tat"><p><b>${l1.length}/${ds.length}</b>đề ${be()} đã làm xong</p><p><b>${het ? `${tong}/${het}` : "0"}</b>câu tự đúng ở lần đầu</p></div>
    <div class="cay">
    ${nhanh("Kết quả của bé", lam.length ? `${lam.length} đề` : "Chưa có", (lam.map((d) => nhanh(`Đề ${d.so}. ${d.tenVi}`, diem(d), kqDe(d), `data-kq="${d.ma}"`)).join("") || `<p>Khi ${be()} làm xong một đề, kết quả sẽ hiện ở đây.</p>`) + (chua ? `<p class="dich">Còn ${chua} đề chưa làm.</p>` : "") + (l1.length ? `<p class="dich">Lần 1 là thành tích chính thức. Các lần sau để ba mẹ thấy bé tiến bộ.</p>` : ""), `data-n="kq"`)}
    ${nhanh("Đáp án và mẹo ôn", `${ds.length} đề`, ds.map((d) => nhanh(`Đề ${d.so}. ${d.tenVi}`, diem(d), `<p>Đang mở...</p>`, `data-de="${d.ma}"`)).join(""), `data-n="da"`)}
    ${nhanh("Cài đặt", "Tên, xoá dữ liệu", `<form class="ten sang"><label for="ten">Tên của bé</label><input id="ten" maxlength="20" autocomplete="off" value="${esc(S.ten)}"><button>Lưu</button><small aria-live="polite">Tên và kết quả chỉ lưu trên máy này.</small></form><button class="nhe toi" data-v="xoa">Xoá tên và mọi kết quả</button>`, `data-n="cd"`)}
    ${nhanh("Về trang này", "Lộ trình, nguồn", timHieu(nhanh, DANH_MUC.length, true), `data-n="vt"`)}
    </div></section>`, "giay");
  $("[data-v=nha]").onclick = trangChu;
  $$("[data-de]").forEach((e) => (e.ontoggle = async () => {
    if (!e.open || e.dataset.xong) return; e.dataset.xong = 1; const o = $(".trong", e);
    try { const m = (await import(`./de/${e.dataset.de}.js`)).default; const tl = soatTl(m, S.bai[m.ma]?.tl), cu = ds.find((x) => x.ma === m.ma).lan.at(-1)?.kq ?? ""; o.innerHTML = cayDe(m, tl.length ? tl : [...cu].map((k) => ({ dung: k !== "0", giup: k === "g" }))); // đang làm lại thì vẫn thấy câu cần ôn của lần trước
      $("[data-in]", o).onclick = () => inDe(e); }
    catch { delete e.dataset.xong; o.innerHTML = "<p>Chưa tải được. Ba mẹ kiểm tra mạng, đóng nhánh này rồi mở lại nhé.</p>"; }
  }));
  $$("[data-xoa]").forEach((b) => (b.onclick = () => { const d = ds.find((x) => x.ma === b.dataset.xoa); if (confirm(`Xoá mọi kết quả Đề ${d.so}? Lần làm tới sẽ được tính là lần 1.`)) { delete S.bai[d.ma]; luu(); baMe({ n: "kq" }); } }));
  $(".ten").onsubmit = (e) => { e.preventDefault(); S.ten = $("#ten").value.trim(); luu(); baMe({ n: "cd" }); $(".ten small").textContent = luuDuoc ? "Đã lưu." : "Trình duyệt không cho lưu."; };
  $("[data-v=xoa]").onclick = () => { if (confirm("Xoá tên bé và mọi kết quả trên máy này?")) { S = { ten: "", de: de.ma, bai: {} }; luu(); baMe(); } };
  if (mo?.n) { const a = $(`[data-n=${mo.n}]`); a.open = true; const b = mo.ma && $(`[data-kq="${mo.ma}"]`, a); if (b) b.open = true; }
}
// In một đề: mở hết câu của đề đó, in xong gập lại như cũ
function inDe(e) {
  const g = $$("details", e).filter((d) => !d.open); g.forEach((d) => (d.open = true)); e.classList.add("dang-in");
  addEventListener("afterprint", () => { g.forEach((d) => (d.open = false)); e.classList.remove("dang-in"); }, { once: true }); print();
}
const xin = new URLSearchParams(location.search).get("de"); // betuduy.com/?de=de-02 mở thẳng một đề
async function batDau() {
  try { await moDe(coDe(xin) ? xin : S.de); trangChu(); }
  catch { ve(`<section class="chuyen"><div class="cong"><h1>Chưa tải được</h1><p>Ba mẹ kiểm tra mạng rồi bấm thử lại nhé.</p><button class="di chu">Thử lại</button></div></section>`, "dem"); $(".di").onclick = () => location.reload(); }
}
batDau();
