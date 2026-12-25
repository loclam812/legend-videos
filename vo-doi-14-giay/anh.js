// The layers of Vô Đối, episode 14 (Lv 53). No new layer: the alley and Tuấn waiting come from episode 13, the rest from
// earlier episodes, with their prompts repeated here. Two looks: the game world in flat neon chibi (CHIBI), real life in
// grey paper-cut (GREY). The recut of 2026-12-25 took more from episodes 15 and 20. Three poses of Tuấn are made
// from pg-tuan-cho as the reference and repainted with `node giay/nen.js`.
const CHIBI = "Flat 2D vector chibi game avatar illustration, big head on a small body with the head about half the body height, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, cute original character design";
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// a plate in CHIBI came back with a chibi figure standing in it, and keyed GREY pieces came back on a grainy dark
// magenta that keys only partly, so plates and keyed grey pieces get their own looks
const GAME_BG = "Flat 2D vector video game background illustration, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, an empty place with no characters and no figures";
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
// new Tuấn pieces ask for black hair and a child's face: the buzz cut alone aged him
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const TUAN_YOUNG = `${TUAN}, thick short jet-black hair, a smooth chubby child's face`;
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
module.exports = ({ plate, prop }) => {
  const game = (image) => ({ ...image, style: CHIBI });
  const grey = (image) => ({ ...image, style: GREY });
  const stage = (image) => ({ ...image, style: GAME_BG });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  const kingPose = (pose) => game(prop(`The same chibi game avatar as in the reference image, with the same face, red cap, sunglasses, gold chain, black hoodie, baggy jeans and red sneakers, now in an energetic dance pose: ${pose}, arms not crossed, whole figure from head to feet, front view`, [768, 1024]));
  return {
    "pl-sanh": stage(plate("The inside of a glossy online dance game lobby room: dark purple walls with glowing cyan and pink neon stripes, a shiny reflective dance floor, a disco ball near the ceiling, big speakers on both sides, bright and empty.")),
    "pg-king": game(prop("One full-body chibi game avatar standing with arms crossed, whole figure from head to feet, front view: a teenage boy with blond hair under a backwards red cap, sunglasses, a gold chain, an oversized black hoodie with gold trim, baggy jeans, red sneakers, arrogant grin", [768, 1024])),
    "pl-ngo": grey(plate("A narrow back alley behind a small Vietnamese internet cafe in 2008 at night: a rusty metal back door left ajar with dim light spilling out, damp mossy concrete walls, tangled electric wires overhead, a single bare yellow light bulb above the door, an old parked motorbike, puddles on the cracked ground, empty, no people.")),
    "pg-tuan-cho": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing leaning back with his shoulders, arms crossed over his chest, head slightly lowered, a serious quiet face, waiting, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-coi-di": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy walking, head down, shoulders hunched, hands in his pockets, white school shirt, navy trousers, worn sandals, a backpack, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-coi-dung": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy standing up straight, chin raised, a calm brave face, arms at his sides, white school shirt, navy trousers, worn sandals, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-king-a": { ...kingPose("one arm raised high pointing to the sky, the other hand on his hip, one knee lifted"), from: "pg-king" },
    "pg-king-b": { ...kingPose("both arms stretched out wide to the sides, legs wide apart, knees bent"), from: "pg-king" },
    "pg-king-c": { ...kingPose("leaning to one side, one fist punching forward, the other arm bent behind him, one leg kicked out to the side"), from: "pg-king" },
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pg-coi-mat-cang": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same black hair and the same white school shirt, now shown close up from the chest up, alone, no computer and no desk, seen from the side facing left, his eyes wide and troubled, his lips pressed together, one drop of sweat on his temple, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-coi-may-nghi" },
    "pg-coi-may-nghi": greyCut(prop(`One paper puppet: a skinny 14-year-old Vietnamese boy sitting on ${PC}, a calm serious thoughtful face, eyes lowered to the keyboard, both hands resting on the keyboard, white school shirt, navy trousers, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-ban-may": greyCut(prop(`One paper puppet: a thin 15-year-old Vietnamese boy with messy shaggy black hair and big round glasses, a plain grey t-shirt and shorts, sitting hunched on ${PC}, grinning widely at his screen while typing, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-tuan-chi": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same short black hair and the same white shirt, the same navy trousers and black sandals, one full-body paper puppet, the whole figure visible from head to feet, now standing and leaning forward, one arm stretched straight out in front of him pointing his finger, the other arm hanging at his side, arms not crossed, a cold threatening stare, mouth slightly open, seen exactly from the side facing left. Simple flat shapes", [768, 1024])), from: "pg-tuan-cho" },
    "pg-tuan-mat-lanh": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same short black hair and the same white shirt, now shown close up from the chest up, seen from the side facing left, a cold serious stare, eyes narrowed, eyebrows lowered, mouth closed, no sweat, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-tuan-cho" },
    "pg-tuan-mat-ngai": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same short black hair and the same white shirt, now shown close up from the chest up, seen from the side facing left, embarrassed, looking down and away, eyebrows raised in the middle, a light blush on his cheek, lips pressed together, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-tuan-cho" },
  };
};
