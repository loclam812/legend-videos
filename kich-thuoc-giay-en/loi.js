// "Prehistoric Animals Size Comparison: From Smallest to Biggest", a wide long-form video for Into Deep Time: twenty-one
// animals lined up next to a person and a school bus (about 12 m), smallest first.
// Sixteen of them reuse figures already checked for the Shorts and the 300-million-year video (sources in the header of each
// Short's loi.js and of 300-trieu-nam-giay-en/loi.js). The rest were checked on 2026-12-20 by a research pass that read museum
// pages and abstracts, some only through search summaries:
// - Smilodon fatalis: La Brea Tar Pits (NHM Los Angeles), "about five feet long", 160-280 kg; Christiansen & Harris 2005,
//   Journal of Morphology 266(3): S. fatalis 160-280 kg; a big lion is about 190 kg, so "as heavy as a big lion or heavier".
// - Dimetrodon: UC Museum of Paleontology, about 3.5 m and 100-150 kg; Romer & Price 1940 (via Wikipedia) about 3.2 m and
//   250 kg for D. grandis; so "about three meters".
// - Tyrannosaurus rex: Field Museum, Sue 40.5 ft (12.3 m) long and 13 ft (4 m) at the hip, about 9 t; Hutchinson et al. 2011,
//   PLoS ONE: about 9.5 t. Sue is one of the largest known, not certainly the largest (Scotty, Persons et al. 2019).
// - Spinosaurus: Sereno et al. 2022, eLife: just under 14 m and about 7.4 t; Ibrahim et al. 2014 (press) more than 15 m; how
//   aquatic it was is still argued (Ibrahim et al. 2020, Nature, against Sereno et al. 2022).
// - Giant ichthyosaurs: Nicholls & Manabe 2004 (JVP), the British Columbia skeleton about 21 m (genus unsettled, so no genus is
//   named); Lomax et al. 2024, PLoS ONE: Ichthyotitan severnensis from a jaw bone over 2 m long, about 25 m (range 20-26 m).
// - Argentinosaurus: Bonaparte & Coria 1993; known from a few bones; Sellers et al. 2013, PLoS ONE: 39.7 m mounted reconstruction;
//   other estimates 30-35 m and about 65-90 t (Benson et al. 2014 about 90 t, via the Oxford press release). "Among the largest",
//   never "the largest dinosaur".
// - Blue whale: Guinness, the heaviest weighed 190 t (27.6 m, 1947); maximum confirmed length about 30 m. Still the heaviest
//   animal known: Motani & Pyenson 2024, PeerJ, put Perucetus colossus at 60-70 t.
// Built after the Studio figures of 2026-12-20: the first long video was shown 760 times but held viewers for 22 s; a size
// comparison is a format people search for, and the layers already draw every animal to scale beside a bus.
const LANG = "en";
const WIDE = true;
const TEMPO = 1;
const SUBS = false;
const MUSIC = "earth";
// each animal gets a silent moment to walk in beside the person and the bus
const SHORT_HOLD = ["h1", "midway", "en", "kết"];
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, hold: SHORT_HOLD.includes(label) ? 0.8 : 2.5, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("h1", "wonder", ["smallest"], "How big were the giants of the past, really?", "Let's line them up, from the smallest to the biggest, next to a person and a school bus.", "Every size here comes from fossils, and where scientists disagree, we'll say so."),

  S("meganeura", "wonder", ["70 cm"], "We start three hundred million years ago, with Meganeura.", "It looks like a dragonfly, but its wings spanned about seventy centimeters, as long as your arm.", "And it hunted other insects in mid-air.", "The air back then held more oxygen, which may have helped insects grow this big, though that idea is still debated."),
  S("arthropleura", "tense", ["2 m"], "Below it crawls Arthropleura, a millipede-like creature more than two meters long.", "It is the largest land arthropod ever found.", "Lie down next to it, and it is longer than you are.", "It lived in the coal forests, among trees forty meters tall."),
  S("smilodon", "tense", ["1.5 m"], "Much later comes Smilodon, the saber-toothed cat.", "It was about one and a half meters long, with fangs about eighteen centimeters long.", "And it weighed up to about two hundred eighty kilograms, as much as a big lion or more.", "The La Brea Tar Pits in Los Angeles have given up more than two thousand Smilodon skulls."),
  S("giganto", "wonder", ["3 m"], "Gigantopithecus, the biggest ape that ever lived, stood about three meters tall.", "That is almost twice as tall as a grown man.", "We know it only from four jaws and about two thousand teeth.", "The first tooth turned up in a Hong Kong medicine shop."),
  S("dimetrodon", "calm", ["3 m"], "Dimetrodon, with the tall sail on its back, was about three meters long.", "It looks like a dinosaur, but it is not one.", "It sits on the branch of the family tree that led to mammals.", "And it died out more than thirty million years before the first dinosaurs."),
  S("dunkleosteus", "battle", ["3.5 m"], "In the sea swims Dunkleosteus, a fish covered in bony armour.", "A typical adult was about three and a half meters long.", "Old books said ten meters, but new studies made it shorter and much bulkier.", "Instead of teeth, it had blades of bone with sharp cutting edges."),
  S("archelon", "calm", ["4.6 m"], "Archelon, the biggest sea turtle ever found, was about four and a half meters long.", "Its flippers spanned about four meters, about as wide as a car is long.", "And its shell was leathery, not hard.", "Its fossils were found in South Dakota, far from any sea today."),
  S("paraceratherium", "wonder", ["4.8 m"], "On land walks Paraceratherium, a rhino with no horn.", "Its shoulders stood almost five meters high, taller than any elephant alive today.", "The biggest weighed fifteen to twenty tonnes, as much as three elephants.", "It probably used its long neck to eat leaves high in the trees."),
  S("megatherium", "calm", ["6 m"], "Megatherium, a giant ground sloth, was about six meters long.", "It was about as heavy as an elephant.", "And it reared up on its hind legs to pull down branches.", "Charles Darwin dug up its skull in Argentina, in eighteen thirty-two."),
  S("argentavis", "wonder", ["7 m"], "Up in the sky soars Argentavis, the heaviest flying bird known.", "Its wings may have spanned about seven meters, longer than a car.", "And it weighed about as much as a grown man.", "Too big to keep flapping, it soared on rising warm air."),
  S("deinosuchus", "tense", ["10 m"], "Deinosuchus, a giant relative of alligators, may have reached ten meters.", "That is longer than two cars end to end.", "Bite marks on dinosaur bones show it fed on them.", "A scientist who studied it says its teeth were the size of bananas."),
  S("quetzalcoatlus", "wonder", ["10 m"], "Quetzalcoatlus, a pterosaur, had wings about ten meters across, as wide as a small plane.", "Standing with its neck raised, it was as tall as a giraffe.", "It is one of the biggest flying animals ever found.", "On the ground, it may have stalked small animals like a giant stork."),

  S("midway", "calm", ["school bus"], "Halfway through, and nothing yet is longer than a school bus.", "That is about to change."),

  S("trex", "battle", ["12 m"], "Here is the most famous of them all: Tyrannosaurus rex.", "Sue, one of the largest skeletons ever found, is about twelve meters long, the length of a school bus, and four meters tall at the hips.", "It probably weighed around nine tonnes."),
  S("titanoboa", "tense", ["13 m"], "Titanoboa, a giant snake from Colombia, was about thirteen meters long.", "That is as long as three cars end to end.", "And it may have weighed around a tonne.", "It probably hunted fish in warm, swampy rivers."),
  S("spinosaurus", "battle", ["14 m"], "Spinosaurus was even longer than T. rex: a recent study puts it at just under fourteen meters.", "But it was lighter, about seven tonnes.", "Scientists still argue about how much of its life it spent in the water.", "Its tail carried tall, flat spines, a bit like a paddle."),
  S("mosasaurus", "tense", ["bus+"], "In the sea, Mosasaurus was as long as a school bus, and the biggest may have been much longer.", "It was not a dinosaur, but a giant sea lizard, in the same group as today's lizards and snakes.", "Fossil stomachs show mosasaurs ate fish and sea turtles."),
  S("livyatan", "battle", ["3 m head"], "Livyatan, a sperm whale, had a head about three meters long.", "Its teeth were longer than a school ruler: the biggest biting teeth ever found.", "Its body length is only a guess, because we have its skull and not much else.", "Its name honours Herman Melville, who wrote Moby-Dick."),
  S("megalodon", "tense", ["15 m+"], "Megalodon may have grown past fifteen meters, longer than a school bus.", "Its biggest teeth were about as long as your hand.", "Some studies make it even longer, but that is still debated.", "It died out about three and a half million years ago."),
  S("ichthyosaur", "wonder", ["25 m"], "But the sea held something even bigger: giant ichthyosaurs, sea reptiles shaped a bit like dolphins.", "A skeleton from Canada is about twenty-one meters long.", "And a jaw bone found in England points to one about twenty-five meters long, more than two school buses.", "These giants swam around two hundred million years ago."),
  S("argentinosaurus", "wonder", ["30–35 m"], "Back on land stands Argentinosaurus, a long-necked dinosaur, and one of the largest land animals ever.", "From the few bones we have, it was about thirty to thirty-five meters long: nearly three school buses.", "It may have weighed between sixty-five and ninety tonnes."),
  S("bluewhale", "bright", ["190 t"], "And yet the heaviest animal we know of is not a fossil.", "The blue whale grows to about thirty meters, and the heaviest ever weighed was one hundred ninety tonnes.", "That is more than twice the heaviest guess for Argentinosaurus, and it is alive today."),

  S("en", "calm", ["21"], "Twenty-one giants, from a dragonfly as wide as your arm to a whale heavier than any dinosaur.", "Most of them we know only from bones and teeth, and every new fossil can change these numbers."),
  S("kết", "bright", ["follow"], "Which of these giants surprised you most?", "Tell us in the comments, and follow Into Deep Time for more of Earth's deep past."),
];
