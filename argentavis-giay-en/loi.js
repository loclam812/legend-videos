// Real monsters 4: Argentavis. Hook format of the Megalodon Shorts: the bird and the claim are on screen at frame 0.
// Figures, from web-search summaries, not the paper:
// - Chatterjee, Templin & Campbell 2007 (PNAS): about 70 to 72 kg, wingspan about 7 m, about 6 Ma, a soarer that could not keep up
//   flapping flight; it took off by running down a slope of about 10 degrees, helped by a light headwind of about 5 m/s. The paper uses 7 m; other scaling methods give 5 to 6.5 m. It names a downhill run or a perch launch, not a level-ground run.
// - Late Miocene (Huayquerian) of Argentina, about 9 to 6.8 Ma. The heaviest flying bird known; Pelagornis had longer but lighter wings.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "air";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "This bird weighed as much as a grown man, and it could fly."),
  S("1", "wonder", "Argentavis lived in Argentina, about six million years ago."),
  S("2", "wonder", "Its wings may have spanned about seven meters, longer than a car."),
  S("3", "calm", "It was too big to keep flapping, so it soared on rising warm air."),
  S("4", "tense", "To take off, it probably ran downhill, or jumped from a high perch."),
  S("kết", "bright", "One of the largest flying birds ever found. Follow Into Deep Time for more."),
];
