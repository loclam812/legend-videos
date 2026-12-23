// Vô Đối, episode 31 (Lv 80), "Server trống": the end of the series. It opens on the last picture of episode 30, the four at
// the shutter, and Tuấn's promise there, "gõ gg nha"; the friends vanish one by one as sixteen years go by (the user
// missed that step in the first cut, which began on the server's notice). Sixteen years after episode 30 the game closes,
// at midnight tonight, as the cafe did. Minh, now about thirty (the narrator since episode 1), finds the notebook with his
// nick on its cover in his half-packed room (episode 1; Tuấn threw it back to him in episode 2), his password on the last page,
// and logs in: his avatar still stands in the star outfit, one player online, three grey names on his friend list. With a
// minute left he types "gg", as they agreed, the two keys that gave him away in episodes 6 and 12 and that he chose in 27. The turn: the
// three names light up, because they kept the promise. Tuấn writes "gg, Minh" (he learned the name in
// episode 30) and that his mother is well (episodes 17 to 24). The four dance the last minute and the server goes dark.
// The meaning: what lasted was not being top 1 but the three who know. The last line is the one the outline of 2026-12-15
// promised. Only four players are on the server, so writing the name there gives nothing away.
// The premise strip is put in the past. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 29 dance3, 30 dance, 31 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa" };
// VieNeu slurs "gg" into one syllable; "G G" is read as two. The user heard it swallowed, so the take of Tuấn's promise in
// xuat/giong-luu was also slowed by 8 %
const READ = { "gg": "G G" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "calm", hot: ["gõ gg", "mười sáu năm"], hold: 0.6, lines: [["Tuấn", "Mai mốt nhớ nhau thì vô game, gõ gg nha!"], N("Rồi mười sáu năm, chưa lần nào đủ bốn đứa.")] },
  { label: "ai", mood: "tense", hot: ["đóng cửa"], hold: 0.4, lines: [N("Nửa đêm nay, game tụi tôi chơi hồi đó cũng đóng cửa.")] },
  { label: "vo", mood: "calm", hot: ["cuốn vở cũ"], hold: 0.4, lines: [N("Tôi lục lại cuốn vở cũ. Mật khẩu vẫn nằm ở trang cuối.")] },
  { label: "vao", mood: "sad", hot: ["chỉ còn mình tôi"], hold: 0.8, lines: [N("Tôi đăng nhập. Cả server chỉ còn mình tôi.")] },
  { label: "ban", mood: "sad", hot: ["ba cái tên"], hold: 0.6, lines: [N("Danh sách bạn bè có ba cái tên. Cả ba đều xám.")] },
  { label: "go", mood: "sad", hot: ["hai phím", "đã hẹn"], hold: 2.0, lines: [N("Còn một phút. Tôi gõ hai phím, như đã hẹn.")] },
  { label: "tra", mood: "bright", hot: ["sáng lên"], hold: 4.6, lines: [N("Rồi từng cái tên sáng lên.")] },
  { label: "nhay", mood: "battle", hot: ["bốn đứa"], hold: 4.0, lines: [N("Phút cuối cùng của server, bốn đứa nhảy.")] },
  { label: "kết", mood: "calm", hot: ["ba đứa biết"], hold: 4.0, lines: [N("Đến giờ, cả server vẫn không biết Vô Đối là ai."), N("Chỉ có ba đứa biết.")] },
];
