// "Chuyện quán net chú Ba": "Máy số mười ba". Seventh stand-alone story of the series (2026-12-31), told by chú Ba. PC 13 is not
// broken; the sign on it is his. A nine-year-old who shines shoes would not take a free hour ("Cháu không xin"), so chú Ba calls
// the PC broken and asks him to test it for half an hour each night. The boy tests it all winter and reports every night; when
// his grandmother takes him home to school he leaves a note: it was never broken, he knew from the first day. Meaning: a gift
// can be given so that nobody has to ask, and the one who takes it can keep the giver's secret too. The other customer is
// Sang of "Chín giờ kém năm". Fiction.
const TEMPO = 1;
const MUSIC = "dance2";
const SUBS = true;
const VIENEU = { "": "Thiền Tâm Đức", "Khách": "Quốc Tuấn", "Tí": "Hải Đăng" };
// said whole, the short line came out slurred
const READ = { "Cháu không xin.": "Cháu... không xin." };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["không hỏng"], hold: 0.3, lines: [N("Máy số mười ba ở quán tôi không hỏng. Tờ giấy đó, tôi dán đấy.")] },
  { label: "khach", mood: "tense", hot: ["Máy trống"], hold: 0.3, lines: [["Khách", "Máy trống mà chú! Sao không cho cháu ngồi?"]] },
  { label: "nguoi", mood: "calm", hot: ["có người rồi"], hold: 0.3, lines: [N("Máy đó có người rồi. Thằng Tí, chín tuổi, đi đánh giày.")] },
  { label: "cua", mood: "sad", hot: ["ngoài cửa"], hold: 0.3, lines: [N("Tối nào nó cũng đứng ngoài cửa nhìn vào."), N("Tôi bảo vào đi, chú không lấy tiền.")] },
  { label: "xin", mood: "tense", hot: ["không xin"], hold: 1.0, lines: [["Tí", "Cháu không xin."]] },
  { label: "dan", mood: "calm", hot: ["thử giúp chú"], hold: 0.4, lines: [N("Hôm sau, tôi dán tờ giấy, rồi gọi nó."), N("Máy này hỏng, chú tìm không ra bệnh. Cháu thử giúp chú nửa tiếng.")] },
  { label: "thu", mood: "bright", hot: ["nghiêm túc"], hold: 0.3, lines: [N("Nó thử nghiêm túc lắm. Tối nào xong cũng ra quầy báo.")] },
  { label: "bao", mood: "bright", hot: ["chưa ra bệnh"], hold: 0.4, lines: [["Tí", "Vẫn chưa ra bệnh chú ạ. Mai cháu thử tiếp."]] },
  { label: "dong", mood: "calm", hot: ["một mùa đông"], hold: 0.6, lines: [N("Nó thử hết một mùa đông.")] },
  { label: "ve", mood: "sad", hot: [], hold: 0.3, lines: [N("Rồi bà nó đón nó về quê đi học lại.")] },
  { label: "giay", mood: "sad", hot: ["mảnh giấy"], hold: 0.4, lines: [N("Dưới bàn phím, nó để lại một mảnh giấy.")] },
  { label: "biet", mood: "sad", hot: ["biết từ hôm đầu"], hold: 2.0, lines: [["Tí", "Máy không hỏng đâu chú. Cháu biết từ hôm đầu."]] },
  { label: "kết", mood: "calm", hot: ["đứa khác"], hold: 3.4, lines: [N("Tờ giấy kia, tôi vẫn để nguyên. Lỡ có đứa khác.")] },
];
