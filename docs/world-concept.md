# Shape Rider world concept (DRAFT, NOT COMMITTED)

Status: exploratory draft from 8 Dec 2026, updated 9 Dec 2026 (build 88). Justin likes the direction but nothing is set in stone; the story will develop as the game is built. Where code and story disagree, prefer changing the code to suit the story.

11 Dec 2026: Justin wants his theory of time and gravity to guide the art (`docs/time-and-gravity.md`). Parts of this file disagree with it: "the line is time", the Kept as a past that remains, and the far lines as "other Nows". Section 4 of that file lists them. They stand as written until Justin settles them.

Companion files: `docs/ideas-bank.md` (an ideas bank for towns, courses, NPC lines and music; ideas, not rules), `docs/builds/` and the handoff plan linked in `README.md` (the build-by-build record).

## The concept

The line is time, and everything alive is moving along it. Nobody chose this. Moving is what being alive means here, so towns roll, shopkeepers trade while rolling, and a wall is just something that travels more slowly than you do.

The line has two sides.

- The Now is the top. It is always new, it never repeats, and anything you buy there wears out, because time passes.
- The Kept is underneath. Every moment already ridden is held there, upside down and unchanged, and what you bring back from it lasts.

Gravity is belonging. Everyone falls toward their own side. People in the Now have heard there is an underside, and most don't believe it.

Red is what stopped. A moment that refused to pass hardens, turns red and clings to the line. Short spikes and crawlers hold one side. Now and then one is driven right through both sides like a nail.

Red as a scale (built in build 75; Justin has played it and raised no problem with it): the more red something has, the more stopped it is, and red is the part that hurts you.

- Spikes and nails: fully red.
- Crawlers: nearly all red, with a grey slice of what they were.
- Guards: town wood colour; only an armed guard's blade is red. An unarmed guard has no red.
- Webs and bunched ticks: only a faint red mark where they meet the line, since they only slow you.
- The rider: a red fleck sticks after a collision and shakes loose as momentum is won back.
- Red is not used for anything else on screen (combo text, boost counter, course timer, thumb fire).
- Not yet decided: the town wall's red lashings, and bosses.

The rider can change its own weight. Something that chooses how heavy it is also chooses which way is down. Nobody knows why the rider can do this, and the rider doesn't either.

## The story

- Start. The line ahead is getting thinner and the towns are slowing. In the distance, other lines have gone still and red.
- Middle. Townsfolk tell of riders who "went under" and came back with old things. You find the places where the low road leads below, and each one holds a kept stretch of track you can ride again and again. These are the courses.
- Bosses. Open. The earlier idea was that each is a large stopped moment, but Justin's view (9 Dec 2026) is that a boss that does not move makes little sense, so how bosses work and what they are needs more exploring. No rule limits what a boss fight can be.
- End. Open. Suggestion: there isn't one, and the line keeps going because someone keeps riding it.

## Decided in play (builds 75 to 88)

These came out of Justin playing each build. They are the firmest part of this file. Later builds (89 to 99) changed some of them; see `docs/builds/` and the note at the end of this section.

### Coins

- Coins are figments shed by moving time. This is said by an NPC, not drawn: Justin did not like a clock hand on the coins. The Wayfarer's line: "The gold? Figments. Time sheds them where it moves fast. Spend them quick: nothing bought up here lasts."
- On the track a coin is a plain gold disc. Under the line it is a pale disc with a gold rim (Justin likes this; a hollow ring did not read when zoomed out).

### Hazards and enemies

- Bunched ticks replaced the thicket: the line's own marks crowded together and standing tall where time has bunched up. A sword slices them; without one you snag and slow. Justin likes the look.
- The nail: a big red spike through both sides of the line, outlined, with a wide head underneath. Going under does not avoid it; it must be jumped. Justin wanted it common (about one every 2.5 minutes for a rider doing well) and menacing, noticeably bigger than a spike, especially below.
- Webs are fine as they are. They appear before a torch can be bought.
- Guards roll the way you are going at about two thirds of your speed, just inside the town wall, so there is time to react. Like the wall they mark a boundary more than they bar the way; the surprise is killing one by crashing into it carelessly with a sword. Justin: "the guards are good now after the walls."
- The town wall's behaviour is liked as it is.

### Courses (kept moments)

- A course is a named kept moment with a line saying what it holds and how long it lasts. Eight exist: The Long Afternoon, The First Leap, A Held Breath, Second Thoughts, The Long Fall, A Near Miss, Heartbeat, The Quiet Hour.  Justin: "very clearly differentiated now."
- The way in is always the LOW road of a fork: going under is how you reach the Kept. A short, gentle climb comes first and the course is named from its foot.
- The gate is a ring on the line. Inside, light and dark swap. A dashed outline rides where you were on your best run.
- The clock, score and medals sit in the lower middle of the screen, away from the trick banners.
- Three courses are open at a time and come round in turn, never the same one twice running. Gold on a course retires it and the next one opens.
- Medal marks come from play: silver is a skilled scripted rider using FLOW at every main jump, gold the same with MEGA (`tests/marks.js`), bronze half of silver.
- Bought upgrade levels do not count inside a course, and the level marks are hidden on the buttons there.
- Taking the low road always starts the course.

### Powers and wear

- Bought levels of FLOW, MEGA and RUSH wear out with riding time (the Now wears out). Justin's early read: they seem to last a long time, and there are too few chances to buy upgrades. Both are parked for a balance pass once more items exist.
- FLOW is free and says "ready" like RUSH; MEGA costs 2,500 trick points. Justin wants FLOW usable without cramming in tricks to pay for it: "Flow being free seems good."

### Towns

- A town starts at its wall. The shop opens as soon as the wall (and any guard) is behind you; it waits for nothing else, and the clerk never rolls on by.
- Town music plays from the wall until the shop leaves, the whole time the player is active there. Tapping the shop or a speaker counts as being active.

### Forks

- Where a second road crosses the one you are on, the side you ride decides: on top takes the upper road, underneath the lower.

### Changed since build 88 (added during the move to Claude Code, 10 Dec 2026)

- A ninth course, The Pendulum (a half pipe), came with the town Long Bowl in build 89. Towns and courses are now paired, and a course is reached only through its town (build 94).
- Courses no longer rotate three at a time on their own clock. Towns have coin prices and a picking rhythm, and a messenger tells of dearer towns (build 94).
- Bought upgrade levels now count inside courses (build 93) and wear out there too (build 94).
- Medal marks were lowered: gold is now about 1.35 times a scripted rider playing by the real rules (builds 93, 97, 99). Gold on a course beats it and removes it from your game.
- Every named town has its own shopkeeper, tied to its story (build 101): the Threader, the Day Clerk, the Relief, the Apprentice, the Counter, Maybe, the Whisperer, the Mender and the Hour-keeper. Plain shops have the Pedlar. Granny Loop is retired. A town's name, and its course with your best, are shown as labels (at the wall, in the shop, and on the way to the fork); a plain shop shows none, which is how you know it is not a town.
- Winning (Justin, 10 Dec 2026, build 100): gold on every course wins the game. Once a course has gold there is no reason to return to it or its town, so both leave your game for good. Fewer towns and courses as you near the end is intended, not a dead end to fix. Justin will likely add other features and late-game things later.
- Early towns should hang only a single coin; where there are three, all three should be possible but challenging, spaced out, with no farming.

## How existing game pieces fit

- Main track: generated fresh, never repeats. It is the Now.
- Courses: fixed track, timed. The timer is the kept moment closing, and it returns you to the Now where you left.
- Personal best and medal marks: your best run is kept too, and medal marks are traces left by earlier riders.
- Flipping under normal track: a quick dip into the moment being kept as it happens. Only a course's low road reaches the deep, fixed past.
- Background lines with round riders: other Nows. Forks are where they split.
- Things brought back from the Kept could be permanent (not built).

## Visual rule under test

Red looks identical on both sides. Everything else has a top form and an under form.

- Coin: gold disc above, pale disc with a gold rim below (built; possible second currency later).
- Chest: solid above, sealed or aged outline below, rarer, stranger powers (not built).
- Under objects float off the line, mirrored. Nothing under the line is drawn as terrain.

## Hazard ideas not yet built

- Echo pairs: test on short spikes only, and only some of the time (a top spike followed by a fainter one underneath). Justin does not want everything echoed. Drop the idea if it plays no differently from the current offset spikes.
- Other one-sided ideas: worn-through line (one side missing, forces a switch), motionless clingers, slow patches below, scorched stretches above that burn off an item.

## Imagery by situation

Built items are marked.

- Idle: the line flattens, the marks on it spread out, distant lines drift closer.
- High speed: afterimages trail behind, the marks on the line blur into dashes.
- Top of a big jump: the rider flickers between solid and outline.
- Quick dip underneath: everything becomes outlines, sound goes muffled.
- Fork: the line frays into strands.
- Town: beads threaded on the line behind the log wall, residents rolling in convoy.
- Shop: the clerk rolls alongside with goods hanging on a string between you.
- Course gate: a ring on the line, light and dark swap inside (built). A frame closes in as the time runs out (built).
- Inside a course: the outline of your best run rides beside you (built).
- Collision: a fleck of red sticks to you, then shakes loose as you regain speed (built).
- Boss: open, see The story.
- Long drop: distant lines converge toward one point.
- Background: no horizon or ground. One rider hanging under a distant line, one dashed motionless line with red on it.

## Music (build 84, a trial Justin is judging by ear)

- Style references only: NES Metroid for towns, NES Contra for fast play. All music is original.
- Justin likes the slow, mysterious idle melody and wants variations of it, not replacements.
- Towns: the idle line as a slow, dark lead over a simple bass, tick only, real gaps, phrases left hanging. A drum fill marks passing the wall.
- Fast play has its own driving parts in the same key and scale; energy comes from rhythm, not tempo.
- Changes between kinds of music land on bar lines. Game sounds stay in the music's key and scale.
- Each piece sits behind its own Tune switch. Not yet confirmed by Justin's ear.

## Other directions considered

- Imagery families: music (parallel lines and round riders as notes on a staff), thread (towns as beads, forks as fraying, courses as knots), reflection, echo, light.
- Alternative readings of the underside: friendly people who fall the other way and whose sport is the courses; or drafts of track that hasn't happened yet.
- Earlier story options: "The Line Likes a Show" (the track rewards whoever entertains it) and "The Courier" (carrying something between towns that can never meet).
- Earlier boss idea: one huge red shape pins several lines together like a staple, background lines bend toward it; beaten only by out-moving it. Set aside 9 Dec 2026.
- A clock hand on coins (build 77): removed in build 79, Justin did not like it.

## Working method (9 Dec 2026)

- Builds may bundle several related changes; one change per build is no longer required.
- Each build's notes should strongly flag anything that could cause problems if not caught early, so Justin tests it first.
- Changes that can only be judged by ear or by feel go behind a Tune switch so they can be compared.
- Little text, and no instruction text. No runtime AI. Nothing Earth-like in the scenery. Nothing drawn under the line as terrain.

## Still open

- What bosses are in this world.
- The balance pass: wear pace, how often upgrades are offered, prices, once more items exist.
- Whether the build 84 music sounds right.
- The under form beyond coins (chests).
- Echo pairs on short spikes.
- Towns that differ from each other, and courses tied to towns (see the ideas bank).
- Possible names floated: Never Still, Roll On, Unstill.
