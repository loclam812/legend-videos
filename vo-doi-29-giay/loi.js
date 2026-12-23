// Vô Đối, episode 29 (Lv 79), "Một trăm người": pays off episode 28: a hundred players, twenty PCs, and Vô Đối has to sit
// somewhere unseen. The answer is the counter: chú Ba, overrun, tells Minh to take the money there, where a PC stands, and
// nobody looks at the boy who gives change. He serves a player who boasts that he is about to beat Vô Đối, then beats him.
// The turn: being the one nobody notices always hurt; tonight it is what lets him play. Chú Ba smiles at his full cafe,
// without knowing who filled it. The hook: one more win makes Vô Đối top 1 of the server (the cold open of episode 1, Lv
// 80), and the challenger is KingDance: Tuấn, for the last match of the cafe (the set-up for "Top 1").
// Recut on 2026-12-23: the user found the pictures repeated and Tuấn's stern face wrong for a boy who has accepted Minh, so
// he smiles from here on ("Khỏi nhường" turns his bitter "Không được nhường" of episode 19 into a joke), and a new
// stranger replaces the classmate of episodes 24 and 26. He does not say "Minh" yet: that belongs to episode 30.
// Premise strip as in episodes 26 to 28. The stranger reads with the VieNeu voice Phạm Tuyên, chú Ba with Thiền Tâm Đức.
// Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance3"; // the pieces rotate: episode 27 dance, 28 dance2, 29 dance3
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Khách": "Phạm Tuyên", "Chú Ba": "Thiền Tâm Đức" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Vô Đối"], hold: 0.2, lines: [["Khách", "Vô Đối đâu? Ngồi máy nào, ra đây!"]] },
  { label: "ai", mood: "tense", hot: ["Là tôi"], hold: 0.4, lines: [N("Một trăm người chen vào quán tìm Vô Đối. Là tôi. Mà hai mươi máy kín chỗ rồi.")] },
  { label: "quay", mood: "tense", hot: ["một cái máy"], hold: 0.6, lines: [["Chú Ba", "Minh! Ra quầy thu tiền giùm chú!"], N("Ở quầy có một cái máy.")] },
  { label: "danh", mood: "battle", hot: ["thắng xong một trận"], hold: 1.4, lines: [N("Thối tiền xong một người, tôi thắng xong một trận.")] },
  { label: "khach", mood: "battle", hot: ["thắng Vô Đối", "thắng nó"], hold: 1.6, lines: [["Khách", "Ê nhóc, cho chai nước! Anh sắp thắng Vô Đối rồi!"], N("Tôi đưa nước cho nó. Rồi thắng nó.")] },
  { label: "nghia", mood: "calm", hot: ["thấy may"], hold: 0.6, lines: [N("Trước giờ tôi buồn vì chẳng ai để ý mình. Tối đó, tôi lại thấy may.")] },
  { label: "ba", mood: "calm", hot: ["đông vậy"], hold: 0.5, lines: [["Chú Ba", "Mở quán tới giờ, chưa tối nào đông vậy."], N("Chú cười. Lâu lắm rồi.")] },
  { label: "kết", mood: "tense", hot: ["top 1", "Khỏi nhường"], hold: 3.5, lines: [N("Thắng một trận nữa, tôi lên top 1. Người xin đấu là KingDance."), ["Tuấn", "Trận cuối của quán này. Khỏi nhường nha!"]] },
];
