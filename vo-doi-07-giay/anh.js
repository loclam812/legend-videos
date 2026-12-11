// The layers of Vô Đối, episode 7 (Lv 38). Shared layers are copied from earlier episodes with their prompts repeated here. Shared layers are copied from earlier episodes with their prompts repeated
// here. Two looks: the game world in flat neon chibi (CHIBI), real life in grey paper-cut (GREY).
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
module.exports = ({ plate, prop }) => {
  const game = (image) => ({ ...image, style: CHIBI });
  const grey = (image) => ({ ...image, style: GREY });
  const stage = (image) => ({ ...image, style: GAME_BG });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  const head = (mood) => game(prop(`The head only of a chibi game avatar, no neck, no body, front view: ${FACE}, ${mood}`, [768, 768]));
  const body = (pose) => game(prop(`One full-body chibi game avatar ${pose}, whole figure from head to feet, front view: ${FACE}, ${OUTFIT}`, [768, 1024]));
  return {
    "pg-dau-vui": head("big happy grin"),
    "pg-dau-ngau": head("cool confident smirk, one eyebrow raised"),
    "pg-than-dung": body("standing, arms relaxed"),
    "pg-than-a": body("in a dance pose, one arm up pointing to the sky and one knee lifted"),
    "pg-than-b": body("in a dance pose, both arms stretched out wide to the sides, legs apart, knees bent"),
    "pg-than-c": body("in a dance pose, arms crossed over the chest, leaning back, one foot forward"),
    "pg-king": game(prop("One full-body chibi game avatar standing with arms crossed, whole figure from head to feet, front view: a teenage boy with blond hair under a backwards red cap, sunglasses, a gold chain, an oversized black hoodie with gold trim, baggy jeans, red sneakers, arrogant grin", [768, 1024])),
    // Mây_Trắng's avatar: white and pale blue, a cloud motif, a kind face, nothing like HotGirl
    "pg-may-trang": game(prop("One full-body chibi game avatar standing with both hands clasped behind her back and her head tilted, whole figure from head to feet, front view: a teenage girl with long straight silver-white hair and a small cloud-shaped hair clip, a soft pale blue hoodie with a white cloud print, a white pleated skirt, white sneakers, a shy gentle smile", [768, 1024])),
    "pl-sanh": stage(plate("The inside of a glossy online dance game lobby room: dark purple walls with glowing cyan and pink neon stripes, a shiny reflective dance floor, a disco ball near the ceiling, big speakers on both sides, bright and empty.")),
    "pl-san-khau": stage(plate("A big glossy dance game stage at night: a shiny reflective floor with glowing coloured tiles, beams of pink, cyan and yellow spotlight from above, a giant dark screen at the back, empty.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pc-crt": greyCut(prop("an old beige box-shaped CRT computer monitor seen exactly from the front, its screen plain black and empty", [1024, 1024])),
    // pg-tuan-gian, pg-tuan-canh, pg-tuan-may and pg-coi-may came back on pale pink and were repainted with
    // `node giay/nen.js`; regenerating them needs that run again
    "pg-tuan-canh": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, sitting on a low blue plastic stool with his arms crossed, leaning forward, narrowed suspicious eyes, watching, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-tuan-may": greyCut(prop(`One paper puppet: ${TUAN_YOUNG}, sitting on ${PC}, grinning wide, one hand on the mouse and the other pointing at his screen, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-coi-may": greyCut(prop(`One paper puppet: a skinny 14-year-old Vietnamese boy sitting on ${PC}, frozen in panic, eyes wide open, a drop of sweat on his forehead, both hands on the keyboard, white school shirt, navy trousers, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-tuan-cuoi": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing bent over with laughter, mouth wide open, one hand on his belly and the other pointing forward, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-coi-may-cuoi": greyCut(prop(`One paper puppet: a skinny 14-year-old Vietnamese boy sitting on ${PC}, smiling shyly at his screen, cheeks slightly flushed, both hands on the keyboard, white school shirt, navy trousers, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    // the boy at the far PC whom Minh never looks at: not Tuấn, not Minh
    "pg-ban-may": greyCut(prop(`One paper puppet: a thin 15-year-old Vietnamese boy with messy shaggy black hair and big round glasses, a plain grey t-shirt and shorts, sitting hunched on ${PC}, grinning widely at his screen while typing, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
  };
};
