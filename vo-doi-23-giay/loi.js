// Vô Đối, episode 23 (Lv 67), "Cuộc gọi": pays off episode 22. At his mother's bedside the organisers call the number on
// the prize form to confirm it: Nguyễn Văn Tuấn, owner of the nick Vô Đối, the champion, five million. They know only the
// form (the loser never gave a name), so they ask nothing more. Tuấn stops a beat, understands, and says yes, keeping
// Minh's secret (the user caught that "Vô Đối wrote your name" would give it away, 2026-12-18). He knows now who wrote his
// name and stands by the bed a long time (no crying scene). The next day he waits for Minh in the alley behind the cafe,
// where he asked to be taught (episode 14), and asks why Minh gave him the money. Minh did not let him win, he won; he
// entered the cup not for the money but to make the whole server know he is Vô Đối; now he sees it does not matter who he
// is: be yourself, do good, prove nothing to anyone (the user wrote what Minh says). The next morning the class reads
// Tuấn's name on the prize (the set-up for episode 24). The organiser reads with the VieNeu voice Mai Anh. Same format as
// episodes 9 to 22: a spoken conflict at 0 s. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance3"; // the pieces rotate: episode 21 dance, 22 dance2, 23 dance3
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Ban tổ chức": "Mai Anh" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["chủ nick Vô Đối"], hold: 0.3, lines: [["Ban tổ chức", "Alô, em Nguyễn Văn Tuấn, chủ nick Vô Đối phải không? Em vô địch, nhận giải năm triệu đồng."], ["Tuấn", "Dạ... vâng ạ."]] },
  { label: "ghi", mood: "sad", hot: ["ghi tên nó"], hold: 1.0, lines: [N("Nó hiểu ra ai đã ghi tên nó."), N("Nó đứng lặng rất lâu bên giường mẹ.")] },
  { label: "hom", mood: "calm", hot: ["chỗ cũ"], hold: 0.4, lines: [N("Hôm sau, nó chờ tôi ở ngõ sau quán. Đúng chỗ cũ.")] },
  { label: "hoi", mood: "tense", hot: ["thắng thật"], hold: 0.4, lines: [["Tuấn", "Sao mày cho tao tiền?"], ["Minh", "Tao không nhường. Tao thắng thật."]] },
  { label: "vi", mood: "calm", hot: ["không phải vì tiền"], hold: 0.4, lines: [["Minh", "Tao vào giải không phải vì tiền. Tao chỉ muốn cả server biết Vô Đối là tao."]] },
  { label: "kết", mood: "calm", hot: ["là chính mình"], hold: 3.5, lines: [["Minh", "Giờ tao thấy, tao là ai không quan trọng. Cứ là chính mình, làm điều tốt. Không cần chứng tỏ với ai."], N("Sáng hôm sau, cả lớp đọc được tên nó trên giải.")] },
];
