// "Tết này ba có về không?", episode 6, "Miếng vá" (2026-12-30): the 25th of the last lunar month before Tết 2000. The
// outline is in .superpowers/specs/2026-12-27-tet-nay-ba-co-ve-khong.md. The orange patch on Ba's hat is not Nội's sewing;
// chú Tư comes back and tells the truth: Ba fell from a scaffold days after going back to work last Tết, broke his leg and
// asked him to say nothing. So no building site had him all year, which is why the letters of episode 3 came back. It breaks the "ba khoẻ" of episodes 2 and 3. Where Ba is and why he stays away is episode 7. Fiction.
const TEMPO = 1;
const MUSIC = "night";
const SUBS = true;
// the voices of episodes 1 and 5
const VIENEU = { "": "Mỹ Duyên", "Nội": ["Mỹ Duyên", 0.82, 0.9, 36], "Na": "Thục Đoan", "Thảo": "Kim Thanh", "Chú Tư": "Đức Trí" };
// Nội halts between words, as the old do; the subtitle keeps the plain sentence
const READ = {
  "Miếng vá này, đâu phải nội vá.": "Miếng vá này... đâu phải nội vá.",
  "Cái nón này rách hồi nào vậy con?": "Cái nón này... rách hồi nào vậy con?",
  "Nội giấu tụi nhỏ. Còn nó thì giấu nội.": "Nội giấu tụi nhỏ... Còn nó... thì giấu nội.",
};
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["đâu phải"], hold: 0.4, lines: [["Nội", "Miếng vá này, đâu phải nội vá."]] },
  { label: "hom", mood: "calm", hot: ["bỏ lại"], hold: 0.3, lines: [N("Hai mươi lăm tháng Chạp. Hôm qua, chú Tư bỏ lại cái nón rồi đi một mạch.")] },
  { label: "lanh", mood: "calm", hot: ["còn lành"], hold: 0.5, lines: [N("Hồi ba đi làm, cái nón còn lành.")] },
  { label: "cua", mood: "tense", hot: ["không dám vô"], hold: 0.6, lines: [N("Chiều đó, chú Tư quay lại. Chú đứng ngoài cửa hoài, không dám vô.")] },
  { label: "hoi", mood: "tense", hot: [], hold: 0.4, lines: [["Nội", "Cái nón này rách hồi nào vậy con?"]] },
  { label: "te", mood: "sad", hot: ["té giàn giáo"], hold: 1, lines: [["Chú Tư", "Dạ... hồi ra Giêng. Anh Hải mới đi làm lại mấy bữa thì té giàn giáo."]] },
  { label: "gay", mood: "sad", hot: ["đừng nói"], hold: 0.6, lines: [["Chú Tư", "Ảnh gãy chân, nghỉ làm từ đó. Ảnh dặn con đừng nói, sợ bác lo."]] },
  { label: "thu", mood: "sad", hot: ["Hèn chi"], hold: 0.7, lines: [N("Hèn chi bảy lá thư, gửi tới công trình nào cũng bị trả về.")] },
  { label: "giau", mood: "sad", hot: [], hold: 0.8, lines: [["Nội", "Nội giấu tụi nhỏ. Còn nó thì giấu nội."]] },
  { label: "khoe", mood: "sad", hot: ["không có khoẻ"], hold: 1, lines: [["Na", "Vậy là... ba không có khoẻ hả nội?"]] },
  { label: "kết", mood: "sad", hot: ["trả lời"], hold: 2.6, lines: [N("Mấy bữa nay, ai cũng nói ba khoẻ. Giờ không ai trả lời con Na.")] },
];
