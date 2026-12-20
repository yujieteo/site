### Strict dominance elimination is order-independent and keeps all Nash equilibria

**Remember:** Deleting strictly dominated strategies never removes a Nash equilibrium and terminates independently of order.

*True by definition.* Rank \#1494. MSC 91A06 (n-person games, n&gt;2), 91A10. arXiv cs.GT, econ.TH. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In an n-player strategic game, a strategy s<sub>i</sub> is strictly dominated if another strategy (pure or mixed) gives player i a strictly higher payoff against every profile of opponents' strategies. Iterated elimination repeatedly deletes strictly dominated strategies from the surviving action sets.

**Problem.** In any finite n-player game, iterated elimination of strictly dominated strategies terminates at a unique surviving subgame regardless of elimination order and preserves the exact set of Nash equilibria.

**How the definition helps.** A strictly dominated action can never receive positive weight in a best response, so no Nash equilibrium is ever deleted, and any action dominated before another deletion stays dominated afterward, making the deletion operator monotone and order-independent (our own). When payoffs are only weakly dominated, elimination order can change the surviving equilibria (our own).

**Wikipedia:** [Strategic dominance](https://en.wikipedia.org/wiki/Strategic_dominance). It says: “In game theory, a strategy A dominates another strategy B if A will always produce a better result than B, regardless of how any other player plays.”

**Sources:**

- Drew Fudenberg, Jean Tirole, Game Theory (1991)
- Martin J. Osborne, Ariel Rubinstein, A Course in Game Theory (1994)

### Finite perfect-information trees let backward induction prove determinacy

**Remember:** Finite height and singleton information sets let backward induction label every tree node win, loss, or draw.

*True by definition.* Rank \#1801. MSC 91A18 (Games in extensive form), 91A46. arXiv cs.GT, math.CO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite two-player zero-sum game of perfect information is a finite rooted tree where players move alternately with full knowledge of all prior moves, no chance moves occur, and every leaf is labeled as a win for player 1, win for player 2, or draw.

**Problem.** Zermelo's theorem states that in every finite two-player alternating game of perfect information, either player 1 has a winning strategy, player 2 has a winning strategy, or both players have strategies guaranteeing at least a draw.

**How the definition helps.** Because the tree has finite depth and no hidden information couples distant nodes, induction from the leaves upward assigns each node the optimal outcome achievable from its children, directly constructing the pure strategy (our own). Removing finiteness or perfect information breaks backward induction and requires determinacy axioms or mixed strategies (our own).

**Wikipedia:** [Zermelo's theorem (game theory)](https://en.wikipedia.org/wiki/Zermelo%27s_theorem_%28game_theory%29). It says: “It says that if the game cannot end in a draw, then one of the two players must have a winning strategy (i.e. can force a win).”

**Sources:**

- Ernst Zermelo, Über eine Anwendung der Mengenlehre auf die Theorie des Schachspiels (1913)

### A pure saddle point equates maximin and minimax directly

**Remember:** An entry that is smallest in its row and largest in its column immediately forces maximin to equal minimax.

*True by definition.* Rank \#2243. MSC 91A05 (2-person games). arXiv cs.GT, math.OC. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a two-player zero-sum game with payoff function f(x, y), a pair (x\*, y\*) is a saddle point if f(x, y\*) ≤ f(x\*, y\*) ≤ f(x\*, y) for all actions x and y. Neither player can improve their payoff by unilaterally deviating from (x\*, y\*).

**Problem.** A two-player zero-sum game satisfies max<sub>x</sub> min<sub>y</sub> f(x, y) = min<sub>y</sub> max<sub>x</sub> f(x, y) in pure strategies if and only if f admits a saddle point, whose value is the common optimum.

**How the definition helps.** The two saddle inequalities sandwich max<sub>x</sub> min<sub>y</sub> f(x, y) and min<sub>y</sub> max<sub>x</sub> f(x, y) around f(x\*, y\*), while weak duality always gives max<sub>x</sub> min<sub>y</sub> f ≤ min<sub>y</sub> max<sub>x</sub> f, so equality holds in two lines (our own). The hard work in zero-sum games moves to guaranteeing that a saddle point exists, which requires extending to mixed strategies or convex–concave payoffs (our own).

**Wikipedia:** [Saddle point](https://en.wikipedia.org/wiki/Saddle_point). It says: “In mathematics, a saddle point or minimax point is a point on the surface of the graph of a function where the slopes (derivatives) in orthogonal directions are all zero (a critical point), but which is not a local extremum of the function.”

**Sources:**

- John von Neumann, Oskar Morgenstern, Theory of Games and Economic Behavior (1944)
- Michael Maschler, Eilon Solan, Shmuel Zamir, Game Theory (2013)

### Sprague–Grundy nim-values turn every impartial game into a Nim heap

**Remember:** Assigning each position the smallest excluded option value (mex) turns impartial game sums into XOR.

*True by definition.* Rank \#2845. MSC 91A46 (Combinatorial games), 00A08. arXiv math.CO, cs.GT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a finite impartial normal-play game (where both players share the same moves and the last mover wins), the Grundy value or nimber of a position is the smallest nonnegative integer not occurring as the Grundy value of any option. Disjunctive sum plays several games in parallel, moving in one component per turn.

**Problem.** Every finite impartial normal-play game is equivalent under disjunctive sum to a single Nim heap of size equal to its Grundy value, and the Grundy value of a sum is the bitwise exclusive-or (nim-sum) of the component values.

**How the definition helps.** Equivalence to a Nim heap follows by induction on game depth using the minimum-excluded rule: any smaller nimber is reachable directly, and any move to the same nimber can be countered by restoring a zero-sum position (our own). Computing winning moves in compound impartial games reduces to XORing integers.

**Wikipedia:** [Sprague–Grundy theorem](https://en.wikipedia.org/wiki/Sprague%E2%80%93Grundy_theorem). It says: “In combinatorial game theory, the Sprague–Grundy theorem states that every impartial game under the normal play convention is equivalent to a one-heap game of nim, or to an infinite generalization of nim.”

**Sources:**

- R. P. Sprague, Über mathematische Kampfspiele, Tohoku Mathematical Journal 41 (1936), 438–444
- P. M. Grundy, Mathematics and games, Eureka 2 (1939), 6–8

### Symmetry plus harmless extra moves immediately rule out a second-player win

**Remember:** In any symmetric game where an extra move never hurts, Player 1 steals Player 2's winning strategy for a contradiction.

*True by definition.* Rank \#3504. MSC 91A43 (Games involving graphs), 91A46. arXiv math.CO, cs.GT. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A two-player finite win–lose game is symmetric and monotone if both players have interchangeable roles and owning an extra move on the board can never turn a winning position into a losing one (as in Hex or Chomp).

**Problem.** Nash's strategy-stealing theorem proves that in every symmetric monotone game where draws are impossible (such as n × n Hex), the first player has a winning strategy; if draws are allowed, the second player still cannot have a winning strategy.

**How the definition helps.** Assume for contradiction that Player 2 has a winning strategy S. Player 1 makes an arbitrary opening move and then pretends to be Player 2 following S (making another arbitrary move whenever S calls for the already-occupied opening square); monotonicity guarantees the extra move cannot hurt, so both players would win—a contradiction (our own). Constructing an explicit winning strategy remains PSPACE-hard for generalized Hex (our own).

**Wikipedia:** [Strategy-stealing argument](https://en.wikipedia.org/wiki/Strategy-stealing_argument). It says: “The strategy-stealing argument applies to any symmetric game (one in which either player has the same set of available moves with the same results, so that the first player can "use" the second player's strategy) in which an extra move can never be a disadvantage.”

**Sources:**

- John F. Nash, Some games and machines for playing them, RAND D-1164 (1952)

### Partitioning nodes into information sets encodes imperfect information cleanly

**Remember:** Grouping indistinguishable tree nodes into one information set makes pure strategies simply maps constant on each set.

*Makes the theorem clean to state or prove.* Rank \#4302. MSC 91A18 (Games in extensive form). arXiv cs.GT, econ.TH. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In an extensive-form game tree, an information set for player i is a collection of player i's decision nodes that share the exact same available actions and cannot be distinguished by player i when moving. A pure strategy chooses one action per information set.

**Problem.** Kuhn's extensive-form formulation represents both simultaneous and sequential imperfect-information games uniformly on trees, distinguishing perfect information (all singleton sets) from imperfect information cleanly.

**How the definition helps.** Encoding what a player cannot observe as an equivalence relation on decision nodes enforces measurability of strategies automatically—choosing one action per information set forbids conditioning on unobserved moves without separate side constraints (our own). Subtle issues like absentmindedness arise only when a single path visits the same information set twice, which perfect recall excludes (our own).

**Wikipedia:** [Information set (game theory)](https://en.wikipedia.org/wiki/Information_set_%28game_theory%29). It says: “It consists of a collection of decision nodes that a player cannot distinguish between when making a move, due to incomplete information about previous actions or the current state of the game.”

**Sources:**

- Harold W. Kuhn, Extensive games and the problem of information, Contributions to the Theory of Games II (1953)

### Paying the second-highest bid makes truthful bidding dominant in Vickrey auctions

**Remember:** Decoupling payment from one's own bid makes truthful bidding weakly dominate every other strategy.

*True by definition.* Rank \#1831. MSC 91B26 (Auctions, bargaining, bidding and selling, and other market models), 91B03. arXiv econ.TH, cs.GT. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a sealed-bid second-price (Vickrey) auction for a single indivisible item, bidders submit bids simultaneously; the highest bidder wins the item and pays the highest competing bid.

**Problem.** With private values, bidding one's true valuation is a weakly dominant strategy for every bidder in a Vickrey auction, regardless of beliefs about opponents.

**How the definition helps.** Because the price paid equals the top rival bid p\* and never depends on one's own bid b, choosing b only decides whether to win at price p\* (our own). Bidding one's true value v wins exactly when v &gt; p\* and loses when v &lt; p\*, which is optimal against every p\* (our own).

**Wikipedia:** [Vickrey auction](https://en.wikipedia.org/wiki/Vickrey_auction). It says: “The highest bidder wins but the price paid is the second-highest bid. This type of auction is strategically similar to an English auction and gives bidders an incentive to bid their true value.”

**Sources:**

- W. Vickrey, Counterspeculation, auctions, and competitive sealed tenders, J. Finance 16 (1961), 8–37

### Opportunity-cost ratios guarantee mutual gains from trade under comparative advantage

**Remember:** Comparing relative opportunity costs a<sub>1</sub>/a<sub>2</sub> proves trade benefits even an everywhere-better country.

*True by definition.* Rank \#3541. MSC 91B60 (Trade models), 91B24. arXiv econ.TH. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Country A has a comparative advantage in good 1 over country B if its opportunity cost of producing good 1 in terms of forgone good 2 (the ratio of unit labor requirements a<sub>A1</sub>/a<sub>A2</sub>) is lower than B's ratio a<sub>B1</sub>/a<sub>B2</sub>.

**Problem.** Ricardo's theorem of comparative advantage states that whenever two countries have different opportunity-cost ratios, any terms-of-trade price strictly between the two ratios allows both countries to consume strictly outside their autarky production frontiers.

**How the definition helps.** Forming the relative-cost quotient cancels absolute productivity scales, so one country must have the smaller ratio in good 1 and the other in good 2 whenever the ratios differ (our own). Trading at an intermediate price ratio lets each country obtain the other good for fewer labor hours than domestic production (our own).

**Wikipedia:** [Comparative advantage](https://en.wikipedia.org/wiki/Comparative_advantage). It says: “The principle states that greater gains from trade arise when each participant devotes a larger share of its labor and other productive resources to the activities with the lowest opportunity cost and obtains other goods and services through trade.”

**Sources:**

- D. Ricardo, On the Principles of Political Economy and Taxation (1817)

### Zero transaction costs make Coasean bargaining efficient regardless of rights

**Remember:** With tradable rights and zero bargaining friction, any inefficiency leaves a mutually profitable trade.

*True by definition.* Rank \#3577. MSC 91B15 (Welfare economics), 91B26. arXiv econ.TH. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In an economy with an externality, well-defined property rights specify who owns the right to impose or block the externality, and zero transaction costs mean affected parties can costlessly negotiate and enforce side-payment contracts.

**Problem.** The Coase theorem asserts that with well-defined property rights and zero transaction costs, voluntary bargaining reaches a Pareto-efficient outcome regardless of which party initially holds the right (and, under quasilinear preferences, the exact same allocation).

**How the definition helps.** By definition of Pareto inefficiency, some feasible change plus side transfer raises every party's payoff; zero transaction costs allow that contract to be signed until no gains from trade remain (our own). Initial property rights shift lump-sum wealth between parties without altering the total surplus maximizer (our own).

**Wikipedia:** [Coase theorem](https://en.wikipedia.org/wiki/Coase_theorem). It says: “The theorem states that if the provision of a good or service results in an externality and trade in that good or service is possible, then bargaining will lead to a Pareto efficient outcome regardless of the initial allocation of property.”

**Sources:**

- R. H. Coase, The problem of social cost, J. Law Econ. 3 (1960), 1–44

### Independent voters above half accuracy drive Condorcet majorities to certainty

**Remember:** Independent Bernoulli(p) votes let the law of large numbers send majority accuracy to 1 for p &gt; 1/2.

*True by definition.* Rank \#6470. MSC 91B12 (Voting theory), 91B10, 97D40. arXiv econ.TH, math.PR. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In Condorcet's jury model, n voters choose between two states (one correct) by simple majority, and each voter independently casts the correct vote with fixed probability p.

**Problem.** Condorcet's jury theorem states that if p &gt; 1/2, the probability of a correct majority vote rises with n and converges to 1 as n → ∞; if p &lt; 1/2, it falls toward 0.

**How the definition helps.** Independence turns the count of correct votes into a Binomial(n, p) random variable whose sample average concentrates tightly around p (our own). By the law of large numbers, crossing the threshold 1/2 decides asymptotic certainty in one line (our own).

**Wikipedia:** [Condorcet's jury theorem](https://en.wikipedia.org/wiki/Condorcet%27s_jury_theorem). It says: “If p is greater than 1/2 (each voter is more likely to vote correctly), then adding more voters increases the probability that the majority decision is correct. In the limit, the probability that the majority votes correctly approaches 1 as the number of voters increases.”

**Sources:**

- Marquis de Condorcet, Essai sur l'application de l'analyse à la probabilité des décisions rendues à la pluralité des voix (1785)

### Simultaneous quantity choices yield Cournot equilibria converging with firm count

**Remember:** Simultaneous quantity choice turns oligopoly into intersecting best responses converging to MC as n → ∞.

*Makes the theorem clean to state or prove.* Rank \#6510. MSC 91B54 (Special types of economic markets (including Cournot, Bertrand)), 91A10. arXiv econ.TH. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In Cournot oligopoly, n firms simultaneously choose output quantities q<sub>1</sub>, ..., q<sub>n</sub> for a homogeneous good whose market price P(Q) depends on total supply Q = ∑ q<sub>i</sub>, each maximizing q<sub>i</sub> P(Q) − C<sub>i</sub>(q<sub>i</sub>).

**Problem.** With linear demand and constant marginal cost c, the unique symmetric Cournot equilibrium sets total output n/(n + 1) of the competitive quantity and price converges to marginal cost at rate O(1/n) as n → ∞.

**How the definition helps.** Each firm's first-order condition P(Q) + q<sub>i</sub> P'(Q) = c links its markup directly to its market share s<sub>i</sub> = q<sub>i</sub>/Q via (P − c)/P = −s<sub>i</sub>/ε (our own). Summing across n symmetric firms sets s<sub>i</sub> = 1/n, interpolating cleanly from monopoly (n = 1) to perfect competition (n → ∞) (our own).

**Wikipedia:** [Cournot competition](https://en.wikipedia.org/wiki/Cournot_competition). It says: “Cournot competition is an economic model describing an oligopolistic market where firms simultaneously compete by choosing the quantity of goods to produce and sell in the market.”

**Sources:**

- A. A. Cournot, Recherches sur les principes mathématiques de la théorie des richesses (1838)

### Equating Pigouvian taxes to marginal external cost restores competitive efficiency

**Remember:** Adding a per-unit tax equal to marginal external damage aligns private marginal cost with social marginal cost.

*True by definition.* Rank \#8375. MSC 91B15 (Welfare economics), 91B76. arXiv econ.TH. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** When production or consumption of a good imposes an unpriced external cost E(q) on third parties, a Pigouvian tax levies a per-unit charge τ = E'(q\*) equal to the marginal external cost evaluated at the socially optimal output q\*.

**Problem.** Imposing the Pigouvian tax τ = E'(q\*) makes the competitive market equilibrium reproduce the Pareto-optimal output q\*.

**How the definition helps.** Social optimality equates marginal benefit to private marginal cost plus marginal external cost, MB(q\*) = MC(q\*) + E'(q\*) (our own). Shifting the firm's private cost curve upward by τ = E'(q\*) turns its profit-maximizing condition directly into the social first-order condition (our own).

**Wikipedia:** [Pigouvian tax](https://en.wikipedia.org/wiki/Pigouvian_tax). It says: “Ideally, the tax is set equal to the external marginal cost of the negative externalities, in order to correct an undesirable or inefficient market outcome (a market failure).”

**Sources:**

- A. C. Pigou, The Economics of Welfare (1920)

### Homogeneous price undercutting drives Bertrand duopoly straight to marginal cost

**Remember:** With homogeneous price competition, undercutting any price above MC by ε steals the entire market.

*Rules out counterexamples.* Rank \#8412. MSC 91B54 (Special types of economic markets (including Cournot, Bertrand)), 91A10. arXiv econ.TH. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In Bertrand competition, two firms with identical constant marginal cost c and no capacity constraints simultaneously post prices p<sub>1</sub>, p<sub>2</sub> for a homogeneous good, and all buyers purchase from the cheaper firm (splitting demand if tied).

**Problem.** The Bertrand paradox proves that the unique Nash equilibrium has both firms pricing at marginal cost p<sub>1</sub> = p<sub>2</sub> = c with zero economic profit—two firms suffice for competitive pricing.

**How the definition helps.** Discontinuous demand at p<sub>1</sub> = p<sub>2</sub> makes undercutting any shared or higher price above c by a tiny ε strictly profitable by capturing the whole market (our own). Neither firm will price below c, leaving p<sub>1</sub> = p<sub>2</sub> = c as the sole fixed point (our own).

**Wikipedia:** [Bertrand paradox (economics)](https://en.wikipedia.org/wiki/Bertrand_paradox_%28economics%29). It says: “In economics and commerce, the Bertrand paradox — named after its creator, Joseph Bertrand — describes a situation in which two players (firms) reach a state of Nash equilibrium where both firms charge a price equal to marginal cost ("MC").”

**Sources:**

- J. Bertrand, Review of Walras and Cournot, Journal des Savants (1883), 499–508

### Relative price-cost markup equals minus the reciprocal demand elasticity

**Remember:** Writing monopoly marginal revenue in elasticity coordinates collapses (P − MC)/P to −1/ε directly.

*True by definition.* Rank \#10097. MSC 91B24 (Microeconomic theory (price theory and economic markets)), 91B38. arXiv econ.TH. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Lerner index of a firm's market power is the relative markup L = (P − MC)/P over marginal cost MC, and the price elasticity of demand is the dimensionless logarithmic derivative ε = (dQ/dP)(P/Q).

**Problem.** For a profit-maximizing monopolist facing smooth downward-sloping demand, the Lerner index equals minus the reciprocal of demand elasticity: (P − MC)/P = −1/ε.

**How the definition helps.** Differentiating revenue P·Q(P) gives marginal revenue P(1 + 1/ε) directly in elasticity coordinates (our own). Equating marginal revenue to marginal cost and dividing by P isolates (P − MC)/P = −1/ε immediately (our own).

**Wikipedia:** [Lerner index](https://en.wikipedia.org/wiki/Lerner_index). It says: “The Lerner index, formalized in 1934 by British economist of Russian origin Abba Lerner, is a measure of a firm's market power.”

**Sources:**

- A. P. Lerner, The concept of monopoly and the measurement of monopoly power, Rev. Econ. Stud. 1 (1934), 157–175

### Admissible scale transformations decide which measurement statistics are meaningful

**Remember:** Classifying scales by their symmetry group (monotone, affine, ratio) decides which statistics are invariant.

*True by definition.* Rank \#13102. MSC 91C05 (Measurement theory in the social and behavioral sciences). arXiv math.ST, stat.OT. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In representational measurement theory, a scale's type is defined by its group of admissible transformations preserving empirical structure: bijections (nominal), increasing maps (ordinal), positive affine maps ax + b (interval), or positive dilations ax (ratio). A numerical statement is meaningful if its truth value is invariant under every admissible transformation.

**Problem.** Comparing medians is meaningful on ordinal scales, comparing differences and means is meaningful on interval scales, and comparing ratios requires a ratio scale.

**How the definition helps.** Checking invariance under the symmetry group replaces philosophical debate with algebra (our own). Positive affine maps x ↦ ax + b preserve inequalities between means and ratios of differences, whereas nonlinear monotone maps preserve medians but can reverse arithmetic means (our own).

**Wikipedia:** [Level of measurement](https://en.wikipedia.org/wiki/Level_of_measurement). It says: “Psychologist Stanley Smith Stevens developed the best-known classification with four levels, or scales, of measurement: nominal, ordinal, interval, and ratio.”

**Sources:**

- S. S. Stevens, On the theory of scales of measurement, Science 103 (1946), 677–680
- D. H. Krantz, R. D. Luce, P. Suppes, and A. Tversky, Foundations of Measurement, Vol. I (1971)

### Half the L1 share difference equals the minimum fraction relocating for integration

**Remember:** Half the L1 share difference D = (1/2)∑\|a<sub>i</sub>/A − b<sub>i</sub>/B\| equals the minimum fraction relocating for evenness.

*True by definition.* Rank \#12569. MSC 91D25 (Spatial models in sociology), 91D20. arXiv physics.soc-ph, stat.AP. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For two demographic groups with counts a<sub>i</sub> and b<sub>i</sub> across neighborhoods i = 1, ..., m (totals A and B), the index of dissimilarity is half the L<sup>1</sup> distance between their spatial probability distributions: D = (1/2) ∑<sub>i</sub> \|a<sub>i</sub>/A − b<sub>i</sub>/B\|.

**Problem.** The index D lies in \[0, 1\] and equals the exact minimum fraction of either group that must relocate across neighborhoods to achieve identical group proportions in every neighborhood.

**How the definition helps.** Because ∑<sub>i</sub> (a<sub>i</sub>/A − b<sub>i</sub>/B) = 0, the sum of positive excesses equals the sum of negative deficits, and each equals D (our own). Moving that exact positive excess from over-represented tracts to under-represented ones achieves evenness while proving no smaller transfer can suffice (our own).

**Wikipedia:** [Index of dissimilarity](https://en.wikipedia.org/wiki/Index_of_dissimilarity). It says: “The index score can also be interpreted as the percentage of one of the two groups included in the calculation that would have to move to different geographic areas in order to produce a dis”

**Sources:**

- O. D. Duncan and B. Duncan, A methodological analysis of segregation indexes, Amer. Sociol. Rev. 20 (1955), 210–217

### Shannon entropy of stimulus alternatives linearizes reaction time in Hick's law

**Remember:** Measuring choice uncertainty by entropy H = −∑ p<sub>i</sub> log<sub>2</sub> p<sub>i</sub> linearizes choice reaction time to a + b H.

*True by definition.* Rank \#11442. MSC 91E10 (Cognitive psychology), 94A17. arXiv q-bio.NC, cs.IT. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a choice-reaction task with n stimulus-response alternatives occurring with probabilities p<sub>1</sub>, ..., p<sub>n</sub>, the stimulus information is the Shannon entropy H = −∑<sub>i=1</sub><sup>n</sup> p<sub>i</sub> log<sub>2</sub> p<sub>i</sub> (reducing to log<sub>2</sub> n when equiprobable).

**Problem.** The Hick–Hyman law predicts that mean choice reaction time grows linearly with transmitted information, RT = a + b H (or a + b log<sub>2</sub>(n + 1)), matching constant human channel capacity 1/b bits per second.

**How the definition helps.** Changing coordinates from the raw count n to entropy H = log<sub>2</sub> n mirrors optimal binary subdivision of alternatives (our own). Each binary halving removes one bit of uncertainty in constant time b, linearizing both equal- and unequal-probability choice latency (our own).

**Wikipedia:** [Hick's law](https://en.wikipedia.org/wiki/Hick%27s_law). It says: “Hick's law, or the Hick–Hyman law, named after British and American psychologists William Edmund Hick and Ray Hyman, describes the time it takes for a person to make a decision as a result of the possible choices: increasing the number of choices will increase the decision time logarithmically.”

**Sources:**

- W. E. Hick, On the rate of gain of information, Q. J. Exp. Psychol. 4 (1952), 11–26

### Logarithmic distance-to-width difficulty linearizes aimed movement in Fitts's law

**Remember:** Defining index of difficulty ID = log<sub>2</sub>(2D/W) turns scale-invariant aiming into linear time MT = a + b ID.

*True by definition.* Rank \#11462. MSC 91E30 (Psychophysics and psychophysiology; perception), 94A17. arXiv cs.HC, q-bio.NC. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a rapid aimed movement to a target of width W at distance D, Fitts's index of difficulty is the dimensionless bit measure ID = log<sub>2</sub>(2D/W) (or Shannon form log<sub>2</sub>(D/W + 1)).

**Problem.** Fitts's law predicts that movement time depends on D and W only through their ratio and grows linearly with index of difficulty, MT = a + b log<sub>2</sub>(2D/W), defining a constant human motor throughput 1/b bits per second.

**How the definition helps.** Each corrective submovement reduces remaining distance error by a constant relative factor (impulse variability proportional to submovement distance), so the number of steps to shrink D down to target tolerance W scales logarithmically as log<sub>2</sub>(2D/W) (our own).

**Wikipedia:** [Fitts's law](https://en.wikipedia.org/wiki/Fitts%27s_law). It says: “The law predicts that the time required to rapidly move to a target area is a function of the ratio between the distance to the target and the width of the target.”

**Sources:**

- P. M. Fitts, The information capacity of the human motor system in controlling the amplitude of movement, J. Exp. Psychol. 47 (1954), 381–391

### Proportional just-noticeable differences integrate to Fechner's log law

**Remember:** Setting equal sensation steps dp = k dS/S integrates directly to logarithmic perception p = k ln(S/S<sub>0</sub>).

*True by definition.* Rank \#13309. MSC 91E30 (Psychophysics and psychophysiology; perception), 97C10. arXiv q-bio.NC, physics.data-an. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Weber's law states that the just-noticeable stimulus increment ΔS is a constant fraction of the current stimulus S. Treating each just-noticeable step as an equal sensation unit gives the differential relation dp = k dS/S.

**Problem.** Under Weber's proportionality and equal sensation steps, perceived sensation intensity grows as the logarithm of physical stimulus intensity, p(S) = k ln(S/S<sub>0</sub>).

**How the definition helps.** Writing the threshold relation in relative coordinates dS/S = d(ln S) separates variables immediately (our own). Integrating from threshold stimulus S<sub>0</sub> with p(S<sub>0</sub>) = 0 gives Fechner's logarithmic law in one line (our own).

**Wikipedia:** [Weber–Fechner law](https://en.wikipedia.org/wiki/Weber%E2%80%93Fechner_law). It says: “Ernst Heinrich Weber states that "the minimum increase of stimulus which will produce a perceptible increase of sensation is proportional to the pre-existent stimulus," while Gustav Fechner's law is an inference from Weber's law (with additional assumptions) which states that the intensity of our sensation increases as the logarithm of an increase in energy rather than as rapidly as the increase.”

**Sources:**

- G. T. Fechner, Elemente der Psychophysik (1860)

### Inverse rank-frequency scaling characterizes word distributions via Zipf's law

**Remember:** Balancing coding cost against vocabulary entropy forces word frequencies into inverse-rank Zipf scaling.

*True by definition.* Rank \#8448. MSC 91F20 (Linguistics), 60E05. arXiv cs.CL, physics.soc-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Zipf's law (and the Zipf–Mandelbrot generalization) states that when words in a natural-language corpus are ordered by decreasing frequency, the r-th most frequent word has frequency proportional to (r + b)<sup>−a</sup> with a ≈ 1.

**Problem.** Mandelbrot's information-theoretic derivation proves that minimizing expected coding cost per unit of transmitted Shannon entropy—or generating words by memoryless random typing with a space bar—produces an exact power-law rank-frequency distribution.

**How the definition helps.** Maximizing entropy −∑ p<sub>r</sub> ln p<sub>r</sub> subject to average word length ∑ p<sub>r</sub> ln(r + b) = C yields p<sub>r</sub> ∝ (r + b)<sup>−a</sup> immediately from the Lagrangian exponential (our own). Scale-invariant power laws appear as the universal equilibrium of compression and stochastic text generation (our own).

**Wikipedia:** [Zipf's law](https://en.wikipedia.org/wiki/Zipf%27s_law). It says: “Zipf's law () is an empirical law stating that when a set of measured values is sorted in decreasing order, the value of the n-th entry is often approximately inversely proportional to n.”

**Sources:**

- G. K. Zipf, Human Behavior and the Principle of Least Effort (1949)

### Counting critical swings over all coalitions defines the Banzhaf voting power index

**Remember:** Averaging a voter's swing over all 2<sup>n−1</sup> coalitions measures independent power via generating polynomials.

*True by definition.* Rank \#11771. MSC 91F10 (History, political science), 91A12. arXiv econ.TH, cs.GT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a weighted voting game, a voter i is critical (a swing voter) in a winning coalition S if S \\ {i} is losing. The raw Banzhaf index β<sub>i</sub> is the fraction of all 2<sup>n−1</sup> coalitions without i in which i's vote flips the outcome, normalized by ∑ β<sub>j</sub>.

**Problem.** The raw Banzhaf index equals the exact probability that voter i decides the outcome when every other voter casts yes/no independently with probability 1/2, and its values are read directly from the polynomial ∏<sub>j ≠ i</sub> (1 + x<sup>w<sub>j</sub></sup>).

**How the definition helps.** Weighting all 2<sup>n−1</sup> coalitions equally—instead of weighting by permutation orderings as in Shapley–Shubik—matches independent fair-coin voting by definition (our own). Counting coalitions whose weight falls inside \[q − w<sub>i</sub>, q − 1\] turns power calculation into coefficient extraction of a generating polynomial (our own).

**Wikipedia:** [Banzhaf power index](https://en.wikipedia.org/wiki/Banzhaf_power_index). It says: “To calculate the power of a voter using the Banzhaf index, list all the winning coalitions, then count the critical voters. A critical voter is a voter who, if changing their vote from yes to no, would cause the measure to fail. A voter's power is measured as the fraction of all swing votes that they could cast.”

**Sources:**

- J. F. Banzhaf III, Weighted voting doesn't work: A mathematical analysis, Rutgers Law Review 19 (1965), 317–343

### Counting pivotal voters measures voting power beyond raw seat shares

**Remember:** Measuring a voter's chance of being pivotal in a random order automatically sums to 1 and exposes dummy seats.

*True by definition.* Rank \#12983. MSC 91F10 (History, political science), 91A12. arXiv econ.TH, cs.GT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A simple voting game assigns worth 1 to winning coalitions and 0 to losing ones. In a random ordering of all voters joining in favor, the pivotal voter is the first whose arrival turns the coalition from losing to winning; a voter's Shapley–Shubik power index is the probability of being pivotal.

**Problem.** The Shapley–Shubik indices of all voters are nonnegative, sum to one, assign zero power to every dummy voter who can never swing a vote, and identify the unique Shapley value of the voting game.

**How the definition helps.** Every full ordering transitions from 0 (empty coalition) to 1 (grand coalition) at exactly one pivotal voter, so the probabilities immediately sum to one (our own). Dummy voters never cause a 0-to-1 jump, exposing why a 2-seat block can have zero power in a 49-49-2 legislature (our own).

**Wikipedia:** [Shapley–Shubik power index](https://en.wikipedia.org/wiki/Shapley%E2%80%93Shubik_power_index). It says: “The index assigns to each player the probability of being pivotal—that is, the first to turn a losing coalition into a winning one—over all possible orderings of voters.”

**Sources:**

- L. S. Shapley and M. Shubik, A method for evaluating the distribution of power in a committee system, American Political Science Review 48 (1954), 787–792

### Pairing a long call and short put replicates a forward for put–call parity

**Remember:** Because max(S−K, 0) − max(K−S, 0) = S − K identically, no-arbitrage forces C − P = S<sub>0</sub> − K e<sup>−rT</sup> model-free.

*True by definition.* Rank \#5007. MSC 91G20 (Derivative securities (option pricing, hedging, etc.)), 97M30. arXiv q-fin.PR, math.HO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A European call gives payoff max(S<sub>T</sub> − K, 0) at expiry T, a European put gives max(K − S<sub>T</sub>, 0), and a forward contract pays S<sub>T</sub> − K. Forming a portfolio of one long call and one short put matches the forward payoff in every state.

**Problem.** In a frictionless arbitrage-free market for a non-dividend-paying asset, call and put prices satisfy C − P = S<sub>0</sub> − K e<sup>−rT</sup> regardless of the asset's price dynamics or volatility.

**How the definition helps.** The algebraic identity max(S<sub>T</sub> − K, 0) − max(K − S<sub>T</sub>, 0) = S<sub>T</sub> − K holds pathwise for every terminal price S<sub>T</sub> (our own). By the law of one price, two portfolios with identical terminal payoffs must cost the same today, needing no probabilistic model at all (our own).

**Wikipedia:** [Put–call parity](https://en.wikipedia.org/wiki/Put%E2%80%93call_parity). It says: “namely that a portfolio of a long call option and a short put option is equivalent to (and hence has the same value as) a single forward contract at this strike price and expiry.”

**Sources:**

- H. R. Stoll, The relationship between put and call option prices, Journal of Finance 24 (1969), 801–824

### Conventional cash flows yield a unique internal rate of return

**Remember:** One upfront outflow then nonnegative inflows makes NPV strictly decrease, so IRR is unique.

*Rules out counterexamples.* Rank \#13432. MSC 91G50 (Corporate finance (dividends, real options, etc.)). arXiv q-fin.MF. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A cash stream is conventional if it starts with one outflow and has only inflows or zero payments afterwards. Its internal rate of return is a discount rate above minus one at which the discounted later inflows exactly repay the initial cost.

**Problem.** For a finite conventional cash stream with at least one later positive inflow, the internal rate of return is unique.

**How the definition helps.** The discounted value of the later inflows falls strictly and continuously from infinity to zero as the rate runs from minus one to infinity, so it equals the initial cost exactly once (our own). Without the condition, payments −10, 21 and −11 at dates zero, one and two have two rates, zero and ten percent (our own).

**Wikipedia:** [Internal rate of return](https://en.wikipedia.org/wiki/Internal_rate_of_return). It says: “In this case the NPV of the payment stream is a convex, strictly decreasing function of interest rate.”

**Sources:** none listed.

### Letting players randomize makes Nash equilibria always exist

**Remember:** Mixed strategies live on compact convex simplices, so Kakutani guarantees a Nash fixed point.

*Rules out counterexamples.* Rank \#935. MSC 91A10 (Noncooperative games). arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A mixed strategy assigns probabilities to a player's pure strategies, so each player chooses from a compact convex simplex. A Nash equilibrium is one independent mixed strategy per player such that no player can raise their expected payoff by changing only their own strategy.

**Problem.** Every finite game in normal form (a game given by a table of payoffs) has at least one Nash equilibrium.

**How the definition helps.** Expected payoff is linear in a player's own probabilities, so best responses form a nonempty convex set, and continuity gives the best-response correspondence a closed graph (our own). Kakutani's fixed-point theorem then gives a profile of mutual best responses (our own). In matching pennies no pure profile works, because one player always gains by switching (our own).

**Wikipedia:** [Nash equilibrium](https://en.wikipedia.org/wiki/Nash_equilibrium). It says: “The key to Nash's ability to prove existence far more generally than von Neumann lay in his definition of equilibrium.”

**Sources:**

- [Nash, J. F. (1950). Equilibrium points in n-person games. PNAS 36(1), 48–49.](https://doi.org/10.1073/pnas.36.1.48)

### Mixed strategies give every finite zero-sum game a value

**Remember:** Randomizing over actions turns strategy sets into compact convex simplices, yielding minimax.

*Rules out counterexamples.* Rank \#1140. MSC 91A05 (2-person games), 90C47. arXiv econ.TH, math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A mixed strategy is a probability vector over a player's actions, so each player's strategy set is a simplex. In a finite two-player zero-sum game with payoff matrix A, mixed strategies x and y give player one the expected payoff xᵀAy. Player two loses that amount.

**Problem.** For a finite two-player zero-sum game, maxₓ minᵧ xᵀAy = minᵧ maxₓ xᵀAy over mixed strategies, and this common payoff is the game's value. With pure strategies only, the two sides can differ.

**How the definition helps.** The simplexes are compact and convex, and xᵀAy is linear in each strategy, which is what von Neumann's minimax theorem needs. In matching pennies with payoffs ±1, the pure max-min is −1 and the pure min-max is +1, while fifty-fifty mixing makes both 0 (our own).

**Wikipedia:** [Minimax theorem](https://en.wikipedia.org/wiki/Minimax_theorem). It says: “In the context of two-player zero-sum games, the sets X and Y correspond to the strategy sets of the first and second player, respectively, which consist of lotteries over their actions (so-called mixed strategies)”

**Sources:**

- [J. v. Neumann, Zur Theorie der Gesellschaftsspiele, Mathematische Annalen 100 (1928), 295–320](https://doi.org/10.1007/BF01448847)

### Subgame perfection removes empty threats so backward induction works

**Remember:** Requiring Nash equilibrium in every subtree kills non-credible threats and enables backward induction.

*Rules out counterexamples.* Rank \#1984. MSC 91A11 (Equilibrium refinements), 91A18. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A strategy profile is subgame perfect if it is a Nash equilibrium in every subgame, so each player must choose well even after histories the equilibrium never reaches. In a perfect-information game, a subgame is a decision node together with the whole tree below it.

**Problem.** Every finite game with perfect information has a subgame perfect equilibrium, and backward induction computes it. Plain Nash equilibrium does not give this result, because some Nash equilibria rest on threats that a player would never carry out.

**How the definition helps.** Backward induction builds such a profile by choosing, at each node, a best action given the continuations already chosen below (our own). Induction makes the result a Nash equilibrium in each subtree (our own). An incumbent's threat to fight entry fails this test if accommodating pays more once entry occurs (our own).

**Wikipedia:** [Subgame perfect equilibrium](https://en.wikipedia.org/wiki/Subgame_perfect_equilibrium). It says: “This ensures that strategies are credible and rational throughout the entire game, eliminating non-credible threats.”

**Sources:**

- [R. Selten, Spieltheoretische Behandlung eines Oligopolmodells mit Nachfrageträgheit, Zeitschrift für die gesamte Staatswissenschaft 121 (1965), 301–324 and 667–689](https://www.jstor.org/stable/40748884)
- [R. Selten, Reexamination of the perfectness concept for equilibrium points in extensive games, International Journal of Game Theory 4 (1975), 25–55](https://doi.org/10.1007/BF01766400)

### Defining partisan games recursively as {L \| R} builds an ordered group and field

**Remember:** Encoding left and right moves as {G<sup>L</sup> \| G<sup>R}</sup> defines sum, negation, and order inductively so game sign decides winners.

*True by definition.* Rank \#2011. MSC 91A46 (Combinatorial games), 03E10. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Conway defines a partisan game inductively as a pair G = {G<sup>L</sup> \| G<sup>R}</sup> of sets of earlier games representing Left's and Right's legal options, with G ≥ 0 iff Left wins moving second, −G = {−G<sup>R</sup> \| −G<sup>L}</sup>, and G + H = {G<sup>L</sup> + H, G + H<sup>L</sup> \| G<sup>R</sup> + H, G + H<sup>R}</sup>. Restricting to G<sup>L</sup> &lt; G<sup>R</sup> produces the surreal numbers.

**Problem.** Conway's fundamental theorem proves that partisan games form a partially ordered abelian group whose sign classifies exact winners in disjunctive sums, while the totally ordered subclass of surreal numbers forms a universal ordered field containing all reals and ordinals.

**How the definition helps.** Because the ordering G ≥ 0 is defined directly by second-player win for Left and negation swaps players, G + (−G) = 0 follows immediately by copycat (Tweedledum–Tweedledee) pairing, making game algebra exact by induction on birthdays (our own). Verifying the field axioms for surreal multiplication carries the subtle inductive work (our own).

**Wikipedia:** [Surreal number](https://en.wikipedia.org/wiki/Surreal_number). It says: “Research on the Go endgame by John Horton Conway led to the original definition and construction of surreal numbers. ... The surreals share many properties with the reals, including the usual arithmetic operations (addition, subtraction, multiplication, and division); as such, they form an ordered field.”

**Sources:**

- John Horton Conway, On Numbers and Games (1976)
- Elwyn R. Berlekamp, John H. Conway, Richard K. Guy, Winning Ways for Your Mathematical Plays (1982)

### Lottery independence forces linear expected utility unique up to affine scaling

**Remember:** Preserving lottery preferences under convex mixing with any third lottery forces parallel linear indifference hyperplanes.

*Makes the theorem clean to state or prove.* Rank \#2035. MSC 91A30 (Utility theory for games), 91B16. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The von Neumann–Morgenstern independence axiom requires that for any lotteries L, M, N and mixing weight p ∈ (0, 1\], L ≼ M holds if and only if the compound lottery pL + (1 − p)N ≼ pM + (1 − p)N.

**Problem.** Together with completeness, transitivity, and continuity, independence characterizes preferences representable by a linear expected utility U(p) = ∑<sub>k</sub> p<sub>k</sub> u(x<sub>k</sub>), unique up to positive affine transformations u ↦ a u + b (a &gt; 0).

**How the definition helps.** Invariance under mixing makes indifference sets parallel hyperplanes in the probability simplex, so calibrating the worst and best outcomes to 0 and 1 fixes the unique probability weight u(x) indifferent to x and forces linearity on every convex combination (our own). Continuity (ruling out lexicographic orders) supplies the calibration weights (our own).

**Wikipedia:** [Von Neumann–Morgenstern utility theorem](https://en.wikipedia.org/wiki/Von_Neumann%E2%80%93Morgenstern_utility_theorem). It says: “That is, they proved that an agent is (VNM-)rational if and only if there exists a real-valued function u defined by possible outcomes such that every preference of the agent is characterized by maximizing the expected value of u, which can then be defined as the agent's VNM-utility (it is unique up to positive affine transformations i.e. adding a constant and multiplying by a positive scalar).”

**Sources:**

- John von Neumann, Oskar Morgenstern, Theory of Games and Economic Behavior, 2nd ed. (1947)

### Back-and-forth pebble games capture first-order equivalence on finite models

**Remember:** k-round Spoiler–Duplicator matching games characterize quantifier-rank-k first-order equivalence without compactness.

*Makes the theorem clean to state or prove.* Rank \#2446. MSC 91A44 (Games involving topology, set theory, or logic), 03C13. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the k-round Ehrenfeucht–Fraïssé game EF<sub>k</sub>(A, B) on two relational structures A and B, Spoiler picks one element from either structure in each round and Duplicator responds with an element from the other; Duplicator wins if the k chosen pairs form a partial isomorphism.

**Problem.** The Ehrenfeucht–Fraïssé theorem proves that Duplicator has a winning strategy in EF<sub>k</sub>(A, B) if and only if A and B satisfy the exact same first-order sentences of quantifier rank at most k, giving a complete method to prove first-order inexpressibility on finite structures.

**How the definition helps.** Each round peels off one layer of existential or universal quantifiers by induction on k: Spoiler tests whether an element witnessing a formula in one structure can be matched in the other, converting syntactic proof trees into concrete combinatorial move-matching (our own). Designing Duplicator's winning strategy for specific properties like graph connectivity carries the combinatorial work (our own).

**Wikipedia:** [Ehrenfeucht–Fraïssé game](https://en.wikipedia.org/wiki/Ehrenfeucht%E2%80%93Fra%C3%AFss%C3%A9_game). It says: “Indeed, Ehrenfeucht–Fraïssé games provide a complete methodology for proving inexpressibility results for first-order logic. In this role, these games are of particular importance in finite model theory”

**Sources:**

- Andrzej Ehrenfeucht, An application of games to the completeness problem for formalized theories, Fund. Math. 49 (1961)
- Roland Fraïssé, Sur quelques classifications des systèmes de relations (1954)

### Geometric discounting makes alternating-offers bargaining uniquely stationary

**Remember:** Stationary subgames let Shaked–Sutton sandwich sup and inf shares to the unique split (1 − δ<sub>2</sub>)/(1 − δ<sub>1</sub> δ<sub>2</sub>).

*Makes the theorem clean to state or prove.* Rank \#3047. MSC 91A50 (Discrete-time games), 91A18. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Rubinstein's discrete-time bargaining game, two players with discount factors δ<sub>1</sub>, δ<sub>2</sub> ∈ (0, 1) take turns proposing a split of a unit pie over infinitely many periods until one accepts; agreement at round t scales payoffs by δ<sub>i</sub><sup>t</sup>.

**Problem.** Rubinstein's theorem proves that the infinite-horizon alternating-offers game has a unique subgame-perfect equilibrium, featuring immediate agreement where the first proposer receives (1 − δ<sub>2</sub>)/(1 − δ<sub>1</sub> δ<sub>2</sub>).

**How the definition helps.** Because every two rounds returns to an isomorphic copy of the original game scaled by δ<sub>1</sub> δ<sub>2</sub>, Shaked and Sutton's two-step bound sandwiches the highest and lowest subgame-perfect equilibrium shares M<sub>1</sub> and m<sub>1</sub> via M<sub>1</sub> ≤ 1 − δ<sub>2</sub>(1 − δ<sub>1</sub> M<sub>1</sub>) and the reverse inequality, collapsing M<sub>1</sub> = m<sub>1</sub> in three lines of algebra (our own). Introducing asymmetric information breaks immediate agreement (our own).

**Wikipedia:** [Rubinstein bargaining model](https://en.wikipedia.org/wiki/Rubinstein_bargaining_model). It says: “Rubinstein's key innovation was to incorporate time preference (discounting) and the threat of perpetual disagreement into a non-cooperative framework, yielding a unique subgame perfect equilibrium that reflects the strategic behavior of agents over time.”

**Sources:**

- Ariel Rubinstein, Perfect equilibrium in a bargaining model, Econometrica 50 (1982)
- Avner Shaked, John Sutton, Involuntary unemployment as a perfect equilibrium in a bargaining model, Econometrica 52 (1984)

### Cumulative resource delays make every finite congestion game an exact potential game

**Remember:** Summing each resource's delay from load 1 to n<sub>e</sub> builds Rosenthal's potential, matching every player's switch cost exactly.

*True by definition.* Rank \#3085. MSC 91A14 (Potential and congestion games), 91A10. arXiv cs.GT, econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a finite congestion game, each player selects a subset of shared resources, and each resource e incurs a cost c<sub>e</sub>(n<sub>e</sub>) depending only on the number n<sub>e</sub> of users choosing e. Rosenthal's potential is Φ(s) = ∑<sub>e</sub> ∑<sub>k=1</sub><sup>n<sub>e</sub>(s)</sup> c<sub>e</sub>(k).

**Problem.** Rosenthal's theorem proves every finite congestion game admits a pure-strategy Nash equilibrium, and the Monderer–Shapley theorem proves that every finite exact potential game is isomorphic to a congestion game.

**How the definition helps.** When one player switches resource subsets, each newly joined resource e adds c<sub>e</sub>(n<sub>e</sub> + 1) to Φ and each left resource subtracts c<sub>e</sub>(n<sub>e</sub>), so ΔΦ equals the player's exact personal cost change, guaranteeing that every best-response sequence terminates at a pure Nash equilibrium (our own). The hard work in the converse constructs dummy resources encoding an arbitrary potential (our own).

**Wikipedia:** [Congestion game](https://en.wikipedia.org/wiki/Congestion_game). It says: “During the proof, he in fact proved that every congestion game is an exact potential game. Later, Monderer and Shapley proved a converse result: any game with an exact potential function is equivalent to some congestion game.”

**Sources:**

- Robert W. Rosenthal, A class of games possessing pure-strategy Nash equilibria, IJGT 2 (1973)
- Dov Monderer, Lloyd S. Shapley, Potential games, Games and Economic Behavior 14 (1996)

### Observable leader commitment turns sequential rivalry into bilevel optimization

**Remember:** Committing observably to a strategy lets the leader optimize directly along the follower's best-response curve.

*Makes the theorem clean to state or prove.* Rank \#3764. MSC 91A65 (Hierarchical games (including Stackelberg games)), 91A18. arXiv cs.GT, econ.TH. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a Stackelberg (leader–follower) game, the leader commits observably to a strategy s<sub>L</sub> first, and the follower then chooses a best response s<sub>F</sub> ∈ BR<sub>F</sub>(s<sub>L</sub>). A Stackelberg equilibrium optimizes the leader's payoff subject to s<sub>F</sub> ∈ BR<sub>F</sub>(s<sub>L</sub>).

**Problem.** In finite two-player games, commitment to a mixed Stackelberg strategy weakly improves the leader's payoff over every Nash equilibrium, and the optimal strong Stackelberg strategy can be computed in polynomial time by solving one linear program per follower pure action.

**How the definition helps.** Fixing each pure action j of the follower restricts the leader's mixed strategies to the polyhedron where j is a follower best response, turning hierarchical equilibrium into a linear maximization over that polyhedron; taking the best of those n linear programs yields the global optimum (our own). With multiple followers or Bayesian follower types, computing Stackelberg equilibria becomes NP-hard (our own).

**Wikipedia:** [Stackelberg competition](https://en.wikipedia.org/wiki/Stackelberg_competition). It says: “The Stackelberg leadership model is a strategic game in economics in which the leader firm moves first and then the follower firms move sequentially (hence, it is sometimes described as the leader-follower game).”

**Sources:**

- Heinrich von Stackelberg, Marktform und Gleichgewicht (1934)
- Vincent Conitzer, Tuomas Sandholm, Computing the optimal strategy to commit to, EC (2006)

### Excess-payoff growth rates keep the simplex invariant and stabilize every ESS

**Remember:** Setting x<sub>i</sub>' = x<sub>i</sub>((Ax)<sub>i</sub> − xᵀAx) preserves simplex faces and makes KL divergence a Lyapunov function at every ESS.

*Makes the theorem clean to state or prove.* Rank \#3802. MSC 91A22 (Evolutionary games), 34C60. arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a symmetric matrix game with payoff matrix A, the replicator equation evolves population strategy shares x on the simplex via x<sub>i</sub>' = x<sub>i</sub>((Ax)<sub>i</sub> − xᵀAx), giving each type a per-capita growth rate equal to its fitness minus the population average.

**Problem.** The Folk theorem of evolutionary game theory shows that every symmetric Nash equilibrium is a rest point of the replicator dynamics, every locally stable rest point is Nash, and every evolutionarily stable strategy (ESS) is locally asymptotically stable.

**How the definition helps.** Summing x<sub>i</sub>' cancels identically to 0 and x<sub>i</sub> = 0 is invariant, keeping trajectories on the simplex; near an ESS x\*, the Kullback–Leibler divergence V(x) = −∑ x<sub>i</sub>\* log(x<sub>i</sub> / x<sub>i</sub>\*) has derivative x\*ᵀAx − xᵀAx &lt; 0, proving asymptotic stability in two lines (our own). Classifying global attractors and limit cycles for non-ESS games carries the dynamical difficulty (our own).

**Wikipedia:** [Replicator equation](https://en.wikipedia.org/wiki/Replicator_equation). It says: “The replicator equation describes how strategies with higher-than-average fitness increase in frequency, while less successful strategies decline.”

**Sources:**

- Peter D. Taylor, Leo B. Jonker, Evolutionary stable strategies and game dynamics, Mathematical Biosciences 40 (1978)
- Josef Hofbauer, Karl Sigmund, Evolutionary Games and Population Dynamics (1998)

### Wardrop's equal-latency principle turns nonatomic routing into convex optimization

**Remember:** Requiring all used paths to share the minimum latency matches the KKT conditions of Beckmann's convex integral potential.

*Makes the theorem clean to state or prove.* Rank \#5208. MSC 91A07 (Games with infinitely many players), 91A14, 90B20. arXiv cs.GT, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a nonatomic network routing game with continuous edge latency functions l<sub>e</sub>(f<sub>e</sub>), a flow f is a Wardrop equilibrium if for every origin–destination pair, all paths carrying positive flow have equal travel time, and no unused path has strictly shorter travel time.

**Problem.** Beckmann's theorem shows that with continuous nondecreasing edge latencies, Wardrop equilibria coincide with the global minimizers of the convex potential Φ(f) = ∑<sub>e</sub> ∫<sub>0</sub><sup>f<sub>e</sub></sup> l<sub>e</sub>(x) dx, guaranteeing existence and essential uniqueness of equilibrium latencies.

**How the definition helps.** The first-order KKT optimality conditions for minimizing Φ(f) over the flow polytope state that the partial derivative ∂Φ/∂f<sub>P</sub> = ∑<sub>e ∈ P</sub> l<sub>e</sub>(f<sub>e</sub>) equals the Lagrange multiplier on every used path P and is at least that multiplier on unused paths—literally Wardrop's definition (our own). Nondecreasing latencies make Φ convex, transferring existence and uniqueness to convex programming (our own).

**Wikipedia:** [Wardrop equilibrium](https://en.wikipedia.org/wiki/Wardrop_equilibrium). It says: “In 1952, Wardrop stated two principles that formalize different notions of equilibrium, and introduced the alternative behaviour postulate of the minimization of the total travel costs.”

**Sources:**

- John Glen Wardrop, Some theoretical aspects of road traffic research, Proc. Inst. Civil Engineers (1952)
- Martin Beckmann, C. B. McGuire, Christopher B. Winsten, Studies in the Economics of Transportation (1956)

### Permutation symmetry guarantees a symmetric Nash equilibrium in finite games

**Remember:** When payoffs depend only on opponent strategies and not identities, Kakutani on the diagonal yields a symmetric equilibrium.

*Makes the theorem clean to state or prove.* Rank \#5888. MSC 91A06 (n-person games, n&gt;2), 91A10. arXiv cs.GT, econ.TH. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An n-player normal-form game is symmetric if all players share the same strategy set and permuting player identities leaves each player's payoff for a given strategy choice unchanged.

**Problem.** Nash's 1951 symmetry theorem proves that every finite symmetric n-player game possesses at least one symmetric mixed-strategy Nash equilibrium in which all players use the same mixed strategy.

**How the definition helps.** When every opponent uses the same mixed strategy x, all players face the exact same best-response correspondence B(x) on the single simplex Δ. Applying Kakutani's fixed-point theorem directly to x ↦ B(x) yields x\* ∈ B(x\*), so (x\*, …, x\*) is a Nash equilibrium without leaving the diagonal (our own). The hard work lives in Kakutani's theorem and in extending to non-permutation symmetries (our own).

**Wikipedia:** [Symmetric game](https://en.wikipedia.org/wiki/Symmetric_game). It says: “In game theory, a symmetric game is a game where the payoffs for playing a particular strategy depend only on the other strategies employed, not on who is playing them.”

**Sources:**

- John F. Nash, Non-cooperative games, Annals of Mathematics 54 (1951)

### Weighting unclaimed winning sets by 2<sup>−\|E\|</sup> proves the Erdős–Selfridge win criterion

**Remember:** Scoring live winning sets by ∑ 2<sup>−\|E\|</sup> lets Breaker greedily prevent the sum from ever reaching 1, blocking Maker.

*Makes the theorem clean to state or prove.* Rank \#5922. MSC 91A24 (Positional games (pursuit and evasion, etc.)), 05D40. arXiv math.CO, cs.GT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a Maker–Breaker positional game on a hypergraph (X, ℱ), two players alternately claim elements of X; Maker wins by claiming all elements of some E ∈ ℱ, and Breaker wins otherwise. The Erdős–Selfridge potential sums 2<sup>−\|E<sub>free</sub>\|</sup> over all surviving sets E not yet hit by Breaker.

**Problem.** The Erdős–Selfridge theorem proves that if ∑<sub>E ∈ ℱ</sub> 2<sup>−\|E\|</sup> &lt; 1/2 (or &lt; 1 when Breaker moves first; in particular \|ℱ\| &lt; 2<sup>k−1</sup> for k-uniform hypergraphs), then Breaker has an explicit greedy winning strategy.

**How the definition helps.** Whenever Maker claims a vertex, the potential of each live set containing it doubles (adding its own value), and if Breaker greedily picks a vertex maximizing the sum of live-set weights killed, Breaker's drop is at least Maker's previous increase; hence the total potential never reaches 2<sup>0</sup> = 1, the value of a completed Maker set (our own). Tight constructions for Maker's side carry the matching lower-bound work (our own).

**Wikipedia:** [Maker-Breaker game](https://en.wikipedia.org/wiki/Maker-Breaker_game). It says: “They defined the potential of any (non-broken) winning-set E with \|E\| unoccupied vertices as 2−\|E\|. So the potential of a set occupied by Maker is indeed 2−0=1.”

**Sources:**

- Paul Erdős, John L. Selfridge, On a combinatorial game, J. Combin. Theory Ser. A 14 (1973)

### Best-responding to empirical frequencies converges in zero-sum and potential games

**Remember:** Best-responding to empirical move frequencies drives uncoupled play to minimax and potential equilibria.

*Makes the theorem clean to state or prove.* Rank \#5958. MSC 91A26 (Rationality and learning in game theory), 91A10. arXiv cs.GT, econ.TH. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In fictitious play (Brown 1951), each player in a repeated finite game forms an empirical distribution from the historical frequencies of opponents' past actions and chooses a myopic best response to those frequencies at every round.

**Problem.** Julia Robinson's theorem proves that empirical frequencies in fictitious play converge to the set of minimax equilibria in every finite two-player zero-sum game, and Monderer–Shapley proved convergence to Nash equilibria in all finite weighted potential games.

**How the definition helps.** Averaging past moves makes each step move the empirical belief vector by O(1/t) in the best-response direction, so in zero-sum games the gap between upper and lower values shrinks monotonically along the differential inclusion, and in potential games the multilinear potential climbs toward equilibrium (our own). Outside these classes, Shapley's 3×3 game shows fictitious play can cycle indefinitely (our own).

**Wikipedia:** [Fictitious play](https://en.wikipedia.org/wiki/Fictitious_play). It says: “Fictitious play converges to Nash equilibrium in several important classes of games, including zero-sum games, potential games, and games with dominant strategies.”

**Sources:**

- Julia Robinson, An iterative method of solving a game, Annals of Mathematics 54 (1951)
- Dov Monderer, Lloyd S. Shapley, Fictitious play property for games with identical interests, JET 68 (1996)

### One-shot deviations suffice to check subgame perfection

**Remember:** Checking only single-stage deviations suffices for subgame perfection when future payoffs are discounted.

*Makes the theorem clean to state or prove.* Rank \#6720. MSC 91A20 (Multistage and repeated games), 91A11. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A one-shot deviation alters a player's strategy at a single decision history while following the original plan everywhere afterward. A dynamic game is continuous at infinity (as in bounded payoffs with discount factor δ &lt; 1) when distant tail changes have vanishing payoff impact.

**Problem.** In any multi-stage game with observed actions that is finite or discounted with bounded stage payoffs, a strategy profile is a subgame perfect equilibrium if and only if no player has a profitable one-shot deviation.

**How the definition helps.** If a profitable multi-stage deviation exists, truncating it after T stages still gains when tails vanish (our own). Walking backward from stage T to stage 1 must then hit a profitable single-stage deviation, turning an infinite-horizon equilibrium check into local Bellman tests (our own).

**Wikipedia:** [One-shot deviation principle](https://en.wikipedia.org/wiki/One-shot_deviation_principle). It says: “In an infinite horizon game where the discount factor is less than 1, a strategy profile is a subgame perfect equilibrium if and only if it satisfies the one-shot deviation principle.”

**Sources:**

- D. Fudenberg and J. Tirole, Game Theory, MIT Press (1991)

### Encoding n − 1 cuts on the simplex turns envy-free cake division into Sperner's lemma

**Remember:** Encoding connected cuts on the standard simplex lets Sperner's lemma yield an envy-free cake division.

*Makes the theorem clean to state or prove.* Rank \#6753. MSC 91A40 (Other game-theoretic models), 91B32. arXiv math.CO, cs.GT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An envy-free connected cake division cuts \[0, 1\] into n intervals of lengths x<sub>1</sub>, …, x<sub>n</sub> ≥ 0 summing to 1—a point of the standard (n − 1)-simplex Δ<sup>n−1</sup>—and assigns one piece to each agent so every agent weakly prefers their own piece to every other.

**Problem.** The Stromquist–Woodall–Su theorem proves that for any n players with continuous hungry preferences (never preferring an empty piece over a nonempty one), an envy-free connected division into n pieces always exists.

**How the definition helps.** Labeling each vertex of a triangulated simplex by which piece its assigned owner prefers satisfies Sperner's boundary condition because hungry agents never pick a zero-length piece on a boundary face; Sperner's lemma yields a panchromatic subsimplex whose limit as mesh → 0 gives an envy-free cut by compactness (our own).

**Wikipedia:** [Envy-free cake-cutting](https://en.wikipedia.org/wiki/Envy-free_cake-cutting). It says: “It is a division of a heterogeneous resource ("cake") that satisfies the envy-free criterion, namely, that every partner feels that their allocated share is at least as good as any other share, according to their own subjective valuation.”

**Sources:**

- Walter Stromquist, How to cut a cake fairly, American Mathematical Monthly 87 (1980)
- Francis Edward Su, Rental harmony: Sperner's lemma in fair division, Amer. Math. Monthly 106 (1999)

### Resource monotonicity replaces IIA to select the utopia-proportional bargaining split

**Remember:** Requiring expanding feasible sets with fixed utopia bounds to hurt neither player forces the ray from disagreement to utopia.

*Makes the theorem clean to state or prove.* Rank \#7688. MSC 91A12 (Cooperative games), 91B26. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a two-player bargaining problem (S, d), the utopia point u(S, d) records each player's highest individually rational feasible payoff. Individual monotonicity requires that if the feasible set expands while player i's utopia payoff stays fixed, player j cannot become worse off.

**Problem.** The Kalai–Smorodinsky theorem proves that Pareto efficiency, symmetry, affine invariance, and individual monotonicity uniquely select the maximal point of S on the line segment joining d to u(S, d).

**How the definition helps.** After affinely rescaling d to (0, 0) and the utopia point to (1, 1), the minimal symmetric triangle containing the ray endpoint (t, t) has the exact same utopia point (1, 1); symmetry fixes (t, t) on the triangle, and monotonicity plus Pareto efficiency immediately pin the solution on S to (t, t) (our own). Extending monotonicity cleanly to three or more players is where the difficulty moves (our own).

**Wikipedia:** [Kalai–Smorodinsky bargaining solution](https://en.wikipedia.org/wiki/Kalai%E2%80%93Smorodinsky_bargaining_solution). It says: “The main difference between the two solutions is that the Nash solution satisfies independence of irrelevant alternatives, while the KS solution instead satisfies resource monotonicity.”

**Sources:**

- Ehud Kalai, Meir Smorodinsky, Other solutions to Nash's bargaining problem, Econometrica 43 (1975)

### Grim trigger Nash reversion proves Friedman's subgame-perfect Folk theorem

**Remember:** Threatening permanent reversion to a stage Nash equilibrium makes punishment automatically subgame-perfect for high δ.

*Makes the theorem clean to state or prove.* Rank \#7730. MSC 91A20 (Multistage and repeated games), 91A11. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In an infinitely repeated discounted game, a grim trigger strategy plays a cooperative action profile as long as everyone has complied, and switches permanently to a fixed stage-game Nash equilibrium forever after any observed deviation.

**Problem.** Friedman's Folk theorem states that any feasible stage-game payoff vector strictly Pareto-dominating a stage-game Nash equilibrium can be sustained as a subgame-perfect equilibrium for all sufficiently large discount factors δ &lt; 1.

**How the definition helps.** Because repeating a stage-game Nash equilibrium forever is already a subgame-perfect equilibrium on the punishment subgame, credibility of the threat holds automatically without designing multi-phase minimax punishments; checking cooperation then reduces to one geometric-series inequality for δ (our own). Sustaining payoffs below stage Nash down to minimax requires Fudenberg–Maskin's harder punishment schemes (our own).

**Wikipedia:** [Grim trigger](https://en.wikipedia.org/wiki/Grim_trigger). It says: “Initially, a player using grim trigger will cooperate, but as soon as the opponent defects (thus satisfying the trigger condition), the player using grim trigger will defect for the remainder of the iterated game.”

**Sources:**

- James W. Friedman, A non-cooperative equilibrium for supergames, Review of Economic Studies 38 (1971)

### Dominated corner vertices characterize finite cop-win graphs inductively

**Remember:** A corner vertex whose closed neighborhood lies in another's retracts cleanly, so cop-win equals dismantlable.

*Makes the theorem clean to state or prove.* Rank \#7769. MSC 91A24 (Positional games (pursuit and evasion, etc.)), 05C57. arXiv math.CO, cs.GT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a finite undirected graph G, a vertex u is dominated (a corner) by a vertex v if every neighbor of u, together with u itself, belongs to the closed neighborhood N\[v\]. A graph is dismantlable if repeatedly deleting corners reduces it to a single vertex.

**Problem.** The Nowakowski–Winkler / Quilliot theorem proves that a finite graph is cop-win (a single pursuer always captures an evader in alternating vertex moves) if and only if it is dismantlable, giving a polynomial-time recognition algorithm.

**How the definition helps.** Mapping a corner u onto its dominator v defines a graph retraction f: G → G − u; the cop simply plays a winning strategy on G − u against the robber's shadow f(r) and captures the real robber on the next turn when shadow capture occurs (our own). Showing that every cop-win graph must possess at least one corner on the penultimate capture move carries the converse (our own).

**Wikipedia:** [Cop-win graph](https://en.wikipedia.org/wiki/Cop-win_graph). It says: “Finite cop-win graphs are also called dismantlable graphs or constructible graphs, because they can be dismantled by repeatedly removing a dominated vertex (one whose closed neighborhood is a subset of another vertex's neighborhood) or constructed by repeatedly adding such a vertex.”

**Sources:**

- Richard Nowakowski, Peter Winkler, Vertex-to-vertex pursuit in a graph, Discrete Mathematics 43 (1983)

### Scale-invariant axioms uniquely select the Nash bargaining product

**Remember:** Rescaling the Nash-product maximizer to (1/2, 1/2) makes symmetry and IIA force uniqueness in one step.

*True by definition.* Rank \#8651. MSC 91A12 (Cooperative games), 91B26. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A two-person bargaining problem consists of a compact convex set S of feasible utility pairs and a disagreement point d in S. The Nash bargaining solution maximizes the product (u<sub>1</sub> − d<sub>1</sub>)(u<sub>2</sub> − d<sub>2</sub>) over feasible pairs dominating d.

**Problem.** The Nash bargaining solution is the unique rule satisfying Pareto efficiency, symmetry, invariance to positive affine utility rescalings, and independence of irrelevant alternatives.

**How the definition helps.** Apply a positive affine transformation sending d to (0, 0) and the Nash-product maximizer to (1/2, 1/2) (our own). Convexity places the transformed set inside the symmetric triangle u<sub>1</sub> + u<sub>2</sub> ≤ 1, where efficiency and symmetry pick (1/2, 1/2), and IIA pulls that choice back to S (our own).

**Wikipedia:** [Cooperative bargaining](https://en.wikipedia.org/wiki/Cooperative_bargaining). It says: “John Forbes Nash Jr. came up with the Nash bargaining solution. It is the unique solution to a two-person bargaining problem that satisfies the axioms of scale invariance, symmetry, efficiency, and independence of irrelevant alternatives.”

**Sources:**

- J. F. Nash, The bargaining problem, Econometrica 18 (1950), 155–162

### Risk dominance selects a unique equilibrium in 2×2 coordination games

**Remember:** Maximizing the product of unilateral deviation losses picks the equilibrium with the larger basin of attraction.

*Makes the theorem clean to state or prove.* Rank \#8690. MSC 91A10 (Noncooperative games), 91A11. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a 2×2 coordination game with two strict pure Nash equilibria, one equilibrium risk-dominates the other if it has the larger product of unilateral deviation losses (equivalently, the larger best-response basin of attraction under strategic uncertainty).

**Problem.** Harsanyi and Selten's selection theory, Kandori–Mailath–Rob evolutionary mutation dynamics, and Carlsson–van Damme global games all select the unique risk-dominant equilibrium in generic 2×2 coordination games.

**How the definition helps.** Comparing deviation-loss products directly compares the threshold belief p\* at which a player is indifferent between the two actions, immediately identifying which equilibrium survives wider uncertainty or requires more simultaneous mutations to escape (our own). Generalizing risk dominance cleanly beyond 2×2 games carries the main remaining difficulty (our own).

**Wikipedia:** [Risk dominance](https://en.wikipedia.org/wiki/Risk_dominance). It says: “Conversely, a Nash equilibrium is considered risk dominant if it has the largest basin of attraction (i.e. is less risky).”

**Sources:**

- John C. Harsanyi, Reinhard Selten, A General Theory of Equilibrium Selection in Games (1988)

### All-pay waiting costs force a unique exponential hazard in the war of attrition

**Remember:** Equating marginal waiting cost dt to rival exit hazard times prize V forces the exponential density (1/V)e<sup>−t/V</sup>.

*Makes the theorem clean to state or prove.* Rank \#8733. MSC 91A55 (Games of timing), 91A22. arXiv econ.TH, q-bio.PE. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the symmetric war of attrition timing game, two players simultaneously choose stopping times t<sub>1</sub>, t<sub>2</sub> ≥ 0 while paying flow cost 1 per unit time until the first player quits, at which instant the survivor wins prize V &gt; 0 and both stop paying.

**Problem.** The Bishop–Cannings theorem proves that the symmetric war of attrition has a unique mixed evolutionarily stable strategy: each player quits at an exponential density f(t) = (1/V) exp(−t/V) on \[0, ∞), dissipating the entire expected surplus V.

**How the definition helps.** In any mixed equilibrium on \[0, ∞), a player must be indifferent between quitting at t and waiting to t + dt; balancing the certain waiting cost dt against the win probability (f(t)/(1 − F(t))) dt times V immediately yields the constant hazard ODE f/(1 − F) = 1/V, which integrates directly to the exponential distribution (our own). Asymmetric valuations introduce multiple boundary equilibria (our own).

**Wikipedia:** [War of attrition (game)](https://en.wikipedia.org/wiki/War_of_attrition_%28game%29). It says: “In game theory, the war of attrition is a dynamic timing game in which players choose a time to stop, and fundamentally trade off the strategic gains from outlasting other players and the real costs expended with the passage of time.”

**Sources:**

- John Maynard Smith, The theory of games and the evolution of animal conflicts, J. Theor. Biol. 47 (1974)
- D. T. Bishop, C. Cannings, A generalized war of attrition, J. Theor. Biol. 70 (1978)

### Relaxing best replies by ε guarantees small-support approximate Nash equilibria

**Remember:** Allowing ε-suboptimal best replies lets random k-samples approximate any mixed Nash equilibrium with O(log n / ε²) support.

*Makes the theorem clean to state or prove.* Rank \#9688. MSC 91A10 (Noncooperative games), 91A68. arXiv cs.GT, econ.TH. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In a strategic game, a strategy profile σ is an ε-Nash equilibrium (or ε-equilibrium) if no player can gain strictly more than ε in expected payoff by unilaterally deviating to another strategy.

**Problem.** The Lipton–Markakis–Mehta theorem shows that every finite two-player game with \[0, 1\] payoffs has an ε-Nash equilibrium whose mixed strategies are uniform over multisets of size O(log n / ε²), yielding a quasi-polynomial algorithm and rational-probability solutions.

**How the definition helps.** Because the equilibrium inequality tolerates an ε slack, drawing k = O(log n / ε²) independent samples from an exact Nash equilibrium preserves every action's expected payoff within ε/2 by Hoeffding's inequality and a union bound (our own). Exact Nash equilibria can require full support or irrational probabilities in 3+ player games, which the ε-slack bypasses (our own).

**Wikipedia:** [Epsilon-equilibrium](https://en.wikipedia.org/wiki/Epsilon-equilibrium). It says: “In an approximate Nash equilibrium, this requirement is weakened to allow the possibility that a player may have a small incentive to do something different.”

**Sources:**

- Richard J. Lipton, Evangelos Markakis, Aranyak Mehta, Playing large games using simple strategies, EC (2003)

### Nested max-cost tiers make the airport Shapley value an equal incremental split

**Remember:** Decomposing c(S) = max<sub>i ∈ S</sub> c<sub>i</sub> into incremental runway tiers splits each tier equally among all planes requiring it.

*True by definition.* Rank \#10307. MSC 91A80 (Applications of game theory), 91A12. arXiv cs.GT, econ.TH. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the Littlechild–Owen airport game, each aircraft i requires a runway of cost c<sub>i</sub> (ordered 0 = c<sub>0</sub> ≤ c<sub>1</sub> ≤ … ≤ c<sub>m</sub>), and the cost of serving any coalition S of flights is the maximum runway cost needed by its members, c(S) = max<sub>i ∈ S</sub> c<sub>i</sub>.

**Problem.** The Littlechild–Owen theorem proves that the Shapley value of the airport game avoids exponential coalition sums and equals the simple serial rule: divide each incremental cost c<sub>k</sub> − c<sub>k−1</sub> equally among all flights needing length at least c<sub>k</sub>.

**How the definition helps.** Because max<sub>i ∈ S</sub> c<sub>i</sub> equals the sum over tiers k of (c<sub>k</sub> − c<sub>k−1</sub>) times the indicator that S intersects the set N<sub>k</sub> of aircraft needing tier k, additivity, symmetry, and dummy-player immediately assign every aircraft in N<sub>k</sub> an equal 1/\|N<sub>k</sub>\| share of tier k and 0 to smaller aircraft (our own). Generalizing to non-nested tree or network cost-sharing requires computing Harsanyi dividends on partial orders (our own).

**Wikipedia:** [Airport problem](https://en.wikipedia.org/wiki/Airport_problem). It says: “Divide the incremental cost of providing the minimum level of required facility for the second smallest type of aircraft (above the cost of the smallest type) equally among the number of landings of all but the smallest type of aircraft. ... The authors note that the resulting set of landing charges is the Shapley value for an appropriately defined game.”

**Sources:**

- S. C. Littlechild, Guillermo Owen, A simple expression for the Shapley value in a special case, Management Science 20 (1973)

### Finite-depth iterated best replies over a level-0 anchor predict experimental play

**Remember:** Truncating reasoning at k steps above a level-0 anchor yields recursive closed-form predictions for experiments.

*Makes the theorem clean to state or prove.* Rank \#11024. MSC 91A90 (Experimental studies), 91A26. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the Camerer–Ho–Chong cognitive hierarchy model, players are stratified by integer reasoning depth k = 0, 1, 2, … drawn from a Poisson(τ) distribution: level-0 players randomize uniformly, and each level-k player best-responds to the normalized truncated distribution of lower levels 0, …, k − 1.

**Problem.** The cognitive hierarchy model yields a unique recursive prediction for any finite game without fixed-point multiplicity, converges to Nash equilibrium as τ → ∞ in dominance-solvable games, and quantitatively accounts for experimental choices in p-beauty contests and entry games.

**How the definition helps.** Because each level k depends strictly on levels strictly below k rather than simultaneously on its own or higher levels, solving the model requires only finite forward induction from level 0 instead of solving coupled fixed-point equations (our own). Specifying the behavioral level-0 anchor in novel games carries the empirical modeling burden (our own).

**Wikipedia:** [Cognitive hierarchy theory](https://en.wikipedia.org/wiki/Cognitive_hierarchy_theory). It says: “Cognitive hierarchy theory (CHT) is a behavioral model originating in behavioral economics and game theory that attempts to describe human thought processes in strategic games. CHT aims to improve upon the accuracy of predictions made by standard analytic methods”

**Sources:**

- Colin F. Camerer, Teck-Hua Ho, Juin-Kuan Chong, A cognitive hierarchy model of games, Quarterly Journal of Economics 119 (2004)

### Independence of irrelevant alternatives turns decisive coalitions into an ultrafilter

**Remember:** Pairwise IIA turns decisive coalitions into a finite ultrafilter, which must be a single dictator.

*Makes the theorem clean to state or prove.* Rank \#783. MSC 91B14 (Social choice), 91B12. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A social welfare function maps profiles of individual strict rankings over at least three alternatives to a transitive social ranking. Independence of irrelevant alternatives (IIA) requires the social ranking of x versus y to depend only on each voter's ranking of x versus y; a coalition G is decisive if unanimous preference in G forces the social order.

**Problem.** Arrow's impossibility theorem proves that with finitely many voters and at least three alternatives, every unanimous social welfare function satisfying IIA is a dictatorship.

**How the definition helps.** IIA plus transitivity over three alternatives lets decisive coalitions pass from one pair to every pair and forces the family of decisive coalitions to be closed under intersections and complements—an ultrafilter (our own). On a finite voter set, every ultrafilter is principal, pinpointing a single dictator (our own).

**Wikipedia:** [Arrow's impossibility theorem](https://en.wikipedia.org/wiki/Arrow%27s_impossibility_theorem). It says: “Specifically, no such rule can satisfy independence of irrelevant alternatives, the principle that a choice between two alternatives A and B should not depend on the quality of some third, unrelated option, C.”

**Sources:**

- K. J. Arrow, Social Choice and Individual Values (1951)

### Lottery continuity excludes lexicographic preferences for expected utility

**Remember:** Requiring an indifferent mixture pL + (1 − p)N for L ≼ M ≼ N rules out lexicographic scales.

*Rules out counterexamples.* Rank \#1649. MSC 91B16 (Utility theory), 91B06. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite lottery assigns nonnegative probabilities summing to one to finitely many outcomes. A preference satisfies continuity if, whenever L ≼ M ≼ N, some mixture pL + (1−p)N with p in \[0,1\] is indifferent to M. So no lottery is infinitely better or worse than another.

**Problem.** For finite lotteries, complete, transitive, continuous and independent preferences admit an expected utility representation. One lottery is weakly preferred to another exactly when its expected utility is at least as high.

**How the definition helps.** Continuity rules out ranking lotteries by two expected scores lexicographically (our own). If M ties L on the first score but beats it on the second, and N beats both on the first, then any positive weight on N puts the mixture above M and zero weight leaves it below M (our own). The expected utility theorem needs this mixture test to calibrate utilities (our own).

**Wikipedia:** [Von Neumann–Morgenstern utility theorem](https://en.wikipedia.org/wiki/Von_Neumann%E2%80%93Morgenstern_utility_theorem), [Lexicographic preferences](https://en.wikipedia.org/wiki/Lexicographic_preferences). It says: “These axioms, apart from continuity, are often justified using the Dutch book theorems (whereas continuity is used to set aside lexicographic or infinitesimal utilities).”

**Sources:**

- [J. von Neumann and O. Morgenstern, Theory of Games and Economic Behavior, Princeton University Press (1944; 2nd ed. 1947, with the utility axioms)](https://doi.org/10.1515/9781400829460)

### Separating two sides guarantees a stable matching

**Remember:** Allowing pairs only across two sides lets deferred acceptance terminate with no blocking pair.

*Rules out counterexamples.* Rank \#2468. MSC 91B68 (Matching models). arXiv econ.TH. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A matching is stable if no two people would both rather pair with each other than keep their assigned partners. In the two-sided model only members of opposite sides can pair, so one side can propose while the other holds offers.

**Problem.** Two finite, equally sized sides with strict, complete rankings of the opposite side always admit a stable matching.

**How the definition helps.** In deferred acceptance each receiver keeps the best offer so far, so no rejected proposer can form a blocking pair (our own). In the roommates model, where any pair may form, let A rank B then C, B rank C then A, C rank A then B, and all rank D last (our own). Whoever pairs with D can form a mutually preferred pair, so no stable matching exists (our own).

**Wikipedia:** [Stable roommates problem](https://en.wikipedia.org/wiki/Stable_roommates_problem), [Gale–Shapley algorithm](https://en.wikipedia.org/wiki/Gale%E2%80%93Shapley_algorithm). It says: “Unlike the stable marriage problem, a stable matching may fail to exist for certain sets of participants and their preferences.”

**Sources:**

- [D. Gale, L. S. Shapley. College Admissions and the Stability of Marriage (1962).](https://doi.org/10.1080/00029890.1962.11989827)

### Upper-envelope value functions drop optimizer derivatives in comparative statics

**Remember:** Writing V(t) = max<sub>x</sub> f(x, t) makes each fixed-x curve tangent from below, so V'(t) = ∂<sub>t</sub> f(x\*(t), t) directly.

*True by definition.* Rank \#2496. MSC 91B02 (Fundamental topics (basic mathematics, methodology; applicable to economics in general)), 90C31. arXiv econ.TH, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a parameterized optimization problem, the value function is V(t) = max<sub>x ∈ X</sub> f(x, t), the upper envelope of the family of parameter curves t ↦ f(x, t) indexed by fixed choices x.

**Problem.** By the envelope theorem, wherever V is differentiable and attained at x\*(t), its derivative equals the partial derivative holding the optimizer fixed: V'(t) = ∂f/∂t (x\*(t), t).

**How the definition helps.** Because V(s) ≥ f(x\*(t), s) for all s with equality at s = t, the difference V(s) − f(x\*(t), s) is minimized at s = t, so its derivative vanishes there (our own). Indirect shifts dx\*/dt cancel identically without computing how x\*(t) moves (our own).

**Wikipedia:** [Envelope theorem](https://en.wikipedia.org/wiki/Envelope_theorem). It says: “As we change parameters of the objective, the envelope theorem shows that, in a certain sense, changes in the optimizer of the objective do not contribute to the change in the objective function.”

**Sources:**

- P. Milgrom and I. Segal, Envelope theorems for arbitrary choice sets, Econometrica 70 (2002), 583–601

### Compensated expenditure splits Marshallian price effects into the Slutsky equation

**Remember:** Differentiating h(p, u) = x(p, e(p, u)) splits price response into symmetric substitution minus income.

*True by definition.* Rank \#3127. MSC 91B42 (Consumer behavior, demand theory), 91B16. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Marshallian demand x(p, w) maximizes utility given wealth w, while Hicksian compensated demand h(p, u) minimizes expenditure e(p, u) to reach utility u. By duality, they satisfy the identity h<sub>i</sub>(p, u) = x<sub>i</sub>(p, e(p, u)).

**Problem.** The Slutsky equation decomposes every uncompensated demand derivative into a substitution effect and an income effect: ∂x<sub>i</sub>/∂p<sub>j</sub> = ∂h<sub>i</sub>/∂p<sub>j</sub> − x<sub>j</sub> ∂x<sub>i</sub>/∂w, where the substitution matrix (∂h<sub>i</sub>/∂p<sub>j</sub>) is symmetric and negative semidefinite.

**How the definition helps.** Applying the chain rule to h<sub>i</sub>(p, u) = x<sub>i</sub>(p, e(p, u)) and plugging in Shephard's lemma ∂e/∂p<sub>j</sub> = h<sub>j</sub> = x<sub>j</sub> yields the Slutsky identity in two lines (our own). Symmetry and negative semidefiniteness of ∂h<sub>i</sub>/∂p<sub>j</sub> then follow straight from the Hessian of the concave expenditure function (our own).

**Wikipedia:** [Slutsky equation](https://en.wikipedia.org/wiki/Slutsky_equation). It says: “In microeconomics, the Slutsky equation (or Slutsky identity), named after Eugen Slutsky, relates changes in Marshallian (uncompensated) demand to changes in Hicksian (compensated) demand, which is known as such since it compensates the consumer's wealth so that the originally chosen bundle remains affordable.”

**Sources:**

- E. Slutsky, Sulla teoria del bilancio del consumatore, Giornale degli Economisti 51 (1915), 1–26

### Single-peaked preferences escape Arrow's impossibility theorem

**Remember:** Lining options so each voter's preference falls from one peak bans cycles and makes the median win.

*Rules out counterexamples.* Rank \#3834. MSC 91B12 (Voting theory), 91B14. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Voters' strict rankings are single-peaked if the alternatives can be placed on one common line with the following property. Each voter has a favorite, called the peak, and on each side of the peak prefers the alternative nearer to it.

**Problem.** For an odd number of voters with single-peaked rankings, the majority order has no cycles, and the median peak beats every other alternative. With at least three voters and finitely many alternatives, majority rule on this domain satisfies unanimity, independence of irrelevant alternatives and nondictatorship.

**How the definition helps.** Against any challenger, every voter whose peak is at the median peak or beyond it prefers the median peak, and these voters form a majority (our own). On any three alternatives in line order no voter ranks the middle one last, which rules out the cyclic profile A-B-C, B-C-A, C-A-B (our own). Black's theorem gives majority transitivity on this domain (our own).

**Wikipedia:** [Single peaked preferences](https://en.wikipedia.org/wiki/Single_peaked_preferences), [Arrow's impossibility theorem](https://en.wikipedia.org/wiki/Arrow%27s_impossibility_theorem), [Median voter theorem](https://en.wikipedia.org/wiki/Median_voter_theorem). It says: “If the domain is restricted to profiles where every individual has a single-peaked preference with respect to the linear ordering, then social preferences are acyclic.”

**Sources:**

- [Black, D. (1948). On the rationale of group decision-making. Journal of Political Economy 56(1), 23–34.](https://doi.org/10.1086/256633)
- [Arrow, K. J. (1950). A difficulty in the concept of social welfare. Journal of Political Economy 58(4), 328–346.](https://doi.org/10.1086/256963)

### Walras's law forces the last market to clear once all others do

**Remember:** Summing budgets gives p·z(p) = 0, letting Brouwer's theorem clear every market on the simplex.

*True by definition.* Rank \#4516. MSC 91B50 (General equilibrium theory), 91B24. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** At price vector p, the aggregate excess demand z(p) equals total market demand minus total supply. Walras's law is the identity p·z(p) = 0 holding at every price vector whenever all agents exhaust their budgets.

**Problem.** If continuous excess demand z(p) is homogeneous of degree zero and obeys Walras's law, then clearing n − 1 markets at positive prices automatically clears the nth, and a general equilibrium price vector exists on the simplex.

**How the definition helps.** Because p·z(p) = 0 identically, z<sub>1</sub> = ⋯ = z<sub>n-1</sub> = 0 with p<sub>n</sub> &gt; 0 forces z<sub>n</sub> = 0 at once (our own). Geometrically, Walras's law keeps z(p) tangent to the price sphere/simplex, letting Brouwer's fixed-point theorem find a market-clearing price vector (our own).

**Wikipedia:** [Walras's law](https://en.wikipedia.org/wiki/Walras%27s_law). It says: “The law asserts that because all economic agents face budget constraints, the total value of excess demand across all markets must equal the total value of excess supply—meaning these values sum to zero. This relationship holds regardless of whether the prevailing prices represent general equilibrium prices.”

**Sources:**

- K. J. Arrow and G. Debreu, Existence of an equilibrium for a competitive economy, Econometrica 22 (1954), 265–290

### Model-consistent conditional expectations make forecast errors orthogonal to news

**Remember:** Defining rational forecasts as E\[X \| F<sub>t</sub>\] makes forecast errors orthogonal to every known variable.

*True by definition.* Rank \#4555. MSC 91B70 (Stochastic models in economics), 91B51. arXiv econ.TH, econ.EM. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Under Muth's rational expectations hypothesis, an agent's subjective forecast of a future economic variable X<sub>t+1</sub> coincides with the objective conditional expectation E\[X<sub>t+1</sub> \| F<sub>t</sub>\] generated by the model given current information F<sub>t</sub>.

**Problem.** Rational forecast errors ε<sub>t+1</sub> = X<sub>t+1</sub> − E\[X<sub>t+1</sub> \| F<sub>t</sub>\] have mean zero and are strictly orthogonal to every F<sub>t</sub>-measurable variable, which makes Hall's consumption marginal utility a martingale and enables GMM moment tests.

**How the definition helps.** In L<sup>2</sup>, conditional expectation E\[· \| F<sub>t</sub>\] is the orthogonal projection onto the subspace of F<sub>t</sub>-measurable random variables (our own). Therefore E\[ε<sub>t+1</sub> Z<sub>t</sub>\] = 0 for every known instrument Z<sub>t</sub> holds automatically by projection orthogonality (our own).

**Wikipedia:** [Rational expectations](https://en.wikipedia.org/wiki/Rational_expectations). It says: “Under these assumptions, agents are presumed to use all relevant and available information, making their expectations “model‑consistent”.”

**Sources:**

- J. F. Muth, Rational expectations and the theory of price movements, Econometrica 29 (1961), 315–335

### Per-effective-worker coordinates collapse Solow–Swan growth to one scalar ODE

**Remember:** Dividing capital by effective labor AL reduces growth to one autonomous ODE k̇ = sf(k) − (n+g+δ)k.

*Makes the theorem clean to state or prove.* Rank \#5247. MSC 91B62 (Economic growth models), 34C60. arXiv econ.TH, econ.GN. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In the Solow–Swan model with constant-returns output Y = F(K, AL), labor growth n, technology growth g, depreciation δ, and savings rate s, intensive capital is defined as capital per effective worker k = K/(AL) with intensive production f(k) = F(k, 1).

**Problem.** Under diminishing marginal returns and Inada limits, intensive capital k(t) converges globally to a unique positive steady state k\* where long-run per-capita output grows solely at the technology rate g.

**How the definition helps.** Factoring out scale AL by degree-one homogeneity collapses a three-variable non-autonomous system (K, L, A) into the single autonomous equation k̇ = sf(k) − (n + g + δ)k (our own). Concavity of f(k) then makes the concave curve sf(k) cross the ray (n + g + δ)k at one globally attracting point k\* (our own).

**Wikipedia:** [Solow–Swan model](https://en.wikipedia.org/wiki/Solow%E2%80%93Swan_model). It says: “Mathematically, the Solow–Swan model is a nonlinear system consisting of a single ordinary differential equation that models the evolution of the per capita stock of capital.”

**Sources:**

- R. M. Solow, A contribution to the theory of economic growth, Q. J. Econ. 70 (1956), 65–94

### Incentive and participation constraints turn delegation into constrained optimization

**Remember:** Encoding hidden effort as incentive and participation constraints reduces contract design to a standard Lagrangian.

*Makes the theorem clean to state or prove.* Rank \#5279. MSC 91B43 (Principal-agent models), 91B41. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a principal-agent model, a principal offers a payment contract w(y) contingent on observable output y to an agent who chooses hidden effort e. A contract is feasible if it satisfies individual rationality (expected utility meets the agent's reservation level) and incentive compatibility (the target effort maximizes the agent's expected utility).

**Problem.** Holmström's informativeness principle shows that an additional signal z improves the optimal contract if and only if output y is not a sufficient statistic for (y, z) with respect to the agent's effort.

**How the definition helps.** Formulating agency conflict through explicit IR and IC constraints lets the principal's problem be solved by Lagrange multipliers (our own). In the first-order condition 1/u'(w(y, z)) = λ + μ ∂<sub>e</sub> ln f(y, z \| e), the optimal wage depends on z precisely when the score ∂<sub>e</sub> ln f(y, z \| e) depends on z, i.e., when y fails sufficiency (our own).

**Wikipedia:** [Principal–agent problem](https://en.wikipedia.org/wiki/Principal%E2%80%93agent_problem). It says: “The principal–agent problem (often abbreviated agency problem) refers to the conflict in interests and priorities that arises when one person or entity (the "agent") takes actions on behalf of another person or entity (the "principal").”

**Sources:**

- B. Holmström, Moral hazard and observability, Bell J. Econ. 10 (1979), 74–91

### Maximizing the product of utilities yields scale-invariant Nash social welfare

**Remember:** Maximizing ∏ u<sub>i</sub> is invariant to utility scales and guarantees both Pareto efficiency and EF1.

*True by definition.* Rank \#6001. MSC 91B32 (Resource and cost allocation (including fair division, apportionment, etc.)), 91B15. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Nash social welfare of an allocation giving positive utilities u<sub>1</sub>, ..., u<sub>n</sub> is the product ∏<sub>i=1</sub><sup>n</sup> u<sub>i</sub> (equivalently its geometric mean or logarithmic sum ∑ ln u<sub>i</sub>).

**Problem.** Maximizing Nash social welfare is invariant under positive rescalings of each agent's utility, and for additive indivisible goods every maximum Nash welfare allocation is both Pareto optimal and envy-free up to one item (EF1).

**How the definition helps.** Rescaling agent i's utility by c<sub>i</sub> &gt; 0 multiplies ∏ u<sub>i</sub> by the constant c<sub>i</sub>, leaving the maximizer untouched (our own). In log coordinates, swapping an item from an envied bundle to an envious agent raises ∑ ln u<sub>i</sub> whenever envy persists after removing one item, proving EF1 by optimality (our own).

**Wikipedia:** [Nash welfare rule](https://en.wikipedia.org/wiki/Nash_welfare_rule). It says: “Because the logarithm of the Nash welfare equals the sum of the logarithms of the utilities, maximizing the Nash welfare rewards increases in the utility of an agent in inverse proportion to that agent's current utility level:”

**Sources:**

- I. Caragiannis et al., The unreasonable fairness of maximum Nash welfare, ACM TEAC 7 (2019), 1–32

### Mean-preserving spreads equate added zero-mean noise with greater risk

**Remember:** Defining higher risk as pushing mass out without shifting the mean matches adding conditional zero-mean noise.

*True by definition.* Rank \#6787. MSC 91B05 (Risk models (general)), 91B06. arXiv econ.TH, math.PR. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A distribution B is a mean-preserving spread of A if B is obtained from A by shifting probability mass outward toward the tails without changing the mean, equivalently if Y = X + ε with E\[ε \| X\] = 0 for X \~ A and Y \~ B.

**Problem.** Rothschild and Stiglitz's theorem shows that for equal-mean gambles, B is a mean-preserving spread of A if and only if every risk-averse expected-utility maximizer weakly prefers A to B (second-order stochastic dominance).

**How the definition helps.** Writing Y = X + ε with E\[ε \| X\] = 0 makes E\[u(Y)\] ≤ E\[u(X)\] an immediate one-line application of conditional Jensen's inequality for every concave utility u (our own). The harder converse constructs the zero-mean noise coupling from integrated CDF dominance (our own).

**Wikipedia:** [Mean-preserving spread](https://en.wikipedia.org/wiki/Mean-preserving_spread). It says: “In probability and statistics, a mean-preserving spread (MPS) is a change from one probability distribution A to another probability distribution B, where B is formed by spreading out one or more portions of A's probability density function or probability mass function while leaving the mean (the expected value) unchanged.”

**Sources:**

- M. Rothschild and J. E. Stiglitz, Increasing risk: I. A definition, J. Econ. Theory 2 (1970), 225–243

### Quasilinear utility eliminates wealth effects so consumer surplus is exact

**Remember:** Making utility linear in money x + v(y) removes wealth effects so Marshallian and Hicksian surplus coincide.

*True by definition.* Rank \#6821. MSC 91B08 (Individual preferences), 91B42. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Preferences over a numeraire good x (money) and other goods y are quasilinear if they admit a utility representation u(x, y) = x + v(y) that is additively separable and linear in x.

**Problem.** With quasilinear utility and interior money holdings, demand for y is independent of wealth, and compensating variation, equivalent variation, and Marshallian consumer surplus are all identically equal.

**How the definition helps.** Substituting the budget constraint x = w − p·y makes the consumer maximize v(y) − p·y + w, where wealth w is an additive constant that drops out of first-order conditions (our own). Because marginal utility of money is constant at 1, dollar welfare changes integrate inverse demand exactly (our own).

**Wikipedia:** [Quasilinear utility](https://en.wikipedia.org/wiki/Quasilinear_utility). It says: “A useful property of the quasilinear utility function is that the Marshallian/Walrasian demand for y1,…,yn does not depend on wealth and is thus not subject to a wealth effect;”

**Sources:**

- A. Mas-Colell, M. D. Whinston, and J. R. Green, Microeconomic Theory (1995)

### Selfish Wardrop routing lets adding a fast link worsen equilibrium travel time

**Remember:** Equating route latencies under selfish flow lets a new shortcut trap drivers in slower equilibrium travel.

*Rules out counterexamples.* Rank \#6863. MSC 91B74 (Economic models of real-world systems (e.g., electricity markets, etc.)), 91A43. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a congested network, a Wardrop user equilibrium assigns flows across origin–destination paths so that all used paths have equal travel latency and no unused path is strictly faster; unlike a social optimum, users equate average rather than marginal latencies.

**Problem.** Braess's paradox proves that adding a zero-cost shortcut edge to a congested network can strictly increase equilibrium travel time for every user (e.g., from 1.5 to 2 in the classic four-node Wheatstone network).

**How the definition helps.** In the Wheatstone network with two congestible links of latency x and two fixed links of latency 1, adding a zero-cost bridge creates a dominant zigzag route whose latency 2x beats every alternative until all flow shifts onto it, pushing everyone's delay from 1.5 to 2 (our own). Selfish routing ignores the marginal congestion externality imposed on other drivers (our own).

**Wikipedia:** [Braess's paradox](https://en.wikipedia.org/wiki/Braess%27s_paradox). It says: “Braess's paradox is the observation that adding one or more roads to a road network can slow down overall traffic flow through it. The paradox was first discovered by, and later named after, the German mathematician Dietrich Braess in 1968.”

**Sources:**

- D. Braess, Über ein Paradoxon aus der Verkehrsplanung, Unternehmensforschung 12 (1968), 258–268

### Differentially costly signals separate unobserved worker types in equilibrium

**Remember:** Lower marginal signaling cost for high types creates an education threshold that separates types.

*Makes the theorem clean to state or prove.* Rank \#6897. MSC 91B39 (Labor markets), 91B44. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In Spence's job-market signaling model, workers privately know their productivity θ and choose an observable signal e (such as schooling) at cost c(e, θ) satisfying the single-crossing property: higher-productivity types have strictly lower marginal cost of acquiring e.

**Problem.** Even if schooling adds no direct productivity, differential signaling cost admits a separating equilibrium in which high-ability workers choose a threshold e\* that low-ability workers find too costly to mimic, revealing types to employers.

**How the definition helps.** Because high-type indifference curves in (e, wage) space are flatter than low-type ones, an interval of thresholds e\* lies above the low type's break-even cost yet below the high type's (our own). Any e\* in that band makes self-selection automatic (our own).

**Wikipedia:** [Signalling (economics)](https://en.wikipedia.org/wiki/Signalling_%28economics%29). It says: “Signals are most informative when they are differentially costly, meaning they are highly costly for low-quality signalers and less costly for high-quality signalers.”

**Sources:**

- M. Spence, Job market signaling, Q. J. Econ. 87 (1973), 355–374

### Gibbard–Satterthwaite counts reachable winners, so two-winner rules escape

**Remember:** Counting reachable outcomes instead of ballot names separates two-winner majority from manipulation.

*Rules out counterexamples.* Rank \#7802. MSC 91B12 (Voting theory), 91B14. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A voting rule maps each list of voters' strict rankings to one winner, and its possible outcomes are the candidates that win for at least one list. The rule is manipulable if some voter can get a winner they prefer by reporting a false ranking.

**Problem.** For finitely many voters and candidates, every voting rule on unrestricted strict rankings with at least three possible winners is dictatorial or manipulable. A dictator always gets their favorite among the possible winners.

**How the definition helps.** The theorem counts possible winners, not names on the ballot, so a rule that only ever picks between two candidates escapes it. With three voters, majority vote between two possible winners is strategyproof and not dictatorial, because misreporting can only hurt the voter's preferred option (our own).

**Wikipedia:** [Gibbard–Satterthwaite theorem](https://en.wikipedia.org/wiki/Gibbard%E2%80%93Satterthwaite_theorem). It says: “It is only assumed that at least three of them can win, i.e. are possible outcomes of the voting rule.”

**Sources:**

- [A. Gibbard, Manipulation of Voting Schemes: A General Result, Econometrica 41 (1973), 587–601](https://doi.org/10.2307/1914083)
- [M. A. Satterthwaite, Strategy-proofness and Arrow's conditions, Journal of Economic Theory 10 (1975), 187–217](https://doi.org/10.1016/0022-0531(75)90050-2)

### Non-rival consumption sums individual marginal rates to match transformation cost

**Remember:** One public-good unit enters every utility at once, so Pareto efficiency equates ∑ MRS<sub>i</sub> to MRT.

*True by definition.* Rank \#7838. MSC 91B18 (Public goods), 91B15. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A pure public good G is non-rival and non-excludable: the same total quantity G enters every consumer's utility u<sub>i</sub>(x<sub>i</sub>, G) simultaneously, while a private good is split as ∑ x<sub>i</sub> ≤ X with production frontier F(X, G) = 0.

**Problem.** The Samuelson condition states that an interior Pareto-efficient provision of a public good satisfies ∑<sub>i=1</sub><sup>n</sup> MRS<sub>i</sub> = MRT, where MRS<sub>i</sub> = (∂u<sub>i</sub>/∂G)/(∂u<sub>i</sub>/∂x<sub>i</sub>) and MRT is the marginal rate of transformation.

**How the definition helps.** Maximizing one consumer's utility while holding all others fixed introduces a single shared variable G in every constraint (our own). Differentiating the Lagrangian with respect to G adds all n individual marginal willingness-to-pay terms automatically, setting their sum equal to marginal production cost MRT (our own).

**Wikipedia:** [Samuelson condition](https://en.wikipedia.org/wiki/Samuelson_condition). It says: “For an economy with n consumers, the conditions is: ∑i=1nMRSi=MRT MRSi is individual i's marginal rate of substitution and MRT is the economy's marginal rate of transformation between the public good and an arbitrarily chosen private good.”

**Sources:**

- P. A. Samuelson, The pure theory of public expenditure, Rev. Econ. Stat. 36 (1954), 387–389

### Stochastic dominance orders gambles for every monotone or risk-averse utility

**Remember:** Ordering CDFs F ≤ G (or their integrals) certifies higher expected utility for all monotone (or concave) utilities.

*True by definition.* Rank \#8774. MSC 91B06 (Decision theory), 91B16. arXiv econ.TH, q-fin.RM. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Lottery X first-order stochastically dominates Y if its CDF satisfies F<sub>X</sub>(t) ≤ F<sub>Y</sub>(t) for all t. It second-order dominates Y if the integrated CDF satisfies ∫<sub>-∞</sub><sup>x</sup> F<sub>X</sub>(t) dt ≤ ∫<sub>-∞</sub><sup>x</sup> F<sub>Y</sub>(t) dt for all x.

**Problem.** X first-order (respectively second-order) dominates Y if and only if E\[u(X)\] ≥ E\[u(Y)\] for every nondecreasing (respectively nondecreasing concave) utility function u.

**How the definition helps.** Integration by parts rewrites E\[u(X)\] − E\[u(Y)\] as ∫ (F<sub>Y</sub>(t) − F<sub>X</sub>(t)) u′(t) dt, and a second integration by parts expresses it via −u″(t) ≥ 0 against the integrated CDF gap (our own). Testing against indicator and ramp utilities proves the converse (our own).

**Wikipedia:** [Stochastic dominance](https://en.wikipedia.org/wiki/Stochastic_dominance). It says: “Nevertheless, if we know some partial details about the utility function, then this may be enough to conclude something of the form "any utility function U that satisfies the given constraint must satisfy E\[U(X<sub>i</sub>)\] ≥ E\[U(X<sub>j</sub>)\]". In this case, we say that X<sub>i</sub> "stochastically dominates" X<sub>j</sub>.”

**Sources:**

- J. Hadar and W. R. Russell, Rules for ordering uncertain prospects, American Economic Review 59 (1969), 25–34
- M. Rothschild and J. E. Stiglitz, Increasing risk: I. A definition, Journal of Economic Theory 2 (1970), 225–243

### Constant returns to scale exhaust output in marginal factor payments via Euler

**Remember:** Degree-1 homogeneity F(λK, λL) = λF(K, L) differentiates at λ = 1 directly into output exhaustion.

*True by definition.* Rank \#8807. MSC 91B38 (Production theory, theory of the firm), 26B10. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A production function F(x<sub>1</sub>, ..., x<sub>m</sub>) exhibits constant returns to scale if it is positively homogeneous of degree one: scaling every input by any λ &gt; 0 scales output by the same factor, F(λx) = λF(x).

**Problem.** Under constant returns to scale and competitive factor pricing (each factor paid its marginal product), total factor payments exactly exhaust total output and long-run economic profit is identically zero.

**How the definition helps.** Differentiating the scaling identity F(λx) = λF(x) with respect to λ and setting λ = 1 yields Euler's theorem ∑ x<sub>j</sub> ∂F/∂x<sub>j</sub> = F(x) in one step (our own). Paying each factor its marginal product therefore accounts for every unit of output with zero residual (our own).

**Wikipedia:** [Returns to scale](https://en.wikipedia.org/wiki/Returns_to_scale). It says: “In economics, the concept of returns to scale arises in the context of a firm's production function. It explains the long-run linkage of increase in output (production) relative to associated increases in the inputs (factors of production).”

**Sources:**

- P. H. Wicksteed, An Essay on the Co-ordination of the Laws of Distribution (1894)

### Zero-profit factor-intensity pricing links output prices to real factor rewards

**Remember:** Inverting the 2×2 cost-share matrix shows higher output prices magnify the intensive factor's real pay.

*True by definition.* Rank \#8843. MSC 91B60 (Trade models), 91B50. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** In a competitive constant-returns two-good, two-factor Heckscher–Ohlin economy with no factor-intensity reversals, zero profit equates each good's price to its unit cost: p<sub>j</sub> = c<sub>j</sub>(w, r), where good 1 uses labor more intensively than good 2.

**Problem.** The Stolper–Samuelson theorem proves that a rise in the relative price of a good strictly increases the real return to the factor used intensively in that good and strictly lowers the real return to the other factor.

**How the definition helps.** Log-differentiating p<sub>j</sub> = c<sub>j</sub>(w, r) via Shephard's lemma yields θ<sub>jL</sub> ŵ + θ<sub>jK</sub> r̂ = p̂<sub>j</sub>, where each row's cost shares sum to 1 (our own). Because every p̂<sub>j</sub> is a convex combination of ŵ and r̂, the factor-price changes must bracket the goods-price changes (Jones's magnification effect) directly (our own).

**Wikipedia:** [Stolper–Samuelson theorem](https://en.wikipedia.org/wiki/Stolper%E2%80%93Samuelson_theorem). It says: “The theorem states that—under specific economic assumptions (constant returns to scale, perfect competition, equality of the number of factors to the number of products)—a rise in the relative price of a good will lead to a rise in the real return to that factor which is used most intensively in the production of the good, and conversely, to a fall in the real return to the other factor.”

**Sources:**

- W. F. Stolper and P. A. Samuelson, Protection and real wages, Rev. Econ. Stud. 9 (1941), 58–73

### Minimum expenditure is concave in prices as an infimum of linear costs

**Remember:** Each bundle's cost p·x is linear in prices, so the infimum over a utility set is concave.

*True by definition.* Rank \#8866. MSC 91B42 (Consumer behavior, demand theory). arXiv econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The expenditure function gives, at each price vector, the least cost of a bundle that reaches a fixed utility level. Precisely, it is the infimum over those bundles of price times quantity.

**Problem.** At any fixed attainable utility level, minimum expenditure is concave in prices where its value is finite.

**How the definition helps.** Each bundle's cost is linear in prices, and the same bundles compete at every price, so minimum expenditure is a pointwise infimum of linear functions (our own). Such an infimum is concave (our own). This avoids tracking how a consumer with a fixed budget switches between bundles (our own).

**Wikipedia:** [Expenditure function](https://en.wikipedia.org/wiki/Expenditure_function). It says: “Concave in p”

**Sources:** none listed.

### Dynamic arbitrage makes exhaustible-resource rents grow at the interest rate

**Remember:** Treating unextracted ore as a capital asset forces scarcity rent (price minus cost) to grow at the interest rate r.

*True by definition.* Rank \#8899. MSC 91B76 (Environmental economics (natural resource models, harvesting, pollution, etc.)), 91B55. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a non-renewable natural resource with finite initial stock S<sub>0</sub>, market price p(t), and marginal extraction cost c, the scarcity (Hotelling) rent is the net unit profit π(t) = p(t) − c earned from extracting an extra unit at time t.

**Problem.** Hotelling's rule proves that along any interior socially optimal or competitive extraction path with interest rate r, scarcity rent grows exponentially at rate r: π̇(t)/π(t) = r.

**How the definition helps.** Leaving a unit in the ground earns capital gain π̇/π while extracting and investing the proceeds earns interest r; no-arbitrage (or the Pontryagin costate equation for a zero-growth stock) forces discounted rent e<sup>−rt</sup>π(t) to be constant across all extraction dates (our own).

**Wikipedia:** [Hotelling's rule](https://en.wikipedia.org/wiki/Hotelling%27s_rule). It says: “In an efficient exploitation of a non-renewable and non-augmentable resource, the percentage change in net-price per unit of time should equal the discount rate in order”

**Sources:**

- H. Hotelling, The economics of exhaustible resources, J. Political Economy 39 (1931), 137–175

### Intertemporal budget invariance makes lump-sum debt and taxes Ricardian equivalent

**Remember:** Merging government and household budget constraints cancels debt timing so only spending value matters.

*True by definition.* Rank \#9724. MSC 91B64 (Macroeconomic theory (monetary models, models of taxation)), 91B55. arXiv econ.TH, econ.GN. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** With perfect credit markets, lump-sum taxes, and infinitely lived (or altruistically linked) households facing the same interest rate as the government, the government's intertemporal budget constraint equates the present value of taxes to initial debt plus the present value of spending.

**Problem.** The Ricardian equivalence theorem states that for a fixed path of government spending, shifting between current lump-sum taxation and debt-financed future taxation leaves household consumption and aggregate demand unchanged.

**How the definition helps.** Substituting the government's present-value identity directly into the household's lifetime budget constraint cancels the tax-timing terms identically, leaving lifetime wealth dependent only on the present value of spending (our own). Households save any debt-financed tax cut to pay the matching future taxes (our own).

**Wikipedia:** [Ricardian equivalence](https://en.wikipedia.org/wiki/Ricardian_equivalence). It says: “This leads to the result that, for a given pattern of government spending, the method of financing such spending does not affect agents' consumption decisions, and thus, it does not change aggregate demand.”

**Sources:**

- R. J. Barro, Are government bonds net wealth?, J. Political Economy 82 (1974), 1095–1117

### Compensated Hicksian demand cannot slope upward

**Remember:** Fixing utility keeps the same feasible bundles at every price, so cost inequalities force Δp·Δh ≤ 0.

*True by definition.* Rank \#10332. MSC 91B42 (Consumer behavior, demand theory). arXiv econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Compensated demand at a price vector is a cheapest bundle among those that reach a fixed level of satisfaction, called utility. The same set of bundles competes at every price vector (our own).

**Problem.** If only one price rises, compensated demand for that good cannot increase, provided a cheapest bundle exists at both price vectors.

**How the definition helps.** Each chosen bundle costs no more than the other at its own prices, because both reach the utility level (our own). Adding the two inequalities cancels the unchanged prices and shows that the price change times the quantity change is at most zero (our own).

**Wikipedia:** [Hicksian demand function](https://en.wikipedia.org/wiki/Hicksian_demand_function). It says: “Hicksian demand always slopes down.”

**Sources:** none listed.

### Linear-city spatial competition clusters rivals at the market median

**Remember:** When buyers pick the nearest vendor on \[0, 1\], sliding inward steals share until both meet at the median.

*Makes the theorem clean to state or prove.* Rank \#10358. MSC 91B72 (Spatial models in economics), 91B54. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Hotelling's linear city model, customers are distributed along an interval \[0, 1\] and each buys one unit from the nearest of two fixed-price firms located at x<sub>1</sub> ≤ x<sub>2</sub>, splitting the market at the midpoint (x<sub>1</sub> + x<sub>2</sub>)/2.

**Problem.** The unique pure-strategy Nash equilibrium in locations places both firms back-to-back at the median customer location (x<sub>1</sub> = x<sub>2</sub> = 1/2 for a uniform distribution), illustrating the principle of minimum differentiation.

**How the definition helps.** Because firm 1 captures \[0, (x<sub>1</sub> + x<sub>2</sub>)/2\], sliding x<sub>1</sub> rightward toward x<sub>2</sub> strictly expands its hinterland without losing any customer to its left (our own). Neither firm can gain by jumping past the other once both occupy the median (our own).

**Wikipedia:** [Hotelling's law](https://en.wikipedia.org/wiki/Hotelling%27s_law). It says: “Hotelling's law is an observation in economics that in many markets it is rational for producers to make their products as similar as possible. This is also referred to as the principle of minimum differentiation as well as Hotelling's linear city model.”

**Sources:**

- H. Hotelling, Stability in competition, Econ. J. 39 (1929), 41–57

### With two alternatives Arrow's axioms hold and May picks majority rule

**Remember:** With only two options no third alternative exists, so IIA holds trivially and majority wins.

*Rules out counterexamples.* Rank \#11879. MSC 91B14 (Social choice), 91B12. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A social welfare function turns every list of voters' rankings into one ranking for society. It satisfies independence of irrelevant alternatives if society's order of two alternatives depends only on the voters' orders of those two.

**Problem.** For finitely many voters and three or more alternatives, unanimity and independence of irrelevant alternatives force dictatorship on unrestricted strict rankings. With two alternatives and an odd number of voters, at least three, majority rule satisfies both conditions and has no dictator.

**How the definition helps.** With two alternatives there is no third alternative to be irrelevant, so independence says nothing and majority rule passes every test. A Condorcet cycle, where majorities prefer A to B, B to C and C to A, needs three alternatives (our own). May's theorem characterizes majority rule between two alternatives by anonymity, neutrality and positive responsiveness.

**Wikipedia:** [May's theorem](https://en.wikipedia.org/wiki/May%27s_theorem), [Arrow's impossibility theorem](https://en.wikipedia.org/wiki/Arrow%27s_impossibility_theorem). It says: “Arrow's theorem does not apply to the case of two candidates (when there are trivially no "independent alternatives"), so this possibility result can be seen as the mirror analogue of that theorem.”

**Sources:**

- [K. J. Arrow, A Difficulty in the Concept of Social Welfare, Journal of Political Economy 58 (1950), 328–346](https://doi.org/10.1086/256963)
- [K. O. May, A Set of Independent Necessary and Sufficient Conditions for Simple Majority Decision, Econometrica 20 (1952), 680–684](https://doi.org/10.2307/1907651)

### Multiplicative size-independent shocks drive firm sizes to lognormal tails

**Remember:** Taking logs turns multiplicative size-independent shocks S<sub>t+1</sub> = (1+ε<sub>t</sub>)S<sub>t</sub> into a lognormal limit.

*True by definition.* Rank \#11914. MSC 91B80 (Applications of statistical and quantum mechanics to economics (econophysics)), 60F05. arXiv econ.TH, physics.soc-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Gibrat's law of proportionate effect models the size S<sub>t</sub> of a firm or city as evolving by independent multiplicative shocks S<sub>t+1</sub> = (1 + ε<sub>t</sub>) S<sub>t</sub> whose growth-rate distribution does not depend on current size S<sub>t</sub>.

**Problem.** Under Gibrat's law with finite-variance shocks, the cross-sectional size distribution converges to a lognormal law (and adding a reflecting lower barrier turns its upper tail into a Zipf/Pareto power law).

**How the definition helps.** Applying the logarithm converts the multiplicative recursion into an additive random walk ln S<sub>t</sub> = ln S<sub>0</sub> + ∑ ln(1 + ε<sub>k</sub>) (our own). The central limit theorem then delivers asymptotic normality of ln S<sub>t</sub>—hence lognormality of S<sub>t</sub>—immediately (our own).

**Wikipedia:** [Gibrat's law](https://en.wikipedia.org/wiki/Gibrat%27s_law). It says: “Gibrat's law, sometimes called Gibrat's rule of proportionate growth or the law of proportionate effect, is a rule defined by Robert Gibrat (1904–1980) in 1931 stating that the proportional rate of growth of a firm is independent of its absolute size. The law of proportionate growth gives rise to a firm size distribution that is log-normal.”

**Sources:**

- R. Gibrat, Les inégalités économiques (1931)

### Lorenz curves rank distributions for every inequality-averse welfare function

**Remember:** Plotting cumulative poorest-fraction shares equates higher Lorenz curves with progressive transfers.

*True by definition.* Rank \#13039. MSC 91B82 (Statistical methods; economic indices and measures), 91B15. arXiv econ.TH, stat.AP. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Lorenz curve L(p) plots the cumulative share of total income held by the poorest fraction p of the population, rising convexly from (0, 0) to (1, 1). Distribution X Lorenz-dominates Y if L<sub>X</sub>(p) ≥ L<sub>Y</sub>(p) for every p in \[0, 1\].

**Problem.** At equal mean income, X Lorenz-dominates Y if and only if X can be obtained from Y by a finite sequence of rich-to-poor Pigou–Dalton transfers, and equivalently achieves higher social welfare under every symmetric concave welfare function.

**How the definition helps.** Partial sums of sorted incomes define majorization directly (our own). By the Hardy–Littlewood–Pólya theorem, majorization is equivalent both to doubly stochastic averaging (sequences of equalizing transfers) and to unanimous preference across all Schur-concave social welfare functions (our own).

**Wikipedia:** [Lorenz curve](https://en.wikipedia.org/wiki/Lorenz_curve). It says: “It is often used to represent income distribution, where it shows for the bottom x% of households, what percentage (y%) of the total income they have.”

**Sources:**

- M. O. Lorenz, Methods of measuring the concentration of wealth, Publications of the American Statistical Association 9 (1905), 209–219
- A. B. Atkinson, On the measurement of inequality, Journal of Economic Theory 2 (1970), 244–263

### Personalized Lindahl prices restore Pareto efficiency for public goods

**Remember:** Giving each consumer a personalized public-good price converts public provision into an efficient private market.

*Makes the theorem clean to state or prove.* Rank \#13206. MSC 91B18 (Public goods), 91B15. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In a public-goods economy where everyone consumes the same quantity G, a Lindahl equilibrium assigns each consumer i a personalized price p<sub>i</sub> so that every consumer demands the same level G while total price ∑ p<sub>i</sub> matches the producer's marginal cost.

**Problem.** Every Lindahl equilibrium is Pareto optimal and satisfies the Samuelson condition that the sum of marginal rates of substitution equals the marginal cost of supplying the public good.

**How the definition helps.** Lifting one shared public good into n separate personalized commodities with identical consumption levels lets the First Welfare Theorem apply verbatim (our own). Each consumer equates marginal willingness to pay with p<sub>i</sub>, so summing across i yields the Samuelson optimality condition (our own).

**Wikipedia:** [Lindahl tax](https://en.wikipedia.org/wiki/Lindahl_tax). It says: “The optimal level of a public good is that quantity at which the willingness to pay for one more unit of the good, taken in totality for all the individuals is equal to the marginal cost of supplying that good.”

**Sources:**

- E. Lindahl, Die Gerechtigkeit der Besteuerung (1919)
- P. A. Samuelson, The pure theory of public expenditure, Review of Economics and Statistics 36 (1954), 387–389

### Dominating sets survive majority voting cycles

**Remember:** Every pair of majority-dominating sets is nested, so a unique minimal Smith set always exists.

*Makes the theorem clean to state or prove.* Rank \#13276. MSC 91B12 (Voting theory), 91B14. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In a finite election, a set of candidates is dominating if every member beats every outsider by majority vote. The Smith set is the least nonempty dominating set.

**Problem.** A nonempty finite election always has exactly one least nonempty dominating set, even when no candidate beats all others.

**How the definition helps.** Two dominating sets are always nested, because a candidate in each but outside the other would have to beat the other and lose to them (our own). The full candidate set is dominating, so the nonempty dominating sets form a finite chain with a unique least member (our own).

**Wikipedia:** [Smith set](https://en.wikipedia.org/wiki/Smith_set). It says: “It follows that the Smith set is the smallest non-empty dominating set, and that it is well defined.”

**Sources:**

- [Smith, Aggregation of Preferences with Variable Electorate (1973)](https://doi.org/10.2307/1914033)

### The Golden Rule savings rate maximizes steady-state consumption per worker

**Remember:** Writing steady-state consumption as f(k) − (n + δ)k immediately puts the peak at f′(k\*) = n + δ.

*True by definition.* Rank \#13284. MSC 91B62 (Economic growth models), 91B55. arXiv econ.GN, econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the Solow–Swan growth model with per-worker output f(k), labor growth n, and depreciation δ, a steady state holds capital per worker k constant by investing (n + δ)k. The Golden Rule savings rate is the saving fraction achieving the highest steady-state consumption per worker c(k) = f(k) − (n + δ)k.

**Problem.** Steady-state consumption per worker is maximized uniquely where the marginal product of capital equals the break-even investment rate, f′(k\*) = n + δ.

**How the definition helps.** Parametrizing steady states directly by capital stock k eliminates the savings rate s from the objective c(k) = f(k) − (n + δ)k (our own). Differentiating concave f(k) immediately yields f′(k\*) = n + δ, and saving above that rate is dynamically inefficient (our own).

**Wikipedia:** [Golden Rule savings rate](https://en.wikipedia.org/wiki/Golden_Rule_savings_rate). It says: “Somewhere in between is the "Golden Rule" level of savings, where the savings propensity is such that per-capita consumption is at its maximum possible constant value.”

**Sources:**

- E. Phelps, The Golden Rule of accumulation: a fable for growthmen, American Economic Review 51 (1961), 638–643
- R. M. Solow, A contribution to the theory of economic growth, Quarterly Journal of Economics 70 (1956), 65–94

### Countable order-dense subsets certify ordinal utility representations

**Remember:** Requiring a countable order-dense subset between strict pairs exactly characterizes weak orders representable in ℝ.

*Rules out counterexamples.* Rank \#10379. MSC 91C05 (Measurement theory in the social and behavioral sciences), 06A06. arXiv econ.TH, math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A weak ordering (total preorder) ⪰ on a set X is a complete, transitive ranking allowing ties. A subset Z ⊆ X is order-dense if whenever x ≻ y there exists z ∈ Z with x ⪰ z ⪰ y.

**Problem.** Cantor–Birkhoff–Debreu's ordinal measurement theorem proves that a weak ordering admits a real-valued order-preserving representation u : X → ℝ if and only if X has a countable order-dense subset.

**How the definition helps.** Enumerating the countable dense set Z = {z<sub>1</sub>, z<sub>2</sub>, ...} lets u(x) = ∑<sub>x ≻ z<sub>k</sub></sub> 2<sup>−k</sup> separate every strict pair x ≻ y cleanly (our own). Conversely, rational intervals between u(x) and u(y) pick out a countable order-dense set, ruling out uncountable lexicographic planes (our own).

**Wikipedia:** [Weak ordering](https://en.wikipedia.org/wiki/Weak_ordering). It says: “In order theory, a weak ordering is a mathematical formalization of the intuitive notion of a ranking of a set, some of whose members may be tied with each other.”

**Sources:**

- D. H. Krantz, R. D. Luce, P. Suppes, and A. Tversky, Foundations of Measurement, Vol. I (1971)

### Single-linkage hierarchical clustering equals Kruskal's minimum spanning tree

**Remember:** Merging clusters by closest cross-pair runs Kruskal's rule, making the dendrogram the MST ultrametric.

*True by definition.* Rank \#11047. MSC 91C20 (Clustering in the social and behavioral sciences), 05C05. arXiv stat.ML, cs.DS. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Single-linkage agglomerative clustering begins with singleton clusters and repeatedly merges the two clusters minimizing the shortest pairwise distance d(A, B) = min<sub>a ∈ A, b ∈ B</sub> d(a, b) between their members.

**Problem.** Gower and Ross's theorem proves that the sequence of single-linkage merges is identical to Kruskal's minimum spanning tree algorithm, and its cophenetic heights form the maximal ultrametric bounded above by the input dissimilarities.

**How the definition helps.** Because the shortest edge connecting two distinct components is by definition the next cycle-free edge Kruskal adds, single-linkage clustering constructs an MST step for step (our own). Deleting all MST edges longer than threshold t yields the exact height-t clusters without recomputing distances (our own).

**Wikipedia:** [Single-linkage clustering](https://en.wikipedia.org/wiki/Single-linkage_clustering). It says: “It is based on grouping clusters in bottom-up fashion (agglomerative clustering), at each step combining two clusters that contain the closest pair of elements not yet belonging to the same cluster as each other.”

**Sources:**

- J. C. Gower and G. J. S. Ross, Minimum spanning trees and single linkage cluster analysis, Applied Statistics 18 (1969), 54–64

### Chi-square distances turn contingency tables into Euclidean correspondence maps

**Remember:** Inverse-marginal weighting embeds contingency tables in Euclidean space so SVD extracts chi-square inertia.

*Makes the theorem clean to state or prove.* Rank \#11596. MSC 91C15 (One- and multidimensional scaling in the social and behavioral sciences), 62H25. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In correspondence analysis of a nonnegative contingency table P with row and column marginals r and c, the standardized residual matrix is S = D<sub>r</sub><sup>−1/2</sup>(P − r c')D<sub>c</sub><sup>−1/2</sup>, inducing the chi-square distance between row profiles.

**Problem.** The singular value decomposition of S decomposes Pearson's total chi-square statistic χ<sup>2</sup>/n = ∑ σ<sub>k</sub><sup>2</sup> into orthogonal principal axes that simultaneously map rows and columns into a common low-dimensional biplot, invariant under merging proportional categories.

**How the definition helps.** Rescaling rows and columns by inverse square-root marginals converts chi-square weighted distances into ordinary Euclidean distances (our own). SVD then diagonalizes row and column profiles together while preserving distributional equivalence when identical categories are pooled (our own).

**Wikipedia:** [Correspondence analysis](https://en.wikipedia.org/wiki/Correspondence_analysis). It says: “It is conceptually similar to principal component analysis, but applies to categorical rather than continuous data. In a manner similar to principal component analysis, it provides a means of displaying or summarising a set of data in two-dimensional graphical form.”

**Sources:**

- J.-P. Benzécri, L'Analyse des Données (1973)

### Monotonic stress embeds ordinal dissimilarities in non-metric scaling

**Remember:** Minimizing stress over all monotone transforms recovers metric coordinates from rank-order dissimilarities.

*Makes the theorem clean to state or prove.* Rank \#11937. MSC 91C15 (One- and multidimensional scaling in the social and behavioral sciences), 62H30. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Given pairwise dissimilarities δ<sub>ij</sub>, non-metric multidimensional scaling seeks points x<sub>1</sub>, ..., x<sub>n</sub> in ℝ<sup>d</sup> and a nondecreasing map f minimizing Kruskal's stress √(∑ (d<sub>ij</sub> − f(δ<sub>ij</sub>))<sup>2</sup> / ∑ d<sub>ij</sub><sup>2</sup>), where d<sub>ij</sub> = ‖x<sub>i</sub> − x<sub>j</sub>‖.

**Problem.** Even when only rank order of dissimilarities is observed, minimizing stress over isotonic disparities recovers the underlying Euclidean configuration up to similarity transformations when n is large relative to d.

**How the definition helps.** Relaxing exact distance matching d<sub>ij</sub> = δ<sub>ij</sub> to order preservation f(δ<sub>ij</sub>) decouples scale distortions from geometry (our own). Alternating isotonic regression for f with gradient descent for x<sub>i</sub> decreases stress monotonically to a low-dimensional map (our own).

**Wikipedia:** [Multidimensional scaling](https://en.wikipedia.org/wiki/Multidimensional_scaling). It says: “MDS is used to translate distances between each pair of n objects in a set into a configuration of n points mapped into an abstract Cartesian space.”

**Sources:**

- J. B. Kruskal, Multidimensional scaling by optimizing goodness of fit to a nonmetric hypothesis, Psychometrika 29 (1964), 1–27

### Orthogonal Procrustes alignment matches point configurations via singular values

**Remember:** Expanding ‖XR − Y‖<sub>F</sub><sup>2</sup> reduces orthogonal alignment to maximizing tr(R'X'Y), solved directly by the SVD factor UV'.

*True by definition.* Rank \#12241. MSC 91C15 (One- and multidimensional scaling in the social and behavioral sciences), 15A18. arXiv stat.ME, math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The orthogonal Procrustes problem aligns a centered configuration matrix X to a target configuration Y by choosing an orthogonal matrix R (R'R = I) that minimizes the squared Frobenius distance ‖XR − Y‖<sub>F</sub><sup>2</sup>.

**Problem.** Schönemann's theorem gives the exact global minimizer R\* = UV', where X'Y = UΣV' is the singular value decomposition of the cross-product matrix X'Y.

**How the definition helps.** Because orthogonal maps preserve Frobenius norms (‖XR‖<sub>F</sub> = ‖X‖<sub>F</sub>), expanding ‖XR − Y‖<sub>F</sub><sup>2</sup> leaves only −2 tr(R'X'Y) to minimize (our own). Substituting X'Y = UΣV' makes tr(R'UΣV') = tr(V'R'U Σ) ≤ ∑ σ<sub>i</sub>, with equality attained identically at R\* = UV' (our own).

**Wikipedia:** [Procrustes analysis](https://en.wikipedia.org/wiki/Procrustes_analysis). It says: “In mathematics: an orthogonal Procrustes problem is a method which can be used to find out the optimal rotation and/or reflection (i.e., the optimal orthogonal linear transformation) for the Procrustes Superimposition (PS) of an object with respect to another.”

**Sources:**

- P. H. Schönemann, A generalized solution of the orthogonal Procrustes problem, Psychometrika 31 (1966), 1–10

### Linear preferential attachment generates scale-free networks with power-law tails

**Remember:** Attaching new edges proportional to degree k<sub>i</sub> telescopes the degree recursion directly into P(k) \~ k<sup>−3</sup>.

*True by definition.* Rank \#5312. MSC 91D30 (Social networks; opinion dynamics), 05C82. arXiv physics.soc-ph, cs.SI. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the Barabási–Albert network growth model, each arriving node connects m edges to existing nodes chosen with probability Π(k<sub>i</sub>) = k<sub>i</sub> / ∑<sub>j</sub> k<sub>j</sub> proportional to their current degree.

**Problem.** As network size n → ∞, the fraction of nodes with degree k converges in probability to the power-law distribution P(k) = 2m(m + 1) / \[k(k + 1)(k + 2)\] \~ k<sup>−3</sup>, exhibiting scale-free hubs.

**How the definition helps.** Because the total degree sum at step t is exactly 2mt, the mean-field master equation for degree counts simplifies to a first-order telescoping ratio p<sub>k</sub> / p<sub>k−1</sub> = (k − 1)/(k + 2) (our own). Multiplying the telescoping fractions produces the exact cubic tail k<sup>−3</sup> immediately (our own).

**Wikipedia:** [Barabási–Albert model](https://en.wikipedia.org/wiki/Barab%C3%A1si%E2%80%93Albert_model). It says: “The Barabási–Albert (BA) model is an algorithm for generating random scale-free networks using a preferential attachment mechanism.”

**Sources:**

- A.-L. Barabási and R. Albert, Emergence of scaling in random networks, Science 286 (1999), 509–512

### Rewiring a tiny fraction of ring edges creates small-world logarithmic paths

**Remember:** Rewiring a tiny fraction p of ring edges collapses path length to O(log n) while keeping high clustering.

*Makes the theorem clean to state or prove.* Rank \#6041. MSC 91D30 (Social networks; opinion dynamics), 05C82. arXiv physics.soc-ph, cs.SI. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The Watts–Strogatz model starts with an n-node ring lattice of local degree k (high clustering, diameter Θ(n)) and independently rewires each edge to a random node with probability p ∈ \[0, 1\].

**Problem.** For vanishingly small rewiring rates p ≫ 1/(nk) yet p ≪ 1, average shortest-path length collapses from linear O(n) to logarithmic O(ln n) while the local clustering coefficient remains near its regular-lattice value (1 − p)<sup>3</sup> C(0).

**How the definition helps.** Clustering depends linearly on local triangles, so rewiring a small fraction p leaves almost all triangles intact, whereas global diameter depends nonlinearly on long-range shortcuts (our own). As soon as the total number of shortcuts pnk/2 exceeds O(1), branching across shortcuts contracts distances exponentially (our own).

**Wikipedia:** [Watts–Strogatz model](https://en.wikipedia.org/wiki/Watts%E2%80%93Strogatz_model). It says: “The Watts–Strogatz model is a random graph generation model that produces graphs with small-world properties, including short average path lengths and high clustering.”

**Sources:**

- D. J. Watts and S. H. Strogatz, Collective dynamics of 'small-world' networks, Nature 393 (1998), 440–442

### Mild local homophily thresholds drive global segregation as a Lyapunov descent

**Remember:** Unlike-neighbor edges act as a Lyapunov energy that drops on every move, locking mild bias into segregation.

*Makes the theorem clean to state or prove.* Rank \#7875. MSC 91D10 (Models of societies, social and urban evolution), 91D25. arXiv physics.soc-ph, econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Schelling's spatial segregation model, agents of two types occupy a lattice and relocate whenever the fraction of same-type neighbors falls below a tolerance threshold τ (even mild values like τ = 1/3).

**Problem.** Even when every agent strictly prefers mixed neighborhoods over isolation, uncoordinated relocation converges almost surely to highly segregated macroscopic clusters.

**How the definition helps.** Every improving move by an unhappy agent increases her same-type neighbors and therefore strictly reduces the global count of unlike-neighbor boundary edges (our own). That boundary count acts as an Ising-like Lyapunov potential whose local minima are large monochrome domains (our own).

**Wikipedia:** [Schelling's model of segregation](https://en.wikipedia.org/wiki/Schelling%27s_model_of_segregation). It says: “Schelling's work does demonstrate that having people with "mild" in-group preference towards their own group could still lead to a highly segregated society via de facto segregation.”

**Sources:**

- T. C. Schelling, Dynamic models of segregation, J. Math. Sociology 1 (1971), 143–186

### Age-specific survival and fertility fix the intrinsic growth rate via Euler–Lotka

**Remember:** Plugging B(t) = B<sub>0</sub> e<sup>rt</sup> into the birth renewal integral yields 1 = ∫ e<sup>−ra</sup> ℓ(a) b(a) da directly.

*True by definition.* Rank \#8931. MSC 91D20 (Mathematical geography and demography), 92D25. arXiv q-bio.PE, math.DS. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given survival probability ℓ(a) to age a and age-specific fertility b(a), the Euler–Lotka equation 1 = ∑<sub>a</sub> λ<sup>−a</sup> ℓ(a) b(a) (or ∫<sub>0</sub><sup>∞</sup> e<sup>−ra</sup> ℓ(a) b(a) da = 1) relates the net maternity schedule to the intrinsic population growth factor λ = e<sup>r</sup>.

**Problem.** Because the right-hand side decreases strictly from the net reproduction rate R<sub>0</sub> = ∑ ℓ(a)b(a) to 0 as λ increases, there is a unique real intrinsic growth rate λ\* (with λ\* &gt; 1 iff R<sub>0</sub> &gt; 1), fixing the stable age distribution.

**How the definition helps.** Substituting an exponential ansatz into the linear birth-renewal equation cancels B<sub>0</sub> e<sup>rt</sup> immediately and leaves the Laplace transform of ℓ(a)b(a) equal to 1 (our own). Strict monotonicity of the Laplace transform guarantees a unique real root without solving the full PDE (our own).

**Wikipedia:** [Euler–Lotka equation](https://en.wikipedia.org/wiki/Euler%E2%80%93Lotka_equation). It says: “The equation in discrete time is given by 1=∑a=1ωλ−aℓ(a)b(a) where λ is the discrete growth rate, ℓ(a) is the fraction of individuals surviving to age a and b(a) is the number of offspring born to an individual of age a during the time step.”

**Sources:**

- A. J. Lotka, Relation between birth rates and death rates, Science 26 (1907), 21–22

### Public action histories swamp private signals in rational information cascades

**Remember:** Once public log-odds beat the strongest private signal, rational followers copy the herd and add zero news.

*Rules out counterexamples.* Rank \#8955. MSC 91D15 (Social learning), 91B44. arXiv econ.TH, cs.SI. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the Bikhchandani–Hirshleifer–Welch sequential learning model, agents receive private noisy signals about a binary state and observe only predecessors' discrete actions before choosing.

**Problem.** With bounded private signal precision, an information cascade starts with probability one in finite time—all subsequent rational agents ignore their own signals—and has strictly positive probability of locking onto the wrong action.

**How the definition helps.** When the public action log-odds ratio moves past the bound of one private signal, Bayes' rule recommends the same action regardless of the agent's private draw (our own). Because actions then cease revealing new information, the public belief freezes forever (our own).

**Wikipedia:** [Information cascade](https://en.wikipedia.org/wiki/Information_cascade). It says: “An information cascade or informational cascade is a phenomenon described in behavioral economics and network theory in which a number of people make the same decision in a sequential fashion.”

**Sources:**

- S. Bikhchandani, D. Hirshleifer, and I. Welch, A theory of fads, fashion, custom, and cultural change as informational cascades, J. Political Economy 100 (1992), 992–1026

### Attenuated walk sums define Katz centrality via a resolvent matrix inverse

**Remember:** Attenuating length-k walks by α<sup>k</sup> (α &lt; 1/ρ(A)) sums the Neumann series directly to (I − αA')<sup>−1</sup> 1.

*True by definition.* Rank \#9756. MSC 91D30 (Social networks; opinion dynamics), 15A16. arXiv cs.SI, physics.soc-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a directed network with adjacency matrix A and attenuation factor α &gt; 0, the Katz centrality vector counts all walks arriving at each node weighted by α<sup>k</sup> per step: c = ∑<sub>k=1</sub><sup>∞</sup> α<sup>k</sup> (A')<sup>k</sup> 1 (or with baseline β 1).

**Problem.** Whenever 0 &lt; α &lt; 1/ρ(A) (the reciprocal spectral radius of A), the infinite walk sum converges to the unique closed-form resolvent solution c = \[(I − αA')<sup>−1</sup> − I\] 1, avoiding zero scores on non-strongly-connected directed graphs.

**How the definition helps.** Geometric attenuation α<sup>k</sup> &lt; ρ(A)<sup>−k</sup> forces the Neumann series ∑ (αA')<sup>k</sup> to converge absolutely to (I − αA')<sup>−1</sup> (our own). Adding the constant baseline breaks the sink trap where pure eigenvector centrality assigns zero to nodes outside the dominant strong component (our own).

**Wikipedia:** [Katz centrality](https://en.wikipedia.org/wiki/Katz_centrality). It says: “Unlike typical centrality measures which consider only the shortest path (the geodesic) between a pair of actors, Katz centrality measures influence by taking into account the total number of walks between a pair of actors.”

**Sources:**

- L. Katz, A new status index derived from sociometric analysis, Psychometrika 18 (1953), 39–43

### Cumulative adoption thresholds turn collective cascades into fixed-point crossings

**Remember:** Ordering agents by threshold turns collective cascades into r<sub>t+1</sub> = F(r<sub>t</sub>), halting at the first crossing.

*True by definition.* Rank \#10405. MSC 91D10 (Models of societies, social and urban evolution), 91D30. arXiv physics.soc-ph, cs.SI. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Granovetter's threshold model of collective behavior, each individual joins an action once the participating fraction r reaches her personal threshold, and F(r) is the cumulative distribution function of thresholds across the population.

**Problem.** Starting from r<sub>0</sub> = 0, participation evolves via r<sub>t+1</sub> = F(r<sub>t</sub>) and converges to the smallest fixed point r\* = F(r\*), so tiny shifts in the threshold distribution can cross a critical mass and flip equilibrium from near-zero to mass mobilization.

**How the definition helps.** Summarizing heterogeneous social motives solely by the monotone CDF F(r) turns complex multi-agent behavior into a one-dimensional monotone map on \[0, 1\] (our own). Tarski's fixed-point theorem then makes the cascade halt cleanly at the lowest crossing of y = F(r) with the diagonal y = r (our own).

**Wikipedia:** [Critical mass (sociodynamics)](https://en.wikipedia.org/wiki/Critical_mass_%28sociodynamics%29). It says: “In social dynamics, critical mass is a sufficient number of adopters of a new idea, technology or innovation in a social system so that the rate of adoption becomes self-sustaining and creates further growth. The point at which critical mass is achieved is sometimes referred to as a threshold within the threshold model of statistical modeling.”

**Sources:**

- M. Granovetter, Threshold models of collective behavior, Amer. J. Sociology 83 (1978), 1420–1443

### Structural equivalence quotients social networks into role blockmodels

**Remember:** Quotienting actors with identical neighbor profiles compresses a sociomatrix into a compact role algebra.

*True by definition.* Rank \#10427. MSC 91D30 (Social networks; opinion dynamics), 05C50. arXiv cs.SI, physics.soc-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two actors in a directed multirelational social network are structurally equivalent if they have identical ties to and from every other actor (or regularly equivalent if they relate to equivalent classes). A blockmodel partitions the adjacency matrix by these equivalence classes into zero-blocks and one-blocks.

**Problem.** Quotienting a social network by structural or regular equivalence induces a well-defined graph homomorphism onto a compact image matrix whose semigroup of relational compositions captures the algebra of social roles.

**How the definition helps.** Defining roles via equivalence of neighborhood profiles ensures that permuting rows and columns by class groups identical entries into homogeneous blocks (our own). Factoring out within-block redundancy replaces an n × n sociomatrix with a small role-to-role algebra (our own).

**Wikipedia:** [Blockmodeling](https://en.wikipedia.org/wiki/Blockmodeling). It says: “Using blockmodeling, a network can be analyzed using newly created blockmodels, which transforms large and complex network into a smaller and more comprehensible one. At the same time, the blockmodeling is used to operationalize social roles.”

**Sources:**

- H. C. White, S. A. Boorman, and R. L. Breiger, Social structure from multiple networks I: Blockmodels of roles and positions, Amer. J. Sociology 81 (1976), 730–780

### Moran's I casts spatial autocorrelation as a Rayleigh quotient of the weight matrix

**Remember:** Writing Moran's I as (z'Wz)/(z'z) makes spatial autocorrelation a Rayleigh quotient inside W's spectrum.

*True by definition.* Rank \#11621. MSC 91D25 (Spatial models in sociology), 62H11. arXiv stat.ME, physics.soc-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** For centered regional observations z<sub>i</sub> = x<sub>i</sub> − x̄ and spatial adjacency weights W = (w<sub>ij</sub>) summing to S<sub>0</sub> = ∑ w<sub>ij</sub>, Moran's I statistic is defined as I = (n / S<sub>0</sub>) · (z' W z) / (z' z).

**Problem.** Moran's I is tightly bounded between the smallest and largest eigenvalues of the doubly centered symmetric weight matrix, with exact null expectation −1/(n − 1) under random spatial permutation.

**How the definition helps.** Expressing I as a normalized Rayleigh quotient z'Wz / z'z immediately places it inside the spectrum of the symmetric part of W via the Courant–Fischer theorem (our own). Under random permutation, symmetry of off-diagonal pairs makes E\[z<sub>i</sub> z<sub>j</sub>\] = −Var(z)/(n − 1), giving E\[I\] = −1/(n − 1) in two lines (our own).

**Wikipedia:** [Moran's I](https://en.wikipedia.org/wiki/Moran%27s_I). It says: “In statistics, Moran's I is a measure of spatial autocorrelation developed by Patrick Alfred Pierce Moran. Spatial autocorrelation is characterized by a correlation in a signal among nearby locations in space.”

**Sources:**

- P. A. P. Moran, Notes on continuous stochastic phenomena, Biometrika 37 (1950), 17–23

### Entropy maximization derives the gravity law of spatial migration flows

**Remember:** Maximizing trip entropy under marginals and distance cost uniquely yields T<sub>ij</sub> = A<sub>i</sub> B<sub>j</sub> O<sub>i</sub> D<sub>j</sub> e<sup>−β c<sub>ij</sub></sup>.

*True by definition.* Rank \#11963. MSC 91D20 (Mathematical geography and demography), 91D25. arXiv physics.soc-ph, econ.GN. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The gravity model predicts spatial interaction or migration flow T<sub>ij</sub> between origin i and destination j as proportional to origin mass O<sub>i</sub>, destination mass D<sub>j</sub>, and a decaying function f(d<sub>ij</sub>) of separation distance.

**Problem.** Wilson's entropy-maximization theorem shows that the most probable origin–destination flow matrix consistent with fixed out-flows O<sub>i</sub>, in-flows D<sub>j</sub>, and total travel cost ∑ T<sub>ij</sub> c<sub>ij</sub> = C uniquely takes the doubly constrained gravity form T<sub>ij</sub> = A<sub>i</sub> B<sub>j</sub> O<sub>i</sub> D<sub>j</sub> e<sup>−β c<sub>ij</sub></sup>.

**How the definition helps.** Maximizing Shannon–Boltzmann combinatorial entropy −∑ T<sub>ij</sub> ln T<sub>ij</sub> with Lagrange multipliers for row sums, column sums, and total travel cost forces ln T<sub>ij</sub> to be additive in row, column, and cost terms (our own). Exponentiating gives the multiplicative gravity formula without invoking physical analogies (our own).

**Wikipedia:** [Gravity model of migration](https://en.wikipedia.org/wiki/Gravity_model_of_migration). It says: “The gravity model of migration is a model in urban geography derived from Newton's law of gravity, and used to predict the degree of migration interaction between two places.”

**Sources:**

- A. G. Wilson, A statistical theory of spatial distribution models, Transportation Research 1 (1967), 253–269

### Hexagonal Voronoi lattices minimize average travel distance in central place theory

**Remember:** Among equal-area plane tilings, regular hexagonal Voronoi cells uniquely minimize mean customer travel.

*Makes the theorem clean to state or prove.* Rank \#11985. MSC 91D25 (Spatial models in sociology), 52C15. arXiv physics.soc-ph, math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Christaller's central place theory on a uniform isotropic plane, settlements serve customers inside their nearest-center Voronoi market areas of fixed equal area A.

**Problem.** Fejes Tóth's quantization theorem proves that among all equal-area partitions of the plane into market regions, the regular hexagonal lattice uniquely minimizes the average Euclidean travel distance from consumers to their nearest center.

**How the definition helps.** While circles minimize travel distance for a single center, circles cannot tile the plane without gaps or overlap; among plane-tiling convex polygons, the regular hexagon has the smallest moment of inertia per unit area (our own). Symmetry of the triangular lattice also produces Christaller's nested k = 3, 4, 7 settlement hierarchies (our own).

**Wikipedia:** [Central place theory](https://en.wikipedia.org/wiki/Central_place_theory). It says: “Central place theory is an urban geographical theory that seeks to explain the number, size and range of market services in a commercial system or human settlements in a residential system.”

**Sources:**

- W. Christaller, Die zentralen Orte in Süddeutschland (1933)

### Tracking empty job slots turns organizational mobility into a Markov vacancy chain

**Remember:** Tracking the moving empty slot instead of workers turns coupled promotions into a simple Markov chain.

*Makes the theorem clean to state or prove.* Rank \#12009. MSC 91D35 (Manpower systems in sociology), 60J10. arXiv physics.soc-ph, math.PR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** In Harrison White's vacancy chain model of organizational mobility, a newly created or vacated job moves downward through strata as each promoted worker leaves her previous slot empty, until an outside hire or abolished post absorbs the vacancy.

**Problem.** Modeling vacancies rather than people yields a finite absorbing Markov chain whose expected chain length (multiplier) and stratum mobility flows are computed directly from the fundamental matrix (I − Q)<sup>−1</sup>.

**How the definition helps.** People compete for limited slots and are strongly coupled, whereas distinct vacancies move nearly independently from stratum to stratum in reverse of workers (our own). Switching to the dual object (the empty slot) restores the Markov property immediately (our own).

**Wikipedia:** [Vacancy chain](https://en.wikipedia.org/wiki/Vacancy_chain). It says: “In a vacancy chain, a new resource unit that arrives into a population is taken by the first individual in line, who then leaves their old unit behind, this old unit is taken by a second individual, leaving their old unit behind, and so forth.”

**Sources:**

- H. C. White, Chains of Opportunity: System Models of Mobility in Organizations (1970)

### Fundamental matrices of absorbing Markov chains predict career tenure and staffing

**Remember:** Splitting grade transitions into transient Q and exit R gives exact expected tenure as N = (I − Q)<sup>−1</sup>.

*True by definition.* Rank \#12257. MSC 91D35 (Manpower systems in sociology), 60J10. arXiv math.PR, stat.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Bartholomew's Markov manpower model, employees transition between organizational grades according to a transient submatrix Q while leaving via an absorbing wastage block R; the fundamental matrix is N = ∑<sub>k=0</sub><sup>∞</sup> Q<sup>k</sup> = (I − Q)<sup>−1</sup>.

**Problem.** The (i, j) entry of N = (I − Q)<sup>−1</sup> equals the exact expected number of periods an employee starting in grade i spends in grade j before leaving, and NR gives exact exit-category probabilities.

**How the definition helps.** Because every employee eventually exits, spectral radius ρ(Q) &lt; 1 guarantees I − Q is invertible and ∑ Q<sup>k</sup> = (I − Q)<sup>−1</sup> (our own). Summing indicator expectations over all steps t ≥ 0 collapses expected grade residence and total career length N1 to one matrix inversion (our own).

**Wikipedia:** [Absorbing Markov chain](https://en.wikipedia.org/wiki/Absorbing_Markov_chain). It says: “In the mathematical theory of probability, an absorbing Markov chain is a Markov chain in which every state can reach an absorbing state. An absorbing state is a state that, once entered, cannot be left.”

**Sources:**

- D. J. Bartholomew, Stochastic Models for Social Processes (1967)

### Positive cycle products split balanced social networks into two factions

**Remember:** Positive cycle products keep tree-path signs consistent, splitting a balanced network into two factions.

*True by definition.* Rank \#12440. MSC 91D30 (Social networks; opinion dynamics), 05C22. arXiv physics.soc-ph, cs.SI. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A signed social network labels each edge +1 (friend) or −1 (enemy). The signed graph is balanced if the product of edge signs around every cycle is +1, equivalently every cycle has an even number of negative edges.

**Problem.** Harary's structure theorem: a signed graph is balanced if and only if its vertices can be partitioned into two subsets (possibly one empty) so that every positive edge lies inside a subset and every negative edge runs between them.

**How the definition helps.** If every cycle has product +1, all paths from a root to any vertex share the same sign product (our own). Labeling each vertex by that path sign (or switching signs across the cut) immediately splits the network into two cohesive mutually hostile groups (our own).

**Wikipedia:** [Signed graph](https://en.wikipedia.org/wiki/Signed_graph). It says: “In the mathematical balance theory of Frank Harary, a signed graph is balanced when every cycle is positive.”

**Sources:**

- F. Harary, On the notion of balance of a signed graph, Michigan Mathematical Journal 2 (1953), 143–146
- D. Cartwright and F. Harary, Structural balance: a generalization of Heider's theory, Psychological Review 63 (1956), 277–293

### Row-stochastic trust matrices turn DeGroot updating into Markov consensus

**Remember:** Updating opinions by a row-stochastic matrix T<sup>t</sup> p(0) makes consensus follow directly from Markov chain ergodicity.

*True by definition.* Rank \#12784. MSC 91D30 (Social networks; opinion dynamics), 91D15. arXiv cs.SI, econ.TH. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In DeGroot's social learning model, each agent updates her belief to a weighted average of neighbors' beliefs, p(t + 1) = T p(t), where T is a row-stochastic trust matrix with nonnegative rows summing to one.

**Problem.** If the trust graph is strongly connected and aperiodic, every initial opinion vector p(0) converges to unanimous consensus sᵀ p(0), where s is the unique stationary left eigenvector of T.

**How the definition helps.** Because T is row-stochastic, opinion dynamics is literally right-multiplication by powers of a Markov transition matrix (our own). Ergodic Markov theory forces T<sup>t</sup> → 1 sᵀ, so every agent's long-run opinion converges to the same s-weighted average of initial beliefs (our own).

**Wikipedia:** [DeGroot learning](https://en.wikipedia.org/wiki/DeGroot_learning). It says: “As the trust matrix is stochastic, standard results in Markov chain theory can be used to state conditions under which the limit”

**Sources:**

- M. H. DeGroot, Reaching a consensus, Journal of the American Statistical Association 69 (1974), 118–121
- B. Golub and M. O. Jackson, Naive learning in social networks and the wisdom of crowds, AEJ: Microeconomics 2 (2010), 112–149

### Eigenvector centrality makes network prestige a unique Perron eigenvector

**Remember:** Setting prestige proportional to neighbors' total prestige yields a unique positive Perron eigenvector.

*True by definition.* Rank \#12899. MSC 91D30 (Social networks; opinion dynamics), 05C50. arXiv cs.SI, physics.soc-ph. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** On a network with nonnegative adjacency matrix A, eigenvector centrality assigns node scores x solving A x = λ x, making each node's prestige proportional to the sum of its neighbors' scores.

**Problem.** On any strongly connected social network, eigenvector centrality exists uniquely (up to positive scaling) with strictly positive scores for every node.

**How the definition helps.** Phrasing recursive prestige as the linear eigenvalue equation A x = λ x turns an infinite self-referential loop into spectral theory (our own). For an irreducible nonnegative matrix A, Perron–Frobenius guarantees a unique strictly positive eigenvector at the spectral radius (our own).

**Wikipedia:** [Eigenvector centrality](https://en.wikipedia.org/wiki/Eigenvector_centrality). It says: “Relative scores are assigned to all nodes in the network based on the concept that connections to high-scoring nodes contribute more to the score of the node in question than equal connections to low-scoring nodes.”

**Sources:**

- P. Bonacich, Factoring and weighting approaches to status scores and clique identification, Journal of Mathematical Sociology 2 (1972), 113–120
- L. Katz, A new status index derived from sociometric analysis, Psychometrika 18 (1953), 39–43

### Gaussian likelihood ratios separate sensory sensitivity d′ from decision bias

**Remember:** Standardizing hit minus false-alarm z-scores d′ = z(Hit) − z(FA) cancels the observer's threshold bias.

*True by definition.* Rank \#6081. MSC 91E30 (Psychophysics and psychophysiology; perception), 62C10, 97C10. arXiv q-bio.NC, stat.ME. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In equal-variance Gaussian signal detection theory, noise trials follow N(0, 1) and signal trials follow N(d′, 1); the observer responds 'signal' when internal evidence exceeds a criterion λ, producing hit rate H = Φ(d′ − λ) and false-alarm rate F = Φ(−λ).

**Problem.** The sensitivity index d′ = Φ<sup>−1</sup>(H) − Φ<sup>−1</sup>(F) is strictly invariant across all decision criteria λ, while tracing (F(λ), H(λ)) generates the Neyman–Pearson optimal receiver operating characteristic (ROC) curve.

**How the definition helps.** Applying the inverse normal CDF Φ<sup>−1</sup> linearizes hit and false-alarm rates to d′ − λ and −λ, so subtracting them cancels the subjective threshold λ identically (our own). By the Neyman–Pearson lemma, thresholding the monotone likelihood ratio maximizes hit rate at every false-alarm rate (our own).

**Wikipedia:** [Detection theory](https://en.wikipedia.org/wiki/Detection_theory). It says: “Detection theory or signal detection theory is a means to measure the ability to differentiate between information-bearing patterns (called stimulus in living organisms, signal in machines) and random patterns that distract from the information”

**Sources:**

- D. M. Green and J. A. Swets, Signal Detection Theory and Psychophysics (1966)

### Ratio-odds paired comparisons make win totals sufficient in the Bradley–Terry model

**Remember:** Setting P(i &gt; j) = p<sub>i</sub>/(p<sub>i</sub> + p<sub>j</sub>) makes log-likelihood concave in ln p<sub>i</sub> with win counts sufficient.

*True by definition.* Rank \#7904. MSC 91E45 (Measurement and performance in psychology), 62J15, 97B40. arXiv stat.ME, math.ST. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Bradley–Terry model assigns each item or competitor i a positive strength parameter p<sub>i</sub> &gt; 0 (or log-strength β<sub>i</sub> = ln p<sub>i</sub>) so that i beats j in a pairwise comparison with probability P(i &gt; j) = p<sub>i</sub> / (p<sub>i</sub> + p<sub>j</sub>) = 1 / (1 + e<sup>β<sub>j</sub> − β<sub>i</sub></sup>).

**Problem.** Zermelo's theorem proves that whenever the directed win graph is strongly connected, the Bradley–Terry log-likelihood is strictly concave in β (up to an additive shift) and admits a unique maximum-likelihood ranking determined solely by each item's total win count.

**How the definition helps.** In log-strength coordinates β<sub>i</sub> = ln p<sub>i</sub>, each match contributes β<sub>i</sub> − ln(e<sup>β<sub>i</sub></sup> + e<sup>β<sub>j</sub></sup>), which is concave because log-sum-exp is convex, and the linear term depends on the outcomes solely through total wins w<sub>i</sub> (our own). Strong connectivity prevents any subset from diverging to +∞, guaranteeing a unique global maximizer (our own).

**Wikipedia:** [Bradley–Terry model](https://en.wikipedia.org/wiki/Bradley%E2%80%93Terry_model). It says: “Given a pair of items i and j drawn from some population, it estimates the probability that the pairwise comparison i &gt; j turns out true, as where pi is a positive real-valued score assigned to individual i.”

**Sources:**

- R. A. Bradley and M. E. Terry, Rank analysis of incomplete block designs I: The method of paired comparisons, Biometrika 39 (1952), 324–345

### Prediction-error updates explain associative blocking in the Rescorla–Wagner model

**Remember:** Updating each cue by pooled surprise (λ − ∑ V<sub>i</sub>) makes already-predicted rewards block learning new cues.

*True by definition.* Rank \#8998. MSC 91E40 (Memory and learning in psychology), 92C20. arXiv q-bio.NC, cs.LG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In the Rescorla–Wagner model of classical conditioning, each present cue i updates its associative strength V<sub>i</sub> on trial t by ΔV<sub>i</sub> = α<sub>i</sub> β (λ − ∑<sub>j present</sub> V<sub>j</sub>), proportional to the summed prediction error λ − ∑ V<sub>j</sub>.

**Problem.** Because all present cues compete for the same finite surprise λ − ∑ V<sub>j</sub>, a cue A already trained to V<sub>A</sub> = λ drives prediction error to zero and completely blocks conditioning to a newly added redundant cue B.

**How the definition helps.** Replacing independent per-cue error (λ − V<sub>i</sub>) with the pooled error (λ − ∑ V<sub>j</sub>) turns Pavlovian conditioning into online least-squares gradient descent (the Widrow–Hoff delta rule) minimizing (λ − ∑ V<sub>j</sub>)<sup>2</sup> (our own). Blocking and overshadowing fall out in one algebraic step whenever ∑ V<sub>j</sub> already equals λ (our own).

**Wikipedia:** [Rescorla–Wagner model](https://en.wikipedia.org/wiki/Rescorla%E2%80%93Wagner_model). It says: “The strength of prediction of the US on a trial can be represented as the summed associative strengths of all CSs present during the trial. This feature of the model represented a major advance over previous models, and it allowed a straightforward explanation of important experimental phenomena, most notably the blocking effect.”

**Sources:**

- R. A. Rescorla and A. R. Wagner, A theory of Pavlovian conditioning (1972)

### Latent-ability item curves separate test-taker skill from item difficulty

**Remember:** Modeling item curves P<sub>i</sub>(θ) on a latent trait makes parameters sample-invariant and Fisher info additive.

*Makes the theorem clean to state or prove.* Rank \#9028. MSC 91E45 (Measurement and performance in psychology), 62P15. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In item response theory (IRT), each test item i is specified by an item characteristic curve P<sub>i</sub>(θ) giving the probability of a correct response as an increasing function of a continuous latent trait θ (such as the logistic 2PL curve 1/(1 + e<sup>−a<sub>i</sub>(θ − b<sub>i</sub>)</sup>)), with responses conditionally independent given θ.

**Problem.** Local independence turns the test likelihood into a product ∏<sub>i</sub> P<sub>i</sub>(θ)<sup>x<sub>i</sub></sup>(1 − P<sub>i</sub>(θ))<sup>1 − x<sub>i</sub></sup> whose Fisher information I(θ) = ∑<sub>i</sub> I<sub>i</sub>(θ) is additive across items, enabling sample-invariant item calibration and computerized adaptive testing.

**How the definition helps.** Lifting test scores to an underlying latent continuum θ replaces test-dependent classical difficulty with invariant curves P<sub>i</sub>(θ) (our own). Conditional independence makes log-likelihoods and Fisher information add item by item, so adaptive algorithms simply pick the next item maximizing I<sub>i</sub>(θ̂) (our own).

**Wikipedia:** [Item response theory](https://en.wikipedia.org/wiki/Item_response_theory). It says: “It is a theory of testing based on the relationship between individuals' performances on a test item and the test takers' levels of performance on an overall measure of the ability that item”

**Sources:**

- F. M. Lord, Applications of Item Response Theory to Practical Testing Problems (1980)

### Constant choice-probability odds force Luce's ratio-scale model

**Remember:** Invariance of pairwise choice odds across menus immediately pins P(a \| A) = u(a) / ∑ u(b) up to a constant factor.

*True by definition.* Rank \#10455. MSC 91E10 (Cognitive psychology), 91B08. arXiv econ.TH, stat.TH. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Luce's choice axiom for positive choice probabilities states that the ratio P(a \| A) / P(b \| A) of choosing a over b from menu A is independent of what other alternatives appear in A (stochastic IIA).

**Problem.** Positive choice probabilities satisfy Luce's choice axiom if and only if there exists a positive ratio-scale strength function u (unique up to positive scaling) with P(a \| A) = u(a) / ∑<sub>b ∈ A</sub> u(b) for every menu A.

**How the definition helps.** Fix a reference option a<sub>0</sub> and define u(a) = P(a \| {a, a<sub>0</sub>}) / P(a<sub>0</sub> \| {a, a<sub>0</sub>}) (our own). Menu-invariance makes P(a \| A) / P(b \| A) = u(a) / u(b) for every pair in A, and summing over a ∈ A forces the normalization denominator ∑ u(b) immediately (our own).

**Wikipedia:** [Luce's choice axiom](https://en.wikipedia.org/wiki/Luce%27s_choice_axiom). It says: “In probability theory, Luce's choice axiom states that the relative odds of selecting one item over another from a pool of many items are not affected by the presence or absence of other items in the pool.”

**Sources:**

- R. D. Luce, Individual Choice Behavior: A Theoretical Analysis, Wiley (1959)

### Relative reinforcement rates equalize response shares in Herrnstein's matching law

**Remember:** Equating local reward rates R<sub>1</sub>/B<sub>1</sub> = R<sub>2</sub>/B<sub>2</sub> immediately forces response shares to match reward shares.

*True by definition.* Rank \#10488. MSC 91E40 (Memory and learning in psychology), 91E10. arXiv q-bio.NC, econ.TH. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Under concurrent variable-interval reinforcement schedules yielding rewards R<sub>1</sub>, R<sub>2</sub> from responses B<sub>1</sub>, B<sub>2</sub>, melioration adjusts response allocation toward whichever option currently delivers the higher local reinforcement rate R<sub>i</sub>/B<sub>i</sub>.

**Problem.** At equilibrium where local reward rates equalize (R<sub>1</sub>/B<sub>1</sub> = R<sub>2</sub>/B<sub>2</sub>), behavior obeys Herrnstein's matching law: relative response allocation exactly equals relative reinforcement share, B<sub>1</sub>/(B<sub>1</sub> + B<sub>2</sub>) = R<sub>1</sub>/(R<sub>1</sub> + R<sub>2</sub>).

**How the definition helps.** Cross-multiplying the local-rate equality R<sub>1</sub>/B<sub>1</sub> = R<sub>2</sub>/B<sub>2</sub> gives B<sub>1</sub>/B<sub>2</sub> = R<sub>1</sub>/R<sub>2</sub>, which rewrites directly as matching of proportions (our own). Adding a constant background reinforcement rate R<sub>0</sub> yields Herrnstein's hyperbola B<sub>1</sub> = k R<sub>1</sub>/(R<sub>1</sub> + R<sub>0</sub>) for single schedules in one step (our own).

**Wikipedia:** [Matching law](https://en.wikipedia.org/wiki/Matching_law). It says: “In operant conditioning, the matching law is a quantitative relationship that holds between the relative rates of response and the relative rates of reinforcement in concurrent schedules of reinforcement. For example, if two response alternatives A and B are offered to an organism, the ratio of response rates to A and B equals the ratio of reinforcements yielded by each response.”

**Sources:**

- R. J. Herrnstein, Relative and absolute strength of response as a function of frequency of reinforcement, J. Exp. Anal. Behav. 4 (1961), 267–272

### Equal sensation ratios for equal stimulus ratios force Stevens's power law

**Remember:** Requiring ratio invariance ψ(cI) = g(c)ψ(I) solves Cauchy's functional equation directly to ψ(I) = k I<sup>a</sup>.

*True by definition.* Rank \#11075. MSC 91E30 (Psychophysics and psychophysiology; perception), 39B22, 92F05. arXiv q-bio.NC, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Stevens's psychophysical principle states that equal ratios of physical stimulus intensity I produce equal ratios of perceived sensation magnitude ψ(I): scaling intensity by c &gt; 0 multiplies perceived magnitude by a factor g(c) independent of I.

**Problem.** For any continuous positive sensation function ψ : (0, ∞) → (0, ∞), ratio invariance ψ(cI) = g(c)ψ(I) holds if and only if ψ satisfies Stevens's power law ψ(I) = k I<sup>a</sup> for constants k &gt; 0 and exponent a.

**How the definition helps.** Taking logarithms of ψ(cI)/ψ(1) = g(c)ψ(I)/ψ(1) turns the ratio-invariance condition into Cauchy's additive functional equation f(x + y) = f(x) + f(y) (our own). Continuity forces f(x) = a x, exponentiating directly to the power law ψ(I) = k I<sup>a</sup> (our own).

**Wikipedia:** [Stevens's power law](https://en.wikipedia.org/wiki/Stevens%27s_power_law). It says: “Stevens' power law is an empirical relationship in psychophysics between an increased intensity or strength in a physical stimulus and the perceived magnitude increase in the sensation created by the stimulus.”

**Sources:**

- S. S. Stevens, On the psychophysical law, Psychological Review 64 (1957), 153–181

### Gaussian discriminal differences turn pairwise choice odds into an interval scale

**Remember:** Applying Φ<sup>−1</sup> to paired-choice odds turns Gaussian latent noise directly into interval gaps μ<sub>i</sub> − μ<sub>j</sub>.

*True by definition.* Rank \#11106. MSC 91E30 (Psychophysics and psychophysiology; perception), 91E45. arXiv stat.ME, q-bio.NC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In Thurstone's law of comparative judgment (Case V), each stimulus i evokes an independent Gaussian perceptual value X<sub>i</sub> \~ N(μ<sub>i</sub>, σ<sup>2</sup>), and stimulus i is judged greater than j whenever X<sub>i</sub> &gt; X<sub>j</sub>.

**Problem.** Pairwise comparison probabilities satisfy Φ<sup>−1</sup>(p<sub>ij</sub>) = (μ<sub>i</sub> − μ<sub>j</sub>)/(σ√2), allowing the latent interval scale μ<sub>1</sub>, ..., μ<sub>n</sub> to be recovered by simple least-squares row averaging of probit-transformed choice probabilities.

**How the definition helps.** Because the difference X<sub>i</sub> − X<sub>j</sub> of independent Gaussians is Gaussian with mean μ<sub>i</sub> − μ<sub>j</sub> and constant variance 2σ<sup>2</sup>, the probit transform Φ<sup>−1</sup>(p<sub>ij</sub>) linearizes nonlinear probabilities into exact pairwise differences μ<sub>i</sub> − μ<sub>j</sub> (our own).

**Wikipedia:** [Law of comparative judgment](https://en.wikipedia.org/wiki/Law_of_comparative_judgment). It says: “The law of comparative judgment was conceived by L. L. Thurstone. In modern-day terminology, it is more aptly described as a model that is used to obtain measurements from any process of pairwise comparison.”

**Sources:**

- L. L. Thurstone, A law of comparative judgment, Psychological Review 34 (1927), 273–286

### Restricting grammar rewrite rules yields the four-level Chomsky language hierarchy

**Remember:** Constraining rewrite rules into four shapes matches formal language classes to four automaton memories.

*Makes the theorem clean to state or prove.* Rank \#2521. MSC 91F20 (Linguistics), 68Q45. arXiv cs.CL, cs.FL. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A formal phrase-structure grammar rewrites strings via productions α → β. Progressively restricting production shapes defines four nested classes: Type 0 (unrestricted), Type 1 (non-contracting context-sensitive), Type 2 (single-nonterminal context-free A → γ), and Type 3 (right-linear regular A → aB).

**Problem.** Chomsky's hierarchy theorem establishes strict inclusions Regular ⊂ Context-Free ⊂ Context-Sensitive ⊂ Recursively Enumerable, matching finite automata, pushdown automata, linear-bounded automata, and Turing machines respectively.

**How the definition helps.** Stratifying purely by local production syntax exposes the exact memory needed to parse each level—from zero stack (regular) to one stack (context-free, allowing center-embedding) (our own). Pumping lemmas then prove natural languages exceed regular (and even context-free) expressiveness cleanly (our own).

**Wikipedia:** [Chomsky hierarchy](https://en.wikipedia.org/wiki/Chomsky_hierarchy). It says: “The linguist Noam Chomsky theorized that four different classes of formal grammars existed that could generate increasingly complex languages. Each class can also completely generate the language of all inferior classes (set inclusive).”

**Sources:**

- N. Chomsky, Three models for the description of language, IRE Trans. Inform. Theory 2 (1956), 113–124

### One-dimensional single-peaked policies force two-party platforms to the median voter

**Remember:** Single-peaked preferences on a line make the median beat every rival, pinning two-party platforms there.

*True by definition.* Rank \#5348. MSC 91F10 (History, political science), 91B12, 97A40. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In the one-dimensional spatial model of elections (Hotelling–Downs–Black), policies lie on ℝ and each voter has single-peaked utility declining away from an ideal point x<sub>i</sub>; two office-seeking candidates simultaneously choose platforms p<sub>1</sub>, p<sub>2</sub> ∈ ℝ.

**Problem.** The median voter theorem proves that the median ideal point m is a Condorcet winner beating every other policy by majority vote, and (m, m) is the unique Nash equilibrium of two-candidate spatial competition.

**How the definition helps.** Against any rival policy p &gt; m, the median voter plus all voters with x<sub>i</sub> ≤ m—strictly more than half the electorate—prefer m because single-peakedness keeps utility monotone on (−∞, p\] (our own). Symmetric logic rules out p &lt; m, making m unbeatable and forcing both candidates to converge there (our own).

**Wikipedia:** [Median voter theorem](https://en.wikipedia.org/wiki/Median_voter_theorem). It says: “In political science and social choice, Black's median voter theorem says that if voters and candidates are distributed along a one-dimensional political spectrum, any Condorcet consistent voting method will elect the candidate preferred by the median voter.”

**Sources:**

- A. Downs, An Economic Theory of Democracy (1957)

### Quota compliance and population monotonicity clash in the Balinski–Young theorem

**Remember:** Avoiding the population paradox forces a divisor rule, which must sometimes violate the exact-quota bound.

*Rules out counterexamples.* Rank \#9075. MSC 91F10 (History, political science), 91B32. arXiv econ.TH, math.CO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An apportionment method assigns integer seat counts summing to H given state populations p<sub>1</sub>, ..., p<sub>n</sub>. It satisfies the quota rule if every state gets either ⌊q<sub>i</sub>⌋ or ⌈q<sub>i</sub>⌉ of its exact quota q<sub>i</sub> = H p<sub>i</sub> / ∑ p<sub>j</sub>, and avoids the population paradox if no faster-growing state loses a seat to a slower-growing state.

**Problem.** The Balinski–Young impossibility theorem proves that with at least four states and five seats, no apportionment method can simultaneously satisfy the quota rule and avoid the population paradox.

**How the definition helps.** Avoiding the population paradox is equivalent to being a monotone divisor method (scaling all populations by a common divisor and rounding at fixed cutoffs) (our own). Yet any fixed rounding rule can push one large state's rounded seats more than one unit away from its exact quota when many small states round the same way (our own).

**Wikipedia:** [Apportionment paradox](https://en.wikipedia.org/wiki/Apportionment_paradox). It says: “However, as shown by the Balinski–Young theorem, it is not always possible to provide a perfectly fair resolution that satisfies all competing fairness criteria.”

**Sources:**

- M. L. Balinski and H. P. Young, Fair Representation: Meeting the Ideal of One Man, One Vote (1982)

### Coupled aimed-fire attrition ODEs preserve a quadratic invariant in Lanchester's law

**Remember:** Dividing dA/dt = −βB by dB/dt = −αA integrates directly to αA<sup>2</sup> − βB<sup>2</sup> = const, giving quadratic strength.

*True by definition.* Rank \#10520. MSC 91F10 (History, political science), 34A30. arXiv physics.soc-ph, math.DS. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Lanchester's aimed-fire attrition model describes two opposing forces of sizes A(t) and B(t) with per-unit kill rates α and β via the coupled linear ODEs dA/dt = −βB and dB/dt = −αA.

**Problem.** Lanchester's square law proves that the quantity α A(t)<sup>2</sup> − β B(t)<sup>2</sup> is conserved throughout battle, so force A wins if and only if α A<sub>0</sub><sup>2</sup> &gt; β B<sub>0</sub><sup>2—doubling</sup> numerical size quadruples combat effectiveness.

**How the definition helps.** Eliminating time via dA/dB = (βB)/(αA) separates variables immediately into α A dA = β B dB (our own). Integrating yields the quadratic invariant α A<sup>2</sup> − β B<sup>2</sup> = α A<sub>0</sub><sup>2</sup> − β B<sub>0</sub><sup>2</sup> in one line, deciding the victor and surviving troop count without solving for t (our own).

**Wikipedia:** [Lanchester's laws](https://en.wikipedia.org/wiki/Lanchester%27s_laws). It says: “The Lanchester equations are differential equations describing the time dependence of two armies' strengths A and B as a function of time, with the function depending only on A and B.”

**Sources:**

- F. W. Lanchester, Aircraft in Warfare: The Dawn of the Fourth Arm (1916)

### Strictly ranked violable constraints turn grammar into lexicographic optimization

**Remember:** Ranking violable constraints in a strict total order turns grammaticality into lexicographic optimization.

*Makes the theorem clean to state or prove.* Rank \#12266. MSC 91F20 (Linguistics), 06A05. arXiv cs.CL. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Prince and Smolensky's Optimality Theory, a grammar consists of a universal set of violable constraints C<sub>1</sub> ≫ C<sub>2</sub> ≫ ... ≫ C<sub>k</sub> ranked in a strict dominance order; given an input, the grammatical output is the candidate minimizing the violation vector lexicographically.

**Problem.** Strict dominance makes no number of lower-ranked violations outweigh a single higher-ranked violation, generating a finite factorial typology of all possible languages by permuting constraint rankings and enabling polynomial-time constraint-demotion learning.

**How the definition helps.** Replacing ordered rewrite rules with lexicographic minimization over a finite total order turns cross-linguistic variation into permutations of one universal constraint set (our own). Because every winning candidate beats every rival at their highest disagreeing constraint, Tesar–Smolensky demotion finds a consistent ranking in bounded steps (our own).

**Wikipedia:** [Optimality theory](https://en.wikipedia.org/wiki/Optimality_theory). It says: “Optimality theory (frequently abbreviated OT) is a linguistic model proposing that the observed forms of language arise from the optimal satisfaction of conflicting constraints.”

**Sources:**

- A. Prince and P. Smolensky, Optimality Theory: Constraint Interaction in Generative Grammar (1993/2004)

### Divisor apportionment rules automatically prevent the population paradox

**Remember:** Dividing populations by one shared divisor d and rounding monotonically avoids apportionment paradoxes.

*Rules out counterexamples.* Rank \#12918. MSC 91F10 (History, political science), 91B32. arXiv econ.TH, math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A divisor (highest-averages) apportionment method chooses a single positive divisor d and assigns each state i with population p<sub>i</sub> a rounded integer r(p<sub>i</sub>/d) so that the seats sum to the house size H, using a fixed monotone rounding rule r.

**Problem.** Balinski–Young theorem: an apportionment method is free of the Alabama and population paradoxes (house- and population-monotone) if and only if it is a divisor method.

**How the definition helps.** Increasing total seats H can only lower the shared divisor d, raising every quotient p<sub>i</sub>/d and thus every rounded seat count r(p<sub>i</sub>/d) (our own). Similarly, if state A outgrows state B, p<sub>A</sub>/p<sub>B</sub> increases so A cannot lose a seat while B gains one, whereas Hamilton's quota method fails (our own).

**Wikipedia:** [Highest averages method](https://en.wikipedia.org/wiki/Highest_averages_method), [Apportionment paradox](https://en.wikipedia.org/wiki/Apportionment_paradox). It says: “In particular, divisor methods avoid the population paradox and spoiler effects, unlike the largest remainder methods.”

**Sources:**

- M. L. Balinski and H. P. Young, Fair Representation: Meeting the Ideal of One Man, One Vote, Yale University Press (1982)

### Equivalent risk-neutral probabilities exclude arbitrage

**Remember:** Reweighting positive states to make discounted prices martingales forces zero-cost trades to average zero.

*True by definition.* Rank \#1168. MSC 91G15 (Financial markets). arXiv q-fin.MF. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Risk-neutral probabilities make every asset price, in bank-account units, a fair game: it equals its expected next price given current information. They give positive weight to exactly the states that the original probabilities allow. The market has finitely many states and dates, a positive bank account and no dividends.

**Problem.** An arbitrage is a self-financing strategy, using only current information, that starts from zero, avoids terminal loss almost surely, and gains with positive probability. In a finite market with finitely many trading dates, risk-neutral probabilities rule out arbitrage.

**How the definition helps.** Each discounted price change has conditional mean zero, so self-financing trades from zero give discounted terminal wealth with expectation zero (our own). An arbitrage would have strictly positive expectation, because both probability laws agree on which states are possible (our own).

**nLab:** [martingale](https://ncatlab.org/nlab/show/martingale). It says: “For each n ≤ m, the function fₙ is a conditional expectation of fₘ given ℱₙ:”

**Paper or page:** [The Golden Age of the Mathematical Finance](https://arxiv.org/abs/2102.06693v2). It says: “There are not arbitrage opportunities if and only if there is a probability ℙ∗ ∼ ℙ under which the process S̃ is a martingale.”

**Sources:**

- [J. Michael Harrison, Stanley R. Pliska. Martingales and stochastic integrals in the theory of continuous trading (1981).](https://doi.org/10.1016/0304-4149(81)90026-0)

### Arrow–Debreu state securities linearize contingent claim pricing

**Remember:** Unit-payout single-state securities form a payoff basis, so no-arbitrage prices linearly by state.

*True by definition.* Rank \#4589. MSC 91G30 (Interest rates, asset pricing, etc. (stochastic models)). arXiv q-fin.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A state security pays one unit in one specified state and nothing elsewhere, and its current cost is the state price. Any payoff is a bundle of state securities, holding as many units of each as the payoff pays in that state (our own).

**Problem.** Consider a complete, frictionless finite-state market with one payment date and unrestricted holdings. Without arbitrage, every payoff costs the sum of its state payments times their state prices.

**How the definition helps.** Completeness lets traders build each state security from existing assets, and no arbitrage forces identical payments to have equal prices (our own). So a payoff costs the sum of its state payments times their state prices (our own).

**Wikipedia:** [Arrow–Debreu model](https://en.wikipedia.org/wiki/Arrow%E2%80%93Debreu_model). It says: “An Arrow security is an instrument with a fixed payout of one unit in a specified state and no payout in other states.”

**Sources:**

- [K. J. Arrow. The Role of Securities in the Optimal Allocation of Risk-bearing (1964).](https://doi.org/10.2307/2296188)

### Recombining binomial trees replicate options and converge to Black–Scholes

**Remember:** Setting u = 1/d = e<sup>σ√Δt</sup> makes binomial trees recombine in O(N<sup>2</sup>) nodes and converge to Black–Scholes.

*True by definition.* Rank \#4621. MSC 91G60 (Numerical methods (including Monte Carlo methods)), 91G20. arXiv q-fin.CP, q-fin.PR. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the Cox–Ross–Rubinstein binomial model, a stock moves from S to uS or dS over each step Δt with d = 1/u = e<sup>−σ√Δt</sup>; at every node, stock plus riskless bond uniquely replicates any one-step derivative payoff using risk-neutral probability q = (e<sup>rΔt</sup> − d)/(u − d).

**Problem.** Backward induction on the recombining lattice prices both European and early-exercise American options in O(N<sup>2</sup>) steps, and as N → ∞ the European binomial price converges directly to the exact Black–Scholes formula.

**How the definition helps.** Setting ud = 1 forces an up-then-down path to match a down-then-up path, slashing node count from 2<sup>N</sup> to N(N + 1)/2 (our own). Because every two-state branch is complete, risk-neutral pricing is elementary algebra at each node, and the central limit theorem sends the binomial sum to lognormal Black–Scholes (our own).

**Wikipedia:** [Binomial options pricing model](https://en.wikipedia.org/wiki/Binomial_options_pricing_model). It says: “In finance, the binomial options pricing model (BOPM) provides a generalizable numerical method for the valuation of options. Essentially, the model uses a "discrete-time" (lattice based) model of the varying price over time of the underlying financial instrument,”

**Sources:**

- J. C. Cox, S. A. Ross, and M. Rubinstein, Option pricing: A simplified approach, J. Financial Economics 7 (1979), 229–263

### Self-financing replicating portfolios pin prices to risk-neutral means

**Remember:** A self-financing exact hedge is a martingale under any risk-neutral measure, fixing its initial cost.

*True by definition.* Rank \#6115. MSC 91G20 (Derivative securities (option pricing, hedging, etc.)). arXiv q-fin.PR. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A probability is risk-neutral if it keeps the same null events and makes each price a fair game. That is, each dividend-free price, in units of a positive bank account, equals its conditional expected next price. A self-financing exact hedge funds all trades internally and matches the claim at maturity in every possible state.

**Problem.** In a finite-state, finite-period market without arbitrage, a self-financing exact hedge costs the expected discounted payoff under any risk-neutral probability.

**How the definition helps.** Each trade has zero conditional expected gain in bank-account units, so the hedge's expected final wealth equals its initial cost (our own). Its final wealth is the payoff, so every risk-neutral probability gives the same cost (our own). The existence of a hedge still needs its own proof (our own).

**Paper or page:** [Asset pricing under model uncertainty with discrete time and states](https://arxiv.org/abs/2408.13048v2). It says: “Π(F) := {x ∈ ℝ: ∃ H such that x + H·S\*(T) = F\*, 𝒫-q.s.} = E<sub>Q</sub>\[F\*\],”

**Sources:**

- [J. Michael Harrison, Stanley R. Pliska. Martingales and stochastic integrals in the theory of continuous trading (1981).](https://doi.org/10.1016/0304-4149(81)90026-0)

### No-arbitrage linear factor models pin expected asset returns to factor risk premia

**Remember:** Diversifying idiosyncratic noise kills zero-beta returns, forcing expected returns linear in factor loadings.

*True by definition.* Rank \#6935. MSC 91G10 (Portfolio theory), 91G15. arXiv q-fin.PM, q-fin.PR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** In Ross's arbitrage pricing theory (APT), asset returns obey a k-factor linear model R<sub>i</sub> = E\[R<sub>i</sub>\] + ∑<sub>j=1</sub><sup>k</sup> b<sub>ij</sub> F<sub>j</sub> + ε<sub>i</sub> with uncorrelated idiosyncratic noises ε<sub>i</sub>, and no asymptotic arbitrage means diversified zero-cost, zero-factor-loading portfolios earn zero expected return.

**Problem.** Ross's APT theorem proves that expected excess returns lie approximately (and exactly without idiosyncratic risk) in the linear span of the factor loadings: E\[R<sub>i</sub>\] − r<sub>f</sub> ≈ ∑<sub>j=1</sub><sup>k</sup> b<sub>ij</sub> λ<sub>j</sub> for common factor risk premia λ<sub>j</sub>.

**How the definition helps.** By the law of large numbers, well-diversified portfolios kill the idiosyncratic term ε<sub>i</sub>, leaving every zero-cost portfolio orthogonal to the loading columns B with zero payoff (our own). Absence of arbitrage makes the mean-return vector orthogonal to the nullspace of \[1, B\]', hence inside the column span of \[1, B\] by elementary linear algebra (our own).

**Wikipedia:** [Arbitrage pricing theory](https://en.wikipedia.org/wiki/Arbitrage_pricing_theory). It says: “APT argues that when opportunities for arbitrage are exhausted in a given period, then the expected return of an asset is a linear function of various factors or theoretical market indices, where sensitivities of each factor is represented by a factor-specific beta coefficient or factor loading.”

**Sources:**

- S. A. Ross, The arbitrage theory of capital asset pricing, J. Econ. Theory 13 (1976), 341–360

### Log wealth turns multiplicative growth into additive returns

**Remember:** Taking logs converts compounded wealth into a sum of returns, so the law of large numbers applies.

*True by definition.* Rank \#9105. MSC 91G10 (Portfolio theory), 91A60. arXiv q-fin.PM. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The log return of a round is the logarithm of wealth after the round divided by wealth before it. The total log gain is the logarithm of final wealth divided by starting wealth.

**Problem.** Suppose successive wealth multipliers are independent, identically distributed, positive, and have integrable logarithms. The total log gain divided by the number of rounds converges almost surely to the expected one-round log return.

**How the definition helps.** Logarithms turn products into sums, so the total log gain is the sum of the one-round log returns. These are independent and identically distributed, so the strong law of large numbers gives the limit of their average (our own proof). Comparing expected wealth gives a different choice (our own). With even odds and a 60% chance of winning, betting everything maximizes expected wealth but loses everything at the first defeat (our own).

**Wikipedia:** [Kelly criterion](https://en.wikipedia.org/wiki/Kelly_criterion). It says: “maximizing the long-term expected value of the logarithm of wealth”

**Sources:**

- [Kelly, A New Interpretation of Information Rate (1956)](https://doi.org/10.1002/j.1538-7305.1956.tb03809.x)

### Market beta projects returns onto the market, giving the CAPM line

**Remember:** Beta = Cov(R<sub>i</sub>, R<sub>M</sub>)/Var(R<sub>M</sub>) projects returns onto the market, fixing excess return at β<sub>i</sub>(E\[R<sub>M</sub>\] − r<sub>f</sub>).

*True by definition.* Rank \#9793. MSC 91G10 (Portfolio theory), 91G15. arXiv q-fin.PM, q-fin.PR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a market with risk-free rate r<sub>f</sub> and market portfolio return R<sub>M</sub>, an asset's beta is β<sub>i</sub> = Cov(R<sub>i</sub>, R<sub>M</sub>) / Var(R<sub>M</sub>), measuring its marginal contribution to market variance.

**Problem.** Capital Asset Pricing Model (CAPM): if the market portfolio is mean–variance efficient, every asset's expected excess return equals β<sub>i</sub> (E\[R<sub>M</sub>\] − r<sub>f</sub>), so idiosyncratic variance earns zero risk premium.

**How the definition helps.** Perturbing the efficient market portfolio by a small weight ε in asset i changes expected return by ε(E\[R<sub>i</sub>\] − r<sub>f</sub>) and variance by 2ε Cov(R<sub>i</sub>, R<sub>M</sub>) to first order (our own). Tangency forces the ratio of marginal return to marginal variance to match the market's, yielding the CAPM equation immediately (our own).

**Wikipedia:** [Capital asset pricing model](https://en.wikipedia.org/wiki/Capital_asset_pricing_model). It says: “Under these conditions, CAPM shows that the cost of equity capital is determined only by beta.”

**Sources:**

- W. F. Sharpe, Capital asset prices: a theory of market equilibrium under conditions of risk, Journal of Finance 19 (1964), 425–442
- J. Lintner, The valuation of risk assets and the selection of risky investments in stock portfolios and capital budgets, Review of Economics and Statistics 47 (1965), 13–37

### Two funds span the entire minimum-variance portfolio frontier

**Remember:** Positive definite covariance makes variance a squared norm, so two linear constraints cut out one line.

*Makes the theorem clean to state or prove.* Rank \#10554. MSC 91G10 (Portfolio theory). arXiv q-fin.PM. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A portfolio is a weight vector summing to one, with negative weights allowed for short sales. A minimum-variance portfolio at a target expected return minimizes variance among portfolios with that expected return.

**Problem.** Assume a positive definite covariance matrix and asset means that are not all equal. Then all minimum-variance portfolios lie on one line, and any two at different targets give the others as combinations with coefficients summing to one.

**How the definition helps.** With positive definite covariance, variance is a squared length (our own). So a minimum-variance portfolio is the point nearest zero on a set cut out by two linear constraints (our own). That point lies in the span of the two constraint normals in this inner product (our own). The budget equation cuts that plane in a line, and each target return picks one point on it (our own).

**Wikipedia:** [Mutual fund separation theorem](https://en.wikipedia.org/wiki/Mutual_fund_separation_theorem). It says: “Now consider two benchmark efficient portfolios constructed at benchmark expected returns”

**Sources:**

- [Robert C. Merton. An Analytic Derivation of the Efficient Portfolio Frontier (1972).](https://doi.org/10.2307/2329621)

### Averaging top quantiles makes expected shortfall handle tied losses

**Remember:** Averaging top-α loss quantiles splits point-mass ties that break naive conditional tail averages.

*Rules out counterexamples.* Rank \#10600. MSC 91G70 (Statistical methods; risk measures). arXiv q-fin.RM. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The loss quantile at level p is the smallest threshold with probability at least p that the loss is at or below it. Expected shortfall at a tail fraction averages the loss quantiles over that top fraction of probability levels.

**Problem.** Expected shortfall is finite for every integrable loss and every tail fraction strictly between zero and one. For a continuously distributed loss it equals the average loss conditional on exceeding the cutoff.

**How the definition helps.** The quantile average always covers exactly the chosen fraction, even when the cutoff loss has positive probability (our own). If a bet loses one unit with probability 5 percent and otherwise zero, the worst 10 percent averages one half, while conditioning on losses above the cutoff gives one (our own). Proving agreement for continuous laws uses the distribution of a uniform quantile (our own).

**Wikipedia:** [Expected shortfall](https://en.wikipedia.org/wiki/Expected_shortfall). It says: “but may differ for distributions having atoms at the quantile.”

**Sources:**

- [Carlo Acerbi, Dirk Tasche. On the coherence of expected shortfall (2002).](https://doi.org/10.1016/s0378-4266(02)00283-2)

### Cash-flow spanning makes capital structure irrelevant without frictions

**Remember:** Total debt-plus-equity claims equal the unlevered firm's cash flows, so homemade leverage forces equal firm values.

*True by definition.* Rank \#11137. MSC 91G50 (Corporate finance (dividends, real options, etc.)), 91G15. arXiv q-fin.GN, econ.TH. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A firm's enterprise value V = D + E is the sum of its debt and equity market values, whose combined payouts equal the firm's operating cash flow X. Homemade leverage lets any investor borrow or lend at the same riskless rate to replicate levered equity from unlevered shares.

**Problem.** Modigliani–Miller theorem: in frictionless markets without taxes or bankruptcy costs, a firm's total market value is independent of its debt–equity ratio.

**How the definition helps.** Debt and equity merely slice the same underlying cash-flow vector X into two claims summing to X (our own). If a levered and an unlevered firm with identical operating cash flows had different total values, buying the cheaper slice and shorting the dearer with homemade borrowing would create arbitrage (our own).

**Wikipedia:** [Modigliani–Miller theorem](https://en.wikipedia.org/wiki/Modigliani%E2%80%93Miller_theorem). It says: “The basic theorem states that in the absence of taxes, bankruptcy costs, agency costs, and asymmetric information, and in an efficient market, the enterprise value of a firm is unaffected by how that firm is financed.”

**Sources:**

- F. Modigliani and M. H. Miller, The cost of capital, corporation finance and the theory of investment, American Economic Review 48 (1958), 261–297

### Force of mortality linearizes survival curves so independent risks add

**Remember:** Defining hazard μ(x) = −(d/dx) ln S(x) turns multiplicative survival into exp(−∫ μ), so independent hazards sum.

*True by definition.* Rank \#12456. MSC 91G05 (Actuarial mathematics), 62N05. arXiv q-fin.RM, stat.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a lifetime random variable with survival function S(x) = P(T &gt; x), the force of mortality (hazard rate) is μ(x) = −S′(x)/S(x) = −(d/dx) ln S(x), the instantaneous death rate conditional on surviving to age x.

**Problem.** Survival from age x to x + t equals exp(−∫<sub>x</sub><sup>x+t</sup> μ(y) dy), and the total force of mortality under independent competing causes of death is simply the sum of their individual forces.

**How the definition helps.** Taking the negative log derivative of S(x) turns multiplicative conditional survival S(x + t)/S(x) into an integral of μ (our own). Because survival past independent risks multiplies their survival functions, taking −d/dx ln immediately adds their forces of mortality (our own).

**Wikipedia:** [Force of mortality](https://en.wikipedia.org/wiki/Force_of_mortality). It says: “then taking the exponent to the base e, the survival probability of an individual of age x in terms of the force of mortality is S<sub>x</sub>(t) = exp(−∫<sub>x</sub><sup>x+t</sup> μ(y) dy).”

**Sources:**

- N. L. Bowers, H. U. Gerber, J. C. Hickman, D. A. Jones, and C. J. Nesbitt, Actuarial Mathematics, Society of Actuaries (1997)

### Directed End-of-the-Line parity paths pinpoint Nash equilibrium complexity

**Remember:** Capturing total search problems backed by an unmatched directed sink makes Nash equilibrium PPAD-complete.

*Makes the theorem clean to state or prove.* Rank \#2202. MSC 91A68 (Algorithmic game theory and complexity), 68Q15. arXiv cs.GT, cs.CC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** PPAD (Polynomial Parity Arguments on Directed graphs, Papadimitriou 1994) is the class of total NP search problems reducible to End-of-the-Line: given an implicitly defined directed graph of in-degree and out-degree at most 1 and a known source, find another source or sink.

**Problem.** The Daskalakis–Goldberg–Papadimitriou and Chen–Deng theorems prove that computing a Nash equilibrium of a finite normal-form game (even a two-player bimatrix game) is PPAD-complete.

**How the definition helps.** Defining PPAD around the exact combinatorial principle behind Sperner's lemma and Lemke–Howson pivoting immediately places Nash equilibrium inside PPAD while ruling out NP-hardness unless NP = coNP (our own). The hard work in completeness encodes arbitrary arithmetic circuits into graphical games and then folds them into two-player bimatrix payoffs (our own).

**Wikipedia:** [PPAD (complexity)](https://en.wikipedia.org/wiki/PPAD_%28complexity%29). It says: “PPAD is a subclass of TFNP based on functions that can be shown to be total by a parity argument. The class attracted significant attention in the field of algorithmic game theory because it contains the problem of computing a Nash equilibrium: this problem was shown to be complete for PPAD by Daskalakis, Goldberg and Papadimitriou with at least 3 players and later extended by Chen and Deng to 2 players.”

**Sources:**

- Christos H. Papadimitriou, On the complexity of the parity argument and other inefficient proofs of existence, JCSS 48 (1994)
- Constantinos Daskalakis, Paul W. Goldberg, Christos H. Papadimitriou, The complexity of computing a Nash equilibrium, SIAM J. Comput. 39 (2009)

### Correlated equilibria form a polytope solvable by linear programming

**Remember:** Allowing correlated recommendations turns equilibrium into linear obedience inequalities on a simplex.

*Makes the theorem clean to state or prove.* Rank \#2705. MSC 91A11 (Equilibrium refinements), 91A68. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A correlated equilibrium of a finite game is a distribution over action profiles, from which each player is told only their own action. Obeying must pay: given any recommended action of positive probability, it yields at least the conditional expected payoff of every alternative action.

**Problem.** In a finite game, the correlated equilibria form a nonempty convex polytope. For rational payoffs, a linear program finds one in time polynomial in the payoff table’s bit length.

**How the definition helps.** Multiplied by the recommendation's probability, each obedience condition is a linear inequality in the distribution (our own). These inequalities cut out a polytope inside the probability simplex (our own). Nash's existence theorem supplies a feasible product distribution, so the polytope is nonempty (our own). The explicit payoff table bounds the linear program's encoding length polynomially (our own).

**Wikipedia:** [Correlated equilibrium](https://en.wikipedia.org/wiki/Correlated_equilibrium). It says: “computing a correlated equilibrium only requires solving a linear program whereas solving a Nash equilibrium requires finding its fixed point completely.”

**Sources:**

- [Aumann, R. J. (1974). Subjectivity and correlation in randomized strategies. Journal of Mathematical Economics 1(1), 67–96.](https://doi.org/10.1016/0304-4068(74)90037-8)
- [C. H. Papadimitriou and T. Roughgarden, Computing correlated equilibria in multi-player games, Journal of the ACM 55(3) (2008), article 14](https://doi.org/10.1145/1379759.1379762)

### Random arrival orders make Shapley value efficiency a telescoping sum

**Remember:** Averaging marginal contributions over random arrivals telescopes each order to v(N) − v(∅) = v(N).

*True by definition.* Rank \#2737. MSC 91A12 (Cooperative games), 97M70. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a finite cooperative game, v(S) is the worth of coalition S, with v(∅) = 0. Order the players uniformly at random, and let each join the players before them. A player's Shapley value is the expected increase in coalition worth when that player joins.

**Problem.** The Shapley values sum to the worth of the group of all players. This property is called efficiency.

**How the definition helps.** In each order the increases telescope to v(N) − v(∅) = v(N), where N is the set of all players. So their expectations also sum to v(N). The weighted-subset formula hides this cancellation in its coefficients (our own comparison).

**Wikipedia:** [Shapley value](https://en.wikipedia.org/wiki/Shapley_value). It says: “The sum of the Shapley values of all agents equals the value of the grand coalition, so that all the gain is distributed among the agents:”

**Sources:**

- [Lloyd S. Shapley, A Value for n-Person Games, in Contributions to the Theory of Games II, Annals of Mathematics Studies 28 (1953) 307–317](https://doi.org/10.1515/9781400881970-018)

### Full-support belief limits extend backward induction to imperfect-information trees

**Remember:** Defining consistent beliefs as limits of Bayes updates under full-support trembles makes sequential equilibria always exist.

*Rules out counterexamples.* Rank \#2770. MSC 91A11 (Equilibrium refinements), 91A18. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An assessment (σ, μ) pairs a behavior strategy profile σ with beliefs μ over nodes at each information set. It is a sequential equilibrium (Kreps–Wilson) if σ is sequentially rational given μ at every information set and (σ, μ) is the limit of fully mixed strategy profiles with their exact Bayes-updated beliefs.

**Problem.** Every finite extensive-form game with perfect recall possesses at least one sequential equilibrium, and every trembling-hand perfect equilibrium induces one.

**How the definition helps.** Requiring (σ, μ) to lie in the topological closure of full-support Bayes assessments excludes arbitrary unreached-node beliefs while guaranteeing compactness, so any sequence of trembling-hand approximations has a convergent subsequence whose limit is automatically sequentially rational and consistent (our own). The hard work lies in characterizing consistency directly via logarithmic perturbation weights (our own).

**Wikipedia:** [Sequential equilibrium](https://en.wikipedia.org/wiki/Sequential_equilibrium). It says: “The definition of sequential equilibrium further requires that there be arbitrarily small perturbations of beliefs and associated strategies with the same property.”

**Sources:**

- David M. Kreps, Robert Wilson, Sequential equilibria, Econometrica 50 (1982)

### Harsanyi types turn incomplete information into a game with a chance move

**Remember:** Encoding private information as types drawn by Nature reduces Bayesian games to Nash's theorem.

*Makes the theorem clean to state or prove.* Rank \#3294. MSC 91A27 (Games with incomplete information, Bayesian games), 91A18. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In a finite Bayesian game, Nature first draws a type profile from a known common prior and tells each player only their own type. A mixed strategy assigns a distribution over actions to each type of a player. At a Bayesian Nash equilibrium, each positive-probability type maximizes its conditional expected payoff, given the others' mixed strategies.

**Problem.** Every finite Bayesian game has a Bayesian Nash equilibrium in mixed strategies.

**How the definition helps.** Nature's move turns the game into an ordinary finite game with imperfect information. Treating each type as a separate player, Nash's existence theorem gives an equilibrium (our own). The common prior is what makes the first step possible (our own).

**Wikipedia:** [Bayesian game](https://en.wikipedia.org/wiki/Bayesian_game). It says: “both players are aware of this probability (common prior assumption, which can be converted into a complete-information game with imperfect information).”

**Sources:**

- [J. C. Harsanyi, Games with Incomplete Information Played by 'Bayesian' Players, I–III. Part I. The Basic Model, Management Science 14 (1967), 159–182](https://doi.org/10.1287/mnsc.14.3.159)

### Balanced coalition weights characterize games with a nonempty core

**Remember:** Balancedness is the exact LP dual constraint for core feasibility, giving Bondareva–Shapley.

*True by definition.* Rank \#3328. MSC 91A12 (Cooperative games), 90C46. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A finite cooperative game gives a worth v(S) to each coalition S of players in N, with v(∅) = 0. Its core is the set of payments to the players that total v(N) and give each coalition S at least v(S). The game is balanced if ∑ₛ α(S)v(S) ≤ v(N) for all nonnegative coalition weights α that add up to one at every player.

**Problem.** The core of a finite cooperative game is nonempty exactly when the game is balanced. This is the Bondareva–Shapley theorem.

**How the definition helps.** The core is nonempty exactly when the least total payment meeting every coalition's worth is at most v(N) (our own). The dual of that linear program maximizes ∑ₛ α(S)v(S) over the weights α of the definition, so strong duality gives the criterion (our own).

**Wikipedia:** [Bondareva–Shapley theorem](https://en.wikipedia.org/wiki/Bondareva%E2%80%93Shapley_theorem), [Core (game theory)](https://en.wikipedia.org/wiki/Core_%28game_theory%29). It says: “Specifically, the game's core is non-empty if and only if the game is balanced.”

**Sources:**

- [L. S. Shapley, On balanced sets and cores, Naval Research Logistics Quarterly 14 (1967), 453–460](https://doi.org/10.1002/nav.3800140404)

### Exponential weight updates achieve O(√(T log n)) external regret and minimax play

**Remember:** Rescaling action weights by exp(η · payoff) bounds log-potential growth, driving time-averaged play to minimax equilibria.

*Makes the theorem clean to state or prove.* Rank \#3359. MSC 91A26 (Rationality and learning in game theory), 91A68. arXiv cs.GT, cs.LG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The multiplicative weights update rule (Hedge) maintains nonnegative weights over n actions, plays proportionally to them each round, and multiplies each action's weight by exp(η · u<sub>t</sub>(a)) after observing round-t payoffs u<sub>t</sub>. External regret is the gap between the best fixed action in hindsight and total realized payoff.

**Problem.** Freund–Schapire's theorem shows multiplicative weights guarantees O(√(T log n)) external regret against any adversarial sequence; consequently, when two players run it in a zero-sum game, their time-averaged strategies converge to an ε-minimax equilibrium (and to coarse correlated equilibria in general games).

**How the definition helps.** Tracking the partition function Φ<sub>t</sub> = ∑<sub>a</sub> w<sub>t</sub>(a) gives a two-line sandwich: Φ<sub>T</sub> is at least any single action's final weight while each step bounds Φ<sub>t+1</sub>/Φ<sub>t</sub> via exp(η x) ≤ 1 + η x + η² x², yielding vanishing average regret immediately; averaging the no-regret inequalities across rounds yields the minimax and coarse correlated equilibrium inequalities directly (our own).

**Wikipedia:** [Multiplicative weight update method](https://en.wikipedia.org/wiki/Multiplicative_weight_update_method). It says: “The method assigns initial weights to the experts (usually identical initial weights), and updates these weights multiplicatively and iteratively according to the feedback of how well an expert performed: reducing it in case of poor performance, and increasing it otherwise.”

**Sources:**

- Yoav Freund, Robert E. Schapire, Adaptive game playing using multiplicative weights, Games and Economic Behavior 29 (1999)
- Sanjeev Arora, Elad Hazan, Satyen Kale, The multiplicative weights update method, Theory of Computing 8 (2012)

### Common knowledge as the partition meet makes agreement immediate

**Remember:** Defining common knowledge via the finest common coarsening forces equal posteriors on the meet cell.

*Makes the theorem clean to state or prove.* Rank \#4068. MSC 91A27 (Games with incomplete information, Bayesian games), 03B42. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Each agent learns only which cell of their own partition of a finite state space contains the true state. An event is common knowledge at a state if it contains that state's cell in the meet, the finest partition coarser than every agent's partition.

**Problem.** Suppose agents share a prior giving every state positive probability. If their posterior probabilities of an event are common knowledge, their posteriors agree.

**How the definition helps.** The meet cell holding the true state is a union of each agent's own cells. If an agent's posterior is common knowledge, it is the same number on each of those cells, so it equals the probability conditional on the whole meet cell. That number does not depend on the agent, so the posteriors agree.

**Wikipedia:** [Aumann's agreement theorem](https://en.wikipedia.org/wiki/Aumann%27s_agreement_theorem). It says: “The theorem was proved by Robert Aumann in his 1976 paper "Agreeing to Disagree", which also introduced the formal, set-theoretic definition of common knowledge.”

**Sources:**

- [R. J. Aumann, Agreeing to Disagree, Annals of Statistics 4 (1976), 1236–1239](https://doi.org/10.1214/aos/1176343654)

### Quasiconcave–quasiconvex payoffs extend minimax to infinite spaces

**Remember:** Relaxing bilinearity to upper/lower semicontinuous quasiconcavity–quasiconvexity preserves minimax on compact convex sets.

*Makes the theorem clean to state or prove.* Rank \#4096. MSC 91A05 (2-person games), 90C47. arXiv math.OC, cs.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A real function f(x, y) on convex sets X × Y is quasiconcave in x if every upper level set {x : f(x, y) ≥ c} is convex, and quasiconvex in y if every lower level set {y : f(x, y) ≤ c} is convex. Sion's condition pairs this level-set convexity with compactness of one domain and semicontinuity.

**Problem.** Sion's minimax theorem states that if X is compact and convex, Y is convex, and f(x, y) is upper semicontinuous and quasiconcave in x and lower semicontinuous and quasiconvex in y, then max<sub>x ∈ X</sub> inf<sub>y ∈ Y</sub> f(x, y) = inf<sub>y ∈ Y</sub> max<sub>x ∈ X</sub> f(x, y).

**How the definition helps.** Replacing bilinearity with convex level sets keeps the finite intersection property for compact upper level sets intact, allowing KKM or Helly-type separation to produce a common minimax point (our own). The hard work shifts to verifying topological compactness and semicontinuity on infinite-dimensional strategy spaces (our own).

**Wikipedia:** [Minimax theorem](https://en.wikipedia.org/wiki/Minimax_theorem). It says: “Sion's minimax theorem, proved by Maurice Sion at 1958, is a further generalization, relaxing convexity to quasiconvexity.”

**Sources:**

- Maurice Sion, On general minimax theorems, Pacific Journal of Mathematics 8 (1958)

### Bayes-plausible posterior splits turn persuasion into concavifying indirect utility

**Remember:** Identifying signals with posterior splits averaging to the prior gives the concave envelope at the prior.

*Makes the theorem clean to state or prove.* Rank \#4128. MSC 91A28 (Signaling and communication in game theory), 91A27. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Bayesian persuasion (Kamenica–Gentzkow), a sender commits to a signal experiment mapping an unknown state to messages. A distribution τ over posterior beliefs is Bayes-plausible if its expectation equals the common prior μ<sub>0</sub>.

**Problem.** The Kamenica–Gentzkow concavification theorem proves that the sender's maximum achievable expected payoff equals the concave closure (least concave majorant) of the sender's indirect utility v(μ) evaluated at the prior μ<sub>0</sub>.

**How the definition helps.** By Bayes' rule, every signaling experiment induces a Bayes-plausible posterior distribution and conversely every Bayes-plausible split is realizable by a signal; maximizing E\_τ\[v(μ)\] over distributions with mean μ<sub>0</sub> is then literally the geometric definition of the concave hull of v at μ<sub>0</sub> (our own). Computing optimal splits in high-dimensional state spaces shifts the work to linear programming and Carathéodory bounds (our own).

**Wikipedia:** [Bayesian persuasion](https://en.wikipedia.org/wiki/Bayesian_persuasion). It says: “There is an unknown state of the world, and the sender must commit to a decision of what information to disclose to the receiver. Upon seeing said information, the receiver will revise their belief about the state of the world using Bayes' rule and select an action.”

**Sources:**

- Emir Kamenica, Matthew Gentzkow, Bayesian persuasion, American Economic Review 101 (2011)

### Lexicographic excess minimization selects a unique point inside every nonempty core

**Remember:** Lexicographically minimizing sorted coalition excesses picks a unique imputation inside every nonempty core.

*Makes the theorem clean to state or prove.* Rank \#4162. MSC 91A12 (Cooperative games). arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a cooperative TU game (N, v) and an imputation x, the excess of coalition S is e(S, x) = v(S) − x(S) (or its negation x(S) − v(S), measuring satisfaction). The nucleolus (Schmeidler 1969) is the imputation that lexicographically minimizes the nonincreasing vector of coalition dissatisfactions (equivalently, maximizes the smallest satisfaction).

**Problem.** Whenever the imputation set of a finite cooperative game is nonempty, the nucleolus exists, is unique, lies inside the core whenever the core is nonempty, and depends continuously on the game.

**How the definition helps.** The core consists exactly of imputations whose worst dissatisfaction is ≤ 0; minimizing the worst dissatisfaction first forces the nucleolus into the core automatically whenever any core point exists, while convexity of the imputation set and strict tie-breaking across all coalition hyperplanes force uniqueness (our own). Computing the nucleolus shifts the load to sequences of linear programs (our own).

**Wikipedia:** [Nucleolus (game theory)](https://en.wikipedia.org/wiki/Nucleolus_%28game_theory%29). It says: “In cooperative game theory, the nucleolus of a cooperative game is the solution (i.e., allocation of payments to players) that maximizes the smallest excess of a coalition (where the excess is the difference between the payment given to the coalition and the value the coalition could get by deviating).”

**Sources:**

- David Schmeidler, The nucleolus of a characteristic function game, SIAM Journal on Applied Mathematics 17 (1969)

### A nonatomic player continuum yields pure Nash equilibria via Lyapunov's theorem

**Remember:** Modeling negligible players by an atomless measure space convexifies aggregate action integrals, giving pure equilibria.

*Makes the theorem clean to state or prove.* Rank \#4836. MSC 91A07 (Games with infinitely many players), 91A10. arXiv econ.TH, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A nonatomic game models a continuum of players as a finite atomless measure space (T, Σ, μ) where each player chooses from a finite action set and payoffs depend on one's own action and the aggregate distribution of players' actions.

**Problem.** Schmeidler's theorem proves that every nonatomic game with finite action sets and continuous payoff dependence on the aggregate action profile admits a pure-strategy Nash equilibrium, without requiring randomization.

**How the definition helps.** Because the player measure μ is atomless, Lyapunov's convexity theorem guarantees that the integral of the mixed best-response correspondence over T equals the integral of its pure extreme points, turning any mixed equilibrium into a pure measurable selection with the exact same aggregate distribution (our own). The hard work sits in Lyapunov's convexity theorem and measurable selection (our own).

**Wikipedia:** [Non-atomic game](https://en.wikipedia.org/wiki/Non-atomic_game). It says: “NAG-s were introduced by David Schmeidler; he extended the theorem on existence of a Nash equilibrium, which John Nash originally proved for finite games, to NAG-s.”

**Sources:**

- David Schmeidler, Equilibrium points of nonatomic games, Journal of Statistical Physics 7 (1973)

### Risk non-domination makes every admissible decision rule a limit of Bayes rules

**Remember:** Admissible risk points lie on the lower boundary of the convex risk set, so supporting hyperplanes supply Bayes priors.

*Makes the theorem clean to state or prove.* Rank \#4878. MSC 91A35 (Decision theory for games), 62C15. arXiv math.ST, econ.TH. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A decision rule δ is admissible if no other decision rule δ′ achieves at least as small risk R(θ, δ′) ≤ R(θ, δ) for every state θ with strict inequality for at least one θ. A class of rules is complete if every rule outside it is dominated by one inside it.

**Problem.** Wald's complete class theorem proves that in finite or compact statistical decision games, the class of Bayes rules (or limits of Bayes rules) is complete, so every admissible rule minimizes expected risk against some prior (or limit of priors).

**How the definition helps.** Because randomized rules make the set of achievable risk vectors convex, an admissible rule's risk vector cannot intersect the strictly better negative orthant; separating those two convex sets by a hyperplane immediately produces a nonnegative prior vector π for which the rule minimizes ∑ π\_θ R(θ, δ) (our own). Handling infinite state spaces shifts the work to weak compactness and generalized Bayes limits (our own).

**Wikipedia:** [Complete class theorem](https://en.wikipedia.org/wiki/Complete_class_theorem). It says: “They establish that all admissible decision rules are equivalent to the Bayesian decision rule for some utility function and some prior distribution (or for the limit of a sequence of prior distributions).”

**Sources:**

- Abraham Wald, Statistical Decision Functions (1950)
- Thomas S. Ferguson, Mathematical Statistics: A Decision Theoretic Approach (1967)

### Payoff-relevant state strategies reduce dynamic equilibria to coupled Bellman systems

**Remember:** Quotienting out payoff-irrelevant history selects time-consistent equilibria governed by state-indexed Bellman equations.

*Makes the theorem clean to state or prove.* Rank \#4919. MSC 91A25 (Dynamic games), 91A15. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In a dynamic stochastic game with state space S, a strategy is Markovian if actions depend only on the current payoff-relevant state (the coarsest summary of history that affects current payoffs and transitions). A Markov perfect equilibrium (Maskin–Tirole) is a subgame-perfect equilibrium in Markovian strategies.

**Problem.** Restricting to Markov perfect equilibria eliminates history-dependent Folk-theorem multiplicity and characterizes dynamic equilibria via coupled state-space Bellman equations, guaranteeing existence in finite discounted games.

**How the definition helps.** Quotienting histories to the minimal payoff-relevant state preserves best responses: if all opponents play Markov strategies, a player faces a standard Markov decision process whose optimal policy is also Markov, so fixed points of the state-space Bellman operator are automatically subgame perfect (our own). Non-uniqueness and non-existence in undiscounted or infinite-state models carry the remaining difficulty (our own).

**Wikipedia:** [Markov perfect equilibrium](https://en.wikipedia.org/wiki/Markov_perfect_equilibrium). It says: “It is a refinement of the concept of subgame perfect equilibrium to extensive form games for which a pay-off relevant state space can be identified.”

**Sources:**

- Eric Maskin, Jean Tirole, Markov perfect equilibrium: I. Observable actions, Journal of Economic Theory 100 (2001)

### Parity of the highest recurring priority guarantees memoryless winning strategies

**Remember:** Scoring infinite plays by the parity of the highest recurring priority lets induction build positional strategies.

*Makes the theorem clean to state or prove.* Rank \#4953. MSC 91A43 (Games involving graphs), 03D05. arXiv cs.LO, cs.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A parity game is a two-player infinite turn-based game on a directed graph whose vertices carry finitely many integer priorities; Player 0 wins an infinite play if the largest priority occurring infinitely often is even, and Player 1 wins if it is odd.

**Problem.** The Emerson–Jutla / Mostowski theorem proves that every parity game is positionally (memorylessly) determined: the vertices partition into two winning regions on which each player wins using a strategy depending only on the current vertex.

**How the definition helps.** Because the winning condition is prefix-independent and depends solely on the maximum recurring priority, removing the attractor of the maximum-priority vertices yields a smaller subgame with one fewer priority, so induction glues positional strategies without tracking history (our own). Determining whether parity games are solvable in polynomial time remains a celebrated open problem in NP ∩ coNP (our own).

**Wikipedia:** [Parity game](https://en.wikipedia.org/wiki/Parity_game). It says: “Typically, player 0 wins an infinite play if the largest priority that occurs infinitely often in the play is even. Player 1 wins otherwise. ... Moreover, parity games are history-free determined”

**Sources:**

- E. Allen Emerson, Charanjit S. Jutla, Tree automata, mu-calculus and determinacy, FOCS (1991)

### Ordinal potential games always possess pure Nash equilibria

**Remember:** A single scalar function rising on every unilateral improvement rules out cycles and stops at equilibrium.

*True by definition.* Rank \#5553. MSC 91A14 (Potential and congestion games), 91A10. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A finite game has a generalized ordinal potential if some real function on pure profiles strictly increases whenever a unilateral move increases the mover's payoff.

**Problem.** Every finite game with a generalized ordinal potential has a pure-strategy Nash equilibrium. Improvement dynamics, in which one player at a time makes a move that raises their own payoff, always stop at one.

**How the definition helps.** Each improving move strictly raises the potential, so an improvement path cannot cycle. In a finite game the path must stop, and where it stops no player can improve. The path can still be exponentially long (our own summary).

**Wikipedia:** [Potential game](https://en.wikipedia.org/wiki/Potential_game). It says: “We have just proved that every finite generalized-ordinal-potential game has the FIP.”

**Sources:**

- [Monderer, D.; Shapley, L. S. (1996). Potential games. Games and Economic Behavior 14(1), 124–143.](https://doi.org/10.1006/game.1996.0044)
- [Rosenthal, R. W. (1973). A class of games possessing pure-strategy Nash equilibria. International Journal of Game Theory 2, 65–67.](https://doi.org/10.1007/BF01737559)
- [Fabrikant, A.; Papadimitriou, C.; Talwar, K. (2004). The complexity of pure Nash equilibria. Proceedings of the 36th ACM Symposium on Theory of Computing, 604–612.](https://doi.org/10.1145/1007352.1007445)

### Almost-completely-labeled pivoting proves bimatrix games have oddly many equilibria

**Remember:** Dropping one label on best-response polytopes pairs the artificial origin with equilibria, proving existence and oddness.

*Makes the theorem clean to state or prove.* Rank \#5596. MSC 91A05 (2-person games), 91A68. arXiv cs.GT, math.CO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a nondegenerate m × n bimatrix game, the best-response polytopes P<sub>1</sub> ⊂ ℝ<sup>m</sup> and P<sub>2</sub> ⊂ ℝ<sup>n</sup> label each vertex by its zero probabilities and binding best-response inequalities from {1, …, m + n}. A vertex pair (v, w) is completely labeled if its labels cover all of {1, …, m + n}, and almost completely labeled if exactly one label g is missing.

**Problem.** Every nondegenerate two-player finite bimatrix game has an odd, hence nonzero, number of Nash equilibria, and the Lemke–Howson pivoting path finds one constructively.

**How the definition helps.** Every almost-completely-labeled vertex pair has degree 2 along the missing-label graph, while completely labeled pairs (the artificial origin and all Nash equilibria) have degree 1. Because every finite graph has an even number of odd-degree vertices, pairing away the origin leaves an odd number of Nash equilibria (our own). Nondegeneracy carries the load of ensuring unique pivots and no cycling (our own).

**Wikipedia:** [Lemke–Howson algorithm](https://en.wikipedia.org/wiki/Lemke%E2%80%93Howson_algorithm). It says: “Consider pairs of vertices (v,w), v ∈ P1, w ∈ P2. The pairs of vertices (v,w) is said to be completely labeled if the sets associated with v and w contain all labels {1, ..., m + n}.”

**Sources:**

- C. E. Lemke, J. T. Howson, Equilibrium points of bimatrix games, SIAM Journal 12 (1964)

### Tiny independent payoff shocks purify mixed equilibria into pure Bayesian play

**Remember:** Lifting a finite game to continuous independent payoff perturbations turns mixed weights into strict pure threshold choices.

*Makes the theorem clean to state or prove.* Rank \#5634. MSC 91A27 (Games with incomplete information, Bayesian games), 91A10. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Harsanyi perturbation of a finite normal-form game adds ε times a continuously distributed, independent private payoff shock to each player's pure payoffs, turning it into a Bayesian game where players choose pure actions as functions of their realized shock.

**Problem.** Harsanyi's purification theorem proves that almost every finite game's mixed-strategy Nash equilibria are limits as ε → 0 of essentially unique pure-strategy Bayesian Nash equilibria of perturbed games.

**How the definition helps.** Because the private shock has a continuous density, ties between actions occur with probability zero, so every type has a strict unique best reply while the induced choice probabilities over actions match the original mixed weights smoothly (our own). Applying the implicit function theorem at regular (nondegenerate) equilibria carries the analytic proof (our own).

**Wikipedia:** [Purification theorem](https://en.wikipedia.org/wiki/Purification_theorem). It says: “The purification theorem shows how such mixed strategy equilibria can emerge even if each player plays a pure strategy, so long as players have incomplete information about the payoffs of their opponents.”

**Sources:**

- John C. Harsanyi, Games with randomly disturbed payoffs: a new rationale for mixed-strategy equilibrium points, IJGT 2 (1973)

### Perfect recall makes mixed and behavior strategies equivalent

**Remember:** Remembering past choices lets a global mixed plan factor into local conditional action probabilities.

*Rules out counterexamples.* Rank \#6312. MSC 91A18 (Games in extensive form), 91A10. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An information set is a set of decision nodes that its player cannot tell apart. A player has perfect recall if any two nodes in one information set have the same sequence of that player's earlier information sets and actions. A mixed strategy randomizes over complete plans, and a behavior strategy randomizes independently at each information set.

**Problem.** Kuhn's theorem (1953): in a finite game with perfect recall, every mixed strategy has a behavior strategy with the same outcome probabilities, and conversely. So one can work with the much smaller behavior strategies.

**How the definition helps.** Perfect recall tells each information set which earlier choices of the player led there, so a mixed plan's next action can be replaced by its conditional distribution given those choices (our own). At histories of zero weight any distribution works, and conversely, sampling all local choices independently gives a mixed plan with the same outcome probabilities (our own). The absent-minded driver, who revisits one information set, shows that the condition is needed (our own).

**Wikipedia:** [Kuhn's theorem](https://en.wikipedia.org/wiki/Kuhn%27s_theorem). It says: “in any finite extensive-form game where players have perfect recall (the ability to remember all of their previous moves and information), every mixed strategy has an equivalent behavior strategy that yields the same outcome probabilities, and vice versa.”

**Sources:**

- [H. W. Kuhn, Extensive Games and the Problem of Information, in Contributions to the Theory of Games II, Annals of Mathematics Studies 28 (1953), 193–216](https://doi.org/10.1515/9781400881970-012)
- [M. Piccione and A. Rubinstein, On the Interpretation of Decision Problems with Imperfect Recall, Games and Economic Behavior 20 (1997), 3–24](https://doi.org/10.1006/game.1997.0536)

### Minimax payoffs let patient repeated play sustain any rational outcome

**Remember:** Any feasible payoff above every player's minimax level is sustained by patient punishment threats.

*Makes the theorem clean to state or prove.* Rank \#6345. MSC 91A20 (Multistage and repeated games), 91A10. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In a repeated stage game, a player's minimax payoff is the lowest payoff opponents can hold that player to when the player best-responds. A payoff vector is feasible if it is a convex combination of stage payoffs, and strictly individually rational if it beats every player's minimax payoff.

**Problem.** Under the Folk Theorem, every feasible payoff vector strictly above each player's minimax payoff can be sustained as an equilibrium average payoff of the infinitely repeated game when players are sufficiently patient (discount factor δ close to 1).

**How the definition helps.** Defining the exact individually rational boundary via minimax payoffs identifies the worst credible punishment (our own). Any one-period cheating gain is finite, whereas losing the surplus above the minimax level over future periods grows unboundedly as δ → 1, deterring all deviations (our own).

**Wikipedia:** [Folk theorem (game theory)](https://en.wikipedia.org/wiki/Folk_theorem_%28game_theory%29). It says: “The Folk Theorem suggests that if the players are patient enough and far-sighted (i.e. if the discount factor δ→1), then repeated interaction can result in virtually any average payoff in an SPE equilibrium. "Virtually any" is here technically defined as "feasible" and "individually rational".”

**Sources:**

- J. W. Friedman, A non-cooperative equilibrium for supergames, Review of Economic Studies 38 (1971), 1–12
- D. Fudenberg and E. Maskin, The folk theorem in repeated games with discounting or with incomplete information, Econometrica 54 (1986), 533–554

### Polynomial local search captures the exact complexity of congestion equilibria

**Remember:** Poly-time potential evaluation and local improving moves make congestion pure Nash equilibrium PLS-complete.

*Makes the theorem clean to state or prove.* Rank \#6381. MSC 91A68 (Algorithmic game theory and complexity), 91A14. arXiv cs.GT, cs.CC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** PLS (Polynomial Local Search, Johnson–Papadimitriou–Yannakakis 1988) is the class of total search problems defined by a polynomial-time computable objective (potential) function and neighborhood function, asking for any local optimum with no improving neighbor.

**Problem.** The Fabrikant–Papadimitriou–Talwar theorem proves that finding a pure-strategy Nash equilibrium in a general congestion game (or exact potential game) is PLS-complete, showing that best-response paths can require exponentially many steps.

**How the definition helps.** Rosenthal's potential function and unilateral player deviations directly place pure Nash equilibrium search for congestion games into PLS by definition (our own). Proving PLS-hardness reduces weighted Max-Cut local optimality into network congestion games with carefully scaled resource delays (our own).

**Wikipedia:** [PLS (complexity)](https://en.wikipedia.org/wiki/PLS_%28complexity%29). It says: “The main characteristics of problems that lie in PLS are that the cost of a solution can be calculated in polynomial time and the neighborhood of a solution can be searched in polynomial time.”

**Sources:**

- David S. Johnson, Christos H. Papadimitriou, Mihalis Yannakakis, How easy is local search?, JCSS 37 (1988)
- Alex Fabrikant, Christos Papadimitriou, Kunal Talwar, The complexity of pure Nash equilibria, STOC (2004)

### Nonlocal no-communication games turn Bell violations into exact quantum win gaps

**Remember:** Cooperative no-communication games turn Bell inequalities into sharp classical-vs-quantum win-rate gaps.

*Makes the theorem clean to state or prove.* Rank \#6414. MSC 91A81 (Quantum games), 81P40. arXiv quant-ph, cs.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A nonlocal game is a cooperative game where a referee sends correlated questions to non-communicating players and accepts or rejects based on their answers. A game exhibits quantum pseudo-telepathy if players sharing an entangled quantum state win with probability 1 while any classical (local hidden variable) strategy has winning probability strictly below 1.

**Problem.** In the Mermin–Peres magic square game, entangled players win with probability 1 whereas every classical strategy wins at most 8/9; in the CHSH game, quantum strategies achieve cos²(π/8) ≈ 0.854 versus the classical ceiling 3/4.

**How the definition helps.** By convexity of classical shared randomness, every classical strategy is a mixture of deterministic assignments, whose maximal win rate is a finite combinatorial check (8/9 in the parity-constrained 3×3 square); shared EPR pairs let players measure mutually commuting Pauli observables whose product signs satisfy all row and column parity constraints simultaneously (our own). Bounding general quantum values moves to semidefinite hierarchies and MIP\* = RE (our own).

**Wikipedia:** [Quantum pseudo-telepathy](https://en.wikipedia.org/wiki/Quantum_pseudo-telepathy). It says: “A nonlocal game is said to display quantum pseudo-telepathy if players who can use entanglement can win it with certainty while players without it can not.”

**Sources:**

- Gilles Brassard, Anne Broadbent, Alain Tapp, Quantum pseudo-telepathy, Foundations of Physics 35 (2005)
- Richard Cleve, Peter Høyer, Benjamin Toner, John Watrous, Consequences and limits of nonlocal strategies, CCC (2004)

### Shrinking nested open sets characterizes Baire spaces and meager sets via games

**Remember:** Alternately shrinking open sets makes Player II win iff the target is meager and Player I win iff Baire fails.

*Makes the theorem clean to state or prove.* Rank \#7149. MSC 91A44 (Games involving topology, set theory, or logic), 54E52. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In the Banach–Mazur game on a topological space X with target set A ⊂ X, Players I and II alternately choose nested nonempty open sets U<sub>0</sub> ⊃ V<sub>0</sub> ⊃ U<sub>1</sub> ⊃ V<sub>1</sub> ⊃ …; Player I wins if A ∩ ⋂<sub>n</sub> U<sub>n</sub> ≠ ∅, and Player II wins otherwise.

**Problem.** The Banach–Mazur–Oxtoby theorem proves that Player II has a winning strategy in the Banach–Mazur game for A if and only if A is meager (first category), and X is a Baire space if and only if Player I has no winning strategy when A = X.

**How the definition helps.** If A is covered by countably many nowhere dense sets F<sub>n</sub>, Player II wins trivially by choosing V<sub>n</sub> disjoint from F<sub>n</sub> at step n; conversely, a winning strategy for Player II encodes a countable family of dense open sets whose intersection misses A (our own). Constructing the maximal disjoint family of strategy plays carries the converse proof (our own).

**Wikipedia:** [Banach–Mazur game](https://en.wikipedia.org/wiki/Banach%E2%80%93Mazur_game). It says: “In general topology, set theory and game theory, a Banach–Mazur game is a topological game played by two players, trying to pin down elements in a set (space). The concept of a Banach–Mazur game is closely related to the concept of Baire spaces.”

**Sources:**

- John C. Oxtoby, The Banach–Mazur game and Banach category theorem, Contributions to the Theory of Games III (1957)

### Long-run average edge weight yields positional optimal strategies on finite graphs

**Remember:** Average graph payoffs reduce to simple-cycle means, yielding positional strategies matching finite cycle values.

*Makes the theorem clean to state or prove.* Rank \#7186. MSC 91A43 (Games involving graphs), 91A15. arXiv cs.GT, math.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A mean payoff game is a two-player zero-sum turn-based game on a finite edge-weighted directed graph where the Maximizer aims to maximize liminf (1/n) ∑<sub>k=1</sub><sup>n</sup> w(e<sub>k</sub>) over infinite paths and the Minimizer aims to minimize limsup.

**Problem.** The Ehrenfeucht–Mycielski theorem proves that every finite mean payoff game has a value achieved by positional (memoryless) optimal strategies for both players, and this value equals the value of the finite game that stops at the first repeated vertex and pays that cycle's mean weight.

**How the definition helps.** Any play decomposes into simple cycles plus at most \|V\| transient edges whose weight vanishes in the long-run average; if a player could force every cycle in the finite stopping game to have mean ≥ v, repeating that memoryless cycle-response guarantees long-run average ≥ v (our own). Computing the exact threshold sits in NP ∩ coNP (our own).

**Wikipedia:** [Mean payoff game](https://en.wikipedia.org/wiki/Mean_payoff_game). It says: “In game theory, a mean payoff game is a zero-sum game played on the vertices of a weighted directed graph. ... The objective for the Maximizer is to maximize their long term average payoff, and the Minimizer has the opposite objective.”

**Sources:**

- Andrzej Ehrenfeucht, Jan Mycielski, Positional strategies for mean payoff games, IJGT 8 (1979)

### Noisy private state signals break common knowledge to select a unique threshold

**Remember:** Adding small idiosyncratic state noise spreads dominance from extreme regions to a unique threshold equilibrium.

*Rules out counterexamples.* Rank \#7222. MSC 91A27 (Games with incomplete information, Bayesian games), 91A10. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A global game embeds a coordination game into a continuum of payoff states θ ∈ ℝ with extreme dominance regions where one action is strictly dominant, and gives each player a noisy private signal x<sub>i</sub> = θ + σ ε<sub>i</sub>.

**Problem.** The Carlsson–van Damme theorem proves that in 2×2 global games with strategic complementarities, as signal noise σ → 0, iterated elimination of strictly dominated strategies uniquely selects the risk-dominant equilibrium everywhere except at one threshold state.

**How the definition helps.** Small idiosyncratic noise destroys common knowledge of the state so a player at a threshold signal believes their opponent's signal is equally likely to be higher or lower (Laplacian belief), propagating dominance step by step from the extreme regions until both thresholds meet at the risk-dominant cutoff (our own). Extending contagion beyond two actions or non-monotone noise is where multiplicity can return (our own).

**Wikipedia:** [Global game](https://en.wikipedia.org/wiki/Global_game). It says: “In economics and game theory, global games are games of incomplete information where players receive possibly-correlated signals of the underlying state of the world. Global games were originally defined by Carlsson and van Damme (1993).”

**Sources:**

- Hans Carlsson, Eric van Damme, Global games and equilibrium selection, Econometrica 61 (1993)
- Stephen Morris, Hyun Song Shin, Global games: theory and applications (2003)

### Harsanyi dividends give a direct check of the Shapley axioms

**Remember:** Splitting each coalition's Möbius dividend equally among its members makes all four Shapley axioms immediate.

*True by definition. Confidence: medium.* Rank \#7258. MSC 91A12 (Cooperative games). arXiv cs.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a finite cooperative game with worth v(S) for each coalition S and v(∅) = 0, Harsanyi dividends are defined by induction on coalition size. The dividend of S is v(S) minus the sum of the dividends of the proper subsets of S. A player's Shapley value is the sum, over coalitions containing that player, of the dividend divided by the coalition's size.

**Problem.** The Shapley value distributes the full worth, adds across games, treats interchangeable players equally, and pays nothing to players who never add worth.

**How the definition helps.** The dividends of all coalitions sum to the worth of all players together. Dividends add across games, and relabeling players relabels dividends, so three axioms hold at once. By induction on coalition size, every dividend of a coalition containing a player who never adds worth is zero, so that player gets nothing (our own).

**Wikipedia:** [Shapley value](https://en.wikipedia.org/wiki/Shapley_value). It says: “In other words, the synergy of each coalition is divided equally between all members.”

**Sources:** none listed.

### Dropping equilibrium-dominated off-path types prunes pooling signaling equilibria

**Remember:** Putting zero off-path belief on types that could never gain from a message leaves only the least-cost separating equilibrium.

*Rules out counterexamples.* Rank \#7291. MSC 91A28 (Signaling and communication in game theory), 91A11. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** In a signaling game, an off-equilibrium message m is equilibrium-dominated for sender type θ if θ's equilibrium payoff strictly exceeds the best payoff θ could ever get from m under any receiver best response. The Cho–Kreps intuitive criterion requires receiver beliefs after m to place zero probability on equilibrium-dominated types.

**Problem.** In standard two-type Spence job-market signaling games with single-crossing costs, the intuitive criterion eliminates every pooling equilibrium and uniquely selects the Riley (least-cost) separating outcome.

**How the definition helps.** For any pooling or overly costly separating equilibrium, a slightly higher education signal is strictly dominated for low-ability types even under full belief that the sender is high-ability, yet strictly profitable for high-ability types once recognized—forcing the receiver to identify them and breaking the pooling equilibrium in one step (our own). With three or more types, stronger divinity refinements are needed (our own).

**Wikipedia:** [Intuitive criterion](https://en.wikipedia.org/wiki/Intuitive_criterion). It says: “It aims to reduce possible outcome scenarios by restricting the possible sender types to types who could obtain higher utility levels by deviating to off-the-equilibrium messages, and to types for which the off-the-equilibrium message is not equilibrium dominated.”

**Sources:**

- In-Koo Cho, David M. Kreps, Signaling games and stable equilibria, Quarterly Journal of Economics 102 (1987)

### Smooth payoff-monotone choice maps turn Nash equilibria into a smooth behavioral path

**Remember:** Replacing argmax with logit probabilities traces a smooth equilibrium manifold from uniform play to a Nash limit.

*Makes the theorem clean to state or prove.* Rank \#7328. MSC 91A90 (Experimental studies), 91A10. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In a logit quantal response equilibrium (QRE, McKelvey–Palfrey) with precision parameter λ ≥ 0, each player chooses action a with probability proportional to exp(λ · E\[u<sub>i</sub>(a, σ<sub>−i</sub>)\]), where expectations use the equilibrium choice probabilities of others.

**Problem.** The McKelvey–Palfrey theorem proves that for generic finite games, the set of logit QREs forms a smooth 1-manifold whose unique principal branch starts at uniform random play (λ = 0) and converges as λ → ∞ to a unique Nash equilibrium, while matching systematic experimental deviations at finite λ.

**How the definition helps.** Replacing the discontinuous argmax correspondence with the smooth logit map turns the equilibrium equations into a smooth zero-locus problem on Δ × \[0, ∞); by Sard's theorem and Brouwer's fixed-point theorem, a unique smooth path traces from the centroid at λ = 0 to the boundary as λ → ∞ (our own). Estimating λ empirically without overfitting noise distributions carries the experimental work (our own).

**Wikipedia:** [Quantal response equilibrium](https://en.wikipedia.org/wiki/Quantal_response_equilibrium). It says: “In a quantal response equilibrium, players are assumed to make errors in choosing which pure strategy to play. The probability of any particular strategy being chosen is positively related to the payoff from that strategy.”

**Sources:**

- Richard D. McKelvey, Thomas R. Palfrey, Quantal response equilibria for normal form games, Games and Economic Behavior 10 (1995)

### Supermodular payoffs make best replies monotone so Tarski yields equilibria

**Remember:** Increasing differences on compact lattices make best responses order-preserving, so Tarski finds pure equilibria.

*Makes the theorem clean to state or prove.* Rank \#8122. MSC 91A10 (Noncooperative games), 91B02. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A function f on a lattice is supermodular if f(x ∨ y) + f(x ∧ y) ≥ f(x) + f(y), capturing strategic complementarity (increasing differences). A supermodular game equips each player with a compact lattice of strategies and payoffs that are supermodular in own strategy with increasing differences in opponents' strategies.

**Problem.** Every supermodular game has a pure-strategy Nash equilibrium, and its set of equilibria has a least and a greatest element, without needing convexity or mixed strategies.

**How the definition helps.** By Topkis's monotonicity theorem, increasing differences make the highest and lowest best-response maps order-preserving on the product lattice (our own). Tarski's fixed-point theorem then immediately yields smallest and largest pure Nash equilibria, plus monotone comparative statics (our own).

**Wikipedia:** [Monotone comparative statics](https://en.wikipedia.org/wiki/Monotone_comparative_statics), [Supermodular function](https://en.wikipedia.org/wiki/Supermodular_function). It says: “The function f is said to be a supermodular function if f(x∨x′)−f(x′)≥f(x)−f(x∧x′).”

**Sources:**

- P. Milgrom and J. Roberts, Rationalizability, learning, and equilibrium in games with strategic complementarities, Econometrica 58 (1990), 1255–1277
- D. M. Topkis, Equilibrium points in nonzero-sum n-person submodular games, SIAM Journal on Control and Optimization 17 (1979), 773–787

### Discounting makes Shapley's stochastic game operator a contraction

**Remember:** Putting the one-step minimax inside a discounted Bellman map creates a contraction with stationary equilibria.

*True by definition.* Rank \#8151. MSC 91A15 (Stochastic games, stochastic differential games), 91A05. arXiv econ.TH, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A discounted two-player zero-sum stochastic game moves between finitely many states according to transition probabilities set by both players' actions, with stage payoffs discounted by 0 &lt; β &lt; 1. The Shapley operator maps a continuation value vector v to the vector of matrix-game values val(r(s) + β E\[v(s′)\]).

**Problem.** Every finite discounted two-player zero-sum stochastic game has a unique value vector and optimal stationary strategies depending only on the current state.

**How the definition helps.** Because the minimax value of a matrix game is nonexpansive in the sup-norm, multiplying continuation values by β &lt; 1 makes Shapley's operator a β-contraction (our own). Banach's fixed-point theorem gives a unique value vector, and solving each state's auxiliary matrix game yields stationary optimal play (our own).

**Wikipedia:** [Stochastic game](https://en.wikipedia.org/wiki/Stochastic_game). It says: “The value v<sub>n</sub>(s<sub>1</sub>), respectively v\_λ(s<sub>1</sub>), of a two-person zero-sum stochastic game Γ<sub>n</sub>, respectively Γ\_λ, with finitely many states and actions exists”

**Sources:**

- L. S. Shapley, Stochastic games, Proceedings of the National Academy of Sciences 39 (1953), 1095–1100

### Costless non-binding messages force credible cheap talk into finite partitions

**Remember:** Zero message cost with fixed bias b &gt; 0 enforces a minimum step between induced actions, capping partitions.

*Makes the theorem clean to state or prove.* Rank \#8175. MSC 91A28 (Signaling and communication in game theory), 91A27. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Cheap talk is a signaling game in which messages are costless, non-binding, and unverifiable, so payoffs depend only on the true state θ and the receiver's action a, with misaligned ideal actions (e.g., a<sub>S</sub>(θ) = θ + b vs. a<sub>R</sub>(θ) = θ).

**Problem.** The Crawford–Sobel theorem proves that with strictly aligned monotonicity and nonzero bias b &gt; 0 on \[0, 1\], every equilibrium is payoff-equivalent to a finite interval partition of states, with an upper bound N(b) on informative messages that falls to 1 (babbling) as bias grows.

**How the definition helps.** Because messages cost nothing, any two distinct receiver actions a<sub>1</sub> &lt; a<sub>2</sub> induced in equilibrium must leave the boundary state indifferent between them; with bias b &gt; 0, this arbitrage condition forces a<sub>2</sub> − a<sub>1</sub> to grow by a positive constant proportional to b at each step, capping the total number of intervals that fit inside \[0, 1\] (our own).

**Wikipedia:** [Cheap talk](https://en.wikipedia.org/wiki/Cheap_talk). It says: “To give a formal definition, cheap talk is communication that is: costless to transmit and receive non-binding (i.e. does not limit strategic choices by either party) unverifiable (i.e. cannot be verified by a third party like a court)”

**Sources:**

- Vincent P. Crawford, Joel Sobel, Strategic information transmission, Econometrica 50 (1982)

### Integrating against capacities extends cooperative games to comonotonic vectors

**Remember:** Integrating capacity across level sets is comonotonically additive and equals the min core mean for convex games.

*Makes the theorem clean to state or prove.* Rank \#8200. MSC 91A86 (Game theory and fuzziness), 91A12. arXiv econ.TH, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A fuzzy measure (or capacity) v on finite N replaces additivity with monotonicity (S ⊂ T ⇒ v(S) ≤ v(T), v(∅) = 0). The Choquet integral of a payoff vector f ≥ 0 with respect to v integrates the decumulative tail capacities: ∫ f dv = ∫<sub>0</sub><sup>∞</sup> v({i : f<sub>i</sub> ≥ t}) dt.

**Problem.** Schmeidler's theorem proves that the Choquet integral is positively homogeneous and comonotonically additive (additive on identically ordered vectors), extends a cooperative game to fuzzy coalitions \[0, 1\]<sup>N</sup>, and equals min<sub>p ∈ Core(v)</sub> E<sub>p</sub>\[f\] whenever v is convex (2-monotone).

**How the definition helps.** Integrating by level sets depends only on the ordering of coordinates of f, so two comonotonic vectors share the same nested chain of upper level sets and their integrals add term-by-term; for convex v, the marginal weights along that chain lie in the core and minimize E<sub>p</sub>\[f\] over the core polytope (our own). Non-convex capacities lose concavity and can have empty cores (our own).

**Wikipedia:** [Choquet integral](https://en.wikipedia.org/wiki/Choquet_integral). It says: “In imprecise probability theory, the Choquet integral is also used to calculate the lower expectation induced by a 2-monotone lower probability, or the upper expectation induced by a 2-alternating upper probability.”

**Sources:**

- Gustave Choquet, Theory of capacities, Annales de l'Institut Fourier 5 (1954)
- David Schmeidler, Integral representation without additivity, Proc. Amer. Math. Soc. 97 (1986)

### Weighting costlier mistakes ε-times less refines perfection into sequentiality

**Remember:** Requiring worse actions to be played at most ε times as often as better ones guarantees existence and induces sequentiality.

*Rules out counterexamples.* Rank \#9316. MSC 91A11 (Equilibrium refinements), 91A10. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A completely mixed strategy profile σ is ε-proper if whenever action a yields strictly lower expected payoff than action b for player i, then σ<sub>i</sub>(a) ≤ ε · σ<sub>i</sub>(b). A proper equilibrium (Myerson) is a limit of ε-proper profiles as ε → 0.

**Problem.** Every finite normal-form game has a proper equilibrium, every proper equilibrium is trembling-hand perfect, and every proper equilibrium of the normal form induces a sequential equilibrium in any extensive form with that normal form.

**How the definition helps.** Ordering mistake probabilities hierarchically by powers of ε forces beliefs at off-path information sets to concentrate on the least costly deviations, ruling out the counterexamples where trembling-hand perfection fails sequential rationality in extensive form (our own). Existence follows from Kakutani's fixed-point theorem on ε-proper simplices, while the extensive-form implication is Kohlberg–Mertens's theorem (our own).

**Wikipedia:** [Proper equilibrium](https://en.wikipedia.org/wiki/Proper_equilibrium). It says: “Proper equilibrium further refines Reinhard Selten's notion of a trembling hand perfect equilibrium by assuming that more costly trembles are made with significantly smaller probability than less costly ones.”

**Sources:**

- Roger B. Myerson, Refinements of the Nash equilibrium concept, International Journal of Game Theory 7 (1978)

### Potential minimization bounds the price of stability in cost-sharing games by H<sub>n</sub>

**Remember:** Evaluating the best equilibrium via Rosenthal's potential bounds cost-sharing inefficiency by H<sub>n</sub> directly.

*Makes the theorem clean to state or prove.* Rank \#9353. MSC 91A68 (Algorithmic game theory and complexity), 91A14. arXiv cs.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The price of stability (PoS) of a game is the ratio between the social cost of its best Nash equilibrium and the globally optimal social cost (contrasting with the worst-equilibrium price of anarchy).

**Problem.** The Anshelevich et al. theorem proves that in Shapley network design games where n players split each used edge's fixed cost equally, the price of stability is at most the n-th harmonic number H<sub>n</sub> = 1 + 1/2 + … + 1/n (whereas the price of anarchy can be n).

**How the definition helps.** Starting from the social optimum s\* and following best responses strictly decreases Rosenthal's potential Φ(s) = ∑<sub>e</sub> c<sub>e</sub> H<sub>n<sub>e</sub>(s)</sub> to a pure Nash equilibrium ŝ; since Cost(ŝ) ≤ Φ(ŝ) ≤ Φ(s\*) ≤ H<sub>n</sub> · Cost(s\*), the H<sub>n</sub> bound drops out in one chain of inequalities (our own). Bounding PoS tightly on undirected graphs remains much subtler (our own).

**Wikipedia:** [Price of stability](https://en.wikipedia.org/wiki/Price_of_stability). It says: “In game theory, the price of stability (PoS) of a game is the ratio between the best objective function value of one of its equilibria and that of an optimal outcome.”

**Sources:**

- Elliot Anshelevich et al., The price of stability for network design with fair cost allocation, SIAM J. Comput. 38 (2008)

### Component-restricted worth uniquely extends the Shapley value to network games

**Remember:** Restricting worth to graph components lets fairness and component efficiency force the Myerson–Shapley value.

*Makes the theorem clean to state or prove.* Rank \#9388. MSC 91A12 (Cooperative games), 91A43. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given a cooperative game (N, v) and an undirected communication graph g on N, the graph-restricted game v<sup>g</sup> assigns each coalition S the sum of v(C) over the connected components C of S in g. The Myerson value is the Shapley value of v<sup>g</sup>.

**Problem.** Myerson's theorem proves that the Myerson value is the unique allocation rule for network cooperative games satisfying component efficiency (each connected component splits its own worth) and fairness (deleting any edge changes both endpoints' payoffs equally).

**How the definition helps.** Deleting one edge affects only the two endpoints symmetrically in the Shapley dividend decomposition of v<sup>g</sup>, so fairness determines all payoff differences along edges inductively from the empty graph, while component efficiency fixes the sum on every component uniquely (our own). Proving that the Shapley formula of v<sup>g</sup> satisfies fairness carries the algebraic work (our own).

**Wikipedia:** [Myerson value](https://en.wikipedia.org/wiki/Myerson_value). It says: “The Myerson value is a solution concept in cooperative game theory. It is a generalization of the Shapley value to communication games on networks.”

**Sources:**

- Roger B. Myerson, Graphs and cooperation in games, Mathematics of Operations Research 2 (1977)

### Constant-size birth–death pairing reduces game fixation to a 1D recurrence

**Remember:** Pairing one fitness-weighted birth with one uniform death turns finite-population game selection into a 1D Markov chain.

*Makes the theorem clean to state or prove.* Rank \#9423. MSC 91A22 (Evolutionary games), 92D25. arXiv q-bio.PE, math.PR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Moran process models a finite population of fixed size N with two competing types A and B: at each step, one individual is chosen to reproduce with probability proportional to its game fitness, and one individual is chosen uniformly at random to die and be replaced.

**Problem.** In a frequency-dependent Moran process, the fixation probability ρ<sub>A</sub> of a single A mutant has a closed-form birth–death sum, yielding Nowak's 1/3 law: under weak selection in a large population, selection favors A replacing B iff A's risk-dominance basin exceeds 2/3 (invasion threshold &lt; 1/3).

**How the definition helps.** Holding N constant makes the count i ∈ {0, …, N} of type-A individuals a one-dimensional absorbing birth–death Markov chain whose transition ratios depend only on fitness ratios, giving an exact telescoping formula for fixation probability (our own). Extending fixation theorems to structured graphs or strong selection carries the hard work (our own).

**Wikipedia:** [Moran process](https://en.wikipedia.org/wiki/Moran_process). It says: “In each time step a random individual (which is of either type A or B) is chosen for reproduction and a random individual is chosen for death; thus ensuring that the population size remains constant.”

**Sources:**

- P. A. P. Moran, Random processes in genetics, Proc. Cambridge Phil. Soc. 54 (1958)
- Martin A. Nowak et al., Emergence of cooperation and evolutionary stability in finite populations, Nature 428 (2004)

### Invasion resistance refines symmetric Nash equilibria to ESS

**Remember:** Demanding strict advantage against tiny mutant shares forces a Nash equilibrium with strict tie-breaking.

*Rules out counterexamples.* Rank \#9983. MSC 91A22 (Evolutionary games). arXiv econ.TH. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A resident strategy is evolutionarily stable if every different mutant strategy, at every small enough positive population share, earns strictly less than the residents. Residents and mutants both meet opponents drawn from the mixed population, so a tie against residents is broken by play against mutants.

**Problem.** In a finite symmetric two-player game, an evolutionarily stable strategy is a symmetric Nash equilibrium. If a mutant ties against the resident, the resident must earn more against the mutant than the mutant does against itself.

**How the definition helps.** The residents' payoff advantage is affine in the mutant share (our own proof). It must be nonnegative at share zero, which gives a Nash equilibrium, and if it is zero there, its slope must be positive, which gives the tie-break condition (our own proof). In the article's example, B ties A against residents playing A but earns more than A against B.

**Wikipedia:** [Evolutionarily stable strategy](https://en.wikipedia.org/wiki/Evolutionarily_stable_strategy). It says: “only B is an ESS”

**Sources:**

- [Maynard Smith and Price, The Logic of Animal Conflict (1973)](https://doi.org/10.1038/246015a0)

### Roughgarden smoothness yields a two-line price of anarchy bound

**Remember:** Bounding unilateral switch costs by λC(b) + μC(a) immediately gives C(a)/C(b) ≤ λ/(1 − μ).

*True by definition.* Rank \#10006. MSC 91A68 (Algorithmic game theory and complexity), 91A10. arXiv cs.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let C(a) be the total cost of all players at outcome a. For outcomes a and b, let each player i in turn switch alone from aᵢ to bᵢ, and add up the switching players' resulting costs. A game is (λ, μ)-smooth, with λ ≥ 0 and μ &lt; 1, if this sum is at most λC(b) + μC(a) for all a and b.

**Problem.** In a (λ, μ)-smooth game with positive optimal cost, every pure Nash equilibrium costs at most λ/(1 − μ) times the optimum. So the price of anarchy for pure equilibria is at most λ/(1 − μ).

**How the definition helps.** Take a an equilibrium and b optimal; each player's equilibrium cost is at most the cost of switching alone to bᵢ, so C(a) ≤ λC(b) + μC(a). Rearranging gives C(a) ≤ λC(b)/(1 − μ).

**Wikipedia:** [Price of anarchy](https://en.wikipedia.org/wiki/Price_of_anarchy). It says: “PoA upper bounds can be obtained if the game is shown to satisfy a so-called smoothness inequality.”

**Sources:**

- [Tim Roughgarden, Intrinsic Robustness of the Price of Anarchy, Journal of the ACM 62 (2015)](https://doi.org/10.1145/2806883)

### Reducing joint troop plans to uniform univariate marginals solves Colonel Blotto

**Remember:** Additive battlefield scores depend only on univariate marginals, so uniform simplex marginals solve Blotto.

*Makes the theorem clean to state or prove.* Rank \#10775. MSC 91A40 (Other game-theoretic models), 91A05. arXiv cs.GT, math.PR. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In the continuous Colonel Blotto game, two players simultaneously divide fixed budgets X and Y across n ≥ 3 battlefields; each battlefield is won by the higher allocation, and total payoff is the number of battlefields won.

**Problem.** The Borel–Ville / Roberson theorem gives an explicit Nash equilibrium value and optimal mixed strategies for symmetric and asymmetric continuous Colonel Blotto games via joint distributions whose univariate marginals on each battlefield are uniform (with an atom at zero for the weaker player).

**How the definition helps.** Because the payoff is additive across battlefields, each player's expected score depends only on the n univariate marginal distributions, reducing the multi-dimensional game to n simultaneous all-pay auctions with uniform optimal marginals (our own). The hard work moves to constructing an n-variate copula supported on the budget hyperplane ∑ x<sub>i</sub> = X with those exact marginals (our own).

**Wikipedia:** [Blotto game](https://en.wikipedia.org/wiki/Blotto_game). It says: “For three battlefields or more, the space of pure strategies is multi-dimensional (two dimensions for three battlefields) and a mixed strategy is thus a probability distribution over a continuous set. The game is a rare example of a non trivial game of that kind where optimal strategies can be explicitly found.”

**Sources:**

- Émile Borel, La théorie du jeu et les équations intégrales à noyau symétrique, C. R. Acad. Sci. 173 (1921)
- Brian Roberson, The Colonel Blotto game, Economic Theory 29 (2006)

### Lifting classical actions to entangled unitary gates resolves the Prisoner's Dilemma

**Remember:** Replacing classical moves with local SU(2) gates on an entangled state unlocks a Pareto-optimal quantum Nash equilibrium.

*Makes the theorem clean to state or prove.* Rank \#10803. MSC 91A81 (Quantum games), 81P68. arXiv quant-ph, cs.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In the Eisert–Wilkens–Lewenstein (EWL) quantum game protocol, two players receive qubits prepared in an entangled initial state J\|00⟩, apply local unitary strategy operators U<sub>1</sub> ⊗ U<sub>2</sub>, and receive classical payoffs after disentangling via J† and measuring.

**Problem.** Eisert, Wilkens, and Lewenstein proved that in the maximally entangled quantum Prisoner's Dilemma with two-parameter unitary strategies, mutual defection ceases to be an equilibrium and a unique Pareto-optimal quantum Nash equilibrium (Q, Q) emerges.

**How the definition helps.** Enlarging the strategy space from classical bit flips to unitary phase rotations on an entangled state introduces quantum interference between cooperative and defective amplitudes, allowing the phase gate Q to counter classical defection while remaining optimal against itself (our own). Extending the strategy space to all of SU(2) removes pure equilibria again, showing sensitivity to the allowed gate set (our own).

**Wikipedia:** [Quantum game theory](https://en.wikipedia.org/wiki/Quantum_game_theory). It says: “It differs from classical game theory in three primary ways: Superposed initial states, Quantum entanglement of initial states, Superposition of strategies to be used on the initial states.”

**Sources:**

- Jens Eisert, Martin Wilkens, Maciej Lewenstein, Quantum games and quantum strategies, Phys. Rev. Lett. 83 (1999)

### Low swap regret makes empirical play an approximate correlated equilibrium

**Remember:** Swap regret caps every action-remapping gain across rounds, matching correlated equilibrium inequalities.

*True by definition.* Rank \#11290. MSC 91A26 (Rationality and learning in game theory), 91A10, 68Q32. arXiv cs.GT, cs.LG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A swap rule replaces each of a player's actions by some action. Swap regret is the largest total gain a player could have had by applying one swap rule in every past round, with opponents' actions unchanged. An ε-correlated equilibrium is a joint distribution in which no swap rule gains any player more than ε in expectation.

**Problem.** If each player has swap regret at most R(T) in T rounds, the recorded actions, sampled uniformly, form an R(T)/T-approximate correlated equilibrium.

**How the definition helps.** Under the uniform distribution on the T recorded rounds, a swap rule's expected gain is its total gain divided by T, which is at most R(T)/T. The hard part is finding algorithms with small swap regret.

**Paper or page:** [Fast swap regret minimization and applications to approximate correlated equilibria](https://arxiv.org/abs/2310.19647v2). It says: “If an m-player normal-form game is played repeatedly for T days, and each player incurs no more than R(T) swap regret over the T days, then the empirical distribution of the joint actions by the players is an R(T)/T-correlated equilibrium.”

**Sources:**

- [Binghui Peng and Aviad Rubinstein, Fast swap regret minimization and applications to approximate correlated equilibria, arXiv 2310.19647](https://arxiv.org/abs/2310.19647v2)

### Blocking coalition deviations forces strong equilibria to be Pareto efficient

**Remember:** Quantifying no-deviation over all coalitions instead of single players makes Pareto efficiency the grand-coalition case.

*True by definition.* Rank \#11304. MSC 91A06 (n-person games, n&gt;2), 91A10. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A strategy profile in an n-player game is a strong Nash equilibrium (Aumann 1959) if no nonempty coalition of players can jointly deviate to make every member of the coalition strictly better off while outsiders hold their strategies fixed.

**Problem.** Every strong Nash equilibrium is simultaneously a Nash equilibrium and weakly Pareto efficient, eliminating the socially inefficient equilibria of multi-player dilemmas.

**How the definition helps.** Taking singleton coalitions recovers the ordinary Nash condition, while taking the grand coalition of all n players directly forbids any profile that strictly improves everyone, giving Pareto efficiency by definition (our own). The hard work shifts to proving existence, since strong equilibria frequently fail to exist without special structure such as supermodularity or potential functions (our own).

**Wikipedia:** [Strong Nash equilibrium](https://en.wikipedia.org/wiki/Strong_Nash_equilibrium). It says: “In game theory, a strong Nash equilibrium (SNE) is a combination of actions of the different players, in which no coalition of players can cooperatively deviate in a way that strictly benefits all of its members, given that the actions of the other players remain fixed.”

**Sources:**

- Robert J. Aumann, Acceptable points in general cooperative n-person games, Contributions to the Theory of Games IV (1959)

### Own-coalition preferences decouple hedonic group stability from outside partitions

**Remember:** Ignoring outsider partitions lets top-coalition preferences yield core-stable coalition structures directly.

*Makes the theorem clean to state or prove.* Rank \#11330. MSC 91A12 (Cooperative games), 91B68. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A hedonic game specifies a finite set of players and, for each player, a preference ranking solely over the coalitions containing that player, independent of how the remaining players are partitioned. An outcome is a partition of players into disjoint coalitions.

**Problem.** Dropping externalities across outside coalitions lets simple structural conditions—such as Banerjee–Konishi–Sönmez's top-coalition property or symmetric additively separable utilities—guarantee core-stable or Nash-stable coalition structures directly.

**How the definition helps.** Because each player's preference depends only on their own block, a top coalition that mutually prefers itself can be peeled off inductively without altering any remaining player's ranking of remaining blocks, proving core nonemptiness in one induction (our own). Without the top-coalition or symmetry restriction, deciding core existence becomes Σ<sub>2</sub><sup>P-complete</sup> (our own).

**Wikipedia:** [Hedonic game](https://en.wikipedia.org/wiki/Hedonic_game). It says: “Their distinguishing feature (the "hedonic aspect") is that players only care about the identity of the players in their coalition, but do not care about how the remaining players are partitioned, and do not care about anything other than which players are in their coalition.”

**Sources:**

- Jacques H. Drèze, Joseph Greenberg, Hedonic coalitions: optimality and stability, Econometrica 48 (1980)
- Suryapratim Banerjee, Hideo Konishi, Tayfun Sönmez, Core in a simple coalition formation game, Social Choice and Welfare 18 (2001)

### Closed payoff sets guarantee winning strategies in infinite games

**Remember:** If II always wins in finite time, I wins by staying safe whenever II cannot force a win.

*Makes the theorem clean to state or prove.* Rank \#11751. MSC 91A44 (Games involving topology, set theory, or logic), 03E60. arXiv math.LO, cs.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a Gale–Stewart game, two players alternate moves forever to form an infinite sequence, and player I wins if the sequence lies in a payoff set A. The set A is closed in the product topology if every play outside A is already doomed after some finite prefix.

**Problem.** Gale–Stewart theorem: every infinite perfect-information game with an open or closed payoff set is determined, meaning one of the two players has a winning strategy.

**How the definition helps.** Suppose player II has no winning strategy from the start (our own). At every step player I can move to a position from which II still has no winning strategy; if II ever won along the resulting play, openness of the complement would force a finite winning prefix for II, contradiction (our own).

**Wikipedia:** [Determinacy](https://en.wikipedia.org/wiki/Determinacy). It says: “This proof does not actually require that the game always be over in a finite number of moves, only that it be over in a finite number of moves whenever II wins. That condition, topologically, is that the set A is closed. This fact—that all closed games are determined—is called the Gale–Stewart theorem.”

**Sources:**

- D. Gale and F. M. Stewart, Infinite games with perfect information, Annals of Mathematics Studies 28 (1953), 245–266

### Trembling-hand perfection eliminates equilibria in weakly dominated actions

**Remember:** Forcing tiny positive mistakes makes weakly dominated actions strictly inferior and vanish in the limit.

*Rules out counterexamples.* Rank \#12967. MSC 91A11 (Equilibrium refinements), 91A10. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A perturbed game requires every pure action to get at least a positive minimum probability, where each player's minima sum to less than one. A perfect equilibrium, also called trembling-hand perfect, is a limit of equilibria of perturbed games as all minima tend to zero. A strategy is weakly dominated if another strategy never does worse and sometimes does better.

**Problem.** In 2×2 games, the perfect equilibria are exactly the Nash equilibria in which neither player uses a weakly dominated strategy. Every finite game has at least one perfect equilibrium.

**How the definition helps.** Against an opponent who plays every action with positive probability, a weakly dominated action does strictly worse than a strategy that dominates it (our own). So it gets only its minimum probability and vanishes in the limit (our own). Each perturbed game has an equilibrium by a fixed-point argument, and compactness gives a convergent subsequence (our own). The quoted 2×2 characterization supplies the converse.

**Wikipedia:** [Trembling hand perfect equilibrium](https://en.wikipedia.org/wiki/Trembling_hand_perfect_equilibrium). It says: “For 2×2 games, the set of trembling-hand perfect equilibria coincides with the set of equilibria consisting of two undominated strategies.”

**Sources:**

- [R. Selten, Reexamination of the perfectness concept for equilibrium points in extensive games, International Journal of Game Theory 4 (1975), 25–55](https://doi.org/10.1007/BF01766400)
- [R. B. Myerson, Refinements of the Nash equilibrium concept, International Journal of Game Theory 7 (1978), 73–80](https://doi.org/10.1007/BF01753236)

### Best-response sets immediately contain all Nash equilibrium supports

**Remember:** Defining rationalizability via closed best-response sets makes Nash supports trivially rationalizable.

*True by definition.* Rank \#13173. MSC 91A10 (Noncooperative games), 91A26. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A best-response set picks a nonempty set of pure strategies for each player of a finite game, with the following property. Every included strategy is a best reply, among all pure strategies, to some independent mixtures of the opponents over their own sets. A strategy is rationalizable if it belongs to some best-response set.

**Problem.** Every pure strategy played with positive probability in a Nash equilibrium is rationalizable.

**How the definition helps.** The supports of a Nash equilibrium form a best-response set, since each strategy played with positive probability is optimal against the others' equilibrium mixtures. Relating this definition to iterated deletion is separate work, namely showing that deletion leaves the largest best-response set.

**Wikipedia:** [Rationalizable strategy](https://en.wikipedia.org/wiki/Rationalizable_strategy). It says: “Rationalizability is a broader concept than a Nash equilibrium. Both require players to respond optimally to some belief about their opponents' actions, but Nash equilibrium requires these beliefs to be correct, while rationalizability does not.”

**Sources:**

- [B. Douglas Bernheim, Rationalizable Strategic Behavior, Econometrica 52 (1984) 1007–1028](https://doi.org/10.2307/1911196)

### Homogeneous continuous excess demand satisfying Walras's law ensures equilibrium

**Remember:** Normalizing prices to the simplex makes excess demand a tangent field with a market-clearing fixed point.

*Makes the theorem clean to state or prove.* Rank \#1061. MSC 91B50 (General equilibrium theory), 47H10. arXiv econ.TH. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In an Arrow–Debreu exchange economy, aggregate excess demand z(p) = ∑<sub>i</sub> (x<sub>i</sub>(p) − ω<sub>i</sub>) is continuous on positive prices, homogeneous of degree zero, and satisfies Walras's law p·z(p) = 0; prices can be normalized to the unit simplex Δ.

**Problem.** The Arrow–Debreu–McKenzie theorem proves that under convex, continuous, monotone preferences and positive endowments, a competitive equilibrium price vector p\* with z(p\*) ≤ 0 exists.

**How the definition helps.** Degree-zero homogeneity restricts prices to the compact convex simplex Δ, and convex preferences make demand correspondences convex-valued and upper hemicontinuous (our own). Applying Kakutani's (or Brouwer's) fixed-point theorem to a price-adjustment map immediately yields p\* where Walras's law forces every market to clear (our own).

**Wikipedia:** [Arrow–Debreu model](https://en.wikipedia.org/wiki/Arrow%E2%80%93Debreu_model). It says: “It posits that under certain economic assumptions (convex preferences, perfect competition, and demand independence), there must be a set of prices such that aggregate supplies will equal aggregate demands for every commodity in the economy.”

**Sources:**

- K. J. Arrow and G. Debreu, Existence of an equilibrium for a competitive economy, Econometrica 22 (1954), 265–290

### Local nonsatiation makes every competitive equilibrium Pareto optimal

**Remember:** Wanting slightly better nearby bundles forces better allocations to cost more, blocking Pareto gains.

*Makes the theorem clean to state or prove.* Rank \#1519. MSC 91B08 (Individual preferences), 91B15, 91B50. arXiv econ.TH. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A preference is locally nonsatiated if every bundle of goods has a strictly preferred bundle arbitrarily close to it. That is, for every bundle x and every ε &gt; 0, some bundle within distance ε of x is strictly preferred.

**Problem.** The first fundamental theorem of welfare economics: if preferences are locally nonsatiated, every competitive equilibrium allocation is Pareto optimal. That is, no feasible allocation makes someone better off and nobody worse off.

**How the definition helps.** By local nonsatiation, every bundle at least as good as a consumer's equilibrium bundle costs at least as much at equilibrium prices (our own). Every strictly better bundle costs strictly more, because the consumer chose a best affordable bundle (our own). A Pareto improvement would then cost more in total at equilibrium prices than profit-maximizing firms can supply (our own).

**Wikipedia:** [Fundamental theorems of welfare economics](https://en.wikipedia.org/wiki/Fundamental_theorems_of_welfare_economics). It says: “If preferences are locally nonsatiated, and if (X\*, Y\*, p) is a price equilibrium with transfers, then the allocation (X\*, Y\*) is Pareto optimal.”

**Sources:**

- [Debreu, G. (1951). The coefficient of resource utilization. Econometrica 19(3), 273–292.](https://doi.org/10.2307/1906814)

### Price quasi-equilibrium makes the second welfare theorem direct

**Remember:** Weak cost inequalities match separating hyperplanes directly, proving the second welfare theorem.

*Makes the theorem clean to state or prove.* Rank \#2232. MSC 91B52 (Special types of economic equilibria), 91B15, 91B50. arXiv econ.TH. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A price quasi-equilibrium with transfers is a feasible allocation with a nonzero price vector and a wealth level for each consumer. Every firm maximizes profit, and each consumer's bundle costs exactly her wealth. Every bundle that she strictly prefers costs at least her wealth, a weak inequality.

**Problem.** Consider a finite-dimensional economy with convex consumption sets, convex production sets, and convex preferences that are locally nonsatiated, with strictly preferred bundles arbitrarily near every bundle. Then every Pareto-efficient allocation is a price quasi-equilibrium with transfers for some prices and wealth levels.

**How the definition helps.** A hyperplane separating the sums of strictly preferred bundles from the feasible totals gives prices that satisfy only weak inequalities, which is exactly the quasi-equilibrium condition. A genuine price equilibrium needs extra conditions, such as a cheaper bundle for each consumer.

**Wikipedia:** [Fundamental theorems of welfare economics](https://en.wikipedia.org/wiki/Fundamental_theorems_of_welfare_economics). It says: “any desired Pareto-efficient allocation can be supported as a price quasi-equilibrium with transfers.”

**Sources:**

- [G. Debreu, Valuation equilibrium and Pareto optimum, Proceedings of the National Academy of Sciences 40 (1954) 588–592](https://doi.org/10.1073/pnas.40.7.588)

### Continuous correspondences preserve optimal value and upper hemicontinuity

**Remember:** Splitting set continuity into upper and lower hemicontinuity yields Berge's maximum theorem in two matching bounds.

*Makes the theorem clean to state or prove.* Rank \#2269. MSC 91B02 (Fundamental topics (basic mathematics, methodology; applicable to economics in general)), 54C60, 26E25. arXiv econ.TH, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A constraint correspondence Γ(t) is compact-valued and continuous if it is both upper hemicontinuous (sequences of feasible points keep limit points feasible) and lower hemicontinuous (every feasible point at t is approximated by feasible points for nearby parameters).

**Problem.** Berge's maximum theorem states that maximizing a continuous objective f(x, t) over a nonempty compact-valued continuous correspondence Γ(t) yields a continuous value function V(t) and a compact-valued upper hemicontinuous argmax correspondence.

**How the definition helps.** Lower hemicontinuity lets any limit maximizer be approached along feasible points to bound V from below, while upper hemicontinuity plus compactness traps convergent maximizer subsequences inside Γ(t) to bound V from above (our own). Together they deliver continuity of V and upper hemicontinuity of argmax, fueling fixed-point equilibrium proofs (our own).

**Wikipedia:** [Maximum theorem](https://en.wikipedia.org/wiki/Maximum_theorem). It says: “The maximum theorem provides conditions for the continuity of an optimized function and the set of its maximizers with respect to its parameters. The statement was first proven by Claude Berge in 1959.”

**Sources:**

- C. Berge, Topological Spaces (1959)

### Savage's sure-thing principle forces additive subjective expected utility

**Remember:** Ignoring states where acts agree makes preferences separable, yielding unique subjective probabilities.

*Makes the theorem clean to state or prove.* Rank \#2804. MSC 91B06 (Decision theory), 91B16, 91A30. arXiv econ.TH, math.ST. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In Savage's framework of acts mapping states to consequences, the sure-thing principle requires that if two acts yield identical consequences outside an event E, then ranking them depends only on their consequences on E and not on the shared outcomes outside E.

**Problem.** Savage's representation theorem proves that preferences over acts obeying the sure-thing principle and his other structural axioms are uniquely represented by maximizing expected utility with respect to a subjective probability measure and an affine-unique utility function.

**How the definition helps.** Separating preferences event-by-event turns conditional choice on E into a well-defined relation and makes qualitative likelihood additive over disjoint events (our own). Non-atomic state partitions then calibrate subjective probabilities and utility jointly (our own).

**Wikipedia:** [Sure-thing principle](https://en.wikipedia.org/wiki/Sure-thing_principle). It says: “In decision theory, the sure-thing principle states that a decision maker who decided they would take a certain action in the case that event E has occurred, as well as in the case that the negation of E has occurred, should also take that same action if they know nothing about E.”

**Sources:**

- L. J. Savage, The Foundations of Statistics (1954)

### Stochastic discount factors unify dynamic asset pricing in one Euler equation

**Remember:** Defining a stochastic discount factor via p = E\[mx\] unifies arbitrage-free pricing in one inner product.

*True by definition.* Rank \#2839. MSC 91B51 (Dynamic stochastic general equilibrium theory), 91G30. arXiv econ.TH, q-fin.PR. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A stochastic discount factor (or pricing kernel) is a random variable m such that every traded asset with end-of-period payoff x has current price p = E\[m x\]. In dynamic macroeconomic models, m = β u'(c<sub>t+1</sub>)/u'(c<sub>t</sub>) is the intertemporal marginal rate of substitution.

**Problem.** The fundamental asset-pricing equation p = E\[m x\] implies both the Hansen–Jagannathan Sharpe-ratio bound \|E\[R\] − R<sub>f</sub>\|/σ(R) ≤ σ(m)/E\[m\] and the consumption-beta pricing relation.

**How the definition helps.** Expanding E\[m R\] = 1 via covariance gives E\[R\] − R<sub>f</sub> = −R<sub>f</sub> Cov(m, R) in two lines (our own). Applying Cauchy–Schwarz to Cov(m, R) yields the Hansen–Jagannathan bound immediately, connecting DSGE consumption volatility directly to equity premia (our own).

**Wikipedia:** [Stochastic discount factor](https://en.wikipedia.org/wiki/Stochastic_discount_factor). It says: “If there are n assets with initial prices p1,…,pn at the beginning of a period and payoffs x\~1,…,x\~n at the end of the period (all xs are random (stochastic) variables), then SDF is any random variable m\~ satisfying E(m\~x\~i)=pi,for i=1,…,n.”

**Sources:**

- J. H. Cochrane, Asset Pricing (2005)

### The revelation principle reduces mechanism design to truthful direct rules

**Remember:** Folding equilibrium strategies into a direct report map preserves incentives while making truth optimal.

*Makes the theorem clean to state or prove.* Rank \#3402. MSC 91B03 (Mechanism design theory), 91B14. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A direct mechanism asks each player only to report a preference, then picks the outcome from the reports. It is incentive-compatible if truthful reporting is an equilibrium. A mechanism implements a social choice function, a rule from preference profiles to outcomes, if an equilibrium always yields the rule's outcome.

**Problem.** If some mechanism implements a social choice function in dominant strategies or in Bayesian Nash equilibrium, then a direct incentive-compatible mechanism implements it too.

**How the definition helps.** Build the direct mechanism that feeds the reports into the original equilibrium strategies and plays the original game (our own). A profitable false report would then be a profitable deviation in the original game under the same equilibrium notion (our own). So truth is an equilibrium and gives the original outcome (our own).

**Wikipedia:** [Revelation principle](https://en.wikipedia.org/wiki/Revelation_principle). It says: “By narrowing the area needed to be searched, the problem of finding a mechanism becomes much easier.”

**Sources:**

- [Gibbard, A. (1973). Manipulation of voting schemes: a general result. Econometrica 41(4), 587–601.](https://doi.org/10.2307/1914083)
- [Myerson, R. B. (1979). Incentive compatibility and the bargaining problem. Econometrica 47(1), 61–73.](https://doi.org/10.2307/1912346)

### Quasilinear VCG payments make truth-telling a dominant strategy

**Remember:** Paying each agent the others' reported value aligns private payoff with total social welfare.

*True by definition.* Rank \#3447. MSC 91B03 (Mechanism design theory), 91B16, 91B26. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Under quasilinear utility, an agent's payoff is her value for the outcome plus the money she receives, vᵢ(x) + t. A VCG mechanism picks an outcome with the largest total reported value. It pays each agent the others' total reported value there, minus an amount that depends only on the others' reports.

**Problem.** In every VCG mechanism, reporting one's true values is a dominant strategy, best whatever the others report. The Vickrey second-price auction is a special case.

**How the definition helps.** Each agent's payoff becomes her true value plus the others' reported values, minus a term she cannot affect (our own). So she wants the outcome that maximizes that sum, and truthful reporting makes the mechanism pick it (our own). In a single-item auction, take the subtracted amount to be the highest bid among the others; then the winner pays the highest losing bid (our own).

**Wikipedia:** [Vickrey–Clarke–Groves mechanism](https://en.wikipedia.org/wiki/Vickrey%E2%80%93Clarke%E2%80%93Groves_mechanism), [Quasilinear utility](https://en.wikipedia.org/wiki/Quasilinear_utility). It says: “The agent is paid the total value of the other agents; hence, together with its own value, the total welfare of the agent is exactly equal to the total welfare of society.”

**Sources:**

- [W. Vickrey, Counterspeculation, Auctions, and Competitive Sealed Tenders, Journal of Finance 16 (1961), 8–37](https://doi.org/10.1111/j.1540-6261.1961.tb02789.x)
- [T. Groves, Incentives in Teams, Econometrica 41 (1973), 617–631](https://doi.org/10.2307/1914085)
- [E. H. Clarke, Multipart pricing of public goods, Public Choice 11 (1971), 17–33](https://doi.org/10.1007/BF01726210)

### Supermodularity makes optimal choices monotone without calculus

**Remember:** Lattice supermodularity replaces calculus with order inequalities so argmax rises with parameters.

*Makes the theorem clean to state or prove.* Rank \#3491. MSC 91B02 (Fundamental topics (basic mathematics, methodology; applicable to economics in general)), 90C27. arXiv econ.TH, math.OC. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A function f(x, t) on a lattice is supermodular in x if f(x ∨ y, t) + f(x ∧ y, t) ≥ f(x, t) + f(y, t), and has increasing differences in (x, t) if raising t increases f(x', t) − f(x, t) whenever x' ≥ x.

**Problem.** Topkis's monotonicity theorem states that if f(x, t) is supermodular in x with increasing differences in (x, t) on a sublattice, then the set of maximizers argmax<sub>x</sub> f(x, t) is nondecreasing in t in the strong set order.

**How the definition helps.** Supermodularity and increasing differences encode complementarity purely via join and meet, letting a two-line inequality compare any two optima without smoothness or convexity (our own). Replacing x and y by x ∧ y and x ∨ y forces the join to beat y at the higher parameter (our own).

**Wikipedia:** [Topkis's theorem](https://en.wikipedia.org/wiki/Topkis%27s_theorem). It says: “The theorem allows researchers to understand how the optimal set for a choice variable changes when a feature of the environment changes. The result is especially helpful for establishing comparative static results when the objective function is not differentiable.”

**Sources:**

- D. M. Topkis, Supermodularity and Complementarity (1998)

### Closed contour sets let continuous preferences admit a continuous utility

**Remember:** Requiring upper and lower contour sets to be closed rules out lexicographic jumps so a continuous utility exists.

*Rules out counterexamples.* Rank \#3528. MSC 91B08 (Individual preferences), 91B16. arXiv econ.TH, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complete, transitive preference relation ⪰ on a topological consumption space X is continuous if for every bundle x, both the upper contour set {y : y ⪰ x} and lower contour set {y : x ⪰ y} are closed in X.

**Problem.** Debreu's representation theorem guarantees that every continuous preference relation on a second-countable topological space (such as ℝ\_+<sup>n</sup>) is represented by a continuous real-valued utility function u.

**How the definition helps.** Closed contour sets forbid lexicographic preferences, where strict upper sets fail to be open, and second-countability supplies a countable order-dense grid from a countable basis (our own). Interpolating between grid intervals via a gap-closing lemma builds a continuous utility directly (our own).

**Wikipedia:** [Debreu's representation theorems](https://en.wikipedia.org/wiki/Debreu%27s_representation_theorems). It says: “In economics, the Debreu's theorems are preference representation theorems—statements about the representation of a preference ordering by a real-valued utility function. The theorems were proved by Gerard Debreu during the 1950s.”

**Sources:**

- G. Debreu, Representation of a preference ordering by a numerical function (1954)

### Virtual valuations turn optimal auction revenue into pointwise maximization

**Remember:** Rewriting expected revenue as expected virtual value v − (1−F)/f lets the seller pick the top score.

*Makes the theorem clean to state or prove.* Rank \#4194. MSC 91B26 (Auctions, bargaining, bidding and selling, and other market models), 91B03. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a bidder whose value has distribution function F and positive density f on \[0,b\], the virtual value at v is v − (1 − F(v))/f(v). The virtual surplus of an auction outcome is the winner's virtual value, or zero with no sale.

**Problem.** Suppose risk-neutral bidders have independent private values and nondecreasing virtual values, and compare truthful auctions that give each lowest value nonnegative expected utility. Expected revenue is largest when the bidder with the highest positive virtual value wins, with fixed tie-breaking, and pays the least value at which she still wins.

**How the definition helps.** A truthful auction's expected revenue equals its expected virtual surplus, minus the lowest types' expected utilities. So the best auction maximizes virtual surplus at every bid profile and leaves the lowest types zero utility (our own). Nondecreasing virtual values make this rule monotone in bids, and fixed tie-breaking preserves this (our own). Paying the least winning value then makes the auction truthful, with zero utility at value zero (our own).

**Wikipedia:** [Virtual valuation](https://en.wikipedia.org/wiki/Virtual_valuation). It says: “The expected profit of any truthful mechanism is equal to its expected virtual surplus.”

**Sources:**

- [Roger B. Myerson, Optimal Auction Design, Mathematics of Operations Research 6 (1981) 58–73](https://doi.org/10.1287/moor.6.1.58)

### Budget balance forces Myerson–Satterthwaite bilateral trade impossibility

**Remember:** Expressing expected surplus through virtual values shows efficient voluntary bilateral trade always runs a deficit.

*Rules out counterexamples.* Rank \#4992. MSC 91B03 (Mechanism design theory), 91B26. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A bilateral trading mechanism between a seller with private cost c and a buyer with private value v is ex-post efficient if trade occurs whenever v ≥ c, interim individually rational if every type expects nonnegative utility, and budget balanced if the buyer's payment covers the seller's receipt.

**Problem.** The Myerson–Satterthwaite theorem proves that when buyer and seller valuations have overlapping continuous supports, no Bayesian incentive-compatible, interim individually rational, budget-balanced mechanism achieves ex-post efficiency.

**How the definition helps.** By the revenue-equivalence envelope formula, interim incentive compatibility pins total expected transfers to expected virtual surplus minus the lowest-type information rents (our own). Requiring nonnegative utility for the worst types makes the net expected budget strictly negative whenever gains from trade are uncertain (our own).

**Wikipedia:** [Myerson–Satterthwaite theorem](https://en.wikipedia.org/wiki/Myerson%E2%80%93Satterthwaite_theorem). It says: “Informally, the result says that there is no efficient way for two parties to trade a good when they each have secret and probabilistically varying valuations for it, without the risk of forcing one party to trade at a loss.”

**Sources:**

- R. B. Myerson and M. A. Satterthwaite, Efficient mechanisms for bilateral trading, J. Econ. Theory 29 (1983), 265–281

### Stationary alternating offers yield a unique subgame-perfect bargaining split

**Remember:** Time-shift symmetry of alternating offers squeezes supremum and infimum payoffs to one unique split.

*Makes the theorem clean to state or prove.* Rank \#5024. MSC 91B26 (Auctions, bargaining, bidding and selling, and other market models), 91A11. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Rubinstein's bargaining game, two players with discount factors δ<sub>1</sub>, δ<sub>2</sub> ∈ (0, 1) take turns proposing how to split a unit pie across an infinite horizon; every second period starts a subgame identical to the original.

**Problem.** Rubinstein's theorem proves that the infinite-horizon alternating-offers game has a unique subgame-perfect equilibrium, in which player 1 immediately gets (1 − δ<sub>2</sub>)/(1 − δ<sub>1</sub> δ<sub>2</sub>) and agreement occurs in round one.

**How the definition helps.** Self-similarity of the two-step continuation lets the supremum M and infimum m of player 1's equilibrium payoffs bound each other: accepting next round requires offering player 2 at least δ<sub>2</sub>(1 − M) or δ<sub>2</sub>(1 − m) (our own). Combining the two inequalities gives M ≤ m, collapsing all equilibria to a single unique split (our own).

**Wikipedia:** [Rubinstein bargaining model](https://en.wikipedia.org/wiki/Rubinstein_bargaining_model). It says: “Rubinstein bargaining model refers to a class of bargaining games in game theory featuring alternating offers between two players over an infinite time horizon.”

**Sources:**

- A. Rubinstein, Perfect equilibrium in a bargaining model, Econometrica 50 (1982), 97–109

### Pareto indifference over lotteries forces Harsanyi's weighted utilitarian sum

**Remember:** Respecting unanimous lottery indifference forces social utility into the span of individual utilities.

*True by definition.* Rank \#5670. MSC 91B10 (Group preferences), 91B15. arXiv econ.TH. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In Harsanyi's aggregation problem, each individual i and society have von Neumann–Morgenstern expected-utility preferences over lotteries, represented by utilities u<sub>i</sub> and W. Pareto indifference demands that society be indifferent between any two lotteries whenever every individual is indifferent.

**Problem.** Harsanyi's utilitarian theorem proves that under expected utility and Pareto indifference, the social utility function W must be an affine weighted sum ∑ a<sub>i</sub> u<sub>i</sub> + b of the individual utilities.

**How the definition helps.** On the vector space of signed lottery differences, Pareto indifference states that the kernel of W contains the intersection of the kernels of the linear functionals u<sub>1</sub>, ..., u<sub>n</sub> (our own). Elementary linear algebra immediately forces W to be a linear combination of u<sub>1</sub>, ..., u<sub>n</sub>, with strong Pareto making weights positive (our own).

**Wikipedia:** [Harsanyi's utilitarian theorem](https://en.wikipedia.org/wiki/Harsanyi%27s_utilitarian_theorem). It says: “In decision theory, the Harsanyi's utilitarian theorem proves mathematically that a rational social welfare function that satisfies the expected utility axioms and respects the Pareto indifference principle must be a weighted sum of individuals' utility functions.”

**Sources:**

- J. C. Harsanyi, Cardinal welfare, individualistic ethics, and interpersonal comparisons of utility, J. Political Economy 63 (1955), 309–321

### Concavifying the sender's value function solves optimal Bayesian persuasion

**Remember:** Replacing signals with Bayes-plausible posterior laws turns persuasion into concave-hull evaluation.

*True by definition.* Rank \#6449. MSC 91B44 (Economics of information), 91B06. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In Bayesian persuasion, a sender commits to an information experiment generating posterior beliefs μ about an unknown state, and earns indirect utility v(μ) from the receiver's optimal action at belief μ. A distribution τ over posteriors is Bayes-plausible if its mean equals the prior μ<sub>0</sub>.

**Problem.** Kamenica and Gentzkow's theorem proves that the sender's maximum achievable expected payoff equals the concave closure (cav v)(μ<sub>0</sub>), the smallest concave function everywhere above v evaluated at the prior.

**How the definition helps.** Because any distribution of posteriors averaging to μ<sub>0</sub> can be realized by some signal (splitting the prior), searching over all complex signal spaces collapses to maximizing E\_τ\[v(μ)\] subject to E\_τ\[μ\] = μ<sub>0</sub> (our own). By definition of the concave hull, that supremum is (cav v)(μ<sub>0</sub>) (our own).

**Wikipedia:** [Bayesian persuasion](https://en.wikipedia.org/wiki/Bayesian_persuasion). It says: “There is an unknown state of the world, and the sender must commit to a decision of what information to disclose to the receiver. Upon seeing said information, the receiver will revise their belief about the state of the world using Bayes' rule and select an action.”

**Sources:**

- E. Kamenica and M. Gentzkow, Bayesian persuasion, Amer. Econ. Rev. 101 (2011), 2590–2615

### Expenditure function slopes equal Hicksian compensated demand

**Remember:** e(p, a) = inf p·x touches linear cost q·x\* from below at p, so Shephard's lemma gives ∇e = x\*.

*True by definition.* Rank \#7366. MSC 91B42 (Consumer behavior, demand theory). arXiv econ.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The expenditure e(p, a) at prices p is the least cost of reaching utility at least a, the infimum of p·x over bundles x with u(x) ≥ a.

**Problem.** If expenditure is differentiable at a positive price vector and a minimizing bundle exists, its price gradient equals that bundle.

**How the definition helps.** Expenditure at any prices q is at most the cost q·x\* of a bundle x\* that is minimizing at p, with equality at q = p (our own). Where a differentiable function touches a linear one from below, their gradients agree, and q·x\* has gradient x\* (our own). So the price gradient of expenditure at p is x\* (our own).

**Wikipedia:** [Shephard's lemma](https://en.wikipedia.org/wiki/Shephard%27s_lemma). It says: “the partial derivatives of the expenditure function with respect to the prices of goods equal the Hicksian demand functions for the relevant goods.”

**Sources:**

- [Lionel McKenzie. Demand Theory Without a Utility Index (1957).](https://doi.org/10.2307/2296067)

### Interim win probabilities uniquely determine auction payments

**Remember:** Envelope differentiation makes bidder surplus slope equal win probability, yielding revenue equivalence.

*Makes the theorem clean to state or prove.* Rank \#7403. MSC 91B26 (Auctions, bargaining, bidding and selling, and other market models). arXiv econ.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A bidder's win probability is her chance of winning as a function of her own private value, averaged over the other bidders' values and any randomness in the auction.

**Problem.** Suppose bidders have independent private values on closed intervals, maximize expected value received minus payment, and report truthfully in equilibrium in two auctions. If the auctions give the same win probability at each value and the same expected payment at each lowest value, they give the same expected payment at every value.

**How the definition helps.** Truthful reporting makes the slope of a bidder's expected surplus, as her value varies, equal to her win probability (our own). Here expected surplus is value times win probability minus expected payment. So expected surplus equals its amount at the lowest value plus the integral of the win probability (our own). Hence the win probabilities and the lowest-value payments fix every expected payment (our own).

**Wikipedia:** [Revenue equivalence](https://en.wikipedia.org/wiki/Revenue_equivalence). It says: “The expected payments of all types are the same in both mechanisms, and hence:”

**Sources:**

- [Roger B. Myerson. Optimal Auction Design (1981).](https://doi.org/10.1287/moor.6.1.58)

### Acyclic revealed preferences certify utility maximization via Afriat's theorem

**Remember:** Acyclic revealed preferences (GARP) yield linear Afriat inequalities building an explicit concave utility.

*Makes the theorem clean to state or prove.* Rank \#8237. MSC 91B42 (Consumer behavior, demand theory), 91B08. arXiv econ.TH. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Given observed price–bundle pairs (p<sub>i</sub>, x<sub>i</sub>), bundle x<sub>i</sub> is directly revealed preferred to x<sub>j</sub> if p<sub>i</sub>·x<sub>i</sub> ≥ p<sub>i</sub>·x<sub>j</sub> (strictly if &gt;). The dataset satisfies the Generalized Axiom of Revealed Preference (GARP) if no chain of revealed preferences ends in a strict reversal.

**Problem.** Afriat's theorem: finite price–quantity data are rationalizable by a locally nonsatiated utility function if and only if they satisfy GARP, in which case a continuous, strictly increasing, concave utility rationalizes them.

**How the definition helps.** GARP rules out negative-cost cycles in a directed graph of expenditure gaps, guaranteeing numbers u<sub>i</sub> and λ<sub>i</sub> &gt; 0 solving u<sub>i</sub> − u<sub>j</sub> ≤ λ<sub>j</sub> p<sub>j</sub>·(x<sub>i</sub> − x<sub>j</sub>) (our own). The pointwise minimum u(x) = min<sub>j</sub> \[u<sub>j</sub> + λ<sub>j</sub> p<sub>j</sub>·(x − x<sub>j</sub>)\] is then explicitly concave and rationalizes every observation (our own).

**Wikipedia:** [Revealed preference](https://en.wikipedia.org/wiki/Revealed_preference). It says: “Afriat's Theorem, introduced by economist Sydney Afriat in 1967, extends GARP by proving that a finite dataset of observed choices can be explained by a utility function.”

**Sources:**

- S. N. Afriat, The construction of utility functions from expenditure data, International Economic Review 8 (1967), 67–77
- H. R. Varian, The nonparametric approach to demand analysis, Econometrica 50 (1982), 945–973

### Strict preferences keep matched doctors and unfilled hospital slots invariant

**Remember:** Comparing against doctor-optimal matching proves unfilled hospitals get the exact same resident set.

*Makes the theorem clean to state or prove.* Rank \#8274. MSC 91B68 (Matching models), 05C70. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a many-to-one matching market (doctors and hospitals with capacity quotas) with strict preferences, a matching is stable if it is individually rational and admits no doctor–hospital pair that strictly prefer each other over their current assignments.

**Problem.** The rural hospitals theorem proves that across all stable matchings, the set of matched doctors is identical, every hospital fills the same number of positions, and any hospital with at least one unfilled slot receives the exact same set of doctors.

**How the definition helps.** Because the doctor-optimal stable matching μ<sub>D</sub> weakly dominates every stable matching μ for all doctors, any doctor strictly worse off under μ must be matched under μ<sub>D</sub> to a hospital that strictly prefers its μ-match (our own). Counting matched positions along this strict-preference shift proves every doctor matched in μ<sub>D</sub> stays matched in μ and unfilled hospitals cannot change rosters (our own).

**Wikipedia:** [Rural hospitals theorem](https://en.wikipedia.org/wiki/Rural_hospitals_theorem). It says: “The theorem has two parts: The set of assigned doctors, and the number of filled positions in each hospital, are the same in all stable matchings. Any hospital that has some empty positions in some stable matching, receives exactly the same set of doctors in all stable matchings.”

**Sources:**

- A. E. Roth, On the allocation of residents to rural hospitals: A general property of two-sided matching markets, Econometrica 54 (1986), 425–427

### Constant-returns matching functions collapse search unemployment to a tightness ratio

**Remember:** A degree-1 matching function M(u, v) makes job-finding and filling rates depend only on market tightness θ = v/u.

*Makes the theorem clean to state or prove.* Rank \#8316. MSC 91B39 (Labor markets), 91B68. arXiv econ.TH, econ.GN. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** In Diamond–Mortensen–Pissarides search-and-matching theory, a constant-returns matching function M(u, v) gives the flow of new hires from unemployment u and vacancies v, with labor-market tightness defined as the ratio θ = v/u.

**Problem.** Homogeneity of degree one makes both the worker job-finding rate θq(θ) and vacancy-filling rate q(θ) = M(1/θ, 1) functions of the single scalar θ, yielding a unique downward-sloping steady-state Beveridge curve u = s / (s + θq(θ)).

**How the definition helps.** Dividing M(u, v) by v or u eliminates economy size and collapses two-dimensional labor-market frictions into one variable θ (our own). Equating job destruction s(1 − u) to job creation uθq(θ) then solves for steady-state unemployment in closed form (our own).

**Wikipedia:** [Search-and-matching theory](https://en.wikipedia.org/wiki/Search-and-matching_theory). It says: “Search and matching theory has been especially influential in labor economics, where it has been used to describe the formation of new jobs. Among other applications, it has been used as a framework for studying frictional unemployment.”

**Sources:**

- C. A. Pissarides, Equilibrium Unemployment Theory (2000)

### Monotone likelihood ratios force optimal moral-hazard wages to rise with output

**Remember:** Monotone score f<sub>e</sub>(x)/f(x) makes optimal marginal utility 1/u'(w(x)) rise monotonically with output.

*Rules out counterexamples.* Rank \#8353. MSC 91B41 (Contract theory (moral hazard, adverse selection)), 91B43. arXiv econ.TH, math.ST. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A family of output densities f(x \| e) parameterized by hidden effort e satisfies the monotone likelihood ratio property (MLRP) if the ratio f(x \| e<sub>H</sub>)/f(x \| e<sub>L</sub>) (or score ∂<sub>e</sub> ln f(x \| e)) is nondecreasing in output x whenever e<sub>H</sub> &gt; e<sub>L</sub>.

**Problem.** In a principal-agent moral-hazard problem with a risk-averse agent, MLRP guarantees that the optimal wage schedule w(x) is nondecreasing in observed output x.

**How the definition helps.** In the first-order condition 1/u'(w(x)) = λ + μ ∂<sub>e</sub> ln f(x \| e), the Lagrange multiplier μ on incentive compatibility is positive (our own). MLRP makes the right-hand side nondecreasing in x, and concavity of u forces w(x) to rise with x, ruling out perverse non-monotone wages that arise under weaker stochastic dominance (our own).

**Wikipedia:** [Monotone likelihood ratio](https://en.wikipedia.org/wiki/Monotone_likelihood_ratio). It says: “Formally, distributions f(x) and g(x) bear the property if for every x2&gt;x1,f(x2) g(x2) ≥f(x1) g(x1) that is, if the ratio is nondecreasing in the argument x.”

**Sources:**

- P. Milgrom, Good news and bad news: Representation theorems and applications, Bell J. Econ. 12 (1981), 380–391

### Single-crossing preferences turn global incentive compatibility into monotonicity

**Remember:** When higher types value quality more, local first-order checks plus monotonicity ensure global truthfulness.

*Makes the theorem clean to state or prove.* Rank \#9454. MSC 91B41 (Contract theory (moral hazard, adverse selection)), 91B03. arXiv econ.TH. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Payoff u(q, t) − p satisfies the Spence–Mirrlees single-crossing condition if the marginal rate of substitution ∂u/∂q strictly increases with private type t, so indifference curves of distinct types cross at most once.

**Problem.** Under single-crossing preferences, an allocation–transfer menu (q(t), p(t)) is globally incentive-compatible if and only if q(t) is nondecreasing and transfers satisfy the local envelope identity.

**How the definition helps.** Integrating the local envelope condition writes the deviation loss as an integral of (q(t′) − q(s)) times the difference in marginal value between t and s (our own). Single-crossing makes both factors carry the same sign whenever q is monotone, so every global deviation loses (our own).

**Wikipedia:** [Single-crossing condition](https://en.wikipedia.org/wiki/Single-crossing_condition), [Monotone comparative statics](https://en.wikipedia.org/wiki/Monotone_comparative_statics). It says: “The notion of complementarity between exogenous and endogenous variables is formally captured by single crossing differences.”

**Sources:**

- J. A. Mirrlees, An exploration in the theory of optimum income taxation, Review of Economic Studies 38 (1971), 175–208
- P. Milgrom and C. Shannon, Monotone comparative statics, Econometrica 62 (1994), 157–180

### The Arrow–Pratt ratio keeps risk aversion invariant to utility units

**Remember:** Dividing curvature by slope, −u″(c)/u′(c), cancels positive affine rescalings of expected utility.

*True by definition.* Rank \#10039. MSC 91B16 (Utility theory), 91B06. arXiv econ.TH, q-fin.RM. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a twice differentiable utility of wealth u with u′ &gt; 0, the Arrow–Pratt coefficient of absolute risk aversion at c is the curvature divided by the slope, −u″(c)/u′(c).

**Problem.** Replacing u by αu + β with α &gt; 0 preserves expected-utility preferences and leaves the Arrow–Pratt coefficient unchanged.

**How the definition helps.** Replacing u by αu + β multiplies both u″ and u′ by α, which cancels, and β disappears on differentiation. Bare curvature u″ would instead change by the factor α.

**Wikipedia:** [Risk aversion](https://en.wikipedia.org/wiki/Risk_aversion). It says: “However, since expected utility functions are not uniquely defined (are defined only up to affine transformations), a measure that stays constant with respect to these transformations is needed rather than just the second derivative of u(c).”

**Sources:**

- [John W. Pratt, Risk Aversion in the Small and in the Large, Econometrica 32 (1964) 122–136](https://doi.org/10.2307/1913738)

### Ramsey inverse-elasticity taxes minimize deadweight loss per revenue dollar

**Remember:** Equating marginal deadweight loss per tax dollar forces optimal commodity markups to scale as 1/\|ε<sub>i</sub>\|.

*True by definition.* Rank \#10070. MSC 91B64 (Macroeconomic theory (monetary models, models of taxation)), 91B15. arXiv econ.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Ramsey optimal-tax (or Ramsey–Boiteux pricing) problem chooses commodity taxes t<sub>i</sub> (or regulated markups p<sub>i</sub> − c<sub>i</sub>) to maximize consumer and producer surplus subject to raising a required revenue target R.

**Problem.** With independent demands, the optimal Ramsey tax satisfies the inverse-elasticity rule: (p<sub>i</sub> − c<sub>i</sub>)/p<sub>i</sub> = −(λ/(1 + λ))/ε<sub>i</sub>, taxing more inelastic goods at higher percentage rates.

**How the definition helps.** Using Roy's identity on the indirect-utility Lagrangian equates each good's marginal deadweight loss to λ times its marginal revenue (our own). Writing marginal revenue in elasticity coordinates divides out price and isolates the proportional markup as a constant multiple of 1/\|ε<sub>i</sub>\| (our own).

**Wikipedia:** [Ramsey problem](https://en.wikipedia.org/wiki/Ramsey_problem). It says: “Under Ramsey pricing, the price markup over marginal cost is inversely related to the price elasticity of demand and the price elasticity of supply:”

**Sources:**

- F. P. Ramsey, A contribution to the theory of taxation, Econ. J. 37 (1927), 47–61

### Garbling compares statistical experiments across all decision problems

**Remember:** If signal B adds state-free noise to signal A, A's user can simulate B and never do worse.

*True by definition.* Rank \#10841. MSC 91B44 (Economics of information). arXiv econ.TH. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An experiment is a signal whose distribution depends on a hidden state. One finite experiment is a garbling of another if its signal can be produced from the other's signal by a randomized map. The map must be the same in every state.

**Problem.** If one finite experiment is a garbling of another, the original yields at least as much optimal expected utility in every finite decision problem.

**How the definition helps.** Whoever sees the original signal can run the randomized map and then use any strategy for the garbled signal (our own). This gives the same action distribution and payoff in every state, so the best strategy for the original signal does at least as well (our own).

**Wikipedia:** [Blackwell's informativeness theorem](https://en.wikipedia.org/wiki/Blackwell%27s_informativeness_theorem). It says: “Intuitively, garbling is a way of adding "noise" to an information structure, such that the garbled information structure is considered to be less informative.”

**Sources:** none listed.

### Maximal balanced-growth rays act as turnpikes for long-horizon optimal paths

**Remember:** Evaluating paths in von Neumann shadow prices penalizes every period spent off the fastest growth ray.

*Makes the theorem clean to state or prove.* Rank \#10879. MSC 91B66 (Multisectoral models in economics), 91B62. arXiv econ.TH, math.OC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In a multisectoral capital-accumulation model, the von Neumann ray is the unique balanced-growth direction k\* achieving the maximum sustainable expansion rate α\*, supported by dual shadow prices p\* with p\*·k<sub>t+1</sub> ≤ α\* p\*·k<sub>t</sub> for every feasible step.

**Problem.** Turnpike theorems prove that for any sufficiently long horizon T, an optimal capital accumulation path between arbitrary start and target stocks spends all but a bounded number of periods arbitrarily close to the von Neumann ray.

**How the definition helps.** Evaluating feasible transitions at the supporting von Neumann prices p\* creates a strict value-loss penalty δ(k<sub>t</sub>) &gt; 0 whenever k<sub>t</sub> strays outside a cone around the ray (our own). Since an alternative path can jump onto the ray and back in bounded time, total value loss is bounded independently of T, capping the periods spent off the turnpike (our own).

**Wikipedia:** [Turnpike theory](https://en.wikipedia.org/wiki/Turnpike_theory). It says: “In the context of a macroeconomic exogenous growth model, for example, it says that if an infinite optimal path is calculated, and an economic planner wishes to move an economy from one level of capital to another, as long as the planner has sufficient time, the most efficient path is to quickly move the level of capital stock to a level close to the infinite optimal path,”

**Sources:**

- R. Dorfman, P. A. Samuelson, and R. M. Solow, Linear Programming and Economic Analysis (1958)

### Idiosyncratic income risk with borrowing limits lowers equilibrium interest rates

**Remember:** Uninsurable income risk with borrowing limits drives precautionary saving that forces equilibrium r &lt; ρ.

*Makes the theorem clean to state or prove.* Rank \#10914. MSC 91B69 (Heterogeneous agent models), 91B51. arXiv econ.TH, econ.GN. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** In a heterogeneous-agent Bewley–Huggett–Aiyagari economy, a continuum of households face uninsurable idiosyncratic income shocks and a borrowing constraint a ≥ b, choosing consumption and buffer-stock savings so that a stationary invariant wealth distribution clears the asset market.

**Problem.** In any stationary equilibrium with uninsurable income risk and prudent utility, the equilibrium real interest rate r lies strictly below the subjective discount rate ρ, because households accumulate unbounded precautionary assets as r approaches ρ.

**How the definition helps.** Under the borrowing limit, the Euler inequality u'(c<sub>t</sub>) ≥ β(1 + r) E<sub>t</sub>\[u'(c<sub>t+1</sub>)\] turns marginal utility into a nonnegative supermartingale whenever β(1 + r) ≥ 1 (our own). By the martingale convergence theorem, consumption and assets would diverge to infinity, forcing r &lt; ρ to keep aggregate asset demand finite (our own).

**Wikipedia:** [Heterogeneity in economics](https://en.wikipedia.org/wiki/Heterogeneity_in_economics). It says: “For example, a macroeconomic model in which consumers are assumed to differ from one another is said to have heterogeneous agents.”

**Sources:**

- S. R. Aiyagari, Uninsured idiosyncratic risk and aggregate saving, Q. J. Econ. 109 (1994), 659–684

### Support functions make firm profit convex in prices

**Remember:** Writing profit as sup p·y over production Y makes it a supremum of linear maps, hence convex.

*True by definition.* Rank \#11359. MSC 91B38 (Production theory, theory of the firm), 52A41. arXiv econ.TH, math.OC. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The profit function of a production set Y sends prices p to the supremum of p·y over all feasible net output vectors y in Y. This is the support function of Y, and no maximizer need exist.

**Problem.** The profit function is convex and positively homogeneous in prices. If profit-maximizing plans y(p) and y(q) exist, then (p − q)·(y(p) − y(q)) ≥ 0.

**How the definition helps.** Profit is a supremum of functions p·y that are linear in p, so it is convex. Scaling p by a positive constant scales every p·y, and so the supremum, by the same constant. For the supply inequality, p·y(p) ≥ p·y(q) and q·y(q) ≥ q·y(p), and adding them gives the result (our own).

**Wikipedia:** [Support function](https://en.wikipedia.org/wiki/Support_function), [Hotelling's lemma](https://en.wikipedia.org/wiki/Hotelling%27s_lemma). It says: “It follows directly from its definition that the support function is positive homogeneous”

**Sources:** none listed.

### Gross substitutes guarantee Walrasian equilibria for indivisible goods

**Remember:** When raising some prices preserves demand for unchanged items, ascending prices reach equilibrium.

*Makes the theorem clean to state or prove.* Rank \#12110. MSC 91B50 (General equilibrium theory). arXiv econ.TH. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A buyer's best bundle maximizes value minus total price. A valuation has gross substitutes if, after any price increases, every formerly best bundle has some new best bundle that keeps all its items whose prices did not change.

**Problem.** Suppose finitely many buyers have gross substitutes valuations for finitely many distinct goods, and adding goods never lowers value. Some nonnegative item prices let each buyer receive a best bundle, with each unassigned item priced at zero.

**How the definition helps.** Gross substitutes means that raising the prices of over-demanded items never removes demand for the others, which lets the Kelso–Crawford ascending process reach equilibrium prices (our own). Without it, three buyers who each value a different pair of three items at one admit no equilibrium (our own).

**Wikipedia:** [Gross substitutes (indivisible items)](https://en.wikipedia.org/wiki/Gross_substitutes_%28indivisible_items%29). It says: “The GS property means that when the price of some items increases, the demand for other items does not decrease.”

**Sources:**

- [Faruk Gul, Ennio Stacchetti. Walrasian Equilibrium with Gross Substitutes (1999).](https://doi.org/10.1006/jeth.1999.2531)

### Envy-freeness up to one item always exists for indivisible goods

**Remember:** Forgiving one item of envy lets envy-cycle elimination allocate every good without creating blocks.

*Rules out counterexamples.* Rank \#12344. MSC 91B32 (Resource and cost allocation (including fair division, apportionment, etc.)), 91A68. arXiv cs.GT, econ.TH. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An allocation of indivisible goods is envy-free up to one item if any envy of one agent for another ends when some one good is removed from the other's bundle. Here an agent envies another if she strictly prefers the other's bundle to her own.

**Problem.** For indivisible goods and monotone utilities, an allocation of all items that is envy-free up to one item always exists, although an envy-free one need not.

**How the definition helps.** Hand out the goods one at a time, each to an agent whom nobody envies. Any envy of that agent then ends when the new good is removed (our own). If everyone is envied, some agents envy each other in a cycle, and passing bundles around the cycle restores an unenvied agent (our own). Envy-freeness itself can fail: with one good and two agents who both want it, every allocation causes envy (our own).

**Wikipedia:** [Envy-free item allocation](https://en.wikipedia.org/wiki/Envy-free_item_allocation). It says: “An EF1 allocation always exists and can be found efficiently by various procedures”

**Sources:**

- [Lipton, R. J.; Markakis, E.; Mossel, E.; Saberi, A. (2004). On approximately fair allocations of indivisible goods. Proc. 5th ACM Conference on Electronic Commerce, 125–131.](https://doi.org/10.1145/988772.988792)
- [Budish, E. (2011). The combinatorial assignment problem: approximate competitive equilibrium from equal incomes. Journal of Political Economy 119(6), 1061–1103.](https://doi.org/10.1086/664613)

### Strictly proper scoring rules make honest probability forecasts uniquely optimal

**Remember:** Supporting planes of a strictly convex potential define strictly proper rules where truth uniquely wins.

*True by definition.* Rank \#12361. MSC 91B44 (Economics of information), 91B06, 97D60. arXiv econ.TH, stat.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A scoring rule S(p, y) rewards a probabilistic forecast p after outcome y occurs. It is strictly proper if the expected score E<sub>q</sub>\[S(p, Y)\] under true distribution q is uniquely maximized at p = q.

**Problem.** Savage's characterization: a scoring rule is proper if and only if its expected score function G(q) = E<sub>q</sub>\[S(q, Y)\] is convex and each report p defines a supporting hyperplane to G at p (strictly convex for strict propriety).

**How the definition helps.** Viewing S(p, ·) as a subgradient of convex G makes G(q) − E<sub>q</sub>\[S(p, Y)\] a nonnegative Bregman divergence (our own). Thus strict convexity of G immediately makes honest reporting p = q the unique optimum (our own).

**Wikipedia:** [Scoring rule](https://en.wikipedia.org/wiki/Scoring_rule). It says: “Scoring rules that are (strictly) proper are proven to have the lowest expected score if the predicted distribution equals the underlying distribution of the target variable.”

**Sources:**

- L. J. Savage, Elicitation of personal probabilities and expectations, Journal of the American Statistical Association 66 (1971), 783–801
- T. Gneiting and A. E. Raftery, Strictly proper scoring rules, prediction, and estimation, JASA 102 (2007), 359–378

### Budget sets make indirect utility homogeneous and quasiconvex

**Remember:** Defining v(p, w) over p·x ≤ w makes price-income scaling invariant and mixtures sublevel-contained.

*True by definition.* Rank \#12550. MSC 91B42 (Consumer behavior, demand theory), 91B16. arXiv econ.TH. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The indirect utility v(p, w) at prices p and income w is the supremum of utility over the budget set, the bundles x with p·x ≤ w.

**Problem.** Scaling prices and income together by a positive number leaves indirect utility unchanged. Indirect utility is quasiconvex in prices and income, so its value at a mixture is at most the larger endpoint value.

**How the definition helps.** Scaling p and w together leaves the budget set unchanged, so v is unchanged. For quasiconvexity, a bundle affordable at a mixture of two price–income pairs is affordable at one of them (our own). Otherwise its cost exceeds income at both, and therefore at the mixture (our own).

**Wikipedia:** [Indirect utility function](https://en.wikipedia.org/wiki/Indirect_utility_function). It says: “if prices and income are all multiplied by a given constant the same bundle of consumption represents a maximum, so optimal utility does not change”

**Sources:** none listed.

### Positive utility weights certify fractional Pareto efficiency

**Remember:** Fractional shares make feasible utilities a polytope, equating Pareto optima to weighted sums.

*Rules out counterexamples.* Rank \#12567. MSC 91B32 (Resource and cost allocation (including fair division, apportionment, etc.)). arXiv econ.TH. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** With additive item values, an allocation is fractionally Pareto efficient if no allocation, even one that splits items, helps someone without hurting anyone. An agent values a fraction of an item at that fraction of the item's value.

**Problem.** An allocation of finitely many goods with additive values is fractionally Pareto efficient exactly when it maximizes some strictly positive weighted sum of utilities over all allocations, split or not.

**How the definition helps.** Splitting makes the reachable utility vectors a polytope, and there every Pareto-efficient point maximizes a strictly positive weighted sum (our own). Conversely, a maximizer of such a sum cannot be Pareto improved (our own). For example, Alice values goods 1 and 2 at 3 and 2, George at 4 and 1, and Alice holds good 1 and George good 2 (our own). No whole-item change helps one without hurting the other, but splitting good 1 equally and giving Alice good 2 raises both utilities (our own).

**Wikipedia:** [Pareto efficiency](https://en.wikipedia.org/wiki/Pareto_efficiency). It says: “it is not Pareto dominated even by an allocation in which some items are split between agents.”

**Sources:**

- [Siddharth Barman, Sanath Kumar Krishnamurthy, Rohit Vaish. Finding Fair and Efficient Allocations (2018).](https://doi.org/10.1145/3219166.3219176)

### Equal budgets rule out envy at competitive equilibrium

**Remember:** Under common prices and equal budgets, everyone could afford any rival's bundle, so nobody envies.

*Rules out counterexamples.* Rank \#12704. MSC 91B32 (Resource and cost allocation (including fair division, apportionment, etc.)), 91B50, 91B15. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An allocation is envy-free if no buyer strictly prefers another buyer's bundle. In a competitive equilibrium with equal incomes, all buyers face the same prices and have the same budget. Each buyer gets a best bundle among those that she can afford.

**Problem.** Every competitive equilibrium with equal incomes is envy-free.

**How the definition helps.** Each buyer could afford any other buyer's bundle and chose her own as best, so she envies no one. Our own example: with one divisible good at price one and budgets one and two, the poorer buyer envies the richer one if both prefer more.

**Wikipedia:** [Competitive equilibrium](https://en.wikipedia.org/wiki/Competitive_equilibrium), [Efficient envy-free division](https://en.wikipedia.org/wiki/Efficient_envy-free_division). It says: “Furthermore, by Varian's theorems, a CE allocation in which all agents have the same income is also envy-free.”

**Sources:**

- [Hal R. Varian, Equity, envy, and efficiency, Journal of Economic Theory 9 (1974) 63–91](https://doi.org/10.1016/0022-0531(74)90075-1)

### Strict housing preferences make the Top Trading Cycles core unique

**Remember:** With strict rankings, each top-choice cycle must trade internally, fixing a unique strict-core outcome.

*Rules out counterexamples.* Rank \#12719. MSC 91B32 (Resource and cost allocation (including fair division, apportionment, etc.)). arXiv econ.TH. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Each person owns one house and ranks the houses. A group blocks an assignment if it can reassign its members' original houses so that one member is better off and none is worse off. The strict core is the set of assignments that no group blocks.

**Problem.** With finitely many owners and strict rankings, the strict core has exactly one assignment, the one found by top trading cycles. In each round, owners point to the owners of their favorite remaining houses, trade along the resulting cycles, and leave.

**How the definition helps.** Owners in a top-choice cycle can each get their favorite house by trading among themselves, so every strict-core assignment gives them those houses (our own). Removing them and repeating forces each later round, and one checks that the resulting assignment is unblocked (our own). With ties, two owners indifferent between their houses can swap or not, and both assignments are in the strict core (our own).

**Wikipedia:** [Top trading cycle](https://en.wikipedia.org/wiki/Top_trading_cycle). It says: “Moreover, with strict preferences, there is a unique core-stable allocation, and it is the one found by TTC.”

**Sources:**

- [Lloyd Shapley, Herbert Scarf. On cores and indivisibility (1974).](https://doi.org/10.1016/0304-4068(74)90033-0)
- [Alvin E. Roth, Andrew Postlewaite. Weak versus strong domination in a market with indivisible goods (1977).](https://doi.org/10.1016/0304-4068(77)90004-0)

### Conditional certainty equivalents compose by the tower property

**Remember:** Defining conditional certainty equivalent via u⁻¹(E\[u(X)\|F\]) turns iterated evaluation into the tower property.

*True by definition.* Rank \#12828. MSC 91B06 (Decision theory). arXiv econ.TH. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Fix a continuous, strictly increasing utility u. Given some information, the conditional certainty equivalent of a bounded risky payoff X is the unique amount, known from that information, whose utility equals E\[u(X) \| that information\].

**Problem.** Compute a certainty equivalent with finer information, then compute its certainty equivalent with coarser information. The result equals the certainty equivalent computed directly with coarser information.

**How the definition helps.** In utility terms each certainty equivalent is a conditional expectation of u(X), so composing two of them is the tower property of conditional expectation (our own). Strict increase of u makes equal utilities give equal amounts (our own).

**Paper or page:** [On conditioning and consistency for nonlinear functionals](https://arxiv.org/abs/2401.09054v2). It says: “is a family of time consistent conditional nonlinear expectations”

**Sources:**

- [Edoardo Berton, Alessandro Doldi, Marco Maggis. On conditioning and consistency for nonlinear functionals (2024).](https://arxiv.org/abs/2401.09054v2)

### Constant perception thresholds characterize Luce's semiorders via forbidden patterns

**Remember:** Forbidding two 4-element suborders (2+2 and 3+1) characterizes nontransitive-indifference threshold orders.

*Rules out counterexamples.* Rank \#11394. MSC 91C05 (Measurement theory in the social and behavioral sciences), 06A06. arXiv math.CO, econ.TH. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A semiorder is a strict partial order ≻ on X that models a constant just-noticeable threshold: it forbids both the 2+2 suborder (two incomparable pairs of chains) and the 3+1 suborder (a three-element chain incomparable to a fourth item).

**Problem.** The Scott–Suppes theorem proves that a finite strict partial order is a semiorder if and only if there is a utility function u : X → ℝ such that x ≻ y exactly when u(x) &gt; u(y) + 1.

**How the definition helps.** Replacing strict transitivity of indifference with the two four-item axioms lets items within threshold 1 tie without forcing global ties (like 400 vs 401 vs 402 grains of sugar) (our own). Forbidding 2+2 and 3+1 forces induced weak-order intervals to have uniform width 1 (our own).

**Wikipedia:** [Semiorder](https://en.wikipedia.org/wiki/Semiorder). It says: “Semiorders were introduced and applied in mathematical psychology by Duncan Luce (1956) as a model of human preference. They generalize strict weak orderings, in which items with equal scores may be tied but there is no margin of error. They are a special case of partial orders and of interval orders, and can be characterized among the partial orders by additional axioms, or by two forbidden four-item suborders.”

**Sources:**

- D. Scott and P. Suppes, Foundational aspects of theories of measurement, J. Symbolic Logic 23 (1958), 113–128

### Conjoint cancellation axioms build additive scales without concatenation

**Remember:** Trade-off independence and double cancellation on two factors force an additive numerical scale φ₁(a) + φ₂(b).

*Makes the theorem clean to state or prove.* Rank \#13359. MSC 91C05 (Measurement theory in the social and behavioral sciences), 91E45. arXiv stat.OT, econ.TH. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In additive conjoint measurement, a weak order ≼ compares pairs (a, x) from two qualitative factors A × X. Independence requires each factor's ordering to hold regardless of the fixed level of the other, and double cancellation requires (a, y) ≼ (b, z) and (b, x) ≼ (c, y) to imply (a, x) ≼ (c, z).

**Problem.** Luce–Tukey theorem: under independence, double cancellation, solvability, and an Archimedean condition, there exist real interval scales φ<sub>1</sub> on A and φ<sub>2</sub> on X such that (a, x) ≼ (b, y) iff φ<sub>1</sub>(a) + φ<sub>2</sub>(x) ≤ φ<sub>1</sub>(b) + φ<sub>2</sub>(y).

**How the definition helps.** Double cancellation is the exact ordinal shadow of adding two real inequalities and canceling the shared middle terms (our own). Solvability then lets one factor act as a standard ruler to construct equally spaced steps on the other without any physical addition operation (our own).

**Wikipedia:** [Theory of conjoint measurement](https://en.wikipedia.org/wiki/Theory_of_conjoint_measurement). It says: “Hence the theory of conjoint measurement can be used to quantify attributes in empirical circumstances where it is not possible to combine the levels of the attributes using a side-by-side operation or concatenation.”

**Sources:**

- R. D. Luce and J. W. Tukey, Simultaneous conjoint measurement: a new type of fundamental measurement, Journal of Mathematical Psychology 1 (1964), 1–27
- G. Debreu, Topological methods in cardinal utility theory, in Mathematical Methods in the Social Sciences (1960)

### Additive log-odds make raw test score a sufficient statistic in the Rasch model

**Remember:** Setting logit P(X<sub>ni</sub>=1) = θ<sub>n</sub> − b<sub>i</sub> makes raw test scores sufficient statistics separating ability and item.

*True by definition.* Rank \#7442. MSC 91E45 (Measurement and performance in psychology), 62P15, 97D60. arXiv stat.ME, stat.OT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the dichotomous Rasch model, the probability that examinee n of ability θ<sub>n</sub> answers item i of difficulty b<sub>i</sub> correctly is P(X<sub>ni</sub> = 1) = e<sup>θ<sub>n</sub> − b<sub>i</sub></sup> / (1 + e<sup>θ<sub>n</sub> − b<sub>i</sub></sup>), so log-odds are purely additive in θ<sub>n</sub> − b<sub>i</sub>.

**Problem.** Because the unweighted total score r<sub>n</sub> = ∑i X{ni} is a minimal sufficient statistic for θ<sub>n</sub>, conditioning on total scores eliminates all person abilities θ<sub>n</sub> and yields consistent conditional maximum-likelihood estimates of item difficulties (specific objectivity).

**How the definition helps.** Multiplying item probabilities across an examinee produces a numerator exp(θ<sub>n</sub> ∑i x{ni} − ∑<sub>i</sub> b<sub>i</sub> x<sub>ni</sub>), factoring immediately into the canonical exponential family with natural parameter θ<sub>n</sub> and sufficient statistic ∑i x{ni} (our own). Conditioning on ∑i x{ni} cancels θ<sub>n</sub> identically (our own).

**Wikipedia:** [Rasch model](https://en.wikipedia.org/wiki/Rasch_model). It says: “The Rasch model, named after Georg Rasch, is a psychometric model for analyzing categorical data, such as answers to questions on a reading assessment or questionnaire responses, as a function of the trade-off between the respondent's abilities, attitudes, or personality traits, and the item difficulty.”

**Sources:**

- G. Rasch, Probabilistic Models for Some Intelligence and Attainment Tests (1960)

### Bootstrapped prediction errors unify conditioning with temporal difference learning

**Remember:** Bootstrapping TD error δ<sub>t</sub> = r<sub>t</sub> + γV(s<sub>t+1</sub>) − V(s<sub>t</sub>) updates values online to Bellman fixed points.

*True by definition.* Rank \#8390. MSC 91E40 (Memory and learning in psychology), 68T05. arXiv q-bio.NC, cs.LG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In Sutton and Barto's temporal difference (TD) learning model of sequential conditioning, the value estimate V(s<sub>t</sub>) updates at every time step using the bootstrapped TD prediction error δ<sub>t</sub> = r<sub>t</sub> + γ V(s<sub>t+1</sub>) − V(s<sub>t</sub>): V(s<sub>t</sub>) ← V(s<sub>t</sub>) + α δ<sub>t</sub>.

**Problem.** Unlike trial-level Rescorla–Wagner updates, TD(0) converges with probability one to the true discounted value function of a Markov reward process and predicts both second-order conditioning and the backward shift of dopamine bursts from reward to earliest predictive cue.

**How the definition helps.** Replacing the final outcome with the one-step target r<sub>t</sub> + γ V(s<sub>t+1</sub>) turns the Bellman consistency equation V(s) = E\[r + γ V(s')\] into a stochastic approximation root-finding update (our own). Expected error E\[δ<sub>t</sub>\] vanishes precisely at the true value function (our own).

**Wikipedia:** [Temporal difference learning](https://en.wikipedia.org/wiki/Temporal_difference_learning). It says: “While Monte Carlo methods only adjust their estimates once the outcome is known, TD methods adjust predictions to match later, more-accurate predictions about the future, before the outcome is known.”

**Sources:**

- R. S. Sutton, Learning to predict by the methods of temporal differences, Machine Learning 3 (1988), 9–44

### Absorbing-barrier drift diffusion links two-choice accuracy and reaction times

**Remember:** Drifting Brownian motion between barriers ±a yields closed-form two-choice accuracy and reaction time.

*Makes the theorem clean to state or prove.* Rank \#9487. MSC 91E10 (Cognitive psychology), 60J65. arXiv q-bio.NC, math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Ratcliff's drift-diffusion model for two-alternative forced choice (2AFC), accumulated noisy evidence follows dX<sub>t</sub> = v dt + σ dW<sub>t</sub> starting at z ∈ (−a, a), triggering choice A or B upon first hitting +a or −a.

**Problem.** By the martingale optional-stopping theorem, error probability equals 1 / (1 + e<sup>2va/σ<sup>2</sup></sup>) (for symmetric start z = 0) and mean decision time is (a/v) tanh(va/σ<sup>2</sup>), implementing the optimal continuous-time sequential probability ratio test.

**How the definition helps.** Because exp(−2v X<sub>t</sub> / σ<sup>2</sup>) and X<sub>t</sub> − vt are martingales, evaluating them at the absorbing stopping time τ yields both hitting probability and mean reaction time in two lines without solving the Fokker–Planck PDE (our own).

**Wikipedia:** [Two-alternative forced choice](https://en.wikipedia.org/wiki/Two-alternative_forced_choice). It says: “The drift-diffusion model (DDM) is a well defined model, that is proposed to implement an optimal decision policy for 2AFC. It is the continuous analog of a random walk model.”

**Sources:**

- R. Ratcliff, A theory of memory retrieval, Psychological Review 85 (1978), 59–108

### Union-closed knowledge states turn adaptive skill assessment into an antimatroid

**Remember:** Closing mastery sets under unions and single-step fringes yields a learning space for adaptive testing.

*Makes the theorem clean to state or prove.* Rank \#12124. MSC 91E10 (Cognitive psychology), 06A07. arXiv math.CO, cs.AI. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A knowledge space over a finite domain Q of problems is a family K of feasible mastery subsets (knowledge states) containing ∅ and Q that is closed under arbitrary unions; adding well-gradedness (learning one item at a time) yields a learning space (antimatroid).

**Problem.** Birkhoff–Doignon–Falmagne representation proves that union-closed knowledge spaces are in bijection with surmise systems (prerequisite AND/OR clauses), and every state in a learning space is uniquely characterized by its inner and outer fringes.

**How the definition helps.** Closure under unions ensures that every problem q has a minimal family of prerequisite clauses needed before q can be mastered (our own). Well-gradedness then gives every learner an explicit outer fringe of next-learnable problems, making adaptive testing efficient (our own).

**Wikipedia:** [Knowledge space](https://en.wikipedia.org/wiki/Knowledge_space). It says: “In mathematical psychology and education theory, a knowledge space is a combinatorial structure used to formulate mathematical models describing the progression of a human learner. Knowledge spaces were introduced in 1985 by Jean-Paul Doignon and Jean-Claude Falmagne,”

**Sources:**

- J.-P. Doignon and J.-C. Falmagne, Knowledge Spaces (1999)

### Multidimensional Euclidean voting lets majority cycles reach any policy point

**Remember:** In ℝ<sup>d</sup> (d ≥ 2) without Plott symmetry, median hyperplanes miss a common point so majority cycles span ℝ<sup>d</sup>.

*Rules out counterexamples.* Rank \#7488. MSC 91F10 (History, political science), 91B12. arXiv econ.TH, cs.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In multidimensional spatial voting, voters have Euclidean ideal points x<sub>1</sub>, ..., x<sub>n</sub> ∈ ℝ<sup>d</sup> (d ≥ 2) and prefer whichever policy is closer to their ideal point; a Plott radial-symmetry point has every line through it dividing other voters into equal halves.

**Problem.** The McKelvey–Schofield chaos theorem proves that whenever no Condorcet equilibrium exists (generic for d ≥ 2), for any starting policy a and target policy b in ℝ<sup>d</sup> there is a finite sequence of majority-preferred steps leading from a to b.

**How the definition helps.** Because the gradient of majority preference rotates around the space whenever median hyperplanes fail to intersect at one point, each majority vote can step outward along spiral chords (our own). Consequently, an agenda-setter choosing pairwise votes can steer majority rule to any outcome whatsoever (our own).

**Wikipedia:** [McKelvey–Schofield chaos theorem](https://en.wikipedia.org/wiki/McKelvey%E2%80%93Schofield_chaos_theorem). It says: “There will in most cases be no Condorcet winner and any policy can be enacted through a sequence of votes, regardless of the original policy. This means that adding more policies and changing the order of votes ("agenda manipulation") can be used to arbitrarily pick the”

**Sources:**

- R. D. McKelvey, Intransitivities in multidimensional voting models and some implications for agenda control, J. Econ. Theory 12 (1976), 472–482

### Homomorphisms from syntax to typed lambda calculus formalize compositional semantics

**Remember:** Defining semantics as a homomorphism from syntax to typed lambda terms makes compositionality exact.

*True by definition.* Rank \#9523. MSC 91F20 (Linguistics), 03B40. arXiv cs.CL, math.LO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Montague grammar, natural-language syntax is an algebra of expressions built by syntactic rules, and semantics is an algebra of higher-order intensional typed lambda-calculus denotations; interpretation is a homomorphism mapping each syntactic operation to a semantic function application.

**Problem.** Because interpretation is a homomorphism, the meaning of every complex sentence is uniquely determined by the meanings of its lexical parts and its syntactic derivation tree (Frege's principle of compositionality), resolving quantifier scope via type-raising.

**How the definition helps.** Modeling noun phrases uniformly as generalized quantifiers of type ⟨⟨e, t⟩, t⟩ lets both proper names and quantified phrases ('every student') combine with predicates by a single function-application rule (our own). Homomorphic translation guarantees every well-formed syntactic tree receives a canonical logical form (our own).

**Wikipedia:** [Montague grammar](https://en.wikipedia.org/wiki/Montague_grammar). It says: “The Montague grammar is based on mathematical logic, especially higher-order predicate logic and lambda calculus, and makes use of the notions of intensional logic, via Kripke models.”

**Sources:**

- R. Montague, Universal grammar, Theoria 36 (1970), 373–398

### Continuous delta hedging eliminates Brownian noise to give the Black–Scholes PDE

**Remember:** Holding Δ = ∂V/∂S shares cancels the dW<sub>t</sub> term in V − ΔS, forcing the riskless portfolio to earn r and obey a PDE.

*True by definition.* Rank \#1820. MSC 91G20 (Derivative securities (option pricing, hedging, etc.)), 60H10, 35Q91. arXiv q-fin.PR, math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a derivative price V(t, S) on a geometric Brownian stock S with volatility σ, its delta is Δ = ∂V/∂S. A delta-hedged portfolio holds the derivative minus Δ shares of stock, neutralizing instantaneous exposure to dS.

**Problem.** Black–Scholes–Merton equation: in a frictionless market with constant risk-free rate r, V satisfies ∂V/∂t + ½ σ² S² ∂²V/∂S² + r S ∂V/∂S − r V = 0, independent of the stock's expected return μ.

**How the definition helps.** By Itô's lemma, choosing stock weight Δ = ∂V/∂S cancels the random dW<sub>t</sub> term (and with it the drift μ) from d(V − ΔS) (our own). An instantaneously riskless portfolio must earn the risk-free rate r(V − ΔS) dt to prevent arbitrage, yielding the deterministic PDE directly (our own).

**Wikipedia:** [Black–Scholes equation](https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_equation). It says: “The key financial insight behind the equation is that, under the model assumption of a frictionless market, one can perfectly hedge the option by buying and selling the underlying asset in just the right way and consequently “eliminate risk”.”

**Sources:**

- F. Black and M. Scholes, The pricing of options and corporate liabilities, Journal of Political Economy 81 (1973), 637–654
- R. C. Merton, Theory of rational option pricing, Bell Journal of Economics and Management Science 4 (1973), 141–183

### Sklar's copula separates marginal asset distributions from their tail dependence

**Remember:** Mapping marginals to Uniform\[0, 1\] isolates dependence into a copula C with F(x) = C(F<sub>1</sub>(x<sub>1</sub>), ..., F<sub>d</sub>(x<sub>d</sub>)).

*Makes the theorem clean to state or prove.* Rank \#4228. MSC 91G80 (Financial applications of other theories), 62H05. arXiv q-fin.RM, math.PR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A d-dimensional copula C : \[0, 1\]<sup>d</sup> → \[0, 1\] is a multivariate cumulative distribution function whose one-dimensional marginals are all uniform on \[0, 1\].

**Problem.** Sklar's theorem proves that every joint distribution F with marginals F<sub>1</sub>, ..., F<sub>d</sub> factors as F(x<sub>1</sub>, ..., x<sub>d</sub>) = C(F<sub>1</sub>(x<sub>1</sub>), ..., F<sub>d</sub>(x<sub>d</sub>)) for a copula C (unique on the product of marginal ranges), invariant under strictly increasing transformations of each variable.

**How the definition helps.** Passing each coordinate through its probability integral transform U<sub>i</sub> = F<sub>i</sub>(X<sub>i</sub>) strips away individual marginal shapes while preserving rank order and tail co-movements (our own). In credit and risk modeling, this lets heavy-tailed marginals and joint crash dependence be modeled and estimated independently (our own).

**Wikipedia:** [Copula (statistics)](https://en.wikipedia.org/wiki/Copula_%28statistics%29). It says: “Sklar's theorem states that any multivariate joint distribution can be written in terms of univariate marginal distribution functions and a copula which describes the dependence structure between the variables.”

**Sources:**

- A. Sklar, Fonctions de répartition à n dimensions et leurs marges, Publ. Inst. Stat. Univ. Paris 8 (1959), 229–231

### Worst-case reweighted averages make expected shortfall subadditive

**Remember:** Writing expected shortfall as sup E\[ZX\] over bounded densities makes subadditivity a one-line sum.

*True by definition.* Rank \#5713. MSC 91G70 (Statistical methods; risk measures). arXiv q-fin.RM. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Fix a tail fraction α in (0,1). Expected shortfall of a loss X is its worst reweighted average, the maximum of E\[ZX\] over random weights Z with 0 ≤ Z ≤ 1/α and E\[Z\] = 1. This equals the average of the worst α fraction of losses, with just enough mass taken at a tied cutoff.

**Problem.** For two integrable losses, expected shortfall of their sum is at most the sum of their expected shortfalls.

**How the definition helps.** Take the best weights Z for X + Y; then E\[Z(X + Y)\] = E\[ZX\] + E\[ZY\], and each term is at most its own maximum (our own). Value at risk fails this: two independent losses, each one with probability 4% and zero otherwise, have 95th percentile zero, but their sum has 95th percentile one (our own).

**Wikipedia:** [Value at risk](https://en.wikipedia.org/wiki/Value_at_risk). It says: “VaR of a combined portfolio can be larger than the sum of the VaRs of its components.”

**Paper or page:** [An elementary proof of the dual representation of Expected Shortfall](https://arxiv.org/abs/2306.14506v1). It says: “In particular, ESα is subadditive, i.e., for all X,Y ∈ L¹, ESα(X + Y) ≤ ESα(X) + ESα(Y).”

**Sources:**

- [Herdegen and Munari, An elementary proof of the dual representation of Expected Shortfall (2023)](https://doi.org/10.1007/s11579-023-00346-8)

### Reweighting by a positive numeraire preserves martingale pricing

**Remember:** Tilting measure by a traded numeraire cancels the unit change so asset ratios stay martingales.

*True by definition.* Rank \#7531. MSC 91G30 (Interest rates, asset pricing, etc. (stochastic models)). arXiv q-fin.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A numeraire is a strictly positive traded asset used as the unit for quoting prices. A change of numeraire reweights the pricing probability: each outcome gets weight equal to the numeraire's final discounted price divided by its initial discounted price. Here a discounted price is a price divided by the bank account.

**Problem.** Consider dividend-free assets over a fixed finite horizon whose discounted prices, including the numeraire's, are martingales: each equals its expected future value given current information. Under the reweighted probability, prices quoted in the numeraire are martingales too.

**How the definition helps.** In the conditional average of a price quoted in the numeraire, the weight cancels the division by the numeraire (our own). What remains is the original conditional average of the discounted price, divided by today's discounted numeraire, which is today's price in the numeraire (our own). The weight defines a probability because the discounted numeraire is a martingale, so the weight has expectation one (our own).

**Wikipedia:** [Numéraire](https://en.wikipedia.org/wiki/Num%C3%A9raire). It says: “Then it can be shown that S(t) is a martingale under Qᴺ when priced in terms of the new numéraire N(t):”

**Sources:**

- [Hélyette Geman, Nicole El Karoui, Jean-Charles Rochet. Changes of numéraire, changes of probability measure and option pricing (1995).](https://doi.org/10.2307/3215299)

### Interbank liability networks turn default cascades into a lattice fixed-point problem

**Remember:** Casting interbank clearing as monotone Φ(p) = min(p̄, e + Π'p) yields a unique fixed point via Tarski.

*Makes the theorem clean to state or prove.* Rank \#9553. MSC 91G45 (Financial networks (including contagion, systemic risk, regulation)), 47H10. arXiv q-fin.RM, q-fin.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In the Eisenberg–Noe financial network model of systemic risk, banks hold exogenous assets e<sub>i</sub> and owe interbank obligations p̄<sub>i</sub> distributed by relative liability matrix Π; a clearing payment vector satisfies limited liability and pro-rata priority: p = min(p̄, e + Π'p).

**Problem.** Because the clearing map Φ(p) = min(p̄, e + Π'p) is monotone on the complete lattice \[0, p̄\], a clearing payment vector always exists (unique under mild regularity) and is found monotonically by fictitious default iteration.

**How the definition helps.** Formulating mutual obligations as a monotone self-map on the bounded box \[0, p̄\] invokes the Knaster–Tarski fixed-point theorem in one step (our own). Iterating from full payment p̄ traces exact contagion waves of defaulting banks until convergence in at most n rounds (our own).

**Wikipedia:** [Systemic risk](https://en.wikipedia.org/wiki/Systemic_risk). It says: “It refers to the risks imposed by interlinkages and interdependencies in a system or market, where the failure of a single entity or cluster of entities can cause a cascading failure, which could potentially bankrupt or bring down the entire system or market.”

**Sources:**

- L. Eisenberg and T. H. Noe, Systemic risk in financial systems, Management Science 47 (2001), 236–249

### Esscher tilting picks an equivalent martingale measure in incomplete markets

**Remember:** Tilting a Lévy density by e<sup>hx</sup>/M(h) preserves independent increments and pins an arbitrage-free measure.

*True by definition.* Rank \#10104. MSC 91G80 (Financial applications of other theories), 91G05. arXiv q-fin.PR, math.PR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a random log-return X with density f(x) and moment generating function M(h) = E\[e<sup>h X</sup>\], the Esscher transform with parameter h defines the exponentially tilted density f(x; h) = e<sup>h x</sup> f(x) / M(h).

**Problem.** Gerber and Shiu's theorem proves that for any exponential Lévy asset model, choosing h\* so that M(h\* + 1)/M(h\*) = e<sup>r</sup> yields an equivalent martingale measure that preserves the Lévy structure and coincides with minimal relative-entropy pricing.

**How the definition helps.** Multiplying by the exponential factor e<sup>h x</sup>/M(h) factors cleanly across independent increments and leaves the cumulant generating function simply shifted by h (our own). Solving the single scalar equation E<sub>h</sub>\[e<sup>X</sup>\] = e<sup>r</sup> picks out a canonical arbitrage-free pricing measure even when jumps make markets incomplete (our own).

**Wikipedia:** [Esscher transform](https://en.wikipedia.org/wiki/Esscher_transform). It says: “In actuarial science, the Esscher transform (Gerber &amp; Shiu 1994) is a transform that takes a probability density f(x) and transforms it to a new probability density f(x; h) with a parameter h.”

**Sources:**

- H. U. Gerber and E. S. W. Shiu, Option pricing by Esscher transforms, Trans. Soc. Actuaries 46 (1994), 99–140

### Convex acceptance sets make induced capital requirements convex

**Remember:** Defining risk as infimum cash reaching a convex safe set directly yields convex capital requirements.

*True by definition.* Rank \#11420. MSC 91G70 (Statistical methods; risk measures). arXiv q-fin.RM. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** An acceptance set lists the safe financial positions and stays safe when a payoff increases. The capital required for a position is the infimum of the cash amounts which, added to it, make it safe, and a negative amount means a withdrawal.

**Problem.** Assume the capital requirement is finite for every position. A convex acceptance set gives a convex capital requirement.

**How the definition helps.** If X plus m and Y plus n are safe, convexity makes their mixture safe, so the mixed position needs at most the mixed cash amount (our own). Letting m and n approach their infima gives the convexity inequality for capital (our own).

**Paper or page:** [A note on the induction of comonotonic additive risk measures from acceptance sets](https://arxiv.org/abs/2307.04647v2). It says: “If A is convex, then ρₐ is convex.”

**Sources:** none listed.

### Quoting in the second asset turns exchange options into Black–Scholes calls

**Remember:** Dividing an exchange option by the second asset turns max(S<sub>1</sub> − S<sub>2</sub>, 0) into a strike-1 call on the price ratio.

*Makes the theorem clean to state or prove.* Rank \#11444. MSC 91G20 (Derivative securities (option pricing, hedging, etc.)). arXiv q-fin.PR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An exchange option lets its holder give one unit of the second asset for one unit of the first at expiry. Its price in units of the second asset is its money price divided by the second asset's price.

**Problem.** Assume two dividend-free assets follow correlated geometric Brownian motions with constant volatilities and correlation, in a frictionless market. Then the exchange option's price, in units of the second asset, is the Black–Scholes price of a call on the price ratio with exercise price one and zero interest.

**How the definition helps.** In units of the second asset, the payoff is max(ratio − 1, 0), a call on the price ratio with exercise price one (our own). Using the second asset as the unit gives a pricing probability under which the price ratio is a martingale (our own). The ratio is lognormal, with variance from both volatilities and their correlation, so the call formula with zero interest prices it (our own).

**Wikipedia:** [Margrabe's formula](https://en.wikipedia.org/wiki/Margrabe%27s_formula). It says: “has become a call option on the first asset (with its numeraire pricing) with a strike of 1 unit of the riskless asset.”

**Sources:**

- [William Margrabe. The Value of an Option to Exchange One Asset for Another (1978).](https://doi.org/10.1111/j.1540-6261.1978.tb03397.x)

### Integrated claim tails reduce Cramér–Lundberg ruin to a geometric series

**Remember:** Defining the integrated tail law F<sub>I</sub>(x) = (1/μ)∫₀ˣ(1−F) expresses ruin probability as a geometric compound sum.

*True by definition.* Rank \#12145. MSC 91G05 (Actuarial mathematics), 60K25. arXiv math.PR, q-fin.RM. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the Cramér–Lundberg risk model, surplus evolves as X<sub>t</sub> = x + ct − ∑<sub>i=1</sub><sup>N<sub>t</sub></sup> ξ<sub>i</sub> with Poisson claim rate λ, claim distribution F of mean μ, and positive safety loading c &gt; λμ. The integrated tail distribution is F<sub>I</sub>(x) = (1/μ) ∫<sub>0</sub><sup>x</sup> (1 − F(u)) du.

**Problem.** Pollaczek–Khinchine ruin formula: the probability of ultimate ruin ψ(x) equals (1 − ρ) ∑<sub>n=0</sub><sup>∞</sup> ρ<sup>n</sup> (1 − F<sub>I</sub><sup>\*n</sup>(x)) where ρ = λμ/c &lt; 1, matching the stationary waiting-time tail of an M/G/1 queue.

**How the definition helps.** Conditioning on the first drop below initial surplus x reveals a ladder-height drop with exact law F<sub>I</sub> and occurrence probability ρ = λμ/c (our own). By the strong Markov property, successive record lows are i.i.d. with law F<sub>I</sub> and geometrically distributed count, giving the exact series at once (our own).

**Wikipedia:** [Ruin theory](https://en.wikipedia.org/wiki/Ruin_theory). It says: “This can be computed exactly using the Pollaczek–Khinchine formula as (the ruin function here is equivalent to the tail function of the stationary distribution of waiting time in an M/G/1 queue)”

**Sources:**

- H. Cramér, On the Mathematical Theory of Risk, Skandia Jubilee Volume (1930)
- S. Asmussen and H. Albrecher, Ruin Probabilities, 2nd ed., World Scientific (2010)

### Viewing equity as a call option on firm assets prices risky debt

**Remember:** Limited liability gives equity max(V<sub>T</sub> − D, 0), reducing defaultable debt to Black–Scholes pricing.

*True by definition.* Rank \#12159. MSC 91G40 (Credit risk), 91G20. arXiv q-fin.PR, q-fin.RM. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Merton's structural credit model, a firm with asset value V<sub>t</sub> has a single zero-coupon debt of face value D due at T. By limited liability, equity pays E<sub>T</sub> = max(V<sub>T</sub> − D, 0) and risky debt pays B<sub>T</sub> = min(V<sub>T</sub>, D) = D − max(D − V<sub>T</sub>, 0).

**Problem.** Under geometric Brownian firm assets, corporate equity is priced identically to a European call option on firm assets struck at D, and credit spread equals the value of a protective put option.

**How the definition helps.** Recognizing limited liability as the call payoff max(V<sub>T</sub> − D, 0) reduces corporate credit risk to standard option pricing without inventing new machinery (our own). Put–call parity then decomposes risky debt into risk-free debt minus a default put option (our own).

**Wikipedia:** [Merton model](https://en.wikipedia.org/wiki/Merton_model). It says: “Equity is therefore equivalent to a European call option on the firm's assets with exercise price D, while risky debt is equivalent to default-free debt minus a European put option on the firm's assets.”

**Sources:**

- R. C. Merton, On the pricing of corporate debt: the risk structure of interest rates, Journal of Finance 29 (1974), 449–470

### Convex order tests whether two price laws admit a martingale

**Remember:** Comparing all convex expectations matches conditional Jensen, characterizing martingale couplings.

*Makes the theorem clean to state or prove.* Rank \#12845. MSC 91G15 (Financial markets), 91G20. arXiv q-fin.MF. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** One integrable law on ℝ lies below another in convex order if every convex function integrable under both has expectation no greater under the first. Roughly, the second law is a more spread-out version with the same mean (our own).

**Problem.** Take two distributions of a price on ℝ with finite first moments. They are the laws of X and Y for some martingale pair, E\[Y \| X\] = X, exactly when the first lies below the second in convex order.

**How the definition helps.** For a martingale, conditional Jensen's inequality gives E\[φ(X)\] ≤ E\[φ(Y)\] for every convex φ, so convex order is necessary. Strassen's theorem gives the converse by constructing a joint law with the required conditional mean.

**Paper or page:** [Convex Order and Arbitrage](https://arxiv.org/abs/2510.01599v1). It says: “The following are equivalent: The market is free of model-independent arbitrage. $\\mathcal{M}(\\mu ,\\nu ) \\neq \\emptyset $. $\\mu \\preceq \_c \\nu $.”

**Sources:**

- [Convex Order and Arbitrage](https://arxiv.org/abs/2510.01599v1)

### The numeraire portfolio maximizes expected log wealth

**Remember:** When every wealth ratio to benchmark V\* is a supermartingale, Jensen's inequality makes V\* log-optimal.

*True by definition.* Rank \#13090. MSC 91G10 (Portfolio theory), 91G15. arXiv q-fin.PM. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A numeraire portfolio is an attainable portfolio with strictly positive wealth against which no allowed wealth process grows on average. That is, each process divided by its wealth has conditional expected future ratio at most its current ratio.

**Problem.** Suppose a numeraire portfolio exists and has finite expected terminal log wealth. It maximizes expected terminal log wealth among positive portfolios with equal initial wealth and finite expected logarithms.

**How the definition helps.** By definition, another portfolio with the same initial wealth has expected terminal wealth ratio to the numeraire portfolio at most one (our own). By Jensen's inequality for the concave logarithm, its expected log ratio is at most log 1 = 0 (our own).

**Paper or page:** [Signature Methods in Stochastic Portfolio Theory](https://arxiv.org/abs/2310.02322v3). It says: “the numeraire portfolio is the log-optimal portfolio.”

**Sources:** none listed.

### Entropic risk adds across independent losses

**Remember:** Defining risk as ln(E\[exp(aX)\])/a turns independent product expectations into additive risk sums.

*True by definition.* Rank \#13237. MSC 91G70 (Statistical methods; risk measures). arXiv q-fin.RM. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For risk aversion a &gt; 0, the entropic risk of a loss X is the sure loss with the same expected exponential disutility. Solving for it gives ln(E\[exp(aX)\])/a, where E means expectation.

**Problem.** Entropic risk adds across independent losses when both use the same parameter and their exponential moments are finite.

**How the definition helps.** For independent losses, E\[exp(a(X + Y))\] is the product E\[exp(aX)\]·E\[exp(aY)\] (our own). The logarithm turns this product into a sum of the two risks (our own).

**Wikipedia:** [Entropic risk measure](https://en.wikipedia.org/wiki/Entropic_risk_measure). It says: “the entropic risk measure is a risk measure which depends on the risk aversion of the user through the exponential utility function.”

**Sources:** none listed.

### Geometric averaging keeps Asian option averages lognormal

**Remember:** Taking logs turns a geometric mean of lognormal prices into an arithmetic average of Gaussians.

*True by definition.* Rank \#13499. MSC 91G20 (Derivative securities (option pricing, hedging, etc.)). arXiv q-fin.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For positive prices S₁,…,Sₙ at n fixed dates, the geometric average is the positive nth root of S₁⋯Sₙ.

**Problem.** Assume the stock’s log price follows Brownian motion with constant drift and volatility under the pricing probability, with a constant interest rate. Then the geometric average at fixed dates is lognormal, meaning its logarithm is normally distributed.

**How the definition helps.** The logarithm of the geometric average is the ordinary average of the log prices (our own). Under these assumptions the log prices are jointly normal, so their average is normal, with mean and variance set by the dates (our own). This gives a closed-form price for a call option on the geometric average (our own).

**Wikipedia:** [Asian option](https://en.wikipedia.org/wiki/Asian_option). It says: “However, an exact result is easily obtained for Asian options with geometric averaging”

**Sources:**

- [A.G.Z. Kemna, A.C.F. Vorst. A pricing method for options based on average asset values (1990).](https://doi.org/10.1016/0378-4266(90)90039-5)

### Unraveling a Borel payoff set onto a clopen covering tree proves Borel determinacy

**Remember:** Lifting a game tree through a covering map that makes its Borel payoff clopen reduces Borel determinacy to closed games.

*Makes the theorem clean to state or prove.* Rank \#3158. MSC 91A44 (Games involving topology, set theory, or logic), 03E60. arXiv math.LO. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A covering of a Gale–Stewart game tree T is a larger game tree T̃ equipped with a map π: T̃ → T that lifts strategies in both directions while keeping a finite initial segment fixed. A payoff set A ⊂ \[T\] is unraveled if π⁻¹(A) becomes clopen in \[T̃\].

**Problem.** Martin's Borel determinacy theorem proves in ZFC that every infinite two-player perfect-information Gale–Stewart game with a Borel payoff set is determined, implying the perfect set and Baire properties for all Borel sets.

**How the definition helps.** Once a Borel payoff set is lifted to a clopen set on a covering tree, Gale–Stewart determinacy gives a winning strategy on T̃ immediately, and the covering axioms project it back to a winning strategy on T (our own). The deep work builds the unraveling cover inductively up the Borel hierarchy using iterated power sets (proven necessary by Harvey Friedman) (our own).

**Wikipedia:** [Borel determinacy theorem](https://en.wikipedia.org/wiki/Borel_determinacy_theorem). It says: “In descriptive set theory, the Borel determinacy theorem states that any Gale–Stewart game whose payoff set is a Borel set is determined, meaning that one of the two players will have a winning strategy for the game.”

**Sources:**

- Donald A. Martin, Borel determinacy, Annals of Mathematics 102 (1975)

### Coupling HJB and Fokker–Planck PDEs collapses N-player games into a mean-field system

**Remember:** Letting N → ∞ replaces N coupled Nash equations by one backward HJB PDE coupled to one forward Fokker–Planck PDE.

*Makes the theorem clean to state or prove.* Rank \#4552. MSC 91A16 (Mean field games (aspects of game theory)), 35Q89, 93A15. arXiv math.AP, math.OC. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A mean-field game replaces N symmetric interacting stochastic players by a single representative agent optimizing against a continuum population density m(t, x), where equilibrium requires m to be the law induced by the agent's own optimal control.

**Problem.** The Lasry–Lions / Huang–Malhamé–Caines framework characterizes Nash equilibria of symmetric large-population stochastic differential games via a coupled backward Hamilton–Jacobi–Bellman and forward Fokker–Planck PDE system, whose solutions yield ε<sub>N</sub>-Nash equilibria for finite N.

**How the definition helps.** Passing to the infinite-population limit makes each agent's effect on the empirical measure vanish, decoupling individual control into a single HJB equation while consistency of the population law gives the forward Fokker–Planck equation (our own). Existence, uniqueness (via Lasry–Lions monotonicity), and finite-N convergence via the master equation carry the analytical load (our own).

**Wikipedia:** [Mean-field game theory](https://en.wikipedia.org/wiki/Mean-field_game_theory). It says: “In other words, each agent acts according to his minimization or maximization problem taking into account other agents’ decisions and because their population is large we can assume the number of agents goes to infinity and a representative agent exists.”

**Sources:**

- Jean-Michel Lasry, Pierre-Louis Lions, Mean field games, Japanese Journal of Mathematics 2 (2007)
- Minyi Huang, Roland P. Malhamé, Peter E. Caines, Large population stochastic dynamic games, Comm. Inf. Syst. 6 (2006)

### Uniform value resolves undiscounted limit-average payoffs in finite stochastic games

**Remember:** Requiring one strategy pair be ε-optimal across all long horizons gives finite stochastic games a uniform value.

*Makes the theorem clean to state or prove.* Rank \#6033. MSC 91A15 (Stochastic games, stochastic differential games). arXiv math.PR, cs.GT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** An undiscounted two-player zero-sum stochastic game has uniform value v<sub>∞</sub> if for every ε &gt; 0 there exist a horizon N and strategy pair (σ, τ) that guarantee each player within ε of v<sub>∞</sub> in every n-stage average game simultaneously for all n ≥ N.

**Problem.** The Mertens–Neyman theorem proves that every finite two-player zero-sum stochastic game possesses a uniform value, equal to the common limit of both the n-stage values as n → ∞ and the λ-discounted values as λ → 0.

**How the definition helps.** Replacing fragile liminf/limsup stage averages with uniform ε-optimality across all sufficiently long horizons forces the finite-horizon and discounted values to agree and makes strategies robust to horizon length (our own). The hard work relies on Bewley–Kohlberg's Puiseux series expansion of discounted values and adaptive discount-factor tracking (our own).

**Wikipedia:** [Stochastic game](https://en.wikipedia.org/wiki/Stochastic_game). It says: “The uniform value v∞ of a two-person zero-sum stochastic game Γ∞ exists if for every ε&gt;0 there is a positive integer N and a strategy pair”

**Sources:**

- Jean-François Mertens, Abraham Neyman, Stochastic games, International Journal of Game Theory 10 (1981)
- Truman Bewley, Elon Kohlberg, The asymptotic theory of stochastic games, Math. Oper. Res. 1 (1976)

### Perturbation-robust equilibrium sets satisfy existence, invariance, and induction

**Remember:** Refining connected equilibrium components over perturbed games achieves existence, invariance, and induction at once.

*Makes the theorem clean to state or prove.* Rank \#6776. MSC 91A70 (Spaces of games), 91A11. arXiv econ.TH, math.AT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A Kohlberg–Mertens (or Mertens) stable set is a minimal closed set of Nash equilibria that contains an equilibrium close to it for every sufficiently small full-support perturbation of strategies (with Mertens adding a homological essentiality requirement on the projection from the equilibrium graph onto the space of games).

**Problem.** The Kohlberg–Mertens structure theorem proves that the graph of the Nash equilibrium correspondence over the space of finite games is homeomorphic to the space of games itself, guaranteeing that every finite game has a Mertens-stable equilibrium component satisfying admissibility, strategic invariance, and backward/forward induction simultaneously.

**How the definition helps.** Shifting from single equilibrium points to set-valued connected components bypasses examples where no single point satisfies both invariance and backward induction; the projection homeomorphism from the equilibrium graph onto the game space guarantees an essential component exists for every game (our own). Proving that the equilibrium graph is a topological manifold homeomorphic to Euclidean space carries the algebraic-topology load (our own).

**Wikipedia:** [Mertens-stable equilibrium](https://en.wikipedia.org/wiki/Mertens-stable_equilibrium). It says: “Like other refinements of Nash equilibrium used in game theory stability selects subsets of the set of Nash equilibria that have desirable properties. Stability invokes stronger criteria than other refinements, and thereby ensures that more desirable properties are satisfied.”

**Sources:**

- Elon Kohlberg, Jean-François Mertens, On the strategic stability of equilibria, Econometrica 54 (1986)
- Jean-François Mertens, Stable equilibria — a reformulation, Mathematics of Operations Research 14 (1989)

### Minimax holds in all 0–1 subgames iff no infinite triangular subgame exists

**Remember:** Forbidding the infinite larger-number subgame characterizes finite-support minimax in every 0–1 subgame.

*Makes the theorem clean to state or prove.* Rank \#13052. MSC 91A05 (2-person games), 68Q32. arXiv cs.LG, cs.GT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A binary zero-sum game has payoffs 0 and 1, and a subgame restricts each player to a nonempty set of actions. An infinite triangular subgame is a copy of the game 'larger number wins'. It has distinct rows a₁, a₂, … and distinct columns b₁, b₂, …, with payoff one for i &lt; j and zero otherwise, or the reverse throughout.

**Problem.** Take a binary zero-sum game whose payoff functions have finite Vapnik–Chervonenkis dimension. Every subgame has equal upper and lower values over finitely supported mixed strategies exactly when the game has no infinite triangular subgame.

**How the definition helps.** In the larger-number game each player beats any finitely supported mixed strategy of the other by naming a larger index. So the upper value is 1 and the lower value is 0 (Proposition 10 of the paper). The hard direction is the converse, which uses the finite dimension to handle infinitely many actions.

**Paper or page:** [Online Learning with Simple Predictors and a Combinatorial Characterization of Minimax in 0/1 Games](https://arxiv.org/abs/2102.01646v1). It says: “for all subgames (𝒜′, ℬ′, val) if and only if it has no infinite triangular subgame.”

**Sources:**

- [Steve Hanneke, Roi Livni, Shay Moran, Online Learning with Simple Predictors and a Combinatorial Characterization of Minimax in 0/1 Games, arXiv:2102.01646v1 (2021)](https://arxiv.org/abs/2102.01646v1)

### Onto belief maps let a type structure capture all conditional hierarchies

**Remember:** Requiring surjective conditional-belief maps yields types for every level, so compactness lifts to full hierarchies.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13158. MSC 91A27 (Games with incomplete information, Bayesian games), 91A44, 91B44. arXiv econ.TH. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A conditional probability system gives a belief for each conditioning event, with the beliefs linked by Bayes' rule. A type structure gives each type of a player such a system about the basic uncertainty and the other players' types. It is complete if every such system is the belief of some type, so the belief maps are onto.

**Problem.** A complete type structure that is compact and has continuous belief maps represents all hierarchies of conditional beliefs. A complete Souslin structure, one whose spaces meet a mild regularity condition, satisfies a weaker version for finite levels of the hierarchies.

**How the definition helps.** Onto belief maps supply a type for every belief needed at each finite level of a hierarchy (our own). Compactness and continuity carry this from all finite levels to whole hierarchies.

**Paper or page:** [Complete Conditional Type Structures (Extended Abstract)](https://arxiv.org/abs/2307.05630v1). It says: “We provide sufficient conditions under which a complete type structure represents all hierarchies of conditional beliefs.”

**Sources:**

- [Nicodemo De Vito, Complete Conditional Type Structures (Extended Abstract), arXiv:2307.05630v1 (2023); EPTCS 379, 2023, pp. 173-184](https://arxiv.org/abs/2307.05630v1)

### Monotone rationality makes elimination order-preserving for Tarski's theorem

**Remember:** If acceptability is preserved in larger restrictions, Tarski puts common-knowledge play in the greatest fixed point.

*Makes the theorem clean to state or prove.* Rank \#13216. MSC 91A26 (Rationality and learning in game theory), 91A44, 03B42. arXiv econ.TH. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A rationality notion says which strategies are acceptable, given the strategies still available. It is monotone if a strategy acceptable in a restriction of the game stays acceptable in every larger restriction. Iterated elimination deletes unacceptable strategies and takes intersections at limit stages.

**Problem.** In any strategic game, finite or infinite, common knowledge of a monotone rationality notion implies that players choose only strategies that survive the elimination for that notion. The elimination may need transfinitely many steps.

**How the definition helps.** On a common-knowledge event, take the restriction formed by the strategies that the players choose there. Rationality and monotonicity make each of these strategies acceptable within that restriction, so elimination deletes none of them (our own). Monotonicity also makes one elimination step preserve the inclusion order of restrictions. So Tarski's theorem puts every such restriction inside the greatest fixed point, which transfinite elimination from the full game reaches (our own).

**Paper or page:** [The Role of Monotonicity in the Epistemic Analysis of Strategic Games](https://arxiv.org/abs/1010.5595v2). It says: “We establish a general theorem that deals with monotonic rationality notions and arbitrary strategic games and allows to strengthen the above result to arbitrary games, other rationality notions, and transfinite iterations of the elimination process.”

**Sources:**

- [Krzysztof R. Apt, Jonathan A. Zvesper, The Role of Monotonicity in the Epistemic Analysis of Strategic Games, arXiv:1010.5595v2 (2010); Games 2010, 1(4), 381-394; see http://www.mdpi.com/2073-4336/1/4/381/](https://arxiv.org/abs/1010.5595v2)

### Fixed-frequency persuasion credibility reduces to cyclical monotonicity

**Remember:** Fixing message frequencies turns sender deviations into fixed-marginal couplings, tested by cyclical monotonicity.

*Makes the theorem clean to state or prove.* Rank \#13289. MSC 91A28 (Signaling and communication in game theory), 91B44. arXiv econ.TH. Level 4: research. Mechanism: Test Against Probes.

**Definition.** In Bayesian persuasion, a sender commits to a rule that sends messages depending on the state. The rule is credible if the sender cannot gain by reassigning states to messages while keeping each message's overall frequency. A distribution over state–action pairs is cyclically monotone if no cyclic swap of actions among its support pairs raises the sender's total payoff.

**Problem.** In the paper's finite model, a disclosure rule is credible exactly when its distribution over states and actions is cyclically monotone for the sender's payoff.

**How the definition helps.** With message frequencies fixed, the sender's deviations are exactly the joint laws of states and messages with the same two marginals. So credibility means that the current joint law is a best one for the sender among these. On finite sets a joint law is best for given marginals exactly when its support is cyclically monotone, the classical fact in the paper's Lemma 2.

**Paper or page:** [Credible Persuasion](https://arxiv.org/abs/2205.03495v1). It says: “We show that the credibility of a disclosure policy is equivalent to a cyclical monotonicity condition on its induced distribution over states and actions.”

**Sources:**

- [Xiao Lin, Ce Liu, Credible Persuasion, arXiv:2205.03495v1 (2022)](https://arxiv.org/abs/2205.03495v1)

### Generalized Nash equilibria are zeros of the Nikaido–Isoda merit function

**Remember:** Summing max unilateral cost savings makes V̂(x) ≥ 0, vanishing precisely at generalized Nash equilibria.

*True by definition.* Rank \#13505. MSC 91A10 (Noncooperative games), 90C33, 90C11. arXiv econ.TH, math.OC. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** In a generalized Nash game, each player's allowed strategies may depend on the other players' choices. The merit function V̂(x) is the largest total cost that the players could save, each switching alone to an allowed strategy, with the switches chosen separately.

**Problem.** A profile x is a generalized Nash equilibrium exactly when x is feasible and V̂(x) = 0.

**How the definition helps.** Each player may stay put, so V̂(x) ≥ 0 when x is feasible (our own). Because the switches are chosen separately, V̂(x) = 0 exactly when no player can save by switching alone, which is the definition of equilibrium (our own).

**Paper or page:** [Generalized Nash Equilibrium Problems with Mixed-Integer Variables](https://arxiv.org/abs/2107.13298v3). It says: “We present a new approach to characterize equilibria via a convexification technique using the Nikaido-Isoda function.”

**Sources:**

- [Tobias Harks, Julian Schwarz, Generalized Nash Equilibrium Problems with Mixed-Integer Variables, arXiv:2107.13298v3 (2024); Mathematical Programming (2024)](https://arxiv.org/abs/2107.13298v3)

### Aggregate excess demand inherits only continuity, homogeneity, and Walras's law

**Remember:** Aggregate rationality preserves only continuity, degree-0 homogeneity, and Walras's law—nothing else.

*Rules out counterexamples.* Rank \#4580. MSC 91B50 (General equilibrium theory), 91B42. arXiv econ.TH. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** An aggregate excess demand function z(p) on the positive price simplex is admissible if it is continuous, homogeneous of degree zero, and orthogonal to prices (p·z(p) = 0, Walras's law).

**Problem.** The Sonnenschein–Mantel–Debreu theorem proves that on any compact subset of the interior of the price simplex with n goods, every continuous, degree-zero function satisfying Walras's law is the aggregate excess demand of an economy of n utility-maximizing consumers.

**How the definition helps.** Decomposing z(p) into n basis components and assigning each consumer a matching convex preference shows individual rationality imposes no extra aggregate restrictions beyond the three defining laws (our own). Consequently, general equilibrium uniqueness and tâtonnement stability cannot follow from individual axioms alone (our own).

**Wikipedia:** [Sonnenschein–Mantel–Debreu theorem](https://en.wikipedia.org/wiki/Sonnenschein%E2%80%93Mantel%E2%80%93Debreu_theorem). It says: “It states that the excess demand curve for an exchange economy populated with utility-maximizing rational agents can take the shape of any function that is continuous, has homogeneity degree zero, and is in accordance with Walras's law.”

**Sources:**

- G. Debreu, Excess demand functions, J. Math. Econ. 1 (1974), 15–21

### Saturated agent spaces equate fuzzy and ordinary blocking coalitions

**Remember:** On a saturated trader space, infinite-dimensional Lyapunov collapses fuzzy coalitions to crisp ones.

*Makes the theorem clean to state or prove.* Rank \#12808. MSC 91B50 (General equilibrium theory), 91A12, 28B05. arXiv econ.TH. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A measure space of agents is saturated if, on every set of positive measure, the space L¹ of integrable functions has no countable norm-dense subset (our own). A fuzzy coalition joins a trade with measurable weights in \[0,1\] that are positive on a set of positive measure. An ordinary coalition is a set of positive measure that joins at full weight.

**Problem.** If the measure space of agents is saturated, the core equals the fuzzy core, the allocations that no fuzzy coalition can block. This holds with commodities in any Banach space and minimal assumptions on preferences.

**How the definition helps.** On a saturated space, Lyapunov's convexity theorem holds exactly, even for integrals with values in a Banach space (our own). It turns the weighted integrals of a blocking fuzzy coalition into the integrals over an ordinary coalition of positive measure, with the same totals (our own). Conversely, an ordinary coalition is a fuzzy coalition with weights 0 and 1 (our own).

**Paper or page:** [Fuzzy Core Equivalence in Large Economies: A Role for the Infinite-Dimensional Lyapunov Theorem](https://arxiv.org/abs/2112.15539v1). It says: “Due to the exact version of the Lyapunov convexity theorem in Banach spaces, we clarify that the additional structure of commodity spaces and preferences is unnecessary whenever the measure space of agents is "saturated".”

**Sources:**

- [M. Ali Khan, Nobusumi Sagara, Fuzzy Core Equivalence in Large Economies: A Role for the Infinite-Dimensional Lyapunov Theorem, arXiv:2112.15539v1 (2021)](https://arxiv.org/abs/2112.15539v1)

### Vote-margin edge weights turn popular matching into max-weight matching

**Remember:** Scoring edges by ±1/0 votes against M makes M popular iff it has maximum weight among all matchings.

*True by definition.* Rank \#13526. MSC 91B68 (Matching models), 05C70, 90C27. arXiv econ.TH, cs.GT. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A matching M is popular if no rival matching wins more votes than M in a head-to-head vote. A vertex votes +1 for a partner better than its partner in M, −1 for a worse one and 0 for the same, where being unmatched is worst. Weight each edge by the sum of its endpoints' votes, and give each vertex a self-loop weighted by its vote for being unmatched.

**Problem.** Take a bipartite graph with strict preferences and possibly incomplete lists, and complete each matching with self-loops at its unmatched vertices. Then M is popular exactly when M has maximum weight among all matchings.

**How the definition helps.** A rival matching, completed with self-loops, counts each vertex's vote exactly once, so its weight is its vote margin against M, and M itself has weight zero (our own). So M is popular exactly when no matching has positive weight, that is, when M has maximum weight (our own).

**Paper or page:** [On the Equivalence of the Graph-Structural and Optimization-Based Characterizations of Popular Matchings](https://arxiv.org/abs/2508.00349v1). It says: “an optimization-based characterization described by maximum-weight matchings.”

**Sources:**

- [Yuga Kanaya, Kenjiro Takazawa, On the Equivalence of the Graph-Structural and Optimization-Based Characterizations of Popular Matchings, arXiv:2508.00349v1 (2025)](https://arxiv.org/abs/2508.00349v1)
- [Péter Biró, Robert W. Irving, David F. Manlove, Popular Matchings in the Marriage and Roommates Problems, Algorithms and Complexity (CIAC 2010), Lecture Notes in Computer Science 6078 (2010), 97-108](https://doi.org/10.1007/978-3-642-13073-1_10)

### Uniform closure catches vanishing-risk free lunches in continuous time

**Remember:** Closing bounded attainable gains in L∞ rules out vanishing-risk arbitrage, matching local martingales.

*Makes the theorem clean to state or prove.* Rank \#4617. MSC 91G15 (Financial markets). arXiv q-fin.MF. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** No free lunch with vanishing risk says that trades cannot even approach a riskless profit. Take the bounded payoffs no greater than the final gains of zero-cost trades whose wealth stays bounded below, and add all their limits in the essential supremum norm. The condition holds when zero is the only payoff in this closed set that is nonnegative apart from events of probability zero.

**Problem.** Let finitely many discounted prices over a finite horizon be locally bounded semimartingales. There is no free lunch with vanishing risk exactly when some probability with the same null events makes the prices local martingales.

**How the definition helps.** Closing the set in the uniform norm adds the limits of trades whose possible losses shrink to zero, so the condition rules these out too (our own). The Delbaen–Schachermayer fundamental theorem matches this closed condition with a probability that has the same null events and makes the prices local martingales (our own).

**Paper or page:** [The Golden Age of the Mathematical Finance](https://arxiv.org/abs/2102.06693v2). It says: “There are not free lunches with vanishing risk if and only if there is probability ℙ∗ ∼ ℙ under which S̃ is a local martingale.”

**Sources:**

- [Freddy Delbaen, Walter Schachermayer. A general version of the fundamental theorem of asset pricing (1994).](https://doi.org/10.1007/bf01450498)

### No-arbitrage fixes forward-rate drifts solely from volatilities in HJM

**Remember:** Making every discounted bond a martingale pins the forward-curve drift solely to its volatility integral.

*Makes the theorem clean to state or prove.* Rank \#11940. MSC 91G30 (Interest rates, asset pricing, etc. (stochastic models)), 60H10. arXiv q-fin.PR, q-fin.MF. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The Heath–Jarrow–Morton (HJM) framework evolves the entire instantaneous forward-rate curve df(t, T) = α(t, T) dt + σ(t, T) dW<sub>t</sub>, determining zero-coupon bond prices P(t, T) = exp(−∫<sub>t</sub><sup>T</sup> f(t, u) du).

**Problem.** HJM drift condition: under a risk-neutral measure, all discounted bond prices are martingales if and only if the forward-rate drift satisfies α(t, T) = σ(t, T) ∫<sub>t</sub><sup>T</sup> σ(t, u)ᵀ du, requiring no drift estimation.

**How the definition helps.** Modeling the full forward curve directly puts every bond maturity in one Itô formula (our own). Setting the drift of every discounted bond P(t, T)/B<sub>t</sub> to zero yields an integral identity whose derivative in T uniquely locks α(t, T) to the volatility structure σ (our own).

**Wikipedia:** [Heath–Jarrow–Morton framework](https://en.wikipedia.org/wiki/Heath%E2%80%93Jarrow%E2%80%93Morton_framework). It says: “The key to these techniques is the recognition that the drifts of the no-arbitrage evolution of certain variables can be expressed as functions of their volatilities and the correlations among themselves. In other words, no drift estimation is needed.”

**Sources:**

- D. Heath, R. Jarrow, and A. Morton, Bond pricing and the term structure of interest rates: a new methodology for contingent claims valuation, Econometrica 60 (1992), 77–105
