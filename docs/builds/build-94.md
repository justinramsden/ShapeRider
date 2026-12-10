# Shape Rider build 94: priced towns and the town rhythm

Status: built, published and merged to `main` on 10 Dec 2026. **Not yet played by Justin.** This builds the town plan that `build-93.md` listed as "not built"; that section there is now out of date and this file replaces it.

## The rules now in the game

**Prices.** A town has a price: the coins you must be holding for it to appear. It applies every time, not only the first. A town whose course is beaten (gold) no longer appears at all.

| Town | Price | Its course |
| --- | --- | --- |
| First Bead | free | The First Leap |
| The Decree | free | The Long Afternoon |
| Long Bowl | free | The Pendulum |
| Stair | 300 | The Long Fall |
| Metronome | 450 | Heartbeat |
| The Remembering | 600 | Second Thoughts |
| Hush | 900 | A Held Breath |
| Thin Place | 1,200 | A Near Miss |
| Lull | 1,500 | The Quiet Hour |

The prices are Claude's first guess from measured coin income (about 60 to 200 coins a minute for scripted riders who do not aim for coins). They are not tested with a person.

**Which town comes**, each time one is due on the normal shop timing (unchanged: 100 seconds after the last shop closed, and something on the stall is affordable):

1. An open town is one you can afford right now whose course is not beaten. The Top is the dearest open town (of equal prices, the earliest in the list above).
2. The rhythm is Top, 1 other, Top, 2 others, Top, 3 others, and from then on Top and 3 others.
3. An "other" is the open town visited longest ago. Never visited counts as longest ago; of equals, the dearer.
4. Never the same town twice running.
5. An "other" slot with no town that was not one of the last two stops becomes a plain shop: wall, guard and clerk, no name, no course.
6. If the Top changes (a dearer town is now affordable, or the Top was beaten), the new Top comes next and the rhythm starts over.
7. With no open town, every stop is a plain shop.

Examples from `tests/pick1.js` ("-" is a plain shop):

- New rider, three free towns: First Bead, Decree, First Bead, Long Bowl, Decree, First Bead, Long Bowl, Decree, -, First Bead.
- Holding 700 (six open): Remembering, Metronome, Remembering, Stair, First Bead, Remembering, Decree, Long Bowl, Metronome, Remembering.
- Only two open: First Bead, Long Bowl, First Bead, -, Long Bowl, First Bead, -, Long Bowl, -, First Bead.

**The messenger.** The Herald passes on a rumour of the cheapest town you cannot yet afford, once you hold half its price (or after a minute if no town is open to you). Once per town per game. Example: "Rider! I have heard of a town called Stair. They say it only shows itself to those carrying 300 coins or more."

**Courses.** A course is now reached only through its town: leaving a town makes its course the next one offered. No course comes round on its own clock any more. This is Claude's change, made so that the town rhythm alone decides which courses you meet and how often.

**Wear.** Bought levels of FLOW, MEGA and RUSH now wear out inside a course, like any riding (Justin).

**Guards.** The guard goes only by how many towns you have passed (first wall only, second unarmed, third on armed). Long Bowl no longer forces an armed guard.

## Things to watch when playing

- Holding coins to keep a dear town open means not spending them on upgrades, which now wear inside courses as well. That tension is the design; whether it feels good or stingy is for Justin to judge.
- With only two open towns, the same two courses still alternate, with plain shops between them.
- A rider with no open town gets plain shops and no courses until they hold enough for the next price.
- The rumour can arrive late (it waits for a calm stretch like any speaker), and it is still told if you passed the price in the meantime.
- Tune, "Next town" still forces any town, ignoring prices.

## Tests

- New `tests/pick1.js`: the picking rule for set coins and beaten courses, and the rumour.
- `tests/wear1.js` updated: a course wears levels.
- All of the README quick-check list passed. A browser check confirmed a new rider gets First Bead, is offered The First Leap after it, has the Stair rumour queued at 200 coins, and gets The Remembering as the next town when holding 700.
