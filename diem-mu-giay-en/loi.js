// "Your body is a fossil" test (2026-12-01): the blind spot. Mystery format, captions and sound effects.
// Checked on 2026-12-01:
// - Vee, S., Barclay, G. & Lents, N. H. (2022), BioEssays, abstract: the vertebrate retina "is said to be inverted because the
//   photoreceptors are oriented in the posterior direction"; cephalopods have camera-like eyes with photoreceptors facing forward.
// - Oomens, J. M. M. (2024), Journal of Biological Physics (PMC11490472), abstract: "The evolutionary origin of the inverted retina
//   in the vertebrate eye is unknown."
// - The optic disc, where the nerve fibres leave the eye, has no photoreceptors and makes the blind spot: standard anatomy.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["blind spot"], "Each of your eyes has a blind spot. You never notice it."),
  S("1", "wonder", ["backwards"], "Your retina is built backwards: its light-sensing cells face away from the light."),
  S("2", "battle", ["one hole"], "Its nerve fibres run across the front and leave through one hole, where nothing can see."),
  S("kết", "bright", ["octopus"], "An octopus eye is built the right way round. Why ours is not is still unknown."),
];
