// Phần giới thiệu, cách chơi ở trang chủ và các mục giải thích dưới đáy trang.
// Nguồn chỉ ghi những văn bản đã thật sự dùng để soạn đề. Trang chủ không đặt liên kết ra ngoài vì bé có thể chạm nhầm; liên kết chỉ có trong Góc ba mẹ.
import { diemChang, diemDe } from "./danh-muc.js";
const CHU_DE = [["Toán tư duy", "block"], ["Kỹ năng, an toàn", "wash-hands"], ["Màu sắc, số", "crayon"], ["Hình, quy luật", "star"], ["Động vật", "elephant"], ["Gia đình, bạn bè", "family"]];
const NGUON = [
  ["Bộ chuẩn phát triển trẻ em 5 tuổi, Quyết định 4222/QĐ-BGDĐT ngày 27/12/2024", "Phạm vi số và các dạng toán: tách, gộp, so sánh, thêm, bớt trong phạm vi 10; hình; quy tắc sắp xếp; vị trí.", "https://hoatieu.vn/phap-luat/quyet-dinh-4222-qd-bgddt-2024-228061"],
  ["Chương trình làm quen với tiếng Anh cho trẻ mẫu giáo, Thông tư 50/2020/TT-BGDĐT", "Chọn từ quen thuộc, số từ 1 đến 10 và câu ngắn vừa sức bé.", "https://luatvietnam.vn/giao-duc/thong-tu-50-2020-tt-bgddt-chuong-trinh-lam-quen-voi-tieng-anh-danh-cho-tre-em-mau-giao-200155-d1.html"],
  ["Luật Trật tự, an toàn giao thông đường bộ, Điều 30", "Trẻ dưới 7 tuổi qua đường phải có người lớn dẫn dắt.", "https://xaydungchinhsach.chinhphu.vn/toan-van-luat-trat-tu-an-toan-giao-thong-duong-bo-119240909105718285.htm"],
  ["Nghiên cứu của Fisher và cộng sự (2014) về trang trí lớp học và sự tập trung của trẻ mẫu giáo", "Lý do tranh trong câu hỏi đứng yên và ít chi tiết thừa. Áp dụng từ lớp học sang màn hình là suy luận của chúng tôi.", "https://pubmed.ncbi.nlm.nih.gov/24855019/"],
  ["Trung tâm Bảo vệ Trẻ em Canada (MissingKids.ca)", "Dạy con khi bị lạc: đứng yên tại chỗ, gọi to ba mẹ, không đi theo ai.", "https://missingkids.ca/en/how-can-we-help/lost-child/prevention/"],
];
export const LEVEL = [
  [1, "Trong phạm vi 5", "Nhìn kỹ rồi chọn, mỗi câu nghĩ một bước", "Có mấy quả táo?"],
  [2, "Trong phạm vi 8", "Thêm, bớt, quy luật, tìm đường", "Có 7 cái bánh, Gấu ăn 2, còn mấy cái?"],
  [3, "Trong phạm vi 10", "Mỗi câu nghĩ hai bước, tìm vật bị che", "Có 10 con chim, thấy 6 con, mấy con đang trốn?"],
  [4, "Trong phạm vi 10, tập đếm đến 15", "Ít gợi ý hơn, chọn một trong 4 đáp án", "Ba con ếch có tất cả mấy con mắt?"],
  [5, "Trong phạm vi 10, tập đếm đến 20", "Ghép nhiều manh mối để suy luận", "Gấu cao hơn Thỏ, Thỏ cao hơn Mèo. Ai thấp nhất?"],
];

export const TEN_CHANG = ["Khởi động", "Khám phá", "Toả sáng", "Kết thúc"];
export const bangDiem = () => `<table class="bang-diem"><thead><tr><th>Level</th>${TEN_CHANG.map((t) => `<th>${t}</th>`).join("")}<th>Cả đề</th></tr></thead><tbody>${LEVEL.map(([n]) => `<tr><th>${n}</th>${TEN_CHANG.map((_, c) => `<td>${diemChang(+n, c)}</td>`).join("")}<td><b>${diemDe(+n)}</b></td></tr>`).join("")}</tbody></table>`;

// Các nhánh bấm để mở, dùng chung cho đáy trang chủ và Góc ba mẹ
export const timHieu = (nhanh, soDe, lienKet) => [
  nhanh("Lộ trình 5 level", "", `<table><thead><tr><th>Level</th><th>Bé đếm và tính</th><th>Bé tập gì</th></tr></thead><tbody>${LEVEL.map((l) => `<tr><td><b>${l[0]}</b></td><td>${l[1]}</td><td>${l[2]}<small>Ví dụ: ${l[3]}</small></td></tr>`).join("")}</tbody></table><p>Hiện có ${soDe} đề, vừa sức bé 5-6 tuổi, đề mới được thêm dần. Bé 6 tuổi có thể bắt đầu từ Level 2. Dự kiến mỗi level có khoảng 100 đề, kể thành nhiều chuyện để bé khám phá. Đề làm quen cho bé 3-4 tuổi sẽ được bổ sung sau.</p><p>Các mốc này là dự kiến và sẽ chỉnh theo kết quả bé làm thật.</p>`, `id="lo-trinh"`, "duong"),
  nhanh("Một đề gồm những gì", "", `<p>Mỗi đề là một câu chuyện có 12 câu hỏi, chia 4 chặng:</p><ul><li><b>Khởi động:</b> 3 câu nhẹ để làm quen.</li><li><b>Khám phá:</b> 4 câu nhìn, đếm, so sánh.</li><li><b>Toả sáng:</b> 3 câu cần nghĩ kỹ nhất.</li><li><b>Kết thúc:</b> 2 câu về kỹ năng sống.</li></ul><p>Mỗi câu có 3 đáp án, level 4 và 5 có 4 đáp án. Xong mỗi chặng, một mảnh tranh mở ra.</p>`, `id="mot-de"`, "sach"),
  nhanh("Cách tính điểm", "", `<p>Mỗi câu bé chọn một lần rồi sang câu khác. Chưa nghĩ ra thì bé bấm Để sau, bấm số câu để quay lại lúc nào cũng được, cuối mỗi chặng Đóm cũng rủ làm nốt, làm đúng vẫn đủ điểm. Câu đúng nhờ gợi ý được ghi riêng.</p><p><b>Điểm mỗi câu</b> tuỳ độ khó và Level, trả lời sai không bị trừ:</p>${bangDiem()}<p><b>Làm lại để gom thêm.</b> Bé làm lại đề bao nhiêu lần cũng được. Câu nào lần trước sai mà lần này đúng thì được cộng điểm câu đó. Câu đã có điểm rồi thì không cộng nữa, lỡ làm sai cũng không mất điểm.</p><p><b>Dùng điểm:</b> ba mẹ đặt một phần thưởng, đủ điểm thì tặng bé, trang sẽ trừ số điểm đó. Sau này điểm còn đổi được giờ chơi trong kho trò chơi.</p><p>Bé chỉ thấy số điểm đã gom và nghe lời khen hoặc động viên. Ba mẹ xem câu đúng, câu cần ôn trong Góc ba mẹ.</p>`, `id="cach-cham"`, "sao"),
  nhanh("Nguồn tham khảo", "", `<ul>${NGUON.map(([ten, dung, url]) => `<li><b>${lienKet ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${ten}</a>` : ten}.</b> ${dung}</li>`).join("")}</ul><p>Câu hỏi và hình được soạn mới. Các nguồn trên là căn cứ để soạn đề, không có nghĩa là cơ quan hay tác giả nào đã công nhận trang này.</p>${lienKet ? "" : `<p>Liên kết tới từng nguồn nằm trong Góc ba mẹ.</p>`}`, `id="nguon"`, "la"),
].join("");

export const gioiThieu = (nhanh, BT, soDe, HINH) => `
  <section class="rong muc" id="hoc-gi"><header><div><h2>Bé học được gì?</h2><p>Những câu chuyện nhỏ có câu đố. Bé nghe câu hỏi tiếng Anh, nhìn tranh rồi chọn đáp án. Các chủ đề được đưa dần vào từng đề.</p></div></header>
    <ul class="chu-de">${CHU_DE.map(([t, h], i) => `<li class="c${i % 4}"><span><img src="hinh/nho/${h}.webp" alt="" loading="lazy"></span>${t}</li>`).join("")}</ul></section></div>
  <section class="rong muc" id="cach-choi"><header><div><h2>Cách chơi</h2><p>Nhớ bật tiếng. Lần đầu ba mẹ ngồi cùng, sau đó con tự chơi được.</p></div></header><ol class="cach-choi">
    <li class="c0"><div class="canh-choi nghe"><img src="hinh/dom-vui.webp" alt="" loading="lazy"><span>${BT.loa}</span></div><b>1. Nghe</b><p>Chạm loa để nghe cô đọc. Chạm ${BT.rua} để nghe chậm.</p></li>
    <li class="c1"><div class="canh-choi nghi"><img src="hinh/nho/tho.webp" alt="" loading="lazy"><span>${BT.den}</span></div><b>2. Nghĩ</b><p>Nhìn kỹ tranh. Cần giúp thì chạm bóng đèn.</p></li>
    <li class="c2"><div class="canh-choi chon-thu">${["butterfly", "star", "heart"].map((h) => `<i><img src="hinh/nho/${h}.webp" alt="" loading="lazy"></i>`).join("")}</div><b>3. Chọn</b><p>Mỗi câu chọn một lần. Chưa nghĩ ra thì bấm Để sau, lát nữa Đóm rủ bạn làm nốt.</p></li>
    <li class="c3"><div class="canh-choi mo-tranh">${[0, 1, 2, 3].map((i) => `<i style="--bx:${(i % 2) * 100}%;--by:${Math.floor(i / 2) * 100}%;--i:${i}"></i>`).join("")}</div><b>4. Mở tranh</b><p>Xong mỗi chặng, một mảnh tranh hiện ra. Câu đúng được điểm, câu khó nhiều điểm hơn.</p></li></ol></section>
  <section class="cho-ba-me"><div class="rong hai-cot"><div class="muc"><header><div><h2>Dành cho ba mẹ</h2><p>Ba mẹ bận? Con tự nghe, tự chơi được. Tối về, ba mẹ xem hôm nay con làm gì và chỉ lại câu còn sai.</p></div></header><div class="ba-the">
    ${[["kq", "mam", "Kết quả của bé", "Mỗi lần làm đúng mấy câu, được mấy điểm."], ["qua", "qua", "Phần thưởng", "Ba mẹ chọn món quà, bé gom đủ điểm thì tặng."], ["da", "sach", "Đáp án và mẹo ôn", "Lời giải từng câu, kèm cách nói chuyện với bé."]].map(([d, h, t, m]) => `<button data-di="${d}"><i>${HINH[h]}</i><b>${t}</b><span>${m}</span><u>Mở ${BT.tiep}</u></button>`).join("")}</div></div>
  <div class="muc" id="tim-hieu"><header><div><h2>Tìm hiểu thêm</h2></div></header><div class="hoi-dap">${timHieu(nhanh, soDe, false)}</div></div></div></section>`;

const CHAN = [["Cho bé", [["nha", "", "Trang chủ"], ["kho", "", "Chọn chuyện"], ["den", "cach-choi", "Cách chơi"]]], ["Cho ba mẹ", [["kq", "", "Kết quả của bé"], ["qua", "", "Phần thưởng"], ["da", "", "Đáp án và mẹo ôn"]]], ["Về trang này", [["den", "lo-trinh", "Lộ trình 5 level"], ["den", "cach-cham", "Cách tính điểm"], ["den", "nguon", "Nguồn tham khảo"]]]];
export const chanTrang = () => `<footer class="chan"><svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60V34C200 4 380 4 600 28s420 24 600-8v40z"/></svg><div><div class="rong"><div class="gt"><p class="logo"><img src="hinh/bieu-tuong.png" alt=""><b>Bé <i>Tư Duy</i></b></p><p>Câu đố tư duy và kỹ năng sống bằng tiếng Anh cho bé <span class="lien">3-6 tuổi</span>.</p></div>${CHAN.map(([t, ds]) => `<div><h3>${t}</h3>${ds.map(([d, den, ten]) => `<button data-di="${d}" ${den ? `data-den="${den}"` : ""}>${ten}</button>`).join("")}</div>`).join("")}</div></div></footer>`;
