// Measuring the Earth 2: its age. Hook format of the Megalodon Shorts: the claim is on screen at frame 0.
// Figures, from web-search summaries (Wikipedia "Clair Patterson", the National Academy memoir, Patterson 1956), not read in full:
// - Patterson, C. (1956), "Age of meteorites and the Earth", Geochimica et Cosmochimica Acta: 4.55 billion years, about plus or
//   minus 70 million, from lead isotopes in the troilite of the Canyon Diablo iron meteorite; the figure has barely changed.
// - checked on 2026-11-29 against the NAS biographical memoir (Tilton 1998): Canyon Diablo troilite gave the primordial lead,
//   uranium-rich stone meteorites the clock; he built "facilities that set new standards for low-level lead work".
// - lead contamination in his lab led him to build far cleaner labs. Before him the accepted age was about 3.3 Gyr.
// - uranium decays to lead at a known rate. The later leaded-petrol campaign is left out: the search did not confirm it here.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "The Earth is about four and a half billion years old, and meteorites told us."),
  S("1", "wonder", "In the 1950s, Clair Patterson measured the lead in a piece of the Canyon Diablo meteorite."),
  S("2", "wonder", "Uranium turns into lead at a known rate, so the lead in meteorites works like a clock."),
  S("3", "tense", "But lead was everywhere, even in the lab, so he built some of the cleanest labs of his day."),
  S("4", "wonder", "In 1956 he published about 4.55 billion years, and the figure has barely changed since."),
  S("kết", "bright", "The age of our planet, read in a rock from space. Follow Into Deep Time for more."),
];
