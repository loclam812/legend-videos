// The layers of "Đồ vật tuổi thơ": the brick game. New: the handheld itself (pc-may-gach), in soft pastel paper; the
// classroom and the boy at his desk are copied from do-vat-01-giay with their prompts repeated here.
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
    "pg-coi-ngoi": greyCut(prop("One paper puppet: a skinny 14-year-old Vietnamese boy sitting on a wooden school bench at an old wooden desk, head bowed low, shoulders hunched, hands in his lap, white school shirt, navy trousers, seen exactly from the side, the whole desk and bench visible. Simple flat shapes", [1024, 1024])),
    "pc-may-gach": toy(prop("One handheld electronic game console seen exactly from the front, upright rectangle with rounded corners, pale yellow plastic: a large empty plain light grey square screen in the upper half, below it a cross-shaped direction pad on the left and one big round button on the right, four tiny buttons in a row at the bottom, no writing, no logo", [768, 1024])),
  };
};
