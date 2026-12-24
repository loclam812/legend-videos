// The layers of Vô Đối, episode 20 (Lv 64). KingDance's dance poses and Tuấn playing come from episode 19; new, made from references
// for the recut of 2026-12-24: the three close-ups of faces. The rest are copied from earlier episodes with their prompts
// repeated here. Two looks: the game world in flat neon chibi (CHIBI), real life in grey paper-cut (GREY).
const CHIBI = "Flat 2D vector chibi game avatar illustration, big head on a small body with the head about half the body height, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, cute original character design";
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// a plate in CHIBI came back with a chibi figure standing in it, and keyed GREY pieces came back on a grainy dark
// magenta that keys only partly, so plates and keyed grey pieces get their own looks
const GAME_BG = "Flat 2D vector video game background illustration, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, an empty place with no characters and no figures";
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const FACE = "a 14-year-old boy, spiky black hair swept to one side with a single bright cyan streak, big dark brown eyes, small cyan stud earring in his left ear";
// new Tuấn pieces ask for black hair and a child's face: the buzz cut alone aged him
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const TUAN_YOUNG = `${TUAN}, thick short jet-black hair, a smooth chubby child's face`;
const OUTFIT = "plain white t-shirt, plain grey shorts, white sneakers";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
const GIRL = "a pretty 16-year-old Vietnamese girl with long straight black hair and side-swept bangs, a big flower hair clip, a fitted pink t-shirt, jeans, white sneakers";
module.exports = ({ plate, prop }) => {
  const game = (image) => ({ ...image, style: CHIBI });
  const grey = (image) => ({ ...image, style: GREY });
  const stage = (image) => ({ ...image, style: GAME_BG });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  const head = (mood) => game(prop(`The head only of a chibi game avatar, no neck, no body, front view: ${FACE}, ${mood}`, [768, 768]));
  const body = (pose) => game(prop(`One full-body chibi game avatar ${pose}, whole figure from head to feet, front view: ${FACE}, ${OUTFIT}`, [768, 1024]));
  const kingPose = (pose) => game(prop(`The same chibi game avatar as in the reference image, with the same face, red cap, sunglasses, gold chain, black hoodie, baggy jeans and red sneakers, now in an energetic dance pose: ${pose}, arms not crossed, whole figure from head to feet, front view`, [768, 1024]));
  return {
    "pg-dau-ngau": head("cool confident smirk, one eyebrow raised"),
    "pg-than-dung": body("standing, arms relaxed"),
    "pg-than-a": body("in a dance pose, one arm up pointing to the sky and one knee lifted"),
    "pg-than-b": body("in a dance pose, both arms stretched out wide to the sides, legs apart, knees bent"),
    "pg-than-c": body("in a dance pose, arms crossed over the chest, leaning back, one foot forward"),
    "pl-san-khau": stage(plate("A big glossy dance game stage at night: a shiny reflective floor with glowing coloured tiles, beams of pink, cyan and yellow spotlight from above, a giant dark screen at the back, empty.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pg-tuan-canh": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, sitting on a low blue plastic stool with his arms crossed, leaning forward, narrowed suspicious eyes, watching, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    // pg-coi-may-nghi came back on dull pink and was repainted with `node giay/nen.js`; regenerating it needs that run again
    "pg-coi-may-nghi": greyCut(prop(`One paper puppet: a skinny 14-year-old Vietnamese boy sitting on ${PC}, a calm serious thoughtful face, eyes lowered to the keyboard, both hands resting on the keyboard, white school shirt, navy trousers, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-king": game(prop("One full-body chibi game avatar standing with arms crossed, whole figure from head to feet, front view: a teenage boy with blond hair under a backwards red cap, sunglasses, a gold chain, an oversized black hoodie with gold trim, baggy jeans, red sneakers, arrogant grin", [768, 1024])),
    "pg-king-a": { ...kingPose("one arm raised high pointing to the sky, the other hand on his hip, one knee lifted"), from: "pg-king" },
    "pg-king-b": { ...kingPose("both arms stretched out wide to the sides, legs wide apart, knees bent"), from: "pg-king" },
    "pg-king-c": { ...kingPose("leaning to one side, one fist punching forward, the other arm bent behind him, one leg kicked out to the side"), from: "pg-king" },
    // made from a prompt alone: from pg-tuan-canh as a reference it came back with two monitors, one across his face
    "pg-tuan-choi": greyCut(prop(`One paper puppet: ${TUAN_YOUNG}, sitting on ${PC}, typing with both hands, eyes fixed on his screen, tense, mouth closed, seen exactly from the side, one single monitor, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-tuan-nghe": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same short black hair and the same white shirt, now shown close up from the chest up, seen from the side facing left, his eyes gently closed, eyebrows raised and relaxed, a faint peaceful smile, a round young chubby child face, enjoying music, not angry, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-tuan-canh" },
    "pg-tuan-mat-cang": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same short black hair and the same white shirt, now shown close up from the chest up, seen from the side facing left, eyes wide open staring at a screen, teeth clenched, one drop of sweat on his temple, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-tuan-canh" },
    "pg-coi-mat-cang": { ...greyCut(prop("The same boy as in the reference image, with the same face, the same black hair and the same white school shirt, now shown close up from the chest up, alone, no computer and no desk, seen from the side facing left, his eyes wide and troubled, his lips pressed together, one drop of sweat on his temple, his arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-coi-may-nghi" },
    "pg-gai-may": greyCut(prop(`One paper puppet: ${GIRL}, sitting on ${PC}, smiling at her screen while typing with both hands, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-ban-may": greyCut(prop(`One paper puppet: a thin 15-year-old Vietnamese boy with messy shaggy black hair and big round glasses, a plain grey t-shirt and shorts, sitting hunched on ${PC}, grinning widely at his screen while typing, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
  };
};
