// "Chuyện quán net chú Ba": "Ván cuối". Second stand-alone story of the series begun with quan-net-01-giay
// (2026-12-22), told by chú Ba, built around an old game as the user asked on 2026-12-22: two friends who play a solo of
// Đế chế (the strategy game's common Vietnamese name, said, never shown: no picture, logo or sound of the real game)
// every Sunday at PCs 7 and 8, the loser buying phở. Long has not won once in three years. On the last Sunday before
// Hùng leaves for university in Saigon, Long wins; chú Ba, standing behind Hùng, saw him move no unit all game. Ten
// years on, Long tells chú Ba he knew, and that is why he paid for the phở that day anyway. Meaning: a friend's gift
// accepted by giving one back. chú Ba reads with Thiền Tâm Đức, Long with Quốc Tuấn. Fiction.
const TEMPO = 1; // VieNeu reads at its own pace, as the Vô Đối stories do
const MUSIC = "dance3"; // its real-life moods drop to a lo-fi groove
const SUBS = true;
const VIENEU = { "": "Thiền Tâm Đức", "Long": "Quốc Tuấn" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["chưa thắng"], hold: 0.3, lines: [N("Ba năm, thằng Long chưa thắng thằng Hùng một ván Đế chế nào.")] },
  { label: "luat", mood: "calm", hot: ["trả phở"], hold: 0.4, lines: [N("Chủ nhật nào cũng solo ở máy bảy và máy tám. Thua thì trả phở.")] },
  { label: "thua", mood: "calm", hot: ["lại trả"], hold: 0.4, lines: [N("Long thua. Trả phở. Tuần sau lại thua. Lại trả.")] },
  { label: "di", mood: "sad", hot: ["ván cuối"], hold: 0.5, lines: [N("Rồi Hùng đỗ đại học trong Sài Gòn. Chủ nhật cuối cùng. Ván cuối cùng.")] },
  { label: "thang", mood: "tense", hot: ["Long thắng"], hold: 0.4, lines: [N("Lần đầu tiên, Long thắng."), ["Long", "Tao thắng rồi! Mày trả phở!"]] },
  { label: "sau", mood: "tense", hot: ["không đánh"], hold: 0.8, lines: [N("Tôi đứng sau máy Hùng. Cả ván, nó không cho quân nào đánh.")] },
  { label: "kết", mood: "sad", hot: ["vẫn trả"], hold: 3.5, lines: [N("Mười năm sau, Long quay lại quán. Nó bảo tôi:"), ["Long", "Con biết nó nhường. Nên hôm đó, con vẫn trả phở."]] },
];
