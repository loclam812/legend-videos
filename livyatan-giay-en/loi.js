// The Livyatan short (2026-12-11), hook format with captions and sound effects.
// Checked on 2026-12-11 by web search (summaries and reference pages, not the full papers): Lambert, O. et al. (2010), Nature 466:
// 105-108, "The giant bite of a new raptorial sperm whale": a 3 m head and teeth in both jaws up to over 36 cm long, the largest
// biting teeth of any known animal (tusks aside); the authors propose it hunted baleen whales, so the script says "scientists
// think". The modern sperm whale has no functional upper teeth. The type specimen from Cerro Colorado, Pisco Formation, Peru, was
// re-dated to 9.9-8.9 million years ago (Tortonian). The species name honours Herman Melville, the author of Moby-Dick. Body
// length estimates (13.5-17.5 m) rest on the skull alone, so the script gives none.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "night";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["longer than a ruler", "biggest biting teeth"], "This whale had teeth longer than a school ruler, the biggest biting teeth ever found."),
  S("1", "wonder", ["three meters", "both jaws"], "Livyatan was a sperm whale with a head about three meters long, and teeth in both jaws."),
  S("2", "battle", ["other whales", "nine million years"], "Scientists think it hunted other whales, about nine million years ago, off the coast of Peru."),
  S("kết", "bright", ["Moby-Dick"], "Its name honours Herman Melville, who wrote Moby-Dick."),
];
