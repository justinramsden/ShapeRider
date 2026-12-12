# Shape Rider: the design

Status: written 12 Dec 2026 from what Justin said that day, on top of what is already decided in `CLAUDE.md`, `docs/world-concept.md` and `docs/time-and-gravity.md`. Justin's words are in quotation marks. Everything else is Claude's wording of his ideas. Where it goes further than he did, it is marked **Claude's reading** or **Proposal**. Justin has not reviewed this yet, and his corrections replace it.

How to use it: read it before deciding what to build, or how. It says what the game is for, what each part must do, how to choose when two parts pull against each other, and what is still Justin's to decide. The detail lives elsewhere: the theory and the art rules in `time-and-gravity.md`, the world as built in `world-concept.md`, loose ideas in `ideas-bank.md`.

## 1. The game in one paragraph

Shape Rider is a freestyle trick game for a phone held sideways, played with two thumbs on a single line. Underneath it is a thought experiment. In this world space is one dimension, and time is not a dimension at all: it is something matter does. The hero can do two things nobody else there can. It can add matter to itself, and it can cross to the other side of the line. So the hero can run experiments, and everyone else can only believe. The player runs those experiments with their own thumbs, and a small number of carefully chosen words leave them wondering whether the mistake is in that world or in ours.

## 2. What the game is for

Justin: "I want to make people question their understanding of universal physics. If for nothing else other than to inspire creative thinking, just the idea that we made a fundamental mistake in the way we learned about fundamental physics, space is only one dimension, time may not even be a dimension, it may not be what we think it is. It is clearly a consequence of matter. Let's start from that."

And: "What is on the other side of understanding?"

What follows from that:

- **The game succeeds when a player puts the phone down still thinking about it.** A high score is how they got there. The thought is what they keep.
- **The game asks. It does not claim.** (Claude's reading of "question" and "inspire creative thinking".) Nobody in the game argues, proves or lectures. The game hands the player a different physics to hold and lets them notice that it holds together. This is also the stronger design: a player who knows physics will push back on a claim, but nobody can push back on a question they asked themselves.
- **The starting point is matter.** Space is one thing. Time is what matter does. Every other piece of the story is built from those two sentences.
- **It stays honest about real physics.** `time-and-gravity.md` section 2 sets out what is established, what is serious but unsettled, and where the theory has to answer back. What time is remains an open problem in physics. The game never says otherwise, and never says the theory is proven.

## 3. How the game was built up

Justin gave the order himself. Each layer came with a purpose, and each later layer rests on the earlier ones.

| | Layer | Where it came from | What it must give the player | Where it stands |
|---|---|---|---|---|
| 1 | Freestyle tricks | "It was always creative freestyle trick game." | A ride that is theirs: no required trick, no single right way | Built and liked |
| 2 | The Director | "It started with researching the 'director' feature used in Left 4 Dead" | A world that stays interesting because it answers what they are doing | Built on timers; following effort is the next build |
| 3 | Hands | "research and tests into how to design a game to have great control on a phone screen" | Control so good they forget the screen | Built over many builds; rules in section 5 |
| 4 | RPG | "fun predictable RPG items and towns/shops" | Things to work toward that behave the way they said they would | Built; balance pass parked |
| 5 | The idea | "I have my own personal theory about time and i want to use that as inspiration for the games story" | A physics they can hold and test | Field, towns and first-pass lore built (103 to 106) |
| 6 | The words | "I want every word in the end to be very deliberate. The text is more important than the rest of the game play." | A few lines worth carrying away | Almost all placeholder |

## 4. Two claims on the player

Justin has said two things that look like they disagree: it is a freestyle trick game first, and the text is more important than the rest of the gameplay. **Proposal** for how they fit, which he should confirm:

- **The ride has first claim on every moment.** Nothing interrupts it, nothing has to be read to play it, and it must be worth playing with every word removed.
- **The words have first claim on meaning.** Every mechanic must agree with what the words say. Where code and story disagree, the code changes. A mechanic that contradicts the idea is a bug, even if it plays well.

Put shortly: the ride earns the player's attention, and the words spend it. A bad ride means nobody hears the words. Careless words mean the ride was for nothing.

This also settles how "the text is most important" sits beside "little text" and "speakers should be rare" (build 106). Importance is not quantity. Because a line is rare, and since build 106 is heard once per save, it has to be worth the stop.

## 5. The pillars

Each pillar is a rule for deciding. "Rules out" is as important as "rules in".

### 5.1 The ride is the player's own

- Freestyle means the player chooses what to do with every jump. Scoring rewards variety and nerve, never a set routine (repeats already fade to nothing).
- Constant motion is the core truth. The rider never fully stops. Title, pause, shop, menu and story all happen on the move.
- A collision is a real setback, and nothing makes the rider immune.
- Set the player up to succeed, but leave room to fail.
- Rules out: required tricks, quick-time prompts, anything that plays the game for the player without their choosing it, any stop.
- Test: could two players ride the same stretch in different ways and both feel clever?

### 5.2 Two thumbs, and nothing to read

- Left thumb is weight (heavy, flip, roll). Right thumb is leaving the line (leap, shapes). Anywhere on their half of the screen. The two sides never affect each other.
- The game explains nothing in words. What a thumb does must be found by doing it. The card at the bottom shows the shapes.
- Nothing already on screen ever changes. The line is made past the edge of the screen and never reshaped.
- Menus are rare and one tap deep, and both thumbs keep riding beside them.
- Comfort (build 105): nothing that covers the screen follows a single press or jump.
- Rules out: a third control, text over fast play, any feature that needs a sentence of instruction.
- Test: can someone who has never seen the game find it within a minute, with no text?

### 5.3 The world answers the rider

- Justin: "the game gets more and more interesting and difficult the more active the player currently is. It must react quickly to the players current state of effort. It should also direct natural feeling cycles, if things are very tense for too long it should down shift temporarily so the game always seems interesting. Likewise if the player is not doing much for too long it should offer a little more interest and challenge."
- Justin: "the world responds to your conscious state. When you are calm the world is calm, when you are going fast and pulling off non stop tricks the world gets more exciting and opens up new possibilities."
- Rules out: difficulty on a clock, difficulty that only ever rises, punishment for resting, a world that is busy while the rider is doing nothing.
- Test: if the player changes what they are doing, does the world change within a few seconds, and can they feel that it was because of them?
- Section 6 says why this is more than pacing.

### 5.4 The ride surprises. The rewards never do.

- Justin's word for the RPG layer is "predictable". An item does what it says. A shop comes round regularly. A price is a price. The player can plan.
- The ride is the opposite: never the same twice. The two are kept apart on purpose, so the player gets surprise from the line and trust from the shop.
- No casino. Rewards are earned and honest. No loss dressed as a win.
- Nothing bought lasts (wear), because in this world nothing does. Nothing bought makes the rider safe.
- What the player has to do to reach more of the world is ride well now (score gates, build 106), not hoard.
- Rules out: random loot that decides a run, mystery prices, any item whose effect has to be looked up.
- Test: before buying, can the player say what will happen? After buying, did it?

### 5.5 The game is an experiment the player runs with their hands

- The idea is never explained. It is built into what the thumbs do, so the player meets it by playing.
- **Hands before words (Proposal).** No character says an idea until the player has already been able to feel it. The words name something the thumbs found.
- Everything on screen obeys the art rules in `time-and-gravity.md` section 3: one Line, weight is the only clock, a clock is a weight in motion, only now, memory is carried and not stored.
- Rules out: a lore screen, a glossary, a character who explains, any mechanic that only makes sense if time is a line or the past is a place.
- Test: does this make the idea easier to feel, or does it only decorate?

### 5.6 Few words, every one deliberate

- Justin: "I want all the games final text to be very thoughtful, most of what's written so far is just place holder text. some is good, but I want every word in the end to be very deliberate."
- Every word the player can read is part of the text, including names, labels and banners.
- Nothing is final until Justin wrote it or approved it.
- Section 8 is the plan for this.

## 6. The Director is the idea

This is the link between the first thing Justin researched and the last thing he added.

**What Left 4 Dead does.** Its Director estimates how intense the game currently feels to each player, from what is happening to them, and lets that number fade when things go quiet. It builds pressure until that intensity peaks, holds it for a few seconds, then deliberately empties the world for a while before building again. The stated aims were dramatic pacing and a game that is different every time. (From memory of Michael Booth's 2009 talk "The AI Systems of Left 4 Dead". A web search on 12 Dec 2026 confirmed the build up, peak and relax cycle and pacing as a stated goal. The slides themselves could not be opened from this session, because its network settings block that site, so the detail is unchecked.)

**What Shape Rider already took.** The same cycle, with the same names: relax, build, peak, fade.

**What it left behind.** In Left 4 Dead the cycle is driven by the measured state of the players: a build lasts until they have had enough, however long that takes. In Shape Rider today the cycle runs on timers (build 10 to 15 seconds, whatever the rider does), with stress able to cut a build short. What Justin asked for on 12 Dec is, in effect, to give the cycle back to the player's state.

**What Shape Rider needs that Left 4 Dead did not.** Left 4 Dead measures what is done *to* the player, and uses it to back off. Shape Rider also has to measure what the player *does*, and use it to lean in. Two signals: effort, which opens the world up, and strain, which eases it off.

**Why it is the idea (Claude's reading).** If time is something matter does, then where there is more matter in motion, more happens. That sentence is the Director. A rider who adds weight and throws shapes should find the world dense with events. A rider who coasts should find it quiet. A rider who lifts both thumbs should find that almost nothing happens at all, which is what the rest state already does. So:

- A Director that runs on a clock contradicts the story. One that runs on the rider tells it.
- "Calm rider, calm world" is the world's physics, not only a comfort setting.
- The same signal should drive everything that can be called "how much is happening": hazards, set pieces, coins, the field, the music, which towns are there.
- The cycle of tension and release is the world breathing. It needs no story of its own.

## 7. The story's spine

### The premise

- Space is one dimension. In the game it is the Line, and the Line is all the space there is.
- Time is not a dimension. It is a consequence of matter. Where there is weight and motion, things happen. Where there is none, nothing does.
- There is only now.

Justin's new words, "It is clearly a consequence of matter" and "The hero is able to add matter to itself", appear to settle the question left open in `time-and-gravity.md`: more matter means more time. That is the way build 103 already draws it. Justin should confirm.

### The hero

Justin: "The hero is able to add matter to itself, he can flip the track and do experiments no one else can."

- Two abilities, one per thumb's reach: add matter, and cross to the other side of the Line.
- **The hero is the only experimenter (Claude's reading).** Everyone else has one weight and one side. They cannot change how much they are, and they cannot go and look underneath. So they cannot test anything. That is why the towns hold beliefs, and why the towns are not fools: they have no way to find out. The hero does.
- This changes what the player is doing. A course stops being a level and becomes an experiment on what a town believes. Gold is the experiment done well enough that the town can put the belief down.

### The two thumbs are the two halves of the theory (Proposal)

| | Left thumb | Right thumb |
|---|---|---|
| What the player does | Leans heavy; flips under | Leaps; draws shapes in the air |
| What the hero does | Adds matter to itself; crosses to the other side | Leaves the Line; folds |
| Half of the theory | **Time.** Matter makes things happen. | **Space.** One Line, and all the rest is folds. |
| What the player can find out | More weight, more happening. No weight, nothing. | A shape is a fold. What looks like more room is the one Line, folded. |

The game is called Shape Rider, and shapes have no meaning in the story yet. This would give them one: every trick is the hero showing that one dimension can be folded to look like more. The plan in `time-and-gravity.md` already has tricks folding the field. It also explains why shapes are drawn in the air: off the Line there is no weight, so nothing happens there, and only space is left to work with. The landing is where time comes back.

### What each thing the player does means

| The player | In the world | State |
|---|---|---|
| Holds heavy | Adds matter; more happens, sooner | Built: field, speed. Not yet: the Director |
| Leaps | Weighs nothing; nothing happens until it lands | Built: the field stills |
| Flips under | Crosses to the other side | Built as a move. Its meaning is the open question below |
| Draws a shape | Folds the one Line | Proposal above; folds not built |
| Takes the low road | Goes to test what a town keeps | Built |
| Wins gold | The town can put its belief down, and leaves | Built (build 100) |
| Collides | Stops. What stops has no weight to spend. Red. | Built |
| Collects gold | Figments: what busy weight sheds | Built; said, not drawn |
| Rides harder | More of the world is there | Built for towns (106); Director next |
| Lifts both thumbs | Almost nothing happens | Built (rest) |

### What has no meaning yet, or the wrong one

These are part of "getting the engine right": each is either given a meaning, changed, or knowingly left outside the story.

- **The other side.** Townsfolk say moments are kept below. The hero can go below. What is actually there?
- **Bosses.** What the Knot, the Mirror and the Ark are in this world is open.
- **Powers.** FLOW, MEGA and RUSH are the three most-read words in the game and belong to no part of the idea.
- **Items.** Sword, shield, torch and yo-yo are plain RPG. What are they here?
- **Trick points, and belts.** What is the hero accumulating? Belts are from a martial art on Earth.
- **Our clock on the screen.** The corner shows points "a minute", it now gates towns, and a course counts down in seconds, in a world where nobody has ever found time. Is the display inside the world or outside it?
- **Regions.** Meadow, dunes, peaks, terraces and hollows are named after land.
- **The music's steady pulse.** There is no world pulse under the theory.
- **The space half has no town.** Every town's mistake is about time: the past is still there, the future already exists, there is another road. No one in the game holds the other mistake Justin named, "imagining things as being in 3 dimensions". Only the Wayfarer's "all the rest is folds" touches it.
- **"Weight" or "matter".** The game says weight everywhere. Justin now says matter. They are not the same thing, and the world needs its own word.

### The question the game ends on

"What is on the other side of understanding?" has three places in the game, and they should turn out to be one:

1. Under the Line, where only the hero can go.
2. The far side of a belief once it has been tested: what a town is like after it puts its moment down.
3. The end, when nothing is kept.

What the player finds there is Justin's to write, and it is the most important text in the game. Two things follow from the rest of this document: it should not be an explanation, and it should leave the player holding a question that is about their own world.

## 8. The words

### Where the words are, and how often they are read

The words read most often are the ones least thought of as writing.

| Read | What | Examples now |
|---|---|---|
| All the time | Names of powers, shapes and readouts | FLOW, MEGA, RUSH; Scoop, Hook, Kick, Flick, Bowl, Wrap; "/min", "best" |
| Many times a game | Banners | PERFECT DROP, BUMPED, STOMP, STAIR OPENS |
| Each visit | Names and labels of towns, courses, keepers, items | Long Bowl; "Keeps: The Pendulum"; The Relief; TORCH |
| Each visit | Keeper lines and shop replies | "Buy it now. There's no later to buy it in." |
| Once per save | The opening, town tales, rumours, boss warnings, the Wayfarer | "At the top of a leap you weigh nothing. Watch the world then." |
| Once | The ending | Not written |

The more often a word is read, the more it must simply be right. The rarer it is, the more it can carry.

### Tests for a line

A line is deliberate when it passes all of these. **Proposal**, for Justin to change.

1. **True to the idea.** It agrees with section 7 and the art rules.
2. **Someone there would say it.** It is in that person's voice, and they have a reason to say it now.
3. **The thumbs can check it.** A line about the idea points at something the player can try in the next few seconds. "At the top of a leap you weigh nothing. Watch the world then." passes: it sends the player to look. "They say the Line was drawn in one stroke" does not: there is nothing to try.
4. **It shows or asks. It does not conclude.** The player reaches the conclusion. Several current tales state it for them ("Nothing comes next. You go and meet it.").
5. **Hands before words.** The player has already been able to feel what it names.
6. **It stands alone.** Lines are heard once, far apart, and not always in order.
7. **It uses the world's words.** See the lexicon.
8. **It is no longer than it must be.** If a word can go, it goes.
9. **It is not an instruction.** The opening now says which thumb does what. That is instruction text in a costume.

### A lexicon to settle (Proposal)

| | Words |
|---|---|
| The world's own, in use now | the Line, weight, heavy, leap, fold, now, keep, carry, roll, red, gold, figment, the low road |
| Townsfolk say them; the Wayfarer doubts them | time, hour, day, tomorrow, next, later, beat |
| Ours, never said there | dimension, gravity, physics, universe, theory, mass |
| To decide | matter (or weight, or another word); the other side; what the hero is called; what the people call themselves |

### The order of ideas (Proposal)

What the player should come to wonder, in order. Each step is felt in play first, and only then met in a line.

1. My thumb changes how much happens.
2. At the top of a leap, nothing happens at all.
3. These people talk about time as a thing that can be kept.
4. I can go and look.
5. Nothing was there except what they were carrying.
6. There is one Line. Everything else is folds.
7. What is on the other side?

### Where the current text stands

Counted from build 106: one opening, eleven Wayfarer lines, nine town tales, about thirty keeper lines, six boss warnings, one rumour, three shop replies, over thirty banners, and the names. All of it is placeholder until Justin marks a line as kept. Claude's own read against the tests: three of the eleven Wayfarer lines are gameplay hints, not the idea (the Mirror, the Knot, the Pedlar); the opening is instruction; most tales end by concluding for the player. The strongest lines are the ones that send the player to try something.

### How a line becomes final

1. Every player-facing word is listed in one register (to be made: `docs/text.md`): the line, who says it, where and how often it is seen, what it is for, which step of the order of ideas it serves, and its state.
2. States: placeholder, draft, Justin's. Only "Justin's" is final.
3. Claude drafts choices and says why each word is there. Claude never marks a line final.
4. No build adds a player-facing word without a register entry marked placeholder.
5. In the code, all words sit in one block, so a change of wording is never an engine change.

## 9. Engine and content

Justin: "I intend to add much more content to this game, at this point its more about getting the 'engine' just right."

**The engine** is everything a new piece of content inherits: how the thumbs feel, how tricks score, how the Director answers, how towns, courses, items and speakers work, and what each of those means in the story. **Content** is what fills it: towns, courses, items, bosses, lines of text, music.

The reason to finish the engine first is cost. A change to the engine after twenty towns exist means revisiting twenty towns.

### "Right" for each layer (Proposal)

| Layer | The engine is right when |
|---|---|
| Hands | Someone who has never played finds heavy, leap, flip and one shape within a minute, with no text. Justin can ride ten minutes without once blaming the controls. |
| Ride | Every shape is worth using. A collision always costs. Nothing stops the rider. |
| Director | The world follows a change in effort within a few seconds. It eases off after long tension and offers something after a long lull. A scripted rider who changes pace mid-game shows all three in a test. |
| RPG | A town, a course and an item are each a fixed list of parts that can be filled in without touching the simulation. Shops arrive on a rhythm the player can learn. Gates are set from Justin's real scores. |
| The idea | Every mechanic in section 7 has a meaning, a planned change, or a decision to leave it outside the story. |
| The words | All text is in one block and one register. Speakers are rare and arrive in calm. The lexicon and the order of ideas are agreed. |

### What a piece of content is (Proposal, from what is built)

- **A town**: a name, what it keeps, what it believes (a mistake a person could really hold), a keeper with a voice, a tale, a course, a colour that is never red, a signature in the track, a gate.
- **A course**: a named moment, one experiment the player can run on it, a clock that is a weight in motion, medal marks from play.
- **An item**: a name from the world, one effect that can be said in a few words, a price, a wear rate. Never immunity.
- **A boss**: open until bosses have a meaning.
- **A line**: a register entry (section 8).

Sevin's version already works this way, through add-on packs with no engine edits. The same test applies here: if adding a town needs an engine change, the engine is not finished.

### Order of engine work (Claude's recommendation)

1. The Director follows effort (planned in `docs/builds/build-106.md`).
2. Justin plays builds 104 to 106. Gates are reset from his real "/min" and "best".
3. The words get a home: the register, one block in the code, every line marked placeholder.
4. The meaning gaps in section 7 are decided, most-read words first: the powers, the points, the display.
5. Music on the weight clock.
6. Only now on the Line (it lets go behind the rider).
7. Content parts are frozen. Then content.

## 10. Testing any proposal

Ask in this order. A "no" to an earlier question outranks a "yes" to a later one.

1. Does the rider keep moving, and does the player still choose?
2. Can the thumbs do it with nothing to read?
3. Does the world answer the rider, and not a clock?
4. Is the reward what the player was told it would be?
5. Does it agree with the idea? If it carries no meaning, is that a decision?
6. Does it add a word? Whose word is it, and is it in the register?
7. Is it comfortable to look at?
8. Can it be compared against today's behaviour with a Tune switch?

Words sit sixth because they must never break the ride. They are not sixth in importance: question 5 is the words' claim on everything above it.

## 11. Decisions that are Justin's

Ordered by how much waits on each.

1. **Ride and words (section 4).** Is "the ride has every moment, the words have the meaning" the right way to hold both?
2. **The other side.** What is under the Line, and what does the player find at the end?
3. **More matter, more time.** Confirm the direction.
4. **The two thumbs as time and space.** Is a shape a fold?
5. **Weight or matter.** What does this world call what the hero adds to itself?
6. **Who the hero is.** Why can it do what nobody else can? Does it know? Justin wrote "he"; the documents so far say "it".
7. **The space mistake.** Should some town, or someone, believe in three dimensions?
8. **Is the display inside the world?** "/min", seconds, belts.
9. **How much text is welcome.** Are a few rare lines enough, or should there be somewhere the player can choose to read more?
10. **Which current lines are good.** He said some are.
11. **His older notes on the theory**, when found.

## 12. Works that tried something like this

From memory, as points of reference and not as models to copy:

- *Flatland* (Edwin Abbott, 1884): made readers imagine a different count of dimensions through the people who live there and cannot see past their own.
- *Einstein's Dreams* (Alan Lightman, 1992): short chapters, each a town where time behaves in one different way. The closest relative of this game's towns.
- *Braid* (2008): a game whose mechanics are its argument about time, with very little text, placed apart from the action.

All three use plain words and few of them, and none of them explains.
