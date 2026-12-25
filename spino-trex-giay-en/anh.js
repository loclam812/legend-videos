// The paper layers of the Spinosaurus against T. rex short, all copied: the two dinosaurs and the hiker from
// kich-thuoc-giay-en, the swamp from deinosuchus-giay-en, the woodland from paraceratherium-giay-en.
// The model drew Spinosaurus with a second tail below the first; it was erased by hand from this copy of pg-spino.png, so
// regenerating that layer brings it back.
module.exports = ({ plate, puppet }) => ({
  "pl-dam": plate("A hot tropical swamp river in a rainforest, layered torn paper: hazy pale yellow-green sky at the top, dense dark green jungle and palm trees along the far bank in the middle, wide still murky green-brown water filling the whole lower half."),
  "pl-rung-thua": plate("An open prehistoric woodland in Central Asia, layered torn paper: a warm pale orange sky, distant low brown hills, scattered tall leafy trees and dry yellow grass along the bottom."),
  "pg-nguoi": puppet("an adult man hiker standing straight, short hair, a green jacket, grey trousers and brown boots, arms at his sides, seen exactly from the side"),
  "pg-trex": puppet("a Tyrannosaurus rex walking, its body and long thick tail held level and straight like a seesaw, a huge deep head with a closed mouth and a few teeth showing, tiny two-fingered arms, two powerful hind legs, dark brown and olive paper skin with a paler belly, seen exactly from the side", [1536, 1024]),
  "pg-spino": puppet("a Spinosaurus walking on two legs, a very tall sail on its back made of long spines joined by skin, a long narrow crocodile-like snout, short arms with claws, a long tail with tall flat spines like a paddle, sandy brown and rust red paper skin, seen exactly from the side", [1536, 1024]),
});
module.exports.style = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, flat rich colours, soft drop shadows between the paper layers";
