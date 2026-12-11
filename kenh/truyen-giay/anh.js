// The channel art of "Truyện Giấy" (YouTube @truyengiay, created 2026-12-11): a square avatar and a wide banner in the
// paper-cut look of every story on the channel. Built with `node giay/sinh.js kenh/truyen-giay all`; the name is set on
// the banner afterwards, because the model does not write text.
const LOOK = "Layered paper cut-out illustration, handmade craft paper collage with visible paper grain, bold dark outlines, warm muted colours with deep teal and soft gold, soft drop shadows between the paper layers, cosy and magical";
module.exports = ({ plate }) => ({
  "pl-avatar": { ...plate("An open old storybook seen from the front, centred, with layered paper cut-out scenery rising out of its pages: a tiny village with a banyan tree, a river with a little boat, mountains and a big round moon, on a plain deep teal background.", [1024, 1024]), style: LOOK },
  "pl-bia": { ...plate("A long wide paper cut-out panorama in layers: on the left rice fields, a banyan tree and a little village under a big moon, in the middle a river with a small boat, on the right a small old internet cafe glowing with neon light in a city street at night, mountains in the far back, the middle of the picture calm and open.", [1536, 864]), style: LOOK },
});
