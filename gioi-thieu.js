// Phần giới thiệu, cách chơi ở trang chủ và các mục giải thích dưới đáy trang.
// Nguồn chỉ ghi những văn bản đã thật sự dùng để soạn đề. Trang chủ không đặt liên kết ra ngoài vì bé có thể chạm nhầm; liên kết chỉ có trong Góc ba mẹ.
const CHU_DE = ["Toán tư duy", "Kỹ năng sống", "Màu sắc và số", "Hình và quy luật", "Động vật", "Gia đình", "Cơ thể", "Đồ dùng học tập", "Chào hỏi", "Giao thông", "An toàn"];
const NGUON = [
  ["Bộ chuẩn phát triển trẻ em 5 tuổi, Quyết định 4222/QĐ-BGDĐT ngày 27/12/2024", "Phạm vi số và các dạng toán: tách, gộp, so sánh, thêm, bớt trong phạm vi 10; hình; quy tắc sắp xếp; vị trí.", "https://hoatieu.vn/phap-luat/quyet-dinh-4222-qd-bgddt-2024-228061"],
  ["Chương trình làm quen với tiếng Anh cho trẻ mẫu giáo, Thông tư 50/2020/TT-BGDĐT", "Chọn từ quen thuộc, số từ 1 đến 10 và câu ngắn vừa sức bé.", "https://luatvietnam.vn/giao-duc/thong-tu-50-2020-tt-bgddt-chuong-trinh-lam-quen-voi-tieng-anh-danh-cho-tre-em-mau-giao-200155-d1.html"],
  ["Luật Trật tự, an toàn giao thông đường bộ, Điều 30", "Trẻ dưới 7 tuổi qua đường phải có người lớn dẫn dắt.", "https://xaydungchinhsach.chinhphu.vn/toan-van-luat-trat-tu-an-toan-giao-thong-duong-bo-119240909105718285.htm"],
  ["Nghiên cứu của Fisher và cộng sự (2014) về trang trí lớp học và sự tập trung của trẻ mẫu giáo", "Lý do tranh trong câu hỏi đứng yên và ít chi tiết thừa. Áp dụng từ lớp học sang màn hình là suy luận của chúng tôi.", "https://pubmed.ncbi.nlm.nih.gov/24855019/"],
];
const LEVEL = [["1", "1 đến 5", "Nhìn và chọn, mỗi câu một bước nghĩ"], ["2", "đến 8", "Thêm, bớt, quy luật, tìm đường"], ["3", "đến 10", "Nghĩ hai bước, tìm vật bị che"], ["4", "đến 10", "Ít gợi ý hơn, chọn một trong 4 đáp án"], ["5", "đến 10", "Ghép nhiều manh mối để suy luận"]];

// Các nhánh bấm để mở, dùng chung cho đáy trang chủ và Góc ba mẹ
export const timHieu = (nhanh, soDe, lienKet) => [
  nhanh("Lộ trình 5 level", "", `<table><thead><tr><th>Level</th><th>Số</th><th>Bé tập gì</th></tr></thead><tbody>${LEVEL.map((l) => `<tr><td><b>${l[0]}</b></td><td>${l[1]}</td><td>${l[2]}</td></tr>`).join("")}</tbody></table><p>Hiện có ${soDe} đề, đề mới được thêm dần. Dự kiến mỗi level có khoảng 100 đề, kể thành nhiều chuyện để bé khám phá. Sau đó sẽ có phần làm quen cho bé 3-4 tuổi.</p><p>Các mốc này là dự kiến và sẽ chỉnh theo kết quả bé làm thật.</p>`),
  nhanh("Một đề gồm những gì", "", `<p>Mỗi đề là một câu chuyện có 12 câu hỏi, chia 4 chặng:</p><ul><li><b>Khởi động:</b> 3 câu nhẹ để làm quen.</li><li><b>Khám phá:</b> 4 câu nhìn, đếm, so sánh.</li><li><b>Toả sáng:</b> 3 câu cần nghĩ kỹ nhất.</li><li><b>Kết thúc:</b> 2 câu nhẹ về kỹ năng sống.</li></ul><p>Mỗi câu có 3 đáp án, level 4 và 5 có 4 đáp án. Xong mỗi chặng, một mảnh tranh mở ra.</p>`),
  nhanh("Cách chấm và thành tích", "", `<p>Mỗi câu bé chọn một lần rồi sang câu khác. Câu đúng nhờ gợi ý được ghi riêng.</p><p><b>Lần làm đầu tiên</b> của mỗi đề là thành tích chính thức. Làm lại vẫn được chấm để ba mẹ thấy bé tiến bộ, nhưng không thay thành tích lần đầu.</p><p>Thành tích lần đầu sẽ dùng để mở Góc giải trí. Góc này đang được xây.</p><p>Bé không thấy điểm số, chỉ nghe lời khen hoặc động viên. Ba mẹ xem kết quả trong Góc ba mẹ.</p>`),
  nhanh("Đề được làm và kiểm thế nào", "", `<p>Câu hỏi do các trợ lý AI soạn và kiểm chéo. Hình do AI vẽ, giọng đọc là giọng máy. Trước khi đăng, mỗi đề được chấm theo ba vai: bé làm thử, giáo viên, người quản lý trang. Cả ba vai đều do AI đóng.</p><p>Trang chưa có giáo viên là người thật kiểm đề. Ba mẹ nên xem trước và làm cùng bé.</p>`),
  nhanh("Nguồn tham khảo", "", `<ul>${NGUON.map(([ten, dung, url]) => `<li><b>${lienKet ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${ten}</a>` : ten}.</b> ${dung}</li>`).join("")}</ul><p>Câu hỏi và hình được soạn mới. Các nguồn trên là căn cứ để soạn đề, không có nghĩa là cơ quan hay tác giả nào đã công nhận trang này.</p>${lienKet ? "" : `<p>Liên kết tới từng nguồn nằm trong Góc ba mẹ.</p>`}`),
  nhanh("Riêng tư và an toàn", "", `<p>Trang không có quảng cáo, không cần tài khoản, không thu thập thông tin. Tên và kết quả của bé chỉ nằm trên máy này, xoá được trong Góc ba mẹ, mục Cài đặt.</p>`),
].join("");

export const gioiThieu = (nhanh, BT, soDe) => `<section class="gioi-thieu" id="gioi-thieu">
  <div class="tam"><h2>Bé Tư Duy là gì?</h2><p>Những câu chuyện nhỏ có câu đố, dành cho bé 5-6 tuổi. Bé đi cùng bạn đom đóm tên Đóm, nghe câu hỏi tiếng Anh, nhìn tranh rồi chọn đáp án. Nhiều cảnh và đồ vật trong đề rất quen với bé Việt Nam.</p><ul class="chu-de">${CHU_DE.map((c) => `<li>${c}</li>`).join("")}</ul><p class="dich">Các chủ đề được đưa dần vào từng đề.</p></div>
  <div class="tam"><h2>Cách chơi</h2><ol class="cach-choi">
    <li><span>${BT.loa}</span><p><b>Nghe.</b> Chạm loa để nghe câu hỏi, chạm ${BT.rua} để nghe chậm.</p></li>
    <li><span>${BT.den}</span><p><b>Nghĩ.</b> Nhìn kỹ tranh. Cần giúp thì chạm bóng đèn.</p></li>
    <li><span>${BT.chon}</span><p><b>Chọn.</b> Mỗi câu chọn một lần. Đúng thì ô nháy xanh, chưa đúng thì nháy vàng. Lời giải nằm trong Góc ba mẹ.</p></li>
    <li><span>${BT.tranh}</span><p><b>Mở tranh.</b> Xong mỗi chặng, một mảnh tranh hiện ra.</p></li></ol>
    <p class="meo"><b>Ba mẹ nhớ bật tiếng</b> và ngồi cùng bé. Lần làm đầu tiên của mỗi đề được ghi làm thành tích chính thức.</p></div>
  <div class="tam"><h2>Ba mẹ tìm hiểu thêm</h2><div class="cay">${timHieu(nhanh, soDe, false)}</div></div>
</section>`;
