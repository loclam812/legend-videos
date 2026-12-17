// The layers of Vô Đối, episode 16 (Lv 56). New: HotGirl in real life, at the PC next to Minh's and turned round laughing
// (pg-gai-may, pg-gai-quay); the rest are copied from earlier episodes with their prompts repeated here. Two looks: the
// game world in flat neon chibi (CHIBI), real life in grey paper-cut (GREY).
const CHIBI = "Flat 2D vector chibi game avatar illustration, big head on a small body with the head about half the body height, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, cute original character design";
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
const GIRL = "a pretty 16-year-old Vietnamese girl with long straight black hair and side-swept bangs, a big flower hair clip, a fitted pink t-shirt, jeans, white sneakers";
module.exports = ({ plate, prop }) => {
  const game = (image) => ({ ...image, style: CHIBI });
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  return {
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pg-hotgirl": game(prop("One full-body chibi game avatar standing with one hand on her hip, whole figure from head to feet, front view: a teenage girl with long bright pink twin-tail hair, star hair clips, a sparkly purple crop jacket, a short white pleated skirt, pink platform boots, smug smile", [768, 1024])),
    "pc-crt": greyCut(prop("an old beige box-shaped CRT computer monitor seen exactly from the front, its screen plain black and empty", [1024, 1024])),
    // pg-coi-may came back on pale pink and was repainted with `node giay/nen.js`; regenerating it
    // needs that run again
    "pg-coi-may": greyCut(prop(`One paper puppet: a skinny 14-year-old Vietnamese boy sitting on ${PC}, frozen in panic, eyes wide open, a drop of sweat on his forehead, both hands on the keyboard, white school shirt, navy trousers, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    // pg-gai-may came back on dull pink and was repainted with `node giay/nen.js`; regenerating it needs that run again
    "pg-gai-may": greyCut(prop(`One paper puppet: ${GIRL}, sitting on ${PC}, smiling at her screen while typing with both hands, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-gai-quay": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${GIRL}, sitting on a low blue plastic stool, laughing with one hand over her mouth, her other hand on her knee, seen exactly from the side. Simple flat shapes`, [768, 1024])),
  };
};
