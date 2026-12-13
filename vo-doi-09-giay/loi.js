// Vô Đối, episode 9 (Lv 42), "Ai là Vô Đối?": pays off episode 8. Tuấn grabs the boy in glasses, the one who shouted
// "Vô Đối", and the boy, who has just heard Minh hiss "Suỵt!", takes the name for him. Tuấn laughs, then challenges the
// "Vô Đối" to a solo before the whole cafe on Sunday, the loser deleting his account; the boy has never won a match.
// The first episode in the format the analytics of 2026-12-13 pointed to: a spoken conflict at 0 s, the twist before
// 15 s, about 35 to 40 s long. Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance"; // the pieces rotate: episode 7 dance2, 8 dance3, 9 dance
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Mây Trắng": "Quốc Tuấn" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Vô Đối"], hold: 0.3, lines: [["Tuấn", "Thằng kính! Mày là Vô Đối hả?!"]] },
  { label: "nhin", mood: "tense", hot: ["suỵt"], hold: 0.5, lines: [N("Nó nhìn sang tôi. Tôi vừa bảo nó: suỵt.")] },
  { label: "nhan", mood: "tense", hot: ["Vô Đối"], hold: 1.6, lines: [["Mây Trắng", "Ừ. Tớ là Vô Đối."]] },
  { label: "cuoi", mood: "bright", hot: ["hóa ra"], hold: 0.5, lines: [["Tuấn", "Hóa ra là mày! Tao còn tưởng ghê gớm lắm!"]] },
  { label: "thach", mood: "tense", hot: ["solo", "xóa nick"], hold: 0.6, lines: [["Tuấn", "Mai Chủ Nhật, solo với tao trước cả quán!"], ["Tuấn", "Thua thì xóa nick, cút khỏi server!"]] },
  { label: "yeu", mood: "sad", hot: ["level 9", "chưa thắng"], hold: 1.4, lines: [N("Nick của nó mới level 9."), N("Nó chưa thắng ai bao giờ.")] },
  { label: "kết", mood: "tense", hot: ["nhận thay"], hold: 4, lines: [N("Và nó vừa nhận thay tôi.")] },
];
