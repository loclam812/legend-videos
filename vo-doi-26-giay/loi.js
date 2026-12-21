// Vô Đối, episode 26 (Lv 70), "Cổng trường": pays off episode 25, and holds what was planned as episode 27, merged on
// 2026-12-21 because the 32 s cut moved the story by one beat for a day's wait. HotGirl waits at the school gate after
// class and asks Nguyễn Văn Tuấn, in front of the class that knows he is KingDance, whether he is Vô Đối. Taking the
// name would earn him respect, denying it means saying who Vô Đối is. Tuấn nearly nods, remembers Minh's words in the
// alley (episode 23) and says it is not him: Vô Đối is his friend and does not want anyone to know (what the class heard
// in episode 24). She asks who the friend is and glances at Minh for a second, as if she has seen him before: the boy at
// the next PC at chú Ba's (episode 16), set up for episode 27, "Ngồi cạnh".
// The first test of a premise line: the analytics of 2026-12-21 showed episode 9 losing about half its viewers between
// 3 and 6 s, 96% of them strangers from the Shorts feed, so the second line says who is who before the story goes on,
// and the premise stays on screen from frame 0. Otherwise the format of episodes 9 to 25: a spoken conflict at 0 s.
// HotGirl reads with the VieNeu voice Trúc Ly, the classmate with Phạm Tuyên. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance3"; // the pieces rotate: episode 24 dance, 25 dance2, 26 dance3
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "HotGirl": "Trúc Ly", "Bạn": "Phạm Tuyên" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["Vô Đối"], hold: 0.2, lines: [["HotGirl", "Anh Tuấn! Anh là Vô Đối phải không?"]] },
  { label: "ai", mood: "tense", hot: ["là tôi"], hold: 0.4, lines: [N("Cả server tưởng Tuấn là Vô Đối. Vô Đối thật là tôi, thằng Còi đứng ngay cạnh nó.")] },
  { label: "lop", mood: "tense", hot: ["KingDance"], hold: 0.4, lines: [["Bạn", "Tuấn là KingDance mà, nó thua chung kết!"], N("Cả lớp đứng lại xem.")] },
  { label: "chon", mood: "tense", hot: ["Vô Đối là ai"], hold: 0.5, lines: [N("Nhận, thì cả trường nể nó."), N("Chối, thì phải nói Vô Đối là ai.")] },
  { label: "nho", mood: "sad", hot: ["chứng tỏ"], hold: 0.5, lines: [N("Tuấn suýt gật đầu. Rồi nó nhớ lời tôi ở ngõ sau."), ["Minh", "Cứ là chính mình. Không cần chứng tỏ với ai."]] },
  { label: "tra", mood: "tense", hot: ["bạn anh"], hold: 0.6, lines: [["Tuấn", "Không phải anh. Vô Đối là bạn anh. Nó không muốn ai biết."]] },
  { label: "kết", mood: "tense", hot: ["gặp ở đâu"], hold: 3.5, lines: [["HotGirl", "Vậy... bạn anh là ai?"], N("Rồi cô ấy nhìn sang tôi. Như đã gặp ở đâu rồi.")] },
];
