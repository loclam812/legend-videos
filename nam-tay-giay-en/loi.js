// "Your body is a fossil" test (2026-12-01): the grasp reflex. Mystery format, captions and sound effects.
// Checked on 2026-12-01 against Futagi, Y., Toribe, Y. & Suzuki, Y. (2012), International Journal of Pediatrics
// (PMC3384944, read in the passages used):
// - fetal palmar grasping of the umbilical cord seen on ultrasound "first appears at 16 weeks' gestation";
// - infant monkeys a day or two old cling to the mother's belly or flanks with hands and feet while she jumps;
// - the palmar grasp reflex usually disappears by 6 months of age and "can be regarded as a rudiment of phylogenetic function".
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "song";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["grip"], "A newborn's hand grips anything you put in it. Why?"),
  S("1", "wonder", ["16 weeks"], "Ultrasound shows babies gripping the umbilical cord from 16 weeks."),
  S("2", "battle", ["cling"], "Baby monkeys use the same grip to cling to their mothers as they leap."),
  S("kết", "bright", ["six months"], "In us it fades by about six months: a leftover from ancestors who held on."),
];
