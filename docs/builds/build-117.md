# Shape Rider build 117: set back and clear out

Status: built 19 Dec 2026. **Not yet played by Justin.** Claude cannot hear, and has no phone: what is said below about sound is what the code does, and the black borders are untested on a phone.

## Why

Justin played build 116 and answered the playtest list on 19 Dec 2026 (`docs/game-design.md` section 19). Asked whether two readings were right and whether he was ready, he said: "music: that's correct. Tune Panel: removing a lot of things is correct. Start editing code". This is the first step of the order in section 19.10. It takes back two things he tried and rejected, clears the Tune panel of questions he has settled, and makes five small changes he asked for. Nothing new in the game's design is in it; towns, scoring, speakers and the bosses are the next builds.

## 1. The older music is the music again

Justin, of the weight music of build 115: "the music is jarring and hard to follow when its effected by big air jumps." Of the note pad of build 116: "The note pad works, it's difficult to use on my phone and not a fun way to write music, lets abandon ideas of generating music within the game. The previous music was pretty good most of the time, set the defaults back to the earlier build".

- The weight music is gone from the file: its notes, its two driven voices, the stroke notes, the answer to a landing, and its three Tune switches.
- The note pad is gone: Menu > Notes, the box to type in, its words, and what it kept on the device. The menu is Sounds, Music, Story and ride on again. Notes he typed in build 116 are erased from the phone the first time build 117 opens.
- What is left is the sound code of build 114, letter for letter (compared line by line with that build's file).
- The rule that follows, now in `CLAUDE.md`: no music that stops and starts with the rider's jumps, and no way to write music inside the game.

## 2. The Tune panel, cut down

Justin: "remove any tuning options that I don't likely need anymore". The split is the one in `docs/game-design.md` section 19.9, which he confirmed.

- 39 options are off the panel. Three went with the weight music. The other 36 are fixed where they were set, which is where every opening has started since build 114: the seven trials of the older music (all on), six of the background (his chosen field), five of the Director, twelve of the towns, three of momentum, and `More shapes`, `Sword and torch float beside the ball` and `Power buttons`.
- The panel now has 17 switches, 5 choices and 17 sliders, where it had 49, 11 and 17.
- Kept because the question is still open: `Start from the beginning`, `Jump to take a road from below`, `Pedlar rides alone`, `Boss camera`, `Mirror bonus`, `Weight clock`, `Weight runs the clocks`, `Heavy on the clock`, `Pendulum rod`, `Long low gravity`.
- Kept until build 118 builds what replaces them: `Speakers wait for calm`, `Show next town's gate`.
- Kept as tools: `Trick card`, `Director readout`, `Story text`, `Sound`, `Music`, `Scenery`, `Background`, `Next town`, `Buttons`, the sliders and the buttons at the bottom.
- New: `Dotted path at a fork` (section 5 below).
- The code behind the 36 is still in the file and does what it did. Clearing it out is for a later, quiet build, because deleting code paths is where accidents happen.
- Two controls were found that Copy settings never named and Reset to defaults never put back: `Pendulum rod` and `Next town`. Both do now.

## 3. Black beside the play area

Justin, 18 Dec 2026: "i want to change the side borders of the game to black instead of white."

- Claude's reading: the bars a phone leaves bare either side of the page when the game runs from the home screen. His view is 712 wide; a phone 812 wide with 50 set aside each side for the notch and the corners would give exactly that. This is an inference and he has not confirmed it.
- The change: the page behind the picture is black (`html` and `body`), and the picture keeps its own snow colour. A `theme-color` of black is declared too.
- What was checked: in WebKit's source the colour shown outside the page is the page's background colour, with the `body`'s laid over the `html`'s. So both are black. Whether those bars are what he means, and whether they turn black, only his phone can show. **Look at this first.**

## 4. `best` off the riding row

Justin: "I like this size but it blocks the "t" in best on my phone, would larger phones not block that letter?" Measured for section 19.6: with his numbers the word ran under FLOW on any screen narrower than about 780.

- `best` no longer ends the row beside the coins, the trick points and the Now.
- While a shop is open it is shown under that row, at the left, where nothing else is.
- The progress line of build 118 is meant to take it in.

## 5. The fork: sooner, and with a dotted path

Justin, of the fork about 12 seconds after a stall: "It may be too long". And of the road that rises from below: "Ya, I don't love it yet, try this: project your path with a faint orange dotted line showing your current trajectory on approach to the track fork."

**Sooner.**

- A town's course is due 3 seconds after its shop closes, where it was 8 (`FORK_SOON`).
- Measured with the scripted riders (`tests/soon1.js`): the foot of the climb is reached 8 to 10 seconds after leaving at the middle (four runs: 8.2, 10.0, 10.0, 10.3; it was 15) and never inside 5, and the road is chosen at about 14 to 16 (it was 19 to 21).
- Due after 5 or after 4 both measured 12 to the climb, so 3 was the first step that changed much. The number is Claude's guess.

**The dotted path** (Tune: `Dotted path at a fork`, on).

- What it shows: where the rider is going as things stand. On the ground, the road they stay on if they do nothing. In the air, the arc of this flight down to where it lands, and on along that road. Heavy and float move the arc at once.
- When: from 3 seconds before the branch point, by time at the rider's speed, until the game has chosen the road. It fades in and out over a third of a second.
- How it looks: small round dots, orange (`#f5821f` at six tenths strength), at the height of the ball's centre. They stand still in the world, so nothing crawls or pulses. They are drawn under the Line, the coins, the hazards and the rider, and hide none of them.
- Against the colour rules: it is 36 degrees of hue from the hazard red, and paler. It is nearer the gold of coins and the brown of rails (17 and 8 degrees), and it threads the coin rows, though a dot is much smaller than a coin. The game's other oranges are the fire trail, the torch and the orange belt; nothing that hurts is orange.
- How it knows: the page keeps its own copy of the simulation's rules of motion (`fpTrace`) and rides ahead by them, in the game's own steps of 1/120 of a second. The simulation itself is untouched. **Because it is a copy, any later change to how the rider rides, leaps, flies, lands or is put on a road has to be made in both places.** `tests/path1.js` fails when they part, and `CLAUDE.md` now says so.
- It does not guess. Where it cannot tell (a loop, drop or zig on the way, a gap, a creature or loot box within reach of the flight, a leap that follows a trick landing, a power or a rail) it fades out and shows nothing.
- Measured (`tests/path1.js`): 720 forks of all three kinds, each ridden to a random moment on the approach (on top or underneath, on the ground or in the air, heavy, floating, mid-trick, at momentum ×1 to ×2.1) and left alone from there. A road was foretold for 704 of the 717 that reached their fork, and it was the road taken in 704 of 704: 321 from the ground and 383 in the air. In 75,066 frames with a line, none showed the other road. (A second run on the same file: 705 of 705.) With busy thumbs the line was out for 1.5% of the frames of an approach.
- Cost: about 30 millionths of a second a frame on this machine, and only on the approach to a fork. A phone is slower by some factor not measured here; a frame has about 16,000 to spend.
- Riding underneath, the dots run below the Line, where the ball is. They are a path and not ground, but it is the one thing in the game drawn under the track.

**A limit found on the way, for the speed-band work.** The game lays track only a little past the edge of the screen, so at high speed a fork comes into being much less than 3 seconds ahead, and the line can only come up when the fork does. Measured on the page at 712 by 375: at momentum ×1 forks were laid 2.8 to 4.6 seconds before their branch point; at about 1,500 px a second, 0.5 to 1.6 seconds before it. That is a measure of what he calls "crazy fast" over ×1.5. Nothing in this build changes how far ahead the track is laid.

## 6. The tester's log

Justin: "I played many times before I closed and reopened and reset the game many times. If the following report contains only stuff about the most recent playthrough it does not reflect my actual experience."

- A run is an opening (from the first touch), a Restart, or a Reset progress. Each leaves one line.
- A line says: when it began, the build, the view's size, how long it lasted and how much of that was played, the best Now, the most momentum, style, coins, belt, towns found, courses ridden and golds, bosses beaten of those met, falls, hits, how it ended (`restart`, `reset progress`, `closed`, or `still open`) and where the rider was (riding, idle, in a shop, in the menu, at a panel, at a boss, on a course) at what momentum.
- The last 40 lines are kept on the device and Copy settings copies them after the report, newest last.
- It is a tool. Nothing in the game reads it, Reset progress leaves it alone, and a new build does not clear it. The game itself still starts from the beginning at every opening.
- A line is brought up to date every five seconds and when the game is put away, so a run that ends by closing the game is at most five seconds short.

## Words added

- Tune label: `Dotted path at a fork`.
- In the text Copy settings copies, not on screen: `pendulum rod off`, `next town {town}`, `no dotted path at a fork`, and the log's labels (`log, newest last`, `opened`, `restarted`, `progress reset`, `ended:`, `still open`, `riding`, `idle`, `in a shop`, `in the menu`, `at a panel`, `at a boss`, `on a course`).
- Gone: the note pad's 19 entries and 39 Tune labels. `docs/words-book.md` is brought up to this build, and marks the wordings that can no longer be reached because their Tune option left the panel.

## Tests

Run on the finished file, from a scratch folder, 19 Dec 2026. The simulation is byte for byte the same before and after the dotted path went in; against build 116 it differs only in `FORK_SOON` and comments.

- Riders: idle, clumsy, random and skilled, twice each: `falls 0` in every run.
- Bench: `all cards pass`.
- `playX.js`: `closed true errors []`.
- New in this build, all passing:
  - `sound1.js`: no trace of the weight music or the note pad; the sound settings an opening starts with are build 114's; with a leap every second and a half the music's count never goes back, and runs at 10.00 steps a second on the Line and 10.06 in the air.
  - `tune1.js`: the panel holds exactly the 17 switches, 5 choices, 17 sliders and 6 buttons listed; each of the 39 controls, changed, adds one line to Copy settings; Reset to defaults puts every one back; what left the panel is fixed where it was.
  - `log1.js`: nothing is logged before the first touch; Restart and Reset progress end a run and open the next; after closing and opening again the lines are there, the last marked closed, and the game has started from the beginning; the last 40 are kept; a damaged store is read as empty.
  - `path1.js`: 705 of 717 forks foretold, 705 of 705 the road taken, 74,916 frames with a line and none on the other road (section 5 gives another run: the counts move a little because rails are true chance).
- Changed for this build: `soon1.js` (its marks follow the new timing: the climb never inside 4 seconds, the middle no later than 13; this run: dealt at 6.5 to 6.8 at the middle, the climb at 10.0 to 10.3 and never inside 5.5, the road chosen at 15.3 to 15.6, offered again no sooner than 40.0), `playField.js` and `playOrder.js` (they no longer press switches that left the panel).
- Gone with what they tested: `music1.js`, `notes1.js`.
- The rest of the README list, all passing or with `errors []`: `mo1`, `shape1`, `clock1`, `effort1`, `rest1 300`, `variety`, `wall1`, `course1`, `fork2`, `wear1`, `marks` (the suggested medal marks are those of build 116), `coins1`, `pick1`, `nail1`, `after1`, `boss5`, `town1`, `swing1`, `rumour1`, `playTalk`, `playField`, `playKeep`, `playG sword`, `playTown`, `playTowns`.
- `build1.js`: build 117 in the game, the README and this note. `words1.js`: 338 entries, none moved, changed, missing or unknown.
- Beyond the list: `playOrder.js 9 2 low`, two nine-minute games from the real page: `errors []`. The first fork after a town was dealt 7.2 seconds after leaving at the middle (least 3.3, most 22.9) and its climb reached at 9.4 (least 5.3, most 25.2), over 8 towns; no owed course was dropped.
- Not run: anything on a phone. Chromium on a desktop, at 844 by 390 and at 712 by 375, stands in for it.

## Not yet played

All of it. In the order worth looking at (`docs/playtest-next.md` has the questions):

1. Whether the bars beside the play area are black on his phone. This could not be checked here at all.
2. The music: that it is the music he remembers from build 114, and steady through big air.
3. Whether anything he wanted is missing from the Tune panel.
4. The dotted path: whether it can be seen, whether it tells him the road in time, whether its orange is clearly not a hazard.
5. The fork 8 to 10 seconds after a shop where it was about 15: the 3 seconds is Claude's guess from scripted riders, who ride about five times less hard than he does.
6. `best` only in shops.
7. Copy settings with the log, after an evening of opening and closing the game as he normally does.
