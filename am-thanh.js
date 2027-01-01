// Tên file âm thanh suy ra từ câu chữ, dùng chung cho web và script tạo giọng.
export const tenFile = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".wav";
export const CAU_CHUNG = ["Very good!", "You did it!", "Well done!", "Nice thinking!", "Good try! Let's see.", "See you next time!"];
export const tatCa = (de) => [...new Set([...CAU_CHUNG, de.nhiemVu.en, de.ket.en, ...de.chang.map((c) => c.ke), ...de.cau.flatMap((c) => [c.en, c.goiY, c.giai, ...(c.docChon ? c.chon.map((o) => o.en) : [])])])];
