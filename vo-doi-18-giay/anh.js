// The layers of Vô Đối, episode 18 (Lv 60). New: the room of Tuấn's house (pl-nha-tuan); the rest are copied from earlier
// episodes with their prompts repeated here. Real life only, in grey paper-cut (GREY). The recut of 2026-12-26 took more from
// episodes 14, 15 and 20; the blue hair of pg-coi-dung and pg-coi-di was darkened by hand. The recut of
// 2026-12-29 took the stage and the dancing avatars from episode 19.
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
// new Tuấn pieces ask for black hair and a child's face: the buzz cut alone aged him
const CHIBI = "Flat 2D vector chibi game avatar illustration, big head on a small body with the head about half the body height, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, cute original character design";
const GAME_BG = "Flat 2D vector video game background illustration, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, an empty place with no characters and no figures";
const FACE = "a 14-year-old boy, spiky black hair swept to one side with a single bright cyan streak, big dark brown eyes, small cyan stud earring in his left ear";
const OUTFIT = "plain white t-shirt, plain grey shorts, white sneakers";
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
const TUAN_YOUNG = `${TUAN}, thick short jet-black hair, a smooth chubby child's face`;
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  const game = (image) => ({ ...image, style: CHIBI });
  const stage = (image) => ({ ...image, style: GAME_BG });
  const head = (mood) => game(prop(`The head only of a chibi game avatar, no neck, no body, front view: ${FACE}, ${mood}`, [768, 768]));
  const body = (pose) => game(prop(`One full-body chibi game avatar ${pose}, whole figure from head to feet, front view: ${FACE}, ${OUTFIT}`, [768, 1024]));
  const kingPose = (pose) => game(prop(`The same chibi game avatar as in the reference image, with the same face, red cap, sunglasses, gold chain, black hoodie, baggy jeans and red sneakers, now in an energetic dance pose: ${pose}, arms not crossed, whole figure from head to feet, front view`, [768, 1024]));
  return {
    "pl-san-khau": stage(plate("A big glossy dance game stage at night: a shiny reflective floor with glowing coloured tiles, beams of pink, cyan and yellow spotlight from above, a giant dark screen at the back, empty.")),
    "pg-dau-vui": head("big happy grin"),
    "pg-than-a": body("in a dance pose, one arm up pointing to the sky and one knee lifted"),
    "pg-than-b": body("in a dance pose, both arms stretched out wide to the sides, legs apart, knees bent"),
    "pg-king": game(prop("One full-body chibi game avatar standing with arms crossed, whole figure from head to feet, front view: a teenage boy with blond hair under a backwards red cap, sunglasses, a gold chain, an oversized black hoodie with gold trim, baggy jeans, red sneakers, arrogant grin", [768, 1024])),
    "pg-king-a": { ...kingPose("one arm raised high pointing to the sky, the other hand on his hip, one knee lifted"), from: "pg-king" },
    "pg-king-b": { ...kingPose("both arms stretched out wide to the sides, legs wide apart, knees bent"), from: "pg-king" },
    "pg-king-c": { ...kingPose("leaning to one side, one fist punching forward, the other arm bent behind him, one leg kicked out to the side"), from: "pg-king" },
    "pl-nha-tuan": grey(plate("The inside of a small poor Vietnamese house in 2008 at night: one narrow room with bare concrete walls and peeling paint, a low wooden table with two plastic stools in the middle, an old standing electric fan, a single fluorescent tube light, an open wooden front door on the left to a dark alley, a paper wall calendar, empty, no people.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pl-ngo": grey(plate("A narrow back alley behind a small Vietnamese internet cafe in 2008 at night: a rusty metal back door left ajar with dim light spilling out, damp mossy concrete walls, tangled electric wires overhead, a single bare yellow light bulb above the door, an old parked motorbike, puddles on the cracked ground, empty, no people.")),
    "pg-tuan-cho": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing leaning back with his shoulders, arms crossed over his chest, head slightly lowered, a serious quiet face, waiting, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-tuan-dien": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing, holding a small old grey mobile phone to his ear with one hand, the other hand pressed to his forehead, a worried pale face, eyes wide, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-coi-di": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy walking, head down, shoulders hunched, hands in his pockets, white school shirt, navy trousers, worn sandals, a backpack, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-coi-dung": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy standing up straight, chin raised, a calm brave face, arms at his sides, white school shirt, navy trousers, worn sandals, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pc-cap": greyCut(prop("a worn grey school backpack lying on its side, its flap open", [768, 768])),
    "pg-tuan-choi": greyCut(prop(`One paper puppet: ${TUAN_YOUNG}, sitting on ${PC}, typing with both hands, eyes fixed on his screen, tense, mouth closed, seen exactly from the side, one single monitor, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-tuan-mat-lanh": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same short black hair and the same white shirt, now shown close up from the chest up, seen from the side facing left, a cold serious stare, eyes narrowed, eyebrows lowered, mouth closed, no sweat, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-tuan-cho" },
    "pg-tuan-mat-ngai": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same short black hair and the same white shirt, now shown close up from the chest up, seen from the side facing left, embarrassed, looking down and away, eyebrows raised in the middle, a light blush on his cheek, lips pressed together, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-tuan-cho" },
    "pg-coi-may-nghi": greyCut(prop(`One paper puppet: a skinny 14-year-old Vietnamese boy sitting on ${PC}, a calm serious thoughtful face, eyes lowered to the keyboard, both hands resting on the keyboard, white school shirt, navy trousers, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-coi-mat-cang": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same black hair and the same white school shirt, now shown close up from the chest up, alone, no computer and no desk, seen from the side facing left, his eyes wide and troubled, his lips pressed together, one drop of sweat on his temple, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-coi-may-nghi" },
  };
};
