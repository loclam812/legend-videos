// The layers of "Chuyện quán net chú Ba": "Ván cuối". New: the two friends at PCs 7 and 8 (pg-hai-ban) and the bowls
// of phở (pc-pho); the cafe, the monitor and chú Ba are copied from quan-net-01-giay with their prompts repeated here.
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  return {
    "pl-quan-net": grey(plate("The inside of a small cramped Vietnamese internet cafe in 2008 at night: rows of old beige box computer monitors on long wooden desks, plastic stools, tangled cables, a dim fluorescent tube light, a rolling metal shutter door half open to a dark street.")),
    "pc-crt": greyCut(prop("an old beige box-shaped CRT computer monitor seen exactly from the front, its screen plain black and empty", [1024, 1024])),
    "pg-chu-ba": greyCut(prop("One full-body paper puppet, the whole figure visible from head to feet: a stocky Vietnamese man of about 45 who owns a small internet cafe, short black hair, a thin moustache, a toothpick in his mouth, a white sleeveless undershirt, loose grey shorts, plastic flip-flops, standing with arms folded and a sly half smile, seen exactly from the side. Simple flat shapes", [768, 1024])),
    "pg-hai-ban": greyCut(prop("One paper cut-out group: two 17-year-old Vietnamese boys with jet-black hair and young faces sitting side by side on low blue plastic stools at one long wooden desk with two old beige CRT monitors and keyboards, both gripping a computer mouse and staring at their screens, one skinny boy in a striped t-shirt and one bigger boy in a plain white t-shirt, seen exactly from the side, the whole desk and stools visible. Simple flat shapes", [1024, 768])),
    "pc-pho": greyCut(prop("Two bowls of Vietnamese beef noodle soup side by side on a small table, steam rising, a pair of chopsticks across each bowl, seen from the side at a slight angle. Simple flat shapes", [1024, 768])),
  };
};
