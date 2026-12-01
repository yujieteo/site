---
title: Learn Hanabi with one table agreement
date: 2026-12-02
summary: Practise giving a clue that tells a teammate which card to play. A tutor explains your choice before you commit it and lets you replay the turn afterwards.
---
[Play the Hanabi tutor](/hanabi/). Start with one human and two bots, or set up a table for two to five people.

You can see everyone’s cards except your own. Suppose the next player holds two red cards. A red clue must point to both. How do they know which one to play?

The tutor starts with one agreement you can take to a real table. **When you give the next player a colour clue, they play the newest card it touches. Every other clue just gives information.** Everyone puts new draws on the right, so the newest match is the rightmost one.

## Try a turn

The team is building five stacks, each from 1 to 5. Suppose the red stack already has its 1. Alex plays next. You can see a red 4 in Alex’s second slot and a red 2 in the fourth. Before you give the clue, name the slot Alex will play. Will it score?

A red clue touches slots 2 and 4. Alex plays slot 4, the newer match. It holds the red 2 the stack needs. If the cards were the other way round, the same clue would send the red 4 into a stack waiting for its 2 and cost a fuse.

Select **Guide my first move** to see what this agreement suggests on your actual deal. The tutor explains its choice before you commit. To try your own clue, choose a teammate and a rank or colour. To play or discard, select a card in your hand. **Confirm move** takes the turn.

## When to discard

Discarding recovers one clue token. Start by looking for a card that has already scored. If the blue stack is at 3, a known blue 2 is safe to throw away. A blue 4 needs a different check. There are two in the deck. If one is already in the discard pile, losing the other also puts the blue 5 out of reach. Open **Which slots are safe to discard?** to see the risk when you know only part of a card’s identity.

## Read your result

After the game, pick one of your highlighted turns in the play log. **Without hindsight** asks which move scored best on average given what you could see. **With hindsight** replays the choices on the actual deal. A discard can turn out harmless even when it was a poor bet.

The **Human table** uses the same agreement with two through five players. For a different game, select **Algorithmic table** before the opening move. With three or more players, it uses a shared numerical code that lets one clue narrow a card in every teammate’s hand. The computer’s ranks estimate final scores under the selected agreement. The human table is the one to practise if you want to teach the rule to friends.

## Play again

[Open the practice table](/hanabi/). For your second game, give your own first clue. Before you confirm it, name the card you expect your teammate to play.

The tutor uses written suit names and shapes as well as colour. You can operate it with a keyboard and open card details to read all the possibilities. You can [download the game for local hosting](https://github.com/yujieteo/hanabi-tutor/releases/latest/download/hanabi-tutor-static.zip) or use the [source and Docker instructions](https://github.com/yujieteo/hanabi-tutor). The tutor is licensed under GPLv3. [Hanabi Live](https://github.com/Hanabi-Live/hanabi-live) was an interface reference.
