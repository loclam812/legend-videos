// The layers of Vô Đối, episode 18 (Lv 60). New: the room of Tuấn's house (pl-nha-tuan); the rest are copied from earlier
// episodes with their prompts repeated here. Real life only, in grey paper-cut (GREY).
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
// new Tuấn pieces ask for black hair and a child's face: the buzz cut alone aged him
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
const TUAN_YOUNG = `${TUAN}, thick short jet-black hair, a smooth chubby child's face`;
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  return {
    "pl-nha-tuan": grey(plate("The inside of a small poor Vietnamese house in 2008 at night: one narrow room with bare concrete walls and peeling paint, a low wooden table with two plastic stools in the middle, an old standing electric fan, a single fluorescent tube light, an open wooden front door on the left to a dark alley, a paper wall calendar, empty, no people.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pl-ngo": grey(plate("A narrow back alley behind a small Vietnamese internet cafe in 2008 at night: a rusty metal back door left ajar with dim light spilling out, damp mossy concrete walls, tangled electric wires overhead, a single bare yellow light bulb above the door, an old parked motorbike, puddles on the cracked ground, empty, no people.")),
    "pg-tuan-cho": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing leaning back with his shoulders, arms crossed over his chest, head slightly lowered, a serious quiet face, waiting, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-tuan-dien": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing, holding a small old grey mobile phone to his ear with one hand, the other hand pressed to his forehead, a worried pale face, eyes wide, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-coi-di": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy walking, head down, shoulders hunched, hands in his pockets, white school shirt, navy trousers, worn sandals, a backpack, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-coi-dung": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy standing up straight, chin raised, a calm brave face, arms at his sides, white school shirt, navy trousers, worn sandals, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-tuan-may": greyCut(prop(`One paper puppet: ${TUAN}, thick short jet-black hair, a smooth chubby child's face, sitting on ${PC}, grinning wide, one hand on the mouse and the other pointing at his screen, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pc-cap": greyCut(prop("a worn grey school backpack lying on its side, its flap open", [768, 768])),
  };
};
