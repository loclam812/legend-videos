// A tall teaser Short of "The Last Light at Gannet Rock" (hai-dang-giay-en), built on 2026-12-13 to test the mystery topic in
// the Shorts feed: the long case got 2 impressions in 30 hours on the new channel. Same fiction, same clues, no solution: it asks
// for the killer and sends the viewer to the full case. Fair play: the set watch (9:14 against the log's 8:40), Tom alone until
// 8:50 and the clean screw holes are all said and shown; Dr Fenn is alone too, and wrote the true time down.
const LANG = "en";
const TEMPO = 1;
const SUBS = true;
const SFX = "swish";
const MUSIC = "night";
const VOICE = "bm_george";
const CAST = { "Inspector Vance": "bf_emma" };
const N = null;
const SHOTS = [
  { label: "hook", mood: "tense", hot: ["bolted from the inside"], lines: [[N, "A lighthouse keeper lies dead behind a door bolted from the inside."]] },
  { label: "1", mood: "tense", hot: ["9:14"], lines: [[N, "His smashed watch stopped at 9:14, when all four suspects were together in the boathouse."]] },
  { label: "2", mood: "tense", hot: ["clean"], lines: [[N, "Only Tom, the assistant keeper, saw the door bolted. Yet the wood is not torn, and the screw holes are clean."]] },
  { label: "3", mood: "calm", hot: ["8:40"], lines: [[N, "The birdwatcher, alone on the cliff, wrote in his log: 8:40, tower dark."]] },
  { label: "4", mood: "calm", hot: ["alone"], lines: [[N, "At 8:40, the niece and the boatman were together. Tom was alone in the net shed until 8:50."]] },
  { label: "5", mood: "wonder", hot: ["killer"], lines: [["Inspector Vance", "Niece, boatman, birdwatcher, or assistant keeper. Can you name the killer?"]] },
  { label: "kết", mood: "bright", hot: [], lines: [[N, "Comment your answer. The full case is on our channel."]] },
];
// Vietnamese subtitles, one entry per spoken line, written by quay.js into hai-dang-ngan-giay-en.vi.srt
const VI = {
  hook: ["Một người gác hải đăng nằm chết sau cánh cửa cài then từ bên trong."],
  1: ["Chiếc đồng hồ vỡ của ông dừng lúc 9 giờ 14, khi cả bốn nghi phạm đang ở cùng nhau trong nhà thuyền."],
  2: ["Chỉ có Tom, phụ tá gác đèn, thấy cửa cài then. Vậy mà gỗ không hề toác, và các lỗ vít sạch trơn."],
  3: ["Người quan sát chim, một mình trên vách đá, ghi vào sổ: 8 giờ 40, tháp tối."],
  4: ["Lúc 8 giờ 40, cô cháu gái và người chèo thuyền ở cùng nhau. Tom ở một mình trong kho lưới đến 8 giờ 50."],
  5: ["Cháu gái, người chèo thuyền, người quan sát chim, hay phụ tá gác đèn. Bạn có đoán ra hung thủ không?"],
  "kết": ["Hãy bình luận câu trả lời. Toàn bộ vụ án có trên kênh của chúng tôi."],
};
