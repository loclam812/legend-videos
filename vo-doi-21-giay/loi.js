// Vô Đối, episode 21 (Lv 65), "Mũi tên cuối": pays off episode 20. Round five of the final, 2-2. Minh leads with one
// arrow left; what he knows comes back to him (bed 12 in episode 17, the bills in episode 18, "không được nhường" in
// episode 19) and his finger stops for a second. Then he presses: he does not throw it, as Tuấn asked. Vô Đối wins 3-2.
// The twist: the rule of episode 17 asks the winner's real name for the prize, and Minh pushes the keyboard to Tuấn.
// Tuấn says he wants no pity; Minh says he did not let him win, he won, and the money is his to give. Tuấn types his own
// name, so the money pays the bills and Minh stays a nick; the next morning the whole server reads that name (the set-up
// for episode 22). Same format as episodes 9 to 20: a spoken conflict at 0 s. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance"; // the pieces rotate: episode 19 dance2, 20 dance3, 21 dance
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["hết sức"], hold: 0.3, lines: [["Tuấn", "Hiệp cuối. Đánh hết sức đi."], ["Minh", "Mày cũng thế."]] },
  { label: "h5", mood: "tense", hot: ["một mũi tên"], hold: 2.0, lines: [N("Hiệp năm. Tôi dẫn trước. Chỉ còn một mũi tên.")] },
  { label: "nho", mood: "sad", hot: ["không được nhường"], hold: 0.3, lines: [N("Giường số mười hai. Năm triệu. Không được nhường.")] },
  { label: "dung", mood: "tense", hot: ["một giây"], hold: 0.6, lines: [N("Ngón tay tôi dừng lại một giây.")] },
  { label: "bam", mood: "tense", hot: ["tôi bấm"], hold: 1.4, lines: [N("Rồi tôi bấm.")] },
  { label: "thang", mood: "bright", hot: ["vô địch"], hold: 1.5, lines: [N("Ba hai. Vô Đối vô địch.")] },
  { label: "ten", mood: "tense", hot: ["cho ai thì cho"], hold: 0.6, lines: [N("Ô tên thật hiện lên. Tôi đẩy bàn phím sang cho nó."), ["Tuấn", "Tao đã bảo, không cần mày thương."], ["Minh", "Tao không nhường. Tao thắng. Tiền của tao, tao cho ai thì cho."]] },
  { label: "kết", mood: "calm", hot: ["cái tên đó"], hold: 3.5, lines: [N("Nó gõ tên mình."), N("Sáng hôm sau, cả server đọc được cái tên đó.")] },
];
