// "The Bride Who Never Came Out": a fictional whodunit, wide long-form, read by Kokoro with one voice per speaker. The second
// case of Inspector Ada Vance (premise in kenh/dang/trinh-tham-2.md). The twist: no one was harmed.
// Fair play: every clue the answer uses is said and shown before the pause shot p1. The solution rests on four of them:
// the veiled woman holds the bouquet in her left hand, Lily writes with her right and Clara with her left; nobody saw Clara
// go in, only heard Hobbs say so; the dress and veil lie folded in the window seat and the painted-shut window rules out any
// other way out; and all morning only Clara was with the bride, whose travelling case and coat are gone.
// Julian's debts and Uncle Gerald's control of the money are the red herrings.
const LANG = "en";
const WIDE = true;
const TEMPO = 1;
const SUBS = true;
const SFX = "swish";
const MUSIC = "night";
const VOICE = "bm_george";
const CAST = { "Inspector Vance": "bf_emma", Hobbs: "bm_lewis", Julian: "am_fenrir", "Uncle Gerald": "bm_daniel", Clara: "af_heart" };
const N = null;
const SHOTS = [
  { label: "h1", mood: "tense", hot: ["the only door"], lines: [[N, "An hour before her wedding, Lily Ashcombe walked into the library in her veil. Six guests were watching the only door."], [N, "Ten minutes later, her bridesmaid came out alone. The bride was gone."]] },
  { label: "h2", mood: "tense", hot: ["from the inside"], lines: [[N, "The library window was latched from the inside. There was no other way out."], [N, "No struggle. No note. No bride."]] },
  { label: "h3", mood: "wonder", hot: ["every clue"], lines: [["Inspector Vance", "I came as a guest. My name is Ada Vance, and I'm afraid I'm also with the police."], [N, "Watch closely. Every clue you need will be on the screen."], [N, "Can you work out what happened to the bride?"]] },
  { label: "w1", mood: "calm", hot: ["left hand"], lines: [[N, "At two o'clock, the photographer caught the bride at the library door. Veil down, bouquet in her left hand."], [N, "Hobbs, the butler, closed the door behind her and stood beside it."]] },
  { label: "w2", mood: "tense", hot: ["somebody else"], lines: [["Hobbs", "At ten past two, I told the guests that Miss Clara had gone in to fetch the bride."], [N, "Every guest remembers Hobbs saying it. But ask who saw Clara go in, and each one says somebody else did."]] },
  { label: "w3", mood: "tense", hot: ["painted shut"], lines: [[N, "Inside, in the window seat, lie the wedding dress and the veil, neatly folded."], [N, "And the window latch is painted shut. No one has opened it in years."]] },
  { label: "k1", mood: "calm", hot: ["owes money"], lines: [[N, "Julian, the groom, was in the garden. A letter in his coat shows he owes money all over London."], ["Julian", "I love her. And yes, I need her money. Both things are true."]] },
  { label: "k2", mood: "calm", hot: ["right hand"], lines: [[N, "Uncle Gerald controls Lily's fortune until the day she marries."], ["Uncle Gerald", "Lily has written to me every week since she was six, in that careful right hand. She would never run off without a word."]] },
  { label: "k3", mood: "tense", hot: ["left hand"], lines: [[N, "Clara, the bridesmaid, is Lily's oldest friend. All morning, she alone was with the bride upstairs."], ["Clara", "I went in, and the room was empty. That's all I know."], [N, "She signs her statement for Inspector Vance, holding the pen in her left hand."]] },
  { label: "k4", mood: "calm", hot: ["gone"], lines: [[N, "Upstairs, in the bride's room, the maid finds the wardrobe open."], [N, "Lily's travelling case and her coat are gone."]] },
  { label: "p1", mood: "wonder", hot: ["every clue"], lines: [[N, "Stop here. You have seen every clue."], [N, "What happened to the bride? And who helped her?"], [N, "Pause the video, and write your answer in the comments."]] },
  { label: "p2", mood: "tense", hot: [], lines: [[N, "", 4000]] },
  { label: "r1", mood: "calm", hot: ["never Lily"], lines: [["Inspector Vance", "Start with the photograph. The bride holds her bouquet in her left hand. Lily is right-handed. Clara is left-handed."], ["Inspector Vance", "The woman in the veil was never Lily. It was Clara, in the wedding dress, over her own."]] },
  { label: "r2", mood: "tense", hot: ["never had"], lines: [["Inspector Vance", "Inside, she slipped off the dress and the veil, and left them in the window seat."], ["Inspector Vance", "Then Hobbs announced that Clara had gone in. She never had. She was already inside."]] },
  { label: "r3", mood: "tense", hot: ["as herself"], lines: [["Inspector Vance", "So nobody vanished from that room. Clara walked in as the bride, and walked out as herself."], ["Inspector Vance", "And Lily? Only Clara was with her all morning. She left by the garden long before two, with her case and her coat."]] },
  { label: "r4", mood: "bright", hot: ["no crime"], lines: [["Inspector Vance", "Julian needed her money. Her uncle needed her unmarried. Lily needed to get away, and Clara and Hobbs helped her."], [N, "Clara hands over a note, in Lily's careful right hand. Don't look for me. I'm happy."], ["Inspector Vance", "No one was harmed. There is no crime here."]] },
  { label: "kết", mood: "bright", hot: [], lines: [[N, "Did you solve it? Tell us in the comments. Case closed."]] },
];
// Vietnamese subtitles, one entry per spoken line, written by quay.js into co-dau-giay-en.vi.srt
const VI = {
  h1: ["Một giờ trước đám cưới, Lily Ashcombe bước vào thư viện với tấm mạng che mặt. Sáu vị khách đang nhìn cánh cửa duy nhất.", "Mười phút sau, cô phù dâu bước ra một mình. Cô dâu đã biến mất."],
  h2: ["Cửa sổ thư viện được cài chốt từ bên trong. Không còn lối ra nào khác.", "Không giằng co. Không thư từ. Không cô dâu."],
  h3: ["Tôi đến đây với tư cách khách mời. Tôi là Ada Vance, và e rằng tôi cũng là cảnh sát.", "Hãy xem kỹ. Mọi manh mối bạn cần đều sẽ hiện trên màn hình.", "Bạn có tìm ra chuyện gì đã xảy ra với cô dâu không?"],
  w1: ["Lúc hai giờ, thợ ảnh chụp được cô dâu ở cửa thư viện. Mạng che kín mặt, bó hoa cầm ở tay trái.", "Hobbs, người quản gia, đóng cửa sau lưng cô và đứng cạnh đó."],
  w2: ["Lúc hai giờ mười, tôi báo với khách rằng cô Clara đã vào gọi cô dâu.", "Vị khách nào cũng nhớ Hobbs nói câu đó. Nhưng hỏi ai đã thấy Clara bước vào, thì ai cũng bảo là người khác thấy."],
  w3: ["Bên trong, trên ghế cạnh cửa sổ, là chiếc váy cưới và tấm mạng, gấp gọn gàng.", "Và chốt cửa sổ đã bị sơn dính chặt. Nhiều năm rồi không ai mở nó."],
  k1: ["Julian, chú rể, ở ngoài vườn. Một lá thư trong túi áo cho thấy anh nợ tiền khắp London.", "Tôi yêu cô ấy. Và đúng, tôi cần tiền của cô ấy. Cả hai đều là thật."],
  k2: ["Chú Gerald nắm giữ gia tài của Lily cho đến ngày cô kết hôn.", "Từ năm sáu tuổi, tuần nào Lily cũng viết thư cho tôi, bằng nét chữ tay phải cẩn thận ấy. Nó sẽ không bao giờ bỏ đi mà không nói một lời."],
  k3: ["Clara, cô phù dâu, là bạn lâu năm nhất của Lily. Cả buổi sáng, chỉ một mình cô ở cùng cô dâu trên lầu.", "Tôi bước vào, và căn phòng trống không. Tôi chỉ biết có vậy.", "Cô ký vào lời khai cho thanh tra Vance, cầm bút bằng tay trái."],
  k4: ["Trên lầu, trong phòng cô dâu, cô hầu gái thấy tủ quần áo mở toang.", "Va li đi đường và chiếc áo khoác của Lily đã biến mất."],
  p1: ["Dừng ở đây. Bạn đã thấy mọi manh mối.", "Chuyện gì đã xảy ra với cô dâu? Và ai đã giúp cô?", "Hãy dừng video và viết câu trả lời vào phần bình luận."],
  r1: ["Bắt đầu từ tấm ảnh. Cô dâu cầm bó hoa bằng tay trái. Lily thuận tay phải. Clara thuận tay trái.", "Người phụ nữ đeo mạng chưa bao giờ là Lily. Đó là Clara, mặc váy cưới chồng lên váy của mình."],
  r2: ["Vào trong, cô cởi váy cưới và tấm mạng, để lại trên ghế cạnh cửa sổ.", "Rồi Hobbs thông báo Clara đã vào. Cô chưa hề vào. Cô đã ở sẵn bên trong."],
  r3: ["Vậy không ai biến mất khỏi căn phòng đó. Clara bước vào trong vai cô dâu, và bước ra là chính mình.", "Còn Lily? Cả buổi sáng chỉ có Clara ở cùng cô. Cô đã rời đi qua khu vườn từ lâu trước hai giờ, mang theo va li và áo khoác."],
  r4: ["Julian cần tiền của cô. Ông chú cần cô đừng kết hôn. Còn Lily cần thoát đi, và Clara cùng Hobbs đã giúp cô.", "Clara đưa ra một mảnh giấy, viết bằng nét chữ tay phải cẩn thận của Lily. Đừng tìm em. Em đang hạnh phúc.", "Không ai bị hại. Ở đây không có tội ác nào."],
  "kết": ["Bạn có giải được không? Hãy kể cho chúng tôi trong phần bình luận. Vụ án khép lại."],
};
