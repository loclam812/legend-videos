// The Dimetrodon short (2026-12-13), hook format with captions and sound effects.
// Checked on 2026-12-13 by web search (summaries and museum pages, not the full papers): Dimetrodon is a synapsid, on the branch of
// the family tree that led to mammals, not a dinosaur and not a reptile in the strict sense (Smithsonian Magazine, "The Dimetrodon
// in Your Family Tree"; Harvard Museum of Natural History), so people are more closely related to it than any dinosaur is. Early
// Permian, about 295-272 million years ago, so "about 280 million". The first dinosaurs appear about 233 million years ago: a gap of
// 35-40 million years from its last fossils (Drexel University 2015 says about 40), so the script says "more than thirty million".
// The sail grew from long neural spines (Romer & Price 1940); its use (heat or display) is still argued. Edward Drinker Cope named
// it in 1878; the name means "two measures of teeth", for its two kinds of teeth.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "fire";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["not a dinosaur", "You"], "Dimetrodon was not a dinosaur. You are more closely related to it than any dinosaur is."),
  S("1", "wonder", ["280 million", "thirty million years"], "It lived about 280 million years ago, and died out more than thirty million years before the first dinosaurs."),
  S("2", "calm", ["sail", "still argue"], "Its sail grew from long spines on its back. Scientists still argue about what it was for."),
  S("kết", "bright", ["two measures of teeth"], "Its name means two measures of teeth, because it had two kinds of teeth."),
];
