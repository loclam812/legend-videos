// The layers of "Đồ vật tuổi thơ": the cassette and the pencil. New: the tape (pc-bang) and the pencil (pc-but-chi), in
// soft pastel paper; the home is copied from do-vat-01-giay with its prompt repeated here.
const GREY = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, muted grey and dull blue-grey colours, soft drop shadows between the paper layers, gloomy and quiet";
const TOY = "Paper cut-out illustration, bold dark outlines, flat soft pastel colours, simple clean shapes";
module.exports = ({ plate, prop }) => {
  const grey = (image) => ({ ...image, style: GREY });
  const toy = (image) => ({ ...image, style: TOY });
  return {
    "pl-nha-tuan": grey(plate("The inside of a small poor Vietnamese house in 2008 at night: one narrow room with bare concrete walls and peeling paint, a low wooden table with two plastic stools in the middle, an old standing electric fan, a single fluorescent tube light, an open wooden front door on the left to a dark alley, a paper wall calendar, empty, no people.")),
    "pc-bang": toy(prop("One audio cassette tape seen exactly from the front, lying flat: a dark grey plastic shell, a plain cream paper label with no writing, a clear rectangular window in the middle showing two empty white round reel hubs with six teeth each and no tape visible, five small screws, no logo", [1024, 768])),
    "pc-but-chi": toy(prop("One plain yellow hexagonal wooden pencil lying horizontally, a sharpened point on the left, a pink eraser in a silver metal band on the right, no writing", [1024, 512])),
  };
};
