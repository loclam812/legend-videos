// "Tết này ba có về không?", episode 2, "Nội đọc rồi" (2026-12-28): the 21st of the last lunar month before Tết 2000. The
// outline is in .superpowers/specs/2026-12-27-tet-nay-ba-co-ve-khong.md. Na asks Nội why the letters are unopened; Nội
// says she has read them and, cornered by the child's face, promises that their father is coming home. Nothing here may
// hint that the letters are her own, returned by the post: that is episode 3. Fiction.
const TEMPO = 1;
const MUSIC = "night";
const SUBS = true;
// the voices of episode 1
const VIENEU = { "": "Mỹ Duyên", "Nội": ["Mỹ Duyên", 0.82, 0.9, 36], "Na": "Thục Đoan", "Thảo": "Kim Thanh" };
// Nội halts between words, as the old do; the subtitle keeps the plain sentence
const READ = {
  "Nội đọc hết rồi.": "Nội... đọc hết rồi.",
  "Ba con nói, ba con khoẻ.": "Ba con nói... ba con... khoẻ.",
  "Có. Ba con về.": "Có... Ba con về.",
  "Khói bếp... cay mắt quá con.": "Khói bếp... cay mắt... quá con.",
};
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["không mở"], hold: 0.1, lines: [["Na", "Nội ơi, sao nội không mở thư của ba?"]] },
  { label: "roi", mood: "calm", hot: ["đọc hết rồi"], hold: 0.5, lines: [["Nội", "Nội đọc hết rồi."]] },
  { label: "kin", mood: "tense", hot: ["dán kín"], hold: 0.5, lines: [N("Nhưng bảy lá thư vẫn còn dán kín.")] },
  { label: "hoi", mood: "calm", hot: [], hold: 0.4, lines: [["Thảo", "Vậy... ba viết gì hả nội?"], ["Nội", "Ba con nói, ba con khoẻ."]] },
  { label: "tet", mood: "sad", hot: ["Tết này"], hold: 1.8, lines: [["Na", "Ba có nói Tết này ba về không nội?"]] },
  { label: "co", mood: "sad", hot: ["Ba con về"], hold: 0.8, lines: [["Nội", "Có. Ba con về."]] },
  { label: "doi", mood: "calm", hot: ["từ sáng tới trưa"], hold: 0.8, lines: [N("Con Na mừng quá, chạy ra đầu ngõ đứng đợi. Đợi từ sáng tới trưa.")] },
  { label: "sao", mood: "tense", hot: ["sao nội biết"], hold: 0.7, lines: [["Thảo", "Nội ơi, thư chưa mở, sao nội biết?"]] },
  { label: "bep", mood: "sad", hot: [], hold: 0.5, lines: [N("Nội quay mặt vô bếp. Vai nội run run."), ["Nội", "Khói bếp... cay mắt quá con."]] },
  { label: "kết", mood: "sad", hot: ["chưa nhóm lửa"], hold: 2.8, lines: [N("Nhưng sáng đó, nội chưa nhóm lửa.")] },
];
