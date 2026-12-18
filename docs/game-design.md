# Shape Rider: the design

Status: written 12 Dec 2026 from what Justin said that day, and revised the same day with his answers to the first draft. His words are in quotation marks. Everything else is Claude's wording. Parts marked **Confirmed** have his yes. Parts marked **Proposal** or **Claude's reading** do not.

How to use it: read it before deciding what to build, or how. It says what the game is for, what each part must do, how to choose when two parts pull against each other, and what is still Justin's to decide. The detail lives elsewhere: the theory and the art rules in `time-and-gravity.md`, the world as built in `world-concept.md`, loose ideas and the music study in `ideas-bank.md`.

## 1. The game in one paragraph

Shape Rider is a freestyle trick game for a phone held sideways, played with two thumbs on a single line. Underneath it is a thought experiment. In this world space is one dimension, and time is not a dimension at all: it is something matter does. The hero can do two things nobody else there can. It can add matter to itself, and it can cross to the other side of the line. So the hero can run experiments, and everyone else can only believe. The player runs those experiments with their own thumbs, and a small number of carefully chosen words leave them wondering whether the mistake is in that world or in ours.

Justin on this paragraph: "true and powerful."

## 2. What the game is for

Justin: "I want to make people question their understanding of universal physics. If for nothing else other than to inspire creative thinking, just the idea that we made a fundamental mistake in the way we learned about fundamental physics, space is only one dimension, time may not even be a dimension, it may not be what we think it is. It is clearly a consequence of matter. Let's start from that."

Two goals follow, both his:

1. **The player questions what they were taught.** On the end of the game: it is "mostly about getting the player to consider that their understandings about things are based on not accurate understandings which likely lead to misunderstandings about other things effected by those earlier miss understanding."
2. **The player feels they found something.** "bonus points if we can figure out how to make the players feel like they are personally breaking unexplored ground on universal physics... so long as we give some players that experience of feeling for a moment that they have maybe discovered something no one else knows we have won, that is one of the goals of this game."

What that means for building:

- **The game asks. It does not claim.** Nobody in it argues or proves. It hands the player a different physics and lets them find that it holds together.
- **Being right is not the point.** Justin: "in the game world we don't have to ever be realistic or literal." The world needs to be consistent with itself, not with ours.
- **It stays honest outside the game.** `time-and-gravity.md` section 2 sets out what real physics has established and what is open. What time is remains an open problem. Nothing written about the game says the theory is proven.

## 3. How the game was built up

| | Layer | Where it came from | What it must give the player | Where it stands |
|---|---|---|---|---|
| 1 | Freestyle tricks | "It was always creative freestyle trick game." | A ride that is theirs | Built and liked |
| 2 | The Director | "It started with researching the 'director' feature used in Left 4 Dead" | A world that answers what they are doing | Built on timers; following effort is next |
| 3 | Hands | "research and tests into how to design a game to have great control on a phone screen" | Control so good they forget the screen | Built |
| 4 | RPG | "fun predictable RPG items and towns/shops" | Things to work toward that behave as promised | Built; balance parked |
| 5 | The idea | "I have my own personal theory about time and i want to use that as inspiration for the games story" | A physics they can hold and test | First pass built (103 to 106) |
| 6 | The words | "I want every word in the end to be very deliberate. The text is more important than the rest of the game play." | A few lines worth carrying away | Almost all placeholder |

Stage: "I intend to add much more content to this game, at this point its more about getting the 'engine' just right."

## 4. Two claims on the player (Confirmed)

- **The ride has first claim on every moment.** Nothing interrupts it, nothing has to be read to play it, and it must be worth playing with every word removed.
- **The words have first claim on meaning.** Every mechanic that is part of the story must agree with what the words say. Where code and story disagree, the code changes.

Justin: "Yes, 'all killer, no filler' like a perfect music album."

**All killer, no filler** is the standard for everything the player meets: every line, every town, every item, every bar of music. If it would not be missed, it goes. Importance is not quantity.

## 5. The pillars

### 5.1 The ride is the player's own

- Freestyle: the player chooses what to do with every jump. Scoring rewards variety and nerve, never a set routine.
- Constant motion. The rider never fully stops. Title, pause, shop, menu and story all happen on the move.
- A collision is a real setback, and nothing makes the rider immune.
- Set the player up to succeed, but leave room to fail.
- Rules out: required tricks, prompts to press, anything that plays for the player, any stop.

### 5.2 Two thumbs, and nothing to read

- Left thumb: heavy, flip, roll. Right thumb: leap and shapes. Anywhere on their half. The two sides never affect each other.
- The shapes are turns: quarter, half and, since build 112, whole. Section 17 says why, and what is still to be measured.
- The game explains nothing in words. What a thumb does is found by doing it.
- Nothing already on screen ever changes.
- Menus are rare and one tap deep, and both thumbs keep riding.
- Comfort: nothing that covers the screen follows a single press or jump.
- Rules out: a third control, text over fast play, any feature that needs a sentence of instruction.

### 5.3 The world answers the rider (Confirmed)

- Justin: "the game gets more and more interesting and difficult the more active the player currently is. It must react quickly to the players current state of effort. It should also direct natural feeling cycles, if things are very tense for too long it should down shift temporarily so the game always seems interesting. Likewise if the player is not doing much for too long it should offer a little more interest and challenge."
- Justin: "What ever the real physics, more jump tricks is more 'higher level', that sounds fun." So jump tricks lead the measure of effort.
- Rules out: difficulty on a clock, difficulty that only rises, punishment for resting, a busy world around an idle rider.
- Section 6 says why this is the story as well as the pacing.

### 5.4 The ride surprises. The rewards never do.

- The RPG layer is "predictable": an item does what it says, a shop comes round on a rhythm, a price is a price.
- The ride is never the same twice. The two are kept apart on purpose.
- No casino. Rewards are earned and honest.
- Nothing bought lasts, and nothing bought makes the rider safe.
- More of the world opens by riding well now (score gates), not by hoarding.

### 5.5 The game is an experiment the player runs with their hands

- The idea is built into what the thumbs do, so the player meets it by playing.
- The world has laws that are real in the simulation and never stated. Finding one is the reward (section 8).
- **Hands before words** is the default: a character names an idea after the player has been able to feel it. Justin: "sounds good, but don't let this become a rule that limits us." It is a preference the story program follows, not a ban.
- Everything on screen that belongs to the story obeys the art rules in `time-and-gravity.md` section 3.

### 5.6 Few words, every one deliberate

- Justin: "most of what's written so far is just place holder text. some is good, but I want every word in the end to be very deliberate."
- "I want to be very efficient with text, but we could do a click to talk more option like other story games, it should always be quick to get back to action."
- Nothing is final until Justin wrote it or approved it.
- The words are delivered by a program that chooses what to say and when (section 10).

## 6. The Director is the idea (Confirmed in outline)

**What Left 4 Dead does.** Its Director estimates how intense the game currently feels to each player and lets that fade when things go quiet. It builds pressure until that intensity peaks, holds it briefly, then empties the world for a while before building again. (From memory of Michael Booth's 2009 talk "The AI Systems of Left 4 Dead". A web search on 12 Dec 2026 confirmed the build, peak and relax cycle and pacing as a stated goal. The slides could not be opened from the session that wrote this, so the detail is unchecked.)

**What Shape Rider took.** The same cycle and the same names: relax, build, peak, fade.

**What it left behind.** In Left 4 Dead the cycle is driven by the players' measured state. In Shape Rider up to build 106 it ran on timers. Justin's request was to give the cycle back to the player's state. Build 107 does the first part of that: effort (trick points over the last few seconds) now lifts or calms the ground, tension averaged over half a minute calls a long breath, and a long lull brings an offer. The numbers are in `docs/builds/build-107.md`. Justin played it (12 Dec 2026): "It seems to follow at the right speed. Overall the pace seems to have slowed. There are some overly long and flat areas." Build 108 answers that: doing little no longer lowers the speed asked for, the pivot is lower, the long breath is shorter, and the plain ground after a loot box or a drop is shorter (`docs/builds/build-108.md`).

**What Shape Rider adds.** Left 4 Dead measures what is done to the player and backs off. Shape Rider also measures what the player does and leans in. Two signals: effort opens the world up, strain eases it off.

**It does not brake momentum (Confirmed, build 113).** Justin, 14 Dec 2026: "We should also count momentum to unlock certain areas and track formations. Add faster tracks to high momentum, don't try to slow them down, give them enough time to react to hazards." Up to build 112 the Director held every rider to a target speed and flattened the ground under anyone faster; measured, that was about seven tenths of a skilled rider's time. From build 113 momentum earns its way out of that (fading from ×1.10, gone by ×1.35), opens faster lands, a region and bigger formations at marks of its own, and hazards are given room and sight by time, not by distance. Momentum is the second thing the world opens for, beside the Now. Both are states the rider is in, and both are lost by falling: nothing is stored.

**Why it is the story.** If time is something matter does, then where there is more matter in motion, more happens. A rider throwing tricks finds the world dense with events. A rider coasting finds it quiet. A rider who lifts both thumbs finds that almost nothing happens. One signal should drive everything that can be called "how much is happening": hazards, set pieces, coins, the field, the music, which towns are there.

## 7. The story

### The idea, cleaned up: matter, weight, time

Justin confirmed: "Ya more matter means more time."

Three words, each with one job:

- **Matter** is what a thing is made of. The hero can add matter to itself. Nobody else can.
- **Weight** is matter pressing on the Line. It needs both: matter, and the Line to press on.
- **Time** is what weight does. A clock is a weight in motion.

What follows:

- More matter on the Line, more weight, more happening. This is the left thumb.
- In the air the hero still has all its matter, but it is pressing on nothing. No weight, so nothing happens. This is why the top of a leap is still.
- What has stopped has matter and no motion. Nothing happens to it again. That is red.
- Time needs matter and space together. Neither makes it alone.

In the game's text, "matter" is the word for what the hero adds, and "weight" is the word for what is felt and what drives clocks. The lines now in the game already use "weight" this way, with one exception to rewrite: "What stops has no weight to spend" should be about motion, not weight.

### The hero (Confirmed)

Justin: "The hero is able to add matter to itself, he can flip the track and do experiments no one else can." And: "The hero should be unique and special."

- Two abilities: add matter, and cross to the other side of the Line.
- The hero is the only experimenter. Everyone else has one amount of matter and one side, so they cannot test anything. That is why the towns hold beliefs, and why they are not fools.
- A course is an experiment on what a town believes. Gold is the experiment done well enough that the town can put the belief down.

### The other side

Justin: "I don't have a clear vision for this, the underside of the track is sort of like an alternative dimension that we couldn't understand because we were trapped in 3 dimensional space but now we are starting to explore it."

What can be said so far:

- The underside is the unexplored place. The hero is the first to go there on purpose.
- It needs one law of its own that the player can find (section 8). Today it only looks different.
- **Claude's reading**, to fit "space is only one dimension": the underside is not a second place. It is the same Line from where nobody has stood. People there, and we, were trapped in a way of seeing.

### Mistakes rest on mistakes (Proposal)

Justin's aim for the end is that the player considers that a wrong early understanding bends everything learned on top of it. The towns can show this without saying it.

- Today each town holds its own separate mistake. Arrange them as a tree: a few root mistakes, and the others resting on them.
- A sketch with the towns that exist: the root is "moments are things" (Metronome counts beats so none go missing). If moments are things, they can be kept (First Bead, The Decree, Lull, Thin Place), they can lie ahead (Stair, Hush), and there can be others beside this one (The Remembering). Long Bowl is the honest one: it tells the hours by a weight swinging.
- When the player wins gold at a root, the towns resting on it change. Their keepers start to doubt, before the player has touched them.
- The player sees several beliefs fall from one. Then the game's last turn is to point that at the player.
- The second root Justin named, "imagining things as being in 3 dimensions", has no town yet.

### Conventions, on purpose

Justin: "somethings are just conventions that are obvious, it's a drawing of a circle for a hero who's freestyle 'tricks' don't actually look like anything, the bosses will be crazy random monsters or dance-offs that make no sense, the regions are just meaningless, we need to get everything else on story though."

Outside the story, and allowed to make no sense: bosses, items, regions, and what the tricks look like. Probably also the names of the powers (FLOW, MEGA, RUSH) and the belts; Justin has not said.

Inside the story, and required to agree with it: the Line, matter and weight, clocks and timers, the underside, towns and what they keep, courses, coins, red, the field, the music's pulse, and every word a character says.

### The two thumbs as time and space (Claude's reading, kept light)

The first draft proposed that the left thumb is the time half of the theory (matter makes things happen) and the right thumb the space half (a shape is a fold in the one Line). Justin: "does that make any sense?! Can we really make that works?"

An honest answer:

- The left thumb half is real. Heavy is in the simulation and the player can test it.
- The right thumb half is only a picture. Nothing a shape does behaves like a fold, and Justin has said tricks do not look like anything. One thing in the game leans that way: landed tricks make the rider faster, which could be read as a folded Line being shorter to cross.
- It can work as a private guide for art: the shape just drawn blooming around the rider as a fold in the field, which is already in the art plan. It should not be a pillar, and no mechanic should be built to prove it.

## 8. Laws the player can find

This is how the second goal in section 2 is reached. Hidden, lawful behaviour that a player uncovers by experiment is a common way games create a feeling of discovery; whether these particular laws produce it needs players.

A law of this world must be:

1. **Real.** It is in the simulation, not only drawn.
2. **The same everywhere.** No exceptions the player cannot account for.
3. **Never stated.** No character and no screen says it.
4. **Worth using.** A player who finds it rides better for it.
5. **Noticed only afterwards.** A character may remark on what the player did, never on the law.

| Law | State |
|---|---|
| In the air, nothing happens | Drawn (the field stills). Real since build 110: the weight clock stops, so a course's moment, the recharges and the wear all wait. Played 13 Dec 2026: "working" |
| More matter on the Line, more happens, sooner | Drawn (field), real for speed, and real for the clock since build 110 (heavy runs it half as fast again). Played 13 Dec 2026: "working" |
| Ride harder and more of the world is there | Real for towns (build 106) |
| Nothing is kept | Real for towns leaving at gold, and for score gates |
| Something true only on the underside | Open. One candidate: a clock is a weight falling, and under the Line down is the other way, so a course's weight rises while the hero rides underneath. A large effect that would need limits and careful balance. Not built, not tested |

## 9. Time, shown and doubted

### The player's clock

Justin: "points per minute is the most important indicator of player engagement relevant to last minute of track... real humans believe in time, so it's natural to understand time, we need to figure out a way to call this idea out using the games timers... we need to figure out ways to relate to time while suggesting its in question."

The display keeps real minutes and seconds, because the player is a person who believes in them. The game marks them as the player's belief. Three ways, which can be combined. **Proposals**; the wording is Justin's to choose.

| | What changes | Example |
|---|---|---|
| A | Every time word the game shows is in quotation marks. One typographic rule, applied everywhere. Townsfolk say time words plainly; the display and the Wayfarer never do. | `4,200 / "min"`, `0:45 "s"`, "riding at 1,000 a 'minute' or better" |
| B | The number gets the world's own name. The last minute of riding is the hero's now, and the number is how much is in it. | `NOW 4,200`; "Stair is only there for a Now of 1,000" |
| C | Someone calls it out, once. The minute is something the player brought with them. | A Wayfarer line, heard once, about the count in the corner |

**Decided, 12 Dec 2026: B. The count is the Now.** Justin: "I like 'NOW 4200', that's the idea that you can really have an elevated emotional state even without time. Even though you current state is dependant on what recently happened to you it doesn't mean time exists, this should be a core understanding for this idea."

What that settles, and what it asks of the rest of the game:

- **The core understanding (Confirmed).** What you are now depends on what just happened to you. That does not mean the past exists somewhere, or that time does. What happened is carried in you, as your state, or it is nowhere. A high Now is an elevated state, and it is fully real with no time in it.
- This is art rule 5 ("memory is carried, not stored") applied to the hero, and it is why the count needed the world's own name. A rate "per minute" says the past is a place you can measure across. A Now says how much is in you.
- **The same thing, shown twice.** The Director's effort (section 6) is the last few seconds of trick points. The Now is the last minute of them. Both are the rider's state, read at two depths. The world answers the first and the towns answer the second.
- **Built in build 107:** the corner reads `NOW 4,200`; the Herald's rumour says a town "is only there for those with a Now of 1,000 or better"; a pedlar says "Reach a Now of 4,000 and I'll have it for you"; and the Wayfarer speaks of the Now once per save, the first time it passes 1,200. All of these words are Claude's placeholders. Tune, "The count", offers A (`4,200/"min"`) and the build 106 label beside it.
- **Courses (build 110):** a course's count moved to the weight clock below, so it is no longer seconds. The words on each course still say "seconds" ("30 seconds of kickers and air"); those are placeholders and now untrue in the player's seconds, which may be the point or may need rewriting. Justin's to decide.

### One weight clock, and heavy (built in build 110; played, kept for now)

Justin, 13 Dec 2026, after playing it: "The time effects are working, it may help the story, but it might mess with game play, let's leave it as it is for now though." So it stays as built. Whether it hurts play is open.

Justin: "I don't want to penalize the player for using heavy downhill though, we could make the clocks speed up while heavy and just account for it in timed events, can we do both without too much confusion."

Yes, with one rule and one exception:

- **The rule.** The world has one clock, and it runs on the hero's weight: stopped in the air, steady on the Line, quicker while heavy. Everything in the world that counts runs on it: a course's moment, power recharges, wear.
- **The exception.** The player's own count (points a "minute") stays on real time, because it is theirs.
- **Why heavy is not a penalty.** Heavy runs a course's clock down faster while it is held, but heavy is also what builds speed, and speed is what buys air, where the clock does not run at all. The rates are set from scripted riders so that an ordinary ride lasts as long as it does now, and so that a rider who uses heavy well scores more than one who does not. If the tests show heavy costing more than it gives, its rate comes down until it does not.
- **Why it is worth doing.** It makes "in the air, nothing happens" real. A player who notices that the clock waits for them in the air has found a law of the world, and it rewards exactly the freestyle play the game is about.
- **What keeps it clear.** The clock is drawn as a weight in motion whose pace visibly changes, there is one rule with no hidden exceptions, and it sits behind a Tune switch beside today's clock.
- **As built (build 110).** The clock runs at 4/3 a second on the Line, twice a second while heavy on the Line, and not at all in the air. It runs a course's moment, the recharge of FLOW, MEGA and RUSH, and wear. It does not run the Now (the player's own count) or how long RUSH burns once lit. Measured on scripted riders: a course lasts between three quarters of its number and 1.7 times it in real seconds, 1.16 times on average for the rider who jumps at every lip; the rider who uses heavy scores about 1.5 times the one who does not (1.43 before). The clock is drawn as a bead on the course's bar: hollow and still in the air, solid on the Line, larger while heavy. Tune, "Weight clock" and "Heavy on the clock".
- **Cost.** Medal marks and every timed test must be re-run. A rider who stays in the air a long time gets a longer course in real seconds, which is intended, but the marks must be set with that in mind.

## 10. The story program

Justin on the first draft's plan for the words: "i don't even understand that, we will need to write a program that achieves the story and games goals of presenting story ideas in a smart way."

In plain terms: the Director decides what ground comes next from what the rider is doing. The story program does the same for words. **Proposal.**

- **Every thing that can be said is a small record**: who says it, the line, what the player must have just done or seen for it to fit, what must have been heard before it, and an optional few lines more.
- **The program watches the ride for those moments.** A long time in the air. Heavy held through a dip. The first time under the Line. A collision. A course won. A town left without riding its course. A long rest.
- **It waits for calm** (the build 106 rule), then says the one line that fits what just happened. So the leap line arrives after a big leap, not on a timer.
- **It keeps a budget.** A busy rider hears very little. Nothing is said twice in a sitting (it was "on a save" until build 112; see section 16).
- **It follows an order of ideas, loosely**: first what the thumbs do, then what the towns believe, then going to look, then what was found, then the other side. A line with no trigger can still be told in its turn.
- **Talk more.** A panel shows one short line. A small "more" gives the next line from the same speaker, two or three deep at most. Anything else, or a tap elsewhere, rides on. The rider is moving the whole time.
- **Towns react.** A keeper's lines depend on what the player has done: before the course, after it, after gold at the town its belief rests on.
- **All words live in one block of data**, so changing a line is never an engine change, and each line carries a mark: placeholder, draft, or Justin's.

What makes a line worth its stop:

- It is short, and nothing in it could be cut.
- Someone who lives there would say it, now.
- It points at something the player can try, or has just done.
- It leaves the conclusion to the player.
- It is not an instruction.

Today's text against that, as Claude reads it: three of the eleven Wayfarer lines are gameplay hints, the opening tells the player which thumb does what, and most town tales state the conclusion. All of it is placeholder until Justin marks a line as kept.

## 11. The music

Justin, 12 Dec 2026: "Miss Murder by AFI, is a sort of style i could write and play and record on guitar... I will write the essence of it as an original work to use as the base of the games music... For now you write the music but we should still study the 'essence' of this song and try to be inspired by it."

- The study is in `ideas-bank.md` under "Music ideas". In short: the hook is in the bass and comes first; a shuffle at about 144 beats a minute; the chorus is the first thing heard; a crowd answers the singer; quiet, then an eruption; the harshest sound is used rarely.
- All music is original. A song is studied for its ideas of form and feel. No melody, riff, bass line or lyric is copied.
- It joins the music plan in `time-and-gravity.md`: the pulse runs on weight, the band drops out in the air, and the landing is the downbeat.
- Claude cannot hear. Every music change sits behind a Tune switch, and Justin's ear decides.

## 12. Engine and content

**The engine** is everything a new piece of content inherits. **Content** is what fills it: towns, courses, items, bosses, lines, music. The engine comes first because changing it later means revisiting everything built on it.

### "Right" for each layer (Proposal)

| Layer | The engine is right when |
|---|---|
| Hands | Someone who has never played finds heavy, leap, flip and one shape within a minute, with no text |
| Ride | Every shape is worth using. A collision always costs. Nothing stops the rider |
| Director | The world follows a change in effort within a few seconds, eases off after long tension, and offers something after a long lull |
| RPG | A town, a course and an item are each a fixed list of parts that can be filled in without touching the simulation. Gates are set from Justin's real scores |
| The idea | One weight clock. At least two laws the player can find. Time on the display is marked as the player's |
| The words | The story program exists, all text is in one block, and "more" works |

### What a piece of content is

- **A town**: a name, what it keeps, what it believes and what that belief rests on, a keeper with a voice, a course, a colour that is never red, a signature in the track, a gate.
- **A course**: a named moment, one experiment the player can run on it, a clock that is a weight in motion, medal marks from play.
- **An item**: one effect that can be said in a few words, a price, a wear rate. Never immunity.
- **A boss**: anything. No rule.
- **A line**: a record in the story program.

### Order of engine work (Claude's recommendation)

1. The Director follows effort, with jump tricks leading. The display wording choices of section 9 go in the same build, since they are small. **Built in build 107 (12 Dec 2026), not yet played.**
2. The weight clock. **Built in build 110 (13 Dec 2026). Played: "working"; kept for now, with a watch on what it does to play.**
3. The story program, "more", and all words in one block.
4. A first music sketch in the new style, on the weight clock. **Built in build 115 (14 Dec 2026), ahead of item 3 because Justin picked it; not yet heard by anyone.**
5. Only now on the Line.
6. Content.

## 13. Testing any proposal

A "no" to an earlier question outranks a "yes" to a later one.

1. Does the rider keep moving, and does the player still choose?
2. Can the thumbs do it with nothing to read?
3. Does the world answer the rider, and not a clock?
4. Is the reward what the player was told it would be?
5. If it is part of the story, does it agree with the idea? If it is a convention, is that on purpose?
6. Would it be missed? All killer, no filler.
7. Is it comfortable to look at?
8. Can it be compared against today's behaviour with a Tune switch?

## 14. Still Justin's to decide

1. The name and look of the player's count (section 9: A, B, C).
2. What is true only on the underside.
3. Whether the towns should be a tree of mistakes, and what the roots are.
4. Whether some town should hold the three-dimensions mistake.
5. Whether the powers' names and the belts are conventions too.
6. Whether NES Metroid and NES Contra still stand as music references beside the new one.
7. Which current lines are good.
8. His older notes on the theory, when found.
9. Section 16: whether a sitting survives a short absence (the timer), what the end asks for, what "losing" is, and whether anything at all is kept.
10. Section 17: whether the circle and the mirror stay, at what worth, and under what names.

## 15. Works that tried something like this

From memory, as reference points:

- *Flatland* (Edwin Abbott, 1884): made readers imagine a different count of dimensions through people who cannot see past their own.
- *Einstein's Dreams* (Alan Lightman, 1992): short chapters, each a town where time behaves in one different way.
- *Braid* (2008): a game whose mechanics are its argument about time, with little text, placed apart from the action.

## 16. Always from the beginning (Justin, 14 Dec 2026)

### The rule (Confirmed)

"Can i have a game that always starts from the beginning? Of course I can. It seems so old fashioned I didn't even consider it before now. I think that's the plan." "Let's reimagine this as a game that restarts at the beginning if you ever fully close the program."

- Built in build 112: nothing is read from the phone at launch and nothing is written to it.
- "People are expected to lose a few times or most times. No cheat codes." "Starting over many times is expected and encouraged."
- "Easy to start and fun, challenging and rewarding to master. That should be the strategy right?" Yes. It is one of the oldest maxims in game design, usually credited to Atari's founder Nolan Bushnell: a game should be easy to learn and difficult to master. That is common practice, not a research finding.

### Why it fits (Claude's reading)

- It is the theory, played. "Only now" and "memory is carried and not stored" are the art rules. A game that keeps nothing keeps only what the player carries: their thumbs. The player's skill is the one thing that survives a closing, and it is the only save the theory allows.
- The game was nearly there already. Coins, levels, items and towns found never survived a closing in any build. Only records did (belt, best Now, course bests, lines heard).
- It suits "engine before content": a whole game that fits one sitting needs less content, and every piece of it is met again and again, so each must be good. That is "all killer, no filler" as a structural rule.

### What it forces (facts about the game as built)

1. **There is no way to lose yet.** The rider never stops, a collision is a setback, and nothing ends a run except closing the game. "Expected to lose" needs something to fail at.
2. **The Director eases off when the rider struggles.** That is right for the open ride, but a game that is hard to finish cannot be hard there. The difficulty has to live in fixed things: gates, courses, bosses, the end.
3. **A sitting has a length.** Everything the game has to say and show must fit in it. The nine musings now arrive six to eight minutes apart: over an hour to hear them all.
4. **Everything is met again on every run.** The opening is said on every launch. Lines must bear repeating, or change with the run.
5. **The phone can end a sitting by itself.** A page cannot tell a swipe-away from the phone discarding it in the background to free memory (assumed from how phones treat pages; not tested on Justin's phone).
6. **The Tune panel is a cheat panel.** Fine while building; a finished game would hide it.

### Proposals (none has Justin's yes)

**A. The timer is the rule's proper form.** Justin: "don't turn the power off or maybe on a timer wait too long or else you start from the beginning again." Keep what the rider carries (coins, levels, items, towns, courses, belt, Now) for a few minutes after the game was last seen. Come back inside that and the ride picks up, on fresh ground. Stay away longer and it is gone. This makes the rule deliberate instead of leaving it to the phone, and "wait too long and it is gone" is "only now" said as a rule of play. It needs the rider's state written down, which no build does yet: a build of its own. Justin, 14 Dec 2026, asked how long the wait should be: "I'm thinking more like 24 hours. But we better leave this decision till later." So his leaning is about a day, not minutes, and it is not decided.

**B. What the end asks for.** Justin: "Maybe at the end you don't make it unless every course is completed at gold or maybe better. Let's consider alternatives."

| Option | What it is | For | Against |
|---|---|---|---|
| 1. All gold | His idea as said. Every course at gold in one sitting | Clear, old fashioned, hard | One weak course blocks everything. If a course can be tried again and again, it is patience, not skill. It is also a stored record, which the theory says does not exist |
| 2. A moment had once | Each course can be ridden once a sitting (already called "a course's moment"). The medal stands | True to "only now". Real stakes | A silver in minute three ends the hope of the run, so players restart at once and see only the first minutes |
| 3. What you are now | The end opens on the rider's state: a Now held through a last course or boss | The purest fit: nothing is counted except now | Courses stop mattering unless they feed the state |
| 4. Golds are carried | A gold adds matter to the hero (he "is able to add matter to itself"). The other side needs enough weight to cross | The record becomes something carried, so the theory holds. The hero's weight can be seen | Needs a way to show weight on a ball that does not change shape |
| 5. One end, seen in depth | Anyone who opens the last town reaches the end. What it shows depends on what the rider carries | Nobody is turned away with nothing; mastery sees everything. "What is on the other side of understanding?" has more than one answer | More to write |

Claude's recommendation: 4 and 5 together, with a mark above gold for the last layer. Losing is then never "game over". It is arriving light.

**C. Where the difficulty lives.** Fixed marks for gates, medals and bosses, set against what a good player can do in one sitting. The Director keeps shaping the ride between them and never moves a mark.

**D. The length of a sitting.** First runs short and complete in themselves; a full clear by a strong player somewhere between 30 and 45 minutes. This is a guess to be set by play. The story program (section 10) should be paced to it.

**E. Whether anything is kept.** The pure answer is nothing. The one thing a player may miss is a record to beat, and the one thing the game cannot know without memory is that the opening has been heard fifty times. Justin's to decide.

### What the measurements add (build 115; scripted riders, not people)

From `docs/sitting-report.md`: 78 scripted sittings of an hour each. Facts first.

- **There is no losing to build on.** No rider fell once in 78 hours. A hit costs about two and a half seconds and half of any momentum above ×1, and four hits in ten found no momentum to take. Nothing ever takes coins or points.
- **All gold already behaves like an ending that is usually missed.** The skilled scripted rider who takes every course got gold on all nine in 3 of 12 sittings, at minutes 46 to 59. After it the game deals no town and no course. Weaker scripted riders got no medal at all in several hundred course runs.
- **The first three towns are free and the later ones come by the stall timer, not by their gates.** The skilled rider had earned the last town by minute 6 and reached it at minute 26.
- **New things run out.** The skilled rider had met 37 new things by minute 10 and 44 by minute 20, of 50 in the hour.
- **Momentum is the one thing that separates riders**, and the ground it opens is seen late and rarely.

Claude's reading, for Justin to weigh:

- Proposal B's option 1 (all gold) is closer to working than it looked. For a strong rider it already takes most of an hour and fails three times in four. What it lacks is any moment that says the sitting was lost or won. Options 4 and 5 would still be needed for everyone below that level, who today have no medal to show.
- Proposal D's guess of 30 to 45 minutes for a full clear matches what the scripted rider did (46 to 59). A first-time sitting runs out of new things at 10 to 20 minutes.
- "Losing" most likely has to be a moment the game declares (an end reached light, or not reached), since nothing in the ride itself can be lost.
- If towns are meant to be earned, the stall timer is what a strong rider waits on, not the gate.

## 17. The thumbs (audit of 14 Dec 2026)

Justin: "let's make sure we get the perfect touch screen interface, considering we don't tie critical or committed animations to tricks we should be able to have very good player interface controls." "Make the best tricks the most pleasing thumb movement. But note that the controls are really good already and the tricks are good. Maybe we could add more advanced trick combos?"

### What the code does (facts)

- The right thumb leaps on touch-down. Nothing waits for a release.
- A stroke is read from the direction of movement while the thumb moves: 28 px for the first, 16 px after a turn. A shape is known at its last turn, not when the thumb lifts.
- Four directions, and the thumb must swing more than 55 degrees off its heading to count as a turn. So a shape can be drawn as a curve; it does not need corners.
- Each touch is one shape. A longer shape pays more than its strokes: 60 times the strokes squared.
- No animation is committed, as Justin says. Nothing in the way the ball moves delays the next input.

### What research says, and how far it reaches

- One-handed phone use: the thumb does better sweeping side to side from its base (adduction and abduction) than curling and uncurling (flexion and extension), better moving outward than inward, and best near its resting posture (Trudeau and others, 2012, two papers; Xiong and Muraki, 2016). These studies used one hand, an upright phone and mostly tapping. Read from abstracts and summaries, not in full. No study was found that measures swipes by direction with two thumbs on a phone held sideways.
- Two hands: mirror-symmetric movement is the steadiest pattern, and the hands slip into it from other patterns as speed rises (Kelso, 1984; Mechsner and others, 2001). Fingers and hands, not thumbs on glass. Read from abstracts and citing papers.

### Claude's judgment

- A thumb swinging from its base draws arcs. The shapes are arcs: quarter and half turns. The straight back-and-forth, which is the curl the research rates lowest, is not a shape. So the family of shapes was already the right one, and Justin's sense that the controls are good has a reason behind it.
- By that reasoning the best trick should be the longest arc, and the longest arc is a whole turn. Build 112 adds it.
- The two half turns had no mirrors. With them added, every shape can be answered by the other thumb, and the mirror is the two-handed movement the research favours. Build 112 adds the mirror bonus.
- Which arcs suit which thumb cannot be settled by thinking. It depends on how the phone is held. Build 112 adds a log of the thumbs' real timing so it can be measured.

### Left alone, on purpose

The leap on touch-down, the stroke lengths, four directions, and the six shapes as they were.

### Worth trying later (untested ideas)

- Up-first shapes for the right thumb. Up is held for the glide today, so no shape starts with it, yet an up-and-outward sweep may be the thumb's easiest.
- A mirror made at the same instant, as a tier above a mirror made in the same flight.
- A trick timed to the weight clock, once the music runs on it.
- A shorter first stroke (under 28 px), if the log shows the first stroke is the slow one.

## 18. Bosses, the sword, guards and progress (Justin, 18 Dec 2026)

Defined in conversation on 18 Dec 2026. **Nothing here is built.** Justin's words are quoted; the rest is Claude's working-out, which he answered point by point. Parts he confirmed are marked Confirmed; parts he has not answered are marked Proposal. Every number is a guess until measured and played. He asked for no code until he has answered most of `docs/playtest-next.md` and says he is ready.

### 18.1 What he asked for

- "We need to add more and better bosses. I don't love any, the alien space ship works but it's not good enough."
- On the Mirror: "it's easy to just doing high point tricks and defeat it easily. We should make this a procedurally generated boss that scales with the current players game! It should sometimes more demand imitating it to do one of three damage points. Maybe lots of points does partial damage so it takes a lot of random tricks and more than one MEGA to do a point of damage."
- "I don't like the UFO Ark and will replace it with something better, I don't like the yellow ball weak points on long strings."
- No AI inside the game: "I mean we will figure out how to write procedurally generated tracks and bosses that feel different but not unexpected."
- "I want to change the side borders of the game to black instead of white." (Claude reads this as the bars either side of the play area on the phone; not confirmed.)

### 18.2 Different but not unexpected (Proposal, from his words)

- Each boss has a fixed skeleton that a player can learn to read.
- A planner made of rules fills the skeleton from the rider's game: the Now, momentum, what is owned, and the shapes being traced.
- Before anything is laid, every chance is checked to be reachable at the rider's speed with time to see it.
- The track can be planned the same way: named formations, with rules for what may follow what, chosen by the rider's state.

### 18.3 The Mirror

Confirmed:

- "It should suggest single tricks first to teach then 2 and 3 combo tricks." Inside one fight: heart 1 is one shape, heart 2 a combo of two, heart 3 a combo of three.
- "Make this a repeat boss that scales with the player. It can get much harder, eventually perfect maybe, loss only means back to minimum speed."
- Crashes do not heal it: "don't make crashes heal."
- When it times out: "it should do something to slow player down a lot, throw mud in your eyes or toss a nuke. I like both, Splash of mud flying from boss to hero. or precision guided missile snimation that follows a drawn trajectory dotted line and always hits the hero and draws a relatively small mushroom cloud and slows the player to minimum".
- The shapes it shows favour ones the rider has not used this sitting: "sure, but not strictly".
- The sword does nothing in the copy fight.

Proposal:

| Meeting | What a copy must match | Hearts only a copy can break | Time to watch |
|---|---|---|---|
| 1st | The shapes, any order | 0 | Long |
| 2nd | The shapes, in order | 1 | Long |
| 3rd | In order, on the right thumb | 2 | Shorter |
| Later | Longer combos, both thumbs at once | 2 | Shorter |
| Last | A perfect copy, nothing else counts | 3 | Short |

- Points chip an unsealed heart, which is sized from the rider's own best landing (about two and a half of them) so one MEGA never breaks one.
- Watch time and heart size follow the Now and momentum.
- Win: it returns a level harder. Lose: it returns at the same level. The ladder restarts each opening of the game.
- Told without instructions: it draws each shape in the air as a thumb trail does and lights the same cells on the trick card; a crack on the heart grows with each landing; points visibly fall off a sealed heart.
- Its patience is shown as a weight, a blob swelling above it that becomes what it throws.
- Claude suggested ink in place of mud (the Mirror is an ink figure, and mud is earthy), with the ink for the Mirror and the missile for the boss below. Not answered.

### 18.4 The boss that replaces the Ark (working name "the Seven"; the name is Justin's to give)

His words: "Maybe jump on an enemy then an object and it fly's towards boss and if timed good it hits. Dodge by doing tricks, how could that work? The enemies gunner is so blow away by skill that he misses." "I'd like the bottom of the boss to look like a near perfect jump ramp when it dies, maybe shaped like the number 7, when it takes damage it could rotate and fall over creating a great ramp, doing tricks does a little advantage, knock him down three time for a chance to jump high enough to finish him. then 'finish him' mode is repeat the presented combo. It could be different every time but not random".

Confirmed: five knockdowns without the sword, three with it ("5 without and 3 with is the basic idea").

Proposal:

- A tall ink figure shaped like a 7 on the Line ahead, rocking like a pendulum on the music's beat. The gunner sits in the top bar; only its shots are red.
- The gunner's aim is a dotted line that follows the rider, and it fires on the beat with a visible charge. A plain ride or plain jump is hit. Each trick stroke in the air swings the aim wide; a repeated trick impresses it less each time.
- It sends small enemies down the Line with a loose bead threaded on the Line behind each. Land on the enemy, bounce onto the bead, and the bead flies at the boss. It connects only when the 7 is rocking towards the rider. A dazed gunner rocks slower, which is the small advantage tricks give.
- Knocked down, it tips over backwards: the long stroke is the incline and the short bar the lip. Ride up it and jump; it re-forms ahead, angrier.
- After the last knockdown the finish is offered (18.5).
- On timeout: the guided missile, and minimum speed.

### 18.5 Finishers and the two endings

His words: "think of something that can be either none violent or a bloody mess." "you need the sword but you also need to perform challenge combos to unlock Mortal Kombat style finishing moves, this is how we make them different every time, present them with only one rare chance to attempt them, rewarded with excessive graphical victory. short combo to kill a guard, three part combo to finish a boss."

Confirmed:

- A finisher needs the sword and a landed challenge combo, offered once.
- A short combo for a guard, three parts for a boss.
- "If I boss is defeated but not finished it is still beaten. There is at most a momentum or trick point bonus for finishing a boss."

Proposal:

- Without the sword the fight ends peacefully (the gunner lets go of its gun and drifts off); with it, the bloody mess.
- The finisher's animation is built from the combo traced: each shape is a move (a Scoop an upward cut, a Hook a cut back, a Bowl a sweep underneath, an Orbit a full circle), so the sequence differs fight to fight with nothing drawn by hand.
- Whether "rare" means the chance is not always offered, or only that there is one attempt, is not answered.

### 18.6 The sword (Confirmed)

- "it breaks after two finishing moves on anything, lets try that", then narrowed: "There could be un armored guards or bosses that never break your sword is the only difference with armor." So: two finishers on armoured enemies break it; unarmoured ones never do. Ordinary strikes no longer wear it.
- It makes a boss fall in three knockdowns in place of five, in some fights, not in the Mirror's copy fight.
- Proposal: only a landed finisher counts against the two; a notch on the floating sword shows one is left; armour must read at a glance.

### 18.7 Guards (Confirmed)

"there's no discount for getting past guards, only for running into one while carrying a sword and now I'm saying you also have to perform a challenge trick or else you just lose a lot of speed." And on the discount: "we don't want to encourage that too much."

- No sword: running into a guard is an ordinary hit.
- With the sword: a short challenge combo is shown once. Land it: the finisher, and 25% off at the shop. Miss it: no discount, and a lot of speed lost.
- To watch when built: the ground before a wall must offer a jump to trace the combo in.

### 18.8 Losing, and the size of the game

- Asked whether "loss means back to minimum speed" is what losing is for the whole game: "pretty much".
- "I'm currently thinking this could be a fairly short game, maybe it should have a short pause time so you often restart. The game may be very short, about an hour or two. How do we make the most exciting phone game from the beginning and on repeat. It needs to be different every time and action packed from beginning to end, either tricks, gold, of fast story or fast shopping, going faster, getting powerups."
- These are his current thinking, not decisions. They bear on section 16.
- Proposal: measure "action packed" as the longest stretch of a sitting with none of his six (tricks, gold, story, shopping, going faster, a power-up), in `tests/sitting/`, and tune against it.
- Claude's reasoning, not measured: a game of an hour or two that restarts after a short pause means most players never reach the end.

### 18.9 Progress shown in shops (Confirmed)

"We need the game to show your progress and make it seem important. Some very brief progress bar showing how many courses/towns you've defeated and how many remain. It should be very brief, not interfere with action at all. Just show it during shops. Away from the shop buttons and thumb control areas." And: "beaten at gold only, part-filled for lesser medals".

Proposal for its form:

- Nine beads on a short line, one per town in order, along the top edge of the shop panel. No words or numbers. Shown only while a shop is open.
- Hollow: not reached. Ringed: reached, course not beaten. Part-filled: bronze (a third) or silver (two thirds). Solid: gold. The town being visited pulses.
- The first shop after a course is beaten, its bead fills with a small flash and a sound, once.

### 18.10 Suggested order of building (Proposal)

1. Black side borders and the progress line.
2. The Mirror.
3. The sword, guards and finishers together.
4. The Seven.
