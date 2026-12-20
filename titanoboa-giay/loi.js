// Vietnamese cut of the Titanoboa Short (titanoboa-giay-en), the same pictures and the same lines translated, read by VieNeu.
// A language test: the English Short got 88 YouTube views on Into Deep Time while the Vietnamese Vô Đối episodes on Truyện Giấy
// got thousands; posting this on Truyện Giấy would separate the language from the format, but on 2026-12-19 the user kept
// Truyện Giấy for Vô Đối alone, so this cut is kept unposted. Figures and their sources are in the
// header of titanoboa-giay-en/loi.js.
const TEMPO = 1;
const MUSIC = "earth";
const SUBS = false;
const VIENEU = { "": "Thiện Minh" };
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "Con rắn này dài cỡ ba chiếc ô tô xếp nối đuôi nhau."),
  S("1", "wonder", "Titanoboa sống ở Colombia, cách đây sáu mươi triệu năm."),
  S("2", "tense", "Nó có thể nặng khoảng một tấn, bằng một chiếc ô tô nhỏ."),
  S("3", "battle", "Nó có lẽ săn cá trong những con sông đầm lầy nóng ẩm."),
  S("4", "wonder", "Một nghiên cứu cho rằng rắn to cỡ này cần vùng nhiệt đới nóng hơn, nhưng nhiều nhà khoa học không đồng ý."),
  S("kết", "bright", "Một trong những con rắn lớn nhất từng được tìm thấy. Theo dõi kênh để xem thêm."),
];
