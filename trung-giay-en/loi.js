// "Your body is a fossil" (2026-12-06): the egg-yolk genes. Mystery format, captions and sound effects.
// Checked on 2026-12-06 (full text, PMC2267819): Brawand, D., Wahli, W. & Kaessmann, H. (2008), PLoS Biology 6(3): e63:
// - the human genome holds "a few VIT pseudogenic coding sequence remnants (mainly from VIT1 and VIT3)";
// - vitellogenins supply the yolk of non-mammalian egg-laying vertebrates; monotremes "retained a functional vitellogenin gene";
// - caseins appeared about 200 to 310 million years ago; the data are "compatible with the hypothesis" that milk made yolk
//   redundant, so the narration says "may have".
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["egg-yolk genes"], "Your DNA still carries broken egg-yolk genes."),
  S("1", "wonder", ["yolk"], "Birds, reptiles and fish use these genes to fill their eggs with yolk."),
  S("2", "battle", ["milk", "broke"], "Once early mammals fed their young with milk, the yolk genes may have stopped mattering, and broke."),
  S("kết", "bright", ["platypus", "broken pieces"], "The egg-laying platypus still has one that works. You only have the broken pieces."),
];
