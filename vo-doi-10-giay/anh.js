// The layers of Vô Đối, episode 10 (Lv 45). No new layer: all are copied from earlier episodes with their prompts repeated
// here. Two looks: the game world in flat neon chibi (CHIBI), real life in grey paper-cut (GREY).
const CHIBI = "Flat 2D vector chibi game avatar illustration, big head on a small body with the head about half the body height, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, cute original character design";
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// a plate in CHIBI came back with a chibi figure standing in it, and keyed GREY pieces came back on a grainy dark
// magenta that keys only partly, so plates and keyed grey pieces get their own looks
const GAME_BG = "Flat 2D vector video game background illustration, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, an empty place with no characters and no figures";
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
// new Tuấn pieces ask for black hair and a child's face: the buzz cut alone aged him
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
module.exports = ({ plate, prop }) => {
  const game = (image) => ({ ...image, style: CHIBI });
  const grey = (image) => ({ ...image, style: GREY });
  const stage = (image) => ({ ...image, style: GAME_BG });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  return {
    // Mây_Trắng's avatar: white and pale blue, a cloud motif, a kind face, nothing like HotGirl
    "pg-may-trang": game(prop("One full-body chibi game avatar standing with both hands clasped behind her back and her head tilted, whole figure from head to feet, front view: a teenage girl with long straight silver-white hair and a small cloud-shaped hair clip, a soft pale blue hoodie with a white cloud print, a white pleated skirt, white sneakers, a shy gentle smile", [768, 1024])),
    "pl-san-khau": stage(plate("A big glossy dance game stage at night: a shiny reflective floor with glowing coloured tiles, beams of pink, cyan and yellow spotlight from above, a giant dark screen at the back, empty.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    // the boy at the far PC whom Minh never looks at: not Tuấn, not Minh
    "pg-ban-may": greyCut(prop(`One paper puppet: a thin 15-year-old Vietnamese boy with messy shaggy black hair and big round glasses, a plain grey t-shirt and shorts, sitting hunched on ${PC}, grinning widely at his screen while typing, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-coi-dung": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy standing up straight, chin raised, a calm brave face, arms at his sides, white school shirt, navy trousers, worn sandals, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-king": game(prop("One full-body chibi game avatar standing with arms crossed, whole figure from head to feet, front view: a teenage boy with blond hair under a backwards red cap, sunglasses, a gold chain, an oversized black hoodie with gold trim, baggy jeans, red sneakers, arrogant grin", [768, 1024])),
    // came back on pale pink and was repainted with `node giay/nen.js`; regenerating it needs that run again
    "pg-tuan-may": greyCut(prop(`One paper puppet: ${TUAN}, thick short jet-black hair, a smooth chubby child's face, sitting on ${PC}, grinning wide, one hand on the mouse and the other pointing at his screen, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
  };
};
