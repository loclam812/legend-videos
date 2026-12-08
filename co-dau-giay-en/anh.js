// The paper layers of "The Bride Who Never Came Out". See giay/sinh.js for plate, prop and puppet.
// Wide story: every plate is 1536x864. Which hand holds the bouquet and the pen is the key clue, and the model does not get
// hands right on request, so canh.js flips each puppet until the bouquet and the pen sit in the hand the script names.
// pg-vance is copied from hai-dang-giay-en with its prompt repeated, so Inspector Vance looks the same in every case.
const W = [1536, 864];

module.exports = ({ plate, prop, puppet }) => ({
  "pl-dinh-thu": plate("A grand old English country house in the 1930s on a grey summer afternoon, stone walls, tall windows, white wedding ribbons and flowers on the front steps, a gravel drive, tall dark trees, a heavy cloudy sky.", W),
  "pl-sanh": plate("Inside the wide entrance hall of an English country house, a tall closed dark wooden double door at the far end, white wedding flowers in vases, a chequered floor, a staircase on the right, soft grey daylight, no people.", W),
  "pl-thu-vien": plate("Inside an old library of an English country house, tall bookshelves, one tall window with a cushioned window seat below it, a leather armchair, a fireplace, grey daylight through the window, no people.", W),
  "pl-cua-so": plate("A close-up of an old white wooden window frame with a brass latch thickly covered in layers of old white paint, rain on the glass, a dark garden outside, no people.", W),
  "pl-vuon": plate("The back garden of an English country house on a grey afternoon, a gravel path between rose beds leading to a small iron gate in a high stone wall, a wedding marquee on the lawn, no people.", W),
  "pl-phong-co-dau": plate("Inside a pretty bedroom in an English country house, a tall wooden wardrobe standing open and half empty, a dressing table with a mirror, a bed with a white cover, a window with grey daylight, no people.", W),

  "pc-vay": prop("One white lace wedding dress and a long white lace veil, neatly folded together in a pile, seen from above", [1024, 768]),
  "pc-thu": prop("One opened letter on cream paper with a typed bank letterhead and a few lines of text, next to its torn envelope", [1024, 768]),
  "pc-giay": prop("One small folded note card on cream paper, slightly open, with a few lines of neat handwriting in ink", [1024, 768]),
  "pc-may-anh": prop("One old 1930s folding press camera with bellows and a flash bulb reflector", [1024, 768]),

  "pg-co-dau": puppet("a bride in a long white lace wedding dress with a long white lace veil covering her face completely, standing, seen from the front, one arm hanging down at her side holding a small bouquet of white roses low beside her hip, the other arm hanging down empty at her other side, the bouquet clearly on one side only"),
  "pg-lily": puppet("a young woman with dark wavy hair in a long belted travelling coat and a small hat, carrying a small leather suitcase in one hand, walking, a calm determined face"),
  "pg-clara": puppet("a young woman with short red hair in a pale blue bridesmaid's dress, standing, hands together, a pale worried face"),
  "pg-clara-viet": puppet("a young woman with short red hair in a pale blue bridesmaid's dress sitting at a small wooden table, writing on a sheet of paper with a pen, seen from the side", [1024, 768]),
  "pg-hobbs": puppet("an old tall thin butler with grey hair in a black tailcoat and white gloves, standing very straight, a calm blank face"),
  "pg-julian": puppet("a handsome young man with slicked dark hair in a grey morning suit with a white flower in his buttonhole, standing, one hand in his pocket, an uneasy face"),
  "pg-gerald": puppet("a stout old gentleman with white whiskers in a dark three-piece suit with a gold watch chain, leaning on a walking stick, standing, a stern face"),
  "pg-vance": puppet("a woman detective in her forties with short dark hair in a long belted beige trench coat and a dark brimmed hat, standing, holding a small notebook, calm sharp face"),
});
module.exports.style = "Layered paper cut-out illustration in a 1940s film noir mood, handmade craft paper collage with visible paper grain, bold dark outlines, a palette of deep navy, charcoal and slate grey paper with ivory white lace and warm amber lamp-light accents, soft drop shadows between the paper layers";
