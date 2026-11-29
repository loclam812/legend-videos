// Real monsters 2: Quetzalcoatlus. Hook format of the Megalodon Shorts: the animal and the claim are on screen at frame 0.
// Figures, from web-search summaries, not the papers:
// - Witton & Naish 2008 (PLoS ONE, read in full on 2026-11-28): wingspan about 10 m, almost 3 m at the shoulder, stork- or
//   ground hornbill-like forager. With the neck raised the head may have been over 4 m up, about a giraffe's height.
//   A Cessna 172 spans 11 m; a giraffe stands about 5 m.
// - Habib 2008 (Zitteliana): quadrupedal launch powered by the forelimbs, the better supported view; Padian et al. 2021 (JVP)
//   argued for a leg-powered leap, so the line names both.
// - extinct at the end of the Cretaceous, about 66 Ma.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "air";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "This animal could fly, and with its neck raised, it stood as tall as a giraffe."),
  S("1", "wonder", "Quetzalcoatlus was a pterosaur, not a dinosaur."),
  S("2", "wonder", "Its wings spanned about ten meters, as wide as a small plane."),
  S("3", "tense", "On the ground, it may have stalked small animals like a giant stork."),
  S("4", "battle", "To take off, it probably pushed off with its arms, though some think its legs did it."),
  S("kết", "calm", "It died out at the end of the age of dinosaurs, sixty-six million years ago."),
];
