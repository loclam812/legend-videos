// Real monsters 3: Dunkleosteus. Hook format of the Megalodon Shorts: the fish and the claim are on screen at frame 0.
// Figures, from web-search summaries, not the papers:
// - Late Devonian, about 360 to 380 Ma; bony head and trunk shields, no true teeth but bony gnathal plates with cutting blades.
//   The self-sharpening claim was dropped on 2026-11-28: no source we could read states it.
// - Engelman 2023 (Diversity): typical adults about 3.4 m, the largest about 4.1 m, 950 to 1,200 kg, deeper and wider than a
//   shark of that length; older estimates ran 4.1 to 10 m. Read through Wikipedia: MDPI and the Royal Society would not load.
//   No bite-force figure: the one that circulates was not traced to a paper we read.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "water";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "This fish had no real teeth, just blades of bone."),
  S("1", "wonder", "Dunkleosteus hunted the seas about three hundred sixty million years ago."),
  S("2", "tense", "Its head and chest were covered in bony armour."),
  S("3", "battle", "Its bony jaw blades had sharp cutting edges."),
  S("4", "wonder", "New studies say a typical adult was about three and a half meters: shorter, but bulkier than we thought."),
  S("kết", "calm", "Follow Into Deep Time for more monsters of the deep past."),
];
