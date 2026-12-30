// The Deinosuchus against T. rex short (2026-12-29), hook format with captions and scene swishes, in the shape of spino-trex-giay-en.
// - T. rex: Field Museum, Sue 12.3 m, one of the largest known (kich-thuoc-giay-en/loi.js); 68 to 66 million years ago.
// - Deinosuchus length: press release of Walter et al. 2025, Communications Biology (idw-online.de/en/news851116), read on
//   2026-12-29: D. riograndensis was thought to be 8 to 12 m, the new measurement is "around 7.7 meters", with evidence of larger
//   animals known only from incomplete remains. So "closer to eight, though bigger ones may have existed".
// - Age 82 to 75 million years (same press release), so about seven million years before T. rex: "millions of years" is said.
// - Bite marks on dinosaur bones: hunting or scavenging is open (Schwimmer 2010; deinosuchus-giay-en/loi.js).
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = true;
const SFX = "swish";
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "battle", ["Deinosuchus", "T. rex"], "Deinosuchus or T. rex: which one was really bigger?"),
  S("1", "tense", ["T. rex", "closer to eight"], "T. rex was longer. Sue, one of the largest ever found, is about twelve meters.", "Deinosuchus was said to reach ten, even twelve. A 2025 study says closer to eight, though bigger ones may have existed."),
  S("2", "battle", ["did eat dinosaurs", "tooth marks"], "But this giant crocodile did eat dinosaurs.", "Its tooth marks are still on their bones, from hunting or scavenging."),
  S("3", "wonder", ["never met", "millions of years"], "Did it ever fight T. rex? They never met. Deinosuchus was gone millions of years before T. rex appeared."),
  S("kết", "bright", ["full video"], "So, crocodile or tyrant: which one wins? Nineteen more giants line up in the full video."),
];
