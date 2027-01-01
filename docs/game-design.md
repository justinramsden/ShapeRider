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
4. A first music sketch in the new style, on the weight clock. **Built in build 115 (14 Dec 2026), ahead of item 3 because Justin picked it. Heard by him on 19 Dec 2026 and rejected (section 19.2); the older music is to be the default again.**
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
- "I want to change the side borders of the game to black instead of white." (Claude reads this as the bars either side of the play area on the phone; not confirmed.) **Built in build 117** on that reading: the page behind the picture is black. On an iPhone those bars take the page's background colour (checked in WebKit's source, where the colour is the `body`'s laid over the `html`'s); that his are those bars is still the guess, and only his phone can show it.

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

**Taken out in build 125** (Justin, 21 Dec 2026: "The runner is too small, and I didn't understand the bead part"; "Remove the seven for now, I still like the idea of the boss becoming a ramp, but nothing else"). The dragon of build 125 follows the Mirror in its place: it lays a ramp and a bed of fire, has learned the rider's last jump, and only a shape it has not seen hurts it (one, two, then three new shapes); beaten, its back is a ramp. See `docs/builds/build-125.md`. Build 127 changed its rule at his word ("just say you have to score over x points for 3-5 jumps"; "the dragon just flys off when defeated"): the landing over the fire must beat a number shown, four times, and the fallen-dragon ramp is gone. See `docs/builds/build-127.md`. **Taken out in build 129** (Justin, 1 Jan 2027: "The dragon isn't working out. Let's abandon the dragon now"). What he liked in it: "it does good at making a ramp and laying out a proportional length of fire based on your speed".

**Built in build 124** (20 Dec 2026, "Build it with your picks"), simpler than the proposal below in three ways: the bead always strikes once touched (no rocking toward the rider to time); the bead is dropped by the stomped runner where the bounce comes down; and the finish is not offered yet. See `docs/builds/build-124.md` for what it does.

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

### 18.9 Progress shown in shops (Confirmed; built in build 119 without the flash, the sound or a pulse)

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

## 19. Justin's play of build 116, and his answers (19 Dec 2026)

Justin played build 116 on his phone many times and answered the list in `docs/playtest-next.md`. **Nothing in this section is built.** His words are quoted as he wrote them. "Checked" marks a fact Claude verified in the code or by measurement on 19 Dec 2026. "Proposal" marks Claude's working-out, which he has not answered. He had asked (18 Dec 2026) for no code until he had answered most of the list and said he was ready when asked. He has now answered most of it. He was asked on 19 Dec 2026, and code waits on his word.

### 19.1 The report covers one opening only

"I played many times before I closed and reopened and reset the game many times. If the following report contains only stuff about the most recent playthrough it does not reflect my actual experience."

It does contain only the most recent. Since build 112 nothing is kept between openings, so Copy settings can only know the opening it was pressed in.

```
build 116, view 712x375, visible 712x375 at 0,0 scale 1, scrolled 0,0, home screen app, changed from defaults: sound.mxWeight, music notes edited | challenge 1, cycle 1, gravity 1400, heavy 1.9, spring 620, hold 1, spin 7, float 0.45, rail 1 | belt BLUE, belt points 83464, minutes played 7.8, best per minute 20026, sound {"on":true,"musicOn":true,"music":0.5,"sfx":0.7,"tempo":1,"bright":0.8,"soft":0,"echo":0.25,"lift":0.3,"mxIdle":true,"mxTown":true,"mxFill":true,"mxDrive":true,"mxBar":true,"mxBowl":true,"mxPend":true,"mxWeight":false,"mxStroke":true,"mxAnswer":true} | skill 1.00, coins 155, style 83449, falls 0, hits 2, ultras 17, rushes 7, loot 1, yo-yos 0 (0 points), forks 4, boosts 3/3, grind tricks 9, levels 1/1/2, time 1169s | momentum x1.41, most x1.52 | thumbs in the air: L scribble 26 (61 ms a stroke), R Bowl 34 (62 ms a stroke), R Cup 7 (68 ms a stroke), R Flick 53 (88 ms a stroke), R Fold 7 (80 ms a stroke), R Halo 6 (88 ms a stroke), R Hook 19 (88 ms a stroke), R Kick 25 (88 ms a stroke), R Orbit 42 (73 ms a stroke), R Scoop 63 (54 ms a stroke), R Wrap 9 (80 ms a stroke), R scribble 38 (92 ms a stroke)
```

What it shows, for that one opening:

- His phone's view is 712 by 375.
- Best per minute 20,026. The scripted "skilled" rider of `docs/sitting-report.md` reaches about 4,000. The scripts understate a real player by about five times, so any mark set from them is low for him.
- Momentum ×1.41 when copied and ×1.52 at most. The scripts are above ×1.4 for 0.4% of a sitting. He does reach the ground that momentum opens.
- The weight music was off and the music notes had been edited.
- Right thumb in the air: 303 traces, of which 38 (about one in eight) were read as no shape. Most used: Scoop 63, Flick 53, Orbit 42, Bowl 34, Kick 25, Hook 19. Least: Wrap 9, Cup 7, Fold 7, Halo 6.
- Left thumb in the air: 26 traces of two strokes or more, and none was read as a shape. Whether he was trying shapes with it is not known.
- Checked: the two clocks in the report count different things. "time 1169s" is the game's clock since that opening, 19.5 minutes, and it runs through shops and panels. "minutes played 7.8" counts only minutes with a thumb on the screen in the last five seconds and no panel open. So about 12 minutes of that opening went on panels and pauses. Most likely the note pad; that is an inference.

Proposal: a tester's log that outlives closing the game, so that Copy settings can report every opening since the build arrived (how long each lasted, the best Now, the medals won, how it ended). It is a tool, like kept sound edits, and is not progress.

**Built in build 117.** A run is an opening, a Restart or a Reset progress. Each leaves one line: when, the build, the view, how long it lasted and how much of that was played, the best Now, the most momentum, style, coins, belt, towns, courses and golds, bosses beaten of those met, falls, hits, how it ended and where the rider was. The last 40 are kept on the device (`shapeRider.log`) and Copy settings copies them after the report. Nothing in the game reads it, Reset progress leaves it alone, and a new build does not clear it. `tests/log1.js`.

### 19.2 The music (questions 1 to 6, and the note pad)

- 1 (the band stops in the air and one note hangs): "the music is jarring and hard to follow when its effected by big air jumps."
- 2 (the hit on landing): "landing hits but is part of the jarring feeling."
- 3 (each stroke plays a note): "didn't notice that, just listened for it, the music is too weird to judge anything."
- 4 (the bass line on the phone's speaker): "ya, easy to hear unless your grabbing lots of coins or likely some other sound effects."
- 5 (the shouted notes after a clean landing): "don't like the current music"
- 6 (does the guitar sound like a guitar): "yes like a old video game trying to make a guitar sound."
- The note pad: "The note pad works, it's difficult to use on my phone and not a fun way to write music, lets abandon ideas of generating music within the game. The previous music was pretty good most of the time, set the defaults back to the earlier build and remove any tuning options that I don't likely need anymore."

What follows:

- The music of build 114 is the default again. **Built in build 117.**
- The weight-clock music as built in 115 was heard and rejected. The idea behind it (`docs/time-and-gravity.md` section 5 item 3, `docs/world-concept.md` "No world pulse") should not be tried again in this form: music that stops and restarts with every jump is hard to follow for a rider who is in the air much of the time.
- Claude reads "generating music within the game" as writing music inside the game, the note pad. The older music is also made by the game from notes, and he likes it. Proposal: take the weight music and the note pad out of the file altogether, with their tests and their words, since nothing else depends on them. Confirmed (19 Dec 2026: "music: that's correct") and **built in build 117**: both are out, and the sound code is letter for letter that of build 114. `tests/sound1.js` checks that the music keeps its count in the air as on the Line.
- How he will write his own music, now that the pad is dropped, is open.

### 19.3 Towns, forks and prices (questions 7 to 11)

- 7 (First Bead, The Decree and Long Bowl in order, each followed by its fork): "yes"
- 8 (the fork about 12 seconds after a stall): "It may be too long"
- 9 (a road rising from below: you keep your own, and a jump takes the upper one): "Ya, I don't love it yet, try this: project your path with a faint orange dotted line showing your current trajectory on approach to the track fork."
- 10 (the Pedlar's stop with the fire and no wall): "We will add something to this part from recent ideas"
- 11 (two shields for 700 coins in all): "i like these prices for now"

Checked: the fork is dealt no sooner than 8 seconds after the shop closes (`FORK_SOON`), and then when the ground allows.

**Build 117:** the course is due 3 seconds after the shop closes, not 8. Measured with the scripted riders (`tests/soon1.js`): the foot of the climb is reached 8 to 10 seconds after leaving at the middle (it was 15), never inside 5, and the road is chosen at about 14 to 16 (it was 19 to 21). Due after 5 or after 4 both measured 12 to the climb, so 3 was the first step that changed much. The number is Claude's guess and is not played.

**Built in build 117** (Tune, `Dotted path at a fork`, on; not yet played). From 3 seconds before the branch point, by time at the rider's speed, until the game has chosen the road, small orange dots show where the rider is going as things stand. On the ground they run ahead along the road the rider stays on. In the air they are the arc of the flight, down to where it lands and on along that road; heavy and float move the arc at once. The dots stand still in the world, fade in and out, and are drawn under the Line, the coins, the hazards and the rider. The orange is `#f5821f` at six tenths strength: 36 degrees of hue from the hazard red, and paler.

How it knows: the page keeps a copy of the simulation's rules of motion (`fpTrace`) and rides ahead by them; the simulation is untouched. `tests/path1.js` rides 720 forks and compares: in the run for the build note a road was foretold for 704 of 717, and it was the road taken in 704 of 704. Where it cannot tell (a loop or drop on the way, a gap, a creature or loot box near the flight, a leap after a trick landing, a power or a rail) it shows nothing. The copy is a standing cost: a change to how the rider rides, leaps, flies, lands or is put on a road must be made in both places.

A limit, measured on the page at 712 by 375: the track is laid only a little past the edge of the screen, so at momentum ×1 a fork exists 2.8 to 4.6 seconds before its branch point, and at about 1,500 px a second only 0.5 to 1.6 seconds before it. The line cannot come up before the fork does. This belongs with 19.4 (question 15) and the speed-band work.

The colour, the strength, the size of the dots and the 3 seconds are Claude's choices.

Which recent ideas go to the Pedlar's stop is not said.

### 19.4 Momentum and speed (questions 12 to 16)

- 12 (momentum past ×1.35: freer, or out of control): "upto that speed is fun."
- 13 (time to see each hazard at speed): "Spikes are sometimes hard to react to but its about right speed"
- 14 (did the ground and colour change with momentum): "I didn't notice that was the cause. Is that the only thing that currently changes the colour of the track? we should change the colour and look of the track a lot and craft some more unique and interesting track shapes, build a feeling of advancing to new lands/levels."
- 15 (the picture is smaller at very high speed): "Over 1.5 or 1.7 something around there, it gets crazy fast, we need to add more hazards that slow at high speed, but we must keep everything possible to avoid if your paying attention and careful and react fast. We should develop the speed bands further, it's working and could be improved a lot."
- 16 (is the pace right when riding normally): "yes lower speed feel right."

Checked, in answer to his question: no, momentum is not the only thing. The Line's colour and the paper's colour come from the region the rider is in (`LOCS`). Five regions are dealt from a shuffled deck, each a minute or two long: meadow (dark ink), dunes (brown on sand), peaks (indigo), terraces (green) and hollows (purple). A sixth, the Reach (teal), is the only one opened by momentum, at ×1.4. A course has its own bolder line on warm paper, and a rail has its own colour. So the colour changes often, but by shuffle, and it says nothing about how far the rider has come.

How this sits with his rule of 14 Dec 2026 ("Add faster tracks to high momentum, don't try to slow them down, give them enough time to react to hazards"). Read together: the ground still never brakes a rider. Above about ×1.5 more hazards appear, every one of them avoidable by a careful rider who reacts fast, and it is hitting one that slows. To be confirmed.

Proposal: lands that come in an order, not from a shuffle. Each land has its own line colour and width, its own paper, its own marks threaded on the Line and its own track shapes. A new land opens as progress is made (the same progress the line in shops shows, 18.9), so that reaching one is an arrival.

### 19.5 Bosses and speakers (questions 17 to 19)

- 17 (the camera when a boss comes: still jarring): "sometimes"
- 18 (the Ark: is all of it visible): "I think so, i fought it at least once, it doesn't show up in the first 20 -30 minutes, ark is UFO right?"
- 19 (does a boss's first warning reach you in time): "way too early unless that's the point, I don't want to be slowed down by an NPC unless there's another reason for it, put them in towns, before or after teh shop."

Checked: yes, the Ark is the ship with the three gold hearts. Bosses come in a fixed order, the Knot, then the Mirror, then the Ark, with a long gap after each, so the Ark is the third one met. That fits 20 to 30 minutes.

Checked: a boss's first warning is a panel from the Herald, shown at a calm moment. While any panel is up the game holds the rider in a resting state, and the boss is not dealt until the panel has been read.

What follows (his rule; not yet built): no speaker holds or slows the rider on the open Line. Speakers talk in towns, before or after the shop.

Proposal: on the Line a boss is announced only by the banner that a second meeting already uses (`THE KNOT AHEAD`), which holds nothing. The Herald's warnings and rumours and the Wayfarer's musings are said at a town stop, one at most per stop. Whether the Wayfarer's opening line at the very start stays is not answered.

### 19.6 The screen (questions 20 to 23)

- 20 (the background over a whole sitting): "current is ok, we need to work on this more at some point"
- 21 (FLOW, MEGA and RUSH at the new size): "I like this size but it blocks the "t" in best on my phone, would larger phones not block that letter?"
- 22 (the torch and the sword floating by the ball): "It's not bad, leave it for now"
- 23 (the background trial): "i played around with back grounds, it hurts my head"

Checked by measurement, in answer to his question (a desktop browser set to phone sizes; a phone's own font moves the numbers a little). With numbers like his (155 coins, 2,500 trick points, a Now of 9,000, best 20,026) the words `best 20,026` end 371 px from the left edge:

| Screen width | Button size | FLOW starts at | `best 20,026` |
| --- | --- | --- | --- |
| 667 | ×1.15 | 330 px | under FLOW by 45 px |
| 700 | ×1.15 | 363 px | under by 12 px |
| 712 (his phone) | ×1.3 | 333 px | under by 42 px |
| 740 | ×1.3 | 361 px | under by 14 px |
| 780 | ×1.3 | 401 px | clear by 26 px |
| 812 | ×1.3 | 433 px | clear by 58 px |
| 844 | ×1.3 | 465 px | clear by 90 px |
| 932 | ×1.3 | 553 px | clear by 178 px |

- So yes: on phones about 780 wide and over, the letter is not blocked.
- His phone, at 712, is just over the 700 line where the buttons take their largest size.
- The row grows with the numbers. With 1,550 coins, 25,000 trick points and a Now of 19,000 it is 23 px longer, and only just clears at 780.

Proposal: the row must not run under the buttons at any width. Since build 112 "best" is only the best of this opening, so it can leave the riding screen and be shown in the shop beside the progress line.

**Built in build 117:** `best` is off the riding row. While a shop is open it is shown under the row, at the left, until the progress line of build 118 takes it in. The rest of the row can still reach the buttons with very large numbers; that is for build 118, when the row is redone.

### 19.7 The thumbs (questions 24 and 25)

- 24 (the new shapes: natural, or by accident): "I can mash the right thumb and score tricks about half or a third of the movements, you do have to lift your thumb every time so it isn't totally mindless and it feels like you could get way better at it, you can practice the same combo and keep doing over and over, does the point reduction apply to repeating the same tricks as your last jump? can we remember two back, so you need to master at least 3 linked combo tricks to score perfect points fast."
- 25 (the MIRROR bonus for both thumbs): "didn't notice"

Checked, in answer to his question: yes, but shape by shape, not jump by jump.

- The game remembers the last six shapes traced, each thumb's apart (`r.recent`).
- A shape is worth its full points the first time it is among those six, then 50%, 25%, 10%, 5%, and then nothing (`DEC`).
- Repeating one three-shape combo every jump pays 100%, then 50%, then 25% from then on.
- Spins, rolls, time in the air and the two-hands bonus are never reduced.
- Nothing on screen shows the reduction. The flash after a landing lists each shape at its full worth.
- Six shapes is two jumps of three. So full points on every three-shape jump today needs nine different shapes in rotation, out of the ten the right thumb has. That is a much harder ask than his, and nobody is told of it.

**Built in build 120** as agreed on 20 Dec 2026 (order counts; a quarter for the last jump's combo, half for the one before; a shape repeated inside a jump is worth less; powers keep the older rule; the banner shows the cut), behind Tune `Repeats counted by jumps`, on. The text below is the proposal it came from.

Proposal (his idea, worked out): compare jumps, not shapes. The game remembers the combos of the last two jumps. A jump whose combo matches either of them pays less. A rotation of three different combos always pays in full, and the three may share shapes. Open: whether the same shapes in another order count as a different combo. This changes every score in the game, so the towns' marks, the courses' medals and the powers' own trick plans all have to be measured again with it.

### 19.8 Starting over, and the towns further in (questions 26 to 30)

- 26 (starting from the beginning at each opening): "Still not decided on this"
- 27 (how long was your sitting, and why did you stop): "What?" The question was unclear. It is asked again in plainer words in `docs/playtest-next.md`.
- 28 (do the later towns open when they should; is Lull reachable): "I don't remember the town names but I think i saw them all and got to the point where no matter how high your Now or coins was all I'd see is the Peddler."
- 29 (after a gentle stretch the later towns are gone until you ride hard again): "the requirements should be much higher and we should communicate this more clearly."
- 30 (the gate marker `▸ 1,000` in the corner): "I didn't really notice, maybe we should change something a little."

Checked: the six later towns ask for a Now of 1,000, 2,000, 3,000, 4,500, 6,000 and 8,000 (`TOWN_NEED`); the first three ask for nothing. His best was 20,026. A town whose course has a gold medal is gone, and when no town is left every stop is the Pedlar. `docs/sitting-report.md` found the same in 3 of 12 scripted sittings, at minutes 46 to 59.

So what he describes is most likely the game running out: gold on every course, and then nothing but the Pedlar. Not confirmed, because the report does not list medals. If so, he reached the nearest thing the game has to an end, and the game did not mark it in any way. This bears on section 16.

Proposal:

- Marks several times higher, set against his own play and not the scripts'.
- The next town's mark shown where he will see it: under the next bead of the progress line in the shop (18.9), and a brief signal on the Line at the moment the Now crosses it. The small marker in the corner goes.
- When the last course is beaten, the game says so. What it says and does is the open decision of section 16.

### 19.9 The Tune panel (Confirmed 19 Dec 2026: "Tune Panel: removing a lot of things is correct"; built in build 117 but for two)

The panel has 49 switches, 11 choices and 17 sliders. Claude's split, for him to change:

**Take off the panel, fixed as they are today, because his answers settle them (41):**

- Music (10): the weight music's three (`Music on the weight clock (sketch)`, `Trick strokes play notes`, `The band answers a landing`), which go with the weight music itself; and the seven trials of the older music, all left on (`Idle line octave up`, `Town music`, `Wall drum fill`, `Driving music`, `Change on bar lines`, `Each town's own music`, `Pendulum bass note`).
- Background (6): `Gentle field`, `Field grows with tricks`, `Rings`, `Field lines`, `Field marks`, `Field by region`. His chosen background of 14 Dec 2026 stays; the trials are the ones that hurt.
- The Director (5): `Director follows effort`, `Livelier calm (build 108)`, `Shorter plain runs`, `Eases off after long tension`, `Offers more after a lull`.
- Towns (14): `Towns open by score`, `Towns in price order`, `Courses wait in line`, `Quick course fork`, `Towns hang three coins`, `Town name at wall`, `Town header in shop`, `Course line after shop`, `Town keepers`, `Shield always in stock`, `Cheaper shields (200, 500)`, `The count`, and, when what replaces them is built, `Speakers wait for calm` and `Show next town's gate`.
- Momentum (3): `Momentum is not braked`, `Momentum opens faster ground`, `Room and sight for hazards at speed`.
- Thumbs and screen (3): `More shapes (Cup, Fold, circles)`, `Sword and torch float beside the ball`, `Power buttons`.

**Keep, because the question is still open (10):** `Start from the beginning` (26, undecided), `Jump to take a road from below` (9, not loved yet), `Pedlar rides alone` (10), `Boss camera` (17, "sometimes"), `Mirror bonus` (25, not noticed); and five that are under watch or that he has not been asked about: `Weight clock`, `Weight runs the clocks`, `Heavy on the clock`, `Pendulum rod`, `Long low gravity`.

**Keep, because they are tools:** `Trick card`, `Director readout`, `Story text`, `Sound`, `Music`, `Scenery`, `Background`, `Next town`, `Buttons`, every slider, and the buttons at the bottom.

How: take the switches off the panel first, with the game fixed at today's settings. Clear out the unused code behind them in a later, quiet build with the whole check list, because deleting code paths is where accidents happen. The weight music and the note pad are the exception: they are recent, stand alone, and can go at once.

**Built in build 117:** 39 of the 41 are off the panel: the weight music's three with their code, and 36 with their values fixed where they were. `Speakers wait for calm` and `Show next town's gate` stay until build 118 builds what replaces them. One switch was added, `Dotted path at a fork` (19.3). The panel now has 17 switches, 5 choices and 17 sliders, and `tests/tune1.js` holds the list: it fails if a control is added or lost without the list being changed, if a control is not named by Copy settings when changed, or if Reset to defaults does not put it back. The code behind the 36 is still in the file.

### 19.10 Suggested order of building (he said "Start editing code" on 19 Dec 2026; replaces 18.10)

1. **Build 117, set back and clear out. Built 19 Dec 2026** (`docs/builds/build-117.md`). The older music as the default, with the weight music and the note pad gone. The Tune panel cut down (19.9). Black side borders. "best" off the riding row. The fork sooner after a shop, with the dotted path on the approach. The tester's log across openings.
2. **Build 118, towns and scoring.** The progress line in shops. Marks much higher and clearly shown. Speakers only in towns. The repeat rule by jumps. All of it measured again, since the numbers move together.
3. **Build 119, the Mirror** (18.3).
4. **Build 120, the sword, guards and finishers** (18.5 to 18.7).
5. **Build 121, the boss that replaces the Ark** (18.4).
6. **After that:** lands in an order, with their own colours, looks and track shapes; the speed bands, with more hazards at high speed that can all be avoided.

What was built after 117 did not keep to these numbers. Build 118: black edges and higher town marks. Build 119: the progress line. Build 120: the repeat rule by jumps (off again from 121). Build 121: time in town costs. Build 122 (after his play of build 120, 20 Dec 2026): bosses take their turn, towns further apart, more hazards, each behind a Tune switch (`docs/builds/build-122.md`). Still to build from this list: marks clearly shown, speakers only in towns, the Mirror, the sword and finishers, the boss that replaces the Ark, the lands.

## 20. Justin's play of build 122, and his answers (20 Dec 2026)

He played build 122 for 17 minutes (four towns, three courses at gold, two of three bosses beaten, eight hits, best 33,451 a minute) and answered the list in `docs/playtest-next.md`. His words are quoted; the rest is Claude's record of what was done.

### 20.1 What he said first

- Of a screenshot on a course with a pale frame inside the black edge: "that bright border is what I wanted to show you. Seems it's inverting the border colour, it would look better if it stayed black." (Fixed in build 123. A course inverts the picture's colours, and the black edge was inverted with it.)
- "In general the pace of the game feels better now."
- "I did go a long time without seeing a shop, maybe we should force a Peddler after a time if there's been no town?"
- "There where several times where I went down an extremely fast downhill section and then an NPC appeared, I'd like to move all or most of the NPCs into towns or before or after Peddlers or have the track naturally slow for a deliberate pause rather then just throwing them in at a fast part of the track."

### 20.2 His answers, by the numbers of the list he was given

1. Bosses: "Boss encounters seem about right. The Ark is very difficult, and I don't like it very much, this is the first one to replace."
2. Towns: "Right for towns but we should add peddlers in between."
3. Hazards: "the hazard frequency is much better now. The double spikes sometimes appear without enough warning, it's not too bad but maybe a little more space and less fast down hill before them would be better."
4. Time in town costs: "seems fair".
5. The progress beads: "yes".
6. The music: "yes".
7. The Tune panel: "haven't checked".
8. The dotted path: "it works well, it starts maybe a bit too early. It's looks like coins at the fastest speed with the camera very wide."
9. The fork three seconds after a shop: "it's fast but it does make it feel tied to the town which seems good."
10. `best` only in shops: "seems fine."
11. How long he plays: "I tend to play when real world things may interrupt me, I'm not sure what a usual time would be."
12. Gold on every course when every stop became the Pedlar: "yes".
13. Tracing shapes with the left thumb in the air: "no, why?" (Claude asked because the log showed left-thumb traces that read as no shape; they were not attempts, so nothing is wrong.)
14. The boss camera: "wasn't bad on last playthrough".
15. Why he closes and reopens: "real world interruptions".
16. Momentum (the ground never brakes; above about ×1.5 more hazards come, all avoidable; hitting one is what slows): "true". **Confirmed.**
17. Speakers: "NPC's are not only in towns, wayfarers opening line remains."
18. The Mirror's attack, the missile, the finisher's chance: "I don't know, we need to build more bosses."
19. What goes to the Pedlar's stop: "all the extra data that's in towns, beads and best. What else is there?" (The beads and `best` already show at every stall, the Pedlar's included.)
20. The keepers' greetings of build 101: "I have not noticed or recall adding my own wording." They stay marked placeholder.
21 to 23. The end and losing, what is kept between sittings, how long a sitting is: "still not sure" to each.

### 20.3 What build 123 did with it

See `docs/builds/build-123.md`: the black edge on a course; a Pedlar half way between towns; speakers wait for a stop, with a boss announced by banner and the Herald telling of the next boss at a stop; more run-in before spikes; the dotted path later and in slivers. Settled and no longer questions: the boss clock, the distance between towns, the hazard frequency, time in town costs, the progress beads, the older music, the fork after a shop, `best` in shops, the momentum rule. Next to build by his words: the boss that replaces the Ark, and more bosses.
