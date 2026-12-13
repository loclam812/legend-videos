// The Megatherium short (2026-12-13), hook format with captions and sound effects.
// Checked on 2026-12-13 by web search (summaries, museum and reference pages, not the full papers): Natural History Museum, London
// (2018): Darwin collected a Megatherium skull at Punta Alta, Argentina, in 1832 (sources differ on the day, so no day is given).
// Brassey & Gardiner (2015), Royal Society Open Science: about 3,700-4,000 kg by a volumetric model, so "about as heavy as an
// elephant" (older estimates of 6-8 t are not used). Naish (2005), Geology Today: about 6 m long (long, not tall; no standing height
// was found in a source, so none is given). Casinos (1996) and Farina & Blanco (1996): it probably reared up on its hind legs and
// tail, debated, hence "scientists think". Bocherens et al. (2017): isotopes say a plant eater. Politis et al. (2019), Science
// Advances: extinct about 12,000 years ago, and the Campo Laborde butchery site (about 12,600 years ago) shows people met it.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "air";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["Charles Darwin", "as heavy as an elephant"], "Charles Darwin dug up a sloth that was about as heavy as an elephant."),
  S("1", "wonder", ["six meters", "huge claws"], "Megatherium was a ground sloth about six meters long, with huge claws on its hands."),
  S("2", "calm", ["hind legs", "leaves"], "Scientists think it reared up on its hind legs to pull down branches and eat the leaves."),
  S("kết", "bright", ["twelve thousand years", "first people"], "It lived in South America until about twelve thousand years ago, and the first people there met it."),
];
