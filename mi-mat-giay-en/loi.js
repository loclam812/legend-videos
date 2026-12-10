// "Your body is a fossil" (2026-12-09): the third eyelid. Mystery format, captions and sound effects.
// Checked on 2026-12-09: the plica semilunaris is the remnant of the nictitating membrane, which moves sideways across the eye
// (Owen 1866, as quoted in Heralgi, M. M. et al. 2017); Darwin, C., The Descent of Man (2nd ed. 1874, p. 17): the nictitating
// membrane exists in man as "a mere rudiment, called the semilunar fold". The first edition (1871) was not read. Never call it
// useless; make no claim about which primates have one.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "air";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["pink fold", "third eyelid"], "The small pink fold in the inner corner of your eye is a leftover third eyelid."),
  S("1", "wonder", ["Birds", "sweeps sideways"], "Birds, many reptiles and some mammals have a third eyelid that sweeps sideways across the eye."),
  S("2", "battle", ["shrank", "no longer"], "In us it shrank to that small fold. It no longer sweeps across the eye."),
  S("kết", "bright", ["Darwin", "leftovers"], "Darwin listed it among the leftovers in the human body."),
];
