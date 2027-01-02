// toMo: câu gợi tò mò đặt trên tranh bìa còn mờ, trả lời được khi mở hết tranh, không nói lộ đáp án.
// Danh mục đề: thêm đề mới thì thêm một dòng ở đây. cap là level, ban là bản của đề (tăng lên khi đổi thứ tự hoặc đổi đáp án, để kết quả cũ không bị hiểu nhầm), nhom là nhánh chuyện trong màn Chọn chuyện. Nội dung từng đề nằm ở de/<mã>.js, chỉ tải khi bé mở.
export const DANH_MUC = [
  { ma: "de-01", ten: "A Walk to School", tenVi: "Đường đến trường", tranh: "canh-di-hoc.webp", toMo: "Ai đeo cặp đi cùng Thỏ nhỉ?", cap: 1, ban: 3, nhom: "Trường học", soCau: 12 },
  { ma: "de-02", ten: "Rabbit's Birthday", tenVi: "Sinh nhật Thỏ", tranh: "canh-sinh-nhat.webp", toMo: "Ai mang quà đến tặng Thỏ?", cap: 2, ban: 3, nhom: "Ngày vui", soCau: 12 },
  { ma: "de-03", ten: "The Running Basket", tenVi: "Chiếc giỏ biết chạy", tranh: "canh-vuon-ba.webp", toMo: "Ai đuổi theo chiếc giỏ thế?", cap: 1, ban: 2, nhom: "Nhà bà", soCau: 12 },
  { ma: "de-04", ten: "The Lost Lantern", tenVi: "Đèn lồng đi lạc", tranh: "canh-den-long.webp", toMo: "Đèn lồng hình con gì đang bay?", cap: 3, ban: 2, nhom: "Phố đèn lồng", soCau: 12 },
  { ma: "de-05", ten: "The Cookie Moon", tenVi: "Vầng trăng bánh quy", tranh: "canh-trang-quy.webp", toMo: "Vầng trăng thiếu mất chỗ nào?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-06", ten: "Who Is Singing?", tenVi: "Ai đang hát thế?", tranh: "canh-ai-hat.webp", toMo: "Ai nấp sau chiếc lá sen to?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-07", ten: "The Mystery Letter", tenVi: "Lá thư bí ẩn", tranh: "canh-la-thu.webp", toMo: "Con dấu trên lá thư hình gì?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-08", ten: "Stars for Dinner", tenVi: "Bữa tối có những ngôi sao", tranh: "canh-canh-sao.webp", toMo: "Trong bát canh có gì lạ thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-09", ten: "Who Plays the Drum?", tenVi: "Ai đánh trống thế?", tranh: "canh-ai-trong.webp", toMo: "Ai nấp sau chiếc trống to?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-10", ten: "Meet Me at Midnight", tenVi: "Hẹn nhau lúc giao thừa", tranh: "canh-nua-dem.webp", toMo: "Đêm nay có gì sáng rực thế?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-11", ten: "The Giant Box", tenVi: "Chiếc hộp khổng lồ", tranh: "canh-hop-to.webp", toMo: "Ai bay tới ngó vào chiếc hộp?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-12", ten: "The Magic Envelope", tenVi: "Bao lì xì kỳ diệu", tranh: "canh-bao-do.webp", toMo: "Cái gì bay ra từ bao lì xì?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-13", ten: "The Flying Slippers", tenVi: "Đôi dép biết bay", tranh: "canh-dep-bay.webp", toMo: "Đôi dép bay bằng gì nhỉ?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-14", ten: "The Smiling Cloud", tenVi: "Đám mây biết cười", tranh: "canh-may-cuoi.webp", toMo: "Đám mây thả xuống thứ gì thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-15", ten: "Turtle Takes a Walk", tenVi: "Rùa đi dạo", tranh: "canh-rua-di-dao.webp", toMo: "Rùa đi dạo cùng ai nhỉ?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-16", ten: "Who Drank the Milk?", tenVi: "Ai uống hết sữa?", tranh: "canh-ai-uong-sua.webp", toMo: "Cái gì thò ra sau tấm rèm?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-17", ten: "One Tiny Door", tenVi: "Cánh cửa tí hon", tranh: "canh-cua-ti-hon.webp", toMo: "Ai nhòm qua cánh cửa tí hon?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-18", ten: "Can a Stone Swim?", tenVi: "Hòn đá biết bơi không?", tranh: "canh-da-boi.webp", toMo: "Cái gì chở hòn đá trên ao thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-19", ten: "Boom, Boom, Shh!", tenVi: "Tùng, tùng, suỵt!", tranh: "canh-trong-suyt.webp", toMo: "Ai ngủ khì cạnh chiếc trống to?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-20", ten: "Catch That Kite!", tenVi: "Đuổi theo cánh diều!", tranh: "canh-dieu-do.webp", toMo: "Ai cưỡi trên cánh diều đỏ thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-21", ten: "Where Did the Rainbow Go?", tenVi: "Cầu vồng đi đâu rồi?", tranh: "canh-cau-vong-tron.webp", toMo: "Ai phun nước ra cầu vồng thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-22", ten: "Shadows Come to Play", tenVi: "Những chiếc bóng đi chơi", tranh: "canh-bong-choi.webp", toMo: "Bóng con gì bay trên tường thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-23", ten: "What's in the Pot?", tenVi: "Trong nồi có gì thế?", tranh: "canh-noi-banh.webp", toMo: "Món gì xanh xanh gói lá thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-24", ten: "Stairs to the Clouds", tenVi: "Bậc thang lên mây", tranh: "canh-bac-thang.webp", toMo: "Ai đứng trên bậc cao nhất thế?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-25", ten: "The Glowing Cave", tenVi: "Hang động lấp lánh", tranh: "canh-hang-sang.webp", toMo: "Vì sao hang tối lại lấp lánh?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-26", ten: "A Market on the Water", tenVi: "Phiên chợ trên mặt nước", tranh: "canh-cho-noi.webp", toMo: "Treo quả dứa lên cao làm gì nhỉ?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-27", ten: "Half Day, Half Night", tenVi: "Nửa ngày, nửa đêm", tranh: "canh-nua-ngay.webp", toMo: "Sao bên sáng, bên lại tối nhỉ?", cap: 5, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-28", ten: "The Glowing Sea", tenVi: "Biển phát sáng", tranh: "canh-bien-sang.webp", toMo: "Ai thắp đèn dưới biển thế nhỉ?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-29", ten: "The Hundred-Year-Old Tree", tenVi: "Cây trăm tuổi", tranh: "canh-cay-da.webp", toMo: "Bao nhiêu bạn mới ôm hết cây?", cap: 5, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-30", ten: "The Giant Stone Hands", tenVi: "Đôi bàn tay đá khổng lồ", tranh: "canh-ban-tay-da.webp", toMo: "Bàn tay khổng lồ nâng gì thế?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-31", ten: "Footprints on the Moon", tenVi: "Dấu chân trên Mặt Trăng", tranh: "canh-mat-trang.webp", toMo: "Sao dấu chân còn lâu thế nhỉ?", cap: 5, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-32", ten: "Follow the Sun", tenVi: "Hoa quay theo nắng", tranh: "canh-huong-duong.webp", toMo: "Hoa nhìn theo ai thế nhỉ?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-33", ten: "The Train Under the Sea", tenVi: "Tàu chạy dưới đáy biển", tranh: "canh-tau-day-bien.webp", toMo: "Tàu chạy qua chỗ nào thế nhỉ?", cap: 5, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-34", ten: "The Moon Follows Me!", tenVi: "Trăng ơi, sao theo mình thế?", tranh: "canh-trang-theo.webp", toMo: "Ai cứ đi theo bạn nhỏ thế?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-35", ten: "The Mountain Talks Back", tenVi: "Ngọn núi biết nhắc lại", tranh: "canh-nui-vong.webp", toMo: "Ai nhắc lại lời của dê con?", cap: 5, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-36", ten: "The Upside-Down Umbrella", tenVi: "Chiếc ô lộn ngược", tranh: "canh-o-nguoc.webp", toMo: "Ai ngồi trong chiếc ô thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-37", ten: "My Bag Says Meow!", tenVi: "Chiếc cặp kêu meo meo", tranh: "canh-cap-meo.webp", toMo: "Ai trốn trong cặp sách thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-38", ten: "Snow in the Kitchen", tenVi: "Tuyết rơi trong bếp", tranh: "canh-bep-trang.webp", toMo: "Cái gì trắng xoá khắp bếp thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-39", ten: "Dinner in a Tree", tenVi: "Bữa tối trên ngọn cây", tranh: "canh-an-tren-cay.webp", toMo: "Ai ăn tối trên ngọn cây thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-40", ten: "The Pumpkin House", tenVi: "Ngôi nhà bí ngô", tranh: "canh-nha-bi-ngo.webp", toMo: "Ai mở cửa sổ quả bí ngô thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-41", ten: "The Bubble Beard", tenVi: "Bộ râu bong bóng", tranh: "canh-rau-bot.webp", toMo: "Ai có bộ râu trắng xoá thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-42", ten: "Who Ate My Hat?", tenVi: "Ai ăn mất mũ của mình?", tranh: "canh-an-mu.webp", toMo: "Ai đang nhai chiếc mũ thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-43", ten: "Elephant's Tiny Bike", tenVi: "Chiếc xe tí hon của Voi", tranh: "canh-voi-dap-xe.webp", toMo: "Ai đạp chiếc xe tí hon thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-44", ten: "A Nest in a Hat", tenVi: "Chiếc tổ trong nón", tranh: "canh-to-trong-non.webp", toMo: "Ai làm tổ trên đầu trâu thế?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-45", ten: "The Long, Long Scarf", tenVi: "Chiếc khăn dài thật dài", tranh: "canh-khan-dai.webp", toMo: "Chiếc khăn quàng cho mấy bạn?", cap: 1, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-46", ten: "An Elevator for Ants", tenVi: "Thang máy của kiến", tranh: "canh-thang-may-kien.webp", toMo: "Kiến lên cây bằng gì nhỉ?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-47", ten: "A Bridge Made of Turtles", tenVi: "Cây cầu bằng rùa", tranh: "canh-cau-rua.webp", toMo: "Cây cầu này làm bằng gì thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-48", ten: "The Town Inside a Tree", tenVi: "Thị trấn trong thân cây", tranh: "canh-cay-thi-tran.webp", toMo: "Ai sống trong thân cây thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-49", ten: "The Biggest Footprint", tenVi: "Dấu chân to nhất", tranh: "canh-dau-chan-voi.webp", toMo: "Ếch con bơi trong cái gì thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-50", ten: "Goats in a Tree", tenVi: "Dê leo cây", tranh: "canh-de-tren-cay.webp", toMo: "Ai trèo lên cây cao thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-51", ten: "The Firefly Bus", tenVi: "Xe buýt đom đóm", tranh: "canh-xe-buyt-sang.webp", toMo: "Vì sao chiếc xe sáng rực thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-52", ten: "The Upside-Down House", tenVi: "Ngôi nhà lộn ngược", tranh: "canh-nha-lon-nguoc.webp", toMo: "Ngôi nhà này lạ ở chỗ nào?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-53", ten: "Noodles for a Dragon", tenVi: "Bát phở cho Rồng", tranh: "canh-rong-an-pho.webp", toMo: "Ai ăn bát phở khổng lồ thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-54", ten: "The Spider's Swing", tenVi: "Xích đu của Nhện", tranh: "canh-xich-du-nhen.webp", toMo: "Xích đu này treo bằng gì thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-55", ten: "The Missing Sock", tenVi: "Chiếc tất thất lạc", tranh: "canh-chiec-tat.webp", toMo: "Chiếc tất biến thành cái gì thế?", cap: 2, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-56", ten: "The Snail's Castle", tenVi: "Lâu đài của Ốc Sên", tranh: "canh-oc-lau-dai.webp", toMo: "Ốc Sên cõng gì trên lưng thế?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-57", ten: "The Moon in the Well", tenVi: "Mặt trăng dưới giếng", tranh: "canh-gieng-trang.webp", toMo: "Dưới giếng có gì sáng thế?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-58", ten: "The Octopus Band", tenVi: "Ban nhạc Bạch Tuộc", tranh: "canh-bach-tuoc-nhac.webp", toMo: "Ai chơi được ba nhạc cụ một lúc?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-59", ten: "The Hidden Chameleon", tenVi: "Tắc Kè trốn đâu rồi?", tranh: "canh-tac-ke.webp", toMo: "Ai đang trốn giữa đám lá xanh?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-60", ten: "A Cake as Tall as a Tree", tenVi: "Chiếc bánh cao bằng cái cây", tranh: "canh-banh-cao.webp", toMo: "Ai đang trèo thang lên đỉnh bánh?", cap: 3, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 12 },
  { ma: "de-61", ten: "Why Are Flamingos Pink?", tenVi: "Vì sao hồng hạc màu hồng?", tranh: "canh-hong-hac.webp", toMo: "Hồng hạc đang tìm gì dưới nước?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-62", ten: "The Ice Hotel", tenVi: "Khách sạn bằng băng", tranh: "canh-khach-san-bang.webp", toMo: "Cái giường này làm bằng gì thế?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-63", ten: "Dinosaur in the Sand", tenVi: "Khủng long dưới lớp cát", tranh: "canh-khung-long-cat.webp", toMo: "Ai đang ngủ dưới lớp cát này?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-64", ten: "The Bird Who Sews", tenVi: "Chú chim biết may", tranh: "canh-chim-may-to.webp", toMo: "Chú chim khâu lá để làm gì?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
  { ma: "de-65", ten: "The Basket in the Sky", tenVi: "Chiếc giỏ bay trên trời", tranh: "canh-khinh-khi-cau.webp", toMo: "Sao chiếc giỏ này lại biết bay?", cap: 4, ban: 1, nhom: "Đóm đi khắp nơi", soCau: 20 },
];
// Số đề tính lại từ 01 trong mỗi level, theo thứ tự trong danh sách; mã (ma) thì giữ nguyên mãi vì kết quả trên máy bé lưu theo mã
{ const dem = {}; for (const d of DANH_MUC) d.so = String((dem[d.cap] = (dem[d.cap] ?? 0) + 1)).padStart(2, "0"); }
// Level 1-3: 12 câu (3-4-3-2). Level 4-5: 20 câu (5-7-5-3)
export const CHIA = (cap) => (cap > 3 ? [5, 7, 5, 3] : [3, 4, 3, 2]), soCauCap = (cap) => CHIA(cap).reduce((a, b) => a + b);
// Số sao của một câu = số Level x độ khó của chặng: Khởi động 1, Khám phá 2, Toả sáng 3, Kết thúc 2. Một đề đủ sao: Level 1 là 24, Level 2 là 48, Level 3 là 72, Level 4 là 160, Level 5 là 200. Muốn nhiều sao thì phải làm được cái khó
const KHO = [1, 2, 3, 2], CHANG = Object.fromEntries([1, 4].map((cap) => [soCauCap(cap), CHIA(cap).flatMap((so, c) => Array(so).fill(c))]));
export const diemChang = (cap, c) => cap * KHO[c];
export const changCau = (i, so = 12) => CHANG[so][i]; // so: đề có mấy câu
export const diemCau = (cap, i) => diemChang(cap, changCau(i, soCauCap(cap)));
export const diemDe = (cap) => CHIA(cap).reduce((a, so, c) => a + so * diemChang(cap, c), 0);
// Mỗi nhóm chuyện một hình nhỏ để bé chưa đọc được vẫn nhận ra
export const HINH_NHOM = { "Trường học": "school", "Ngày vui": "cake", "Nhà bà": "basket", "Phố đèn lồng": "round-lantern", "Đóm đi khắp nơi": "airplane" };
