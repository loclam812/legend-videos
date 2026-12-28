// The Megalodon against Mosasaurus short (2026-12-28), hook format with captions and scene swishes, in the shape of spino-trex-giay-en.
// Figures already checked for earlier stories: Megalodon "past fifteen meters" (megalodon-dai-giay-en/loi.js; longer estimates, up to
// 24.3 m in Shimada et al. 2025, are debated); Mosasaurus about as long as a 12 m school bus, maybe longer, a squamate reptile, the
// last mosasaurs 66 million years ago (mosasaurus-giay-en/loi.js).
// Ages of the first Megalodon, from search summaries on 2026-12-28: 28 million years (Wikipedia, the oldest claim), 23 (GBIF), 20
// (Natural History Museum). The smallest gap is 38 million years, so "more than thirty-five".
// No weight is given: no good published mass for Mosasaurus was found.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = true;
const SFX = "swish";
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "battle", ["Megalodon", "Mosasaurus"], "Megalodon or Mosasaurus: which one was really bigger?"),
  S("1", "tense", ["past fifteen meters", "school bus"], "Megalodon was probably longer: past fifteen meters.", "Mosasaurus was about as long as a school bus, maybe more."),
  S("2", "wonder", ["shark", "sea lizard"], "Megalodon was a shark.", "Mosasaurus was a giant sea lizard, so it had to come up for air."),
  S("3", "tense", ["never met", "thirty-five million years"], "And they never met. Mosasaurus died out more than thirty-five million years before the first Megalodon."),
  S("kết", "bright", ["full video"], "So, shark or sea lizard: which one wins? Nineteen more giants line up in the full video."),
];
