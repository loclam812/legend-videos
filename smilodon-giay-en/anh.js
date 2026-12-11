// The paper layers of the Smilodon short. The fang ruler and the rows of skulls are drawn by code (the model drew a human or a walrus
// skull). Every seed drew pg-smilodon with a long tail, so the tail of seed 23 was erased by hand and a bobtail painted on;
// regenerating that layer brings the long tail back.
module.exports = ({ plate, prop, puppet }) => ({
  "pl-dong-co": plate("An ice age grassland under a pale sky, layered torn paper: golden dry grass, low rolling hills, a few bare trees and distant snowy mountains."),
  "pl-hac-in": plate("A pool of black sticky tar in a dry grassland at dusk, layered torn paper: shiny black tar with bubbles and a few bones sticking out, golden grass around it, an orange sky."),
  "pg-smilodon": puppet("a Smilodon sabre-toothed cat walking, one head, a muscular tan lion-like body, a very short stubby bobtail, two long curved upper fangs hanging down from its closed mouth, seen exactly from the side, no stripes", [1536, 1024]),
  "pg-ho": puppet("a tiger walking, orange fur with black stripes, a long tail, mouth closed, seen exactly from the side", [1536, 1024]),
});
module.exports.style = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, flat rich colours, soft drop shadows between the paper layers";
