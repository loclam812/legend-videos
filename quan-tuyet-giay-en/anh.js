// The paper layers of "The Snowbound Inn". See giay/sinh.js for plate, prop and puppet.
// Wide story: every plate is 1536x864. The footprints (soft and half filled against crisp), the cigarette ends and the puddle
// of melted snow are drawn by code in canh.js, because the whole solution rests on those small exact details.
const W = [1536, 864];

module.exports = ({ plate, prop, puppet }) => ({
  "pl-quan": plate("A lonely old two-storey stone inn with a slate roof and a few warm glowing windows on a bare snowy moor at night, deep snow, dark pine woods behind, a heavy grey sky.", W),
  "pl-tuyet": plate("The outside back wall of an old stone inn at night, one dark office window with its frame open, a wide stretch of smooth deep untouched snow in the front, the edge of a dark pine wood on the left, a pale moon behind clouds.", W),
  "pl-cua-truoc": plate("The front door of an old stone inn at night, a lantern glowing beside the wooden door, a stone step, smooth deep snow in front of the step, no footprints.", W),
  "pl-bep": plate("Inside an old inn kitchen at night, a big black iron stove glowing on the left, a stone floor, a wooden dresser with plates, a small window with snow on the sill, warm dim light.", W),
  "pl-phong": plate("Inside a small plain inn bedroom at night, a narrow wooden bed along the left wall, a candle on a stool, a small window with snow on the sill, whitewashed walls, dim light.", W),
  "pl-van-phong": plate("Inside a small old office at night, a wooden desk with an empty space on it and papers, a chair, shelves of ledgers, a window on the right standing open with snow blowing in on the sill, dim light.", W),

  "pc-hop-tien": prop("One small rectangular black tin cash box with a hinged lid, a brass carrying handle on top and a small keyhole on the front, closed, clean, no snow", [1024, 768]),
  "pc-ung-uot": prop("One pair of worn brown leather ankle boots, dark and soaking wet, standing side by side, seen from the side", [1024, 768]),
  "pc-ung-kho": prop("One pair of old brown leather work boots, completely dry, dull matt leather with a light grey film of dust, no snow, no water, no white spots, standing side by side, seen from the side", [1024, 768]),
  "pc-thung-than": prop("One old black metal coal scuttle full of lumps of black coal", [1024, 1024]),

  "pg-moss": puppet("a stout old innkeeper with a bald head and grey side-whiskers in a waistcoat with rolled-up shirt sleeves and an apron, standing, throwing up his hands, upset face"),
  "pg-hartley": puppet("a tall travelling salesman with a thin moustache in a long brown overcoat and a scarf, standing, holding a cigarette, tired face"),
  "pg-tom": puppet("a young man with messy red hair in a nightshirt sitting up in a narrow wooden bed under a patchwork quilt, a pillow behind him, worried face, seen from the side", [1024, 768]),
  "pg-agnes": puppet("a young maid with brown hair under a white cap in a grey dress and a white apron, standing, holding a duster, calm face"),
});
module.exports.style = "Layered paper cut-out illustration in a 1940s film noir mood, handmade craft paper collage with visible paper grain, bold dark outlines, a palette of deep navy, charcoal and slate grey paper with cold white snow and warm amber lamp-light accents, soft drop shadows between the paper layers";
