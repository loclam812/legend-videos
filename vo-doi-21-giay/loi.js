// Vô Đối, episode 21 (Lv 65), "Mũi tên cuối": pays off episode 20. Round five of the best-of-five final, 2-2. Minh leads
// with one arrow left. What he knows comes back to him (bed 12 in episode 17, the bills in episode 18) and Tuấn's voice
// says it again: "Không được nhường." His finger stops over the key, then lifts off it: "Tôi đã quyết định." The picture
// freezes there so the viewer is sure he will throw it; episode 22 turns it round (the user asked for that cliffhanger on
// 2-2 and a twist the next episode, 2026-12-18). Same format as episodes 9 to 20. The opening was
// recut on 2026-12-24: the score and the prize at frame 0 (see episode 19). Fiction, an
// original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance"; // the pieces rotate: episode 19 dance2, 20 dance3, 21 dance
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["năm triệu", "hết sức"], hold: 0.3, lines: [N("Hai đều. Ai thắng hiệp này, lấy năm triệu."), ["Tuấn", "Đánh hết sức đi."], ["Minh", "Mày cũng thế."]] },
  { label: "h5", mood: "tense", hot: ["một mũi tên"], hold: 2.5, lines: [N("Tôi dẫn trước. Chỉ còn một mũi tên.")] },
  { label: "chat", mood: "tense", hot: ["nín thở"], hold: 2.2, lines: [N("Cả server nín thở.")] },
  { label: "nho", mood: "sad", hot: ["không được nhường"], hold: 0.4, lines: [N("Giường số mười hai. Năm triệu."), ["Tuấn", "Không được nhường."]] },
  { label: "dung", mood: "tense", hot: ["dừng lại"], hold: 0.6, lines: [N("Chỉ cần bấm, tôi vô địch."), N("Ngón tay tôi dừng lại trên phím.")] },
  { label: "kết", mood: "tense", hot: ["quyết định"], hold: 3.5, lines: [N("Rồi tôi nhấc ngón tay lên."), N("Tôi đã quyết định.")] },
];
