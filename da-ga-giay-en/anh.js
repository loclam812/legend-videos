// The paper layers of the goosebumps short. The skin, hairs and bumps are drawn by code in canh.js. pl-dong and pg-thu are copied from quetzalcoatlus-giay-en, pl-xam from bach-dang-giay.
module.exports = ({ plate, prop, puppet }) => ({
  "pl-dong": plate("A wide open prehistoric floodplain under a big sky, layered torn paper: pale blue sky with soft cream clouds filling the upper two thirds, low distant blue hills, flat ochre and green ground with a few conifer trees in the lower third."),
  "pl-xam": plate(`A cloudy sky made of layered grey and pale blue torn paper bands with curled grey paper clouds. No mountains, no water.`),
  "pg-thu": puppet("a tiny prehistoric furry mammal like a shrew, brown paper fur, a long tail, on four legs, seen exactly from the side", [768, 512]),
  "pg-dau": puppet("the head and neck of a young adult person seen exactly from the side, facing left, calm closed mouth, short dark hair, one large clearly visible ear in the middle of the head, warm skin tone, plain collar at the bottom", [1024, 1024]),
  "pg-meo": puppet("a frightened cat with its back arched high and every hair of its fur puffed up and standing out, its tail bushy and raised, standing on four legs, grey striped paper fur, seen exactly from the side", [1024, 768]),
});
module.exports.style = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, flat rich colours, soft drop shadows between the paper layers";
