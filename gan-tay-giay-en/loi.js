// "Your body is a fossil" (2026-12-09): the palmaris longus. Mystery format, captions and sound effects.
// Checked on 2026-12-09 (full text unless noted): Yammine, K. (2013), meta-analysis of palmaris longus agenesis: pooled absence
// 20.25 %, from 4.5 % (East Asian) to 41.7 % (Arab) by population; Sebastin, S. J. et al. (2005): no difference in grip or pinch
// strength with or without the tendon; its use as a tendon graft is standard; Aversi-Ferreira, R. A. et al. (2014), BioMed Res Int,
// PMC4016873: "always present in Hylobates, Pongo" (from the literature it cites) and "weaker in terrestrial primates when compared
// to arboreal primates". Never call its absence "evolution in progress".
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "earth";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["thumb", "tendon"], "Press your thumb to your little finger and bend your wrist a little. Do you see a tendon?"),
  S("1", "wonder", ["palmaris longus", "one in five"], "If you see one, that is the palmaris longus. About one in five people have none, though it varies by population."),
  S("2", "battle", ["little or no difference", "Surgeons"], "Missing it makes little or no difference to grip strength. Surgeons often borrow it for repairs."),
  S("kết", "bright", ["Gibbons and orangutans", "tree-living"], "Gibbons and orangutans always have it. One study found it stronger in tree-living primates."),
];
