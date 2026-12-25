// The layers of "Đồ vật tuổi thơ": the cassette and the pencil. The tape (pc-bang) and the pencil (pc-but-chi), in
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
    // the recut of 2026-12-26: a player and a child, so that the tape is not alone in every shot.
    // pg-be-go and pg-be-canh were repainted with `node giay/nen.js` and cleaned by hand (pink pockets; a third hand on pg-be-canh)
    "pc-dai": toy(prop("One old portable radio cassette player seen exactly from the front, a wide dark grey plastic box with a carry handle on top, one round speaker on the left and one round speaker on the right, an open empty rectangular cassette compartment in the middle, a row of piano-key buttons above it, a long antenna, no writing, no logo", [1024, 768])),
    "pg-be-go": toy(prop("One paper puppet: a 10-year-old Vietnamese boy with short black hair, a white t-shirt and blue shorts, sitting cross-legged on the floor, holding up a big messy tangle of thin brown cassette ribbon in both hands, a shocked upset face, mouth open, the ribbon falling over his knees, front view, whole figure visible. Simple flat shapes", [1024, 1024])),
    "pg-be-canh": { ...toy(prop("The same boy as in the reference image, with the same face, the same black hair, white t-shirt and blue shorts, now lying on his stomach on the floor, chin resting on one hand, the other hand stretched forward with one finger out, listening hard, waiting, no ribbon, seen from the side facing right, whole figure visible. Simple flat shapes", [1024, 768])), from: "pg-be-go" },
  };
};
