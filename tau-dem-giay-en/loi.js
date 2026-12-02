// "The Night Train Pearls": a fictional whodunit, wide long-form, read by Kokoro with one voice per speaker.
// Fair play: every clue the answer uses is said and shown before the pause shot p1. The solution rests on three of them:
// the bow still wrapped in the shop's paper band (nobody played that violin), the gramophone and violin record on Clara's
// table, and Mr Briggs hearing the same tune start from the beginning on both of his passes. The open door (so the
// conductor's master key proves nothing) and Mr Doyle's letter from the bank are the red herrings.
const LANG = "en";
const WIDE = true;
const TEMPO = 1;
const SUBS = true;
const SFX = "swish";
const MUSIC = "night";
const VOICE = "bm_george";
const CAST = { "Lady Penrose": "bf_isabella", "Mr Briggs": "bm_daniel", "Mr Doyle": "bm_lewis", "Miss Vane": "bf_emma" };
const N = null;
const SHOTS = [
  { label: "h1", mood: "tense", hot: ["eleven"], lines: [[N, "The night train to Edinburgh. Midnight is still an hour away."], [N, "At eleven, Lady Penrose leaves her sleeping compartment for the dining car."]] },
  { label: "h2", mood: "tense", hot: ["gone"], lines: [[N, "Twenty minutes later, she comes back."], [N, "Her pearl necklace is gone."], ["Lady Penrose", "I left the door unlocked. I was only away for twenty minutes!"]] },
  { label: "h3", mood: "wonder", hot: ["every clue"], lines: [[N, "You are the inspector. Three people could have walked in."], [N, "Watch closely. Every clue you need will be on the screen."], [N, "Can you name the thief before the train reaches Edinburgh?"]] },
  { label: "c1", mood: "calm", hot: ["violinist"], lines: [[N, "In the compartment, the jewel box lies open on the bed. Empty."], [N, "Behind the thin wall is the next compartment, where Miss Clara Vane, a young violinist, is travelling."]] },
  { label: "b1", mood: "calm", hot: ["third class"], lines: [[N, "The conductor, Mr Briggs, carries a key to every door on the train."], ["Mr Briggs", "I didn't need a key tonight, did I? The door was open."], ["Mr Briggs", "From eleven I was punching tickets in third class. Thirty passengers saw me there."]] },
  { label: "b2", mood: "tense", hot: ["same tune"], lines: [["Mr Briggs", "I passed Miss Vane's door on my way there, and again on my way back."], ["Mr Briggs", "Both times she was playing the violin. The same tune, starting from the very beginning."]] },
  { label: "d1", mood: "tense", hot: ["bank"], lines: [[N, "Mr Doyle, a businessman, sits in the dining car, reading a letter from his bank. He owes a great deal of money."], ["Mr Doyle", "Yes, I'm short of money. But I sat across the table from Lady Penrose the whole time."], ["Lady Penrose", "It's true. He never left his seat."]] },
  { label: "v1", mood: "tense", hot: ["gramophone"], lines: [[N, "Miss Vane opens her door with her violin and bow in her hands."], ["Miss Vane", "I practised all evening. I never left this room."], [N, "On her table stands a small gramophone, and beside it a record of violin music."], ["Miss Vane", "Oh, that? I listen to the great players before I practise."]] },
  { label: "v2", mood: "tense", hot: ["paper band"], lines: [[N, "You look closer at her bow. Its hair is still wrapped in the paper band from the shop."]] },
  { label: "p1", mood: "wonder", hot: ["every clue"], lines: [[N, "Stop here. You have seen every clue."], [N, "Was it the conductor, the businessman, or the violinist?"], [N, "Pause the video, and write your answer in the comments."]] },
  { label: "p2", mood: "tense", hot: [], lines: [[N, "", 4000]] },
  { label: "r1", mood: "calm", hot: ["unlocked"], lines: [[N, "Here is the answer."], [N, "The door was unlocked, so the key in Mr Briggs's pocket proves nothing. And thirty passengers saw him in third class."]] },
  { label: "r2", mood: "calm", hot: ["watched"], lines: [[N, "Mr Doyle needed money. But Lady Penrose herself watched him for the whole twenty minutes."]] },
  { label: "r3", mood: "tense", hot: ["beginning"], lines: [[N, "That leaves Miss Vane. Mr Briggs heard her violin twice."], [N, "But both times, the same tune was starting from the beginning. That is how a record sounds when someone puts it on again."]] },
  { label: "r4", mood: "tense", hot: ["paper band"], lines: [[N, "And nobody played that violin tonight. The paper band is still on the bow."], [N, "The music came from the gramophone. While it played, Miss Vane slipped next door."]] },
  { label: "r5", mood: "bright", hot: ["lining"], lines: [[N, "Sewn into the lining of her violin case, you find the pearls."]] },
  { label: "kết", mood: "bright", hot: [], lines: [[N, "Did you solve it? Tell us in the comments. Case closed."]] },
];
// Vietnamese subtitles, one entry per spoken line, written by quay.js into tau-dem-giay-en.vi.srt
const VI = {
  h1: ["Chuyến tàu đêm đi Edinburgh. Còn một tiếng nữa mới đến nửa đêm.", "Lúc mười một giờ, phu nhân Penrose rời khoang ngủ để sang toa ăn."],
  h2: ["Hai mươi phút sau, bà quay lại.", "Chuỗi ngọc trai của bà đã biến mất.", "Tôi để cửa không khóa. Tôi chỉ đi có hai mươi phút thôi mà!"],
  h3: ["Bạn là thanh tra. Có ba người có thể đã bước vào.", "Hãy xem kỹ. Mọi manh mối bạn cần đều sẽ hiện trên màn hình.", "Bạn có tìm ra kẻ trộm trước khi tàu đến Edinburgh không?"],
  c1: ["Trong khoang, hộp nữ trang nằm mở trên giường. Trống trơn.", "Sau bức vách mỏng là khoang bên cạnh, nơi cô Clara Vane, một nghệ sĩ violin trẻ, đang đi tàu."],
  b1: ["Người soát vé, ông Briggs, giữ chìa khóa của mọi cánh cửa trên tàu.", "Tối nay tôi đâu cần chìa khóa, phải không? Cửa để mở mà.", "Từ mười một giờ tôi bấm vé ở toa hạng ba. Ba mươi hành khách đã thấy tôi ở đó."],
  b2: ["Tôi đi ngang cửa cô Vane lúc đi, và lần nữa lúc quay về.", "Cả hai lần cô ấy đều đang kéo violin. Cùng một bản nhạc, bắt đầu lại từ đầu."],
  d1: ["Ông Doyle, một doanh nhân, ngồi trong toa ăn, đọc thư của ngân hàng. Ông đang nợ rất nhiều tiền.", "Phải, tôi đang thiếu tiền. Nhưng tôi ngồi đối diện phu nhân Penrose suốt thời gian đó.", "Đúng vậy. Ông ấy không hề rời ghế."],
  v1: ["Cô Vane mở cửa, tay cầm cây violin và cây vĩ.", "Tôi tập đàn cả buổi tối. Tôi không hề rời phòng này.", "Trên bàn cô có một chiếc máy hát nhỏ, bên cạnh là một đĩa nhạc violin.", "Ồ, cái đó à? Tôi nghe các danh cầm trước khi tập."],
  v2: ["Bạn nhìn kỹ cây vĩ. Lông vĩ vẫn còn quấn băng giấy của cửa hàng."],
  p1: ["Dừng ở đây. Bạn đã thấy mọi manh mối.", "Là người soát vé, doanh nhân, hay nghệ sĩ violin?", "Hãy dừng video và viết câu trả lời vào phần bình luận."],
  r1: ["Đây là lời giải.", "Cửa không khóa, nên chiếc chìa khóa trong túi ông Briggs chẳng chứng minh được gì. Và ba mươi hành khách đã thấy ông ở toa hạng ba."],
  r2: ["Ông Doyle cần tiền. Nhưng chính phu nhân Penrose đã nhìn thấy ông suốt hai mươi phút."],
  r3: ["Chỉ còn cô Vane. Ông Briggs nghe tiếng violin của cô hai lần.", "Nhưng cả hai lần, cùng một bản nhạc đang bắt đầu lại từ đầu. Đó là tiếng của một đĩa nhạc khi có người bật lại."],
  r4: ["Và tối nay không ai kéo cây violin đó. Băng giấy vẫn còn trên cây vĩ.", "Tiếng nhạc phát ra từ máy hát. Trong lúc nó chạy, cô Vane lẻn sang khoang bên cạnh."],
  r5: ["Khâu trong lớp lót hộp đàn của cô, bạn tìm thấy chuỗi ngọc trai."],
  "kết": ["Bạn có giải được không? Hãy kể cho chúng tôi trong phần bình luận. Vụ án khép lại."],
};
