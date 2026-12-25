// Vô Đối, episode 15 (Lv 55), "Thầy trò": pays off episode 14. At ten at night at PC 9 the bully is the pupil: Tuấn
// presses the right keys off the beat, and Minh teaches him to listen to the music instead of watching his hands. Meanwhile
// the replay of the Sunday solo (Mây_Trắng Lv 9 dancing like Vô Đối) spreads over the server, and that night HotGirl_9x,
// who mocked Vô Đối in episode 1, whispers him an apology, then says she heard he plays at chú Ba's and will come
// tomorrow (the set-up for episode 16, where she sits beside Minh without knowing him). Same format as episodes 9 to 14:
// a spoken conflict at 0 s. Fiction, an original game world.
// Recut on 2026-12-25: episode 13 kept 29.8 % of its viewers and the old first line did not say who the two boys are, so the
// narrator says it at 0 s; Tuấn's outburst and his listening are close-ups, and KingDance dances.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance"; // the pieces rotate: episode 13 dance2, 14 dance3, 15 dance
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["bắt nạt", "đúng hết"], hold: 0.3, lines: [N("Thằng từng bắt nạt tôi, giờ xin tôi dạy nhảy."), ["Tuấn", "Tao bấm đúng hết rồi mà!"], ["Minh", "Đúng phím. Sai nhịp."]] },
  { label: "nhip", mood: "bright", hot: ["nghe nhạc"], hold: 2.0, lines: [["Minh", "Đừng nhìn tay. Nghe nhạc mà bấm."], N("Lần đầu tiên, Tuấn làm theo lời tôi.")] },
  { label: "replay", mood: "bright", hot: ["khắp server"], hold: 1.6, lines: [N("Cùng lúc đó, video trận solo lan khắp server.")] },
  { label: "tin", mood: "tense", hot: ["HotGirl"], hold: 2.4, lines: [N("Đêm đó, HotGirl nhắn cho Vô Đối.")] },
  { label: "kết", mood: "tense", hot: ["quán của tôi"], hold: 3.5, lines: [N("Rồi cô ấy nhắn thêm một câu."), N("Ngày mai, HotGirl sẽ đến đúng quán của tôi.")] },
];
