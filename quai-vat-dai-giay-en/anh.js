// The paper layers of "The Biggest Prehistoric Monsters Ever Found". See giay/sinh.js for plate, prop and puppet.
// Every puppet and prop is copied from the Short named above it, with its prompt; the plates of the Shorts are tall, so they
// are generated again at the wide size from the same prompts.
const W = [1536, 864];

module.exports = ({ plate, prop, puppet }) => ({
  // from dunkleosteus-giay-en
  "pg-dunk": puppet("a huge prehistoric armoured fish with no legs, only fins, a massive head covered in thick grey-brown bony plates like a helmet, the mouth open showing smooth sharp bony jaw edges like a beak or shears and no teeth, a stout shark-like body in dark blue-grey paper, small side fins, a crescent tail, swimming, seen exactly from the side", [1536, 640]),
  "pg-ca-nho": puppet("a small primitive prehistoric shark, slim silver-grey paper body, two back fins and a forked tail, swimming, seen exactly from the side", [1024, 512]),
  // from dimetrodon-giay-en
  "pl-permi": plate("A hot dry prehistoric landscape 280 million years ago, layered torn paper: red and orange rocky ground, a shallow muddy river, a few primitive fern-like plants and low conifers, hazy yellow sky, no dinosaurs, no animals.", W),
  "pg-dime": puppet("a Dimetrodon, an extinct sail-backed animal walking low to the ground, a tall curved sail on its back made of long thin spines joined by skin, a big head with a deep jaw and sharp teeth, a long tail, four short legs sprawled out to the sides, its belly close to the ground, seen exactly from the side, not a dinosaur", [1536, 1024]),
  "pg-nguoi": puppet("an adult man hiker standing straight, short hair, a green jacket, grey trousers and brown boots, arms at his sides, seen exactly from the side"),
  // from archelon-giay-en
  "pg-archelon": puppet("an Archelon, a gigantic extinct sea turtle swimming, a very long wide front flipper stretched out, a broad flat leathery shell with ridges along it like a leatherback turtle, a big head with a sharply hooked beak, seen from above at an angle, the whole flipper span visible", [1536, 1024]),
  "pc-xe": prop("a small red family car, a hatchback, seen exactly from the side, wheels on the ground", [1536, 640]),
  // from deinosuchus-giay-en
  "pg-deino": puppet("a gigantic prehistoric crocodile walking on four short legs, a very long low body, a long broad snout with big teeth showing, dark olive paper skin with rows of bony scutes along the back, a long thick tail, not a dinosaur, seen exactly from the side", [1536, 512]),
  "pg-hadro": puppet("a plant-eating duck-billed dinosaur like Edmontosaurus, a bulky body standing on all four legs, a wide flat toothless beak shaped like a duck bill, a small smooth head with no crest, a long thick tail held straight out, green-brown paper skin with pale stripes, seen exactly from the side", [1024, 768]),
  "pc-chuoi": prop("One single ripe yellow banana lying on its side", [768, 512]),
  // from mosasaurus-giay-en
  "pg-mosa": puppet("a Mosasaurus, a huge marine reptile swimming: a long streamlined body, four paddle-shaped flippers, a long tail ending in a downturned fin, a long narrow jaw full of cone-shaped teeth, grey-green scaly skin, seen exactly from the side, not a dinosaur, not a crocodile, not a whale", [1536, 640]),
  "pg-rua": puppet("an ancient sea turtle swimming with its four flippers spread, a brown shell, seen from the side", [1024, 768]),
  "pc-xe-buyt": prop("A long yellow American school bus with black stripes and a row of windows, seen exactly from the side", [1536, 640]),
  // from quetzalcoatlus-giay-en
  "pl-dong": plate("A wide open prehistoric floodplain under a big sky, layered torn paper: pale blue sky with soft cream clouds filling the upper two thirds, low distant blue hills, flat ochre and green ground with a few conifer trees in the lower third.", W),
  "pg-quetz-bay": puppet("a giant pterosaur gliding, not a bird, not a dinosaur, one single head, huge leathery wings spread wide and flat to both sides, a small body with no tail, a long stiff neck and a very long pointed toothless beak pointing to the right, a small crest, cream and rust-brown paper, no feathers, seen from below", [1536, 768]),
  "pg-quetz-dung": puppet("a giant pterosaur standing on four long thin legs like a giraffe, not a bird, not a dinosaur, one single head, the front legs longer than the back legs with the wings folded flat against the front legs, a short body with no tail, a very long upright neck, a long pointed toothless beak, a small crest, cream and rust-brown paper, seen exactly from the side", [768, 1024]),
  "pg-huou": puppet("a giraffe standing, a very long neck, tan paper with brown patches, seen exactly from the side", [768, 1024]),
  "pc-may-bay": prop("A small white single-engine propeller airplane with high wings, seen exactly from the front so both long wings stretch straight out to the sides", [1536, 512]),
  // from titanoboa-giay-en
  "pl-dam": plate("A hot tropical swamp river in a rainforest, layered torn paper: hazy pale yellow-green sky at the top, dense dark green jungle and palm trees along the far bank in the middle, wide still murky green-brown water filling the whole lower half.", W),
  "pg-tran": puppet("a gigantic prehistoric snake, an extremely long and very thick body stretched out flat in a gentle wave along one horizontal line, olive-brown paper skin with dark brown blotches and a pale belly, a broad flat head at the left end with a closed mouth, a tapering tail at the right end, no legs, seen exactly from the side", [1536, 512]),
  "pg-ca": puppet("a large prehistoric lungfish, a long heavy body, olive-grey paper scales, small paddle-shaped fins and a pointed tail, swimming, seen exactly from the side", [1024, 512]),
  "pc-co": prop("A wide clump of tall green reeds and broad tropical leaves growing out of water, seen from the side", [1024, 768]),
  // from paraceratherium-giay-en
  "pl-rung-thua": plate("An open prehistoric woodland in Central Asia, layered torn paper: a warm pale orange sky, distant low brown hills, scattered tall leafy trees and dry yellow grass along the bottom.", W),
  "pg-para": puppet("a gigantic prehistoric hoofed mammal: a massive heavy barrel-shaped body, four very thick tall pillar legs, a long thick neck held forward and up, a long heavy head shaped like a horse head with a smooth rounded nose and no horns, small ears, wrinkled grey-brown paper skin, a short tail, not a giraffe, seen exactly from the side", [1024, 1024]),
  "pg-voi": puppet("an African elephant standing, big ears, long trunk hanging down, grey paper skin, seen exactly from the side", [1024, 768]),
  "pc-cay": prop("One tall acacia-like tree, a long straight brown trunk and a wide flat-topped crown of many small green leaves high at the top", [768, 1024]),
  // from megalodon-dai-giay-en
  "pl-bien": plate("Underwater in the open ocean, layered torn paper bands from bright turquoise at the top to deep navy blue at the bottom, pale light rays from the surface, a few small bubbles, empty water.", W),
  "pg-meg": puppet("a gigantic prehistoric shark, much bulkier than a great white shark, a huge blunt head, dark slate-blue paper back and white belly, a tall triangular back fin, a crescent tail, a slightly open mouth with rows of big triangular teeth, swimming, seen exactly from the side", [1536, 640]),
  "pg-ca-voi": puppet("a small prehistoric baleen whale with a long sleek body, brown-grey paper skin with a pale belly, a small back fin, two flippers and a wide tail fluke, swimming, seen exactly from the side", [1536, 640]),
  "pc-rang": prop("One huge fossil shark tooth standing upright, a broad triangle with finely serrated edges, glossy grey-brown enamel and a dark root at the bottom", [768, 1024]),
  "pc-tay": prop("One open human hand with the palm facing the viewer and the fingers together pointing up, plain skin colour, simple flat paper shapes", [768, 1024]),
  // from livyatan-giay-en
  "pg-livyatan": puppet("a Livyatan, an extinct giant sperm whale swimming with its mouth wide open: a huge blunt box-shaped head, a long lower jaw and an upper jaw both lined with very large cone-shaped teeth, a dark grey body, the tail flukes flat and horizontal like a whale, seen edge-on as a thin flat tail, seen exactly from the side, not a shark, not a crocodile", [1536, 640]),
  "pg-ca-voi-tam": puppet("a small baleen whale swimming, a streamlined grey-brown body with a pale throat with grooves, a small dorsal fin near the tail, a horizontal tail fluke, mouth closed, seen exactly from the side, no teeth", [1536, 640]),
  // from argentavis-giay-en
  "pl-nui": plate("Dry windy foothills of the Andes in Argentina, layered torn paper: a huge pale blue sky with a few white clouds filling the top two thirds, distant blue-grey mountains, golden grassland and low thorny bushes along the bottom.", W),
  "pg-argen-bay": puppet("a gigantic prehistoric vulture-like bird soaring with its enormous broad wings spread straight out to both sides, long finger-like feathers at the wing tips, dark brown paper feathers, a pale ruff around the neck, a bare grey head with a big hooked beak, seen from below and slightly from the side", [1536, 768]),
  "pg-argen-dung": puppet("a gigantic prehistoric vulture-like bird standing on the ground with its wings folded, dark brown paper feathers, a pale ruff around the neck, a bare grey head with a big hooked beak, two strong legs, seen exactly from the side", [768, 1024]),
  // from gigantopithecus-giay-en
  "pl-rung": plate("A tropical rainforest canopy, layered torn paper: tall trees with hanging vines and thick horizontal branches, a soft pale green glow behind, leaves in many shades of green.", W),
  "pg-giganto": puppet("a Gigantopithecus, an extinct giant ape like a huge orangutan, standing upright on its two hind legs, long reddish-brown shaggy fur, long strong arms hanging down, a large face with a heavy brow, seen exactly from the side, not a gorilla, not a human", [768, 1024]),
  "pg-duoi-uoi": puppet("an orangutan sitting on the ground, long reddish-orange shaggy fur, long arms resting on its knees, seen from the side", [1024, 1024]),
  // from megatherium-giay-en
  "pl-dong-co": plate("An ice age grassland under a pale sky, layered torn paper: golden dry grass, low rolling hills, a few bare trees and distant snowy mountains.", W),
  "pg-mega": puppet("a Megatherium, an extinct giant ground sloth walking on all four legs, a heavy pear-shaped body much wider and taller at the hips, very thick hind legs, a thick heavy tail touching the ground, a small head with the round face of a modern sloth with a pale face, dark brown stripes around the eyes like a mask and a small black nose, shaggy brown fur, walking on the outer sides of its front feet with very long curved claws curled inward, seen exactly from the side, not a bear, not a capybara, not a dinosaur", [1536, 1024]),
  "pg-mega-dung": puppet("a Megatherium, an extinct giant ground sloth standing upright on its two very thick hind legs, leaning back on its thick heavy tail like a tripod, a massive pear-shaped body wide at the hips, shaggy brown fur, a small head with the round face of a modern sloth with a pale face, dark brown stripes around the eyes like a mask and a small black nose, looking up, its long front arms raised high above its head with very long curved claws, seen exactly from the side, not a bear, not a dinosaur", [768, 1024]),
  // from smilodon-giay-en
  "pg-smilodon": puppet("a Smilodon sabre-toothed cat walking, one head, a muscular tan lion-like body, a very short stubby bobtail, two long curved upper fangs hanging down from its closed mouth, seen exactly from the side, no stripes", [1536, 1024]),
  "pg-ho": puppet("a tiger walking, orange fur with black stripes, a long tail, mouth closed, seen exactly from the side", [1536, 1024]),
  // from 300-trieu-nam-giay-en, already wide
  "pl-troi": plate("A warm hazy prehistoric sky made of layered torn paper bands from pale teal at the top to soft yellow at the bottom, a few cream paper clouds and a pale sun. No ground, no water, no trees.", W),
  "pl-dem": plate("A night sky above a forest made of layered dark blue and indigo torn paper, many small paper stars and a big pale moon, black tree-top silhouettes along the bottom edge.", W),
});
module.exports.style = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, flat rich colours, soft drop shadows between the paper layers";
