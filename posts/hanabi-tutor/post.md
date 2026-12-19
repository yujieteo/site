---
title: Learn Hanabi with one table agreement
date: 2026-12-02
summary: Use a colour clue to tell the next player which card to play. Try it with a practice hand.
---
[Play Hanabi](/hanabi/) · [Learn through tactics](/hanabi/?mode=tactics)

Hanabi is a cooperative card game where you can see everyone’s hand except your own. Together, you must play each colour in order from 1 to 5 without running out of clues or making too many mistakes (fuses). Before you start, agree on one rule: **a colour clue to the next player means “play the newest card it touches.”** Keep newly drawn cards on the right. Every other clue simply shares information.

## Which red card?

Red needs a 2. Alex goes next and holds a red 4 on the left and a red 2 on the right. A red clue touches both. Alex plays the rightmost match, the 2, and scores.

Swap those two cards and the same clue would make Alex play the 4 too early, costing the team a fuse (a mistake token). Tap a teammate’s card to test a colour or number clue—if the tutor spots a risk, you can change your move before committing.

For another way to set up a play, turn on **Number play clues** in Table settings before anyone moves. Suppose Alex holds a playable blue 2 in the second slot from the left and a newer blue 3. A 2 clue asks Alex to play if it touches only that blue 2. This agreement works for 2s, 3s and 4s outside the oldest (leftmost) slot.

With three or more players, you can also agree on **Colour play clues to anyone**. Suppose red needs a 2 and Alex goes after Sam. You clue Alex red. Alex remembers “my rightmost red is a 2.” If Sam plays red 2 first, Alex can discard theirs.

Does extending colour play clues to everyone actually help? Across 1,024 five-player bot games played on the same deals with and without the rule, the average score rose from 18.93 to 19.76. The bots left fewer winnable points unplayed (3.51 per game versus 4.16), though they did accidentally discard more playable 5s—cards that have only one copy in the deck. You can practise this rule in the three-player clue exercise before using it at your table. Whenever a unique card (“last copy”) is discarded, the tutor’s review highlights what warning signs were visible beforehand. [Replay the lost fives](https://github.com/yujieteo/hanabi-tutor/releases/download/v1.21.0/five-loss-replay-audit.zip). [Download the paired deals and comparison](https://github.com/yujieteo/hanabi-tutor/releases/download/v1.21.0/colour-agreement-benchmark.zip).

On the last round, each teammate has at most one play left. In a five-player replay, Dara could already play Blue 5. Cluing Bea’s White 2 let both players score. Giving the same clue to Dara left Bea without a play. [Try the two clue decisions](/hanabi/?mode=recipient). [Compare both finishes](https://github.com/yujieteo/hanabi-tutor/releases/download/v1.23.0/clue-timing.zip).

## Can I discard it?

Discarding earns a clue. If blue is at 3, a blue 2 is safe to discard. A blue 4 is still useful. Check the discard pile: if the other blue 4 is there, losing this one also puts the blue 5 out of reach.

Before giving a clue, check whether your teammate already knows what to play. A number clue can sometimes identify two different scoring cards at once. With one turn left and two fuses, try for a point if you can: a miss leaves the team’s score intact.

Choose **Try a discard** to practise counting copies without spending a turn. After the game, the same button finds a discard question from one of your turns when possible. The odds and rankings in the play log let you compare what you could know then with what worked on that deal.
