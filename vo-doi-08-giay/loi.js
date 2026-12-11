// Vô Đối, episode 8 (Lv 40), "Cuộc hẹn": pays off episode 7. On Saturday Minh walks past Tuấn, still on watch by the
// door, to PC 9 and the grey shirt Mây_Trắng described, and finds a boy: the girl he danced with for three nights is the
// boy in glasses. The boy, delighted, calls him Vô Đối out loud, and the whole cafe, Tuấn included, hears it.
// Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance3"; // a variation, so the series does not play one tune every episode
const SUBS = true;
// the boy behind Mây_Trắng reads with Quốc Tuấn, the voice the user also liked for a 14-year-old
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Chú Ba": "Thiền Tâm Đức", "Mây Trắng": "Quốc Tuấn" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["ngồi canh", "cuộc hẹn"], hold: 0.6, lines: [N("Thứ Bảy. Tuấn vẫn ngồi canh cạnh cửa."), N("Còn tôi, có một cuộc hẹn.")] },
  { label: "dan", mood: "calm", hot: ["máy số 9"], hold: 1.0, lines: [N("Mây Trắng dặn: máy số 9, áo xám.")] },
  { label: "di", mood: "tense", hot: ["như trống"], hold: 0.8, lines: [N("Tôi đi ngang qua Tuấn. Tim đập như trống.")] },
  { label: "may9", mood: "tense", hot: ["áo xám"], hold: 1.4, lines: [N("Máy số 9. Áo xám.")] },
  { label: "trai", mood: "sad", hot: ["con trai"], hold: 1.0, lines: [N("Là một thằng con trai.")] },
  { label: "hoa", mood: "bright", hot: ["hoa hồng"], hold: 5, lines: [N("Ba đêm liền, tôi nhảy đôi với nó. Còn tặng nó hoa hồng.")] },
  { label: "ban", mood: "bright", hot: ["Vô Đối"], hold: 0.8, lines: [["Mây Trắng", "Ơ, Vô Đối hả? Ngoài đời cậu bé tí thế!"], ["Mây Trắng", "Tớ là Mây Trắng nè!"]] },
  { label: "suyt", mood: "tense", hot: ["nhỏ thôi"], hold: 0.6, lines: [["Minh", "Suỵt! Nhỏ thôi!"]] },
  { label: "kết", mood: "tense", hot: ["kể cả Tuấn"], hold: 3.6, lines: [N("Và cả quán, kể cả Tuấn, đều nghe thấy.")] },
];
