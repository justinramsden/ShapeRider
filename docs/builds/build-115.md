# Shape Rider build 115: a first music sketch on the weight clock, and what a review of builds 112 to 114 found

Status: built 14 Dec 2026. **Not yet played or heard by Justin.** Claude cannot hear: everything said about the music below is what the code does, not how it sounds.

## Why

Justin, 14 Dec 2026, had about five hours of Claude's time to spend and asked for a plan. From the plan he chose the music sketch, and chose that new things should arrive switched on. Asked how long the game should wait before starting over, he said: "I'm thinking more like 24 hours. But we better leave this decision till later." That is recorded in `docs/game-design.md` section 16 and nothing was built for it.

The rest of the time went on work that needs no decision from him: a review of the last three builds by fresh readers, a book of every word a player can see, a measured report on how a whole sitting goes, and an hour-long sitting on the real page.

## 1. The weight music (a sketch)

This is item 3 of the art plan in `docs/time-and-gravity.md` and the study of form in `docs/ideas-bank.md`, written as original notes. No note is taken from any song.

What it does:

- **The pulse is the hero's weight.** On the Line the band plays. In the air it stops, and one note hangs.
- **The landing is the downbeat.** When you land, the band comes back in on the first beat of the next bar, at once (measured: within 10 ms of the landing). So your landings are the bar lines, and the tune moves forward one bar each time you come down.
- **Trick strokes play notes.** Each stroke in the air plays a note of the game's scale. Right and up step higher, left and down step lower, so a combo is a short riff you wrote. The left thumb plays an octave lower.
- **The hook is in the bass, and it comes first.** Resting, the world keeps the slow line you like, unchanged. Riding calm, it is a bass hook alone. When the ride builds, drums and a muted guitar join on the same hook. At a peak everyone is in, with a lead in octaves.
- **A shuffle** at 144 beats a minute: three steps to a beat, played on the first and third.
- **Heavy drives harder and lower**: a drum on every beat and the bass an octave down. The tempo does not change.
- **The band answers.** A clean landing with a trick in it is answered by two short shouted notes. A bigger landing gets a louder answer.
- **Red is the absence of music.** A collision takes the drums and guitar away for one bar. Only the bass stays.
- **Towns keep the town music of build 84**, and the wall's drum fill still marks the way in.

The "guitar" is two saw-wave voices pushed through one soft clipper together, the way strings share one amplifier. Whether that reads as a guitar on a phone speaker is for your ear.

In Tune, all on:

- "Music on the weight clock (sketch)". Off is the music of build 114, exactly.
- "Trick strokes play notes".
- "The band answers a landing".

Measured on the real page, not heard: the new music is within 2 dB of the old music's loudness at each band size, nothing clips, and its share of sound above 400 Hz (where a phone speaker is strong) is about the same as the old music's.

The notes are in `index.html` under `WM`: `hook` and `lead`, eight bars of twelve steps each. Your own piece can replace them there.

### Listen for these first

1. Is the stop in the air a held breath, or does it feel like the music keeps breaking? You jump a great deal, so the band is silent for a large share of a ride.
2. Does the landing hit feel like yours?
3. Are the stroke notes pleasing or busy? They sound together with the trick sound the game already had.
4. Can you hear the bass hook on the phone's own speaker when riding calm?
5. The shouted answer: fun, or too much after the tenth time?

## 2. What the review found, and what was fixed

Two fresh readers went through everything builds 112 to 114 changed, one for the simulation and one for the page. Neither found a crash. These were real and are fixed:

**On the page**

- **The Ark was hidden behind MEGA and RUSH.** The gentler boss camera of build 114 framed the Ark's top where the bigger buttons now sit. In one measured fight its dome was behind the buttons in 462 of 1,434 samples. The camera now keeps the Ark's top below the buttons: 0 of 2,197 samples after the fix.
- **Words at the top middle ran under FLOW.** "THE MIRROR SHATTERS RED" read as "THE MIRROR SHATT", and the points of a landing were half covered. These words now keep their height and slide left, clear of the buttons. Lowering them was tried first and rejected: they sat on the Line ahead of the rider.
- **Tune > Power buttons did nothing on screens 700 px wide or less**, and Copy settings misreported it. It works at every size now. On the narrowest phones (600 px or less) the buttons are the build 113 size, because the larger ones covered the Menu button there.
- **Tune > "Start from the beginning", switched off mid-sitting**, replaced what the sitting had earned with what was stored, and did not tell the game which courses were already beaten. It now adds the two together and tells the game.
- **The thumb log counted rail balancing as left-thumb scribbles.** It no longer does. If you sent a thumb log from builds 112 to 114, its left-thumb "scribble" count was inflated by rails.

**In the simulation**

- **At momentum ×2 and above a gap could throw you before its lip**, so you could not jump it and fell. The rise before a gap was only ever made gentle enough for speeds up to about 1,320 px a second. It is now as long as the speed asks. Falls in 360 minutes of scripted riding: 1 at ×2 and 2 at ×2.5 before, 0 and 0 after. Tune > "Room and sight for hazards at speed" off restores the old rise. Courses are untouched.
- **At a fork, the end of both roads could come on screen before you had chosen**, because the wider view of build 113 sees further than a fork was built. Forks are now built as far as the view sees. Measured at ×2.5: 12 of 89 forks before, 1 of 75 after (86 px of nothing, first seen while in the air).
- **A summit on the steep ground momentum opens** was given a last stretch of negative length, a small kink. Fixed.
- **The Mirror**: a shape carried one stroke too far (a Hook traced on into a Cup) stopped counting as a copy when build 112 added the new shapes. It counts again.
- **Webs with "Room and sight for hazards" off** were not placed exactly as in build 112. They are now.
- **The Reach went on for up to two minutes after momentum was lost.** A region opened by momentum now ends at the next quiet seam once momentum is well under its mark.

## 3. Found and left alone

- **The landing flash sits above the ball on a small phone** (667 px wide), where it used to sit ahead of it.
- **The card of eight shapes overlaps the bottom-left words** on screens 667 px wide or less. That came in with build 112.
- **Old track is never dropped.** After an hour the game holds about 2,200 pieces of track and uses about 20 MB more than at the start. The simulation did not get slower for it.
- **The long ramp is rare**: 13 in 90 scripted minutes at ×1.6, against about 330 ordinary kickers.
- **Rows of spikes at speed are all half a second apart**; the build 113 note said the spacing had no upper limit. It has one.
- **The "Field by region" trial**: the dashed lines of the terraces slide a little as the lines bend, so "nothing new moves" was not quite true. It is off by default.
- **Wording clash, yours to settle**: the two-thumb bonus says `MIRROR +400`, and the Mirror boss says `MIRRORED`.

## 4. Three new documents

- **`docs/words-book.md`**: every word a player can see, 376 entries, with where it is shown, the line it lives on and its status. One entry has your approval on record (`NOW {n}`). None is recorded as your own wording. Everything else is placeholder. A note in the book asks one question: build 101's note says the keepers' greetings "are exactly as in Justin's brief", but the brief is not in the repository, so they are marked placeholder until you say. `node tests/words1.js` checks the book against the game and lists any word the book lacks; `node tests/words1.js fix` rewrites line numbers after a build moves them.
- **`docs/sitting-report.md`**: 78 scripted sittings of an hour each. Its summary is the first page. The scripts are in `tests/sitting/`.
- This note.

### What the sitting report says, in short

These are scripted riders, not people.

- **The game has no end and no way to lose.** Nobody fell once in 78 hours. Nothing is ever taken away.
- **Skill shows in points and momentum and little else.** A rider who only rests a thumb reaches 4 of the 9 towns, meets all three bosses and earns 124 coins a minute.
- **The stall timer sets when towns come, not the gates.** The skilled rider earned the last town by minute 6 and reached it at minute 26.
- **Most new things are met in the first ten to twenty minutes.**
- **The ground momentum opens is seen late and rarely.** The skilled rider who stays on top spent 0.4% of the hour at ×1.4 or more and never saw the chute.
- **Gold on all nine courses is the nearest thing to an end.** The skilled rider got there in 3 of 12 sittings, at minutes 46 to 59. After it, no town and no course is dealt.

Three things in it look like slips and were not changed, because each is a balance choice: a rail slip costs half your momentum, the same as a hit; a rumour of a town can be shown after you have already met its gate (seen in the report's copy of the page rules, not confirmed on the real page); and the test suite's skilled rider buys levels by a route a phone does not offer.

## 5. Corrections to the build 113 note

- "Hits halved" at high momentum was partly because the rider is counted as resting about twice as often on the new ground, and resting removes hazards.
- The scripted skilled rider, left alone, was above ×1.35 only 1% of the time. Build 113's numbers come from holding momentum fixed in the test. So build 113 mostly changes what a strong human rider meets, and only your play can say how.

## Tests

Run from a scratch folder on 14 Dec 2026.

- **Riders** (`test5.js`, idle, clumsy, random and skilled, three seeds each, run twice): `falls 0` for every rider on both passes.
- **Bench**: `all cards pass`.
- **Page**: `playX` closed with `errors []`; `playG sword`, `playTown`, `playTowns` and `playOrder 9 2 low` all `errors []`; `playField` and `playKeep` all passed; `music1` all passed.
- **`playTalk` failed on the first run, and that was a real fault in this build.** The save switch (section 2) had been rewritten to add the sitting to what was kept, and the rewrite dropped which speakers had been heard and which musing came next. Fixed, and `playTalk` then passed (`all passed`, `errors []`); `playKeep` was run again after the fix and passed.
- **The rest of the list** (`mo1`, `shape1`, `clock1`, `effort1`, `rest1 300`, `variety`, `wall1`, `course1`, `fork2`, `wear1`, `coins1`, `pick1`, `soon1`, `nail1`, `after1`, `boss5`, `town1`, `swing1`): all passed. `mo1` has a new part: three simulated hours pinned at momentum ×2.5 with the widest view, no stretch of negative length, falls 0.
- **`marks.js`**: the same suggestions as in build 114 (afternoon and hour a little higher than the marks now, thoughts a little lower). The courses did not change. No mark was changed.
- **`words1.js`** (new): 376 entries, 686 line numbers, nothing moved, changed or missing.
- **`build1.js`**: build 115, README 115, note present.

### An hour on the real page

One scripted sitting of 60 minutes on the build 115 page with the weight music on, the processor slowed four times to stand in for a phone:

| Minute | Memory in use | Page elements | Listeners | Errors | Track pieces held |
|---|---|---|---|---|---|
| 0 | 3.2 MB | 910 | 137 | 0 | 3 |
| 20 | 5.8 MB | 910 | 137 | 0 | 583 |
| 40 | 6.9 MB | 927 | 137 | 0 | 1,190 |
| 60 | 8.0 MB | 952 | 137 | 0 | 1,918 |

- No errors, no falls, and the rider was really riding (score 72,886, 74 hits).
- Memory grows by about 5 MB an hour. The cause is that the game never lets go of track already ridden (`sim.pieces`). That is small, and it is left alone for now: several parts of the game look pieces up by number, so trimming them is not a one-line change. Worth doing before sittings get much longer than an hour.
- Nothing else grew without limit: listeners stayed at 137, and the other lists that grew are capped (the last 120 of this, the last 40 of that).
- The time to draw a frame did not climb over the hour in a way this run can show (middle value 6 to 8 ms throughout). Other checks were sharing the processor during the run, so the frame times are rough. This says nothing about a real phone's heat or battery.

### Not checked

- How any of the music sounds. Claude cannot hear.
- Loudness was compared with the older music by measurement only (within about 2 dB, no clipping).
- Nothing was run on a real phone.

## Not yet played

All of it. Builds 112, 113 and 114 are also unplayed, as are 104 to 106 and 108, and the prices and fork timing of 109.
