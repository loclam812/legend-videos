// The paper layers of "Checkmate for the Wrong Man". See giay/sinh.js for plate, prop and puppet.
// Wide story: every plate is 1536x864. The photographs on the club wall and the close-up board of the castling move are
// drawn by code in canh.js: the twist rests on who holds white, the model does not draw chess positions on request, and the
// generated board came back as a shapeless octagon. The king and rook props stand on the code board. The style drops the
// amber lamp-light words, which leaked small lamps and lace into the props of the last case.
// pg-vance is copied from hai-dang-giay-en with its prompt repeated, so Inspector Vance looks the same in every case.
const W = [1536, 864];

module.exports = ({ plate, prop, puppet }) => ({
  "pl-cau-lac-bo": plate("An old stone gentlemen's club building on a city street at night in the 1930s, rain, tall lit windows, a brass plate by the door, wet cobbles, a street lamp, no people.", W),
  "pl-phong-dau": plate("Inside a grand wood-panelled hall at night, one small chess table with two chairs under a single hanging lamp in the middle, rows of empty chairs for spectators around it, tall dark windows, no people.", W),
  "pl-tuong": plate("A dark wood-panelled wall in an old club room, a long empty stretch of bare panelling, a brass picture rail along the top, a small brass wall lamp at one end, no pictures, no people.", W),
  "pl-quay": plate("Inside the bar of an old club at night, a long polished wooden counter, a glass water jug and clean glasses on a silver tray, shelves of bottles behind, no people.", W),
  "pl-hanh-lang": plate("A long narrow corridor in an old club at night, dark wood panelling, a worn red carpet, closed doors, a tall window at the far end with rain, no people.", W),

  "pc-vua-trang": prop("One single white wooden chess king piece standing upright, a small cross on its top, seen from the side, nothing else", [1024, 768]),
  "pc-xe-trang": prop("One single white wooden chess rook piece standing upright, shaped like a short round castle tower with a flat top cut into square battlements, no ball, no crown, no point on top, seen from the side, nothing else", [1024, 768]),
  "pc-binh": prop("One clear glass water jug and one tall clear drinking glass, both filled with clear see-through pale blue water, standing side by side, nothing else", [1024, 768]),
  "pc-khan": prop("One folded white cotton handkerchief lying flat, nothing else", [1024, 768]),
  "pc-bien-ban": prop("One chess scoresheet on cream paper with two columns of handwritten moves, a pencil lying across it, seen from above, nothing else", [1024, 768]),

  "pg-lund": puppet("a stout grand old man with a neat grey beard and swept-back grey hair in a dark three-piece suit with a silver watch chain, standing, hands behind his back, a proud calm face"),
  "pg-felix": puppet("a thin young man with untidy fair hair in a brown tweed jacket and a knitted tie, standing, arms at his sides, a nervous eager face"),
  "pg-felix-viet": puppet("a thin young man with untidy fair hair in a brown tweed jacket sitting at a small table, bending over a sheet of paper and writing on it with a pencil, seen from the side", [1024, 768]),
  "pg-pell": puppet("a thin elderly man with round spectacles and thin grey hair in a grey cardigan over a white shirt and a bow tie, standing very straight, holding a white handkerchief, a mild polite face"),
  "pg-moss": puppet("a woman in her forties with sharp dark bobbed hair in a tailored dark green suit, standing, arms folded, an angry proud face"),
  "pg-boi": puppet("a young waiter with neat dark hair in a short white jacket and black trousers, standing, holding a silver tray with a water jug, a worried face"),
  "pg-vance": puppet("a woman detective in her forties with short dark hair in a long belted beige trench coat and a dark brimmed hat, standing, holding a small notebook, calm sharp face"),
});
module.exports.style = "Layered paper cut-out illustration in a 1940s film noir mood, handmade craft paper collage with visible paper grain, bold dark outlines, a palette of deep navy, charcoal and slate grey paper with ivory and soft gold accents, soft drop shadows between the paper layers";
