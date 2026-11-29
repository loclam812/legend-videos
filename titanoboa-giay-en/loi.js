// Real monsters 1: Titanoboa. Hook format of the Megalodon Shorts: the snake and the claim are on screen at frame 0.
// Figures, from web-search summaries, not the paper:
// - Head et al. 2009 (Nature): about 12.8 m long, about 1,135 kg (range 652 to 1,819 kg), Cerrejon, Colombia, 58 to 60 Ma.
//   A family car is about 4.3 m, so three end to end are about 13 m.
// - the same paper infers a tropical mean annual temperature of at least 32 to 33 C from its size; Sniderman and Denny et al.
//   disputed it. Feldman 2016 put the maximum mass at about 730 kg. The fish diet rests on an undescribed skull (a 2013 abstract).
// - Vasuki indicus (2024) may have been longer, so the closing line no longer says "the biggest".
// Rechecked on 2026-11-28 against Wikipedia; Nature would not load.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "earth";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "This snake was about as long as three cars end to end."),
  S("1", "wonder", "Titanoboa lived in Colombia, sixty million years ago."),
  S("2", "tense", "It may have weighed around a tonne, as much as a small car."),
  S("3", "battle", "It probably hunted fish in warm, swampy rivers."),
  S("4", "wonder", "One study says a snake this big needed a hotter tropics, but others disagree."),
  S("kết", "bright", "One of the biggest snakes ever found. Follow Into Deep Time for more."),
];
