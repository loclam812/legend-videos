// The paper layers of the Megalodon against Dunkleosteus short, all copied: the shark and the sea from megalodon-mosasaurus-giay-en
// (its header says what was erased from the shark), Dunkleosteus from dunkleosteus-giay-en.
// The model gave pg-dunk.png pointed teeth, which Dunkleosteus did not have: in this copy they were painted over by hand with two
// bony blades and the background repainted with giay/nen.js; regenerating the layer brings the teeth back.
module.exports = ({ plate, puppet }) => ({
  "pl-bien": plate("Underwater in the open ocean, layered torn paper bands from bright turquoise at the top to deep navy blue at the bottom, pale light rays from the surface, a few small bubbles, empty water."),
  "pg-meg": puppet("a gigantic prehistoric shark, much bulkier than a great white shark, a huge blunt head, dark slate-blue paper back and white belly, a tall triangular back fin, a crescent tail, a slightly open mouth with rows of big triangular teeth, swimming, seen exactly from the side", [1536, 640]),
  "pg-dunk": puppet("a huge prehistoric armoured fish with no legs, only fins, a massive head covered in thick grey-brown bony plates like a helmet, the mouth open showing smooth sharp bony jaw edges like a beak or shears and no teeth, a stout shark-like body in dark blue-grey paper, small side fins, a crescent tail, swimming, seen exactly from the side", [1536, 640]),
});
module.exports.style = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, flat rich colours, soft drop shadows between the paper layers";
