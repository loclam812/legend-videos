// The Archelon short (2026-12-13), hook format with captions and sound effects.
// Checked on 2026-12-13 by web search (summaries and reference pages, not the full papers): Archelon ischyros, described by Wieland
// (1896), American Journal of Science, from the Pierre Shale of South Dakota (holotype collected in 1895); Late Cretaceous,
// Campanian, about 80-74 million years ago, in the Western Interior Seaway that split North America. The largest specimen
// ("Brigitta", Vienna) is about 4.6 m long and about 4 m from flipper tip to flipper tip (Derstler et al. 1993); Wieland's 1903
// estimates of 4.9-6 m are not used. A car is about 4-4.5 m long, so "about as wide as a car is long". The largest sea turtle ever
// found; the freshwater Stupendemys may rival it, so the script says "sea turtle". Its shell was a reduced bony frame under a
// leathery covering, as in the leatherback. Its diet (jellyfish or shellfish) is debated and is not stated.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["biggest sea turtle", "as wide as a car"], "The biggest sea turtle ever found was about as wide as a car is long."),
  S("1", "wonder", ["four meters", "leathery"], "Archelon's flippers spanned about four meters, and its shell was leathery, not hard."),
  S("2", "calm", ["North America", "seventy-five million"], "It swam in a sea that split North America in two, about seventy-five million years ago."),
  S("kết", "bright", ["South Dakota"], "Its fossils were found in South Dakota, far from any sea today."),
];
