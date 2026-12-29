// The layers of "Tết này ba có về không?", episode 3. The people, the room and the meal are copied from episodes 1 and 2
// with their prompts; the new poses are made from the same reference puppets (`from`, see giay/sinh.js).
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
    "pg-na": body(NA),
    "pg-thao": body(THAO),
    "pg-noi": body(NOI),
    "pc-mam": cut("A round low wooden tray table with a simple Vietnamese country meal on it: a plate of one small braised fish, a bowl of vegetable soup, a small pot of rice, seen from the side and slightly above", [1024, 768]),
    "pc-den": cut("One old Vietnamese kerosene oil lamp with a small brass base and a tall clear glass chimney, a small flame burning inside, seen exactly from the side", [768, 1024]),
    "pg-na-an": na("now sitting cross-legged on the floor, holding a rice bowl in one hand and chopsticks in the other, seen from the side, the whole figure visible"),
    "pg-thao-an": thao("now sitting cross-legged on the floor, holding a rice bowl and chopsticks, looking up with a questioning face, seen from the side, the whole figure visible"),
    "pg-noi-an": noi("now sitting cross-legged on the floor, holding a rice bowl, her eyes turned down and away, seen from the side, the whole figure visible"),
    "pg-na-hoi": na("now shown close up from the chest up, facing the viewer, looking up with a hopeful questioning face, holding one plain blank white envelope up in front of her chest with both hands"),
    "pg-na-vui": na("now shown close up from the chest up, facing the viewer, beaming with joy, a wide open smile, her eyes bright"),
    "pg-thao-so": thao("now shown close up from the chest up, seen from the side, looking down, shocked, her eyes wide and her mouth a little open"),
    "pg-thao-thuong": thao("now shown close up from the chest up, facing the viewer, a small tender sad smile with her lips closed, her eyes soft and a little wet, her hands not visible"),
    "pg-thao-doc": thao("now shown from the waist up, seen from the side, holding one plain blank white envelope in front of her chest with both hands, looking down at it and reading it closely, serious"),
    "pg-noi-viet": noi("now sitting cross-legged on the floor at a very low small wooden table, bent over one plain blank white sheet of paper on the table, writing on it with a pen in one hand, tired and sad, seen from the side, the whole figure and the whole table visible"),
    "pg-thao-giau": thao("now standing with her back to the viewer, seen exactly from behind, her ponytail down her back, both arms bent behind her back, both hands together at her waist hiding one plain blank white envelope behind her back, shown from the knees up", [768, 1024]),
    "pg-hai-chi-em": thao(`now kneeling on the floor and hugging her little sister tightly, both seen from the side, the whole figures visible; the sister is ${NA}, smiling happily with her eyes closed, her cheek on the older girl's shoulder, while the older girl looks sad over the sister's shoulder, her eyes open`),
  };
};
module.exports.style = WARM;
