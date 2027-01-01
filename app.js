import de from "./de/de-01.js";
import { vat, canh } from "./ve.js";
import { tenFile } from "./am-thanh.js";

const KHOA = "betuduy:v1", app = document.getElementById("app");
const SO_LAN_NHAY = 2, MOT_NHAY = 500; // số lần nháy và độ dài mỗi lần (ms)
const KHEN = ["Very good!", "You did it!", "Well done!", "Nice thinking!"];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const cho = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s, g = app) => g.querySelector(s), $$ = (s, g = app) => [...g.querySelectorAll(s)];

// ---- lưu trên máy của gia đình, không gửi đi đâu
let luuDuoc = true;
function doc() { // phần nào hỏng thì bỏ riêng phần đó
  let d; try { d = JSON.parse(localStorage.getItem(KHOA)); } catch {}
  const s = { ten: typeof d?.ten === "string" ? d.ten.slice(0, 20) : "", bai: {} }, tl = d?.bai?.[de.ma]?.tl;
  for (const [m, b] of Object.entries(d?.bai ?? {})) if (/^de-\d+$/.test(m) && m !== de.ma && Array.isArray(b?.tl)) s.bai[m] = b; // kết quả đề khác: giữ nguyên
  if (Array.isArray(tl)) {
    const ok = []; for (const [i, t] of tl.slice(0, de.cau.length).entries()) { if (!de.cau[i].chon[t?.chon]) break; ok.push({ chon: t.chon, dung: t.chon === de.cau[i].dung, giup: !!t.giup }); }
    s.bai[de.ma] = { tl: ok, xong: ok.length === de.cau.length ? d.bai[de.ma].xong || true : null };
  }
  return s;
}
let S = doc();
const bai = () => (S.bai[de.ma] ??= { tl: [], xong: null });
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(S)); luuDuoc = true; } catch { luuDuoc = false; } };
addEventListener("storage", (e) => { if (e.key === KHOA || e.key === null) { S = doc(); trangChu(); } }); // mở hai tab: theo tab vừa làm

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
const manhTranh = (mo) => `<div class="tranh" role="img" aria-label="Tranh đã mở ${mo} trên 4 mảnh">${[0, 1, 2, 3].map((i) => `<span class="manh ${i < mo ? "mo" : ""} ${i === mo - 1 ? "moi" : ""}" style="--bx:${(i % 2) * 100}%;--by:${Math.floor(i / 2) * 100}%;background-image:${i < mo ? `url(hinh/${de.tranh})` : "none"}"></span>`).join("")}</div>`;

// ---- trang chủ
function trangChu() {
  const b = bai(), lam = b.tl.length, dang = lam > 0 && !b.xong;
  ve(`${domDom()}<section class="chu">
    <header><b class="hieu">Bé Tư Duy</b><button class="nhe" data-v="ba-me">Ba mẹ</button></header>
    <div class="chao"><img src="hinh/dom.webp" alt="Đóm" class="bay"><div class="bong"><h1>${goi("Chào {bạn}!")}</h1><p>${goi(de.chaoVi)}</p></div></div>
    ${hanhTrinh(xongChang(lam))}
    <button class="the-de" data-v="vao"><img src="hinh/${de.tranh}" alt=""><span><small>Đề ${de.so}</small><b>${de.ten}</b><em>${de.tenVi}</em><u>${dang ? `Làm tiếp câu ${lam + 1}` : b.xong ? "Làm lại" : "Bắt đầu"} ${BT.tiep}</u></span></button>
    ${luuDuoc ? "" : `<p role="alert">Trình duyệt không cho lưu. Kết quả sẽ mất khi đóng trang; ba mẹ hãy tắt chế độ ẩn danh.</p>`}
  </section>`, "dem");
  $$("[data-v=vao]").forEach((e) => (e.onclick = () => { if (b.xong) { S.bai[de.ma] = { tl: [], xong: null }; luu(); } const n = bai().tl.length; n && !changCua(n).dau ? cauHoi(n) : vaoChang(n); }));
  $("[data-v=ba-me]").onclick = cong;
}

// ---- màn chuyển chặng
function vaoChang(i) {
  const { c } = changCua(i), ch = de.chang[c];
  ve(`${domDom()}<section class="chuyen">${manhTranh(c)}<div class="loi"><img src="hinh/${c ? "dom-vui" : "dom"}.webp" alt="Đóm" class="bay"><div class="bong"><p class="ten-chang c${c}">${HINH_CHANG[c]} Chặng ${c + 1}: ${ch.ten}</p><h1 lang="en">${ch.ke}</h1><p>${goi(ch.keVi)}</p></div></div>
    <div class="hang"><button class="nhe" data-v="nghi">${c ? "Nghỉ một chút" : "Trang chủ"}</button><button class="tron dam" data-v="nghe" aria-label="Nghe lại">${BT.loa}</button><button class="di" data-v="di" aria-label="Đi tiếp">${BT.tiep}</button></div></section>`, "dem");
  const keChuyen = () => noi(ch.ke); $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); keChuyen(); };
  keChuyen(); $("[data-v=di]").onclick = () => cauHoi(i); $("[data-v=nghi]").onclick = trangChu;
}

// ---- câu hỏi: chỉ được chọn MỘT lần
function cauHoi(i) {
  const c = de.cau[i], { c: k } = changCua(i); let khoa = false, giup = false;
  let n = 0; const tien = de.chang.map((h, j) => `<span class="c${j} ${j === k ? "day" : ""}">${HINH_CHANG[j]}${Array.from({ length: h.so }, () => { const j = n++; return `<i class="${j < i ? "qua" : j === i ? "nay" : ""}"></i>`; }).join("")}</span>`).join("");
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
    for (const [j, x] of c.chon.entries()) { const e = $(`.chon[data-j="${j}"]`); e.classList.add("dang-doc"); const ok = await doc1(x.en, cham, ma); e.classList.remove("dang-doc"); if (!ok) return; await cho(250); }
  };
  $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); docDe(false); }; $("[data-v=cham]").onclick = () => docDe(true); $("[data-v=nha]").onclick = trangChu;
  $("[data-v=giup]").onclick = () => { if (!khoa) { giup = true; nhan.textContent = c.vi + " " + c.goiYVi; noi(c.goiY); } };
  $$("[data-n]").forEach((b) => (b.onclick = () => { if (!khoa) noi(c.chon[b.dataset.n].en); }));
  $$(".chon").forEach((b) => (b.onclick = async () => {
    if (khoa) return; khoa = true;
    const j = +b.dataset.j, dung = j === c.dung;
    bai().tl[i] = { chon: j, dung, giup }; if (i === de.cau.length - 1) bai().xong = new Date().toISOString(); luu();
    im(); $(".cau").classList.add("da-chon"); $("[data-v=giup]").disabled = true; $("[data-v=nghe]").classList.remove("goi"); nhan.textContent = "";
    b.style.setProperty("--nhay", SO_LAN_NHAY); b.style.setProperty("--mot", MOT_NHAY + "ms");
    b.classList.add(dung ? "dung" : "sai"); if (dung) $(".loi-dom img").src = "hinh/dom-vui.webp";
    const giong = noi(dung ? KHEN[i % KHEN.length] : "Good try! Let's see.");
    await cho(SO_LAN_NHAY * MOT_NHAY + 100);
    if (!b.isConnected) return;
    if (!dung) $(`.chon[data-j="${c.dung}"]`).classList.add("la-day");
    $(".cau").classList.add("giai"); nhan.textContent = c.giaiVi;
    const t = $("[data-v=tiep]"); t.hidden = false; t.onclick = () => (i + 1 === de.cau.length ? ketThuc() : changCua(i + 1).dau ? vaoChang(i + 1) : cauHoi(i + 1));
    if (await giong && b.isConnected) noi(c.giai);
  }));
  docDe(false);
}

// ---- kết thúc: khen nỗ lực, có điểm dừng, không đếm lỗi trước mặt bé
function ketThuc() {
  ve(`${domDom()}<section class="chuyen xong">${manhTranh(4)}<div class="loi"><img src="hinh/dom-vui.webp" alt="Đóm" class="bay"><div class="bong"><h1>${S.ten ? esc(S.ten) + " ơi! " : ""}${de.ket.tieuDe}</h1><p>${goi(de.ket.vi)}</p><p><b>Việc nhỏ hôm nay:</b> ${de.nhiemVu.vi}</p></div></div>
    <div class="hang"><button class="nhe" data-v="ba-me">Ba mẹ xem kết quả</button><button class="tron dam" data-v="nghe" aria-label="Nghe lại">${BT.loa}</button><button class="di chu" data-v="nha">Xong rồi</button></div></section>`, "dem");
  const loiKet = () => noi([de.ket.en, de.nhiemVu.en, "See you next time!"]); $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); loiKet(); };
  loiKet(); $("[data-v=nha]").onclick = trangChu; $("[data-v=ba-me]").onclick = cong;
}

// ---- cổng và trang ba mẹ
function cong() {
  const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
  ve(`${domDom()}<section class="chuyen"><form class="cong"><h1>Dành cho ba mẹ</h1><label for="kq">${a} × ${b} = ?</label><input id="kq" inputmode="numeric" autocomplete="off"><p class="loi-nhan" aria-live="polite"></p><div class="hang"><button type="button" class="nhe">Quay lại</button><button class="di chu">Vào xem</button></div></form></section>`, "dem");
  $(".nhe").onclick = trangChu; $("#kq").focus();
  $("form").onsubmit = (e) => { e.preventDefault(); +$("#kq").value === a * b ? baMe() : ($(".loi-nhan").textContent = "Chưa đúng, ba mẹ thử lại nhé."); };
}
function baMe() {
  const tl = bai().tl, L = (j) => "ABCD"[j], x = (f) => tl.filter(Boolean).filter(f).length;
  const kq = (t) => !t ? `<span class="nhan">Chưa làm</span>` : t.dung ? `<span class="nhan tot">${t.giup ? "Đúng, có gợi ý" : "Đúng"}</span>` : `<span class="nhan can">Chọn ${L(t.chon)}</span>`;
  ve(`<section class="ba-me"><header><button class="nhe toi" data-v="nha">Trang chủ</button><button class="nhe toi" data-v="in">In trang này</button></header>
    <h1>Đáp án Đề ${de.so}: ${de.ten}</h1>
    <p>${tl.length ? `${S.ten ? esc(S.ten) : "Bé"} đã làm ${tl.length}/${de.cau.length} câu: <b>${x((t) => t.dung && !t.giup)}</b> câu tự đúng, <b>${x((t) => t.dung && t.giup)}</b> câu đúng nhờ gợi ý, <b>${x((t) => !t.dung)}</b> câu cần ôn.` : "Bé chưa làm đề này."}</p>
    <ol>${de.cau.map((c, i) => `<li><h2><span lang="en">${esc(c.en)}</span> ${kq(tl[i])}</h2><p class="dich">${c.vi}</p><p><b>Đáp án ${L(c.dung)}${c.chon[c.dung].so !== undefined ? ": " + c.chon[c.dung].so : c.chon[c.dung].en ? `: <span lang="en">${c.chon[c.dung].en}</span>` : ""}.</b> ${c.giaiVi}</p><p class="meo"><b>${c.kyNang}.</b> ${c.neuSai}</p></li>`).join("")}</ol>
    <section class="meo"><h2>Việc nhỏ hôm nay</h2><p>${de.nhiemVu.vi}</p></section>
    <section><h2>Về trang này</h2><p>Bé Tư Duy là các đề tư duy và kỹ năng sống bằng tiếng Anh cho bé 5-6 tuổi, ba mẹ nên ngồi cùng bé. Trang không có quảng cáo, không cần tài khoản, không thu thập thông tin. Tên và kết quả của bé chỉ nằm trên máy này, xoá được bằng nút bên dưới.</p></section>
    <form class="ten sang"><label for="ten">Tên của bé</label><input id="ten" maxlength="20" autocomplete="off" value="${esc(S.ten)}"><button>Lưu</button><button type="button" data-v="xoa">Xoá tên và kết quả</button><small>Tên và kết quả chỉ lưu trên máy này.</small></form></section>`, "giay");
  $("[data-v=nha]").onclick = trangChu; $("[data-v=in]").onclick = () => print();
  $(".ten").onsubmit = (e) => { e.preventDefault(); S.ten = $("#ten").value.trim(); luu(); baMe(); };
  $("[data-v=xoa]").onclick = () => { if (confirm("Xoá tên bé và mọi kết quả trên máy này?")) { S = { ten: "", bai: {} }; luu(); baMe(); } };
}
trangChu();
