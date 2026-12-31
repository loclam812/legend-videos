// The Deinosuchus against T. rex short (2026-12-29), hook format with captions and scene swishes, in the shape of spino-trex-giay-en.
// - T. rex: Field Museum, Sue 12.3 m, one of the largest known (kich-thuoc-giay-en/loi.js); 68 to 66 million years ago.
// - Deinosuchus length: press release of Walter et al. 2025, Communications Biology (idw-online.de/en/news851116), read on
//   2026-12-29: D. riograndensis was thought to be 8 to 12 m, the new measurement is "around 7.7 meters", with evidence of larger
//   animals known only from incomplete remains. So "closer to eight, though bigger ones may have existed".
// - Age 82 to 75 million years (same press release), so about seven million years before T. rex: "millions of years" is said.
// - Bite marks on dinosaur bones: hunting or scavenging is open (Schwimmer 2010; deinosuchus-giay-en/loi.js).
// Rewritten on 2026-12-31 before release: the retention curves of the first two shorts of this shape fell where the size question was
// already answered and at the five-second invitation to the long video, so a second question is asked at 0 s and answered last,
// the sentences are shorter and the invitation is gone (the related-video link stays).
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = true;
const SFX = "swish";
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "battle", ["Deinosuchus", "T. rex", "ever fight"], "Deinosuchus or T. rex: which was bigger, and did they ever fight?"),
  S("1", "tense", ["T. rex", "twelve meters", "closer to eight"], "T. rex was longer: about twelve meters.", "Deinosuchus was once said to match it. A 2025 study says closer to eight, maybe more."),
  S("2", "battle", ["did eat dinosaurs", "tooth marks"], "But this giant crocodile did eat dinosaurs.", "Its tooth marks are still on their bones."),
  S("3", "wonder", ["Never", "millions of years"], "So did it ever fight T. rex? Never. It was gone millions of years before T. rex appeared."),
  S("kết", "bright", ["which one wins"], "Crocodile or tyrant: which one wins?"),
];
