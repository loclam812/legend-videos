// The layers of "Tết này ba có về không?", episode 2. The people, the room and the road are episode 1's, copied with
// their prompts; the new poses are made from the same reference puppets (`from`, see giay/sinh.js).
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
    "pl-nha": plate("The inside of a poor one-room village house in the Mekong Delta: walls of woven palm leaves and wooden posts, a packed earth floor, a small open window with wooden bars, an empty wall in the middle, warm late afternoon light. The room is empty of furniture."),
    "pl-xom": plate("A narrow earth road beside a small canal in a Mekong Delta village at dusk, a small palm-thatched house at the side, coconut palms, a wooden footbridge far away, a wide pale orange sky."),
    "pl-bep": plate("The kitchen corner of a poor village house in the Mekong Delta in cool grey morning light: a wall of woven palm leaves, a packed earth floor, one small clay stove on the floor at the right, cold and unlit, with grey ash and no fire and no smoke, a blackened pot standing beside it, a small stack of dry firewood. The middle of the floor is empty."),
    "pg-na": body(NA),
    "pg-thao": body(THAO),
    "pg-noi": body(NOI),
    "pg-noi-mat": noi("now shown close up from the chest up, seen from the side, looking down and away, uneasy, her lips pressed together"),
    "pg-thao-so": thao("now shown close up from the chest up, seen from the side, looking down, shocked, her eyes wide and her mouth a little open"),
    "pg-na-hoi": na("now shown close up from the chest up, facing the viewer, looking up with a hopeful questioning face, holding one plain blank white envelope up in front of her chest with both hands"),
    "pg-noi-cuoi": noi("now shown close up from the chest up, facing the viewer, forcing a small gentle smile, her eyes sad and wet"),
    "pg-na-vui": na("now shown close up from the chest up, facing the viewer, beaming with joy, a wide open smile, her eyes bright"),
    "pg-na-chay": na("now running fast, both arms swinging, one foot off the ground, laughing, seen exactly from the side, the whole figure visible"),
    "pg-na-doi": na("now sitting on the ground hugging her knees, waiting, seen exactly from behind, her face not visible, the whole figure visible"),
    "pg-thao-hoi": thao("now shown close up from the chest up, facing the viewer, worried and doubtful, her eyebrows drawn together, her mouth a little open as she asks a question"),
    "pg-noi-bep": noi("now squatting low on the ground with her head bowed and her shoulders hunched, seen exactly from behind, her back to the viewer, her face not visible, the whole figure visible"),
  };
};
module.exports.style = WARM;
