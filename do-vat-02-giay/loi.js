// "Đồ vật tuổi thơ": the handheld brick game. Second episode of the stand-alone nostalgia series begun with
// do-vat-01-giay (2026-12-22), in the same shape: a question at 0 s, shared memories, a question back to the viewer.
// The box promised "9999 in 1"; the cheap handhelds held only a handful of games, each repeated at many speeds and
// levels. Generic toy, no brand or logo; the falling blocks on its screen are drawn by code. Read by Ngọc Linh.
const TEMPO = 1; // VieNeu reads at its own pace, as the Vô Đối stories do
const MUSIC = "air";
const SUBS = true;
const SFX = true;
const VIENEU = { "": "Ngọc Linh" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["bao nhiêu"], hold: 0.3, lines: [N("Trên hộp ghi chín nghìn chín trăm chín mươi chín trò. Thật ra có bao nhiêu?")] },
  { label: "that", mood: "calm", hot: ["vài trò"], hold: 0.4, lines: [N("Chỉ vài trò: xếp gạch, đua xe, bắn tăng, rắn săn mồi."), N("Còn lại là cùng một trò, chạy nhanh hơn.")] },
  { label: "pin", mood: "calm", hot: ["kỷ lục"], hold: 0.4, lines: [N("Hai viên pin tiểu. Hết pin, màn hình mờ dần, đúng lúc sắp phá kỷ lục.")] },
  { label: "xom", mood: "calm", hot: ["vua"], hold: 0.4, lines: [N("Đứa nào có máy là vua của cả xóm. Cả bọn xếp hàng, xin chơi một mạng.")] },
  { label: "lop", mood: "tense", hot: ["quay xuống"], hold: 0.4, lines: [N("Chơi dưới gầm bàn. Quên tắt tiếng."), N("Tít. Cô quay xuống.")] },
  { label: "tich", mood: "sad", hot: ["cuối năm"], hold: 0.5, lines: [N("Cô tịch thu. Cuối năm mới trả. Lúc đó, pin đã chảy nước.")] },
  { label: "kết", mood: "calm", hot: ["bao nhiêu điểm"], hold: 3.5, lines: [N("Kỷ lục xếp gạch của bạn là bao nhiêu điểm?")] },
];
