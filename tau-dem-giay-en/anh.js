// The paper layers of "The Night Train Pearls". See giay/sinh.js for plate, prop and puppet.
// Wide story: every plate is 1536x864. The paper band on the bow and the record by the gramophone are drawn by code in canh.js: the model
// cannot be trusted with a small exact detail, and the record prompt came back as a second gramophone.
const W = [1536, 864];

module.exports = ({ plate, prop, puppet }) => ({
  "pl-tau": plate("An old steam train with glowing carriage windows crossing a tall stone viaduct over a dark valley at night, a big pale moon, white steam trailing from the engine, layered hills and pine trees.", W),
  "pl-khoang": plate("Inside a small old wooden sleeping compartment on a night train, a made-up bed along the left wall with a white pillow and a blanket, polished wood panels, a small brass lamp on the wall, a window on the right showing the dark night outside, an empty small fold-down table under the window.", W),
  "pl-hanh-lang": plate("Inside the long narrow corridor of an old night train, a row of closed wooden compartment doors with small brass numbers along the left side, windows on the right showing the dark night, small warm lamps on the ceiling.", W),
  "pl-toa-an": plate("Inside the dining car of an old night train, tables with white tablecloths and small glowing table lamps, red velvet seats, polished wood, windows showing the dark night outside.", W),

  "pc-hop-trang": prop("One small open jewellery box lined with red velvet, completely empty", [1024, 768]),
  "pc-ngoc": prop("One long necklace of round white pearls lying in a loose curve", [1024, 512]),
  "pc-may-hat": prop("One small old portable wind-up gramophone in a wooden box with a brass horn, a black record on it", [1024, 1024]),
  "pc-vi": prop("One plain wooden violin bow lying flat, seen from the side, long and thin, nothing else", [1536, 256]),
  "pc-hop-dan": prop("One open violin case with a deep blue velvet lining, empty, the lid open", [1024, 768]),
  "pc-thu": prop("One folded letter on cream paper with a printed bank letterhead and a few lines of small writing", [768, 768]),

  "pg-penrose": puppet("an elegant old lady with silver hair in a dark green travelling dress, a fur stole and a small hat, standing, one hand at her throat, shocked face"),
  "pg-briggs": puppet("a stout middle-aged train conductor with a grey moustache in a dark blue uniform with brass buttons and a peaked cap, standing, holding a ticket punch, calm face"),
  "pg-doyle": puppet("a thin businessman with slicked black hair in a grey pinstripe suit, standing, holding a letter in one hand, nervous face"),
  "pg-vane": puppet("a young woman with short dark curly hair in a simple dark red dress, standing, holding a violin in one hand and a bow in the other, calm face"),
});
module.exports.style = "Layered paper cut-out illustration in a 1940s film noir mood, handmade craft paper collage with visible paper grain, bold dark outlines, a palette of deep navy, charcoal and slate grey paper with warm amber lamp-light accents, soft drop shadows between the paper layers";
