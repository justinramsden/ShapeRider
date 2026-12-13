# Shape Rider build 110: the weight clock

Status: built 13 Dec 2026. **Not yet played by Justin.** Every rate and every medal mark below comes from scripted riders, not from play.

## Why

Justin, 12 Dec 2026: "I don't want to penalize the player for using heavy downhill though, we could make the clocks speed up while heavy and just account for it in timed events, can we do both without too much confusion." And, the same day: "More matter means more time." This is item 2 in the agreed order of engine work (`docs/game-design.md` section 12). He said "Go" on 13 Dec.

It makes the first law of the world real, where before it was only drawn: in the air, nothing happens.

## The rule

The world has one clock, and it runs on the hero's weight.

| Where the hero is | The clock |
|---|---|
| In the air | stopped |
| On the Line | steady: 4/3 of a count each real second |
| On the Line, heavy | half as fast again: 2 counts each real second |
| In a low gravity zone | slower by the same share as the gravity |

Three things count on it:

- **A course's moment.** The First Leap is still 30, but 30 on this clock. The count waits while you are in the air.
- **The recharge of FLOW, MEGA and RUSH.** A recharge waits in the air and runs faster on the Line than it did.
- **The wear of bought levels.** Still 6 minutes a level, on this clock.

Two things do not, on purpose:

- **The Now** in the corner stays on your own seconds, because it is yours (section 9 of the design).
- **How long RUSH burns once lit** stays in real seconds. Moving it would change what RUSH is worth and I did not want to do that unasked.

## Why 4/3, and what it does to a course

If the clock ran at 1 on the Line, every course would last longer for every rider. The rate is set so a middling rider's course lasts about as long as it did. Scripted riders, real seconds:

| Rider | Before | Now |
|---|---|---|
| Never touches the screen | T | three quarters of T |
| On the ground, heavy about a third of the way | T | 0.65 of T |
| Random inputs | T | 0.85 of T |
| Skilled, jumping at every lip | T | 1.16 of T on average, 0.78 to 1.7 by course |

Course by course for the skilled scripted rider: The Long Afternoon 60 to 68 s, The First Leap 30 to 41, A Held Breath 45 to 35, Second Thoughts 45 to 46, The Long Fall 35 to 40, A Near Miss 25 to 40, Heartbeat 40 to 38, The Quiet Hour 90 to 97, The Pendulum 45 to 74.

No course can be shorter than half its number (a rider heavy on the Line the whole way), and the longest seen was 1.7 times it.

## Heavy is not penalised

Measured on all nine courses: the scripted rider who uses heavy scores about 1.5 times the one who never does (1.52 and 1.54 in two sets of runs). Under the old clock it was 1.43. Heavy runs the clock down faster, but it buys speed, speed buys air, and the clock waits in the air. Even at nearly double the rate (1.9) heavy still paid 1.42 times.

The same rider's scores are about a fifth higher than under the old clock, because the course lasts longer for a rider who jumps. That is why the marks below moved.

Tune, "Heavy on the clock", offers no faster, a quarter faster, half as fast again (the default), and nearly double.

## How it is shown

- The course's bar carries a **bead** at its moving end: hollow and still in the air, solid on the Line, larger and tinted while heavy. This is the "clock as a weight in motion" of the art rules.
- The number beside the bar is the same count. It stops in the air.
- The frame that closes in around the screen follows the same clock.
- The recharge count on a power button no longer has an "s" after it, since it is no longer seconds.
- The director readout (Tune) shows the clock's rate at this moment.

## Medal marks

Scores change with the clock, so it has its own marks, made by the rule of build 99 (gold is 1.35 times the scripted rider's best, silver three quarters of gold, bronze half of silver). The old marks stay with the old clock and return when the Tune switch is off.

| Course | Old clock | Weight clock |
|---|---|---|
| The Long Afternoon | 4,000 / 7,500 / 10,000 | 4,500 / 8,500 / 11,000 |
| The First Leap | 3,000 / 5,500 / 7,000 (gold set by Justin) | 3,500 / 7,000 / 9,000 |
| A Held Breath | 2,500 / 5,000 / 6,500 | 2,000 / 4,000 / 5,000 |
| Second Thoughts | 2,500 / 5,000 / 6,500 | 2,500 / 5,000 / 6,500 |
| The Long Fall | 3,000 / 5,500 / 7,000 | 3,500 / 7,000 / 9,500 |
| A Near Miss | 2,000 / 4,000 / 5,500 | 3,000 / 5,500 / 7,500 |
| Heartbeat | 2,000 / 4,000 / 5,500 | 2,000 / 3,500 / 4,500 |
| The Quiet Hour | 5,000 / 10,000 / 13,500 | 6,000 / 12,000 / 16,000 |
| The Pendulum | 3,500 / 7,000 / 9,000 | 5,500 / 11,000 / 14,500 |

## Test these first

1. **Your saved bests are judged against the new marks.** A best you set on the old clock may no longer be gold (most marks went up), or may become gold without another ride (A Held Breath and Heartbeat went down). Towns leave at gold, so some may come back and some may be gone. If that spoils your save, Tune, "Weight clock", off puts everything back.
2. **Does the count waiting in the air read as a law you found, or as a broken timer?** This is the whole point of the build.
3. **Recharges wait in the air too.** A long air combo no longer brings FLOW back by itself; time on the Line does, and faster than before. If this feels like a penalty for staying up, say so: recharges could go back to your own seconds while courses stay on the clock.
4. **The Pendulum.** For a rider who is mostly in the air it now lasts well over a minute of "one swing, over and over". That may be too long.
5. **A rider who stays on the ground gets a shorter course.** Three quarters of what it was, or two thirds if they lean heavy. That is the law working, but it is harder on a beginner.
6. **The words.** Every course still says "seconds" ("30 seconds of kickers and air"), which is no longer true in your seconds. That may be exactly the doubt you want, or it may need your rewrite.
7. **Digits.** Art rule 4 says no digits in the world's clocks. The number beside the bar was already there and I kept it because it is what makes the law easy to notice. The bead alone could carry it if you prefer.

## Changed in the tests

- New: `tests/clock1.js` (the rates, the old clock with the switch off, low gravity, recharges and wear waiting in the air, every course lasting its number on the clock, the limits on real length, heavy paying, the two sets of marks).
- `tests/wear1.js`: its timing checks run on the old clock; a new check covers the weight clock.
- `tests/course1.js`: a course ridden on the ground now ends on fewer pieces, so the test compares the ground the rides share.
- `tests/playTalk.js`: three weak checks corrected (see below). Not caused by this build.

## Tests run

The whole README quick list, from a scratch folder, on the final code.

- `build1`: `build 110 | README 110 | errors []`.
- `clock1` (new): all passed.
- `test5` idle, clumsy, random, skilled: `falls 0` on all three seeds each, twice.
- `bench`: `all cards pass`.
- `effort1`, `pick1`, `soon1`, `fork2`, `wear1`: all passed.
- `rest1 300` falls 0; `wall1` stuck 0; `course1` the same ground every time; `swing1` falls 0; `town1` 36 ok, 0 bad; `after1` 0 inside 7 s; `nail1`, `boss5`, `variety`, `coins1` clean.
- `marks`: eight courses match the new marks; The Long Afternoon is suggested one step lower on a four-run pass and matches on a six-run pass.
- Page checks: `playField` all passed; `playKeep` all passed; `playX` `errors []`; `playG sword` `errors []`; `playTown` `errors []`; `playTowns` `errors []` for all nine towns; `playOrder 9 2 low` `errors []`, 0 owed courses dropped.
- `playTalk`: **failed in the full run, and the fault was in the test.** After the fixes below it passed four runs of four.

By hand in the real page: The First Leap ridden to its end; the count read 30.0 on the clock after 35.6 real seconds with 58% of the ride in the air; the bead seen hollow in the air and larger while heavy; `errors []`.

### What was wrong with `playTalk`

It failed 7 runs of 10 on this build, and 2 of 8 on build 109's untouched code. To tell cause from chance I ran both builds' simulations step by step on the same scripted rides with the game's true-chance rolls pinned: for a rider who uses no power and enters no course (which is what this test rides) the two builds are identical for ten minutes. So the weight clock is not the cause. The test had three weak points, all older than this build:

- It read "quiet seconds" when the panel appeared, a second or two after the game had decided to speak. A hop on the ground in between made the number small. It now reads them at the decision, where the rule applies.
- Its check on a boss's first warning allowed the warning to skip the quiet seconds after 40 seconds of waiting. The game's rule since build 106 is 6 seconds.
- It gave the Wayfarer 90 seconds to find six seconds with the rider on the ground. Since build 107 a coasting rider is offered kickers after a lull, and in these runs the musing took 38 to 97 seconds to come. The test now waits up to four minutes.

One thing from this for Justin: a rider who is only coasting can wait a minute and a half for the Wayfarer, because being thrown off a kicker counts as "doing something". That fits "speakers come at less active moments", but say if it is rarer than you want.

## Not yet played

Everything in this build. Still not played from earlier builds: 104 to 106, 108 and 109.

## Next

The story program (a "more" button, all words in one block, and the rewrite of "What stops has no weight to spend"), then a first music sketch on the weight clock.
