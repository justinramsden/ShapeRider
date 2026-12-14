# How a whole sitting goes: measurements from the simulation

Build 114. Written 14 Dec 2026 by Claude, from scripted riders in the headless simulation. Nothing here was play-tested by a person.

This report is evidence for three decisions that are still open (`docs/game-design.md` section 16): what the end asks for, what losing is, and how long a sitting should be. Sections 1 to 7 and "What the sim cannot tell us" are measurements and facts from the code. Interpretation is kept to the last section, "Claude's reading".

Line numbers are for `index.html` as committed for build 114. A build 115 was being written in the working copy while this was measured; its simulation and pack were identical to build 114 when checked, and its page changes (touch handling, button layout, music) are not among the page rules this report depends on.

## Summary of the main findings

All numbers are for 60 simulated minutes, the median of 12 sittings, with the least and most in brackets where the spread matters.

1. **The game has no end and no way to lose.** Nothing in the simulation or the page is an end state or a losing state. A sitting stops only when the program is closed. In 78 sittings (4,680 simulated minutes) no rider of any skill fell off the Line once: 0 falls.
2. **Skill shows in points and momentum, and in very little else.** Points a minute: clumsy 850, random 1,575, skilled 4,026, skilled and taking courses 5,092. Momentum: the clumsy and random riders never reached ×1.10 at any moment in any sitting. The skilled rider's median was ×1.18, and ×1.29 when taking courses.
3. **Every rider who touches the screen is dealt a stop every 2.2 to 2.5 minutes** (23 to 27 stops in the hour), the first at 0.6 to 0.9 minutes. The first three towns are free and always come in the same order, at about 0.6 to 0.9, 2.7 to 3.4 and 4.9 to 6.1 minutes. Different named towns reached, of 9: a rider who only rests a thumb 4 (3 to 5), clumsy 5 (4 to 6), random 7 (6 to 8), skilled 9 (9 to 9).
4. **For the skilled rider, the stall timer sets the pace of new towns, not the town gates.** It first met the gate of the last town (Lull, 8,000) at minute 6.2 (3.1 to 14.9) but first reached Lull at minute 26.5 (19.0 to 49.7). One town is dealt per stop, cheapest unseen first, and a stop cannot come sooner than 100 seconds after the last.
5. **Most of what there is to meet is met in the first ten minutes.** The skilled rider had met 37 new things by minute 10, 44 by minute 20 and 50 by minute 60. In the last quarter of an hour its median count of new things was 0. For the clumsy and random riders the Now, momentum and speed are flat from minute 1 to minute 60.
6. **The ground that momentum opens is seen late and rarely.** Skilled rider staying on top: gale (×1.25) first ridden at minute 23.0 (12.9 to 59.5), in 11 of 12 sittings; the Reach (×1.4) in 4 of 12; the chute (×1.5) in 0 of 12. It spent 0.4% of the sitting at or above ×1.4. The course-taking skilled rider spent 19% there and rode the chute in 4 of 12 sittings, first at minute 54.
7. **Coins come in at 98 to 222 a minute for every touching rider and nearly all are spent.** A sitting has 36 to 54 purchases. Power levels wear away 14 to 20 times in the hour. Riders spend 11 to 25 shields a sitting; for every rider but the random one, 14 to 18 of them are taken by the guard at a town's gate.
8. **Course medals are out of reach for the weaker riders.** Clumsy, sent into courses: 0 medals in 287 runs, best run 15% of a gold mark. Random: 4 bronze in 226 runs. Skilled: 25 runs a sitting, bronze or better in 20, gold in 5 (0 to 9). Three of its 12 sittings took gold on all nine courses, at minutes 46, 54 and 59. After that the game deals no towns and no courses.
9. **A hit takes speed, and takes momentum only from riders who have some.** A hit drops speed from 635 to 61 px a second (median) and 90% of it is back in 2.5 seconds. It removes half of the momentum above ×1, but 39% of all hits found no momentum to remove. Nothing takes coins or points away.
10. **Cost of measuring:** one 60-minute sitting of the skilled rider runs in 8.5 seconds on this machine when nothing else is running (about 420 times faster than play).

## How it was measured

### The harness

- The scripts are kept in `tests/sitting/` (`sitting.js`, `batch.js`, `analyze.js`, `fill.js`). They were written and run in a scratch folder; the copies in the repository find `index.html` from their own place and write their results into the folder they are run from, so run them from a scratch folder.
- `sitting.js` loads the simulation and the add-on pack straight out of `index.html` (between `//SIM-START` and `//SIM-END`, and `//PACK-START` and `//PACK-END`), and the bots out of `tests/test5.js` (everything before `function run(`). It runs one rider for 60 simulated minutes at the sim's own step of 1/120 second and samples at the end of every simulated minute.
- Settings are the page's defaults for build 114 (`g` 1400, `heavy` 1.9, `float` 0.45, `pop` 620, `hold` 1, `spin` 7, `rail` 1, `challenge` 1, `cycle` 1, `vmin` 50, `wear` 6), with the one shop pack (LOW GRAVITY).
- **The simulation alone does not make a sitting.** Towns and stalls, the speakers, the best-Now record that unlocks shop items (`r.best`), and which courses count as ridden or gold are all decided by the page code, outside `//SIM-END`. The tests in `tests/` that run the sim alone never visit a town. So the harness carries a copy of those page rules (from `index.html` lines 2082 to 2264, 2897 to 2910 and 2990 to 2992): the opening panel, told lines and musings and the calm rule that times them, the stall timer and its stock roll, leaving a stall, and course results.
- **Check against the real page.** The same scripted thumb that `tests/playOrder.js` uses was run both in the real page (headless Chrome, 2 games of 9 minutes) and in the harness (6 seeds of 9 minutes). Real page: stops at 35 and 45 s (First Bead), 167 and 177 s (The Decree), 323 and 327 s (Long Bowl), 436 and 472 s (Stair); course scores First Leap 421 and 449, Long Afternoon 691 and 814, Pendulum 838 and 841, Long Fall 308 and 350; coins 1,464 and 1,376; falls 0. Harness: stops at 36 to 42 s, 155 to 180 s, 272 to 308 s, 404 to 437 s, the same four towns in the same order; First Leap 423 to 451, Long Afternoon 614 to 808, Pendulum 829 to 834, Long Fall 306 to 349; coins 1,307 to 1,478; falls 0. The third and fourth stops came 15 to 50 seconds earlier in the harness. The sample is small (2 real games).
- Each field was checked against the sim code before use. The Now is `r.rate` (points scored in the last 60 seconds of play). Momentum is `r.pace`. Town gates are compared with `D.legRate` (the best one-minute score since the last stop), not with the Now on screen.

### The riders

| Rider | What presses the thumbs | Courses | Sittings |
|---|---|---|---|
| idle (never touches) | Nothing at all. The opening panel is never dismissed, so the game stays in its automatic rest for the whole hour. | none | 6 (seeds 1 to 6) |
| passenger | The tests' `idle` bot with a thumb counted as resting on the glass: the game treats it as present, but it never jumps, draws or uses a power. | none | 12 (seeds 1 to 12) |
| clumsy | The tests' `clumsy` bot: a jump about once a second at random, heavy about a third of the time, one stroke every 4 seconds or so. It never uses a power. | only by accident | 12 |
| clumsy, takes courses | The same, plus the tests' `lowRoad` and `lips` helpers so that it goes under at a course fork, and a stroke to bring it back on top afterwards. | every fork | 12 |
| random | The tests' `random` bot: random heavy, jumps, strokes of 1 to 3 shapes, and a power now and then (never RUSH). With `lowRoad` it takes about half the forks. | about half the forks | 12 |
| skilled (stays on top) | The tests' `skilled` bot as it stands: reads the ground, dodges, lands clean, uses powers and RUSH, collects chests. It stays on top, so it never takes a course fork. | none | 12 |
| skilled, takes courses | The same, plus `lowRoad` and `lips`. | every fork | 12 |

The task asked for a variant that takes courses and towns if the stock bots do not. They do not: no stock bot chooses a course, and the sim-only tests have no towns at all. Towns are reached by every touching rider here because the harness runs the page's stall rule. The two "takes courses" riders are the added variants.

### Assumptions the harness had to make (not from the game)

- **Reading time.** A speaker's panel is left up for 4 seconds before it is tapped away. A stall is left open for 6 seconds. These set how much of the hour is "held": 14 to 17% (see "Where the hour goes"). A person may be much quicker or slower.
- **Buying.** At every stall the rider buys whatever it can afford from the stock on offer, cheapest first. A person would choose. Riders also buy power levels they never use (the clumsy rider and the passenger never fire a power).
- **No upgrade outside a stall.** The tests' skilled bot buys levels mid-ride with `inp.up` (`tests/test5.js` line 38). On the page that is reachable only by keyboard (keys 4 to 6, line 2287); the touch chip for it is never shown (line 2378). The harness blocks it, so levels are bought at stalls only, as on a phone.
- **`P.look` is fixed at 1700.** The page changes it with the screen and zoom.
- **Chance.** The sim uses true chance (`Math.random`). The harness seeds it per sitting so that a sitting can be repeated, and runs 12 seeds per rider (6 for idle). Every cell with three numbers is the median with the least and the most across those sittings. Differences under about 2% are noise, and with 12 sittings many larger ones are too: read the ranges.
- **One bot rule doubles the spread of the skilled rider.** On even seeds the skilled bot fires FLOW as well as MEGA; on odd seeds MEGA only (the test bot's own `useL1` rule). Even seeds scored 306,501 against 194,095 for odd, and every gold medal but two came on even seeds.

### Raw output

The raw output was written to a scratch folder of the session that made this report and is not kept. To make it again, from an empty scratch folder: `node <repo>/tests/sitting/batch.js 60 1-12 passenger,clumsy,clumsy_courses,random,skilled,skilled_courses` (the rider names are in `RIDERS` in `sitting.js`), then `node <repo>/tests/sitting/analyze.js`. It writes:

- `out/<rider>_<seed>.json`: one file per sitting (78 files), with the per-minute samples, every event, time by region, land and card, and totals.
- `per_minute.csv` (4,680 rows), `events.csv` (53,718 rows), `sittings.csv` (78 rows). In `events.csv`, ignore the `shield_used` events (they also fire when a shield is bought); shields spent are counted from the `own` events.
- `tables.md`: every table in this report and a few more, written by `analyze.js`.
- `realpage_9min_2games.txt` and `crosscheck_harness.json`: the check against the real page.
- Scripts: `sitting.js` (the harness), `batch.js` (runs sittings two at a time), `analyze.js` (tables and CSVs), `fill.js` (puts the tables into this report).

### How long it takes to run

| Rider | Sittings | Seeds | Simulated minutes each | Seconds to run one, median (range) |
|---|---|---|---|---|
| idle (never touches) | 6 | 1 2 3 4 5 6 | 60 | 1.4 (1.2 to 1.5) |
| passenger (thumb down, does nothing) | 12 | 1 2 3 4 5 6 7 8 9 10 11 12 | 60 | 13.2 (9.8 to 14.8) |
| clumsy | 12 | 1 2 3 4 5 6 7 8 9 10 11 12 | 60 | 8.8 (8.0 to 11.8) |
| clumsy, takes courses | 12 | 1 2 3 4 5 6 7 8 9 10 11 12 | 60 | 6.5 (3.7 to 9.8) |
| random | 12 | 1 2 3 4 5 6 7 8 9 10 11 12 | 60 | 10.1 (7.3 to 11.9) |
| skilled (stays on top) | 12 | 1 2 3 4 5 6 7 8 9 10 11 12 | 60 | 12.8 (9.1 to 18.9) |
| skilled, takes courses | 12 | 1 2 3 4 5 6 7 8 9 10 11 12 | 60 | 7.8 (4.6 to 10.6) |

Those times were taken with two sittings running at once on a machine shared with other jobs. Alone, a 60-minute skilled sitting took 8.5 seconds. The 72 active sittings took 368 seconds of wall time, two at a time.

### Where the hour goes

| Rider | Held by a panel or stall | Resting (held or no touch for 3 s) | Inside a course | A boss on stage | In the air |
|---|---|---|---|---|---|
| idle (never touches) | 100% (100% to 100%) | 100% (100% to 100%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) |
| passenger (thumb down, does nothing) | 16% (15% to 17%) | 16% (15% to 17%) | 0% (0% to 0%) | 14% (11% to 14%) | 4.4% (4.0% to 4.6%) |
| clumsy | 17% (16% to 18%) | 17% (16% to 18%) | 1.1% (0% to 3.2%) | 15% (12% to 16%) | 38% (36% to 38%) |
| clumsy, takes courses | 16% (16% to 19%) | 17% (16% to 19%) | 34% (31% to 36%) | 8.8% (6.2% to 11%) | 38% (37% to 39%) |
| random | 16% (15% to 16%) | 16% (15% to 16%) | 21% (17% to 22%) | 11% (6.4% to 15%) | 25% (23% to 26%) |
| skilled (stays on top) | 16% (15% to 18%) | 17% (15% to 21%) | 0% (0% to 0%) | 9.5% (3.8% to 15%) | 28% (25% to 31%) |
| skilled, takes courses | 14% (12% to 17%) | 16% (12% to 21%) | 41% (34% to 47%) | 2.0% (0.9% to 6.2%) | 43% (36% to 47%) |

## 1. The Now, points a minute, momentum, speed

The Now (`r.rate`) is the points scored in the last 60 seconds of play. It does not count down while the game is resting.

| Rider | Final score | Points a minute (score / minutes) | Best Now reached | Now at the end of a minute, median over the sitting | Belt at the end (this sitting's points) |
|---|---|---|---|---|---|
| idle (never touches) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | WHITE |
| passenger (thumb down, does nothing) | 11,674 (7,961 to 21,070) | 195 (133 to 351) | 3,316 (598 to 5,120) | 105 (95 to 129) | ORANGE, YELLOW |
| clumsy | 51,025 (46,408 to 57,063) | 850 (773 to 951) | 5,784 (2,246 to 6,070) | 875 (823 to 968) | GREEN |
| clumsy, takes courses | 44,846 (41,110 to 48,894) | 747 (685 to 815) | 1,996 (1,517 to 5,835) | 849 (769 to 949) | GREEN |
| random | 94,471 (81,877 to 119,478) | 1,575 (1,365 to 1,991) | 7,043 (4,105 to 10,801) | 1,566 (1,370 to 2,150) | BLUE |
| skilled (stays on top) | 241,574 (165,667 to 325,717) | 4,026 (2,761 to 5,429) | 14,598 (12,465 to 18,170) | 4,300 (3,046 to 5,723) | BROWN, BLACK, PURPLE |
| skilled, takes courses | 305,521 (188,486 to 425,873) | 5,092 (3,141 to 7,098) | 15,706 (10,870 to 18,034) | 5,828 (3,640 to 7,802) | BROWN, BLACK |

The belt is what the page would show for this sitting's points alone (nothing is kept between openings since build 112).

The passenger's best Now of 3,316 comes from boss fights: it does nothing, yet The Knot went down in 10 of its 25 meetings (section 5).

### Momentum (`r.pace`)

| Rider | Median | Mean | Highest reached | At or above ×1.10 | ×1.25 | ×1.35 | ×1.4 | ×1.5 |
|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 1.00 (1.00 to 1.00) | 1.00 (1.00 to 1.00) | 1.00 (1.00 to 1.00) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) |
| passenger (thumb down, does nothing) | 1.00 (1.00 to 1.00) | 1.00 (1.00 to 1.00) | 1.01 (1.01 to 1.02) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) |
| clumsy | 1.01 (1.00 to 1.01) | 1.01 (1.01 to 1.01) | 1.04 (1.03 to 1.05) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) |
| clumsy, takes courses | 1.01 (1.01 to 1.01) | 1.01 (1.01 to 1.01) | 1.04 (1.03 to 1.06) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) |
| random | 1.01 (1.01 to 1.02) | 1.02 (1.02 to 1.03) | 1.07 (1.06 to 1.10) | 0% (0% to 0.0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) | 0% (0% to 0%) |
| skilled (stays on top) | 1.18 (1.09 to 1.27) | 1.18 (1.10 to 1.26) | 1.40 (1.25 to 1.54) | 77% (47% to 91%) | 21% (0% to 62%) | 3.7% (0% to 23%) | 0.4% (0% to 14%) | 0% (0% to 1.1%) |
| skilled, takes courses | 1.29 (1.17 to 1.38) | 1.29 (1.16 to 1.40) | 1.54 (1.34 to 2.02) | 92% (79% to 96%) | 62% (8.9% to 83%) | 32% (0% to 59%) | 19% (0% to 41%) | 1.3% (0% to 19%) |

The marks are the ones the code uses: the Director stops braking between ×1.10 and ×1.35, the gale opens at ×1.25, the Reach at ×1.4, the chute at ×1.5.

### Speed

| Rider | Median, all time | Fastest tenth of the time is above | Median, open riding | Fastest tenth, open riding | Highest in any minute |
|---|---|---|---|---|---|
| idle (never touches) | 315 (315 to 315) | 465 (465 to 465) | - | - | 557 (556 to 557) |
| passenger (thumb down, does nothing) | 455 (445 to 455) | 625 (615 to 635) | 465 (465 to 475) | 635 (635 to 645) | 1,100 (1,095 to 1,277) |
| clumsy | 490 (475 to 495) | 745 (725 to 775) | 505 (485 to 515) | 760 (745 to 775) | 1,973 (1,717 to 2,163) |
| clumsy, takes courses | 595 (585 to 615) | 985 (965 to 995) | 545 (535 to 555) | 850 (825 to 865) | 2,080 (1,900 to 2,202) |
| random | 585 (575 to 605) | 925 (905 to 955) | 565 (535 to 585) | 855 (835 to 885) | 1,917 (1,648 to 2,164) |
| skilled (stays on top) | 815 (715 to 985) | 1,195 (985 to 1,435) | 865 (765 to 1,035) | 1,225 (1,005 to 1,465) | 2,383 (1,908 to 2,837) |
| skilled, takes courses | 1,010 (845 to 1,185) | 1,470 (1,195 to 1,815) | 1,050 (855 to 1,315) | 1,535 (1,215 to 1,975) | 2,690 (2,132 to 4,393) |

### Through the hour, rider by rider

"Effort" and "skill estimate" are the Director's own numbers.

**passenger (thumb down, does nothing)**

| Minutes | Now at the end of a minute | Points scored a minute | Momentum, mean | Momentum, highest | Speed, mean (px/s) | Effort (0 to 1) | Director's skill estimate (0 to 1) |
|---|---|---|---|---|---|---|---|
| 1 to 5 | 87 (37 to 294) | 113 (41 to 192) | 1.00 (1.00 to 1.00) | 1.00 (1.00 to 1.00) | 442 (415 to 457) | 0.05 (0.03 to 0.07) | 0.07 (0.06 to 0.07) |
| 6 to 10 | 221 (61 to 402) | 210 (56 to 1,127) | 1.00 (1.00 to 1.00) | 1.01 (1.00 to 1.01) | 447 (415 to 465) | 0.07 (0.03 to 0.14) | 0.05 (0.05 to 0.05) |
| 11 to 20 | 129 (64 to 285) | 178 (99 to 569) | 1.00 (1.00 to 1.01) | 1.01 (1.00 to 1.01) | 441 (425 to 456) | 0.06 (0.04 to 0.08) | 0.05 (0.05 to 0.05) |
| 21 to 30 | 117 (58 to 217) | 131 (93 to 223) | 1.00 (1.00 to 1.01) | 1.01 (1.01 to 1.02) | 444 (432 to 468) | 0.06 (0.05 to 0.08) | 0.05 (0.05 to 0.05) |
| 31 to 45 | 121 (72 to 259) | 195 (96 to 477) | 1.00 (1.00 to 1.00) | 1.01 (1.01 to 1.01) | 445 (426 to 456) | 0.07 (0.05 to 0.09) | 0.05 (0.05 to 0.05) |
| 46 to 60 | 99 (62 to 147) | 141 (94 to 445) | 1.00 (1.00 to 1.01) | 1.01 (1.01 to 1.01) | 446 (432 to 459) | 0.07 (0.05 to 0.09) | 0.05 (0.05 to 0.05) |

**clumsy**

| Minutes | Now at the end of a minute | Points scored a minute | Momentum, mean | Momentum, highest | Speed, mean (px/s) | Effort (0 to 1) | Director's skill estimate (0 to 1) |
|---|---|---|---|---|---|---|---|
| 1 to 5 | 855 (756 to 1,105) | 716 (625 to 827) | 1.01 (1.01 to 1.01) | 1.02 (1.02 to 1.03) | 490 (446 to 536) | 0.25 (0.24 to 0.28) | 0.08 (0.07 to 0.09) |
| 6 to 10 | 1,098 (802 to 1,853) | 1,090 (662 to 1,799) | 1.01 (1.01 to 1.02) | 1.03 (1.01 to 1.03) | 476 (428 to 497) | 0.28 (0.24 to 0.31) | 0.06 (0.05 to 0.09) |
| 11 to 20 | 909 (769 to 988) | 719 (683 to 843) | 1.01 (1.01 to 1.02) | 1.03 (1.02 to 1.04) | 485 (462 to 524) | 0.27 (0.25 to 0.28) | 0.06 (0.06 to 0.07) |
| 21 to 30 | 842 (701 to 912) | 717 (667 to 822) | 1.01 (1.01 to 1.01) | 1.02 (1.02 to 1.03) | 485 (444 to 514) | 0.28 (0.25 to 0.29) | 0.06 (0.06 to 0.08) |
| 31 to 45 | 872 (783 to 974) | 807 (691 to 1,111) | 1.01 (1.01 to 1.02) | 1.03 (1.02 to 1.05) | 489 (466 to 524) | 0.28 (0.27 to 0.30) | 0.06 (0.06 to 0.08) |
| 46 to 60 | 910 (763 to 1,112) | 868 (689 to 1,125) | 1.01 (1.01 to 1.02) | 1.03 (1.02 to 1.05) | 493 (471 to 509) | 0.29 (0.28 to 0.30) | 0.07 (0.06 to 0.10) |

**clumsy, takes courses**

| Minutes | Now at the end of a minute | Points scored a minute | Momentum, mean | Momentum, highest | Speed, mean (px/s) | Effort (0 to 1) | Director's skill estimate (0 to 1) |
|---|---|---|---|---|---|---|---|
| 1 to 5 | 896 (735 to 1,028) | 714 (685 to 792) | 1.01 (1.01 to 1.02) | 1.02 (1.02 to 1.03) | 600 (559 to 625) | 0.27 (0.25 to 0.28) | 0.08 (0.07 to 0.11) |
| 6 to 10 | 944 (765 to 1,163) | 736 (650 to 841) | 1.01 (1.01 to 1.02) | 1.03 (1.02 to 1.04) | 644 (618 to 674) | 0.26 (0.25 to 0.28) | 0.06 (0.05 to 0.08) |
| 11 to 20 | 903 (710 to 1,065) | 745 (598 to 1,297) | 1.01 (1.01 to 1.01) | 1.03 (1.02 to 1.05) | 589 (555 to 624) | 0.26 (0.25 to 0.29) | 0.07 (0.06 to 0.07) |
| 21 to 30 | 862 (733 to 1,070) | 729 (662 to 865) | 1.01 (1.01 to 1.02) | 1.03 (1.02 to 1.04) | 620 (597 to 648) | 0.27 (0.25 to 0.29) | 0.07 (0.06 to 0.10) |
| 31 to 45 | 822 (722 to 900) | 710 (653 to 774) | 1.01 (1.01 to 1.02) | 1.03 (1.02 to 1.05) | 610 (579 to 635) | 0.27 (0.26 to 0.28) | 0.07 (0.06 to 0.08) |
| 46 to 60 | 854 (711 to 1,052) | 781 (708 to 1,075) | 1.01 (1.01 to 1.02) | 1.03 (1.02 to 1.06) | 622 (590 to 640) | 0.28 (0.27 to 0.30) | 0.07 (0.06 to 0.10) |

**random**

| Minutes | Now at the end of a minute | Points scored a minute | Momentum, mean | Momentum, highest | Speed, mean (px/s) | Effort (0 to 1) | Director's skill estimate (0 to 1) |
|---|---|---|---|---|---|---|---|
| 1 to 5 | 1,403 (689 to 3,253) | 1,180 (826 to 2,427) | 1.02 (1.01 to 1.03) | 1.05 (1.02 to 1.07) | 584 (521 to 645) | 0.31 (0.27 to 0.39) | 0.12 (0.08 to 0.23) |
| 6 to 10 | 1,417 (1,239 to 2,862) | 1,472 (1,054 to 2,803) | 1.02 (1.01 to 1.04) | 1.05 (1.03 to 1.07) | 610 (512 to 648) | 0.33 (0.29 to 0.40) | 0.10 (0.07 to 0.24) |
| 11 to 20 | 1,728 (1,069 to 2,298) | 1,484 (957 to 2,139) | 1.02 (1.01 to 1.03) | 1.05 (1.04 to 1.09) | 601 (561 to 647) | 0.33 (0.28 to 0.35) | 0.13 (0.08 to 0.22) |
| 21 to 30 | 1,502 (1,303 to 2,304) | 1,368 (1,232 to 1,769) | 1.02 (1.02 to 1.03) | 1.06 (1.04 to 1.07) | 593 (531 to 625) | 0.33 (0.28 to 0.36) | 0.15 (0.09 to 0.29) |
| 31 to 45 | 1,694 (1,301 to 3,093) | 1,721 (1,338 to 2,556) | 1.02 (1.02 to 1.03) | 1.07 (1.05 to 1.08) | 594 (557 to 641) | 0.35 (0.32 to 0.40) | 0.17 (0.13 to 0.36) |
| 46 to 60 | 1,750 (1,284 to 2,179) | 1,577 (1,295 to 2,309) | 1.02 (1.02 to 1.03) | 1.07 (1.04 to 1.10) | 602 (585 to 627) | 0.36 (0.33 to 0.42) | 0.17 (0.09 to 0.26) |

**skilled (stays on top)**

| Minutes | Now at the end of a minute | Points scored a minute | Momentum, mean | Momentum, highest | Speed, mean (px/s) | Effort (0 to 1) | Director's skill estimate (0 to 1) |
|---|---|---|---|---|---|---|---|
| 1 to 5 | 2,049 (1,025 to 5,483) | 2,108 (967 to 4,152) | 1.05 (1.03 to 1.09) | 1.11 (1.06 to 1.18) | 650 (574 to 746) | 0.33 (0.28 to 0.48) | 0.12 (0.06 to 0.21) |
| 6 to 10 | 3,651 (1,571 to 5,895) | 3,378 (1,074 to 4,688) | 1.11 (1.07 to 1.19) | 1.17 (1.09 to 1.26) | 698 (626 to 777) | 0.41 (0.30 to 0.48) | 0.15 (0.07 to 0.40) |
| 11 to 20 | 4,411 (2,658 to 6,260) | 4,021 (2,855 to 5,116) | 1.18 (1.13 to 1.26) | 1.28 (1.22 to 1.41) | 791 (716 to 903) | 0.44 (0.36 to 0.53) | 0.30 (0.10 to 0.78) |
| 21 to 30 | 4,253 (3,256 to 7,841) | 4,074 (2,822 to 6,251) | 1.16 (1.10 to 1.32) | 1.28 (1.20 to 1.48) | 795 (690 to 1,063) | 0.48 (0.38 to 0.61) | 0.55 (0.08 to 0.89) |
| 31 to 45 | 5,002 (2,826 to 7,741) | 4,506 (2,465 to 7,121) | 1.20 (1.10 to 1.40) | 1.37 (1.20 to 1.54) | 854 (699 to 1,160) | 0.51 (0.39 to 0.65) | 0.48 (0.18 to 0.88) |
| 46 to 60 | 4,646 (1,916 to 6,326) | 4,689 (2,937 to 6,177) | 1.21 (1.09 to 1.29) | 1.33 (1.19 to 1.49) | 864 (708 to 1,020) | 0.52 (0.39 to 0.61) | 0.47 (0.16 to 0.90) |

**skilled, takes courses**

| Minutes | Now at the end of a minute | Points scored a minute | Momentum, mean | Momentum, highest | Speed, mean (px/s) | Effort (0 to 1) | Director's skill estimate (0 to 1) |
|---|---|---|---|---|---|---|---|
| 1 to 5 | 4,211 (1,929 to 5,781) | 3,488 (2,377 to 4,332) | 1.09 (1.07 to 1.11) | 1.22 (1.14 to 1.23) | 769 (708 to 831) | 0.50 (0.41 to 0.57) | 0.26 (0.16 to 0.39) |
| 6 to 10 | 4,809 (2,030 to 7,482) | 4,363 (2,130 to 6,232) | 1.18 (1.08 to 1.26) | 1.29 (1.14 to 1.36) | 930 (751 to 1,126) | 0.52 (0.38 to 0.71) | 0.31 (0.16 to 0.56) |
| 11 to 20 | 5,074 (3,491 to 7,159) | 4,188 (2,553 to 6,665) | 1.21 (1.14 to 1.39) | 1.33 (1.22 to 1.49) | 910 (771 to 1,139) | 0.50 (0.36 to 0.67) | 0.68 (0.50 to 0.82) |
| 21 to 30 | 6,045 (3,479 to 8,687) | 5,439 (3,298 to 7,621) | 1.31 (1.16 to 1.39) | 1.43 (1.28 to 1.54) | 1,048 (823 to 1,162) | 0.60 (0.41 to 0.73) | 0.81 (0.48 to 0.92) |
| 31 to 45 | 6,101 (3,589 to 8,730) | 5,746 (3,087 to 7,487) | 1.34 (1.20 to 1.46) | 1.48 (1.33 to 1.62) | 1,092 (881 to 1,254) | 0.59 (0.44 to 0.71) | 0.85 (0.52 to 0.93) |
| 46 to 60 | 6,042 (3,874 to 9,393) | 5,648 (3,511 to 8,845) | 1.36 (1.15 to 1.70) | 1.50 (1.32 to 2.02) | 1,086 (824 to 1,583) | 0.59 (0.45 to 0.73) | 0.87 (0.66 to 0.98) |

### How often the Now stood at or above each town gate

| Rider | 1,000 | 2,000 | 3,000 | 4,500 | 6,000 | 8,000 | 12,000 |
|---|---|---|---|---|---|---|---|
| idle (never touches) | 0% | 0% | 0% | 0% | 0% | 0% | 0% |
| passenger (thumb down, does nothing) | 3.2% | 1.7% | 1.7% | 0.8% | 0% | 0% | 0% |
| clumsy | 30% | 2.9% | 2.2% | 2.1% | 0% | 0% | 0% |
| clumsy, takes courses | 24% | 0.6% | 0.4% | 0.4% | 0% | 0% | 0% |
| random | 81% | 37% | 13% | 3.5% | 1.5% | 0.3% | 0% |
| skilled (stays on top) | 98% | 83% | 73% | 46% | 28% | 16% | 2.6% |
| skilled, takes courses | 99% | 93% | 88% | 66% | 42% | 22% | 3.3% |

### The skilled riders, even seeds against odd

| Rider | Seeds | Sittings | Final score | Best Now | Momentum, median |
|---|---|---|---|---|---|
| skilled (stays on top) | even (FLOW and MEGA) | 6 | 306,501 (281,221 to 325,717) | 15,288 (14,459 to 18,170) | 1.21 (1.16 to 1.27) |
| skilled (stays on top) | odd (MEGA only) | 6 | 194,095 (165,667 to 201,927) | 13,676 (12,465 to 14,607) | 1.15 (1.09 to 1.21) |
| skilled, takes courses | even (FLOW and MEGA) | 6 | 407,583 (386,155 to 425,873) | 16,462 (15,834 to 18,034) | 1.36 (1.33 to 1.38) |
| skilled, takes courses | odd (MEGA only) | 6 | 200,954 (188,486 to 224,886) | 12,604 (10,870 to 15,578) | 1.19 (1.17 to 1.25) |

## 2. Towns

### The rules, as the code has them

- A stop is started by the page, not by the sim (line 2260). It is queued when the ride has started, 25 seconds have passed, 100 seconds have passed since the last stall closed, and the rider can afford at least one thing on sale (`shopCan`, line 2208; the cheapest thing is RUSH level 2 at 60 coins). It then waits for calm ground. **A rider with too few coins is dealt no stop, and so no town.**
- Which town it is, is chosen when the stop is dealt (`townPick`, line 1079). First Bead, The Decree and Long Bowl have no gate. The others open at `TOWN_NEED` (line 1073): Stair 1,000, Metronome 2,000, Remembering 3,000, Hush 4,500, Thin Place 6,000, Lull 8,000. The number compared with the gate is the best one-minute score since the last stop. It is set back to zero at every stop, so a gate has to be met again in each leg.
- Among the open towns, one whose course has never been ridden comes first: least visited, then cheapest. So new towns arrive one per stop, in price order. Once the courses have been ridden, the pick alternates between the dearest open town and the others.
- A town whose course has a gold medal is gone. With no town open, the stop is the Pedlar with a campfire.

### Stops and towns reached

| Rider | Stops in the sitting | Of them at the Pedlar (no town) | Different named towns reached (of 9) | First stop, minute | Minutes between stops, median |
|---|---|---|---|---|---|
| idle (never touches) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | - | - |
| passenger (thumb down, does nothing) | 24 (23 to 25) | 0 (0 to 0) | 4 (3 to 5) | 0.6 (0.5 to 0.8) | 2.5 (2.3 to 2.7) |
| clumsy | 24 (23 to 26) | 0 (0 to 0) | 5 (4 to 6) | 0.6 (0.5 to 0.8) | 2.3 (2.2 to 2.6) |
| clumsy, takes courses | 25 (23 to 26) | 0 (0 to 1) | 5 (4 to 5) | 0.6 (0.5 to 0.8) | 2.3 (2.1 to 2.4) |
| random | 23 (21 to 24) | 0 (0 to 0) | 7 (6 to 8) | 0.9 (0.5 to 1.1) | 2.4 (2.3 to 2.7) |
| skilled (stays on top) | 27 (25 to 28) | 0 (0 to 0) | 9 (9 to 9) | 0.6 (0.4 to 0.7) | 2.2 (2.1 to 2.3) |
| skilled, takes courses | 26 (25 to 28) | 1 (0 to 7) | 9 (9 to 9) | 0.6 (0.4 to 0.7) | 2.3 (2.2 to 2.3) |

| Rider | by 2 | by 5 | by 10 | by 15 | by 20 | by 30 | by 45 | by 60 |
|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) |
| passenger (thumb down, does nothing) | 1 (1 to 1) | 2 (2 to 3) | 3 (3 to 4) | 4 (3 to 4) | 4 (3 to 4) | 4 (3 to 4) | 4 (3 to 5) | 4 (3 to 5) |
| clumsy | 1 (1 to 1) | 2 (2 to 3) | 4 (3 to 5) | 4 (4 to 5) | 4 (4 to 5) | 4 (4 to 5) | 4 (4 to 5) | 5 (4 to 6) |
| clumsy, takes courses | 1 (1 to 1) | 2 (2 to 2) | 4 (3 to 4) | 4 (3 to 5) | 4 (3 to 5) | 4 (4 to 5) | 4 (4 to 5) | 5 (4 to 5) |
| random | 1 (1 to 1) | 2 (2 to 2) | 4 (4 to 4) | 5 (4 to 6) | 6 (4 to 6) | 6 (5 to 7) | 6 (6 to 8) | 7 (6 to 8) |
| skilled (stays on top) | 1 (1 to 1) | 2 (2 to 3) | 5 (4 to 5) | 6 (6 to 7) | 7 (6 to 9) | 9 (7 to 9) | 9 (8 to 9) | 9 (9 to 9) |
| skilled, takes courses | 1 (1 to 1) | 3 (2 to 3) | 4 (4 to 5) | 7 (6 to 7) | 8 (7 to 9) | 9 (8 to 9) | 9 (8 to 9) | 9 (9 to 9) |

### Town by town

"Gate first met" is the first moment the best one-minute score since the last stop (`D.legRate`) reached the town's mark. "First reached" is the first stop dealt as that town. "Sittings" is how many of the rider's sittings it happened in at all.

**passenger (thumb down, does nothing)** (12 sittings)

| Town | Gate (Now) | Gate first met: sittings | Gate first met: minute | First reached: sittings | First reached: minute | Visits a sitting | Its course |
|---|---|---|---|---|---|---|---|
| First Bead | none | - | - | 12 of 12 | 0.6 (0.5 to 0.8) | 8.0 (7.0 to 9.0) | The First Leap |
| The Decree | none | - | - | 12 of 12 | 2.8 (2.5 to 3.8) | 7.0 (7.0 to 8.0) | The Long Afternoon |
| Long Bowl | none | - | - | 12 of 12 | 5.7 (4.5 to 6.7) | 7.0 (7.0 to 8.0) | The Pendulum |
| Stair | 1,000 | 11 of 12 | 12.7 (6.8 to 38.6) | 11 of 12 | 13.8 (7.5 to 39.0) | 1.0 (0.0 to 2.0) | The Long Fall |
| Metronome | 2,000 | 6 of 12 | 25.7 (7.4 to 48.3) | 5 of 12 | 46.0 (36.3 to 48.7) | 0.0 (0.0 to 1.0) | Heartbeat |
| Remembering | 3,000 | 6 of 12 | 25.7 (7.4 to 48.3) | 0 of 12 | - | 0.0 (0.0 to 0.0) | Second Thoughts |
| Hush | 4,500 | 6 of 12 | 25.7 (7.4 to 48.3) | 0 of 12 | - | 0.0 (0.0 to 0.0) | A Held Breath |
| Thin Place | 6,000 | 0 of 12 | - | 0 of 12 | - | 0.0 (0.0 to 0.0) | A Near Miss |
| Lull | 8,000 | 0 of 12 | - | 0 of 12 | - | 0.0 (0.0 to 0.0) | The Quiet Hour |

**clumsy** (12 sittings)

| Town | Gate (Now) | Gate first met: sittings | Gate first met: minute | First reached: sittings | First reached: minute | Visits a sitting | Its course |
|---|---|---|---|---|---|---|---|
| First Bead | none | - | - | 12 of 12 | 0.6 (0.5 to 0.8) | 6.0 (1.0 to 7.0) | The First Leap |
| The Decree | none | - | - | 12 of 12 | 2.9 (2.5 to 3.3) | 6.0 (5.0 to 8.0) | The Long Afternoon |
| Long Bowl | none | - | - | 12 of 12 | 5.7 (4.8 to 7.5) | 6.0 (5.0 to 8.0) | The Pendulum |
| Stair | 1,000 | 12 of 12 | 4.0 (1.7 to 9.6) | 12 of 12 | 8.3 (7.0 to 12.2) | 5.0 (5.0 to 7.0) | The Long Fall |
| Metronome | 2,000 | 12 of 12 | 8.9 (6.8 to 58.2) | 10 of 12 | 44.7 (9.5 to 59.3) | 1.0 (0.0 to 2.0) | Heartbeat |
| Remembering | 3,000 | 10 of 12 | 20.4 (6.8 to 58.2) | 1 of 12 | 56.5 (56.5 to 56.5) | 0.0 (0.0 to 1.0) | Second Thoughts |
| Hush | 4,500 | 10 of 12 | 20.4 (6.8 to 58.2) | 0 of 12 | - | 0.0 (0.0 to 0.0) | A Held Breath |
| Thin Place | 6,000 | 0 of 12 | - | 0 of 12 | - | 0.0 (0.0 to 0.0) | A Near Miss |
| Lull | 8,000 | 0 of 12 | - | 0 of 12 | - | 0.0 (0.0 to 0.0) | The Quiet Hour |

**clumsy, takes courses** (12 sittings)

| Town | Gate (Now) | Gate first met: sittings | Gate first met: minute | First reached: sittings | First reached: minute | Visits a sitting | Its course |
|---|---|---|---|---|---|---|---|
| First Bead | none | - | - | 12 of 12 | 0.6 (0.5 to 0.8) | 8.0 (6.0 to 9.0) | The First Leap |
| The Decree | none | - | - | 12 of 12 | 2.8 (2.7 to 3.5) | 5.0 (4.0 to 6.0) | The Long Afternoon |
| Long Bowl | none | - | - | 12 of 12 | 5.2 (5.0 to 6.2) | 4.0 (3.0 to 5.0) | The Pendulum |
| Stair | 1,000 | 12 of 12 | 3.2 (1.9 to 6.9) | 12 of 12 | 8.1 (7.5 to 26.6) | 6.5 (5.0 to 8.0) | The Long Fall |
| Metronome | 2,000 | 6 of 12 | 18.9 (10.1 to 47.5) | 6 of 12 | 19.9 (11.2 to 48.3) | 0.5 (0.0 to 2.0) | Heartbeat |
| Remembering | 3,000 | 3 of 12 | 46.5 (15.6 to 48.0) | 0 of 12 | - | 0.0 (0.0 to 0.0) | Second Thoughts |
| Hush | 4,500 | 3 of 12 | 46.5 (15.6 to 48.0) | 0 of 12 | - | 0.0 (0.0 to 0.0) | A Held Breath |
| Thin Place | 6,000 | 0 of 12 | - | 0 of 12 | - | 0.0 (0.0 to 0.0) | A Near Miss |
| Lull | 8,000 | 0 of 12 | - | 0 of 12 | - | 0.0 (0.0 to 0.0) | The Quiet Hour |

**random** (12 sittings)

| Town | Gate (Now) | Gate first met: sittings | Gate first met: minute | First reached: sittings | First reached: minute | Visits a sitting | Its course |
|---|---|---|---|---|---|---|---|
| First Bead | none | - | - | 12 of 12 | 0.9 (0.5 to 1.1) | 2.5 (2.0 to 3.0) | The First Leap |
| The Decree | none | - | - | 12 of 12 | 3.4 (2.7 to 4.2) | 2.0 (1.0 to 3.0) | The Long Afternoon |
| Long Bowl | none | - | - | 12 of 12 | 6.1 (5.2 to 7.0) | 2.0 (1.0 to 3.0) | The Pendulum |
| Stair | 1,000 | 12 of 12 | 0.9 (0.3 to 3.8) | 12 of 12 | 8.9 (7.5 to 9.8) | 5.0 (2.0 to 7.0) | The Long Fall |
| Metronome | 2,000 | 12 of 12 | 4.4 (0.9 to 8.6) | 12 of 12 | 11.5 (10.3 to 23.7) | 6.0 (4.0 to 8.0) | Heartbeat |
| Remembering | 3,000 | 12 of 12 | 8.5 (1.9 to 16.0) | 12 of 12 | 17.9 (13.0 to 31.2) | 4.0 (3.0 to 5.0) | Second Thoughts |
| Hush | 4,500 | 10 of 12 | 13.3 (8.9 to 46.9) | 7 of 12 | 37.0 (28.6 to 57.8) | 1.0 (0.0 to 2.0) | A Held Breath |
| Thin Place | 6,000 | 10 of 12 | 23.2 (9.0 to 46.9) | 2 of 12 | 44.4 (39.1 to 49.7) | 0.0 (0.0 to 2.0) | A Near Miss |
| Lull | 8,000 | 2 of 12 | 28.2 (9.3 to 47.0) | 0 of 12 | - | 0.0 (0.0 to 0.0) | The Quiet Hour |

**skilled (stays on top)** (12 sittings)

| Town | Gate (Now) | Gate first met: sittings | Gate first met: minute | First reached: sittings | First reached: minute | Visits a sitting | Its course |
|---|---|---|---|---|---|---|---|
| First Bead | none | - | - | 12 of 12 | 0.6 (0.5 to 0.7) | 4.0 (3.0 to 4.0) | The First Leap |
| The Decree | none | - | - | 12 of 12 | 2.9 (2.4 to 3.3) | 3.0 (3.0 to 4.0) | The Long Afternoon |
| Long Bowl | none | - | - | 12 of 12 | 5.1 (4.4 to 5.9) | 3.0 (3.0 to 4.0) | The Pendulum |
| Stair | 1,000 | 12 of 12 | 0.8 (0.2 to 2.7) | 12 of 12 | 7.4 (7.0 to 8.2) | 3.0 (3.0 to 4.0) | The Long Fall |
| Metronome | 2,000 | 12 of 12 | 2.0 (0.4 to 3.9) | 12 of 12 | 9.9 (9.4 to 11.8) | 3.0 (3.0 to 3.0) | Heartbeat |
| Remembering | 3,000 | 12 of 12 | 2.6 (1.8 to 5.1) | 12 of 12 | 12.2 (11.5 to 14.2) | 3.0 (3.0 to 3.0) | Second Thoughts |
| Hush | 4,500 | 12 of 12 | 5.5 (2.5 to 13.2) | 12 of 12 | 15.5 (14.1 to 20.5) | 3.0 (2.0 to 3.0) | A Held Breath |
| Thin Place | 6,000 | 12 of 12 | 6.2 (2.7 to 14.9) | 12 of 12 | 20.6 (16.0 to 30.8) | 3.0 (2.0 to 3.0) | A Near Miss |
| Lull | 8,000 | 12 of 12 | 6.2 (3.1 to 14.9) | 12 of 12 | 26.5 (19.0 to 49.7) | 2.0 (1.0 to 3.0) | The Quiet Hour |

**skilled, takes courses** (12 sittings)

| Town | Gate (Now) | Gate first met: sittings | Gate first met: minute | First reached: sittings | First reached: minute | Visits a sitting | Its course |
|---|---|---|---|---|---|---|---|
| First Bead | none | - | - | 12 of 12 | 0.6 (0.5 to 0.7) | 3.0 (2.0 to 5.0) | The First Leap |
| The Decree | none | - | - | 12 of 12 | 2.7 (2.5 to 3.2) | 2.0 (2.0 to 3.0) | The Long Afternoon |
| Long Bowl | none | - | - | 12 of 12 | 4.9 (4.6 to 5.6) | 2.0 (2.0 to 5.0) | The Pendulum |
| Stair | 1,000 | 12 of 12 | 0.8 (0.2 to 1.5) | 12 of 12 | 7.7 (7.4 to 8.3) | 2.0 (2.0 to 6.0) | The Long Fall |
| Metronome | 2,000 | 12 of 12 | 1.5 (0.4 to 2.0) | 12 of 12 | 10.2 (9.5 to 10.8) | 2.0 (1.0 to 2.0) | Heartbeat |
| Remembering | 3,000 | 12 of 12 | 1.6 (1.3 to 2.0) | 12 of 12 | 12.5 (11.7 to 13.5) | 2.0 (1.0 to 6.0) | Second Thoughts |
| Hush | 4,500 | 12 of 12 | 1.9 (1.4 to 4.4) | 12 of 12 | 14.5 (13.8 to 18.3) | 4.0 (1.0 to 8.0) | A Held Breath |
| Thin Place | 6,000 | 12 of 12 | 3.2 (1.6 to 20.8) | 12 of 12 | 19.1 (16.1 to 29.4) | 3.0 (1.0 to 5.0) | A Near Miss |
| Lull | 8,000 | 12 of 12 | 7.4 (1.8 to 29.6) | 12 of 12 | 21.9 (19.1 to 54.9) | 2.0 (1.0 to 3.0) | The Quiet Hour |

### What the leg score was when a stop was dealt

| Rider | Stops counted | Leg rate at the stop, median | 1,000 (Stair) | 2,000 (Metronome) | 3,000 (Remembering) | 4,500 (Hush) | 6,000 (Thin Place) | 8,000 (Lull) |
|---|---|---|---|---|---|---|---|---|
| passenger (thumb down, does nothing) | 286 | 256 | 6.6% | 3.1% | 3.1% | 3.1% | 0% | 0% |
| clumsy | 291 | 1,034 | 60% | 6.2% | 4.1% | 4.1% | 0% | 0% |
| clumsy, takes courses | 293 | 993 | 49% | 2.4% | 1.0% | 1.0% | 0% | 0% |
| random | 272 | 2,584 | 96% | 67% | 33% | 7.4% | 5.1% | 1.1% |
| skilled (stays on top) | 324 | 5,934 | 98% | 95% | 89% | 68% | 49% | 35% |
| skilled, takes courses | 314 | 7,722 | 98% | 96% | 96% | 84% | 61% | 46% |

The skilled rider that stays on top held 8,000 at 35% of its stops, so the dearest town is open to it at about one stop in three. The clumsy rider met the Hush gate (4,500) at some moment in 10 of 12 sittings but never reached Hush: the stop that followed went to a cheaper town it had not yet seen, and the score did not come again.

## 3. Coins, the stall, power levels

Prices from the code (`upCost`, line 1477): a power level costs 80 (FLOW), 100 (MEGA) or 60 (RUSH) for level 2, and 2.5 times more for each level after, up to level 4. Shield 200, then 500 for a second. Torch 150. Sword 500 (3 strikes). Yo-yo 120. Low gravity 150. A level wears away after 6 minutes on the weight clock, which runs faster when heavy and stops in the air. The sword, yo-yo and low gravity are locked until the best Now of the sitting has reached 2,500, 4,000 and 6,000 (lines 1627 and 1629).

| Rider | Coins earned | Coins a minute | Coins spent | Held at minute 10 | Held at minute 30 | Held at the end | Earned inside courses | Earned on town ground |
|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 0 (0 to 0) | 0.0 (0.0 to 0.0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) |
| passenger (thumb down, does nothing) | 7,437 (7,121 to 7,695) | 123.9 (118.7 to 128.3) | 7,045 (6,790 to 7,420) | 300 (235 to 408) | 392 (95 to 672) | 386 (111 to 677) | 0 (0 to 0) | 0 (0 to 0) |
| clumsy | 7,151 (6,793 to 7,319) | 119.2 (113.2 to 122.0) | 6,920 (6,680 to 7,110) | 285 (50 to 516) | 269 (57 to 678) | 275 (103 to 430) | 94 (0 to 339) | 19 (11 to 27) |
| clumsy, takes courses | 7,798 (7,581 to 8,094) | 130.0 (126.3 to 134.9) | 7,480 (6,915 to 7,715) | 309 (180 to 508) | 381 (202 to 715) | 401 (119 to 684) | 3,683 (3,385 to 3,919) | 16 (9 to 22) |
| random | 5,868 (5,192 to 6,179) | 97.8 (86.5 to 103.0) | 5,445 (4,980 to 6,090) | 218 (50 to 325) | 256 (2 to 457) | 298 (89 to 589) | 1,622 (1,363 to 1,878) | 14 (8 to 20) |
| skilled (stays on top) | 13,295 (11,278 to 15,643) | 221.6 (188.0 to 260.7) | 12,743 (10,560 to 14,430) | 451 (37 to 875) | 412 (38 to 1,590) | 537 (376 to 1,553) | 0 (0 to 0) | 47 (34 to 69) |
| skilled, takes courses | 13,146 (10,779 to 15,620) | 219.1 (179.7 to 260.3) | 11,783 (10,430 to 15,065) | 531 (165 to 981) | 530 (295 to 1,391) | 612 (59 to 2,667) | 6,169 (5,182 to 8,037) | 53 (27 to 62) |

| Rider | Stalls opened | FLOW level | MEGA level | RUSH level | Shield | Torch | Sword | Yo-yo | Low gravity | All purchases |
|---|---|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) |
| passenger (thumb down, does nothing) | 24 (23 to 25) | 8 (6 to 9) | 8 (7 to 8) | 9 (7 to 9) | 18 (16 to 20) | 1 (1 to 1) | 0 (0 to 0) | 1 (0 to 1) | 0 (0 to 0) | 43 (40 to 46) |
| clumsy | 24 (23 to 26) | 7 (6 to 8) | 6 (5 to 7) | 7 (6 to 8) | 18 (17 to 19) | 1 (1 to 1) | 0 (0 to 0) | 1 (0 to 1) | 0 (0 to 1) | 40 (38 to 43) |
| clumsy, takes courses | 24 (23 to 25) | 6 (5 to 7) | 6 (5 to 7) | 7 (6 to 8) | 20 (16 to 21) | 1 (1 to 1) | 0 (0 to 0) | 0 (0 to 1) | 0 (0 to 0) | 40 (36 to 42) |
| random | 23 (21 to 24) | 8 (6 to 8) | 7 (5 to 8) | 8 (7 to 9) | 12 (8 to 14) | 1 (1 to 1) | 0 (0 to 0) | 1 (1 to 1) | 1 (0 to 1) | 36 (32 to 39) |
| skilled (stays on top) | 27 (25 to 28) | 9 (6 to 9) | 8 (7 to 9) | 8 (6 to 9) | 25 (22 to 27) | 1 (1 to 1) | 2 (0 to 5) | 1 (1 to 1) | 1 (1 to 1) | 54 (47 to 60) |
| skilled, takes courses | 26 (25 to 28) | 7 (7 to 8) | 7 (6 to 8) | 7 (7 to 8) | 23 (21 to 25) | 1 (1 to 1) | 2 (0 to 2) | 1 (1 to 1) | 1 (1 to 1) | 50 (47 to 52) |

| Rider | min 2 | min 5 | min 10 | min 15 | min 20 | min 30 | min 45 | min 60 | Levels worn away in the sitting | Free levels from epic chests |
|---|---|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 1 / 1 / 1 | 1 / 1 / 1 | 1 / 1 / 1 | 1 / 1 / 1 | 1 / 1 / 1 | 1 / 1 / 1 | 1 / 1 / 1 | 1 / 1 / 1 | 0 (0 to 0) | 0 (0 to 0) |
| passenger (thumb down, does nothing) | 1.5 / 1 / 1 | 2 / 2 / 2 | 2 / 1 / 3 | 1.5 / 2 / 3 | 2 / 2 / 3 | 2.5 / 2 / 3 | 2.5 / 2 / 3 | 2.5 / 2 / 3 | 20 (18 to 21) | 0 (0 to 0) |
| clumsy | 2 / 1 / 1 | 2 / 2 / 2 | 3 / 2 / 3 | 3 / 2 / 2 | 3 / 2 / 2.5 | 3 / 2 / 3 | 3 / 2 / 3 | 3 / 2 / 3 | 16 (13 to 17) | 0 (0 to 1) |
| clumsy, takes courses | 1 / 1 / 2 | 1 / 2 / 2 | 2 / 2 / 3 | 3 / 2.5 / 2.5 | 3 / 2 / 3 | 3 / 2 / 3 | 3 / 3 / 3 | 2 / 2.5 / 3 | 14 (13 to 16) | 0 (0 to 1) |
| random | 2 / 1 / 1 | 2 / 2 / 1 | 2 / 1 / 2 | 2 / 2 / 2.5 | 2 / 2 / 2 | 2 / 2 / 2 | 2 / 2 / 2 | 2.5 / 2 / 2 | 18 (16 to 21) | 0 (0 to 0) |
| skilled (stays on top) | 2 / 1 / 1 | 2 / 2 / 2 | 3 / 2 / 3 | 3 / 3 / 3 | 2.5 / 3 / 3 | 3.5 / 3 / 3 | 3.5 / 3 / 3.5 | 4 / 3 / 4 | 18 (14 to 20) | 1 (0 to 2) |
| skilled, takes courses | 2 / 1 / 1 | 2 / 2 / 2.5 | 3 / 2 / 3 | 3 / 3 / 4 | 3.5 / 3 / 3.5 | 4 / 3 / 4 | 4 / 4 / 4 | 3.5 / 4 / 4 | 14 (12 to 16) | 0 (0 to 1) |

| Rider | FLOW 1 / 2 / 3 / 4 | MEGA 1 / 2 / 3 / 4 | RUSH 1 / 2 / 3 / 4 | Shields carried (0 / 1 / 2) | Carrying a torch | Carrying a sword |
|---|---|---|---|---|---|---|
| idle (never touches) | 100% / 0% / 0% / 0% | 100% / 0% / 0% / 0% | 100% / 0% / 0% / 0% | 100% / 0% / 0% | 0% | 0% |
| passenger (thumb down, does nothing) | 15% / 45% / 39% / 0.7% | 27% / 66% / 6.7% / 0% | 6.1% / 33% / 58% / 3.2% | 32% / 68% / 0% | 90% | 0% |
| clumsy | 6.7% / 35% / 58% / 0% | 21% / 61% / 18% / 0% | 4.3% / 35% / 58% / 2.9% | 32% / 68% / 0.1% | 89% | 0% |
| clumsy, takes courses | 9.2% / 35% / 53% / 2.9% | 17% / 47% / 36% / 0% | 3.5% / 29% / 57% / 11% | 23% / 77% / 0.4% | 92% | 0% |
| random | 23% / 53% / 24% / 0% | 32% / 56% / 12% / 0% | 14% / 43% / 40% / 2.1% | 49% / 49% / 1.1% | 87% | 0% |
| skilled (stays on top) | 2.9% / 20% / 38% / 39% | 9.7% / 24% / 47% / 19% | 4.6% / 12% / 40% / 44% | 24% / 76% / 0% | 95% | 25% |
| skilled, takes courses | 1.3% / 18% / 29% / 52% | 4.3% / 22% / 40% / 34% | 4.2% / 10% / 27% / 59% | 17% / 76% / 6.9% | 95% | 40% |

The passenger earns 124 coins a minute by doing nothing: coins on the Line are picked up by riding over them.

## 4. Setbacks

### What the code says a setback costs

- **Momentum** (`COST`, line 1499, and `lose()`, line 1500), as a share of the momentum above ×1: graze 10%, rough landing 15%, bump 25%, crash landing 40%, a sword duel 40%, hit 50%, fall 100%. A kind not in the list costs 50%. A rail slip (line 1737) is not in the list, so it costs 50%, the same as a hit.
- **Speed.** A hit by a hazard multiplies speed by 0.45 and gives 1.6 seconds in which nothing else can hurt. A guard or crawler cuts speed to a crawl. A fall puts the rider back on the Line at 270 px a second.
- **The Director.** Any failure lowers its estimate of the rider's skill and moves it to its easing phase for 6 to 9 seconds, 4 more if another failure came within 20 seconds.
- **The Now** is not reduced by any setback. It falls only because points stop coming in while speed is low.
- **Coins** are not taken by any setback. Only buying removes coins.
- The counter the game calls "bumps" covers four things with three costs: a thicket (line 827) and a web (line 1153) at 10%, a town wall (line 927) at 15%, and an unarmed or blocking guard at 25%. A guard that hits a rider who has no shield and no sword adds to both the hit count and the bump count (line 1528).

### How often

| Rider | Hits | Bumps | Falls | Crash landings | Rough or hard landings | Rail slips | Hits a shield took | All that cost momentum |
|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) |
| passenger (thumb down, does nothing) | 5.2 (3.3 to 6.5) | 5.8 (5.3 to 6.2) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.2) | 12.8 (9.5 to 16.3) | 2.8 (2.5 to 3.2) | 5.5 (3.7 to 6.3) |
| clumsy | 4.3 (2.0 to 5.7) | 5.5 (4.7 to 6.2) | 0.0 (0.0 to 0.0) | 16.1 (13.7 to 19.5) | 26.0 (23.8 to 28.7) | 11.3 (6.0 to 14.3) | 2.9 (2.7 to 3.2) | 48.9 (42.0 to 50.7) |
| clumsy, takes courses | 2.6 (1.7 to 3.0) | 5.2 (4.3 to 6.2) | 0.0 (0.0 to 0.0) | 16.3 (13.2 to 18.3) | 25.3 (21.0 to 30.0) | 8.9 (4.0 to 11.8) | 3.1 (2.5 to 3.5) | 46.5 (44.2 to 50.3) |
| random | 3.3 (1.8 to 4.8) | 3.3 (2.3 to 4.5) | 0.0 (0.0 to 0.0) | 2.7 (2.0 to 4.7) | 45.7 (42.2 to 50.0) | 10.8 (8.0 to 17.2) | 1.8 (1.3 to 2.2) | 56.8 (51.2 to 59.3) |
| skilled (stays on top) | 3.3 (0.3 to 7.0) | 7.0 (5.7 to 8.8) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 1.8 (0.5 to 2.8) | 0.0 (0.0 to 0.0) | 4.1 (3.7 to 4.3) | 10.4 (7.3 to 15.3) |
| skilled, takes courses | 0.7 (0.3 to 3.5) | 5.5 (4.5 to 7.2) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 4.1 (3.7 to 5.3) | 0.0 (0.0 to 0.0) | 3.7 (3.3 to 4.0) | 9.9 (8.2 to 12.5) |

| Rider | Shields spent | At a town gate | In a boss fight | Elsewhere | Stops | Stops where the guard hit the rider | Stops where a shield took it | Stops with neither |
|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) |
| passenger (thumb down, does nothing) | 17 (15 to 19) | 16 (14 to 17) | 1 (1 to 2) | 0 (0 to 0) | 24 (23 to 25) | 6 (5 to 8) | 16 (14 to 17) | 2 (2 to 2) |
| clumsy | 18 (16 to 19) | 14 (14 to 16) | 2 (2 to 3) | 0 (0 to 2) | 24 (23 to 26) | 6 (5 to 9) | 14 (14 to 16) | 3 (2 to 5) |
| clumsy, takes courses | 19 (15 to 21) | 17 (14 to 20) | 1 (0 to 1) | 0 (0 to 2) | 25 (23 to 26) | 4 (3 to 7) | 17 (14 to 19) | 3 (2 to 5) |
| random | 11 (8 to 13) | 5 (2 to 9) | 0 (0 to 1) | 6 (2 to 10) | 23 (21 to 24) | 5 (4 to 7) | 5 (2 to 9) | 12 (9 to 16) |
| skilled (stays on top) | 25 (22 to 26) | 17 (13 to 23) | 2 (0 to 3) | 6 (3 to 9) | 27 (25 to 28) | 7 (1 to 15) | 16 (10 to 23) | 4 (2 to 7) |
| skilled, takes courses | 22 (20 to 24) | 18 (13 to 21) | 0 (0 to 1) | 4 (0 to 8) | 26 (25 to 28) | 4 (2 to 9) | 17 (11 to 20) | 5 (2 to 10) |

| Rider | min 1 to 5 | min 6 to 10 | min 11 to 20 | min 21 to 30 | min 31 to 45 | min 46 to 60 |
|---|---|---|---|---|---|---|
| idle (never touches) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) |
| passenger (thumb down, does nothing) | 15.0 (6.0 to 18.0) | 11.0 (4.0 to 18.0) | 6.5 (4.0 to 10.0) | 11.5 (3.0 to 23.0) | 10.3 (3.3 to 19.3) | 12.7 (5.3 to 20.0) |
| clumsy | 10.0 (6.0 to 20.0) | 12.0 (8.0 to 18.0) | 5.5 (3.0 to 8.0) | 16.0 (4.0 to 18.0) | 5.7 (3.3 to 10.7) | 11.3 (5.3 to 16.0) |
| clumsy, takes courses | 10.0 (6.0 to 16.0) | 9.0 (6.0 to 16.0) | 5.5 (4.0 to 9.0) | 4.0 (2.0 to 9.0) | 11.7 (4.0 to 15.3) | 5.0 (3.3 to 14.0) |
| random | 7.0 (2.0 to 10.0) | 7.0 (2.0 to 14.0) | 5.5 (0.0 to 9.0) | 6.0 (1.0 to 19.0) | 7.3 (2.7 to 13.3) | 6.3 (3.3 to 11.3) |
| skilled (stays on top) | 14.0 (6.0 to 22.0) | 10.0 (4.0 to 14.0) | 7.0 (4.0 to 17.0) | 10.0 (5.0 to 23.0) | 11.3 (4.7 to 18.0) | 10.3 (6.0 to 15.3) |
| skilled, takes courses | 14.0 (6.0 to 18.0) | 6.0 (2.0 to 14.0) | 8.5 (6.0 to 10.0) | 4.5 (2.0 to 9.0) | 4.7 (3.3 to 6.7) | 4.7 (0.0 to 14.7) |

### What one setback took, as measured

| Kind | Events | Momentum before, median | Momentum after, median | Share of the momentum above ×1 lost, median | Events with nothing to lose (momentum under ×1.005) | Speed in the second before (px/s), median | Speed just after, median | Seconds to be back at 90% of that speed, median (9 in 10 within) |
|---|---|---|---|---|---|---|---|---|
| hit | 1419 | 1.01 | 1.00 | 50% | 39% | 635 | 61 | 2.5 (9.5) |
| fall | 0 | - | - | - | - | - | - | - |
| crash | 2522 | 1.01 | 1.01 | 40% | 11% | 784 | 207 | 3.1 (17.5) |
| slip | 3130 | 1.00 | 1.00 | 50% | 62% | 383 | 210 | 1.0 (6.8) |
| bump | 1915 | 1.02 | 1.02 | 15% | 19% | 512 | 256 | 3.2 (9.2) |
| rough | 7446 | 1.01 | 1.01 | 15% | 10% | 822 | 362 | 2.1 (14.3) |

Where the hits came from, all riders together (1,419 hits): boss fights 912, the guard at a town gate 407, nail 59, spikes 29, crawler 12. So 64% of all hits were dealt by bosses, 29% by town guards and 7% by hazards on open ground. Bumps: the town wall 1,581, web 169, thicket 105, a guard on town ground 57, boss fight 3. Falls: none.

## 5. Courses and bosses

### Courses

A course is owed when the rider leaves its town. The fork comes 8 seconds later and again 40 seconds after a fork not taken; the low road enters. Marks are the default ones on the weight clock.

| Rider | Course forks offered | Courses entered | Courses finished | Different courses ridden (of 9) | Bronze or better | Silver or better | Gold | First course entered, minute |
|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | - |
| passenger (thumb down, does nothing) | 52 (49 to 54) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | - |
| clumsy | 50 (48 to 53) | 1 (0 to 2) | 1 (0 to 2) | 1 (0 to 2) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 38.4 (1.2 to 57.9) |
| clumsy, takes courses | 24 (23 to 25) | 24 (23 to 25) | 24 (23 to 25) | 5 (4 to 5) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 1.3 (1.1 to 2.6) |
| random | 42 (34 to 44) | 20 (15 to 21) | 20 (14 to 21) | 7 (6 to 8) | 0 (0 to 1) | 0 (0 to 0) | 0 (0 to 0) | 2.1 (1.3 to 7.5) |
| skilled (stays on top) | 64 (58 to 72) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | - |
| skilled, takes courses | 26 (19 to 28) | 25 (19 to 28) | 25 (19 to 27) | 9 (9 to 9) | 20 (15 to 25) | 11 (1 to 23) | 5 (0 to 9) | 1.1 (1.0 to 1.3) |

The stock clumsy rider entered 9 courses in 12 sittings without going under on purpose: it landed on the low road.

**clumsy** (9 runs in 12 sittings)

| Course | Town | Length on the weight clock (s) | Marks: bronze / silver / gold | Runs | Sittings that rode it | Score, median (least to most) | Best as a share of gold | None | Bronze | Silver | Gold |
|---|---|---|---|---|---|---|---|---|---|---|---|
| The First Leap | First Bead | 30 | 3,500 / 7,000 / 9,000 | 7 | 7 of 12 | 601 (340 to 697) | 7.7% | 7 | 0 | 0 | 0 |
| The Long Afternoon | The Decree | 60 | 4,500 / 8,500 / 11,000 | 2 | 2 of 12 | 1,124 (1,013 to 1,234) | 11% | 2 | 0 | 0 | 0 |
| The Pendulum | Long Bowl | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| The Long Fall | Stair | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| Heartbeat | Metronome | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| Second Thoughts | Remembering | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| A Held Breath | Hush | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| A Near Miss | Thin Place | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| The Quiet Hour | Lull | - | - | 0 | 0 of 12 | - | - | - | - | - | - |

**clumsy, takes courses** (287 runs in 12 sittings)

| Course | Town | Length on the weight clock (s) | Marks: bronze / silver / gold | Runs | Sittings that rode it | Score, median (least to most) | Best as a share of gold | None | Bronze | Silver | Gold |
|---|---|---|---|---|---|---|---|---|---|---|---|
| The First Leap | First Bead | 30 | 3,500 / 7,000 / 9,000 | 95 | 12 of 12 | 483 (264 to 831) | 9.2% | 95 | 0 | 0 | 0 |
| The Long Afternoon | The Decree | 60 | 4,500 / 8,500 / 11,000 | 59 | 12 of 12 | 965 (664 to 1,436) | 13% | 59 | 0 | 0 | 0 |
| The Pendulum | Long Bowl | 45 | 5,500 / 11,000 / 14,500 | 51 | 12 of 12 | 715 (368 to 1,366) | 9.4% | 51 | 0 | 0 | 0 |
| The Long Fall | Stair | 35 | 3,500 / 7,000 / 9,500 | 75 | 12 of 12 | 521 (335 to 1,015) | 11% | 75 | 0 | 0 | 0 |
| Heartbeat | Metronome | 40 | 2,000 / 3,500 / 4,500 | 7 | 6 of 12 | 462 (303 to 676) | 15% | 7 | 0 | 0 | 0 |
| Second Thoughts | Remembering | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| A Held Breath | Hush | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| A Near Miss | Thin Place | - | - | 0 | 0 of 12 | - | - | - | - | - | - |
| The Quiet Hour | Lull | - | - | 0 | 0 of 12 | - | - | - | - | - | - |

**random** (226 runs in 12 sittings)

| Course | Town | Length on the weight clock (s) | Marks: bronze / silver / gold | Runs | Sittings that rode it | Score, median (least to most) | Best as a share of gold | None | Bronze | Silver | Gold |
|---|---|---|---|---|---|---|---|---|---|---|---|
| The First Leap | First Bead | 30 | 3,500 / 7,000 / 9,000 | 27 | 12 of 12 | 417 (35 to 1,921) | 21% | 27 | 0 | 0 | 0 |
| The Long Afternoon | The Decree | 60 | 4,500 / 8,500 / 11,000 | 22 | 12 of 12 | 1,230 (258 to 3,447) | 31% | 22 | 0 | 0 | 0 |
| The Pendulum | Long Bowl | 45 | 5,500 / 11,000 / 14,500 | 20 | 12 of 12 | 537 (39 to 2,374) | 16% | 20 | 0 | 0 | 0 |
| The Long Fall | Stair | 35 | 3,500 / 7,000 / 9,500 | 51 | 12 of 12 | 613 (13 to 2,145) | 23% | 51 | 0 | 0 | 0 |
| Heartbeat | Metronome | 40 | 2,000 / 3,500 / 4,500 | 52 | 12 of 12 | 458 (0 to 2,196) | 49% | 51 | 1 | 0 | 0 |
| Second Thoughts | Remembering | 45 | 2,500 / 5,000 / 6,500 | 43 | 12 of 12 | 816 (36 to 2,772) | 43% | 42 | 1 | 0 | 0 |
| A Held Breath | Hush | 45 | 2,000 / 4,000 / 5,000 | 9 | 6 of 12 | 1,102 (53 to 3,450) | 69% | 7 | 2 | 0 | 0 |
| A Near Miss | Thin Place | 25 | 3,000 / 5,500 / 7,500 | 2 | 2 of 12 | 860 (214 to 1,505) | 20% | 2 | 0 | 0 | 0 |
| The Quiet Hour | Lull | - | - | 0 | 0 of 12 | - | - | - | - | - | - |

**skilled, takes courses** (286 runs in 12 sittings)

| Course | Town | Length on the weight clock (s) | Marks: bronze / silver / gold | Runs | Sittings that rode it | Score, median (least to most) | Best as a share of gold | None | Bronze | Silver | Gold |
|---|---|---|---|---|---|---|---|---|---|---|---|
| The First Leap | First Bead | 30 | 3,500 / 7,000 / 9,000 | 35 | 12 of 12 | 5,902 (1,621 to 10,237) | 114% | 2 | 19 | 9 | 5 |
| The Long Afternoon | The Decree | 60 | 4,500 / 8,500 / 11,000 | 25 | 12 of 12 | 8,434 (3,679 to 14,533) | 132% | 1 | 12 | 6 | 6 |
| The Pendulum | Long Bowl | 45 | 5,500 / 11,000 / 14,500 | 31 | 12 of 12 | 11,883 (1,542 to 18,088) | 125% | 8 | 4 | 15 | 4 |
| The Long Fall | Stair | 35 | 3,500 / 7,000 / 9,500 | 35 | 12 of 12 | 5,866 (1,170 to 12,337) | 130% | 5 | 15 | 10 | 5 |
| Heartbeat | Metronome | 40 | 2,000 / 3,500 / 4,500 | 20 | 12 of 12 | 4,253 (1,019 to 8,650) | 192% | 5 | 3 | 5 | 7 |
| Second Thoughts | Remembering | 45 | 2,500 / 5,000 / 6,500 | 32 | 12 of 12 | 4,653 (1,710 to 9,019) | 139% | 4 | 14 | 7 | 7 |
| A Held Breath | Hush | 45 | 2,000 / 4,000 / 5,000 | 49 | 12 of 12 | 3,247 (694 to 7,613) | 152% | 17 | 17 | 9 | 6 |
| A Near Miss | Thin Place | 25 | 3,000 / 5,500 / 7,500 | 36 | 12 of 12 | 5,904 (1,727 to 8,966) | 120% | 3 | 13 | 14 | 6 |
| The Quiet Hour | Lull | 90 | 6,000 / 12,000 / 16,000 | 23 | 12 of 12 | 11,554 (5,755 to 18,756) | 117% | 2 | 10 | 5 | 6 |

| Rider | Seconds from taking the low road to the result, median (least to most) |
|---|---|
| idle (never touches) | - |
| passenger (thumb down, does nothing) | - |
| clumsy | 44 (41 to 78) |
| clumsy, takes courses | 46 (35 to 87) |
| random | 39 (25 to 71) |
| skilled (stays on top) | - |
| skilled, takes courses | 57 (40 to 146) |

Gold medals by sitting for the skilled rider that takes courses: seeds 2, 4 and 12 took gold on all nine courses (the ninth at minute 59.2, 46.1 and 54.0); seeds 6 and 10 on eight; seed 8 on seven; seed 1 on two; seeds 3, 5, 7, 9 and 11 on none. In the sitting that finished its ninth gold at minute 46.1, the remaining 14 minutes held 7 Pedlar stops, 3 bosses, no course fork and no town, and momentum rose from ×1.3 to ×1.9.

### Bosses

Bosses come in the order Knot, Mirror, Ark and then round again. A boss that is not beaten leaves by itself (the Knot after 60 seconds, the Mirror 95, the Ark 90). Nothing is lost when it leaves.

| Rider | Bosses met | Beaten | Got away | First boss, minute | Minutes between bosses, median | Fight length (s), median |
|---|---|---|---|---|---|---|
| idle (never touches) | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | - | - | - |
| passenger (thumb down, does nothing) | 6 (5 to 7) | 1 (0 to 3) | 5 (3 to 6) | 8.5 (6.3 to 23.0) | 8.7 | 93 |
| clumsy | 7 (6 to 8) | 1 (0 to 3) | 6 (4 to 7) | 7.3 (6.0 to 16.9) | 7.8 | 93 |
| clumsy, takes courses | 4 (3 to 5) | 0 (0 to 1) | 4 (2 to 5) | 13.1 (9.2 to 32.7) | 11.6 | 93 |
| random | 5 (3 to 7) | 1 (0 to 3) | 4 (2 to 6) | 8.8 (5.1 to 21.3) | 9.1 | 93 |
| skilled (stays on top) | 8 (7 to 10) | 6 (5 to 10) | 2 (0 to 3) | 5.7 (3.8 to 14.4) | 6.4 | 30 |
| skilled, takes courses | 4 (2 to 5) | 3 (2 to 5) | 0 (0 to 2) | 12.4 (8.2 to 35.5) | 13.6 | 22 |

| Rider | The Knot: met / beaten | first met, minute | The Mirror: met / beaten | first met, minute | The Ark: met / beaten | first met, minute |
|---|---|---|---|---|---|---|
| idle (never touches) | 0 / 0 (in 0 of 6 sittings) | - | 0 / 0 (in 0 of 6 sittings) | - | 0 / 0 (in 0 of 6 sittings) | - |
| passenger (thumb down, does nothing) | 25 / 10 (in 12 of 12 sittings) | 8.5 (6.3 to 23.0) | 24 / 0 (in 12 of 12 sittings) | 21.1 (14.4 to 31.5) | 20 / 0 (in 12 of 12 sittings) | 29.4 (22.2 to 39.6) |
| clumsy | 34 / 13 (in 12 of 12 sittings) | 7.3 (6.0 to 16.9) | 25 / 0 (in 12 of 12 sittings) | 16.6 (14.7 to 25.5) | 24 / 0 (in 12 of 12 sittings) | 23.5 (20.9 to 32.7) |
| clumsy, takes courses | 20 / 3 (in 12 of 12 sittings) | 13.1 (9.2 to 32.7) | 16 / 0 (in 12 of 12 sittings) | 27.6 (19.1 to 44.3) | 12 / 0 (in 12 of 12 sittings) | 39.0 (33.0 to 54.3) |
| random | 24 / 10 (in 12 of 12 sittings) | 8.8 (5.1 to 21.3) | 23 / 2 (in 12 of 12 sittings) | 19.4 (11.1 to 31.9) | 16 / 2 (in 12 of 12 sittings) | 32.0 (18.7 to 47.3) |
| skilled (stays on top) | 39 / 35 (in 12 of 12 sittings) | 5.7 (3.8 to 14.4) | 33 / 31 (in 12 of 12 sittings) | 14.2 (11.2 to 20.8) | 28 / 14 (in 12 of 12 sittings) | 20.6 (17.3 to 30.5) |
| skilled, takes courses | 18 / 17 (in 12 of 12 sittings) | 12.4 (8.2 to 35.5) | 15 / 15 (in 12 of 12 sittings) | 40.2 (22.5 to 56.4) | 7 / 6 (in 7 of 12 sittings) | 44.5 (32.6 to 52.6) |

## 6. Regions and lands

Regions change every 75 to 135 seconds. The Reach is dealt only at ×1.4 momentum or more, the gale at ×1.25, the chute at ×1.5; the long ramp and extra loops at ×1.3.

| Rider | meadow | dunes | peaks | terraces | hollows | the Reach (momentum ×1.4) | (inside a course) | Regions seen (of 6) |
|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 60.0 (60.0 to 60.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 1 (1 to 1) |
| passenger (thumb down, does nothing) | 11.6 (8.8 to 16.7) | 11.6 (7.9 to 16.3) | 11.3 (7.0 to 15.8) | 11.8 (9.2 to 15.6) | 11.6 (10.4 to 16.6) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 5 (5 to 5) |
| clumsy | 10.3 (6.3 to 14.3) | 11.3 (7.4 to 13.9) | 12.2 (8.6 to 15.4) | 12.3 (8.0 to 16.6) | 13.8 (10.1 to 17.2) | 0.0 (0.0 to 0.0) | 0.7 (0.0 to 2.0) | 5 (5 to 5) |
| clumsy, takes courses | 7.3 (4.4 to 10.4) | 8.7 (6.1 to 11.6) | 7.7 (5.9 to 10.7) | 7.7 (4.5 to 10.6) | 7.0 (4.5 to 10.3) | 0.0 (0.0 to 0.0) | 21.3 (19.6 to 22.4) | 5 (5 to 5) |
| random | 9.0 (6.9 to 11.7) | 9.5 (7.4 to 12.1) | 10.7 (6.2 to 12.2) | 8.8 (6.3 to 12.1) | 9.7 (6.6 to 12.9) | 0.0 (0.0 to 0.0) | 13.3 (10.6 to 14.2) | 5 (5 to 5) |
| skilled (stays on top) | 12.3 (10.3 to 14.8) | 12.3 (8.6 to 14.4) | 10.9 (7.2 to 13.9) | 12.2 (8.9 to 16.3) | 12.0 (8.3 to 14.3) | 0.0 (0.0 to 3.4) | 0.0 (0.0 to 0.0) | 5 (5 to 6) |
| skilled, takes courses | 5.8 (3.8 to 9.4) | 7.4 (4.6 to 9.8) | 5.2 (3.2 to 8.5) | 6.1 (3.1 to 10.7) | 6.7 (4.3 to 9.0) | 2.6 (0.0 to 7.7) | 25.5 (21.1 to 29.0) | 6 (5 to 6) |

| Rider | plain | descent | plateau | rollers | broken | gale (×1.25) | chute (×1.5) | (resting) | (course) | (none) |
|---|---|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 60.0 (60.0 to 60.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) |
| passenger (thumb down, does nothing) | 22.5 (20.2 to 24.1) | 4.7 (4.2 to 5.3) | 5.8 (5.0 to 6.6) | 7.4 (6.0 to 8.9) | 5.9 (4.8 to 7.0) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 13.9 (13.1 to 14.8) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) |
| clumsy | 22.1 (19.7 to 23.3) | 4.7 (4.3 to 5.3) | 6.0 (4.7 to 6.7) | 7.0 (6.5 to 8.1) | 5.8 (4.2 to 6.5) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 14.2 (12.9 to 15.0) | 0.6 (0.0 to 1.9) | 0.1 (0.0 to 0.1) |
| clumsy, takes courses | 12.0 (10.7 to 13.7) | 2.7 (2.2 to 3.1) | 3.3 (2.7 to 4.5) | 3.5 (2.8 to 4.4) | 2.6 (2.1 to 4.1) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 13.8 (13.3 to 15.1) | 20.3 (18.7 to 21.5) | 1.4 (1.3 to 1.5) |
| random | 15.9 (14.0 to 17.9) | 3.6 (2.8 to 4.3) | 4.6 (3.8 to 5.3) | 5.2 (4.5 to 5.8) | 4.2 (3.3 to 5.1) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) | 12.9 (12.3 to 13.5) | 12.5 (10.0 to 13.4) | 1.2 (0.8 to 1.2) |
| skilled (stays on top) | 22.4 (20.7 to 24.3) | 4.3 (3.3 to 5.1) | 5.4 (4.0 to 6.2) | 6.5 (6.0 to 7.6) | 5.2 (4.0 to 6.1) | 1.7 (0.0 to 5.2) | 0.0 (0.0 to 0.0) | 13.7 (12.0 to 16.4) | 0.0 (0.0 to 0.0) | 0.0 (0.0 to 0.0) |
| skilled, takes courses | 11.1 (9.1 to 13.7) | 1.9 (1.0 to 2.2) | 2.0 (1.5 to 2.9) | 2.5 (1.7 to 3.6) | 2.0 (1.0 to 3.0) | 2.4 (0.2 to 4.3) | 0.0 (0.0 to 0.8) | 11.7 (9.6 to 14.0) | 24.9 (20.5 to 28.3) | 1.2 (0.7 to 1.4) |

"(resting)" is town ground and the ground dealt while a panel or stall holds the ride.

| Rider | Gale: sittings that rode it | first minute | Chute: sittings | first minute | The Reach: sittings | first minute | Long ramps dealt a sitting | Sittings with a long ramp | first minute | Loops dealt a sitting |
|---|---|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 0 of 6 | - | 0 of 6 | - | 0 of 6 | - | 0 (0 to 0) | 0 of 6 | - | 0 (0 to 0) |
| passenger (thumb down, does nothing) | 0 of 12 | - | 0 of 12 | - | 0 of 12 | - | 0 (0 to 0) | 0 of 12 | - | 0 (0 to 2) |
| clumsy | 0 of 12 | - | 0 of 12 | - | 0 of 12 | - | 0 (0 to 0) | 0 of 12 | - | 1 (0 to 2) |
| clumsy, takes courses | 0 of 12 | - | 0 of 12 | - | 0 of 12 | - | 0 (0 to 0) | 0 of 12 | - | 1 (0 to 2) |
| random | 0 of 12 | - | 0 of 12 | - | 0 of 12 | - | 0 (0 to 0) | 0 of 12 | - | 1 (0 to 2) |
| skilled (stays on top) | 11 of 12 | 23.0 (12.9 to 59.5) | 0 of 12 | - | 4 of 12 | 40.8 (40.5 to 54.7) | 0 (0 to 4) | 3 of 12 | 32.9 (24.3 to 33.3) | 8 (4 to 13) |
| skilled, takes courses | 12 of 12 | 16.2 (7.1 to 45.2) | 4 of 12 | 54.4 (33.8 to 56.0) | 7 of 12 | 28.3 (18.7 to 43.5) | 2 (0 to 6) | 8 of 12 | 26.9 (12.5 to 49.6) | 6 (3 to 11) |

## 7. The shape of the sitting

### Any end, or any way to lose

There is none. The code was read for it and searched for it. No state stops the ride, ends a sitting, or marks a loss. A fall puts the rider back on the Line. A boss that wins simply leaves. Coins and points are never taken. The only resets are the erase button in the menu and closing the program.

The nearest thing to an end that the game can reach is gold on all nine courses: every town is then gone, no course is offered again, and every stop is the Pedlar. Three of 72 active sittings got there, all of them the skilled rider taking courses on even seeds.

### When each rider last met something new

| Rider | a town not met before | a region | a land | a boss | an item (shield, torch, sword, yo-yo, low gravity) | a course | a kind of ground or hazard (card) | a speaker's line | Any of these except lines | Any of town, region, boss, item |
|---|---|---|---|---|---|---|---|---|---|---|
| idle (never touches) | - | 0.0 (0.0 to 0.0) | - | - | - | - | 0.1 (0.1 to 0.1) | 0.0 (0.0 to 0.0) | 0.1 (0.1 to 0.1) | 0.0 (0.0 to 0.0) |
| passenger (thumb down, does nothing) | 36.3 (6.2 to 48.7) | 6.8 (5.8 to 7.5) | 3.1 (2.6 to 6.9) | 29.4 (22.2 to 39.6) | 11.9 (6.9 to 48.9) | - | 15.4 (2.2 to 34.4) | 56.4 (51.3 to 59.7) | 37.7 (26.6 to 48.9) | 37.7 (26.6 to 48.9) |
| clumsy | 44.7 (7.0 to 59.3) | 6.8 (5.4 to 8.2) | 3.1 (2.7 to 3.9) | 23.5 (20.9 to 32.7) | 16.6 (11.0 to 59.5) | 48.0 (2.5 to 57.9) | 42.0 (6.9 to 60.0) | 49.7 (15.3 to 58.0) | 55.2 (40.6 to 60.0) | 48.4 (22.5 to 59.5) |
| clumsy, takes courses | 13.5 (7.5 to 48.3) | 10.9 (8.8 to 11.9) | 5.4 (3.9 to 5.8) | 39.0 (33.0 to 54.3) | 7.8 (5.4 to 50.6) | 14.3 (8.2 to 48.9) | 35.6 (10.0 to 57.4) | 43.3 (22.5 to 55.2) | 44.7 (33.0 to 57.4) | 43.0 (33.0 to 54.3) |
| random | 31.0 (13.3 to 57.8) | 8.4 (6.7 to 10.5) | 3.6 (3.0 to 5.0) | 32.0 (18.7 to 47.3) | 35.3 (7.7 to 52.2) | 33.6 (15.5 to 51.7) | 37.2 (11.0 to 59.5) | 39.6 (25.2 to 59.1) | 51.1 (33.2 to 59.5) | 43.2 (31.3 to 57.8) |
| skilled (stays on top) | 26.5 (19.0 to 49.7) | 6.7 (5.9 to 54.7) | 19.7 (3.5 to 59.5) | 20.6 (17.3 to 30.5) | 24.2 (10.0 to 53.5) | - | 22.5 (9.6 to 58.4) | 56.4 (45.4 to 59.3) | 41.5 (19.6 to 59.5) | 40.8 (19.6 to 54.7) |
| skilled, takes courses | 21.9 (19.1 to 54.9) | 23.0 (10.6 to 43.5) | 38.3 (7.1 to 56.0) | 48.2 (32.6 to 56.4) | 24.7 (14.7 to 38.7) | 22.4 (19.6 to 55.3) | 18.9 (9.8 to 47.2) | 55.7 (49.8 to 59.8) | 53.2 (36.0 to 56.4) | 48.2 (36.0 to 56.4) |

### How much had been met by each minute

| Rider | by 1 | by 2 | by 3 | by 5 | by 7 | by 10 | by 15 | by 20 | by 30 | by 45 | by 60 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| idle (never touches) | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| passenger (thumb down, does nothing) | 15 | 19 | 22 | 26 | 29 | 30 | 31 | 33 | 34 | 35 | 35 |
| clumsy | 14 | 18 | 21 | 25 | 29 | 31 | 34 | 35 | 36 | 38 | 39 |
| clumsy, takes courses | 14 | 17 | 21 | 24 | 29 | 34 | 36 | 36 | 38 | 40 | 42 |
| random | 15 | 19 | 22 | 28 | 31 | 37 | 41 | 44 | 47 | 50 | 51 |
| skilled (stays on top) | 16 | 20 | 25 | 29 | 33 | 37 | 42 | 44 | 48 | 49 | 50 |
| skilled, takes courses | 16 | 18 | 24 | 28 | 32 | 38 | 47 | 50 | 55 | 58 | 59 |

| Rider | min 1 to 5 | min 6 to 10 | min 11 to 20 | min 21 to 30 | min 31 to 45 | min 46 to 60 |
|---|---|---|---|---|---|---|
| idle (never touches) | 1 | 0 | 0 | 0 | 0 | 0 |
| passenger (thumb down, does nothing) | 23.5 | 5 | 2 | 1 | 1 | 0 |
| clumsy | 23 | 6 | 3 | 1 | 1.5 | 1 |
| clumsy, takes courses | 21.5 | 10 | 2.5 | 1 | 2 | 0.5 |
| random | 26 | 8 | 6.5 | 3 | 3 | 1.5 |
| skilled (stays on top) | 27 | 6 | 8 | 3 | 1 | 0 |
| skilled, takes courses | 26 | 10.5 | 12.5 | 4 | 2 | 1 |

### What was missed

A cell lists what that rider did not meet in every sitting, with the number of sittings that did meet it.

| Rider | Towns | Regions | Lands | Bosses | Items | Courses |
|---|---|---|---|---|---|---|
| idle (never touches) | First Bead (0/6), The Decree (0/6), Long Bowl (0/6), Stair (0/6), Metronome (0/6), Remembering (0/6), Hush (0/6), Thin Place (0/6), Lull (0/6) | dunes (0/6), peaks (0/6), terraces (0/6), hollows (0/6), reach (0/6) | plain (0/6), descent (0/6), plateau (0/6), rollers (0/6), broken (0/6), gale (0/6), chute (0/6) | THE KNOT (0/6), THE MIRROR (0/6), THE ARK (0/6) | shield (0/6), torch (0/6), sword (0/6), yo (0/6), lowg (0/6) | The First Leap (0/6), The Long Afternoon (0/6), The Pendulum (0/6), The Long Fall (0/6), Heartbeat (0/6), Second Thoughts (0/6), A Held Breath (0/6), A Near Miss (0/6), The Quiet Hour (0/6) |
| passenger (thumb down, does nothing) | Stair (11/12), Metronome (5/12), Remembering (0/12), Hush (0/12), Thin Place (0/12), Lull (0/12) | reach (0/12) | gale (0/12), chute (0/12) | all met in every sitting | sword (0/12), yo (6/12), lowg (0/12) | The First Leap (0/12), The Long Afternoon (0/12), The Pendulum (0/12), The Long Fall (0/12), Heartbeat (0/12), Second Thoughts (0/12), A Held Breath (0/12), A Near Miss (0/12), The Quiet Hour (0/12) |
| clumsy | Metronome (10/12), Remembering (1/12), Hush (0/12), Thin Place (0/12), Lull (0/12) | reach (0/12) | gale (0/12), chute (0/12) | all met in every sitting | sword (0/12), yo (10/12), lowg (1/12) | The First Leap (7/12), The Long Afternoon (2/12), The Pendulum (0/12), The Long Fall (0/12), Heartbeat (0/12), Second Thoughts (0/12), A Held Breath (0/12), A Near Miss (0/12), The Quiet Hour (0/12) |
| clumsy, takes courses | Metronome (6/12), Remembering (0/12), Hush (0/12), Thin Place (0/12), Lull (0/12) | reach (0/12) | gale (0/12), chute (0/12) | all met in every sitting | sword (0/12), yo (3/12), lowg (0/12) | Heartbeat (6/12), Second Thoughts (0/12), A Held Breath (0/12), A Near Miss (0/12), The Quiet Hour (0/12) |
| random | Hush (7/12), Thin Place (2/12), Lull (0/12) | reach (0/12) | gale (0/12), chute (0/12) | all met in every sitting | sword (0/12), lowg (10/12) | A Held Breath (6/12), A Near Miss (2/12), The Quiet Hour (0/12) |
| skilled (stays on top) | all met in every sitting | reach (4/12) | gale (11/12), chute (0/12) | all met in every sitting | sword (9/12) | The First Leap (0/12), The Long Afternoon (0/12), The Pendulum (0/12), The Long Fall (0/12), Heartbeat (0/12), Second Thoughts (0/12), A Held Breath (0/12), A Near Miss (0/12), The Quiet Hour (0/12) |
| skilled, takes courses | all met in every sitting | reach (7/12) | chute (4/12) | THE ARK (7/12) | sword (11/12) | all met in every sitting |

### Speakers

| Rider | Panels shown in the sitting | Musings heard (of 9) | Rumours shown | Rumours shown after the town's gate had already been met | Boss warnings shown as a panel | Minutes held by panels and stalls |
|---|---|---|---|---|---|---|
| idle (never touches) | 1 (1 to 1) | 0 (0 to 0) | 0 (0 to 0) | 0 of 0 | 0 (0 to 0) | 60.0 (60.0 to 60.0) |
| passenger (thumb down, does nothing) | 18 (15 to 20) | 6 (5 to 7) | 3 (1 to 3) | 9 of 29 | 3 (3 to 3) | 9.7 (9.3 to 10.4) |
| clumsy | 15 (11 to 17) | 2 (0 to 3) | 4 (2 to 4) | 12 of 41 | 3 (3 to 3) | 10.3 (9.3 to 11.0) |
| clumsy, takes courses | 14 (11 to 16) | 1 (0 to 2) | 3 (2 to 4) | 10 of 33 | 3 (3 to 3) | 9.9 (9.5 to 11.2) |
| random | 17 (15 to 19) | 0 (0 to 0) | 5 (4 to 6) | 42 of 63 | 3 (3 to 3) | 9.4 (8.9 to 9.9) |
| skilled (stays on top) | 25 (20 to 27) | 6 (1 to 8) | 5 (4 to 5) | 43 of 56 | 3 (3 to 3) | 9.8 (9.1 to 11.0) |
| skilled, takes courses | 21 (17 to 25) | 3 (0 to 7) | 4 (2 to 5) | 38 of 45 | 3 (2 to 3) | 8.7 (7.1 to 10.2) |

A rumour of a town is queued by `rumour()` (line 1093) while its gate is not yet met, and is shown at the next calm moment without a second check. The fifth column counts rumours that reached the screen after the rider had already met that gate: 43 of 56 for the skilled rider. This comes from the harness's copy of the page's queue and was not confirmed on the real page.

### Kinds of ground, skilled riders

| Card | Sittings (of 24) | First met, minute |
|---|---|---|
| flow | 24 | 0.0 (0.0 to 0.0) |
| idle | 24 | 0.0 (0.0 to 0.0) |
| bowl | 24 | 0.1 (0.1 to 0.4) |
| climb | 24 | 0.1 (0.1 to 0.5) |
| whoop | 24 | 0.2 (0.1 to 1.4) |
| kicker | 24 | 0.3 (0.1 to 1.2) |
| guardpost | 24 | 0.6 (0.5 to 0.7) |
| split | 24 | 0.8 (0.2 to 4.8) |
| hole | 24 | 0.8 (0.3 to 47.1) |
| land | 24 | 0.9 (0.3 to 47.2) |
| fork | 24 | 1.0 (0.2 to 1.2) |
| dive | 24 | 1.1 (0.1 to 10.7) |
| nail | 24 | 1.2 (0.3 to 17.9) |
| web | 24 | 1.4 (0.3 to 16.0) |
| runin | 24 | 2.5 (0.5 to 14.7) |
| drop | 24 | 2.5 (0.5 to 16.6) |
| spikes | 24 | 3.8 (0.3 to 24.1) |
| summit | 24 | 3.8 (0.9 to 18.5) |
| thicket | 24 | 9.9 (0.5 to 45.1) |
| loop | 24 | 11.0 (1.6 to 42.6) |
| crawler | 24 | 13.9 (0.5 to 58.4) |
| zig | 11 | 19.8 (5.2 to 46.2) |

## What the sim cannot tell us

- **Whether any of it is fun, tiring, confusing or fair.** The bots do not feel anything.
- **How a person's skill changes inside one sitting.** No bot learns, tires, loses focus or gets bored. Each rides minute 60 exactly as it rode minute 1. The rise in the skilled bot's numbers over the hour can only come from bought levels and from the Director opening up, not from the rider.
- **How long a person would stay.** Every sitting here is 60 minutes because the script says so.
- **What a real beginner does.** The clumsy and random bots are noise with thumbs. A beginner makes mistakes of a different kind (panic, the wrong thumb, not knowing a rule) and stops making some of them within minutes. The clumsy bot's 0 medals in 287 runs says the marks are far from random play, not that a beginner could not get one.
- **Choices.** No bot chooses a town, a purchase or a course. The harness takes every fork or none, and buys everything it can afford. A person who saves for a sword, skips shields, or jumps the guard at a town gate would have different coins, different hits and a different sitting. The guard figures in section 4 in particular rest on bots that do not try to avoid the guard.
- **The skilled bot is not the best possible rider, and not a typical good one.** It reads the track perfectly inside its rules and never tries the top tricks, never explores, and never chases a gate or a medal. Its momentum figures are one scripted style, not a ceiling.
- **Whether hazards at high momentum give a person enough time to react.** The bot reacts in one step.
- **Reading and stall time.** The 4 and 6 seconds are assumptions. They set the share of the hour spent held, and they shift every "minute first reached" figure a little.
- **Sound, music, the look of the screen, eye strain, the words.** None of it exists in the sim.
- **Anything about a real phone:** touch accuracy, frame rate, the zoom, the page's own `P.look`.
- **Rare events.** With 12 sittings per rider, anything that happens less than about once in 12 hours of play may simply not have shown up. "0 falls" means none in 78 hours of these bots, not that a fall cannot happen.
- **The harness is a copy of the page's rules, checked against the real page for 9 minutes only.** The late parts of a sitting (minute 10 onward) were never compared with a real page run.

## Claude's reading

This section is interpretation. It is Claude's, it is not tested, and none of it is a decision.

- **Losing has to be invented; it cannot be found.** Justin's "people are expected to lose a few times or most times" has nothing in the game to attach to yet. Falls do not happen, hits cost a couple of seconds, and nothing is ever taken away. Whatever losing becomes, the measurements suggest it will not grow out of the present setbacks by making them a little harsher: the weaker riders have no momentum to lose and are already hit as often as the skilled one.
- **The game already has a natural end for a master: gold on all nine courses.** The code treats it as "everything is used up" rather than as an ending, and after it the ride goes on with nothing left to open. If the end is to ask for something, this is the one place the present rules already point at. For the skilled bot it arrived at 46 to 59 minutes, in a quarter of its sittings.
- **A sitting has about 10 to 20 minutes of newness in it for most riders, and 25 to 30 for a strong one.** After that the hour repeats. If a sitting is meant to be met many times, a length near where the new things run out may suit the present amount of content better than an hour. That is a guess from counts of first meetings, not from anyone's patience.
- **The gates are not what holds a strong rider back, and they are not what a weak rider is working toward.** The strong rider has earned Lull by minute 6 and waits 20 more minutes for the stops to come round. The weak rider gets four or five towns for nothing. "Later towns open by trick points a minute" is true in the code but may not be what a rider would feel in either case.
- **Momentum is the one thing that truly separates riders, and most of what it opens arrives after minute 20, if at all.** If the momentum ground is meant to be the reward for riding hard, a strong rider who stays out of courses barely sees it in an hour. It may be worth asking whether the gale at ×1.25 and the chute at ×1.5 are set where Justin wants them, or whether momentum should build faster early. This needs his hands on it, not more runs.
- **The coin loop runs on a treadmill.** Levels are bought and wear off, shields are bought and handed to the next gate guard, and no rider ends the hour holding more than a few hundred coins. Whether that is a pleasant rhythm or a chore is exactly the kind of thing the sim cannot say. It is worth watching for when he plays.
- **Three things look like slips rather than choices** and are cheap to check: the rail slip costing as much as a hit (line 1737 falls through to the 50% default at line 1500); rumours of a town shown after its gate has been met (line 1093); and the tests' skilled bot buying levels by a route the phone does not offer (lines 2287 and 2378), which means the test suite's skilled rider is stronger early than any phone player can be.
- **"Easy to start" looks true in these numbers.** A rider who does nothing but rest a thumb is carried to four towns, meets all three bosses and earns 7,400 coins. "Challenging and rewarding to master" has less to stand on so far: the skilled bot's hour differs from the clumsy bot's mainly in the size of the numbers.
