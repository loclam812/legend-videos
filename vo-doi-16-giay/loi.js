// Vô Đối, episode 16 (Lv 56), "HotGirl": pays off episode 15. At chú Ba's a girl asks Minh whether the PC next to his is
// free, sits down and logs in as HotGirl_9x. She whispers Vô Đối that she has come to the cafe, and Minh's PC pings at her
// back; he says it is a glitch, she leans over to look, and he shuts the whisper window a second before she sees it. She
// laughs at the boy nobody writes to, the second time she has laughed at him (episode 1). Her last whisper asks whether
// Vô Đối will play next week's server cup, and promises to cheer for him (the set-up for episode 17). Same format as
// episodes 9 to 15: a spoken conflict at 0 s, the reveal of her nick by 8 s.
// HotGirl reads with the VieNeu voice Trúc Ly. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 14 dance3, 15 dance, 16 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "HotGirl": "Trúc Ly" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["có ai ngồi"], hold: 0.3, lines: [["HotGirl", "Ê nhóc, máy bên cạnh có ai ngồi chưa?"], ["Minh", "Ch... chưa ạ."]] },
  { label: "nick", mood: "tense", hot: ["HotGirl"], hold: 1.0, lines: [N("Cô ấy đăng nhập. Tôi biết cái nick đó: HotGirl.")] },
  { label: "tin", mood: "tense", hot: ["Vô Đối"], hold: 2.2, lines: [N("Rồi cô ấy nhắn cho Vô Đối.")] },
  { label: "ting", mood: "tense", hot: ["máy lỗi"], hold: 0.4, lines: [["HotGirl", "Máy em vừa kêu à?"], ["Minh", "Dạ... máy lỗi ạ."]] },
  { label: "xem", mood: "tense", hot: ["một giây"], hold: 0.5, lines: [["HotGirl", "Đâu, chị xem nào."], N("Tôi vội tắt cửa sổ chat. Chỉ chậm một giây nữa thôi.")] },
  { label: "cuoi", mood: "calm", hot: ["lần thứ hai"], hold: 0.6, lines: [["HotGirl", "Nhóc này, chắc chưa có ai nhắn bao giờ."], N("Cô ấy lại cười tôi. Lần thứ hai.")] },
  { label: "kết", mood: "tense", hot: ["ngay bên cạnh"], hold: 3.5, lines: [N("Rồi cô ấy nhắn thêm."), N("Người cô ấy cổ vũ đang ngồi ngay bên cạnh.")] },
];
