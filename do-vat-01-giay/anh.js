// The layers of "Đồ vật tuổi thơ", episode 1. New: the toy itself (pc-thu-ao), in soft pastel paper so the object reads
// first; the classroom and the boy at his desk are copied from Vô Đối episode 24, the home from episode 18, with their
// prompts repeated here.
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
// keyed GREY pieces came back on a grainy dark magenta that keys only partly, so keyed grey pieces get their own look
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const TOY = "Paper cut-out illustration, bold dark outlines, flat soft pastel colours, simple clean shapes";
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const greyCut = (image) => ({ ...image, style: GREY_CUT });
  const toy = (image) => ({ ...image, style: TOY });
  return {
    "pl-lop-hoc": grey(plate("The inside of a Vietnamese secondary school classroom in 2008: rows of old wooden double desks and benches, a green chalkboard at the front, a slow ceiling fan, tall windows with iron bars, afternoon light.")),
    "pl-nha-tuan": grey(plate("The inside of a small poor Vietnamese house in 2008 at night: one narrow room with bare concrete walls and peeling paint, a low wooden table with two plastic stools in the middle, an old standing electric fan, a single fluorescent tube light, an open wooden front door on the left to a dark alley, a paper wall calendar, empty, no people.")),
    "pg-coi-ngoi": greyCut(prop("One paper puppet: a skinny 14-year-old Vietnamese boy sitting on a wooden school bench at an old wooden desk, head bowed low, shoulders hunched, hands in his lap, white school shirt, navy trousers, seen exactly from the side, the whole desk and bench visible. Simple flat shapes", [1024, 1024])),
    "pc-thu-ao": toy(prop("One egg-shaped pale pink plastic toy seen exactly from the front: a small square empty light grey screen in the upper middle, three small round buttons in a row below the screen, a short metal key chain with a ring on top, no writing, no logo", [768, 1024])),
  };
};
