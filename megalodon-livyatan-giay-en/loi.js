// The Megalodon against Livyatan short (2026-12-28), hook format with captions and scene swishes, in the shape of spino-trex-giay-en.
// Figures already checked for earlier stories: Livyatan teeth over 36 cm, a 3 m head, 9.9-8.9 million years ago in Peru, body length
// only estimated from the skull (livyatan-giay-en/loi.js); Megalodon "past fifteen meters" (megalodon-dai-giay-en/loi.js).
// From search summaries on 2026-12-28: Megalodon teeth reach 18 cm (Natural History Museum), so "about twice as long"; Lambert et al.
// 2010, Nature 466, call Megalodon "contemporaneous" with Livyatan, and National Geographic puts both in the same part of the world.
// No evidence of a fight between the two is reported there, so the script says nobody knows.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "night";
const SUBS = true;
const SFX = "swish";
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "battle", ["Megalodon", "Livyatan"], "Megalodon or Livyatan: which one had the bigger teeth?"),
  S("1", "tense", ["thirty-six centimeters", "twice as long"], "Livyatan, the whale.", "Its teeth reached thirty-six centimeters, about twice as long as the biggest Megalodon teeth."),
  S("2", "wonder", ["past fifteen meters", "one skull"], "Megalodon grew past fifteen meters.", "Livyatan is known mostly from one skull, so its full length is still a guess."),
  S("3", "battle", ["nine million years ago", "Peru"], "And these two shared the same seas, about nine million years ago, near Peru."),
  S("kết", "bright", ["full video"], "Nobody knows if they ever fought. Who would win? Nineteen more giants line up in the full video."),
];
