// Real monsters 6: Paraceratherium. Hook format of the Megalodon Shorts: the animal and the claim are on screen at frame 0.
// Figures, from web-search summaries, not the paper:
// - Fortelius & Kappelman 1993: mean about 11 t; "a maximum mass estimate between 15 and 20 t seems probable", not the 20 to 30 t
//   of most texts. An adult male
//   African elephant is about 6 t, so the biggest, 15 to 20 t, weighed about three of them;
//   the largest bull on record stood 3.96 m at the shoulder. No complete skeleton is known.
// - Paul 1997: about 4.8 m at the shoulder, revised down from Granger & Gregory's 5.25 m. A hornless rhinoceros relative
//   that probably browsed high leaves. Found across Eurasia from China to the Balkans, 34 to 23 Ma.
//   Oligocene of Asia, about 34 to 23 Ma.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "This rhino had no horn, and the biggest weighed as much as three elephants."),
  S("1", "wonder", "Paraceratherium lived across Asia and into Europe, about thirty million years ago."),
  S("2", "wonder", "Its shoulders stood almost five meters high, taller than any elephant alive today."),
  S("3", "calm", "It probably used its long neck to eat leaves high in the trees."),
  S("4", "wonder", "The biggest reached fifteen to twenty tonnes, not the thirty once claimed, but still a giant."),
  S("kết", "bright", "One of the biggest land mammals ever. Follow Into Deep Time for more."),
];
