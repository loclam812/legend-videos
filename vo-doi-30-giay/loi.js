// Vô Đối, episode 30 (Lv 80), "Top 1": pays off episode 29 (KingDance asks for the last match of the cafe) and the cold
// open of episode 1 (Lv 80, TOP 1 SERVER, the same stage). Tuấn no longer looks at his hands, he listens to the music, as
// Minh taught him in episode 15; Minh still wins, by one arrow, without giving it away. The turn: the whole server is
// calling Vô Đối, and in the cafe Tuấn calls him by his own name for the first time in the series (until now "Còi" or
// "mày"), smiling, with the "gg" he once said through his teeth (episode 13). The meaning: he once wanted the whole server to know his name; three who do are enough. Then chú Ba pulls the
// shutter down on the four of them; outside, Tuấn makes them a promise, "gõ gg nha", which episode 31 keeps, and the narrator, thirty, did not know it was the last time (the set-up for episode
// 31, "Server trống"). Chú Ba comes in after the name is said and still does not know who Vô Đối is.
// Premise strip as in episodes 26 to 29. Chú Ba reads with the VieNeu voice Thiền Tâm Đức.
// Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance"; // the pieces rotate: episode 28 dance2, 29 dance3, 30 dance
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Chú Ba": "Thiền Tâm Đức" };
// VieNeu slurs "gg" into one syllable; "G G" is read as two. The user heard it swallowed, so the take of Tuấn's promise in
// xuat/giong-luu was also slowed by 8 %
const READ = { "gg": "G G" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["top 1"], hold: 0.3, lines: [["Tuấn", "Thắng tao là mày lên top 1 đó. Nhào vô!"]] },
  { label: "ai", mood: "tense", hot: ["bắt nạt tôi"], hold: 0.4, lines: [N("Thằng này từng bắt nạt tôi. Tối nay, nó đấu với tôi trận cuối ở quán chú Ba.")] },
  { label: "nhay", mood: "battle", hot: ["nghe nhạc"], hold: 3.5, lines: [N("Nó không nhìn tay nữa. Nó nghe nhạc.")] },
  { label: "thang", mood: "battle", hot: ["một mũi tên"], hold: 1.0, lines: [N("Tôi vẫn thắng. Hơn đúng một mũi tên.")] },
  { label: "dinh", mood: "bright", hot: ["Top 1"], hold: 1.6, lines: [N("Level 80. Top 1. Cả server gọi tên Vô Đối.")] },
  { label: "ten", mood: "calm", hot: ["Minh", "tên tôi"], hold: 1.0, lines: [["Tuấn", "gg, Minh."], N("Lần đầu tiên, nó gọi tên tôi.")] },
  { label: "nghia", mood: "calm", hot: ["ba đứa"], hold: 0.6, lines: [N("Tôi từng muốn cả server biết tên mình. Hóa ra, ba đứa là đủ.")] },
  { label: "kết", mood: "sad", hot: ["gõ gg", "lần cuối"], hold: 3.4, lines: [["Chú Ba", "Về thôi mấy đứa. Chú kéo cửa đây."], ["Tuấn", "Mai mốt nhớ nhau thì vô game, gõ gg nha!"], N("Tôi không biết, đó là lần cuối bốn đứa đứng cạnh nhau.")] },
];
