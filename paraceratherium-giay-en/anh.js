// The paper layers of the Paraceratherium short. See giay/sinh.js for plate, prop and puppet.
// pg-para: the word "rhinoceros" in the prompt always brought back a horn, so the prompt avoids it; seed 41 was kept. Its pale pink background keyed only halfway, so every pixel with min(R,B)-G over 45 was set to pure magenta with ffmpeg geq afterwards; regenerating overwrites that.
module.exports = ({ plate, prop, puppet }) => ({
  "pl-rung-thua": plate("An open prehistoric woodland in Central Asia, layered torn paper: a warm pale orange sky, distant low brown hills, scattered tall leafy trees and dry yellow grass along the bottom."),
  "pg-para": puppet("a gigantic prehistoric hoofed mammal: a massive heavy barrel-shaped body, four very thick tall pillar legs, a long thick neck held forward and up, a long heavy head shaped like a horse head with a smooth rounded nose and no horns, small ears, wrinkled grey-brown paper skin, a short tail, not a giraffe, seen exactly from the side", [1024, 1024]),
  "pg-voi": puppet("an African elephant standing, big ears, long trunk hanging down, grey paper skin, seen exactly from the side", [1024, 768]),
  "pc-cay": prop("One tall acacia-like tree, a long straight brown trunk and a wide flat-topped crown of many small green leaves high at the top", [768, 1024]),
});
module.exports.style = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, flat rich colours, soft drop shadows between the paper layers";
