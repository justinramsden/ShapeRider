# Shape Rider build 101: town names on screen, course best, and a keeper per town

Status: built 11 Dec 2026. **Not yet played by Justin.**

## What was already there (checked before building)

- **A town's name** showed nowhere a player could see it. It appeared only in Tune ("Next town") and in the Herald's rumour of a town you can't yet afford. The town wall shows only the town's colour on its top beam.
- **A course's best and medals outside the course** already showed on the climb to a course fork (build 80): the course title, what it holds, three medal dots and "best N". It is kept as it was. The new after-shop line hands over to it instead of repeating it.
- **Granny Loop** was one drawing (a bun, spectacles, a shawl, a pole of wares) with lines in `NPC`, `SHOPHI`, `SHOPFEAR`, `SHOPBUY`, the replies in `shopTap`, per-town greetings (`hi` in each town's entry), and one Wayfarer story line.
- **The Herald** was already blue. Build 38's red was fixed in an earlier build, so nothing needed changing.
- **One red label for a friendly character, now fixed:** when you had killed a guard, "FEAR" was written in red above the shopkeeper. It is ink now. The panel's "· FEAR" after the keeper's name was already ink.

## Part 1: the town's name, its course, and your best

Named towns only. A plain shop shows none of this, so a missing name tells you it is not a town.

1. **Approaching the wall:** the town name, large, in its colour (outlined in paper colour so it reads on any ground), in the lower middle of the screen. It appears as the wall comes into view and fades as the shop opens. It is never drawn on the wall itself.
2. **In the shop:** a strip across the top of the panel. On the left, the town name in its colour. On the right, "Below: The First Leap · unridden", or a medal disc then "best 8,500 · gold 10,000".
3. **After "ride on":** "Below: <course> · <status>" in the lower middle. It ends when the course's own title appears on the climb to the fork (the build 80 display), so the two never show together.

Status: "unridden" if you have never ridden it. If you have, a disc for your best medal (none below bronze), then the best and the gold mark. A course ridden for 0 points now counts as ridden, so it says "best 0", not "unridden".

Both on-screen labels wait while any panel (shop, story, Herald) is open, because the panel covers the lower middle.

Tune switches, all on by default: **Town name at wall**, **Town header in shop**, **Course line after shop**.

## Part 2: a keeper per town

Granny Loop is retired. Every keeper is the same body on one wheel (circles and lines). Each has one thing on the head and one thing carried, and the carried thing is in the town's colour. Tapping a stall item still makes the keeper hold it up.

| Town | Keeper | On the head | Carried (town colour) |
| --- | --- | --- | --- |
| First Bead | The Threader | a thread tied in the hair | a string of beads over one shoulder |
| The Decree | The Day Clerk | a tall flat hat | a rolled scroll |
| Long Bowl | The Relief | a helmet with a nose guard | an empty scabbard |
| Stair | The Apprentice | a pointed hat far too big | the wizard's wand |
| Metronome | The Counter | a rod that ticks side to side, once a second | a notched tally stick |
| The Remembering | Maybe | head turned to look back | a twig with two choices |
| Hush | The Whisperer (drawn smaller) | a scarf over the mouth, two ends hanging | a small candle |
| Thin Place | The Mender | an eyeglass | a needle and a loop of thread |
| Lull | The Hour-keeper | head and body pinched into two circles, with the hourglass's top and base | a round clock face |
| plain shop | The Pedlar | a low cap with a peak | Granny's pole of wares, and a pack |

Where the brief named only one thing, I chose the other: the carried thing for the Apprentice, the Counter, Maybe, the Whisperer and the Hour-keeper, and the head detail for the Threader, the Mender and the Pedlar. Each town's two greetings and its guard-killed line are exactly as in Justin's brief. They live in each town's entry (`keeper`, `hi`, `fear`), and the Pedlar's are in `PEDLAR`.

"dear" is gone. The shared replies are now:
- Can't afford it: "That's 300. You're carrying 120."
- Sold out: "Sold out."
- Upgrade at top level: "That's as good as it gets."
- Two shields: "Two is all you can carry."
- Second sword: "One sword at a time. You only have the one wheel."
- Torch already lit: "It's still burning. One is plenty."
- Locked: "Ride a best of 4,000 a minute and I'll have it for you."
- On a buy: "Good choice." or "Mind how you go with it."

The Wayfarer's Granny line is now: "Every town keeps its own shop, and its own keeper. The Pedlar keeps the road between. Do not haggle."

Tune switch: **Town keepers** (off: everyone is the Pedlar, with the Pedlar's lines).

## What to check first on the phone

1. **Is the name at the wall readable at speed?** It is 30 px, bold, in the town's colour, outlined. The darker colours (Hush's indigo, The Decree's purple) may read better than the lighter ones (Lull's blue, The Remembering's slate) against the ground.
2. **Does the after-shop line clash with anything on the way to the fork?** It sits just above the trick card. It can be on screen for a long time: the fork comes when the dealer is ready, which was 20 to 40 seconds in the browser check. It hides behind panels and ends when the course's own title takes over. A trick banner is drawn at the top, so the two never meet, but check against the coin and score pops.
3. **The shop header on a narrow phone.** On an 844 px wide screen the panel is capped at 340 px, so a long course name wraps the right half onto a second line. If that looks cluttered, the course status could go on its own line.
4. **The keepers at phone size.** The details are small (the Counter's rod, the Mender's eyeglass, Maybe's turned head), and the Whisperer is smaller still, so its scarf may not read. Whether each is recognisable is for Justin's eye.

## Tests

- New `tests/playKeep.js`: each town forced with "Next town", plus a plain shop (every course marked beaten). It checks for each:
  - the name at the wall appears;
  - the right keeper and lines show;
  - the header is present, or absent in a plain shop.
- For First Bead (unridden) and The Decree (a saved best of 85% of gold) it also checks that the after-shop line shows, the climb to that town's own course comes, and the line hands over.
- `tests/playMi.js` and `tests/playArk.js` used to skip panels from "granny". They now skip any keeper.
- Quick-check results: see the commit message.

## Not yet played

All of it. Keeper drawings, label sizes and positions, and the wording of the shared replies are Claude's first pass on Justin's brief.
