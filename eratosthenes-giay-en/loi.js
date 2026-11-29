// Measuring the Earth 1: Eratosthenes. Hook format of the Megalodon Shorts: the claim is on screen at frame 0.
// Figures, from web-search summaries (APS News 2006, Ohio State astronomy notes, Wikipedia "Earth's circumference"), not a primary text:
// - about 240 BC; his own book is lost and the method comes down through later writers, chiefly Cleomedes.
// - at noon on the summer solstice the Sun was said to light the bottom of a well at Syene; at Alexandria a gnomon's shadow
//   gave 1/50 of a circle (7.2 degrees); the cities were taken as 5,000 stadia apart, so 250,000 stadia around.
// - checked on 2026-11-29 against APS News, Ohio State notes and Wikipedia: Cleomedes is the only surviving account of the
//   method; Syene lies a little north of the tropic, so the well story is a simplification.
// - the length of his stadion is debated (roughly 148 to 185 m), so how accurate he was is debated too.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "song";
const SUBS = false;
const S = (label, mood, ...texts) => ({ label, mood, hot: [], lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", "About 2,200 years ago, a man worked out the size of the whole Earth with a shadow."),
  S("1", "wonder", "At noon on midsummer, the Sun was said to shine straight down a well in Syene, Egypt."),
  S("2", "wonder", "Farther north, in Alexandria, a stick's shadow showed the Sun's angle: about one fiftieth of a circle."),
  S("3", "tense", "The cities were about five thousand stadia apart, so he reckoned the Earth was fifty times that."),
  S("4", "wonder", "That gave about 250,000 stadia. How close that was depends on the length of a stadion, which scholars still debate."),
  S("kết", "bright", "Eratosthenes did it with geometry and a shadow. Follow Into Deep Time for more."),
];
