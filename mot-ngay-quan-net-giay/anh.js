// The layers of "Một ngày ở quán net năm 2008", wide. pg-chu-ba, pg-chu-ba-mat, pc-crt and pc-ban-trong (made there
// from a seated boy) are copied from quan-net-04-giay. The boy on his stool (pg-be-ghe) has no desk: with one, the model
// always put his hands on the keyboard, which the story says he never touches; canh.js sets the empty desk before him. The father and the boy have one reference picture each and every
// other pose is made from it (`from`, see giay/sinh.js), so their faces and clothes hold through the whole day. The
// backdrops follow the light of the day, from a warm morning to a dark night; the figures share one muted look.
const LOOK = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, soft drop shadows between the paper layers";
const MORNING = `${LOOK}, muted warm beige and grey-blue colours, soft golden morning sunlight`;
const DAY = `${LOOK}, muted beige and dull blue-grey colours, plain daylight`;
const DARK = `${LOOK}, very dark blue-grey colours, one shaft of pale daylight, quiet`;
const NIGHT = `${LOOK}, dark muted blue-grey colours, night, quiet`;
const DUSK = `${LOOK}, muted orange and dusty blue colours, late afternoon light`;
// keyed pieces get their own look: the grain and shadows of LOOK come back in the magenta and key only partly
const CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey, beige and dull blue colours, every face and hand in pale grey paper, quiet";
const CAFE = "a small cramped Vietnamese internet cafe in 2008, rows of old beige box computer monitors on long wooden desks, blue plastic stools, tangled cables, a ceiling fan";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
const THANH = "a thin tired Vietnamese factory worker of 38 with short black hair and a kind lined face, a blue factory work shirt with two chest pockets, dark blue work trousers and worn sandals";
const BE = "a small thin Vietnamese boy of 11 with a round face and short black hair under a red baseball cap, a white T-shirt, brown shorts and plastic sandals";
const WIDE = [1536, 864];
const SQUARE = [1024, 1024];
module.exports = ({ plate, prop }) => {
  const place = (style, what) => ({ ...plate(what, WIDE), style });
  const cut = (what, size) => ({ ...prop(`${what}. Simple flat shapes`, size), style: CUT });
  const again = (from, who, what, size = [768, 1024]) => ({ ...cut(`The same ${who} as in the reference image, with the same face, the same hair and the same clothes, ${what}`, size), from });
  const thanh = (what, size) => again("pg-thanh-dung", "man", what, size);
  const be = (what, size) => again("pg-be-dung", "boy", what, size);
  const ba = (what, size) => again("pg-chu-ba", "man", what, size);
  const seated = "seen exactly from the side, the whole desk, monitor and stool visible";
  const standing = "the whole figure visible from head to feet, seen exactly from the side";
  return {
    "pl-cua-quan": place(MORNING, "The front of a small internet cafe on a quiet street of a Vietnamese country town in 2008, seen straight on from across the street: a one-storey house with a wide open doorway under a half raised rolling metal shutter, a blank sign board above it, a tree, electric wires, an empty pavement along the bottom."),
    "pl-quan-sang": place(MORNING, `The inside of ${CAFE}, seen from the back of the room, sunlight pouring in through a wide open doorway in the far wall, all the screens black, an empty tiled floor along the bottom.`),
    "pl-quan-ngay": place(DAY, `The inside of ${CAFE}, seen from the side, one long row of desks and monitors along the back wall, an empty tiled floor filling the bottom third of the picture.`),
    "pl-goc": place(DAY, "The back corner of a small Vietnamese internet cafe in 2008: two bare faded walls meeting, an old poster with no writing, a small barred window high up, loose cables on the wall, an empty tiled floor filling the bottom third. No furniture."),
    "pl-quay": place(DAY, "Behind the counter of a small Vietnamese internet cafe in 2008, seen straight on: a wall with two shelves of plain blank paper packets and plain glass bottles, nothing printed on anything, a key rack, an empty wooden counter top running across the whole bottom quarter of the picture."),
    "pl-mat-dien": place(DARK, `The inside of ${CAFE} during a power cut, seen from the side, every screen black, the room almost dark, one shaft of daylight falling from an open door at the right across the empty floor.`),
    "pl-quan-dem": place(NIGHT, `The inside of ${CAFE} at night, seen from the side, one long row of desks with glowing pale blue screens along the back wall, a dim fluorescent tube light, an empty floor filling the bottom third.`),
    "pl-duong": place(DUSK, "A narrow road beside rice fields at the edge of a Vietnamese country town, seen from the side, small houses and electric poles far away, a big empty sky, the empty road running level across the bottom quarter of the picture."),
    "pc-crt": { ...prop("an old beige box-shaped CRT computer monitor seen exactly from the front, its screen plain black and empty", SQUARE), style: CUT },
    "pg-chu-ba": cut("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side", [768, 1024]),
    "pg-chu-ba-mat": ba("with the same thin moustache, toothpick and white sleeveless undershirt, now shown close up from the chest up, seen from the side facing left, with a small warm smile, looking slightly down", SQUARE),
    "pg-chu-ba-buon": ba("without the toothpick, now shown close up from the chest up, seen from the side facing left, deeply moved and sad, soft wet eyes, his eyebrows raised in the middle, his mouth closed, his arms down out of the picture, looking down", SQUARE),
    "pg-chu-ba-mi": ba("now standing and holding out a bowl of instant noodles in both hands, " + standing),
    "pg-thanh-dung": cut(`One full-body paper puppet, the whole figure visible from head to feet: ${THANH}, standing with his arms hanging, calm, seen exactly from the side`, [768, 1024]),
    "pg-thanh-may": thanh(`now sitting on ${PC}, his back a little bent, one hand on the mouse, looking at the screen, ${seated}`, SQUARE),
    "pg-thanh-ngoi": thanh(`now sitting on ${PC}, both hands resting idle on his thighs, his head lowered, the screen black, ${seated}`, SQUARE),
    "pg-thanh-cuoi": thanh("now shown close up from the chest up, seen from the side, laughing warmly", SQUARE),
    "pg-thanh-mat": thanh("now shown close up from the chest up, seen from the side, sad and lost in thought, his lips pressed together", SQUARE),
    "pg-thanh-doc": thanh("in the same blue shirt, now shown from the waist up, both of his hands raised in front of him holding one small white sheet of paper, his head bowed to read it, seen from the side, exactly two arms", SQUARE),
    "pg-thanh-mu": thanh("in the same blue shirt, now shown from the waist up, both of his hands raised in front of him holding a child's red baseball cap with a visor, looking down at the cap, seen from the side, exactly two arms", SQUARE),
    "pg-thanh-xe": thanh("in the same blue shirt and dark blue trousers, now riding an old black bicycle, both hands on the handlebars, the whole man and the whole bicycle visible, seen exactly from the side", SQUARE),
    "pg-be-dung": cut(`One full-body paper puppet, the whole figure visible from head to feet: ${BE}, standing and hugging a brown cloth bag against his chest with both arms, worried, seen exactly from the side`, [768, 1024]),
    "pg-be-ghe": be("now sitting on a low blue plastic stool with nothing in front of him, no desk and no computer, hugging the brown cloth bag on his lap with both arms, looking straight ahead, the whole figure and the whole stool visible, seen exactly from the side", SQUARE),
    "pg-be-guc": be(`now sitting on ${PC}, his head down on his folded arms on the desk as if asleep, the red cap pulled over his face, the brown cloth bag on his lap, ${seated}`, SQUARE),
    "pg-be-mat": be("now shown close up from the chest up, seen from the side, hugging the brown cloth bag, watching something far away, quiet and longing", SQUARE),
    "pg-be-noi": be("now shown close up from the chest up, seen from the side, without the cap, looking down, about to cry, his mouth a little open", SQUARE),
    "pg-be-dua": be("without the cap, now standing and holding out the brown cloth bag with both hands to give it to someone, " + standing),
    "pg-be-choi": be(`now sitting on ${PC}, playing happily with both hands on the keyboard and a big smile, no bag, ${seated}`, SQUARE),
    "pc-ban-trong": cut(`the same picture as in quan-net-04-giay: only ${PC}, the stool empty, nobody in the picture, seen exactly from the side`, SQUARE),
    "pg-hoc-tro": cut("Four boys, exactly four: four Vietnamese schoolboys of 14 in white school shirts sitting in a row side by side on blue plastic stools behind one long wooden desk with keyboards, all four faces visible, shouting and laughing, seen from the front", [1024, 768]),
    "pg-tron": cut("Four boys, exactly four: four Vietnamese schoolboys of 14 in white school shirts crouching close together in a row, hiding, eyes wide, hands over their mouths, all four faces visible, seen from the front", [1024, 768]),
    "pc-dep": cut("Four pairs of old plastic flip-flops in a row on the ground, seen from the front", [1024, 768]),
    "pg-thay": cut("One full-body paper puppet, the whole figure visible from head to feet: a thin strict Vietnamese schoolteacher of 50 with glasses, grey hair, a neat white short-sleeved shirt tucked into dark trousers and a leather briefcase in one hand, standing, seen exactly from the side", [768, 1024]),
    "pg-me-con": cut("A Vietnamese mother of 40 in flowered house clothes with a rice ladle in one hand, pulling her 13-year-old son along by the ear with the other hand, the boy in a T-shirt and shorts walking bent over behind her, both whole figures visible from head to feet, seen from the side, comic", SQUARE),
    "pg-cau": cut(`One young Vietnamese man of 20 with gelled spiky hair and a loose checked shirt sitting on a low blue plastic stool at a plain wooden computer desk with four wooden legs, an old beige CRT monitor and a keyboard on it, only one stool, typing with a dreamy smile, ${seated}`, SQUARE),
    "pg-co": cut(`One young Vietnamese woman of 20 with a long ponytail and a yellow blouse sitting on ${PC}, typing with a shy smile, ${seated}`, SQUARE),
    "pg-si-tu": cut("One full-body paper puppet, the whole figure visible from head to feet: a Vietnamese girl of 18 in a white shirt and dark trousers with a long black ponytail, standing and clutching a sheet of paper to her chest, nervous, seen exactly from the side", [768, 1024]),
    "pg-si-tu-goi": again("pg-si-tu", "girl", "now shown from the waist up, crying with joy and laughing, holding an old corded telephone receiver to her ear, seen from the side", SQUARE),
    "pg-dam-dong": cut("A small crowd of seven Vietnamese boys and young men standing close together, seen exactly from behind, whole figures visible from head to feet", [1024, 768]),
    "pc-mu": cut("a child's red baseball cap with a visor, lying on its own, seen from the side", [1024, 768]),
    "pc-hop-com": cut("an open rectangular metal lunch box full of white rice with a fried egg and small round pickled eggplants, its lid lying beside it, seen from above at an angle", [1024, 768]),
    "pc-hop-dong": cut("a closed plain rectangular stainless steel lunch box with two clips, its lid completely blank and empty grey metal with no drawing on it, seen from above at an angle", [1024, 768]),
  };
};
