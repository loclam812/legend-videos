// "Your body is a fossil" test (2026-12-01): Tiktaalik's fin. Mystery format, captions and sound effects.
// Checked on 2026-12-01:
// - Daeschler, E. B., Shubin, N. H. & Jenkins, F. A. (2006), Nature 440, abstract: a Late Devonian fish from Arctic
//   Canada with "a mobile neck, a functional wrist joint", intermediate between fish with fins and tetrapods with limbs.
// - Shubin, N. H., Daeschler, E. B. & Jenkins, F. A. (2006), Nature 440, abstract: its fin bones match "the distal limb
//   pattern of basal tetrapods"; it could take "a limb-like substrate-supported stance" with shoulder and elbow flexed.
// - One bone (humerus), then two (radius and ulna), then many (wrist and beyond): the plan Shubin describes in Your Inner Fish (2008).
// - About 375 million years old: the Late Devonian Fram Formation (Daeschler et al. 2006).
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["fish fin"], "Your elbow and wrist began as parts of a fish fin."),
  S("1", "wonder", ["Tiktaalik"], "Tiktaalik, a fish from Arctic Canada, had a neck and a working wrist."),
  S("2", "battle", ["same plan"], "One bone, then two, then many small ones: the same plan as your arm."),
  S("kết", "bright", ["375 million"], "It could prop itself up on its fins, about 375 million years ago."),
];
