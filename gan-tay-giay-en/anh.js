// The paper layers of the palmaris longus short. The forearm, the hand and the tendon are drawn by code in canh.js, because
// the model does not draw a pinched hand on request. pg-nguoi is copied from than-kinh-giay-en.
module.exports = ({ plate, prop, puppet }) => ({
  "pl-rung": plate("A tropical rainforest canopy, layered torn paper: tall trees with hanging vines and thick horizontal branches, a soft pale green glow behind, leaves in many shades of green."),
  "pg-nguoi": puppet("an adult man hiker standing straight, short hair, a green jacket, grey trousers and brown boots, arms at his sides, seen exactly from the side"),
  "pg-vuon": puppet("a gibbon hanging by one long arm from a horizontal branch, its other long arm reaching out, shaggy brown fur, a dark face, seen from the front", [768, 1024]),
  "pg-bac-si": puppet("a surgeon in green scrubs, a green cap and a white face mask, blue gloves, standing, hands raised in front of the chest, seen from the front"),
});
module.exports.style = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, flat rich colours, soft drop shadows between the paper layers";
