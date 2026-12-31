# Legend videos

Animated Vietnamese folk tales and, since 2026-11-20, short science stories about the Earth's past, for YouTube. Every export uses free tools only: no paid image,
video or voice service. Every story folder ends in `-giay` (paper-cut; `-giay-en` for an English cut) or `-hoathinh` (cartoon): its picture is built from images a local model
generates (see "Paper-cut stories").

The older stories drew every frame as SVG by code. That engine and its stories (`mai-an-tiem-video/`,
`son-tinh-thuy-tinh-video/`, `thanh-giong-video/`, the root scripts `nhac.js`, `soat.js`, `kiem.js`, `bia.js`,
`xuat.sh`) were removed on 2026-11-20 and are in git history up to `f77217d`.

Talk to the user in Vietnamese. Narration and on-screen text are Vietnamese. Code, comments and
commit messages are English.

## Paper-cut stories

The look of every story (the user chose it on 2026-11-19): every moving
thing is a separate paper layer that a local model generates, and code moves the layers.
Since 2026-11-20 there is a second look: a folder ending in `-hoathinh` is the flat 2D
stick-figure story-time cartoon the user chose (people are người que whose clothes follow
the story). Its `anh.js` sets `module.exports.style` to the stick-figure string (see
`100-nghin-nam-hoathinh/anh.js`) and its `canh.js` passes `look: "toon"` to `start`, which
drops the paper drop shadows, grain and vignette and draws flat caption cards. In the toon
look `cutOut` in `giay/may.js` also eats the grey contact shadow the model paints under
every `pg-` puppet (grey reachable from empty space below; outlines and coloured fills stop
it), because no prompt ever removed it.

| Folder | Story | Output |
|---|---|---|
| `bach-dang-giay/` | Bạch Đằng 938 (Ngô Quyền), 23 shots | `bach-dang-giay.mp4` |
| `an-khe-giay/` | Ăn khế trả vàng, 19 shots | `an-khe-giay.mp4` |
| `mai-an-tiem-giay/` | Mai An Tiêm, 19 shots | `mai-an-tiem-giay.mp4` |
| `son-tinh-giay/` | Sơn Tinh Thủy Tinh, 19 shots | `son-tinh-giay.mp4` |
| `thanh-giong-giay/` | Thánh Gióng, 19 shots | `thanh-giong-giay.mp4` |
| `thien-thach-giay/` | Ten minutes after the asteroid that killed the dinosaurs, 19 shots | `thien-thach-giay.mp4` |
| `300-trieu-nam-giay/` | If you woke up 300 million years ago: wide, 47 shots, about 9 minutes | `300-trieu-nam-giay.mp4` |
| `100-nghin-nam-giay/` | How long would you survive 100,000 years ago?, 20 shots | `100-nghin-nam-giay.mp4` |
| `100-nghin-nam-hoathinh/` | The same story in the cartoon look (người que), 20 shots | `100-nghin-nam-hoathinh.mp4` |
| `thien-thach-giay-en/` | English cut of the asteroid short, read by Kokoro | `thien-thach-giay-en.mp4` |
| `300-trieu-nam-giay-en/` | English cut of the 300-million-year video, read by Kokoro at its own pace (8.5 minutes, past the 8-minute mark for mid-roll ads) | `300-trieu-nam-giay-en.mp4` |
| `chuon-chuon-giay-en/`, `cuon-chieu-giay-en/`, `than-da-giay-en/`, `chay-rung-giay-en/`, `ca-map-giay-en/` | Five tall Shorts cut from the 300-million-year video (Meganeura, Arthropleura, coal, wildfires, sharks), 30 to 45 s each: new scripts, the long video's layers copied and laid out again for 1080x1920 | `<folder>.mp4` |
| `megalodon-dai-giay-en/`, `megalodon-can-giay-en/`, `megalodon-tuyet-chung-giay-en/` | Three Megalodon Shorts (size, bite, extinction), 17 to 27 s, testing a new hook: the animal and the claim are on screen at frame 0, no opening scene | `<folder>.mp4` |
| `titanoboa-giay-en/`, `quetzalcoatlus-giay-en/`, `dunkleosteus-giay-en/` | Three "real monsters" Shorts in the same hook format, 27 to 29 s; upload texts in `kenh/dang/quai-vat.md` | `<folder>.mp4` |
| `argentavis-giay-en/`, `deinosuchus-giay-en/`, `paraceratherium-giay-en/` | Three more "real monsters" Shorts in the same hook format; upload texts in `kenh/dang/quai-vat-2.md` | `<folder>.mp4` |
| `eratosthenes-giay-en/`, `tuoi-trai-dat-giay-en/`, `can-khung-long-giay-en/` | Three "how we know" Shorts (Earth's size, Earth's age, weighing dinosaurs) testing science-history topics; upload texts in `kenh/dang/do-trai-dat.md` | `<folder>.mp4` |
| `megalodon-tuyet-chung-ngan-giay-en/` | A 20 s test cut of the Megalodon extinction Short: four lines, the camera pushing in from frame 0, captions (`SUBS = true`) and sound effects (`SFX = true`), to compare with the 27 s original | `<folder>.mp4` |
| `helicoprion-giay-en/` | A 23 s mystery-format test (question at frame 0, wrong answers, the CT answer) with captions and sound effects; the tooth whorl is drawn by code because the model drew a closed ring; upload texts for both tests in `kenh/dang/thu-nghiem.md` | `<folder>.mp4` |
| `tai-ham-giay-en/`, `da-ga-giay-en/`, `nac-cut-giay-en/`, `duoi-giay-en/`, `co-tai-giay-en/`, `vay-ca-giay-en/`, `ruot-thua-giay-en/`, `nam-tay-giay-en/`, `diem-mu-giay-en/` | Nine "your body is a fossil" topic tests (ear bones, goosebumps, hiccups, the embryonic tail, the ear muscles, Tiktaalik's fin, the appendix, the grasp reflex, the blind spot), about 20 s each, mystery format with captions and sound effects; the bones, skin, glottis, embryo, DNA, gut, ultrasound and eye are drawn by code; upload texts in `kenh/dang/co-the.md` | `<folder>.mp4` |
| `trung-giay-en/`, `vitamin-c-giay-en/`, `than-kinh-giay-en/` | Three more "your body is a fossil" Shorts in the same format (the broken egg-yolk genes, the broken vitamin C gene, the recurrent laryngeal nerve), 22 to 27 s, each claim read in a primary source; the DNA, the nerve, the aorta and the embryo are drawn by code; scripts and sources in `kenh/dang/co-the-2.md` | `<folder>.mp4` |
| `gan-tay-giay-en/`, `mi-mat-giay-en/`, `mosasaurus-giay-en/` | Three more Shorts, 23 to 27 s: two "your body is a fossil" topics (the palmaris longus, the third eyelid) in the mystery format and Mosasaurus in the hook format, testing a named animal against body topics; the forearm with its pinched hand and tendon, the human eye and the eagle's sweeping third eyelid are drawn by code (the model does not draw a pinched hand); the Komodo dragon came back as an upright dinosaur until the prompt said belly to the ground and legs sprawled; upload texts and sources in `kenh/dang/co-the-2.md` | `<folder>.mp4` |
| `livyatan-giay-en/`, `gigantopithecus-giay-en/`, `smilodon-giay-en/` | Three more named-animal Shorts in the hook format, 24 to 29 s, built after the analytics showed search brings most views; the ruler, teeth, jaws, molars and the La Brea skulls are drawn by code (the model drew a human, then a walrus skull); the model always gives Smilodon a long tail, so the tail was erased by hand from `anh/pg-smilodon.png` and a bobtail painted on (regenerating that layer brings the long tail back); upload texts, sources and YouTube IDs in `kenh/dang/quai-vat-3.md` | `<folder>.mp4` |
| `titanoboa-giay/` | A Vietnamese cut of the Titanoboa Short read by VieNeu, built as a language test and kept unposted: the user keeps Truyện Giấy for Vô Đối alone | `titanoboa-giay.mp4` |
| `quai-vat-dai-giay-en/` | "The Biggest Prehistoric Monsters Ever Found", a wide long video (7:22) of fourteen named animals in the order they lived, built from the named-animal Shorts' layers and checked figures after Studio showed search brings most views; the tall plates were generated again wide; the custom thumbnail `xuat/thumb.jpg` is composed from its layers; posted as 5OBN6B5yrHI, upload text in `kenh/dang/quai-vat-dai.md` | `quai-vat-dai-giay-en.mp4` |
| `kich-thuoc-giay-en/` | "Prehistoric Animals Size Comparison", a wide long video (8:14): twenty-one animals smallest to biggest, each beside a person and a school bus on a ruler in meters, the scale easing from animal to animal so the camera seems to pull back; five new layers (T. rex, Spinosaurus, an ichthyosaur, Argentinosaurus, the blue whale; seed 8 gave Argentinosaurus a second tail, so it keeps seed 7); sources in the header of its `loi.js`, upload text in `kenh/dang/kich-thuoc.md` | `kich-thuoc-giay-en.mp4` |
| `spino-trex-giay-en/` | "Spinosaurus or T. rex: which was bigger?", a 33 s Short in the hook format built to send viewers to `kich-thuoc-giay-en`; no new layer; the second tail the model gave Spinosaurus was erased by hand from this folder's `anh/pg-spino.png` (the long video still shows it); the seesaw is drawn by code; upload text in `kenh/dang/spino-trex.md` | `spino-trex-giay-en.mp4` |
| `megalodon-mosasaurus-giay-en/`, `megalodon-livyatan-giay-en/` | Two more "X against Y" Shorts in the shape of `spino-trex-giay-en`, 35 s each, built after that one drew most of its views from search; no new layer; the teeth under Megalodon's belly and the toes of Mosasaurus were erased by hand from these copies and the backgrounds repainted with `giay/nen.js`; the ruler, both teeth and the sea surface are drawn by code; upload texts in `kenh/dang/megalodon-vs.md` | `<folder>.mp4` |
| `deinosuchus-trex-giay-en/`, `megalodon-dunkleosteus-giay-en/` | Two more "X against Y" Shorts, 33 and 35 s, each built on a recent study that shrank one of the two animals; recut before release on 2026-12-31 to ask a second question at 0 s and drop the invitation to the long video, where viewers of the earlier two left; no new layer; the pointed teeth of Dunkleosteus were painted over by hand with bony blades in this copy; the bitten bone is drawn by code; upload texts in `kenh/dang/x-vs-y-2.md` | `<folder>.mp4` |
| `mat-dien-giay-en/` | "The Blackout at Gull House", a fictional whodunit test (wide, 3.5 minutes, film-noir paper look): every clue shown, a pause shot asking for the answer, then the solution; the candles, wax, empty frame and rolled canvas were first drawn by code, but a viewer found the flat shapes fake and the scenes too still, so they are generated paper pieces and light, smoke, entrances and talking puppets move every scene; each speaker has its own Kokoro voice (`CAST`); upload text in `kenh/dang/trinh-tham.md` | `mat-dien-giay-en.mp4` |
| `tau-dem-giay-en/`, `quan-tuyet-giay-en/` | Two more fictional whodunits in the same look and format (the night-train pearls; the snowbound inn), stocking a separate mystery channel the user plans; the bow's paper band, the record, the footprints in the snow and the puddle are drawn by code because each solution rests on them; upload texts in `kenh/dang/trinh-tham.md` | `<folder>.mp4` |
| `vo-doi-01-giay/` | Pilot of "Vô Đối", a Vietnamese Shorts series about a 2008 dance-game player (fiction, an original game world): Lv 1, about 66 s: a cold open on the peak, then the class bully Tuấn turns out to be the in-game KingDance whom Minh beats, and it ends open: Tuấn picks up Minh's notebook with the nick on its cover (drawn by code, planted under the bag in the first classroom scene), the picture freezes on it and the narrator teases what came next (cuts of 39 and 53 s felt rushed, then bland); flat neon chibi game scenes and grey paper real life, read by VieNeu-TTS preset voices (`VIENEU` in its `loi.js`); design in `.superpowers/specs/2026-12-08-vo-doi-design.md` | `vo-doi-01-giay.mp4` |
| `vo-doi-02-giay/` | Vô Đối episode 2 (Lv 5, "Lộ diện?"), 56 s: Minh tells the truth and the class laughs it off, then takes up "Vô Đối" as a mocking nickname he secretly likes; at night KingDance befriends Vô Đối and asks his school. Shared layers copied from episode 1; `pg-tuan-cuoi` asks for black hair because the buzz cut kept ageing Tuấn | `vo-doi-02-giay.mp4` |
| `vo-doi-03-giay/` | Vô Đối episode 3 (Lv 12, "5 nghìn"), 49 s: Tuấn takes Minh's net money, chú Ba offers free hours for levelling customers' accounts, and the best-paying slip (drawn by code) names KingDance; chú Ba reads with the VieNeu voice Thiền Tâm Đức | `vo-doi-03-giay.mp4` |
| `vo-doi-04-giay/` | Vô Đối episode 4 (Lv 20, "Cày thuê cho kẻ thù"), 50 s: Minh plays KingDance's account (login, inbox and empty friend list drawn by code on the monitor), HotGirl flirts with "KingDance", and Tuấn swears to watch the hired player on Saturday | `vo-doi-04-giay.mp4` |
| `vo-doi-05-giay/` | Vô Đối episode 5 (Lv 30, "Thứ Bảy"), 47 s: Tuấn watches chú Ba's net cafe; at the PC next to his Minh dances badly on a client's account until Tuấn laughs it off, then logs into Vô Đối, and KingDance, his in-game friend, challenges him from the next seat. Mây_Trắng moved to episode 7 | `vo-doi-05-giay.mp4` |
| `vo-doi-06-giay/` | Vô Đối episode 6 (Lv 35, "Solo"), 45 s: Minh accepts KingDance's challenge from the next PC, wins again, types "gg" out of habit and Tuấn hears the two keystrokes; no new layer, all copied from earlier episodes | `vo-doi-06-giay.mp4` |
| `vo-doi-07-giay/` | Vô Đối episode 7 (Lv 38, "Mây Trắng"), 48 s: a whisper from Mây_Trắng saves Minh from Tuấn's question; she waits for Vô Đối every night and asks to meet at chú Ba's net cafe, where Tuấn keeps watch and a boy at the far PC types "<3" | `vo-doi-07-giay.mp4` |
| `vo-doi-08-giay/` | Vô Đối episode 8 (Lv 40, "Cuộc hẹn"), 45 s: Minh walks past Tuấn to PC 9 and finds Mây_Trắng is the boy in glasses (read by the VieNeu voice Quốc Tuấn), who calls him Vô Đối out loud as Tuấn gets up; no new layer | `vo-doi-08-giay.mp4` |
| `vo-doi-09-giay/` | Vô Đối episode 9 (Lv 42, "Ai là Vô Đối?"), 35 s, the first in the format the analytics of 2026-12-13 pointed to (spoken conflict at 0 s, the twist by 9 s): Tuấn grabs the boy in glasses, who takes the name for Minh, and sets a Sunday solo with the loser deleting his account; no new layer | `vo-doi-09-giay.mp4` |
| `vo-doi-10-giay/` | Vô Đối episode 10 (Lv 45, "Chủ Nhật"), 36 s in the same format as episode 9: without Vô Đối's password the boy in glasses plays the solo on his own account, Mây_Trắng Lv 9, with Minh whispering every key, loses the first round to KingDance and asks Minh to sit down; no new layer | `vo-doi-10-giay.mp4` |
| `vo-doi-11-giay/` | Vô Đối episode 11 (Lv 47, "Đổi ghế"), 41 s in the same format: Minh sits down at PC 9 but plays round two on the boy's account, Mây_Trắng Lv 9, wins it for one round all, and Tuấn orders him to the PC next to his own for the last round; no new layer | `vo-doi-11-giay.mp4` |
| `vo-doi-12-giay/` | Vô Đối episode 12 (Lv 50, "Hiệp cuối"), 40 s in the same format: beside Tuấn, Minh must dance like Vô Đối and be known or like a level 9 and cost the boy his account; he forgets himself, wins 2-1, types "gg" out of habit, and this time Tuấn reads it in the room chat; no new layer | `vo-doi-12-giay.mp4` |
| `vo-doi-13-giay/` | Vô Đối episode 13 (Lv 52, "gg"), 33 s in the same format: chú Ba calls the bet, Tuấn only says "gg, thằng Còi" (the cafe hears good grace, Minh hears that he knows), a phone call sends him home without deleting his account, and he waits for Minh in the alley behind the cafe; new layers `pl-ngo`, `pg-tuan-dien` (it also holds a second phone in the lower hand, too small to see) and `pg-tuan-cho` | `vo-doi-13-giay.mp4` |
| `vo-doi-14-giay/` | Vô Đối episode 14 (Lv 53, "Ngõ sau"), 38 s in the same format: in the alley Tuấn names Vô Đối, does not hit him, says he kept his account because the bet was with the boy in glasses and Minh won it, and asks to be taught to dance on pain of telling the school; a lobby banner plants the server cup; Minh sets the time and the PC; recut on 2026-12-25 because YouTube never put the first cut in the Shorts feed: the narrator says who is who at 0 s, close-ups and a sepia memory of the solo break up the one alley shot, KingDance dances; new layers `pg-tuan-chi`, `pg-tuan-mat-lanh` and `pg-tuan-mat-ngai`, made from `pg-tuan-cho` and repainted with `giay/nen.js` | `vo-doi-14-giay.mp4` |
| `vo-doi-15-giay/` | Vô Đối episode 15 (Lv 55, "Thầy trò"), 35 s in the same format: at PC 9 at night Tuấn presses the right keys off the beat and Minh teaches him to listen to the music; the replay of the solo spreads over the server, and HotGirl whispers Vô Đối an apology and says she will come to chú Ba's cafe tomorrow; recut on 2026-12-25 after episode 13 kept 29.8 % of its viewers: the narrator says who the two boys are at 0 s, Tuấn has close-ups and KingDance dances; the added layers are episode 20's, and `pg-coi-dung`'s blue hair was darkened by hand; no layer of its own | `vo-doi-15-giay.mp4` |
| `vo-doi-16-giay/` | Vô Đối episode 16 (Lv 56, "HotGirl"), 39 s in the same format: a girl takes the PC next to Minh's and logs in as HotGirl_9x, whispers Vô Đối that she is at the cafe, and Minh's PC pings at her back; he calls it a glitch, shuts the whisper window a second before she looks, and she laughs at him; her last whisper asks whether Vô Đối will play next week's cup; HotGirl reads with the VieNeu voice Trúc Ly; new layers `pg-gai-may` (repainted with `giay/nen.js`) and `pg-gai-quay` | `vo-doi-16-giay.mp4` |
| `vo-doi-17-giay/` | Vô Đối episode 17 (Lv 58, "Giải đấu"), 38 s in the same format: Tuấn must win the singles server cup (5,000,000 dong, and only the winner gives a real name) and will not say why; Minh answers HotGirl's question of episode 16 by entering as x_VôĐối_x and she writes that she will cheer (she does not play); the bracket puts him and KingDance in opposite halves; Tuấn's phone rings again and he leaves his bag at PC 9 with a hospital pass for a patient's family behind its flap (a boy carries the pass, not the bills); the notice, list, bracket and pass are drawn by code; recut on 2026-12-26: the narrator says who the two boys are at 0 s, the 5,000,000 dong stands only on the notice (episode 18 rests on it), close-ups and dancing avatars were added; no layer of its own | `vo-doi-17-giay.mp4` |
| `vo-doi-18-giay/` | Vô Đối episode 18 (Lv 60, "Nhà Tuấn"), 36 s in the same format: Minh brings the bag to Tuấn's house at the end of the alley behind the cafe (chú Ba told him the way); hospital bills stamped as still owing lie on the table; Tuấn answers the phone "Dạ... con vào viện ngay", the echo of episode 13; a sepia flashback to that call and to "Dạy tao nhảy" answers why he needs the 5,000,000 dong; Minh has not forgiven him but teaches him an hour longer; the bills are drawn by code; new layer `pl-nha-tuan`; recut on 2026-12-26: the narrator says whose house it is at 0 s, close-ups were added, Minh now understands what first prize is for (as he asks in the recut of episode 17), and the blue hair of `pg-coi-dung` and `pg-coi-di` was darkened by hand; recut again on 2026-12-29 after YouTube stopped showing it at 85 views with 32 % staying: its first 8 s were two boys talking in a grey room, so it now opens on the stamped bill and the prize on the game's stage, the walk down the alley is gone, and it ends with both avatars dancing (layers of episode 19) | `vo-doi-18-giay.mp4` |
| `vo-doi-19-giay/` | Vô Đối episode 19 (Lv 62, "Bán kết"), 33 s in the same format: both semi-finals at once on two PCs side by side; Tuấn loses his first round and Minh tells him to listen to the music (episode 15); HotGirl cheers Vô Đối in the room chat; Minh wins 2-0, KingDance dances to the beat for the first time and wins 2-1; Tuấn tells Minh not to let him win the final, he wants no pity, and Minh has already thought of it; new layer `pg-coi-may-nghi` (repainted with `giay/nen.js`); recut on 2026-12-24: episodes 19 to 21 all opened on the same shot and KingDance danced with his arms crossed, so it opens on the game with the stake said first, and new layers give him three dance poses (`pg-king-a`, `-b`, `-c`, made from `pg-king`) and show Tuấn playing (`pg-tuan-choi`, repainted) | `vo-doi-19-giay.mp4` |
| `vo-doi-20-giay/` | Vô Đối episode 20 (Lv 64, "Chung kết"), 36 s in the same format: the best-of-five final at ten at night with only the two boys left in the cafe, so no one learns who Vô Đối is; Minh 1-0, Tuấn 1-1, Minh 2-1, then Tuấn listens to the music and levels it 2-2; it stops on round five; recut on 2026-12-24 with a shot of its own for each round, the spectators at their PCs and close-ups of faces; new layers `pg-tuan-nghe` (eyes closed), `pg-tuan-mat-cang` and `pg-coi-mat-cang`, made from references and repainted with `giay/nen.js` | `vo-doi-20-giay.mp4` |
| `vo-doi-21-giay/` | Vô Đối episode 21 (Lv 65, "Mũi tên cuối"), 32 s in the same format: round five, Minh ahead with one arrow left, the server holding its breath; a sepia flash of bed 12, the bills and Tuấn's "Không được nhường"; his hand, drawn by code because the model does not draw hands, stops over the space bar and lifts off it, "Tôi đã quyết định", and the picture freezes so the viewer expects him to throw it; recut on 2026-12-24 with more moments (the last arrow alone, the spectators, the hospital ward, the faces) and the hand redrawn: it came in from the screen's side with the index finger on the space bar, now it rests on the keys from the player's side with the thumb on it; no layer of its own | `vo-doi-21-giay.mp4` |
| `vo-doi-22-giay/` | Vô Đối episode 22 (Lv 66, "Quyết định"), 33 s in the same format: the twist on episode 21: he presses, PERFECT, Vô Đối wins 3-2; Tuấn sits still, then leaves for the hospital without a word; alone, Minh types Tuấn's real name and phone number into the prize form; its opening keyboard was redrawn on 2026-12-24 with episode 21's; no new layer | `vo-doi-22-giay.mp4` |
| `vo-doi-23-giay/` | Vô Đối episode 23 (Lv 67, "Cuộc gọi"), 42 s in the same format: the organisers call the number on the prize form at Tuấn's mother's bedside, taking him for the owner of Vô Đối (they know only the form), and Tuấn says yes to keep Minh's secret; the next day in the alley he asks Minh why, and Minh says he won it, he entered to be known, and now it does not matter who he is: be yourself, do good, prove nothing; the organiser reads with the VieNeu voice Mai Anh; new layer `pl-benh-vien` | `vo-doi-23-giay.mp4` |
| `vo-doi-24-giay/` | Vô Đối episode 24 (Lv 68, "Sau giải"), 35 s in the same format (built as episode 22 and renumbered): the class reads Tuấn's name on Vô Đối's prize and, knowing he is KingDance who lost, asks why the champion gave him the money; he says "Vô Đối là bạn tao. Nó không muốn ai biết."; a classmate pushes Minh aside, "Tránh ra, Còi", and Minh answers "Tên tôi là Minh" for the first time; Tuấn: "Để nó yên", about Minh and Vô Đối at once; the bill of episode 18 now stamped as paid, drawn by code; the classmate reads with the VieNeu voice Phạm Tuyên; new layer `pg-ban-dung` (asked for black hair: without it the model gave him grey hair and he looked old) | `vo-doi-24-giay.mp4` |
| `vo-doi-25-giay/` | Vô Đối episode 25 (Lv 69, "Cái tên"), 33 s in the same format, the first of the arc in which HotGirl looks for Nguyễn Văn Tuấn: the cup's result notice names Tuấn as the prize winner of Vô Đối's title, so the server takes it for Vô Đối's real name; HotGirl whispers that she found his school and will wait at the gate; Minh types "đừng đến" after she has logged out; the first and last frames are the whisper window so the Short loops; the notice and whispers are drawn by code; no new layer | `vo-doi-25-giay.mp4` |
| `vo-doi-26-giay/` | Vô Đối episode 26 (Lv 70, "Cổng trường"), 41 s in the same format, holding what was planned as episode 27 (the user found a 32 s cut too thin for a day's wait): HotGirl waits at the school gate and asks Tuấn, in front of the class that knows he is KingDance, whether he is Vô Đối; he nearly nods, remembers Minh's words in the alley (episode 23, in sepia) and says no: Vô Đối is his friend and does not want anyone to know; she asks who the friend is and glances at Minh as if she has seen him (set up for episode 27, "Ngồi cạnh"); the first premise test (2026-12-21): a strip at the top from frame 0 and a second line saying who is who, because episode 9 lost about half its viewers between 3 and 6 s; new layers `pl-cong-truong` and `pg-gai-dung` (the girl of episode 16, standing) | `vo-doi-26-giay.mp4` |
| `vo-doi-27-giay/` | Vô Đối episode 27 (Lv 71, "Ngồi cạnh"), 49 s in the same format, with the premise strip of episode 26: HotGirl takes the PC next to Minh's and tests him by whispering "gg" to Vô Đối, but he has muted his speaker and she gets up, thinking she was wrong; safe, he remembers his own words to Tuấn (episode 23, in sepia) and types "gg" back by choice, the two keys that gave him away by habit in episodes 6 and 12; she apologises to the boy, asks his name and keeps the secret; it ends on chú Ba's notice that the cafe closes for good after the summer, drawn by code, the set-up for "Top 1"; no new layer | `vo-doi-27-giay.mp4` |
| `vo-doi-28-giay/` | Vô Đối episode 28 (Lv 75, "Mùa hè cuối"), 50 s in the same format, with the premise strip: chú Ba closes because every home is getting its own line, and only four of his twenty PCs are lit; Minh remembers that he let him sit without money (episode 3, in sepia), and uses the name he once needed to be looked up to for someone else: Vô Đối invites the whole server to the cafe on Saturday night; a hundred want to come, and he has to sit there unseen; a farewell, not a rescue; the wall of PCs, the invitation and the answers are drawn by code; no new layer | `vo-doi-28-giay.mp4` |
| `vo-doi-29-giay/` | Vô Đối episode 29 (Lv 79, "Một trăm người"), 51 s in the same format, with the premise strip: the cafe is packed with players looking for Vô Đối, and chú Ba, overrun, sends Minh to the counter, where a PC stands and nobody looks at the boy who gives change; being overlooked always hurt, tonight it lets him play; one more win makes him top 1, and the challenger is KingDance, for the last match of the cafe; chú Ba never learns who filled his cafe; recut on 2026-12-23 because the user found the pictures repeated and Tuấn's stern face wrong by now: Tuấn smiles, the camera cuts to faces, a new stranger replaces the classmate; new layers `pl-quan-dong`, `pg-coi-quay`, `pg-khach-la` and, made from references, `pg-tuan-vui`, `pg-tuan-mat-cuoi`, `pg-coi-mat` (all but the first repainted with `giay/nen.js`) | `vo-doi-29-giay.mp4` |
| `vo-doi-30-giay/` | Vô Đối episode 30 (Lv 80, "Top 1"), 50 s in the same format, with the premise strip: the last match at chú Ba's; Tuấn listens to the music instead of watching his hands, and Minh wins by one arrow and reaches top 1, the first shot of episode 1 again; while the server calls Vô Đối, a smiling Tuấn says "gg, Minh.", his name for the first time in the series; three who know are enough; chú Ba pulls the shutter down (drawn by code), Tuấn asks them to type "gg" in the game whenever they miss each other, and the narrator did not know it was the last time; its last frame is the first of episode 31; new layer `pg-bon-ban`, the four friends from behind (repainted with `giay/nen.js`) | `vo-doi-30-giay.mp4` |
| `vo-doi-31-giay/` | Vô Đối episode 31 (Lv 80, "Server trống"), 54 s, the end of the series: it opens on the last frame of episode 30, where the friends vanish one by one as the years run from 2008 to 2024 (the user missed a step between the two episodes); then the game itself closes at midnight; Minh at thirty takes out the notebook of episode 1, logs in alone, types "gg" to three grey names as they agreed, and all three come back for the last minute ("gg, Minh."); the four dance until the server goes dark; the last line is that only three know who Vô Đối is; the premise strip is put in the past; the notice, the notebook, the friend list and the countdown are drawn by code; new layers `pl-phong-moi` and `pg-minh-lon` (repainted with `giay/nen.js`) | `vo-doi-31-giay.mp4` |
| `do-vat-01-giay/` | Pilot of "Đồ vật tuổi thơ" (2026-12-21), a stand-alone nostalgia series for Truyện Giấy beside Vô Đối, 46 s: the keychain virtual pet, a question at 0 s ("Cái này dùng để làm gì?"), shared memories (the night beeps, the pet left with mum who forgets), a question back to the viewer; the title card names no episode number, as every episode stands alone; read by the VieNeu voice Ngọc Linh; the generic toy is generated (no brand), its screen, pixel pet and button presses are drawn by code; the engine crops a cut-out to what it keeps, so `SCREEN` and `BUTTONS` in its `canh.js` are fractions of the cropped toy | `do-vat-01-giay.mp4` |
| `quan-net-01-giay/` | Pilot of "Chuyện quán net chú Ba" (2026-12-21, rewritten 2026-12-22), stand-alone stories of the other customers of chú Ba's net cafe in Vô Đối, told by chú Ba (VieNeu Thiền Tâm Đức), 53 s, "Ba chữ": for three years a man types "Bố nhớ con" to his son in Korea every night and deletes it, afraid of making the boy wait; the turn is the son's screen at one in the morning showing "Bố đang nhập..." every night; tonight he sends it and the son writes that he has waited every night; both chat windows are drawn by code; the title card names no episode number; new layer `pg-ong-may` (repainted with `giay/nen.js`; he types with both hands though the script says one finger) | `quan-net-01-giay.mp4` |
| `do-vat-02-giay/`, `do-vat-03-giay/` | "Đồ vật tuổi thơ" (2026-12-22), in the shape of `do-vat-01-giay`, 40 to 41 s: the handheld brick game ("9999 trò", the few real games, the dying batteries, the beep in class) and the cassette with its pencil (winding by hand, the eaten tape, recording off the radio, the stretched tape); the blocks and mini-games on the handheld, the turning reels and the tangle are drawn by code; `SCREEN` and `HUBS` are fractions of the cropped cut-outs; the cassette was recut on 2026-12-26 because it showed one cassette from start to end: it opens on the player eating the tape, with a player and a child (`pc-dai`, `pg-be-go`, `pg-be-canh`, the last two cleaned by hand) | `<folder>.mp4` |
| `quan-net-02-giay/`, `quan-net-03-giay/` | "Chuyện quán net chú Ba" (2026-12-22), stand-alone stories built around an old game whose name is said but never shown, 47 to 56 s: "Ván cuối" (two friends' Sunday solo of Đế chế, the loser buying phở; the one who never won wins the last game because his friend let him, and pays anyway) and "Mẹ của Tùng" (an old woman whose son is away in the army logs into his Võ Lâm account only to look at his character, because it eases her missing him; his guild learns who she is and greets her every night; first cut as "Giữ nick", where the son asked her to keep it online, which the user found odd); the game screens are drawn by code as plain dots and chat boxes; "Mẹ của Tùng" was recut on 2026-12-26: it opens on her face, the son is seen when he comes home, and at the user's request his character is our own generated swordsman in our own town (`pg-hiep-khach`, `pl-thanh`), in the look of the games of that time and copied from none; new layers `pg-hai-ban`, `pc-pho`, `pg-ba-may` (the two puppets repainted with `giay/nen.js`) | `<folder>.mp4` |
| `quan-net-04-giay/` | "Chuyện quán net chú Ba", "Chín giờ kém năm" (2026-12-23), 54 s, the picture test the user asked for after finding Truyện Giấy too still, too wordy and too few in pictures: every night at five to nine chú Ba switches off one boy's PC; the night he is away the boy misses the last ferry home, and the night after he asks chú Ba to keep doing it. The boy has six poses and chú Ba a close-up, each made from one reference image (`from` in `anh.js`); the camera (`view`) cuts between the room, two people and a face inside a scene, with the backdrop out of focus behind a face; no label is drawn at all (the rule for the test: the subtitle plus at most one label, and only for what neither voice nor picture says); the clock, the lit screen and the ferry's lamp are drawn by code; the first and last frames share one framing so it loops. To be compared with `quan-net-01` to `03` on viewers who stayed: 5 points or more is a win. The layers made from a reference came back on paler pink and were repainted with `giay/nen.js`; the ghost of the boy in `pc-ban-trong` was painted out by hand; `pl-ben-do` keeps seed 8 (seed 7 moored a boat at the jetty) | `quan-net-04-giay.mp4` |
| `mot-ngay-quan-net-giay/` | "Một ngày ở quán net năm 2008" (2026-12-24), the first wide long story of Truyện Giấy, 8:16, told by chú Ba: a boy sits all day at PC 20 hugging a lunch box and never touches the keyboard; the man in factory clothes at PC 3 is his father, who lost his job a month ago and hides it, and the note under the lid shows the wife has known for a long time; a trial of long video after the analytics showed Shorts alone cannot reach the monetisation threshold; the father and the boy are posed from one reference each, the camera cuts on every sentence, and its `canh.js` draws a lighter vignette than the engine's (`flat: true`), which was too dark on wide frames; several layers were cleaned by hand after generation (backgrounds, a second spoon in `pg-me-con`, a stray hand on `pc-mu`, the sides of the lunch boxes), so regenerating one undoes that | `mot-ngay-quan-net-giay.mp4` |
| `tet-01-giay/` | Episode 1, "Bảy lá thư" (2026-12-27), of "Tết này ba có về không?", a ten-episode Tết serial for Truyện Giấy set in a Mekong Delta village before Tết 2000, one episode per lunar day from 20 to 29 Chạp, 51 s: Na sees Nội hide a letter from their father, Nội says there was none, and at night Thảo finds seven under the pillow, all still sealed, while Nội lies awake; every pose is made from one reference per person; the calendar, letters, moonlight and lamplight are drawn by code; Nội reads with the narrator's voice lowered and aged; Thảo's shirt came back grey in the posed layers and was recoloured blue by hand, and pink left behind her ponytail, between Nội's arms and beside her pillow was painted out, so regenerating those layers undoes that; outline in `.superpowers/specs/2026-12-27-tet-nay-ba-co-ve-khong.md` | `tet-01-giay.mp4` |
| `tet-02-giay/` | Episode 2, "Nội đọc rồi" (2026-12-28), of the Tết serial, 54 s: Na holds out a letter and asks why it is unopened, Nội says she has read them all and promises that their father is coming home, Na waits on the road until noon, and Nội blames smoke for her tears beside a stove nobody has lit; people, room and road copied from episode 1; the calendar, the letters and the light on the road are drawn by code; by hand, Thảo's shirt in `pg-thao-hoi` was recoloured blue, and in `pg-noi-bep` the missing bun was painted on, the blouse matched and leftover pink painted out, so regenerating those two undoes that | `tet-02-giay.mp4` |
| `tet-03-giay/` | Episode 3, "Người gửi" (2026-12-29), of the Tết serial, 52 s: by day Thảo reads the outside of the seven letters: Nội wrote them to their father at seven building sites and the post stamped every one "Không có người nhận", so what Nội said at the meal of episode 1 was true; then Na asks what he wrote and Thảo repeats Nội's lie of episode 2; it replaced a cut in which Nội could not read, a premise the user found odd; the addresses and stamps are drawn by code, and episode 1 shows the same stamp too faint to read; by hand, Thảo's shirt in `pg-thao-doc` was recoloured blue and leftover pink in `pg-thao-doc`, `pg-thao-giau` and `pg-hai-chi-em` painted out, so regenerating those undoes that | `tet-03-giay.mp4` |
| `tet-04-giay/` | Episode 4, "Đôi bông tai" (2026-12-30), of the Tết serial, 61 s: on the day the Kitchen Gods are sent off Nội overhears Na praying for their father, sells the wedding earrings she kept in a handkerchief, and Thảo finds a bus ticket to Sài Gòn for the next morning, where the seventh letter of episode 3 went; the earrings, ticket, incense smoke and lamplight are drawn by code; by hand, the chopsticks in `pc-cung` became incense sticks, the blouse in `pg-noi-mo`, `pg-noi-cho` and `pg-noi-quyet` was matched and a strip of road behind `pg-noi-cho` painted out, so regenerating those undoes that | `tet-04-giay.mp4` |
| `tet-05-giay/` | Episode 5, "Cái nón" (2026-12-30), of the Tết serial, 57 s: at four in the morning Nội leaves for the bus and Na hugs a man in their father's hat; he is chú Tư, who worked with him, and says Ba left the job almost a year ago and he does not know where he is, until Na asks why he wears Ba's hat and he hides it behind him; chú Tư reads with the VieNeu voice Đức Trí, the user's choice; the orange patch on the hat is named in every prompt that shows it; the ticket, the dusk and the lamplight are drawn by code; by hand, the blouse in `pg-noi-hoi` was matched and the generated patch, which the user found looked like a sticker, was repainted as sewn cloth in `pc-non`, `pg-tu`, `pg-tu-mat` and `pg-om`, so regenerating those undoes that | `tet-05-giay.mp4` |
| `tet-06-giay/` | Episode 6, "Miếng vá" (2026-12-30), of the Tết serial, 67 s: the orange patch on Ba's hat is not Nội's sewing; chú Tư comes back and tells her that Ba fell from a scaffold days after last Tết, broke his leg and asked him to say nothing, which is why no site had him and the seven letters came back, and Na sees that "ba khoẻ" of episodes 2 and 3 was a lie; the fall is not shown, only an empty scaffold and the hat, torn and not yet sewn (`pc-non-rach`; `pc-non-lanh` is it whole, both painted from `pc-non` and not in `anh.js`); by hand, the patch as in episode 5, chú Tư's moustache and grey shirt in `pg-tu-cui`, the blouse in `pg-noi-non` and `pg-noi-lang` and the hat in `pg-noi-non` were matched, so regenerating those undoes that | `tet-06-giay.mp4` |
| `tet-07-giay/` | Episode 7, "Áo mới" (2026-12-30), of the Tết serial, 51 s: chú Tư brings a parcel of new shirts and says they are from Ba, who lodges near the bus station, lame, sells lottery tickets and watches the buses for Bến Tre every day; he stays away for fear of being a burden; the shirts are last year's size, for Ba does not know how the girls have grown; Ba is seen only from behind, on a wooden stick; the sign on the bus, the dust and the lottery tickets are drawn by code; by hand, the front of the shirt in `pg-na-ao` was filled and printed with flowers, the red shirt in `pg-na-chat` and `pg-na-mac` was cut short over a yellow one, the head in `pg-noi-ao` was taken from `pg-noi-mo`, the green of `pg-thao-ao` matched the parcel's and the panes of `pc-xe` were painted, so regenerating those undoes that | `tet-07-giay.mp4` |
| `hai-dang-giay-en/` | "The Last Light at Gannet Rock", the first case of a recurring detective, Inspector Ada Vance (a death, never shown; a locked room), 3.5 minutes in the same look and format; the generated watch showed the wrong time and only two screws, so the 9:14 dial and the four screws are drawn by code, and the two generated screws were erased from `anh/pc-vit.png` (regenerating that layer brings them back); shot r3, the door that was never bolted, is a 3D cutaway of the tower (`thap.js`, imported by `canh.js`, with Three.js 0.188.0 vendored in `giay/three/`), its wood, stone and lamp cut from the generated plates and Tom's arm cut from `pg-tom` at fixed pixels, so regenerating those layers means checking r3 again; premises in `kenh/dang/trinh-tham-2.md` | `hai-dang-giay-en.mp4` |
| `co-dau-giay-en/` | "The Bride Who Never Came Out", Inspector Vance's second case (a disappearance; no one was harmed), 3.5 minutes in the same look and format; the solution rests on which hand holds the bouquet and the pen, and the model does not draw hands on request, so `canh.js` flips the bride and Clara until both sit in the left hand (`BOUQUET_LEFT`, `PEN_LEFT`); the photograph and Lily's note are drawn by code; `pg-vance` is copied from `hai-dang-giay-en` | `co-dau-giay-en.mp4` |
| `co-vua-giay-en/` | "Checkmate for the Wrong Man", Inspector Vance's third case (a poisoning the victim survives; the poison was meant for someone else), 3.5 minutes in the same look and format; the wall of photographs, the close-up board of the castling move and the small top-down board are drawn by code (the generated board came back as a shapeless octagon, and the twist rests on who holds white); no poison is named | `co-vua-giay-en.mp4` |

The stories share some layers (skies, sea, ground, hut, King Hùng): the png or jpg is copied into each
story's `anh/` and its prompt repeated in `anh.js`, so every folder still builds on its own.

A paper-cut story folder holds three files and `anh/`; the engine is shared in `giay/`:

- `loi.js`: `const SHOTS = [{ label, mood, hot, lines: [[speaker, text]] }]`. One short sentence
  per shot in a short. `hold: <seconds>` in a shot adds that much silence after its last line (the page, the music and
  the `.srt` all wait), for a scene that plays out without words, such as the dance in `vo-doi-01-giay`. A speaker other than `null` needs an entry in `VOICES` of `doc.js`. The last shot is
  labelled `kết` and shows the title card. `const SUBS = false` burns in no subtitles and leaves only the paper labels on things in the picture (the
  user asked for that on the science stories). `const LANG = "en"` makes it an English story (see Narration);
  an English cut is its own `-en` folder with copies of `anh/`, `anh.js` and `canh.js`, its labels and title card in English.
  `const SFX = true` makes `giay/quay.js` mix a synthesized paper pop where each `tag` first shows and a paper swish at each
  scene change over `xuat/am.m4a` (into `xuat/am-sfx.m4a`); stories without it sound as before. `const SFX = "swish"` keeps only the scene swishes (the user found the pops too much in the long mystery).
  `const VI = { <shot label>: [sentence, ...] }` makes `giay/quay.js` also write `<folder>.vi.srt`, Vietnamese subtitles on the English timeline, for YouTube's subtitle track. The cue times come from
  `window.CUES` and `window.SCENE_STARTS` in `giay/may.js`. Claude cannot hear: the levels are a guess for the user to judge.
  `const WIDE = true` in this file makes the story 1920x1080
  instead of 1080x1920: a long video, several sentences per shot, subtitles along the bottom.
- `anh.js`: the layers, built with `plate` (full-frame backdrop, stored as jpg), `prop` and `puppet`
  (painted on flat magenta and stored as png, so the page can key them out). A wide story passes
  `[1536, 864]` to `plate`. A story that is not a folk tale sets `module.exports.style`, because the
  default look asks for Vietnamese woodblock motifs. One image may carry its own `style` (`{ ...prop(...), style }`),
  so a story can mix two looks, as `vo-doi-01-giay/anh.js` does. An image with `from: "<another image>"` is generated
  from that image as a reference (`mflux-generate-flux2-edit`), which keeps a person's face and clothes from pose to pose:
  `quan-net-04-giay/anh.js` makes six poses of one boy that way. List the reference first. An edit took about 400 s and
  18 GB at its peak on 2026-12-23 against 160 s for a plain image, and its background comes back paler (run `giay/nen.js`).
- `canh.js`: `PLATES`, `CUTS` and `SCENES`, then `start({ plates, cuts, scenes, card })`. A scene
  serves one or more shots in a row and draws them with `draw(ts, i, u, line, v)`: seconds since the
  scene began, which of its shots is playing, seconds into that shot, which sentence of the shot is
  being read and seconds into that sentence. A sheet of paper slides across when
  the scene changes.
- `giay/may.js` is the engine: `P(name, x, y, w, { rot, flip, alpha })` draws a layer with its
  bottom centre at (x, y) on the 1080x1920 frame, and there are `plate`, `sea`, `rays`, `tag`,
  `ring`, `bubble`, `shards`, `confetti`, `sparkles`, `tears`, `pop`, `hop`, `sm`, and `space` and `globe`
  for views from orbit. Everything drawn
  must be a function of the time passed in: no CSS animation, no `Date`, no state between frames.
  `view(x, y, zoom, fn)` is a camera: it draws `fn` with the scene point (x, y) in the middle of the frame, so a scene can pan,
  push in and cut between shot sizes (the older stories' local `cam(t, fn)` only creeps closer).
  A scene with `flat: true` gets no paper grain and no vignette. For the dance-game world of Vô Đối there are `avatar`
  (a body with one shared head pasted on its chin, from anchors measured per body), `badge`, `chat`, `glowText`, and
  `hud(t, bpm, from)`, the arrow row and beat bar drawn on the music's beats, which needs the story's bpm in step with
  its `PIECES` entry.

Build a story from the repo root, in this order:

```bash
export PLAYWRIGHT_PATH=~/ai-models/playwright/node_modules/playwright
node giay/sinh.js <story-folder> all     # the layers that are missing; <name>:<seed> redoes one
node doc.js <story-folder>               # narration into xuat/tieng and xuat/durs.json
node giay/nhac.js <story-folder> [off]   # xuat/am.m4a: narration over the music, or narration only with "off"
node giay/quay.js <story-folder> sheet   # xuat/kiem.jpg: three frames of every shot. Look at it.
node giay/quay.js <story-folder>         # <story-folder>/<story-folder>.mp4 and .srt (subtitle timeline)
```

- `node giay/capcut.js <story-folder>` (CapCut closed) writes a CapCut draft named after the story into
  `~/Movies/CapCut/User Data/Projects/com.lveditor.draft/`: the mp4 muted, `xuat/loi-ke.wav`,
  `xuat/nhac.wav` and the `.srt` cues on four tracks, so another language needs no new recording. It
  points at the files in the story folder and copies nothing. An existing draft is replaced only with
  `force`. The draft format is unpublished: `giay/capcut-mau.json` is an empty draft from CapCut 9.8.0
  for macOS, and a later CapCut may refuse it. The voice plays at full level and the music at half, without the
  ducking and loudness pass of `am.m4a`.
- Generation uses `mflux` with FLUX.2 klein 4B (Apache 2.0, so the output may be monetised). The
  tool and the 15 GB model live outside the repo in `~/ai-models/`. A layer takes 20 to 40 s on an
  idle machine and minutes on a busy one, and the machine is slow meanwhile.
- Look at every generated layer before placing it. Note which way a puppet faces (`pg-chim` flies
  left as generated) and record it in the story's `canh.js`. Draw puppets in front of and below
  the scenery they must not cover; the captions sit at about 1320 to 1430 px.
- The lengths in `durs.json` come from the real voice. To lay out a story while the voice is still
  being fetched, write estimated lengths there (about `1100 + 62 * letters` ms per line); `doc.js`
  overwrites the file when it finishes.
- `giay/nhac.js` plays one unbroken pentatonic piece and only adds or drops layers with the mood. `const MUSIC = "<piece>"` in
  `loi.js` picks one of its `PIECES` (`song`, the default, and `air`, `earth`, `fire`, `water`, `stone`, `night`, grave, for the mystery, and `dance`, 128 BPM, for Vô Đối, with `dance2` and `dance3`, variations at the same tempo whose real-life moods (tense, calm, sad) drop to a lo-fi groove, since the user found one tune over eight episodes repetitive (episode 7 on dance2, 8 on dance3): each its own instruments, tempo, key and melody), so Shorts posted day after day do not share one tune (the user asked on 2026-11-25).
  The root `nhac.js` restarts a random melody at every mood change, which sounds harsh in a cut of
  short shots, and the user disliked it.
- `giay/quay.js` steps the page frame by frame (`window.renderAt(seconds)`), so no frame is dropped.
  It needs `PLAYWRIGHT_PATH` in the environment (see Setup). When Playwright reports `Executable doesn't exist`, its own
  Chromium build is gone from `~/Library/Caches/ms-playwright`: reinstall it, or run with
  `CHROME=<path to another chrome-headless-shell>`. Every recorder in the repo reads it.
- What the model gets wrong, so check for it: a sky plate often comes back as a sheet of paper with a
  pale border (draw it enlarged, see `back` in `300-trieu-nam-giay/canh.js`, or draw it by code, as
  `space` does); slim standing puppets are much taller than wide ones at the same width; an animal
  described as prehistoric comes back as a two-legged dinosaur unless the prompt says four legs and
  "not a dinosaur"; a globe shows today's continents, so `globe` draws hand-sketched outlines instead; the word "rhinoceros" always brings a horn back; a puppet's background sometimes comes back pale pink and keys only halfway, leaving a see-through box: read a background pixel (min(R,B) - G must be over 100) or look at `kiem.jpg`; when another seed does not help, `node giay/nen.js <folder> <name> ...` repaints a flat pale background, closed pockets included, as pure magenta (rerun it after regenerating that layer).
- Science stories state figures, from published estimates named in a comment at the top of each `loi.js`.
  On 2026-11-23 a web search checked every claim in the two science stories and the wording was softened where
  it overstated (the 4.5 km wave was brief, the heated sky is debated, oxygen as the cause of giant insects is a
  hypothesis). It read search summaries, not the papers, and some claims (the 20 km/s speed, the 3000 km to
  Tanis, the sharks, crinoids and cockroaches) found no source. The Vietnamese mp4s were recorded before that fix.
- Captions cover about 1320 to 1430 px in a short and the bottom 160 px in a wide story.
- The machine has 24 GB and swaps heavily when other apps are open: run one heavy job at a time
  (generation or recording, not both). On 2026-11-20 Claude Code stopped both for low memory.
- Generated pictures are not checked against history or custom: costumes, ships and helmets are the
  model's guess from the prompt.

The earlier SVG cuts of Bạch Đằng (wide and vertical) and a 3D-film-style still cut (`bach-dang-ai/`) were
removed on 2026-11-20; they are in git history up to `f77217d`.

A scene that needs real depth (a building in section, a mechanism, a camera pulling back) can be drawn in Three.js inside a
paper-cut story: follow the `canh-3d` skill (`.claude/skills/canh-3d/SKILL.md`).

Uploading or scheduling a finished video on YouTube Studio and as a Facebook reel follows the `dang-video` skill
(`.claude/skills/dang-video/`): its scripts run the steps in a hidden tab and read the schedule back from the saved video,
because on 2026-12-23 a form that showed 12:00 was saved as 00:00.

## The staged commands

Four slash commands wrap that order with a review pause between stages. `content.json`
at the repo root (gitignored) carries the script, the settings and the status between
them: `/kichban <tệp kịch bản|nội dung> <voice-over> [nu|nam|linh] [speed=] [music=]
[style=] [format=] [len=] [folder=]` writes it (the script verbatim); `/chuanbi` analyses the script, writes the
folder's `loi.js`/`anh.js`/`canh.js` plus `VOICES` entries in `doc.js` for new speakers
and estimated `durs.json`, then — after asking — generates the layers (rerunning it
resumes; `sinh.js all` only makes missing files); `/soatanh` checks every layer with
`node giay/soat.js <folder>` and with its own eyes, fixes the `LEFT` facings, writes the
per-image status and offers `sinh.js <name>:<seed>` for the bad ones; `/quay` records
voice → music → `kiem.jpg` sheet, saves `status.pausedAt = "sheet"` and WAITS — `/quay
tiep` resumes straight at the recording if voice, music and sheet are still fresh. It
refuses when an image's mtime no longer matches its checked status. `soat.js` checks the
cheap facts (file, size, mtime): exit 0 all pass, 1 something off, 2 `anh.js` broken.
`node doc.js <folder> nam` makes Nam Minh the narrator instead of Hoài My.

## Setup

Needs `node`, `ffmpeg`, Playwright with a Chromium build, and `edge-tts` in a venv at the repo root
(`.venv/bin/edge-tts`, from `pip install edge-tts`). Playwright 1.65.2 is
installed outside the repo in `~/ai-models/playwright` (2026-12-30; `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install
playwright@1.65.2` in that folder). Pass `PLAYWRIGHT_PATH` in the command. Do not read, source or edit `.env`: the user asked
for that on 2026-12-30 and gives a value when one is needed.

English narration needs Kokoro-82M (code and weights Apache 2.0) in a Python 3.12 venv outside the repo:
`uv venv ~/ai-models/kokoro --python 3.12`, then `uv pip install kokoro==0.9.4 soundfile` and the spaCy
`en_core_web_sm` 3.8.0 wheel into it. The model (about 330 MB) downloads into `~/ai-models/hf` on first use.

VieNeu-TTS for Vietnamese stories that set `VIENEU`: `uv venv ~/ai-models/vieneu --python 3.12`, then
`VIRTUAL_ENV=~/ai-models/vieneu uv pip install vieneu` (3.8.7 was installed on 2026-12-10; CPU through ONNX Runtime, no
PyTorch). Its model also downloads into `~/ai-models/hf`.

## Narration

`node doc.js <story-folder>` reads every line into `xuat/tieng` and writes `xuat/durs.json`; line lengths
drive the whole schedule. The narrator and women are `vi-VN-HoaiMyNeural`, men are `vi-VN-NamMinhNeural`,
each character with its own pitch in the `VOICES` table of `doc.js`.

- `const TEMPO = 1.1` in a story's `loi.js` reads it 10 % faster (the user asked for that on the two
  science stories). It is applied to the saved recordings, so changing it needs no network.
- **The online voices refuse requests at random.** edge-tts is an unofficial free endpoint and answers
  `NoAudioReceived` in bursts. `doc.js` waits and retries, and keeps every line it got in
  `xuat/giong-luu/` by voice and wording, so rerunning only fetches what is missing.
  `node doc.js <story-folder> say` uses the local macOS voice "Linh (Enhanced)" instead: one voice for all.
- **edge-tts may not be licensed for monetised videos.** Microsoft staff say commercial use of these voices
  without a paid Azure Speech resource may breach its terms. A story meant to earn money uses Kokoro, VieNeu or the
  user's own voice.
- `const VIENEU = { "": "Thiện Minh", "Tuấn": "Adam bựa" }` in a Vietnamese story's `loi.js` reads it with VieNeu-TTS v3 Turbo
  (`giay/doc_vi.py`; code and weights Apache 2.0, its model card allows the audio in monetised content) on this machine, by
  named preset voice and without reference audio: the narrator under `""`, and anyone unlisted reads with it. It needs no
  network after the first run and never refuses, cached in `xuat/giong-luu/` like the other voices. A run of the same line
  gives slightly different audio each time, so the cache is what keeps a story stable. Its pace is faster than edge-tts,
  so the Vô Đối stories read at `TEMPO = 1`. On 2026-12-10 the user chose Thiện Minh (narrator), Adam bựa (Tuấn) and Hải Đăng (Minh at 14).
  A speaker written `"Nội": ["Mỹ Duyên", 0.88, 1.02]` is that voice lowered to 0.88 of its pitch, then read 2 % faster; the shift is applied to the saved recording.
  A fourth number, `["Mỹ Duyên", 0.82, 0.9, 36]`, also makes the voice waver by that many cents through `giay/gia.py`: the old woman the user chose for
  the Tết serial on 2026-12-28 (with `READ` putting "..." between her words). Breath noise was tried and heard as a crackle, so none is added.
  `const READ = { "gg": "G G" }` in `loi.js` changes how the voice says a word while the subtitle keeps it (VieNeu slurs "gg").
  `list_preset_voices()` in the installed SDK (3.8.7) names 25 voices, not the list on the model card.
- A story with `const LANG = "en"` is read by Kokoro (`giay/doc_en.py`, voice `EN_VOICE` in `doc.js`, `af_heart` unless the
  story's `loi.js` sets `const VOICE`) in one run on this machine, offline after the first run downloads the model, cached in `xuat/giong-luu/` like the online voices.
  On 2026-11-30 the user accepted `af_heart` and `bm_george` and rejected `am_michael`.
  `const CAST = { "Mrs Hale": "bf_emma" }` in `loi.js` gives a speaker of an English story its own Kokoro voice; the narrator and anyone unlisted read with `VOICE`.
- A recording of the user's own at `<story-folder>/thu/<shot label>-<line index>.wav` (or `.m4a`, `.mp3`)
  replaces that line, in any language, and is not sped up by `TEMPO`. Rerun `doc.js`, `giay/nhac.js` and
  `giay/quay.js` after adding one.
- A time range in an outline the user gives ("0:00–0:30 – Hook") sizes that part. Never read a clock mark
  out or show it as a label.

## Checking the result

- Nobody can judge the picture from the code: look at `xuat/kiem.jpg` before the full recording, and
  compare the video and audio stream lengths with `ffprobe` after it.
- Claude cannot hear. Voice quality, mispronounced words and the music are for the user to check, and
  the report must say so. The music is synthesized: its level is measured, its taste is not.
- **Exported mp4 files stay out of git** (`*.mp4` is ignored): GitHub rejects any file over 100 MB.
