// The layers of Vô Đối, episode 29 (Lv 79). New: the cafe packed with players (pl-quan-dong) and Minh at chú Ba's counter
// with its PC and cash box (pg-coi-quay); the rest are copied from episodes 26 and 28 with their prompts repeated here.
// Two looks: the game lobby in flat neon (GAME_BG), real life in grey paper-cut (GREY).
// pg-coi-quay came back on dull pink and was repainted with `node giay/nen.js`; regenerating it needs that run again.
const GAME_BG = "Flat 2D vector video game background illustration, clean bold dark outlines, flat glossy colours with simple cel shading, bright neon pop palette, an empty place with no characters and no figures";
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const TUAN = "a big chubby 14-year-old Vietnamese schoolboy with a round young boyish face and a short buzz cut, an untucked white school shirt with rolled sleeves, navy trousers, black sandals";
const TUAN_YOUNG = `${TUAN}, thick short jet-black hair, a smooth chubby child's face`;
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  const stage = (image) => ({ ...image, style: GAME_BG });
  return {
    "pl-quan-dong": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night, packed with a big excited crowd of teenage boys and girls seen from behind, standing shoulder to shoulder and leaning over rows of old beige box computer monitors on long wooden desks, some raising their fists, a dim fluorescent tube light on the ceiling, a rolling metal shutter wide open to a dark street.")),
    "pg-coi-quay": greyCut(prop("One paper puppet: a skinny 14-year-old Vietnamese boy with short black hair sitting on a stool behind a small wooden shop counter, a calm little smile, one hand on the keyboard of an old beige CRT monitor on the counter, his other hand holding out a few banknotes, an open tin cash box and glass soft drink bottles on the counter, white school shirt, seen exactly from the side, the whole counter visible. Simple flat shapes", [1024, 1024])),
    "pl-sanh": stage(plate("The inside of a glossy online dance game lobby room: dark purple walls with glowing cyan and pink neon stripes, a shiny reflective dance floor, a disco ball near the ceiling, big speakers on both sides, bright and empty.")),
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pg-tuan-cho": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${TUAN_YOUNG}, standing leaning back with his shoulders, arms crossed over his chest, head slightly lowered, a serious quiet face, waiting, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-chu-ba": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-ban-dung": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a skinny 14-year-old Vietnamese schoolboy with thick messy jet-black hair and a young face, white school shirt, navy trousers, sandals, standing and leaning forward, pointing ahead with one arm stretched out, a nosy excited face, seen exactly from the side. Simple flat shapes", [768, 1024])),
  };
};
