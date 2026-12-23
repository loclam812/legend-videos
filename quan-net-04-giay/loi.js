// "Chuyện quán net chú Ba": "Chín giờ kém năm". Fourth stand-alone story of the series (2026-12-23), told by chú Ba,
// and the first built as a picture test: the first three episodes are one person sitting at a PC, and the user found
// the pictures of Truyện Giấy too still, too wordy and too few. Here the customer has several poses (generated from
// one reference image so his face holds), the camera cuts to faces, and a frame carries the subtitle and at most one
// label that says what neither the voice nor the picture does. Its hold of viewers is compared with quan-net-01 to 03.
// Every night at five to nine chú Ba switches off the PC of one boy only: Sang, in his tenth year at school, who tells
// the whole cafe that the owner is the hardest man in town. chú Ba told him why once and the boy said he could watch
// the clock himself. The night chú Ba is away at a wedding nobody switches it off; Sang reaches the landing at ten and
// the last ferry to his side of the river left at a quarter past nine: seven kilometres round by the bridge. The night
// after he gets up by himself before chú Ba has switched it off, and asks him to keep doing it. Meaning: the one who
// is hardest on you may be the only one watching the hour for you. Three reviewing agents and a fourth that tried to
// refute them read the script on 2026-12-23: the opening line was cut to the claim alone, the boy says the hour, and
// "Nhà nó bên kia sông" became its own sentence because the turn rests on it. The game is named once (Đột Kích, published in Vietnam by VTC
// in 2008 according to Wikipedia's table of regions; said, never shown). chú Ba reads with Thiền Tâm Đức, Sang with
// Quốc Tuấn. Fiction.
const TEMPO = 1; // VieNeu reads at its own pace, as the Vô Đối stories do
const MUSIC = "dance2"; // the pieces rotate: episode 2 dance3, 3 dance, 4 dance2
const SUBS = true;
const VIENEU = { "": "Thiền Tâm Đức", "Sang": "Quốc Tuấn" };
const N = (text) => [null, text];
const SHOTS = [
  { label: "mo", mood: "tense", hot: ["tắt máy"], hold: 0.3, lines: [N("Đêm nào tôi cũng tắt máy của đúng một thằng.")] },
  { label: "gian", mood: "tense", hot: ["ghét cháu"], hold: 0.3, lines: [["Sang", "Mới chín giờ kém năm mà! Chú ghét cháu thì chú nói!"]] },
  { label: "ke", mood: "calm", hot: ["khó nhất"], hold: 0.3, lines: [N("Thằng Sang, lớp mười, mê Đột Kích."), N("Nó kể với cả quán: tôi là ông chủ khó nhất thị trấn.")] },
  { label: "im", mood: "calm", hot: ["tự canh giờ"], hold: 0.3, lines: [N("Lý do thì tôi bảo nó rồi."), ["Sang", "Cháu tự canh giờ được!"]] },
  { label: "cuoi", mood: "tense", hot: ["không ai tắt"], hold: 0.6, lines: [N("Một đêm, tôi đi ăn cưới. Không ai tắt máy nó.")] },
  { label: "ben", mood: "sad", hot: ["chuyến đò cuối"], hold: 0.3, lines: [N("Mười giờ, nó mới ra tới bến."), N("Nhà nó bên kia sông. Chuyến đò cuối, chín giờ mười lăm.")] },
  { label: "vong", mood: "sad", hot: ["bảy cây số"], hold: 0.8, lines: [N("Lỡ đò thì đi vòng qua cầu. Bảy cây số.")] },
  { label: "sau", mood: "calm", hot: ["tự đứng dậy"], hold: 0.5, lines: [N("Đêm sau, tôi chưa tắt, nó đã tự đứng dậy."), ["Sang", "Mai... chú cứ tắt máy cháu nhé."]] },
  { label: "kết", mood: "calm", hot: ["cho chắc"], hold: 2.5, lines: [N("Tôi vẫn tắt. Cho chắc.")] },
];
