// The layers of "Tết này ba có về không?", episode 4. The people, the house, the kitchen and the road are copied from
// episodes 1 to 3 with their prompts; the new poses are made from the same reference puppets (`from`, see giay/sinh.js).
const WARM = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted warm earthy colours, soft drop shadows between the paper layers, tender and quiet";
// keyed pieces take a flat look: grain in the background would key only partly
const WARM_CUT = "Paper cut-out illustration, bold dark outlines, flat muted warm colours, quiet";
const THAO = "a thin Vietnamese country girl of 11 with a long face, straight black hair tied in one low ponytail, a plain faded blue short-sleeved blouse, long black trousers and bare feet";
const NA = "a small chubby Vietnamese country girl of 6 with a round face, big dark eyes, short black bobbed hair with a straight fringe, a faded yellow short-sleeved shirt, brown shorts and bare feet";
const NOI = "a thin Vietnamese grandmother of 68 with a kind wrinkled face, grey hair pulled back in a small low bun, a plain dark brown long-sleeved southern Vietnamese blouse, loose black trousers and bare feet";
module.exports = ({ plate, prop }) => {
  const cut = (what, size = [768, 1024]) => ({ ...prop(what, size), style: WARM_CUT });
  const body = (who) => cut(`One full-body paper puppet, the whole figure visible from head to feet: ${who}, standing with arms hanging, seen from the side. Simple flat shapes`);
  // the same person as in the layer `from`, doing something else
  const again = (from, who, what, size = [1024, 1024]) => ({ ...cut(`The same ${who} as in the reference image, with the same face, the same hair and the same clothes, ${what}. Simple flat shapes`, size), from });
  const thao = (what, size) => again("pg-thao", "girl", what, size);
  const na = (what, size) => again("pg-na", "little girl", what, size);
  const noi = (what, size) => again("pg-noi", "old woman", what, size);
  return {
    "pl-bep": plate("The kitchen corner of a poor village house in the Mekong Delta in cool grey morning light: a wall of woven palm leaves, a packed earth floor, one small clay stove on the floor at the right, cold and unlit, with grey ash and no fire and no smoke, a blackened pot standing beside it, a small stack of dry firewood. The middle of the floor is empty."),
    "pl-nha": plate("The inside of a poor one-room village house in the Mekong Delta: walls of woven palm leaves and wooden posts, a packed earth floor, a small open window with wooden bars, an empty wall in the middle, warm late afternoon light. The room is empty of furniture."),
    "pl-xom": plate("A narrow earth road beside a small canal in a Mekong Delta village at dusk, a small palm-thatched house at the side, coconut palms, a wooden footbridge far away, a wide pale orange sky."),
    "pg-na": body(NA),
    "pg-thao": body(THAO),
    "pg-noi": body(NOI),
    "pc-den": cut("One old Vietnamese kerosene oil lamp with a small brass base and a tall clear glass chimney, a small flame burning inside, seen exactly from the side", [768, 1024]),
    "pg-noi-cuoi": noi("now shown close up from the chest up, facing the viewer, forcing a small gentle smile, her eyes sad and wet"),
    "pg-na-vui": na("now shown close up from the chest up, facing the viewer, beaming with joy, a wide open smile, her eyes bright"),
    "pg-thao-hoi": thao("now shown close up from the chest up, facing the viewer, worried and doubtful, her eyebrows drawn together, her mouth a little open as she asks a question"),
    "pc-cung": cut("A small low wooden tray with a simple Vietnamese kitchen offering on it: one plate with a whole orange carp fish, one small bowl of sticky rice, one small clay bowl holding three thin upright incense sticks, seen from the side and slightly above", [1024, 768]),
    "pc-khan": cut("One old plain square cotton handkerchief, cream white with a thin brown border, spread open and softly creased, completely empty, nothing on it, seen exactly from above", [1024, 1024]),
    "pg-na-khan": na("now shown close up from the chest up, facing the viewer, her two palms pressed together in prayer in front of her chest, looking up, earnest, her mouth a little open"),
    "pg-na-quy": na("now kneeling on the floor, her two palms pressed together in prayer in front of her chest, her head raised, seen from the side, the whole figure visible"),
    "pg-noi-mo": noi("now shown from the waist up, seen from the side, holding a small folded cream white cotton handkerchief in both hands in front of her chest, looking down at it, thoughtful and sad"),
    "pg-noi-cho": noi("now walking home along a road, wearing a Vietnamese conical palm-leaf hat, one woven market basket hanging from one arm, tired, seen from the side, the whole figure visible"),
    "pg-noi-quyet": again("pg-noi-cuoi", "old woman", "now calm and determined: her eyes dry and steady, looking straight at the viewer, no tears at all, her lips closed in a firm straight line, the same deep wrinkles on her forehead and cheeks, shown close up from the chest up"),
    "pg-noi-di": noi("now sitting cross-legged on the floor beside one small tied cloth travel bundle, one hand resting on the bundle, looking down, small and worried, seen from the side, the whole figure and the whole bundle visible"),
  };
};
module.exports.style = WARM;
