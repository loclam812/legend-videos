// Test cut of Megalodon short 3 (2026-11-30): four lines (about 18 s instead of 27), the camera already moving at frame 0,
// burnt-in captions and paper sound effects, to compare with megalodon-tuyet-chung-giay-en on the same topic.
// Figures, checked against web-search summaries, not the papers:
// - warm body: Griffiths et al. 2023 (PNAS) estimate about 7 degrees C above the surrounding water.
// - extinction about 3.5 million years ago and competition with great whites as a hypothesis: Boessenecker et al. 2019 (PeerJ).
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["great white"], "The great white may have helped kill the megalodon."),
  S("1", "wonder", ["ran warm", "huge amounts"], "Megalodon ran warm, so it needed huge amounts of food."),
  S("2", "battle", ["great whites"], "Then smaller, faster great whites chased the same prey."),
  S("kết", "sad", ["hypothesis"], "About three and a half million years ago, it was gone.", "That's still a hypothesis."),
];
