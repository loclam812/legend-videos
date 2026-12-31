// The layers of "Chuyện quán net chú Ba", "Sổ nợ". The cafe and chú Ba are copied from quan-net-04-giay, the counter and the
// front of the cafe from mot-ngay-quan-net-giay, whose anh.js hold their prompts. Phát is posed from one reference as a boy and
// from another as a grown man.
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gentle and quiet";
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const PHAT = "a lively Vietnamese schoolboy of 13 with a narrow face, a small mole on his cheek, messy black hair falling over his forehead, a faded orange T-shirt, grey shorts and plastic sandals";
const LON = "a tall lean Vietnamese man of 26, clearly a grown adult, with a long narrow jaw, light stubble on his chin, messy black hair falling over his forehead, a light blue long-sleeved buttoned work shirt with a collar, dark long trousers and black shoes";
const ME = "a thin tired Vietnamese mother of 40 with a gentle face, black hair in a low bun, a pointed conical leaf hat, a faded purple flowered blouse, loose black trousers and plastic sandals";
module.exports = ({ plate, prop }) => {
  const cut = (what, size = [768, 1024]) => ({ ...prop(what, size), style: GREY_CUT });
  const again = (from, who, what, size = [1024, 1024]) => ({ ...cut(`The same ${who} as in the reference image, with the same face, the same hair and the same clothes, ${what}. Simple flat shapes`, size), from });
  const lon = (what, size) => again("pg-lon-dung", "man", what, size);
  return {
    "pg-phat-dung": cut(`One full-body paper puppet, the whole figure visible from head to feet: ${PHAT}, standing with a cheeky pleading grin, both hands pressed together in front of his chest, seen exactly from the side. Simple flat shapes`),
    "pg-phat-mat": again("pg-phat-dung", "boy", "now shown close up from the chest up, seen from the side, with a big cheeky pleading grin, both hands pressed together under his chin"),
    "pg-phat-ne": again("pg-phat-dung", "boy", "now sneaking away on tiptoe, bent forward, looking back over his shoulder, worried, one hand hiding his face, the whole figure visible from head to feet, seen from the side", [768, 1024]),
    // not made from the boy: with him as the reference the man came back as a child
    "pg-lon-dung": cut(`One full-body paper puppet with realistic adult proportions, the whole figure visible from head to feet: ${LON}, standing politely, holding a small folded bundle of plain pale banknotes in both hands in front of him, seen exactly from the side. Simple flat shapes`),
    "pg-lon-mat": lon("now shown close up from the chest up, seen from the side, puzzled, his eyebrows raised and his mouth a little open as he asks a question, no money"),
    "pg-lon-tien": lon("now shown from the waist up, seen from the side, his head bowed, looking down at the small bundle of banknotes in his hands, a sad gentle smile, his eyes wet"),
    "pg-me": cut(`One full-body paper puppet, the whole figure visible from head to feet: ${ME}, carrying a woven market basket with green vegetables on one arm, holding out one small folded banknote in her other hand, seen exactly from the side. Simple flat shapes`),
    "pg-ba-gia": { ...cut("The same man as in the reference image, now ten years older: the same face with a few wrinkles, grey hair and a grey thin moustache, no toothpick, a plain white short-sleeved shirt, shown close up from the chest up, seen from the side facing left, a small warm knowing smile. Simple flat shapes", [1024, 1024]), from: "pg-chu-ba-mat" },
    // copied from quan-net-04-giay, where it is made from pg-chu-ba
    "pg-chu-ba-mat": cut("a stocky Vietnamese man of about 45 with short black hair, a thin moustache, a toothpick in his mouth and a white sleeveless undershirt, shown close up from the chest up, seen from the side facing left, with a small warm smile, looking slightly down. Simple flat shapes", [1024, 1024]),
    "pl-nha-ba": { ...plate("The small plain living room of an old Vietnamese man in a country town, daytime: a wooden table and two wooden chairs, a wall with a calendar without writing and an electric fan, an old beige box computer monitor kept on a cabinet in the corner, an open door with soft daylight."), style: GREY },
  };
};
module.exports.style = GREY;
