// The layers of "Chuyện quán net chú Ba", "Máy số mười ba". The cafe, chú Ba, Sang, the monitor and the empty desk are copied from
// quan-net-04-giay, the counter, the front of the cafe and the boy at the door from mot-ngay-quan-net-giay, whose anh.js hold
// their prompts. Tí is posed from one reference.
const GREY_CUT = "Paper cut-out illustration, bold dark outlines, flat muted grey and dull blue-grey colours, quiet";
const TI = "a small thin Vietnamese boy of 9 with a thin sunburnt face, big bright eyes, a shaved head with very short black hair, an oversized faded green jacket with rolled-up sleeves, worn brown shorts and plastic flip-flops";
const BA = "a small bent Vietnamese grandmother of 70 with a dark headscarf, a brown padded jacket and loose black trousers";
module.exports = ({ prop }) => {
  const cut = (what, size = [768, 1024]) => ({ ...prop(what, size), style: GREY_CUT });
  const ti = (what, size = [1024, 1024]) => ({ ...cut(`The same boy as in the reference image, with the same face, the same hair and the same clothes, ${what}. Simple flat shapes`, size), from: "pg-ti-dung" });
  return {
    "pg-ti-dung": cut(`One full-body paper puppet, the whole figure visible from head to feet: ${TI}, standing and looking ahead with longing, a small wooden shoeshine box hanging from his shoulder by a strap, seen exactly from the side. Simple flat shapes`),
    "pg-ti-mat": ti("now shown close up from the chest up, no box, seen from the side, proud and stubborn, his chin up, his lips pressed together, looking up at someone taller"),
    "pg-ti-may": ti("now sitting on a low blue plastic stool at a wooden computer desk with an old beige CRT monitor, a keyboard and a mouse on it, no box, very serious like a doctor, leaning close to the monitor and touching its side with one hand, seen exactly from the side, the whole desk, monitor and stool visible"),
    "pg-ti-bao": ti("now shown close up from the chest up, no box, seen from the side, looking up very seriously, his eyebrows raised, his mouth open as he reports something important"),
    "pg-ba-chau": cut(`Two paper puppets side by side, both whole figures visible from head to feet, seen exactly from behind, walking away hand in hand: ${BA}, and ${TI}, with a small cloth bundle on his back. Their faces are not visible. Simple flat shapes`, [1024, 1024]),
  };
};
module.exports.style = GREY_CUT;
