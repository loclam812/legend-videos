// The layers of Vô Đối, episode 30 (Lv 80). New: the four friends seen from behind (pg-bon-ban); the rest are copied from
// episodes 1, 22 and 28 with their prompts repeated here. Two looks: the game world in flat neon chibi (CHIBI), real life
// in grey paper-cut (GREY). pg-bon-ban was repainted with `node giay/nen.js`; regenerating it needs that run again.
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
  // made from an existing piece as a reference, which keeps the person's face and clothes
  const again = (from, what, size = [1024, 1024]) => ({ ...greyCut(prop(`The same boy as in the reference image, with the same face, the same short jet-black hair and the same white school shirt, ${what}. Simple flat shapes`, size)), from });
  const head = (mood) => game(prop(`The head only of a chibi game avatar, no neck, no body, front view: ${FACE}, ${mood}`, [768, 768]));
  const body = (pose) => game(prop(`One full-body chibi game avatar ${pose}, whole figure from head to feet, front view: ${FACE}, ${OUTFIT}`, [768, 1024]));
  return {
    "pg-dau-vui": head("big happy grin"),
    "pg-dau-ngau": head("cool confident smirk, one eyebrow raised"),
    "pg-than-dung": body("standing, arms relaxed"),
    "pg-than-a": body("in a dance pose, one arm up pointing to the sky and one knee lifted"),
    "pg-than-b": body("in a dance pose, both arms stretched out wide to the sides, legs apart, knees bent"),
    "pg-than-c": body("in a dance pose, arms crossed over the chest, leaning back, one foot forward"),
    "pl-san-khau": stage(plate("A big glossy dance game stage at night: a shiny reflective floor with glowing coloured tiles, beams of pink, cyan and yellow spotlight from above, a giant dark screen at the back, empty.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pg-tuan-cho": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing leaning back with his shoulders, arms crossed over his chest, head slightly lowered, a serious quiet face, waiting, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-king": game(prop("One full-body chibi game avatar standing with arms crossed, whole figure from head to feet, front view: a teenage boy with blond hair under a backwards red cap, sunglasses, a gold chain, an oversized black hoodie with gold trim, baggy jeans, red sneakers, arrogant grin", [768, 1024])),
    "pg-than-sao": game(prop(`One full-body chibi game avatar in a victory dance pose, both arms raised high, whole figure from head to feet, front view: ${FACE}, a sparkly white and gold stage jacket covered in small stars, slim black trousers, shiny gold sneakers`, [768, 1024])),
    "pg-chu-ba": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-bon-ban": greyCut(prop("Four Vietnamese teenagers standing side by side in a row, all seen exactly from behind, only their backs and the backs of their heads visible, whole figures from head to feet: on the left a slim girl with long straight black hair, a pink flower hair clip, a pink t-shirt and jeans; next to her a skinny short boy with short black hair, a white school shirt and navy trousers; next to him a big chubby boy with short black hair, an untucked white school shirt and navy trousers; on the right a thin boy with black hair, a pale blue shirt and grey trousers. Simple flat shapes", [1024, 1024])),
    "pg-coi-quay": greyCut(prop("One paper puppet: a skinny 14-year-old Vietnamese boy with short black hair sitting on a stool behind a small wooden shop counter, a calm little smile, one hand on the keyboard of an old beige CRT monitor on the counter, his other hand holding out a few banknotes, an open tin cash box and glass soft drink bottles on the counter, white school shirt, seen exactly from the side, the whole counter visible. Simple flat shapes", [1024, 1024])),
    "pg-tuan-vui": again("pg-tuan-cho", "now standing relaxed with both hands in his trouser pockets, his head up, a big friendly happy smile, the whole figure visible from head to feet, seen exactly from the side", [768, 1024]),
    "pg-tuan-mat-cuoi": again("pg-tuan-cho", "now shown close up from the chest up, seen from the side, a big friendly playful grin showing his teeth, bright cheerful eyes, teasing a good friend, not mean, his arms not visible"),
    "pg-coi-mat": again("pg-coi-quay", "now shown close up from the chest up, alone, no counter, no computer and no money, seen from the side, his eyes a little wide, a small touched smile, his arms not visible"),
    "pg-tuan-may": greyCut(prop(`One paper puppet: ${TUAN}, thick short jet-black hair, a smooth chubby child's face, sitting on ${PC}, grinning wide, one hand on the mouse and the other pointing at his screen, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-coi-may-cuoi": greyCut(prop(`One paper puppet: a skinny 14-year-old Vietnamese boy sitting on ${PC}, smiling shyly at his screen, cheeks slightly flushed, both hands on the keyboard, white school shirt, navy trousers, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-tuan-dung": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN}, standing with a mocking grin, one arm swung out to the side as if he has just shoved something off a desk, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-coi-so": greyCut(prop("One paper puppet: a skinny 14-year-old Vietnamese boy sitting on a wooden school bench at an old wooden desk, frozen in panic, eyes wide open, a drop of sweat on his forehead, both hands gripping the edge of the desk, white school shirt, navy trousers, seen exactly from the side, the whole desk and bench visible. Simple flat shapes", [1024, 1024])),
    "pl-lop-hoc": grey(plate("The inside of a Vietnamese secondary school classroom in 2008: rows of old wooden double desks and benches, a green chalkboard at the front, a slow ceiling fan, tall windows with iron bars, afternoon light.")),
  };
};
