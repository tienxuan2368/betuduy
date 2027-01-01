// Danh mục đề: thêm đề mới thì thêm một dòng ở đây. cap là level, ban là bản của đề (tăng lên khi đổi thứ tự hoặc đổi đáp án, để kết quả cũ không bị hiểu nhầm), nhom là nhánh chuyện trong màn Chọn chuyện. Nội dung từng đề nằm ở de/<mã>.js, chỉ tải khi bé mở.
export const DANH_MUC = [
  { ma: "de-01", so: "01", ten: "A Walk to School", tenVi: "Đường đến trường", tranh: "canh-di-hoc.webp", cap: 1, ban: 2, nhom: "Trường học", soCau: 12 },
  { ma: "de-02", so: "02", ten: "Rabbit's Birthday", tenVi: "Sinh nhật Thỏ", tranh: "canh-sinh-nhat.webp", cap: 2, ban: 2, nhom: "Ngày vui", soCau: 12 },
];
// Điểm của một câu = số Level + độ khó của chặng: Khởi động +0, Khám phá +1, Toả sáng +2, Kết thúc +1. Một đề Level 1 đủ điểm là 24, mỗi Level cao hơn thêm 12
const KHO = [0, 1, 2, 1], CHANG = [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3];
export const diemChang = (cap, c) => cap + KHO[c];
export const diemCau = (cap, i) => diemChang(cap, CHANG[i]);
export const diemDe = (cap) => CHANG.reduce((a, c) => a + diemChang(cap, c), 0);
// Mỗi nhóm chuyện một hình nhỏ để bé chưa đọc được vẫn nhận ra
export const HINH_NHOM = { "Trường học": "school", "Ngày vui": "cake" };
