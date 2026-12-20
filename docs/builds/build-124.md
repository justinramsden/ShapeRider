# Shape Rider build 124: the Seven, the boss that replaces the Ark

Status: built 20 Dec 2026. **Not yet played by Justin.** Every number in it is Claude's guess.

## Why

Justin, 20 Dec 2026: "The Ark is very difficult, and I don't like it very much, this is the first one to replace." He was shown a draft made from his words of 18 Dec (`docs/game-design.md` 18.4) with five choices and Claude's pick for each, and said: "Build it with your picks."

His words it is built from: "The enemies gunner is so blow away by skill that he misses." "Maybe jump on an enemy then an object and it fly's towards boss". "I'd like the bottom of the boss to look like a near perfect jump ramp when it dies, maybe shaped like the number 7, when it takes damage it could rotate and fall over creating a great ramp... knock him down". "5 without and 3 with is the basic idea." The missile: "follows a drawn trajectory dotted line and always hits the hero and draws a relatively small mushroom cloud and slows the player to minimum".

## What it is

"The Seven" is a working name; the name is his to give. It comes third in the round of bosses (Knot, Mirror, Seven).

- **The figure.** A tall ink 7 walks the Line ahead, keeping its distance. A gunner sits at the end of its top bar. Only the gun, the shot, the missile and the runner's spike are red.
- **The gunner.** A dotted line from the gun follows the rider, and a red ring fills before each shot. A shot lands unless the rider has traced a stroke in the air since the last one. One new stroke is enough; the same stroke again counts 0.6, then 0.35, then 0.2, so repeating needs two or three. The aim line visibly swings above the rider once he is safe.
- **The runner.** After each shot it sends a small runner down the Line. Come down on it from above, as on a crawler, and it drops a gold bead on the Line where the bounce comes down. Ride into the runner and it hurts as a crawler does.
- **The bead.** Touch it and it flies at the Seven and knocks it down.
- **The ramp.** Knocked down, the 7 turns about its foot and lies along the Line: the long stroke is the incline. Riding onto it throws the rider high. Then it stands again further on, and its shots come a little quicker.
- **The end.** Five knockdowns, three if the rider carries the sword when it arrives. The fight does not wear the sword (a runner that hits you breaks it, as a crawler does). The last ramp throws higher.
- **The missile.** Left standing 90 seconds in all, it draws a dotted path and sends a missile down it. It always lands: a small cloud, minimum speed, momentum back to ×1. Then it walks on, and the round of bosses continues.
- **Its timing follows the rider.** Shots come every 5.2 seconds, quicker with each knockdown and with momentum (never under 3). It stands further off the faster the rider goes. Nothing in it is decided by chance.

## The five choices, as picked

1. The bead always strikes once touched. The harder version (only when the 7 rocks toward you) is not built.
2. A runner you ride into hurts, as crawlers do.
3. The Ark is out of the round but kept behind Tune, `The Ark (older boss)`, off, for one build.
4. No finisher yet. It belongs with the sword build.
5. The Seven has the missile.

## Flagged: try these first

- **Whether it can be read without being told.** The Herald tells of it at a stop, in words that explain the fight. That line is placeholder and is the kind of instruction text the rules avoid.
- **The stomp at your speed.** The script comes down on the runner about half the times it tries.
- **The bead is close to automatic.** It is placed where the bounce lands. Floating a long way past it is the only way to miss.
- **Landing after the ramp.** The scripted rider often landed roughly after being thrown; it does not steer its landings, so this may be the script.
- **Length.** The script beat it in about 80 seconds in two fights of four and ran out of time in the others.

## Words added

All placeholder, in `docs/words-book.md`: the name `THE SEVEN`; the Herald's two lines; the messages `SHOT`, `KNOCKED DOWN`, `THE SEVEN FALLS`, `THE SEVEN STAYS DOWN`, `MISSILE`, `THE SEVEN WALKS ON`; the Tune label `The Ark (older boss)`.

## Tests

The README quick-check list, run on the finished file from a scratch folder, 20 Dec 2026: every check passed (`falls 0` for every rider on both passes and with the build 122 switches on, `all cards pass`, `errors []`). New: `seven1.js` (a rider who traces nothing is shot 14 to 18 times and then takes the missile; one who traces a new stroke in every jump is never shot in 59 shots; every stomp leaves a bead, every bead a knockdown, every knockdown a throw from the ramp; five knockdowns without the sword, three with; the script beats it in two fights of four). `boss5.js` covers it: no hazard, chest or town wall is dealt during the fight. Pictures were taken on the page in a headless browser (standing, down, missile). Nothing was run on a phone.

## Not yet played

All of it.
