// The layers of "Chuyện quán net chú Ba", episode 1. New: the man at PC 1 typing with one finger (pg-ong-may); the cafe,
// the monitor and chú Ba are copied from Vô Đối (episodes 3 and 25) with their prompts repeated here. Real life only,
// in grey paper-cut (GREY).
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const PC = "a low blue plastic stool at a wooden computer desk with an old beige CRT monitor and a keyboard on it";
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  return {
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pc-crt": greyCut(prop("an old beige box-shaped CRT computer monitor seen exactly from the front, its screen plain black and empty", [1024, 1024])),
    "pg-chu-ba": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-ong-may": greyCut(prop(`One paper puppet: a thin Vietnamese man in his fifties with short grey hair and reading glasses, a faded short-sleeve button shirt, sitting on ${PC}, leaning close to the screen, typing slowly with one finger, seen exactly from the side, the whole desk, monitor and stool visible. Simple flat shapes`, [1024, 1024])),
  };
};
