// "Một ngày ở quán net năm 2008": the first wide long story of Truyện Giấy (script approved 2026-12-23), told by chú Ba.
// A boy sits all day in the corner of the cafe with a lunch box and never touches the keyboard. The man in factory
// clothes at PC 3 is his father, who lost his job a month ago and hides it at home; the boy found out that morning and
// will not hand over the lunch, because then his father would know that he knows. Under the lid chú Ba finds a note:
// the wife has known for a long time. Everyone in the family knows and each thinks they are the only one. Meaning: when
// something is hard to say, go home; they probably know already. Game names are said, never shown. Fiction.
const WIDE = true;
const TEMPO = 1;
const MUSIC = "song";
const SUBS = true;
const SFX = "swish";
const VIENEU = {"": "Thiền Tâm Đức", "Thằng bé": "Hải Đăng", "Anh Thành": "Xuân Vĩnh", "Người vợ": "Ngọc Huyền", "Người mẹ": "Đoan Trang", "Con trai": "Quốc Tuấn", "Học trò": "Adam bựa", "Thầy": "Phạm Tuyên", "Cô gái": "Trúc Ly", "Cậu máy tám": "Thanh Bình", "Khách": "Quốc Tuấn", "Cả quán": "Adam bựa"};
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo1", mood: "tense", hot: ["không chạm"], hold: 1.8, lines: [N("Hôm đó, có một thằng bé ngồi ở quán tôi từ sáng tới chiều."), N("Nó trả tiền máy, mà không chạm vào bàn phím lần nào."), N("Tôi mở quán net mười năm, chưa gặp đứa nào như thế.")] },
  { label: "sang1", mood: "bright", hot: [], hold: 0.5, lines: [N("Sáu giờ, tôi kéo cửa. Cuối tháng Bảy, năm 2008."), N("Hai mươi cái máy, màn hình to như cái tủ. Ba nghìn một giờ."), N("Bật xong máy cuối thì máy đầu mới lên hình.")] },
  { label: "sang2", mood: "bright", hot: ["đúng năm giờ"], hold: 1.2, lines: [N("Bảy giờ, anh Thành tới. Áo công nhân, máy số ba. Cả tháng nay, sáng nào cũng vậy."), N("Anh chơi cờ tướng, không nói chuyện với ai. Đúng năm giờ chiều thì đứng dậy, không sai một phút."), N("Tôi quý lắm. Khách nào cũng đều như thế thì tôi giàu.")] },
  { label: "be1", mood: "calm", hot: [], hold: 0.5, lines: [N("Tám giờ hơn, thằng bé bước vào. Chừng mười một tuổi, mồ hôi ướt lưng áo."), ["Thằng bé", "Chú cho cháu ngồi cái máy trong góc."], N("Chơi gì?")] },
  { label: "be2", mood: "calm", hot: ["ngồi thôi"], hold: 1.2, lines: [["Thằng bé", "Cháu... ngồi thôi."], N("Nó đưa tôi ba nghìn, toàn tiền lẻ. Rồi ngồi xuống máy hai mươi, ôm cái túi trên đùi."), N("Màn hình sáng. Nó không nhìn màn hình.")] },
  { label: "tron1", mood: "bright", hot: [], hold: 0.5, lines: [N("Chín giờ là giờ của bọn trốn học thêm. Bốn đứa, một ván Đế chế."), ["Học trò", "Đứa nào thọc nhà tao đấy? Bảo hoà mười phút cơ mà!"], N("Hồi đó không cần tai nghe để nói chuyện. Cứ gào lên là cả quán biết.")] },
  { label: "tron2", mood: "bright", hot: [], hold: 0.5, lines: [["Học trò", "Thầy! Thầy tới!"], N("Bốn đứa chui xuống gầm bàn, nhanh hơn cả lính trong game."), N("Thầy vào, nhìn bốn cái ghế trống, nhìn bốn đôi dép.")] },
  { label: "tron3", mood: "bright", hot: ["bốn đôi dép"], hold: 0.5, lines: [["Thầy", "Anh Ba, tính tiền bốn máy này giúp tôi. Rồi bảo bốn đôi dép kia, mai kiểm tra một tiết."]] },
  { label: "tron4", mood: "bright", hot: ["nhìn anh Thành"], hold: 1.2, lines: [N("Cả quán cười. Anh Thành cũng cười."), N("Chỉ thằng bé trong góc là không. Nó đang nhìn anh Thành cười.")] },
  { label: "chat1", mood: "bright", hot: [], hold: 0.5, lines: [N("Mười giờ. Máy tám và máy mười lăm, đều đang yêu nhau qua Yahoo."), N("Cậu máy tám gõ: anh đang ở Hà Nội. Cô máy mười lăm gõ: em đang ở Sài Gòn."), N("Rồi cậu ấy bấm nút rung. Ở đầu kia quán, máy mười lăm rung lên.")] },
  { label: "chat2", mood: "bright", hot: ["nói dối"], hold: 1.2, lines: [["Cậu máy tám", "Ơ... Hà Nội đây hả em?"], N("Hồi đó lên mạng, ai cũng nói dối mình đang ở đâu."), N("Mãi về sau tôi mới biết, hôm ấy trong quán còn một người nữa nói dối như vậy.")] },
  { label: "trua1", mood: "calm", hot: [], hold: 0.5, lines: [N("Mười hai giờ trưa, tới lượt các bà mẹ."), ["Người mẹ", "Thằng Cường đâu! Cơm dọn từ mười một giờ rồi!"], ["Con trai", "Mẹ ơi, một ván nữa thôi!"]] },
  { label: "trua2", mood: "calm", hot: ["Một ván nữa thôi"], hold: 0.5, lines: [N("\"Một ván nữa thôi.\" Câu nói dối phổ biến nhất năm 2008."), N("Bà kéo nó ra tới cửa, rồi quay lại trả tiền cho nó. Lần nào cũng thế."), ["Người mẹ", "Có đói không? Mẹ để phần cái đùi gà đấy."]] },
  { label: "trua3", mood: "calm", hot: [], hold: 0.5, lines: [N("Tôi mang cho thằng bé tô mì tôm. Ngồi từ sáng, nó chưa ăn gì."), ["Thằng bé", "Cháu cảm ơn chú. Cháu không đói."], N("Bụng nó kêu to hơn cả quạt trần.")] },
  { label: "trua4", mood: "calm", hot: ["không phải của cháu"], hold: 1.6, lines: [N("Cái túi trên đùi nó hở miệng. Bên trong là một hộp cơm."), N("Có cơm mà không ăn. Tôi hỏi thì nó khép miệng túi lại."), ["Thằng bé", "Cơm này không phải của cháu."]] },
  { label: "trua5", mood: "calm", hot: [], hold: 1.2, lines: [N("Giờ của nó hết từ lâu. Tôi không nhắc.")] },
  { label: "dien1", mood: "tense", hot: ["Mất điện"], hold: 0.5, lines: [N("Hai giờ chiều. Mất điện."), ["Cả quán", "Trời ơi! Chưa kịp lưu!"], N("Ai từng ngồi quán net đều nhớ tiếng kêu đó. Hai mươi người, một giọng.")] },
  { label: "dien2", mood: "tense", hot: [], hold: 0.5, lines: [N("Năm phút sau, không ai còn hy vọng. Đứa về nhà ngủ, đứa ra sông tắm.")] },
  { label: "dien3", mood: "tense", hot: ["hai người không về"], hold: 1.6, lines: [N("Nóng như cái lò. Ai cũng về."), N("Chỉ có hai người không về."), N("Anh Thành ngồi trước cái màn hình đen, hai tay để trên đùi.")] },
  { label: "dien4", mood: "tense", hot: ["Chưa tới giờ"], hold: 0.5, lines: [N("Anh không về nghỉ à? Có điện tôi giữ máy cho."), ["Anh Thành", "Thôi... tôi ngồi đây cũng được. Chưa tới giờ."], N("Chưa tới giờ gì, anh không nói.")] },
  { label: "dien5", mood: "tense", hot: [], hold: 1.2, lines: [N("Còn thằng bé thì kéo mũ xuống, gục mặt lên bàn như đang ngủ. Nhưng tôi thấy chân nó đang run.")] },
  { label: "diem1", mood: "wonder", hot: [], hold: 0.5, lines: [N("Bốn giờ, có điện lại. Một cô bé chạy vào, tay nắm chặt tờ giấy báo dự thi."), ["Cô gái", "Chú ơi, hôm nay có điểm đại học. Cháu không biết vào mạng."], N("Hồi đó cả thị trấn có mấy nhà nối mạng đâu. Điểm thi của ai, cũng là quán net biết trước.")] },
  { label: "diem2", mood: "wonder", hot: [], hold: 1.8, lines: [N("Tôi gõ số báo danh. Mạng quay. Cả quán bỏ game, đứng sau lưng cô bé.")] },
  { label: "diem3", mood: "wonder", hot: ["Hai mươi ba điểm rưỡi"], hold: 0.5, lines: [N("Hai mươi ba điểm rưỡi."), ["Cô gái", "Đỗ rồi... Chú cho cháu gọi nhờ điện thoại!"], ["Cô gái", "Bố ơi! Bố về nhà đi! Bố về đi, con đỗ rồi!"]] },
  { label: "diem4", mood: "wonder", hot: [], hold: 2.2, lines: [N("Cả quán vỗ tay. Tôi quay lại, thấy anh Thành đã buông chuột."), N("Anh nhìn cái điện thoại, lâu lắm.")] },
  { label: "tui1", mood: "sad", hot: [], hold: 0.5, lines: [N("Năm giờ đúng. Anh Thành đứng dậy, phủi áo, đạp xe về."), N("Thằng bé chờ xe đi khuất rồi mới ra quầy."), ["Thằng bé", "Chú ơi, cháu còn thiếu tiền máy."]] },
  { label: "tui2", mood: "sad", hot: [], hold: 1.2, lines: [N("Khỏi. Nhưng cháu nói chú nghe. Cả ngày nay cháu ngồi chờ ai?")] },
  { label: "tui3", mood: "sad", hot: ["bố cháu"], hold: 2.6, lines: [["Thằng bé", "Áo xanh, máy số ba. Là bố cháu."]] },
  { label: "tui4", mood: "sad", hot: ["nghỉ việc một tháng"], hold: 1.0, lines: [["Thằng bé", "Sáng nay bố đi làm quên hộp cơm. Cháu chạy ra xưởng đưa. Bác bảo vệ nói bố nghỉ việc một tháng rồi."], N("Một tháng. Áo công nhân. Bảy giờ tới, năm giờ về."), N("Vậy mà tôi cứ tưởng mình có một khách quen.")] },
  { label: "tui5", mood: "sad", hot: ["biết là cháu biết"], hold: 2.6, lines: [N("Sao cháu không đưa cơm cho bố?"), ["Thằng bé", "Đưa thì bố biết là cháu biết."]] },
  { label: "tui6", mood: "sad", hot: [], hold: 2.0, lines: [["Thằng bé", "Chú ăn giúp cháu nhé. Mang về, mẹ thấy bố không ăn thì mẹ buồn. Sáng nay mẹ dậy nấu sớm lắm."], ["Thằng bé", "Với lại... chú đừng nói gì với bố cháu. Ở đây bố còn cười. Ở nhà, lâu rồi bố không cười."]] },
  { label: "toi1", mood: "sad", hot: [], hold: 0.5, lines: [N("Tối là lúc quán đông nhất. Đột Kích một dãy, Võ Lâm một dãy, ba đứa đứng sau chỉ đạo một đứa ngồi."), ["Khách", "Chú Ba, cho cháu thêm một tiếng! Chú Ba, máy mười hai lag!"], N("Mọi hôm tôi thích tiếng ồn đó lắm. Hôm ấy, tôi chỉ nhìn cái máy số ba.")] },
  { label: "toi2", mood: "sad", hot: [], hold: 1.4, lines: [N("Một tháng, ngày mười tiếng. Tôi cộng thử, rồi thôi, không cộng nữa.")] },
  { label: "toi3", mood: "sad", hot: ["một tờ giấy"], hold: 1.6, lines: [N("Mười một giờ, tôi tắt máy cuối cùng, mở hộp cơm ra ăn. Cháu nó đã dặn thế."), N("Cơm, trứng rán, mấy quả cà. Dưới nắp hộp, có dán một tờ giấy.")] },
  { label: "toi4", mood: "sad", hot: ["biết lâu rồi"], hold: 3.0, lines: [N("Chữ của vợ anh Thành."), ["Người vợ", "Anh Thành. Em biết lâu rồi. Không có việc thì cũng phải ăn cơm. Mai anh về nhà ăn trưa với mẹ con em."]] },
  { label: "toi5", mood: "sad", hot: ["ai cũng biết"], hold: 2.0, lines: [N("Chồng giấu vợ. Con giấu bố. Vợ thì biết từ lâu."), N("Cả nhà ba người, ai cũng biết. Ai cũng tưởng chỉ có mình biết."), N("Và hôm nay, đúng hôm chị viết tờ giấy đó, thì anh quên hộp cơm.")] },
  { label: "mai1", mood: "sad", hot: ["không bật"], hold: 0.5, lines: [N("Bảy giờ sáng hôm sau, anh Thành tới."), ["Anh Thành", "Máy số ba nhé anh."], N("Hôm nay máy ba không bật.")] },
  { label: "mai2", mood: "sad", hot: [], hold: 1.6, lines: [N("Hộp cơm tôi rửa rồi. Tờ giấy tôi để trên nắp."), N("Anh đọc một lần. Rồi đọc lại. Rồi anh hỏi tôi một câu."), ["Anh Thành", "Ai mang nó tới đây?"]] },
  { label: "mai3", mood: "sad", hot: [], hold: 1.8, lines: [N("Tôi hứa với thằng bé là không nói. Nên tôi chỉ nhìn sang cái máy trong góc.")] },
  { label: "mai4", mood: "sad", hot: ["về trước năm giờ"], hold: 2.6, lines: [N("Anh cầm cái mũ lên. Đứng đó một lúc."), N("Rồi anh đạp xe về. Bảy giờ mười lăm. Lần đầu tiên, anh về trước năm giờ.")] },
  { label: "cuoi1", mood: "calm", hot: [], hold: 0.5, lines: [N("Cuối năm đó, hai bố con quay lại. Anh đã có việc mới, lái xe chở gạch."), N("Họ thuê hai máy cạnh nhau, đúng một tiếng."), ["Thằng bé", "Bố ơi, một ván nữa thôi!"]] },
  { label: "cuoi2", mood: "calm", hot: ["Mẹ chờ cơm"], hold: 1.6, lines: [["Anh Thành", "Không. Mẹ chờ cơm."]] },
  { label: "kết", mood: "calm", hot: ["về nhà đi"], hold: 4, lines: [N("Quán tôi giờ đóng lâu rồi. Mấy đứa ngày đó chui gầm bàn, chắc cũng làm bố cả."), N("Nếu hôm nay có chuyện gì khó nói, thì cứ về nhà đi. Chắc là ở nhà biết rồi đấy.")] },
];
