# Shape Rider build 112: always from the beginning, and more for two thumbs

Status: built 14 Dec 2026. **Not yet played by Justin.** Every number and every new word here is Claude's first attempt.

## Why

Justin, 14 Dec 2026: "Can i have a game that always starts from the beginning? Of course I can. It seems so old fashioned I didn't even consider it before now. I think that's the plan." And: "Let's reimagine this as a game that restarts at the beginning if you ever fully close the program."

He had noticed that the game kept some things and lost others when closed, and asked for a check ("I may be wrong about the details, check"). He was right:

| Kept between openings up to build 111 | Lost at every opening, in every build |
|---|---|
| The belt (all trick points ever) | Coins |
| The best Now | Trick points |
| Each course's best score and its ghost | The levels of FLOW, MEGA and RUSH, and their wear |
| Which lines had been heard, and which musing was next | Shield, sword, torch and every other item |
| Minutes played | Towns found, bosses beaten |

So the game was already mostly a one-sitting game. Only the records were kept.

On the controls: "let's make sure we get the perfect touch screen interface... Make the best tricks the most pleasing thumb movement. But note that the controls are really good already and the tricks are good. Maybe we could add more advanced trick combos?"

## 1. The game starts from the beginning every time it is opened

- Nothing is read from the phone at launch and nothing is written to it. Belt, best Now, courses and lines heard all belong to the sitting.
- The save that builds up to 111 kept is **left where it was, untouched**. Tune > "Start from the beginning" off reads it and carries on keeping it, as build 111 did. With the switch on, "Reset progress" clears the sitting only.
- Sounds edited in the sound editor are still kept; they are settings, not progress.

What follows from it, to notice when playing:

- **The opening is said on every launch.** It was "once per save" before. One tap passes it.
- **The belt is now a measure of one sitting.** The marks were set for a lifetime: brown at 180,000, black at 250,000, Black V at 3,000,000. At a Now of 15,000 that is roughly 12 minutes to brown and over three hours to Black V.
- **A course's gold and its ghost last for the sitting.**
- **A page that iOS throws away in the background also starts over.** A page cannot tell a swipe-away from the phone clearing it out of memory to make room. This is assumed from how phones treat pages, not tested on Justin's phone. His timer idea would settle it (see `docs/game-design.md` section 16).

## 2. Two more half turns, and the circle

The six shapes were four quarter turns (Scoop, Hook, Kick, Flick) and two half turns (Bowl, Wrap). The quarter turns came in mirror pairs. The half turns did not.

| Shape | Strokes | Worth, first time | Note |
|---|---|---|---|
| Cup | down, left, up | 540 | Bowl's mirror. Tracing it passes through Hook, as Bowl passes through Scoop |
| Fold | left, down, right | 540 | Wrap's mirror |
| Orbit | Bowl or Cup, plus one stroke that closes it | 960 | down, right, up, left; or down, left, up, right |
| Halo | Wrap or Fold, plus one stroke that closes it | 960 | right, down, left, up; or left, down, right, up |

- A circle is one trick. It pays by the rule the six already follow (60 times the strokes squared), and each of the four circles wears out on its own count, like any shape.
- Nothing that was traced before reads as less than it did. A Bowl carried one stroke too far used to stay a Bowl; now it is an Orbit.
- The card has eight cells. When a half turn is done, its cell shows faintly the stroke that would close it; closed, the cell takes the circle's name.
- On a rail a circle pays 560 and shoves the balance harder, by the same rule as before (bigger shape, bigger shove).
- FLOW and MEGA still perform the six only.
- Tune > "More shapes (Cup, Fold, circles)" off reads and pays exactly as build 111.

The names Cup, Fold, Orbit and Halo are placeholders.

## 3. The mirror

When the two thumbs trace each other's mirror in one flight (Scoop with Hook, Kick with Flick, Bowl with Cup, Wrap with Fold, or two matching circles), the landing says `MIRROR` and pays 250 on top of the 150 that two hands already paid. The same shape with both thumbs is still `2 HANDS +150`.

Why a mirror: the two thumbs sit as mirror images of each other, and research on two-handed movement finds that mirror-symmetric movement is the steadiest kind (sources in `docs/game-design.md` section 17). That research is about fingers and hands, not thumbs on glass, so this is a reasoned guess to be judged by feel.

Tune > "Mirror bonus" off pays as build 111. The word `MIRROR` and the 250 are placeholders.

## 4. A log of what the thumbs do

For every touch that draws two strokes or more in the air, the game now notes which shape it came to and how long each stroke after the first took. Tune > Copy settings ends with it, for example: `thumbs in the air: L Hook 4 (130 ms a stroke), R Bowl 22 (118 ms a stroke), R scribble 3 (...)`.

It is there so the shapes can be judged by numbers from real thumbs as well as by feel:

- A shape that is slow or often ends as a scribble is an awkward movement.
- The game's own yardstick for the powers assumes 150 ms a stroke. The log says whether that is true.

It counts the sitting only and nothing leaves the phone unless the text is copied.

## What to try first

1. **Close the game and open it.** Everything should start again: white belt, no best, the opening said.
2. **A half turn, then one more stroke to close it.** Does the circle feel like one movement or like a stroke too many? Which of the four comes most easily?
3. **Both thumbs at once, mirrored.** Scoop on the right with Hook on the left is the easiest pair.
4. **The card.** It is wider now (eight cells). Say if it is in the way.
5. After a few minutes, Tune > Copy settings and send the text. The last line is the thumb log.

## Tests

Whole quick list, on the final code. Results are in the reply that goes with this build.

- New `tests/shape1.js`: the six read as before with either switch; the new shapes are read; a circle is one trick worth 960; with the switch off a circle traced pays as its half turn; mirrors pay `MIRROR +400` in all; the same shape twice is `2 HANDS +150`; mirror switch off.
- `tests/playTalk.js` now checks the new rule: nothing is written; a second visit starts from the beginning and says the opening again; with the switch off the sitting is written and read back.
- By hand in the page: launched with a build 111 save in place (belt white, best 0, the stored save untouched afterwards); switch off (brown belt and best 21,195 back); traced down, right, up, left in the air (Bowl, then Orbit, on the card and at the rider); reset to defaults restores all three switches; `errors []`.

## Not yet played

All of it. In particular:

- Whether a circle is a pleasure or a strain, and for which thumb.
- Whether 960 for a circle and 250 for a mirror are right. A skilled player's score will rise; the medal marks were set without them, by riders who do not use them.
- Whether the opening on every launch is welcome.
