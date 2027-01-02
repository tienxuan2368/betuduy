import { DANH_MUC, changCau, diemCau, diemDe } from "./danh-muc.js";
import { vat, canh, datCap, lamNoi, RONG } from "./ve.js";
import { tenFile, LOI_KET, LOI_MOI, LOI_SAU, LOI_NOT, LOI_NHO, LOI_BAT, LOI_TIEP, LOI_VE, LOI_Y, docDap } from "./am-thanh.js";
import { loiGioiThieu, gioiThieu, timHieu, chanTrang, bangDiem, TEN_CHANG, LEVEL } from "./gioi-thieu.js";

const KHOA = "betuduy:v1", app = document.getElementById("app");
// Đang mở khoá hết để ba mẹ xem và góp ý: Góc ba mẹ vào thẳng, chặng nào cũng xem trước được. Đổi thành false là khoá lại như cũ
const MO_KHOA = true;
const SO_LAN_NHAY = 2, MOT_NHAY = 500; // số lần nháy và độ dài mỗi lần (ms)
const KHEN = ["Very good!", "You did it!", "Well done!", "Nice thinking!"];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const cho = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s, g = app) => g.querySelector(s), $$ = (s, g = app) => [...g.querySelectorAll(s)];

// ---- lưu trên máy của gia đình, không gửi đi đâu
let luuDuoc = true;
let de; // đề đang mở
const BAN = Object.fromEntries(DANH_MUC.map((d) => [d.ma, d.ban ?? 1]));
const coDe = (ma) => DANH_MUC.some((d) => d.ma === ma);
// Phần thưởng do ba mẹ đặt: ds là các mục tiêu đang chờ (tối đa 6, ít ngôi sao đứng trước), da là những món đã tặng. Bản cũ chỉ có một mục tiêu, tên là dang
const mon = (q) => (typeof q?.ten === "string" && q.ten.trim() && Number.isInteger(q.can) && q.can > 0 && q.can <= 2000 ? { ten: q.ten.trim().slice(0, 40), can: q.can, luc: String(q.luc ?? "").slice(0, 24) } : null);
const TOI_DA_QUA = 6, xepQua = (ds) => ds.sort((a, b) => a.can - b.can);
// gợi ý mục tiêu cho ba mẹ chọn nhanh; sửa hay xoá thì bản của nhà mình lưu ở qua.goi, chưa đụng tới thì dùng danh sách này
const QUA = [["Đọc thêm một truyện", 40], ["Chọn món bữa tối", 80], ["Cùng ba mẹ làm bánh", 150], ["Đi công viên", 300], ["Món quà con mơ ước", 800]].map(([ten, can]) => ({ ten, can }));
const soatQua = (q) => ({ ...(Array.isArray(q?.goi) ? { goi: q.goi.map(mon).filter(Boolean).map(({ ten, can }) => ({ ten, can })).slice(0, QUA.length) } : {}), ds: xepQua([...(Array.isArray(q?.ds) ? q.ds : []), q?.dang].map(mon).filter(Boolean)).slice(0, TOI_DA_QUA), da: (Array.isArray(q?.da) ? q.da : []).map(mon).filter(Boolean) });
// Nhà có nhiều bé: S là bé đang chơi, S.khac là các bé còn lại, tất cả nằm chung một chỗ lưu nên đổi bé không bao giờ mất bài. stt là số chỗ, quyết định hình đại diện để bé chưa biết chữ cũng nhận ra mình
const TOI_DA_BE = 4, HINH_BE = ["rabbit", "panda", "cat", "duck"]; // hình sẵn cho bé chưa tự chọn
// Con vật bé chọn làm biểu tượng của mình, mỗi con chỉ một bé trong nhà dùng
const CON = { rabbit: "Thỏ", panda: "Gấu trúc", cat: "Mèo", duck: "Vịt", dog: "Chó", bear: "Gấu", fox: "Cáo", lion: "Sư tử", elephant: "Voi", penguin: "Chim cánh cụt", giraffe: "Hươu cao cổ", turtle: "Rùa" };
function soatBe(d, ban) { // phần nào hỏng thì bỏ riêng phần đó
  const s = { ten: typeof d?.ten === "string" ? d.ten.slice(0, 20) : "", de: coDe(d?.de) ? d.de : DANH_MUC[0].ma, bai: {}, qua: soatQua(d?.qua), nhac: d?.nhac !== false, stt: HINH_BE[d?.stt] ? d.stt : 0, con: Object.hasOwn(CON, d?.con ?? "") ? d.con : "" };
  for (const [m, b] of Object.entries(d?.bai ?? {})) if (/^de-\d+$/.test(m) && Array.isArray(b?.tl)) s.bai[m] = (ban?.[m] ?? 1) === BAN[m] || !BAN[m] ? b : { tl: [], xong: null, lan: (Array.isArray(b.lan) ? b.lan : []).map((l) => ({ ...l, kq: "" })) }; // đề đã đổi câu: giữ sao các lần cũ, bỏ phần từng câu
  return s;
}
function doc() {
  let d; try { d = JSON.parse(localStorage.getItem(KHOA)); } catch {}
  const s = soatBe(d, d?.ban), co = new Set([s.stt]);
  s.khac = (Array.isArray(d?.khac) ? d.khac : []).filter((x) => x && typeof x === "object").slice(0, TOI_DA_BE - 1).map((x) => { const b = soatBe(x, d.ban); if (co.has(b.stt)) b.stt = HINH_BE.findIndex((_, i) => !co.has(i)); co.add(b.stt); return b; });
  return s;
}
let S = doc();
const cacBe = () => [S, ...S.khac].sort((a, b) => a.stt - b.stt), tenBe = (b) => b.ten || `Bé ${b.stt + 1}`, conBe = (b) => b.con || HINH_BE[b.stt], hinhBe = (b) => `<img src="hinh/nho/${conBe(b)}.webp" alt="">`;
const conTrong = () => Object.keys(CON).find((c) => !cacBe().some((b) => conBe(b) === c));
const luoiCon = (b, dang) => `<div class="luoi-con" role="group" aria-label="Chọn con vật yêu thích">${Object.entries(CON).map(([c, ten]) => { const co = cacBe().find((x) => x !== b && conBe(x) === c); return `<button type="button" data-con="${c}" aria-pressed="${c === dang}" aria-label="${ten}${co ? `, ${esc(tenBe(co))} đã chọn` : ""}"${co ? " disabled" : ""}><img src="hinh/nho/${c}.webp" alt=""></button>`; }).join("")}</div>`;
async function doiBe(stt) { // bé khác vào chơi
  const moi = S.khac.find((b) => b.stt === stt); if (!moi) return;
  const { khac, ...cu } = S; S = { ...moi, nhac: cu.nhac, khac: [...khac.filter((b) => b !== moi), cu] }; luu();
  try { await moDe(S.de); } catch { S.de = de.ma; } // mất mạng, chưa tải được đề của bé đó thì giữ đề đang mở
}
const dayBe = (loi) => (S.khac.length ? `<div class="day-be" role="group" aria-label="${loi}"><b>${loi}</b>${cacBe().map((b) => `<button type="button" data-be="${b.stt}" aria-pressed="${b === S}">${hinhBe(b)}<span>${esc(tenBe(b))}</span></button>`).join("")}</div>` : "");
const motBe = () => (!S.khac.length && S.ten ? `<div class="day-be"><button type="button" data-v="doi-con" aria-label="${esc(S.ten)}, đổi con vật">${hinhBe(S)}<span>${esc(S.ten)}</span></button></div>` : "");
const ganBe = (xong) => $$("[data-be]").forEach((b) => (b.onclick = async () => { if (+b.dataset.be !== S.stt) await doiBe(+b.dataset.be); xong(); }));
// Bé bấm Để sau thì câu đó lưu là null, hết lượt đầu mới quay lại làm nốt
const daLam = (tl) => (tl ?? []).filter(Boolean).length, deSau = (tl) => (tl ?? []).flatMap((t, i) => (t === null ? [i] : [])), toiCau = (tl, so) => ((tl ?? []).length < so ? (tl ?? []).length : deSau(tl)[0] ?? so);
const soatTl = (m, tl) => { const ok = []; for (const [i, t] of (tl ?? []).slice(0, m.cau.length).entries()) { if (t === null) { ok.push(null); continue; } if (!m.cau[i].chon[t?.chon]) break; ok.push({ chon: t.chon, dung: t.chon === m.cau[i].dung, giup: !!t.giup, ...(t.voi === true ? { voi: true } : {}), ...(t.lai === "1" || t.lai === "g" ? { lai: t.lai } : {}) }); } return ok; };
async function moDe(ma) { thu = sua = null; // tải đề rồi soát lại kết quả đã lưu theo đúng đề đó
  de = (await import(`./de/${ma}.js`)).default; S.de = ma; datCap(de.cap);
  const b = S.bai[ma], ok = soatTl(de, b?.tl);
  if (b) S.bai[ma] = { tl: ok, xong: daLam(ok) === de.cau.length ? b.xong || true : null, lan: cacLan(b.lan), ...(typeof b.luc === "string" ? { luc: b.luc.slice(0, 24) } : {}) };
  if (S.bai[ma]?.xong && !S.bai[ma].lan.length) ghiLan();
}
// Mỗi lần làm xong một đề ghi một dòng. Lần 1 cho ba mẹ biết bé tự làm được tới đâu, các lần sau để thấy bé tiến bộ và gom thêm sao
const SO_LAN_GIU = 30;
// Chọn vội: chọn sai mà cô chưa đọc xong câu hỏi lần đầu. Chọn đúng nhanh thì không tính, vì có thể bé biết rồi. Chỉ ba mẹ thấy, trong Nhật ký học
const soVoi = (tl) => (tl ?? []).filter((t) => t?.voi && !t.dung).length, VOI_NHAC = 3;
const cacLan = (ds, so = de.cau.length) => (Array.isArray(ds) ? ds : []).filter((d) => [d?.n, d?.dung, d?.giup].every((x) => Number.isInteger(x) && x >= 0) && d.dung + d.giup <= so).map((d) => ({ n: d.n, dung: d.dung, giup: d.giup, luc: String(d.luc ?? "").slice(0, 24), kq: /^[01g]{1,40}$/.test(d.kq) ? d.kq : "", chon: /^[0-3]{1,40}$/.test(d.chon) ? d.chon : "", voi: Number.isInteger(d.voi) && d.voi > 0 && d.voi <= so ? d.voi : 0, ...(Number.isInteger(d.diem) && d.diem >= 0 ? { diem: d.diem } : {}), ...(Number.isInteger(d.sua) && d.sua > 0 && d.sua <= so ? { sua: d.sua } : {}) }));
let dongMoi = 1; // lần ghi vừa rồi thêm mấy dòng, để màn kết tính đúng số sao vừa được
function ghiLan() {
  if (thu) return;
  const b = bai(), co = b.tl.filter((t) => t.lai).length; themDong({ dung: b.tl.filter((t) => t.dung && !t.giup).length, giup: b.tl.filter((t) => t.dung && t.giup).length, luc: typeof b.xong === "string" ? b.xong : "", kq: b.tl.map((t) => (!t.dung ? "0" : t.giup ? "g" : "1")).join(""), chon: b.tl.map((t) => t.chon).join(""), diem: diemTl(de.cap, b.tl), ...(soVoi(b.tl) ? { voi: soVoi(b.tl) } : {}) }); dongMoi = 1;
  if (!co) return; // giữa đề bé đã bấm vào một chặng để sửa câu sai: dòng trên giữ đúng lần chọn đầu, phần sửa ghi thành một dòng riêng
  b.tl = b.tl.map((t, i) => (t.lai ? { chon: de.cau[i].dung, dung: true, giup: t.lai === "g" } : t)); ghiSua(co); dongMoi = 2;
}
// Một dòng cho lượt chỉ làm lại câu sai: gộp với những câu đã đúng từ trước. kqSua: câu nào vừa làm lại thì kết quả mới
function ghiSua(so, kqSua = {}, chonSua = {}, thay = false) {
  const b = bai(), n = de.cau.length, lan = cacLan(b.lan).filter((l) => l.kq.length === n), cu = lan.at(-1), dd = daDung(n, cacLan(b.lan), b.tl);
  const kq = dd.map((x, i) => kqSua[i] ?? (!x ? "0" : cu && cu.kq[i] !== "0" ? cu.kq[i] : b.tl[i]?.dung ? (b.tl[i].giup ? "g" : "1") : lan.findLast((l) => l.kq[i] !== "0")?.kq[i] ?? "1")).join("");
  const chon = Array.from({ length: n }, (_, i) => chonSua[i] ?? (kq[i] !== "0" ? de.cau[i].tuDo ? b.tl[i]?.chon ?? cu?.chon[i] ?? 0 : de.cau[i].dung : b.tl[i]?.chon ?? cu?.chon[i] ?? (de.cau[i].dung ? 0 : 1))).join("");
  if (thay) b.lan.pop();
  themDong({ dung: [...kq].filter((k) => k === "1").length, giup: [...kq].filter((k) => k === "g").length, luc: new Date().toISOString(), kq, chon, diem: [...kq].reduce((a, k, i) => a + (k === "0" ? 0 : diemCau(de.cap, i)), 0), sua: so }); dongMoi = 1;
}
function themDong(dong) {
  const b = bai(); b.lan ??= [];
  if (b.lan.length >= SO_LAN_GIU) { // luôn giữ lần 1; bỏ lần cũ nhất mà bỏ đi không làm mất sao câu nào
    const d = DANH_MUC.find((x) => x.ma === de.ma), co = diemGom(d, b.lan), k = b.lan.findIndex((_, i) => i > 0 && diemGom(d, b.lan.filter((_, j) => j !== i)) === co);
    b.lan.splice(k > 0 ? k : 1, 1);
  }
  b.lan.push({ n: (b.lan.at(-1)?.n ?? 0) + 1, ...dong });
}
const ngay = (luc) => { const d = new Date(luc); return luc && !isNaN(d) ? d.toLocaleDateString("vi-VN") : ""; };
const soCau = (ma) => DANH_MUC.find((d) => d.ma === ma).soCau;
const xongDe = (ma) => !!S.bai[ma]?.xong || cacLan(S.bai[ma]?.lan, soCau(ma)).length > 0; // đang làm lại vẫn giữ sao
// Sao mỗi câu theo Level và chặng (danh-muc.js). Mỗi câu chỉ được sao một lần: làm lại mà đúng câu từng sai thì cộng sao câu đó, câu đã có sao thì không cộng nữa (người dùng chốt 01/01/2027). Tặng quà rồi thì trừ số sao của món đó
const DAU_CO = `<svg class="dau-co" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const diemTl = (cap, tl) => tl.reduce((a, t, i) => a + (t?.dung ? diemCau(cap, i) : 0), 0);
const diemLan = (d, l) => (l.kq.length === d.soCau ? [...l.kq].reduce((a, k, i) => a + (k === "0" ? 0 : diemCau(d.cap, i)), 0) : Math.min(diemDe(d.cap), l.diem ?? Math.round(((l.dung + l.giup) / d.soCau) * diemDe(d.cap)))); // lần làm từ trước khi có sao: tính theo tỉ lệ câu đúng
const daDung = (so, lan, tl = []) => { const ro = lan.filter((l) => l.kq.length === so), het = lan.some((l) => l.kq.length !== so && l.dung + l.giup === so); return Array.from({ length: so }, (_, i) => het || !!tl[i]?.dung || !!tl[i]?.lai || ro.some((l) => l.kq[i] !== "0")); }; // câu nào bé đã từng làm đúng, gộp mọi lần
const diemGom = (d, lan, tl = []) => { // gộp theo từng câu qua mọi lần; lần cũ không còn ghi từng câu thì lấy số sao của lần đó
  const s = daDung(d.soCau, lan, tl).reduce((a, x, i) => a + (x ? diemCau(d.cap, i) : 0), 0);
  return Math.max(s, ...lan.filter((l) => l.kq.length !== d.soCau).map((l) => diemLan(d, l)));
};
const diemBai = (d) => diemGom(d, cacLan(S.bai[d.ma]?.lan, d.soCau), S.bai[d.ma]?.tl ?? []);
const soDiem = () => Math.max(0, DANH_MUC.reduce((a, d) => a + diemBai(d), 0) - S.qua.da.reduce((a, q) => a + q.can, 0));
const quaGan = () => S.qua.ds.filter((q) => q.can <= soDiem()).at(-1) ?? S.qua.ds[0]; // mục tiêu cho bé thấy: món lớn nhất đã đủ ngôi sao, chưa đủ món nào thì món gần nhất
// Bấm vào một chặng còn che thì chỉ làm lại những câu chưa từng đúng của chặng đó (người dùng chốt 02/01/2027). sua = { c: chặng, ds: các câu, so: đã làm lại mấy câu, kq, chon, ghi: đã có dòng kết quả chưa }
let sua = null;
const dauChang = (c) => de.chang.slice(0, c).reduce((a, x) => a + x.so, 0);
const cauSai = (c) => { const b = S.bai[de.ma]; if (!b) return []; const dau = dauChang(c), so = de.chang[c].so, lan = cacLan(b.lan); if (!lan.length && (b.tl?.length ?? 0) < dau + so) return []; return daDung(de.cau.length, lan, b.tl ?? []).flatMap((x, i) => (!x && i >= dau && i < dau + so ? [i] : [])); }; // chưa làm hết chặng lần nào thì chưa có gì để sửa
let thu = null; // xem trước một chặng: câu trả lời chỉ giữ tạm, không tính vào kết quả của bé
const daHoc = () => Object.values(S.bai).some((b) => daLam(b.tl) || b.lan?.length); // bé đang chơi đã từng trả lời câu nào chưa
const bai = () => thu ?? (S.bai[de.ma] ??= { tl: [], xong: null });
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify({ ...S, ban: BAN })); luuDuoc = true; } catch { luuDuoc = false; } };
addEventListener("storage", (e) => { if (e.key === KHOA || e.key === null) { S = doc(); moDe(S.de).then(trangChu, () => {}); } }); // mở hai tab: theo tab vừa làm

// ---- âm thanh: mỗi lần chỉ một giọng, lượt mới huỷ hẳn lượt cũ
const loa = new Audio(); let luot = 0, huy = null, dangNoi = 0, daKeu = false; loa.onplaying = () => { daKeu = true; }; for (const s of ["play", "pause", "ended", "error"]) loa.addEventListener(s, () => document.body.classList.toggle("dang-noi", s === "play")); // daKeu: iPad chỉ cho phát lần đầu ngay trong cú chạm của bé, nên lần đầu phát thẳng, không đợi
// Tiếng tải sẵn vào bộ nhớ: lời khen và câu đọc kế tiếp kêu ngay, không phải đợi mạng đúng lúc sang câu (đo 02/01/2027: mạng trễ bao nhiêu thì bé chờ gấp đôi bấy nhiêu). Kiểm bằng do-khung.mjs
// Máy chủ thỉnh thoảng đứng vài giây: 1,5 giây chưa xong thì hỏi thêm một lượt, lấy lượt nào về trước
const khoTieng = new Map(), layTieng = (f) => fetch(f).then((r) => (r.ok ? r.blob() : Promise.reject()));
const sanTieng = (ds) => { for (const t of ds) { const f = "am-thanh/" + tenFile(t); if (khoTieng.has(f)) continue; const k = { url: "" }; khoTieng.set(f, k); let roi = false;
  k.xong = Promise.any([layTieng(f).finally(() => (roi = true)), cho(1500).then(() => (roi ? Promise.reject() : layTieng(f)))]).then((b) => { k.url = URL.createObjectURL(b); }, () => { khoTieng.delete(f); }); }
  for (const [f, k] of khoTieng) { if (khoTieng.size <= 80) break; if (k.url) { if (loa.src !== k.url) URL.revokeObjectURL(k.url); khoTieng.delete(f); } } }; // giữ 80 tiếng gần nhất
// Loa máy tính, loa bluetooth hay tự ngủ giữa hai câu rồi mất gần nửa giây mới kêu lại, làm mất chữ đầu.
// Vì vậy lúc bé làm đề luôn phát nền một âm 20 Hz rất nhỏ, tai người không nghe được (bản cũ là tiếng xì nên mở loa to nghe thành "xòe xòe", người dùng báo 02/01/2027), để loa không ngủ; trước mỗi lượt đọc còn có một đoạn đệm ngắn
const MO_LOA = "mo-loa.mp3", nen = new Audio(MO_LOA); nen.loop = true;
// iPad, điện thoại không cho web chỉnh nhỏ tiếng nên tiếng nền lặp lại nghe thành "xòe xòe" theo nhịp (người dùng báo 01/01/2027): máy cảm ứng thì bỏ hẳn tiếng nền và đoạn đệm
const CAM_UNG = matchMedia("(pointer: coarse)").matches || (navigator.maxTouchPoints > 1 && /Mac|iPad|iPhone|Android/.test(navigator.userAgent));
document.addEventListener("visibilitychange", () => { if (document.hidden) nen.pause(); });
function im() { luot++; huy?.(); dangNoi = 0; loa.pause(); $$(".dang-doc").forEach((e) => e.classList.remove("dang-doc")); }
const doc1 = (t, cham, ma) => phat("am-thanh/" + tenFile(t), cham, ma);
async function phat(file, cham, ma) {
  const san = khoTieng.get(file); if (san && !san.url && daKeu) await Promise.race([san.xong, cho(2500)]); // đang tải dở thì đợi nốt, không tải lại từ đầu
  return new Promise((xong) => {
    if (ma !== luot) return xong(false);
    let roi = false; const het = (ok) => { if (roi) return; roi = true; huy = null; xong(ok && ma === luot); };
    huy = () => het(false); loa.onended = () => het(true);
    loa.onerror = () => { if (loa.src.startsWith("blob:")) { khoTieng.delete(file); loa.onerror = () => het(true); loa.src = file; loa.play().catch(() => {}); } else het(true); }; // máy không phát được tiếng trong bộ nhớ thì phát thẳng từ mạng
    loa.dataset.ten = file; loa.src = san?.url || file;
    loa.preservesPitch = true; loa.defaultPlaybackRate = loa.playbackRate = cham ? 0.75 : 1;
    loa.play().catch((e) => { if (roi || e.name === "AbortError" || (e.name === "NotSupportedError" && loa.src.startsWith("blob:"))) return; if (e.name === "NotAllowedError") { const n = $(".cau .loi-nhan"); if (n && !n.textContent) n.textContent = "Chạm vào loa để nghe."; $("[data-v=nghe]")?.classList.add("goi"); het(false); } else het(true); });
  });
}
// Chờ cô nói xong: loa im nửa giây thì sang câu (bé bấm nghe lại thì chờ tiếp). Tiếng chưa tải kịp thì chỉ đợi 1,2 giây rồi bỏ qua, không bắt bé đứng chờ. Nhiều nhất 20 giây
const loaNghi = async () => { for (let k = 0, lang = 0; k < 200 && lang < (dangNoi ? 12 : 5); k++) { await cho(100); lang = loa.paused || loa.ended || loa.readyState < 3 ? lang + 1 : 0; } };
async function noi(ds, cham = false) {
  im(); const ma = luot; ds = [].concat(ds); dangNoi = ma; sanTieng(ds); // tải sẵn câu đọc trong lúc phát đoạn đệm
  if (!CAM_UNG) { nen.play().catch(() => {}); if (!(await phat(MO_LOA, false, ma))) return false; }
  for (const t of ds) { if (!(await doc1(t, cham, ma))) return false; await cho(200); if (ma !== luot) return false; }
  dangNoi = 0; return true;
}

// ---- biểu tượng
const I = (d, t = "") => `<svg class="bt" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>${t}`;
const BT = {
  loa: I('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  rua: '<img class="bt rua" src="hinh/nho/turtle.webp" alt="">',
  den: I('<path d="M12 3a6.500 6.500 0 0 0-3.800 11.800V17h7.600v-2.200A6.500 6.500 0 0 0 12 3z" fill="currentColor"/><path d="M9.500 20h5" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'),
  tiep: I('<path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>'),
  lui: I('<path d="M20 12H6M12 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>'),
  sau: I('<path d="M4 14a7.500 7.500 0 0 1 14-2.500M19 5.500v6.500h-6.500" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="18.500" r="2" fill="currentColor"/>'),
  but: I('<path d="M4 20l1.200-4.600L16 4.600a2 2 0 0 1 2.800 0l.6.6a2 2 0 0 1 0 2.800L8.600 18.800zM14 6.600l3.400 3.400" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>'),
  chon: I('<path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>'),
  tranh: I('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" fill="currentColor"/>'),
  hoi: I('<path d="M8 8.500a4 4 0 1 1 5.500 3.700c-1 .5-1.500 1.100-1.500 2.300" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="19" r="1.900" fill="currentColor"/>'),
  bame: I('<circle cx="8.500" cy="7" r="3.500" fill="currentColor"/><circle cx="17" cy="10.500" r="2.500" fill="currentColor"/><path d="M2 20c0-5 2.500-8 6.500-8s6.500 3 6.500 8zM16 20c0-2.500-.4-4-1-5.500 3.500-1.500 7 .8 7 5.500z" fill="currentColor"/>'),
  nhac: I('<path d="M9 18V6l11-2.500V15" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/><circle cx="6.500" cy="18" r="3" fill="currentColor"/><circle cx="17.500" cy="15.500" r="3" fill="currentColor"/>'),
  tim: I('<path d="M12 21C5 15.500 2.500 12 2.500 8.300A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9.500 1.800C21.500 12 19 15.500 12 21z" fill="currentColor"/>'),
  qua: I('<path d="M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM3 7h18v3H3zM12 7C9 7 6.500 6 6.500 4.300S9.500 2 12 7c2.500-5 5.500-4.400 5.500-2.700S15 7 12 7z" fill="currentColor"/><path d="M12 7v14" stroke="#fff" stroke-width="1.800"/>'),
  sao: I('<path d="M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.800-6-3.400L6 21l1.300-6.800-5-4.700 6.800-.8z" fill="currentColor"/>'),
  nha: I('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="currentColor"/>'),
  lai: I('<path d="M19 12a7 7 0 1 1-2.200-5.100" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/><path d="M20.500 2.500v6.700h-6.700z" fill="currentColor"/>'),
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
const hanhTrinh = (k) => `<ol class="hanh-trinh">${de.chang.map((c, j) => { const lai = j !== k && cauSai(j).length; return `<li class="c${j} ${lai ? "qua lai" : j < k ? "qua" : j === k ? "nay" : ""}"><button ${j === k ? "data-v=vao" : lai ? `data-sua="${j}"` : MO_KHOA ? `data-chang="${j}"` : "disabled"} aria-label="Chặng ${j + 1}: ${c.ten}${lai ? `, làm lại ${lai} câu chưa đúng` : j < k ? ", đã xong" : ""}">${HINH_CHANG[j]}${lai ? `<i class="dau-lai">${BT.lai}</i>` : ""}</button><b>${c.ten}</b>${lai ? `<small>Làm lại ${lai} câu</small>` : ""}</li>`; }).join("")}</ol>`;
const domDom = () => `<div class="dom-dom" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="--x:${(i * 37 + 9) % 97}%;--y:${(i * 53 + 7) % 88}%;--t:${3 + (i % 4)}s;--d:-${i * .7}s"></i>`).join("")}</div>`;
// ---- nút quay lại của trình duyệt, điện thoại: mỗi màn là một mốc, bấm lui thì về đúng màn trước chứ không thoát web
let mocDau = true; history.scrollRestoration = "manual";
const moc = (m, them = {}) => { const k = mocDau || history.state?.m === m || (m === "ba-me" && history.state?.m === "cong"); mocDau = false; history[k ? "replaceState" : "pushState"]({ m, ...them }, ""); };
addEventListener("popstate", (e) => {
  const { m, cap, mo, ma, cs, thu: xem } = e.state ?? {};
  if ($(".cua-so") && !cs) return $(".cua-so").remove(); // bấm lui khi cửa sổ đang mở: chỉ đóng cửa sổ
  if (m === "kho") return chonDe(cap, !!cs);
  if (m === "cong" || m === "ba-me") { history.replaceState({ m: "cong", mo }, ""); return cong(mo); } // rời Góc ba mẹ rồi quay lại thì phải giải toán lại
  if (m === "choi" && coDe(ma) && !xem) return moDe(ma).then(() => (bai().xong ? ketThuc() : vaoDe()), trangChu);
  history.replaceState({ m: "nha" }, ""); trangChu();
});
// ---- nhạc trang chủ: tự soạn (tools/soan-nhac.py), nhỏ nhẹ, chỉ ở Trang chủ và Chọn cấp độ. Vào làm đề hay Góc ba mẹ thì tắt để không lấn giọng cô
// Nhạc to dần, nhỏ dần cho êm. Đổi qua lại giữa hai trang đó thì nhạc chạy liền, không dừng. Máy tính: che cửa sổ hay Alt+Tab thì nhạc vẫn phát (người dùng chốt 01/01/2027). Điện thoại, máy tính bảng: tắt màn hình hoặc thoát ra thì dừng
// Cả bài được giải nén sẵn vào bộ nhớ và phát qua Web Audio với bộ đệm dài, nên máy bận mở chương trình khác nhạc vẫn đều; không đọc mạng giữa chừng. iPad cũng nhỏ dần được
let choNhac = false, chay = false, ac = null, am = null, nguon = null, bai1 = null, dangNap = false, henTat = 0, henMoi = 0, henXem = 0;
const anDi = () => document.hidden && matchMedia("(pointer: coarse)").matches, muonNhac = () => choNhac && S.nhac && !anDi();
const nutNhac = (cho) => $(".nut-nhac")?.classList.toggle("cho", cho); // trình duyệt chưa cho phát thì nút nhấp nháy mời chạm
const toNhac = (v, giay) => { const t = ac.currentTime, g = am.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + giay); };
const napNhac = async () => { // chỉ tải khi trình duyệt đã cho phát
  if (dangNap) return; dangNap = true;
  try { if (!bai1) { const r = await fetch("nhac-nen.mp3"); if (!r.ok) throw new Error(r.status); bai1 = await ac.decodeAudioData(await r.arrayBuffer()); } nguon = ac.createBufferSource(); nguon.buffer = bai1; nguon.loop = true; nguon.connect(am); nguon.start(); } catch { nutNhac(true); }
  dangNap = false; if (nguon) batNhac();
};
const boNhac = () => { ac?.close().catch(() => {}); ac = am = nguon = null; chay = false; };
function batNhac() {
  if (!muonNhac()) { if (!ac) return; clearTimeout(henTat); if (chay) toNhac(0, .35); chay = false; henTat = setTimeout(() => { if (!chay) ac?.suspend(); }, anDi() ? 0 : 450); return; }
  clearTimeout(henTat);
  if (!ac) { ac = new AudioContext({ latencyHint: .2 }); am = ac.createGain(); am.gain.value = 0; am.connect(ac.destination); ac.onstatechange = () => { if (ac?.state === "running") batNhac(); }; }
  if (ac.state !== "running") { ac.resume().catch(() => {}); clearTimeout(henMoi); henMoi = setTimeout(() => nutNhac(muonNhac() && ac?.state !== "running"), 400); return; }
  nutNhac(false); if (!nguon) return void napNhac();
  if (!chay) { chay = true; toNhac(.9, .9); }
  const luc = ac.currentTime, may = ac; clearTimeout(henXem); henXem = setTimeout(() => { if (chay && ac === may && ac.state === "running" && ac.currentTime === luc) { boNhac(); batNhac(); } }, 1500); // đồng hồ đứng im là bộ phát bị kẹt (đổi loa, máy ngủ dậy): dựng lại
}
for (const s of ["pointerdown", "pointerup", "keydown", "click"]) document.addEventListener(s, (e) => { if (s === "click" || !e.target.closest?.(".nut-nhac")) batNhac(); });
document.addEventListener("visibilitychange", batNhac);
addEventListener("pagehide", () => { chay = false; ac?.suspend(); }); addEventListener("pageshow", (e) => { if (e.persisted) batNhac(); });
// Sang trang khác: trang cũ mất hẳn đã, rồi trang mới mới hiện dần cùng lúc cả chữ lẫn hình. Nếu hiện ngay thì iPad, điện thoại vẽ chữ trước, hình sau, nhìn như hai trang đè lên nhau. Vẽ lại trong cùng một trang (đổi thẻ, lưu tên) thì hiện ngay
let trangCu = null, lanVe = 0;
const ve = (html, lop) => {
  im(); choNhac = false; setTimeout(batNhac); const m = history.state?.m, khac = m !== trangCu || m === "choi", lan = ++lanVe; trangCu = m;
  app.className = lop; if (khac) app.classList.add("doi"); app.innerHTML = html; scrollTo(0, 0); if (!khac) return;
  const hien = () => { if (lan !== lanVe || !app.classList.contains("doi")) return; app.classList.replace("doi", "hien"); setTimeout(() => { if (lan === lanVe) app.classList.remove("hien"); }, 300); };
  setTimeout(hien, 250); // mạng chậm, hình chưa về thì cũng không để bé chờ
  requestAnimationFrame(() => requestAnimationFrame(() => Promise.allSettled($$("#app img").filter((h) => { const r = h.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; }).map((h) => h.decode())).then(hien)));
};
// Mạng chập chờn làm hụt một hình thì tự tải lại, tối đa 3 lượt, để bé không gặp câu trống tranh
addEventListener("error", (e) => {
  const h = e.target, vien = h instanceof SVGImageElement, ten = vien ? "href" : "src"; if (!vien && !(h instanceof HTMLImageElement)) return;
  const f = (h.getAttribute(ten) ?? "").split("?")[0], n = +(h.dataset.lai ?? 0); if (!f.startsWith("hinh/") || n >= 3) return;
  h.dataset.lai = n + 1; setTimeout(() => { if (h.isConnected) h.setAttribute(ten, `${f}?lai=${n + 1}`); }, 300 * 3 ** n);
}, true);
// Lúc máy rảnh thì tải sẵn hình của trang Chọn cấp độ và tranh bìa các đề của Level bé đang học, bấm vào là có ngay
const hinhSan = new Map(), sanHinh = (ds) => (window.requestIdleCallback ?? ((f) => setTimeout(f, 800)))(() => { for (const f of ds) if (!hinhSan.has(f)) { const h = new Image(); h.src = f; hinhSan.set(f, h); h.onerror = () => hinhSan.delete(f); } });

const changCua = (i) => { let n = 0; for (let c = 0; c < de.chang.length; c++) { if (i < n + de.chang[c].so) return { c, dau: i === n, trong: i - n }; n += de.chang[c].so; } };
// mảnh chưa mở vẫn thấy tranh mờ và biểu tượng chặng, để không giống bị thiếu hình
// một góc tranh chỉ mở khi mọi câu của chặng đó đều đúng; còn câu sai hay câu để sau thì vẫn che, làm lại đúng thì mở, đã mở thì giữ (người dùng chốt 01/01/2027)
const manhMo = (so, lan, tl) => { const dd = daDung(so, lan, tl); return [0, 1, 2, 3].map((c) => dd.every((x, i) => changCau(i, so) !== c || x)); };
const manhBai = (d) => manhMo(d.soCau, cacLan(S.bai[d.ma]?.lan, d.soCau), S.bai[d.ma]?.tl ?? []);
const manhTranh = (moi, bam = false, mo = manhMo(de.cau.length, cacLan(bai().lan), bai().tl)) => `<div class="tranh" role="${bam ? "group" : "img"}" aria-label="Tranh đã mở ${mo.filter(Boolean).length} trên 4 mảnh">${[0, 1, 2, 3].map((i) => { const lai = bam && !thu && !mo[i] ? cauSai(i).length : 0; return lai ? `<button class="manh c${i} lai" data-sua="${i}" aria-label="Chặng ${i + 1}: ${de.chang[i].ten}, làm lại ${lai} câu chưa đúng" style="--bx:${(i % 2) * 100}%;--by:${Math.floor(i / 2) * 100}%"><img src="hinh/${de.tranh}" alt="">${HINH_CHANG[i]}<i class="dau-lai">${BT.lai}${lai}</i></button>` : `<span class="manh c${i} ${mo[i] ? "mo" : ""} ${mo[i] && i === moi - 1 ? "moi" : ""}" style="--bx:${(i % 2) * 100}%;--by:${Math.floor(i / 2) * 100}%"><img src="hinh/${de.tranh}" alt="">${mo[i] ? "" : HINH_CHANG[i]}</span>`; }).join("")}${mo.every(Boolean) ? `<img class="ca-tranh" src="hinh/${de.tranh}" alt="">` : ""}</div>`;
// Hình và tiếng của một câu, tải sẵn từ câu trước đó: giữ trong máy và giải nén luôn để sang câu là hiện ngay
const hinhCau = new Map(), tiengCau = (c) => [c.en, ...c.chon.map((x) => docDap(c, x)).filter(Boolean), ...(c.tuDo ? [LOI_Y, ...c.chon.map((x) => x.ket.en)] : [])];
const taiTruoc = (i) => { const c = de.cau[i]; if (!c) return; sanTieng(tiengCau(c));
  for (const f of ((c.hinh ? canh(...c.hinh) : "") + c.chon.map((x) => (x.ve ? vat(...x.ve) : x.anh ? `"hinh/${x.anh}"` : "")).join("")).match(/hinh\/[\w/-]+\.webp/g) ?? []) if (!hinhCau.has(f)) { const h = new Image(); h.src = f; hinhCau.set(f, h); h.decode().catch(() => hinhCau.delete(f)); }
  for (const f of hinhCau.keys()) { if (hinhCau.size <= 60) break; hinhCau.delete(f); } };
const taiCauDau = () => setTimeout(() => { if (!de || !$("[data-v=vao]")) return; const tl = S.bai[de.ma]?.tl ?? []; taiTruoc(tl.length < de.cau.length ? tl.length : deSau(tl)[0] ?? 0); }, 300);
// Máy chủ thỉnh thoảng đứng vài giây: hình của câu đang hiện mà 2,5 giây chưa về thì xin thêm một lượt, lượt nào về trước thì dùng lượt đó
const doiHinh = () => { const g = $(".cau"); setTimeout(() => { if (!g?.isConnected) return; const ds = [...g.querySelectorAll("svg image")];
  for (const f of new Set(ds.map((v) => v.getAttribute("href")))) { if (!hinhCau.has(f) || hinhCau.get(f).complete) continue; const h = new Image(), l = f + "?lai=cham"; h.onload = () => { if (!hinhCau.get(f)?.complete) for (const v of ds) if (v.isConnected && v.getAttribute("href") === f) v.setAttribute("href", l); }; h.src = l; } }, 2500); };
// Vào thẳng câu chưa đúng đầu tiên của chặng. Không có màn chào, không phải bấm START nữa
function suaChang(c) { thu = null; const ds = cauSai(c); if (!ds.length) return; nhay = null; sua = { c, ds, so: 0, kq: {}, chon: {}, ghi: false }; sanTieng(LOI_KHEN); ds.slice(0, 2).forEach(taiTruoc); cauHoi(ds[0]); }
const ganSua = () => $$("[data-sua]").forEach((e) => (e.onclick = () => suaChang(+e.dataset.sua)));
// Ghi câu vừa làm lại: đề đã xong hay đang chơi lại mà chưa tới câu đó thì thành một dòng kết quả mới; đang làm dở lần đầu thì đánh dấu đã sửa, giữ nguyên lần chọn đầu cho ba mẹ xem
function ghiCauSua(i, chon, dung, giup) {
  const b = bai(), cu = b.tl[i]; sua.so++;
  if (!b.xong && cu === null) { b.tl[i] = { chon, dung, giup }; return; }
  if (!b.xong && cu) { if (dung) cu.lai = giup ? "g" : "1"; return; }
  sua.kq[i] = !dung ? "0" : giup ? "g" : "1"; sua.chon[i] = chon; if (b.xong) b.tl[i] = { chon, dung, giup };
  ghiSua(sua.so, sua.kq, sua.chon, sua.ghi); sua.ghi = true;
}
const LOI_KHEN = [...KHEN, "Good try! Keep going!", LOI_SAU];

// ---- khung chung của trang chủ, Chọn cấp độ và Góc ba mẹ: menu, nội dung, chân trang. Lúc bé làm đề thì không có khung để bé khỏi chạm nhầm
const MUC = [["nha", "Trang chủ", BT.nha], ["kho", "Chọn cấp độ", BT.tranh], ["cach", "Cách chơi", BT.hoi], ["ba-me", "Góc ba mẹ", BT.bame]];
const cuon = (id, ngay) => { const e = document.getElementById(id); if (!e) return; if (e.tagName === "DETAILS") e.open = true; e.scrollIntoView({ behavior: ngay || matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); };
const DI = {
  nha: () => trangChu(), kho: () => chonDe(), "ba-me": () => cong(), kq: () => cong({ n: "kq" }), da: () => cong({ n: "da" }), qua: () => cong({ n: "qua" }), cd: () => cong({ n: "cd" }),
  den: (e) => { const id = e.dataset.den; const ngay = !document.getElementById(id); if (ngay) trangChu(); cuon(id, ngay); },
};
function khung(muc, html) {
  nen.pause();
  const nut = ([m, ten, hinh]) => `<button ${m === "cach" ? `data-di="den" data-den="cach-choi"` : `data-di="${m}"`} ${m === muc ? `aria-current="page"` : ""}>${hinh}<span>${ten}</span></button>`;
  ve(`<header class="dau"><div class="rong"><button class="logo" data-di="nha" aria-label="Bé Tư Duy, trang chủ"><img src="hinh/bieu-tuong.png" alt=""><b>Bé <i>Tư Duy</i></b></button><nav aria-label="Menu">${MUC.map(nut).join("")}</nav>${muc === "nha" || muc === "kho" ? `<button class="nut-nhac" aria-pressed="${S.nhac}" aria-label="Nhạc">${BT.nhac}<span>Nhạc</span></button>` : ""}</div></header><div class="vuon" aria-hidden="true">${[["cay", "hoa", "kho/snail"], ["cay", "kho/ladybug", "hoa"]].map((h, i) => `<div class="v${i}">${h.map((x) => `<img src="hinh/${x.startsWith("kho/") ? x.replace("kho/", "nho/") : x}.webp" alt="" loading="lazy">`).join("")}<i></i><i></i><i></i></div>`).join("")}</div>${html}${chanTrang()}`, "trang");
  choNhac = muc === "nha" || muc === "kho";
  if (choNhac) sanHinh(["hinh/dom-vui.webp", ...XE.map((x) => `hinh/nho/${x}.webp`), ...(muc === "kho" ? DANH_MUC.filter((d) => d.cap === de.cap).slice(0, 10).map((d) => `hinh/${d.tranh}`) : [])]);
  const nn = $(".nut-nhac"); if (nn) nn.onclick = (e) => { if (!S.nhac || chay) S.nhac = !S.nhac; luu(); e.currentTarget.setAttribute("aria-pressed", S.nhac); };
  $$("[data-di]").forEach((e) => (e.onclick = () => DI[e.dataset.di](e)));
}
function vaoDe() { thu = sua = null; if (bai().xong) lamMoi(); nhay = null; const n = bai().tl.length, het = n === de.cau.length; if (n && !het && !changCua(n).dau) return vaoChang(n, true); het ? quayLai(deSau(bai().tl)) : vaoChang(n, n > 0); }
const choiDe = (ma) => moDe(ma).then(() => { luu(); vaoDe(); }, () => { const n = $(".loi-tai"); if (!n) return alert("Chưa tải được đề này. Ba mẹ kiểm tra mạng rồi thử lại nhé."); n.textContent = "Chưa tải được đề này. Ba mẹ kiểm tra mạng rồi thử lại nhé."; n.scrollIntoView({ block: "center" }); });
// Poster che mờ, chặng nào đúng hết thì rõ góc đó, đúng cả đề mới rõ hết: để bé còn cái mà mở
const O_MANH = ["50% 50%,0 50%,0 0,50% 0", "50% 50%,50% 0,100% 0,100% 50%", "50% 50%,50% 100%,0 100%,0 50%", "50% 50%,100% 50%,100% 100%,50% 100%"]; // bốn góc tranh, góc nào cũng đi từ tâm nên nối chung được
const poster = (d) => { const k = manhBai(d).flatMap((m, i) => (m ? [] : [O_MANH[i]])); return `<img src="hinh/${d.tranh}" alt="" loading="lazy">${k.length ? `<s class="che" style="clip-path:polygon(${k})" aria-hidden="true"><img src="hinh/${d.tranh}" alt="" loading="lazy"></s>` : ""}`; };
function theChuyen(d) {
  const diem = diemBai(d), tl = S.bai[d.ma]?.tl ?? [], lam = daLam(tl), xong = xongDe(d.ma), dang = tl.length > 0 && !S.bai[d.ma].xong;
  return `<button class="the-chuyen" data-ma="${d.ma}"><span class="anh">${poster(d)}${manhBai(d).filter(Boolean).length < 3 ? `<q class="to-mo ${tl.length ? "da-mo" : ""}">${d.toMo}</q>` : ""}<em>Level ${d.cap}</em><i aria-label="${diem ? `Được ${diem} trên ${diemDe(d.cap)} ngôi sao` : `Nhiều nhất ${diemDe(d.cap)} ngôi sao`}">${BT.sao}${diem ? `${diem}/` : ""}${diemDe(d.cap)}</i></span><small>Đề ${d.so}</small><b lang="en">${d.ten}</b><span>${d.tenVi}</span>${dang ? `<progress max="${d.soCau}" value="${lam}" aria-label="Đã làm ${lam} trên ${d.soCau} câu"></progress>` : `<progress class="an" max="1" value="0" aria-hidden="true"></progress>`}<u>${dang ? `Tiếp câu ${toiCau(tl, d.soCau) + 1}` : xong ? "Chơi lại" : "Bắt đầu"}${BT.tiep}</u></button>`;
}
// Nhắc bé đề đang làm dở: tới câu nào, còn mấy câu, kèm một lời động viên
function dangDo() {
  const ds = DANH_MUC.map((d) => ({ ...d, tl: S.bai[d.ma]?.xong ? [] : S.bai[d.ma]?.tl ?? [] })).filter((d) => d.tl.length).map((d) => ({ ...d, lam: daLam(d.tl), toi: toiCau(d.tl, d.soCau), sau: deSau(d.tl).length })).filter((d) => d.toi < d.soCau).sort((a, b) => (b.ma === de.ma) - (a.ma === de.ma));
  const loi = (n, con) => (con <= 2 ? `Chỉ còn ${con} câu nữa là tới đích. Hãy kiên trì đến cùng nhé!` : !n ? "Câu nào khó thì mình cùng nghĩ lại nhé!" : `Bạn đã làm được ${n} câu, hãy kiên trì thêm để hoàn thành nhé! Còn nhiều điều hấp dẫn đang chờ bạn khám phá.`);
  return ds.length ? `<section class="rong dang-do"><header><img src="hinh/dom-vui.webp" alt=""><div><h2>Bài này đang chờ bạn hoàn thành</h2><p>${ds[0].sau === ds[0].soCau ? "Không sao đâu! Bạn rủ ba mẹ cùng làm với mình nhé!" : "Làm nốt để mở hết bức tranh nhé!"}</p></div></header>${ds.slice(0, 3).map((d) => `<button data-ma="${d.ma}"><span class="anh">${poster(d)}</span><span><b lang="en">${d.ten}</b><small>${d.tenVi}${/[?!]$/.test(d.tenVi) ? "" : "."} Chặng ${TEN_CHANG[changCau(d.toi, d.soCau)]}, tới câu ${d.toi + 1} trên ${d.soCau}${d.sau ? `, ${d.sau} câu để sau` : ""}</small><span class="vach" aria-hidden="true">${Array.from({ length: d.soCau }, (_, i) => `<i class="c${changCau(i, d.soCau)} ${d.tl[i] === null ? "de-danh" : i < d.tl.length ? "qua" : i === d.toi ? "nay" : ""}"></i>`).join("")}</span><em>${loi(d.lam, d.soCau - d.lam)}</em></span><u>Làm tiếp${BT.tiep}</u></button>`).join("")}</section>` : "";
}
// Dải phần thưởng của bé: bao nhiêu sao rồi, còn mấy sao nữa. Ba mẹ đặt món trong Góc ba mẹ
function daiQua() {
  const q = quaGan(), s = soDiem(), du = q && s >= q.can, khac = S.qua.ds.filter((x) => x !== q);
  return `<section class="rong dai-qua ${du ? "du" : ""}"><span class="hop">${BT.qua}</span><div><h2>${q ? `Ba mẹ hẹn: ${esc(q.ten)}` : "Gom ngôi sao, ba mẹ tặng quà"}</h2><p>${!q ? `Bạn có ${saoSo(s)}. Rủ ba mẹ hẹn trước một món quà nhé!` : du ? "Đủ ngôi sao rồi! Bạn khoe ba mẹ để nhận quà nhé." : `Còn ${saoSo(q.can - s)} nữa. Ôm ba mẹ một cái lấy sức rồi mình cố gắng tiếp nhé!`}</p>${khac.length ? `<p class="qua-khac">Còn nữa: ${khac.map((x) => `<span>${esc(x.ten)} ${saoSo(x.can)}</span>`).join("")}</p>` : ""}</div>
    ${q ? `<div class="sao-hang" role="img" aria-label="${Math.min(s, q.can)} trên ${q.can} ngôi sao"><b>${BT.sao} ${Math.min(s, q.can)}/${q.can}</b></div>` : ""}<button class="nut vien" data-di="qua">${!q ? "Ba mẹ hẹn quà" : du ? "Ba mẹ tặng quà" : "Ba mẹ xem"}</button></section>`;
}
const ganChuyen = () => $$("[data-ma]").forEach((b) => (b.onclick = () => choiDe(b.dataset.ma)));

// ---- trang chủ
// Trang chủ chỉ gợi tò mò, không bày hết các đề: một ô tên, một nút Vào chơi (sang trang Chọn cấp độ), bức tranh bí mật và vài câu đố bóng đen
const BI_MAT = [["den-ca", "Gió cuốn cái gì đi mất?"], ["cat", "Ai trốn dưới gầm bàn?"], ["gio-chay", "Cái gì mọc chân chạy thế?"],
  ["snail", "Ai để lại vệt dài lấp lánh?"], ["okra", "Quả gì giấu ngôi sao bên trong?"], ["conical-hat", "Trời nắng, bà đội gì cho mát?"],
  ["bee", "Ai thích hoa màu tím?"], ["treasure-chest", "Cáo đi tìm cái gì thế?"], ["broom", "Cái gì gom hết lá rơi?"]];
// Mỗi lần ra trang chủ hiện 3 câu đố kế tiếp, hết 9 câu thì quay lại từ đầu; nhớ lượt trên máy để mở lại trang cũng thấy khác
const KHOA_DO = "betuduy:do"; let luotDo = -1;
const baDo = () => { if (luotDo < 0) { try { luotDo = (+localStorage.getItem(KHOA_DO) || 0) % 3; } catch { luotDo = 0; } } const k = luotDo * 3; luotDo = (luotDo + 1) % 3; try { localStorage.setItem(KHOA_DO, luotDo); } catch {} return BI_MAT.slice(k, k + 3); };
let vuaLuu = false;
const choTrong = () => HINH_BE.findIndex((_, i) => !cacBe().some((b) => b.stt === i)); // chỗ còn trống cho bé mới
function luuTen(t) { S.ten = t.trim().slice(0, 20); luu(); vuaLuu = !!S.ten; }
// Gợi ý phần thưởng cho ba mẹ, từ nhỏ tới to
function trangChu() {
  thu = sua = null; moc("nha"); const moi = vuaLuu; vuaLuu = false; const lam = toiCau(bai().tl, de.cau.length), d = DANH_MUC.find((x) => !xongDe(x.ma)) ?? DANH_MUC.at(-1);
  khung("nha", `<section class="mo-dau">${domDom()}<div class="rong">
      <div class="chao"><div class="dong-chao"><div class="dom-chao" role="img" aria-label="Đóm vẫy tay chào"><img src="hinh/dom-than.webp" alt=""><img class="tay" src="hinh/dom-tay.webp" alt=""></div><div><p class="nhan-nho">Câu đố tư duy tiếng Anh cho bé <span class="lien">4-6 tuổi</span></p><h1>${goi("Chào {bạn}!")}</h1>${!moi && daHoc() ? `<p class="nho-ten">Chào mừng bạn quay trở lại,</p><p class="nho-ten moi-di">chúng ta cùng khám phá tiếp nào!</p>` : `<p class="nho-ten">${moi ? "Tên hay quá! " : ""}Mình là Đom Đóm, ở đây có rất nhiều câu đố thú vị chờ bạn.</p><p class="nho-ten moi-di"><span>Mình cùng nhau khám phá nhé.</span> <span>Hãy bắt đầu ngay nào!</span></p>`}</div></div>
        ${dayBe("Ai chơi đây?")}${motBe()}<form class="vao-choi">${S.ten || S.khac.length ? "" : `<input id="biet-danh" maxlength="20" autocomplete="off" enterkeyhint="go" placeholder="Nhập tên con ở đây" aria-label="Tên con">`}<button class="nut lon">Vào chơi${BT.tiep}</button>${S.ten || S.khac.length ? `<button type="button" class="doi-ten" data-di="cd">Ba mẹ đổi tên, thêm bé</button>` : ""}</form></div>
      <button class="bi-mat" data-di="kho" aria-label="Chọn cấp độ"><span class="tranh">${[0, 1, 2, 3].map((i) => `<span class="manh c${i} mo" style="--bx:${(i % 2) * 100}%;--by:${Math.floor(i / 2) * 100}%;--i:${i}"><img src="hinh/${d.tranh}" alt=""><b>?</b></span>`).join("")}</span><em>Trong tranh có gì nhỉ?</em></button>
      ${hanhTrinh(xongChang(lam))}</div></section>
    ${luuDuoc ? "" : `<p class="rong bao" role="alert">Trình duyệt không cho lưu. Kết quả sẽ mất khi đóng trang; ba mẹ hãy tắt chế độ ẩn danh.</p>`}
    <div class="rong hai-cot tren">${dangDo()}${daiQua()}</div>
    ${loiGioiThieu(DANH_MUC.length)}
    <div class="rong hai-cot">
    <section class="rong muc"><header><div><h2>Bạn có đoán ra không?</h2><p>Câu trả lời nằm trong các đề đấy.</p></div></header><div class="bong-den">${baDo().map(([h, c], i) => `<button data-di="kho" class="c${i}"><span><img src="hinh/nho/${h}.webp" alt=""></span><b>${c}</b></button>`).join("")}</div></section>
    ${gioiThieu(nhanh, BT, DANH_MUC.length, HINH_NHANH)}`);
  // Có tên rồi thì trang của bé không còn ô gõ, chỉ ba mẹ đổi được ở mục Cài đặt (người dùng chốt 01/01/2027)
  const o = $("#biet-danh"), giu = () => { if (o && o.value.trim() !== S.ten) { luuTen(o.value); return true; } }; // gõ tên rồi bấm nút khác luôn thì vẫn lưu
  ganBe(() => { const y = scrollY; trangChu(); scrollTo(0, y); $(`[data-be="${S.stt}"]`)?.focus({ preventScroll: true }); });
  if (o) o.onchange = () => { if (giu()) $(".chao h1").textContent = `Chào ${S.ten || "bạn"}!`; };
  // Bé có tên mà chưa có con vật thì chọn một lần rồi vào chơi luôn
  const hoiCon = (xong) => {
    $(".day-be")?.remove(); $(".chao h1").textContent = `Chào ${S.ten}!`; const f = $(".vao-choi"); f.outerHTML = `<div class="hoi-con"><b>Bạn thích con vật nào?</b>${luoiCon(S, S.con)}</div>`;
    $$(".hoi-con [data-con]").forEach((n) => (n.onclick = () => { S.con = n.dataset.con; luu(); xong(); })); $(".hoi-con").scrollIntoView({ block: "nearest" });
  };
  $(".vao-choi").onsubmit = (e) => { e.preventDefault(); giu(); S.ten && !S.con ? hoiCon(chonDe) : chonDe(); };
  if ($("[data-v=doi-con]")) $("[data-v=doi-con]").onclick = () => hoiCon(() => { const y = scrollY; trangChu(); scrollTo(0, y); });
  $$("[data-v=vao]").forEach((e) => (e.onclick = () => { giu(); vaoDe(); }));
  taiCauDau(); // hình và tiếng của câu sắp làm về sẵn từ lúc bé còn ở bìa
  $$("[data-sua]").forEach((e) => (e.onclick = () => { giu(); suaChang(+e.dataset.sua); }));
  $$("[data-chang]").forEach((e) => (e.onclick = () => { giu(); let n = 0; for (let j = 0; j < +e.dataset.chang; j++) n += de.chang[j].so; thu = { tl: [], xong: null, lan: [] }; cauHoi(n); }));
  ganChuyen();
}

const lamMoi = () => { S.bai[de.ma] = { tl: [], xong: null, lan: bai().lan }; luu(); }; // làm lại từ đầu, giữ kết quả các lần trước

// ---- cửa sổ nổi có nút X, dùng chung cho Chọn cấp độ và Góc ba mẹ. Nút lui của điện thoại cũng đóng cửa sổ chứ không rời trang
const dongCuaSo = () => (history.state?.cs ? history.back() : $(".cua-so")?.remove());
function cuaSo(ten, html, lop = "", lui = null) { // lui: chỉ khi xem một đề trong Góc ba mẹ mới có nút Back, về lưới đề. Cửa sổ Level chỉ cần nút X (người dùng chốt 01/01/2027)
  let h = $(".cua-so"); const moi = !h;
  if (moi) { h = document.createElement("dialog"); app.append(h); h.oncancel = (e) => { e.preventDefault(); dongCuaSo(); }; h.onclick = (e) => { if (e.target === h) dongCuaSo(); }; }
  h.className = `cua-so ${lop}`; h.setAttribute("aria-label", ten);
  h.innerHTML = `<header>${lui ? `<button class="back" data-v="lui">${BT.lui}<span lang="en">Back</span></button>` : ""}<h2>${ten}</h2><button class="dong" data-v="dong" aria-label="Đóng cửa sổ"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.200" stroke-linecap="round"/></svg></button></header><div class="ruot-cs">${html}</div>`;
  $("[data-v=dong]", h).onclick = dongCuaSo; if (lui) $("[data-v=lui]", h).onclick = lui;
  if (moi) { h.showModal(); if (!history.state?.cs) history.pushState({ ...history.state, cs: 1 }, ""); }
  return h;
}
// Năm ô Level, bấm vào ô nào thì mở cửa sổ có mọi đề của Level đó. Càng lên Level, bé càng đi xa: xe đạp, xe buýt, tàu hoả, thuyền, máy bay
const XE = ["bicycle", "bus", "train", "boat", "airplane"];
const oLevel = () => `<div class="hang-the nam o-level" role="group" aria-label="Chọn cấp độ">${LEVEL.map(([n, , t], i) => { const c = DANH_MUC.filter((d) => d.cap === +n), x = c.filter((d) => xongDe(d.ma)).length; return `<button class="the-goc l${n}" data-cap="${n}"><span><img src="hinh/nho/${XE[i]}.webp" alt=""></span><b>Level ${n}</b><small>${t}</small><em>${c.length ? `${c.length} đề, xong ${x}` : "Sắp có"}</em></button>`; }).join("")}</div>`;
// Ô cuối lưới đề: cho biết cấp độ này còn được thêm đề. Không phải nút, không bấm được
const conNua = (loi) => `<div class="the-moi"><span><i>?</i><img src="hinh/dom-vui.webp" alt=""><i>?</i></span><b>Còn nhiều đề nữa!</b><p>${loi}</p></div>`;
const sapCo = (cap) => `<div class="sap-co"><img src="hinh/dom-vui.webp" alt=""><b>Cấp độ ${cap} sắp đến</b><p>Đóm đang chuẩn bị đề cho cấp độ này. Bạn chơi cấp độ khác trước nhé!</p></div>`;

// Lọc đề trong cửa sổ Level: đề đang làm lại thì tính là Đang làm. Nhớ lựa chọn tới khi rời trang
const LOC = [["tat", "Tất cả", () => true], ["moi", "Chưa làm", (d) => !S.bai[d.ma]?.tl.length && !xongDe(d.ma)], ["dang", "Đang làm", (d) => S.bai[d.ma]?.tl.length > 0 && !S.bai[d.ma].xong], ["xong", "Đã xong", (d) => xongDe(d.ma) && !(S.bai[d.ma]?.tl.length > 0 && !S.bai[d.ma].xong)]];
let locDe = "tat";
function luoiLoc(ds) {
  const v = () => { $$("[data-loc]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.loc === locDe)); const co = ds.filter(LOC.find((l) => l[0] === locDe)[2]); $(".cua-so .luoi-chuyen").innerHTML = (co.length ? co.map(theChuyen).join("") : `<p class="khong-de">Không có đề nào ở mục này.</p>`) + (["tat", "moi"].includes(locDe) ? conNua("Đề mới được bổ sung hàng tuần.<br>Bạn nhớ ghé lại nhé!") : ""); ganChuyen(); };
  $$("[data-loc]").forEach((b) => (b.onclick = () => { locDe = b.dataset.loc; v(); })); v();
}

// ---- chọn cấp độ. mo: mở luôn cửa sổ của Level này (làm xong một đề, hoặc bấm lui từ trong đề ra)
function chonDe(cap = de.cap, mo = false) {
  thu = sua = null; const cu = mo && history.state?.m === "kho" && history.state.cs; moc("kho", { cap, ...(cu ? { cs: 1 } : {}) });
  khung("kho", `<section class="bia dem-nhe"><div class="rong"><div><h1>Chọn cấp độ</h1><p>Chọn một cấp độ, rồi chọn đề bạn thích.</p></div><img src="hinh/dom-vui.webp" alt=""></div></section>
    <section class="rong cay kho">${oLevel()}</section><div class="rong">${dangDo()}</div>`);
  const mot = (c) => {
    if (!history.state?.cs) history.replaceState({ m: "kho", cap: c }, "");
    const ds = DANH_MUC.filter((d) => d.cap === c), [, so, tap] = LEVEL[c - 1];
    cuaSo(`Level ${c}`, `<p class="mo-ta">${ds.length ? "<b>Tranh nào cũng giấu một điều thú vị. Làm đề để mở tranh nhé!</b> " : ""}${tap}. Đếm và tính ${so[0].toLowerCase() + so.slice(1)}.</p><p class="loi-tai" aria-live="polite"></p>${ds.length ? `<div class="loc" role="group" aria-label="Lọc đề">${LOC.map(([k, chu, f]) => `<button data-loc="${k}">${chu}<i>${ds.filter(f).length}</i></button>`).join("")}</div><div class="luoi-chuyen"></div>` : sapCo(c)}`, `l${c}`); if (ds.length) luoiLoc(ds);
  };
  $$("[data-cap]").forEach((b) => (b.onclick = () => mot(+b.dataset.cap)));
  ganChuyen(); if (mo) mot(cap);
}

// Khung chung của mọi màn lúc làm đề (người dùng chốt 01/01/2027): cùng chức năng thì cùng cỡ, cùng chỗ.
// Trang chủ ở góc trên bên trái. Hàng dưới: Back bên trái, loa ở chính giữa, nút đi tiếp bên phải. Back về cửa sổ các đề cùng Level, câu đã làm vẫn lưu. Kiểm bằng do-nut.mjs
const NUT_NHA = `<button class="tron ve-nha" data-v="nha" aria-label="Trang chủ">${BT.nha}</button>`, NUT_BACK = `<button class="back" data-v="back" aria-label="Quay về các đề cùng cấp độ">${BT.lui}<span lang="en">Back</span></button>`;
const NUT_LOA = `<button class="tron dam" data-v="nghe" aria-label="Nghe lại">${BT.loa}</button>`;
const thanh = (giua, phai) => `<footer class="thanh">${NUT_BACK}<div class="nut-nghe">${giua}</div><div class="phai">${phai}</div></footer>`;
const manLam = (trong, phai) => `${domDom()}<section class="man-lam"><header>${NUT_NHA}</header><div class="giua">${trong}</div>${thanh(NUT_LOA, phai)}</section>`;
const ganVe = () => { $("[data-v=nha]").onclick = trangChu; $("[data-v=back]").onclick = () => chonDe(de.cap, true); };
const diemEn = (n) => `<span class="lien">${n} Star${n === 1 ? "" : "s"}</span>`, saoSo = (n) => `<span class="so-sao" role="img" aria-label="${n} ngôi sao">${BT.sao}${n}</span>`; // chữ trong bóng nói của Đóm là tiếng Anh, chỉ dòng dịch nhỏ là tiếng Việt
const nutVang = (tiep) => `<button class="di start" data-v="di" lang="en">${tiep ? "CONTINUE" : "START"}</button>`, chiNut = (tiep) => `<p class="chi-nut" lang="en">${(tiep ? LOI_TIEP : LOI_BAT).replace(/Start|Continue/, (x) => `<b>${x.toUpperCase()}</b>`)}</p>`;

// ---- màn vào đề: nơi duy nhất bé bấm START. Hết chặng thì tự sang câu tiếp, không kể, không bắt bấm (người dùng chốt 02/01/2027)
function vaoChang(i, tiep = false) { // tiep: bé vào lại đề đang làm dở, nút vàng là CONTINUE
  moc("choi", { ma: de.ma, thu: !!thu });
  nhay = null; const { c } = changCua(i), ch = de.chang[c], co = !thu && bai().lan?.length;
  ve(manLam(`<div class="chuyen">${manhTranh(c, true)}<div class="loi"><img src="hinh/${c ? "dom-vui" : "dom"}.webp" alt="Đóm" class="bay"><div class="bong"><p class="ten-chang c${c}" lang="en">${HINH_CHANG[c]} Part ${c + 1}: ${ch.en}</p><h1 lang="en">${tiep ? LOI_VE : ch.ke}</h1><p>${goi(tiep ? `Chào {bạn}! Mình làm tiếp từ câu ${i + 1} nhé.` : ch.keVi)}</p>${chiNut(tiep)}<p class="bao-sao" lang="en">${BT.sao} ${co ? "Fix the missed ones for more Stars! You can win them only once." : `Win up to ${diemEn(diemDe(de.cap))}!`}</p></div></div></div>`, nutVang(tiep)), "dem");
  taiTruoc(i); taiTruoc(i + 1); sanTieng(LOI_KHEN); const keChuyen = () => noi([tiep ? LOI_VE : ch.ke, tiep ? LOI_TIEP : LOI_BAT]); $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); keChuyen(); };
  keChuyen(); $("[data-v=di]").onclick = () => cauHoi(i); ganVe(); ganSua();
}

// ---- vừa mở được một góc tranh: cho bé ngắm tranh gần hai giây rồi tự sang, không nói gì. Chạm vào đâu cũng sang luôn. Chưa mở được góc nào thì không hiện màn này
let manhVua = -1; const NGAM = 1800;
function moManh(c, tiep) {
  ve(`${domDom()}<section class="chuyen mo-manh">${manhTranh(c + 1)}<img src="hinh/dom-vui.webp" alt="Đóm" class="bay"></section>`, "dem");
  const man = $(".mo-manh"); let roi = false; const sang = () => { if (!roi && man.isConnected) { roi = true; tiep(); } };
  setTimeout(() => { man.onclick = sang; }, 500); setTimeout(sang, NGAM + 250);
}

// ---- câu để sau: bé làm hết câu 12 rồi Đóm mới rủ làm các câu đã để dành. Lúc đó vẫn được để sau nhiều lần, chỉ câu cuối cùng còn lại là phải chọn. Làm đúng vẫn đủ sao
let nhay = null; // bé bấm nút số để quay lại một câu: nhớ câu đang làm, xong thì về đúng chỗ đó
function quayLai(ds, tuChay = false) { // tuChay: bé đang làm liền mạch thì cô nói xong tự sang câu; vào lại đề, hoặc để sau cả đề, thì có nút CONTINUE
  moc("choi", { ma: de.ma, thu: !!thu }); nhay = null; const het = ds.length === de.cau.length, loi = het ? LOI_NHO : LOI_NOT, manh = manhVua; manhVua = -1; if (het) tuChay = false; // het: chưa làm câu nào, thì nhắc nhẹ nhờ ba mẹ giúp
  ve(manLam(`<div class="chuyen">${manhTranh(manh < 0 ? 4 : manh + 1, !tuChay)}<div class="loi"><img src="hinh/dom-vui.webp" alt="Đóm" class="bay"><div class="bong"><h1 lang="en">${loi}</h1><p>${goi(het ? `Không sao đâu${S.ten ? " {bạn}" : ""}! Câu nào khó thì rủ ba mẹ cùng nghĩ với mình nhé. Mình tin bạn làm được!` : `${S.ten ? "{bạn}" : "Bạn"} để dành ${ds.length} câu. Mình cùng nghĩ lại nhé!`)}</p>${tuChay ? "" : chiNut(true)}<p class="bao-sao" lang="en">${BT.sao} You still get the Stars!</p></div></div></div>`, tuChay ? "" : nutVang(true)), "dem");
  taiTruoc(ds[0]); if (tuChay) { const man = $(".chuyen"); $("[data-v=nghe]").onclick = () => noi(loi); ganVe(); return void Promise.all([Promise.race([noi(loi), cho(6000)]), cho(2200)]).then(loaNghi).then(() => { if (man.isConnected) cauHoi(ds[0]); }); }
  const ke = () => noi([loi, LOI_TIEP]); ke(); $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); ke(); }; $("[data-v=di]").onclick = () => cauHoi(ds[0]); ganVe(); ganSua();
}
// Câu tiếp theo sau câu i. luotDau: câu i vừa gặp lần đầu
function sangCau(i, luotDau) {
  if (sua) { // hết các câu sai của chặng: đề đã xong thì ra màn kết, đang dở thì về chỗ đang làm
    if (manhVua >= 0) { const c = manhVua; manhVua = -1; return moManh(c, () => sangCau(i, luotDau)); }
    const ke = sua.ds.find((j) => j > i); if (ke !== undefined) { taiTruoc(sua.ds.find((j) => j > ke) ?? ke); return cauHoi(ke); }
    return bai().xong ? ketThuc() : vaoDe();
  }
  const conLai = deSau(bai().tl), du = bai().tl.length === de.cau.length, sapRu = nhay === null && du && conLai.length && (luotDau || (conLai.length === de.cau.length && i === de.cau.length - 1));
  if (manhVua >= 0 && !(du && !conLai.length) && !sapRu) { const c = manhVua; manhVua = -1; return moManh(c, () => sangCau(i, luotDau)); } // hết đề hay màn rủ làm nốt đã có sẵn tranh
  if (nhay !== null) { const ve = nhay; nhay = null; return cauHoi(ve); }
  const tl = bai().tl, n = tl.length, het = n === de.cau.length, ds = deSau(tl);
  if (!het) return cauHoi(n);
  if (!ds.length) return ketThuc();
  luotDau || (ds.length === n && i === n - 1) ? quayLai(ds, true) : cauHoi(ds.find((j) => j > i) ?? ds[0]);
}

// ---- pháo hoa giấy nho nhỏ bắn lên từ ô bé vừa chọn đúng: gần một giây là hết, không có tiếng để không lấn lời khen của cô, không chặn ngón tay, không làm chậm việc sang câu
const MAU_PHAO = ["#ffcf3f", "#ff7f6e", "#4fc3ea", "#57c785", "#b58cf0", "#ff8fc0"];
function phaoHoa(o) {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const r = o.getBoundingClientRect(), co = Math.min(1.4, Math.max(1, r.width / 150)), xa = 95 * co, p = document.createElement("div");
  p.className = "phao"; p.setAttribute("aria-hidden", "true"); p.style.left = r.left + r.width / 2 + "px"; p.style.top = r.top + r.height * .3 + "px"; p.style.setProperty("--co", co);
  p.innerHTML = Array.from({ length: 18 }, (_, i) => { const g = Math.PI * (1.08 + .84 * (i + Math.random() * .6) / 18), d = xa * (.65 + Math.random() * .5); return `<i class="p${i % 3}" style="--x:${(Math.cos(g) * d).toFixed(0)}px;--y:${(Math.sin(g) * d).toFixed(0)}px;--r:${(Math.random() * 540 - 270).toFixed(0)}deg;--m:${MAU_PHAO[i % 6]}"></i>`; }).join("");
  $(".cau").append(p); setTimeout(() => p.remove(), 1100);
}
// địa chỉ của câu, để bé và ba mẹ nhớ mà tìm lại; Góc ba mẹ và bản in gọi đề y như vậy
const toaDo = (i) => `Level ${de.cap}, Đề ${DANH_MUC.find((d) => d.ma === de.ma).so}, câu ${i + 1}`;
// ---- câu hỏi: chỉ được chọn MỘT lần
function cauHoi(i) {
  moc("choi", { ma: de.ma, thu: !!thu }); manhVua = -1;
  const c = de.cau[i], { c: k } = changCua(i); let khoa = false, giup = false; const luotDau = !sua && bai().tl.length <= i, sau = sua ? sua.ds.filter((j) => j > i) : deSau(bai().tl).filter((j) => j !== i), duocSau = !sua && (nhay !== null || sau.length > 0 || (luotDau ? i + 1 : bai().tl.length) < de.cau.length); // còn đúng một câu thì không có gì để nhảy tới
  let n = 0; const tien = de.chang.map((h, j) => `<span style="flex-grow:${h.so + 1}" class="c${j} ${j === k ? "day" : ""}">${HINH_CHANG[j]}${Array.from({ length: h.so }, () => { const j = n++; return `<i class="${j === i ? "nay" : sau.includes(j) ? "de-danh" : sua || j < i || j < bai().tl.length ? "qua" : ""}"></i>`; }).join("")}</span>`).join("");
  const daCo = !thu && cacLan(bai().lan).some((l) => l.kq.length === de.cau.length && l.kq[i] !== "0"); // câu đã được sao ở lần trước
  const o = (x, j) => `<div class="o"><button class="chon" data-j="${j}" aria-label="${"ABCD"[j]}${x.en ? ": " + esc(x.en) : x.so !== undefined ? ": " + x.so : ""}">${x.duong === undefined ? `<b class="chu-cai">${"ABCD"[j]}</b>` : ""}<span class="noi-dung">${x.ve ? vat(...x.ve) : x.duong !== undefined ? vat("duong", x.duong) : x.anh ? `<img src="hinh/${x.anh}" alt="">` : `<strong>${x.so}</strong>`}</span>${c.docChon ? `<span class="loi-chon" lang="en">${esc(x.en)}</span>` : ""}</button>${c.docChon ? `<button class="nghe-chon" data-n="${j}" aria-label="Nghe đáp án ${"ABCD"[j]}">${BT.loa}</button>` : ""}</div>`; // loa nằm dưới ô, không che hình
  ve(`<section class="cau ${c.hinh ? "co-hinh" : "khong-hinh"}${c.tuDo ? " tu-do" : ""}${c.chon.some((x) => RONG.has(x.ve?.[0])) ? " dap-rong" : ""}">
    <header>${NUT_NHA}<div class="tien" role="img" aria-label="Câu ${i + 1} trên ${de.cau.length}, chặng ${de.chang[k].ten}${sau.length ? sua ? `, còn ${sau.length} câu làm lại` : `, ${sau.length} câu để sau` : ""}">${tien}</div><span class="diem-cau${daCo ? " da-co" : ""}" role="img" aria-label="${daCo ? "Câu này bạn đã có ngôi sao" : `Câu này ${diemCau(de.cap, i)} ngôi sao`}">${BT.sao}${daCo ? DAU_CO : diemCau(de.cap, i)}</span></header>
    <div class="de"><div class="loi-dom"><img src="hinh/dom.webp" alt="Đóm hỏi"><div class="chu-hoi"><h1 lang="en">${esc(c.en)}</h1><div class="hang-dich"><button class="nut-dich" data-v="dich" aria-expanded="false">Dịch</button><small class="toa-do">${toaDo(i)}</small></div>${c.tuDo ? `<b class="nhan-y">${BT.sao}Ý của bạn</b>` : ""}</div></div></div>
    ${c.hinh ? `<div class="hinh">${lamNoi(canh(...c.hinh), c.noi)}</div>` : ""}
    <div class="dap-an so-${c.chon.length} ${c.docChon ? "kieu-doc" : c.chon[0].so !== undefined ? "kieu-so" : c.oTo ? "kieu-tranh o-to" : "kieu-tranh"}">${c.chon.map(o).join("")}</div>
    <div class="nhan-hang"><p class="loi-nhan" aria-live="polite"></p>${sau.length && !luotDau && !sua ? `<div class="nut-so" role="group" aria-label="Câu để sau"><span>Câu để sau</span>${sau.map((j) => `<button data-cau="${j}" aria-label="Quay lại câu ${j + 1}">${j + 1}</button>`).join("")}</div>` : ""}</div>
    ${thanh(`<button class="tron cham" data-v="cham" aria-label="Nghe chậm">${BT.rua}</button>${NUT_LOA}<button class="tron" data-v="giup" aria-label="Gợi ý">${BT.den}</button>`, duocSau ? `<button class="de-sau" data-v="sau" aria-label="Để sau">${BT.sau}<span>Để sau</span></button>` : "")}
  </section>`, "ngay");
  const nhan = $(".loi-nhan");
  let dangDoc = false, daNghe = false; // dangDoc: cô đang đọc câu hỏi lần đầu, chưa xong
  const docDe = async (cham) => {
    if (!daNghe) dangDoc = true; const doc = noi(c.en, cham), ma0 = luot, xong = await doc;
    if (xong) { daNghe = true; dangDoc = false; } else if (ma0 === luot) dangDoc = false; // máy không cho phát tiếng thì không tính là vội
    if (!xong) return;
    const ma = luot;
    if (c.tuDo) { await cho(250); if (ma !== luot || !(await doc1(LOI_Y, cham, ma))) return; }
    if (!docDap(c, c.chon[0])) return;
    for (const [j, x] of c.chon.entries()) { const e = $(`.chon[data-j="${j}"]`); e.classList.add("dang-doc"); const ok = await doc1(docDap(c, x), cham, ma); e.classList.remove("dang-doc"); if (!ok) return; await cho(250); if (ma !== luot) return; }
  };
  $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); docDe(false); }; $("[data-v=cham]").onclick = () => { $("[data-v=nghe]").classList.remove("goi"); docDe(true); }; ganVe();
  $("[data-v=dich]").onclick = (e) => { const b = e.currentTarget, mo = b.classList.toggle("mo"); b.textContent = mo ? c.vi : "Dịch"; b.setAttribute("aria-expanded", mo); };
  $("[data-v=giup]").onclick = () => { if (!khoa) { giup = true; $("[data-v=giup]").classList.add("da-xem"); nhan.textContent = c.goiYVi; if (!$(".nut-dich.mo")) $("[data-v=dich]").click(); noi(c.goiY); } };
  $$("[data-n]").forEach((b) => (b.onclick = () => noi(c.chon[b.dataset.n].en)));
  $$("[data-cau]").forEach((b) => (b.onclick = () => { if (khoa) return; khoa = true; const j = +b.dataset.cau; nhay ??= i; if (nhay === j) nhay = null; cauHoi(j); }));
  if (duocSau) $("[data-v=sau]").onclick = async (e) => {
    if (khoa) return; khoa = true; const nut = e.currentTarget; nut.disabled = true;
    bai().tl[i] = null; bai().luc = new Date().toISOString(); luu(); nhan.textContent = bai().tl.length < de.cau.length ? `Không sao! Xong câu ${de.cau.length} mình quay lại nhé.` : "Không sao! Lát nữa mình quay lại nhé.";
    await Promise.race([Promise.all([noi(LOI_SAU), cho(1200)]), cho(4000)]); if (nut.isConnected) sangCau(i, luotDau);
  };
  $$(".chon").forEach((b) => (b.onclick = async () => {
    if (khoa) return; khoa = true;
    const j = +b.dataset.j, dung = c.tuDo || j === c.dung, loi = c.chon[j].ket; // câu mở: chọn gì cũng được, mỗi lựa chọn một cái kết riêng
    const d = DANH_MUC.find((x) => x.ma === de.ma), truoc = thu ? 0 : diemBai(d), moRoi = manhMo(de.cau.length, cacLan(bai().lan), bai().tl);
    if (sua) ghiCauSua(i, j, dung, giup); else bai().tl[i] = { chon: j, dung, giup, ...(!dung && dangDoc && !giup && !loa.paused ? { voi: true } : {}) }; bai().luc = new Date().toISOString(); if (!bai().xong && bai().tl.length === de.cau.length && !deSau(bai().tl).length) { bai().xong = new Date().toISOString(); ghiLan(); } luu();
    manhVua = manhMo(de.cau.length, cacLan(bai().lan), bai().tl).findIndex((x, c) => x && !moRoi[c]);
    const them = thu ? diemCau(de.cap, i) : diemBai(d) - truoc;
    im(); $("[data-v=sau]")?.remove(); $(".nut-so")?.remove(); $(".cau").classList.add("da-chon"); $("[data-v=giup]").disabled = true; $("[data-v=nghe]").classList.remove("goi"); nhan.textContent = "";
    b.style.setProperty("--nhay", SO_LAN_NHAY); b.style.setProperty("--mot", MOT_NHAY + "ms");
    b.classList.add(dung ? "dung" : "sai"); if (dung) { $(".loi-dom img").src = "hinh/dom-vui.webp"; phaoHoa(b); }
    noi(loi ? loi.en : dung ? KHEN[i % KHEN.length] : "Good try! Keep going!");
    await cho(SO_LAN_NHAY * MOT_NHAY + 100);
    if (!b.isConnected) return;
    if (!dung) $(`.chon[data-j="${c.dung}"]`).classList.add("la-day");
    $(".cau").classList.add("giai"); nhan.textContent = loi ? loi.vi : dung ? them > 0 ? `Giỏi quá! ${bai().lan?.length ? "Bạn được thêm" : "Câu này được"} ${them} ngôi sao.` : "Giỏi quá! Bạn lại làm đúng rồi." : "Chưa đúng cũng không sao! Lát nữa bạn được làm lại mà.";
    // chọn đúng hay sai đều tự sang câu sau khi cô nói xong (người dùng chốt 01/01/2027); chọn sai thì dừng thêm cho bé kịp nhìn đáp án đúng
    await cho(dung ? 0 : 1500); await loaNghi(); if (b.isConnected) sangCau(i, luotDau);
  }));
  doiHinh(); docDe(false); sanTieng(LOI_KHEN); if (luotDau) { taiTruoc(i + 1); taiTruoc(i + 2); } else taiTruoc(sau.find((j) => j > i) ?? sau[0] ?? i); sanTieng([c.goiY]);
}

// ---- kết thúc: khen hoặc động viên trước, rồi mới mời làm lại hay sang đề khác. Không đếm lỗi trước mặt bé
const KET = {
  tron: ["giỏi tuyệt vời!", "Câu nào bạn cũng chọn đúng!"],
  hon: ["tiến bộ rồi!", "Lần này bạn làm tốt hơn lần trước đấy!"],
  khen: ["giỏi quá!", "Bạn nghĩ rất kỹ, mình thích lắm! Câu nào chưa đúng thì làm lại nhé."],
  dongVien: ["cố gắng lắm!", "Bạn làm đến tận câu cuối, mình tự hào về bạn! Câu nào chưa đúng, chúng mình làm lại nhé."],
};
const baoDiem = () => { // sao vừa gom thêm nhờ các câu mới làm đúng, rồi tổng sao
  const q = quaGan(), s = soDiem(), d = DANH_MUC.find((x) => x.ma === de.ma), them = diemBai(d) - diemGom(d, cacLan(bai().lan).slice(0, -dongMoi));
  return `${them > 0 ? `You won ${diemEn(them)}! ` : ""}${!q ? `You have ${diemEn(s)}.` : s >= q.can ? `You did it! Ask for your gift!` : `You have ${diemEn(s)}. ${diemEn(q.can - s)} to go!`}`;
};
function ketThuc() {
  const vuaSua = !!sua; sua = null; const [truoc, nay] = (bai().lan ?? []).slice(-2), dung = bai().tl.filter((t) => t.dung).length, so = de.cau.length;
  const k = thu ? "khen" : dung === so ? "tron" : nay && nay.dung > truoc.dung ? "hon" : dung >= so * .75 ? "khen" : "dongVien"; // dưới ba phần tư số câu thì động viên
  const che = manhMo(so, cacLan(bai().lan), bai().tl).filter((x) => !x).length;
  ve(manLam(`<div class="chuyen xong">${manhTranh(4, true)}<div class="loi"><img src="hinh/dom-vui.webp" alt="Đóm" class="bay"><div class="bong"><h1 lang="en">${LOI_KET[k]}</h1><p>${S.ten ? esc(S.ten) : "Bạn"} ${KET[k][0]} ${che && !thu ? `Tranh còn ${che} góc đang che. Bấm vào góc đó để làm lại câu chưa đúng nhé!` : KET[k][1]}</p>${thu ? "" : `<p class="bao-sao" lang="en">${BT.sao} ${baoDiem()}</p>`}<p class="viec" lang="en"><b>Today:</b> ${de.nhiemVu.en}</p><p>${de.nhiemVu.vi}</p></div></div>
    <div class="hang"><button class="nhe" data-v="lai" lang="en">Play again</button><button class="nhe" data-v="ba-me">Ba mẹ xem kết quả</button></div></div>`, `<button class="di start" data-v="khac" lang="en">NEXT</button>`), "dem");
  const loiKet = () => noi(vuaSua ? [LOI_KET[k], LOI_MOI] : [LOI_KET[k], de.ket.en, de.nhiemVu.en, LOI_MOI]); $("[data-v=nghe]").onclick = (e) => { e.currentTarget.classList.remove("goi"); loiKet(); };
  // NEXT: đề kế chưa làm của Level này, hết thì mở lưới đề
  ganSua(); loiKet(); $("[data-v=lai]").onclick = () => { lamMoi(); vaoChang(0); }; ganVe(); const sau = DANH_MUC.filter((d) => d.cap === de.cap && d.ma !== de.ma && !xongDe(d.ma)), ke = sau.find((d) => d.so > (DANH_MUC.find((x) => x.ma === de.ma)?.so ?? 0)) ?? sau[0]; $("[data-v=khac]").onclick = () => (ke ? choiDe(ke.ma) : chonDe(de.cap, true)); $("[data-v=ba-me]").onclick = () => cong({ n: "kq", ma: de.ma });
}

// ---- cổng và trang ba mẹ
// Cổng luôn bật, không theo MO_KHOA: nhân rồi cộng hoặc trừ, trẻ 5-6 tuổi chưa tự giải được. Trả lời sai thì đổi phép tính khác
function cong(mo) {
  moc("cong", { mo });
  const so = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); let a, b, c;
  ve(`${domDom()}<section class="chuyen"><form class="cong"><h1>Dành cho ba mẹ</h1><p>Ba mẹ giải phép tính này để vào nhé.</p><label for="kq"></label><input id="kq" inputmode="numeric" maxlength="4" autocomplete="off"><p class="loi-nhan" aria-live="polite"></p><div class="hang"><button type="button" class="nhe">Quay lại</button><button class="di chu">Vào xem</button></div></form></section>`, "dem");
  const moi = () => { a = so(6, 9); b = so(6, 9); c = so(13, 29) * (Math.random() < .5 ? -1 : 1); $("label[for=kq]").textContent = `${a} × ${b} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ?`; $("#kq").value = ""; $("#kq").focus(); };
  moi(); $(".nhe").onclick = () => history.back();
  $(".cong").onsubmit = (e) => { e.preventDefault(); if (!$("#kq").value.trim()) return; if (+$("#kq").value === a * b + c) return baMe(mo); $(".loi-nhan").textContent = "Chưa đúng, ba mẹ thử lại nhé!"; moi(); };
}
// Cây của ba mẹ: mỗi nhánh là một <details>, chỉ dựng nội dung đề khi ba mẹ mở nhánh đó
const net = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const HINH_NHANH = {
  la: net('<path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15zM5 19l8-8"/>'),
  mam: net('<path d="M12 21v-9M12 14c-5 0-8-3-8-7 5 0 8 2 8 7zM12 12c0-5 3-8 8-8 0 5-3 8-8 8z"/>'),
  sach: net('<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/>'),
  rang: net('<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'),
  dom: net('<circle cx="12" cy="7" r="3"/><ellipse cx="12" cy="15.500" rx="3.500" ry="5.500"/><path d="M9 13c-4-3-7-1-6 2s4 2 6 1M15 13c4-3 7-1 6 2s-4 2-6 1M10 4L8.500 2M14 4l1.500-2"/>'),
  duong: net('<path d="M6 20c8 0 2-8 8-8s4-8 4-8"/><circle cx="5" cy="20" r="1.500"/><path d="M15 6l3-3 3 3"/>'),
  qua: net('<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C7 7 6 3 8.500 3S12 7 12 7s1-4 3.500-4S17 7 12 7z"/>'),
  ly: net('<path d="M6 8h12l-1.500 13h-9zM6.600 13h10.800M13 8l2-6 3 1"/><path d="M10 16h1.500M13 18h1.500"/>'),
  sao: net('<path d="M12 3l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300l1.200-6.300L3 9.600l6.300-.8z"/>'),
  kinh: net('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M8 10.500l2 2 3.500-4"/>'),
  khien: net('<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>'),
};
// Lời mời ly trà đá: chỉ có trong Góc ba mẹ, sau phép tính, bé không thấy
const TRA_DA = `<details class="tra-da"><summary><i class="hn">${HINH_NHANH.ly}</i><span><b>Nếu ba mẹ thấy trang web hữu ích, có thể mời tác giả một ly trà đá nhé 😊</b><small>Không mời cũng không sao, bé học vui là được rồi!</small></span><em class="nut vien"><span class="mo">Xem mã</span><span class="dong">Đóng lại</span></em></summary><div><img src="hinh/ma-tra-da.png" width="720" height="871" loading="lazy" alt="Mã VietQR của tác giả, ngân hàng TPBank"><div><p>Ba mẹ mở ứng dụng ngân hàng, quét mã này. Mời bao nhiêu tuỳ ba mẹ.</p><p>Đang xem trên điện thoại? Ba mẹ lưu ảnh mã về máy, rồi chọn ảnh đó trong mục quét mã của ứng dụng ngân hàng.</p><a class="nut vien" href="hinh/ma-tra-da.png" download="ly-tra-da-be-tu-duy.png">Lưu ảnh mã</a></div></div></details>`;
const nhanh = (ten, ben, trong, them = "", hinh = "") => `<details class="nhanh" ${them}><summary>${hinh ? `<i class="hn">${HINH_NHANH[hinh]}</i>` : ""}<span>${ten}</span>${ben ? `<em>${ben}</em>` : ""}</summary><div class="trong">${trong}</div></details>`;
function baMe(mo) {
  thu = null; const muc = mo?.n ?? "kq"; moc("ba-me", { mo });
  const be = () => (S.ten ? esc(S.ten) : "Bé"), beGiua = () => (S.ten ? esc(S.ten) : "bé"), L = (j) => "ABCD"[j];
  const ds = DANH_MUC.map((d) => ({ ...d, lan: cacLan(S.bai[d.ma]?.lan, d.soCau), dang: daLam(S.bai[d.ma]?.tl) })), lam = ds.filter((d) => d.lan.length || d.dang), chua = ds.length - lam.length;
  const theBm = (d) => `<button class="the-chuyen" data-xem="${d.ma}"><span class="anh"><img src="hinh/${d.tranh}" alt="" loading="lazy"></span><small>Đề ${d.so}</small><b lang="en">${d.ten}</b><span>${d.tenVi}</span><progress class="an" max="1" value="0" aria-hidden="true"></progress><u>${diem(d)}${BT.tiep}</u></button>`, diem = (d) => (d.lan.length ? `Lần 1: ${d.lan[0].dung}/${d.soCau}` : d.dang ? `Đang làm ${d.dang}/${d.soCau}` : "Chưa làm");
  const thanh = (n, so) => `<meter min="0" max="${so}" value="${n}"></meter>`;
  const kqDe = (d) => `${d.lan.length ? `<table><tbody>${d.lan.map((l, k) => `<tr><th>Lần ${l.n}</th><td>${thanh(l.dung, d.soCau)}</td><td>${l.sua ? `làm lại ${l.sua} câu chưa đúng, nay ` : ""}<b>${l.dung}/${d.soCau}</b> tự làm đúng${l.giup ? `, thêm ${l.giup} câu nhờ gợi ý` : ""}, ${k ? "thêm" : "được"} ${saoSo(diemGom(d, d.lan.slice(0, k + 1)) - diemGom(d, d.lan.slice(0, k)))}<small>${ngay(l.luc)}</small></td></tr>`).join("")}</tbody></table>` : ""}${d.dang && !S.bai[d.ma].xong ? `<p>${be()} đang làm ${d.lan.length ? "lại " : ""}đề này, xong ${d.dang}/${d.soCau} câu. Ba mẹ rủ con làm nốt ${d.soCau - d.dang} câu nhé, mỗi lần một chặng cũng được.</p>` : ""}<button class="nhe toi" data-xoa="${d.ma}">Xoá kết quả đề này</button>`;
  // Ba mẹ đi làm về mệt: mở đề ra là thấy hết, mỗi câu chỉ ba dòng (câu hỏi, đáp án, cách chỉ con), không phải bấm mở từng câu
  const cauCay = (m, c, i, t) => { const d = c.chon[c.dung], ten = typeof d.en === "string" && d.so === undefined ? d.en.replace(/\.$/, "") : d.so; return `<div class="cau-bm ${t && !t.dung ? "sai" : ""}"><h5>Câu ${i + 1}. <span lang="en">${esc(c.en)}</span>${t === null ? `<b class="nhan can">Con để sau</b>` : !t ? "" : t.dung ? `<b class="nhan tot">${t.giup ? "Đúng, có gợi ý" : "Đúng"}</b>` : `<b class="nhan can">Cần ôn</b>`}</h5><p class="dich">${esc(c.vi)}</p>
    ${c.tuDo ? `<p><b>Câu này chọn gì cũng được.</b> ${t ? `${be()} chọn: <span lang="en">${esc(c.chon[t.chon]?.en ?? "")}</span>. ` : ""}${esc(c.giaiVi)}</p><p class="meo"><b>Trò chuyện với con:</b> ${esc(c.neuSai)}</p></div>` : `<p><b>Đáp án ${L(c.dung)}${ten === undefined ? "" : `: <span lang="en">${esc(ten)}</span>`}.</b> ${t && !t.dung && t.chon >= 0 ? `${be()} chọn ${L(t.chon)}. ` : ""}${esc(c.giaiVi)}</p><p class="meo"><b>Cách chỉ con:</b> ${esc(c.neuSai)}</p></div>`}`; };
  const cayDe = (m, tl) => { let n = 0; return m.chang.map((h, j) => { const dau = n, cau = m.cau.slice(n, n += h.so); return `<h4 class="chang-bm c${j}">${HINH_CHANG[j]} Chặng ${j + 1}: ${h.ten}</h4><div class="luoi-bm">${cau.map((c, k) => cauCay(m, c, dau + k, tl[dau + k])).join("")}</div>`; }).join("") + `<p class="meo"><b>Việc nhỏ hôm nay:</b> ${esc(m.nhiemVu.vi)}</p><button class="nhe toi" data-in="${m.ma}">In đáp án đề này</button>`; };
  // Nhật ký học: con tự chơi lúc ba mẹ đi làm, tối về ba mẹ mở ra là thấy từng ngày con làm gì và câu nào cần chỉ lại
  const nhatKy = new Map(), them = (d, l) => { const t = new Date(l.luc); if (!l.luc || isNaN(t)) return; const k = t.toDateString(); if (!nhatKy.has(k)) nhatKy.set(k, []); nhatKy.get(k).push({ ...l, d, t }); };
  for (const d of ds) { d.lan.forEach((l) => them(d, l)); const b = S.bai[d.ma]; if (b?.tl.length && !b.xong) them(d, { luc: b.luc, dang: true, kq: b.tl.map((t) => (!t ? "-" : !t.dung ? "0" : t.giup ? "g" : "1")).join(""), chon: b.tl.map((t) => t?.chon ?? "-").join(""), voi: soVoi(b.tl) }); }
  const cacNgay = [...nhatKy.values()].map((n) => n.sort((a, b) => a.t - b.t)).sort((a, b) => b[0].t - a[0].t).slice(0, 7);
  const tenNgay = (t) => { const k = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 864e5); return k === 0 ? "Hôm nay" : k === 1 ? "Hôm qua" : `Ngày ${ngay(t)}`; };
  const deNgay = (n) => [...new Set(n.map((x) => x.d.ma))].map((ma) => n.filter((x) => x.d.ma === ma));
  const gio = (t) => t.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  const moNgay = async (n) => (await Promise.all(deNgay(n).map(async (x) => {
    const m = (await import(`./de/${x[0].d.ma}.js`)).default, d = x[0].d, cuoi = x.at(-1), sai = [...cuoi.kq].map((k, i) => (k === "0" ? i : -1)).filter((i) => i >= 0), sua = m.cau.map((_, i) => i).filter((i) => cuoi.kq[i] > "0" && x.some((l) => l.kq[i] === "0"));
    return `<div class="ngay-de"><h4>Level ${d.cap}, Đề ${d.so}. <span lang="en">${d.ten}</span></h4><ul class="gio">${x.map((l) => `<li><b>${gio(l.t)}</b> ${l.dang ? `chưa hoàn thành, mới xong ${l.kq.replaceAll("-", "").length}/${d.soCau} câu${l.kq.includes("-") ? `, để sau câu ${[...l.kq].flatMap((k, i) => (k === "-" ? [i + 1] : [])).join(", ")}` : ""}` : `lần ${l.n}: ${l.sua ? `làm lại ${l.sua} câu chưa đúng, nay ` : ""}tự làm đúng ${l.dung}/${d.soCau}${l.giup ? `, thêm ${l.giup} câu nhờ gợi ý` : ""}`}</li>`).join("")}</ul>
      ${cuoi.voi >= VOI_NHAC ? `<p class="voi"><b>Có ${cuoi.voi} câu con chọn sai khi cô chưa đọc xong câu hỏi.</b> Có thể con đang vội hoặc đã mệt. Lần sau ba mẹ ngồi cạnh con một chặng, hoặc cho con nghỉ rồi làm tiếp nhé.</p>` : ""}${sua.length ? `<p class="tot">Khi làm lại đã đúng thêm câu ${sua.map((i) => i + 1).join(", ")}. Ba mẹ khen ${beGiua()} nhé!</p>` : ""}${sai.length ? `<p><b>Ba mẹ cùng ${beGiua()} xem lại ${sai.length} câu:</b></p><div class="luoi-bm">${sai.map((i) => cauCay(m, m.cau[i], i, { dung: false, chon: cuoi.chon ? +cuoi.chon[i] : -1 })).join("")}</div>` : /[1g]/.test(cuoi.kq) ? `<p class="tot">${cuoi.dang ? "Các câu đã làm đều đúng." : "Không còn câu nào sai."} Ba mẹ ôm ${beGiua()} một cái nhé!</p>` : ""}</div>`;
  }))).join("");
  const homNay = cacNgay[0] && tenNgay(cacNgay[0][0].t) === "Hôm nay" ? deNgay(cacNgay[0]).length : 0;
  const l1 = lam.filter((d) => d.lan.length), tong = l1.reduce((a, d) => a + d.lan[0].dung, 0), het = l1.reduce((a, d) => a + d.soCau, 0);
  const can = l1.reduce((a, d) => a + d.soCau - d.lan.at(-1).dung - d.lan.at(-1).giup, 0);
  const TAB = { kq: ["Kết quả của bé", homNay ? `Hôm nay làm ${homNay} đề` : lam.length ? `${lam.length} đề đã mở` : "Chưa có kết quả", "mam"], qua: ["Phần thưởng", S.qua.ds.length ? `${S.qua.ds.length} mục tiêu đang chờ` : "Ba mẹ tự đặt, tự tặng bé", "qua"], da: ["Đáp án và mẹo ôn", `${ds.length} đề, từng câu một`, "sach"], cd: ["Cài đặt", "Đổi tên, thêm bé, xoá bé", "rang"], vt: ["Về trang này", "Lộ trình, nguồn, cách tặng ngôi sao", "dom"] };
  const trong = {
    kq: () => (cacNgay.length ? `<div class="tam nhat-ky"><h3>Nhật ký học</h3><p class="dich">${be()} tự chơi lúc ba mẹ bận cũng được. Tối về, ba mẹ xem ở đây rồi chỉ lại câu còn sai.</p>${cacNgay.map((n, i) => nhanh(tenNgay(n[0].t), `${deNgay(n).length} đề`, "<p>Đang mở...</p>", `data-ngay="${i}"`)).join("")}</div>` : "") + (lam.length ? `<div class="tam"><h3>Kết quả từng đề</h3><p class="dich">Bấm vào một cấp độ để xem mọi đề của cấp độ đó.</p>${oLevel()}</div>` : `<div class="sap-co"><img src="hinh/dom-vui.webp" alt=""><b>Chưa có kết quả</b><p>Khi ${beGiua()} làm xong một đề, kết quả sẽ hiện ở đây.</p><button class="nut" data-di="kho">Chọn đề cho bé</button></div>`) + (l1.length ? `<p class="dich">Lần 1 cho thấy bé tự làm được tới đâu, các lần sau cho thấy bé tiến bộ. Mỗi câu chỉ được tặng ngôi sao một lần: làm lại mà đúng câu từng sai thì có thêm ngôi sao cho câu đó.${chua ? ` Còn ${chua} đề chưa làm.` : ""}</p>` : ""),
    da: () => `<div class="tam"><h3>Đáp án và mẹo ôn</h3><p class="dich">Bấm vào một cấp độ, rồi chọn đề. Mỗi câu có đáp án và cách chỉ con, in ra giấy được.</p>${oLevel()}</div>`,
    qua: () => {
      const s = soDiem(), ds = S.qua.ds, sua = ds[mo?.sua] ? mo.sua : -1, them = sua < 0 && (!ds.length || mo?.them) && ds.length < TOI_DA_QUA;
      const don = (q) => `<form class="dat-qua"><h4>${q ? "Sửa mục tiêu" : "Mục tiêu mới"}</h4><label for="mon">Phần thưởng</label><input id="mon" maxlength="40" autocomplete="off" required placeholder="Ví dụ: Cùng ba mẹ làm bánh" value="${q ? esc(q.ten) : ""}"><div class="goi-y" role="group" aria-label="Gợi ý phần thưởng"></div><label for="can">Bao nhiêu ngôi sao thì được quà?</label><input id="can" type="number" inputmode="numeric" min="1" max="2000" step="1" required placeholder="Ba mẹ tự đặt, ví dụ 60" value="${q?.can ?? ""}"><p class="uoc">Làm đúng hết một đề cấp độ 1 được ${saoSo(diemDe(1))}, cấp độ 3 được ${saoSo(diemDe(3))}, cấp độ 5 được ${saoSo(diemDe(5))}.</p><div class="hang-nut"><button class="nut">${q ? "Lưu" : "Đặt mục tiêu"}</button>${ds.length ? `<button type="button" class="nut vien" data-v="thoi">Thôi</button>` : ""}</div></form>`;
      const the = (q, i) => { const du = s >= q.can; return `<li class="${du ? "du" : ""}"><p>${BT.qua}<span><b>${esc(q.ten)}</b><small>${du ? "Đủ ngôi sao rồi, ba mẹ tặng bé nhé!" : `Cần ${saoSo(q.can)}, còn ${saoSo(q.can - s)}`}</small></span></p><progress max="${q.can}" value="${Math.min(s, q.can)}" aria-label="${Math.min(s, q.can)} trên ${q.can} ngôi sao"></progress><div class="hang-nut"><button class="nut" data-tang="${i}" ${du ? "" : "disabled"}>Đã tặng bé</button><button class="nut vien" data-sua="${i}" aria-label="Sửa mục tiêu ${esc(q.ten)}">Sửa</button><button class="nut vien" data-bo="${i}" aria-label="Bỏ mục tiêu ${esc(q.ten)}">Bỏ</button></div></li>`; };
      return `<div class="tam"><h3>Mục tiêu của ${beGiua()}</h3><p>${be()} đang có <b>${saoSo(s)}</b>. ${ds.length ? `Các mục tiêu dùng chung số ngôi sao này, tặng món nào thì trừ ngôi sao của món đó.` : `Ba mẹ đặt được tới ${TOI_DA_QUA} mục tiêu, từ món nhỏ tới món lớn.`} Quà do ba mẹ tự chuẩn bị và tặng bé, trang chỉ đếm ngôi sao giúp.</p>
        ${ds.length ? `<ul class="muc-tieu">${ds.map((q, i) => (i === sua ? `<li class="dang-sua">${don(q)}</li>` : the(q, i))).join("")}</ul>` : ""}${them ? don() : sua >= 0 ? "" : ds.length < TOI_DA_QUA ? `<button class="nut" data-v="them">Thêm mục tiêu</button>` : `<p class="uoc">Đã đủ ${TOI_DA_QUA} mục tiêu. Tặng hoặc bỏ bớt một món thì đặt thêm được.</p>`}
        ${ds.length && ds[0].can > s ? `<p class="om">${BT.tim}<span><b>Con chưa tới đích, ba mẹ ôm con một cái nhé!</b><small>Khen con đã cố gắng, rồi cùng con làm tiếp.</small></span></p>` : ""}</div>
      <div class="tam"><h3>Mỗi câu được mấy ngôi sao?</h3><p>Câu càng khó, cấp độ càng cao thì càng nhiều ngôi sao. Bé làm lại đề, sửa đúng câu nào từng sai thì có thêm ngôi sao cho câu đó, câu đã có ngôi sao thì không cộng lại.</p>${bangDiem()}</div>
      ${S.qua.da.length ? `<div class="tam"><h3>Đã tặng</h3><ul class="da-tang">${[...S.qua.da].reverse().map((x) => `<li>${BT.qua}<span>${esc(x.ten)}</span><small>${saoSo(x.can)}${ngay(x.luc) ? `, ${ngay(x.luc)}` : ""}</small></li>`).join("")}</ul></div>` : ""}
      <div class="tam"><h3>Thưởng thế nào cho tốt</h3><ul><li>Con chưa đạt mục tiêu? Ba mẹ ôm con một cái nhé. Cái ôm không cần đổi bằng ngôi sao.</li><li>Quà càng to càng cần nhiều ngôi sao. Câu khó và cấp độ cao mới cho nhiều ngôi sao, nên bé phải tập trung và cố gắng.</li><li>Đã hứa thì giữ lời khi bé đủ ngôi sao.</li><li>Khen việc bé cố gắng làm lại, không chỉ khen câu đúng.</li></ul></div>`;
    },
    cd: () => `<div class="tam"><h3>${S.khac.length ? "Các bé trong nhà" : "Tên của bé"}</h3><p>Đóm sẽ gọi bé bằng tên này. Nhà có hai, ba bé cùng chơi thì thêm mỗi bé một tên: bài đã làm, ngôi sao và phần thưởng của từng bé được giữ riêng. Bấm vào con vật cạnh tên để đổi con khác.</p>
        ${cacBe().map((b) => `<form class="ten be" data-ten="${b.stt}"><button type="button" class="doi-con" data-doi-con="${b.stt}" aria-expanded="${mo?.con === b.stt}" aria-label="Đổi con vật của ${esc(tenBe(b))}">${hinhBe(b)}</button><input maxlength="20" autocomplete="off" aria-label="Tên bé ${b.stt + 1}" placeholder="${S.khac.length ? `Bé ${b.stt + 1}` : "Nhập tên con ở đây"}" value="${esc(b.ten)}"><span class="hang-nut"><button class="nut">Lưu</button>${S.khac.length || b.ten || Object.keys(b.bai).length ? `<button type="button" class="nut xoa" data-xoa-be="${b.stt}" aria-label="Xoá ${esc(tenBe(b))}">Xoá</button>` : ""}</span></form>${mo?.con === b.stt ? luoiCon(b, conBe(b)) : ""}`).join("")}
        ${S.khac.length + 1 >= TOI_DA_BE ? `<p class="uoc">Đã đủ ${TOI_DA_BE} bé trên máy này.</p>` : mo?.themBe ? `<form class="ten be" data-ten="moi"><img src="hinh/nho/${conTrong()}.webp" alt=""><input maxlength="20" autocomplete="off" required aria-label="Tên bé mới" placeholder="Tên bé mới"><span class="hang-nut"><button class="nut">Thêm</button><button type="button" class="nut vien" data-v="thoi-be">Thôi</button></span></form><p class="uoc">Bé thích con vật nào? Bấm vào con đó.</p>${luoiCon(null, conTrong())}` : `<button class="nut vien" data-v="them-be">Thêm một bé</button>`}
        <small class="bao-ten" aria-live="polite">${mo?.bao ?? "Tên và kết quả chỉ lưu trên máy này."}</small></div>`,
    vt: () => timHieu(nhanh, DANH_MUC.length, true),
  }[muc]();
  khung("ba-me", `<section class="bia"><div class="rong"><div><h1>Góc ba mẹ</h1><p>Xem bé làm thế nào, câu nào cần ôn và ôn ra sao.</p></div><dl><div><dt>Đề đã xong</dt><dd>${l1.length}<small>/${ds.length}</small></dd></div><div><dt>Tự làm đúng lần đầu</dt><dd>${tong}<small>/${het}</small></dd></div><div><dt>Ngôi sao đang có</dt><dd>${soDiem()}</dd></div><div><dt>Câu cần ôn</dt><dd>${can}</dd></div></dl></div></section>
    <section class="rong cay ba-me t-${muc}">${TRA_DA}${dayBe("Đang xem của bé nào?")}<div class="hang-the nam" role="group" aria-label="Mục trong Góc ba mẹ">${Object.entries(TAB).map(([m, [ten, phu, hinh]]) => `<button class="the-goc t-${m}" data-n="${m}" aria-pressed="${m === muc}"><span>${HINH_NHANH[hinh]}</span><b>${ten}</b><small>${phu}</small></button>`).join("")}</div>
      <div class="ruot">${trong}</div></section>`);
  ganBe(() => { const y = scrollY; baMe({ n: muc }); scrollTo(0, y); $(`[data-be="${S.stt}"]`)?.focus({ preventScroll: true }); });
  const veQua = (them = {}) => { luu(); const y = scrollY; baMe({ n: "qua", ...them }); scrollTo(0, y); }, moDon = (them) => { veQua(them); $("#mon").focus({ preventScroll: true }); $(".dat-qua").scrollIntoView({ block: "nearest" }); };
  if ($(".dat-qua")) {
    // gợi ý: chạm vào ô thì điền vào đơn, chạm bút thì sửa hoặc xoá ngay tại ô. Chỉ vẽ lại phần gợi ý nên chữ ba mẹ đang gõ trong đơn vẫn còn
    const veGoi = (dang = -1, ve) => {
      const g = S.qua.goi ?? QUA, doi = (ds) => { S.qua.goi = xepQua(ds); luu(); };
      $(".goi-y").innerHTML = g.map((q, i) => i === dang
        ? `<div class="o-goi sua"><label>Phần thưởng<input data-g="ten" maxlength="40" autocomplete="off" value="${esc(q.ten)}"></label><label>Số ngôi sao<input data-g="can" type="number" inputmode="numeric" min="1" max="2000" step="1" value="${q.can}"></label><div class="hang-nut"><button type="button" class="nut" data-g="luu">Lưu</button><button type="button" class="nut vien" data-g="xoa">Xoá</button><button type="button" class="nut vien" data-g="thoi">Thôi</button></div></div>`
        : `<div class="o-goi"><button type="button" data-goi="${i}">${esc(q.ten)}<small>${saoSo(q.can)}</small></button><button type="button" class="but-goi" data-but="${i}" aria-label="Sửa hoặc xoá gợi ý ${esc(q.ten)}">${BT.but}</button></div>`).join("") + (S.qua.goi ? `<button type="button" class="lay-lai">Lấy lại gợi ý ban đầu</button>` : "");
      $$("[data-goi]").forEach((b) => (b.onclick = () => { const q = g[b.dataset.goi]; $("#mon").value = q.ten; $("#can").value = q.can; }));
      $$("[data-but]").forEach((b) => (b.onclick = () => { veGoi(+b.dataset.but); $("[data-g=ten]").focus({ preventScroll: true }); $(".o-goi.sua").scrollIntoView({ block: "nearest" }); }));
      if ($(".lay-lai")) $(".lay-lai").onclick = () => { if (!confirm("Lấy lại các gợi ý ban đầu? Những gợi ý ba mẹ đã sửa sẽ mất.")) return; delete S.qua.goi; luu(); veGoi(); };
      if (dang >= 0) {
        const o = (k) => $(`[data-g=${k}]`), luuGoi = () => { const q = mon({ ten: o("ten").value, can: +o("can").value }); if (!q) return (o("ten").value.trim() ? o("can") : o("ten")).focus(); doi(g.map((x, i) => (i === dang ? { ten: q.ten, can: q.can } : { ...x }))); veGoi(-1, q.ten); };
        o("luu").onclick = luuGoi; o("thoi").onclick = () => veGoi(-1, g[dang].ten);
        o("xoa").onclick = () => { if (confirm(`Xoá gợi ý “${g[dang].ten}”?`)) { doi(g.filter((_, i) => i !== dang).map((x) => ({ ...x }))); veGoi(-1, ""); } };
        for (const k of ["ten", "can"]) o(k).onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); luuGoi(); } if (e.key === "Escape") { e.stopPropagation(); veGoi(-1, g[dang].ten); } };
      } else if (ve !== undefined) ($$("[data-but]").find((b) => g[b.dataset.but].ten === ve) ?? $("[data-but]") ?? $(".lay-lai"))?.focus({ preventScroll: true });
    };
    veGoi();
    $(".dat-qua").onsubmit = (e) => { e.preventDefault(); const q = mon({ ten: $("#mon").value, can: +$("#can").value }); if (!q) return; S.qua.ds.splice(mo?.sua ?? S.qua.ds.length, mo?.sua === undefined ? 0 : 1, q); xepQua(S.qua.ds); veQua(); };
  }
  const nutQua = { them: () => moDon({ them: true }), thoi: () => veQua() };
  for (const [v, lam] of Object.entries(nutQua)) if ($(`.ba-me [data-v=${v}]`)) $(`.ba-me [data-v=${v}]`).onclick = lam;
  $$("[data-sua]").forEach((b) => (b.onclick = () => moDon({ sua: +b.dataset.sua })));
  $$("[data-tang]").forEach((b) => (b.onclick = () => { const [q] = S.qua.ds.splice(+b.dataset.tang, 1); S.qua.da.push({ ...q, luc: new Date().toISOString() }); veQua(); }));
  $$("[data-bo]").forEach((b) => (b.onclick = () => { if (confirm(`Bỏ mục tiêu “${S.qua.ds[+b.dataset.bo].ten}”?`)) { S.qua.ds.splice(+b.dataset.bo, 1); veQua(); } }));
  $$("[data-n]").forEach((b) => (b.onclick = () => { const y = scrollY; baMe({ n: b.dataset.n }); scrollTo(0, y); $(`[data-n=${b.dataset.n}]`).focus({ preventScroll: true }); }));
  $$("[data-ngay]").forEach((e) => (e.ontoggle = async () => { if (!e.open || e.dataset.xong) return; e.dataset.xong = 1; try { $(".trong", e).innerHTML = await moNgay(cacNgay[e.dataset.ngay]); } catch { delete e.dataset.xong; $(".trong", e).innerHTML = "<p>Chưa tải được. Ba mẹ kiểm tra mạng, đóng lại rồi mở ra nhé.</p>"; } }));
  const xoaDe = (d) => { if (confirm(`Xoá mọi kết quả Level ${d.cap}, Đề ${d.so}? Lần làm tới sẽ được tính là lần 1.`)) { delete S.bai[d.ma]; luu(); baMe({ n: muc }); } };
  const luoiDe = (c) => { const k = ds.filter((d) => d.cap === c); cuaSo(`Level ${c}`, k.length ? `<div class="luoi-chuyen">${k.map(theBm).join("")}${conNua("Đề mới được bổ sung hàng tuần.")}</div>` : sapCo(c), `l${c}`); $$("[data-xem]").forEach((b) => (b.onclick = () => motDe(ds.find((d) => d.ma === b.dataset.xem)))); };
  const motDe = async (d) => {
    const ten = `Đề ${d.so}. <span lang="en">${d.ten}</span>`, lui = () => luoiDe(d.cap); let h = cuaSo(ten, "<p>Đang mở...</p>", `l${d.cap}`, lui);
    try {
      const m = (await import(`./de/${d.ma}.js`)).default, tl = soatTl(m, S.bai[m.ma]?.tl), cu = d.lan.at(-1)?.kq ?? ""; if (!h.isConnected) return;
      h = cuaSo(ten, `<p class="dich">${d.tenVi}</p>${d.lan.length || d.dang ? `<div class="tam">${kqDe(d)}</div>` : ""}${cayDe(m, tl.length ? tl : [...cu].map((k) => ({ dung: k !== "0", giup: k === "g" })))}`, `l${d.cap}`, lui); // đang làm lại thì vẫn thấy câu cần ôn của lần trước
      $("[data-in]", h).onclick = () => inDe(h, `Level ${d.cap}, Đề ${d.so}. ${d.ten}`); const x = $("[data-xoa]", h); if (x) x.onclick = () => xoaDe(d);
    } catch { if (h.isConnected) $(".ruot-cs", h).innerHTML = "<p>Chưa tải được. Ba mẹ kiểm tra mạng, đóng cửa sổ rồi mở lại nhé.</p>"; }
  };
  $$("[data-cap]").forEach((b) => (b.onclick = () => luoiDe(+b.dataset.cap)));
  if (muc === "cd") {
    const veCd = (bao, them = {}) => { luu(); const y = scrollY; baMe({ n: "cd", bao: luuDuoc ? bao : "Trình duyệt không cho lưu.", ...them }); scrollTo(0, y); };
    $$("[data-ten]").forEach((f) => (f.onsubmit = (e) => {
      e.preventDefault(); const ten = $("input", f).value.trim().slice(0, 20), moi = f.dataset.ten === "moi", b = moi ? null : cacBe().find((x) => x.stt === +f.dataset.ten);
      if (moi && !ten) return; if (ten && cacBe().some((x) => x !== b && x.ten.toLowerCase() === ten.toLowerCase())) { $(".bao-ten").textContent = `Đã có bé tên ${ten}. Ba mẹ thêm một chữ cho khác nhé.`; return; }
      if (moi) S.khac.push({ ...soatBe({ ten, stt: choTrong(), con: $(".luoi-con [aria-pressed=true]")?.dataset.con }), ten }); else b.ten = ten; veCd(moi ? `Đã thêm ${esc(ten)}. Ở trang chủ, mỗi bé bấm vào tên mình rồi chơi.` : "Đã lưu.");
    }));
    if ($("[data-v=them-be]")) $("[data-v=them-be]").onclick = () => { veCd("Mỗi bé một tên khác nhau nhé.", { themBe: true }); $("[data-ten=moi] input").focus(); };
    $$("[data-doi-con]").forEach((n) => (n.onclick = () => veCd("Bé thích con vật nào? Bấm vào con đó.", mo?.con === +n.dataset.doiCon ? {} : { con: +n.dataset.doiCon })));
    $$(".ba-me [data-con]").forEach((n) => (n.onclick = () => {
      if (mo?.con !== undefined) { cacBe().find((x) => x.stt === mo.con).con = n.dataset.con; return veCd("Đã đổi con vật."); }
      $$(".ba-me [data-con]").forEach((x) => x.setAttribute("aria-pressed", x === n)); $("[data-ten=moi] img").src = `hinh/nho/${n.dataset.con}.webp`;
    }));
    if ($("[data-v=thoi-be]")) $("[data-v=thoi-be]").onclick = () => veCd();
    $$("[data-xoa-be]").forEach((n) => (n.onclick = async () => {
      const b = cacBe().find((x) => x.stt === +n.dataset.xoaBe); if (!confirm(S.khac.length ? `Xoá ${tenBe(b)} và mọi kết quả của bé này trên máy? Xoá rồi thì không lấy lại được.` : "Xoá tên bé và mọi kết quả trên máy này? Xoá rồi thì không lấy lại được.")) return;
      if (b !== S) S.khac = S.khac.filter((x) => x !== b); else if (S.khac.length) { await doiBe(cacBe().find((x) => x !== b).stt); S.khac = S.khac.filter((x) => x.stt !== b.stt); } else S = { ...soatBe({ de: de.ma, nhac: S.nhac }), khac: [] };
      veCd("Đã xoá.");
    }));
  }
  const b = muc === "kq" && $("[data-ngay]"); if (b) b.open = true;
}
// In một đề: chép nội dung cửa sổ ra một tờ riêng, chỉ tờ đó lên giấy, in xong thì bỏ
function inDe(h, ten) {
  const to = document.createElement("div"); to.className = "to-in"; to.innerHTML = `<h1>${ten}</h1>${$(".ruot-cs", h).innerHTML}`; document.body.append(to);
  addEventListener("afterprint", () => to.remove(), { once: true }); print();
}
const xin = new URLSearchParams(location.search).get("de"); // betuduy.com/?de=de-02 mở thẳng một đề
async function batDau() {
  try { await moDe(coDe(xin) ? xin : S.de); trangChu(); }
  catch { ve(`<section class="chuyen"><div class="cong"><h1>Chưa tải được</h1><p>Ba mẹ kiểm tra mạng rồi bấm thử lại nhé.</p><button class="di chu">Thử lại</button></div></section>`, "dem"); $(".di").onclick = () => location.reload(); }
}
batDau();
// Lần sau mở trang, khung và hình lấy ngay từ máy, bản mới tải ở phía sau. Vừa có bản mới mà bé còn ở trang chủ, chưa chạm gì thì mở luôn bản mới. Trên localhost không cất để sửa là thấy ngay
if (navigator.serviceWorker && location.hostname !== "localhost") {
  const coSan = !!navigator.serviceWorker.controller; let cham = false;
  addEventListener("pointerdown", () => (cham = true), { once: true }); addEventListener("keydown", () => (cham = true), { once: true });
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (coSan && !cham && $(".dong-chao")) location.reload(); });
  navigator.serviceWorker.register("giu-hinh.js", { updateViaCache: "none" }).catch(() => {});
}
