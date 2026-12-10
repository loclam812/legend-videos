// Vô Đối, episode 1 (Lv 1): the pilot of a Vietnamese Shorts series about a 2008 dance-game player. Fiction; the game
// world is our own and copies no real game. Narrator: Minh at about 30. Read by VieNeu-TTS preset voices the user chose on
// 2026-12-10 (licensed for monetised use, unlike edge-tts). Design: .superpowers/specs/2026-12-08-vo-doi-design.md
// A third cut: the second felt bland for a daily series (no want, nothing at stake, no reason to come back), so the
// episode opens on the peak, then makes the class bully Tuấn the in-game KingDance whom Minh beats; it ends on the
// secret the viewer now shares: Tuấn rants about Vô Đối two desks away from him, then walks past Minh's desk and picks up
// his notebook, the nick scrawled on its cover (planted in the first classroom scene); the picture freezes on the cover
// and the narrator teases what he did next: an open ending for the next episode (a bare question felt too easy to dodge).
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance";
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "dinh", mood: "bright", hot: ["cả server"], hold: 0.3, lines: [N("Năm 2008, cả server biết tên tôi.")] },
  { label: "lop", mood: "tense", hot: ["thằng Còi"], hold: 0.6, lines: [N("Ba tháng trước đó, ở lớp, tôi chỉ là thằng Còi."), ["Tuấn", "Còi! Biến chỗ khác ngồi!"]] },
  { label: "net", mood: "calm", hot: ["5 nghìn"], hold: 0.4, lines: [N("Tối đó, tôi mang 5 nghìn cuối cùng ra quán net.")] },
  { label: "kick", mood: "tense", hot: ["chín lần"], hold: 1.6, lines: [N("Bị kick chín lần.")] },
  { label: "che", mood: "calm", hot: ["KingDance"], hold: 4.5, lines: [N("Phòng thứ mười, chủ phòng là KingDance.")] },
  { label: "nhay", mood: "battle", hot: ["nhạc lên"], hold: 13, lines: [N("Rồi nhạc lên.")] },
  { label: "thang", mood: "bright", hot: ["trước cả phòng"], hold: 1.2, lines: [N("KingDance thua. Trước cả phòng.")] },
  { label: "sang", mood: "sad", hot: ["hack"], hold: 0.8, lines: [N("Sáng hôm sau."), ["Tuấn", "Tao, KingDance, thua một thằng level 1 tên Vô Đối! Chắc chắn hack!"]] },
  { label: "bimat", mood: "tense", hot: ["hai bàn"], hold: 0.3, lines: [N("Nó không biết, Vô Đối đang ngồi cách nó hai bàn.")] },
  { label: "vo", mood: "tense", hot: ["cái gì đây"], hold: 1.2, lines: [["Tuấn", "Ê Còi, cái gì đây?"]] },
  { label: "kết", mood: "sad", hot: ["không hiểu nổi"], hold: 2.4, lines: [N("Hôm đó, tôi đã làm một việc mà đến giờ vẫn không hiểu nổi.")] },
];
