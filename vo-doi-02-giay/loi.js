// Vô Đối, episode 2 (Lv 5), "Lộ diện?": pays off episode 1's notebook. Cornered, Minh tells the truth, and the class
// laughs it off, because nobody believes it of thằng Còi; that night KingDance befriends Vô Đối in game and asks which
// school he goes to. Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
// The narrator is Minh at about 30; Minh at 14 has no voice of his own yet and reads with the narrator's until one is chosen.
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance";
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["cái gì đây"], hold: 0.3, lines: [["Tuấn", "Ê Còi, cái gì đây?"], N("Tôi có ba giây để nghĩ ra một lời nói dối.")] },
  { label: "nghi", mood: "tense", hot: ["nói thật"], hold: 0.6, lines: [N("Và tôi đã nói thật.")] },
  { label: "that", mood: "tense", hot: ["Vô Đối"], hold: 1.4, lines: [["Minh", "Ừ. Tao là Vô Đối."]] },
  { label: "cuoi", mood: "bright", hot: ["Bill Gates"], hold: 1.6, lines: [["Tuấn", "Mày mà Vô Đối thì tao là Bill Gates!"]] },
  { label: "giau", mood: "calm", hot: ["sự thật", "thằng Còi"], hold: 0.6, lines: [N("Hóa ra chỗ giấu tốt nhất là sự thật."), N("Vì chẳng ai tin thằng Còi.")] },
  { label: "len", mood: "battle", hot: ["level 5"], hold: 4, lines: [N("Tối đó, tôi lên level 5.")] },
  { label: "kết", mood: "tense", hot: ["kết bạn"], hold: 3, lines: [N("Rồi KingDance gửi lời mời kết bạn.")] },
];
