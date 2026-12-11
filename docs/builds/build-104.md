# Shape Rider build 104: towns in price order, courses that wait, and a fork soon after the town

Status: built 11 Dec 2026 from Justin's brief "towns in price order". **None of this has been played.**

## Check these first (Justin)

1. **A new save** (Tune, Reset progress) should meet First Bead, then the Decree, then Long Bowl, each followed by its own course fork. In the scripted games below that is what happened in all six.
2. **The fork after a town**: is about 12 seconds from closing the shop to the foot of the climb quick enough to feel tied to the town, and not too sudden to choose the low road? It is never sooner than about 10 seconds.
3. **Three things I expect you may not like**, all following the brief as written. They are listed under "Flagged" below: the wrong course after a town when you skip forks, how often a skipped fork returns, and how long the third town takes to arrive.

## What the brief found, re-checked in the code and on the real page

Measured on a copy of build 103 with `tests/playOrder.js`: three 9-minute games on a fresh save, a scripted thumb, once taking every low road and once never.

| Cause in the brief | Found |
|---|---|
| The dearest town jumps the queue | Confirmed. After First Bead the low-road games went to Metronome or the Remembering, then Hush or Thin Place. The Decree and Long Bowl never came in any of the six games. |
| A missed course is overwritten | Confirmed. One owed course was replaced by the next town's in the low-road games, seven in the stay-on-top games. |
| The fork is slow to come | Confirmed, with two corrections. The first fork was dealt 0 to 82 seconds after leaving (median 15 and 34 in the two sets). A fork not taken was due again after 50 seconds, not 100; it then had to win the draw, and came 54 to 115 seconds later (median 76 in the stay-on-top games). And it could be too fast: a course already due was dealt the moment the shop closed, so the climb was reached as soon as 2.8 seconds after leaving. |
| A beaten course removes its town | By design. Not changed. |

## What changed

Three Tune switches, all on by default. Off gives build 103's behaviour for that part.

**Towns in price order.** While an open town is new (its course has never been ridden, on this save or in this game), the next stop is a new town: the cheapest first. With no new town to give, the build 94 rhythm runs exactly as before. "Next town" in Tune still overrides everything.

**Courses wait in line.** Owed courses are kept in a line, oldest first, no course twice. Leaving a town adds its course to the end. The next course fork leads to the front of the line. Taking the low road takes that course out; staying on top leaves it at the front. A course won at gold leaves the line. The after-shop line ("Keeps: ...") shows whenever that town's course is in the line.

**Quick course fork.** A town's course is due 8 seconds after the shop closes, and the dealer then deals the fork as its next card as soon as that is safe. It still waits for a landing, a rest, a chest, a drop, a boss, a zone or an ultimate coming down, and it never follows straight after another fork, a split or a curve. Build 80's climb before the fork is kept. A fork not taken is due again after 40 seconds.

## Where I had to choose (Claude's judgement, not in the brief)

- **Ties between new towns.** The brief says cheapest first, ties by list order, never the same town twice running. Read literally, a player who never rides a course would get First Bead, the Decree, First Bead, the Decree and never see Long Bowl. So among new towns the one passed least often this game comes first, then the cheapest, then list order. A player who rides nothing gets every town they can afford in price order, then round again.
- **The next course in line after one is ridden** is due 40 seconds after the first ends (measured 45). The brief did not say. Without it the second course waited for the next town. This is under "Quick course fork".
- **Only owed courses are hurried.** The scripted tests that run without towns still get a course on the old clock and by the old draw, so their results are comparable with earlier builds.
- **Never sooner than 8 seconds.** See the third row of the table above.
- `tests/coins1.js` now brings courses round only through towns, as the page has since build 94. Its numbers are not comparable with build 93's.

## Measured

Real page, fresh save, three 9-minute games each (`tests/playOrder.js`). Times in game seconds.

| | Build 103 | Build 104 |
|---|---|---|
| Stops, low-road rider | First Bead, then Metronome or Remembering, then Hush or Thin Place | First Bead, the Decree, Long Bowl in all three games |
| Stops, rider who stays on top | First Bead, Stair, then Remembering or Hush | First Bead, the Decree, Long Bowl, then Stair |
| Fork dealt after leaving (both riders) | 0 to 82 s, median 15 and 34 | 8 to 22 s, median 9.5 and 9.7 |
| Foot of the climb after leaving | 2.8 to 85 s, median 18 and 36 | 10 to 24 s, median 12 |
| Skipped fork offered again | 54 to 115 s, median 76 | 40 to 78 s, median 44 |
| Owed courses replaced by a later town's | 1 and 7 | 0 and 0 |

Scripted riders in the sim alone, 60 towns each (`tests/soon1.js`): the foot of the climb is reached a median 14 to 18 seconds after leaving, 9 in 10 within 33, soonest 10.8 (two runs; it varies a little, rail balance being true chance). With the switch off: median 20 to 39, 9 in 10 within 73, soonest 3.7. When the fork is late it is waiting for a chest, a drop, a landing, a boss, or ground already laid ahead.

## Flagged

- **Skip a fork and the next town's fork is the old course.** In the stay-on-top games, the fork after the Decree led to The First Leap, and so did every fork after Long Bowl and Stair: the line was First Leap, Long Afternoon, Pendulum, Long Fall, and only the front is ever offered. The after-shop line says "Keeps: The Long Afternoon" and then the climb names The First Leap. This is "oldest first" as the brief asks, but it works against the fork feeling tied to its town. If it reads wrong, the alternative is newest first: the town you just left always leads, and older ones follow. Say which.
- **A skipped fork comes back every 44 seconds or so**, each time with its climb. A player who never goes under met 19 repeat forks in three games, against 9 before.
- **The third town still takes 5.5 to 8.5 minutes to arrive.** Stops were at about 40 seconds, 2.5 to 4.5 minutes and 5.5 to 8.5 minutes, much as in build 103. The shop will not open until 100 seconds after the last one closed, then waits for calm ground, and nothing is sold during a course or with a course fork ahead. If "within the first few minutes" should hold for all three towns, the shop timer is what to shorten. Not touched here.
- **Riders who take every low road earn fewer coins**, because more of the game is spent inside courses: skilled 198 to 181 a minute, clumsy 71 to 61 (scripted, courses only through towns). Courses a game went from 3.2 to 3.6 and 2.2 to 3.6. This bears on the open question below.
- The scripted thumb earns 120 to 170 coins a minute, so it could afford Stair by the second stop. A new player will be poorer, and for them the old rule already kept to the free towns. The change matters most for anyone who earns well early.

## Open question (not built): the player with nothing to meet

Once all three free courses are beaten at gold and the player holds fewer than 300 coins, every stop is a plain shop. A beaten course removes its town; that rule stays. What should that player meet?

1. Plain shops stop selling once you are within 100 coins of the next town's price, so the coins are not spent just short of Stair.
2. The Herald's rumour of the next town comes sooner.
3. Nothing changes: that state is the late game.

## Tests

Run from a scratch folder (the `play*.js` checks write pictures where they run). Results are in the commit message.

- `tests/pick1.js` extended: nothing ridden gives First Bead, the Decree, Long Bowl whatever is held (0, 50, 299, 700, 2000 coins); all nine in price order at 2000; Stair fourth once 300 is held; every course ridden gives the build 94 rhythm unchanged; two towns passed before a fork leaves both courses owed, oldest first; the low road takes the front one out and the next fork leads to the second; the high road leaves the line unchanged; gold leaves the line; each switch off gives the old behaviour.
- `tests/soon1.js` new, in the quick-check list: how soon the fork comes, and no falls.
- `tests/playOrder.js` new, not in the quick-check list (it takes as long as the games it plays): the real-page timeline above.

## Not yet played

All of it. The 8 and 40 second figures, the tie rule and the 40 seconds between courses in line are Claude's first guesses.
