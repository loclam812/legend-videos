// "Your body is a fossil" (2026-12-06): vitamin C. Mystery format, captions and sound effects.
// Checked on 2026-12-06:
// - Drouin, G., Godin, J.-R. & Pagé, B. (2011), Current Genomics 12 (PMC3145266, full text): vitamin C "is synthesized by the
//   large majority of vertebrate and invertebrate species"; the GLO gene of anthropoid primates "has lost seven of the twelve
//   exons"; teleost fishes, guinea pigs and some bats and passerine birds lost it too; the losses "are unrelated to the diet".
// - Lachapelle, M. Y. & Drouin, G. (2011), Genetica, abstract: the primate gene was inactivated about 61 million years ago
//   (other estimates up to about 70), so the narration says "more than 60".
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "fire";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["vitamin C"], "Most animals make their own vitamin C. You can't."),
  S("1", "wonder", ["broken"], "The gene that makes it is still in your DNA, but it is broken."),
  S("2", "battle", ["same broken copy", "60 million years"], "Monkeys and apes carry the same broken copy. It broke in a shared ancestor more than 60 million years ago."),
  S("kết", "bright", ["guinea pigs", "bats"], "Guinea pigs and some bats broke theirs too, so they also need it from food."),
];
