// Vô Đối, episode 22 (Lv 66), "Quyết định": the twist on episode 21. From the frozen keyboard, Tuấn's "Không được
// nhường" again, and Minh presses: PERFECT, Vô Đối wins the final 3-2; he does not throw it. Tuấn sits still, the five
// million gone from his hands, then gets up without a word and runs to the hospital. Alone, Minh fills in the prize form
// that the rule of episode 17 asks of the winner: Tuấn's real name, and the phone number Tuấn gave him on the first night
// of lessons (episode 15). He confirms; Tuấn does not know yet (the set-up for episode 23). Same format as episodes 9 to
// 21: a spoken line at 0 s. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 20 dance3, 21 dance, 22 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["tôi bấm"], hold: 1.2, lines: [["Tuấn", "Không được nhường."], N("Và tôi bấm.")] },
  { label: "thang", mood: "bright", hot: ["vô địch"], hold: 1.8, lines: [N("Ba hai. Vô Đối vô địch.")] },
  { label: "buon", mood: "sad", hot: ["tuột khỏi tay"], hold: 1.0, lines: [N("Tuấn ngồi im. Năm triệu vừa tuột khỏi tay nó.")] },
  { label: "di", mood: "sad", hot: ["vào viện"], hold: 0.8, lines: [N("Nó đứng dậy, không nói gì, rồi chạy thẳng vào viện.")] },
  { label: "ten", mood: "calm", hot: ["học nhảy"], hold: 0.8, lines: [N("Ô tên thật hiện lên. Tôi gõ tên nó, và số điện thoại nó cho tôi hôm đầu tiên học nhảy.")] },
  { label: "kết", mood: "calm", hot: ["chưa biết gì"], hold: 3.5, lines: [N("Rồi tôi bấm xác nhận."), N("Nó vẫn chưa biết gì.")] },
];
