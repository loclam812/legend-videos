// Vô Đối, episode 28 (Lv 75), "Mùa hè cuối": pays off the notice of episode 27. Minh asks chú Ba why the cafe is closing:
// every home is getting its own line. Twenty PCs, four of them lit. He remembers that chú Ba let him sit when Tuấn had
// taken his net money (episode 3, in sepia). HotGirl, who knows since episode 27, says the server would come if Vô Đối
// set a meeting here; Tuấn asks what happens if it gives him away. The turn: the name he once needed to be looked up to is
// now something to use for someone else, and he posts the invitation on the server channel. The hook: a hundred players
// want to come, there are twenty PCs, and Vô Đối has to sit at one of them unseen (the set-up for episode 29).
// It does not save the cafe: it is a farewell. Nobody tells chú Ba who Vô Đối is.
// Premise strip as in episodes 26 and 27. Chú Ba reads with the VieNeu voice Thiền Tâm Đức, HotGirl with Trúc Ly.
// Fiction, an original game world. Design and the episode plan: .superpowers/specs/2026-12-08-vo-doi-design.md
const TEMPO = 1; // VieNeu reads faster than edge-tts: its own pace, as the user heard it when choosing the voices
const MUSIC = "dance2"; // the pieces rotate: episode 26 dance3, 27 dance, 28 dance2
const SUBS = true;
const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa", "Minh": "Hải Đăng", "HotGirl": "Trúc Ly", "Chú Ba": "Thiền Tâm Đức" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["đóng quán", "có mạng"], hold: 0.4, lines: [["Minh", "Chú Ba, sao chú lại đóng quán?"], ["Chú Ba", "Nhà đứa nào cũng có mạng rồi. Còn ai ra đây nữa."]] },
  { label: "ai", mood: "sad", hot: ["Vô Đối"], hold: 0.4, lines: [N("Ở lớp, tôi là thằng Còi. Chỉ ở quán này, tôi mới là Vô Đối.")] },
  { label: "dem", mood: "sad", hot: ["bốn máy"], hold: 0.7, lines: [N("Hai mươi máy. Tối đó chỉ bốn máy sáng.")] },
  { label: "nho", mood: "sad", hot: ["chính chú"], hold: 0.5, lines: [N("Hồi tôi bị lấy hết tiền net, chính chú cho tôi ngồi."), ["Chú Ba", "Muốn chơi free không?"]] },
  { label: "nghi", mood: "tense", hot: ["biết tôi là ai", "cả server", "lộ nó"], hold: 0.5, lines: [N("Tuấn với HotGirl, giờ cả hai đều biết tôi là ai."), ["HotGirl", "Vô Đối mà hẹn ở đây, cả server sẽ tới."], ["Tuấn", "Rồi lộ nó thì sao?"]] },
  { label: "go", mood: "tense", hot: ["để làm gì"], hold: 3.6, lines: [N("Tôi từng cần cái tên đó để được nể. Giờ tôi biết nó dùng để làm gì.")] },
  { label: "kết", mood: "battle", hot: ["một trăm đứa"], hold: 3.5, lines: [N("Một phút sau, cả server đáp."), ["Tuấn", "Hai mươi máy, một trăm đứa đòi tới. Mày định ngồi chỗ nào?"]] },
];
