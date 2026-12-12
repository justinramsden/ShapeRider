# Shape Rider build 106: towns open by how you ride, and speakers wait for calm

Status: built 12 Dec 2026. **Not yet played by Justin.** Every number below is Claude's first guess, set from scripted riders, not from a person playing.

## Why

Justin, after build 105: "Currently the Heralds and Wayfarer's show up way too often, can we figure out a way to make them usually appear during less active times?" And: "I want to go ahead with changing current average score to being the gate keeper of later towns/courses. Think about how best to for this system to work. And build it if you come up with something that makes sense for this game."

His idea behind it (11 Dec): "the world responds to your conscious state. When you are calm the world is calm, when you are going fast and pulling off non stop tricks the world gets more exciting and opens up new possibilities."

He also asked where the Director stands. That is answered at the end of this note; nothing in the Director changed in this build.

## 1. Towns open by how you ride

Tune switch **Towns open by score**, on by default. Off is build 105: coin prices.

- Each of the six later towns has a gate, in trick points a minute. The three free towns (First Bead, The Decree, Long Bowl) have none.

  | Town | Gate (points a minute) | Was (coins held) |
  |---|---|---|
  | Stair | 1,000 | 300 |
  | Metronome | 2,000 | 450 |
  | The Remembering | 3,000 | 600 |
  | Hush | 4,500 | 800 |
  | Thin Place | 6,000 | 1,000 |
  | Lull | 8,000 | 1,300 |

- What counts is **the best rate you held since the last stop**, the same "/min" figure shown in the corner. Not the rate at the moment the stop begins: stops begin in calm stretches, where the rate has already sagged. Measured at that moment it swung from 35 to 11,000 for one scripted rider, which would have made the towns feel random.
- Points scored before the last stop do not count toward the next one, so a single burst cannot open two stops.
- Nothing is kept. Ride gently for a stretch and the later towns are not there at the next stop. Ride hard and they are. This is the "world responds to your state" idea applied to towns.
- The first time in a game that a later town opens, a banner says so: "STAIR OPENS".
- The corner now shows the next gate beside your rate, in that town's colour: `224/min ▸ 1,000`. Tune switch **Show next town's gate** hides it.
- The Herald's rumour now reads "...only there for those riding at 1,000 a minute or better." It comes when you have reached half the gate.
- Coins are for shops only.
- Build 104's rule still holds: a town whose course you have never ridden comes first, lowest gate first.
- The rate is now counted inside the simulation (it was counted by the page), and its clock stops while the game is paused or at rest, so a rest does not cost you your rate.

### How the gates were chosen

Scripted riders, five games of ten minutes each, stops called as the page calls them. Best rate held between two stops:

| Rider | Lowest | Middle | Highest |
|---|---|---|---|
| Idle (never touches) | 36 | | 757 |
| Clumsy | 200 | | 1,523 (now and then 5,000 or more, from boss points) |
| Random | 1,054 | about 2,000 | 7,031 |
| Skilled | 1,703 | about 4,800 | 13,361 |

So a rider who only coasts stays in the free towns, a clumsy one reaches Stair on a good stretch, a random one usually reaches Metronome, and a skilled one usually reaches Hush and sometimes Lull. **Scripted riders are not people.** The corner's "/min" and "best" on Justin's own phone are the real calibration: if he tells Claude what they usually read, the gates can be set from that.

### What this changes that may surprise

- Which town you meet now follows the last stretch of riding, so the order of towns is less predictable than in build 104.
- Boss points count toward the rate. A boss fight just before a stop can open a town well above your usual level.
- Points scored inside a course count too.
- Shop items that need "a best of 4,000 a minute" are unchanged. They use the best rate on the save, not the rate since the last stop.
- The "Part D" question from build 104 (what to do with coins late in the game, once every town is bought) mostly goes away: coins no longer buy towns.

## 2. Speakers wait for calm

Tune switch **Speakers wait for calm**, on by default. Off is build 105.

Before, in every game: the opening, a Wayfarer tale at each new town, a Herald panel before every boss (repeats included), a rumour for each town, and a Wayfarer musing at 2.5 minutes and then every 6 to 8 minutes. All of it started again each time the page was loaded.

Now:

- **A line is heard once per save**, not once per game: the opening, each town's tale, each rumour, and the first warning of each boss. Menu, Reset progress brings them all back.
- **A boss you have been warned of before gets a banner** ("THE KNOT AHEAD"), not a panel.
- **Lines wait for you to stop doing things.** A tale or rumour waits for a calm stretch in which you have done nothing for 2.5 seconds: no leap, shape, power or air. Holding heavy does not count as doing. If it has waited 40 seconds it settles for a calm stretch alone, as before.
- **A boss's first warning** says how the boss is beaten, and the boss comes 30 seconds later whether you read it or not. So it asks for only 1.5 quiet seconds and settles after 6.
- **The Wayfarer's musings never interrupt.** They come only if you have rested, or have coasted for 6 seconds in a quiet stretch, and never within a minute of another panel. They carry on across games from where the save left off and come round again once all are heard.
- A waiting rumour or musing never holds up a shop.

Expect far fewer panels. An active rider may go a whole game with none after the first few games.

## What to watch when playing

1. **The gates.** Do Stair and Metronome open about when they should? Is Lull reachable at all? Tell Claude your usual "/min" and "best".
2. **Does losing a town feel fair?** After a gentle stretch the later towns are gone until you ride hard again. If that feels like a punishment, the alternative is to keep a town open for the rest of the game once opened.
3. **The gate marker in the corner.** Useful, or clutter? There is a switch.
4. **Speakers.** Too quiet now? Does a boss's first warning still reach you in time? Is the banner for a repeat boss enough?
5. From build 104, still unplayed: the order of the first towns, and how soon the course fork follows a town.

## Tests

- `tests/pick1.js` extended: the six gates, a stop using the rate up, the banner, the rumour, coins not opening towns, and the old coin rules with the switch off. All passed.
- `tests/playTalk.js`, new, from the real page: the opening once per save; a boss's first warning as a panel, a repeat as a banner; a rumour and a musing held back from a busy rider and given to a coasting one; the switch off. All passed.
- `tests/playOrder.js 9 2 low` (real page, two 9-minute games, a rider who holds heavy and hops now and then): both games met First Bead, The Decree, Long Bowl, then Stair, opened by score at the fourth stop. Forks 8 to 31 seconds after the town (median 10). No errors.
- The whole README quick list, run from a scratch folder: every rider `falls 0` on every seed, twice; bench `all cards pass`; playX, playG, playTown, playTowns `errors []`; playKeep, playField, playTalk, pick1, soon1, fork2, wear1 `all passed`; town1 36 ok, 0 bad; medal marks identical to build 105.
- Side effect seen in `tests/coins1.js`: scripted riders now meet different towns, and coin income moved with that (random 89 to 99 a minute, clumsy 57 to 67, skilled unchanged).

## Not yet played

All of it.

## Where the Director stands (Justin asked)

The Director is the part of the simulation that decides what ground and hazards come next. Today it runs on three numbers and a clock:

- **Skill**, slow. It rises when hazards are cleared and settles where about four in five succeed.
- **Attention**, fast. 1 if the screen was touched in the last 2 seconds, fading to 0 by 5 seconds. Any touch counts. It does not know a held thumb from a run of tricks.
- **Stress**, which rises with hazards and failures and drains in about 9 seconds.
- **A cycle on timers**: relax 7 to 11 seconds, build 10 to 15, peak 2.5 to 4 (one kind: threat, speed, air or rhythm), fade 2 to 3, and round again. A failure drops it straight to relax. High stress ends a build early; relax waits for stress to fall.
- Difficulty is skill times attention. After 3 seconds with no touch the game rests.
- There is also an intensity readout (0 to 1) shown in Tune. Nothing is driven from it except the speakers.

Against what Justin asked for:

| He wants | Today |
|---|---|
| More interesting and harder the more active the player is right now | No. Difficulty follows skill and whether the screen is touched, not how much is being done. |
| Reacts quickly to the current effort | Only to touch or no touch, and to failures. |
| Downshifts if tense for too long | Partly. Peaks are short and stress ends a build early, but the cycle lengths are fixed and nothing remembers several hard cycles in a row. |
| Offers a little more if the player is doing little for too long | No. Doing little while still touching is treated as fully active. Not touching at all leads only to rest. |

### Proposed next build (not built)

1. **Effort**, a fast number built from the last few seconds: points scored, leaps and shapes a second, time in the air, speed above the usual. Build 106's rate counter and "last time the rider did something" are the first pieces of it.
2. Effort scales difficulty, richness and the length of the cycle: a rider at full effort gets shorter rests and fuller builds within a few seconds; one coasting gets long gentle ground.
3. **Tension memory.** Time spent tense adds up across cycles. Past a limit, the next relax is longer and plainer, then the count starts again.
4. **Lull memory.** Time spent doing little adds up too. Past a limit, the Director offers one inviting thing: a coin line, a set piece, an easy fork. An offer, never a threat.
5. Each behind a Tune switch. This changes the ride, so every scripted rider and the medal marks must be re-run.
