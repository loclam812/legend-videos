// The Gigantopithecus short (2026-12-11), hook format with captions and sound effects.
// Checked on 2026-12-11: Zhang, Y., Westaway, K. E. et al. (2024), Nature, "The demise of the giant ape Gigantopithecus blacki"
// (PMC10794149, introduction and abstract): an estimated height of about 3 m and 200-300 kg; known from four jaws and almost 2,000
// isolated teeth, no other bones; extinct 295,000-215,000 years ago (their summary: around 250,000) as the forests changed and its
// food became less varied. Welker, F. et al. (2019), Nature 576: 262-265: the enamel proteins of a 1.9-million-year-old molar
// place Gigantopithecus as the sister group of orangutans. Von Koenigswald described the first tooth in 1935 from a Hong Kong
// drugstore, where such fossils were sold as "dragon teeth" (reported in the coverage of Welker 2019).
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "earth";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["three meters tall", "no skeleton"], "The biggest ape that ever lived was about three meters tall, and we have never found its skeleton."),
  S("1", "wonder", ["four jaws", "medicine shop"], "Gigantopithecus is known from four jaws and about two thousand teeth.", "The first tooth turned up in a Hong Kong medicine shop."),
  S("2", "wonder", ["orangutans"], "Proteins from an ancient tooth show its closest living relatives are orangutans."),
  S("kết", "sad", ["250,000 years"], "As its forests changed and food ran short, it died out about 250,000 years ago."),
];
