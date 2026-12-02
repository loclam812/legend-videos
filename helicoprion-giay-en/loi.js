// Mystery format test (2026-11-30): a question at frame 0, the answer at the end, captions and sound effects.
// Checked on 2026-11-30 against Tapanila, L. et al. (2013), Biology Letters 9: 20130057 (read in full, PMC3639784), and Wikipedia:
// - "For more than a century, palaeobiologists have puzzled over its form and function" (the paper).
// - early models put the whorl outside as a defensive structure; Karpinsky (1899) had it curl forward from the upper jaw,
//   Parrish deeper in the throat (Wikipedia).
// - CT images of IMNH 37899: the whorl occupies the whole mandibular arch, supported along the midline of the lower jaw;
//   new teeth form at the rear and old ones are kept ("continuous addition and retention of teeth").
// - about 290 to 270 million years ago (Wikipedia, the genus range); a stem holocephalan, closer to ratfishes than to sharks.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["spiral of teeth"], "For over a century, scientists argued about where this spiral of teeth went."),
  S("1", "wonder", ["outside", "throat"], "Early ideas put it outside the mouth, curling from the upper jaw, or deep in the throat."),
  S("2", "battle", ["lower jaw"], "In 2013, CT scans of a fossil showed it filled the middle of the lower jaw."),
  S("kết", "bright", ["never shed"], "New teeth grew at the back, and the old ones were never shed."),
];
