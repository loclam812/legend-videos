// The paper layers of "The Blackout at Gull House". See giay/sinh.js for plate, prop and puppet.
// Wide story: every plate is 1536x864. The clues (candles, wax, the empty frame, the rolled canvas) are drawn by code in canh.js,
// because the model cannot be trusted with small exact details.
const W = [1536, 864];

module.exports = ({ plate, prop, puppet }) => ({
  "pl-nha": plate("A lonely tall old stone house with a slate roof and many dark windows on top of a sea cliff at night, a stormy sky of layered navy and charcoal paper clouds, a rough dark sea below the cliff, slanting rain.", W),
  "pl-phong-tranh": plate("Inside a long old picture gallery at night, an empty dark green panelled wall with a wooden picture rail and nothing hanging on it, a polished dark wooden floor, a tall window on the far right with rain on the glass, dim lamp light.", W),
  "pl-bep": plate("Inside an old country house kitchen at night, a big black iron stove, copper pots hanging on the wall, shelves with jars, a stone floor, a long empty wooden table in the front, warm dim light.", W),
  "pl-phong-khach": plate("Inside an old drawing room at night, a large stone fireplace with a glowing fire on the left, a leather armchair, dark red wallpaper, tall windows with rain on the glass, warm firelight.", W),
  "pl-phong-ngu": plate("Inside a small old bedroom at night, dark blue striped wallpaper, a window with rain on the glass and lightning outside, an empty small wooden bedside table on the right, a wooden floor, dim blue light.", W),

  "pc-tranh-tau": prop("One large painting in a heavy carved gold frame, the painting shows an old sailing ship on rough grey waves", [1024, 768]),
  "pc-nen-trang": prop("One tall plain white wax candle standing in a small brass candle holder, lit, a small warm yellow flame on top", [512, 1024]),
  "pc-nen-xanh": prop("One tall bright green wax candle standing in a small brass candle holder, lit, a small warm yellow flame on top", [512, 1024]),
  "pc-nen-xanh-tan": prop("One short burned-down bright green wax candle in a small brass candle holder, blown out, no flame, green wax drips running down its sides and pooled on the holder, a thin curl of grey smoke rising from the black wick", [512, 768]),
  "pc-sap": prop("Three small round flat drops of glossy bright green candle wax in a row, seen from slightly above, nothing else, no paper, no floor, no other objects", [1024, 512]),
  "pc-khung-trong": prop("One small empty oval picture frame in thin gold, the painting has been cut out of it with a knife so only a narrow ragged torn strip of canvas is left around the inside edge of the frame, the middle is empty", [768, 1024]),
  "pc-cuon-tranh": prop("A painting canvas rolled up tight into a tube and tied with a piece of string, seen from the side, the rolled edge shows a little blue paint", [1024, 512]),
  "pc-chan-dung": prop("One small oval portrait painting in a thin gold frame, the painting shows a young lady with dark hair in a blue dress in front of a plain warm cream painted background that fills the whole oval, nothing behind or around the frame", [768, 1024]),

  "pg-ashby": puppet("an old thin gentleman with white hair and a white moustache in a dark grey three-piece suit, standing, wringing his hands, worried face"),
  "pg-hale": puppet("a stout middle-aged woman cook with rosy cheeks and grey hair in a bun, a white apron over a dark blue dress, standing, holding a big bread knife in one hand, cross face"),
  "pg-rowe": puppet("a tall broad old sea captain with a grey beard and a captain's cap, a long dark navy coat dripping with rain water, standing, holding a cigar in one hand, calm face"),
  "pg-leo": puppet("a young man with messy fair hair in striped pyjamas sitting up in a single wooden bed under a patterned blanket, a big white pillow behind him, a nervous smile, seen from the side", [1024, 768]),
});
module.exports.style = "Layered paper cut-out illustration in a 1940s film noir mood, handmade craft paper collage with visible paper grain, bold dark outlines, a palette of deep navy, charcoal and slate grey paper with warm amber lamp-light accents, soft drop shadows between the paper layers";
