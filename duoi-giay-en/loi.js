// "Your body is a fossil" test (2026-12-01): the embryonic tail. Mystery format, captions and sound effects.
// Checked on 2026-12-01:
// - Sapunar, D. et al. (2001), Annals of Anatomy 183, abstract (Europe PMC): 4- to 6-week-old human embryos have a
//   tail ("one of the most prominent structures that regress during development is the human tail") that regresses by cell death.
// - The coccyx (tailbone) is the remnant of the tail vertebrae: standard anatomy.
// - Xia, B. et al. (2024), Nature 626 (PMC10901737): an Alu element (a "jumping gene", a retrotransposon) inserted into
//   TBXT in the hominoid ancestor "may have contributed to tail-loss evolution"; mice with the same splicing lost their tails.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "song";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["a tail"], "You had a tail before you were born."),
  S("1", "wonder", ["small tail"], "Four to six weeks in, a human embryo has a small tail."),
  S("2", "battle", ["tailbone"], "Then its cells die off, and what is left becomes your tailbone."),
  S("kết", "bright", ["jumping gene"], "In 2024, scientists found a jumping gene that may be why apes lost their tails."),
];
