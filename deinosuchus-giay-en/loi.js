// Real monsters 5: Deinosuchus. Hook format of the Megalodon Shorts: the crocodile and the claim are on screen at frame 0.
// Figures, from web-search summaries, not the paper:
// - Cossette & Brochu 2020 (Journal of Vertebrate Paleontology): an alligatoroid, some specimens likely approaching 10 m;
//   "teeth the size of bananas" is lead author Cossette's words in the publisher's press release, not a measurement.
//   The press release: 75 to 82 Ma, from Montana to northern Mexico and New Jersey to Mississippi, up to 33 ft.
// - Schwimmer 2010: bite marks on dinosaur bones; whether it hunted or scavenged them is open.
//   A family car is about 4.3 m, so two end to end are about 8.6 m.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "This crocodile ate dinosaurs."),
  S("1", "wonder", "Deinosuchus lived in North America, seventy-five to eighty-two million years ago."),
  S("2", "tense", "The biggest may have reached ten meters, longer than two cars end to end."),
  S("3", "tense", "A scientist who studied it says its teeth were the size of bananas."),
  S("4", "battle", "Bite marks on dinosaur bones show it fed on them, by hunting or scavenging."),
  S("kết", "bright", "A giant relative of alligators, not a dinosaur. Follow Into Deep Time for more."),
];
