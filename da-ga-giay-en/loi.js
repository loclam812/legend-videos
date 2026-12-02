// "Your body is a fossil" test (2026-11-30): goosebumps. Mystery format, captions and sound effects.
// Checked on 2026-11-30:
// - Shwartz, Y. et al. (2020), Cell 182: 578-593 (PMC7540726): the arrector pili muscle raises the hair; in furry mammals
//   piloerection traps air for insulation; in mice the muscle anchors sympathetic nerves that activate hair follicle stem cells
//   in the cold (a mouse study, so the narration says "in mice").
// - Darwin, C. (1872), The Expression of the Emotions, p. 95: raised hair makes an animal "appear larger and more frightful to
//   its enemies or rivals"; Darwin doubts it arose for that purpose, so the narration says "may".
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "air";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["goosebumps"], "Why does your skin get goosebumps?"),
  S("1", "wonder", ["tiny muscle"], "Each bump is a tiny muscle pulling a hair upright."),
  S("2", "battle", ["warm air", "look bigger"], "In furry animals, raised fur traps warm air. It may also make them look bigger."),
  S("kết", "bright", ["hair stem cells"], "We kept the muscles. In mice, they anchor nerves that wake hair stem cells in the cold."),
];
