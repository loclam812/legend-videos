// "Your body is a fossil" test (2026-12-01): the appendix. Mystery format, captions and sound effects.
// Checked on 2026-12-01:
// - Darwin, C. (1871), The Descent of Man, ch. 1, treats the vermiform appendix as a rudiment.
// - Smith, H. F. (2023), Anatomical Record, abstract: the cecal appendix is found in primates, rodents, lagomorphs (rabbits),
//   marsupials and monotremes and "has evolved independently numerous times", more than chance, "suggesting that the appendix is
//   adaptively advantageous"; it may re-inoculate the gut with commensal bacteria after gastrointestinal illness.
// - Smith, H. F. et al. (2009), Journal of Evolutionary Biology, abstract: a "safe-house for symbiotic gut microbes"; the appendix
//   "has been maintained in mammalian evolution for 80 million years or longer".
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "earth";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["useless leftover"], "Darwin thought your appendix was a useless leftover."),
  S("1", "wonder", ["again and again"], "But appendixes evolved again and again: in apes, rabbits, even some marsupials."),
  S("2", "battle", ["safe house"], "One idea: it is a safe house for good gut bacteria after an illness."),
  S("kết", "bright", ["80 million years"], "And mammals have kept it for at least 80 million years."),
];
