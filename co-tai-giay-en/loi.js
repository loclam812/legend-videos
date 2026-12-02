// "Your body is a fossil" test (2026-12-01): the ear muscles. Mystery format, captions and sound effects.
// Checked on 2026-12-01:
// - Renz, L. et al. (2026), Brain Research Bulletin, abstract: the human pinna-orienting (auriculomotor) system "has been named a
//   'neural fossil' considering its vestigial nature".
// - Schroeer, A. et al. (2024), Frontiers in Neuroscience (PMC11825814): superior auricular muscle activity was "significantly
//   larger in the most difficult condition", the one needing the most listening effort.
// - Many mammals such as cats and dogs turn their ears toward sounds: common knowledge.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "air";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["move your ears"], "You have muscles for moving your ears. Most people can't use them."),
  S("1", "wonder", ["toward a sound"], "Cats and dogs turn their ears toward a sound."),
  S("2", "battle", ["muscles stayed"], "Our ancestors lost that skill, but the muscles stayed."),
  S("kết", "bright", ["strained to hear"], "In a 2024 study, they worked harder when people strained to hear."),
];
