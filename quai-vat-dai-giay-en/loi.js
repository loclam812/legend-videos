// "The Biggest Prehistoric Monsters Ever Found", a wide long-form video for Into Deep Time: fourteen real animals in the
// order they lived, oldest first, built from the named-animal Shorts. Every figure and claim is one already checked for
// those Shorts; the sources are in the header of each Short's loi.js (dunkleosteus-giay-en, dimetrodon-giay-en,
// archelon-giay-en, deinosuchus-giay-en, mosasaurus-giay-en, quetzalcoatlus-giay-en, titanoboa-giay-en,
// paraceratherium-giay-en, megalodon-dai-giay-en, livyatan-giay-en, argentavis-giay-en, gigantopithecus-giay-en,
// megatherium-giay-en, smilodon-giay-en). The links between animals add no new figures.
// Built to test long-form with names people search for: Studio showed on 2026-12-17 that most Shorts views come from
// searches for the animal's name, and the only long video, titled as a sentence, got 59 impressions.
const LANG = "en";
const WIDE = true;
const TEMPO = 1;
const SUBS = false;
const MUSIC = "stone";
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("h1", "tense", ["school bus"], "A shark longer than a school bus.", "A snake as long as three cars.", "A bird as heavy as a grown man, that could still fly."),
  S("h2", "wonder", ["real"], "These are not movie monsters.", "Every one of them was real, and we have their fossils.", "Let's meet fourteen of the biggest, in the order they lived, starting with the oldest."),

  S("du1", "tense", ["360 million"], "About three hundred sixty million years ago, there are no dinosaurs yet.", "Our first giant lives in the sea."),
  S("du2", "battle", ["Dunkleosteus"], "Meet Dunkleosteus.", "Its head and chest are covered in bony armour.", "And it has no real teeth, just blades of bone with sharp cutting edges."),
  S("du3", "calm", ["3.5 m"], "Old books made it up to ten meters long.", "New studies say a typical adult was about three and a half meters: shorter, but much bulkier than we thought."),

  S("di1", "wonder", ["280 million"], "Jump ahead to about two hundred eighty million years ago.", "On land walks an animal with a tall sail on its back."),
  S("di2", "calm", ["Dimetrodon"], "This is Dimetrodon, and it is not a dinosaur.", "It sits on the branch of the family tree that led to mammals.", "So you are more closely related to it than any dinosaur is."),
  S("di3", "wonder", ["sail"], "Its sail grew from long spines on its back, and scientists still argue about what it was for.", "Its name means two measures of teeth, because it had two kinds of teeth.", "And it died out more than thirty million years before the first dinosaurs."),

  S("ar1", "wonder", ["seaway"], "Now, about seventy-five million years ago, a shallow sea splits North America in two.", "In it swims the biggest sea turtle ever found."),
  S("ar2", "calm", ["Archelon"], "Archelon's flippers spanned about four meters: about as wide as a car is long.", "And its shell was leathery, not hard.", "Its fossils were found in South Dakota, far from any sea today."),

  S("de1", "tense", ["crocodile"], "On the shores of that same land lurks a crocodile that ate dinosaurs.", "Deinosuchus lived between seventy-five and eighty-two million years ago."),
  S("de2", "battle", ["10 m"], "The biggest may have reached ten meters, longer than two cars end to end.", "A scientist who studied it says its teeth were the size of bananas.", "Bite marks on dinosaur bones show it fed on them, by hunting or by scavenging."),
  S("de3", "calm", ["alligators"], "And it was a giant relative of alligators, not a dinosaur."),

  S("mo1", "tense", ["Mosasaurus"], "Out in the open sea hunts Mosasaurus.", "It was as long as a school bus, maybe longer."),
  S("mo2", "wonder", ["lizards"], "It was not a dinosaur either, but a giant sea lizard, in the same group as today's lizards and snakes.", "Fossil stomachs show mosasaurs ate fish and sea turtles.", "And their babies were likely born at sea."),

  S("qu1", "wonder", ["Quetzalcoatlus"], "Above it all flies Quetzalcoatlus, a pterosaur.", "Its wings spanned about ten meters, as wide as a small plane.", "And with its neck raised, it stood as tall as a giraffe."),
  S("qu2", "calm", ["stork"], "On the ground, it may have stalked small animals like a giant stork.", "To take off, it probably pushed off with its arms, though some scientists think its legs did it."),

  S("ex1", "sad", ["66 million"], "Then, sixty-six million years ago, that whole world ends.", "Mosasaurus and Quetzalcoatlus die out, along with the dinosaurs that could not fly.", "And the giants that come next are very different."),

  S("ti1", "tense", ["Titanoboa"], "About sixty million years ago, in the hot swamps of Colombia, lives Titanoboa.", "This snake was about as long as three cars end to end.", "It may have weighed around a tonne, as much as a small car."),
  S("ti2", "calm", ["fish"], "It probably hunted fish in warm, swampy rivers.", "One study says a snake this big needed a hotter tropics, but others disagree."),

  S("pa1", "wonder", ["Paraceratherium"], "About thirty million years ago, across Asia and into Europe, walks Paraceratherium.", "It was a rhino with no horn.", "Its shoulders stood almost five meters high, taller than any elephant alive today."),
  S("pa2", "calm", ["15–20 t"], "It probably used its long neck to eat leaves high in the trees.", "The biggest reached fifteen to twenty tonnes: not the thirty once claimed, but as much as three elephants."),

  S("me1", "tense", ["Megalodon"], "Back in the sea swims Megalodon.", "It may have grown past fifteen meters, longer than a school bus.", "Its teeth were as long as your hand."),

  S("li1", "battle", ["Livyatan"], "About nine million years ago, off the coast of Peru, swims Livyatan, a sperm whale with a head about three meters long.", "Its teeth were longer than a school ruler: the biggest biting teeth ever found."),
  S("li2", "calm", ["Moby-Dick"], "Unlike today's sperm whales, it had teeth in both jaws, and scientists think it hunted other whales.", "Its name honours Herman Melville, who wrote Moby-Dick."),

  S("ag1", "wonder", ["Argentavis"], "About six million years ago, over the plains of Argentina, soars Argentavis.", "This bird weighed as much as a grown man, and it could fly.", "Its wings may have spanned about seven meters, longer than a car."),
  S("ag2", "calm", ["warm air"], "It was too big to keep flapping, so it soared on rising warm air.", "To take off, it probably ran downhill, or jumped from a high perch."),

  S("gi1", "wonder", ["3 m"], "Now, to Asia.", "The biggest ape that ever lived stood about three meters tall.", "And we have never found its skeleton."),
  S("gi2", "calm", ["2,000 teeth"], "Gigantopithecus is known from four jaws and about two thousand teeth.", "The first tooth turned up in a Hong Kong medicine shop.", "Proteins from an ancient tooth show its closest living relatives are orangutans."),
  S("gi3", "sad", ["250,000"], "As its forests changed and food ran short, it died out about two hundred fifty thousand years ago."),

  S("mg1", "wonder", ["Megatherium"], "In South America lives a sloth about as heavy as an elephant.", "Megatherium was about six meters long, with huge claws on its hands.", "Scientists think it reared up on its hind legs to pull down branches and eat the leaves."),
  S("mg2", "calm", ["Darwin"], "Charles Darwin dug up its skull in Argentina, in eighteen thirty-two.", "It lived until about twelve thousand years ago, and the first people there met it."),

  S("sm1", "tense", ["Smilodon"], "And our last giant is famous for its fangs.", "The saber-toothed tiger was not a tiger, and its fangs were about eighteen centimeters long.", "Smilodon came from its own branch of the cat family, apart from tigers and lions."),
  S("sm2", "calm", ["La Brea"], "The La Brea Tar Pits in Los Angeles have given up more than two thousand Smilodon skulls.", "The last ones died out about ten thousand years ago, at the end of the last ice age."),

  S("en1", "wonder", ["fourteen"], "Fourteen giants, spread over three hundred sixty million years.", "Armoured fish, sea lizards, flying reptiles, a snake as long as three cars, and an ape three meters tall."),
  S("en2", "calm", ["fossils"], "Most of them we know only from bones, teeth and a few lucky fossils.", "And every new fossil can change the numbers, as it did for Dunkleosteus and Paraceratherium."),
  S("kết", "bright", ["follow"], "Which of these giants would you most like to see alive?", "Tell us in the comments, and follow Into Deep Time for more of Earth's deep past."),
];
