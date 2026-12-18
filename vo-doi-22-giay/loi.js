// Vô Đối, episode 22 (Lv 66), "Sau giải": pays off episode 21. The morning after, the lobby notice has put "Nguyễn Văn
// Tuấn" on Vô Đối's prize, and the class crowds Tuấn. He says he is not Vô Đối. Asked why Vô Đối gave him five million, he
// says Vô Đối is his friend and does not want anyone to know (the money was the prize, the bills were real: episodes 17 to
// 21). The same classmate pushes Minh aside, "Tránh ra, Còi", and for the first time Minh answers calmly: "Tên tôi là
// Minh." Tuấn says "Để nó yên", about Minh and about Vô Đối at once. Tuấn's mother is being treated, the bill now stamped
// as paid, and Minh holds his head up in class for the first time. A classmate reads with the VieNeu voice Phạm Tuyên.
// Same format as episodes 9 to 21: a spoken conflict at 0 s. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 20 dance3, 21 dance, 22 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Bạn": "Phạm Tuyên" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Vô Đối"], hold: 0.3, lines: [["Bạn", "Tuấn! Tên mày trên giải của Vô Đối kìa!"], ["Tuấn", "Tao không phải Vô Đối."]] },
  { label: "lop", mood: "calm", hot: ["Vô Đối là ai"], hold: 0.5, lines: [N("Sáng hôm sau, cả lớp chỉ nói về một chuyện: Vô Đối là ai.")] },
  { label: "ban", mood: "tense", hot: ["không muốn ai biết"], hold: 0.6, lines: [["Bạn", "Thế sao nó cho mày năm triệu?"], ["Tuấn", "Vô Đối là bạn tao. Nó không muốn ai biết."]] },
  { label: "coi", mood: "tense", hot: ["tên tôi là Minh"], hold: 0.6, lines: [["Bạn", "Tránh ra, Còi."], ["Minh", "Tên tôi là Minh."]] },
  { label: "yen", mood: "tense", hot: ["cả hai nghĩa"], hold: 0.8, lines: [["Tuấn", "Để nó yên."], N("Nó nói về tôi. Theo cả hai nghĩa.")] },
  { label: "kết", mood: "calm", hot: ["ngẩng đầu"], hold: 3.5, lines: [N("Mẹ nó đang được chữa."), N("Còn tôi, lần đầu tiên ngẩng đầu trong lớp.")] },
];
