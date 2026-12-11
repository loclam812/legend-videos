// Vô Đối, episode 6 (Lv 35), "Solo": pays off episode 5. KingDance challenges Vô Đối from the next PC; refusing would
// say Vô Đối is afraid, so Minh accepts, and beats Tuấn a second time with Tuấn's elbow a hand away. Out of habit he types
// "gg", and in the quiet after the song Tuấn hears two keystrokes from the next seat. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance";
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Chú Ba": "Thiền Tâm Đức" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["sợ nó", "ngay cạnh"], hold: 0.4, lines: [N("Từ chối, nó sẽ bảo Vô Đối sợ nó."), N("Đồng ý, thì nó đang ngồi ngay cạnh tôi.")] },
  { label: "bam", mood: "tense", hot: ["đồng ý"], hold: 0.6, lines: [N("Tôi bấm đồng ý.")] },
  { label: "tuan", mood: "tense", hot: ["chết với tao"], hold: 0.5, lines: [["Tuấn", "Vô Đối! Hôm nay mày chết với tao!"]] },
  { label: "nhay", mood: "battle", hot: ["một gang tay"], hold: 9, lines: [N("Nhạc lên. Hai bàn phím, cách nhau một gang tay.")] },
  { label: "thang", mood: "bright", hot: ["lần thứ hai"], hold: 1.6, lines: [N("Vô Đối thắng. Lần thứ hai.")] },
  { label: "gian", mood: "tense", hot: ["ở đâu ra"], hold: 0.6, lines: [["Tuấn", "Không thể nào! Thằng này ở đâu ra vậy?"]] },
  { label: "gg", mood: "calm", hot: ["gg"], hold: 1.6, lines: [N("Theo thói quen, tôi gõ hai chữ: gg.")] },
  { label: "kết", mood: "tense", hot: ["hai tiếng gõ phím"], hold: 3.4, lines: [N("Ngay bên cạnh, Tuấn nghe thấy hai tiếng gõ phím.")] },
];
