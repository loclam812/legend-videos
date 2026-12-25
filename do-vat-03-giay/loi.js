// "Đồ vật tuổi thơ": the cassette tape and the pencil. Third episode of the stand-alone nostalgia series begun with
// do-vat-01-giay (2026-12-22), in the same shape: a question at 0 s, shared memories, a question back to the viewer.
// A hexagonal pencil fits the hub of a cassette reel, so tapes were wound by hand to save the player's batteries, and a
// player that "ate" the tape left a tangle to wind back the same way. Generic tape and pencil, no brand or label; the
// turning reels and the tangle are drawn by code. Read by Ngọc Linh.
// Recut on 2026-12-26: the first three nostalgia Shorts kept under 50 % of their viewers and this one showed a single
// cassette from start to end, so it opens on the player eating the tape, with a player and a child in the picture.
const TEMPO = 1; // VieNeu reads at its own pace, as the Vô Đối stories do
const MUSIC = "earth";
const SUBS = true;
const SFX = true;
const VIENEU = { "": "Ngọc Linh" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["thích nhất", "một nùi"], hold: 0.3, lines: [N("Máy vừa nhai mất cuộn băng tôi thích nhất!"), N("Rút ra, một nùi dây nâu.")] },
  { label: "cuu", mood: "calm", hot: ["bút chì"], hold: 0.4, lines: [N("Muốn cứu nó, chỉ cần một cây bút chì."), N("Ngồi gỡ cả buổi, rồi quấn lại từng vòng.")] },
  { label: "ten", mood: "calm", hot: ["cát-xét"], hold: 0.3, lines: [N("Băng cát-xét. Mỗi mặt chừng ba mươi phút nhạc.")] },
  { label: "tua", mood: "calm", hot: ["đỡ tốn pin"], hold: 0.4, lines: [N("Muốn nghe lại bài trước, tua bằng bút chì cho đỡ tốn pin. Quay đến mỏi tay.")] },
  { label: "thu", mood: "calm", hot: ["nói đè"], hold: 0.5, lines: [N("Ngồi canh radio cả tối, chờ bài mình thích để bấm thu."), N("Và người dẫn chương trình luôn nói đè lên đoạn đầu.")] },
  { label: "gian", mood: "calm", hot: ["say rượu"], hold: 0.5, lines: [N("Nghe nhiều quá, băng giãn. Ca sĩ hát như say rượu.")] },
  { label: "kết", mood: "calm", hot: ["của ai"], hold: 3.5, lines: [N("Cuộn băng đầu tiên của bạn là của ca sĩ nào?")] },
];
