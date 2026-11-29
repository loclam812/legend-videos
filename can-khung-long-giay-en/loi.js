// Measuring the Earth 3: weighing dinosaurs. Hook format of the Megalodon Shorts: the claim is on screen at frame 0.
// Figures, from web-search summaries, not read in full:
// - checked on 2026-11-29 against the 2012 paper (PMC3403949): 200 mammal and 47 non-avian reptile species weighed on a scale;
//   the 2014 biped abstract would not load.
// - Campione, N. E. & Evans, D. C. (2012), BMC Biology 10: 60: the circumferences of the humerus and femur predict body mass
//   across living mammals and non-avian reptiles of known weight, so one equation can be used for extinct four-legged animals.
// - Campione, N. E. et al. (2014), Methods in Ecology and Evolution: two-legged dinosaurs need a corrected version, and every
//   estimate carries an error margin. No dataset size or error figure is stated in the narration: none was read.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "earth";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "We can estimate a dinosaur's weight from its leg bones."),
  S("1", "wonder", "In four-legged animals, the thigh bone and upper arm bone carry most of the weight."),
  S("2", "wonder", "Scientists measured these bones in about 250 living species weighed on a scale."),
  S("3", "tense", "Thicker bones mean a heavier body, and in 2012 one rule fitted very different animals."),
  S("4", "wonder", "Two-legged dinosaurs need a separate conversion, and every estimate has a margin of error."),
  S("kết", "bright", "A tape measure and two bones. Follow Into Deep Time for more."),
];
