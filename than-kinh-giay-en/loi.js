// "Your body is a fossil" (2026-12-06): the recurrent laryngeal nerve. Mystery format, captions and sound effects.
// Checked on 2026-12-06 (PDF, full text): Wedel, M. J. (2012), "A monument of inefficiency", Acta Palaeontologica Polonica 57(2):
// 251-256: the nerves loop around the aortic arch (left) or the subclavian artery (right) and recur to the larynx; they
// "develop caudal to the aortic arches early in embryonic development... As the heart and its great vessels descend into the
// thorax, the RLNs are dragged along"; the course "is shared by all extant tetrapods"; giraffe necks reach 2.4 m and the
// brainstem-to-larynx path "approaches 5 m in the largest individuals". The popular "4.6 m" figure has no primary source.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["detour", "chest"], "A nerve in your neck takes a detour through your chest."),
  S("1", "wonder", ["voice box", "artery"], "It runs down past your voice box, loops under a big artery near your heart, then climbs back up."),
  S("2", "battle", ["before there is a neck", "dragged along"], "It forms in the early embryo, before there is a neck. As the heart moves down into the chest, the nerve is dragged along."),
  S("kết", "bright", ["four-limbed", "5 m"], "Every four-limbed animal shares this route. In the largest giraffes, the path is nearly 5 m long."),
];
