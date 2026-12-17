// Vô Đối, episode 13 (Lv 52), "gg": pays off episode 12. KingDance lost the bet of episode 9, and chú Ba calls it in front
// of the whole cafe: the loser deletes his account. Tuấn does not shout and does not give Minh away. He only says
// "gg, thằng Còi", which the cafe takes for a loser's good grace and only Minh understands. Then his phone rings, he
// answers "con về ngay" and leaves without deleting the account, and the cafe's chat calls him a coward. Plant for
// episode 18: the call is about his mother. Minh leaves by the back door and finds Tuấn waiting in the alley.
// Same format as episodes 9 to 12: a spoken conflict at 0 s, the twist before 15 s. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 11 dance3, 12 dance, 13 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Chú Ba": "Thiền Tâm Đức" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["xóa nick"], hold: 0.3, lines: [["Chú Ba", "Thua rồi nhé Tuấn. Thua thì xóa nick, mày tự nói đấy."]] },
  { label: "nhin", mood: "tense", hot: ["nhìn tôi"], hold: 0.4, lines: [N("Cả quán chờ nó gào lên. Nhưng nó chỉ nhìn tôi.")] },
  { label: "gg", mood: "tense", hot: ["gg"], hold: 1.0, lines: [["Tuấn", "gg, thằng Còi."]] },
  { label: "hieu", mood: "tense", hot: ["chỉ mình tôi"], hold: 0.5, lines: [N("Cả quán tưởng nó chịu thua. Chỉ mình tôi hiểu.")] },
  { label: "dien", mood: "sad", hot: ["về ngay"], hold: 0.5, lines: [N("Rồi điện thoại nó reo."), ["Tuấn", "Dạ... con về ngay."]] },
  { label: "chay", mood: "tense", hot: ["không xóa nick"], hold: 1.2, lines: [N("Nó bỏ về, không xóa nick.")] },
  { label: "kết", mood: "tense", hot: ["chờ tôi"], hold: 3.5, lines: [N("Tôi về bằng lối cửa sau."), N("Tuấn đứng đó, chờ tôi.")] },
];
