// The layers of "Chuyện quán net chú Ba": "Giữ nick". New: the old woman at PC 5 (pg-ba-may); the cafe, the monitor and
// chú Ba are copied from quan-net-01-giay with their prompts repeated here.
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const GAME = "Pre-rendered 2D sprite art of an early 2000s PC game, detailed small shapes, soft shading, earthy warm colours, slightly low resolution";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  return {
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pc-crt": greyCut(prop("an old beige box-shaped CRT computer monitor seen exactly from the front, its screen plain black and empty", [1024, 1024])),
    "pg-chu-ba": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-ba-may": greyCut(prop(`One paper puppet: a small elderly Vietnamese woman of about 65 with grey hair in a bun, a plain floral blouse, sitting very upright on ${PC}, one finger resting on a key, peering at the screen through old glasses, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
    // the game on her screen: the look of an online martial-arts game of the 2000s, our own town and swordsman, no real game's art
    "pl-thanh": { ...plate("A screenshot background of an old 2000s isometric online role-playing game, seen from high above at a diagonal angle: the wide empty stone-paved square of an ancient East Asian walled town, small wooden houses with curved dark tiled roofs around the edges, red paper lanterns, a stone well, a few green trees, a town gate at the top, the middle of the square empty, no interface.", [1024, 768]), style: GAME },
    "pg-hiep-khach": { ...prop("One full-body character sprite from an old 2000s isometric martial-arts online role-playing game, seen from slightly above at a three-quarter angle, the whole figure visible from head to feet: a young ancient swordsman standing still, long black hair tied in a high topknot, flowing blue and white robe with wide sleeves, a dark sash, black boots, a long sword in its sheath on his back", [768, 1024]), style: GAME },
    // the recut of 2026-12-26: two close-ups of her from pg-ba-may, and her son; all three
    // repainted with `node giay/nen.js` and cleaned by hand (specks, a pink lens, pink pockets under the desk)
    "pg-ba-mat": { ...greyCut(prop("The same old woman as in the reference image, with the same face, the same grey hair in a bun, the same glasses and the same floral blouse, now shown close up from the chest up, alone, no computer and no desk, seen from the side facing left, looking at something in front of her with tender sad eyes, mouth closed, her arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-ba-may" },
    "pg-ba-cuoi": { ...greyCut(prop("The same old woman as in the reference image, with the same face, the same grey hair in a bun, the same glasses and the same floral blouse, now shown close up from the chest up, alone, no computer and no desk, seen from the side facing left, a warm happy smile, eyes soft and a little wet, her arms not visible. Simple flat shapes", [1024, 1024])), from: "pg-ba-may" },
    "pg-tung": greyCut(prop(`One paper puppet: a thin 20-year-old Vietnamese man with a very short black crew cut and a tanned face, a plain dark green army shirt and trousers with no badges, sitting on ${PC}, both hands on the keyboard, a surprised happy smile, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
  };
};
