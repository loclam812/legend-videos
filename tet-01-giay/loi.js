// "Tết này ba có về không?", episode 1, "Bảy lá thư" (2026-12-27): the first of ten episodes, one for each lunar day from
// the 20th to the 29th of the last month before Tết 2000, to be posted on the same lunar days before Tết 2027 (both
// months have 29 days, so neither year has a "ba mươi Tết"; the last episodes turn on that). The outline is in
// .superpowers/specs/2026-12-27-tet-nay-ba-co-ve-khong.md. Na (6) sees Nội hide a letter from their father; Nội says there
// was none; at night Thảo finds seven under the pillow, all unopened, and Nội is awake. Why (they are
// her own, returned by the post) comes in episode 3 and must not be hinted at here beyond a faint red stamp. Thảo tells it as a grown woman. Fiction.
const TEMPO = 1;
const MUSIC = "night";
const SUBS = true;
// chosen by the user on 2026-12-27; Nội is the narrator's voice lowered and, since 2026-12-28, aged
const VIENEU = { "": "Mỹ Duyên", "Nội": ["Mỹ Duyên", 0.82, 0.9, 36], "Na": "Thục Đoan", "Thảo": "Kim Thanh" };
// Nội halts between words, as the old do; the subtitle keeps the plain sentence
const READ = { "Không. Có thư nào đâu con.": "Không... Có thư nào đâu con." };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["giấu thư"], hold: 0, lines: [["Na", "Chị ơi! Nội giấu thư của ba!"]] },
  { label: "suyt", mood: "tense", hot: [], hold: 0.4, lines: [["Thảo", "Nói nhỏ thôi!"]] },
  { label: "ke", mood: "calm", hot: ["một lần"], hold: 0.2, lines: [N("Hai mươi tháng Chạp, năm 2000. Ba tôi đi làm xa, cả năm chỉ về một lần, vào dịp Tết.")] },
  { label: "cho", mood: "calm", hot: ["Nội nói vậy"], hold: 0.4, lines: [N("Năm đó, ba chưa gửi về một chữ nào. Nội nói vậy.")] },
  { label: "com", mood: "calm", hot: [], hold: 1.2, lines: [["Thảo", "Nội ơi, ba có gửi thư không nội?"], ["Nội", "Không. Có thư nào đâu con."]] },
  { label: "doi", mood: "sad", hot: ["lần đầu tiên"], hold: 0.5, lines: [N("Nội chưa nói dối tôi bao giờ. Đó là lần đầu tiên.")] },
  { label: "dem", mood: "tense", hot: [], hold: 2.2, lines: [["Na", "Có không chị?"]] },
  { label: "bay", mood: "tense", hot: ["Bảy lá"], hold: 0.6, lines: [N("Không phải một lá. Bảy lá.")] },
  { label: "dan", mood: "sad", hot: ["chưa lá nào"], hold: 0.8, lines: [["Thảo", "Na... chưa lá nào được mở."]] },
  { label: "kết", mood: "tense", hot: ["chưa hề ngủ"], hold: 2.6, lines: [N("Còn nội thì chưa hề ngủ.")] },
];
