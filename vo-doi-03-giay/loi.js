// Vô Đối, episode 3 (Lv 12), "5 nghìn": Tuấn "borrows" Minh's week of net money as a joke on the new nickname, Minh
// skips breakfast, and at the net cafe the owner, chú Ba, offers him free hours for levelling customers' accounts. A
// week later the best-paying client's slip names the account: KingDance. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance";
const SUBS = true;
// chú Ba's voice is a first guess for the user to judge
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Chú Ba": "Thiền Tâm Đức" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["5 nghìn"], hold: 0.6, lines: [["Tuấn", "Vô Đối ơi, cho tao mượn 5 nghìn nào!"], N("Đó là tiền net cả tuần của tôi.")] },
  { label: "doi", mood: "sad", hot: ["nhịn ăn sáng"], hold: 1.0, lines: [N("Tôi nhịn ăn sáng ba ngày.")] },
  { label: "quay", mood: "sad", hot: ["2 nghìn"], hold: 0.8, lines: [N("Đến quán net, tôi chỉ còn 2 nghìn.")] },
  { label: "chuba", mood: "tense", hot: ["chơi free"], hold: 0.6, lines: [["Chú Ba", "Mày là thằng nhảy hay nhất quán tao. Muốn chơi free không?"]] },
  { label: "deal", mood: "bright", hot: ["một giờ", "ra tiền"], hold: 0.8, lines: [["Chú Ba", "Cày thuê cho khách. Lên mỗi level, tao cho một giờ."], N("Lần đầu tiên, chơi game ra tiền.")] },
  { label: "cay", mood: "battle", hot: ["chín khách", "level 12"], hold: 6, lines: [N("Một tuần, tôi cày cho chín khách. Và tự lên level 12.")] },
  { label: "phieu", mood: "tense", hot: ["gấp đôi"], hold: 0.6, lines: [["Chú Ba", "Khách này trả gấp đôi. Thứ Bảy phải xong."]] },
  { label: "kết", mood: "tense", hot: ["KingDance"], hold: 3.5, lines: [N("Tên tài khoản: KingDance.")] },
];
