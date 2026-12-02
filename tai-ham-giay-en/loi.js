// "Your body is a fossil" test (2026-11-30): the ear bones. Mystery format, captions and sound effects.
// Checked on 2026-11-30:
// - Anthwal, N., Joshi, L. & Tucker, A. S. (2013), J. Anat. 222: 147-160, abstract: the malleus and incus are homologous to the
//   quadrate and articular, which form the jaw articulation in non-mammalian jawed vertebrates; their move into the middle ear
//   was only possible with a new dentary-squamosal jaw joint, "or TMJ in humans" (the joint we chew with).
// - Anthwal, N. et al. (2020), eLife 9: e57860 (PMC7363448): Morganucodon-grade fossils carry both joints side by side.
// - Dropped: "newborn opossums hinge their jaw on the ear bones". The 2020 paper says the malleus-incus joint is not the
//   articulation at birth; the incus props the jaw against the skull base instead.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "earth";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["your ear", "jaw joint"], "Two tiny bones in your ear used to be part of a jaw joint."),
  S("1", "wonder", ["hinge of the jaw"], "In your distant ancestors, these two bones formed the hinge of the jaw."),
  S("2", "battle", ["new jaw joint", "into the ear"], "Fossils show a new jaw joint formed beside it. The old bones moved into the ear."),
  S("kết", "bright", ["chew with"], "That new joint is the one you chew with today."),
];
