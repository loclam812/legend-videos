// The layers of Vô Đối, episode 3 (Lv 12). Shared layers are copied from vo-doi-01-giay/anh/ and vo-doi-02-giay/anh/ with their prompts repeated here. Two looks: the game world in flat neon chibi (CHIBI), real life in grey
// paper-cut (GREY). The avatar is modular: one head set reused in every episode, pasted by canh.js over the head of
// each body, so the face never drifts between generations.
const CHIBI = "Flat 2D vector chibi game avatar illustration, big head on a small body with the head about half the body height, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, cute original character design";
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// a plate in CHIBI came back with a chibi figure standing in it, and keyed GREY pieces came back on a grainy dark
// magenta that keys only partly, so plates and keyed grey pieces get their own looks
const GAME_BG = "Flat 2D vector video game background illustration, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, an empty place with no characters and no figures";
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const FACE = "a 14-year-old boy, spiky black hair swept to one side with a single bright cyan streak, big dark brown eyes, small cyan stud earring in his left ear";
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const OUTFIT = "plain white t-shirt, plain grey shorts, white sneakers";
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
    "pg-dau-buon": head("sad face, eyes looking down"),
    "pg-than-dung": body("standing, arms relaxed"),
    "pg-than-a": body("in a dance pose, one arm up pointing to the sky and one knee lifted"),
    "pg-than-b": body("in a dance pose, both arms stretched out wide to the sides, legs apart, knees bent"),
    "pg-than-c": body("in a dance pose, arms crossed over the chest, leaning back, one foot forward"),
    "pl-san-khau": stage(plate("A big glossy dance game stage at night: a shiny reflective floor with glowing coloured tiles, beams of pink, cyan and yellow spotlight from above, a giant dark screen at the back, empty.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pl-lop-hoc": grey(plate("The inside of a Vietnamese secondary school classroom in 2008: rows of old wooden double desks and benches, a green chalkboard at the front, a slow ceiling fan, tall windows with iron bars, afternoon light.")),
    "pc-crt": greyCut(prop("an old beige box-shaped CRT computer monitor seen exactly from the front, its screen plain black and empty", [1024, 1024])),
    "pg-coi-di": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy walking, head down, shoulders hunched, hands in his pockets, white school shirt, navy trousers, worn sandals, a backpack, seen exactly from the side. Simple flat shapes", [768, 1024])),
    // Tuấn is KingDance in real life; all his pieces repeat one description so he looks the same. pg-tuan-dung,
    // pg-coi-ngoi and pg-coi-so came back on pale pink and were repainted with `node giay/nen.js`; regenerating them needs
    // that run again
    "pg-tuan-dung": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN}, standing with a mocking grin, one arm swung out to the side as if he has just shoved something off a desk, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-coi-ngoi": greyCut(prop("One paper puppet: a skinny 14-year-old Vietnamese boy sitting on a wooden school bench at an old wooden desk, head bowed low, shoulders hunched, hands in his lap, white school shirt, navy trousers, seen exactly from the side, the whole desk and bench visible. Simple flat shapes", [1024, 1024])),
    "pg-coi-so": greyCut(prop("One paper puppet: a skinny 14-year-old Vietnamese boy sitting on a wooden school bench at an old wooden desk, frozen in panic, eyes wide open, a drop of sweat on his forehead, both hands gripping the edge of the desk, white school shirt, navy trousers, seen exactly from the side, the whole desk and bench visible. Simple flat shapes", [1024, 1024])),
    "pg-coi-dung": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese boy standing up straight, chin raised, a calm brave face, arms at his sides, white school shirt, navy trousers, worn sandals, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-chu-ba": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pl-pho": grey(plate("A narrow Vietnamese street at dawn in 2008: a small glass-fronted banh mi street cart with a gas lamp and a stack of baguettes on the pavement, low shop houses with rolled-down metal shutters, tangled electric wires overhead, parked motorbikes, empty and quiet.")),
  };
};
