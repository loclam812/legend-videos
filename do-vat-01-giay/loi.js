// "Đồ vật tuổi thơ", episode 1: the keychain virtual pet. A pilot (2026-12-21) for a nostalgia series on Truyện Giấy
// that runs beside Vô Đối, built so that every episode stands alone: one childhood object, a question about it at 0 s,
// a few shared memories, and a question back to the viewer at the end. Lengthened to about 50 s on 2026-12-22 (the
// night beeps, the pet left with mum) after the user found the 36 s cut too short. The user asked to try it beside a second pilot,
// "Chuyện quán net chú Ba" (quan-net-01-giay). The object is generic, no brand or logo: an egg-shaped toy with a small
// screen and three buttons, as the cheap copies sold at school gates around 2000 were. The pet on its screen is drawn
// by code. Read by the VieNeu voice Ngọc Linh, a woman's storytelling voice, so it does not sound like Vô Đối.
const TEMPO = 1; // VieNeu reads at its own pace, as the Vô Đối stories do
const MUSIC = "song";
const SUBS = true;
const SFX = true;
const VIENEU = { "": "Ngọc Linh" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["ngoài 25"], hold: 0.3, lines: [N("Cái này dùng để làm gì? Nếu bạn biết, chắc bạn đã ngoài 25.")] },
  { label: "ten", mood: "calm", hot: ["thú ảo"], hold: 0.3, lines: [N("Máy nuôi thú ảo. Hồi cấp một, đứa nào cũng đeo một cái ở cặp.")] },
  { label: "nut", mood: "calm", hot: ["ốm"], hold: 0.4, lines: [N("Ba nút: cho ăn, dọn phân, chơi với nó."), N("Quên một buổi là nó ốm.")] },
  { label: "dem", mood: "calm", hot: ["cả nhà"], hold: 0.5, lines: [N("Nửa đêm nó kêu tít tít đòi ăn. Cả nhà thức.")] },
  { label: "me", mood: "calm", hot: ["dặn mẹ"], hold: 0.4, lines: [N("Cô cấm mang vào lớp. Sáng đi học, phải dặn mẹ: mười hai giờ cho nó ăn nhé."), N("Mẹ gật đầu.")] },
  { label: "lop", mood: "sad", hot: ["chết đói"], hold: 0.6, lines: [N("Mẹ quên. Nó chết đói ở nhà, đúng tiết Toán.")] },
  { label: "reset", mood: "sad", hot: ["con cũ"], hold: 0.5, lines: [N("Chọc đầu bút bi vào lỗ sau lưng, một quả trứng mới nở ra."), N("Nhưng không còn là con cũ.")] },
  { label: "kết", mood: "calm", hot: ["tên gì"], hold: 3.5, lines: [N("Con của bạn tên gì? Sống được mấy ngày?")] },
];
