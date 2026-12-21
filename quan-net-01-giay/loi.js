// "Chuyện quán net chú Ba": "Ba chữ". A pilot (2026-12-21) for a series of stand-alone stories about the other
// customers of chú Ba's net cafe in Vô Đối, told by chú Ba himself, to run beside Vô Đối on Truyện Giấy beside a second
// pilot, "Đồ vật tuổi thơ" (do-vat-01-giay). For three years a man in his fifties has paid for an hour at PC 1 every
// night, typed three words to his son working in Korea with one finger, and deleted them: the boy is busy, and he types
// so slowly the boy would have to wait. What he does not know: in Korea, at one in the morning, every time he types the
// son's screen shows "Bố đang nhập...", then nothing. Tonight he sends them; the son writes that he has watched his
// father type for three years and stayed up every night waiting. Its meaning, as told to the user on 2026-12-22: parents
// who love without saying so for fear of being a bother, children who wait for the same words; say it, do not wait.
// Rewritten on 2026-12-22 with that turn after the user found the first cut (the son simply replies) flat. Both chat
// windows are drawn by code. chú Ba reads with the VieNeu voice Thiền Tâm Đức (his voice in Vô Đối), the man with Xuân
// Vĩnh, the son with Thanh Bình. Fiction.
const TEMPO = 1; // VieNeu reads at its own pace, as the Vô Đối stories do
const MUSIC = "dance2"; // its real-life moods drop to a lo-fi groove
const SUBS = true;
const VIENEU = { "": "Thiền Tâm Đức", "Ông": "Xuân Vĩnh", "Con": "Thanh Bình" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["ba chữ"], hold: 0.3, lines: [N("Ba năm, đêm nào ông ấy cũng gõ ba chữ, rồi xoá.")] },
  { label: "dem", mood: "calm", hot: ["một ngón"], hold: 0.6, lines: [N("Mười một giờ. Máy số một. Gõ bằng một ngón tay.")] },
  { label: "xoa", mood: "sad", hot: ["năm phút"], hold: 0.4, lines: [N("Gõ xong, ông xoá. Trả tiền một tiếng, ngồi đúng năm phút rồi về.")] },
  { label: "hoi", mood: "sad", hot: ["sợ nó phải chờ"], hold: 0.5, lines: [N("Tôi hỏi. Con trai ông đi làm bên Hàn."), ["Ông", "Nó bận. Tôi gõ chậm, sợ nó phải chờ."]] },
  { label: "biet", mood: "tense", hot: ["một điều"], hold: 0.8, lines: [N("Ông không biết một điều.")] },
  { label: "han", mood: "sad", hot: ["đang nhập"], hold: 0.6, lines: [N("Bên Hàn, một giờ sáng. Mỗi lần ông gõ, màn hình con ông hiện một dòng: bố đang nhập."), N("Rồi tắt.")] },
  { label: "gui", mood: "calm", hot: ["bấm gửi"], hold: 0.8, lines: [N("Đêm nay, ông bấm gửi.")] },
  { label: "kết", mood: "sad", hot: ["thức chờ"], hold: 3.5, lines: [N("Máy số một kêu."), ["Con", "Con thấy bố gõ ba năm rồi. Đêm nào con cũng thức chờ."], N("Ông ngồi đó đến sáng.")] },
];
