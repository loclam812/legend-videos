// Vô Đối, episode 25 (Lv 69), "Cái tên": pays off episode 24. The result notice of the cup names the prize winner of Vô
// Đối's title, Nguyễn Văn Tuấn (the name Minh typed in episode 22), so the whole server takes it for Vô Đối's real name.
// That night, alone at his PC at chú Ba's, Minh gets a whisper from HotGirl: is his real name Nguyễn Văn Tuấn? She has
// found his school and will wait at its gate after class tomorrow. Saying no means "then who are you?"; saying nothing
// means Tuấn meets her tomorrow. He types "đừng đến", but she has already logged out (the set-up for episode 26). The
// last frame, the whisper window, matches the first, so the Short loops cleanly. Same format as episodes 9 to 24: a
// spoken conflict at 0 s. HotGirl reads with the VieNeu voice Trúc Ly. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 23 dance3, 24 dance, 25 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Minh": "Hải Đăng", "HotGirl": "Trúc Ly" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Nguyễn Văn Tuấn"], hold: 0.3, lines: [["HotGirl", "Anh Vô Đối ơi, tên thật của anh là Nguyễn Văn Tuấn ạ?"], ["Minh", "Không... không phải..."]] },
  { label: "bang", mood: "calm", hot: ["tên thật"], hold: 0.8, lines: [N("Thông báo của giải ghi tên người nhận năm triệu. Cả server tin đó là tên thật của Vô Đối.")] },
  { label: "tim", mood: "tense", hot: ["cổng trường"], hold: 0.6, lines: [["HotGirl", "Em hỏi ra trường anh rồi nhé."], ["HotGirl", "Mai tan học, em đợi anh ở cổng trường ^^"]] },
  { label: "roi", mood: "tense", hot: ["anh là ai"], hold: 0.5, lines: [N("Nói không phải, cô ấy sẽ hỏi: vậy anh là ai?"), N("Còn im lặng, thì mai Tuấn gặp cô ấy.")] },
  { label: "kết", mood: "tense", hot: ["đã thoát"], hold: 3.5, lines: [N("Tôi gõ: đừng đến."), N("Nhưng cô ấy đã thoát mạng.")] },
];
