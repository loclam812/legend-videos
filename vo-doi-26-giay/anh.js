// The layers of Vô Đối, episode 26 (Lv 70). New: the school gate (pl-cong-truong) and HotGirl standing in real life
// (pg-gai-dung, the girl of episode 16); the rest are copied from episodes 23 and 24 with their prompts repeated here.
// Real life only, in grey paper-cut (GREY).
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
// new Tuấn pieces ask for black hair and a child's face: the buzz cut alone aged him
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const TUAN_YOUNG = `${TUAN}, thick short jet-black hair, a smooth chubby child's face`;
const GIRL = "a pretty 16-year-old Vietnamese girl with long straight black hair and side-swept bangs, a big flower hair clip, a fitted pink t-shirt, jeans, white sneakers";
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  return {
    "pl-cong-truong": grey(plate("The front gate of a Vietnamese secondary school in 2008 in the late afternoon: a wide open iron gate between two square pillars, a long low wall painted pale yellow, a blank sign board above the gate with no writing, old bicycles parked along the wall, a big leafy tree, a quiet street in front, empty with no people.")),
    "pl-ngo": grey(plate("A narrow back alley behind a small Vietnamese internet cafe in 2008 at night: a rusty metal back door left ajar with dim light spilling out, damp mossy concrete walls, tangled electric wires overhead, a single bare yellow light bulb above the door, an old parked motorbike, puddles on the cracked ground, empty, no people.")),
    "pg-gai-dung": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${GIRL}, standing with both hands holding a small schoolbag strap at her shoulder, head tilted, a hopeful curious smile, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-coi-dung": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy standing up straight, chin raised, a calm brave face, arms at his sides, white school shirt, navy trousers, worn sandals, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-tuan-cho": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing leaning back with his shoulders, arms crossed over his chest, head slightly lowered, a serious quiet face, waiting, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-ban-dung": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese schoolboy with thick messy jet-black hair and a young face, white school shirt, navy trousers, sandals, standing and leaning forward, pointing ahead with one arm stretched out, a nosy excited face, seen exactly from the side. Simple flat shapes", [768, 1024])),
  };
};
