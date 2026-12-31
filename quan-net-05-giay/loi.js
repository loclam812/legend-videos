// "Chuyện quán net chú Ba": "Cái roi". Fifth stand-alone story of the series (2026-12-31), told by chú Ba, built the way
// "Chín giờ kém năm" was after that one kept 63 % of its viewers. The first light-hearted one: a father comes for his son
// with a rod, sits down at the boy's PC to wait, and the match is still running. He puts the rod down to take the mouse, dies
// seven times, and the boy gives himself away from under the desk to tell him how to reload. Meaning: the rod kept them
// apart, one question put them side by side. The game is named once (Đột Kích; said, never shown). Fiction.
const TEMPO = 1;
const MUSIC = "dance3";
const SUBS = true;
const VIENEU = { "": "Thiền Tâm Đức", "Bố": "Phạm Tuyên", "Đạt": "Hải Đăng", "Bạn": "Quốc Tuấn" };
// the letter R as a Vietnamese speaker names it
const READ = { "bấm R để": "bấm e rờ để", "...R là chữ nào?": "E rờ... là chữ nào?" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Đạt đâu"], hold: 0.2, lines: [["Bố", "Thằng Đạt đâu!"]] },
  { label: "roi", mood: "tense", hot: ["cầm roi"], hold: 0.4, lines: [N("Ông bố cầm roi bước vào quán."), N("Thằng Đạt chui tọt xuống gầm bàn.")] },
  { label: "cho", mood: "tense", hot: ["ngồi đây chờ"], hold: 0.3, lines: [["Bố", "Tôi ngồi đây chờ. Xem nó trốn được bao lâu."]] },
  { label: "may", mood: "calm", hot: ["đúng máy nó"], hold: 0.3, lines: [N("Khổ nỗi, ông ngồi đúng máy nó. Ván Đột Kích đang đánh dở.")] },
  { label: "ban", mood: "tense", hot: ["Bắn đi"], hold: 0.3, lines: [["Bạn", "Đạt ơi! Bắn đi! Nó vào kìa!"]] },
  { label: "chuot", mood: "calm", hot: ["đặt cái roi xuống"], hold: 0.5, lines: [N("Ông nhìn quanh. Rồi ông đặt cái roi xuống, cầm lấy con chuột.")] },
  { label: "chet", mood: "tense", hot: ["bảy lần"], hold: 0.3, lines: [N("Ông chết. Chết nữa. Chết bảy lần.")] },
  { label: "hong", mood: "tense", hot: ["hỏng rồi"], hold: 0.4, lines: [["Bố", "Cái súng này hỏng rồi!"]] },
  { label: "nho", mood: "calm", hot: [], hold: 0.3, lines: [N("Dưới gầm bàn, có tiếng nói nhỏ.")] },
  { label: "nap", mood: "calm", hot: ["nạp đạn"], hold: 1.6, lines: [["Đạt", "Bố ơi... bấm R để nạp đạn."]] },
  { label: "chu", mood: "calm", hot: ["chữ nào"], hold: 0.9, lines: [["Bố", "...R là chữ nào?"]] },
  { label: "luat", mood: "bright", hot: ["rủ bố theo"], hold: 0.6, lines: [N("Từ đó nhà ấy có luật mới. Muốn ra quán, thì phải rủ bố theo.")] },
  { label: "kết", mood: "calm", hot: ["hỏi lại"], hold: 2.8, lines: [N("Còn cái roi, ông để quên ở quầy tôi. Chưa thấy ai hỏi lại.")] },
];
