// "Your body is a fossil" test (2026-11-30): hiccups. Mystery format, captions and sound effects.
// Checked on 2026-11-30:
// - Howes, D. (2012), BioEssays (PMC3504071): a hiccup is a sudden inspiration cut off about 35 ms later by closure of
//   the glottis; it has no known purpose.
// - Straus, C. et al. (2003), BioEssays 25: 182-188, abstract (Europe PMC): hiccups share glottal closure during inspiration and
//   other traits with gill ventilation in frogs' tadpoles, "leading to the hypothesis that hiccough is the expression of archaic
//   motor patterns". A hypothesis, so the narration says "one idea" and "if that's right".
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["hiccup"], "Nobody knows for sure why you hiccup."),
  S("1", "wonder", ["vocal cords"], "A hiccup is a sudden breath in, cut off as your vocal cords snap shut."),
  S("2", "battle", ["tadpoles", "gills"], "One idea: it echoes how tadpoles move water past their gills."),
  S("kết", "bright", ["water-breathing"], "If that's right, hiccups are a leftover from our water-breathing ancestors."),
];
