// Vô Đối, episode 4 (Lv 20), "Cày thuê cho kẻ thù": Minh levels KingDance's account and sees Tuấn's side of the game:
// an inbox of insults and no friends. Dancing as KingDance, he wins the room, and HotGirl_9x, who mocked Vô Đối in the
// pilot, flirts with "KingDance". Next morning HotGirl's praise tells Tuấn someone else danced on his account, and he
// swears to sit by the hired player on Saturday. Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance";
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Chú Ba": "Thiền Tâm Đức" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["kẻ thù"], hold: 0.8, lines: [N("Thứ Năm, tôi đăng nhập vào nick của kẻ thù.")] },
  { label: "thu", mood: "sad", hot: ["tin chửi"], hold: 1.6, lines: [N("Hộp thư của nó toàn tin chửi.")] },
  { label: "ban", mood: "sad", hot: ["không một ai"], hold: 0.8, lines: [N("Danh sách bạn bè, không một ai.")] },
  { label: "nhay", mood: "battle", hot: ["KingDance"], hold: 8, lines: [N("Tối đó, KingDance nhảy hay nhất đời nó.")] },
  { label: "gai", mood: "bright", hot: ["HotGirl"], hold: 3, lines: [N("Và HotGirl, người từng cười tôi, nhắn cho KingDance.")] },
  { label: "tat", mood: "calm", hot: ["không trả lời"], hold: 0.8, lines: [N("Tôi tắt máy. Không trả lời.")] },
  { label: "sang", mood: "tense", hot: ["có chơi đâu"], hold: 1.2, lines: [N("Sáng hôm sau."), ["Tuấn", "HotGirl khen tối qua tao nhảy đỉnh nhất server. Tối qua tao có chơi đâu!"]] },
  { label: "kết", mood: "tense", hot: ["thứ Bảy"], hold: 3.2, lines: [["Tuấn", "Thứ Bảy này, tao ra quán net ngồi canh thằng cày thuê!"]] },
];
