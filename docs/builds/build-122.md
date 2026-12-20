# Shape Rider build 122: bosses take their turn, towns further apart, more hazards

Status: built 20 Dec 2026. **Not yet played by Justin.** Every number below is Claude's first guess, set from scripted riders.

## Why

Justin, after playing build 120 (24 minutes, all nine towns, nine golds, one boss), 20 Dec 2026:

- "Also when are the bosses supposed to show up? I'd like bosses to appear throughout the game not just at the end."
- "Also the intention is to add more track variety and more bosses, we should increase the time between towns."
- "In that whole last playthrough I think i only saw two spike crawlers, one or two sword cut bushes and two spiderwebs."

Claude proposed giving bosses a turn of their own, roughly doubling the stretch between stops, and measuring the hazards before changing them. He answered "yes good idea. Proceed".

## What was measured first

A scripted skilled rider that takes every course, ridden headless for 24 minutes with its momentum held at ×1.7 to stand in for his (`tests/sitting/sitting.js`; three seeds). It is far less skilled than he is; only its momentum was matched.

- **The open Line was a quarter to two fifths of the sitting.** A stop was owed 100 seconds after the last one, and a town's course took about 90 of those. Of 1,440 seconds, 840 to 920 were inside a course and 340 to 570 on the open Line. Bosses and hazards only come on the open Line.
- **Bosses: none, one, one.** A boss waited for a free gap (150 pieces since the last, a quiet phase, then a building phase, no fork, course or stop near). There was almost never one.
- **Hazards: 5, 10 and 12 in 24 minutes**, against about 24 at ×1.1. The fast region that momentum opens was set in build 113 to deal hazards at half rate or less.

So his count (one boss, about six hazards) is what the rules gave. The cause was the schedule more than the hazard cards.

## 1. Longer between towns (Tune: `Longer between towns`, on)

- A stop is owed after **150 seconds of Line**, and the clock does not run inside a course. Before: 100 seconds, course included.
- The first stop (First Bead, about 40 seconds in) is unchanged.
- Measured: stops about every 5 minutes where they were every 2.3; five or six in 24 minutes where there were ten or eleven. Time inside courses fell from about 880 seconds to about 460.
- Switch off: build 121.

## 2. Bosses take their turn (Tune: `Bosses take their turn`, on)

- A boss is **due by its own clock of open riding**: 75 seconds for the first, 150 after each one. The clock does not run while resting, held by a panel, inside a course, or with a boss on stage.
- When one is due it is announced at once, in any phase (the Herald's panel the first time each is met, a banner after that), and it arrives on the next safe piece, at least 3 seconds after the announcement.
- **While it has its turn, no fork is laid and no stop is begun.** Towns and courses wait for the boss. A course fork that is already about to be laid goes first.
- A rider who is riding quietly is not warned (as before). The turn then lapses after 60 seconds so towns are never shut out; the boss stays due.
- The order is unchanged: Knot, Mirror, Ark, and round again.
- Measured: four bosses in 24 minutes, the first at 3.2 to 3.9 minutes, then about every 6.
- Switch off: build 121.

## 3. More hazards (Tune: `More hazards`, on)

- Every hazard card (thicket, web, crawler, nail, spikes, hole) is dealt 1.6 times as readily, rising to 2.4 times from ×1.2 to ×1.6 of momentum.
- The three he named gain most: thickets and crawlers are weighted about twice as before on top of that.
- The fast region no longer thins hazards out.
- **Not changed:** the room in front of a hazard is still given by time at the rider's speed, no hazard follows straight on another, and none is dealt in a quiet phase. The ground still never brakes.
- Measured at ×1.7, 24 minutes: 51 to 66 hazards (thickets 6 to 13, webs 7 to 14, crawlers 6 or 7, nails 12 to 18, spikes 7 to 13, holes 6 to 10), where there were 5 to 12. The scripted rider was hit 4 to 8 times, most of them inside boss fights.
- Switch off: build 121.

## Flagged: try these first

- **Bosses come about four times as often, and they are the same three.** Justin does not love any of them and means to replace the Ark. If this is too much of them, the switch is there, or the clock can be slowed.
- **A weak rider now spends a fifth of a sitting with a boss on stage.** The clumsy script met four bosses in 24 minutes and beat one at most. The boss clock does not yet look at how the rider is doing.
- **Fewer stops means fewer chances to buy.** Bought levels wear by time, so they will stand lower between stalls. Nine towns now take the script about 45 minutes, not 24.
- **Hazards at very high momentum** are about five times as frequent as before. Whether each is still fair to see and avoid at ×1.7 on a phone cannot be judged by a script.
- The Herald's first warning for each boss still stops the rider to be read. Moving speakers into towns is not built.

## Also changed

- `tests/sitting/sitting.js` follows the page's rules of build 122 (the stop clock, the boss's turn, the page's defaults) and can be given a function to run after every step. `tests/test5.js` takes extra settings from the environment (`P='{"moreHaz":true}'`), so the riders can be run with a new switch on.

## Words added

- Tune labels: `Bosses take their turn`, `Longer between towns`, `More hazards`. In Copy settings: `bosses wait for a gap`, `towns as close as build 121`, `hazards as build 121`.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 20 Dec 2026: riders twice each, `falls 0` in every run; bench `all cards pass`; `playX.js` `closed true errors []`; every other check passes or reports `errors []`, with `build1.js` and `words1.js`. `playTalk.js` failed at first and was changed: it keeps a boss warned and never let through so that only speakers are under test, and under the new rule a warned boss keeps other speakers waiting, so the check now holds the boss's clock as well. New: `turn1.js` (whole sittings with the three on and off, two seeds: three bosses in 16 minutes against none or one, the first inside five minutes, no fork laid and no stop begun in a boss's turn, stops 4.5 and 4.9 minutes apart against 2.2 and 2.3, more hazards, falls 0) and `far1.js` (on the page: a stop is owed after 150 seconds and not 120, the clock is held inside a course, none is queued or begun in a boss's turn). The four riders were also run with the boss and hazard switches on. The other scripted checks keep their own settings, so they run with the three off. Nothing was run on a phone.

## Not yet played

All of it. In particular: how often a boss should come, whether five minutes between towns is right, how many hazards feel right at each momentum, and whether any hazard at very high speed cannot be avoided.
