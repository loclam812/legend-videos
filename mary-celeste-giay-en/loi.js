// The Mary Celeste short (2026-12-14), a real historical mystery in the hook format with captions and sound effects.
// Checked on 2026-12-14 by web search (Royal Museums Greenwich page, History.com, search summaries; no archive read): she left New
// York on 7 November 1872 for Genoa with ten people (Captain Benjamin Briggs, his wife Sarah, their daughter Sophia, aged two, and
// seven crew; History.com says eight crew, so the script says only "ten people"). The Dei Gratia found her drifting in the
// Atlantic near the Azores in December 1872 (4 or 5 December by source). Her cargo of about 1,700 barrels of alcohol was there, with
// about six months of food and water; the lifeboat, the ship's papers and the captain's navigation instruments were gone. None of
// the ten was seen again, and no theory is proven. The half-eaten meals and warm tea are myths (partly from Conan Doyle's 1884
// story) and are not used.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "night";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["Mary Celeste", "all ten people"], "In 1872, the Mary Celeste was found drifting in the Atlantic. All ten people on board were gone."),
  S("1", "wonder", ["seventeen hundred barrels", "six months"], "Her cargo of about seventeen hundred barrels was still there, with six months of food and water."),
  S("2", "tense", ["lifeboat"], "Only the lifeboat was missing, with the captain's papers and navigation instruments."),
  S("kết", "calm", ["no one knows"], "None of them was ever seen again, and no one knows why they left."),
];
