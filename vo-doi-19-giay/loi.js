// Vô Đối, episode 19 (Lv 62), "Bán kết": pays off episode 18. The semi-finals are played at once on two PCs side by side at
// chú Ba's: KingDance against Sói_Ca, Vô Đối against Mèo_Mun. Tuấn loses his first round and Minh tells him what he taught
// him in episode 15: do not watch your hands, listen to the music. HotGirl cheers Vô Đối in the room chat from wherever
// she is, as she promised in episodes 16 and 17. Minh wins in two rounds; in the third round KingDance dances to the music
// for the first time and wins 2-1. Tuấn, who knows since episode 18 that Minh has seen the bills, tells him not to let him
// win the final: he does not want pity. Minh has already thought of it (the set-up for episodes 20 and 21). Same format
// as episodes 9 to 18: a spoken conflict at 0 s. The opening was recut on 2026-12-24: the stake is said first and the
// picture is the game, because episodes 19, 20 and 21 all opened on the same shot of the two PCs. Fiction, an original game world.
// Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 17 dance3, 18 dance, 19 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["bị loại"], hold: 0.3, lines: [["Tuấn", "Thua hiệp nữa là tao bị loại!"], ["Minh", "Còn hai hiệp."], ["Minh", "Đừng nhìn tay. Nghe nhạc."]] },
  { label: "ban", mood: "bright", hot: ["cùng lúc"], hold: 1.5, lines: [N("Bán kết. Hai trận cùng lúc, trên hai máy cạnh nhau.")] },
  { label: "toi", mood: "bright", hot: ["hai hiệp"], hold: 1.2, lines: [N("Trận của tôi xong sau hai hiệp.")] },
  { label: "nghe", mood: "bright", hot: ["theo nhạc"], hold: 4.0, lines: [N("Hiệp ba. Lần đầu tiên, nó nhảy theo nhạc.")] },
  { label: "kết", mood: "tense", hot: ["chuyện đó"], hold: 3.5, lines: [["Tuấn", "Chung kết, mày không được nhường. Tao không cần mày thương."], N("Nó không biết, tôi đã nghĩ đến chuyện đó.")] },
];
