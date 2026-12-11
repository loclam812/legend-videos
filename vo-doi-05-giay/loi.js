// Vô Đối, episode 5 (Lv 30), "Thứ Bảy": Tuấn keeps his word and sits in chú Ba's net cafe all Saturday, looking for the
// best player in the room. The only free PC is next to his, so Minh dances as badly as he can on a client's account, and
// Tuấn laughs it off. Relieved, Minh logs into Vô Đối; KingDance, his in-game friend since episode 2, sees him come
// online and, from the next seat, challenges him to a solo. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance";
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "Chú Ba": "Thiền Tâm Đức" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Thứ Bảy"], hold: 0.6, lines: [N("Thứ Bảy, Tuấn ngồi ở quán net từ sáng.")] },
  { label: "canh", mood: "tense", hot: ["giỏi nhất quán"], hold: 0.8, lines: [N("Nó nhìn từng màn hình, tìm đứa nhảy giỏi nhất quán.")] },
  { label: "chuba", mood: "tense", hot: ["cày thuê"], hold: 0.4, lines: [["Chú Ba", "Khách của mày đấy. Nó đang tìm thằng cày thuê."]] },
  { label: "ngoi", mood: "tense", hot: ["ngay cạnh nó"], hold: 0.8, lines: [N("Máy trống duy nhất, ngay cạnh nó.")] },
  { label: "do", mood: "battle", hot: ["dở nhất"], hold: 6, lines: [N("Hôm đó, tôi cố tình nhảy dở nhất đời mình.")] },
  { label: "cuoi", mood: "bright", hot: ["như gà"], hold: 0.6, lines: [["Tuấn", "Thằng Còi nhảy như gà! Không phải nó."], N("Nó quay về máy mình.")] },
  { label: "vao", mood: "calm", hot: ["Vô Đối", "KingDance"], hold: 1.4, lines: [N("Tôi thở phào, rồi đăng nhập Vô Đối."), N("Trong danh sách bạn bè, KingDance cũng đang online.")] },
  { label: "kết", mood: "tense", hot: ["solo"], hold: 3.4, lines: [["Tuấn", "Ê, Vô Đối vừa online! Tao solo với nó ngay!"]] },
];
