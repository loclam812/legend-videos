// "The Last Light at Gannet Rock": a fictional whodunit, wide long-form, read by Kokoro with one voice per speaker. The first
// case of Inspector Ada Vance, the recurring detective (premise in kenh/dang/trinh-tham-2.md).
// Fair play: every clue the answer uses is said and shown before the pause shot p1. The solution rests on three of them:
// Dr Fenn's log puts the light going out at 8:40, so the broken watch at 9:14 was set; at 8:40 Tom alone has no one to vouch for
// him; and the "bolted" door rests on Tom's word, since the bolt plate's screw holes are clean and the wood is not torn.
// Eliza's inheritance, Rees's debt to the keeper and Dr Fenn's quarrel over the light are the red herrings.
const LANG = "en";
const WIDE = true;
const TEMPO = 1;
const SUBS = true;
const SFX = "swish";
const MUSIC = "night";
const VOICE = "bm_george";
const CAST = { "Inspector Vance": "bf_emma", Tom: "am_fenrir", Eliza: "af_heart", Rees: "bm_lewis", "Dr Fenn": "bm_daniel" };
const N = null;
const SHOTS = [
  { label: "h1", mood: "tense", hot: ["bolted from the inside"], lines: [[N, "Gannet Rock. A lighthouse on a bare island, cut off by a winter storm."], [N, "The keeper, Silas Hart, lies dead at the top of the tower. The only door was bolted from the inside."]] },
  { label: "h2", mood: "tense", hot: ["9:14"], lines: [[N, "His pocket watch lies smashed beside him. It stopped at 9:14."], [N, "And at 9:14, all four people on the island were together in the boathouse."]] },
  { label: "h3", mood: "wonder", hot: ["every clue"], lines: [["Inspector Vance", "My name is Ada Vance. I came out on the supply boat, and the storm has trapped me here with a killer."], [N, "Watch closely. Every clue you need will be on the screen."], [N, "Can you name the killer before the storm breaks?"]] },
  { label: "w1", mood: "calm", hot: ["alone"], lines: [[N, "Tom Pryce, the assistant keeper, found the body."], ["Tom", "The light went dark, so I ran up the stairs ahead of the others. The door was bolted. I had to break it down."], [N, "The others came up a minute later. By then, the door stood open."]] },
  { label: "w2", mood: "tense", hot: ["clean"], lines: [[N, "The iron bolt and its plate lie on the floor."], [N, "But the wood around the frame is not torn, and the screw holes are clean and smooth."]] },
  { label: "k1", mood: "calm", hot: ["inherits"], lines: [[N, "Eliza Hart, the keeper's niece, inherits the lighthouse cottage and his savings."], ["Eliza", "I was in the cottage from eight with Mr Rees, going over the supply lists. We went to the boathouse together at nine."]] },
  { label: "k2", mood: "calm", hot: ["owed"], lines: [[N, "Rees, the boatman, owed the keeper forty pounds."], ["Rees", "Aye, I owed him. That's no reason to kill a man. Miss Hart and I were together all evening."]] },
  { label: "k3", mood: "tense", hot: ["8:40"], lines: [[N, "Dr Fenn, a birdwatcher, had quarrelled with the keeper. The beam was scaring his seabirds."], ["Dr Fenn", "I was alone in my hide on the cliff. I write down everything I see, every few minutes."], [N, "His log is soaked, but one line is clear. 8:40: light stopped turning. Tower dark."]] },
  { label: "k4", mood: "calm", hot: ["8:50"], lines: [["Tom", "I was mending nets in the shed until ten to nine. Then I joined the others in the boathouse."], [N, "The others agree. Tom walked in at about 8:50."]] },
  { label: "p1", mood: "wonder", hot: ["every clue"], lines: [[N, "Stop here. You have seen every clue."], [N, "Was it the niece, the boatman, the birdwatcher, or the assistant keeper?"], [N, "Pause the video, and write your answer in the comments."]] },
  { label: "p2", mood: "tense", hot: [], lines: [[N, "", 4000]] },
  { label: "r1", mood: "calm", hot: ["8:40"], lines: [["Inspector Vance", "Start with the time. Dr Fenn saw the tower go dark at 8:40."], ["Inspector Vance", "So the keeper died at 8:40, not at 9:14. Someone set the watch forward and smashed it, to give everyone an alibi."]] },
  { label: "r2", mood: "tense", hot: ["no one"], lines: [["Inspector Vance", "At 8:40, Eliza and Rees were together in the cottage. Dr Fenn and Tom were each alone."], ["Inspector Vance", "But the killer smashed that watch to hide the true time. Dr Fenn wrote the true time down. The killer would never do that."], ["Inspector Vance", "That leaves Tom, alone in the net shed until 8:50."]] },
  { label: "r3", mood: "tense", hot: ["never bolted"], lines: [["Inspector Vance", "Now the door. Nobody but Tom saw it bolted. And a door that is broken down tears the wood."], ["Inspector Vance", "This plate was unscrewed beforehand. The door was never bolted. Tom only had to push it open and drop the plate."]] },
  { label: "r4", mood: "bright", hot: ["Tom Pryce"], lines: [["Inspector Vance", "The killer is Tom Pryce."], [N, "In the net shed, under a coil of rope, lie four brass screws and a screwdriver."]] },
  { label: "kết", mood: "bright", hot: [], lines: [[N, "Did you solve it? Tell us in the comments. Case closed."]] },
];
// Vietnamese subtitles, one entry per spoken line, written by quay.js into hai-dang-giay-en.vi.srt
const VI = {
  h1: ["Gannet Rock. Một ngọn hải đăng trên hòn đảo trơ trọi, bị cơn bão mùa đông cô lập.", "Người gác đèn, Silas Hart, nằm chết trên đỉnh tháp. Cánh cửa duy nhất được cài then từ bên trong."],
  h2: ["Chiếc đồng hồ bỏ túi của ông nằm vỡ bên cạnh. Nó dừng lúc 9 giờ 14.", "Và lúc 9 giờ 14, cả bốn người trên đảo đang ở cùng nhau trong nhà thuyền."],
  h3: ["Tôi là Ada Vance. Tôi ra đảo trên chuyến thuyền tiếp tế, và cơn bão đã giữ tôi lại đây cùng một kẻ giết người.", "Hãy xem kỹ. Mọi manh mối bạn cần đều sẽ hiện trên màn hình.", "Bạn có tìm ra hung thủ trước khi bão tan không?"],
  w1: ["Tom Pryce, phụ tá gác đèn, là người phát hiện thi thể.", "Đèn tắt, nên tôi chạy lên cầu thang trước mọi người. Cửa cài then. Tôi phải phá cửa.", "Những người khác lên sau một phút. Lúc đó cửa đã mở."],
  w2: ["Chốt sắt và tấm đế của nó nằm trên sàn.", "Nhưng gỗ quanh khung cửa không hề bị toác, và các lỗ vít sạch và nhẵn."],
  k1: ["Eliza Hart, cháu gái người gác đèn, được thừa kế căn nhà và tiền tiết kiệm của ông.", "Tôi ở trong nhà từ tám giờ cùng ông Rees, xem lại danh sách hàng tiếp tế. Chín giờ chúng tôi cùng đến nhà thuyền."],
  k2: ["Rees, người chèo thuyền, nợ người gác đèn bốn mươi bảng.", "Phải, tôi nợ ông ấy. Nhưng chẳng ai giết người vì chuyện đó. Cô Hart và tôi ở cùng nhau cả buổi tối."],
  k3: ["Tiến sĩ Fenn, một người quan sát chim, từng cãi nhau với người gác đèn. Ánh đèn làm chim biển của ông sợ.", "Tôi ở một mình trong lều quan sát trên vách đá. Cứ vài phút tôi lại ghi lại mọi thứ mình thấy.", "Cuốn sổ ướt sũng, nhưng một dòng vẫn đọc được. 8 giờ 40: đèn ngừng quay. Tháp tối."],
  k4: ["Tôi vá lưới trong kho đến chín giờ kém mười. Rồi tôi đến nhà thuyền với mọi người.", "Mọi người xác nhận. Tom bước vào khoảng 8 giờ 50."],
  p1: ["Dừng ở đây. Bạn đã thấy mọi manh mối.", "Là cô cháu gái, người chèo thuyền, người quan sát chim, hay phụ tá gác đèn?", "Hãy dừng video và viết câu trả lời vào phần bình luận."],
  r1: ["Bắt đầu từ thời gian. Tiến sĩ Fenn thấy tháp tắt đèn lúc 8 giờ 40.", "Vậy người gác đèn chết lúc 8 giờ 40, không phải 9 giờ 14. Có kẻ đã vặn đồng hồ nhanh lên rồi đập vỡ, để mọi người đều có bằng chứng ngoại phạm."],
  r2: ["Lúc 8 giờ 40, Eliza và Rees ở cùng nhau trong nhà. Tiến sĩ Fenn và Tom thì mỗi người ở một mình.", "Nhưng hung thủ đập vỡ đồng hồ để giấu giờ thật. Tiến sĩ Fenn lại ghi giờ thật vào sổ. Hung thủ sẽ không bao giờ làm thế.", "Chỉ còn lại Tom, một mình trong kho lưới cho đến 8 giờ 50."],
  r3: ["Giờ đến cánh cửa. Ngoài Tom, không ai thấy nó cài then. Và phá một cánh cửa thì gỗ phải toác.", "Tấm đế này đã bị tháo vít từ trước. Cửa chưa bao giờ cài then. Tom chỉ cần đẩy cửa và thả tấm đế xuống."],
  r4: ["Hung thủ là Tom Pryce.", "Trong kho lưới, dưới một cuộn dây thừng, có bốn con vít đồng và một chiếc tua vít."],
  "kết": ["Bạn có giải được không? Hãy kể cho chúng tôi trong phần bình luận. Vụ án khép lại."],
};
