# Shape Rider build 116: a note pad for the music, and three small fixes

Status: built 14 Dec 2026. **Not yet played or heard by Justin.** Claude cannot hear: what is said about sound below is what the code does.

## Why

Justin (12 Dec 2026) is a guitarist and means to write the game's music himself; Claude writes it for now. Build 115 put a first sketch on the weight clock, with its notes in `WM` inside `index.html`, which only Claude can comfortably change. This build gives him a page in the game where he can type a bass hook and a lead and hear them at once, on the phone, without Claude. It was not asked for; it follows from his choice of the music sketch (14 Dec 2026) and from his wish to write the music.

The three fixes come from the build 115 reviews and the words book.

## 1. The note pad (Menu > Notes)

**Try this first.** If the text box cannot be typed in on the phone, or the phone's keyboard covers the part being typed, say so: that is the one thing here a desktop check cannot show.

Open the Menu and press **Notes**. The pad sits at the top of the screen. While it is open the game's own music is quiet.

What is in the box is the music as it stands:

```
key E
tempo 144
hook
0 - 0 12 - 0 7 - 7 10 - 12
(seven more bars)
lead
19 - - 17 - 15 - - 12 - - .
(seven more bars)
```

- One line is one bar. A bar has twelve steps: four beats of three, which is what gives the shuffle.
- A number is a note, counted in semitones above the key note, the way frets count up one string: `0` is the key note, `12` its octave, `7` the fifth, `-5` the fourth below.
- `-` holds the note before it. `.` is a rest.
- `hook` is the bass line; a rhythm guitar doubles it. `lead` is the top line, played in octaves, and is only heard when the riding is at its hardest.
- Each part may be 1 to 16 bars and goes round. They need not be the same length.
- `key` takes C to B (sharps as `F#`). `tempo` takes 60 to 240.

The buttons:

- **hear hook**: the bass line alone with a soft hat, as the band plays it when the riding is calm.
- **hear all**: the whole band as at a peak: drums, muted chords, the lead.
- **stop**: quiet again.
- **reset**: the notes Claude wrote in build 115 come back.
- **copy**: puts the text on the clipboard, to paste into a message to Claude or into a notes app. Text written elsewhere can be pasted into the box the same way.
- **done**: takes the notes as typed and closes the pad; the game plays them from then on. If a line cannot be read it says which, and stays open. (The Menu button closes the pad without taking anything.)

A line that cannot be read is named at the top of the pad by its line number (`line 6: 11 steps, a bar has 12`) and nothing changes until it is put right.

What the band does with the notes is not typed; it builds itself. The chord of each bar stands on the first note of that bar's hook line. The drums, the muted guitar, the fill at the end of every fourth bar, the hanging note in the air and the band's answer to a clean landing all follow from that.

The notes are kept on the device until the next build, the same as sound edits. This is the one thing besides Tune's "Keep progress" trial that outlives closing the game; it is a workbench, not progress. To keep a tune past a build, press **copy** and send it: Claude then writes it into the game as the built music.

Limits, known:

- One note at a time in each part. No chords of his own choosing yet, no drum writing, no second section (verse and chorus are one loop).
- The three steps to a beat are fixed. Straight sixteenths cannot be written.
- The town music is separate and is not on the pad.

## 2. Red is for what hurts

The words book found four messages drawn in red that are not hazards: `need 3 trick points` (and its kin), `no room`, `recharging` and `misfire`. The standing rule is that red is for enemies and hazards only. They are now drawn in the muted grey. Hits, crashes, falls, slips and rough or hard landings stay red.

## 3. A rumour that is no longer news

The Herald's rumour of a town ("They say it is only there for those with a Now of 4,000 or better") waits for a calm moment before it is shown. The sitting report (build 115) counted, in its copy of the page's queue, 43 of 56 rumours reaching the skilled scripted rider after the mark had already been met. The page now drops a rumour whose mark the rider has met by the time it would be shown. `tests/rumour1.js` checks this on the real page.

Not confirmed: how often this happened to a person. The count came from a scripted rider that climbs faster than most people will.

## 4. The corner words on a small screen

On screens 667 wide and under, the eight-shape trick card reached the two corner labels and sat on top of them (found by the build 115 review, left unfixed then). On those screens the labels now sit just above the card. Wider screens are unchanged.

## Words added

All placeholder, Claude's: the Menu button `Notes` / `write`; the pad's title `MUSIC NOTES`; its buttons `hear hook`, `hear all`, `stop`, `reset`, `copy` (`copied`, `copy failed`), `done`; and its error lines. They are in `docs/words-book.md`.

## Tests

Run from a scratch folder on 14 Dec 2026, the whole README list.

- **Riders** (`test5.js`, four riders, three seeds, run twice): `falls 0` in all 24 runs.
- **Bench**: `all cards pass`.
- **Page**: `playX` closed with `errors []`; `playG sword`, `playTown`, `playTowns` and `playOrder 9 2 low` all `errors []`; `playTalk`, `playField`, `playKeep` and `music1` all passed.
- **`notes1.js`** (new, on the real page): the pad opens from the Menu showing the built notes; it is quiet until a hear button is pressed; "hear hook" plays the bass with no chords, lead or snare; "hear all" plays rhythm and lead; a touch puts the cursor in the box and keys go to the box, not the game; a typed hook in a typed key and tempo is what is heard, in the pad and then in play; a bar of the wrong length is named by its line and nothing changes; "done" with a bad line stays open; the notes come back after the page is opened again; "reset" restores the built notes; a new build clears kept notes; the pad fits a 568 by 320 screen. All passed.
- **`rumour1.js`** (new, on the real page): a rumour whose mark is already met is dropped; one whose mark is not met is shown. Passed.
- **The rest of the list**: all passed. `marks.js` gives the same suggestions as in builds 114 and 115; no mark was changed.
- **`words1.js`**: 395 entries, nothing moved, changed or missing.
- **`build1.js`**: build 116, README 116, note present.

Not checked:

- **Typing on a real phone.** The check types with a desktop keyboard into a browser the size of a phone. Whether the phone's own keyboard covers the box, and whether iOS or Android lets the box take the cursor, is not known.
- How anything sounds.
- The corner words were looked at in pictures at 568, 667 and 844 wide, not on a phone.

## Not yet played

Everything in this build, and all of builds 112 to 115. `docs/playtest-next.md` has the list in the order to try.
