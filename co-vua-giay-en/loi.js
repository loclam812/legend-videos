// "Checkmate for the Wrong Man": a fictional whodunit, wide long-form, read by Kokoro with one voice per speaker. The third
// case of Inspector Ada Vance (premise in kenh/dang/trinh-tham-2.md). The twist: the poisoner got the wrong man.
// Fair play: every clue the answer uses is said and shown before the pause shot p1. The solution rests on four of them:
// the glass and the jug are clean; Pell alone sets out the pieces an hour early; Felix touched his king only when he castled
// on move twenty and licks his thumb before writing each move; Pell polished only the white king afterwards. The wall of
// photographs gives the motive and the twist: Lund has played white in every final, and he beat Pell for the title.
// Irene Moss's quarrel and Lund's sudden gift are the red herrings. No poison is named.
const LANG = "en";
const WIDE = true;
const TEMPO = 1;
const SUBS = true;
const SFX = "swish";
const MUSIC = "night";
const VOICE = "bm_george";
const CAST = { "Inspector Vance": "bf_emma", Lund: "bm_daniel", Pell: "bm_lewis", Felix: "am_fenrir", "Irene Moss": "af_heart" };
const N = null;
const SHOTS = [
  { label: "h1", mood: "tense", hot: ["collapsed"], lines: [[N, "Two men sat down to play chess for the club title. Twenty moves later, the young challenger collapsed at the board."], [N, "Poison. But the police tested his glass, and there was nothing in it."]] },
  { label: "h2", mood: "tense", hot: ["forty people"], lines: [[N, "Someone poisoned him in front of forty people, and nobody saw how."], [N, "Felix Hart is alive. But only just."]] },
  { label: "h3", mood: "wonder", hot: ["every clue"], lines: [["Inspector Vance", "I came to watch the final. Now I'm afraid I'm working."], [N, "Watch closely. Every clue you need will be on the screen."], [N, "Can you find the poisoner?"]] },
  { label: "w1", mood: "calm", hot: ["white pieces"], lines: [[N, "On the club wall hang photographs of twenty years of finals. In every one, the champion, Viktor Lund, plays the white pieces."], [N, "The oldest shows the final where Lund took the title from a young player named Arthur Pell."]] },
  { label: "w2", mood: "calm", hot: ["alone"], lines: [[N, "Pell is the club secretary now. Before every final, he sets out the pieces himself, alone, an hour early."], ["Pell", "Twenty years, Inspector. The same board, the same pieces, the same places."]] },
  { label: "w3", mood: "tense", hot: ["gave the challenger white"], lines: [[N, "Tonight, at the board, Lund did something he had never done. He turned the board round and gave the challenger white."], ["Lund", "A gift for a brave young man. I wanted him to have every chance."]] },
  { label: "k1", mood: "calm", hot: ["clean"], lines: [[N, "The waiter brought both players water from the same jug."], [N, "The police doctor tested Felix's glass and the jug. Both are clean."]] },
  { label: "k2", mood: "calm", hot: ["new coach"], lines: [[N, "An hour before the game, his coach, Irene Moss, quarrelled with him. Felix was leaving her for a new coach."], ["Irene Moss", "I shouted at him. I didn't poison him. I still want him to win, even without me."]] },
  { label: "k3", mood: "tense", hot: ["licks his thumb"], lines: [[N, "Felix has a habit everyone at the club knows. Before he writes each move on his scoresheet, he licks his thumb."], [N, "On move twenty, he castled, and touched his king for the first time. He wrote the move down. Minutes later, he fell."]] },
  { label: "k4", mood: "tense", hot: ["white king"], lines: [[N, "In the confusion, the waiter saw Pell tidy the board. He picked up one piece and polished it with his handkerchief."], [N, "Only one piece. The white king."]] },
  { label: "p1", mood: "wonder", hot: ["every clue"], lines: [[N, "Stop here. You have seen every clue."], [N, "Who poisoned Felix? And who was the poison really meant for?"], [N, "Pause the video, and write your answer in the comments."]] },
  { label: "p2", mood: "tense", hot: [], lines: [[N, "", 4000]] },
  { label: "r1", mood: "calm", hot: ["never in the glass"], lines: [["Inspector Vance", "The glass was clean because the poison was never in the glass. It was on a chess piece."], ["Inspector Vance", "On the white king. Felix touched it only once, when he castled. Then he licked his thumb to write the move."]] },
  { label: "r2", mood: "tense", hot: ["Mr Pell"], lines: [["Inspector Vance", "Who could reach the pieces? Only the man who sets them out, alone, an hour before. Mr Pell."], ["Inspector Vance", "And when Felix fell, Pell wiped one piece clean. The white king."]] },
  { label: "r3", mood: "tense", hot: ["for Lund"], lines: [["Inspector Vance", "But Pell had nothing against Felix. Look at the wall. For twenty years, Lund has always played white."], ["Inspector Vance", "Pell poisoned the king for Lund, the man who took his title. Then Lund turned the board round, and Pell could not stop the game without giving himself away."]] },
  { label: "r4", mood: "bright", hot: ["wrong man"], lines: [["Inspector Vance", "Lund's gift saved his own life, and nearly killed the young man who took it."], [N, "Pell has confessed. Felix will play again."], ["Inspector Vance", "Checkmate, Mr Pell. But for the wrong man."]] },
  { label: "kết", mood: "bright", hot: [], lines: [[N, "Did you solve it? Tell us in the comments. Case closed."]] },
];
// Vietnamese subtitles, one entry per spoken line, written by quay.js into co-vua-giay-en.vi.srt
const VI = {
  h1: ["Hai người ngồi xuống đánh cờ tranh danh hiệu của câu lạc bộ. Hai mươi nước sau, kỳ thủ trẻ thách đấu gục xuống bên bàn cờ.", "Bị đầu độc. Nhưng cảnh sát đã thử ly nước của anh, và trong đó không có gì."],
  h2: ["Ai đó đã đầu độc anh trước mặt bốn mươi người, mà không ai thấy bằng cách nào.", "Felix Hart vẫn còn sống. Nhưng chỉ suýt soát."],
  h3: ["Tôi đến để xem trận chung kết. Giờ thì e rằng tôi phải làm việc.", "Hãy xem kỹ. Mọi manh mối bạn cần đều sẽ hiện trên màn hình.", "Bạn có tìm ra kẻ đầu độc không?"],
  w1: ["Trên tường câu lạc bộ treo ảnh của hai mươi năm chung kết. Trong tấm nào, nhà vô địch Viktor Lund cũng cầm quân trắng.", "Tấm cũ nhất là trận chung kết Lund giành danh hiệu từ tay một kỳ thủ trẻ tên Arthur Pell."],
  w2: ["Giờ Pell là thư ký câu lạc bộ. Trước mỗi trận chung kết, ông tự tay xếp quân cờ, một mình, sớm một tiếng.", "Hai mươi năm rồi, thưa thanh tra. Cùng bàn cờ, cùng bộ quân, cùng vị trí."],
  w3: ["Tối nay, tại bàn cờ, Lund làm một việc ông chưa từng làm. Ông xoay bàn cờ lại và nhường quân trắng cho người thách đấu.", "Một món quà cho chàng trai dũng cảm. Tôi muốn cậu ấy có mọi cơ hội."],
  k1: ["Người phục vụ mang nước cho cả hai kỳ thủ, rót từ cùng một bình.", "Bác sĩ pháp y đã thử ly của Felix và cái bình. Cả hai đều sạch."],
  k2: ["Một tiếng trước trận đấu, huấn luyện viên của anh, Irene Moss, đã cãi nhau với anh. Felix sắp bỏ bà để theo một huấn luyện viên mới.", "Tôi có quát cậu ấy. Tôi không đầu độc cậu ấy. Tôi vẫn muốn cậu ấy thắng, kể cả khi không còn tôi."],
  k3: ["Felix có một thói quen cả câu lạc bộ đều biết. Trước khi ghi mỗi nước đi vào biên bản, anh liếm ngón tay cái.", "Ở nước thứ hai mươi, anh nhập thành, và lần đầu tiên chạm vào quân vua của mình. Anh ghi nước đi lại. Vài phút sau, anh gục xuống."],
  k4: ["Giữa lúc hỗn loạn, người phục vụ thấy Pell dọn bàn cờ. Ông nhặt một quân lên và lau bóng nó bằng khăn tay.", "Chỉ một quân. Quân vua trắng."],
  p1: ["Dừng ở đây. Bạn đã thấy mọi manh mối.", "Ai đã đầu độc Felix? Và chất độc thật ra dành cho ai?", "Hãy dừng video và viết câu trả lời vào phần bình luận."],
  r1: ["Ly nước sạch vì chất độc chưa bao giờ ở trong ly. Nó nằm trên một quân cờ.", "Trên quân vua trắng. Felix chỉ chạm vào nó một lần, khi nhập thành. Rồi anh liếm ngón cái để ghi nước đi."],
  r2: ["Ai có thể chạm tới quân cờ? Chỉ người xếp chúng, một mình, trước đó một tiếng. Ông Pell.", "Và khi Felix gục xuống, Pell đã lau sạch một quân. Quân vua trắng."],
  r3: ["Nhưng Pell chẳng có thù oán gì với Felix. Hãy nhìn bức tường. Hai mươi năm nay, Lund luôn cầm quân trắng.", "Pell tẩm độc quân vua để giết Lund, kẻ đã cướp danh hiệu của ông. Rồi Lund xoay bàn cờ, và Pell không thể ngăn trận đấu mà không tự lộ mình."],
  r4: ["Món quà của Lund đã cứu chính mạng ông, và suýt giết chết chàng trai nhận nó.", "Pell đã thú nhận. Felix sẽ lại thi đấu.", "Chiếu hết, ông Pell. Nhưng nhầm người."],
  "kết": ["Bạn có giải được không? Hãy kể cho chúng tôi trong phần bình luận. Vụ án khép lại."],
};
