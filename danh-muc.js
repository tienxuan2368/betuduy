// Danh mục đề: thêm đề mới thì thêm một dòng ở đây. cap là level, ban là bản của đề (tăng lên khi đổi thứ tự hoặc đổi đáp án, để kết quả cũ không bị hiểu nhầm), nhom là nhánh chuyện trong màn Chọn chuyện. Nội dung từng đề nằm ở de/<mã>.js, chỉ tải khi bé mở.
export const DANH_MUC = [
  { ma: "de-01", so: "01", ten: "A Walk to School", tenVi: "Đường đến trường", tranh: "canh-di-hoc.webp", cap: 1, ban: 2, nhom: "Trường học", soCau: 12 },
  { ma: "de-02", so: "02", ten: "Rabbit's Birthday", tenVi: "Sinh nhật Thỏ", tranh: "canh-sinh-nhat.webp", cap: 2, ban: 2, nhom: "Ngày vui", soCau: 12 },
];
// Mỗi nhóm chuyện một hình nhỏ để bé chưa đọc được vẫn nhận ra
export const HINH_NHOM = { "Trường học": "school", "Ngày vui": "cake" };
