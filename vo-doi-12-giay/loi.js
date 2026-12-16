// Vô Đối, episode 12 (Lv 50), "Hiệp cuối": pays off episode 11. Minh sits at the PC beside Tuấn's for the last round,
// Tuấn watching his hands. Dance like Vô Đối and Tuấn will know; dance like a level 9 and the boy in glasses loses his
// account (the bet of episode 9). Minh forgets himself, wins 2-1, and types "gg" out of habit, as in episode 6: then
// Tuấn only heard the keys, now he reads the word in the room chat. Same format as episodes 9 to 11: a spoken conflict
// at 0 s, the twist before 15 s, about 35 to 40 s. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance"; // the pieces rotate: episode 10 dance2, 11 dance3, 12 dance
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["tay mày"], hold: 0.3, lines: [["Tuấn", "Ngồi im đấy. Tay mày, tao nhìn hết."]] },
  { label: "chon", mood: "tense", hot: ["nhận ra", "mất nick"], hold: 0.5, lines: [N("Nhảy như Vô Đối, nó sẽ nhận ra."), N("Nhảy như level 9, thằng kính mất nick.")] },
  { label: "nhay", mood: "battle", hot: ["ngồi cạnh"], hold: 6, lines: [N("Nhạc lên. Và tôi quên mất ai đang ngồi cạnh.")] },
  { label: "thang", mood: "bright", hot: ["hai một"], hold: 0.8, lines: [N("Hai một. Mây Trắng thắng.")] },
  { label: "gg", mood: "calm", hot: ["gg"], hold: 1.2, lines: [N("Rồi tay tôi tự gõ hai chữ: gg.")] },
  { label: "nhin", mood: "tense", hot: ["y như thế"], hold: 0.6, lines: [["Tuấn", "gg... Thằng Vô Đối cũng gõ y như thế."]] },
  { label: "kết", mood: "tense", hot: ["nhìn thấy"], hold: 3.5, lines: [N("Lần trước, nó chỉ nghe thấy."), N("Lần này, nó nhìn thấy.")] },
];
