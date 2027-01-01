// Mỗi vật là một ảnh riêng do Codex vẽ; số lượng và vị trí do mã xếp theo dữ liệu nên đếm luôn đúng.
const DUONG = ["#8e6ad8", "#d9772b", "#1f8f86"];
// Câu tìm đường: Level 1 mỗi đường một màu; từ Level 2 mọi đường cùng màu, có viền đậm và khoảng hở trắng để thấy đường nào đi trên
let capVe = 1;
export const datCap = (c) => { capVe = c; };
const mauDuong = (i) => (capVe > 1 ? "#c99257" : DUONG[i]), mauNut = (i) => (capVe > 1 ? "#1e2a55" : DUONG[i]);
const svg = (vb, t, cls = "") => `<svg class="${cls}" viewBox="0 0 ${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${t}</svg>`;

const ANH_VAT = ["tay", "but", "sach", "cap-do", "cap-xanh", "cap-vang", "tao", "hoa", "chim", "chim-bay", "nha", "ho", "cay", "cong-truong", "kho/school"];
export const anhVat = ANH_VAT.map((t) => t + ".webp");
const mot = (t, x = 0, y = 0, w = 100, h = 100) => `<image href="hinh/${t}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
// Mặt cười cho hình phẳng: hình vẫn vẽ bằng mã để đúng chuẩn hình học
const mat = (y) => `<g fill="#1f2a55"><circle cx="39" cy="${y}" r="5"/><circle cx="61" cy="${y}" r="5"/></g><g fill="#fff"><circle cx="40.500" cy="${y - 2}" r="1.700"/><circle cx="62.500" cy="${y - 2}" r="1.700"/></g><g fill="#f58ca5" opacity=".75"><circle cx="31" cy="${y + 9}" r="4.500"/><circle cx="69" cy="${y + 9}" r="4.500"/></g><path d="M44 ${y + 7}q6 7 12 0" stroke="#1f2a55" stroke-width="3" fill="none" stroke-linecap="round"/>`;

// Mỗi vật nằm trong ô 100 x 100
const MAU = { do: ["#e5484d", "#ff9a9c"], xanh: ["#2f7fe0", "#9cc8ff"], la: ["#2f9e4f", "#98dca6"], vang: ["#f2b81f", "#ffe694"], tim: ["#8e6ad8", "#cdb9f5"] };
const VAT = {
  tay: () => mot("tay"),
  but: () => `<g transform="rotate(38 50 50)">${mot("but", -6, -6, 112, 112)}</g>`,
  sach: () => mot("sach"),
  cap: (m) => mot("cap-" + m),
  tao: () => mot("tao"),
  hoa: () => mot("hoa"),
  chim: () => mot("chim"),
  chimbay: () => mot("chim-bay"),
  nha: () => mot("nha"),
  ho: () => mot("ho"),
  cay: () => mot("cay"),
  truong: () => mot("kho/school"),

  duong: (i) => `<path d="M6 50h88" stroke="${mauDuong(i)}" stroke-width="16" stroke-linecap="round"/><circle cx="50" cy="50" r="31" fill="${mauNut(i)}" stroke="#fff" stroke-width="5"/><text x="50" y="64" text-anchor="middle" font-size="40" font-weight="800" fill="#fff">${"ABC"[i]}</text>`,
  kho: (t) => mot("kho/" + t),
  // Cờ đỏ sao vàng: tỉ lệ 2:3, tâm sao ở giữa cờ, đầu cánh sao cách tâm 1/5 chiều dài
  covn: () => { const d = [...Array(10)].map((_, k) => { const r = k % 2 ? 16.8 * .382 : 16.8, g = ((k * 36 - 90) * Math.PI) / 180; return `${55 + r * Math.cos(g)},${37 + r * Math.sin(g)}`; }).join(" "); return `<rect x="6" y="5" width="7" height="92" rx="3" fill="#8a5a3b" stroke="#232a54" stroke-width="2"/><circle cx="9.500" cy="5" r="5" fill="#f2c230"/><rect x="13" y="9" width="84" height="56" fill="#da251d" stroke="#232a54" stroke-width="2"/><polygon points="${d}" fill="#ffff00"/>`; },
  // đèn cá chép: thân là ảnh ca-than (tách từ đèn Codex vẽ), đuôi và chấm ghép bằng mã nên đếm luôn đúng. duoi: tamgiac, vuong, tron; n chấm màu m, r là cỡ chấm
  ca: (duoi, n, m = "xanh", r = 6) => { const o = { 3: [[38, 46], [53, 43], [47, 61]], 4: [[38, 44], [54, 42], [42, 61], [60, 59]], 5: [[38, 46], [52, 40], [66, 47], [45, 62], [60, 62]], 6: [[37, 45], [51, 41], [65, 45], [39, 60], [53, 64], [66, 60]], 7: [[35, 50], [45, 42], [56, 39], [67, 45], [43, 62], [55, 65], [66, 60]] }[n], d = { tamgiac: "M29 51L5 29V73z", vuong: "M5 39H27V63H5z", tron: "M29 51a12.500 12.500 0 1 1-25 0 12.500 12.500 0 1 1 25 0z" }[duoi];
    return `<g stroke-linejoin="round"><path d="${d}" fill="#232a54" stroke="#232a54" stroke-width="7"/><path d="${d}" fill="#ef2b22" stroke="#fbc95a" stroke-width="3.600"/></g>${mot("ca-than", 10, 4, 92, 92)}<path d="M67.800 46Q68.600 54 67 61" stroke="#fbc95a" stroke-width="1.900" fill="none"/>${o.map(([x, y]) => `<circle class="cham" cx="${x}" cy="${y}" r="${r}" fill="${MAU[m][0]}" stroke="#232a54" stroke-width="1.400"/>`).join("")}`; },
  cham: (m) => `<circle cx="50" cy="50" r="44" fill="${MAU[m][0]}" stroke="#232a54" stroke-width="6"/><path d="M28 42a24 24 0 0 1 18-16" stroke="${MAU[m][1]}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
  anh: (t) => mot(t),
  // chìa khoá: cùng dáng, chỉ khác màu
  chia: (m) => { const [a, b] = MAU[m]; return `<g transform="rotate(-38 50 50)"><g fill="#232a54" stroke="#232a54" stroke-width="5" stroke-linejoin="round"><rect x="40" y="42" width="58" height="15" rx="6"/><rect x="70" y="50" width="11" height="22" rx="4"/><rect x="86" y="50" width="11" height="17" rx="4"/><path fill-rule="evenodd" d="M25 23a27 27 0 1 0 .1 0zM25 39a11 11 0 1 1-.1 0z"/></g><g fill="${a}"><rect x="40" y="42" width="58" height="15" rx="6"/><rect x="70" y="50" width="11" height="22" rx="4"/><rect x="86" y="50" width="11" height="17" rx="4"/><path fill-rule="evenodd" d="M25 23a27 27 0 1 0 .1 0zM25 39a11 11 0 1 1-.1 0z"/></g><path d="M8 40a20 20 0 0 1 14-11M54 46.500h34" stroke="${b}" stroke-width="4.500" fill="none" stroke-linecap="round"/></g>`; },
  bong: (m) => { const [a, b] = MAU[m]; return `<g stroke="#232a54" stroke-width="5" fill="#232a54" stroke-linejoin="round"><path d="M50 56q-4 20 1 36" fill="none" stroke-width="10.500" stroke-linecap="round"/><path d="M52 84q16-16 26-8-8 14-26 8z"/>${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="50" cy="19" rx="12" ry="16" transform="rotate(${i * 60} 50 38)"/>`).join("")}</g><path d="M50 56q-4 20 1 36" stroke="#4f9d4a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M52 84q16-16 26-8-8 14-26 8z" fill="#6cbc5f"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="50" cy="19" rx="12" ry="16" fill="${a}" transform="rotate(${i * 60} 50 38)"/>`).join("") + [0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="50" cy="15" rx="5" ry="6" fill="${b}" transform="rotate(${i * 60} 50 38)"/>`).join("") + `<circle cx="50" cy="38" r="10" fill="#8a4f1f"/><circle cx="47" cy="35" r="3" fill="#c98a4b"/>`; },
  // mảnh gỗ vá hàng rào: cùng tỉ lệ với cái lỗ trong cảnh hang-rao
  go: (k) => { const s = 'fill="#e0a25a" stroke="#232a54" stroke-width="3"'; return { dai: `<rect x="28" y="2" width="42" height="96" rx="2" ${s}/><path d="M41 14v72M56 20v58" stroke="#c9853f" stroke-width="3" stroke-linecap="round"/>`, vuong: `<rect x="23" y="23" width="54" height="54" rx="2" ${s}/><path d="M42 37v26M57 39v20" stroke="#c9853f" stroke-width="3" stroke-linecap="round"/>`, tron: `<circle cx="50" cy="50" r="29" ${s}/><path d="M42 37v26M57 39v20" stroke="#c9853f" stroke-width="3" stroke-linecap="round"/>` }[k]; },
  dia: (ten, n) => `<circle cx="50" cy="49" r="47" fill="#fff" stroke="#232a54" stroke-width="2"/><circle cx="50" cy="49" r="38" fill="#eef5fb"/>` + [[31, 33], [69, 33], [31, 68], [69, 68]].slice(0, n).map(([x, y], i) => `<g class="vat">${mot("kho/" + ten, (n === 3 && i === 2 ? 50 : x) - 18, (n === 2 ? 50 : y) - 18, 36, 36)}</g>`).join(""),
  banh: (goc) => banh({ 45: 33, 90: 26, 180: 27 }[goc], goc > 120 ? 50 : 74, 48, -90, goc - 90),
  // cây có n con chim đậu, mỗi con một chỗ riêng
  caychim: (n) => `<rect x="43" y="78" width="14" height="21" rx="4" fill="#a8714f" stroke="#232a54" stroke-width="2"/><path d="M50 1C72 1 86 9 89 23C102 31 102 65 89 73C78 87 22 87 11 73C-2 65 -2 31 11 23C14 9 28 1 50 1z" fill="#b5e3a6" stroke="#232a54" stroke-width="2"/>` + [[4, 42], [36, 50], [68, 42], [19, 10], [52, 10]].slice(0, n).map(([x, y]) => mot("chim", x - 1, y, 31, 31)).join("").replaceAll("<image", `<image class="vat"`),
  // cây chim có biển Đóm ghi số đếm được
  caybien: (n, so) => `<g transform="translate(11 0) scale(.78)">${VAT.caychim(n)}</g><rect x="31" y="73" width="38" height="26" rx="5" fill="#fff" stroke="#232a54" stroke-width="2.500"/><text x="50" y="94" text-anchor="middle" font-size="24" font-weight="800" fill="#1f2a55">${so}</text>`,
  // tim hoặc sao nhiều màu cho câu đổi tiêu chí
  nhan: (k, m) => `<path d="${k === "tim" ? "M50 88C18 66 8 48 8 32 8 18 19 9 31 9c9 0 16 5 19 12 3-7 10-12 19-12 12 0 23 9 23 23 0 16-10 34-42 56z" : "M50 6L63 36 95 39 71 60 78 92 50 75 22 92 29 60 5 39 37 36z"}" fill="${MAU[m][0]}" stroke="#232a54" stroke-width="4" stroke-linejoin="round"/>${k === "tim" ? `<path d="M22 34q1-11 11-12" stroke="${MAU[m][1]}" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<path d="M45 30l-5 12-12 2" stroke="${MAU[m][1]}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}`,
  // đèn hoặc mũi tên kèm thẻ tên A, B, C giống thẻ trong hình
  "co-the": (t, i) => `<g transform="translate(14 0) scale(.72)">${["phai", "trai", "xuong"].includes(t) ? oLenh(t) : mot("kho/" + t)}</g>${the(50, 86, i, 13)}`,
  // con vật và vòng tròn phóng to dấu chân của nó
  chan: (t, k) => mot(t, 0, 2, 62, 94) + `<circle cx="74" cy="66" r="24" fill="#fff" stroke="#232a54" stroke-width="2.500"/><g transform="translate(74 67) scale(1.5)" fill="#e8721c" stroke="#e8721c">${{ ga: DAU_NGON, tron: DAU_TRON, mang: DAU_MANG }[k]}</g>`,
  // que dài hay ngắn, ghép với một đầu vợt
  "cap-do": (dai, dau) => `<g stroke="#232a54" stroke-width="2.500"><rect x="8" y="${dai ? 3 : 32}" width="11" height="${dai ? 94 : 36}" rx="5" fill="#d9a04f"/></g>${dai ? [22, 41, 60, 79].map((y) => `<path d="M9 ${y}h9" stroke="#8a5a2b" stroke-width="2"/>`).join("") : '<path d="M9 50h9" stroke="#8a5a2b" stroke-width="2"/>'}<path d="M25 50h12M31 44v12" stroke="#232a54" stroke-width="3.500" stroke-linecap="round"/>${mot("kho/" + dau, 40, 21, 58, 58)}`,
  thiep: (c) => `<g transform="translate(2 6) scale(.64)">${thiep(c)}</g>`,
  hinh: (k) => ({ tron: `<circle cx="50" cy="50" r="40" fill="#8e6ad8" stroke="#232a54" stroke-width="3"/>${mat(46)}`, vuong: `<rect x="14" y="14" width="72" height="72" rx="3" fill="#8e6ad8" stroke="#232a54" stroke-width="3"/>${mat(46)}`, tamgiac: `<path d="M50 8L95 88H5z" fill="#8e6ad8" stroke="#232a54" stroke-width="3" stroke-linejoin="round"/>${mat(58)}` })[k],
  hop: (n) => {
    const cot = n > 4 ? 3 : n, hang = Math.ceil(n / cot);
    let t = `<rect x="4" y="10" width="92" height="80" rx="9" fill="#ffe9c7" stroke="#232a54" stroke-width="3"/>`;
    for (let i = 0; i < n; i++) {
      const x = 50 + ((i % cot) - (cot - 1) / 2) * 21, y = 50 + (Math.floor(i / cot) - (hang - 1) / 2) * 36;
      t += `<g class="vat">${mot("but", x - 18, y - 18, 36, 36)}</g>`;
    }
    return t;
  },
};
export const vat = (ten, ...a) => svg("100 100", VAT[ten](...a), "vat-don");
const dat = (ten, x, y, c, a = [], so = "") =>
  `<g class="vat" transform="translate(${x} ${y}) scale(${c / 100})">${VAT[ten](...a)}${so === "" ? "" : `<g class="so-dem"><circle cx="50" cy="-16" r="19" fill="#1f2a55"/><text x="50" y="-7" text-anchor="middle" font-size="27" font-weight="800" fill="#fff">${so}</text></g>`}</g>`;
const muiTen = (x1, y1, x2, y2, mau = "#1f2a55", w = 7) => {
  const g = Math.atan2(y2 - y1, x2 - x1), d = w * 2.6, p = (r) => `${x2 - d * Math.cos(g + r)} ${y2 - d * Math.sin(g + r)}`;
  return `<path d="M${x1} ${y1}L${x2 - d * .6 * Math.cos(g)} ${y2 - d * .6 * Math.sin(g)}" stroke="${mau}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${p(.55)}L${p(-.55)}z" fill="${mau}"/>`;
};
// Mũi tên tách, gộp: thân cong, đầu tròn, hai lớp màu. cong: độ võng (âm là cong lên), w: độ dày
const muiTenCong = (x1, y1, x2, y2, cong = -40, w = 12, mau = ["#f2902a", "#ffc54d"]) => {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + cong, g = Math.atan2(y2 - cy, x2 - cx), d = w * 1.9, p = (r, k) => `${(x2 - k * Math.cos(g + r)).toFixed(1)} ${(y2 - k * Math.sin(g + r)).toFixed(1)}`;
  const than = `M${x1} ${y1}Q${cx} ${cy} ${p(0, d * .8)}`, dau = `M${p(0, w * .3)}L${p(.62, d * 1.25)}L${p(-.62, d * 1.25)}Z`;
  return `<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${than}" stroke="${mau[0]}" stroke-width="${w}"/><path d="${dau}" stroke="${mau[0]}" stroke-width="${w * .75}" fill="${mau[0]}"/><path d="${than}" stroke="${mau[1]}" stroke-width="${w * .5}"/><path d="${dau}" stroke="${mau[1]}" stroke-width="${w * .22}" fill="${mau[1]}"/></g>`;
};
const anh = (f, x, y, w, h) => `<image href="hinh/${f}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet"/>`;

const VIEN_CHIM = "M60 2L58 2L56 3L56 7L51 6L47 8L47 11L50 13L41 18L35 26L31 36L30 45L27 49L27 50L24 45L20 42L18 41L14 41L12 43L10 46L11 49L14 53L9 54L7 56L7 59L9 62L13 65L18 66L22 71L27 76L33 81L40 84L39 91L36 92L33 94L33 96L35 97L40 96L42 98L44 98L46 96L48 96L51 96L51 93L49 92L44 90L45 85L52 86L59 85L60 91L56 93L56 95L57 96L63 95L68 97L70 95L73 95L73 93L72 92L65 90L64 84L72 81L78 76L83 70L87 63L87 53L84 44L87 42L88 36L92 34L92 32L90 30L86 29L83 22L79 17L74 13L69 12L66 6Z"; // viền con chim, đo từ hinh/chim.webp
const NET_DUT = 'fill="none" stroke="#7c8fab" stroke-width="3" stroke-dasharray="5 4" stroke-linejoin="round"';
// bàn trơn, gầm rộng để vật dưới bàn không bị che
const ban = (x, y, w, h) => `<g fill="#c9772f" stroke="#232a54" stroke-width="3"><rect x="${x + 16}" y="${y + 20}" width="20" height="${h - 20}" rx="6"/><rect x="${x + w - 36}" y="${y + 20}" width="20" height="${h - 20}" rx="6"/></g><rect x="${x}" y="${y}" width="${w}" height="30" rx="12" fill="#f2a24a" stroke="#232a54" stroke-width="3"/><rect x="${x + 8}" y="${y + 5}" width="${w - 16}" height="7" rx="3.500" fill="#ffc681"/>`;
const dat2 = (ten, x, y, c) => mot("kho/" + ten, x, y, c, c); // vật trang trí, không tính vào số đếm
const vatTen = (c) => (c === "co-vn" ? ["covn"] : ["kho", c]);
const cung = (x, y, r, a) => `${x + r * Math.cos((a * Math.PI) / 180)} ${y + r * Math.sin((a * Math.PI) / 180)}`;
// bánh kem tròn nhìn từ trên xuống, vẽ phần từ góc a tới góc b (độ)
const banh = (x, y, r, a, b) => {
  const q = (k) => `M${x} ${y}L${cung(x, y, r * k, a)}A${r * k} ${r * k} 0 ${b - a > 180 ? 1 : 0} 1 ${cung(x, y, r * k, b)}Z`; let dau = "";
  for (let g = 22.5; g < 360; g += 45) { const h = g - 90; if (h > a && h < b) { const [p, t] = cung(x, y, r * .74, h).split(" ").map(Number); dau += `<circle cx="${p}" cy="${t}" r="${r * .105}" fill="#e5484d"/><circle cx="${p - r * .03}" cy="${t - r * .035}" r="${r * .03}" fill="#fff" opacity=".8"/>`; } }
  return `<path d="${q(1)}" fill="#f7a9c4" stroke="#232a54" stroke-width="3" stroke-linejoin="round"/><path d="${q(.56)}" fill="#fff3d6"/>${dau}`;
};
const thiep = (c) => `<g class="vat"><rect width="150" height="140" rx="16" fill="${{ heart: "#ffe1ec", star: "#dcecff", butterfly: "#dff5df" }[c]}" stroke="#1f2a55" stroke-width="4"/>${mot("kho/" + c, 26, 20, 98, 100)}</g>`;

// dấu chân: ba ngón của gà, hoặc dấu chân tròn có bốn ngón
// dấu chân vịt: ba ngón nối liền bằng màng
const NGON = '<path d="M0 10L0-13M0 8L-10-8M0 8L10-8" fill="none" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>';
const DAU_MANG = `<path d="M0 9L-10-8Q-5-7 0-13 5-7 10-8z" opacity=".75" stroke="none"/>${NGON}`, DAU_NGON = `${NGON}<path d="M0 10L0 15" stroke-width="3.600" stroke-linecap="round"/>`;
const the = (x, y, i, r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1f2a55" stroke="#fff" stroke-width="${r / 6}"/><text x="${x}" y="${y + r * .36}" text-anchor="middle" font-size="${r * 1.1}" font-weight="800" fill="#fff">${"ABC"[i]}</text>`;
const oLenh = (l) => { const [u, v] = { phai: [1, 0], trai: [-1, 0], xuong: [0, 1] }[l]; return `<rect x="6" y="6" width="88" height="88" rx="16" fill="#2f7fe0" stroke="#232a54" stroke-width="4"/>${muiTen(50 - u * 27, 50 - v * 27, 50 + u * 31, 50 + v * 31, "#fff", 11)}`; };
const DAU_TRON = `<ellipse cy="5" rx="7.500" ry="6" stroke="none"/><g stroke="none"><circle cx="-8" cy="-4" r="3"/><circle cx="-3" cy="-8" r="3"/><circle cx="3" cy="-8" r="3"/><circle cx="8" cy="-4" r="3"/></g>`;
// phố đêm: trời xanh thẫm, trăng, mặt đường sáng hơn để vật nổi rõ
const dem = (w, h, dat, tr = w - 46) => `<rect width="${w}" height="${h}" rx="16" fill="#35458f"/><circle cx="${tr}" cy="34" r="20" fill="#ffe89a"/><g fill="#ffe89a">${[[30, 24], [120, 44], [214, 20], [330, 40], [436, 22]].filter(([x]) => Math.abs(x - tr) > 44 && x < w - 10).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g><path d="M0 ${dat}H${w}V${h - 16}a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#dfe6f7"/>`;
const vuon = (w, h, dat) => `<rect width="${w}" height="${h}" rx="16" fill="#dff1ff"/><path d="M0 ${dat}H${w}V${h - 16}a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#bfe3a8"/>`;
const CANH = {
  // một vật to ở giữa
  mot: (t) => svg("260 220", `<ellipse cx="130" cy="206" rx="84" ry="10" fill="#e3edf5"/>` + mot(t, 30, 2, 200, 206)),
  // cổng tre có ổ khoá
  // hai cánh cổng có khe giữa, mỗi cánh hai bản lề; quai khoá luồn qua hai tai khoá nên cổng không mở được
  "cong-khoa": () => svg("420 270", vuon(420, 270, 210) + [66, 217].map((x) => `<g stroke="#232a54" stroke-width="2.500">${[0, 1, 2, 3].map((i) => `<rect x="${x + 5 + i * 33}" y="50" width="28" height="182" rx="9" fill="${i % 2 ? "#d9a650" : "#e6b962"}"/>`).join("")}</g><g fill="#a9743a" stroke="#232a54" stroke-width="3"><rect x="${x}" y="76" width="137" height="15" rx="6"/><rect x="${x}" y="198" width="137" height="15" rx="6"/></g>`).join("") + `<g fill="#9a6a35" stroke="#232a54" stroke-width="3"><rect x="36" y="26" width="26" height="222" rx="9"/><rect x="358" y="26" width="26" height="222" rx="9"/></g><g fill="#5d6b8a" stroke="#232a54" stroke-width="2.500">${[74, 196].map((y) => `<rect x="46" y="${y}" width="44" height="19" rx="6"/><rect x="330" y="${y}" width="44" height="19" rx="6"/>`).join("")}</g><g fill="none" stroke="#232a54" stroke-width="13"><circle cx="188" cy="128" r="13"/><circle cx="232" cy="128" r="13"/></g><g fill="none" stroke="#7c88a5" stroke-width="7"><circle cx="188" cy="128" r="13"/><circle cx="232" cy="128" r="13"/></g><path d="M188 160v-30a22 22 0 0 1 44 0v30" fill="none" stroke="#232a54" stroke-width="15"/><path d="M188 160v-30a22 22 0 0 1 44 0v30" fill="none" stroke="#c3ccdc" stroke-width="9"/><rect x="170" y="154" width="80" height="62" rx="13" fill="#f2b81f" stroke="#232a54" stroke-width="4"/><circle cx="210" cy="178" r="9" fill="#1f2a55"/><path d="M206 181h8l3 20h-14z" fill="#1f2a55"/>`),
  // ba hàng dấu chân từ bạn Cún tới ba nơi; hàng thứ nhất là dấu chân gà màu cam. noi[i]: hàng i dẫn tới đích thứ mấy
  "dau-chan": (dich, noi) => {
    const y = (i) => 52 + i * 98, mau = ["#e8721c", "#8e6ad8", "#1f8f86"], diem = noi.map((d, i) => Array.from({ length: 8 }, (_, k) => { const t = k / 7, m = t * t * (3 - 2 * t), px = 166 + t * 322, py = y(i) + (y(d) - y(i)) * m + (d === i ? 15 * Math.sin(t * 9) : 0), v = 6 * t * (1 - t) * (y(d) - y(i)) + (d === i ? 135 * Math.cos(t * 9) : 0); return [px, py, (Math.atan2(v, 322) * 180) / Math.PI + 90]; }));
    const t = diem.map((h, i) => h.filter(([x, y]) => !i || diem[0].every(([a, b]) => Math.hypot(a - x, b - y) > 34)).map(([x, y, g], k) => `<g transform="translate(${x.toFixed(1)} ${(y + (k % 2 ? 9 : -9)).toFixed(1)}) rotate(${g.toFixed(0)}) scale(1.3)" stroke="${mau[i]}" fill="${mau[i]}">${i ? DAU_TRON : DAU_NGON}</g>`).join("")).join("");
    return svg("620 300", `<rect width="620" height="300" rx="16" fill="#f3f8e6"/>` + t + dich.map((d, i) => dat(VAT[d] ? d : "kho", 516, y(i) - 47, 94, VAT[d] ? [] : [d])).join("") + mot("kho/dog", 4, 78, 140, 140));
  },
  // hàng rào gỗ thủng một lỗ chữ nhật đứng
  "hang-rao": () => svg("480 250", vuon(480, 250, 196) + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${18 + i * 75} 232V54l34.500-30 34.500 30v178z" fill="${i % 2 ? "#e9b571" : "#f0c080"}" stroke="#232a54" stroke-width="3" stroke-linejoin="round"/>`).join("") + `<g fill="#b87a38" stroke="#232a54" stroke-width="3"><rect x="8" y="66" width="464" height="14" rx="6"/><rect x="8" y="208" width="464" height="14" rx="6"/></g><rect x="213" y="92" width="46" height="106" rx="2" fill="#33405f" stroke="#fff" stroke-width="5" stroke-dasharray="11 7"/>`),
  // bức tường ba cửa sổ: vuông, tròn, tam giác; mỗi cửa sổ một vật
  "cua-so": ([a, b, c]) => svg("560 240", `<rect width="560" height="240" rx="16" fill="#ffe6bd"/><path d="M0 206H560V224a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#d98b5f"/><g fill="#e8f6ff" stroke="#232a54" stroke-width="15" stroke-linejoin="round"><rect x="28" y="38" width="142" height="142"/><circle cx="278" cy="109" r="76"/><path d="M462 20L552 182H372z"/></g><g fill="none" stroke="#b06f38" stroke-width="9" stroke-linejoin="round"><rect x="28" y="38" width="142" height="142"/><circle cx="278" cy="109" r="76"/><path d="M462 20L552 182H372z"/></g><g fill="#d9a25f" stroke="#232a54" stroke-width="2.500"><path d="M33 158H165V175H33zM223 156H333Q325 168 314 176H242Q231 168 223 156zM393 160H531L539 177H385z"/></g><g fill="#b06f38" stroke="#232a54" stroke-width="3"><rect x="14" y="188" width="170" height="13" rx="5"/><rect x="198" y="188" width="160" height="13" rx="5"/><rect x="372" y="188" width="180" height="13" rx="5"/></g>` + dat2(a, 48, 61, 102) + dat2(b, 227, 59, 102) + dat2(c, 424, 91, 76)),
  "nang-to": () => svg("480 250", vuon(480, 250, 190) + dat2("sun", 14, 6, 150) + dat2("grandmother", 176, 34, 208) + mot("cay", 380, 104, 96, 110)),
  // dãy bông hoa khuyết một chỗ ở giữa
  "day-giua": (...m) => svg(`${m.length * 92 + 8} 116`, m.map((c, i) => (c ? dat("bong", i * 92 + 4, 8, 92, [c]) : `<rect x="${i * 92 + 7}" y="12" width="86" height="86" rx="14" fill="#fff" stroke="#9db4cd" stroke-width="4" stroke-dasharray="8 8"/><text x="${i * 92 + 50}" y="72" text-anchor="middle" font-size="50" font-weight="800" fill="#1f2a55">?</text>`)).join("")),
  "hang-ban": (ten, n) => svg(`${n * 150 + 10} 170`, Array.from({ length: n }, (_, i) => `<ellipse cx="${80 + i * 150}" cy="160" rx="56" ry="8" fill="#e3edf5"/>` + dat2(ten, 8 + i * 150, 14, 144)).join("")),
  "bat-ngo": (...m) => svg(`${m.length * 150 + 10} 200`, m.map((t, i) => dat("anh", 8 + i * 150, 50, 144, [t], i + 1)).join("")),
  // em nhỏ đứng trong nhà, cạnh cửa ra vườn, quả bóng dưới chân
  "ra-cua": () => svg("480 250", `<rect width="480" height="250" rx="16" fill="#fff0d2"/><path d="M0 212H480V234a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#d9a06a"/>` + dat2("door", 246, 4, 216) + anh("na.webp", 84, 22, 190, 212) + dat2("ball-red", 34, 160, 74)),
  dem: (ten, n) => svg(`${n * 104 + 8} 150`, Array.from({ length: n }, (_, i) => dat(ten, 6 + i * 104, 42, 100, [], i + 1)).join("")),
  // dãy quy luật: mỗi vật một ô, ô cuối là dấu hỏi
  day: (...m) => svg(`${m.length * 92 + 104} 116`, m.map((c, i) => dat(vatTen(c)[0], i * 92 + 2, 8, 92, vatTen(c).slice(1))).join("") + `<rect x="${m.length * 92 + 10}" y="12" width="86" height="86" rx="14" fill="#fff" stroke="#1f2a55" stroke-width="4" stroke-dasharray="9 7"/><text x="${m.length * 92 + 53}" y="75" text-anchor="middle" font-size="56" font-weight="800" fill="#1f2a55">?</text>`),
  // các vật rải tự do, tìm vật lẻ đôi
  cum: (...m) => svg("520 300", m.map((c, i) => dat("kho", ...[[8, 10], [104, 148], [190, 8], [286, 148], [378, 14]][i], 140, [c])).join("")),
  "duoi-ban": (tren, duoi, canhBan) => svg("560 330", `<ellipse cx="275" cy="314" rx="265" ry="14" fill="#eef2f7"/>` + ban(20, 112, 320, 202) + dat("kho", 126, 2, 108, [tren]) + dat("kho", 118, 184, 124, [duoi]) + dat("kho", 376, 140, 172, [canhBan])),
  // hai khay, mỗi khay 4 quả; quả cần đếm mang số khi giải
  "hai-khay": (ten, a, b) => {
    let n = 0; const khay = (ds, x) => `<rect x="${x}" y="8" width="226" height="232" rx="26" fill="#f9cdb0" stroke="#ef7c5a" stroke-width="8"/>` + ds.map((c, i) => dat("kho", x + 18 + (i % 2) * 102, 34 + Math.floor(i / 2) * 106, 88, [c], c === ten ? ++n : "")).join("");
    return svg("490 250", khay(a, 8) + khay(b, 256));
  },
  "banh-khuyet": (goc) => svg("256 256", `<circle cx="128" cy="128" r="106" fill="#eef4fa" stroke="#8fb6dd" stroke-width="4"/>` + banh(128, 128, 92, goc - 90, 270)),
  // ba tấm thiệp chồng nhau, liệt kê từ dưới lên trên
  "chong-thiep": (...m) => svg("350 262", m.map((c, i) => `<g transform="${["translate(20 14) rotate(-6 75 70)", "translate(178 14) rotate(6 75 70)", "translate(100 112)"][i]}">${thiep(c)}</g>`).join("")),
  // xếp hàng chờ tới lượt: người đầu hàng đứng sát bạn nhận quà bên phải
  "xep-hang": (...m) => svg("720 214", `<ellipse cx="645" cy="196" rx="62" ry="12" fill="#e6edf5"/>` + anh("tho.webp", 565, 12, 160, 184) + m.map((c, i) => dat("kho", 404 - i * 134, 72, 92, [c], i + 1) + dat2("box-closed", 496 - i * 134, 126, 38)).join("") + muiTenCong(20, 196, 560, 196, 0, 12)),
  // dây bóng bay: noi[i] = dây của bóng thứ i dẫn tới đích thứ mấy
  "day-bong": (bong, dich, noi) => {
    // ba dây cùng một màu: bé phải lần theo dây, không nhìn màu mà đoán
    const x = (i) => 75 + i * 165; let nen = "", tren = "";
    noi.forEach((d, i) => { const p = `M${x(i)} 112C${x(i)} 190 ${x(d)} 170 ${x(d)} 262`; nen += `<path d="${p}" stroke="#fff" stroke-width="18" fill="none"/><path d="${p}" stroke="#6b5bb5" stroke-width="9" fill="none" stroke-linecap="round"/>`; });
    bong.forEach((c, i) => (tren += dat("kho", x(i) - 58, 0, 116, [c]))); dich.forEach((c, i) => (tren += dat("kho", x(i) - 52, 246, 104, [c])));
    return svg("480 352", nen + tren);
  },
  // bánh trên đĩa còn lại, bánh cạnh chú chó đã bị cắn
  "an-banh": (tong, an, goiNho) => {
    const con = tong - an, o = (i) => { const h = i < 4 ? 0 : 1, sl = h ? tong - 4 : 4; return [180 - 37 + ((h ? i - 4 : i) - (sl - 1) / 2) * 78, 64 + h * 88]; };
    let t = `<ellipse cx="180" cy="146" rx="178" ry="132" fill="#f4f9ff" stroke="#2f7fe0" stroke-width="5"/>`;
    for (let i = 0; i < con; i++) t += dat("kho", ...o(i), 74, ["cookie"], i + 1);
    if (goiNho) for (let i = con; i < tong; i++) { const [x, y] = o(i); t += `<circle cx="${x + 37}" cy="${y + 37}" r="33" ${NET_DUT}/>`; }
    // bánh đã ăn chỉ còn vụn, không vẽ bánh cắn dở vì bé sẽ đếm cả vào
    t += [[388, 232, 6], [404, 246, 4], [420, 236, 7], [436, 250, 4], [450, 238, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d98b3a"/>`).join("");
    return svg("700 286", t + muiTenCong(352, 62, 470, 92, -46, 13) + anh("gau.webp", 450, 6, 250, 268));
  },

  "ban-banh": () => svg("520 300", `<ellipse cx="260" cy="286" rx="225" ry="13" fill="#eef2f7"/>` + ban(110, 132, 300, 154) + dat2("cake", 198, 8, 124) + dat2("balloon-red", 4, 20, 110) + dat2("balloon-yellow", 406, 20, 110)),
  // trời mưa: Thỏ chưa có gì che
  "troi-mua": () => svg("480 250", `<rect width="480" height="250" rx="16" fill="#dcebf7"/><rect y="206" width="480" height="44" rx="14" fill="#b9d9a6"/>` + dat2("cloud", 26, -6, 140) + dat2("cloud", 314, -6, 140) + `<g stroke="#4f9bd8" stroke-width="6" stroke-linecap="round">${[[60, 124], [110, 150], [84, 190], [150, 112], [340, 124], [396, 116], [366, 164], [424, 152], [404, 196], [142, 186]].map(([x, y]) => `<path d="M${x} ${y}l-7 22"/>`).join("")}</g>` + anh("tho.webp", 150, 84, 180, 156)),
  // trống trường kêu: trống ở giữa, sóng âm hai bên
  "trong-truong": () => svg("480 250", dat2("school-drum", 130, 14, 220) + `<g fill="none" stroke="#f2a24a" stroke-width="9" stroke-linecap="round"><path d="M104 74q-26 44 0 88M70 52q-42 66 0 132M376 74q26 44 0 88M410 52q42 66 0 132"/></g>`),
  // Thỏ mời bé bánh kem: bánh ở giữa, mũi tên từ Thỏ sang bé
  "moi-banh": () => svg("520 250", `<ellipse cx="95" cy="238" rx="74" ry="9" fill="#eef2f7"/><ellipse cx="428" cy="238" rx="66" ry="9" fill="#eef2f7"/>` + anh("tho.webp", -10, 12, 210, 230) + `<rect x="196" y="206" width="130" height="14" rx="7" fill="#8fb6dd"/>` + dat2("cake", 202, 98, 118) + muiTenCong(186, 62, 346, 62, -34, 11) + anh("na.webp", 330, 26, 200, 214)),
  "sinh-nhat": () => svg("480 250", dat2("star-lantern", 4, 4, 112) + dat2("round-lantern", 366, 4, 112) + anh("tho.webp", 120, 2, 240, 244) + dat2("box-closed", 24, 138, 108) + dat2("cake", 348, 130, 116)),
  // gộp, level thấp: bên cho đứng trái, bên nhận đứng phải, mũi tên cong từ trái sang phải
  them: (a, b) => {
    const C = 98, w1 = Math.max(2, b) * C + 24, w2 = Math.max(2, a) * C + 24, x2 = w1 + 130, rong = x2 + w2;
    let t = `<rect x="2" y="2" width="${w1 - 4}" height="316" rx="26" fill="#fff1e2"/><rect x="${x2 + 2}" y="2" width="${w2 - 4}" height="316" rx="26" fill="#e4f7f4"/>` + mot("gau", w1 / 2 - 82, 12, 164, 164) + mot("tho", x2 + w2 / 2 - 82, 12, 164, 164);
    for (let i = 0; i < a; i++) t += dat("hoa", x2 + 14 + (w2 - 24 - a * C) / 2 + i * C, 212, 94, [], i + 1);
    for (let i = 0; i < b; i++) t += dat("hoa", 14 + (w1 - 24 - b * C) / 2 + i * C, 212, 94, [], a + i + 1);
    return svg(`${rong} 320`, t + muiTenCong(w1 + 12, 250, x2 - 12, 250, -58, 15));
  },
  // goiNho (level 1-2): chỗ chim vừa đậu để lại bóng nét đứt. Chim bay quay mặt theo hướng bay.
  bot: (tong, di, goiNho) => {
    const con = tong - di, rong = tong * 104 + 70; let t = `<path d="M0 320C${rong * .3} 310 ${rong * .62} 328 ${rong} 316" stroke="#8a5a3b" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    for (let i = 0; i < con; i++) t += dat("chim", 10 + i * 104, 222, 96, [], i + 1);
    for (let i = con; i < tong; i++) { // mỗi con bay lên từ đúng chỗ nó vừa đậu
      const x = 10 + i * 104, len = (i - con) * 26; t += dat("chimbay", x + 52, 40 - len + 14, 100);
      if (goiNho) t += `<g transform="translate(${x} 222) scale(.96)"><path d="${VIEN_CHIM}" ${NET_DUT}/></g>` + muiTenCong(x + 40, 212, x + 84, 158 - len, -14, 9);
    }
    return svg(`${rong} 344`, t);
  },

  luoi: (lenh, dich) => {
    const o = 100, x0 = 10, y0 = 70; let t = "";
    lenh.forEach((l, i) => { const x = 62 + i * 70; t += `<g class="the" data-i="${i}"><rect x="${x}" y="4" width="56" height="52" rx="10" fill="#1f2a55"/>${l === "phai" ? muiTen(x + 12, 30, x + 45, 30, "#fff", 6) : l === "xuong" ? muiTen(x + 28, 14, x + 28, 48, "#fff", 6) : muiTen(x + 44, 30, x + 11, 30, "#fff", 6)}</g>`; });
    for (let h = 0; h < 2; h++) for (let c = 0; c < 3; c++) t += `<rect x="${x0 + c * o}" y="${y0 + h * o}" width="${o}" height="${o}" fill="#f4f9ee" stroke="#9fb0c4" stroke-width="3"/>`;
    t += anh("tho.webp", x0 + 4, y0 + 2, 92, 95);
    dich.forEach((d, c) => (t += dat(d, x0 + c * o + 12, y0 + o + 12, 76)));
    let x = x0 + 62, y = y0 + 50, p = `M${x} ${y}`;
    lenh.forEach((l) => { if (l === "phai") x = (Math.floor((x - x0) / o) + 1) * o + x0 + 50; if (l === "trai") x -= o; if (l === "xuong") y += o - 30; p += `L${x} ${y}`; });
    return svg("320 280", t + `<path class="duong-di" d="${p}" fill="none" stroke="#e5484d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 14"/>`);
  },
  // dich: các đích từ trên xuống; noi[i]: đường i dẫn tới đích thứ mấy
  // các chấm tròn rơi trên phố đêm: [màu, to hay nhỏ]
  "cham-roi": (...m) => { let n = 0; return svg("620 250", dem(620, 250, 96) + m.map(([c, to], i) => { const [x, y] = [[64, 168], [150, 120], [226, 190], [306, 128], [384, 190], [460, 124], [542, 184], [592, 118]][i], r = to ? 62 : 26; return dat("cham", x - r / 2, y - r / 2, r, [c], c === "xanh" && to ? ++n : ""); }).join("")); },
  // đoàn múa lân đi sang phải: lân dẫn đầu, các bạn nối theo sau
  "doan-lan": (...m) => svg("760 230", dem(760, 230, 168, 52) + `<g class="vat" transform="translate(750 34) scale(-1.600 1.600)">${VAT.kho("lion-dance")}</g><g class="so-dem"><circle cx="670" cy="26" r="20" fill="#fff"/><text x="670" y="36" text-anchor="middle" font-size="28" font-weight="800" fill="#1f2a55">1</text></g>` + m.map((c, i) => dat("kho", 474 - i * 114, 82, 104, [c], i + 2)).join("") + muiTenCong(40, 212, 560, 212, 0, 10)),
  // bé muốn dùng cây đèn của Ếch: bé bên trái, đèn ở cạnh Ếch bên phải
  "muon-den": () => svg("520 250", dem(520, 250, 200) + anh("na.webp", 20, 26, 180, 206) + dat2("lamp", 226, 120, 104) + dat2("frog", 338, 62, 168)),
  // bản đồ 4 x 3 ô; lenh là các mũi tên, dich: [tên, cột, hàng]. Đường đi chỉ hiện khi đã trả lời
  "ban-do": (cot, lenh, dich) => {
    const o = 92, x0 = 66, y0 = 74, H = { phai: [1, 0], trai: [-1, 0], xuong: [0, 1] }; let x = cot, y = 0, t = "", p = `M${x0 + x * o + 46} ${y0 + 46}`;
    lenh.forEach((l, i) => { const a = 250 - lenh.length * 32 + i * 64, [u, v] = H[l]; t += `<rect x="${a}" y="4" width="54" height="52" rx="10" fill="#1f2a55"/>${muiTen(a + 27 - u * 16, 30 - v * 16, a + 27 + u * 18, 30 + v * 18, "#fff", 6)}`; x += u; y += v; p += `L${x0 + x * o + 46} ${y0 + y * o + 46}`; });
    for (let h = 0; h < 3; h++) for (let c = 0; c < 4; c++) t += `<rect x="${x0 + c * o}" y="${y0 + h * o}" width="${o}" height="${o}" fill="${(h + c) % 2 ? "#f4f9ee" : "#e6f2dc"}" stroke="#9fb0c4" stroke-width="2.500"/>`;
    return svg("500 356", t + mot("soc", x0 + cot * o + 5, y0 + 4, 82, 84) + dich.map(([d, c, h]) => mot(VAT[d] ? d : "kho/" + d, x0 + c * o + 8, y0 + h * o + 8, 76, 76)).join("") + `<path class="duong-di" d="${p}" fill="none" stroke="#e5484d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 14"/>`);
  },
  // Đóm treo đèn sai một chỗ: the[i] là vị trí mang thẻ A, B, C
  "day-sai": (day, the3) => svg(`${day.length * 84 + 16} 168`, `<path d="M0 12H${day.length * 84 + 16}" stroke="#232a54" stroke-width="5"/>` + day.map((t, i) => `<path d="M${50 + i * 84} 12v16" stroke="#232a54" stroke-width="3"/>` + dat2(t, 10 + i * 84, 24, 80)).join("") + the3.map((v, i) => the(50 + v * 84, 138, i, 22)).join("")),
  // Đóm vẽ sai một mũi tên: the3[i] là mũi tên mang thẻ A, B, C; dung là lệnh đã sửa, đường đúng chỉ hiện khi đã trả lời
  "ban-do-sai": (cot, lenh, the3, dung, dich) => {
    const o = 92, x0 = 66, y0 = 122, H = { phai: [1, 0], trai: [-1, 0], xuong: [0, 1] }; let t = "", x = cot, y = 0, p = `M${x0 + x * o + 46} ${y0 + 46}`;
    lenh.forEach((l, i) => { const a = 250 - lenh.length * 44 + i * 88, k = the3.indexOf(i); t += `<g transform="translate(${a + 8} 2) scale(.72)">${oLenh(l)}</g>${k < 0 ? "" : the(a + 44, 92, k, 17)}`; });
    dung.forEach((l) => { x += H[l][0]; y += H[l][1]; p += `L${x0 + x * o + 46} ${y0 + y * o + 46}`; });
    for (let h = 0; h < 3; h++) for (let c = 0; c < 4; c++) t += `<rect x="${x0 + c * o}" y="${y0 + h * o}" width="${o}" height="${o}" fill="${(h + c) % 2 ? "#f4f9ee" : "#e6f2dc"}" stroke="#9fb0c4" stroke-width="2.500"/>`;
    return svg("500 404", t + mot("soc", x0 + cot * o + 5, y0 + 4, 82, 84) + dat2(dich[0], x0 + dich[1] * o + 8, y0 + dich[2] * o + 8, 76) + `<path class="duong-di" d="${p}" fill="none" stroke="#e5484d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 14"/>`);
  },
  // bóng của lân rơi giữa ao, xa bờ
  "bong-ao": () => svg("640 260", dem(640, 260, 150) + `<path d="M196 196c0-44 92-62 222-62s206 24 206 62-88 56-214 56-214-14-214-56z" fill="#4db4ee" stroke="#232a54" stroke-width="4"/><g stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"><path d="M270 176q16-8 32 0M300 226q16-8 32 0M540 214q14-7 28 0"/><path d="M372 220q42 18 84 0"/></g>` + dat2("ball-red", 372, 128, 84) + `<g transform="translate(190 42) scale(-1.800 1.800)">${VAT.kho("lion-dance")}</g>`),
  // hai màu rồi hai hình: hàng trên ghép cùng màu, hàng dưới ghép cùng hình
  "doi-luat": () => { const h = (y, a, b, nen) => `<rect x="4" y="${y}" width="412" height="122" rx="22" fill="${nen}"/><g transform="translate(40 ${y + 11})">${VAT.nhan(...a)}</g><path d="M164 ${y + 61}h90" stroke="#1f2a55" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 17"/><g fill="#1f2a55"><circle cx="160" cy="${y + 61}" r="10"/><circle cx="258" cy="${y + 61}" r="10"/></g><g transform="translate(278 ${y + 11})">${b ? VAT.nhan(...b) : `<rect x="2" y="2" width="96" height="96" rx="16" fill="#fff" stroke="#1f2a55" stroke-width="4" stroke-dasharray="9 7"/><text x="50" y="70" text-anchor="middle" font-size="60" font-weight="800" fill="#1f2a55">?</text>`}</g>`; return svg("420 264", h(4, ["tim", "do"], ["sao", "do"], "#eef1f6") + h(138, ["tim", "xanh"], null, "#eef1f6")); },
  // n bạn dê, Đóm mới chia cho co bạn, mỗi bạn một củ; bạn còn lại đĩa trống
  "chia-thieu": (ten, qua, n, co) => svg(`${n * 142 + 10} 216`, Array.from({ length: n }, (_, i) => dat2(ten, 10 + i * 142, 0, 134) + `<ellipse cx="${77 + i * 142}" cy="180" rx="56" ry="26" fill="#fff" stroke="#232a54" stroke-width="3"/><ellipse cx="${77 + i * 142}" cy="179" rx="42" ry="17" fill="#e8f0f8"/>` + (i < co ? dat2(qua, 46 + i * 142, 138, 62) : "")).join("")),
  // hàng dấu chân gà dẫn tới cái giỏ
  "dau-la": () => svg("560 220", vuon(560, 220, 66) + Array.from({ length: 7 }, (_, i) => `<g transform="translate(${48 + i * 58} ${(i % 2 ? 168 : 122) + 4}) rotate(84) scale(2)" fill="#c2571a" stroke="#c2571a">${DAU_NGON}</g>`).join("") + mot("gio-chay", 430, 40, 130, 150)),
  // dây đèn lồng bị rèm che ở giữa: tổng, số đèn bên trái, số đèn bên phải. Trả lời xong thì rèm hé ra
  rem: (tong, a, b) => {
    const k = 84, x1 = 14 + a * k, w = 190, an = tong - a - b, moc = (x) => `<path d="M${x} 64v14" stroke="#232a54" stroke-width="3"/>`, den = (x) => mot("kho/round-lantern", x, 62, 80, 120);
    return svg(`${x1 + w + b * k + 20} 250`, `<path d="M0 64H${x1 + w + b * k + 20}" stroke="#232a54" stroke-width="5"/>` + Array.from({ length: a }, (_, i) => moc(50 + i * k) + dat("kho", 8 + i * k, 74, 84, ["round-lantern"], i + 1)).join("") + `<g stroke="#232a54" stroke-width="4"><rect x="${x1}" y="30" width="${w}" height="206" rx="10" fill="#c2354a"/>${[1, 2, 3, 4].map((i) => `<path d="M${x1 + i * 38} 56V234" stroke="#8f2236" stroke-width="6"/>`).join("")}<rect x="${x1 - 10}" y="20" width="${w + 20}" height="30" rx="12" fill="#f2b81f"/></g><g class="so-dem"><rect x="${x1 + 6}" y="54" width="${w - 12}" height="176" rx="8" fill="#fff3d6"/>${Array.from({ length: an }, (_, i) => den(x1 + w / 2 + (i - (an - 1) / 2) * 56 - 40)).join("")}</g>` + Array.from({ length: b }, (_, i) => moc(x1 + w + 52 + i * k) + dat("kho", x1 + w + 10 + i * k, 74, 84, ["round-lantern"], a + i + 1)).join(""));
  },
  // ba đường cùng màu tới các chùm đèn: so[i] là số đèn ở đích i, noi[i] là đích của đường i, uot là đường đi qua vũng nước
  "duong-nuoc": (so, noi, uot) => {
    const y = (i) => 62 + i * 112, b = y(noi[uot]), nx = 318, ny = b - 16; // vũng nước nằm trên đoạn cuối của đường ướt, xa chỗ giao nhau
    const nen = noi.map((d, i) => { const p = d === i ? `M128 ${y(i)}C168 ${y(i) - 62} 196 ${y(i) - 30} 222 ${y(i) + 4}S286 ${y(i) + 62} 318 ${y(i) + 8}S350 ${y(i) - 6} 372 ${y(i)}` : `M128 ${y(i)}C190 ${y(i) - 70} 200 ${y(i) + 60} 235 ${(y(i) + y(d)) / 2}S300 ${y(d) + (d ? -46 : 56)} 372 ${y(d)}`; return `<g class="duong" data-i="${i}"><path d="${p}" stroke="#fff" stroke-width="34" fill="none"/><path d="${p}" stroke="#232a54" stroke-width="22" fill="none" stroke-linecap="round"/><path class="long" d="${p}" stroke="${mauDuong(i)}" stroke-width="15" fill="none" stroke-linecap="round"/></g>`; }).join("");
    return svg("584 352", nen + `<g transform="translate(${nx} ${ny})"><path d="M-44 2C-46-16-22-14-12-22 4-30 18-18 28-18 48-18 50 4 36 12 26 24 4 16-8 21-26 27-44 18-44 2z" fill="#4db4ee" stroke="#232a54" stroke-width="3"/><ellipse cx="-8" cy="-3" rx="19" ry="8" fill="none" stroke="#fff" stroke-width="3"/><path d="M14 10q9-5 17-1" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M-30-22q-9-12-1-20 9 9 1 20zM34-20q-7-10 0-17 7 8 0 17z" fill="#4db4ee" stroke="#232a54" stroke-width="2.500"/></g>` + noi.map((_, i) => `<circle cx="122" cy="${y(i)}" r="27" fill="${mauNut(i)}" stroke="#fff" stroke-width="4"/><text x="122" y="${y(i) + 12}" text-anchor="middle" font-size="33" font-weight="800" fill="#fff">${"ABC"[i]}</text>`).join("") + so.map((n, i) => Array.from({ length: n }, (_, k) => mot("kho/round-lantern", 366 + k * 60, y(i) - 46, 92, 92)).join("")).join("") + mot("soc", -10, 104, 104, 140));
  },
  // ba bậc: bé, mẹ của bé, và mẹ của mẹ còn để dấu hỏi
  "cay-nha": () => { const o = (x, t) => `<circle cx="${x}" cy="112" r="82" fill="#fff" stroke="#232a54" stroke-width="4"/>${t}`; return svg("640 232", o(96, anh("na.webp", 36, 42, 120, 140)) + o(320, mot("kho/mother", 250, 40, 140, 144)) + o(544, `<text x="544" y="146" text-anchor="middle" font-size="96" font-weight="800" fill="#1f2a55">?</text>`) + muiTenCong(182, 112, 232, 112, 0, 11) + muiTenCong(406, 112, 456, 112, 0, 11)); },
  duong: (dich, noi) => {
    const y = (i) => 52 + i * 112; let nen = "", tren = "";
    noi.forEach((d, i) => {
      const p = d === i ? `M128 ${y(i)}C168 ${y(i) - 62} 196 ${y(i) - 30} 222 ${y(i) + 4}S286 ${y(i) + 62} 318 ${y(i) + 8}S350 ${y(i) - 6} 372 ${y(i)}` : `M128 ${y(i)}C190 ${y(i) - 70} 200 ${y(i) + 60} 235 ${(y(i) + y(d)) / 2}S300 ${y(d) + (d ? -46 : 56)} 372 ${y(d)}`;
      nen += `<g class="duong" data-i="${i}"><path d="${p}" stroke="#fff" stroke-width="${capVe > 1 ? 34 : 30}" fill="none"/><path d="${p}" stroke="#232a54" stroke-width="22" fill="none" stroke-linecap="round"/><path class="long" d="${p}" stroke="${mauDuong(i)}" stroke-width="${capVe > 1 ? 15 : 17}" fill="none" stroke-linecap="round"/></g>`;
      tren += `<circle cx="122" cy="${y(i)}" r="27" fill="${mauNut(i)}" stroke="#fff" stroke-width="4"/><text x="122" y="${y(i) + 12}" text-anchor="middle" font-size="33" font-weight="800" fill="#fff">${"ABC"[i]}</text>`;
    });
    dich.forEach((d, i) => (tren += dat(d, 374, y(i) - 48, 96)));
    return svg("474 334", nen + tren + anh("tho.webp", -16, 90, 124, 150));
  },
  den: () => svg("220 240", `<rect x="100" y="170" width="20" height="70" fill="#59637a"/><rect x="55" y="6" width="110" height="176" rx="20" fill="#2b3246"/><circle cx="110" cy="54" r="38" fill="#e5484d"/><circle cx="110" cy="136" r="38" fill="#3e485f"/><g fill="#fff"><circle cx="110" cy="31" r="7"/><rect x="101" y="40" width="18" height="24" rx="6"/><rect x="102" y="60" width="7" height="22" rx="3"/><rect x="111" y="60" width="7" height="22" rx="3"/></g><g fill="#59637a"><circle cx="112" cy="114" r="7"/><path d="M104 123h15l3 18-7 2 8 20-8 3-9-20-9 19-7-3 10-24z"/></g>`),
// Một em nhỏ (chính là bé) đứng chờ trên vỉa hè, trường ở bên kia đường; không vẽ bé bước xuống đường
// vạch qua đường: các vạch trắng nằm dọc theo chiều xe chạy, xếp nối nhau từ lề này sang lề kia (người dùng sửa 01/01/2027)
"via-he": () => svg("420 310", `<rect width="420" height="310" rx="16" fill="#dff1ff"/><rect y="78" width="420" height="34" fill="#a9d98a"/><rect y="108" width="420" height="10" fill="#e9dcc3"/><rect y="118" width="420" height="72" fill="#6f7a8d"/><g fill="#fff">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="172" y="${120.5 + i * 11.8}" width="124" height="6.800"/>`).join("")}</g><rect y="190" width="420" height="120" rx="12" fill="#f1e4cb"/><path d="M0 190H420" stroke="#d3c19b" stroke-width="5"/>` + mot("kho/school", 176, 2, 116, 112) + anh("na.webp", 66, 198, 110, 108)),
"co-giao": () => svg("340 250", mot("cong-truong", 45, 0, 250, 250) + anh("co-giao.webp", 85, 78, 170, 168)),
};
export const canh = (ten, ...a) => CANH[ten](...a);

// ---- dải hình gợi câu hỏi: bé chưa đọc, chưa nghe được tiếng Anh nhìn hình là đoán ra câu hỏi (KHUNG mục 0c5)
// mỗi mẩu: "kho/ten" là hình trong kho, "n7" là số 7, "v2" là số 2 khoanh vàng, còn lại là ký hiệu dưới đây
const net = (d, m = "#1f2a55", r = 9) => `<path d="${d}" fill="none" stroke="${m}" stroke-width="${r}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bongGoi = (x, y, m, r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}" stroke="#1f2a55" stroke-width="4"/>`;
const GOI = {
  hoi: () => `<rect x="10" y="10" width="80" height="80" rx="18" fill="#fff" stroke="#1f2a55" stroke-width="5" stroke-dasharray="11 8"/><text x="50" y="74" text-anchor="middle" font-size="68" font-weight="800" fill="#1f2a55">?</text>`,
  kinh: () => `<circle cx="42" cy="42" r="27" fill="#d5ecff" stroke="#1f2a55" stroke-width="9"/>` + net("M63 63L86 86", "#1f2a55", 14),
  sai: () => net("M22 22L78 78M78 22L22 78", "#e5484d", 17), dung: () => net("M18 54L42 77 83 26", "#2a9d62", 16),
  muiten: () => net("M12 50H84M58 24L86 50 58 76"), len: () => net("M50 88V16M24 42L50 14 76 42"), xuong: () => net("M50 12V84M24 58L50 86 76 58"),
  cong: () => net("M50 20V80M20 50H80", "#1f2a55", 13), tru: () => net("M20 50H80", "#1f2a55", 13), bang: () => net("M20 36H80M20 64H80", "#1f2a55", 12),
  so: () => `<g fill="#f2ae1c" stroke="#1f2a55" stroke-width="4"><circle cx="17" cy="76" r="12"/><circle cx="50" cy="76" r="12"/><circle cx="83" cy="76" r="12"/></g><g font-size="44" font-weight="800" fill="#1f2a55" text-anchor="middle"><text x="17" y="50">1</text><text x="50" y="50">2</text><text x="83" y="50">3</text></g>`,
  timsai: () => GOI.kinh() + net("M31 31L53 53M53 31L31 53", "#e5484d", 10), be: () => mot("na"),
  cungmau: () => `<circle cx="20" cy="50" r="17" fill="#e5484d" stroke="#1f2a55" stroke-width="5"/>` + net("M44 43H56M44 57H56", "#1f2a55", 6) + `<rect x="64" y="34" width="32" height="32" fill="#e5484d" stroke="#1f2a55" stroke-width="5"/>`,
  cunghinh: () => `<rect x="4" y="34" width="32" height="32" fill="#e5484d" stroke="#1f2a55" stroke-width="5"/>` + net("M44 43H56M44 57H56", "#1f2a55", 6) + `<rect x="64" y="34" width="32" height="32" fill="#2f7fe0" stroke="#1f2a55" stroke-width="5"/>`,
  itcham: () => [[20, 5], [50, 3], [80, 1]].map(([x, n], j) => `<rect x="${x - 14}" y="8" width="28" height="84" rx="9" fill="${j === 2 ? "#ffc93c" : "#fff"}" stroke="#1f2a55" stroke-width="4"/>` + Array.from({ length: n }, (_, k) => `<circle cx="${x}" cy="${80 - k * 15}" r="6" fill="#2f7fe0"/>`).join("")).join(""),
  chamto: () => bongGoi(38, 44, "#2f7fe0", 32) + bongGoi(82, 78, "#2f7fe0", 11) + net("M68 64L96 92M96 64L68 92", "#e5484d", 7),
  rem: () => `<rect x="14" y="20" width="72" height="72" rx="5" fill="#c2354a" stroke="#1f2a55" stroke-width="5"/><rect x="6" y="10" width="88" height="16" rx="7" fill="#f2b81f" stroke="#1f2a55" stroke-width="5"/><text x="50" y="82" text-anchor="middle" font-size="58" font-weight="800" fill="#fff">?</text>`,
  xa: () => `<path d="M6 50H94" stroke="#1f2a55" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 17"/>` + net("M36 30L64 70M64 30L36 70", "#e5484d", 10),
  noi: () => `<path d="M16 14h68a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10H48L26 90V70H16A10 10 0 0 1 6 60V24a10 10 0 0 1 10-10z" fill="#fff" stroke="#1f2a55" stroke-width="6" stroke-linejoin="round"/><g fill="#1f2a55"><circle cx="30" cy="42" r="6"/><circle cx="50" cy="42" r="6"/><circle cx="70" cy="42" r="6"/></g>`,
  doi: () => net("M26 50H74", "#1f2a55", 7) + bongGoi(22, 50, "#9db4cd") + bongGoi(78, 50, "#9db4cd"), le: () => bongGoi(50, 50, "#9db4cd", 22),
  mau: () => bongGoi(50, 27, "#e5484d") + bongGoi(27, 68, "#2f7fe0") + bongGoi(73, 68, "#f2b81f"),
  hinh: () => `<g fill="#fff" stroke="#1f2a55" stroke-width="7" stroke-linejoin="round"><circle cx="27" cy="30" r="18"/><rect x="58" y="12" width="34" height="34"/><path d="M50 56L72 92H28z"/></g>`,
  khuyet: () => `<path d="M50 50V12A38 38 0 1 0 88 50z" fill="#f4b183" stroke="#1f2a55" stroke-width="6" stroke-linejoin="round"/>`, tron: () => `<circle cx="50" cy="50" r="38" fill="#f4b183" stroke="#1f2a55" stroke-width="6"/>`,
  trencung: () => `<g stroke="#1f2a55" stroke-width="5"><rect x="8" y="46" width="46" height="42" rx="7" fill="#c3d0e0"/><rect x="46" y="46" width="46" height="42" rx="7" fill="#c3d0e0"/><rect x="26" y="14" width="48" height="48" rx="7" fill="#ffe08a"/></g>`,
  day: () => net("M12 78C40 90 30 20 56 40S70 80 90 18", "#6b5bb5", 8), nhieu: () => `<g fill="#c3d0e0" stroke="#1f2a55" stroke-width="4"><rect x="8" y="60" width="22" height="30"/><rect x="39" y="44" width="22" height="46"/><rect x="70" y="12" width="22" height="78" fill="#ffc93c"/></g>`,
  it: () => `<g fill="#c3d0e0" stroke="#1f2a55" stroke-width="4"><rect x="8" y="12" width="22" height="78"/><rect x="39" y="36" width="22" height="54"/><rect x="70" y="64" width="22" height="26" fill="#ffc93c"/></g>`,
  tamgiac: () => `<path d="M50 14L90 84H10z" fill="#9db4cd" stroke="#1f2a55" stroke-width="7" stroke-linejoin="round"/>`, chamxanh: () => bongGoi(50, 50, "#2f7fe0", 34),
  nuoc: () => `<path d="M50 10C66 34 80 48 80 64a30 27 0 0 1-60 0C20 48 34 34 50 10z" fill="#4db4f0" stroke="#1f2a55" stroke-width="6"/>`,
  lenh: () => oLenh("phai"),
};
const mauGoi = (t) => t.startsWith("kho/") ? mot(t) : /^[nv]\d+$/.test(t) ? (t[0] === "v" ? `<circle cx="50" cy="50" r="44" fill="#ffe08a" stroke="#f2ae1c" stroke-width="7"/>` : "") + `<text x="50" y="74" text-anchor="middle" font-size="68" font-weight="800" fill="#1f2a55">${t.slice(1)}</text>` : GOI[t]();
export const coGoi = (t) => t.startsWith("kho/") || /^[nv]\d+$/.test(t) || !!GOI[t];
export const daiGoi = (ds) => `<div class="goi-hinh" aria-hidden="true">${ds.map((t) => `<svg viewBox="0 0 100 100">${mauGoi(t)}</svg>`).join("")}</div>`;
