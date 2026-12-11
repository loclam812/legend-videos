// The Smilodon short (2026-12-11), hook format with captions and sound effects.
// Checked on 2026-12-11 by web search: Smilodon belongs to the extinct sabre-toothed cats (Machairodontinae), a branch of the cat
// family apart from the big cats of Panthera such as tigers and lions. San Diego Zoo fact sheet (archived): canines nearly 18 cm
// (7 in); Illinois State Museum: 18-25 cm, so the script says "about 18 centimeters". Florida Museum of Natural History, Smilodon
// fatalis page: over 2,000 skulls from the La Brea Tar Pits (Wikipedia: over 2,000 individuals). Manzuetti, A. et al. (2020):
// Smilodon populator averaged over 400 kg (not used). Smilodon lived until about 10,000 years ago, at the end of the last ice age.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["not a tiger", "18 centimeters"], "The saber-toothed tiger was not a tiger, and its fangs were about 18 centimeters long."),
  S("1", "wonder", ["its own branch"], "Smilodon came from its own branch of the cat family, apart from tigers and lions."),
  S("2", "battle", ["La Brea", "two thousand skulls"], "The La Brea Tar Pits in Los Angeles have given up more than two thousand Smilodon skulls."),
  S("kết", "sad", ["10,000 years"], "The last ones died out about 10,000 years ago, at the end of the last ice age."),
];
