// The layers of "Chuyện quán net chú Ba", episode 4. The cafe, the monitor and chú Ba are copied from episode 1 with
// their prompts repeated here. New: the ferry landing, and the boy Sang in six poses. Every pose after the first is
// made from the first as a reference image (`from`, see giay/sinh.js), so his face, cap and clothes hold from pose to
// pose; chú Ba's close-up is made from his standing puppet the same way, and the empty desk from the seated boy with
// the boy taken away. The pictures made from a reference came back on a paler pink: pg-chu-ba-mat, pg-sang-may,
// pg-sang-mat-gian, pg-sang-mat-hieu and pc-ban-trong were repainted with giay/nen.js, and the pale ghost left where
// the boy sat in pc-ban-trong was painted magenta by hand (regenerating a layer undoes both). pl-ben-do keeps seed 8:
// seed 7 moored a rowing boat at the jetty, which would let him row home. Real life only, in grey paper-cut (GREY).
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
const SANG = "a sturdy Vietnamese schoolboy of 16 with a round young face, short black hair under a dark baseball cap worn backwards, a loose faded T-shirt, long dark trousers and plastic sandals";
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  // the same person as in the layer `from`, doing something else
  const again = (from, who, what, size = [768, 1024]) => ({ ...greyCut(prop(`The same ${who} as in the reference image, with the same face, the same hair and the same clothes, ${what}. Simple flat shapes`, size)), from });
  const sang = (what, size) => again("pg-sang-dung", "boy", what, size);
  return {
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pc-crt": greyCut(prop("an old beige box-shaped CRT computer monitor seen exactly from the front, its screen plain black and empty", [1024, 1024])),
    "pg-chu-ba": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-chu-ba-mat": again("pg-chu-ba", "man", "with the same thin moustache, toothpick and white sleeveless undershirt, now shown close up from the chest up, seen from the side facing left, with a small warm smile, looking slightly down", [1024, 1024]),
    "pl-ben-do": grey(plate("A small river ferry landing in a Vietnamese country town at night, seen from the bank looking out over the water: a short wooden jetty with a mooring post at the bottom of the picture, a wide dark calm river filling the middle, the far bank a thin dark line with a few tiny lights near the top, a dark cloudy sky. The water is empty and nothing is tied to the jetty: no boat, no canoe, no ship anywhere.")),
    "pg-sang-dung": greyCut(prop(`One full-body paper puppet, the whole figure visible from head to feet: ${SANG}, standing with his hands in his pockets and a sulky face, seen exactly from the side. Simple flat shapes`, [768, 1024])),
    "pg-sang-may": sang(`now sitting on ${PC}, hunched close to the screen with both hands on the keyboard, playing a game, seen exactly from the side, the whole desk, monitor and stool visible`, [1024, 1024]),
    "pg-sang-gian": sang("now standing and leaning forward, angry, his mouth wide open shouting and his fists clenched at his sides, the whole figure visible from head to feet, seen exactly from the side"),
    "pg-sang-nguong": sang("now standing sheepish, looking down, one hand scratching the back of his head, the whole figure visible from head to feet, seen exactly from the side"),
    "pg-sang-lung": sang("now seen exactly from behind, standing still with his arms hanging, the whole figure visible from head to feet, his face not visible"),
    "pg-sang-mat-gian": sang("now shown close up from the chest up, seen from the side, angry, his eyebrows drawn down and his mouth wide open shouting", [1024, 1024]),
    "pg-sang-mat-hieu": sang("now shown close up from the chest up, seen from the side, out of breath, his eyes wide open and his mouth a little open, as if he has just understood something", [1024, 1024]),
    "pc-ban-trong": { ...greyCut(prop(`The same picture as the reference image with the boy taken away: only ${PC}, the stool empty, nobody in the picture, seen exactly from the side`, [1024, 1024])), from: "pg-sang-may" },
  };
};
