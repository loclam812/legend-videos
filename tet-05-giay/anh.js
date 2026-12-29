// The layers of "Tết này ba có về không?", episode 5. The family, the road and the lamp are copied from episodes 1 to 4
// with their prompts; the new poses are made from the same reference puppets (`from`, see giay/sinh.js). Ba's hat is the clue of
// the episode, so its patch is named in every pose of chú Tư.
const WARM = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted warm earthy colours, soft drop shadows between the paper layers, tender and quiet";
// keyed pieces take a flat look: grain in the background would key only partly
const WARM_CUT = "Paper cut-out illustration, bold dark outlines, flat muted warm colours, quiet";
const THAO = "a thin Vietnamese country girl of 11 with a long face, straight black hair tied in one low ponytail, a plain faded blue short-sleeved blouse, long black trousers and bare feet";
const NA = "a small chubby Vietnamese country girl of 6 with a round face, big dark eyes, short black bobbed hair with a straight fringe, a faded yellow short-sleeved shirt, brown shorts and bare feet";
const NOI = "a thin Vietnamese grandmother of 68 with a kind wrinkled face, grey hair pulled back in a small low bun, a plain dark brown long-sleeved southern Vietnamese blouse, loose black trousers and bare feet";
const HAT = "a soft olive green cloth bucket hat with one small square orange patch sewn on its side";
const TU = "a thin tanned Vietnamese construction worker of 35 with a narrow face, thick eyebrows and a thin moustache, a plain faded grey long-sleeved shirt, dark brown trousers and sandals";
module.exports = ({ plate, prop }) => {
  const cut = (what, size = [768, 1024]) => ({ ...prop(what, size), style: WARM_CUT });
  const body = (who) => cut(`One full-body paper puppet, the whole figure visible from head to feet: ${who}, standing with arms hanging, seen from the side. Simple flat shapes`);
  // the same person as in the layer `from`, doing something else
  const again = (from, who, what, size = [1024, 1024]) => ({ ...cut(`The same ${who} as in the reference image, with the same face, the same hair and the same clothes, ${what}. Simple flat shapes`, size), from });
  const thao = (what, size) => again("pg-thao", "girl", what, size);
  const na = (what, size) => again("pg-na", "little girl", what, size);
  const noi = (what, size) => again("pg-noi", "old woman", what, size);
  const tu = (what, size) => again("pg-tu", "man", what, size);
  return {
    "pl-xom": plate("A narrow earth road beside a small canal in a Mekong Delta village at dusk, a small palm-thatched house at the side, coconut palms, a wooden footbridge far away, a wide pale orange sky."),
    "pg-na": body(NA),
    "pg-thao": body(THAO),
    "pg-noi": body(NOI),
    "pc-den": cut("One old Vietnamese kerosene oil lamp with a small brass base and a tall clear glass chimney, a small flame burning inside, seen exactly from the side", [768, 1024]),
    "pg-noi-mo": noi("now shown from the waist up, seen from the side, holding a small folded cream white cotton handkerchief in both hands in front of her chest, looking down at it, thoughtful and sad"),
    "pg-noi-cho": noi("now walking home along a road, wearing a Vietnamese conical palm-leaf hat, one woven market basket hanging from one arm, tired, seen from the side, the whole figure visible"),
    "pg-noi-cuoi": noi("now shown close up from the chest up, facing the viewer, forcing a small gentle smile, her eyes sad and wet"),
    "pg-noi-quyet": again("pg-noi-cuoi", "old woman", "now calm and determined: her eyes dry and steady, looking straight at the viewer, no tears at all, her lips closed in a firm straight line, the same deep wrinkles on her forehead and cheeks, shown close up from the chest up"),
    "pg-na-chay": na("now running fast, both arms swinging, one foot off the ground, laughing, seen exactly from the side, the whole figure visible"),
    "pg-tu": cut(`One full-body paper puppet, the whole figure visible from head to feet: ${TU}, wearing ${HAT}, a worn brown canvas backpack on his back, standing with arms hanging, seen from the side. Simple flat shapes`),
    "pc-non": cut(`${HAT[0].toUpperCase()}${HAT.slice(1)}, alone, nobody wearing it, seen from the side`, [1024, 768]),
    "pg-tu-mat": tu(`now shown close up from the chest up, facing the viewer, still wearing ${HAT}, his eyes turned away to one side, ashamed and uneasy, his mouth a little open`),
    "pg-tu-giau": tu(`now shown from the waist up, facing the viewer, bareheaded with short messy black hair, startled, his eyes wide, both arms behind his back, no hat on his head`),
    "pg-om": tu(`now standing surprised and looking down with both hands half raised, still wearing ${HAT}, while ${NA} hugs him tightly around the waist, her eyes closed, smiling happily; both seen from the side, both whole figures visible`),
    "pg-na-reo": na("now shown close up from the chest up, facing the viewer, shouting with joy, her mouth wide open, one arm raised high and waving"),
    "pg-na-nhin": na("now shown close up from the chest up, facing the viewer, puzzled, looking up, her head tilted a little, one finger pointing up, her mouth a little open"),
    "pg-noi-hoi": again("pg-noi-quyet", "old woman", "now worried and pleading, her eyebrows raised, her mouth open as she asks a question, no tears, shown close up from the chest up"),
  };
};
module.exports.style = WARM;
