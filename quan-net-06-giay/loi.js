// "Chuyện quán net chú Ba": "Sổ nợ". Sixth stand-alone story of the series (2026-12-31), told by chú Ba. A boy who played on
// credit owes 126,000 dong and stays away for ten years out of fear; he comes back to pay and finds his page struck through:
// his mother paid 2,000 dong on her way home from the market for 63 mornings (63 x 2,000 = 126,000; 42 hours at 3,000) and
// asked chú Ba not to say so, or the boy would play again. Meaning: the debt is not at the cafe, it is at home. The cafe has
// closed by then (Vô Đối, episode 30), so he comes to chú Ba's house. Fiction.
const TEMPO = 1;
const MUSIC = "dance";
const SUBS = true;
const VIENEU = { "": "Thiền Tâm Đức", "Phát": "Quốc Tuấn", "Phát lớn": "Thanh Bình" };
// a light stop keeps "Về" from being read as "Vì", and "áy náy" clear
const READ = { "Về mà trả.": "Về, mà trả.", "Mười năm nay cháu cứ áy náy.": "Mười năm nay, cháu cứ áy náy.", "Thế... cháu trả ai bây giờ?": "Thế... cháu trả ai, bây giờ?" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["trốn mất mười năm"], hold: 0.3, lines: [N("Thằng Phát nợ tôi một trăm hai mươi sáu nghìn, rồi trốn mất mười năm.")] },
  { label: "ghi", mood: "bright", hot: ["ghi sổ"], hold: 0.2, lines: [["Phát", "Chú ghi sổ cho cháu nhé!"]] },
  { label: "ngay", mood: "bright", hot: ["kín một trang"], hold: 0.3, lines: [N("Ngày nào cũng câu đó. Ba nghìn một giờ, nợ kín một trang.")] },
  { label: "so", mood: "calm", hot: ["không dám"], hold: 0.3, lines: [N("Rồi nó sợ, không dám đi ngang quán nữa. Lớn lên, nó đi làm xa.")] },
  { label: "tim", mood: "calm", hot: ["tận nhà tôi"], hold: 0.3, lines: [N("Mười năm sau, quán đóng rồi, nó tìm tới tận nhà tôi.")] },
  { label: "tra", mood: "calm", hot: ["trả chú"], hold: 0.4, lines: [["Phát lớn", "Cháu trả chú. Mười năm nay cháu cứ áy náy."]] },
  { label: "gach", mood: "tense", hot: ["gạch hết"], hold: 0.8, lines: [N("Tôi mở cuốn sổ cũ. Trang của nó, gạch hết rồi.")] },
  { label: "ai", mood: "tense", hot: ["Ai trả"], hold: 0.4, lines: [["Phát lớn", "Ai trả thế chú?"]] },
  { label: "me", mood: "sad", hot: ["Mẹ cháu", "Sáu mươi ba"], hold: 0.7, lines: [N("Mẹ cháu. Sáng nào đi chợ về cũng ghé, mỗi lần hai nghìn."), N("Sáu mươi ba buổi sáng.")] },
  { label: "sao", mood: "sad", hot: [], hold: 0.2, lines: [["Phát lớn", "Sao chú không nói với cháu?"]] },
  { label: "dan", mood: "calm", hot: ["lại vào chơi"], hold: 1.8, lines: [N("Mẹ cháu dặn. Nói nó hết nợ, nó lại vào chơi.")] },
  { label: "gio", mood: "sad", hot: ["trả ai"], hold: 0.8, lines: [["Phát lớn", "Thế... cháu trả ai bây giờ?"]] },
  { label: "kết", mood: "sad", hot: ["Về mà trả"], hold: 3.6, lines: [N("Về mà trả.")] },
];
