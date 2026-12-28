// The paper layers of the Megalodon against Mosasaurus short, all copied: the animals and the bus from kich-thuoc-giay-en, the sea
// from mosasaurus-giay-en.
// Two teeth the model drew under the belly of pg-meg.png were erased by hand from this copy, and the toes from the
// hind flipper of pg-mosa.png; regenerating those layers brings them back.
module.exports = ({ plate, prop, puppet }) => ({
  "pl-bien": plate("Underwater in the open ocean, layered torn paper bands from bright turquoise at the top to deep navy blue at the bottom, pale light rays from the surface, a few small bubbles, empty water."),
  "pg-meg": puppet("a gigantic prehistoric shark, much bulkier than a great white shark, a huge blunt head, dark slate-blue paper back and white belly, a tall triangular back fin, a crescent tail, a slightly open mouth with rows of big triangular teeth, swimming, seen exactly from the side", [1536, 640]),
  "pg-mosa": puppet("a Mosasaurus, a huge marine reptile swimming: a long streamlined body, four paddle-shaped flippers, a long tail ending in a downturned fin, a long narrow jaw full of cone-shaped teeth, grey-green scaly skin, seen exactly from the side, not a dinosaur, not a crocodile, not a whale", [1536, 640]),
  "pc-xe-buyt": prop("A long yellow American school bus with black stripes and a row of windows, seen exactly from the side", [1536, 640]),
});
module.exports.style = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, flat rich colours, soft drop shadows between the paper layers";
