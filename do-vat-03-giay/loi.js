// "Đồ vật tuổi thơ": the cassette tape and the pencil. Third episode of the stand-alone nostalgia series begun with
// do-vat-01-giay (2026-12-22), in the same shape: a question at 0 s, shared memories, a question back to the viewer.
// A hexagonal pencil fits the hub of a cassette reel, so tapes were wound by hand to save the player's batteries, and a
// player that "ate" the tape left a tangle to wind back the same way. Generic tape and pencil, no brand or label; the
// turning reels and the tangle are drawn by code. Read by Ngọc Linh.
const TEMPO = 1; // VieNeu reads at its own pace, as the Vô Đối stories do
const MUSIC = "earth";
const SUBS = true;
const SFX = true;
const VIENEU = { "": "Ngọc Linh" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["bút chì"], hold: 0.3, lines: [N("Cây bút chì này từng cứu bao nhiêu cuộn băng?")] },
  { label: "ten", mood: "calm", hot: ["cát-xét"], hold: 0.3, lines: [N("Băng cát-xét. Mỗi mặt chừng ba mươi phút nhạc.")] },
  { label: "tua", mood: "calm", hot: ["đỡ tốn pin"], hold: 0.4, lines: [N("Muốn nghe lại bài trước, tua bằng bút chì cho đỡ tốn pin. Quay đến mỏi tay.")] },
  { label: "roi", mood: "sad", hot: ["một nùi"], hold: 0.4, lines: [N("Máy cũ hay ăn băng. Rút ra là một nùi dây nâu."), N("Ngồi gỡ cả buổi, rồi lại quấn vào bằng bút chì.")] },
  { label: "thu", mood: "calm", hot: ["nói đè"], hold: 0.5, lines: [N("Ngồi canh radio cả tối, chờ bài mình thích để bấm thu."), N("Và người dẫn chương trình luôn nói đè lên đoạn đầu.")] },
  { label: "gian", mood: "calm", hot: ["say rượu"], hold: 0.5, lines: [N("Nghe nhiều quá, băng giãn. Ca sĩ hát như say rượu.")] },
  { label: "kết", mood: "calm", hot: ["của ai"], hold: 3.5, lines: [N("Cuộn băng đầu tiên của bạn là của ca sĩ nào?")] },
];
