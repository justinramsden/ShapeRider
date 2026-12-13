# Shape Rider build 109: cheaper shields, slow rings, a fork that came too soon

Status: built 13 Dec 2026. **Not yet played by Justin.** The ring numbers are Claude's first attempt; the shield prices are Justin's.

## Why

Justin, after playing build 108: "The second shield is too expensive, I've almost never been able to afford it. I think we could lower the price of both, let's try 200 for the first and 500 for the second. Also the circular background is causing eye/head fatigue, it seems to closing in too fast for comfort, I like the general look of it though. See what you can do to maybe slow its movement down, or make it move less often, maybe very slow most of the time and faster when the other background is less active. The problem seems to be when both background elements are changing a lot at the same time."

## 1. Shields

The first shield costs 200 coins (was 300) and the second 500 (was 900). The Pedlar's quarter off after a guard still applies on top. Tune, "Cheaper shields (200, 500)", off is the old prices.

## 2. The rings

What was happening. The rings around the rider ran on the same clock as the rest of the field, and on every press of heavy and every jump they did three things at once: fell in faster, squeezed closer together, and stretched sideways. Those are the same moments the tall lines bend toward the rider or let go. That is "both changing a lot at the same time".

What changed (drawn only; the simulation does not see it):

- **Their own clock.** The rings now run on a very slow weight, the average over about four seconds, where the rest of the field uses about a second and a half. Heavier is still faster ("weight is the only clock"), but it arrives slowly.
- **Slow while the lines are busy.** The tall lines count as busy when they are crossing the screen quickly, when your weight is still changing them, or when the colour is still coming up or going. While they are busy the rings fall in at under a fifth of the old rate.
- **Quicker when the lines are quiet.** When the lines have been quiet for a couple of seconds the rings climb to three fifths of the old rate, and drop back within half a second when the lines get busy again. They never reach the old rate.
- **Spacing and shape hold nearly still.** The gap between rings barely answers weight now, and the rings stay round in the air (the stretch was 25%, now 5%).

The look is unchanged: same rings, same colours, same spacing at normal weight.

Measured in the real page, same ride, the ring four gaps out from the rider, in screen heights a second:

| | average | 95th percentile | fastest |
|---|---|---|---|
| Build 108 | 0.139 | 0.253 | 0.385 |
| Build 109 | 0.030 | 0.050 | 0.060 |

That is about 4.6 times slower on average and 6 times lower at the peaks.

Tune, "Rings": "Slow, quicker when the lines are quiet" (this build), "Build 108", "Still" (the rings drawn but not moving, to compare).

## 3. A fork that came too soon after a stop (found by a test, not asked for)

The rule since build 104 is that a course fork never comes within eight seconds of a shop closing. The code only applied it when the town you were leaving put a course of its own in line. After the Pedlar's stop, or a town whose course you already hold at gold, a course still owed from an earlier town could fork about two seconds after the shop closed. `tests/soon1.js` caught it in about one run in ten (on build 108's untouched code too: 3 runs in 40), which is how it was found. The eight seconds now follow every stop. This can only delay a fork, never bring one forward.

The same test had a second, unrelated fault: once in about fifteen runs its 40 second limit read 39.99999999996, because its times are sums of 1/120 second steps. The limit now allows a millionth of a second.

## What to watch when playing

1. **Is the fatigue gone?** If it is better but not gone, try Tune, "Rings", "Still". If "Still" is comfortable, the remaining problem is ring speed and I can go slower. If "Still" is also tiring, the problem is something else in the field (the rings following the rider up and down the screen, or the tall lines themselves).
2. **Do you ever see the rings quicken?** In a 90 second scripted ride with heavy held half the time, the lines counted as quiet only about 2% of the time. During active riding the rings will look simply slow. They quicken in slow moments such as a stall (measured: the quiet measure rose to about a third within eight seconds of a Pedlar stall opening). If you wanted them to quicken more often than that, say so and I will widen what counts as quiet.
3. **Shields.** Whether two shields at 700 coins in total makes hits too cheap. "Collisions should feel like a real setback" is your rule, and this moves against it a little.

## Tests run

The whole README quick list, from a scratch folder.

- `build1`: `build 109 | README 109 | errors []`.
- `test5` idle, clumsy, random, skilled: `falls 0` on all three seeds each, twice.
- `bench`: `all cards pass`.
- `effort1`, `pick1`, `fork2`, `wear1`: all passed.
- `soon1`: all passed, and 40 runs out of 40 after the fix in section 3. Before it: the first full run of this build failed it once on the rounding fault, and it failed on the early fork in 5 runs of 38 here and 3 of 56 on build 108's code.
- `rest1 300` falls 0; `wall1` stuck 0; `course1` the same ground every time; `swing1` falls 0; `town1` 36 ok, 0 bad; `after1` 0 inside 7 s; `nail1`, `boss5`, `variety`, `coins1` clean.
- `marks`: five courses match their marks; one suggested a step up and three a step or two down, as in builds 107 and 108. No mark changed.
- Page checks: `playField` all passed; `playKeep` all passed; `playTalk` all passed; `playX` `errors []`; `playG sword` `errors []`; `playTown` `errors []`; `playTowns` `errors []` for all nine towns; `playOrder 9 2 low` `errors []`, first fork 8.1 to 21.6 s after a town, 0 owed courses dropped.

The whole list was run twice: once before the fork fix (everything passed except `soon1`) and once after, on the final code.

By hand in the real page: the first shield offers at 200, the second at 500, coins go 5,000 to 4,800 to 4,300, a third is not offered; with the switch off the prices are 300 and 900. "Reset to defaults" puts both new Tune entries back. `errors []`.

## Not yet played

Everything in this build. Still not played from earlier builds: see build 108's note.

## Next

Unchanged: the weight clock, then the story program, then a first music sketch.
