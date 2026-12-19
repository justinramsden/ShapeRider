# Shape Rider Touch: instructions for Claude Code

Read this file first in every session. It carries the context that used to live in the claude.ai "ShapeRider" Project.

## What this is

A phone-first, landscape, two-thumb freestyle trick game by Justin. The whole game is one self-contained file, `index.html`. The simulation sits between `//SIM-START` and `//SIM-END`, and add-ons sit between `//PACK-START` and `//PACK-END`. `tests/` holds scripted riders and checks. See `README.md` for the test list.

- This repo: github.com/justinramsden/ShapeRider (Justin's build).
- Sibling repo: github.com/justinramsden/ShapeRiderCCCCCCC (Justin's nephew Sevin's version). **Sevin's version changes only through add-on packs and settings, never engine edits.** Both repos started from build 55. Work on it in its own sessions.

## Where the design lives

- `docs/game-design.md`: what the game is for, its layers and pillars, how the Director, the story and the words fit together, what "getting the engine right" means, and the decisions still Justin's. Written 12 Dec 2026 from his words and revised with his answers the same day; parts marked Confirmed have his yes, parts marked Proposal do not. Read it before deciding what to build.
- `docs/time-and-gravity.md`: Justin's theory that time is the flip side of gravity and only now exists. **He wants it to guide every artistic decision** (11 Dec 2026). It also holds the plan for the art, build by build, and what is still open. Justin has older notes on the theory that he has not yet found; ask for them.
- `docs/world-concept.md`: the world and story, rewritten for that theory in build 103 (Justin: "use the new artistic concept instead of the older visions"). It is not final, but where code and story disagree, prefer changing the code to suit the story.
- `docs/ideas-bank.md`: town, course, NPC and music ideas. **These are ideas, not rules.** Build an item only when Justin asks for it.
- `docs/words-book.md`: every word a player can see, with where it is shown and whether Justin wrote it, approved it, or it is placeholder (made in build 115). Justin rewrites from this. `node tests/words1.js` checks it against the game; run `node tests/words1.js fix` after a build moves lines, and add any new player-facing word to the book in the same build.
- `docs/sitting-report.md`: how a whole sitting goes for scripted riders of different skill, measured in build 115 (no end, no way to lose, when towns come, how rarely momentum ground is seen). Evidence for the open decisions in `docs/game-design.md` section 16. The scripts are in `tests/sitting/`.
- `docs/playtest-next.md`: the questions only Justin's play can answer, gathered from every build still waiting on one. Take an item off when he answers it, and add each new build's questions.
- `docs/builds/`: notes for recent builds. Add one file per build (see "Every build" below).
- The full build-by-build record before this move is in the handoff plan linked in `README.md`.

## Design strategy (Justin, 11 Dec 2026)

- The game presents an alternative understanding of time and gravity, told as a story through a metaphor. It is still a freestyle trick game first, and part RPG.
- Characters say the ideas the way people who live there would ("lore friendly"). Nobody explains the theory. The Wayfarer states it plainly; townsfolk believe the opposite, each town in its own way.
- The world responds to the rider's state (Justin, 11 and 12 Dec 2026): calm when the rider is calm, more exciting and more open the harder they ride. Later towns open by trick points a minute, not coins. The Director should follow current effort quickly, ease off after long tension, and offer a little more after a long lull.
- New visuals, text, track ideas and music should each be checked against the art rules in `docs/time-and-gravity.md` section 3: one Line, weight is the only clock, a clock is a weight in motion (never a dial), only now, memory is carried and not stored.
- The wording of that lore is Claude's first pass. Justin's own words, when he gives them, replace it.
- Purpose (Justin, 12 Dec 2026): "I want to make people question their understanding of universal physics. If for nothing else other than to inspire creative thinking." The starting point: "space is only one dimension, time may not even be a dimension... It is clearly a consequence of matter." The hero "is able to add matter to itself, he can flip the track and do experiments no one else can. What is on the other side of understanding?"
- The words (Justin, 12 Dec 2026): "most of what's written so far is just place holder text. some is good, but I want every word in the end to be very deliberate. The text is more important than the rest of the game play." Treat every player-facing word as placeholder until Justin wrote it or approved it. Never present Claude's wording as final. This means weightier words, not more of them: the rules on little text and rare speakers still hold.
- The standard (Justin, 12 Dec 2026): "all killer, no filler, like a perfect music album." He wants text kept very efficient, with a "click to talk more" option, and "it should always be quick to get back to action."
- A second goal (Justin, 12 Dec 2026): make players "feel like they are personally breaking unexplored ground on universal physics". The world does not have to be realistic or literal, only consistent with itself.
- More matter means more time (Justin, 12 Dec 2026). Heavy must not be penalised downhill. Real minutes and seconds stay on the display because players believe in them, but the game should find ways to show that time is in question.
- The Now (Justin, 12 Dec 2026): the count in the corner is called the Now. "I like 'NOW 4200', that's the idea that you can really have an elevated emotional state even without time. Even though you current state is dependant on what recently happened to you it doesn't mean time exists, this should be a core understanding for this idea." What happened is carried in the rider as their state, not kept in a past. Write and build from that.
- Conventions outside the story, on purpose (Justin, 12 Dec 2026): bosses, items, regions, and what tricks look like. "we need to get everything else on story though."
- Music (Justin, 12 Dec 2026): take the essence of "Miss Murder" by AFI as the base of the game's music, as original work; the study is in `docs/ideas-bank.md`. Claude writes the music for now; Justin, a guitarist, means to write his own later. A first sketch on the weight clock (build 115) and a note pad for writing music inside the game (build 116) were both tried and rejected (19 Dec 2026): "the music is jarring and hard to follow when its effected by big air jumps"; the pad is "difficult to use on my phone and not a fun way to write music, lets abandon ideas of generating music within the game. The previous music was pretty good most of the time, set the defaults back to the earlier build". Both were taken out whole in build 117 and the music of build 114 is the default again (`tests/sound1.js`). Do not bring back music that stops and starts with the rider's jumps, or a way to write music inside the game.
- Always from the beginning (Justin, 14 Dec 2026): "Let's reimagine this as a game that restarts at the beginning if you ever fully close the program." "People are expected to lose a few times or most times. No cheat codes." "Easy to start and fun, challenging and rewarding to master." Built in build 112: nothing is kept between openings. Design everything to fit one sitting and to be met many times. What the end asks for, and whether a short absence is forgiven, are open: `docs/game-design.md` section 16. On the absence he said (14 Dec 2026): "I'm thinking more like 24 hours. But we better leave this decision till later."
- Momentum (Justin, 14 Dec 2026): "We should also count momentum to unlock certain areas and track formations. Add faster tracks to high momentum, don't try to slow them down, give them enough time to react to hazards." Built in build 113. Never lay ground to slow a rider who has momentum; build faster ground for them, and give hazards room and sight by time at the rider's speed, not by distance. Momentum is the `×` beside the score (`r.pace`); things it opens carry a `mo` mark. After play (19 Dec 2026): up to about ×1.35 "is fun"; "Over 1.5 or 1.7 something around there, it gets crazy fast, we need to add more hazards that slow at high speed, but we must keep everything possible to avoid if your paying attention and careful and react fast. We should develop the speed bands further, it's working and could be improved a lot." Claude's reading, to be confirmed: the ground still never brakes; at very high momentum more hazards come, every one avoidable, and hitting one is what slows.
- The background (Justin, 14 Dec 2026): "The background i like the best is Gentle field, field grows with tricks, Rings off, field marks none, field line Slow." That is the default from build 114. He also asked to "consider adding something else to this or creating an alternative back grounds for some areas": anything added must not bring back the eye strain of builds 108 to 110 (nothing closing in, nothing fast), and goes behind a Tune switch, off, until he has seen it.
- Tracks (Justin, 14 Dec 2026): "when another track enters from below you should have to jump to switch to the upper track." A road never lifts the rider onto itself.
- The thumbs (Justin, 14 Dec 2026): "the controls are really good already and the tricks are good", and he is not attached to the trick list. "Make the best tricks the most pleasing thumb movement." Change controls only by adding, behind a Tune switch; the audit is in `docs/game-design.md` section 17.
- Bosses, the sword, guards and progress (Justin, 18 Dec 2026): defined in conversation and recorded in `docs/game-design.md` section 18; **not built**. In short: bosses are planned by rules from the rider's game, "different but not unexpected", with no AI in the game; the Mirror teaches one shape, then two, then three, and returns harder each time; the Ark is to be replaced; a finisher needs the sword and a one-chance combo; the sword breaks after two finishers on armoured enemies; a guard gives 25% off only to a sword-carrier who lands the combo; losing is "pretty much" being sent back to minimum speed; progress is shown as a brief line in shops only, a course beaten at gold. He asked for no code until he had answered most of `docs/playtest-next.md` and said he was ready; he answered on 19 Dec 2026 and said "Start editing code" (next entry).
- Play of build 116 (Justin, 19 Dec 2026): his answers, in his words, with what Claude checked, are in `docs/game-design.md` section 19. He then said "music: that's correct. Tune Panel: removing a lot of things is correct. Start editing code", and build 117 did the first step of 19.10; **the rest is not built**. In short: the older music returns and the Tune panel is cut down ("remove any tuning options that I don't likely need anymore"); the towns' requirements "should be much higher and we should communicate this more clearly"; "we should change the colour and look of the track a lot and craft some more unique and interesting track shapes, build a feeling of advancing to new lands/levels"; on repeated tricks, "can we remember two back, so you need to master at least 3 linked combo tricks to score perfect points fast"; on a fork, "project your path with a faint orange dotted line showing your current trajectory" (built in build 117 behind Tune, `Dotted path at a fork`, on; not yet played). He rides about five times harder than the scripted riders (best 20,026 a minute against about 4,000), so never set a mark from the scripts alone. His phone's view is 712 by 375. Up to build 116 Copy settings reported only the opening it was pressed in; from build 117 it also copies the tester's log, a line for each of the last 40 runs. The order of building is in 19.10.
- Stage (Justin, 12 Dec 2026): "I intend to add much more content to this game, at this point its more about getting the 'engine' just right." Engine before content.

## Standing rules (Justin's)

- It is a freestyle trick jumping game, and constant motion is the core truth of the world: the rider never fully stops.
- Red is for enemies and hazards only. Friendly characters are never red. Red is the part that hurts you.
- No scenery that looks Earth-like. Keep backgrounds abstract.
- Nothing drawn under the track as terrain (it makes the line look like a hilltop). Small marks threaded onto the line itself are good.
- Little text, and no instruction text. No runtime AI. Speakers (Herald, Wayfarer) should be rare and come at less active moments. From 19 Dec 2026: "I don't want to be slowed down by an NPC unless there's another reason for it, put them in towns, before or after the shop." Nothing a speaker says may hold or slow the rider on the open Line (asked for; not yet built).
- No power or item makes the rider immune to collisions, RUSH included. Collisions should feel like a real setback.
- Each new build starts from default settings. Justin will say when he wants a default changed permanently.
- Changes that can only be judged by ear or feel go behind a Tune switch so they can be compared. The panel was cut down in build 117 (Justin, 19 Dec 2026: "remove any tuning options that I don't likely need anymore"): a switch comes off, with its value fixed, once he has settled its question. `tests/tune1.js` holds the list of what the panel has; a new control is added there, to Copy settings and to Reset to defaults.
- The tester's log (build 117) is a tool and not progress: one line a run, the last 40, kept on the device under `shapeRider.log` for Copy settings. Nothing in the game may read it. The game still starts from the beginning.
- Bosses are not limited by any "never fight head on" rule.

## Working method

- A build may bundle several related changes. Do as much as is reasonable per build.
- Strongly flag anything that could cause problems if not caught early, so Justin tests it first.
- Say clearly what Justin has not yet play-tested. Never present Claude's own guesses (prices, marks, balance numbers) as tested.
- Run the checks from a scratch folder, not the repo root: the `play*.js` tests write pictures into the folder they run in, and those have been committed by mistake once.
- The dotted path at a fork (build 117) is worked out by `fpTrace` in the page, which is a copy of the simulation's rules of motion: `step`, `ride`, `charge`, `launch`, `fly`, `land`, `pay`, `finishUlt`, `commitFork`, `groundY`, the thicket and web rules and the crossing rule of a fork. **When any of those changes in the simulation, change `fpTrace` to match in the same build and run `node tests/path1.js`**: it fails ("not exact", or a MISS) when the two have parted. The path must never show a road the rider does not end up on; where it cannot tell, it shows nothing.
- Before calling a build done, run the README quick-check list. A pass is `falls 0` for every rider, `all cards pass` from the bench, and `errors []` from playX. Rail balance uses true chance, so run twice before trusting a change.

## Every build

1. Bump the build number in two places: the `README.md` heading and `const BUILD` in `index.html` (the only number in the game; the Tune label reads it). `tests/build1.js` fails until both agree and the build note exists.
2. Run the quick checks.
3. Write `docs/builds/build-NN.md`: what changed, why (Justin's words where he gave them), what to watch when playing, tests run, and what is not yet played.
4. If Justin's feedback changes a rule or the world, update this file or `docs/world-concept.md` in the same commit.
5. Commit with a message like `Build NN: <short summary>`.
6. Merge it into `main` straight away (open a pull request and merge it), so Justin can try it on his phone. Justin asked for this on 11 Dec 2026, for as long as he is the only tester; no need to ask first. Run the quick checks before merging, and if one fails, say so and don't merge.

## Justin as a collaborator

- Self-taught maker. Skip lessons, but briefly name the details he'd need to recognise when something relevant is beyond him.
- He often gives several ideas at once. Think about how they combine, then act.
- When something seems impossible or unsolved, say whether that was verified or assumed.
