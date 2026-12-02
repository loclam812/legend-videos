// "The Blackout at Gull House": a fictional whodunit, wide long-form, read by Kokoro with one voice per speaker.
// Fair play: every clue the answer uses is said and shown before the pause shot p1. The solution rests on three of them:
// green wax under the frame, the white candle in the kitchen against the green one by Leo's bed, and Leo naming "that
// little portrait" when he was told only that something was stolen from a gallery of a dozen paintings. The two knives
// (the cook's bread knife, the captain's cigar knife) are the red herrings.
const LANG = "en";
const WIDE = true;
const TEMPO = 1;
const SUBS = true;
const SFX = "swish";
const MUSIC = "night";
const VOICE = "bm_george";
const CAST = { "Mr Ashby": "bm_lewis", "Mrs Hale": "bf_emma", "Captain Rowe": "bm_daniel", Leo: "am_fenrir" };
const N = null;
const SHOTS = [
  { label: "h1", mood: "tense", hot: ["nine o'clock"], lines: [[N, "Gull House. A storm is rolling in off the sea."], [N, "At nine o'clock, every light in the house goes out."]] },
  { label: "h2", mood: "tense", hot: ["gone"], lines: [[N, "Ten minutes later, the power comes back."], [N, "And the Ashby family's most precious painting is gone."], [N, "Cut out of its frame."]] },
  { label: "h3", mood: "wonder", hot: ["every clue"], lines: [[N, "You are the inspector. Three people were in the house that night."], [N, "Watch closely. Every clue you need will be on the screen."], [N, "Can you name the thief before I do?"]] },
  { label: "g1", mood: "calm", hot: ["green"], lines: [[N, "First, the gallery."], [N, "A dozen paintings of ships line the walls. Only one small frame hangs empty."], [N, "On the floor beneath it are three fresh drops of candle wax. Green wax."]] },
  { label: "g2", mood: "calm", hot: ["singing"], lines: [["Mr Ashby", "Find it, Inspector. Please."], ["Mr Ashby", "I was in my study the whole time. Through the wall, I could hear Mrs Hale singing in the kitchen."], [N, "You decide to tell the others only this: something was stolen from the gallery."]] },
  { label: "s1", mood: "calm", hot: ["knife"], lines: [[N, "The cook, Mrs Hale, is in the kitchen, with a large knife in her hand."], ["Mrs Hale", "Don't look at me like that, Inspector. I'm cutting bread."], ["Mrs Hale", "When the lights went out, I lit a candle and kept on singing. Ask Mr Ashby."]] },
  { label: "s2", mood: "calm", hot: ["white candle"], lines: [[N, "Her candle is still burning on the table. A plain white candle."]] },
  { label: "s3", mood: "tense", hot: ["terrace"], lines: [[N, "Captain Rowe, a guest, is drying himself by the fire. His coat is dripping wet."], ["Captain Rowe", "I was out on the terrace, watching the storm. I never miss a good storm."], [N, "He trims a fresh cigar with a small folding knife."]] },
  { label: "s4", mood: "tense", hot: ["asleep"], lines: [[N, "Upstairs, Mr Ashby's nephew, Leo, sits up in bed."], ["Leo", "Asleep. I've been asleep since half past eight. I didn't hear a thing."], [N, "You tell him what you told the others."], ["Leo", "Stolen? Who would bother with that little portrait? It's hardly worth the frame."]] },
  { label: "s5", mood: "tense", hot: ["green candle"], lines: [[N, "On his bedside table stands a short green candle."]] },
  { label: "p1", mood: "wonder", hot: ["every clue"], lines: [[N, "Stop here. You have seen every clue."], [N, "Was it the cook, the captain, or the nephew?"], [N, "Pause the video, and write your answer in the comments."]] },
  { label: "p2", mood: "tense", hot: [], lines: [[N, "", 4000]] },
  { label: "r1", mood: "calm", hot: ["green candle"], lines: [[N, "Here is the answer."], [N, "Start with the wax. The thief carried a green candle to the frame."]] },
  { label: "r2", mood: "calm", hot: ["white"], lines: [[N, "Mrs Hale's candle is white. And Mr Ashby heard her singing all through the blackout."], [N, "Her knife cuts bread, nothing more."]] },
  { label: "r3", mood: "calm", hot: ["storm"], lines: [[N, "Captain Rowe was out in the storm. No candle stays lit in that wind, and his soaking coat says he really was out there."]] },
  { label: "r4", mood: "tense", hot: ["Leo"], lines: [[N, "That leaves Leo. He says he slept through it all."], [N, "Then why has his green candle burned down?"], [N, "And he made one more mistake."]] },
  { label: "r5", mood: "tense", hot: ["little portrait"], lines: [[N, "You told him only that something was stolen from the gallery."], [N, "The gallery holds a dozen paintings. Yet he knew it was the little portrait."]] },
  { label: "r6", mood: "bright", hot: ["pillow"], lines: [[N, "Under his pillow, rolled up tight, you find the missing portrait."], [N, "Leo owed money, and he hoped the storm would hide him."]] },
  { label: "kết", mood: "bright", hot: [], lines: [[N, "Did you solve it? Tell us in the comments. Case closed."]] },
];
// Vietnamese subtitles, one entry per spoken line, written by quay.js into mat-dien-giay-en.vi.srt
const VI = {
  h1: ["Gull House. Một cơn bão đang ập vào từ biển.", "Đúng chín giờ, cả ngôi nhà mất điện."],
  h2: ["Mười phút sau, điện có lại.", "Và bức tranh quý nhất của gia đình Ashby đã biến mất.", "Bị cắt khỏi khung."],
  h3: ["Bạn là thanh tra. Đêm đó có ba người trong nhà.", "Hãy xem kỹ. Mọi manh mối bạn cần đều sẽ hiện trên màn hình.", "Bạn có tìm ra kẻ trộm trước khi tôi nói không?"],
  g1: ["Trước hết, phòng tranh.", "Cả chục bức tranh vẽ tàu treo dọc tường. Chỉ một khung nhỏ bị trống.", "Trên sàn ngay bên dưới có ba giọt sáp nến còn mới. Sáp màu xanh lá."],
  g2: ["Xin hãy tìm lại nó, thưa thanh tra.", "Tôi ở trong phòng làm việc suốt. Qua bức tường, tôi nghe bà Hale hát trong bếp.", "Bạn quyết định chỉ nói với những người khác thế này: có thứ bị trộm trong phòng tranh."],
  s1: ["Bà bếp Hale đang ở trong bếp, tay cầm một con dao lớn.", "Đừng nhìn tôi như thế, thưa thanh tra. Tôi đang cắt bánh mì.", "Lúc mất điện, tôi thắp một cây nến rồi cứ thế hát tiếp. Cứ hỏi ông Ashby."],
  s2: ["Cây nến của bà vẫn đang cháy trên bàn. Một cây nến trắng bình thường."],
  s3: ["Thuyền trưởng Rowe, một vị khách, đang hong khô người bên lò sưởi. Áo khoác của ông ướt sũng.", "Tôi ở ngoài hiên, ngắm bão. Có bão hay là tôi không bao giờ bỏ lỡ.", "Ông cắt đầu một điếu xì gà mới bằng con dao gấp nhỏ."],
  s4: ["Trên lầu, Leo, cháu trai ông Ashby, ngồi dậy trên giường.", "Ngủ. Tôi ngủ từ tám giờ rưỡi. Tôi chẳng nghe thấy gì cả.", "Bạn nói với anh ta điều đã nói với những người khác.", "Bị trộm à? Ai thèm lấy bức chân dung nhỏ đó chứ? Nó còn chẳng đáng giá bằng cái khung."],
  s5: ["Trên bàn đầu giường anh ta có một cây nến xanh lá, ngắn."],
  p1: ["Dừng ở đây. Bạn đã thấy mọi manh mối.", "Là bà bếp, ông thuyền trưởng, hay cậu cháu trai?", "Hãy dừng video và viết câu trả lời vào phần bình luận."],
  r1: ["Đây là lời giải.", "Bắt đầu từ vết sáp. Kẻ trộm đã cầm một cây nến xanh lá đến chỗ khung tranh."],
  r2: ["Nến của bà Hale màu trắng. Và ông Ashby nghe bà hát suốt lúc mất điện.", "Con dao của bà chỉ để cắt bánh mì."],
  r3: ["Thuyền trưởng Rowe ở ngoài trời bão. Không cây nến nào giữ được lửa trong gió như thế, và chiếc áo ướt sũng cho thấy ông thật sự đã ở ngoài đó."],
  r4: ["Chỉ còn Leo. Anh ta nói mình ngủ suốt.", "Vậy sao cây nến xanh của anh ta lại cháy thấp xuống?", "Và anh ta còn mắc thêm một sai lầm."],
  r5: ["Bạn chỉ nói với anh ta rằng có thứ bị trộm trong phòng tranh.", "Phòng tranh có cả chục bức. Vậy mà anh ta biết đó là bức chân dung nhỏ."],
  r6: ["Dưới gối của anh ta, bạn tìm thấy bức chân dung bị mất, cuộn chặt.", "Leo nợ tiền, và anh ta mong cơn bão sẽ che giấu mình."],
  "kết": ["Bạn có giải được không? Hãy kể cho chúng tôi trong phần bình luận. Vụ án khép lại."],
};
