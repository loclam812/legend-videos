// The layers of "Tết này ba có về không?", episode 7. The family, chú Tư, the house and the road are copied from
// episodes 1 to 6 with their prompts; the new poses are made from the same reference puppets (`from`, see giay/sinh.js).
const WARM = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted warm earthy colours, soft drop shadows between the paper layers, tender and quiet";
// keyed pieces take a flat look: grain in the background would key only partly
const WARM_CUT = "Paper cut-out illustration, bold dark outlines, flat muted warm colours, quiet";
const THAO = "a thin Vietnamese country girl of 11 with a long face, straight black hair tied in one low ponytail, a plain faded blue short-sleeved blouse, long black trousers and bare feet";
const NA = "a small chubby Vietnamese country girl of 6 with a round face, big dark eyes, short black bobbed hair with a straight fringe, a faded yellow short-sleeved shirt, brown shorts and bare feet";
const NOI = "a thin Vietnamese grandmother of 68 with a kind wrinkled face, grey hair pulled back in a small low bun, a plain dark brown long-sleeved southern Vietnamese blouse, loose black trousers and bare feet";
const HAT = "a soft olive green cloth bucket hat with one small square orange patch sewn on its side";
const TU = "a thin tanned Vietnamese construction worker of 35 with a narrow face, thick eyebrows and a thin moustache, a plain faded grey long-sleeved shirt, dark brown trousers and sandals";
const SHIRT = "a small new bright red short-sleeved child's T-shirt printed all over with small white flowers";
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
    "pl-nha": plate("The inside of a poor one-room village house in the Mekong Delta: walls of woven palm leaves and wooden posts, a packed earth floor, a small open window with wooden bars, an empty wall in the middle, warm late afternoon light. The room is empty of furniture."),
    "pl-xom": plate("A narrow earth road beside a small canal in a Mekong Delta village at dusk, a small palm-thatched house at the side, coconut palms, a wooden footbridge far away, a wide pale orange sky."),
    "pg-na": body(NA),
    "pg-thao": body(THAO),
    "pg-noi": body(NOI),
    "pg-noi-mo": noi("now shown from the waist up, seen from the side, holding a small folded cream white cotton handkerchief in both hands in front of her chest, looking down at it, thoughtful and sad"),
    "pg-noi-cuoi": noi("now shown close up from the chest up, facing the viewer, forcing a small gentle smile, her eyes sad and wet"),
    "pg-noi-quyet": again("pg-noi-cuoi", "old woman", "now calm and determined: her eyes dry and steady, looking straight at the viewer, no tears at all, her lips closed in a firm straight line, the same deep wrinkles on her forehead and cheeks, shown close up from the chest up"),
    "pg-noi-hoi": again("pg-noi-quyet", "old woman", "now worried and pleading, her eyebrows raised, her mouth open as she asks a question, no tears, shown close up from the chest up"),
    "pg-tu": cut(`One full-body paper puppet, the whole figure visible from head to feet: ${TU}, wearing ${HAT}, a worn brown canvas backpack on his back, standing with arms hanging, seen from the side. Simple flat shapes`),
    "pg-tu-giau": tu(`now shown from the waist up, facing the viewer, bareheaded with short messy black hair, startled, his eyes wide, both arms behind his back, no hat on his head`),
    "pg-tu-cua": tu("now bareheaded with short messy black hair, no hat and no backpack, standing hesitantly with his head bowed low and both hands clasped in front of him, seen from the side, the whole figure visible", [768, 1024]),
    "pg-tu-cui": again("pg-tu-giau", "man", "now shown close up from the chest up, facing the viewer, bareheaded, his head bowed a little, his eyes looking down, guilty and sad, his mouth a little open as he speaks"),
    "pg-na-ao": na(`now beaming with joy, her mouth open in a big smile, proudly holding up ${SHIRT} by its two shoulders in front of her, the whole T-shirt visible and hanging flat, her own yellow sleeves and bare arms visible beside it, shown from the waist up, facing the viewer`),
    "pg-na-mac": na(`now standing and facing the viewer, dressed in ${SHIRT} pulled on over her yellow shirt; the red T-shirt is much too small and too short for her, it ends high above her waist so that the yellow shirt shows below it, and it is tight at the shoulders; both arms hanging, looking down at herself, disappointed, the whole figure visible from head to feet`, [768, 1024]),
    "pg-na-chat": again("pg-na-mac", "little girl", "now shown close up from the waist up, facing the viewer, pulling down the hem of her too small and too short red flowered T-shirt with both hands, the yellow shirt showing below it, her eyebrows raised, sad and disappointed, her mouth a little open"),
    "pg-thao-ao": thao("now standing and holding a small new plain green shirt by its shoulders against her own chest, the shirt clearly too small for her, looking down at it, quiet and sad, the whole figure visible", [768, 1024]),
    "pg-noi-ao": again("pg-noi-mo", "old woman", `now holding ${SHIRT} spread out in both hands in front of her chest, nothing else in her hands, looking down at it, her mouth a little open as she speaks, sad, no earrings, shown from the waist up, seen from the side`),
    "pg-tu-boc": again("pg-tu-cua", "man", "now standing upright and holding out a parcel wrapped in brown paper and tied with string in both hands in front of his chest, seen from the side, the whole figure visible", [768, 1024]),
    "pc-boc": cut(`An opened parcel of brown wrapping paper with loose string, and inside it two small new folded children's shirts side by side: a bright red one with small white flowers and a plain green one, seen from above`, [1024, 768]),
    "pl-ben-xe": plate("The yard of an old Vietnamese intercity bus station around the year 2000 in the early morning haze: a long low waiting shed with a rusty tin roof on the left, an empty wide dusty yard in front, a gate and electric poles far away, a pale yellow sky. No people, no vehicles, no writing."),
    "pc-xe": cut("One old Vietnamese intercity passenger bus of the 1990s, faded blue and cream, a roof rack loaded with baskets and bundles, seen exactly from the side, the whole bus visible, no writing on it", [1024, 768]),
    "pg-ba": cut("One full-body paper puppet, the whole figure visible from head to feet: a lean Vietnamese workman of 38 with short black hair, a faded green long-sleeved shirt, dark trousers and sandals, an old cloth travelling bag over one shoulder, walking away, seen exactly from behind, his face not visible. Simple flat shapes"),
    "pg-ba-nang": again("pg-ba", "man", "in the same faded green shirt, without the bag, seen exactly from behind, only the back of his head visible, leaning on one tall wooden underarm crutch: its padded top is tucked tightly in his right armpit and its foot stands on the ground beside his right foot, his right hand grips its middle handle; his left arm hangs free and empty; only one crutch, no other stick, the whole figure visible from head to feet", [768, 1024]),
  };
};
module.exports.style = WARM;
