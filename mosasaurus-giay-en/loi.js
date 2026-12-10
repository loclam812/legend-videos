// The Mosasaurus short (2026-12-09), hook format with captions and sound effects.
// Checked on 2026-12-09: Grigoriev, D. W. (2014), Proc. Zool. Inst. RAS 318(2) (PDF read): a giant M. hoffmanni skull over 1.7 m,
// body "approximately 17 m" by a 1:10 skull ratio; shorter ratios (Fanti et al. 2014, seen only in summaries) give less, so the
// script says only "as long as a school bus (about 12 m), maybe longer". Simoes, T. R. et al. (2017), PLoS ONE: mosasauroids were
// "squamate reptiles (lizards and snakes)"; their exact place among squamates is debated (Madzia & Cau 2017), so no closest
// relative is named. Mishoulam, J. G. (2016), GSA abstract 10.1130/abs/2016AM-284148: fish and turtles were common in the stomach
// contents of mosasaur genera other than Tylosaurus. Field, D. J. et al. (2015), Palaeontology 58(3) (abstract): neonates "were
// likely born" in the open ocean. Yamashita, M. et al. (2015), PLoS ONE: mosasaurs lived 98 to 66 million years ago.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["school bus", "not a dinosaur"], "This sea monster was as long as a school bus, maybe longer, and it was not a dinosaur."),
  S("1", "wonder", ["sea lizard", "lizards and snakes"], "Mosasaurus was a giant sea lizard, in the same group as today's lizards and snakes."),
  S("2", "battle", ["fish and sea turtles", "born at sea"], "Fossil stomachs show mosasaurs ate fish and sea turtles. Their babies were likely born at sea."),
  S("kết", "bright", ["66 million years"], "The last mosasaurs died out about 66 million years ago, when the non-bird dinosaurs did."),
];
