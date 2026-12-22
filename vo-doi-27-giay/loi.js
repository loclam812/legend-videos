// Vô Đối, episode 27 (Lv 71), "Ngồi cạnh": pays off episode 26, where Tuấn would not name his friend and HotGirl glanced
// at Minh. The next day she takes the PC next to his at chú Ba's, remembers the ping of episode 16 and tests him: she
// whispers Vô Đối one word, "gg", and listens to the PC beside her. It stays silent, because Minh has muted his speaker
// since episode 16. She thinks she was wrong and gets up: he is safe. The turn: he remembers what he told Tuấn in the
// alley (episode 23, in sepia), asks himself why he is still hiding, and types "gg" back. The two keys that gave him away
// by habit in episodes 6 and 12 are his own choice here. She apologises to the boy, not to the star, asks his name and
// keeps the secret. The meaning: nothing to prove, and nothing to hide either. The hook: chú Ba is putting a notice on
// the door, the cafe closes for good at the end of the summer (the set-up for "Top 1").
// The premise strip and the who-is-who second line are kept from episode 26, so the two can be compared.
// HotGirl reads with the VieNeu voice Trúc Ly. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance"; // the pieces rotate: episode 25 dance2, 26 dance3, 27 dance
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "HotGirl": "Trúc Ly" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Vô Đối"], hold: 0.2, lines: [["HotGirl", "Nhóc! Hôm trước chị nhắn cho Vô Đối, sao máy em lại kêu?"]] },
  { label: "ai", mood: "tense", hot: ["Là tôi"], hold: 0.3, lines: [N("Cô ấy đang tìm Vô Đối. Là tôi. Hôm qua Tuấn không chịu khai.")] },
  { label: "thu", mood: "tense", hot: ["nghe máy tôi"], hold: 1.0, lines: [N("Cô ấy nhắn cho Vô Đối đúng một chữ: gg."), N("Rồi ngồi im, nghe máy tôi.")] },
  { label: "im", mood: "calm", hot: ["tắt loa"], hold: 0.4, lines: [N("Không có tiếng nào. Tôi tắt loa từ trước rồi."), ["HotGirl", "Chắc chị nhầm."]] },
  { label: "chon", mood: "sad", hot: ["còn trốn"], hold: 0.6, lines: [N("Cô ấy đứng dậy. Tôi chỉ cần ngồi im là xong."), N("Nhưng tôi từng bảo Tuấn: cứ là chính mình. Vậy sao tôi còn trốn?")] },
  { label: "go", mood: "tense", hot: ["hai phím"], hold: 2.0, lines: [N("Tôi gõ hai phím.")] },
  { label: "xin", mood: "calm", hot: ["xin lỗi", "Minh"], hold: 0.4, lines: [["HotGirl", "Là nhóc thật à? Chị cười nhóc hai lần rồi. Chị xin lỗi."], ["HotGirl", "Nhóc tên gì?"], ["Minh", "Em tên Minh."]] },
  { label: "kết", mood: "sad", hot: ["tờ giấy"], hold: 4.0, lines: [["HotGirl", "Chị không nói ai đâu, Minh."], N("Lúc tôi về, chú Ba đang dán một tờ giấy lên cửa.")] },
];
