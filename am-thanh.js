// Tên file âm thanh suy ra từ câu chữ, dùng chung cho web và script tạo giọng.
export const tenFile = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".mp3";
export const LOI_KET = { khen: "You are a great thinker!", dongVien: "You kept trying. I am proud of you!" };
export const CAU_CHUNG = [...Object.values(LOI_KET), "Very good!", "You did it!", "Well done!", "Nice thinking!", "Good try! Keep going!", "See you next time!"];
// giai, giaiVi không đọc cho bé nghe, chỉ hiện trong Góc ba mẹ
export const tatCa = (de) => [...new Set([...CAU_CHUNG, de.nhiemVu.en, de.ket.en, ...de.chang.map((c) => c.ke), ...de.cau.flatMap((c) => [c.en, c.goiY, ...(c.docChon ? c.chon.map((o) => o.en) : [])])])];
