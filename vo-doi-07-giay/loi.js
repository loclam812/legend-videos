// Vô Đối, episode 7 (Lv 38), "Mây Trắng": pays off episode 6. Tuấn turns to ask what Minh just typed, and at that second
// a whisper from a stranger, Mây_Trắng, lights the screen; Minh says he is chatting with a girl and Tuấn laughs it off.
// Over the next nights she is the one player who waits for Vô Đối and never asks his school. Then she asks to meet on
// Saturday, at chú Ba's net cafe, where Tuấn still keeps watch; the viewer sees what Minh does not: a boy at the far PC
// grinning as he types "<3". Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // a variation, so the series does not play one tune every episode
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Chú Ba": "Thiền Tâm Đức" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["gõ cái gì"], hold: 0.4, lines: [["Tuấn", "Ê Còi. Mày vừa gõ cái gì đấy?"]] },
  { label: "tin", mood: "tense", hot: ["tin nhắn"], hold: 0.8, lines: [N("Đúng lúc đó, một tin nhắn hiện lên.")] },
  { label: "noi", mood: "tense", hot: ["bạn gái"], hold: 0.5, lines: [["Minh", "Tao... đang nhắn tin với bạn gái."]] },
  { label: "cuoi", mood: "bright", hot: ["có gái nhắn"], hold: 0.4, lines: [["Tuấn", "Còi mà cũng có gái nhắn! Ha ha!"], N("Nó quay đi.")] },
  { label: "cuu", mood: "calm", hot: ["Mây Trắng"], hold: 1.0, lines: [N("Người lạ đó vừa cứu tôi. Tên cô ấy là Mây Trắng.")] },
  { label: "ngay", mood: "bright", hot: ["chờ tôi"], hold: 7, lines: [N("Những tối sau, tối nào cô ấy cũng chờ tôi online.")] },
  { label: "duy", mood: "calm", hot: ["không hỏi"], hold: 1.0, lines: [N("Cô ấy là người duy nhất không hỏi tôi học trường nào.")] },
  { label: "hen", mood: "tense", hot: ["hẹn gặp"], hold: 2.4, lines: [N("Rồi một tối, cô ấy hẹn gặp.")] },
  { label: "kết", mood: "tense", hot: ["Tuấn vẫn ngồi canh"], hold: 3.4, lines: [N("Thứ Bảy. Quán net chú Ba. Nơi Tuấn vẫn ngồi canh.")] },
];
