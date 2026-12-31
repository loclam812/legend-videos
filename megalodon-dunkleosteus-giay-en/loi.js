// The Megalodon against Dunkleosteus short (2026-12-29), hook format with captions and scene swishes, in the shape of
// megalodon-mosasaurus-giay-en.
// - Megalodon "past fifteen meters" (megalodon-dai-giay-en/loi.js); the first one 28 to 20 million years ago
//   (megalodon-mosasaurus-giay-en/loi.js).
// - Dunkleosteus: Engelman 2023, Diversity (abstract through search on 2026-12-29): lengths of 5 to 10 m were commonly cited without
//   rigorous analysis; typical adults 3.4 m, the largest known about 4.1 m. No true teeth but bony cutting blades, and an age
//   of about 360 million years (dunkleosteus-giay-en/loi.js). The gap is about 330 million years: "more than three hundred".
// Rewritten on 2026-12-31 before release: the retention curves of the first two shorts of this shape fell where the size question was
// already answered and at the five-second invitation to the long video, so a second question is asked at 0 s and answered last,
// the sentences are shorter and the invitation is gone (the related-video link stays).
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "earth";
const SUBS = true;
const SFX = "swish";
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "battle", ["Megalodon", "Dunkleosteus", "ever meet"], "Megalodon or Dunkleosteus: which was bigger, and did they ever meet?"),
  S("1", "tense", ["past fifteen meters", "about four"], "Megalodon, easily: past fifteen meters.", "Dunkleosteus was often said to reach ten. A 2023 study says the biggest were only about four."),
  S("2", "battle", ["rows of teeth", "blades of bone"], "But look at the bite. Megalodon had rows of teeth.", "Dunkleosteus had no real teeth at all, just blades of bone."),
  S("3", "wonder", ["Never", "three hundred million years"], "So did they ever meet? Never. More than three hundred million years lie between them."),
  S("kết", "bright", ["which bite wins"], "Teeth or blades: which bite wins?"),
];
