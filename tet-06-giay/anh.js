// The layers of "Tết này ba có về không?", episode 6. The family, chú Tư, the hat, the house and the road are copied from
// episodes 1 to 5 with their prompts; the new poses are made from the same reference puppets (`from`, see giay/sinh.js).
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
    "pc-non": cut(`${HAT[0].toUpperCase()}${HAT.slice(1)}, alone, nobody wearing it, seen from the side`, [1024, 768]),
    "pl-gian-giao": plate("A half-built concrete building in a Vietnamese city at dusk with tall bamboo scaffolding lashed with rope in front of it, wooden planks high up, a pile of bricks on the bare ground, an empty wide foreground, heavy grey clouds. No people."),
    "pg-noi-non": again("pg-noi-mo", "old woman", `now holding ${HAT} in both hands in front of her chest, nothing else in her hands, looking down at the patch, puzzled and worried, shown from the waist up, seen from the side`),
    "pg-tu-cua": tu("now bareheaded with short messy black hair, no hat and no backpack, standing hesitantly with his head bowed low and both hands clasped in front of him, seen from the side, the whole figure visible", [768, 1024]),
    "pg-tu-cui": again("pg-tu-giau", "man", "now shown close up from the chest up, facing the viewer, bareheaded, his head bowed a little, his eyes looking down, guilty and sad, his mouth a little open as he speaks"),
    "pg-noi-lang": again("pg-noi-quyet", "old woman", "now grieving quietly, her eyes closed, one hand pressed flat on her chest, her lips closed, shown close up from the chest up"),
    "pg-na-buon": na("now shown close up from the chest up, facing the viewer, looking up, about to cry, her eyebrows raised in worry, her big eyes wet, her mouth a little open"),
    "pg-thao-cui": thao("now standing with her head bowed low, looking at the floor, both hands holding the hem of her blouse, sad, seen from the side, the whole figure visible", [768, 1024]),
  };
};
module.exports.style = WARM;
