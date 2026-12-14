// Vô Đối, episode 11 (Lv 47), "Đổi ghế": pays off episode 10. Minh sits down at PC 9 in front of the whole cafe, but
// does not log into Vô Đối: he plays round two on the boy's account, Mây_Trắng Lv 9, and wins it, one round all. Tuấn
// cannot believe a level 9 dances like that, and for the last round orders Minh to the PC next to his own, to watch his
// hands. Same format as episodes 9 and 10: a spoken conflict at 0 s, the twist before 15 s, about 35 to 40 s.
// Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance3"; // the pieces rotate: episode 9 dance, 10 dance2, 11 dance3
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Mây Trắng": "Quốc Tuấn" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["thằng Còi"], hold: 0.3, lines: [["Tuấn", "Thằng Còi?! Mày ngồi vào đấy làm gì?"]] },
  { label: "ngoi", mood: "tense", hot: ["một hiệp"], hold: 0.4, lines: [["Minh", "Nó mỏi tay. Tao chơi hộ một hiệp."]] },
  { label: "cuoi", mood: "bright", hot: ["thằng gà"], hold: 0.4, lines: [["Tuấn", "Ha! Thằng gà thay thằng gà!"]] },
  { label: "nick", mood: "tense", hot: ["Mây Trắng", "level 9"], hold: 0.8, lines: [N("Tôi không đăng nhập Vô Đối."), N("Vẫn là nick Mây Trắng, level 9.")] },
  { label: "nhay", mood: "battle", hot: ["tay tôi"], hold: 6, lines: [N("Hiệp hai. Lần này là tay tôi.")] },
  { label: "thang", mood: "bright", hot: ["một đều"], hold: 0.8, lines: [N("Mây Trắng thắng. Một đều.")] },
  { label: "nghi", mood: "tense", hot: ["level 9"], hold: 0.6, lines: [["Tuấn", "Level 9... mà nhảy được thế à?"]] },
  { label: "kết", mood: "tense", hot: ["cạnh tao"], hold: 3.5, lines: [["Tuấn", "Hiệp cuối, sang máy cạnh tao mà ngồi."], N("Nó muốn nhìn tay tôi.")] },
];
