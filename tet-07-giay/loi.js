// "Tết này ba có về không?", episode 7, "Áo mới" (2026-12-30): the 26th of the last lunar month before Tết 2000. The
// outline is in .superpowers/specs/2026-12-27-tet-nay-ba-co-ve-khong.md. Chú Tư brings new shirts and, his secret already
// out since episode 6, says whose they are and where Ba is: near the bus station, lame, selling lottery tickets, watching
// the buses for home leave every day. The shirts are last year's size. Ba is seen only from behind; his face waits for
// episode 10. Why Nội does not go and fetch him is episode 8. Fiction.
const TEMPO = 1;
const MUSIC = "night";
const SUBS = true;
// the voices of episodes 1 and 5
const VIENEU = { "": "Mỹ Duyên", "Nội": ["Mỹ Duyên", 0.82, 0.9, 36], "Na": "Thục Đoan", "Thảo": "Kim Thanh", "Chú Tư": "Đức Trí" };
// Nội halts between words, as the old do; the subtitle keeps the plain sentence
const READ = {
  "Nó đang ở đâu?": "Nó... đang ở đâu?",
  "Sao nó không về?": "Sao nó... không về?",
};
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["Áo mới"], hold: 0.3, lines: [["Na", "Áo mới! Có áo mới nè chị!"]] },
  { label: "boc", mood: "calm", hot: ["cái bọc"], hold: 0.3, lines: [N("Hai mươi sáu tháng Chạp. Chú Tư đem qua một cái bọc.")] },
  { label: "goi", mood: "calm", hot: ["anh Hải gởi"], hold: 0.5, lines: [["Chú Tư", "Của anh Hải gởi. Ảnh dặn con nói là con mua."]] },
  { label: "dau", mood: "tense", hot: [], hold: 0.4, lines: [["Nội", "Nó đang ở đâu?"]] },
  { label: "tro", mood: "sad", hot: ["bán vé số"], hold: 0.5, lines: [["Chú Tư", "Dạ, ở trọ gần bến xe. Chân ảnh đi cà nhắc, không ai mướn. Ảnh bán vé số."]] },
  { label: "xe", mood: "sad", hot: ["quay vô"], hold: 1.2, lines: [["Chú Tư", "Ngày nào ảnh cũng ra bến, đứng coi xe Bến Tre chạy. Rồi ảnh quay vô."]] },
  { label: "sao", mood: "sad", hot: [], hold: 0.4, lines: [["Nội", "Sao nó không về?"]] },
  { label: "ganh", mood: "sad", hot: ["gánh nặng"], hold: 0.9, lines: [["Chú Tư", "Ảnh sợ thành gánh nặng cho bác."]] },
  { label: "chat", mood: "sad", hot: ["chật rồi"], hold: 0.8, lines: [["Na", "Chị ơi... áo chật rồi."]] },
  { label: "kết", mood: "sad", hot: ["đã lớn"], hold: 2.6, lines: [N("Ba mua theo cỡ năm ngoái. Ba đâu biết tụi tôi đã lớn.")] },
];
