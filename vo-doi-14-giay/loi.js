// Vô Đối, episode 14 (Lv 53), "Ngõ sau": pays off episode 13. In the alley behind the cafe Tuấn says what he knows,
// and Minh waits for the punch that never comes. Asked why he kept his account, Tuấn says the bet was with the boy in
// glasses and Minh won it, so it does not count. Tuấn asks to be taught to dance, and threatens to tell the whole school
// who Vô Đối is if Minh says no. Minh does not know why KingDance needs to dance better; in the game lobby behind the
// narration hangs a banner for a coming server cup (the plant for episode 17). The question is left open: episode 18
// answers it with a flashback to the phone call of episode 13 and this alley. Minh sets the terms himself. Same format
// as episodes 9 to 13: a spoken conflict at 0 s, the twist before 15 s. Fiction, an original game world.
// Recut on 2026-12-25: YouTube never put the first cut in the Shorts feed (6 views in 26 hours, cause unknown), and almost all of
// it was one shot of two boys standing. The narrator now says who is who at 0 s, as in the recut of episode 15.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance3"; // the pieces rotate: episode 12 dance, 13 dance2, 14 dance3
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["bí mật", "Vô Đối"], hold: 0.5, lines: [N("Kẻ bắt nạt tôi vừa biết bí mật của tôi."), ["Tuấn", "Mày là Vô Đối."]] },
  { label: "dam", mood: "tense", hot: ["cú đấm", "không đánh"], hold: 0.5, lines: [N("Tôi đứng im, chờ một cú đấm."), N("Nhưng nó không đánh.")] },
  { label: "hoi", mood: "tense", hot: ["xóa nick", "không tính"], hold: 0.5, lines: [["Minh", "Sao mày không xóa nick?"], ["Tuấn", "Kèo là với thằng kính. Người thắng là mày. Kèo đó không tính."]] },
  { label: "day", mood: "tense", hot: ["dạy tao"], hold: 0.8, lines: [["Tuấn", "Dạy tao nhảy."]] },
  { label: "doa", mood: "tense", hot: ["cả trường"], hold: 0.6, lines: [["Tuấn", "Không dạy, thì mai cả trường biết thằng Còi là ai."]] },
  { label: "giai", mood: "calm", hot: ["để làm gì"], hold: 1.2, lines: [N("Tôi không hiểu KingDance cần nhảy giỏi để làm gì.")] },
  { label: "kết", mood: "tense", hot: ["máy số 9"], hold: 3.5, lines: [["Minh", "Tối mai. Mười giờ. Máy số 9."], N("Lần đầu tiên, tôi ra điều kiện với Tuấn.")] },
];
