// Vô Đối, episode 20 (Lv 64), "Chung kết": pays off episode 19. Tuấn says it again: no letting him win. Minh says he
// has never let anyone win. The final, best of five, is played at ten at night, the hour of the lessons, when only the
// two of them are left in chú Ba's cafe, so no one there learns who Vô Đối is; the whole server watches online. Minh takes
// round one, Tuấn round two, Minh round three: one round from the title. In round four Tuấn closes his eyes and listens,
// as Minh taught him (episode 15), and levels it 2-2. The deciding round is episode 21. Same format as episodes 9 to 19:
// a spoken conflict at 0 s. The opening was recut on 2026-12-24: the two avatars face to face and who they are to each other
// (see episode 19). Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance3"; // the pieces rotate: episode 18 dance, 19 dance2, 20 dance3
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["học trò của mình", "không được nhường"], hold: 0.3, lines: [N("Chung kết. Tôi đấu với chính học trò của mình."), ["Tuấn", "Không được nhường."], ["Minh", "Tao chưa nhường ai bao giờ."]] },
  { label: "dem", mood: "calm", hot: ["năm hiệp"], hold: 0.6, lines: [N("Mười giờ tối. Quán chỉ còn hai đứa tôi. Năm hiệp, cả server đang xem.")] },
  { label: "h1", mood: "bright", hot: ["tôi thắng"], hold: 1.4, lines: [N("Hiệp một, tôi thắng.")] },
  { label: "h2", mood: "bright", hot: ["nó gỡ"], hold: 1.4, lines: [N("Hiệp hai, nó gỡ.")] },
  { label: "h3", mood: "tense", hot: ["vô địch"], hold: 1.4, lines: [N("Hiệp ba, tôi dẫn hai một. Thêm một hiệp nữa là vô địch.")] },
  { label: "h4", mood: "tense", hot: ["nghe"], hold: 4.0, lines: [N("Hiệp bốn, nó nhắm mắt lại, và nghe.")] },
  { label: "kết", mood: "tense", hot: ["hiệp quyết định"], hold: 3.5, lines: [N("Hai đều. Hiệp quyết định.")] },
];
