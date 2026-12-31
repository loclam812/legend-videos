// The layers of "Chuyện quán net chú Ba", "Cái roi". The cafe and chú Ba are copied from quan-net-04-giay, the four boys and the
// counter from mot-ngay-quan-net-giay, whose anh.js hold their prompts. The father and Đạt are posed from one reference each.
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor, a keyboard and a mouse on it";
const BO = "a lean Vietnamese father of 42 with a square stern clean-shaven face, thick eyebrows, neat short black hair parted at the side, a short-sleeved checked shirt tucked into dark trousers with a belt, and leather sandals";
const DAT = "a skinny Vietnamese schoolboy of 12 with big ears, a round nose, short spiky black hair, a white school shirt with a red scarf round his neck, dark blue shorts and plastic sandals";
module.exports = ({ prop }) => {
  const cut = (what, size = [768, 1024]) => ({ ...prop(what, size), style: GREY_CUT });
  const again = (from, who, what, size = [1024, 1024]) => ({ ...cut(`The same ${who} as in the reference image, with the same face, the same hair and the same clothes, ${what}. Simple flat shapes`, size), from });
  const bo = (what, size) => again("pg-bo-dung", "man", what, size);
  const dat = (what, size) => again("pg-dat-xom", "boy", what, size);
  return {
    "pg-bo-dung": cut(`One full-body paper puppet, the whole figure visible from head to feet: ${BO}, standing angry and upright, holding one long thin yellow bamboo stick in his hand, pointing down, seen exactly from the side. Simple flat shapes`),
    "pg-dat-xom": cut(`One full-body paper puppet, the whole figure visible: ${DAT}, crouching low on the ground, hiding, hugging his knees, his eyes wide with fear, seen exactly from the side. Simple flat shapes`, [1024, 1024]),
    "pg-bo-mat-gian": bo("now shown close up from the chest up, no stick, seen from the side, angry, his eyebrows drawn down and his mouth wide open shouting"),
    "pg-bo-may": bo(`now sitting on ${PC}, no stick, very stiff and awkward, holding the mouse with one hand, his face close to the screen, squinting, seen exactly from the side, the whole desk, monitor and stool visible`),
    "pg-bo-mat-ngo": bo("now shown close up from the chest up, no stick, seen from the side, embarrassed and puzzled, looking down, his eyebrows raised and his mouth a little open as he asks a question"),
    "pg-dat-mat": dat("now shown close up from the chest up, seen from the side, looking up timidly, one hand beside his mouth as he whispers"),
    "pg-dat-may": dat(`now sitting on ${PC}, laughing happily with both hands on the keyboard and the mouse, seen exactly from the side, the whole desk, monitor and stool visible`),
  };
};
module.exports.style = GREY_CUT;
