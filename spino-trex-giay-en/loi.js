// The Spinosaurus against T. rex short (2026-12-25), hook format with captions and scene swishes. It is meant to lead viewers to
// the long size comparison (ApqcTkX4_no) through YouTube's related-video link.
// Lengths and weights are those of kich-thuoc-giay-en/loi.js: Field Museum, Sue 12.3 m, about 9 t (one of the largest T. rex
// known, not certainly the largest); Sereno et al. 2022, eLife: Spinosaurus just under 14 m, about 7.4 t.
// Ages, from search summaries on 2026-12-25: Spinosaurus about 99 to 93.5 million years ago in North Africa (Discover Magazine);
// T. rex 68 to 66 million years ago in western North America. The smallest gap is 25.5 million years, so "at least twenty-five".
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "fire";
const SUBS = true;
const SFX = "swish";
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "battle", ["Spinosaurus", "T. rex"], "Spinosaurus or T. rex: which one was really bigger?"),
  S("1", "tense", ["just under fourteen meters", "T. rex"], "Spinosaurus was longer: just under fourteen meters. Sue, one of the largest T. rex ever found, is about twelve."),
  S("2", "battle", ["nine tonnes", "T. rex"], "But T. rex was heavier: around nine tonnes, against about seven for Spinosaurus."),
  S("3", "wonder", ["never met", "T. rex"], "And they never met. Spinosaurus lived in Africa, at least twenty-five million years before T. rex walked North America."),
  S("kết", "bright", ["full video"], "So, longest or heaviest: which one wins? Nineteen more giants line up in the full video."),
];
