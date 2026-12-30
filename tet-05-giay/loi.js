// "Tết này ba có về không?", episode 5, "Cái nón" (2026-12-30): the 24th of the last lunar month before Tết 2000. The
// outline is in .superpowers/specs/2026-12-27-tet-nay-ba-co-ve-khong.md. Before dawn Nội leaves for the bus of episode 4
// and Na takes a man in Ba's hat for Ba. He is chú Tư, who worked with him; he says Ba left the job almost a year ago and that he
// does not know where he is, but the hat shows he has seen him since. The truth is episode 6. Fiction.
const TEMPO = 1;
const MUSIC = "night";
const SUBS = true;
// the voices of episode 1; the user chose chú Tư's on 2026-12-30
const VIENEU = { "": "Mỹ Duyên", "Nội": ["Mỹ Duyên", 0.82, 0.9, 36], "Na": "Thục Đoan", "Thảo": "Kim Thanh", "Chú Tư": "Đức Trí" };
// Nội halts between words, as the old do; the subtitle keeps the plain sentence
const READ = {
  "Thằng Hải đâu, sao không về chung với con?": "Thằng Hải đâu... sao không về... chung với con?",
  "Vậy giờ nó ở đâu?": "Vậy... giờ nó ở đâu?",
};
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Ba về"], hold: 0.2, lines: [["Na", "Ba về! Ba về rồi nội ơi!"]] },
  { label: "ngo", mood: "calm", hot: ["giờ sáng"], hold: 0.3, lines: [N("Bốn giờ sáng, hai mươi bốn tháng Chạp. Nội vừa xách giỏ ra tới đầu ngõ.")] },
  { label: "om", mood: "tense", hot: ["không phải ba"], hold: 0.7, lines: [N("Con Na chạy tới, ôm chầm lấy người đó."), N("Nhưng đó không phải ba.")] },
  { label: "tu", mood: "calm", hot: ["chú Tư"], hold: 0.3, lines: [N("Là chú Tư, làm chung công trình với ba, về quê ăn Tết.")] },
  { label: "hoi", mood: "tense", hot: [], hold: 0.4, lines: [["Nội", "Thằng Hải đâu, sao không về chung với con?"]] },
  { label: "nghi", mood: "tense", hot: ["nghỉ làm"], hold: 0.5, lines: [["Chú Tư", "Dạ... anh Hải nghỉ làm gần một năm rồi bác."]] },
  { label: "dau", mood: "sad", hot: [], hold: 0.4, lines: [["Nội", "Vậy giờ nó ở đâu?"], ["Chú Tư", "Dạ... con không biết."]] },
  { label: "ve", mood: "sad", hot: ["không còn chỗ nào"], hold: 0.8, lines: [N("Nội có vé xe, mà không còn chỗ nào để tìm.")] },
  { label: "non", mood: "tense", hot: ["nón của ba"], hold: 0.8, lines: [["Na", "Chú ơi, sao chú đội nón của ba con?"]] },
  { label: "kết", mood: "tense", hot: ["giấu cái nón"], hold: 2.6, lines: [N("Chú Tư giật mình, giấu cái nón ra sau lưng.")] },
];
