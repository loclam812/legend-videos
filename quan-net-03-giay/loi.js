// "Chuyện quán net chú Ba": "Mẹ của Tùng". Third stand-alone story of the series begun with quan-net-01-giay
// (2026-12-22), told by chú Ba, built around an old game whose name is said but never shown (no picture, logo or sound of
// Võ Lâm). An old woman who cannot play sits at PC 5 every night: her son is doing two years of military service with no
// phone, and she found his password in his notebook; she logs in only to look at his character standing in the town,
// because it eases her missing him. His guild sees him online every night and silent, and asks; she cannot read, so chú
// Ba types for her that she is Tùng's mother. From then on the guild greets her every night, and the day Tùng comes home
// and logs in, the whole guild is waiting. Meaning: a mother missing her son the only way she could think of, and
// strangers who wait with her. The first cut had the son ask her to keep his account online; the user found that odd
// (a son making his old mother mind his game), so on 2026-12-22 it became her own doing. chú Ba reads with Thiền Tâm
// Đức, the old woman with Ngọc Huyền. The game screen and chat are drawn by code. Fiction.
// Recut on 2026-12-26: the first three nostalgia Shorts kept under 50 % of their viewers, so it opens on her face and the
// odd thing she does, whose character it is comes second, and her son is seen when he comes home.
const TEMPO = 1; // VieNeu reads at its own pace, as the Vô Đối stories do
const MUSIC = "dance";
const SUBS = true;
const VIENEU = { "": "Thiền Tâm Đức", "Bà": "Ngọc Huyền" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["không biết chơi", "một nhân vật"], hold: 0.3, lines: [N("Bà không biết chơi game."), N("Mà đêm nào cũng ngồi máy số năm, nhìn đúng một nhân vật.")] },
  { label: "con", mood: "sad", hot: ["con trai", "cuốn vở"], hold: 0.4, lines: [N("Nhân vật đó là của con trai bà. Nó đi bộ đội, hai năm không có điện thoại."), N("Bà tìm thấy mật khẩu trong cuốn vở của nó.")] },
  { label: "nhin", mood: "sad", hot: ["đỡ nhớ"], hold: 0.5, lines: [N("Bà đăng nhập Võ Lâm, rồi chỉ ngồi nhìn nó đứng giữa thành."), ["Bà", "Nhìn nó đứng đấy, tôi đỡ nhớ."]] },
  { label: "hoi", mood: "tense", hot: ["sao im thế"], hold: 0.4, lines: [N("Bạn trong bang thấy Tùng đêm nào cũng online, mà không nói gì. Họ hỏi: Tùng ơi, sao im thế?")] },
  { label: "go", mood: "sad", hot: ["mẹ Tùng"], hold: 0.5, lines: [N("Bà không đọc được. Tôi gõ giúp: bác là mẹ Tùng. Tùng đi bộ đội rồi.")] },
  { label: "bang", mood: "calm", hot: ["chào bác"], hold: 0.8, lines: [N("Từ đó, đêm nào cả bang cũng nhắn: chào bác. Bác ngủ sớm nhé. Tùng sắp về rồi.")] },
  { label: "kết", mood: "calm", hot: ["chờ nó"], hold: 3.5, lines: [N("Ngày Tùng về, nó đăng nhập."), N("Cả bang đã đứng chờ nó.")] },
];
