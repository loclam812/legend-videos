// Vô Đối, episode 18 (Lv 60), "Nhà Tuấn": pays off episode 17. Minh brings back the bag Tuấn left at PC 9; chú Ba told him
// the way, to the end of the alley behind the cafe (episodes 13 and 14). Tuấn opens the door: "Ai cho mày đến đây?" On the
// table lies a stack of hospital bills, each stamped as still owing (the adults keep the bills at home; the boy carried
// only the pass, episode 17). The phone rings and Tuấn answers "Dạ... con vào viện ngay", the echo of "Dạ... con về ngay"
// in episode 13. A flashback to that call and to "Dạy tao nhảy" in the alley (episode 14) answers the questions left open
// in episodes 14 and 17: why KingDance must dance better, and what the 5,000,000 dong is for. It does not excuse the
// bullying: Minh has not forgiven him, but that night he teaches him an hour longer. Same format as episodes 9 to 17:
// a spoken conflict at 0 s. Tuấn and Minh are in year 8. Fiction, an original game world.
// Recut on 2026-12-26: the narrator says whose house it is at 0 s, close-ups of both faces, and the answer names first prize,
// as Minh's question does in the recut of episode 17.
// Recut again on 2026-12-29: YouTube stopped showing it after 85 views, 32 % of them staying, and its first 8 s were two boys
// talking in a grey room. It now opens on the bill stamped as owing and the prize on the game's stage, and dances again at the end.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance"; // the pieces rotate: episode 16 dance2, 17 dance3, 18 dance
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["năm triệu", "vì sao"], hold: 0.3, lines: [N("Kẻ bắt nạt tôi cần năm triệu."), N("Giờ tôi mới biết vì sao.")] },
  { label: "cua", mood: "tense", hot: ["đến đây"], hold: 0.3, lines: [["Tuấn", "Ai cho mày đến đây?"], ["Minh", "Mày bỏ quên cặp. Chú Ba chỉ nhà cho tao."]] },
  { label: "ban", mood: "sad", hot: ["còn nợ"], hold: 0.7, lines: [N("Trên bàn là một xấp phiếu viện phí. Tờ nào cũng đóng dấu: còn nợ.")] },
  { label: "dien", mood: "sad", hot: ["vào viện ngay"], hold: 0.6, lines: [["Tuấn", "Dạ... con vào viện ngay."]] },
  { label: "hieu", mood: "sad", hot: ["không phải cho nó"], hold: 0.8, lines: [N("Cuộc điện thoại hôm ấy. Câu dạy tao nhảy trong ngõ."), N("Nó cần giải nhất, mà không phải cho nó.")] },
  { label: "kết", mood: "tense", hot: ["thêm một tiếng"], hold: 3.5, lines: [["Tuấn", "Không được nói với ai."], N("Tôi chưa tha thứ cho nó. Nhưng tối đó, tôi dạy nó thêm một tiếng.")] },
];
