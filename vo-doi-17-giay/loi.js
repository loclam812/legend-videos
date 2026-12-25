// Vô Đối, episode 17 (Lv 58), "Giải đấu": pays off episode 16. At the nightly lesson Tuấn says he must win the server cup;
// Minh reminds him he has trained for a week. The cup is singles: 5,000,000 dong and the star outfit, and only the winner
// gives a real name to claim it, so a loser stays anonymous. Asked what the money is for, Tuấn says it is none of Minh's
// business. That night Minh answers HotGirl's question of episode 16 by entering as x_VôĐối_x, and she writes that she
// will cheer for him (she watches, she does not play). The bracket puts KingDance and Vô Đối in opposite halves: if both
// keep winning, the final is teacher against pupil. Then Tuấn's phone rings again (episode 13), he runs home and leaves
// his bag at PC 9, and a hospital pass for a patient's family sticks out of it: a boy in year 8 carries the pass he shows
// at the ward every day, not the bills, which wait at his house in episode 18. Same format as episodes 9 to 16: a spoken
// conflict at 0 s. Fiction, an original game world.
// Recut on 2026-12-26: the narrator says who the two boys are at 0 s, as in episode 15. Nobody says the sum aloud, so the
// viewer wonders why he wants first prize; the notice still shows 5,000,000 dong, because episode 18 rests on it.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance3"; // the pieces rotate: episode 15 dance, 16 dance2, 17 dance3
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["thắng giải", "giải nhất"], hold: 0.3, lines: [N("Kẻ từng bắt nạt tôi, giờ bắt tôi giúp nó thắng giải."), ["Tuấn", "Tao phải lấy giải nhất!"], ["Minh", "Mày mới tập được một tuần."]] },
  { label: "giai", mood: "bright", hot: ["tên thật"], hold: 1.5, lines: [N("Chỉ người thắng phải xưng tên thật.")] },
  { label: "vi", mood: "tense", hot: ["không phải"], hold: 0.5, lines: [["Minh", "Mày cần giải nhất để làm gì?"], ["Tuấn", "Không phải việc của mày."]] },
  { label: "ten", mood: "tense", hot: ["trả lời HotGirl"], hold: 1.5, lines: [N("Đêm đó, tôi trả lời HotGirl, bằng một cái tên trong danh sách.")] },
  { label: "nhanh", mood: "tense", hot: ["thầy đấu với trò"], hold: 1.2, lines: [N("Nếu cả hai cùng thắng, chung kết là thầy đấu với trò.")] },
  { label: "kết", mood: "tense", hot: ["bệnh viện"], hold: 3.5, lines: [N("Rồi điện thoại nó lại reo. Nó chạy về, bỏ quên cái cặp."), N("Trong cặp, lộ ra một tấm thẻ của bệnh viện.")] },
];
