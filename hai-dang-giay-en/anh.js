// The paper layers of "The Last Light at Gannet Rock". See giay/sinh.js for plate, prop and puppet.
// Wide story: every plate is 1536x864. The four clean screw holes in the door frame and the line in Dr Fenn's log are drawn
// by code in canh.js, because the solution rests on them. The keeper's body is never shown: his cap and watch stand for him.
const W = [1536, 864];

module.exports = ({ plate, prop, puppet }) => ({
  "pl-dao": plate("A tall white stone lighthouse on a small bare rocky island at night in a violent winter storm, huge waves breaking on the rocks, heavy rain, a dark sky, a small cottage and a wooden boathouse at the foot of the tower, the lamp at the top dark.", W),
  "pl-dinh-thap": plate("Inside the lamp room at the top of an old lighthouse at night, a large glass lens in a brass frame in the middle, an iron railing, tall windows streaked with rain, a dark stormy sea outside, an empty wooden floor, no people.", W),
  "pl-cau-thang": plate("Inside an old stone lighthouse tower at night, a narrow iron spiral staircase climbing up to a small wooden door standing half open at the top, a lantern on the wall, cold stone walls, no people.", W),
  "pl-khung-cua": plate("A close-up of the edge of an old painted wooden door frame inside a lighthouse, smooth undamaged wood, an empty pale rectangle where a metal plate used to be, a stone wall beside it, lantern light, no people.", W),
  "pl-nha-thuyen": plate("Inside an old wooden boathouse at night, a rowing boat on the slipway, oars and ropes on the walls, an oil lantern hanging from a beam, rain on a small window, a bench along the wall, no people.", W),
  "pl-nha": plate("Inside a small lighthouse keeper's cottage at night, a wooden table with papers and an oil lamp, two chairs, a stone fireplace with a low fire, a window with rain, no people.", W),
  "pl-vach-da": plate("A rocky cliff top at night in a storm, a small wooden bird hide with a narrow viewing slit on the edge, wild grass bent by the wind, the dark sea below, a tall lighthouse on the far side of the island, no people.", W),
  "pl-kho-luoi": plate("Inside an old fisherman's net shed at night, fishing nets hanging from the beams, coils of rope on the floor, a wooden workbench with tools, a lantern, rain on a small window, no people.", W),

  "pc-dong-ho": prop("One old brass pocket watch lying open, its glass face cracked and smashed, the hands stopped, a short broken chain", [1024, 768]),
  "pc-chot": prop("One old black iron sliding door bolt: a round iron rod in a rectangular iron mounting plate, the plate has four round screw holes at its corners, seen from above, one single object alone, no paper scraps, no other shapes", [1024, 768]),
  "pc-so": prop("One small open notebook with soaked wavy pages and smudged handwriting, a pencil lying across it", [1024, 768]),
  "pc-vit": prop("A wooden-handled screwdriver lying flat with exactly four small shiny brass wood screws in a neat row beside it, seen from above, nothing else, no paper scraps, no other shapes", [1024, 768]),
  "pc-cuon-day": prop("One large coil of thick old rope lying flat", [1024, 768]),
  "pc-mu": prop("One dark navy lighthouse keeper's peaked cap with a small brass badge, lying on its side", [1024, 768]),

  "pg-vance": puppet("a woman detective in her forties with short dark hair in a long belted beige trench coat and a dark brimmed hat, standing, holding a small notebook, calm sharp face"),
  "pg-tom": puppet("a young man with dark curly hair in a thick cream fisherman's sweater and dark trousers, standing, arms at his sides, nervous face"),
  "pg-eliza": puppet("a young woman with fair hair pinned up in a long dark green dress with a grey shawl around her shoulders, standing, hands clasped, worried face"),
  "pg-rees": puppet("a broad old boatman with a grey beard in a yellow oilskin coat and a sou'wester hat, standing, arms folded, gruff face"),
  "pg-fenn": puppet("a thin middle-aged man with round glasses and a moustache in a tweed jacket and a flat cap, binoculars round his neck, standing, holding a notebook, prickly face"),
});
module.exports.style = "Layered paper cut-out illustration in a 1940s film noir mood, handmade craft paper collage with visible paper grain, bold dark outlines, a palette of deep navy, charcoal and slate grey paper with cold white sea foam and warm amber lamp-light accents, soft drop shadows between the paper layers";
