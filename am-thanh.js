// Tên file âm thanh suy ra từ câu chữ, dùng chung cho web và script tạo giọng.
export const tenFile = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".mp3";
export const LOI_KET = { tron: "Amazing! You are a star!", hon: "You are getting better and better!", khen: "You are a great thinker!", dongVien: "You kept trying. I am proud of you!" };
export const LOI_SAU = "No problem! We can try it later.", LOI_NOT = "Now let's try the ones you saved!"; // bấm Để sau, và lúc quay lại làm nốt
export const LOI_NHO = "That's okay! Ask Mom or Dad to play with you!"; // bé để sau cả 12 câu: động viên và rủ nhờ ba mẹ giúp
export const LOI_BAT = "Press Start to begin!", LOI_TIEP = "Press Continue to go on!", LOI_VE = "Welcome back! Let's play on!"; // Đóm chỉ nút vàng; LOI_VE khi bé vào lại đề đang dở
export const LOI_Y = "Pick the one you like!"; // câu mở: nói thêm để bé chưa biết chữ hiểu là chọn gì cũng được
export const LOI_MOI = "Play again, or try the next one!";
// Đáp án có chữ hoặc số thì cô đọc lần lượt A, B, C. Đáp án chỉ có hình thì không đọc, vì đọc tên là lộ đáp án
const SO_CHU = "Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty".split(" ");
export const docDap = (c, x) => (c.docChon ? x.en : x.so !== undefined ? SO_CHU[x.so] + "." : "");
export const CAU_CHUNG = [...Object.values(LOI_KET), "Very good!", "You did it!", "Well done!", "Nice thinking!", "Good try! Keep going!", LOI_MOI, LOI_SAU, LOI_NOT, LOI_NHO, LOI_BAT, LOI_TIEP, LOI_VE, LOI_Y];
// giai, giaiVi không đọc cho bé nghe, chỉ hiện trong Góc ba mẹ
export const tatCa = (de) => [...new Set([...CAU_CHUNG, de.nhiemVu.en, de.ket.en, ...de.chang.map((c) => c.ke), ...de.cau.flatMap((c) => [c.en, c.goiY, ...c.chon.flatMap((o) => [docDap(c, o), o.ket?.en]).filter(Boolean)])])];
