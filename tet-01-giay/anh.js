// The layers of "Tết này ba có về không?", episode 1. A serial set in a southern Vietnamese village before Tết 2000:
// Thảo (11), her sister Na (6), their grandmother (Nội) and their father, who works far away. One standing puppet of
// each person comes first and every other pose is made from it as a reference image (`from`, see giay/sinh.js), so
// faces and clothes hold through the ten episodes. Muted warm colours: a memory, lit by an oil lamp.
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
    "pg-na": body(NA),
    "pg-thao": body(THAO),
    "pg-noi": body(NOI),
    "pg-ba": cut("One full-body paper puppet, the whole figure visible from head to feet: a lean Vietnamese workman of 38 with short black hair, a faded green long-sleeved shirt, dark trousers and sandals, an old cloth travelling bag over one shoulder, walking away, seen exactly from behind, his face not visible. Simple flat shapes"),
    "pc-mam": cut("A round low wooden tray table with a simple Vietnamese country meal on it: a plate of one small braised fish, a bowl of vegetable soup, a small pot of rice, seen from the side and slightly above", [1024, 768]),
    "pc-den": cut("One old Vietnamese kerosene oil lamp with a small brass base and a tall clear glass chimney, a small flame burning inside, seen exactly from the side", [768, 1024]),
    "pg-na-mat": na("now shown close up from the chest up, facing the viewer, her eyes wide open and her mouth open, calling out in alarm"),
    "pg-na-an": na("now sitting cross-legged on the floor, holding a rice bowl in one hand and chopsticks in the other, seen from the side, the whole figure visible"),
    "pg-thao-mat": thao("now shown close up from the chest up, seen from the side, worried, one finger held to her lips to ask for silence"),
    "pg-thao-an": thao("now sitting cross-legged on the floor, holding a rice bowl and chopsticks, looking up with a questioning face, seen from the side, the whole figure visible"),
    "pg-thao-quy": thao("now kneeling on the floor and leaning forward, one arm stretched out straight in front of her, reaching, seen exactly from the side, the whole figure visible"),
    "pg-thao-so": thao("now shown close up from the chest up, seen from the side, looking down, shocked, her eyes wide and her mouth a little open"),
    "pg-noi-giau": noi("now bending forward at the waist, both hands pushing a white envelope down in front of her, looking back over her shoulder, seen from the side, the whole figure visible from head to feet"),
    "pg-noi-an": noi("now sitting cross-legged on the floor, holding a rice bowl, her eyes turned down and away, seen from the side, the whole figure visible"),
    "pg-noi-mat": noi("now shown close up from the chest up, seen from the side, looking down and away, uneasy, her lips pressed together"),
    "pg-noi-ngu": noi("now asleep lying on her side on a low wooden plank bed with a white pillow under her head and a thin blanket over her, her back to the viewer, her face not visible, seen exactly from the side, the whole bed with its four short legs visible", [1024, 768]),
    "pc-giuong": { ...cut("The same picture as the reference image with the old woman and the blanket taken away: only the low wooden plank bed with its four short legs and the white pillow, nobody in the picture, seen exactly from the side. Simple flat shapes", [1024, 768]), from: "pg-noi-ngu" },
    "pg-noi-thuc": noi("now shown close up lying down with her cheek on a white pillow, only her head and shoulder visible, awake, both eyes wide open, sad and still", [1024, 768]),
  };
};
module.exports.style = WARM;
