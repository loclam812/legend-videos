// The layers of Vô Đối, episode 29 (Lv 79). New: the cafe packed with players (pl-quan-dong) and Minh at chú Ba's counter
// with its PC and cash box (pg-coi-quay); the rest are copied from episodes 26 and 28 with their prompts repeated here.
// Two looks: the game lobby in flat neon (GAME_BG), real life in grey paper-cut (GREY).
// pg-coi-quay came back on dull pink and was repainted with `node giay/nen.js`; regenerating it needs that run again.
const CHIBI = "Flat 2D vector chibi game avatar illustration, big head on a small body with the head about half the body height, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, cute original character design";
const GAME_BG = "Flat 2D vector video game background illustration, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, an empty place with no characters and no figures";
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const TUAN_YOUNG = `${TUAN}, thick short jet-black hair, a smooth chubby child's face`;
const FACE = "a 14-year-old boy, spiky black hair swept to one side with a single bright cyan streak, big dark brown eyes, small cyan stud earring in his left ear";
const OUTFIT = "plain white t-shirt, plain grey shorts, white sneakers";
const GIRL = "a pretty 16-year-old Vietnamese girl with long straight black hair and side-swept bangs, a big flower hair clip, a fitted pink t-shirt, jeans, white sneakers";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  // made from an existing piece as a reference, which keeps the person's face and clothes
  const again = (from, what, size = [1024, 1024]) => ({ ...greyCut(prop(`The same boy as in the reference image, with the same face, the same short jet-black hair and the same white school shirt, ${what}. Simple flat shapes`, size)), from });
  const game = (image) => ({ ...image, style: CHIBI });
  const head = (mood) => game(prop(`The head only of a chibi game avatar, no neck, no body, front view: ${FACE}, ${mood}`, [768, 768]));
  const body = (pose) => game(prop(`One full-body chibi game avatar ${pose}, whole figure from head to feet, front view: ${FACE}, ${OUTFIT}`, [768, 1024]));
  const stage = (image) => ({ ...image, style: GAME_BG });
  return {
    "pl-quan-dong": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night, packed with a big excited crowd of teenage boys and girls seen from behind, standing shoulder to shoulder and leaning over rows of old beige box computer monitors on long wooden desks, some raising their fists, a dim fluorescent tube light on the ceiling, a rolling metal shutter wide open to a dark street.")),
    "pg-coi-quay": greyCut(prop("One paper puppet: a skinny 14-year-old Vietnamese boy with short black hair sitting on a stool behind a small wooden shop counter, a calm little smile, one hand on the keyboard of an old beige CRT monitor on the counter, his other hand holding out a few banknotes, an open tin cash box and glass soft drink bottles on the counter, white school shirt, seen exactly from the side, the whole counter visible. Simple flat shapes", [1024, 1024])),
    "pl-sanh": stage(plate("The inside of a glossy online dance game lobby room: dark purple walls with glowing cyan and pink neon stripes, a shiny reflective dance floor, a disco ball near the ceiling, big speakers on both sides, bright and empty.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pg-tuan-cho": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing leaning back with his shoulders, arms crossed over his chest, head slightly lowered, a serious quiet face, waiting, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-chu-ba": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-tuan-vui": again("pg-tuan-cho", "now standing relaxed with both hands in his trouser pockets, his head up, a big friendly happy smile, the whole figure visible from head to feet, seen exactly from the side", [768, 1024]),
    "pg-tuan-mat-cuoi": again("pg-tuan-cho", "now shown close up from the chest up, seen from the side, a big friendly playful grin showing his teeth, bright cheerful eyes, teasing a good friend, not mean, his arms not visible"),
    "pg-coi-mat": again("pg-coi-quay", "now shown close up from the chest up, alone, no counter, no computer and no money, seen from the side, his eyes a little wide, a small touched smile, his arms not visible"),
    "pg-khach-la": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a tall lanky Vietnamese youth of 18 with spiky dyed light-brown hair, a dark red hooded jacket, ripped jeans and sneakers, leaning forward and shouting with his mouth wide open, both hands in his jacket pockets, a cocky face, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-dau-vui": head("big happy grin"),
    "pg-dau-ngau": head("cool confident smirk, one eyebrow raised"),
    "pg-than-dung": body("standing, arms relaxed"),
    "pg-than-a": body("in a dance pose, one arm up pointing to the sky and one knee lifted"),
    "pg-than-b": body("in a dance pose, both arms stretched out wide to the sides, legs apart, knees bent"),
    "pg-than-c": body("in a dance pose, arms crossed over the chest, leaning back, one foot forward"),
    "pg-king": game(prop("One full-body chibi game avatar standing with arms crossed, whole figure from head to feet, front view: a teenage boy with blond hair under a backwards red cap, sunglasses, a gold chain, an oversized black hoodie with gold trim, baggy jeans, red sneakers, arrogant grin", [768, 1024])),
    "pg-khach": game(prop("One full-body chibi game avatar stumbling off balance, arms flailing, whole figure from head to feet, front view: a chubby teenage boy with a round bowl haircut, big round glasses, a plain green tracksuit, white socks and sandals, a startled face", [768, 1024])),
    "pg-gai-may": greyCut(prop(`One paper puppet: ${GIRL}, sitting on ${PC}, smiling at her screen while typing with both hands, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-ban-may": greyCut(prop(`One paper puppet: a thin 15-year-old Vietnamese boy with messy shaggy black hair and big round glasses, a plain grey t-shirt and shorts, sitting hunched on ${PC}, grinning widely at his screen while typing, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    "pg-chu-ba-mat": { ...greyCut(prop("The same man as in the reference image, with the same face, the same hair and the same clothes, with the same thin moustache, toothpick and white sleeveless undershirt, now shown close up from the chest up, seen from the side facing left, with a small warm smile, looking slightly down. Simple flat shapes", [1024, 1024])), from: "pg-chu-ba" },
  };
};
