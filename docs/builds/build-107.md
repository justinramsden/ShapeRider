# Shape Rider build 107: the Director follows effort, and the count is the Now

Status: built 12 Dec 2026. **Not yet played by Justin.** Every number below is Claude's first guess, set from scripted riders, not from a person playing. Builds 104, 105 (in part) and 106 are also still unplayed, so four builds of changes are stacked up.

## Why

Justin, after build 105: "the idea is the game gets more and more interesting and difficult the more active the player currently is. It must react quickly to the players current state of effort. It should also direct natural feeling cycles, if things are very tense for too long it should down shift temporarily so the game always seems interesting. Likewise if the player is not doing much for too long it should offer a little more interest and challenge."

On what counts as effort (12 Dec): "more jump tricks is more 'higher level'".

On the count in the corner (12 Dec): "I like 'NOW 4200', that's the idea that you can really have an elevated emotional state even without time. Even though you current state is dependant on what recently happened to you it doesn't mean time exists, this should be a core understanding for this idea."

Up to build 106 the Director knew two things about the rider: whether the screen was being touched (attention) and how well they were surviving (skill and stress). It did not know what they were doing. A rider throwing tricks without pause and a rider rolling with a thumb resting on the glass got the same world.

## 1. Effort

A new reading of the rider, from 0 to 1, taken every step.

- **Trick points lead.** The points scored over about the last three seconds, on a curve: 8 points a second reads 0.17, 22 a second (the scripted skilled rider's usual) reads 0.35, 100 a second (6,000 a minute) reads 1.
- **Two smaller parts keep honest play from reading as nothing.** Being in the air a lot counts up to 0.3. Riding faster than your own usual speed while leaning heavy counts up to 0.4. Speed the slope alone gave you counts for nothing.
- **Pressing buttons counts for nothing by itself.** Measured before building: the clumsy scripted rider presses jump about once a second, more than any other, and scores least. Counting presses would have rewarded mashing.
- **Quick up, slower down.** Effort rises within a second or two of a landed trick. Once the rider stops it takes about six to eight seconds to fall away, because tricks come in bursts and a gap between two tricks is not stopping.
- **A limit that cannot be tuned away.** The Line is laid one to four seconds ahead of the rider (measured), so the ground cannot answer sooner than that.

Effort and the Now are the same thing read at two depths: effort is the last few seconds of trick points, the Now is the last minute.

## 2. What effort changes

Tune switch **Director follows effort**, on by default. Off is build 106.

The pivot is 0.45. Below it the world calms; above it the world lifts.

| | Doing little (effort toward 0) | Doing a lot (effort toward 1) |
|---|---|---|
| Engagement (what the ground is dealt from) | Down by up to half. Slower, plainer ground, fewer set pieces, no boss arrives, no loot box falls due | Full |
| Hazards | Fewer and easier, through engagement | Up to 30% harder and 40% more frequent |
| Gathering (coins, set-piece size) | Leaner | Richer |
| Relax stretches | Last up to half as long again | Run up to 60% faster |
| Build and peak | As before | Builds start further up their ramp; peaks last up to 40% longer |

Courses are untouched: they are dealt by their own code, so medal marks do not move.

A rider who only leans heavy on the downhills reads about 0.4, just under the pivot, so they get very nearly the build 106 world. Heavy play is not treated as idling.

## 3. A long breath after long tension

Tune switch **Eases off after long tension**, on by default.

The Director keeps the ride's intensity averaged over about the last half minute. When that passes 0.75, the next safe moment becomes a long plain relax of 14 to 18 seconds: gathering only, no hazards. Safe means never in the middle of a peak, a takeover or a boss fight. There is never a second one within a minute, and effort cannot shorten it.

Measured: each scripted rider gets one about every six to eight minutes of riding (the skilled one, 5 in 40 minutes), and intensity falls from about 0.98 in the 20 seconds before to about 0.35 during.

## 4. An offer after a long lull

Tune switch **Offers more after a lull**, on by default.

While a rider is touching the screen but effort stays under 0.2, a count runs. It stops during takeovers, bosses, courses and rests, and runs backward when effort returns. At 20 seconds the Director makes an offer:

- the next two pieces dealt lean hard toward a kicker or a whoop (things to leap from);
- for ten seconds the ground is dealt as if the rider were fully engaged;
- gathering is richer for fourteen seconds.

It is an offer and never a threat, and never more than one every 45 seconds. There is no early loot box, because a player could farm that by coasting on purpose.

A rider who is not touching the screen at all still gets the rest stop, as before, and no offers.

## 5. The count is the Now

- The corner reads `NOW 4,200` in place of `4,200/min`. The number is the same: trick points over the last minute.
- The Herald's rumour: "They say it is only there for those with a Now of 1,000 or better."
- A pedlar's locked item: "Reach a Now of 4,000 and I'll have it for you."
- The Wayfarer speaks of it once per save, the first time the Now passes 1,200, waiting for a calm moment like every speaker since build 106: "That count in your corner is your Now. It is high because of what you just did. None of that is behind you. It is in you, or it is nowhere."

**All four wordings are Claude's placeholders.** The last one is the first attempt at putting Justin's core understanding in the Wayfarer's mouth, and it is the line most in need of his own words.

Tune, **The count**: `NOW 4,200` (default), `4,200/"min"` (quotation marks, option A of the design document), or `4,200/min` (build 106). The rumour and the pedlar follow the choice, and the Wayfarer's line is only said under the first.

## Tune, "director readout"

A new line under the chart: effort, engagement, lift (how far above the pivot), tension (the half-minute average), lull (seconds counted), and how many breaths and offers this game has had. Turn it on to see what the Director thinks you are doing while you play.

## What to watch when playing

**Test these first; they are the parts most likely to be wrong.**

1. **Does the world follow you, and at the right speed?** Throw tricks hard for half a minute, then stop and just roll with a thumb down. The ground should go quiet within about ten seconds, and wake up within a few seconds of the next landed trick. If the calming feels late, or the waking feels jumpy, say which.
2. **The pivot.** The scripted skilled rider sits at 0.40 half the time, a little under the pivot, and scores about 4% less over a long ride than in build 106 (2,999 to 2,868 a minute, five seeds). If ordinary good riding feels calmer than before, the pivot is too high.
3. **The town gates were set in build 106 from the same scripted riders** and are still unplayed. Effort changes what ground you get, so it changes your Now a little. Your own usual Now and best are still the numbers needed to set the gates properly.
4. **The Wayfarer's Now line comes early.** The scripted skilled rider passed 1,200 at about 30 seconds into a first game. It waits for calm, but it may still crowd the opening line.
5. **Is the offer noticeable?** A kicker or whoop and richer coins after 20 seconds of rolling. It may be too quiet to register, or it may feel like the game nagging.
6. **Is the long breath welcome or dull?** 14 to 18 seconds with no hazards after a hot half minute.

## Measured on scripted riders

Three seeds, eight minutes each, sampled once a second while riding. Low / middle / high are the 10th, 50th and 90th percentiles.

| Rider | Effort | Engagement | Long breaths | Offers | Falls |
|---|---|---|---|---|---|
| Clumsy | 0.25 / 0.31 / 0.39 | 0.78 / 0.85 / 0.94 | 3 | 0 | 0 |
| Random | 0.13 / 0.35 / 0.80 | 0.67 / 0.90 / 1.00 | 4 | 2 | 0 |
| Skilled | 0.16 / 0.40 / 0.90 | 0.68 / 0.94 / 1.00 | 3 | 0 | 0 |
| Idle | 0 (always at rest) | | 0 | 0 | 0 |

A rider who changes pace (`tests/effort1.js`, five seeds: 90 seconds as the skilled rider, 75 coasting with a thumb down, 45 skilled again):

- effort 0.36 active, 0.05 coasting; engagement 0.87, then 0.67;
- effort under 0.2 after about 9 seconds of coasting (middle seed), and back over 0.3 about 5 seconds after riding again;
- ground laid for the coaster: 1 hazard and 57 plain flow pieces of 125, against 5 hazards and 45 of 148 with the switch off;
- an offer 22 to 53 seconds into the coast in four seeds of five. In the fifth a takeover stopped the count and a long fork had already been laid, so the offer came at 79 seconds.

The clumsy and random riders use true chance on rails, so their scores differ from run to run by more than this build changes them. Only the skilled rider's score comparison (item 2 above) is like for like.

## Tests run

The whole README quick list, run from a scratch folder on the finished code. All pass.

- `build1`: `build 107 | README 107 | errors []`.
- `effort1` (new): `all passed`, five runs in a row.
- `test5` idle, clumsy, random, skilled: `falls 0` on all three seeds, each run twice.
- `bench`: `all cards pass`.
- `pick1`: `all passed`, twice. Two of its checks were changed for this build: the rumour now names "a Now of 1,000", and a rider rolling for a minute with a thumb down may now hold up to 500 (it was 200), because that rider is now offered kickers and scores a little from them.
- `soon1`, `fork2`, `wear1`: `all passed`. `rest1 300`: falls 0. `wall1`: stuck 0. `course1`: each course's ground the same every time. `swing1`: falls 0. `town1`: 36 ok, 0 bad. `after1`: 0 hazards inside 7 seconds. `nail1`, `boss5`, `variety`: ran clean.
- `coins1`: income about as before (skilled 184 a minute against 181, random 95 against 99, clumsy 61 against 67).
- Page checks: `playField` `all passed` at 60 frames a second; `playKeep` `all passed`; `playTalk` `all passed`; `playX` `errors []`; `playG sword` `errors []`; `playTown` `errors []`, course done; `playTowns` `errors []` in all nine; `playOrder 9 2 low` `errors []`, both games met the three free towns and then Stair, forks 9 to 22 seconds after each town, no owed course dropped.
- A page load by hand: the corner reads `NOW 0 ▸ 1,000 best 0`; the three switches and the count choice set and reset correctly; no errors.

**One thing moved that was not meant to: `marks`.** The scripted rider's course scores changed by a few percent in both directions, and the marks it suggests moved one step of 500 on four courses (Second Thoughts, A Near Miss, Heartbeat and The Quiet Hour). The course ground did not change (`course1` confirms it). The marks rider rides the open Line to reach each course, the open Line is now different, and so it arrives at a different speed. Two runs of the same build agree exactly, so this is the arrival and not chance. No mark was changed in this build.

## Not played, and guessed

- Everything in this build. The effort curve, the pivot, every percentage in the table of section 2, the 0.75 tension limit, the 20-second lull and what the offer contains are Claude's numbers from scripted riders.
- Whether a person's effort looks anything like a scripted rider's. A real player's trick points per second have not been measured.
- All the new words.

## Known limits

- Effort does not yet reach the field or the music. The design document says one signal should drive everything that can be called "how much is happening"; this build connects it to the ground only.
- An offer or a long breath waits for the next piece to be dealt, so a long piece already laid (a fork, a takeover) can hold it back by ten seconds or more.
- Courses still count seconds on a real clock. That is the next build.

## Next (Claude's recommendation, in order)

1. The weight clock: one clock on the hero's weight, stopped in the air and quicker while heavy, with courses, recharges and wear on it, behind a Tune switch.
2. The story program: a "more" button, and all words gathered in one block for Justin to rewrite.
3. A first music sketch in the new style.
