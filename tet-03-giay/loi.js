// "Tết này ba có về không?", episode 3, "Người gửi" (2026-12-29): the 22nd of the last lunar month before Tết 2000. The
// outline is in .superpowers/specs/2026-12-27-tet-nay-ba-co-ve-khong.md. Thảo reads the outside of the letters by day:
// Nội wrote them to Ba at seven building sites and the post brought every one back, so what Nội said at the meal of
// episode 1 was true. Then Na asks what Ba wrote, and Thảo gives her Nội's lie of episode 2. Where Ba is stays open.
// It replaced a cut in which Nội could not read, which the user found odd. Fiction.
const TEMPO = 1;
const MUSIC = "night";
const SUBS = true;
// the voices of episode 1
const VIENEU = { "": "Mỹ Duyên", "Nội": ["Mỹ Duyên", 0.82, 0.9, 36], "Na": "Thục Đoan", "Thảo": "Kim Thanh" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["thư của ba"], hold: 0.2, lines: [["Na", "Chị ơi, chị đọc thư của ba cho em nghe đi!"]] },
  { label: "sang", mood: "tense", hot: ["bên ngoài"], hold: 0.4, lines: [N("Đêm đó tối quá, tôi chỉ thấy bì thư còn dán. Giờ tôi mới đọc bên ngoài.")] },
  { label: "ten", mood: "tense", hot: ["nội"], hold: 0.8, lines: [N("Người nhận là ba."), N("Còn người gửi... là nội.")] },
  { label: "dau", mood: "tense", hot: ["Không có người nhận"], hold: 1.6, lines: [["Thảo", "Không có người nhận."]] },
  { label: "bay", mood: "sad", hot: ["trả về"], hold: 0.7, lines: [N("Bảy lá thư, gửi tới bảy công trình."), N("Lá nào cũng bị trả về.")] },
  { label: "that", mood: "sad", hot: ["nói thật"], hold: 0.5, lines: [N("Vậy là nội nói thật. Ba chưa gửi về một chữ nào.")] },
  { label: "tim", mood: "sad", hot: ["đi tìm ba"], hold: 1.4, lines: [N("Cả năm nay, nội đi tìm ba.")] },
  { label: "hoi", mood: "calm", hot: [], hold: 0.9, lines: [["Na", "Ba viết gì vậy chị?"]] },
  { label: "doi", mood: "sad", hot: ["khoẻ"], hold: 2, lines: [["Thảo", "Ba nói... ba khoẻ."]] },
  { label: "kết", mood: "sad", hot: ["tới lượt tôi"], hold: 2.8, lines: [N("Nội nói dối con Na như vậy. Giờ tới lượt tôi.")] },
];
