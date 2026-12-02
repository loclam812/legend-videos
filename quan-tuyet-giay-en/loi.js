// "The Snowbound Inn": a fictional whodunit, wide long-form, read by Kokoro with one voice per speaker.
// Fair play: every clue the answer uses is said and shown before the pause shot p1. The solution rests on three of them:
// the snow stopped at midnight and the money was locked away at one, the trail to the window is soft and half filled with
// snow (laid before midnight, so a false trail), and Agnes, who says she never went out, has boots standing in melted snow.
// Mr Hartley's wet boots (he did go out, after the snow stopped: his prints are crisp) and Tom's quarrel over his wages
// are the red herrings.
const LANG = "en";
const WIDE = true;
const TEMPO = 1;
const SUBS = true;
const SFX = "swish";
const MUSIC = "night";
const VOICE = "bm_george";
const CAST = { "Mr Moss": "bm_lewis", "Mr Hartley": "bm_daniel", Tom: "am_fenrir", Agnes: "bf_emma" };
const N = null;
const SHOTS = [
  { label: "h1", mood: "tense", hot: ["midnight"], lines: [[N, "The Moss Inn, high on a lonely moor. Snow has been falling since dusk."], [N, "At midnight, the snow stops."]] },
  { label: "h2", mood: "tense", hot: ["one o'clock"], lines: [[N, "At one o'clock, Mr Moss counts the week's takings and locks them in the office."], [N, "At seven in the morning, the cash box is gone, and the office window stands open."]] },
  { label: "h3", mood: "wonder", hot: ["every clue"], lines: [[N, "You are the inspector, snowed in with everyone else."], [N, "Watch closely. Every clue you need will be on the screen."], [N, "Can you name the thief before the road is clear?"]] },
  { label: "w1", mood: "calm", hot: ["half filled"], lines: [[N, "Outside, a single line of footprints runs from the woods to the office window."], [N, "The prints are soft and rounded, half filled with snow."], ["Mr Moss", "A thief from the woods, Inspector. It must be!"]] },
  { label: "k1", mood: "calm", hot: ["crisp"], lines: [[N, "Mr Hartley, a travelling salesman, is pulling on his boots. They are soaking wet."], ["Mr Hartley", "I went out the front door for a smoke at half past one. I couldn't sleep."], [N, "By the front step, his prints are crisp and sharp, and two cigarette ends lie in the snow."]] },
  { label: "k2", mood: "calm", hot: ["dry"], lines: [[N, "Tom, Mr Moss's son, is still in bed."], ["Tom", "Dad and I argued about my wages. I know how that looks. But I was asleep by eleven."], [N, "His boots stand under the bed, dry and dusty."]] },
  { label: "k3", mood: "tense", hot: ["melted snow"], lines: [[N, "Agnes, the maid, has the only other key to the office. She cleans it every morning."], ["Agnes", "Go out in that snow? I haven't set foot outside since supper."], [N, "Her boots stand by the kitchen stove, in a puddle of melted snow."]] },
  { label: "p1", mood: "wonder", hot: ["every clue"], lines: [[N, "Stop here. You have seen every clue."], [N, "Was it the salesman, the son, or the maid?"], [N, "Pause the video, and write your answer in the comments."]] },
  { label: "p2", mood: "tense", hot: [], lines: [[N, "", 4000]] },
  { label: "r1", mood: "calm", hot: ["before midnight"], lines: [[N, "Here is the answer."], [N, "Start with the footprints. They are half filled with snow, so they were made before midnight, while the snow was still falling."]] },
  { label: "r2", mood: "tense", hot: ["false trail"], lines: [[N, "But the money was locked away at one. Those prints were made an hour before there was anything to steal."], [N, "They are a false trail, laid to blame a stranger. The thief is inside the inn."]] },
  { label: "r3", mood: "calm", hot: ["crisp"], lines: [[N, "Mr Hartley did go out, at half past one. His prints by the front step are crisp, because by then the snow had stopped."], [N, "And Tom's boots are dry. He never went out at all."]] },
  { label: "r4", mood: "tense", hot: ["wet"], lines: [[N, "Agnes swears she never went outside. Then why are her boots wet?"], [N, "She laid the trail before midnight and walked back in her own steps. Later, she let herself into the office with her key."]] },
  { label: "r5", mood: "bright", hot: ["coal"], lines: [[N, "Under the coal in the kitchen scuttle, you find the cash box."]] },
  { label: "kết", mood: "bright", hot: [], lines: [[N, "Did you solve it? Tell us in the comments. Case closed."]] },
];
// Vietnamese subtitles, one entry per spoken line, written by quay.js into quan-tuyet-giay-en.vi.srt
const VI = {
  h1: ["Quán trọ Moss, nằm cao trên một vùng đồi hoang vắng. Tuyết rơi từ lúc chạng vạng.", "Đến nửa đêm, tuyết ngừng rơi."],
  h2: ["Lúc một giờ sáng, ông Moss đếm tiền thu cả tuần rồi khóa vào phòng làm việc.", "Bảy giờ sáng, hộp tiền biến mất, còn cửa sổ phòng làm việc thì mở toang."],
  h3: ["Bạn là thanh tra, bị tuyết vây ở đây cùng mọi người.", "Hãy xem kỹ. Mọi manh mối bạn cần đều sẽ hiện trên màn hình.", "Bạn có tìm ra kẻ trộm trước khi đường được dọn không?"],
  w1: ["Bên ngoài, một hàng dấu chân duy nhất chạy từ bìa rừng đến cửa sổ phòng làm việc.", "Các dấu chân mềm, tròn cạnh, bị tuyết lấp một nửa.", "Kẻ trộm từ trong rừng tới, thưa thanh tra. Chắc chắn là vậy!"],
  k1: ["Ông Hartley, một người bán hàng rong, đang xỏ giày. Giày ướt sũng.", "Tôi ra cửa trước hút thuốc lúc một giờ rưỡi. Tôi không ngủ được.", "Cạnh bậc cửa trước, dấu chân ông sắc nét, và hai mẩu thuốc lá nằm trên tuyết."],
  k2: ["Tom, con trai ông Moss, vẫn còn nằm trên giường.", "Bố tôi và tôi cãi nhau về tiền công. Tôi biết chuyện đó trông thế nào. Nhưng tôi ngủ từ mười một giờ.", "Đôi giày của cậu nằm dưới gầm giường, khô và bám bụi."],
  k3: ["Agnes, cô hầu gái, giữ chiếc chìa khóa còn lại của phòng làm việc. Sáng nào cô cũng dọn phòng đó.", "Ra ngoài giữa trời tuyết thế kia á? Từ bữa tối tôi chưa hề bước chân ra ngoài.", "Đôi giày của cô đặt cạnh bếp lò, giữa một vũng tuyết tan."],
  p1: ["Dừng ở đây. Bạn đã thấy mọi manh mối.", "Là người bán hàng, cậu con trai, hay cô hầu gái?", "Hãy dừng video và viết câu trả lời vào phần bình luận."],
  r1: ["Đây là lời giải.", "Bắt đầu từ dấu chân. Chúng bị tuyết lấp một nửa, nên chúng có từ trước nửa đêm, khi tuyết vẫn đang rơi."],
  r2: ["Nhưng tiền chỉ được khóa vào lúc một giờ. Những dấu chân đó có từ một tiếng trước khi có thứ gì để trộm.", "Đó là dấu vết giả, để đổ tội cho người lạ. Kẻ trộm ở ngay trong quán."],
  r3: ["Ông Hartley đúng là có ra ngoài, lúc một giờ rưỡi. Dấu chân ông ở bậc cửa sắc nét, vì lúc đó tuyết đã ngừng.", "Còn giày của Tom thì khô. Cậu ấy không hề ra ngoài."],
  r4: ["Agnes thề rằng cô chưa hề ra ngoài. Vậy sao giày cô lại ướt?", "Cô tạo dấu vết trước nửa đêm rồi đi lùi về theo chính dấu chân mình. Sau đó, cô dùng chìa khóa vào phòng làm việc."],
  r5: ["Dưới lớp than trong thùng than ở bếp, bạn tìm thấy hộp tiền."],
  "kết": ["Bạn có giải được không? Hãy kể cho chúng tôi trong phần bình luận. Vụ án khép lại."],
};
