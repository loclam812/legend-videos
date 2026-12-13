// The Roanoke short (2026-12-14), a real historical mystery in the hook format with captions and sound effects.
// Checked on 2026-12-14 by web search (National Park Service, Fort Raleigh, 1587 page; National Geographic 2018; History.com;
// some NPS pages could not be read): about 115 colonists were left on Roanoke Island in 1587 (NPS counts 118 who sailed), among them
// John White's granddaughter Virginia Dare. White sailed to England for supplies in 1587; war with Spain delayed his return until
// August 1590. He found the settlement empty and CROATOAN carved on a post, with no cross, the sign of distress they had agreed on.
// Their fate is unknown; the Hatteras Island and "Site X" digs are debated and are not used. "CRO" on a tree and the houses taken
// down were not confirmed in a source read here, so they are not used.
const LANG = "en";
const TEMPO = 1.1;
const MUSIC = "stone";
const SUBS = true;
const SFX = true;
const S = (label, mood, hot, ...texts) => ({ label, mood, hot, lines: texts.map((t) => [null, t]) });
const SHOTS = [
  S("hook", "tense", ["vanished", "one word"], "About 115 English colonists vanished from Roanoke Island, and left one word carved on a post."),
  S("1", "calm", ["1587", "three years"], "John White left them in 1587 to fetch supplies, but war with Spain kept him away for three years."),
  S("2", "tense", ["1590", "CROATOAN"], "When he came back in 1590, the settlement was empty, and a post read CROATOAN."),
  S("kết", "wonder", ["no cross", "still unknown"], "There was no cross, the sign they had agreed on for danger. Their fate is still unknown."),
];
