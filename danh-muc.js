// Danh mục đề: thêm đề mới thì thêm một dòng ở đây. cap là level, ban là bản của đề (tăng lên khi đổi thứ tự hoặc đổi đáp án, để kết quả cũ không bị hiểu nhầm), nhom là nhánh chuyện trong màn Chọn chuyện. Nội dung từng đề nằm ở de/<mã>.js, chỉ tải khi bé mở.
export const DANH_MUC = [
  { ma: "de-01", ten: "A Walk to School", tenVi: "Đường đến trường", tranh: "canh-di-hoc.webp", cap: 1, ban: 3, nhom: "Trường học", soCau: 12 },
  { ma: "de-02", ten: "Rabbit's Birthday", tenVi: "Sinh nhật Thỏ", tranh: "canh-sinh-nhat.webp", cap: 2, ban: 3, nhom: "Ngày vui", soCau: 12 },
  { ma: "de-03", ten: "The Running Basket", tenVi: "Chiếc giỏ biết chạy", tranh: "canh-vuon-ba.webp", cap: 1, ban: 2, nhom: "Nhà bà", soCau: 12 },
  { ma: "de-04", ten: "The Lost Lantern", tenVi: "Đèn lồng đi lạc", tranh: "canh-den-long.webp", cap: 3, ban: 2, nhom: "Phố đèn lồng", soCau: 12 },
  { ma: "de-05", ten: "Bees, Crabs and a Cookie Moon", tenVi: "Ong, cua và vầng trăng bánh quy", tranh: "canh-ong-cua.webp", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-06", ten: "Ants, Fire Trucks and a Singing Leaf", tenVi: "Kiến, xe cứu hoả và chiếc lá biết hát", tranh: "canh-kien-ech.webp", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-07", ten: "Rockets, Shadows and Snowy Salt", tenVi: "Tàu vũ trụ, bóng nắng và muối trắng như tuyết", tranh: "canh-tau-muoi.webp", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-08", ten: "Ice Cream, Ants and a Star for Dinner", tenVi: "Kem mát, kiến nhỏ và ngôi sao trong bữa tối", tranh: "canh-kem-sao.webp", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-09", ten: "Penguins, Spiders and a Dancing Lion", tenVi: "Chim cánh cụt, nhện con và chú lân nhảy múa", tranh: "canh-lan-tuyet.webp", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-10", ten: "Frogs, Puppets and Midnight Lights", tenVi: "Ếch con, rối nước và đêm giao thừa", tranh: "canh-phao-hoa.webp", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
];
// Số đề tính lại từ 01 trong mỗi level, theo thứ tự trong danh sách; mã (ma) thì giữ nguyên mãi vì kết quả trên máy bé lưu theo mã
{ const dem = {}; for (const d of DANH_MUC) d.so = String((dem[d.cap] = (dem[d.cap] ?? 0) + 1)).padStart(2, "0"); }
// Điểm của một câu = số Level x độ khó của chặng: Khởi động 1, Khám phá 2, Toả sáng 3, Kết thúc 2. Một đề đủ điểm: Level 1 là 24, Level 5 là 120. Muốn nhiều điểm thì phải làm được cái khó
const KHO = [1, 2, 3, 2], CHANG = [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3];
export const diemChang = (cap, c) => cap * KHO[c];
export const changCau = (i) => CHANG[i];
export const diemCau = (cap, i) => diemChang(cap, CHANG[i]);
export const diemDe = (cap) => CHANG.reduce((a, c) => a + diemChang(cap, c), 0);
// Mỗi nhóm chuyện một hình nhỏ để bé chưa đọc được vẫn nhận ra
export const HINH_NHOM = { "Trường học": "school", "Ngày vui": "cake", "Nhà bà": "basket", "Phố đèn lồng": "round-lantern", "Đóm đi khắp nơi": "airplane" };
