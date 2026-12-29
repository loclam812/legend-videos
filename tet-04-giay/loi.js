// "Tết này ba có về không?", episode 4, "Đôi bông tai" (2026-12-30): the 23rd of the last lunar month before Tết 2000, the
// day the Kitchen Gods are sent off. The outline is in .superpowers/specs/2026-12-27-tet-nay-ba-co-ve-khong.md. Nội
// overhears Na's prayer, sells the wedding earrings she kept in a handkerchief (she never wears them in episodes 1 to 3)
// and buys a ticket to Sài Gòn, where the seventh letter of episode 3 went. Where Ba is stays open. Fiction.
const TEMPO = 1;
const MUSIC = "night";
const SUBS = true;
// the voices of episode 1
const VIENEU = { "": "Mỹ Duyên", "Nội": ["Mỹ Duyên", 0.82, 0.9, 36], "Na": "Thục Đoan", "Thảo": "Kim Thanh" };
// Nội halts between words, as the old do; the subtitle keeps the plain sentence
const READ = {
  "Nội già rồi, đeo chi nữa con.": "Nội già rồi... đeo chi nữa... con.",
  "Thư không tới... thì nội tới.": "Thư... không tới... thì nội tới.",
};
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["về lẹ"], hold: 0.2, lines: [["Na", "Ông Táo ơi, ông thấy ba con ở đâu thì kêu ba về lẹ nha!"]] },
  { label: "tao", mood: "calm", hot: ["nghe hết"], hold: 0.5, lines: [N("Hai mươi ba tháng Chạp, nhà tôi đưa ông Táo."), N("Nội đứng sau lưng con Na, nghe hết.")] },
  { label: "khan", mood: "sad", hot: ["đôi bông tai"], hold: 0.5, lines: [N("Nội mở cái khăn tay cất dưới đáy tủ."), N("Trong đó là đôi bông tai ngày cưới của nội.")] },
  { label: "cho", mood: "sad", hot: ["thì không"], hold: 0.5, lines: [N("Chiều, nội đi chợ về."), N("Cái khăn còn, đôi bông thì không.")] },
  { label: "ao", mood: "calm", hot: ["áo mới"], hold: 0.3, lines: [["Na", "Nội bán bông tai mua áo mới cho con hả nội?"]] },
  { label: "gia", mood: "sad", hot: [], hold: 0.6, lines: [["Nội", "Nội già rồi, đeo chi nữa con."]] },
  { label: "ve", mood: "tense", hot: ["Sáng mai"], hold: 0.6, lines: [N("Nhưng trong khăn không có áo mới."), N("Chỉ có một tấm vé xe đi Sài Gòn. Sáng mai.")] },
  { label: "hoi", mood: "tense", hot: ["đi tìm ba"], hold: 0.5, lines: [["Thảo", "Nội đi tìm ba hả nội?"]] },
  { label: "toi", mood: "sad", hot: ["thì nội"], hold: 1, lines: [["Nội", "Thư không tới... thì nội tới."]] },
  { label: "kết", mood: "sad", hot: ["chưa lên Sài Gòn"], hold: 2.8, lines: [N("Nội gần bảy mươi tuổi. Cả đời, nội chưa lên Sài Gòn lần nào.")] },
];
