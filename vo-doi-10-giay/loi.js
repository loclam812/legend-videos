// Vô Đối, episode 10 (Lv 45), "Chủ Nhật": pays off episode 9. Sunday, the whole cafe waiting, Tuấn at his PC. The boy
// in glasses, who took the name for Minh, does not have Vô Đối's password, so he logs in on his own account, Mây_Trắng
// Lv 9, and calls it a spare account. Minh stands behind him whispering every key, and still KingDance wins the first
// round by far; the boy turns and asks Minh to sit down. Same format as episode 9: a spoken conflict at 0 s, the twist
// before 15 s, about 35 to 40 s. Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 8 dance3, 9 dance, 10 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Mây Trắng": "Quốc Tuấn" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["đăng nhập"], hold: 0.3, lines: [["Tuấn", "Vô Đối! Đăng nhập đi, cả quán đang chờ!"]] },
  { label: "pass", mood: "tense", hot: ["mật khẩu"], hold: 0.5, lines: [["Mây Trắng", "Tớ... không có mật khẩu nick cậu."]] },
  { label: "phu", mood: "tense", hot: ["level 9", "nick phụ"], hold: 0.6, lines: [N("Nó đăng nhập bằng nick của nó."), ["Tuấn", "Mây Trắng? Level 9?"], ["Mây Trắng", "Nick phụ! Sợ à?"]] },
  { label: "nhay", mood: "battle", hot: ["từng phím"], hold: 7, lines: [N("Tôi đứng sau, nhắc nó từng phím.")] },
  { label: "thua", mood: "sad", hot: ["thua xa"], hold: 0.8, lines: [N("Hết hiệp một. Nó thua xa.")] },
  { label: "kết", mood: "tense", hot: ["ngồi vào"], hold: 4, lines: [["Mây Trắng", "Cậu... ngồi vào đi."], N("Cả quán đang nhìn. Kể cả Tuấn.")] },
];
