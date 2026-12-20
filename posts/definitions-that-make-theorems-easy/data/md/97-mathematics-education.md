### Logarithms convert multiplication into simple addition

**Remember:** Defining log<sub>b</sub>(x) as the inverse of b<sup>y</sup> turns products into sums log(xy) = log x + log y and powers into multiples.

*True by definition.* Rank \#3134. MSC 97A30 (History in mathematics education), 01A45, 26A09. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The base-b logarithm log<sub>b</sub>(x) of a positive real number x (for base b &gt; 0, b ≠ 1) is the unique exponent y satisfying b<sup>y</sup> = x.

**Problem.** For all positive x, y, log<sub>b</sub>(xy) = log<sub>b</sub>(x) + log<sub>b</sub>(y) and log<sub>b</sub>(x<sup>r</sup>) = r log<sub>b</sub>(x), turning historical multi-digit multiplication into table addition.

**How the definition helps.** Writing x = b<sup>u</sup> and y = b<sup>v</sup> gives xy = b<sup>u+v</sup>, so taking log<sub>b</sub> recovers u + v = log<sub>b</sub>(x) + log<sub>b</sub>(y) in one line (our own). Inverting exponentiation created slide rules and made astronomical calculation tractable.

**Wikipedia:** [Logarithm](https://en.wikipedia.org/wiki/Logarithm). It says: “In mathematics, the logarithm of a number is the exponent by which another fixed value, the base, must be raised to produce that number.”

**Sources:**

- John Napier, Mirifici Logarithmorum Canonis Descriptio (1614)

### Exhaustion pins curved areas between inscribed polygons

**Remember:** Inscribing polygons whose gap to a shape shrinks to zero forces the area by ruling out larger or smaller rivals.

*Makes the theorem clean to state or prove.* Rank \#9940. MSC 97A30 (History in mathematics education), 01A20. arXiv math.HO. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The method of exhaustion defines the area of a curved figure as the unique value trapped by a sequence of inscribed polygons whose leftover area becomes arbitrarily small.

**Problem.** If two curved figures are approximated by sequences of inscribed polygons in a constant ratio c, their areas stand in the exact ratio c without needing actual infinitesimals.

**How the definition helps.** Any rival value strictly larger or smaller than the claimed ratio leaves a positive discrepancy that is beaten once the polygon gap shrinks below it (our own). The hard work shifts from inventing limits to constructing a concrete doubling sequence of inscribed polygons.

**Wikipedia:** [Method of exhaustion](https://en.wikipedia.org/wiki/Method_of_exhaustion). It says: “The method of exhaustion is a method of finding the area of a shape by inscribing inside it a sequence of polygons (one at a time) whose areas converge to the area of the containing shape.”

**Sources:**

- Thomas L. Heath, The Works of Archimedes (1897)

### Confounding weights reverse subgroup inequalities on pooling

**Remember:** Writing pooled rates as subgroup-weighted averages shows how skewed group sizes invert every stratum's inequality.

*Rules out counterexamples.* Rank \#9970. MSC 97A40 (Mathematics education and society), 62A01. arXiv stat.OT, math.HO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Simpson's paradox occurs when P(A \| B, C<sub>i</sub>) &gt; P(A \| B<sup>c</sup>, C<sub>i</sub>) holds in every stratum C<sub>i</sub>, yet the pooled rate reverses to P(A \| B) &lt; P(A \| B<sup>c</sup>).

**Problem.** Because pooled rates weight strata differently by P(C<sub>i</sub> \| B) versus P(C<sub>i</sub> \| B<sup>c</sup>), a policy can outperform in every single department while trailing overall.

**How the definition helps.** By the law of total probability, P(A \| B) = ∑ P(A \| B, C<sub>i</sub>) P(C<sub>i</sub> \| B); shifting B's weight heavily onto a harder stratum C<sub>1</sub> drags its pooled average below B<sup>c</sup> even when B wins every stratum (our own). Disaggregating by confounders turns a civic paradox into weighted-average arithmetic.

**Wikipedia:** [Simpson's paradox](https://en.wikipedia.org/wiki/Simpson%27s_paradox). It says: “Simpson's paradox is a phenomenon in probability and statistics in which a trend appears in several groups of data but disappears or reverses when the groups are combined.”

**Sources:**

- Judea Pearl, Causality: Models, Reasoning, and Inference (2009)

### Equal parallel slices equate volumes without calculus

**Remember:** Matching every parallel cross-section of two solids proves they have equal volume without integrating.

*True by definition.* Rank \#10714. MSC 97A30 (History in mathematics education), 97G30, 01A45. arXiv math.HO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Cavalieri's principle identifies two solids between parallel planes as volume-equivalent whenever every plane parallel to the bases cuts both solids in cross-sections of equal area.

**Problem.** A sphere of radius r has volume (4/3)πr³, matching a cylinder of radius r and height 2r with two opposite cones removed.

**How the definition helps.** At height h from the center, the sphere slice is a disk of area π(r² − h²) while the cylinder-minus-cone slice is an annulus of the exact same area πr² − πh² (our own). Matching slices point by point replaces integration with choosing a clever comparison solid.

**Wikipedia:** [Cavalieri's principle](https://en.wikipedia.org/wiki/Cavalieri%27s_principle). It says: “If every line parallel to these two lines intersects both regions in line segments of equal length, then the two regions have equal areas.”

**Sources:**

- Howard Eves, An Introduction to the History of Mathematics (1990)

### Positional Borda scores stay monotone without voting cycles

**Remember:** Summing linear ballot-rank weights yields transitive totals and blocks no-show and monotonicity paradoxes.

*True by definition.* Rank \#12284. MSC 97A40 (Mathematics education and society), 91B12. arXiv math.HO, cs.GT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Borda count awards n − r points to a candidate ranked r-th on a ballot among n candidates, ranking candidates by their total score across all ballots.

**Problem.** Borda count always produces a transitive social ranking, never elects a Condorcet loser, and is strictly monotone: raising a candidate on any ballot strictly increases their margin.

**How the definition helps.** Because candidate i's Borda score equals the sum of their pairwise vote totals against all other candidates, a Condorcet loser always scores strictly below the mean and cannot win (our own). Summing rank points trades IIA for cycle-free monotonicity.

**Wikipedia:** [Borda count](https://en.wikipedia.org/wiki/Borda_count). It says: “The Borda method or order of merit is an election system in which a positional voting rule is used where the voter gives a 1 to their most preferred candidate, a 2 to their second most preferred, and so on.”

**Sources:**

- Donald G. Saari, Decisions and Elections (2001)

### Envy-freeness guarantees proportional fair shares

**Remember:** Requiring every agent to value their share at least as much as any other's forces v<sub>i</sub>(A<sub>i</sub>) ≥ v<sub>i</sub>(X)/n.

*True by definition.* Rank \#13441. MSC 97A40 (Mathematics education and society), 91B32. arXiv math.HO, cs.GT. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A division of a resource X into shares A<sub>1</sub>, …, A<sub>n</sub> is envy-free if each agent i values their own share at least as highly as every other agent's share: v<sub>i</sub>(A<sub>i</sub>) ≥ v<sub>i</sub>(A<sub>j</sub>) for all j.

**Problem.** When all valuations v<sub>i</sub> are additive and the entire resource is allocated, every envy-free division is proportional: each agent receives at least 1/n of their total valuation.

**How the definition helps.** Summing the n inequalities v<sub>i</sub>(A<sub>i</sub>) ≥ v<sub>i</sub>(A<sub>j</sub>) over j = 1, …, n gives n v<sub>i</sub>(A<sub>i</sub>) ≥ ∑<sub>j</sub> v<sub>i</sub>(A<sub>j</sub>) = v<sub>i</sub>(X) by additivity (our own). Dividing by n yields v<sub>i</sub>(A<sub>i</sub>) ≥ v<sub>i</sub>(X)/n in one line (our own). Comparing pairwise against every peer automatically controls the global average.

**Wikipedia:** [Envy-freeness](https://en.wikipedia.org/wiki/Envy-freeness). It says: “each person should receive a share that is, in their eyes, at least as good as the share received by any other agent.”

**Sources:**

- Steven J. Brams and Alan D. Taylor, Fair Division: From Cake-Cutting to Dispute Resolution (1996)

### Normalized weights keep grade averages linear and bounded

**Remember:** Normalizing positive course credits to sum to 1 traps every weighted GPA inside \[min, max\] and preserves linearity.

*True by definition.* Rank \#12671. MSC 97B40 (Educational policy for higher education), 26D15. arXiv math.HO, stat.OT. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The weighted arithmetic mean of values x<sub>1</sub>, …, x<sub>n</sub> with positive weights w<sub>1</sub>, …, w<sub>n</sub> is (∑ w<sub>i</sub> x<sub>i</sub>) / (∑ w<sub>i</sub>), a convex combination of the data.

**Problem.** A weighted grade average always lies between the lowest and highest course grades, is shift- and scale-equivariant, and minimizes the weighted sum of squared deviations.

**How the definition helps.** Setting p<sub>i</sub> = w<sub>i</sub> / ∑ w<sub>j</sub> makes p<sub>i</sub> ≥ 0 and ∑ p<sub>i</sub> = 1, so min x<sub>i</sub> ≤ ∑ p<sub>i</sub> x<sub>i</sub> ≤ max x<sub>i</sub> and expanding ∑ p<sub>i</sub>(x<sub>i</sub> − c)² isolates (c − x̄)² immediately (our own). One normalization gives boundedness, linearity, and least-squares optimality at once.

**Wikipedia:** [Weighted arithmetic mean](https://en.wikipedia.org/wiki/Weighted_arithmetic_mean). It says: “The weighted arithmetic mean is similar to an ordinary arithmetic mean (the most common type of average), except that instead of each of the data points contributing equally to the final average, some data points contribute more than others.”

**Sources:**

- G. H. Hardy, J. E. Littlewood, and G. Pólya, Inequalities (1934)

### Power-law learning curves linearize practice gains on log axes

**Remember:** Modeling task time as T(n) = T<sub>1</sub> n<sup>−b</sup> cuts unit time by a constant factor 2<sup>−b</sup> on every doubling of output.

*True by definition.* Rank \#12947. MSC 97B30 (Educational policy for vocational education), 97C30. arXiv math.HO, q-bio.NC. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Wright's power-law learning curve models the time or cost of the n-th vocational repetition as T(n) = T<sub>1</sub> n<sup>−b</sup> with learning rate r = 2<sup>−b</sup>.

**Problem.** Every doubling of cumulative repetitions multiplies task time by the exact constant ratio r = 2<sup>−b</sup>, and plotting log T(n) against log n yields a straight line of slope −b.

**How the definition helps.** Substituting 2n into T(2n) = T<sub>1</sub> (2n)<sup>−b</sup> = 2<sup>−b</sup> T(n) yields constant doubling reduction in one line, while taking logarithms makes estimating b simple linear regression (our own). Vocational training forecasts reduce to one exponent.

**Wikipedia:** [Learning curve](https://en.wikipedia.org/wiki/Learning_curve). It says: “A learning curve is a graphical representation of the relationship between how proficient people are at a task and the amount of experience they have.”

**Sources:**

- T. P. Wright, Factors Affecting the Cost of Airplanes (1936)

### Effective annual rate puts all compounding loans on one scale

**Remember:** Converting nominal rate r compounded n times into (1 + r/n)<sup>n</sup> − 1 makes every loan strictly comparable.

*True by definition.* Rank \#13055. MSC 97B60 (Educational policy for adult and further education), 97M30, 91G30. arXiv math.HO, econ.GN. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The effective annual interest rate (EAR) for a nominal annual rate r compounded n times per year is r<sub>eff</sub> = (1 + r/n)<sup>n</sup> − 1.

**Problem.** For fixed positive nominal rate r, the effective annual rate increases strictly with compounding frequency n and converges from below to e<sup>r</sup> − 1.

**How the definition helps.** Expressing one-year growth as (1 + r/n)<sup>n</sup> strips away arbitrary billing schedules and lets Bernoulli's inequality or AM–GM prove monotonic convergence to e<sup>r</sup> (our own). Adult financial comparisons reduce from two parameters (r, n) to one scalar.

**Wikipedia:** [Effective interest rate](https://en.wikipedia.org/wiki/Effective_interest_rate). It says: “It is used to compare the interest rates between loans with different compounding periods.”

**Sources:**

- Stephen G. Kellison, The Theory of Interest (2008)

### Percentile ranks survive every strictly increasing rescaling

**Remember:** Replacing raw scores by the share of scores below them yields a standard invariant under all monotone curves.

*True by definition.* Rank \#13165. MSC 97B70 (Syllabuses, educational standards), 62G30. arXiv stat.OT, math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The percentile rank of a score x in a distribution is the percentage of scores in the distribution that lie strictly below x (or with half-credit for ties).

**Problem.** Applying any strictly increasing grading curve f leaves every student's percentile rank unchanged and maps continuous scores onto a uniform distribution.

**How the definition helps.** Because y &lt; x holds if and only if f(y) &lt; f(x) for strictly increasing f, the fraction of lower scores is preserved verbatim, while the probability integral transform makes F(X) uniform on \[0, 1\] (our own). Equipercentile exam equating becomes a one-step composition.

**Wikipedia:** [Percentile rank](https://en.wikipedia.org/wiki/Percentile_rank). It says: “In statistics, the percentile rank (PR) of a given score is the percentage of scores in its frequency distribution that are less than that score.”

**Sources:**

- Michael J. Kolen and Robert L. Brennan, Test Equating, Scaling, and Linking (2014)

### Balancing holding and setup costs yields the optimal batch size

**Remember:** Writing total inventory cost as c<sub>1</sub>/Q + c<sub>2</sub> Q makes AM–GM yield the exact optimal order size without calculus.

*True by definition.* Rank \#13171. MSC 97B30 (Educational policy for vocational education), 90B05. arXiv math.OC. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The economic order quantity (EOQ) is the lot size Q &gt; 0 minimizing total annual inventory cost C(Q) = (D/Q)K + (Q/2)h for demand D, setup cost K, and holding cost h.

**Problem.** The unique cost-minimizing batch size is Q\* = √(2DK/h), where annual ordering cost exactly equals annual holding cost.

**How the definition helps.** Because the product of (DK/Q) and (hQ/2) is the constant DKh/2, the AM–GM inequality gives the global minimum instantly when the two terms are equal (our own). Vocational trade-offs become a one-line square-root law.

**Wikipedia:** [Economic order quantity](https://en.wikipedia.org/wiki/Economic_order_quantity). It says: “Economic order quantity (EOQ), also known as financial purchase quantity or economic buying quantity, is the order quantity that minimizes the total holding costs and ordering costs in inventory management.”

**Sources:**

- Ford W. Harris, How Many Parts to Make at Once (1913)

### Exponential memory decay prescribes spaced review intervals

**Remember:** Modeling recall probability as R(t) = e<sup>−t/S</sup> makes threshold review times scale linearly with memory strength S.

*True by definition.* Rank \#13227. MSC 97B60 (Educational policy for adult and further education), 97C30. arXiv q-bio.NC, math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The exponential forgetting curve models recall probability after elapsed time t as R(t) = e<sup>−t/S</sup>, where S &gt; 0 is the memory stability constant.

**Problem.** To keep recall above a target threshold r\*, the optimal review interval t\* = S ln(1/r\*) grows proportionally whenever each review multiplies stability S.

**How the definition helps.** Solving e<sup>−t/S</sup> = r\* takes one logarithm to isolate t\* = S ln(1/r\*), so multiplicative stability gains immediately produce geometrically expanding spaced-repetition schedules (our own). The empirical work shifts to modeling how S grows after each retrieval.

**Wikipedia:** [Forgetting curve](https://en.wikipedia.org/wiki/Forgetting_curve). It says: “The Ebbinghaus forgetting curve measures the decline of memory retention across time, showing how information is lost when there is no attempt to retain it.”

**Sources:**

- Hermann Ebbinghaus, Memory: A Contribution to Experimental Psychology (1885)

### Fixed-point citation counts resist single-paper outliers

**Remember:** Defining h as max{k : c<sub>k</sub> ≥ k} makes an author's impact metric bounded by paper count and immune to one giant hit.

*True by definition.* Rank \#13353. MSC 97B40 (Educational policy for higher education), 91B82. arXiv cs.DL, math.HO. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A scholar's h-index is the largest integer h such that at least h of their papers have each received at least h citations.

**Problem.** Adding arbitrarily many citations to a single paper changes the h-index by at most 1, and h² never exceeds the scholar's total citation count.

**How the definition helps.** Because the top h papers each carry at least h citations, their sum is at least h², while boosting one paper raises at most one entry above the diagonal threshold k (our own). Intersecting the sorted curve with the diagonal y = x builds outlier robustness into the definition.

**Wikipedia:** [H-index](https://en.wikipedia.org/wiki/H-index). It says: “The h-index is an author-level metric that measures both the productivity and citation impact of the publications, initially used for an individual scientist or scholar.”

**Sources:**

- J. E. Hirsch, An Index to Quantify an Individual's Scientific Research Output (2005)

### Standard z-scores survive linear exam rescaling

**Remember:** Defining z = (x − μ)/σ cancels shifts and positive scales, keeping student rankings invariant across scales.

*True by definition.* Rank \#13478. MSC 97B70 (Syllabuses, educational standards), 97K40, 62P15. arXiv math.HO, stat.AP. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The standard score (z-score) of a raw score x in a population with mean μ and standard deviation σ &gt; 0 is z = (x − μ)/σ.

**Problem.** Any positive affine rescaling y = ax + b (a &gt; 0) of an exam's grading scale leaves every student's z-score unchanged and produces mean 0 and variance 1.

**How the definition helps.** Rescaling transforms the mean to aμ + b and the standard deviation to aσ, so ((ax + b) − (aμ + b))/(aσ) cancels both b and a immediately (our own). Linearity of expectation and variance likewise gives E\[z\] = 0 and Var(z) = 1 (our own), letting educational standards rescale raw points onto fixed reporting scales.

**Wikipedia:** [Standard score](https://en.wikipedia.org/wiki/Standard_score). It says: “It is calculated by subtracting the population mean from an individual raw score and then dividing the difference by the population standard deviation.”

**Sources:**

- David Freedman, Robert Pisani, and Roger Purves, Statistics (2007)

### Rank conversion makes correlation invariant to monotone scales

**Remember:** Applying Pearson correlation to score ranks detects any perfect monotone relation with ρ = ±1.

*True by definition.* Rank \#12680. MSC 97C40 (Intelligence and aptitudes (aspects of mathematics education)), 62H20. arXiv stat.ME, stat.AP. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Spearman's rank correlation coefficient ρ between two paired datasets is the Pearson correlation coefficient computed on their rank-transformed values.

**Problem.** Spearman's ρ equals +1 (or −1) if and only if one variable is a strictly increasing (or decreasing) function of the other, even when the relation is strongly nonlinear.

**How the definition helps.** Replacing raw aptitude scores by their ranks erases all nonlinear monotone stretching while keeping every pairwise ordering intact, so Pearson's Cauchy–Schwarz equality hits ±1 on exact rank agreement (our own). Nonlinear scale artifacts vanish before correlation is even computed.

**Wikipedia:** [Spearman's rank correlation coefficient](https://en.wikipedia.org/wiki/Spearman%27s_rank_correlation_coefficient). It says: “In statistics, Spearman's rank correlation coefficient or Spearman's ρ is a number ranging from −1 to 1 that indicates how strongly two sets of ranks are correlated.”

**Sources:**

- Charles Spearman, The Proof and Measurement of Association between Two Things (1904)

### Binary choice splits make decision time logarithmic in options

**Remember:** Measuring choice complexity in bits H = log₂(n + 1) turns hierarchical elimination into linear reaction time.

*True by definition.* Rank \#13232. MSC 97C10 (Comprehensive works on psychology of mathematics education), 91E30, 94A17. arXiv q-bio.NC, math.IT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Hick's law defines the informational complexity of selecting among n equally likely alternatives (plus no response) as log₂(n + 1) bits, with reaction time affine in bits.

**Problem.** Eliminating half of the remaining choices at each constant-time cognitive check yields total decision time proportional to log₂(n).

**How the definition helps.** Because halving n options k times reaches a single answer when 2<sup>k</sup> = n, the step count is k = log₂(n), matching Shannon entropy for uniform choices (our own). Measuring choices in bits generalizes directly to unequal probabilities via −∑ p<sub>i</sub> log₂ p<sub>i</sub>.

**Wikipedia:** [Hick's law](https://en.wikipedia.org/wiki/Hick%27s_law). It says: “Hick's law, or the Hick–Hyman law, named after British and American psychologists William Edmund Hick and Ray Hyman, describes the time it takes for a person to make a decision as a result of the possible choices: increasing the number of choices will increase the decision time logarithmically.”

**Sources:**

- W. E. Hick, On the Rate of Gain of Information (1952)

### Bijective pairing proves combinatorial identities with zero algebra

**Remember:** Exhibiting a one-to-one correspondence between two finite families proves their counts equal without computation.

*True by definition.* Rank \#6825. MSC 97D50 (Teaching mathematical problem solving and heuristic strategies), 05A19. arXiv math.CO, math.HO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A bijective proof establishes \|A\| = \|B\| for two finite combinatorial sets A and B by constructing an explicit invertible map f: A → B.

**Problem.** Complement pairing proves C(n, k) = C(n, n − k) and toggle-pairing proves ∑<sub>k even</sub> C(n, k) = ∑<sub>k odd</sub> C(n, k) = 2<sup>n−1</sup> with zero algebraic manipulation.

**How the definition helps.** Once f: A → B has an explicit inverse g: B → A, every element of A pairs with a unique element of B, forcing \|A\| = \|B\| directly and explaining why the two counts match structurally (our own). The heuristic work moves from expanding factorials to inventing the pairing map.

**Wikipedia:** [Bijective proof](https://en.wikipedia.org/wiki/Bijective_proof). It says: “In combinatorics, bijective proof is a proof technique for proving that two sets have equally many elements, or that the sets in two combinatorial classes have equal size, by finding a bijective function that maps one set one-to-one onto the other.”

**Sources:**

- Richard P. Stanley, Enumerative Combinatorics, Vol. 1 (2011)

### Even-odd parity invariant blocks impossible moves in one bit

**Remember:** Reducing integers modulo 2 collapses arithmetic to two classes, proving impossible puzzles and swaps in one bit.

*True by definition.* Rank \#7665. MSC 97D50 (Teaching mathematical problem solving and heuristic strategies), 11A07. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The parity of an integer is its equivalence class modulo 2—even (2k) or odd (2k + 1)—which respects addition and multiplication.

**Problem.** No odd number of swaps can return a permutation to the identity, and a knight cannot return to its starting square in an odd number of moves.

**How the definition helps.** Every knight move flips square-coordinate sum parity from even to odd or vice versa, so k moves change parity by k mod 2, immediately forbidding odd-length closed tours without tracing any path (our own). Compressing state space to 1 bit eliminates exponential search.

**Wikipedia:** [Parity (mathematics)](https://en.wikipedia.org/wiki/Parity_%28mathematics%29). It says: “In mathematics, parity is the property of an integer of whether it is even or odd. An integer is even if it is divisible by 2, and odd if it is not.”

**Sources:**

- Arthur Engel, Problem-Solving Strategies (1998)

### Minimum Hamming distance guarantees exact error correction

**Remember:** Counting differing positions turns error correction into disjoint balls: distance d fixes ⌊(d − 1)/2⌋ errors.

*True by definition.* Rank \#7704. MSC 97D70 (Learning difficulties and student errors (aspects of mathematics education)), 94B05. arXiv cs.IT, math.CO. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Hamming distance between two equal-length strings is the number of positions where their symbols differ, and a code's minimum distance d is the smallest distance between distinct codewords.

**Problem.** A code of minimum Hamming distance d detects any d − 1 symbol errors and uniquely corrects any ⌊(d − 1)/2⌋ symbol errors by nearest-neighbor decoding.

**How the definition helps.** Because Hamming distance satisfies the triangle inequality, balls of radius t = ⌊(d − 1)/2⌋ around distinct codewords cannot overlap since 2t &lt; d (our own). All coding difficulty shifts from decoding logic to packing well-separated codewords.

**Wikipedia:** [Hamming distance](https://en.wikipedia.org/wiki/Hamming_distance). It says: “In information theory, the Hamming distance between two strings or vectors of equal length is the number of positions at which the corresponding symbols are different.”

**Sources:**

- Richard W. Hamming, Error Detecting and Error Correcting Codes (1950)

### State invariants prove reachability impossible

**Remember:** A quantity unchanged by every legal move proves no move sequence can link states with different values.

*True by definition.* Rank \#8600. MSC 97D50 (Teaching mathematical problem solving and heuristic strategies), 97U40. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An invariant of a step-by-step process is a property or function of states that stays unchanged after every allowed move.

**Problem.** If an initial state and a target state have different values of an invariant, no finite sequence of allowed moves can reach the target.

**How the definition helps.** By induction on the number of moves, every reachable state keeps the initial invariant value, so any state with a different value is unreachable (our own). All the problem-solving work moves from searching exponentially many move sequences to inventing one quantity preserved by a single step.

**Wikipedia:** [Invariant (mathematics)](https://en.wikipedia.org/wiki/Invariant_%28mathematics%29). It says: “In mathematics, an invariant is a property of a mathematical object (or a class of mathematical objects) which remains unchanged after operations or transformations of a certain type are applied to the objects.”

**Sources:**

- Arthur Engel, Problem-Solving Strategies (1998)

### Dictionary priority turns multi-criteria tuples into total orders

**Remember:** Comparing tuples at their first differing slot preserves total order and well-ordering across finite products.

*True by definition.* Rank \#11542. MSC 97D30 (Objectives and goals of mathematics teaching), 06A05. arXiv math.CO, math.HO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The lexicographic order on a product of totally ordered sets A<sub>1</sub> × … × A<sub>k</sub> sets (a<sub>1</sub>, …, a<sub>k</sub>) &lt; (b<sub>1</sub>, …, b<sub>k</sub>) iff a<sub>i</sub> &lt; b<sub>i</sub> at the first index i where the two tuples differ.

**Problem.** The lexicographic order on any finite product of totally ordered (or well-ordered) sets is again a total order (and well-ordered), breaking all multi-objective ties without cycles.

**How the definition helps.** Every unequal pair has a unique first index of disagreement, giving totality and transitivity directly from the coordinate orders, while picking the minimum first coordinate then second coordinate finds the least element of any subset (our own). Strict objective hierarchy yields cycle-free ranking and polynomial term orders.

**Wikipedia:** [Lexicographic order](https://en.wikipedia.org/wiki/Lexicographic_order). It says: “In mathematics, the lexicographic or lexicographical order (also known as lexical order, or dictionary order) is a generalization of the alphabetical order used in dictionaries applied to sequences of ordered symbols”

**Sources:**

- David A. Cox, John Little, and Donal O'Shea, Ideals, Varieties, and Algorithms (2015)

### Row-sum invariance pins down every magic square's constant

**Remember:** Dividing the total sum of 1…n² by n rows fixes every normal magic square's constant at n(n² + 1)/2 immediately.

*True by definition.* Rank \#13238. MSC 97D80 (Mathematics teaching units and draft lessons), 05B15. arXiv math.CO, math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A normal magic square of order n arranges the integers 1, 2, …, n² in an n × n grid so that every row, column, and main diagonal sums to the same magic constant M.

**Problem.** Every normal order-n magic square has magic constant M = n(n² + 1)/2, forcing the center cell of every 3 × 3 magic square to equal 5.

**How the definition helps.** Summing all n rows adds 1 through n² once, giving nM = n²(n² + 1)/2 and hence M = n(n² + 1)/2 in one line; for n = 3, summing the four lines through center c gives 4·15 = 45 + 3c, forcing c = 5 directly (our own). Linear invariants turn recreational trial-and-error into deduction.

**Wikipedia:** [Magic square](https://en.wikipedia.org/wiki/Magic_square). It says: “In mathematics, especially historical and recreational mathematics, a magic square is a square array of numbers, usually positive integers, where the sums of the numbers in each row, each column, and both main diagonals are the same.”

**Sources:**

- Martin Gardner, Mathematical Puzzles and Diversions (1959)

### Zero and successor axioms pin down the natural numbers

**Remember:** Axiomatizing 0, injective successor S, and induction pins down ℕ uniquely up to isomorphism in second-order logic.

*Makes the theorem clean to state or prove.* Rank \#3552. MSC 97E10 (Comprehensive works on education of foundations of mathematics), 03B30. arXiv math.LO, math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Peano axioms specify a set ℕ with an element 0 and an injective successor map S: ℕ → ℕ missing 0, such that any subset containing 0 and closed under S equals all of ℕ.

**Problem.** Any two models of the second-order Peano axioms are isomorphic, and addition and multiplication are uniquely defined by primitive recursion.

**How the definition helps.** Defining f(0) = 0' and f(S(n)) = S'(f(n)) recursively gives a map that induction shows is both injective and surjective in a few lines (our own). Replacing intuitive counting with one inductive axiom makes arithmetic foundations categorical.

**Wikipedia:** [Peano axioms](https://en.wikipedia.org/wiki/Peano_axioms). It says: “These axioms have been used nearly unchanged in a number of metamathematical investigations, including research into fundamental questions of whether number theory is consistent and complete.”

**Sources:**

- Edmund Landau, Foundations of Analysis (1951)

### Equivalence classes turn relations into partitions

**Remember:** Grouping elements into classes \[x\] = {y : y \~ x} makes overlapping classes identical, yielding a partition.

*True by definition.* Rank \#4161. MSC 97E60 (Sets, relations, set theory (educational aspects)), 03E02. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An equivalence relation \~ on a set is reflexive, symmetric, and transitive. The equivalence class of x is \[x\] = {y : y \~ x}.

**Problem.** Every equivalence relation on a set partitions that set into pairwise disjoint nonempty equivalence classes.

**How the definition helps.** Reflexivity puts x in \[x\], so the classes cover the set and are nonempty (our own). If \[x\] and \[y\] share any element z, symmetry and transitivity give x \~ z \~ y, forcing \[x\] = \[y\] so distinct classes are disjoint (our own). The work moves to checking the three axioms instead of tracking global partition structure.

**Wikipedia:** [Equivalence relation](https://en.wikipedia.org/wiki/Equivalence_relation). It says: “Each equivalence relation provides a partition of the underlying set into disjoint equivalence classes. Two elements of the given set are equivalent to each other if and only if they belong to the same equivalence class.”

**Sources:**

- Paul R. Halmos, Naive Set Theory (1960)

### Refuting the negation proves theorems without direct paths

**Remember:** Assuming ¬P and deriving a contradiction uses (¬P → ⊥) ⇔ P to prove irrationality and infinitude cleanly.

*True by definition.* Rank \#4738. MSC 97E50 (Reasoning and proving in the mathematics classroom), 03B05. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** Proof by contradiction (reductio ad absurdum) establishes a proposition P by assuming ¬P and deriving a logical contradiction Q ∧ ¬Q.

**Problem.** Square root of 2 is irrational and there are infinitely many primes, both proved in a few lines by contradicting their negations.

**How the definition helps.** In classical logic, ¬P → ⊥ is truth-table identical to P, while assuming ¬P hands us an extra concrete hypothesis (like √2 = p/q in lowest terms or a finite list of all primes) to manipulate algebraically (our own). The hard work shifts to extracting a contradiction from the assumed counterexample.

**Wikipedia:** [Reductio ad absurdum](https://en.wikipedia.org/wiki/Reductio_ad_absurdum). It says: “In logic, reductio ad absurdum (Latin for "reduction to absurdity"), also known as argumentum ad absurdum (Latin for "argument to absurdity"), apagogical argument, or proof by contradiction, is the form of argument that attempts to establish a claim by showing that following the logic of a contrary proposition or argument would lead to absurdity or contradiction.”

**Sources:**

- G. H. Hardy, A Mathematician's Apology (1940)

### Well-ordering powers induction and infinite descent

**Remember:** Every nonempty set of natural numbers has a least element, so ruling out a least counterexample proves all.

*True by definition.* Rank \#5329. MSC 97E50 (Reasoning and proving in the mathematics classroom), 03E10. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The nonnegative integers ℕ are well-ordered: every nonempty subset of ℕ contains a least element.

**Problem.** If a statement P(n) holds at 0 and P(k) implies P(k + 1) for all k, then P(n) holds for every natural number n.

**How the definition helps.** Suppose P fails somewhere; well-ordering hands us a smallest counterexample m (our own). Since P(0) holds, m ≥ 1, so m − 1 is not a counterexample and P(m − 1) forces P(m), a contradiction (our own). Well-ordering similarly turns infinite descent into a one-step contradiction with minimality.

**Wikipedia:** [Well-ordering principle](https://en.wikipedia.org/wiki/Well-ordering_principle). It says: “In mathematics, the well-ordering principle states that every non-empty subset of nonnegative integers contains a least element.”

**Sources:**

- Richard Courant and Herbert Robbins, What Is Mathematics? (1941)

### De Morgan duality swaps AND and OR across negation

**Remember:** Pushing negation through ¬(A ∧ B) = ¬A ∨ ¬B turns every Boolean or set identity into its dual automatically.

*True by definition.* Rank \#5368. MSC 97E30 (Logic (educational aspects)), 03B05, 06E05. arXiv math.LO, math.HO. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** De Morgan's laws state that ¬(A ∧ B) ⇔ (¬A ∨ ¬B) and ¬(A ∨ B) ⇔ (¬A ∧ ¬B), and correspondingly (A ∩ B)<sup>c</sup> = A<sup>c</sup> ∪ B<sup>c</sup> and (A ∪ B)<sup>c</sup> = A<sup>c</sup> ∩ B<sup>c</sup> for sets.

**Problem.** Every valid identity in propositional logic or set algebra remains valid when ∧/∨ (or ∩/∪) and true/false (or U/∅) are swapped simultaneously.

**How the definition helps.** Applying negation to both sides of any identity flips every connective by De Morgan's rules and renames literals ¬x as fresh variables, giving two theorems for the price of one proof (our own). Negating compound quantifiers or complements becomes mechanical.

**Wikipedia:** [De Morgan's laws](https://en.wikipedia.org/wiki/De_Morgan%27s_laws). It says: “In propositional logic and Boolean algebra, De Morgan's laws, also known as De Morgan's theorem, are a pair of transformation rules that are both valid rules of inference.”

**Sources:**

- Daniel J. Velleman, How to Prove It: A Structured Approach (2019)

### Strong induction leverages all predecessors for recurrences

**Remember:** Bundling P(0) ∧ … ∧ P(n) into Q(n) makes strong induction equivalent to ordinary induction right away.

*True by definition.* Rank \#5940. MSC 97E50 (Reasoning and proving in the mathematics classroom), 03E10. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Strong (complete) induction proves P(n) for all n ∈ ℕ by showing that whenever P(k) holds for every k &lt; n, it also holds for n.

**Problem.** Every integer n ≥ 2 is a product of primes, and every polygon triangulates into n − 2 triangles, proved directly by strong induction.

**How the definition helps.** Defining Q(n) to mean 'P(k) holds for all k ≤ n' turns strong induction on P directly into ordinary induction on Q, yet lets proofs split n into arbitrary smaller factors a · b or smaller subpolygons (our own). Strengthening the inductive hypothesis removes the bottleneck of stepping only from n − 1.

**Wikipedia:** [Mathematical induction](https://en.wikipedia.org/wiki/Mathematical_induction). It says: “Mathematical induction is a method for proving that a statement P(n) is true for every natural number n, that is, that the infinitely many cases P(0),P(1),P(2),P(3),… all hold.”

**Sources:**

- George Pólya, Induction and Analogy in Mathematics (1954)

### Binary membership choices size every finite power set at 2<sup>n</sup>

**Remember:** Encoding subsets of S as binary vectors in {0, 1}<sup>S</sup> proves \|P(S)\| = 2<sup>\|S\|</sup> and turns set ops bitwise.

*True by definition.* Rank \#5985. MSC 97E60 (Sets, relations, set theory (educational aspects)), 03E05. arXiv math.CO, math.LO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The power set P(S) of a set S is the set of all subsets of S, including ∅ and S itself.

**Problem.** A finite set of size n has exactly 2<sup>n</sup> subsets, and the subsets of S are in bijection with functions S → {0, 1}.

**How the definition helps.** Encoding each subset A ⊆ S by its membership vector (1 if x ∈ A, 0 if x ∉ A) yields a bijection P(S) ↔︎ {0, 1}<sup>S</sup>, so each of the n elements makes an independent binary choice giving 2<sup>n</sup> subsets immediately (our own). Set algebra becomes coordinatewise Boolean arithmetic.

**Wikipedia:** [Power set](https://en.wikipedia.org/wiki/Power_set). It says: “In mathematics, the power set (or powerset) of a set S is the set of all subsets of S, including the empty set and S itself.”

**Sources:**

- Paul R. Halmos, Naive Set Theory (1960)

### Partial orders support Hasse diagrams and minimal elements

**Remember:** Dropping totality while keeping reflexivity, antisymmetry, and transitivity unifies ⊆, divisibility, and schedules.

*True by definition.* Rank \#6869. MSC 97E60 (Sets, relations, set theory (educational aspects)), 06A06. arXiv math.CO, math.LO. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A partially ordered set (poset) is a set P equipped with a binary relation ≤ that is reflexive, antisymmetric, and transitive, without requiring every pair to be comparable.

**Problem.** Every finite nonempty poset has at least one minimal element and is uniquely reconstructed as the transitive closure of its covering-relation Hasse diagram.

**How the definition helps.** Antisymmetry and transitivity forbid strict directed cycles, so stepping downward in a finite poset must stop at a minimal element, and dropping redundant transitive shortcuts leaves the unique covering graph (our own). Relaxing totality unites set inclusion, divisibility, and prerequisites under one theory.

**Wikipedia:** [Partially ordered set](https://en.wikipedia.org/wiki/Partially_ordered_set). It says: “The word partial is used to indicate that not every pair of elements needs to be comparable; that is, there may be pairs for which neither element precedes the other. Partial orders thus generalize total orders, in which every pair is comparable.”

**Sources:**

- B. A. Davey and H. A. Priestley, Introduction to Lattices and Order (2002)

### Functionally complete gates build every Boolean truth table

**Remember:** Showing NAND expresses both NOT and AND proves one two-input gate builds every finite Boolean function.

*True by definition.* Rank \#9999. MSC 97E30 (Logic (educational aspects)), 03B05, 06E05. arXiv cs.LO, math.LO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A set of logical connectives is functionally complete if every n-ary Boolean truth function can be represented by a formula built solely from connectives in that set.

**Problem.** The single connective NAND (and likewise NOR) is functionally complete, whereas {AND, OR} is incomplete.

**How the definition helps.** Because ¬A = A NAND A and A ∧ B = ¬(A NAND B), NAND reproduces {NOT, AND}, which builds every truth table via disjunctive normal form; conversely, {AND, OR} always maps all-true inputs to true and misses NOT (our own). Universality collapses to checking just two identities.

**Wikipedia:** [Functional completeness](https://en.wikipedia.org/wiki/Functional_completeness). It says: “In logic, a functionally complete set of logical connectives or Boolean operators is one that can be used to express all possible truth tables by combining members of the set into a Boolean expression.”

**Sources:**

- Emil L. Post, The Two-Valued Iterative Systems of Mathematical Logic (1941)

### Separating bound variables makes dummy renaming safe

**Remember:** Tracking which variables are bound by ∑, ∫, or ∀ guarantees alpha-renaming avoids variable capture bugs.

*Rules out counterexamples.* Rank \#11569. MSC 97E40 (Language of mathematics (educational aspects)), 03B10. arXiv math.LO, cs.LO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A variable occurrence in a formula is bound if it lies within the scope of a quantifier or binder (such as ∀x, ∑<sub>x</sub>, ∫ dx) naming it, and free otherwise.

**Problem.** Renaming any bound variable uniformly to a fresh symbol (alpha-equivalence) preserves the exact meaning of every logical formula, sum, or integral without variable capture.

**How the definition helps.** Because a bound symbol serves purely as a local placeholder whose scope is fixed by its binder, replacing it with a symbol not occurring free in the scope leaves every evaluation unchanged (our own). Distinguishing free from bound variables prevents illegal substitutions cleanly.

**Wikipedia:** [Free variables and bound variables](https://en.wikipedia.org/wiki/Free_variables_and_bound_variables). It says: “A free variable is a notation (symbol) that specifies places in an expression where substitution may take place and is not a parameter of this or any container expression.”

**Sources:**

- Alonzo Church, Introduction to Mathematical Logic (1956)

### Material implication makes contrapositives automatic

**Remember:** Defining P → Q as true unless P holds and Q fails makes it equal to ¬P ∨ Q and to its contrapositive.

*True by definition.* Rank \#11913. MSC 97E30 (Logic (educational aspects)), 03B05. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The material conditional P → Q is the truth function that is false only when P is true and Q is false, which equals ¬P ∨ Q.

**Problem.** Every conditional statement P → Q is logically equivalent to its contrapositive ¬Q → ¬P, and every conditional with a false premise is true.

**How the definition helps.** Rewriting P → Q as ¬P ∨ Q turns ¬Q → ¬P into ¬(¬Q) ∨ ¬P = Q ∨ ¬P, which matches by commutativity of disjunction (our own). When P is false, ¬P is true, so vacuous truth follows directly from the truth table without casework. The conceptual work moves to accepting that logical implication ignores causal links in natural language.

**Wikipedia:** [Material conditional](https://en.wikipedia.org/wiki/Material_conditional). It says: “When the conditional symbol → is interpreted as material implication, a formula P→Q is true unless P is true and Q is false.”

**Sources:**

- Daniel J. Velleman, How to Prove It: A Structured Approach (2019)

### Vacuous truth makes empty sets satisfy universal laws seamlessly

**Remember:** Declaring ∀x ∈ ∅, P(x) true ensures ∅ ⊆ A for every set A and eliminates special cases in base steps.

*True by definition.* Rank \#11938. MSC 97E50 (Reasoning and proving in the mathematics classroom), 97E60, 03B05. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A universal statement ∀x ∈ S, P(x) is vacuously true when the domain S is empty, because there exists no counterexample x ∈ S falsifying P(x).

**Problem.** The empty set ∅ is a subset of every set A, is linearly independent, and starts strong induction with no separate base-case axiom.

**How the definition helps.** Negating ∀x ∈ ∅, P(x) gives ∃x ∈ ∅, ¬P(x), which is plainly false since ∅ has no elements; thus ∅ ⊆ A and every empty-domain base case hold without exception clauses (our own). Calibrating the empty case keeps every theorem statement uniform.

**Wikipedia:** [Vacuous truth](https://en.wikipedia.org/wiki/Vacuous_truth). It says: “In mathematics and logic, a vacuous truth is a conditional or universal statement (specifically a universal statement that can be converted to a conditional statement) that is true because the antecedent cannot be satisfied.”

**Sources:**

- Daniel J. Velleman, How to Prove It: A Structured Approach (2019)

### Prefix arity rules guarantee unique parsing without parentheses

**Remember:** Putting fixed-arity operators before operands makes every valid expression parse uniquely with no parentheses.

*True by definition.* Rank \#12512. MSC 97E40 (Language of mathematics (educational aspects)), 03B05, 68Q45. arXiv cs.FL, math.LO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In Polish (prefix) notation, every operator of fixed arity k is written immediately before its k operands, with no grouping parentheses.

**Problem.** Every valid Polish expression has a unique syntax tree, recognized in one pass by checking that running operand-slot balance hits +1 only at the final symbol.

**How the definition helps.** Assigning weight 1 − k to each k-ary operator and +1 to each atom makes every complete subexpression have net weight +1, so induction on length identifies each operand's exact end unambiguously (our own). Formal syntax needs no precedence rules.

**Wikipedia:** [Polish notation](https://en.wikipedia.org/wiki/Polish_notation). It says: “Polish notation (PN), also known as normal Polish notation (NPN), Łukasiewicz notation, Warsaw notation, Polish prefix notation, Eastern Notation, or simply prefix notation, is a mathematical notation in which operators precede their operands”

**Sources:**

- Jan Łukasiewicz, Elements of Mathematical Logic (1929)

### Bounded remainders make integer quotient and remainder unique

**Remember:** Bounding remainders to 0 ≤ r &lt; \|b\| forces unique (q, r) in a = bq + r and drives base expansions and Euclid.

*True by definition.* Rank \#4192. MSC 97F10 (Comprehensive works on education of arithmetic and number theory), 11A05. arXiv math.NT, math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Euclidean division of an integer a by a nonzero integer b expresses a = bq + r with integer quotient q and remainder r satisfying 0 ≤ r &lt; \|b\|.

**Problem.** For any integers a and b ≠ 0, the quotient q and remainder r satisfying a = bq + r and 0 ≤ r &lt; \|b\| exist and are unique.

**How the definition helps.** Well-ordering picks the smallest nonnegative value of a − bq to prove existence, while if bq<sub>1</sub> + r<sub>1</sub> = bq<sub>2</sub> + r<sub>2</sub> then \|b\|\|q<sub>1</sub> − q<sub>2</sub>\| = \|r<sub>2</sub> − r<sub>1</sub>\| &lt; \|b\| forces q<sub>1</sub> = q<sub>2</sub> and r<sub>1</sub> = r<sub>2</sub> immediately (our own). Bounding r strictly below \|b\| eliminates all ambiguity.

**Wikipedia:** [Euclidean division](https://en.wikipedia.org/wiki/Euclidean_division). It says: “In arithmetic, Euclidean division – or division with remainder – is the process of dividing one integer (the dividend) by another (the divisor), in a way that produces an integer quotient and a natural number remainder strictly smaller than the absolute value of the divisor.”

**Sources:**

- G. H. Hardy and E. M. Wright, An Introduction to the Theory of Numbers (2008)

### Remainder invariance makes Euclid's algorithm compute gcd fast

**Remember:** Because common divisors of (a, b) equal those of (b, a mod b), Euclid's algorithm finds gcd in logarithmic steps.

*True by definition.* Rank \#4227. MSC 97F30 (Natural numbers (educational aspects)), 11A05. arXiv math.NT, math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The greatest common divisor gcd(a, b) of integers not both zero is the largest positive integer dividing both a and b.

**Problem.** If a = bq + r, then gcd(a, b) = gcd(b, r), and iterating this reduction computes gcd(a, b) in O(log min(\|a\|, \|b\|)) divisions without factoring.

**How the definition helps.** Any integer dividing a and b divides r = a − bq, and any integer dividing b and r divides a = bq + r, so the two pairs share the exact same set of common divisors and thus the same maximum (our own). Replacing factoring by divisor-set invariance yields Lamé's logarithmic bound.

**Wikipedia:** [Greatest common divisor](https://en.wikipedia.org/wiki/Greatest_common_divisor). It says: “In mathematics, the greatest common divisor (GCD), also known as greatest common factor (GCF), of two or more integers, which are not all zero, is the largest positive integer that divides each of the integers.”

**Sources:**

- Donald E. Knuth, The Art of Computer Programming, Vol. 2 (1997)

### Minimal positive linear combinations equal the gcd

**Remember:** Picking the least positive ax + by forces it to divide a and b, proving Bézout's identity and Euclid's lemma.

*True by definition.* Rank \#4767. MSC 97F60 (Number theory (educational aspects)), 11A05. arXiv math.NT, math.HO. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For integers a, b not both zero, the Bézout ideal is the set I = {ax + by : x, y ∈ ℤ} of all integer linear combinations of a and b.

**Problem.** There exist integers x, y with ax + by = gcd(a, b), and consequently any prime p dividing ab must divide a or b (Euclid's lemma).

**How the definition helps.** Let d = ax + by be the smallest positive element of I; dividing a by d leaves a remainder r ∈ I with 0 ≤ r &lt; d, forcing r = 0 so d \| a and similarly d \| b, hence d = gcd(a, b) (our own). Multiplying 1 = px + ay by b then proves Euclid's lemma in one line.

**Wikipedia:** [Bézout's identity](https://en.wikipedia.org/wiki/B%C3%A9zout%27s_identity). It says: “In mathematics, Bézout's identity (also called Bézout's lemma), named after Étienne Bézout who proved it for polynomials, is a theorem which relates two arbitrary integers with their greatest common divisor.”

**Sources:**

- G. H. Hardy and E. M. Wright, An Introduction to the Theory of Numbers (2008)

### Congruence via differences respects all arithmetic

**Remember:** Defining a ≡ b (mod m) as m \| (a − b) lets sums and products reduce mod m at any step without remainders.

*True by definition.* Rank \#6025. MSC 97F60 (Number theory (educational aspects)), 11A07. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a positive integer m, integers a and b are congruent modulo m, written a ≡ b (mod m), if m divides a − b.

**Problem.** If a ≡ b (mod m) and c ≡ d (mod m), then a + c ≡ b + d (mod m) and ac ≡ bd (mod m), so remainders can be reduced at any intermediate step.

**How the definition helps.** Writing a − b = km and c − d = lm gives (a + c) − (b + d) = (k + l)m and ac − bd = a(c − d) + d(a − b) = (al + dk)m directly (our own). Working with differences avoids messy quotient-remainder case splits (our own), turning modular computation into ordinary ring arithmetic.

**Wikipedia:** [Modular arithmetic](https://en.wikipedia.org/wiki/Modular_arithmetic). It says: “A remarkable property of modular arithmetic is that the result of a computation does not depend on whether the division by m is performed after each operation, only once at the end of the computation, or at the end of the computation and after some intermediate results”

**Sources:**

- Carl Friedrich Gauss, Disquisitiones Arithmeticae (1801)

### Cross-multiplied equivalence classes make fractions well-defined

**Remember:** Defining a/b \~ c/d by ad = bc with b, d ≠ 0 builds ℚ as an ordered field independent of fraction reduction.

*True by definition.* Rank \#6070. MSC 97F40 (Integers, rational numbers (educational aspects)), 11A05. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A rational number is an equivalence class of integer pairs (p, q) with q ≠ 0 under the relation (p, q) \~ (r, s) if and only if ps = qr.

**Problem.** Fraction addition p/q + r/s = (ps + qr)/(qs) and multiplication (pr)/(qs) are independent of chosen representatives and turn ℚ into the smallest field containing ℤ.

**How the definition helps.** Because q ≠ 0 forbids zero-denominator collapse, transitivity holds by integer cancellation and substituting equivalent pairs multiplies numerator and denominator by the same nonzero factor, preserving the equivalence class (our own). Quotienting pairs by cross-multiplication resolves 'why 2/4 = 1/2' rigorously.

**Wikipedia:** [Rational number](https://en.wikipedia.org/wiki/Rational_number). It says: “In mathematics, a rational number is a number that can be expressed as the quotient or fraction ⁠pq⁠ of two integers, a numerator p and a nonzero denominator q.”

**Sources:**

- Hung-Hsi Wu, Understanding Numbers in Elementary School Mathematics (2011)

### Excluding 1 makes prime factorization unique

**Remember:** Defining primes as integers &gt; 1 with no smaller nontrivial factors keeps 1 out so factorizations are unique.

*Rules out counterexamples.* Rank \#6898. MSC 97F60 (Number theory (educational aspects)), 11A41. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A prime number is a natural number greater than 1 that cannot be written as a product of two smaller natural numbers.

**Problem.** Every natural number greater than 1 factors into primes uniquely up to the order of the factors.

**How the definition helps.** Excluding 1 prevents multiplying by arbitrary copies of 1 such as 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3 (our own). With 1 excluded, existence follows by strong induction on smaller factors and uniqueness follows from Euclid's lemma (our own). The convention removes a fake exception from the Fundamental Theorem of Arithmetic.

**Wikipedia:** [Prime number](https://en.wikipedia.org/wiki/Prime_number). It says: “A prime number (or a prime) is a natural number greater than 1 that is not a product of two smaller natural numbers.”

**Sources:**

- G. H. Hardy and E. M. Wright, An Introduction to the Theory of Numbers (2008)

### Signed-case magnitude makes the 1D triangle inequality instant

**Remember:** Writing \|x\| = max(x, −x) proves −\|x\| ≤ x ≤ \|x\| and the triangle inequality \|x + y\| ≤ \|x\| + \|y\| with zero casework.

*True by definition.* Rank \#7747. MSC 97F40 (Integers, rational numbers (educational aspects)), 26A06. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The absolute value of a real or rational number x is \|x\| = max(x, −x), equal to x when x ≥ 0 and −x when x &lt; 0.

**Problem.** For all real numbers x and y, \|x + y\| ≤ \|x\| + \|y\| and \|\|x\| − \|y\|\| ≤ \|x − y\|.

**How the definition helps.** Adding −\|x\| ≤ x ≤ \|x\| and −\|y\| ≤ y ≤ \|y\| gives −(\|x\| + \|y\|) ≤ x + y ≤ \|x\| + \|y\|, which immediately translates to \|x + y\| ≤ \|x\| + \|y\| without splitting into sign cases (our own). Defining \|x\| as max(x, −x) makes inequalities purely linear.

**Wikipedia:** [Absolute value](https://en.wikipedia.org/wiki/Absolute_value). It says: “In mathematics, the absolute value or modulus of a real number x, denoted \|x\|, is the (non-negative) magnitude of x measured without regard to its sign.”

**Sources:**

- Michael Spivak, Calculus (2008)

### Complex conjugation turns denominators into positive real squares

**Remember:** Flipping the sign of i makes z ↦ z̄ an automorphism with z·z̄ = \|z\|², pairing nonreal roots of real polynomials.

*True by definition.* Rank \#7780. MSC 97F50 (Real numbers, complex numbers (educational aspects)), 30A99. arXiv math.HO, math.CV. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The complex conjugate of z = a + bi (a, b ∈ ℝ) is z̄ = a − bi, flipping the sign of the imaginary part.

**Problem.** Complex conjugation preserves addition and multiplication, yields 1/z = z̄/(a² + b²), and forces nonreal roots of any real-coefficient polynomial to occur in conjugate pairs.

**How the definition helps.** Because (a + bi)(a − bi) = a² + b² ∈ ℝ<sub>&gt;0</sub>, multiplying numerator and denominator by z̄ rationalizes division instantly, while applying the automorphism z ↦ z̄ to P(z) = 0 with real coefficients gives P(z̄) = 0̄ = 0 in one step (our own). Symmetry replaces tedious case checks.

**Wikipedia:** [Complex conjugate](https://en.wikipedia.org/wiki/Complex_conjugate). It says: “In mathematics, the complex conjugate of a complex number is the number with an equal real part and an imaginary part equal in magnitude but with opposite sign.”

**Sources:**

- Tristan Needham, Visual Complex Analysis (1997)

### Defining divisibility via multiplication avoids division by zero

**Remember:** Writing m \| n as ∃k ∈ ℤ (n = mk) avoids dividing by zero and proves linear-combination closure in one line.

*Rules out counterexamples.* Rank \#8639. MSC 97F10 (Comprehensive works on education of arithmetic and number theory), 11A05. arXiv math.NT, math.HO. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An integer m divides an integer n (written m \| n) if there exists an integer k such that n = mk.

**Problem.** If m \| a and m \| b, then m \| (ax + by) for all integers x and y, and every integer divides 0 without exceptional zero-division checks.

**How the definition helps.** Substituting a = mk<sub>1</sub> and b = mk<sub>2</sub> gives ax + by = m(k<sub>1</sub> x + k<sub>2</sub> y) with zero fractions or nonzero guards, while 0 = m · 0 makes m \| 0 automatic (our own). Replacing quotients with a multiplicative witness keeps divisibility algebra smooth across all rings.

**Wikipedia:** [Divisor](https://en.wikipedia.org/wiki/Divisor). It says: “In mathematics, a divisor of an integer n, also called a factor of n, is an integer m that may be multiplied by some integer to produce n.”

**Sources:**

- Ivan Niven, Herbert S. Zuckerman, and Hugh L. Montgomery, An Introduction to the Theory of Numbers (1991)

### Unit homogeneity collapses physical laws to dimensionless ratios

**Remember:** Requiring physical laws to stay unchanged under unit rescaling reduces n variables to n − k dimensionless groups.

*True by definition.* Rank \#8681. MSC 97F70 (Measures and units (educational aspects)), 97M50, 00A79. arXiv physics.ed-ph, math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Dimensional analysis assigns each physical quantity an exponent vector of base dimensions (such as M, L, T) and requires valid laws to be invariant under positive rescalings of every base unit.

**Problem.** Any dimensionally homogeneous relation among n quantities spanning k independent base dimensions reduces to a relation among n − k dimensionless Π-groups (Buckingham Π theorem).

**How the definition helps.** Unit scaling acts linearly on log-quantities, so the invariant monomials Π<sub>j</sub> form a basis for the nullspace of the k × n dimension matrix, whose dimension is n − k by rank–nullity (our own). Thus pendulum period T ∝ √(L/g) drops straight out of linear algebra.

**Wikipedia:** [Dimensional analysis](https://en.wikipedia.org/wiki/Dimensional_analysis). It says: “In engineering and science, dimensional analysis of different physical quantities is the analysis of their physical dimension or quantity dimension, defined as a mathematical expression identifying the powers of the base quantities involved (such as length, mass, time, etc.)”

**Sources:**

- G. I. Barenblatt, Scaling, Self-Similarity, and Intermediate Asymptotics (1996)

### Multiplicative roots link compound growth to right-triangle altitudes

**Remember:** Defining the geometric mean as (∏ a<sub>i</sub>)<sup>1/n</sup> linearizes products via logs and puts it below the arithmetic mean.

*True by definition.* Rank \#9371. MSC 97F80 (Ratio and proportion, percentages (educational aspects)), 26D15. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The geometric mean of positive numbers a<sub>1</sub>, …, a<sub>n</sub> is (a<sub>1</sub> · … · a<sub>n</sub>)<sup>1/n</sup>, the unique constant factor whose n-fold product matches the product of the data.

**Problem.** For all positive numbers, the geometric mean never exceeds the arithmetic mean (AM–GM inequality), with equality iff all numbers are equal, and it maximizes rectangular area for fixed perimeter.

**How the definition helps.** Taking logarithms turns ln((∏ a<sub>i</sub>)<sup>1/n</sup>) into the arithmetic mean of ln a<sub>i</sub>, so AM–GM follows immediately from concavity of ln (or from (√a − √b)² ≥ 0 for two terms) (our own). Compound growth rates and proportional scaling become exact averages.

**Wikipedia:** [Geometric mean](https://en.wikipedia.org/wiki/Geometric_mean). It says: “In mathematics, the geometric mean (also known as the mean proportional) is a mean or average which indicates a central tendency of a finite collection of positive real numbers by using the product of their values”

**Sources:**

- G. H. Hardy, J. E. Littlewood, and G. Pólya, Inequalities (1934)

### Mapping numbers to a line turns order and addition into geometry

**Remember:** Mapping numbers to an oriented line turns order into left-right, addition into shifts, and \|a − b\| into length.

*Makes the theorem clean to state or prove.* Rank \#10027. MSC 97F20 (Pre-numerical stage, concept of numbers), 97F50. arXiv math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The real number line is an order-preserving bijection between ℝ and the points of an oriented Euclidean line with a fixed origin 0 and unit point 1.

**Problem.** Translation by c preserves all distances \|(a + c) − (b + c)\| = \|a − b\|, and the triangle inequality \|a − c\| ≤ \|a − b\| + \|b − c\| follows directly from collinear segments.

**How the definition helps.** Representing negative numbers as reflections across 0 and addition as rigid shifts makes signed arithmetic and absolute-value distance visually and algebraically identical (our own). Spatializing number unifies pre-numerical magnitude with real analysis.

**Wikipedia:** [Number line](https://en.wikipedia.org/wiki/Number_line). It says: “The association between numbers and points on the line links arithmetical operations on numbers to geometric relations between points, and provides a conceptual framework for learning mathematics.”

**Sources:**

- Hung-Hsi Wu, Understanding Numbers in Elementary School Mathematics (2011)

### Prime-exponent maxima yield gcd(a, b) · lcm(a, b) = ab directly

**Remember:** Taking min and max of prime exponents reduces gcd(a, b)·lcm(a, b) = ab to min(u, v) + max(u, v) = u + v.

*True by definition.* Rank \#10060. MSC 97F30 (Natural numbers (educational aspects)), 11A05. arXiv math.NT, math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The least common multiple lcm(a, b) of positive integers a and b is the smallest positive integer divisible by both a and b.

**Problem.** For all positive integers a and b, gcd(a, b) · lcm(a, b) = ab, and lcm(a, b) divides every common multiple of a and b.

**How the definition helps.** In prime-exponent coordinates a = ∏ p<sup>u<sub>p</sub></sup> and b = ∏ p<sup>v<sub>p</sub></sup>, gcd picks min(u<sub>p</sub>, v<sub>p</sub>) and lcm picks max(u<sub>p</sub>, v<sub>p</sub>), so multiplying them adds exponents via min(u, v) + max(u, v) = u + v at every prime (our own). The hard work shifts to unique prime factorization.

**Wikipedia:** [Least common multiple](https://en.wikipedia.org/wiki/Least_common_multiple). It says: “In mathematics, the least common multiple (LCM), lowest common multiple, or smallest common multiple (SCM) of two integers a and b, usually denoted by lcm(a, b), is the smallest positive integer that is divisible by both a and b.”

**Sources:**

- G. H. Hardy and E. M. Wright, An Introduction to the Theory of Numbers (2008)

### Weighted modular sums catch single and swap typos automatically

**Remember:** Enforcing ∑ w<sub>i</sub> d<sub>i</sub> ≡ 0 (mod m) catches single typos and swaps when w<sub>i</sub> and w<sub>i</sub> − w<sub>i+1</sub> are coprime to m.

*True by definition.* Rank \#11966. MSC 97F90 (Real-life mathematics, practical arithmetic (educational aspects)), 94B60, 11A07. arXiv math.HO, cs.IT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear check digit appends one symbol d<sub>n</sub> to an identifier so that a weighted sum ∑ w<sub>i</sub> d<sub>i</sub> vanishes modulo a chosen modulus m (such as ISBN-10 modulo 11).

**Problem.** A check-digit code detects every single-digit alteration iff every weight w<sub>i</sub> is coprime to m, and detects every adjacent transposition iff every difference w<sub>i</sub> − w<sub>i+1</sub> is coprime to m.

**How the definition helps.** Changing digit i by Δ shifts the checksum by w<sub>i</sub> Δ (mod m), and swapping adjacent digits shifts it by (w<sub>i</sub> − w<sub>i+1</sub>)(d<sub>i+1</sub> − d<sub>i</sub>) (mod m); coprimality ensures neither shift can vanish for nonzero Δ (our own). Everyday barcode reliability reduces to two modular divisibility checks.

**Wikipedia:** [Check digit](https://en.wikipedia.org/wiki/Check_digit). It says: “A check digit is a form of redundancy check used for error detection on identification numbers, such as bank account numbers, which are used in an application where they will at least sometimes be input manually.”

**Sources:**

- Joseph A. Gallian, Contemporary Abstract Algebra (2017)

### Reciprocal averages compute exact mean rates over equal work

**Remember:** Averaging reciprocals and inverting maps speeds to times-per-mile, giving exact round-trip speed and HM ≤ GM.

*True by definition.* Rank \#12301. MSC 97F80 (Ratio and proportion, percentages (educational aspects)), 26D15. arXiv math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The harmonic mean of positive numbers x<sub>1</sub>, …, x<sub>n</sub> is n / (∑ 1/x<sub>i</sub>), the reciprocal of the arithmetic mean of their reciprocals.

**Problem.** The average speed across n equal-length legs traveled at speeds v<sub>1</sub>, …, v<sub>n</sub> equals their harmonic mean, which never exceeds their geometric or arithmetic mean.

**How the definition helps.** Writing total time as ∑ (d/v<sub>i</sub>) makes total distance divided by total time cancel d cleanly to n / ∑ (1/v<sub>i</sub>), while applying AM–GM to the reciprocals 1/x<sub>i</sub> immediately yields HM ≤ GM (our own). Inverting to the additive quantity (time per unit distance) cures the average-speed trap.

**Wikipedia:** [Harmonic mean](https://en.wikipedia.org/wiki/Harmonic_mean). It says: “The harmonic mean is the reciprocal of the arithmetic mean of the reciprocals of the numbers, that is, the generalized f-mean with f(x)=1x.”

**Sources:**

- Peter S. Bullen, Handbook of Means and Their Inequalities (2003)

### Relative error turns product uncertainty into simple addition

**Remember:** Measuring error as δ = \|x̂ − x\|/\|x\| makes products add relative errors and stay invariant under unit changes.

*True by definition.* Rank \#12308. MSC 97F70 (Measures and units (educational aspects)), 65G50. arXiv math.NA, math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For a nonzero true value x and approximation x̂, the relative error is \|x̂ − x\| / \|x\|, writing x̂ = x(1 + ε) with \|ε\| measuring fractional error.

**Problem.** Relative error is unchanged by unit conversion, and multiplying approximations x(1 + ε<sub>1</sub>) and y(1 + ε<sub>2</sub>) yields first-order relative error bounded by \|ε<sub>1</sub>\| + \|ε<sub>2</sub>\|.

**How the definition helps.** Because scaling both x and x̂ by any unit factor cancels in the ratio, relative error is unitless, while (1 + ε<sub>1</sub>)(1 + ε<sub>2</sub>) = 1 + ε<sub>1</sub> + ε<sub>2</sub> + ε<sub>1</sub>ε<sub>2</sub> shows fractional errors simply add to first order (our own). Scientific measurement error propagation becomes linear.

**Wikipedia:** [Approximation error](https://en.wikipedia.org/wiki/Approximation_error). It says: “This inherent error in approximation can be quantified and expressed in two principal ways: as an absolute error, which denotes the direct numerical magnitude of this discrepancy irrespective of the true value's scale, or as a relative error”

**Sources:**

- Nicholas J. Higham, Accuracy and Stability of Numerical Algorithms (2002)

### Empty products keep exponent and factorial laws unbroken

**Remember:** Defining a product of zero factors as 1 gives a⁰ = 1 and 0! = 1 so power and factorial laws hold at zero.

*Makes the theorem clean to state or prove.* Rank \#12698. MSC 97F30 (Natural numbers (educational aspects)), 97F40. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The empty product of zero numerical factors is defined to be 1, the multiplicative identity. In particular, a⁰ = 1 for nonzero a and 0! = 1.

**Problem.** The identities a<sup>m+n</sup> = a<sup>m</sup> a<sup>n</sup>, n! = n(n − 1)!, and C(n, 0) = n!/(0! n!) = 1 hold uniformly down to zero without special cases.

**How the definition helps.** Splitting a product of m + n factors into m factors and n factors stays valid when m = 0 only if the empty product equals 1 (our own). Similarly, setting 0! = 1 lets 1! = 1 · 0! and C(n, 0) = 1 work without branching on zero (our own). The work moves to fixing the boundary value once so every algebraic law stays uniform.

**Wikipedia:** [Empty product](https://en.wikipedia.org/wiki/Empty_product). It says: “In mathematics, an empty product, or nullary product or vacuous product, is the result of multiplying no factors. It is by convention equal to the multiplicative identity”

**Sources:**

- Ronald L. Graham, Donald E. Knuth, and Oren Patashnik, Concrete Mathematics (1994)

### Mediants minimize the denominator

**Remember:** Viewing a/b as vector (b, a) makes the mediant (a+c)/(b+d) the vector sum, minimizing denominators.

*True by definition.* Rank \#13458. MSC 97F40 (Integers, rational numbers (educational aspects)), 11B57. arXiv math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The mediant of two fractions a/b and c/d with positive denominators is (a + c)/(b + d). Treat each fraction a/b as the integer vector (b, a). Then the mediant is the sum of the two vectors.

**Problem.** If a/b &lt; c/d and bc − ad = 1, the mediant is the unique fraction between them with smallest positive denominator.

**How the definition helps.** When bc − ad = 1 the vectors (b, a) and (d, c) have determinant 1, so they form a basis of the integer lattice. So a fraction strictly between them has a vector m(b, a) + n(d, c) with positive integers m and n (our own proof). Its denominator mb + nd takes its smallest value b + d only when m = n = 1, which gives the mediant.

**Wikipedia:** [Mediant (mathematics)](https://en.wikipedia.org/wiki/Mediant_%28mathematics%29). It says: “The vertex of the parallelogram opposite to the origin of coordinates is the point (b+d,a+c), which is the mediant of a/b and c/d.”

**Sources:** none listed.

### Angles make roots of unity cyclic

**Remember:** Measuring unit-circle points by turn angle mod 1 turns multiplication of nth roots into addition mod n.

*True by definition.* Rank \#13481. MSC 97F50 (Real numbers, complex numbers (educational aspects)), 12D05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The angle of a point on the unit circle of the complex plane is its counterclockwise angle from 1. Measure the angle in turns and count it modulo one turn.

**Problem.** For every positive integer n, the complex nth roots of 1 under multiplication form a group isomorphic to the integers modulo n under addition.

**How the definition helps.** By Euler's formula, multiplying unit complex numbers adds their angles (our own). Raising to the nth power multiplies the angle by n, so the nth roots of 1 have angles j/n for j = 0, …, n − 1 (our own). Multiplying two roots adds their angles, so their indices j add modulo n (our own).

**Paper or page:** [Isomorphism between Roots of Unity under Multiplication and Integers under Modulo Addition](https://proofwiki.org/wiki/Isomorphism_between_Roots_of_Unity_under_Multiplication_and_Integers_under_Modulo_Addition). It says: “Then (Rₙ, ×) and (ℤₙ, +ₙ) are isomorphic algebraic structures.”

**Sources:** none listed.

### Powers of ten detect terminating decimals

**Remember:** A terminating decimal is an integer divided by 10ᵏ, so reduced fractions terminate iff q divides 10ᵏ.

*True by definition.* Rank \#13532. MSC 97F40 (Integers, rational numbers (educational aspects)), 11A63. arXiv math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A number has a terminating decimal if it equals an integer divided by 10ᵏ for some k ≥ 0. Its k decimal places then count units of 10⁻ᵏ.

**Problem.** A reduced fraction has a terminating decimal exactly when its positive denominator has no prime factors other than 2 and 5.

**How the definition helps.** A reduced fraction p/q equals an integer over 10ᵏ exactly when q divides 10ᵏ, because p and q share no factor (our own). The divisors of powers of ten are exactly the numbers 2ᵃ5ᵇ (our own).

**Wikipedia:** [Repeating decimal](https://en.wikipedia.org/wiki/Repeating_decimal). It says: “if all the prime factors of the denominator of the fully reduced fractional form are also factors of the base.”

**Paper or page:** [Length of Reciprocal of Product of Powers of 2 and 5](https://proofwiki.org/wiki/Length_of_Reciprocal_of_Product_of_Powers_of_2_and_5). It says: “when expressed as a decimal expansion, terminate after m digits.”

**Sources:** none listed.

### Counting residues gives Hermite's floor identity

**Remember:** Reading ⌊x⌋ as the count of positive integers ≤ x splits ⌊nx⌋ by residue mod n into Hermite's sum.

*True by definition.* Rank \#13533. MSC 97F40 (Integers, rational numbers (educational aspects)), 11A07. arXiv math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For x ≥ 0, read ⌊x⌋ as the number of positive integers at most x.

**Problem.** Let x ≥ 0 and let n be a positive integer. Then ⌊x⌋ + ⌊x + 1/n⌋ + ⋯ + ⌊x + (n − 1)/n⌋ = ⌊nx⌋.

**How the definition helps.** Count the positive integers at most nx by their residue modulo n (our own proof). Each one is nk − j with k ≥ 1 and 0 ≤ j &lt; n, and nk − j ≤ nx means k ≤ x + j/n. So the class of j contributes ⌊x + j/n⌋, and the classes together give ⌊nx⌋.

**Paper or page:** [Hermite's identity and the quadratic reciprocity law](https://arxiv.org/abs/2206.01170v1). It says: “For all real values x ≥ 0 and all natural numbers n ≥ 1 we have ⌊x⌋ + ⌊x + 1/n⌋ + … + ⌊x + (n−1)/n⌋ = ⌊nx⌋.”

**Sources:**

- [Franz Lemmermeyer, Hermite's identity and the quadratic reciprocity law](https://arxiv.org/abs/2206.01170v1)

### Unique parallels make triangle angle sums equal 180 degrees

**Remember:** Drawing the unique parallel through a triangle vertex copies base angles to form a 180° straight line.

*True by definition.* Rank \#3590. MSC 97G10 (Comprehensive works on geometry education), 51M04. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Euclid's parallel postulate (equivalently Playfair's axiom) asserts that through any point not on a given line there passes exactly one line in the plane parallel to it.

**Problem.** In neutral geometry, the parallel postulate holds if and only if the interior angles of every triangle sum to exactly 180°.

**How the definition helps.** Drawing the unique parallel to base BC through vertex A copies angles B and C as alternate interior angles beside angle A, forming a 180° straight angle in one picture (our own). Isolating this single axiom cleanly separates Euclidean from hyperbolic and spherical geometry.

**Wikipedia:** [Parallel postulate](https://en.wikipedia.org/wiki/Parallel_postulate). It says: “In geometry, the parallel postulate is the fifth postulate in Euclid's Elements and a distinctive axiom in Euclidean geometry.”

**Sources:**

- Robin Hartshorne, Geometry: Euclid and Beyond (2000)

### Euler characteristic V − E + F = 2 constrains every convex polyhedron

**Remember:** Keeping χ = V − E + F invariant under edge contractions proves V − E + F = 2 and limits Platonic solids to five.

*True by definition.* Rank \#3619. MSC 97G20 (Informal geometry (educational aspects)), 52B05, 57M15. arXiv math.CO, math.GT. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Euler characteristic of a polyhedron or connected planar map with V vertices, E edges, and F faces is the alternating sum χ = V − E + F.

**Problem.** Every convex polyhedron satisfies V − E + F = 2, forcing at least one face with ≤ 5 edges and restricting regular Platonic solids to exactly five.

**How the definition helps.** Projecting a convex polyhedron onto the plane and repeatedly deleting edges that merge two faces leaves V − E + F unchanged until a tree remains, where V − E = 1 and F = 1 give 2 immediately (our own). Double counting edges against V − E + F = 2 then solves Platonic classification in three lines.

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “In mathematics, and more specifically in algebraic topology and polyhedral combinatorics, the Euler characteristic (or Euler number, or Euler–Poincaré characteristic) is a topological invariant, a number that describes a topological space's shape or structure regardless of the way it is bent.”

**Sources:**

- Imre Lakatos, Proofs and Refutations (1976)

### Half-central inscribed angles make Thales's theorem immediate

**Remember:** Equating an inscribed angle to half its central arc makes Thales's theorem and cyclic angle sums instant.

*True by definition.* Rank \#5402. MSC 97G40 (Plane and solid geometry (educational aspects)), 51M04. arXiv math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An inscribed angle in a circle is formed by two chords sharing an endpoint on the circle, subtending the arc between their other endpoints.

**Problem.** Every inscribed angle equals half the central angle subtending the same arc; hence any angle inscribed in a semicircle is 90° and opposite angles of a cyclic quadrilateral sum to 180°.

**How the definition helps.** Drawing radii to the endpoints creates isosceles triangles whose exterior central angle equals twice the base inscribed angle; diameters subtend 180° (giving 90°) and opposite chords subtend complementary arcs summing to 360° (giving 180°) (our own). Relating chords to arcs turns angle chasing into arithmetic.

**Wikipedia:** [Inscribed angle](https://en.wikipedia.org/wiki/Inscribed_angle). It says: “In geometry, an inscribed angle is the angle formed in the interior of a circle where two chords intersect on the circle.”

**Sources:**

- H. S. M. Coxeter and S. L. Greitzer, Geometry Revisited (1967)

### Arc-length radians make sin θ / θ tend to 1 with no extra factor

**Remember:** Measuring angle as arc length divided by radius sets sector area to r²θ/2 and makes d/dθ(sin θ) = cos θ cleanly.

*True by definition.* Rank \#5434. MSC 97G60 (Plane and spherical trigonometry (educational aspects)), 97I40, 26A06. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The radian measure of a central angle in a circle of radius r is the dimensionless ratio θ = s / r of subtended arc length s to radius r.

**Problem.** In radian measure, lim<sub>θ→0</sub> (sin θ)/θ = 1 and (sin θ)' = cos θ with unit scaling factor 1 instead of π/180.

**How the definition helps.** Comparing the inscribed triangle, circular sector, and circumscribed tangent triangle on the unit circle yields sin θ &lt; θ &lt; tan θ immediately because sector area is exactly θ/2 in radians; squeezing gives (sin θ)/θ → 1 (our own). Calibrating angle to arc length clears calculus of arbitrary degree constants.

**Wikipedia:** [Radian](https://en.wikipedia.org/wiki/Radian). It says: “It is defined such that one radian is the angle subtended at the center of a plane circle by an arc that is equal in length to the radius.”

**Sources:**

- Michael Spivak, Calculus (2008)

### Norm-induced Euclidean distance proves the triangle inequality cleanly

**Remember:** Defining d(x, y) = √⟨x − y, x − y⟩ proves the n-D triangle inequality in two lines via Cauchy–Schwarz.

*True by definition.* Rank \#6107. MSC 97G10 (Comprehensive works on geometry education), 51K05. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Euclidean distance between points x, y ∈ ℝ<sup>n</sup> is d(x, y) = ‖x − y‖ = √(∑ (x<sub>i</sub> − y<sub>i</sub>)²).

**Problem.** Euclidean distance satisfies the triangle inequality d(x, z) ≤ d(x, y) + d(y, z) in every dimension n, making ℝ<sup>n</sup> a metric space.

**How the definition helps.** Squaring ‖u + v‖² = ‖u‖² + 2⟨u, v⟩ + ‖v‖² and bounding ⟨u, v⟩ ≤ ‖u‖‖v‖ by Cauchy–Schwarz gives ‖u + v‖² ≤ (‖u‖ + ‖v‖)² in two lines regardless of dimension (our own). Algebra replaces awkward high-dimensional projections.

**Wikipedia:** [Euclidean distance](https://en.wikipedia.org/wiki/Euclidean_distance). It says: “In mathematics, the Euclidean distance between two points in a Euclidean space is the length of the line segment between them. It can be calculated from the Cartesian coordinates of the points using the Pythagorean theorem”

**Sources:**

- H. S. M. Coxeter, Introduction to Geometry (1969)

### Cross products encode 3D orthogonality and parallelogram area

**Remember:** Defining a × b perpendicular to a and b with length ‖a‖‖b‖ sin θ computes plane normals and volumes in one product.

*True by definition.* Rank \#6139. MSC 97G70 (Analytic geometry, vector algebra (educational aspects)), 15A72. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The cross product a × b of two vectors in oriented 3D Euclidean space is the vector perpendicular to both a and b (by the right-hand rule) whose magnitude equals the parallelogram area ‖a‖‖b‖ sin θ.

**Problem.** For any 3D vectors, a × b = 0 iff a and b are parallel, \|(a × b) · c\| equals the parallelepiped volume, and ‖a × b‖² + (a · b)² = ‖a‖²‖b‖² (Lagrange's identity).

**How the definition helps.** Combining area magnitude ‖a‖‖b‖ sin θ with the normal direction turns base-times-height volume directly into the scalar triple product (a × b) · c = det\[a, b, c\], while sin²θ + cos²θ = 1 yields Lagrange's identity instantly (our own). One bilinear product replaces trigonometric 3D projections.

**Wikipedia:** [Cross product](https://en.wikipedia.org/wiki/Cross_product). It says: “In mathematics, the cross product or vector product (occasionally directed area product, to emphasize its geometric significance) is a binary operation on two vectors in a three-dimensional oriented Euclidean vector space”

**Sources:**

- Jerrold E. Marsden and Anthony Tromba, Vector Calculus (2012)

### One focus-directrix eccentricity ratio unifies all conic sections

**Remember:** Fixing focus-to-directrix distance ratio e unifies circles, ellipses, parabolas, and hyperbolas in one formula.

*True by definition.* Rank \#7815. MSC 97G70 (Analytic geometry, vector algebra (educational aspects)), 51N20. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The eccentricity e ≥ 0 of a conic section is the constant ratio PF / d(P, L) between a point's distance to a focus F and its distance to the corresponding directrix line L.

**Problem.** Every nondegenerate conic shares the single polar equation r = p / (1 + e cos θ), classifying circles (e = 0), ellipses (0 &lt; e &lt; 1), parabolas (e = 1), and hyperbolas (e &gt; 1) by one number.

**How the definition helps.** Placing the focus at the origin makes PF = r and d(P, L) = d − r cos θ, so r = e(d − r cos θ) solves immediately for r = ed / (1 + e cos θ), showing boundedness iff e &lt; 1 directly from the denominator 1 + e cos θ (our own). One dimensionless ratio replaces three separate conic derivations.

**Wikipedia:** [Eccentricity (mathematics)](https://en.wikipedia.org/wiki/Eccentricity_%28mathematics%29). It says: “In mathematics, the eccentricity of a conic section is a non-negative real number that uniquely characterizes its shape.”

**Sources:**

- H. S. M. Coxeter, Introduction to Geometry (1969)

### Equidistant bisector loci guarantee every triangle's circumcenter

**Remember:** Characterizing a perpendicular bisector as {P : PA = PB} makes the three side bisectors concur at the circumcenter.

*True by definition.* Rank \#10095. MSC 97G40 (Plane and solid geometry (educational aspects)), 51M04. arXiv math.HO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The perpendicular bisector of a line segment AB is the line through its midpoint perpendicular to AB, equivalently the locus of all points equidistant from A and B.

**Problem.** The three perpendicular bisectors of any triangle concur at a single point equidistant from all three vertices (the unique circumcenter).

**How the definition helps.** Let O be the intersection of the perpendicular bisectors of AB and BC; then OA = OB by the first locus and OB = OC by the second, so OA = OC puts O automatically on the third bisector of AC (our own). Locus characterization turns concurrency into transitivity of equality.

**Wikipedia:** [Bisection](https://en.wikipedia.org/wiki/Bisection). It says: “The most often considered types of bisectors are the line segment bisector, a line that passes through the midpoint of a given line segment, and the angle bisector, a line that passes through the vertex of an angle”

**Sources:**

- H. S. M. Coxeter and S. L. Greitzer, Geometry Revisited (1967)

### Parallel shears preserve area and collapse triangles to rectangles

**Remember:** Sliding lines parallel to a base has determinant 1, equating all equal-base, equal-height areas at once.

*True by definition.* Rank \#11129. MSC 97G30 (Area and volume (educational aspects)), 51N20. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A shear mapping in the plane displaces every point parallel to a fixed axis by an amount proportional to its signed distance from that axis, represented by a unit-determinant matrix \[\[1, k\], \[0, 1\]\].

**Problem.** Every shear preserves areas of all plane figures, immediately proving the parallelogram area formula base × height and Euclid's windmill proof of Pythagoras.

**How the definition helps.** Because a shear matrix is triangular with diagonal entries 1, its determinant is 1, and geometrically it keeps every slice parallel to the base at unchanged length and height (our own). Sliding a parallelogram into a rectangle proves area = b · h in one move.

**Wikipedia:** [Shear mapping](https://en.wikipedia.org/wiki/Shear_mapping). It says: “In plane geometry, a shear mapping is an affine transformation that displaces each point in a fixed direction by an amount proportional to its signed distance from a given line parallel to that direction.”

**Sources:**

- H. S. M. Coxeter, Introduction to Geometry (1969)

### Unit-circle coordinates make cos²θ + sin²θ = 1 automatic

**Remember:** Defining (cos θ, sin θ) as the unit-circle point at angle θ handles all angles and gives cos²θ + sin²θ = 1.

*True by definition.* Rank \#11987. MSC 97G60 (Plane and spherical trigonometry (educational aspects)), 97G70. arXiv math.HO. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For any real angle θ, cos θ and sin θ are the x- and y-coordinates of the point reached by turning counterclockwise by θ from (1, 0) on the unit circle x² + y² = 1.

**Problem.** Sine and cosine are defined for all real angles and satisfy cos²θ + sin²θ = 1 everywhere.

**How the definition helps.** Because (cos θ, sin θ) lies on x² + y² = 1 by definition, cos²θ + sin²θ = 1 needs no triangle casework across quadrants (our own). Lifting trig from acute right triangles onto the circle also makes periodicity and sign symmetries immediate from circle reflections.

**Wikipedia:** [Unit circle](https://en.wikipedia.org/wiki/Unit_circle). It says: “If (x, y) is a point on the unit circle's circumference, then \|x\| and \|y\| are the lengths of the legs of a right triangle whose hypotenuse has length 1. Thus, by the Pythagorean theorem, x and y satisfy the equation x²+y²=1.”

**Sources:**

- I. M. Gelfand and Mark Saul, Trigonometry (2001)

### Vertex-angle divisibility restricts regular plane tilings to three

**Remember:** Fitting k regular n-gon angles around 360° reduces all regular plane tilings to (n − 2)(k − 2) = 4.

*True by definition.* Rank \#12011. MSC 97G20 (Informal geometry (educational aspects)), 52C20. arXiv math.MG, math.HO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A regular edge-to-edge tiling of the Euclidean plane covers the plane without gaps or overlaps using congruent regular n-gons meeting k at every vertex.

**Problem.** The only regular tilings of the Euclidean plane use equilateral triangles (n = 3), squares (n = 4), or regular hexagons (n = 6).

**How the definition helps.** Because the interior angle of a regular n-gon is (n − 2)π/n, meeting k times around a vertex requires k(n − 2)π/n = 2π, which rearranges directly into (n − 2)(k − 2) = 4 whose only positive integer solutions are (3, 6), (4, 4), and (6, 3) (our own). Local angle sums classify a global plane covering.

**Wikipedia:** [Euclidean tilings by convex regular polygons](https://en.wikipedia.org/wiki/Euclidean_tilings_by_convex_regular_polygons). It says: “Tilings of the Euclidean plane by convex regular polygons have been widely used since antiquity. The first systematic mathematical treatment was that of Kepler in his Harmonice Mundi (Latin: The Harmony of the World, 1619).”

**Sources:**

- Branko Grünbaum and G. C. Shephard, Tilings and Patterns (1987)

### Signed triangles add to polygon area

**Remember:** Orienting each triangle OP<sub>iP</sub><sub>i+1</sub> by determinant sign cancels interior edges and sums to polygon area.

*Makes the theorem clean to state or prove.* Rank \#12528. MSC 97G30 (Area and volume (educational aspects)), 51N20, 01A50. arXiv math.HO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The signed area of a triangle PQR is half the determinant of the vectors Q − P and R − P. It is positive when the vertices run counterclockwise and changes sign when their order reverses.

**Problem.** For a simple polygon P₁…Pₙ traced counterclockwise and any point O, the signed areas of the triangles OPᵢPᵢ₊₁ sum to the area of the polygon.

**How the definition helps.** Triangulate the polygon, orient each triangle counterclockwise, and check that the three signed areas from O to its edges sum to its area. Each internal edge appears in two triangles with opposite directions, so its two contributions cancel and only the boundary edges remain (our own proof).

**Wikipedia:** [Shoelace formula](https://en.wikipedia.org/wiki/Shoelace_formula). It says: “The triangle formula sums up the oriented areas Aᵢ of triangles OPᵢPᵢ₊₁:”

**Sources:** none listed.

### Paired orthographic projections reconstruct 3D shapes uniquely

**Remember:** Projecting onto two perpendicular planes keeps shared x-coordinates and recovers 3D true lengths planarly.

*True by definition.* Rank \#12710. MSC 97G80 (Descriptive geometry (educational aspects)), 51N05. arXiv math.HO, cs.GR. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Monge's descriptive geometry represents a 3D point (x, y, z) on one drawing sheet by its paired orthogonal projections (x, y) on the horizontal plane and (x, z) on the vertical plane, unfolded along the ground line.

**Problem.** Every 3D point is uniquely determined by its plan and elevation views, and the true length of any space segment equals the hypotenuse built from its projected length and elevation difference.

**How the definition helps.** Because the two projections share coordinate x and record orthogonal offsets y and z separately, unfolding places (x, y) and (x, z) on one vertical projector line and recovers √(Δx² + Δy² + Δz²) via one right-triangle construction (our own). Splitting 3D geometry into perpendicular projections makes engineering constructions purely planar.

**Wikipedia:** [Descriptive geometry](https://en.wikipedia.org/wiki/Descriptive_geometry). It says: “Descriptive geometry is a type of technical drawing and the branch of geometry which allows the representation of three-dimensional objects in two dimensions by using a specific set of procedures.”

**Sources:**

- Gaspard Monge, Géométrie descriptive (1799)

### Directed angles add without cases

**Remember:** Defining directed angles as ray-direction differences mod 360° makes angle sums telescope without cases.

*True by definition. Confidence: medium.* Rank \#13358. MSC 97G60 (Plane and spherical trigonometry (educational aspects)), 51M04. arXiv math.HO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Give each ray from a common vertex a direction, its counterclockwise angle from one fixed ray. The directed angle from ray A to ray B is the direction of B minus the direction of A, modulo 360°.

**Problem.** The directed angle from ray A to B plus that from B to C equals that from A to C modulo 360°.

**How the definition helps.** The middle direction cancels: (B − A) + (C − B) = C − A (our own). The ordinary smaller angle fails, since directions 0°, 90° and 0° give two angles of 90° but a total of 0° (our own counterexample).

**Wikipedia:** [Angle](https://en.wikipedia.org/wiki/Angle). It says: “the amount of rotation about the vertex of one ray to the other.”

**Sources:** none listed.

### Dot products handle vertical perpendiculars

**Remember:** Testing perpendicularity by dot product ac + bd = 0 avoids division and works for vertical lines too.

*True by definition.* Rank \#13392. MSC 97G70 (Analytic geometry, vector algebra (educational aspects)), 51N20. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The dot product of plane vectors (a, b) and (c, d) is ac + bd. A direction vector of a line is any nonzero vector along the line.

**Problem.** In orthonormal plane coordinates, two lines with direction vectors (a, b) and (c, d) are perpendicular exactly when ac + bd = 0. The test needs no special case for vertical lines.

**How the definition helps.** In orthonormal coordinates, the dot product of nonzero vectors is the product of their lengths and the cosine of their angle (our own). So it vanishes exactly at a right angle. The dot product never divides, but the negative-reciprocal slope test is undefined for a vertical line (our own comparison).

**Wikipedia:** [Dot product](https://en.wikipedia.org/wiki/Dot_product). It says: “the cosine of the (non oriented) angle between two vectors of length one is defined as their dot product.”

**Sources:** none listed.

### Center planes determine great circles

**Remember:** Defining great circles by planes through the center makes nonantipodal pairs span a unique plane.

*True by definition.* Rank \#13495. MSC 97G60 (Plane and spherical trigonometry (educational aspects)), 51M09. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A great circle is the intersection of a sphere with a plane through its center. Antipodal points are the two ends of a diameter.

**Problem.** Two distinct nonantipodal points on a given sphere determine exactly one great circle of that sphere.

**How the definition helps.** Great circles through two points correspond to planes that contain the center and both points. Two distinct nonantipodal points have linearly independent radius vectors, which span exactly one plane through the center (our own explanation). Antipodal points have dependent vectors, and every plane containing their diameter gives a great circle through them.

**Wikipedia:** [Great circle](https://en.wikipedia.org/wiki/Great_circle). It says: “For any pair of distinct non-antipodal points on the sphere, there is a unique great circle passing through both.”

**Sources:** none listed.

### Rhombi include squares for the diagonal test

**Remember:** Defining a rhombus as any equal-sided quadrilateral, squares included, makes the diagonal test exact.

*Makes the theorem clean to state or prove.* Rank \#13514. MSC 97G40 (Plane and solid geometry (educational aspects)), 01A20, 51M04. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A rhombus is a simple quadrilateral of positive area with four equal sides, squares included.

**Problem.** A simple quadrilateral is a rhombus exactly when its diagonals bisect each other at right angles.

**How the definition helps.** Each vertex of a rhombus is equally far from its two neighbours, so it lies on the perpendicular bisector of the diagonal that joins them. So the diagonals are perpendicular and bisect each other (our own proof). Conversely, the four right triangles at the crossing have equal legs, so the four sides are equal. Excluding squares, as Euclid did, would break this exact test.

**Wikipedia:** [Rhombus](https://en.wikipedia.org/wiki/Rhombus). It says: “Euclid's original definition and some English dictionaries' definition of rhombus excludes squares, but modern mathematicians prefer the inclusive definition.”

**Paper or page:** [An analysis of Euclid's geometrical foundations](https://arxiv.org/abs/2501.17406v3). It says: “In every rhombus the diagonals intersect at their midpoints and are mutually perpendicular.”

**Sources:**

- [Peter M Johnson, An analysis of Euclid's geometrical foundations](https://arxiv.org/abs/2501.17406v3)

### Congruent shapes make similarity reflexive

**Remember:** Allowing scale factor 1 in dilations makes every figure similar to itself, giving an equivalence.

*True by definition.* Rank \#13531. MSC 97G50 (Transformation geometry (educational aspects)), 51M05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Two plane figures are similar if a dilation by some positive factor, possibly one, followed by a rigid motion maps one onto the other.

**Problem.** Similarity is an equivalence relation on plane figures.

**How the definition helps.** Factor one makes every figure similar to itself (our own explanation). Inverting a similarity inverts its factor and composing similarities multiplies factors, which gives symmetry and transitivity. If factor one were excluded, an enlargement followed by its inverse would break transitivity (our own explanation).

**Wikipedia:** [Similarity (geometry)](https://en.wikipedia.org/wiki/Similarity_%28geometry%29). It says: “Two congruent shapes are similar, with a scale factor of 1.”

**Sources:** none listed.

### Equilateral triangles have no unique Euler line

**Remember:** Defining the Euler line via distinct circumcenter and centroid isolates equilateral exceptions cleanly.

*Rules out counterexamples.* Rank \#13534. MSC 97G40 (Plane and solid geometry (educational aspects)), 01A50, 51M04. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The circumcenter of a triangle is the center of the circle through its three vertices. The centroid is the average of the three vertices. The Euler line is the line through the circumcenter and the centroid, when these two points differ.

**Problem.** Every nonequilateral triangle determines a unique Euler line, which also contains the orthocenter, where the altitudes meet.

**How the definition helps.** Put the circumcenter at the origin, write a, b, c for the vertex vectors, and let h = a + b + c (our own). Then h − a = b + c is perpendicular to b − c, because b and c have equal length. So h lies on the altitude from a, and in the same way on every altitude, so h is the orthocenter. The centroid is h/3, so h lies on the Euler line, and no line is determined only when h = 0, the equilateral case.

**Wikipedia:** [Euler line](https://en.wikipedia.org/wiki/Euler_line). It says: “In equilateral triangles, these four points coincide, but in any other triangle they are all distinct from each other”

**Sources:** none listed.

### Bases give every vector unique coordinates and fix dimension

**Remember:** Combining spanning with linear independence gives unique coordinates and locks every basis to the same size.

*True by definition.* Rank \#2542. MSC 97H60 (Linear algebra (educational aspects)), 15A03. arXiv math.HO, math.RA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A basis of a vector space V is a linearly independent subset B that spans V, equivalently a subset such that every vector in V is a unique finite linear combination of elements of B.

**Problem.** Any two finite bases of a vector space V have the exact same cardinality (dimension), and every linear map on V is uniquely determined by its values on a basis.

**How the definition helps.** Spanning guarantees a coordinate representation exists while linear independence forces any two representations to subtract to the zero combination with zero coefficients, establishing an isomorphism V ≅ F<sup>n</sup> (our own). The Steinitz exchange lemma then locks the basis size as an invariant.

**Wikipedia:** [Basis (linear algebra)](https://en.wikipedia.org/wiki/Basis_%28linear_algebra%29). It says: “In mathematics, a set B of elements of a vector space V is called a basis (pl.: bases) if every element of V can be written in a unique way as a finite linear combination of elements of B.”

**Sources:**

- Sheldon Axler, Linear Algebra Done Right (2024)

### Polynomial division turns every root a into a linear factor x − a

**Remember:** Dividing f(x) by x − a leaves remainder f(a), proving f(a) = 0 ⇔ (x − a) \| f(x) and capping roots at deg f.

*True by definition.* Rank \#4809. MSC 97H20 (Elementary algebra (educational aspects)), 12E05. arXiv math.HO, math.AC. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a polynomial f(x) over a commutative ring and scalar a, division by the monic linear polynomial x − a writes f(x) = (x − a)q(x) + r with constant remainder r.

**Problem.** An element a is a root of f(x) iff (x − a) divides f(x) (Factor theorem), and a nonzero polynomial of degree n over an integral domain has at most n roots.

**How the definition helps.** Evaluating f(x) = (x − a)q(x) + r at x = a kills (a − a)q(a) and forces r = f(a) in one line; peeling off one linear factor per distinct root caps the root count at deg f by induction (our own). Division by x − a turns root finding into factoring.

**Wikipedia:** [Factor theorem](https://en.wikipedia.org/wiki/Factor_theorem). It says: “Specifically, if f(x) is a (univariate) polynomial, then x−a is a factor of f(x) if and only if f(a)=0 (that is, a is a root of the polynomial).”

**Sources:**

- Michael Artin, Algebra (2011)

### Elementary symmetric polynomials read root sums from coefficients

**Remember:** Expanding a<sub>n</sub> ∏(x − r<sub>i</sub>) equates coefficients directly to elementary symmetric sums of the roots without solving.

*True by definition.* Rank \#6939. MSC 97H20 (Elementary algebra (educational aspects)), 12E05. arXiv math.HO, math.AC. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a degree-n polynomial a<sub>n</sub> x<sup>n</sup> + … + a<sub>0</sub> with roots r<sub>1</sub>, …, r<sub>n</sub>, Vieta's elementary symmetric polynomials are e<sub>k</sub> = ∑<sub>i<sub>1</sub> &lt; … &lt; i<sub>k</sub></sub> r<sub>i<sub>1</sub></sub> … r<sub>i<sub>k</sub></sub>.

**Problem.** Every elementary symmetric sum satisfies e<sub>k</sub> = (−1)<sup>k</sup> a<sub>n−k</sub> / a<sub>n</sub> (Vieta's formulas), letting any symmetric polynomial in the roots be evaluated directly from the coefficients.

**How the definition helps.** Comparing coefficients of x<sup>n−k</sup> on both sides of a<sub>n</sub> ∏(x − r<sub>i</sub>) = ∑ a<sub>j</sub> x<sup>j</sup> reads off every e<sub>k</sub> in one expansion with zero root extraction (our own). Symmetry makes power sums like ∑ r<sub>i</sub>² pure coefficient algebra.

**Wikipedia:** [Vieta's formulas](https://en.wikipedia.org/wiki/Vieta%27s_formulas). It says: “In mathematics, Vieta's formulas relate the coefficients of a polynomial to sums and products of its roots.”

**Sources:**

- Edward J. Barbeau, Polynomials (1989)

### Factoring makes matrix rank symmetric

**Remember:** Defining rank as the smallest k with A = BC makes row and column rank equal just by transposing.

*True by definition.* Rank \#10130. MSC 97H60 (Linear algebra (educational aspects)), 15A03. arXiv math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The rank of a matrix A is the smallest k with A = BC, where B has k columns and C has k rows. Take k = 0 for the zero matrix.

**Problem.** Every real matrix has row and column spaces of equal dimension.

**How the definition helps.** Transposing a factorization gives Aᵀ = CᵀBᵀ with the same k, so A and Aᵀ have the same rank (our own proof). The columns of A = BC lie in the span of the k columns of B, so k is at least the column-space dimension. A basis of the column space as the columns of B attains this, so the rank is the column-space dimension (our own proof). Applied to Aᵀ, the same rank is the row-space dimension.

**Paper or page:** [On the Column and Row Ranks of a Matrix](https://arxiv.org/abs/2112.06638v1). It says: “is equal to the dimension of its row space, i.e., the row rank and the column rank of a matrix A are equal.”

**Sources:**

- [Jun Lu, On the Column and Row Ranks of a Matrix](https://arxiv.org/abs/2112.06638v1)

### Two-sided neutral axioms force identity and inverses to be unique

**Remember:** Evaluating e · e' both ways gives e = e · e' = e', proving neutral elements and inverses unique in one line.

*True by definition.* Rank \#10166. MSC 97H10 (Comprehensive works on algebra education), 20M14. arXiv math.HO, math.GR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An identity (neutral) element e for a binary operation · on a set S satisfies e · x = x = x · e for every x ∈ S.

**Problem.** Any binary operation has at most one two-sided identity element, and in an associative monoid every invertible element has a unique two-sided inverse.

**How the definition helps.** If e and e' are both identities, then e = e · e' = e' directly; likewise if b and c are both inverses of a, then b = b · (a · c) = (b · a) · c = c in one line (our own). Requiring both left and right neutrality eliminates all uniqueness casework.

**Wikipedia:** [Identity element](https://en.wikipedia.org/wiki/Identity_element). It says: “In mathematics, an identity element or neutral element of a binary operation is an element that leaves unchanged every element when the operation is applied.”

**Sources:**

- David S. Dummit and Richard M. Foote, Abstract Algebra (2004)

### The kernel reduces linear injectivity to one vector

**Remember:** Defining ker L = {v : L(v) = 0} makes a linear map injective iff ker L = {0}, testing one fiber instead of all.

*True by definition.* Rank \#10744. MSC 97H60 (Linear algebra (educational aspects)), 15A04. arXiv math.HO, math.RA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The kernel (or null space) of a linear map L : V → W is ker(L) = {v ∈ V : L(v) = 0}.

**Problem.** A linear map L : V → W is injective if and only if ker(L) = {0}.

**How the definition helps.** By linearity, L(u) = L(v) is equivalent to L(u − v) = 0, meaning u − v ∈ ker(L) (our own). So checking that no two distinct inputs collide collapses to checking that only 0 maps to 0 (our own). Linearity translates every fiber onto the single subspace ker(L).

**Wikipedia:** [Kernel (linear algebra)](https://en.wikipedia.org/wiki/Kernel_%28linear_algebra%29). It says: “In mathematics, the kernel of a linear map, also known as the null space or nullspace, is the part of the domain which is mapped to the zero vector of the co-domain; the kernel is always a linear subspace of the domain.”

**Sources:**

- Sheldon Axler, Linear Algebra Done Right (2024)

### Completing the square exposes roots and extrema at once

**Remember:** Shifting x to x − h turns ax² + bx + c into a(x − h)² + k, solving for roots and the vertex in one step.

*True by definition.* Rank \#12032. MSC 97H20 (Elementary algebra (educational aspects)), 97H30. arXiv math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Completing the square rewrites a quadratic polynomial ax² + bx + c (a ≠ 0) in vertex form a(x − h)² + k, eliminating the linear term.

**Problem.** Every quadratic equation ax² + bx + c = 0 is solved by a single square root, and the real quadratic achieves its unique global extremum at x = h = −b/(2a).

**How the definition helps.** Because (x − h)² ≥ 0 with equality only at x = h, the vertex form reads off the minimum (for a &gt; 0) or maximum (for a &lt; 0) without calculus (our own). Setting a(x − h)² + k = 0 isolates (x − h)² = −k/a and produces the quadratic formula immediately. Shifting the coordinate origin absorbs the linear term.

**Wikipedia:** [Completing the square](https://en.wikipedia.org/wiki/Completing_the_square). It says: “In elementary algebra, completing the square is a technique for converting a quadratic polynomial of the form ax²+bx+c to the form a(x−h)²+k for some values of h and k.”

**Sources:**

- I. M. Gelfand and Alexander Shen, Algebra (1993)

### Epsilon–delta neighborhoods make limit laws algebraic

**Remember:** Defining lim f(x) = L by forcing \|f(x) − L\| &lt; ε on a punctured δ-ball turns limit laws into triangle inequalities.

*True by definition.* Rank \#3659. MSC 97I10 (Comprehensive works on analysis education), 97I20, 26A03. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f has limit L as x approaches p if for every ε &gt; 0 there exists δ &gt; 0 such that 0 &lt; \|x − p\| &lt; δ implies \|f(x) − L\| &lt; ε.

**Problem.** The limit of a sum, product, or nonzero quotient equals the sum, product, or quotient of the limits, and any limit is unique.

**How the definition helps.** Because ε can be split into ε/2 on a shared δ = min(δ<sub>1</sub>, δ<sub>2</sub>), the triangle inequality proves sum, product, and uniqueness laws directly without infinitesimals (our own). The work shifts from vague motion intuition to choosing δ from ε.

**Wikipedia:** [Limit of a function](https://en.wikipedia.org/wiki/Limit_of_a_function). It says: “We say that the function has a limit L at an input p, if f(x) gets closer and closer to L as x moves closer and closer to p.”

**Sources:**

- Michael Spivak, Calculus (2008)

### Linear-approximation differentiability makes the chain rule clean

**Remember:** Defining f(a + h) = f(a) + Lh + o(h) avoids dividing by zero increments so composing maps composes derivatives.

*True by definition.* Rank \#5467. MSC 97I40 (Differential calculus (educational aspects)), 26A24. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A function f is differentiable at a with derivative L if f(a + h) = f(a) + Lh + r(h) where the error satisfies r(h)/h → 0 as h → 0.

**Problem.** If g is differentiable at a and f is differentiable at g(a), then f ∘ g is differentiable at a with derivative (f ∘ g)'(a) = f'(g(a)) g'(a).

**How the definition helps.** Substituting g(a + h) = g(a) + g'(a)h + o(h) into f(b + k) = f(b) + f'(b)k + o(k) composes the linear parts directly without ever dividing by k = g(a + h) − g(a), which might vanish infinitely often (our own). The same form generalizes verbatim to ℝ<sup>n</sup>.

**Wikipedia:** [Differentiable function](https://en.wikipedia.org/wiki/Differentiable_function). It says: “A differentiable function is locally approximable by a linear function at each interior point, and does not contain any break, angle, or cusp.”

**Sources:**

- Michael Spivak, Calculus (2008)

### Taylor polynomials isolate remainder decay at order (x − a)<sup>k+1</sup>

**Remember:** Matching the first k derivatives at a forces the remainder's k derivatives to vanish, giving explicit error bounds.

*True by definition.* Rank \#5505. MSC 97I40 (Differential calculus (educational aspects)), 26A24, 41A58. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The k-th Taylor polynomial of a k-times differentiable function f at a is P<sub>k</sub>(x) = ∑<sub>j=0</sub><sup>k</sup> f<sup>(j)</sup>(a)(x − a)<sup>j</sup> / j!, the unique degree-k polynomial matching f and its first k derivatives at a.

**Problem.** For a (k + 1)-times differentiable function, the error f(x) − P<sub>k</sub>(x) equals f<sup>(k+1)</sup>(ξ)(x − a)<sup>k+1</sup>/(k + 1)! for some ξ between a and x.

**How the definition helps.** Because R<sub>k</sub> = f − P<sub>k</sub> and its first k derivatives all vanish at a, applying Cauchy's Mean Value Theorem (or repeated integration by parts) k + 1 times immediately extracts the factor (x − a)<sup>k+1</sup>/(k + 1)! (our own). The factorial weights are built in specifically to normalize the derivatives.

**Wikipedia:** [Taylor's theorem](https://en.wikipedia.org/wiki/Taylor%27s_theorem). It says: “Taylor's theorem gives an approximation of a k-times differentiable function around a given point by a polynomial of degree k, called the k-th-order Taylor polynomial.”

**Sources:**

- Tom M. Apostol, Calculus, Vol. 1 (1967)

### Interior extrema force zero derivatives and launch Rolle's theorem

**Remember:** An interior local extremum gives opposite signs to left and right secant slopes, forcing f'(c) = 0 and proving Rolle and MVT.

*True by definition.* Rank \#6176. MSC 97I40 (Differential calculus (educational aspects)), 26A24. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A point c in an open interval is a local extremum of f if f(c) ≥ f(x) (or f(c) ≤ f(x)) for all x in some neighborhood of c, and a stationary point if f'(c) = 0.

**Problem.** Every differentiable function attains zero derivative at every interior local extremum (Fermat's theorem), immediately yielding Rolle's theorem and the Mean Value Theorem.

**How the definition helps.** At an interior maximum c, difference quotients from the left are ≥ 0 while those from the right are ≤ 0; since both approach f'(c), it must be 0 (our own). Combining this one-line sign squeeze with extreme values on \[a, b\] yields Rolle's theorem and, after subtracting a secant line, the Mean Value Theorem.

**Wikipedia:** [Interior extremum theorem](https://en.wikipedia.org/wiki/Interior_extremum_theorem). It says: “the interior extremum theorem states that any local extremum of a real function at which it is differentiable is a stationary point. It is also known as Fermat's theorem”

**Sources:**

- Michael Spivak, Calculus (2008)

### Area accumulation proves the Fundamental Theorem of Calculus

**Remember:** Defining F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt traps F(x+h) − F(x) between min and max of f on \[x, x+h\], giving F'(x) = f(x).

*True by definition.* Rank \#8723. MSC 97I50 (Integral calculus (educational aspects)), 26A36. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Given a continuous function f on \[a, b\], its area accumulation function is F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt, the definite integral with variable upper limit x.

**Problem.** For any continuous function f on \[a, b\], the accumulation function F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt is differentiable with F'(x) = f(x).

**How the definition helps.** For small h &gt; 0, additivity of the integral makes F(x + h) − F(x) = ∫<sub>x</sub><sup>x+h</sup> f(t) dt, which is trapped between h · min f and h · max f on \[x, x + h\] (our own). Dividing by h and letting h → 0 squeezes (F(x + h) − F(x))/h to f(x) by continuity (our own). Turning the upper endpoint into a variable links global area to local slope.

**Wikipedia:** [Fundamental theorem of calculus](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus). It says: “the first fundamental theorem of calculus, states that for a continuous function f , an antiderivative or indefinite integral F can be obtained as the integral of f over an interval with a variable upper bound.”

**Sources:**

- Michael Spivak, Calculus (2008)

### Improper integrals extend comparison tests to unbounded regions

**Remember:** Defining ∫a<sup>∞</sup> f as lim{b→∞} ∫<sub>a</sub><sup>b</sup> f turns convergence of positive unbounded integrals into monotone boundedness.

*True by definition.* Rank \#12053. MSC 97I50 (Integral calculus (educational aspects)), 26A42. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An improper Riemann integral over an unbounded ray \[a, ∞) (or toward a vertical asymptote) is defined as the limit lim<sub>b → ∞</sub> ∫<sub>a</sub><sup>b</sup> f(x) dx of proper integrals on compact subintervals.

**Problem.** If 0 ≤ f(x) ≤ g(x) on \[a, ∞) and ∫<sub>a</sub><sup>∞</sup> g converges, then ∫<sub>a</sub><sup>∞</sup> f converges, and the integral test links positive series convergence to improper integrals.

**How the definition helps.** For nonnegative f, the partial integral F(b) = ∫<sub>a</sub><sup>b</sup> f is monotone increasing, so F(b) ≤ ∫<sub>a</sub><sup>∞</sup> g guarantees a finite limit by monotone convergence (our own). Reducing unbounded integration to a limit of proper integrals preserves linearity and comparison without needing Lebesgue theory.

**Wikipedia:** [Improper integral](https://en.wikipedia.org/wiki/Improper_integral). It says: “an improper integral is an extension of the notion of a definite integral to cases that violate the usual assumptions for that kind of integral.”

**Sources:**

- Michael Spivak, Calculus (2008)

### Logarithmic derivatives turn product rules into simple sums

**Remember:** Defining L(f) = f'/f turns multiplication and powers into addition and scaling, simplifying many-factor derivatives.

*True by definition.* Rank \#12323. MSC 97I40 (Differential calculus (educational aspects)), 26A06. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The logarithmic derivative of a nonzero differentiable function f is the relative rate of change f'/f, equal to (ln \|f\|)'.

**Problem.** The logarithmic derivative satisfies (fg)'/(fg) = f'/f + g'/g and (f<sup>r</sup>)'/f<sup>r</sup> = r(f'/f), giving immediate differentiation of products, quotients, and variable-exponent powers.

**How the definition helps.** Dividing the product rule (fg)' = f'g + fg' by fg separates the variables into a pure sum f'/f + g'/g, turning any k-fold product or rational function into a linear combination of single-factor terms (our own). The hard work reduces to recovering f' = f · (f'/f) at the end.

**Wikipedia:** [Logarithmic derivative](https://en.wikipedia.org/wiki/Logarithmic_derivative). It says: “the logarithmic derivative of a function f is defined by the formula f′f where f′ is the derivative of f. Intuitively, this is the infinitesimal relative change in f”

**Sources:**

- Tom M. Apostol, Calculus, Vol. 1 (1967)

### Product probabilities make independent expectations factor cleanly

**Remember:** Defining independence by P(A ∩ B) = P(A)P(B) makes E\[XY\] = E\[X\]E\[Y\] and powers binomial and product-space laws.

*True by definition.* Rank \#4848. MSC 97K50 (Probability theory (educational aspects)), 60A05. arXiv math.HO, math.PR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Events A and B are independent if P(A ∩ B) = P(A)P(B); random variables X and Y are independent if their joint distribution factors as the product of their marginals.

**Problem.** For independent random variables X and Y, E\[f(X)g(Y)\] = E\[f(X)\]E\[g(Y)\] and the probability of n independent trials factors directly into a product of single-trial probabilities.

**How the definition helps.** Because the joint sum ∑<sub>x,y</sub> x y P(X=x, Y=y) separates into (∑<sub>x</sub> x P(X=x))(∑<sub>y</sub> y P(Y=y)), factoring expectations and zero covariance follow in one line without conditioning on zero-probability events (our own). Defining independence via multiplication avoids division by zero when P(B) = 0.

**Wikipedia:** [Independence (probability theory)](https://en.wikipedia.org/wiki/Independence_%28probability_theory%29). It says: “Two events are independent, statistically independent, or stochastically independent if, informally speaking, the occurrence of one does not affect the probability of occurrence of the other”

**Sources:**

- Sheldon Ross, A First Course in Probability (2019)

### Pigeonhole counting forces collisions from size inequality alone

**Remember:** Comparing \|domain\| &gt; \|codomain\| proves a function cannot be injective, forcing two objects into one bin instantly.

*True by definition.* Rank \#6203. MSC 97K20 (Combinatorics (educational aspects)), 05A05. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The pigeonhole principle states that for any map from a finite set of n items into m containers with n &gt; m, at least one container receives at least two items (and in general at least ⌈n/m⌉ items).

**Problem.** Every sequence of n<sup>2</sup> + 1 distinct real numbers has a monotone subsequence of length n + 1, and every irrational has arbitrarily close rational approximations (Dirichlet).

**How the definition helps.** Once every container holds at most one item, the total item count cannot exceed m &lt; n, an immediate contradiction (our own). All creative work moves from chasing cases to designing the right bins (such as fractional-part intervals or increasing/decreasing length pairs).

**Wikipedia:** [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle). It says: “the pigeonhole principle states that if n items are put into m containers, with n &gt; m, then at least one container must contain more than one item.”

**Sources:**

- Miklós Bóna, A Walk Through Combinatorics (2017)

### Indicator variables compute dependent expectations easily

**Remember:** Turning each event A into 1<sub>A</sub> ∈ {0, 1} with E\[1<sub>A</sub>\] = P(A) sums expectations even when events depend on each other.

*True by definition.* Rank \#6975. MSC 97K50 (Probability theory (educational aspects)), 60C05. arXiv math.HO, math.PR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The indicator random variable 1<sub>A</sub> of an event A equals 1 when A occurs and 0 otherwise, so E\[1<sub>A</sub>\] = P(A).

**Problem.** A uniformly random permutation of n items has expected number of fixed points equal to 1, regardless of n.

**How the definition helps.** Write the total count of fixed points as X = ∑<sub>i=1</sub><sup>n</sup> 1<sub>A<sub>i</sub></sub>, where A<sub>i</sub> is the event that item i stays fixed (our own). By linearity of expectation—which needs no independence—E\[X\] = ∑ P(A<sub>i</sub>) = n · (1/n) = 1 (our own). Embedding events as 0-1 numbers bypasses computing the entire joint distribution.

**Wikipedia:** [Indicator function](https://en.wikipedia.org/wiki/Indicator_function). It says: “an indicator function or a characteristic function of a subset of a set is a function that maps elements of the subset to one, and all other elements to zero.”

**Sources:**

- Sheldon Ross, A First Course in Probability (2019)

### Inclusion–exclusion cancels overcounts via alternating intersection sums

**Remember:** Expanding ∏(1 − 1<sub>A<sub>i</sub></sub>) counts elements outside all A<sub>i</sub> via alternating intersection sums, solving derangements fast.

*True by definition.* Rank \#7013. MSC 97K20 (Combinatorics (educational aspects)), 05A19. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The inclusion–exclusion principle expresses the size of a union (or its complement) as an alternating sum of sizes of all k-fold intersections: \|⋃ A<sub>i</sub>\| = ∑<sub>∅ ≠ S</sub> (−1)<sup>\|S\|−1</sup> \|⋂<sub>i ∈ S</sub> A<sub>i</sub>\|.

**Problem.** The number of derangements of n elements and Euler's totient φ(n) follow directly without case-by-case overlap tracking.

**How the definition helps.** An element lying in exactly m ≥ 1 of the sets is counted ∑<sub>k=1</sub><sup>m</sup> (−1)<sup>k−1</sup> C(m, k) = 1 − (1 − 1)<sup>m</sup> = 1 time by the binomial theorem, while an element in none is counted 0 times (our own). The hard work reduces to computing symmetric intersection sizes.

**Wikipedia:** [Inclusion–exclusion principle](https://en.wikipedia.org/wiki/Inclusion%E2%80%93exclusion_principle). It says: “the inclusion–exclusion principle (commonly referred to as PIE) is a counting technique which generalizes the familiar method of obtaining the number of elements in the union of two finite sets”

**Sources:**

- Richard P. Stanley, Enumerative Combinatorics, Vol. 1 (2012)

### Bipartite vertex partitions characterize graphs without odd cycles

**Remember:** Splitting vertices into two independent parts U, V turns 2-colorability into a parity check that rules out odd cycles.

*True by definition.* Rank \#7852. MSC 97K30 (Graph theory (educational aspects)), 05C75. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A graph G = (V, E) is bipartite if its vertex set can be partitioned into two disjoint independent sets U and W so that every edge has one endpoint in U and one in W.

**Problem.** A graph is bipartite if and only if it contains no cycle of odd length (König's characterization).

**How the definition helps.** Any walk in a bipartite graph alternates between U and W, so returning to the start takes an even number of steps (our own). Conversely, coloring vertices by breadth-first distance parity from a root can only fail when an edge links two same-parity vertices, which immediately closes an odd cycle (our own).

**Wikipedia:** [Bipartite graph](https://en.wikipedia.org/wiki/Bipartite_graph). It says: “a bipartite graph (or bigraph) is a graph whose vertices can be divided into two disjoint and independent sets U and V, that is, every edge connects a vertex in U to one in V.”

**Sources:**

- Reinhard Diestel, Graph Theory (2017)

### Counting subsets makes Pascal's recurrence immediate

**Remember:** Defining C(n, k) as the number of k-subsets splits subsets by whether element n is in or out for Pascal's rule.

*True by definition.* Rank \#8763. MSC 97K20 (Combinatorics (educational aspects)), 05A10. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The binomial coefficient C(n, k) is defined combinatorially as the number of k-element subsets of a fixed n-element set.

**Problem.** For 1 ≤ k ≤ n − 1, binomial coefficients satisfy Pascal's recurrence C(n, k) = C(n − 1, k − 1) + C(n − 1, k) and are always integers.

**How the definition helps.** Fix one element of the n-set: every k-subset either contains it (leaving C(n − 1, k − 1) choices for the rest) or omits it (leaving C(n − 1, k) choices), proving Pascal's identity without factorial algebra (our own). Integrality is also automatic because subsets are counted by whole numbers (our own).

**Wikipedia:** [Binomial coefficient](https://en.wikipedia.org/wiki/Binomial_coefficient). It says: “In combinatorics the symbol C(n, k) is usually read as "n choose k" because there are C(n, k) ways to choose an (unordered) subset of k elements from a fixed set of n elements.”

**Sources:**

- Richard P. Stanley, Enumerative Combinatorics, Vol. 1 (2012)

### Double counting proves identities by summing one incidence table twice

**Remember:** Counting a set of pairs S ⊆ A × B by rows versus columns equates two sums directly without algebra or induction.

*True by definition.* Rank \#8802. MSC 97K20 (Combinatorics (educational aspects)), 05A19, 00A07. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** Double counting counts the cardinality of a finite incidence set S ⊆ A × B in two ways—summing fiber sizes over a ∈ A and over b ∈ B—to deduce ∑<sub>a</sub> \|S<sub>a</sub>\| = ∑<sub>b</sub> \|S<sup>b\|</sup>.

**Problem.** Combinatorial identities such as ∑ d(k) = ∑ ⌊n/k⌋, Sperner-type LYM bounds, and incidence inequalities follow in one step from choosing the right pair set.

**How the definition helps.** Summing a 0–1 matrix along rows or along columns trivially gives the same total of 1s (our own). The entire proof reduces to spotting the right bipartite incidence relation between the two sides of the identity.

**Wikipedia:** [Double counting (proof technique)](https://en.wikipedia.org/wiki/Double_counting_%28proof_technique%29). It says: “double counting, also called counting in two ways, is a combinatorial proof technique for showing that two expressions are equal by demonstrating that they are two ways of counting the size of one set.”

**Sources:**

- Martin Aigner and Günter M. Ziegler, Proofs from THE BOOK (2018)

### Eulerian trails reduce global edge traversal to local degree parity

**Remember:** Pairing every entry edge with an exit edge makes a connected graph Eulerian iff every vertex has even degree.

*True by definition.* Rank \#8834. MSC 97K30 (Graph theory (educational aspects)), 05C45. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An Eulerian circuit (or trail) in a finite graph is a closed (or open) walk that traverses every edge of the graph exactly once.

**Problem.** A connected graph has an Eulerian circuit if and only if every vertex has even degree (Euler's Königsberg theorem).

**How the definition helps.** Every visit to a vertex uses two incident edges (one in, one out), making even degrees necessary in one line (our own). Sufficiency follows because even degrees prevent any greedy walk from getting stuck away from its start, and unused edges splice in as closed sub-circuits (our own).

**Wikipedia:** [Eulerian path](https://en.wikipedia.org/wiki/Eulerian_path). It says: “Euler proved that a necessary condition for the existence of Eulerian circuits is that all vertices in the graph have an even degree, and stated without proof that connected graphs with all vertices of even degree have an Eulerian circuit.”

**Sources:**

- Douglas B. West, Introduction to Graph Theory (2001)

### Conditional probability makes Bayes' theorem a swap

**Remember:** Defining P(A \| B) = P(A ∩ B)/P(B) equates P(A \| B)P(B) and P(B \| A)P(A), giving Bayes' theorem in one line.

*True by definition.* Rank \#9404. MSC 97K50 (Probability theory (educational aspects)), 60A05. arXiv math.HO, math.PR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For events A and B with P(B) &gt; 0, the conditional probability of A given B is P(A \| B) = P(A ∩ B) / P(B).

**Problem.** For any two events A and B with positive probability, P(A \| B) = P(B \| A) P(A) / P(B).

**How the definition helps.** Intersection is symmetric, so P(A ∩ B) = P(B ∩ A). Expanding both sides by the definition gives P(A \| B)P(B) = P(B \| A)P(A), and dividing by P(B) yields Bayes' theorem immediately (our own). All the conceptual work moves to specifying the sample space and prior probabilities.

**Wikipedia:** [Conditional probability](https://en.wikipedia.org/wiki/Conditional_probability). It says: “This can also be understood as the fraction of probability B that intersects with A, or the ratio of the probabilities of both events happening to the "given" one happening: P(A\|B) = P(A∩B)/P(B).”

**Sources:**

- William Feller, An Introduction to Probability Theory and Its Applications, Vol. 1 (1968)

### Standardized inner products trap Pearson correlation inside \[−1, 1\]

**Remember:** Dividing covariance by σ<sub>X</sub> σ<sub>Y</sub> makes Pearson's r a cosine of centered vectors, forcing \|r\| ≤ 1 by Cauchy–Schwarz.

*True by definition.* Rank \#10205. MSC 97K40 (Descriptive statistics (educational aspects)), 62H20. arXiv math.HO, stat.OT. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Pearson correlation coefficient r(X, Y) is Cov(X, Y) / (σ<sub>X</sub> σ<sub>Y</sub>), the inner product of the centered, unit-norm standardized data vectors.

**Problem.** Pearson's r is invariant under positive linear rescaling, satisfies −1 ≤ r ≤ 1, and hits ±1 if and only if Y is an exact affine function of X.

**How the definition helps.** Recognizing r as u · v / (‖u‖ ‖v‖) makes \|r\| ≤ 1 and the exact-line equality case immediate consequences of Cauchy–Schwarz, while dividing by standard deviations cancels all units and scale factors (our own). The work moves from raw algebra to Euclidean geometry of centered vectors.

**Wikipedia:** [Pearson correlation coefficient](https://en.wikipedia.org/wiki/Pearson_correlation_coefficient). It says: “It is the ratio between the covariance of two variables and the product of their standard deviations; thus, it is essentially a normalized measurement of the covariance, such that the result always has a value between −1 and 1.”

**Sources:**

- David Freedman, Robert Pisani, and Roger Purves, Statistics (2007)

### The median minimizes total absolute deviation and resists outliers

**Remember:** Defining the median as the middle order statistic balances left and right counts so shifting away raises ∑\|x<sub>i</sub> − c\|.

*True by definition.* Rank \#12069. MSC 97K40 (Descriptive statistics (educational aspects)), 62G05. arXiv math.HO, stat.OT. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The median of a finite data set (or probability distribution) is a value m such that at least half the observations satisfy x<sub>i</sub> ≤ m and at least half satisfy x<sub>i</sub> ≥ m.

**Problem.** The median minimizes the sum of absolute deviations ∑ \|x<sub>i</sub> − c\| over all real c and has a 50% breakdown point against arbitrarily large outliers.

**How the definition helps.** Moving c right by δ decreases distances to points above c and increases distances to points below c, so the net slope equals (\# below c) − (\# above c), which crosses zero precisely at the median (our own). Depending only on rank signs rather than magnitudes makes extreme values powerless.

**Wikipedia:** [Median](https://en.wikipedia.org/wiki/Median). It says: “The median of a set of numbers is the value separating the higher half from the lower half of a data sample, a population, or a probability distribution.”

**Sources:**

- David Freedman, Robert Pisani, and Roger Purves, Statistics (2007)

### Parent edges count tree vertices

**Remember:** Rooting a tree pairs each nonroot vertex with its parent edge, proving n vertices have n − 1 edges.

*True by definition.* Rank \#13072. MSC 97K30 (Graph theory (educational aspects)), 05C05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Pick a root of a tree, and give each other vertex its parent edge, the first edge on its unique path to the root. This pairs each nonroot vertex with one edge.

**Problem.** A finite tree with n vertices has n − 1 edges.

**How the definition helps.** Every edge is the parent edge of exactly one vertex: removing it splits the tree in two, and its endpoint on the side without the root must use it first (our own explanation). So the n − 1 nonroot vertices match the edges one to one.

**nLab:** [tree](https://ncatlab.org/nlab/show/tree). It says: “for every vertex x in G there is exactly one directed path from x to the root.”

**Paper or page:** [Comportamientos extraños del infinito: Gráficas Infinitas](https://arxiv.org/abs/2501.17870v1). It says: “Entonces existe una biyección φ: V ∖ {v₀} ⟶ E”

**Sources:**

- [David J. Fernández-Bretón, Jesús A. Flores Hinostrosa, V. Adrián Meza-Campa, and L. Gerardo Núñez Olmedo, Comportamientos extraños del infinito: Gráficas Infinitas](https://arxiv.org/abs/2501.17870v1)

### Odd parts become Fibonacci tilings

**Remember:** Encoding each odd part 2k + 1 as k dominoes then one square turns odd-part compositions into Fibonacci tilings.

*True by definition.* Rank \#13292. MSC 97K20 (Combinatorics (educational aspects)), 11B39. arXiv math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A composition of n is a way to write n as an ordered sum of positive integers, called parts. A tiling of length n covers a row of n cells with squares of length one and dominoes of length two. Encode a composition into odd parts as a tiling: each part 2k + 1 becomes k dominoes followed by one square.

**Problem.** For n ≥ 1, the number of compositions of n into odd parts is the nth Fibonacci number, where the sequence starts 1, 1.

**How the definition helps.** The encoding gives a tiling of length n that ends in a square, and cutting after each square recovers the parts. Removing the final square gives a bijection with all tilings of length n − 1 (our own bijection). Splitting by the first tile shows that tilings obey the Fibonacci recurrence, with one tiling each at lengths zero and one.

**Paper or page:** [Classical Fibonacci compositions](https://arxiv.org/abs/2509.04493v1). It says: “the number of compositions of n with only odd parts is the nth Fibonacci number”

**Sources:**

- [Brian Hopkins, Classical Fibonacci compositions](https://arxiv.org/abs/2509.04493v1)

### Angular momentum r × p proves Kepler's equal-areas law in one line

**Remember:** Defining L = r × p makes central forces exert zero torque r × F = 0, locking orbital plane and areal velocity constant.

*True by definition.* Rank \#7052. MSC 97M50 (Physics, astronomy, technology, engineering (aspects of mathematics education)), 70F05. arXiv math.HO, physics.class-ph. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The angular momentum of a particle of position r and momentum p = mv relative to an origin is the cross product L = r × p.

**Problem.** Under any central force F ∥ r (including gravity), a planet moves in a fixed plane and its radius vector sweeps out equal areas in equal times (Kepler's second law).

**How the definition helps.** Differentiating gives dL/dt = v × mv + r × F = 0 because both cross products involve parallel vectors, so L is constant; since L is perpendicular to r, the orbit stays in a fixed plane, and dA/dt = ½‖r × v‖ = ‖L‖/(2m) is constant immediately (our own).

**Wikipedia:** [Angular momentum](https://en.wikipedia.org/wiki/Angular_momentum). It says: “The three-dimensional angular momentum for a point particle is classically represented as a pseudovector r × p, the cross product of the particle's position vector r (relative to some origin) and its momentum vector”

**Sources:**

- Daniel Kleppner and Robert Kolenkow, An Introduction to Mechanics (2013)

### Pairwise Condorcet winners expose cycles in ranked voting

**Remember:** Defining a Condorcet winner as beating every rival head-to-head reveals majority cycles and single-peaked stability.

*True by definition.* Rank \#11161. MSC 97M70 (Behavioral and social sciences (aspects of mathematics education)), 91B12. arXiv math.HO, econ.TH. Level 1: early undergraduate. Mechanism: Test Against Probes.

**Definition.** A Condorcet winner in an election is a candidate who defeats every other candidate in a head-to-head majority vote.

**Problem.** Collective majority preferences can be intransitive (Condorcet's paradox), yet whenever voter preferences are single-peaked on a line, the median voter's peak is always a Condorcet winner (Black's median voter theorem).

**How the definition helps.** Testing candidates by pairwise duels immediately produces a 3-voter cyclic counterexample (A &gt; B &gt; C &gt; A) showing no Condorcet winner need exist, while on a 1D line every rival to the left or right of the median loses to at least half the voters (our own).

**Wikipedia:** [Condorcet winner](https://en.wikipedia.org/wiki/Condorcet_winner). It says: “A Condorcet winner (French: \[kɔ̃dɔʁsɛ\], English: ) is a candidate who would receive more support than their opponent in a one-on-one race against any one of their opponents.”

**Sources:**

- Donald G. Saari, Chaotic Elections! A Mathematician Looks at Voting (2001)

### The Lorenz-area Gini index makes transfer inequality geometric

**Remember:** Defining Gini as twice the area between the diagonal and Lorenz curve bounds it in \[0, 1\] and makes transfers decrease it.

*True by definition.* Rank \#12087. MSC 97M70 (Behavioral and social sciences (aspects of mathematics education)), 91B82. arXiv math.HO, econ.GN. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Gini coefficient of an income distribution is twice the area between the 45° line of perfect equality and the Lorenz curve plotting cumulative income share against cumulative population share.

**Problem.** The Gini index lies in \[0, 1\], is scale-invariant, and strictly decreases under any Pigou–Dalton transfer from a richer person to a poorer person without reversing their ranks.

**How the definition helps.** A progressive transfer raises cumulative income shares at all intermediate quantiles, lifting the Lorenz curve strictly closer to the diagonal and shrinking the enclosed area directly (our own). Dividing by total income cancels currency units automatically.

**Wikipedia:** [Gini coefficient](https://en.wikipedia.org/wiki/Gini_coefficient). It says: “The Gini coefficient measures the inequality among the values of a frequency distribution, such as income levels. A Gini coefficient of 0 reflects perfect equality”

**Sources:**

- Amartya Sen, On Economic Inequality (1997)

### Zero-slack critical paths pin down minimum project duration

**Remember:** Defining task slack as latest minus earliest start makes the longest dependency chain equal the minimum project time.

*True by definition.* Rank \#12337. MSC 97M20 (Mathematics in vocational training and career education), 90B10. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a project dependency DAG with task durations, the critical path is a longest-duration path from start to finish; every task on it has zero slack (latest start equals earliest start).

**Problem.** The minimum feasible completion time of any project equals the length of its critical path, and delaying any critical task delays the entire project one-for-one.

**How the definition helps.** Forward dynamic programming computes earliest start times as longest incoming paths, and backward sweeps compute latest start times; any task with zero difference cannot slip without lengthening the total span (our own). Scheduling complexity collapses to longest paths in a DAG.

**Wikipedia:** [Critical path method](https://en.wikipedia.org/wiki/Critical_path_method). It says: “A critical path is determined by identifying the longest stretch of dependent activities and measuring the time required to complete them from start to finish.”

**Sources:**

- Frederick S. Hillier and Gerald J. Lieberman, Introduction to Operations Research (2021)

### Equal temperament turns musical intervals into modular arithmetic

**Remember:** Spacing 12 semitones by 2<sup>1/12</sup> makes frequency ratios additive in ℤ/12ℤ so transposition preserves every chord.

*True by definition.* Rank \#12545. MSC 97M80 (Arts, music, language, architecture (aspects of mathematics education)), 00A65. arXiv math.HO, math.GM. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Twelve-tone equal temperament divides the octave (frequency ratio 2) into 12 geometrically equal semitones, each with constant frequency ratio 2<sup>1/12</sup>.

**Problem.** Under equal temperament, transposing any melody or chord by k semitones preserves all internal frequency ratios identically, and 12 fifths close the circle of fifths exactly without a Pythagorean comma.

**How the definition helps.** Taking log<sub>2</sub> of frequencies turns multiplicative ratios 2<sup>m/12</sup> into additive steps in ℤ/12ℤ, so shifting every note by +k leaves all pairwise differences unchanged and makes 7 · 12 ≡ 0 (mod 12) close the circle of fifths (our own). The trade-off is replacing pure rational ratios like 3/2 by 2<sup>7/12</sup>.

**Wikipedia:** [Equal temperament](https://en.wikipedia.org/wiki/Equal_temperament). It says: “Equal temperament is a musical tuning system in which intervals are identically reduced in order to generate an even division of the octave. The most common equal temperament reduces 12 perfect fifths to uniformly divide the octave into 12 equal semitones.”

**Sources:**

- Dave Benson, Music: A Mathematical Offering (2006)

### Control limits separate random process noise from assignable faults

**Remember:** Setting upper and lower limits at μ ± 3σ/√n bounds false-alarm rates and signals when a process leaves statistical control.

*True by definition.* Rank \#13078. MSC 97M20 (Mathematics in vocational training and career education), 62P30. arXiv math.HO, stat.AP. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Shewhart control chart plots subgroup statistics over time against a center line μ and control limits μ ± kσ<sub>x</sub>̄ (typically k = 3) computed from in-control variation.

**Problem.** For a stable process, Chebyshev's and normal tail bounds guarantee that sample means almost never breach 3-sigma limits by chance, making breaches reliable detectors of process drift.

**How the definition helps.** Averaging subgroups of size n shrinks standard error by 1/√n and invokes the Central Limit Theorem, so 3-sigma limits keep false alarms near 0.27% while detecting mean shifts cleanly (our own). The vocational work moves from reacting to every fluctuation to testing against statistical thresholds.

**Wikipedia:** [Control chart](https://en.wikipedia.org/wiki/Control_chart). It says: “A control chart plots a process statistic, such as a mean, range, or proportion, over time together with a centre line and upper and lower control limits that distinguish common-cause variation from special-cause variation.”

**Sources:**

- Douglas C. Montgomery, Introduction to Statistical Quality Control (2019)

### Present value makes multi-date cash flows additive

**Remember:** Discounting date-t cash C to C/(1 + i)<sup>t</sup> aligns all dates at time 0, turning annuities into geometric sums.

*True by definition.* Rank \#13397. MSC 97M30 (Financial and insurance mathematics (aspects of mathematics education)), 91G15. arXiv math.HO, q-fin.GN. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** At periodic interest rate i &gt; 0, the present value of a payment C received n periods from now is PV = C / (1 + i)<sup>n</sup>.

**Problem.** The present value of an annuity paying C at periods 1, …, n equals C(1 − (1 + i)<sup>−n</sup>)/i, and any bundle of cash flows values additively.

**How the definition helps.** Translating every payment to time 0 puts all dollars in a common unit so cash streams add linearly (our own). A level annuity then becomes the finite geometric series ∑<sub>k=1</sub><sup>n</sup> C(1 + i)<sup>−k</sup>, which telescopes immediately into C(1 − (1 + i)<sup>−n</sup>)/i (our own). Discounting linearizes time-value comparisons.

**Wikipedia:** [Present value](https://en.wikipedia.org/wiki/Present_value). It says: “Present value is additive. The present value of a bundle of cash flows is the sum of each one's present value.”

**Sources:**

- Stephen G. Kellison, The Theory of Interest (2009)

### Lagrange basis polynomials make polynomial interpolation explicit

**Remember:** Building ℓ<sub>j</sub>(x) to equal 1 at x<sub>j</sub> and 0 at all other nodes writes the unique interpolant directly as ∑ y<sub>j</sub> ℓ<sub>j</sub>(x).

*True by definition.* Rank \#7085. MSC 97N50 (Interpolation and approximation (educational aspects)), 65D05, 12E05. arXiv math.HO, math.NA. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For distinct nodes x<sub>0</sub>, …, x<sub>k</sub>, the j-th Lagrange basis polynomial is ℓ<sub>j</sub>(x) = ∏<sub>m ≠ j</sub> (x − x<sub>m</sub>)/(x<sub>j</sub> − x<sub>m</sub>), satisfying ℓ<sub>j</sub>(x<sub>m</sub>) = δ<sub>jm</sub>.

**Problem.** Through any k + 1 points with distinct abscissas passes a unique polynomial of degree at most k, given explicitly by L(x) = ∑<sub>j=0</sub><sup>k</sup> y<sub>j</sub> ℓ<sub>j</sub>(x).

**How the definition helps.** Plugging x = x<sub>m</sub> into ∑ y<sub>j</sub> ℓ<sub>j</sub>(x) kills every term except j = m, proving existence in one line without inverting a Vandermonde matrix; uniqueness follows because the difference of two degree-k interpolants has k + 1 roots and must be zero (our own).

**Wikipedia:** [Lagrange polynomial](https://en.wikipedia.org/wiki/Lagrange_polynomial). It says: “the Lagrange interpolating polynomial is the unique polynomial of lowest degree that interpolates a given set of data.”

**Sources:**

- Richard L. Burden and J. Douglas Faires, Numerical Analysis (2015)

### Machine epsilon turns floating-point rounding into one multiplicative model

**Remember:** Bounding single-operation relative rounding by ε<sub>mach</sub> writes fl(a ∘ b) = (a ∘ b)(1 + δ) with \|δ\| ≤ ε<sub>mach</sub>.

*True by definition.* Rank \#7884. MSC 97N20 (Rounding, estimation, theory of errors (educational aspects)), 65G50. arXiv math.HO, math.NA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Machine epsilon ε<sub>mach</sub> (unit roundoff) is the tight upper bound on the relative rounding error incurred when representing a real number or elementary arithmetic result in a floating-point system.

**Problem.** Every sequence of n elementary floating-point operations obeys the standard model fl(a ∘ b) = (a ∘ b)(1 + δ) with \|δ\| ≤ ε<sub>mach</sub>, enabling rigorous a priori rounding-error bounds.

**How the definition helps.** Replacing hardware bit-level rounding details with a single multiplicative perturbation (1 + δ) lets you propagate errors algebraically across sums, dot products, and matrix factorizations via (1 + ε)<sup>n</sup> ≈ 1 + nε (our own). Hardware specifics vanish into one constant.

**Wikipedia:** [Machine epsilon](https://en.wikipedia.org/wiki/Machine_epsilon). It says: “Machine epsilon or machine precision is an upper bound on the relative approximation error due to rounding in floating point number systems.”

**Sources:**

- Nicholas J. Higham, Accuracy and Stability of Numerical Algorithms (2002)

### Big O asymptotics compare algorithms independently of hardware

**Remember:** Quotienting out constants via f(n) ≤ C g(n) for n ≥ n<sub>0</sub> makes complexity classes invariant across machines and compilers.

*True by definition.* Rank \#4893. MSC 97P10 (Comprehensive works on computer science (educational aspects)), 68Q25. arXiv math.HO, cs.DS. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A function f(n) is O(g(n)) if there exist positive constants C and n<sub>0</sub> such that \|f(n)\| ≤ C\|g(n)\| for all n ≥ n<sub>0</sub>.

**Problem.** Algorithm running times obey clean algebraic closure rules—O(f) + O(g) = O(max(f, g)) and O(f)·O(g) = O(fg)—and remain invariant under constant-factor hardware speedups.

**How the definition helps.** Absorbing multiplicative constants into C and small-input behavior into n<sub>0</sub> turns exact step-counting into comparing dominant growth orders, so the Master Theorem classifies divide-and-conquer recurrences in one step (our own). Machine details vanish without losing scaling behavior.

**Wikipedia:** [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation). It says: “In computer science, big O notation is used to classify algorithms by how their run time or space requirements grow with the input.”

**Sources:**

- Thomas H. Cormen et al., Introduction to Algorithms (2022)

### Optimal substructure turns exponential recursion into dynamic programming

**Remember:** Checking by cut-and-paste that optimal solutions contain optimal subsolutions validates memoized recurrences in one step.

*True by definition.* Rank \#4930. MSC 97P50 (Programming techniques (educational aspects)), 90C39. arXiv math.HO, cs.DS. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An optimization problem exhibits optimal substructure if an optimal solution to the whole problem always incorporates optimal solutions to its constituent subproblems.

**Problem.** Whenever a problem has optimal substructure and polynomially many overlapping subproblems, dynamic programming computes the exact global optimum in polynomial time.

**How the definition helps.** Optimal substructure is verified by a two-line cut-and-paste contradiction: if a subproblem were solved suboptimally, splicing in the better subsolution would improve the global optimum (our own). Once verified, caching each subproblem state once eliminates exponential recomputation.

**Wikipedia:** [Optimal substructure](https://en.wikipedia.org/wiki/Optimal_substructure). It says: “a problem is said to have optimal substructure if an optimal solution can be constructed from optimal solutions of its subproblems.”

**Sources:**

- Thomas H. Cormen et al., Introduction to Algorithms (2022)

### Positional notation makes divisibility rules polynomial evaluations

**Remember:** Writing a base-b numeral as ∑ d<sub>k</sub> b<sup>k</sup> turns divisibility by b − 1 and b + 1 into evaluating at 1 and −1.

*True by definition.* Rank \#7925. MSC 97U60 (Manipulative materials (aspects of mathematics education)), 97F40, 11A63. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Positional (place-value) notation in base b ≥ 2 represents every nonnegative integer uniquely as a polynomial in b, N = ∑<sub>k=0</sub><sup>m</sup> d<sub>k</sub> b<sup>k</sup>, with digits 0 ≤ d<sub>k</sub> &lt; b.

**Problem.** In base b, a number is divisible by b − 1 iff its digit sum ∑ d<sub>k</sub> is, and divisible by b + 1 iff its alternating digit sum ∑ (−1)<sup>k</sup> d<sub>k</sub> is (casting out nines and elevens in base 10).

**How the definition helps.** Since b ≡ 1 (mod b − 1) and b ≡ −1 (mod b + 1), substituting into the base-b polynomial immediately collapses ∑ d<sub>k</sub> b<sup>k</sup> to ∑ d<sub>k</sub> (mod b − 1) and ∑ (−1)<sup>k</sup> d<sub>k</sub> (mod b + 1) (our own). Place-value blocks and abacuses physically embody polynomial ring arithmetic.

**Wikipedia:** [Positional notation](https://en.wikipedia.org/wiki/Positional_notation). It says: “Positional notation, also known as place-value notation, is the property of a numeral system that the value represented by each symbol in a written numeral depends not only on its appearance but also on its position.”

**Sources:**

- Donald E. Knuth, The Art of Computer Programming, Vol. 2 (1997)

### Acyclic prerequisite graphs always admit a valid topological lesson order

**Remember:** Requiring no directed cycles guarantees a zero-indegree starting node, so peeling sources builds a valid linear order.

*True by definition.* Rank \#8862. MSC 97U30 (Teachers' manuals and planning aids (aspects of mathematics education)), 05C20, 68R10. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A topological ordering of a directed graph is a linear sequence of its vertices in which every directed edge (u, v) has u appearing strictly before v.

**Problem.** A finite directed graph admits a topological ordering—such as a valid prerequisite lesson sequence—if and only if it is a directed acyclic graph (DAG).

**How the definition helps.** Any directed cycle makes an ordering impossible, whereas in any nonempty finite DAG walking backward from any vertex cannot repeat a node and must terminate at a source with indegree 0; placing that source first and inducting on the remaining DAG constructs the order in linear time (our own).

**Wikipedia:** [Topological sorting](https://en.wikipedia.org/wiki/Topological_sorting). It says: “A topological ordering is possible if and only if the graph has no directed cycles, that is, if it is a directed acyclic graph (DAG).”

**Sources:**

- Thomas H. Cormen et al., Introduction to Algorithms (2022)

### Truth tables make propositional validity and equivalence decidable

**Remember:** Listing a formula's output over all 2<sup>n</sup> Boolean inputs makes tautologies, De Morgan's laws, and entailment mechanical.

*True by definition.* Rank \#9434. MSC 97U20 (Textbooks, textbook research (aspects of mathematics education)), 03B05. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A truth table specifies a propositional formula as a finite Boolean function by tabulating its truth value on every one of the 2<sup>n</sup> truth assignments to its n atomic variables.

**Problem.** Propositional tautology, contradiction, logical equivalence (such as De Morgan's laws), and validity of propositional arguments are all mechanically decidable in finite rows.

**How the definition helps.** Because propositional connectives are truth-functional, two formulas are semantically equivalent if and only if their final columns match row for row across all 2<sup>n</sup> rows (our own). Exhaustive tabulation removes syntactic guesswork for learners and underpins Boolean circuits.

**Wikipedia:** [Truth table](https://en.wikipedia.org/wiki/Truth_table). It says: “In particular, truth tables can be used to show whether a propositional expression is true for all legitimate input values, that is, logically valid.”

**Sources:**

- Daniel J. Velleman, How to Prove It: A Structured Approach (2019)

### Telescoping differences collapse finite and infinite sums to endpoints

**Remember:** Rewriting a summand as a<sub>k</sub> − a<sub>k−1</sub> makes every interior term cancel in pairs, collapsing ∑<sub>k=1</sub><sup>n</sup> to a<sub>n</sub> − a<sub>0</sub>.

*True by definition.* Rank \#9473. MSC 97U40 (Problem books, competitions, examinations (aspects of mathematics education)), 40A05. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A telescoping series is a sum whose k-th term is written as a consecutive difference t<sub>k</sub> = a<sub>k</sub> − a<sub>k−1</sub> of an auxiliary sequence (a<sub>k</sub>).

**Problem.** Every partial sum collapses immediately to S<sub>n</sub> = a<sub>n</sub> − a<sub>0</sub>, evaluating sums like ∑ 1/(k(k+1)) and powers of integers without induction.

**How the definition helps.** Pairing −a<sub>k</sub> in term k with +a<sub>k</sub> in term k + 1 cancels all n − 1 interior terms identically, leaving only the boundary values a<sub>n</sub> and −a<sub>0</sub> (our own). The entire Olympiad skill moves to discovering the discrete antiderivative a<sub>k</sub> (for example via partial fractions).

**Wikipedia:** [Telescoping series](https://en.wikipedia.org/wiki/Telescoping_series). It says: “a telescoping series is a series whose general term tn is of the form tn=an−an−1, i.e. the difference of two consecutive terms of a sequence (an). As a consequence the partial sums of the series only consists of two terms of (an) after cancellation.”

**Sources:**

- Ronald L. Graham, Donald E. Knuth, and Oren Patashnik, Concrete Mathematics (1994)

### Scissors congruence proves any two equal-area polygons dissect into each other

**Remember:** Defining polygon equivalence by finite cut-and-reassemble maps every polygon to a unit-base rectangle of equal area.

*True by definition.* Rank \#10252. MSC 97U60 (Manipulative materials (aspects of mathematics education)), 52B45. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two polygons are equidecomposable (scissors-congruent) if one can be dissected into finitely many polygonal pieces that reassemble by rigid motions to form the other.

**Problem.** Two planar polygons are equidecomposable if and only if they have the exact same area (Wallace–Bolyai–Gerwien theorem).

**How the definition helps.** Equidecomposability is an equivalence relation: triangulate any polygon, cut each triangle into a rectangle, rescale each rectangle to width 1 via a 3-piece stair cut, and stack all unit-width strips into a single 1 × Area rectangle (our own). Tangram-style moves reduce all polygons to one canonical shape.

**Wikipedia:** [Wallace–Bolyai–Gerwien theorem](https://en.wikipedia.org/wiki/Wallace%E2%80%93Bolyai%E2%80%93Gerwien_theorem). It says: “It answers the question of whether one polygon can be formed from another by cutting it into a finite number of pieces and recomposing these by translations and rotations. The Wallace–Bolyai–Gerwien theorem states that this can be done if and only if two polygons have the same area.”

**Sources:**

- Vladimir G. Boltianskii, Hilbert's Third Problem (1978)

### Homothety collapses similarity and nine-point-circle proofs to one scaling

**Remember:** Scaling from center S by ratio k sends lines to parallels and maps the circumcircle straight onto the nine-point circle.

*True by definition.* Rank \#10772. MSC 97U40 (Problem books, competitions, examinations (aspects of mathematics education)), 51M04. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A homothety with center S and nonzero scale ratio k maps every point X to X' satisfying SX' = k · SX (in position vectors, x' = s + k(x − s)).

**Problem.** Every homothety maps lines to parallel lines and circles to circles scaled by \|k\|; in any triangle, the ratio-½ homothety centered at the orthocenter H maps the circumcircle directly onto the nine-point circle.

**How the definition helps.** Because X'Y' = k · XY identically for every pair of points, parallelism, midpoints, and circle radii scale automatically; checking that H-midpoints and reflections of H lie on the circumcircle lets a single dilation by ½ place all nine points on one circle at once (our own).

**Wikipedia:** [Homothety](https://en.wikipedia.org/wiki/Homothety). It says: “a homothety (or homothecy, or homogeneous dilation) is a transformation of an affine space determined by a point S called its center and a nonzero number k called its ratio, which sends point X to a point X′ by the rule, SX′→=kSX→ for a fixed number ⁠k≠0⁠.”

**Sources:**

- H. S. M. Coxeter and S. L. Greitzer, Geometry Revisited (1967)

### Reverse Polish notation makes expression parsing unambiguous without parentheses

**Remember:** Placing fixed-arity operators after operands encodes syntax trees uniquely and evaluates in one left-to-right stack pass.

*True by definition.* Rank \#11201. MSC 97U70 (Technological tools, calculators (aspects of mathematics education)), 68Q42. arXiv math.HO, cs.PL. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Reverse Polish (postfix) notation places every k-ary operator immediately after its k operands (such as 3 4 + for 3 + 4), rather than between them.

**Problem.** Every expression with fixed-arity operators parses uniquely without any parentheses or precedence rules and evaluates in O(n) time on a single pushdown stack.

**How the definition helps.** Tracking stack height (operands add +1, k-ary operators add 1 − k) shows that a postfix string is a valid expression iff prefix heights stay ≥ 1 and end at 1, uniquely reconstructing the expression tree by structural induction (our own). Stack calculators execute formulas directly with zero lookahead.

**Wikipedia:** [Reverse Polish notation](https://en.wikipedia.org/wiki/Reverse_Polish_notation). It says: “Reverse Polish notation (RPN), also known as reverse Łukasiewicz notation, Polish postfix notation or simply postfix notation, is a mathematical notation in which operators follow their operands (e.g. 3 4 +)”

**Sources:**

- Donald E. Knuth, The Art of Computer Programming, Vol. 1 (1997)

### Signed triangle areas make the shoelace polygon formula cancel interiors

**Remember:** Summing signed origin-edge triangles ½(x<sub>i</sub> y<sub>i+1</sub> − x<sub>i+1</sub> y<sub>i</sub>) cancels exterior overlap to give exact polygon area.

*True by definition.* Rank \#11225. MSC 97U20 (Textbooks, textbook research (aspects of mathematics education)), 51M25. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The shoelace formula computes the signed area of a simple polygon with vertices (x<sub>1</sub>, y<sub>1</sub>), …, (x<sub>n</sub>, y<sub>n</sub>) in cyclic order as ½ ∑<sub>i=1</sub><sup>n</sup> (x<sub>i</sub> y<sub>i+1</sub> − x<sub>i+1</sub> y<sub>i</sub>) (with indices mod n).

**Problem.** The area of any simple polygon—even concave—follows directly from vertex coordinates without triangulating it or locating the origin inside.

**How the definition helps.** Each term ½(x<sub>i</sub> y<sub>i+1</sub> − x<sub>i+1</sub> y<sub>i</sub>) is the signed area of triangle O P<sub>i</sub> P<sub>i+1</sub>; regions outside the polygon are swept once positively and once negatively and cancel identically, leaving only the interior (our own). Signed orientation is the discrete shadow of Green's theorem.

**Wikipedia:** [Shoelace formula](https://en.wikipedia.org/wiki/Shoelace_formula). It says: “The shoelace formula, also known as Gauss's area formula and the surveyor's formula, is a mathematical algorithm to determine the area of a simple polygon whose vertices are described by their Cartesian coordinates in the plane.”

**Sources:**

- H. S. M. Coxeter, Introduction to Geometry (1969)

### Hasse diagrams strip transitive clutter without losing finite order

**Remember:** Drawing upward edges only for covering relations uniquely reconstructs any finite poset via upward reachability.

*True by definition.* Rank \#11593. MSC 97U10 (Comprehensive works on educational material and media and educational technology in mathematics education), 06A06. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Hasse diagram of a finite partially ordered set (S, ≤) draws an upward edge from x to y only when y covers x (x &lt; y with no element z strictly between x and y).

**Problem.** Every finite poset is uniquely determined by its Hasse diagram: x ≤ y holds if and only if there is an upward path from x to y.

**How the definition helps.** Finiteness guarantees that any strict inequality x &lt; y can be refined into a finite maximal chain of covering steps, while reflexivity and transitivity recover all omitted edges uniquely (our own). Removing redundant edges turns dense order relations into readable diagrams.

**Wikipedia:** [Hasse diagram](https://en.wikipedia.org/wiki/Hasse_diagram). It says: “for a partially ordered set (S,≤) one represents each element of S as a vertex in the plane and draws a line segment or curve that goes upward from one vertex x to another vertex y whenever y covers x”

**Sources:**

- B. A. Davey and H. A. Priestley, Introduction to Lattices and Order (2002)

### Venn diagrams realize all 2<sup>n</sup> Boolean regions to check set identities

**Remember:** Requiring n curves to form all 2<sup>n</sup> nonempty intersection regions turns Boolean set identities into shading checks.

*True by definition.* Rank \#12560. MSC 97U10 (Comprehensive works on educational material and media and educational technology in mathematics education), 03E20. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** An n-set Venn diagram is a collection of n simple closed curves in the plane whose interiors and exteriors partition the plane into all 2<sup>n</sup> possible nonempty Boolean regions.

**Problem.** Two Boolean set expressions in n variables are identically equal for all sets if and only if they shade the exact same subset of the 2<sup>n</sup> regions in an n-set Venn diagram.

**How the definition helps.** Because every truth assignment to (x ∈ A<sub>1</sub>, …, x ∈ A<sub>n</sub>) is witnessed by a distinct region, any counterexample element must land in a region shaded by one side and not the other (our own). Visual diagrams become a complete decision procedure for Boolean set algebra.

**Wikipedia:** [Venn diagram](https://en.wikipedia.org/wiki/Venn_diagram). It says: “A Venn diagram is a widely used diagram style that shows the logical relation between sets, popularized by John Venn (1834–1923) in the 1880s.”

**Sources:**

- A. W. F. Edwards, Cogwheels of the Mind: The Story of Venn Diagrams (2004)

### Power of a point unifies secants and radical axes

**Remember:** Defining circle power as \|PO\|² − r² cancels x² + y² between two circles, making their radical axis a line.

*True by definition.* Rank \#13176. MSC 97U40 (Problem books, competitions, examinations (aspects of mathematics education)), 97G40, 51M04. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The power of a point P with respect to a circle of center O and radius r is Π(P) = \|PO\|² − r².

**Problem.** Points having equal power with respect to two nonconcentric circles lie on a single straight line, and for any line through P meeting a circle at A and B, the signed product PA · PB equals Π(P).

**How the definition helps.** In coordinates, Π(P) = (x − a)² + (y − b)² − r² begins with x² + y², so equating two powers cancels the quadratic terms and leaves a linear equation for the radical axis (our own). Substituting a parameterized line through P into the circle equation gives a quadratic whose constant term is Π(P), unifying chords, secants, and tangents (our own).

**Wikipedia:** [Power of a point](https://en.wikipedia.org/wiki/Power_of_a_point). It says: “Specifically, the power Π(P) of a point P with respect to a circle c with center O and radius r is defined by Π(P)=\|PO\|²−r².”

**Sources:**

- H. S. M. Coxeter and S. L. Greitzer, Geometry Revisited (1967)

### Elementary lattice triangles unlock Pick's theorem

**Remember:** Triangulating a grid polygon into empty lattice triangles of area 1/2 turns Euler's formula into Pick's.

*True by definition.* Rank \#13420. MSC 97U60 (Manipulative materials (aspects of mathematics education)), 97G30, 52B20. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An elementary lattice triangle on the integer grid ℤ² is a triangle whose vertices are integer points and that contains no other integer points in its interior or on its edges.

**Problem.** A simple lattice polygon with i interior grid points and b boundary grid points has area A = i + b/2 − 1.

**How the definition helps.** Subdivide the polygon maximally into T elementary lattice triangles, each of area 1/2, so A = T/2. Counting triangle edges gives 3T = 2E − b, and plugging V = i + b and F = T + 1 into Euler's formula V − E + F = 2 yields T = 2i + b − 2, hence A = i + b/2 − 1 (our own). The work moves to proving every elementary lattice triangle has area 1/2.

**Wikipedia:** [Pick's theorem](https://en.wikipedia.org/wiki/Pick%27s_theorem). It says: “One proof of this theorem involves subdividing the polygon into triangles with three integer vertices and no other integer points. One can then prove that each subdivided triangle has area exactly 1/2.”

**Sources:**

- Martin Aigner and Günter M. Ziegler, Proofs from THE BOOK (2018)

### Pairwise independence locks Arrow's theorem into dictatorship

**Remember:** Forcing A-vs-B rankings to ignore third options turns every Pareto social choice rule into a dictatorship.

*Rules out counterexamples.* Rank \#6407. MSC 97A40 (Mathematics education and society), 91B14. arXiv econ.TH, math.HO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A voting rule satisfies independence of irrelevant alternatives (IIA) if the societal ranking between any two candidates A and B depends solely on voters' pairwise rankings of A versus B.

**Problem.** For three or more candidates, every unanimous (Pareto) social welfare function satisfying IIA must be dictatorial (Arrow's impossibility theorem).

**How the definition helps.** IIA decouples each pair so a decisive coalition on one pair propagates to all pairs via a third candidate acting as a pivot, shrinking decisive sets to a single voter (our own). The theorem's engine sits right inside IIA's prohibition of cross-candidate intensity information.

**Wikipedia:** [Independence of irrelevant alternatives](https://en.wikipedia.org/wiki/Independence_of_irrelevant_alternatives). It says: “Independence of irrelevant alternatives (IIA) is an axiom of decision theory which codifies the intuition that a choice between A and B (which are both related) should not depend on the quality of a third, unrelated outcome C.”

**Sources:**

- Kenneth J. Arrow, Social Choice and Individual Values (1951)

### Divisor rounding prevents seat-apportionment paradoxes

**Remember:** Allocating seats by a monotone divisor priority queue makes house-size and population monotonicity automatic.

*Rules out counterexamples.* Rank \#12181. MSC 97A40 (Mathematics education and society), 91B12. arXiv math.HO, cs.GT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A divisor (highest averages) apportionment method assigns seats sequentially by always awarding the next seat to the group with the largest priority quotient p<sub>i</sub> / d(s<sub>i</sub>), where d is an increasing divisor sequence.

**Problem.** Every divisor method avoids both the Alabama paradox (losing a seat when total seats grow) and the population paradox.

**How the definition helps.** Because seats are handed out greedily in descending order of p<sub>i</sub> / d(s<sub>i</sub>), adding one total seat simply pops one more item from the priority list without revoking earlier seats (our own). The hard work shifts to the Balinski–Young trade-off with the quota rule.

**Wikipedia:** [Highest averages method](https://en.wikipedia.org/wiki/Highest_averages_method). It says: “The highest averages, divisor, or divide-and-round methods are a family of apportionment rules, i.e. algorithms for fair division of seats in a legislature between several groups (like political parties or states).”

**Sources:**

- Michel L. Balinski and H. Peyton Young, Fair Representation (1982)

### Eudoxus proportion compares irrationals via rationals

**Remember:** Defining a:b = c:d when every rational n/m sits on the same side of both handles incommensurables cleanly.

*True by definition.* Rank \#12861. MSC 97A30 (History in mathematics education), 01A20, 97F50. arXiv math.HO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** By Eudoxus's definition in Euclid Book V, magnitudes satisfy a : b = c : d if for all positive integers m and n, ma &lt; nb iff mc &lt; nd, ma = nb iff mc = nd, and ma &gt; nb iff mc &gt; nd.

**Problem.** Equality of ratios is a well-defined equivalence relation on all geometric magnitudes, commensurable or not, supporting similarity and area proportions.

**How the definition helps.** Testing a ratio against every rational cut n/m identifies each ratio with its partition of ℚ, making reflexivity, symmetry, and transitivity immediate set equalities (our own). The work moves from searching for a nonexistent common unit to quantifying over integer multiples, anticipating Dedekind cuts.

**Wikipedia:** [Eudoxus of Cnidus](https://en.wikipedia.org/wiki/Eudoxus_of_Cnidus). It says: “This means that a/b=c/d if and only if the ratios n/m that are larger than a/b are the same as the ones that are larger than c/d, and likewise for "equal" and "smaller".”

**Sources:**

- Euclid, Elements, Book V (c. 300 BCE)

### Dominant-strategy truthfulness eliminates school-ranking games

**Remember:** Requiring truth to be a dominant strategy makes optimal reporting independent of what every other family does.

*True by definition.* Rank \#10959. MSC 97B20 (Educational policy for general education), 91B03. arXiv cs.GT, econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A mechanism is strategyproof if reporting one's true private preferences yields an outcome at least as good as any misreport, regardless of the reports submitted by all other participants.

**Problem.** By the revelation principle, any outcome implementable in dominant strategies by an arbitrary complex school-choice procedure can be implemented directly by a strategyproof mechanism.

**How the definition helps.** Composing the original mechanism with each player's dominant-strategy mapping turns truth-telling into a dominant strategy directly, leaving the outcome unchanged (our own). Policy complexity collapses from modeling strategic beliefs to designing incentive-compatible rules.

**Wikipedia:** [Strategyproofness](https://en.wikipedia.org/wiki/Strategyproofness). It says: “In mechanism design, a strategyproof (SP) mechanism is a game form in which no player can gain by "spying" over the other players to know what they are going to play.”

**Sources:**

- Atila Abdulkadiroğlu and Tayfun Sönmez, School Choice: A Mechanism Design Approach (2003)

### Area under the ROC curve equals pairwise ranking accuracy

**Remember:** Plotting TPR against FPR across all cutoffs makes the enclosed area equal P(score+ &gt; score−) by one integral.

*True by definition.* Rank \#10983. MSC 97B70 (Syllabuses, educational standards), 97D60, 62C99. arXiv stat.ME, cs.LG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A receiver operating characteristic (ROC) curve plots a test's true positive rate TPR(t) against its false positive rate FPR(t) as the pass-fail cutoff t varies across all real numbers.

**Problem.** The area under the ROC curve (AUC) equals the exact probability that a randomly chosen master outscores a randomly chosen non-master, independent of class prevalence.

**How the definition helps.** Integrating ∫ TPR(t) d(FPR(t)) = ∫ P(X+ &gt; t) f−(t) dt directly computes P(X+ &gt; X−) via Fubini's theorem (our own). Sweeping over all thresholds decouples exam discrimination quality from choosing a single passing cut score.

**Wikipedia:** [Receiver operating characteristic](https://en.wikipedia.org/wiki/Receiver_operating_characteristic). It says: “A receiver operating characteristic curve, or ROC curve, is a graphical plot that illustrates the performance of a binary classifier model (although it can be generalized to multiple classes) at varying threshold values.”

**Sources:**

- Tom Fawcett, An Introduction to ROC Analysis (2006)

### Priority pointer cycles yield unique core school allocations

**Remember:** Clearing cycles where students point to top schools and schools to top priorities produces the unique core match.

*True by definition.* Rank \#11357. MSC 97B20 (Educational policy for general education), 91B68. arXiv econ.TH, cs.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Top trading cycles (TTC) iteratively forms a directed graph where each agent points to their most preferred remaining seat and each seat points to its priority owner, assigning every cycle and removing it.

**Problem.** In a housing or school-seat exchange with strict preferences, TTC produces a Pareto-efficient, strategyproof allocation that is the unique outcome in the core.

**How the definition helps.** Every finite out-degree-1 graph has a directed cycle, and agents cleared in round 1 get their global first choice so no coalition can improve on them; induction over rounds settles uniqueness in the core (our own). The work moves from global coalitional checking to tracing pointers.

**Wikipedia:** [Top trading cycle](https://en.wikipedia.org/wiki/Top_trading_cycle). It says: “Top trading cycle (TTC) is an algorithm for trading indivisible items without using money. It was developed by David Gale and published by Herbert Scarf and Lloyd Shapley.”

**Sources:**

- Lloyd Shapley and Herbert Scarf, On Cores and Indivisibility (1974)

### Blocking-pair stability drives Gale–Shapley school matching

**Remember:** Defining a matching as stable when no student and school mutually prefer each other proves deferred acceptance.

*True by definition.* Rank \#12865. MSC 97B20 (Educational policy for general education), 97B40, 91B68. arXiv math.HO, cs.GT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Given strict preference lists between students and schools, a matching is stable if there is no blocking pair (s, c) where s prefers c to s's assigned school and c prefers s to its assigned student.

**Problem.** For any strict preference profiles, the Gale–Shapley deferred-acceptance algorithm always terminates in a stable matching.

**How the definition helps.** Suppose a student s prefers school c over s's final match; then s must have proposed to c earlier and been rejected (our own). Because schools only trade up monotonically, c's final match is strictly better for c than s, ruling out any blocking pair in two lines (our own).

**Wikipedia:** [Stable matching problem](https://en.wikipedia.org/wiki/Stable_matching_problem). It says: “a matching is stable when there does not exist any pair (A, B) where both prefer each other to their current partner under the matching.”

**Sources:**

- David Gale and Lloyd S. Shapley, College Admissions and the Stability of Marriage (1962)

### Inter-item covariance ratios lower-bound test reliability

**Remember:** Comparing item-variance sums to total-score variance lower-bounds true reliability with zero retesting.

*True by definition.* Rank \#12878. MSC 97B50 (Mathematics teacher education), 97D60, 62P15. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a k-item exam with total score X = ∑ X<sub>i</sub>, Cronbach's alpha is (k/(k − 1))(1 − (∑ Var(X<sub>i</sub>))/Var(X)).

**Problem.** Under uncorrelated item errors, Cronbach's alpha is always at most the true test reliability, with equality when all items have equal true-score variances (tau-equivalence).

**How the definition helps.** Expanding Var(X) separates true-score covariances from error variances, and Cauchy–Schwarz bounds average off-diagonal true covariances below average true variances (our own). Thus a single exam administration bounds reliability without a second test.

**Wikipedia:** [Cronbach's alpha](https://en.wikipedia.org/wiki/Cronbach%27s_alpha). It says: “Cronbach's alpha (Cronbach's α) or coefficient alpha (coefficient α), is a reliability coefficient and a measure of the internal consistency of tests and measures.”

**Sources:**

- Lee J. Cronbach, Coefficient Alpha and the Internal Structure of Tests (1951)

### Chance-corrected agreement separates grading consensus from luck

**Remember:** Scaling raw grader agreement by (p<sub>o</sub> − p<sub>e</sub>)/(1 − p<sub>e</sub>) anchors independent random grading at 0 and perfection at 1.

*True by definition.* Rank \#13115. MSC 97B50 (Mathematics teacher education), 62H17. arXiv stat.AP, stat.ME. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Cohen's kappa for two categorical raters is κ = (p<sub>o</sub> − p<sub>e</sub>)/(1 − p<sub>e</sub>), where p<sub>o</sub> is observed agreement and p<sub>e</sub> is expected agreement under independent rating with the same marginals.

**Problem.** Independent raters have expected kappa equal to 0 regardless of how skewed the grading categories are, while identical raters achieve κ = 1.

**How the definition helps.** Subtracting p<sub>e</sub> centers independent chance agreement at zero, and dividing by the remaining headroom 1 − p<sub>e</sub> normalizes complete agreement to 1 (our own). The remaining subtlety lies in how imbalanced category prevalence inflates p<sub>e</sub>.

**Wikipedia:** [Cohen's kappa](https://en.wikipedia.org/wiki/Cohen%27s_kappa). It says: “Cohen's kappa coefficient (symbol κ, lowercase Greek kappa) is a statistic used to measure inter-rater reliability for qualitative or categorical data.”

**Sources:**

- Jacob Cohen, A Coefficient of Agreement for Nominal Scales (1960)

### Process capability ratios turn tolerance specs into defect bounds

**Remember:** Measuring half-tolerance in 3σ units maps specification compliance straight to standard-normal tail probabilities.

*True by definition.* Rank \#13316. MSC 97B30 (Educational policy for vocational education), 62P30. arXiv stat.AP. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** For an in-control process with mean μ, standard deviation σ, and specification limits \[L, U\], the capability index C<sub>pk</sub> is min((U − μ)/(3σ), (μ − L)/(3σ)).

**Problem.** For a Gaussian manufacturing process, the out-of-specification defect probability is bounded above by 2Φ(−3 C<sub>pk</sub>) and below by Φ(−3 C<sub>pk</sub>).

**How the definition helps.** Normalizing the nearer tolerance boundary by σ converts L and U into z-scores at least 3 C<sub>pk</sub> away from the mean, so tail bounds follow immediately from monotonicity of the normal CDF (our own). All shop-floor engineering moves into keeping the process centered and in statistical control.

**Wikipedia:** [Process capability index](https://en.wikipedia.org/wiki/Process_capability_index). It says: “The process capability index, or process capability ratio, is a statistical measure of process capability: the ability of an engineering process to produce an output within specification limits.”

**Sources:**

- Douglas C. Montgomery, Introduction to Statistical Quality Control (2012)

### Negative log probability makes independent surprises additive

**Remember:** Defining surprisal as −log₂ P(E) turns multiplicative independent probabilities into additive bit counts.

*True by definition.* Rank \#7297. MSC 97C30 (Cognitive processes, learning theories (aspects of mathematics education)), 94A17. arXiv math.IT, cs.IT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The information content (surprisal) of an event E with probability p &gt; 0 is I(E) = −log₂ p bits.

**Problem.** Information content is the unique continuous monotone function of probability (up to base choice) that adds across independent events and assigns 0 bits to certainty.

**How the definition helps.** For independent events, P(A ∩ B) = P(A)P(B), so −log₂ P(A ∩ B) = −log₂ P(A) − log₂ P(B) instantly, and Cauchy's functional equation proves no non-logarithmic function works (our own). Taking the logarithm converts probability products into additive cognitive load.

**Wikipedia:** [Information content](https://en.wikipedia.org/wiki/Information_content). It says: “In information theory, the information content, self-information, surprisal, or Shannon information is a basic quantity derived from the probability of a particular event occurring from a random variable.”

**Sources:**

- Claude E. Shannon, A Mathematical Theory of Communication (1948)

### Independence axioms turn risky choices into expected utility

**Remember:** Requiring preference order to survive lottery mixtures forces an affine utility function unique up to scale.

*Makes the theorem clean to state or prove.* Rank \#8136. MSC 97C20 (Affective behavior and mathematics education), 91B16. arXiv econ.TH, math.PR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A preference relation over lotteries satisfies the von Neumann–Morgenstern axioms if it is complete, transitive, continuous, and invariant under mixing both lotteries with a third.

**Problem.** A preference over lotteries satisfies the vNM axioms if and only if it is represented by the expected value E\[u(X)\] of a utility function u unique up to positive affine scaling.

**How the definition helps.** Continuity calibrates every outcome x as indifferent to a unique mixture u(x) of best and worst outcomes, and independence makes any lottery reduce to the linear expectation of those weights (our own). Qualitative choice reduces to linear algebra on probabilities.

**Wikipedia:** [Expected utility hypothesis](https://en.wikipedia.org/wiki/Expected_utility_hypothesis). It says: “The expected utility hypothesis is a foundational assumption in mathematical economics concerning decision making under uncertainty. It postulates that rational agents maximize utility, meaning the subjective desirability of their actions.”

**Sources:**

- John von Neumann and Oskar Morgenstern, Theory of Games and Economic Behavior (1944)

### Fundamental matrices sum expected steps to skill mastery

**Remember:** Inverting (I − Q) on transient learning states gives exact expected visits and mastery probabilities at once.

*True by definition.* Rank \#11723. MSC 97C30 (Cognitive processes, learning theories (aspects of mathematics education)), 60J10. arXiv math.PR, stat.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An absorbing Markov chain has at least one absorbing state (p<sub>ii</sub> = 1) reachable from every state, with transient-to-transient block Q and fundamental matrix N = (I − Q)⁻¹.

**Problem.** The (i, j) entry of N = (I − Q)⁻¹ equals the exact expected number of visits to transient state j before absorption, and row sums N·1 give expected time to mastery.

**How the definition helps.** Because every transient state eventually absorbs, Q<sup>k</sup> → 0, so the Neumann series ∑<sub>k≥0</sub> Q<sup>k</sup> converges to (I − Q)⁻¹ and sums k-step visit probabilities over all k (our own). Matrix inversion replaces infinite step-by-step path enumeration.

**Wikipedia:** [Absorbing Markov chain](https://en.wikipedia.org/wiki/Absorbing_Markov_chain). It says: “In the mathematical theory of probability, an absorbing Markov chain is a Markov chain in which every state can reach an absorbing state. An absorbing state is a state that, once entered, cannot be left.”

**Sources:**

- John G. Kemeny and J. Laurie Snell, Finite Markov Chains (1960)

### Concave utility puts certainty equivalents below expected value

**Remember:** Equating risk aversion with concave utility makes the certainty-equivalent gap an instant case of Jensen's bound.

*True by definition.* Rank \#12199. MSC 97C20 (Affective behavior and mathematics education), 91B16, 26A51. arXiv econ.TH. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** An expected-utility decision maker is risk-averse if their utility function u is concave, and the certainty equivalent CE(X) satisfies u(CE(X)) = E\[u(X)\].

**Problem.** A risk-averse agent always prefers a guaranteed payoff equal to the mean E\[X\] over any nondegenerate gamble X, so CE(X) ≤ E\[X\] with positive risk premium.

**How the definition helps.** By Jensen's inequality for concave u, u(CE(X)) = E\[u(X)\] ≤ u(E\[X\]); applying increasing u⁻¹ immediately yields CE(X) ≤ E\[X\] (our own). Psychological risk aversion becomes identical to geometric concavity.

**Wikipedia:** [Risk aversion](https://en.wikipedia.org/wiki/Risk_aversion). It says: “In economics and finance, risk aversion is the tendency of people to prefer outcomes with low uncertainty to those outcomes with high uncertainty, even if the average outcome of the latter is equal to or higher in monetary value than the more certain outcome.”

**Sources:**

- John W. Pratt, Risk Aversion in the Small and in the Large (1964)

### Shortest-path counts pinpoint bridge nodes across groups

**Remember:** Summing fractions of shortest paths passing through v makes Brandes's DAG recursion compute all centralities fast.

*True by definition.* Rank \#12888. MSC 97C60 (Sociological aspects of learning (aspects of mathematics education)), 05C82, 91D30. arXiv cs.SI, math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The betweenness centrality of a vertex v in a graph is ∑<sub>s≠v≠t</sub> σ<sub>st</sub>(v)/σ<sub>st</sub>, the sum over all pairs (s, t) of the fraction of shortest s–t paths passing through v.

**Problem.** Pair dependencies satisfy a backward recurrence along shortest-path DAGs, allowing all vertices' betweenness centralities to be computed in O(\|V\|\|E\|) time on unweighted graphs.

**How the definition helps.** Because subpaths of shortest paths are shortest paths, Brandes's identity decomposes every source's dependency sum recursively from farthest vertices back to s without enumerating paths (our own). Defining centrality via shortest-path fractions unlocks dynamic programming on social networks.

**Wikipedia:** [Betweenness centrality](https://en.wikipedia.org/wiki/Betweenness_centrality). It says: “In graph theory, betweenness centrality is a measure of centrality in a graph based on shortest paths. Betweenness centrality measures how frequently a node appears on the shortest path between other nodes in the graph.”

**Sources:**

- Ulrik Brandes, A Faster Algorithm for Betweenness Centrality (2001)

### Closed-triangle ratios distinguish peer cliques from random graphs

**Remember:** Counting closed triangles over connected triples exposes high local clustering even when graph density vanishes.

*True by definition.* Rank \#12995. MSC 97C60 (Sociological aspects of learning (aspects of mathematics education)), 05C82, 91D30. arXiv cs.SI, physics.soc-ph. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The global clustering coefficient (transitivity) of a graph is three times the number of triangles divided by the number of connected node triples; locally it is the edge density among a vertex's neighbors.

**Problem.** In sparse Erdős–Rényi random graphs with fixed average degree c, expected clustering decays as c/n → 0, whereas small-world peer networks maintain bounded-away-from-zero clustering alongside O(log n) paths.

**How the definition helps.** In a random graph every pair of neighbors connects independently with probability p = c/n, making the triangle ratio equal p directly, whereas local lattice edges keep neighborhood density constant under small rewiring (our own). One triangle ratio separates social cliques from random contact.

**Wikipedia:** [Clustering coefficient](https://en.wikipedia.org/wiki/Clustering_coefficient). It says: “In graph theory, a clustering coefficient is a measure of the degree to which nodes in a graph tend to cluster together.”

**Sources:**

- Duncan J. Watts and Steven H. Strogatz, Collective Dynamics of 'Small-World' Networks (1998)

### Hyperbolic delay weights explain dynamic preference reversals

**Remember:** Replacing exponential decay δ<sup>t</sup> by 1/(1 + kt) breaks time-shift invariance and predicts procrastination reversals.

*Rules out counterexamples.* Rank \#13130. MSC 97C20 (Affective behavior and mathematics education), 91B16. arXiv econ.TH, q-bio.NC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Hyperbolic discounting weights a reward delayed by t units using the factor D(t) = 1 / (1 + kt) with k &gt; 0 instead of an exponential factor δ<sup>t</sup>.

**Problem.** Unlike exponential discounting, hyperbolic discounting is time-inconsistent: a learner who prefers a larger later reward at delay t + Δ can reverse to the smaller sooner reward as t shrinks to 0.

**How the definition helps.** The ratio D(t + Δ)/D(t) = (1 + kt)/(1 + k(t + Δ)) grows strictly with t rather than staying constant, so the larger reward's advantage strengthens for distant dates and collapses near today (our own). Breaking the functional equation D(s + t) = D(s)D(t) explains procrastination in one ratio.

**Wikipedia:** [Hyperbolic discounting](https://en.wikipedia.org/wiki/Hyperbolic_discounting). It says: “In economics, hyperbolic discounting is a time-inconsistent model of delay discounting.”

**Sources:**

- George Ainslie, Specious Reward: A Behavioral Theory of Impulsiveness and Impulse Control (1975)

### Knowledge spaces encode curriculum prerequisites as lattices

**Remember:** Closing feasible skill sets under union and intersection turns knowledge states into a prerequisite preorder.

*True by definition.* Rank \#13322. MSC 97C30 (Cognitive processes, learning theories (aspects of mathematics education)), 97U50, 06D05. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A knowledge space on a finite skill domain Q is a family of subsets containing ∅ and Q that is closed under unions; it is quasi-ordinal if it is also closed under intersections.

**Problem.** Finite quasi-ordinal knowledge spaces correspond bijectively to prerequisite preorders on the skills in Q.

**How the definition helps.** Closure under both union and intersection makes the family of feasible competence states a finite distributive lattice of sets (our own). By Birkhoff's representation theorem, every finite distributive lattice is uniquely the family of down-sets of a preorder—here, the prerequisite relation between skills (our own).

**Wikipedia:** [Knowledge space](https://en.wikipedia.org/wiki/Knowledge_space). It says: “A quasi-ordinal knowledge space can be associated with a distributive lattice under set union and set intersection. The name "quasi-ordinal" arises from Birkhoff's representation theorem, which explains that distributive lattices uniquely correspond to partial orders.”

**Sources:**

- Jean-Paul Doignon and Jean-Claude Falmagne, Knowledge Spaces (1999)

### Rank-inverse frequencies quantify heavy-tailed word concentration

**Remember:** Setting word probabilities p(r) ∝ r<sup>−s</sup> linearizes log-log frequency plots and bounds top-k coverage.

*True by definition.* Rank \#13326. MSC 97C50 (Language and verbal communities (aspects of mathematics education)), 91F20. arXiv cs.CL, physics.soc-ph. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Zipf distribution assigns the r-th most frequent word in a vocabulary of size N probability proportional to 1/r<sup>s</sup> (classically s = 1), normalized by the generalized harmonic number H<sub>N,s</sub>.

**Problem.** Under Zipf's law (s = 1), log-frequency versus log-rank is a straight line of slope −1, and the cumulative frequency of the top k words grows logarithmically as ln(k)/ln(N).

**How the definition helps.** Taking logarithms turns p(r) = 1/(r H<sub>N</sub>) into ln p(r) = −ln r − ln H<sub>N</sub>, while integral comparison of the harmonic sum ∑<sub>r=1</sub><sup>k</sup> 1/r yields ln k immediately (our own). One power-law exponent predicts how much classroom vocabulary drives comprehension.

**Wikipedia:** [Zipf's law](https://en.wikipedia.org/wiki/Zipf%27s_law). It says: “Zipf's law () is an empirical law stating that when a set of measured values is sorted in decreasing order, the value of the n-th entry is often approximately inversely proportional to n.”

**Sources:**

- George Kingsley Zipf, Human Behavior and the Principle of Least Effort (1949)

### Well-founded orders generalize induction and termination

**Remember:** Requiring every nonempty set to have an R-minimal element bars infinite descent and powers general induction.

*True by definition.* Rank \#8166. MSC 97D50 (Teaching mathematical problem solving and heuristic strategies), 97E50, 06A06. arXiv math.LO, cs.LO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A binary relation R on a set X is well-founded if every nonempty subset S ⊆ X contains an R-minimal element m with no s ∈ S satisfying s R m.

**Problem.** A relation R is well-founded if and only if it admits no infinite descending chain and supports well-founded induction over all of X.

**How the definition helps.** If a property fails somewhere, the set of counterexamples has a minimal element m whose predecessors all satisfy the property, contradicting the induction step in one move (our own). Problem-solving termination proofs reduce to designing one well-founded monovariant.

**Wikipedia:** [Well-founded relation](https://en.wikipedia.org/wiki/Well-founded_relation). It says: “In mathematics, a binary relation R is called well-founded (or wellfounded or foundational) on a set or, more generally, a class X if every non-empty subset (or subclass) S ⊆ X has a minimal element with respect to R”

**Sources:**

- Kenneth Kunen, Set Theory: An Introduction to Independence Proofs (1980)

### Greedy-choice exchange turns local optimums into global solutions

**Remember:** Swapping the locally best step into any optimum without loss proves greedy heuristics globally optimal.

*True by definition.* Rank \#9655. MSC 97D50 (Teaching mathematical problem solving and heuristic strategies), 90C27. arXiv cs.DS, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A greedy algorithm builds a solution step by step by always selecting the choice that looks locally optimal at the current step without backtracking.

**Problem.** Whenever an optimization problem has optimal substructure and the greedy-choice exchange property (such as interval scheduling or spanning trees), the greedy heuristic achieves the exact global optimum.

**How the definition helps.** Given any optimal solution that differs from the greedy first step, swapping in the greedy choice leaves feasibility intact and cannot worsen the objective, so induction on remaining steps settles global optimality immediately (our own). All proof effort focuses on one local exchange step.

**Wikipedia:** [Greedy algorithm](https://en.wikipedia.org/wiki/Greedy_algorithm). It says: “A greedy algorithm is an algorithm which, at each step, makes the choice that is locally optimal, and subsequently does not reconsider past choices.”

**Sources:**

- Thomas H. Cormen et al., Introduction to Algorithms (2009)

### Every partial prerequisite order extends to a total sequence

**Remember:** Completing incomparable pairs without creating cycles guarantees every partial order embeds in a linear extension.

*Makes the theorem clean to state or prove.* Rank \#10406. MSC 97D30 (Objectives and goals of mathematics teaching), 06A06. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A linear extension of a partially ordered set (P, ≤) is a total order ≤\* on P that preserves every original relation: x ≤ y implies x ≤\* y.

**Problem.** Every partial order admits at least one linear extension, and in fact equals the exact intersection of all its linear extensions (Szpilrajn's extension theorem).

**How the definition helps.** Whenever two curriculum topics a, b are incomparable, adding a &lt; b and taking transitive closure creates no cycle; repeating (or using Zorn's lemma) completes ≤ to a total order, and choosing either direction shows no extra relation holds in every extension (our own). Compatible syllabus linearizations always exist.

**Wikipedia:** [Linear extension](https://en.wikipedia.org/wiki/Linear_extension). It says: “In order theory, a branch of mathematics, a linear extension of a partial order is a total order (or linear order) that is compatible with the partial order.”

**Sources:**

- Edward Szpilrajn, Sur l'extension de l'ordre partiel (1930)

### Imperfect correlation pulls extreme retest scores toward mean

**Remember:** Writing standardized retest expectation as E\[Z<sub>2</sub> \| Z<sub>1</sub>\] = ρZ<sub>1</sub> proves extreme scores shrink whenever \|ρ\| &lt; 1.

*True by definition.* Rank \#12216. MSC 97D70 (Learning difficulties and student errors (aspects of mathematics education)), 97D60, 62H20. arXiv stat.OT, stat.AP. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Regression toward the mean is the conditional expectation law E\[Z<sub>2</sub> \| Z<sub>1</sub> = z\] = ρz for jointly standardized test-retest scores with correlation \|ρ\| &lt; 1.

**Problem.** Students selected for scoring far above or below average on a noisy pretest automatically average closer to the mean on retesting, even with zero instructional intervention.

**How the definition helps.** Because measurement noise is uncorrelated across tests, the correlation satisfies \|ρ\| &lt; 1, so \|ρz\| &lt; \|z\| shrinks every extreme z-score strictly toward 0 (our own). Separating true learning gains from statistical regression becomes a one-line correlation check.

**Wikipedia:** [Regression toward the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean). It says: “In statistics, regression toward the mean (also called regression to the mean, reversion to the mean, and reversion to mediocrity) is the phenomenon where if one sample of a random variable is extreme, the next sampling of the same random variable is likely to be closer to its mean.”

**Sources:**

- Francis Galton, Regression Towards Mediocrity in Hereditary Stature (1886)

### Intraclass correlation sets the exact cluster-trial design effect

**Remember:** Defining ICC as σ<sub>b</sub>²/(σ<sub>b</sub>² + σ<sub>w</sub>²) inflates classroom-mean variance by the exact factor 1 + (m − 1)ρ.

*True by definition.* Rank \#12776. MSC 97D10 (Comprehensive works and comparative studies on education and instruction in mathematics), 62J10. arXiv stat.ME, stat.AP. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The intraclass correlation coefficient ρ = σ<sub>b</sub>² / (σ<sub>b</sub>² + σ<sub>w</sub>²) is the share of total outcome variance attributable to differences between classrooms rather than students within a classroom.

**Problem.** In a cluster-randomized educational study with m students per class, the variance of the sample mean is inflated by the exact design effect 1 + (m − 1)ρ over independent sampling.

**How the definition helps.** Expanding Var(∑<sub>j=1</sub><sup>m</sup> Y<sub>j</sub>) sums m variances σ² plus m(m − 1) within-class covariances ρσ², factoring out mσ²(1 + (m − 1)ρ) in one step (our own). One ratio warns researchers why naive student-level p-values fail.

**Wikipedia:** [Intraclass correlation](https://en.wikipedia.org/wiki/Intraclass_correlation). It says: “In statistics, the intraclass correlation, or the intraclass correlation coefficient (ICC), is a descriptive statistic that can be used when quantitative measurements are made on units that are organized into groups.”

**Sources:**

- Stephen W. Raudenbush and Anthony S. Bryk, Hierarchical Linear Models (2002)

### Parallel-test symmetry predicts reliability from exam length

**Remember:** Combining k parallel forms scales true variance by k² and error by k, giving ρ<sub>k</sub> = kρ/(1 + (k − 1)ρ).

*True by definition.* Rank \#13205. MSC 97D60 (Student assessment, achievement control, and rating (aspects of mathematics education)), 62P15. arXiv stat.AP, stat.ME. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Spearman–Brown prediction formula gives the reliability ρ<sub>k</sub> = kρ / (1 + (k − 1)ρ) of a test formed by combining k parallel subtests of reliability ρ.

**Problem.** Lengthening an assessment by a factor k raises reliability predictably toward 1, and split-half correlation r<sub>12</sub> recovers full-test reliability as 2r<sub>12</sub>/(1 + r<sub>12</sub>).

**How the definition helps.** Summing k identical true scores scales signal variance by k² while independent equal errors scale noise variance by k; dividing k²σ<sub>T</sub>² by k²σ<sub>T</sub>² + kσ<sub>E</sub>² collapses to kρ/(1 + (k − 1)ρ) in two lines (our own). Test-length planning reduces to one rational formula.

**Wikipedia:** [Spearman–Brown prediction formula](https://en.wikipedia.org/wiki/Spearman%E2%80%93Brown_prediction_formula). It says: “The Spearman–Brown prediction formula, also known as the Spearman–Brown prophecy formula, is a formula relating psychometric reliability to test length and used by psychometricians to predict the reliability of a test after changing the test length.”

**Sources:**

- Frederic M. Lord and Melvin R. Novick, Statistical Theories of Mental Test Scores (1968)

### Exhibiting a model proves an axiom system consistent

**Remember:** Defining consistency as no provable contradiction lets one concrete model certify freedom from paradox.

*True by definition.* Rank \#5133. MSC 97E10 (Comprehensive works on education of foundations of mathematics), 03C07. arXiv math.LO, math.HO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A formal theory T is consistent if there is no sentence φ such that T proves both φ and ¬φ.

**Problem.** Every theory that has a model is consistent, and in first-order logic a theory is consistent if and only if it has a model (Gödel's completeness theorem).

**How the definition helps.** By soundness of deduction, every theorem proved from T holds in every model M of T; since no model satisfies both φ and ¬φ, one concrete model rules out all contradictions at once (our own). Showing non-Euclidean geometry consistent reduces to drawing the Poincaré disk.

**Wikipedia:** [Consistency](https://en.wikipedia.org/wiki/Consistency). It says: “A theory T is consistent if there is no formula φ such that both φ and its negation ¬φ are elements of the set of consequences of T.”

**Sources:**

- Herbert B. Enderton, A Mathematical Introduction to Logic (2001)

### Bijections size infinity and drive Cantor's theorem

**Remember:** Defining equal cardinality by a bijection makes Cantor's diagonal subset defeat any surjection A → P(A).

*True by definition.* Rank \#6440. MSC 97E60 (Sets, relations, set theory (educational aspects)), 03E10. arXiv math.HO, math.LO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Two sets A and B have the same cardinality (are equinumerous) if there exists a bijection (one-to-one correspondence) between A and B.

**Problem.** No set A is equinumerous with its power set P(A), so infinitely many distinct sizes of infinity exist.

**How the definition helps.** Given any map f : A → P(A), define the diagonal subset D = {a ∈ A : a ∉ f(a)} (our own). If D = f(x) for some x, then x ∈ D holds iff x ∉ f(x) = D, a contradiction, so no surjection or bijection exists (our own). Defining size by pairings removes finite counting limits completely.

**Wikipedia:** [Cardinality](https://en.wikipedia.org/wiki/Cardinality). It says: “Two sets are said to be equinumerous or have the same cardinality if there exists a one-to-one correspondence between them.”

**Sources:**

- Georg Cantor, Über eine elementare Frage der Mannigfaltigkeitslehre (1891)

### Symmetric difference turns subsets into an abelian group

**Remember:** Defining A Δ B as exclusive-or membership makes (P(S), Δ, ∩) a Boolean ring where every set is its own inverse.

*True by definition.* Rank \#11748. MSC 97E60 (Sets, relations, set theory (educational aspects)), 06E05. arXiv math.CO, math.HO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The symmetric difference A Δ B of two sets is (A \\ B) ∪ (B \\ A), the set of elements belonging to exactly one of A or B.

**Problem.** Symmetric difference is associative and commutative with identity ∅ and every set self-inverse (A Δ A = ∅), turning P(S) into a vector space over F<sub>2</sub>.

**How the definition helps.** Viewing membership modulo 2 identifies A Δ B with addition mod 2 of indicator vectors, so associativity, commutativity, and A Δ A = ∅ follow immediately from F<sub>2</sub> arithmetic without 8-region Venn diagrams (our own). Set equations like A Δ X = B solve in one step as X = A Δ B.

**Wikipedia:** [Symmetric difference](https://en.wikipedia.org/wiki/Symmetric_difference). It says: “In mathematics, the symmetric difference of two sets, also known as the disjunctive union and set sum, is the set of elements which are in either of the sets, but not in their intersection.”

**Sources:**

- Paul R. Halmos, Lectures on Boolean Algebras (1963)

### Dedekind cuts turn least upper bounds into set unions

**Remember:** Defining each real as a downward-closed subset of ℚ makes the supremum of any bounded set simply its union.

*True by definition.* Rank \#3302. MSC 97F50 (Real numbers, complex numbers (educational aspects)), 26A03. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Dedekind cut is a nonempty proper subset A ⊂ ℚ that is closed downward (if q ∈ A and r &lt; q then r ∈ A) and has no greatest element.

**Problem.** Ordered by set inclusion, the set ℝ of Dedekind cuts satisfies the least-upper-bound property: every nonempty bounded-above set of reals has a supremum.

**How the definition helps.** Given a nonempty collection of cuts bounded above by a cut U, their set-theoretic union S = ⋃ A<sub>i</sub> is automatically nonempty, proper (inside U), downward-closed, and lacks a maximum—so S is literally the least upper bound in one line (our own). The harder work moves to checking field axioms for cut multiplication.

**Wikipedia:** [Dedekind cut](https://en.wikipedia.org/wiki/Dedekind_cut). It says: “A Dedekind cut is a partition of the rational numbers into two nonempty sets A and B, such that each element of A is less than every element of B, and A contains no greatest element.”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis (1976)

### Coprime moduli split congruences into independent coordinates

**Remember:** Mapping x mod mn to (x mod m, x mod n) is an isomorphism for coprime m, n, splitting modular arithmetic cleanly.

*True by definition.* Rank \#4428. MSC 97F60 (Number theory (educational aspects)), 11A07. arXiv math.NT, math.HO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For pairwise coprime moduli m<sub>1</sub>, …, m<sub>k</sub> with product M, the residue map sends x mod M to the tuple (x mod m<sub>1</sub>, …, x mod m<sub>k</sub>) in ∏ ℤ/m<sub>i</sub>ℤ.

**Problem.** Every simultaneous system x ≡ a<sub>i</sub> (mod m<sub>i</sub>) with pairwise coprime moduli has a unique solution modulo M = ∏ m<sub>i</sub> (Chinese remainder theorem), and φ(mn) = φ(m)φ(n).

**How the definition helps.** The kernel of the residue map is the intersection of ideals m<sub>i</sub>ℤ, which equals Mℤ by coprimality; injectivity between finite sets of equal size M forces bijectivity immediately (our own). Restricting to units also proves multiplicativity of φ(n) in one line.

**Wikipedia:** [Chinese remainder theorem](https://en.wikipedia.org/wiki/Chinese_remainder_theorem). It says: “In mathematics, the Chinese remainder theorem states that if one knows the remainders of the Euclidean division of an integer n by several integers, then one can determine uniquely the remainder of the division of n by the product of these integers, under the condition that the divisors are pairwise coprime”

**Sources:**

- Kenneth Ireland and Michael Rosen, A Classical Introduction to Modern Number Theory (1990)

### Distance-preserving maps factor into at most three reflections

**Remember:** Fixing three noncollinear points pins down any plane isometry, so at most three reflections generate all motions.

*True by definition.* Rank \#6483. MSC 97G50 (Transformation geometry (educational aspects)), 51F25. arXiv math.MG, math.HO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An isometry of the Euclidean plane is a transformation f: ℝ² → ℝ² that preserves all distances: d(f(P), f(Q)) = d(P, Q) for all points P, Q.

**Problem.** Every plane isometry is uniquely determined by its action on any three noncollinear points and decomposes as a composition of at most three line reflections (Cartan–Dieudonné in 2D).

**How the definition helps.** Using at most three perpendicular-bisector reflections moves a triangle A, B, C onto f(A), f(B), f(C) one vertex at a time while keeping earlier vertices fixed because distances match (our own). Reflections become the atomic generators of all congruence geometry.

**Wikipedia:** [Isometry](https://en.wikipedia.org/wiki/Isometry). It says: “In mathematics, an isometry (or congruence, or congruent transformation) is a distance-preserving transformation between metric spaces, usually assumed to be bijective.”

**Sources:**

- George E. Martin, Transformation Geometry (1982)

### Affine maps preserve ratios along lines and scale areas by \|det A\|

**Remember:** Mapping x ↦ Ax + b maps ellipses to circles and preserves collinearity, midpoints, and area ratios in one step.

*True by definition.* Rank \#7336. MSC 97G50 (Transformation geometry (educational aspects)), 51N10. arXiv math.MG, math.HO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An affine transformation of ℝ<sup>n</sup> is a map f(x) = Ax + b combining an invertible linear transformation A with a translation b.

**Problem.** Every affine map preserves parallel lines and division ratios along segments while multiplying all areas by \|det A\|, reducing ellipse area πab and triangle median concurrency to the circle and equilateral case.

**How the definition helps.** Because f((1 − t)x + ty) = (1 − t)f(x) + tf(y), barycentric weights and midpoints survive verbatim, while scaling the unit circle by diag(a, b) multiplies area π by ab immediately (our own). Stripping away rigid angles unlocks effortless symmetry reductions.

**Wikipedia:** [Affine transformation](https://en.wikipedia.org/wiki/Affine_transformation). It says: “In Euclidean geometry, an affine transformation or affinity (from the Latin, affinis, "connected with") is a geometric transformation that preserves lines and parallelism, but not necessarily Euclidean distances and angles.”

**Sources:**

- Marcel Berger, Geometry I (1987)

### Four-point cross-ratios stay invariant under perspective projection

**Remember:** Taking the ratio of ratios (AC·BD)/(BC·AD) cancels all ray lengths and stays unchanged under central projection.

*True by definition.* Rank \#7374. MSC 97G80 (Descriptive geometry (educational aspects)), 51A05, 51N15. arXiv math.MG, math.HO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For four collinear points A, B, C, D, their cross-ratio is (A, B; C, D) = (AC · BD) / (BC · AD) using signed lengths along the line.

**Problem.** Central projection from any viewpoint O onto another line preserves the cross-ratio of every four collinear points, proving Pappus's and Desargues's theorems cleanly.

**How the definition helps.** Writing each triangle area as (1/2) OA·OC·sin∠AOC and as (1/2) h·AC expresses AC/BC in terms of sines and ray lengths; multiplying by BD/AD cancels all four ray lengths OA, OB, OC, OD and leaves a pure ratio of sines at O (our own). Projective invariance turns 3D perspective drawing into algebra.

**Wikipedia:** [Cross-ratio](https://en.wikipedia.org/wiki/Cross-ratio). It says: “In geometry, the cross-ratio, also called the double ratio and anharmonic ratio, is a number associated with a list of four collinear points, particularly points on a projective line.”

**Sources:**

- H. S. M. Coxeter, Projective Geometry (1987)

### Spherical excess A + B + C − π equals spherical triangle area

**Remember:** Setting excess E = A + B + C − π matches overlapping lunes on the unit sphere to give Area = E in two lines.

*True by definition.* Rank \#9053. MSC 97G60 (Plane and spherical trigonometry (educational aspects)), 51M09. arXiv math.MG, math.HO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a unit sphere, the spherical excess of a great-circle triangle with interior angles A, B, C (in radians) is E = A + B + C − π.

**Problem.** The area of a spherical triangle on a sphere of radius R equals R²(A + B + C − π) (Girard's theorem), forcing A + B + C &gt; π.

**How the definition helps.** The three pairs of antipodal lunes of angles A, B, C have combined area 4(A + B + C) and cover the entire unit sphere (area 4π) once plus the triangle and its antipodal copy twice extra; subtracting 4π and dividing by 4 leaves A + B + C − π in two lines (our own). Inclusion-exclusion of lunes makes curved area purely angular.

**Wikipedia:** [Spherical trigonometry](https://en.wikipedia.org/wiki/Spherical_trigonometry). It says: “Spherical trigonometry is the branch of spherical geometry and trigonometry that deals with the metrical relationships between the sides and angles of spherical triangles, traditionally expressed using trigonometric functions.”

**Sources:**

- Glen Van Brummelen, Heavenly Mathematics: The Forgotten Art of Spherical Trigonometry (2013)

### Centroid travel turns volumes of revolution into simple products

**Remember:** Defining centroid distance x̄ = (∬ x dA)/A makes volume of revolution equal 2πx̄ · A in one rearrangement.

*True by definition.* Rank \#11770. MSC 97G30 (Area and volume (educational aspects)), 51M25, 01A35. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The centroid (geometric center) of a plane region R of area A is the point (x̄, ȳ) whose coordinate x̄ = (1/A) ∬<sub>R</sub> x dA is the area-weighted mean distance from the revolution axis.

**Problem.** Revolving a plane region R around an external axis generates a solid whose volume equals its area A times the circular path length 2πx̄ traveled by its centroid (Pappus's theorem).

**How the definition helps.** The cylindrical-shell volume integral is V = ∬<sub>R</sub> 2πx dA = 2π (∬<sub>R</sub> x dA) = (2πx̄) A by literally plugging in the definition of x̄ (our own). Computing torus volume 2π²Rr² needs zero integration once the centroid is known.

**Wikipedia:** [Pappus's centroid theorem](https://en.wikipedia.org/wiki/Pappus%27s_centroid_theorem). It says: “In mathematics, Pappus's centroid theorem (also known as the Guldinus theorem, Pappus–Guldinus theorem or Pappus's theorem) is either of two related theorems dealing with the surface areas and volumes of surfaces and solids of revolution.”

**Sources:**

- Tom M. Apostol, Calculus, Vol. 1 (1967)

### Operation-preserving maps transfer identities and substructures

**Remember:** Requiring φ(ab) = φ(a)φ(b) automatically preserves identities, inverses, and normal-subgroup kernels.

*True by definition.* Rank \#3850. MSC 97H10 (Comprehensive works on algebra education), 08A05. arXiv math.GR, math.RA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A homomorphism between two algebraic structures of the same type is a function φ that commutes with every defining operation, such as φ(ab) = φ(a)φ(b) for groups.

**Problem.** Every group homomorphism automatically satisfies φ(1) = 1 and φ(a⁻¹) = φ(a)⁻¹, and its image is isomorphic to the quotient by its kernel.

**How the definition helps.** Applying φ(1) = φ(1 · 1) = φ(1)φ(1) cancels one φ(1) to force φ(1) = 1 in one line, and φ(a)φ(a⁻¹) = φ(1) = 1 yields inverses immediately (our own). Demanding only operation preservation makes structural theorems universal across algebra.

**Wikipedia:** [Homomorphism](https://en.wikipedia.org/wiki/Homomorphism). It says: “In algebra, a homomorphism is a structure-preserving map between two algebraic structures of the same type (such as two groups, two rings, or two vector spaces).”

**Sources:**

- Michael Artin, Algebra (2011)

### Conjugation invariance makes quotient group multiplication well-defined

**Remember:** Requiring gNg⁻¹ = N makes left and right cosets match so (aN)(bN) = abN is independent of representatives.

*Rules out counterexamples.* Rank \#3897. MSC 97H40 (Groups, rings, fields (educational aspects)), 20D99. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A subgroup N of a group G is normal (N ◁ G) if gng⁻¹ ∈ N for all g ∈ G and n ∈ N, equivalently gN = Ng for every g ∈ G.

**Problem.** Coset multiplication (aN)(bN) = (ab)N defines a valid group structure on G/N if and only if N is normal, and normal subgroups are precisely the kernels of group homomorphisms.

**How the definition helps.** Checking (an<sub>1</sub>)(bn<sub>2</sub>) = ab(b⁻¹ n<sub>1</sub> b)n<sub>2</sub> lands in abN precisely when b⁻¹ n<sub>1</sub> b ∈ N for all b ∈ G, turning representative independence into conjugation invariance directly (our own). The quotient group G/N inherits group axioms effortlessly from G.

**Wikipedia:** [Normal subgroup](https://en.wikipedia.org/wiki/Normal_subgroup). It says: “In abstract algebra, a normal subgroup (also known as an invariant subgroup or self-conjugate subgroup) is a subgroup that is invariant under conjugation by members of the group of which it is a part.”

**Sources:**

- David S. Dummit and Richard M. Foote, Abstract Algebra (2004)

### External multiplication absorption makes quotient rings well-defined

**Remember:** Requiring rI ⊆ I and Ir ⊆ I absorbs cross terms in (a + I)(b + I) = ab + I, making quotient ring products valid.

*Rules out counterexamples.* Rank \#3940. MSC 97H40 (Groups, rings, fields (educational aspects)), 13A15. arXiv math.RA, math.AC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A two-sided ideal I of a ring R is an additive subgroup closed under multiplication by arbitrary ring elements: rI ⊆ I and Ir ⊆ I for all r ∈ R.

**Problem.** Coset addition and multiplication make R/I a well-defined ring if and only if I is a two-sided ideal, and ideals are precisely the kernels of ring homomorphisms.

**How the definition helps.** Expanding (a + i<sub>1</sub>)(b + i<sub>2</sub>) = ab + a i<sub>2</sub> + i<sub>1</sub> b + i<sub>1</sub> i<sub>2</sub> drops the three extra terms into I precisely because I absorbs multiplication from every r ∈ R (our own). Absorption is the exact algebraic price for factoring out a ring kernel.

**Wikipedia:** [Ideal (ring theory)](https://en.wikipedia.org/wiki/Ideal_%28ring_theory%29). It says: “Addition and subtraction of even numbers preserves evenness, and multiplying an even number by any integer (even or odd) results in an even number; these closure and absorption properties are the defining properties of an ideal.”

**Sources:**

- Michael Artin, Algebra (2011)

### Forbidding zero divisors restores multiplicative cancellation

**Remember:** Forbidding zero divisors (ab = 0 ⇒ a = 0 or b = 0) restores cancellation ab = ac ⇒ b = c in one subtraction.

*Rules out counterexamples.* Rank \#7410. MSC 97H40 (Groups, rings, fields (educational aspects)), 13G05. arXiv math.AC, math.RA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An integral domain is a nonzero commutative ring in which the product of any two nonzero elements is nonzero (no zero divisors).

**Problem.** In a commutative ring R ≠ {0}, nonzero cancellation holds iff R is an integral domain, every finite integral domain is a field, and every integral domain embeds in a field of fractions.

**How the definition helps.** Rewriting ab = ac as a(b − c) = 0 forces b = c when a ≠ 0 in one line; in a finite domain, multiplication by a ≠ 0 is therefore injective and hence surjective onto 1, yielding inverses automatically (our own). Excluding zero divisors preserves integer-like equation solving.

**Wikipedia:** [Integral domain](https://en.wikipedia.org/wiki/Integral_domain). It says: “In mathematics, an integral domain is a nonzero commutative ring in which the product of any two nonzero elements is nonzero. In an integral domain, every nonzero element a has the cancellation property, that is, if a ≠ 0, ab = ac implies b = c.”

**Sources:**

- David S. Dummit and Richard M. Foote, Abstract Algebra (2004)

### Compatible field orderings force all squares to be nonnegative

**Remember:** Closing positive elements under + and × proves x² ≥ 0, 1 &gt; 0, and shows ℂ admits no compatible total order.

*True by definition.* Rank \#8191. MSC 97H50 (Ordered algebraic structures (educational aspects)), 12J15. arXiv math.RA, math.HO. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** An ordered field is a field F equipped with a total order ≤ compatible with addition (a ≤ b ⇒ a + c ≤ b + c) and positive multiplication (0 ≤ a, 0 ≤ b ⇒ 0 ≤ ab).

**Problem.** In every ordered field, x² ≥ 0 for all x, 1 &gt; 0, characteristic is 0, and consequently ℂ and every finite field cannot be ordered.

**How the definition helps.** By totality, either x ≥ 0 (so x² ≥ 0) or −x ≥ 0 (so (−x)² = x² ≥ 0); hence 1 = 1² &gt; 0 and −1 &lt; 0, immediately ruling out i² = −1 in ℂ and 1 + … + 1 = 0 in finite fields (our own). Two compatibility axioms settle every sign rule of high-school inequalities.

**Wikipedia:** [Ordered field](https://en.wikipedia.org/wiki/Ordered_field). It says: “In mathematics, an ordered field is a field together with a total ordering of its elements that is compatible with the field operations.”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis (1976)

### Join and meet axioms unify algebraic lattices with partial orders

**Remember:** Defining a ≤ b as a ∧ b = a makes join/meet absorption axioms equivalent to a poset with pairwise sups and infs.

*True by definition.* Rank \#9094. MSC 97H50 (Ordered algebraic structures (educational aspects)), 06B05. arXiv math.CO, math.LO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A lattice is a partially ordered set in which every pair of elements has a unique least upper bound (join a ∨ b) and greatest lower bound (meet a ∧ b), equivalently an algebra satisfying commutativity, associativity, and absorption.

**Problem.** Order-theoretic lattices and algebraic join-meet lattices are equivalent structures, and every lattice theorem implies its order-dual obtained by swapping ∨ and ∧.

**How the definition helps.** Absorption a ∧ (a ∨ b) = a forces a ∧ b = a ⇔ a ∨ b = b, automatically proving reflexivity, antisymmetry, and transitivity of a ≤ b and showing a ∨ b is the exact supremum (our own). Switching cleanly between equations and inequalities gives duality for free.

**Wikipedia:** [Lattice (order)](https://en.wikipedia.org/wiki/Lattice_%28order%29). It says: “It consists of a partially ordered set in which every pair of elements has a unique supremum (also called a least upper bound or join) and a unique infimum (also called a greatest lower bound or meet).”

**Sources:**

- Garrett Birkhoff, Lattice Theory (1967)

### Cosets partition finite groups for Lagrange's theorem

**Remember:** Translating a subgroup H to left cosets gH tiles G into equal-sized pieces, so \|H\| divides \|G\| at once.

*True by definition.* Rank \#11389. MSC 97H40 (Groups, rings, fields (educational aspects)), 20D60. arXiv math.HO, math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a subgroup H of a group G and any g ∈ G, the left coset of H by g is the translated subset gH = {gh : h ∈ H}.

**Problem.** For every finite group G and every subgroup H ≤ G, the order \|H\| divides \|G\|.

**How the definition helps.** Left multiplication h ↦ gh is a bijection from H to gH, so every coset has size \|H\| (our own). Moreover, cosets are equivalence classes under g<sub>1</sub>⁻¹ g<sub>2</sub> ∈ H, so they partition G into disjoint blocks of size \|H\|, giving \|G\| = \[G : H\] \|H\| immediately (our own).

**Wikipedia:** [Coset](https://en.wikipedia.org/wiki/Coset). It says: “a subgroup H of a group G may be used to decompose the underlying set of G into disjoint, equal-size subsets called cosets.”

**Sources:**

- Michael Artin, Algebra (2011)

### Inner products give the parallelogram law

**Remember:** Defining ‖x‖² = ⟨x, x⟩ expands ‖x ± y‖² so cross terms cancel, giving the parallelogram law in one line.

*True by definition.* Rank \#11415. MSC 97H60 (Linear algebra (educational aspects)), 46C05. arXiv math.HO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In an inner product space, the squared length ‖x‖² of a vector x is its inner product ⟨x, x⟩ with itself.

**Problem.** In an inner product space, the squared diagonal lengths of a parallelogram have the same sum as its four squared side lengths.

**How the definition helps.** The squared length is an inner product, so it expands like a square: ‖x ± y‖² = ‖x‖² + ‖y‖² ± (⟨x, y⟩ + ⟨y, x⟩). For side vectors x and y the diagonals are x + y and x − y (our own explanation). Adding their expanded squared lengths cancels the mixed terms and leaves 2‖x‖² + 2‖y‖², the sum over the four sides.

**Wikipedia:** [Parallelogram law](https://en.wikipedia.org/wiki/Parallelogram_law). It says: “in an inner product space the parallelogram law is an algebraic identity, readily established using the properties of the inner product:”

**Paper or page:** [An Elementary Expository Study: From Metric Spaces to Hilbert Spaces](https://arxiv.org/abs/2510.24997v1). It says: “Let x and y be elements of an inner product space H. Then the following identity holds: ‖x + y‖² + ‖x − y‖² = 2(‖x‖² + ‖y‖²).”

**Sources:**

- [Pascual Jordan and John von Neumann, On Inner Products in Linear, Metric Spaces (1935)](https://doi.org/10.2307/1968653)

### Row swaps rescue triangular factorization

**Remember:** Allowing a row permutation P in PA = LU guarantees a nonzero pivot for every invertible square matrix.

*Makes the theorem clean to state or prove.* Rank \#13142. MSC 97H60 (Linear algebra (educational aspects)), 97N30, 15A23. arXiv math.HO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An LU factorization with row swaps of a square matrix A is an equation PA = LU. Here P is a permutation matrix, so PA is A with its rows reordered. L is lower triangular with ones on its diagonal, and U is upper triangular.

**Problem.** Every invertible real square matrix has an LU factorization with row swaps.

**How the definition helps.** After each elimination step the remaining block is invertible, so its first column has a nonzero entry to swap into the pivot (our own explanation). Without swaps the matrix with rows (0, 1) and (1, 0) fails (our own example). Its first row forces the first diagonal entry of U to be zero, which makes U singular.

**Wikipedia:** [LU decomposition](https://en.wikipedia.org/wiki/LU_decomposition). It says: “Without a proper ordering or permutations in the matrix, the factorization may fail to materialize.”

**Paper or page:** [Numerical Matrix Decomposition](https://arxiv.org/abs/2107.02579v7). It says: “to compute a full LU decomposition of an n × n nonsingular matrix.”

**Sources:**

- [Jun Lu, Numerical Matrix Decomposition](https://arxiv.org/abs/2107.02579v7)

### Least upper bounds make monotone convergence immediate

**Remember:** Requiring every bounded nonempty set in ℝ to have a least upper bound hands monotone sequences their exact limit.

*Makes the theorem clean to state or prove.* Rank \#3335. MSC 97I10 (Comprehensive works on analysis education), 26A03. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An ordered set has the least-upper-bound property (completeness) if every nonempty subset that is bounded above has a least upper bound (supremum) in the set.

**Problem.** Every bounded increasing sequence of real numbers converges to a finite real limit, and every continuous function changing sign on an interval has a root.

**How the definition helps.** Completeness directly supplies the limit candidate s = sup {a<sub>n</sub>}; by minimality of s, for any ε &gt; 0 some a<sub>N</sub> exceeds s − ε, and monotonicity traps all later terms between s − ε and s (our own). The hard work moves from proving a limit exists into building ℝ so completeness holds.

**Wikipedia:** [Least-upper-bound property](https://en.wikipedia.org/wiki/Least-upper-bound_property). It says: “a partially ordered set X has the least-upper-bound property if every non-empty subset of X with an upper bound has a least upper bound (supremum) in X.”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis (1976)

### Residues reduce closed contour integrals to algebraic pole sums

**Remember:** Isolating the (z − a)<sup>-1</sup> Laurent coefficient captures all integral contribution, turning contour integrals into 2πi ∑ Res.

*True by definition.* Rank \#3987. MSC 97I80 (Complex analysis (educational aspects)), 30E20. arXiv math.HO, math.CV. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The residue Res(f, a) of a meromorphic function f at an isolated singularity a is the coefficient c<sub>−1</sub> of (z − a)<sup>−1</sup> in its Laurent expansion around a.

**Problem.** The integral of a meromorphic function around a simple positively oriented closed contour equals 2πi times the sum of its residues at the enclosed singularities (Cauchy's residue theorem).

**How the definition helps.** Every other Laurent term (z − a)<sup>n</sup> with n ≠ −1 has a single-valued antiderivative and integrates to zero around a small circle, leaving only 2πi c<sub>−1</sub> (our own). Homotopy invariance shrinks the outer contour to tiny circles around each pole, reducing real and complex integrals to algebra.

**Wikipedia:** [Residue (complex analysis)](https://en.wikipedia.org/wiki/Residue_%28complex_analysis%29). It says: “the residue of a function at a point of its domain is a complex number proportional to the contour integral of a meromorphic function along a path enclosing one of its singularities.”

**Sources:**

- Elias M. Stein and Rami Shakarchi, Complex Analysis (2003)

### Cauchy sequences certify convergence without guessing a limit

**Remember:** Replacing closeness to an unknown L with pairwise closeness \|a<sub>m</sub> − a<sub>n</sub>\| &lt; ε lets you prove convergence intrinsically.

*Makes the theorem clean to state or prove.* Rank \#4468. MSC 97I30 (Sequences and series (educational aspects)), 40A05. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A sequence (a<sub>n</sub>) is Cauchy if for every ε &gt; 0 there exists N such that \|a<sub>m</sub> − a<sub>n</sub>\| &lt; ε whenever m, n ≥ N.

**Problem.** A real or complex sequence converges if and only if it is Cauchy, enabling convergence proofs when no closed-form limit is known.

**How the definition helps.** Removing the limit L from the definition lets you verify convergence directly from term estimates such as geometric tail bounds (our own). Completeness of ℝ converts the intrinsic Cauchy condition into existence of a limit via Bolzano–Weierstrass (our own).

**Wikipedia:** [Cauchy sequence](https://en.wikipedia.org/wiki/Cauchy_sequence). It says: “a Cauchy sequence is a sequence whose elements become arbitrarily close to each other as the sequence progresses. More precisely, given any small positive distance, all excluding a finite number of elements of the sequence are less than that given distance from each other.”

**Sources:**

- Stephen Abbott, Understanding Analysis (2015)

### Cauchy–Riemann equations make complex derivatives harmonic and conformal

**Remember:** Matching horizontal and vertical complex limits forces u<sub>x</sub> = v<sub>y</sub> and u<sub>y</sub> = −v<sub>x</sub>, making u and v harmonic instantly.

*True by definition.* Rank \#4502. MSC 97I80 (Complex analysis (educational aspects)), 30A05. arXiv math.HO, math.CV. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Cauchy–Riemann equations for f(x + iy) = u(x, y) + iv(x, y) are the partial differential equations ∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x, expressing that the real Jacobian of f is a scaled rotation.

**Problem.** A real-differentiable function f = u + iv is complex-differentiable iff it satisfies the Cauchy–Riemann equations; when C<sup>2</sup>, both u and v are harmonic (Δu = Δv = 0) and level curves meet orthogonally.

**How the definition helps.** Differentiating u<sub>x</sub> = v<sub>y</sub> in x and u<sub>y</sub> = −v<sub>x</sub> in y gives u<sub>xx</sub> + u<sub>yy</sub> = v<sub>yx</sub> − v<sub>xy</sub> = 0 immediately, and ∇u · ∇v = u<sub>x</sub> v<sub>x</sub> + u<sub>y</sub> v<sub>y</sub> = 0 proves orthogonality (our own). Requiring one complex limit instead of separate real limits builds rigid geometric symmetry into every derivative.

**Wikipedia:** [Cauchy–Riemann equations](https://en.wikipedia.org/wiki/Cauchy%E2%80%93Riemann_equations). It says: “If f is complex-differentiable at a complex point z = x + iy, then the partial derivatives of u and v exist and satisfy the Cauchy–Riemann equations at that point.”

**Sources:**

- Lars V. Ahlfors, Complex Analysis (1979)

### Uniform convergence swaps limits with continuity and integrals

**Remember:** Bounding sup<sub>x</sub> \|f<sub>n</sub>(x) − f(x)\| &lt; ε with one N for all x lets ε/3 proofs pass continuity and integrals to the limit.

*True by definition.* Rank \#5170. MSC 97I30 (Sequences and series (educational aspects)), 26A15, 40A30. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A sequence of functions (f<sub>n</sub>) converges uniformly to f on a set D if for every ε &gt; 0 there exists N such that \|f<sub>n</sub>(x) − f(x)\| &lt; ε for all n ≥ N and all x in D simultaneously.

**Problem.** The uniform limit of continuous functions is continuous, and the limit of integrals equals the integral of the limit on \[a, b\].

**How the definition helps.** Because one N controls \|f<sub>n</sub>(x) − f(x)\| everywhere at once, the standard ε/3 triangle inequality proves continuity of f, and \|∫ f<sub>n</sub> − ∫ f\| ≤ ε(b − a) swaps limit and integral in one line (our own). Pointwise convergence fails because x-dependent N cannot be bounded uniformly.

**Wikipedia:** [Uniform convergence](https://en.wikipedia.org/wiki/Uniform_convergence). It says: “the uniform limit of a sequence of continuous functions is automatically continuous; the uniform limit of Riemann integrable functions is automatically Riemann integrable.”

**Sources:**

- Stephen Abbott, Understanding Analysis (2015)

### The Jacobian determinant measures local volume scaling for integrals

**Remember:** Defining J<sub>T</sub> = det(DT) captures local volume scaling so multivariable change of variables becomes ∫ f(T(u))\|J<sub>T</sub>\| du.

*True by definition.* Rank \#5732. MSC 97I60 (Functions of several variables (educational aspects)), 26B15. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a differentiable map T: ℝ<sup>n</sup> → ℝ<sup>n</sup>, the Jacobian matrix DT collects all first-order partial derivatives ∂T<sub>i</sub>/∂x<sub>j</sub>, and its determinant det(DT) is the Jacobian determinant.

**Problem.** Under a smooth bijection T, multiple integrals transform by ∫<sub>T(U)</sub> f(x) dx = ∫<sub>U</sub> f(T(u)) \|det DT(u)\| du, and det DT(a) ≠ 0 guarantees local invertibility.

**How the definition helps.** Near any point u, T acts like the linear map DT(u), which scales the volume of an infinitesimal cube by \|det DT(u)\|; summing over small boxes turns coordinate substitution into multiplying by \|det DT\| (our own). The hard work moves to showing nonlinear error terms vanish in the limit.

**Wikipedia:** [Jacobian matrix and determinant](https://en.wikipedia.org/wiki/Jacobian_matrix_and_determinant). It says: “the Jacobian matrix (, ) of a vector-valued function of several variables is the matrix of all its first-order partial derivatives. If this matrix is square, that is, if the number of variables equals the number of components of function values, then its determinant is called the Jacobian determinant.”

**Sources:**

- Jerrold E. Marsden and Anthony Tromba, Vector Calculus (2012)

### Uniform continuity guarantees Riemann integrability

**Remember:** Choosing one δ for every x simultaneously forces Darboux oscillations below ε on any sufficiently fine partition.

*True by definition.* Rank \#7458. MSC 97I20 (Mappings and functions (educational aspects)), 26A15. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A function f is uniformly continuous on a set D if for every ε &gt; 0 there exists δ &gt; 0, independent of x and y, such that \|x − y\| &lt; δ implies \|f(x) − f(y)\| &lt; ε for all x, y in D.

**Problem.** Every uniformly continuous function on a bounded interval \[a, b\] is Riemann integrable and maps Cauchy sequences to Cauchy sequences.

**How the definition helps.** Choosing mesh &lt; δ makes the oscillation M<sub>i</sub> − m<sub>i</sub> ≤ ε on every subinterval at once, so the upper and lower Darboux sums differ by at most ε(b − a) (our own). The hard work moves to Heine–Cantor compactness proving continuous functions on \[a, b\] are uniformly continuous.

**Wikipedia:** [Uniform continuity](https://en.wikipedia.org/wiki/Uniform_continuity). It says: “if we want function value differences to be less than any positive real number ε, then there is a positive real number δ such that \|f(x)−f(y)\|&lt;ε for any x and y with \|x−y\|&lt;δ within the domain of f.”

**Sources:**

- Stephen Abbott, Understanding Analysis (2015)

### Convexity below chords yields Jensen's inequality

**Remember:** Requiring f((1−t)x + ty) ≤ (1−t)f(x) + tf(y) extends directly by induction to Jensen's inequality and AM–GM.

*True by definition.* Rank \#8221. MSC 97I20 (Mappings and functions (educational aspects)), 26A51. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A real function f on an interval is convex if f((1 − t)x + ty) ≤ (1 − t)f(x) + tf(y) for all x, y in the interval and all t ∈ \[0, 1\].

**Problem.** For any convex function f and nonnegative weights w<sub>1</sub>, …, w<sub>n</sub> summing to 1, f(∑ w<sub>i</sub> x<sub>i</sub>) ≤ ∑ w<sub>i</sub> f(x<sub>i</sub>) (Jensen's inequality).

**How the definition helps.** The two-point definition is the base case n = 2; peeling off one weight w<sub>n</sub> and normalizing the remaining weights to sum to 1 proves the n-point inequality directly by induction (our own). Applying Jensen to the convex function −ln x immediately gives the weighted AM–GM inequality (our own).

**Wikipedia:** [Convex function](https://en.wikipedia.org/wiki/Convex_function). It says: “a real-valued function is called convex if the line segment between any two distinct points on the graph of the function lies above or on the graph of the function between the two points.”

**Sources:**

- J. L. W. V. Jensen, Sur les fonctions convexes et les inégalités entre les valeurs moyennes (1906)

### Lipschitz bounds force uniform continuity and ODE uniqueness

**Remember:** Bounding secant slopes by one constant K makes δ = ε/K work globally and turns Picard iteration into a contraction.

*Rules out counterexamples.* Rank \#8257. MSC 97I20 (Mappings and functions (educational aspects)), 26A16, 34A12. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A function f between metric spaces is Lipschitz continuous with constant K ≥ 0 if d(f(x), f(y)) ≤ K d(x, y) for all x and y in its domain.

**Problem.** Every Lipschitz function is uniformly continuous, and an initial-value ODE y' = f(t, y) with locally Lipschitz f has a unique local solution.

**How the definition helps.** Setting δ = ε/K proves uniform continuity in one line, and integrating the Lipschitz inequality makes the Picard integral operator a contraction on a short interval \[t<sub>0</sub> − h, t<sub>0</sub> + h\] with Kh &lt; 1 (our own). Excluding unbounded slopes eliminates Peano non-uniqueness examples like y' = √\|y\|.

**Wikipedia:** [Lipschitz continuity](https://en.wikipedia.org/wiki/Lipschitz_continuity). It says: “there exists a real number such that, for every pair of points on the graph of this function, the absolute value of the slope of the line connecting them is not greater than this real number; the smallest such bound is called the Lipschitz constant”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis (1976)

### Absolute convergence protects infinite sums from rearrangement

**Remember:** Requiring ∑\|a<sub>n</sub>\| &lt; ∞ traps tail sums uniformly so every permutation of terms converges to the same limit.

*Rules out counterexamples.* Rank \#8298. MSC 97I30 (Sequences and series (educational aspects)), 40A05. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A series ∑ a<sub>n</sub> converges absolutely if the series of absolute values ∑ \|a<sub>n</sub>\| converges to a finite real number.

**Problem.** Every absolutely convergent series converges and every rearrangement of its terms converges to the exact same sum.

**How the definition helps.** Once a finite tail ∑<sub>n &gt; N</sub> \|a<sub>n</sub>\| &lt; ε is small, any partial sum of a rearrangement that captures terms 1..N differs from the original partial sum by at most that tail ε (our own). Requiring ∑\|a<sub>n</sub>\| &lt; ∞ excludes conditional series like ∑(−1)<sup>n</sup>/n that Riemann's theorem can rearrange to any number.

**Wikipedia:** [Absolute convergence](https://en.wikipedia.org/wiki/Absolute_convergence). It says: “Absolute convergence is important for the study of infinite series, because its definition guarantees that a series will have some "nice" behaviors of finite sums that not all convergent series possess. For instance, rearrangements do not change the value of the sum”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis (1976)

### The gradient vector exposes steepest ascent via Cauchy–Schwarz

**Remember:** Packaging partial derivatives into ∇f writes directional derivatives as ∇f · u, so Cauchy–Schwarz locates steepest ascent.

*True by definition.* Rank \#8335. MSC 97I60 (Functions of several variables (educational aspects)), 26B12. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The gradient ∇f(p) of a differentiable scalar function f: ℝ<sup>n</sup> → ℝ is the vector of partial derivatives (∂f/∂x<sub>1</sub>, …, ∂f/∂x<sub>n</sub>) at p, representing the total derivative via df<sub>p</sub>(u) = ∇f(p) · u.

**Problem.** Among all unit directions u, the directional derivative D<sub>u</sub> f(p) is maximized in the direction of ∇f(p) with maximum value ‖∇f(p)‖, and ∇f(p) is orthogonal to the level set through p.

**How the definition helps.** Since D<sub>u</sub> f(p) = ∇f(p) · u = ‖∇f(p)‖ cos θ, the Cauchy–Schwarz inequality immediately peaks at θ = 0 (parallel to ∇f) and vanishes on curves tangent to a level set where df/dt = ∇f · γ' = 0 (our own). Vector duality replaces multivariable optimization with a dot product.

**Wikipedia:** [Gradient](https://en.wikipedia.org/wiki/Gradient). It says: “the gradient ∇f of a scalar-valued differentiable function f of several variables is the vector field (or vector-valued function) whose value at a point p gives the direction and the rate of fastest increase.”

**Sources:**

- Jerrold E. Marsden and Anthony Tromba, Vector Calculus (2012)

### Radius of convergence unlocks term-by-term calculus inside a disk

**Remember:** Defining R = 1 / limsup \|c<sub>n</sub>\|<sup>1/n</sup> gives geometric comparison on every compact subdisk, allowing termwise differentiation.

*True by definition.* Rank \#9683. MSC 97I30 (Sequences and series (educational aspects)), 30B10. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The radius of convergence R of a power series ∑ c<sub>n</sub> (x − a)<sup>n</sup> is the radius of the largest open disk centered at a on which the series converges, given by the Cauchy–Hadamard formula 1/R = limsup \|c<sub>n</sub>\|<sup>1/n</sup>.

**Problem.** Inside \|x − a\| &lt; R, a power series converges uniformly on every closed subdisk \|x − a\| ≤ r &lt; R and can be differentiated and integrated term by term with the same radius R.

**How the definition helps.** For any r &lt; R, comparison with a geometric series (r/R')<sup>n</sup> activates the Weierstrass M-test for uniform convergence, and n<sup>1/n</sup> → 1 keeps the derived series' radius identical (our own). All convergence questions reduce to one number R.

**Wikipedia:** [Radius of convergence](https://en.wikipedia.org/wiki/Radius_of_convergence). It says: “When it is positive, the power series converges absolutely and uniformly on compact sets inside the open disk of radius equal to the radius of convergence, and it is the Taylor series of the analytic function to which it converges.”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis (1976)

### Continuity collapses additive functions on ℝ to pure linearity

**Remember:** Additivity f(x + y) = f(x) + f(y) fixes f(qx) = qf(x) on ℚ, so adding continuity extends f(x) = cx to all of ℝ.

*Rules out counterexamples.* Rank \#10428. MSC 97I70 (Functional equations (educational aspects)), 39B22. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An additive function f: ℝ → ℝ is a solution of Cauchy's functional equation f(x + y) = f(x) + f(y) for all real x and y.

**Problem.** Every additive real function that is continuous at even a single point (or bounded on any interval) has the linear form f(x) = cx with c = f(1).

**How the definition helps.** Induction gives f(nx) = nf(x) for integers and hence f(q) = qf(1) for all rationals q; because ℚ is dense in ℝ, continuity forces f(x) = f(1)x everywhere (our own). The continuity hypothesis excludes Hamel-basis counterexamples built with the axiom of choice.

**Wikipedia:** [Cauchy's functional equation](https://en.wikipedia.org/wiki/Cauchy%27s_functional_equation). It says: “Cauchy's functional equation is the functional equation: f(x+y)=f(x)+f(y). A function f that solves this equation is called an additive function.”

**Sources:**

- Marek Kuczma, An Introduction to the Theory of Functional Equations and Inequalities (2009)

### Gradient fields make line integrals path-independent

**Remember:** Defining a conservative field as F = ∇f turns ∫<sub>C</sub> F · dr into ∫ (f ∘ r)' dt = f(b) − f(a) for every path.

*True by definition.* Rank \#11786. MSC 97I60 (Functions of several variables (educational aspects)), 26B15. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A vector field F on a domain is conservative if it is the gradient F = ∇f of some differentiable scalar potential function f.

**Problem.** The line integral of a conservative vector field F = ∇f along any piecewise smooth curve from P to Q equals f(Q) − f(P), independent of the path, and vanishes on every closed loop.

**How the definition helps.** Along any curve r(t) from P to Q, the chain rule makes F(r(t)) · r'(t) = ∇f(r(t)) · r'(t) = d/dt f(r(t)) (our own). Integrating from start to end collapses immediately to f(Q) − f(P) by the one-variable Fundamental Theorem of Calculus, and equals 0 when P = Q (our own).

**Wikipedia:** [Conservative vector field](https://en.wikipedia.org/wiki/Conservative_vector_field). It says: “In vector calculus, a conservative vector field is a vector field that is the gradient of some function. A conservative vector field has the property that its line integral is path independent”

**Sources:**

- Jerrold E. Marsden and Anthony Tromba, Vector Calculus (2012)

### Monotonicity traps every discontinuity as a countable jump

**Remember:** Order preservation forces left and right limits everywhere and puts a distinct rational inside every jump.

*True by definition.* Rank \#11804. MSC 97I20 (Mappings and functions (educational aspects)), 26A48. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A real function f is monotonic (increasing or decreasing) on an interval if x ≤ y always implies f(x) ≤ f(y) (or always implies f(x) ≥ f(y)).

**Problem.** Every monotonic function on an interval has one-sided limits at every point and at most countably many discontinuities (Froda's theorem).

**How the definition helps.** Completeness of ℝ gives sup<sub>t &lt; x</sub> f(t) ≤ inf<sub>t &gt; x</sub> f(t) at every interior point x, so the only possible discontinuities are open jump intervals (f(x⁻), f(x⁺)) (our own). Because distinct jumps are disjoint open intervals, picking one rational number in each injects them into ℚ (our own).

**Wikipedia:** [Monotonic function](https://en.wikipedia.org/wiki/Monotonic_function). It says: “a monotonic function (or monotone function) is a function between ordered sets that preserves or reverses the given order.”

**Sources:**

- Walter Rudin, Principles of Mathematical Analysis (1976)

### Darboux bounds absorb bad endpoints

**Remember:** Defining integrability by ∑ width × oscillation &lt; ε lets tiny end subintervals absorb bad endpoints.

*True by definition.* Rank \#12906. MSC 97I50 (Integral calculus (educational aspects)), 26A42. arXiv math.HO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The oscillation of a bounded function on an interval is its supremum minus its infimum there. For a finite partition of a closed interval, add up width times oscillation over the subintervals. The function is Darboux integrable if, for every ε &gt; 0, some partition makes this sum less than ε.

**Problem.** A real function bounded on a closed interval and continuous at every interior point is Darboux integrable.

**How the definition helps.** Choose M &gt; 0 with \|f\| ≤ M, so every oscillation is at most 2M and a short subinterval adds little to the sum. Make the two end subintervals so short that their total width is below ε/(4M), so they add less than ε/2 (our own proof). On the closed middle interval f is uniformly continuous, so a fine partition adds less than ε/2 as well.

**Paper or page:** [Bounded Function Continuous on Open Interval is Darboux Integrable](https://proofwiki.org/wiki/Bounded_Function_Continuous_on_Open_Interval_is_Darboux_Integrable). It says: “Let f be continuous on (a, b). Let f be bounded on \[a, b\]. Then f is Darboux integrable on \[a, b\].”

**Sources:** none listed.

### Generating functions turn combinatorial recurrences into algebra

**Remember:** Packing a sequence (a<sub>n</sub>) into ∑ a<sub>n</sub> x<sup>n</sup> converts shifts, convolutions, and recurrences into rational-function algebra.

*True by definition.* Rank \#3368. MSC 97K10 (Comprehensive works on combinatorics, graph theory, and probability (educational aspects)), 97K20, 05A15. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The ordinary generating function of a sequence (a<sub>n</sub>) is the formal power series A(x) = ∑<sub>n ≥ 0</sub> a<sub>n</sub> x<sup>n</sup> whose coefficients record the sequence terms.

**Problem.** Linear recurrences and disjoint-union or product decompositions of combinatorial objects yield closed algebraic equations for A(x) whose partial-fraction expansion gives exact formulas for a<sub>n</sub>.

**How the definition helps.** Multiplying two series automatically performs convolution ∑ a<sub>k</sub> b<sub>n−k</sub>, and multiplying by x shifts indices, converting Fibonacci or Catalan recurrences into polynomial equations solvable in one line (our own). The combinatorial bookkeeping moves to extracting coefficients \[x<sup>n</sup>\]A(x).

**Wikipedia:** [Generating function](https://en.wikipedia.org/wiki/Generating_function). It says: “a generating function is a representation of an infinite sequence of numbers as the coefficients of a formal power series.”

**Sources:**

- Herbert S. Wilf, generatingfunctionology (2006)

### The Markov property turns multi-step random walks into matrix powers

**Remember:** Dropping past history beyond the current state turns n-step transition probabilities into the n-th power P<sup>n</sup> of one matrix.

*True by definition.* Rank \#4538. MSC 97K60 (Distributions and stochastic processes (educational aspects)), 60J10. arXiv math.HO, math.PR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A discrete-time Markov chain is a sequence of random states (X<sub>n</sub>) where P(X<sub>n+1</sub> = j \| X<sub>n</sub> = i, X<sub>n−1</sub>, …, X<sub>0</sub>) = P(X<sub>n+1</sub> = j \| X<sub>n</sub> = i) = P<sub>ij</sub> depends only on the current state.

**Problem.** The n-step transition probabilities satisfy the Chapman–Kolmogorov matrix law P<sup>(n)</sup> = P<sup>n</sup>, and stationary distributions are left eigenvectors πP = π.

**How the definition helps.** Conditioning on the intermediate state X<sub>m</sub> and discarding earlier history turns the law of total probability directly into matrix multiplication (P<sup>m+k</sup>)<sub>ij</sub> = ∑<sub>r</sub> (P<sup>m</sup>)<sub>ir</sub> (P<sup>k</sup>)<sub>rj</sub> (our own). Long-run convergence then reduces to linear algebra and Perron–Frobenius eigenvalues.

**Wikipedia:** [Markov chain](https://en.wikipedia.org/wiki/Markov_chain). It says: “a Markov chain or Markov process is a stochastic process describing a sequence of possible events in which the probability of each event depends only on the state attained in the previous event.”

**Sources:**

- James R. Norris, Markov Chains (1997)

### Positive probability proves combinatorial existence without construction

**Remember:** Putting a probability distribution on structures proves a good object exists whenever P(good) &gt; 0 or E\[bad\] &lt; 1.

*Makes the theorem clean to state or prove.* Rank \#5206. MSC 97K10 (Comprehensive works on combinatorics, graph theory, and probability (educational aspects)), 97K50, 05D40. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The probabilistic method places a probability space on a class of combinatorial objects and proves an object with property P exists by showing P(object has P) &gt; 0.

**Problem.** Graphs without large cliques or independent sets exist for Ramsey lower bounds R(k, k) &gt; 2<sup>k/2</sup> even when no explicit construction is known.

**How the definition helps.** If a random 2-coloring of edges has expected number of monochromatic k-cliques strictly less than 1, some coloring must have zero monochromatic k-cliques, because the minimum cannot exceed the average (our own). Existence becomes a short expectation calculation instead of an explicit blueprint.

**Wikipedia:** [Probabilistic method](https://en.wikipedia.org/wiki/Probabilistic_method). It says: “It works by showing that if one randomly chooses objects from a specified class, the probability that the result is of the prescribed kind is strictly greater than zero.”

**Sources:**

- Noga Alon and Joel H. Spencer, The Probabilistic Method (2016)

### Least squares turns linear regression into orthogonal projection

**Remember:** Minimizing ‖y − Xβ‖<sup>2</sup> forces the residual orthogonal to col(X), yielding the normal equations X<sup>T</sup> X β = X<sup>T</sup> y at once.

*True by definition.* Rank \#5765. MSC 97K80 (Applied statistics (educational aspects)), 62J05. arXiv math.HO, stat.ME. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Ordinary least squares chooses the coefficient vector β that minimizes the sum of squared residuals ‖y − Xβ‖<sup>2</sup> between observed outputs y and linear predictions Xβ.

**Problem.** The least-squares fit Xβ̂ is the unique orthogonal projection of y onto the column space of X, solving X<sup>T</sup> X β̂ = X<sup>T</sup> y and achieving minimum variance among linear unbiased estimators (Gauss–Markov).

**How the definition helps.** Writing ‖y − Xβ‖<sup>2</sup> = ‖y − Xβ̂‖<sup>2</sup> + ‖X(β̂ − β)‖<sup>2</sup> whenever X<sup>T</sup>(y − Xβ̂) = 0 proves global optimality by Pythagoras with zero calculus (our own). Choosing squared Euclidean loss turns a data-fitting problem into Hilbert-space geometry.

**Wikipedia:** [Ordinary least squares](https://en.wikipedia.org/wiki/Ordinary_least_squares). It says: “ordinary least squares (OLS) is a type of linear least squares method for choosing the unknown parameters in a linear regression model by the principle of least squares: minimizing the sum of the squares of the differences between the observed dependent variable”

**Sources:**

- David A. Freedman, Statistical Models: Theory and Practice (2009)

### Nonnegative tail indicators prove Markov and Chebyshev bounds in one line

**Remember:** Bounding a nonnegative X from below by a · 1<sub>X ≥ a</sub> yields P(X ≥ a) ≤ E\[X\]/a and immediately proves Chebyshev's bound.

*True by definition.* Rank \#6526. MSC 97K50 (Probability theory (educational aspects)), 60E15. arXiv math.HO, math.PR. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Markov's inequality bounds the upper tail of any nonnegative random variable X by P(X ≥ a) ≤ E\[X\]/a for every a &gt; 0, derived from the pointwise indicator bound a · 1<sub>X ≥ a</sub> ≤ X.

**Problem.** Any random variable with finite variance satisfies Chebyshev's inequality P(\|X − μ\| ≥ kσ) ≤ 1/k<sup>2</sup>, which immediately proves the Weak Law of Large Numbers.

**How the definition helps.** Taking expectations of a · 1<sub>X ≥ a</sub> ≤ X gives a P(X ≥ a) ≤ E\[X\] in one line; applying it to (X − μ)<sup>2</sup> yields Chebyshev's inequality, and applying it to e<sup>tX</sup> yields Chernoff bounds (our own). One elementary domination inequality unlocks all moment tail bounds.

**Wikipedia:** [Markov's inequality](https://en.wikipedia.org/wiki/Markov%27s_inequality). It says: “Markov's inequality gives an upper bound on the probability that a non-negative random variable is greater than or equal to some positive constant.”

**Sources:**

- Joseph K. Blitzstein and Jessica Hwang, Introduction to Probability (2019)

### Squared deviation makes variance additive for sums

**Remember:** Defining Var(X) = E\[(X − μ)²\] makes cross-terms vanish for uncorrelated variables, so Var(X+Y) = Var(X)+Var(Y).

*True by definition.* Rank \#9716. MSC 97K70 (Foundations and methodology of statistics (educational aspects)), 97K50, 60E05. arXiv math.HO, math.PR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The variance of a random variable X with mean μ = E\[X\] is the expected squared deviation Var(X) = E\[(X − μ)²\].

**Problem.** For pairwise uncorrelated random variables X<sub>1</sub>, …, X<sub>n</sub>, Var(X<sub>1</sub> + ⋯ + X<sub>n</sub>) = Var(X<sub>1</sub>) + ⋯ + Var(X<sub>n</sub>), and the sample mean's variance shrinks as σ²/n.

**How the definition helps.** Expanding ((X − μ<sub>X</sub>) + (Y − μ<sub>Y</sub>))² gives (X − μ<sub>X</sub>)² + (Y − μ<sub>Y</sub>)² + 2(X − μ<sub>X</sub>)(Y − μ<sub>Y</sub>) (our own). Taking expectations kills the cross-term whenever Cov(X, Y) = 0, giving additivity immediately—unlike mean absolute deviation, which cannot expand quadratically (our own).

**Wikipedia:** [Variance](https://en.wikipedia.org/wiki/Variance). It says: “It is defined as the expected value of the squared deviation from the mean of a random variable.”

**Sources:**

- Joseph K. Blitzstein and Jessica Hwang, Introduction to Probability (2019)

### Memorylessness uniquely pins down geometric and exponential laws

**Remember:** Requiring P(T &gt; s + t \| T &gt; s) = P(T &gt; t) makes survival multiplicative, forcing geometric or exponential waiting times.

*True by definition.* Rank \#10457. MSC 97K60 (Distributions and stochastic processes (educational aspects)), 60E05. arXiv math.HO, math.PR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A nonnegative waiting time T is memoryless if P(T &gt; s + t \| T &gt; s) = P(T &gt; t) for all s, t ≥ 0, meaning elapsed waiting time carries no information about remaining waiting time.

**Problem.** The geometric distributions (discrete) and exponential distributions (continuous) are the unique memoryless waiting-time distributions.

**How the definition helps.** Rewriting the condition for S(t) = P(T &gt; t) gives the multiplicative functional equation S(s + t) = S(s)S(t), whose monotone solutions are necessarily powers p<sup>n</sup> on ℕ and exponentials e<sup>−λt</sup> on \[0, ∞) (our own). Waiting-time paradoxes collapse into one symmetry equation.

**Wikipedia:** [Memorylessness](https://en.wikipedia.org/wiki/Memorylessness). It says: “memorylessness is a property of probability distributions. It describes situations where previous failures or elapsed time does not affect future trials or further wait time. Only the geometric and exponential distributions are memoryless.”

**Sources:**

- Sheldon Ross, Introduction to Probability Models (2019)

### The Lagrangian L = T − V frees mechanics from constraint forces

**Remember:** Defining L = T − V in generalized coordinates drops constraint forces and turns every symmetry into a conserved quantity.

*True by definition.* Rank \#2729. MSC 97M50 (Physics, astronomy, technology, engineering (aspects of mathematics education)), 70H03. arXiv math.HO, physics.class-ph. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Lagrangian L(q, q̇, t) = T − V is kinetic minus potential energy expressed in generalized coordinates q; physical trajectories make the action S = ∫ L dt stationary via the Euler–Lagrange equations.

**Problem.** Equations of motion hold identically in every coordinate system without solving for reaction forces, and every cyclic coordinate (∂L/∂q<sub>i</sub> = 0) immediately gives a conserved momentum ∂L/∂q̇<sub>i</sub> (Noether's theorem).

**How the definition helps.** Because d/dt(∂L/∂q̇<sub>i</sub>) = ∂L/∂q<sub>i</sub> is coordinate-invariant, ignoring any absent variable q<sub>i</sub> gives d/dt(∂L/∂q̇<sub>i</sub>) = 0 in one line (our own). Replacing vector forces with a single scalar energy difference makes complex constrained dynamics routine.

**Wikipedia:** [Lagrangian mechanics](https://en.wikipedia.org/wiki/Lagrangian_mechanics). It says: “Lagrangian mechanics is an energy-based formulation of classical mechanics, alternative to typically Newtonian mechanics, founded on the d'Alembert principle of virtual work.”

**Sources:**

- Herbert Goldstein, Charles Poole, and John Safko, Classical Mechanics (2002)

### Dual linear programs certify optimality via shadow-price bounds

**Remember:** Assigning nonnegative multipliers y to Ax ≤ b gives c<sup>T</sup> x ≤ y<sup>T</sup> Ax ≤ y<sup>T</sup> b in one line, certifying optimality when equal.

*True by definition.* Rank \#4020. MSC 97M40 (Operations research, economics (aspects of mathematics education)), 90C05. arXiv math.HO, math.OC. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The dual of the linear program max c<sup>T</sup> x subject to Ax ≤ b, x ≥ 0 is min b<sup>T</sup> y subject to A<sup>T</sup> y ≥ c, y ≥ 0, pairing each primal constraint with a dual variable (shadow price).

**Problem.** Every dual feasible solution bounds every primal feasible objective (weak duality), and matching primal and dual values certify global optimality; whenever an optimum exists, the two optima are equal (strong duality).

**How the definition helps.** Nonnegativity makes c<sup>T</sup> x ≤ (A<sup>T</sup> y)<sup>T</sup> x = y<sup>T</sup> A x ≤ y<sup>T</sup> b a one-line chain of inequalities, so exhibiting any pair (x, y) with c<sup>T</sup> x = b<sup>T</sup> y proves both are globally optimal without checking any other point (our own). Strong duality then moves the hard work to hyperplane separation.

**Wikipedia:** [Dual linear program](https://en.wikipedia.org/wiki/Dual_linear_program). It says: “The weak duality theorem states that the objective value of the dual LP at any feasible solution is always a bound on the objective of the primal LP at any feasible solution”

**Sources:**

- Robert J. Vanderbei, Linear Programming: Foundations and Extensions (2020)

### Transfer functions turn differential-equation systems into algebra

**Remember:** Defining H(s) = Y(s)/U(s) via the Laplace transform turns convolution into multiplication and locates stability at its poles.

*True by definition.* Rank \#8370. MSC 97M50 (Physics, astronomy, technology, engineering (aspects of mathematics education)), 93C05, 44A10. arXiv math.HO, eess.SY. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The transfer function H(s) = Y(s)/U(s) of a linear time-invariant system is the ratio of the Laplace transforms of output and input under zero initial conditions.

**Problem.** Cascading systems multiplies their transfer functions, feedback loops close into H/(1 + GH), and a rational causal system is BIBO stable iff all poles of H(s) have strictly negative real part.

**How the definition helps.** Because the Laplace transform turns d/dt into multiplication by s and time-domain convolution into pointwise products, linear ODEs become rational functions whose denominator roots directly govern exponential decay e<sup>p<sub>k</sub> t</sup> (our own). Control and circuit design become rational algebra.

**Wikipedia:** [Transfer function](https://en.wikipedia.org/wiki/Transfer_function). It says: “a transfer function (also known as system function or network function) of a system, sub-system, or component is a mathematical function that models the system's output for each possible input.”

**Sources:**

- Alan V. Oppenheim and Alan S. Willsky, Signals and Systems (1996)

### State-space vectors reduce higher-order models to first-order systems

**Remember:** Stacking position and derivatives into one state vector x turns any n-th-order linear ODE into x' = Ax + Bu.

*True by definition.* Rank \#9126. MSC 97M10 (Modeling and interdisciplinarity (aspects of mathematics education)), 93B05, 34A30. arXiv math.HO, math.OC. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A state-space representation encodes a dynamical system using a vector x(t) of internal state variables governed by a first-order vector differential (or difference) equation x' = f(x, u).

**Problem.** Every n-th-order linear differential equation with inputs becomes a single matrix equation x' = Ax + Bu whose solution is given uniformly by the matrix exponential e<sup>At</sup>.

**How the definition helps.** Introducing auxiliary states x<sub>2</sub> = x<sub>1</sub>', …, x<sub>n</sub> = x<sub>n−1</sub>' removes all higher derivatives at once, so existence, uniqueness, stability (eigenvalues of A), and numerical solvers apply in one unified format (our own). The modeling burden shifts from ad hoc ODE tricks to linear algebra.

**Wikipedia:** [State-space representation](https://en.wikipedia.org/wiki/State-space_representation). It says: “a state-space representation is a mathematical model of a physical system that uses state variables to track how inputs shape system behavior over time through first-order differential equations or difference equations.”

**Sources:**

- Karl J. Åström and Richard M. Murray, Feedback Systems (2008)

### Long-run averages lock queue length to arrival rate times wait time

**Remember:** Integrating customer presence by time versus by customer proves L = λW for any stationary queue regardless of distributions.

*True by definition.* Rank \#9162. MSC 97M40 (Operations research, economics (aspects of mathematics education)), 60K25. arXiv math.HO, math.PR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** In a stationary queueing system, Little's law relates long-run average occupancy L, effective arrival rate λ, and average sojourn time W by the distribution-free identity L = λW.

**Problem.** Any stable queueing system—regardless of arrival distribution, service distribution, or queue discipline—obeys L = λW.

**How the definition helps.** The total customer-time spent in the system during \[0, T\] equals both ∫<sub>0</sub><sup>T</sup> L(t) dt (slicing vertically by time) and ∑<sub>i=1</sub><sup>N(T)</sup> W<sub>i</sub> (slicing horizontally by customer), up to boundary terms; dividing by T gives L = (N(T)/T) · W̄ → λW (our own). Double counting eliminates all stochastic details.

**Wikipedia:** [Little's law](https://en.wikipedia.org/wiki/Little%27s_law). It says: “Little's law (also result, theorem, lemma, or formula) is a theorem by John Little which states that the long-term average number of customers (L) in a stationary system is equal to the long-term average effective arrival rate (λ) multiplied by the average time that a customer spends in the system (W).”

**Sources:**

- Sheldon Ross, Introduction to Probability Models (2019)

### Pareto efficiency frames welfare theorems without comparing utilities

**Remember:** Calling an allocation efficient when no one can gain without harming another avoids interpersonal utility sums.

*True by definition.* Rank \#9750. MSC 97M40 (Operations research, economics (aspects of mathematics education)), 91B50. arXiv math.HO, econ.TH. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An allocation is Pareto efficient (optimal) if no feasible reallocation makes at least one agent strictly better off without making at least one other agent strictly worse off.

**Problem.** Under local nonsatiation and complete markets, every Walrasian competitive equilibrium is Pareto efficient (First Fundamental Theorem of Welfare Economics).

**How the definition helps.** Because any strictly preferred bundle must cost strictly more than an agent's budget at equilibrium prices, summing across all agents shows a Pareto-improving allocation would exceed total economy income, a contradiction in two lines (our own). Ordinal preferences suffice with no cardinal utility comparison.

**Wikipedia:** [Pareto efficiency](https://en.wikipedia.org/wiki/Pareto_efficiency). It says: “A situation is called Pareto efficient or Pareto optimal if all possible Pareto improvements have already been made; in other words, there are no longer any ways left to make one person better off without making some other person worse off.”

**Sources:**

- Andreu Mas-Colell, Michael D. Whinston, and Jerry R. Green, Microeconomic Theory (1995)

### Wallpaper symmetry groups classify all repeating plane art into 17 types

**Remember:** Classifying tilings by discrete planar isometry groups forces only 2-, 3-, 4-, and 6-fold rotations and exactly 17 groups.

*True by definition.* Rank \#10490. MSC 97M80 (Arts, music, language, architecture (aspects of mathematics education)), 20H15. arXiv math.HO, math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A wallpaper group is a discrete group of Euclidean isometries of the plane whose translation subgroup spans two linearly independent directions.

**Problem.** Every periodic two-dimensional decorative pattern belongs to one of exactly 17 wallpaper groups, and no periodic tiling can have 5-fold rotational symmetry (crystallographic restriction).

**How the definition helps.** Because any rotation must preserve the discrete translation lattice, its matrix in a lattice basis has integer trace 2 cos θ ∈ {−2, −1, 0, 1, 2}, restricting rotation orders to 1, 2, 3, 4, and 6 in two lines (our own). Enumerating the compatible reflection and glide extensions yields exactly 17 groups.

**Wikipedia:** [Wallpaper group](https://en.wikipedia.org/wiki/Wallpaper_group). It says: “A wallpaper group (or plane symmetry group or plane crystallographic group) is a mathematical classification of a two-dimensional repetitive pattern, based on the symmetries in the pattern.”

**Sources:**

- John H. Conway, Heidi Burgiel, and Chaim Goodman-Strauss, The Symmetries of Things (2008)

### Quasi-steady enzyme complexes yield Michaelis–Menten saturation kinetics

**Remember:** Setting d\[ES\]/dt = 0 and using enzyme conservation \[E\] + \[ES\] = E<sub>0</sub> reduces nonlinear kinetics to v = V<sub>max</sub> S/(K<sub>m</sub> + S).

*True by definition.* Rank \#11440. MSC 97M60 (Biology, chemistry, medicine (aspects of mathematics education)), 92C45. arXiv math.HO, q-bio.MN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Michaelis–Menten model describes enzyme-catalyzed conversion E + S ⇌ ES → E + P under the quasi-steady-state assumption that the intermediate complex concentration \[ES\] adjusts rapidly so d\[ES\]/dt ≈ 0.

**Problem.** The reaction velocity follows the hyperbolic saturation law v = V<sub>max</sub> \[S\] / (K<sub>m</sub> + \[S\]), linear at low substrate and saturating at V<sub>max</sub> with half-maximum at \[S\] = K<sub>m</sub>.

**How the definition helps.** Setting d\[ES\]/dt = k<sub>1</sub>\[E\]\[S\] − (k<sub>−1</sub> + k<sub>2</sub>)\[ES\] = 0 and substituting \[E\] = E<sub>0</sub> − \[ES\] solves algebraically for \[ES\] = E<sub>0</sub>\[S\]/(K<sub>m</sub> + \[S\]) in two lines (our own). Time-scale separation eliminates a stiff ODE variable in favor of one algebraic conservation identity.

**Wikipedia:** [Michaelis–Menten kinetics](https://en.wikipedia.org/wiki/Michaelis%E2%80%93Menten_kinetics). It says: “Michaelis–Menten kinetics, named after Leonor Michaelis and Maud Menten, is the simplest case of enzyme kinetics, applied to enzyme-catalysed reactions involving the transformation of one substrate into one product.”

**Sources:**

- Leah Edelstein-Keshet, Mathematical Models in Biology (2005)

### Bond duration equates cash-flow center of mass with yield sensitivity

**Remember:** Defining Macaulay duration as the PV-weighted mean time turns −(dP/dy)/P directly into first-order interest-rate risk.

*True by definition.* Rank \#12434. MSC 97M30 (Financial and insurance mathematics (aspects of mathematics education)), 91G30. arXiv math.HO, q-fin.PR. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Macaulay duration of a fixed-income stream is the present-value-weighted average time to cash flows, ∑ t<sub>k</sub> PV(C<sub>k</sub>) / P; modified duration equals −(1/P)(dP/dy).

**Problem.** For continuous compounding P(y) = ∑ C<sub>k</sub> e<sup>−y t<sub>k</sub></sup>, the relative price sensitivity −P'(y)/P(y) equals the Macaulay duration exactly, enabling first-order immunization against parallel yield shifts.

**How the definition helps.** Differentiating ∑ C<sub>k</sub> e<sup>−y t<sub>k</sub></sup> with respect to y brings down −t<sub>k</sub> in front of each discounted cash flow, immediately equating the logarithmic price derivative to the weighted average time (our own). Matching asset and liability durations zeroes out linear interest-rate risk.

**Wikipedia:** [Duration (finance)](https://en.wikipedia.org/wiki/Duration_%28finance%29). It says: “the duration of a financial asset that consists of fixed cash flows, such as a bond, is the weighted average of the times until those fixed cash flows are received. When the price of an asset is considered as a function of yield, duration also measures the price sensitivity to yield”

**Sources:**

- David G. Luenberger, Investment Science (2013)

### Singular value decomposition makes best low-rank approximation immediate

**Remember:** Diagonalizing any m × n matrix as UΣV<sup>T</sup> reveals rank, norm, pseudoinverse, and optimal rank-k truncation at a glance.

*True by definition.* Rank \#2416. MSC 97N30 (Numerical algebra (educational aspects)), 15A18, 65F55. arXiv math.HO, math.NA. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The singular value decomposition factors any m × n matrix A as A = UΣV<sup>T</sup> with orthogonal U, V and nonnegative diagonal singular values σ<sub>1</sub> ≥ σ<sub>2</sub> ≥ ⋯ ≥ 0 in Σ.

**Problem.** Truncating A = ∑ σ<sub>i</sub> u<sub>i</sub> v<sub>i</sub><sup>T</sup> after k terms gives the closest rank-k matrix to A in both spectral and Frobenius norms, with error σ<sub>k+1</sub> (Eckart–Young–Mirsky theorem).

**How the definition helps.** Orthogonal invariance of both norms reduces A to the diagonal matrix Σ, where any rank-k matrix B has a nullspace intersecting span{v<sub>1</sub>, …, v<sub>k+1</sub>} in a unit vector w giving ‖A − B‖<sub>2</sub> ≥ ‖Aw‖<sub>2</sub> ≥ σ<sub>k+1</sub> (our own). Choosing separate orthonormal bases for domain and codomain diagonalizes every matrix.

**Wikipedia:** [Singular value decomposition](https://en.wikipedia.org/wiki/Singular_value_decomposition). It says: “the singular value decomposition (SVD) is a factorization of a real or complex matrix into a rotation, followed by a scaling, followed by another rotation.”

**Sources:**

- Gene H. Golub and Charles F. Van Loan, Matrix Computations (2013)

### Convexity turns every local minimum into a global optimum

**Remember:** Minimizing a convex function over a convex set forces chord values downward, making every local minimum globally optimal.

*True by definition.* Rank \#3414. MSC 97N60 (Mathematical programming (educational aspects)), 90C25. arXiv math.HO, math.OC. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A convex optimization problem minimizes a convex objective f(x) (satisfying f(tx + (1 − t)y) ≤ t f(x) + (1 − t)f(y)) over a convex feasible set C (closed under line segments).

**Problem.** Every local minimum of a convex optimization problem is automatically a global minimum, and the set of all optimal solutions is itself convex.

**How the definition helps.** If some feasible y had f(y) &lt; f(x\*), then every point (1 − t)x\* + ty on the connecting segment would remain in C by set convexity and satisfy f((1 − t)x\* + ty) &lt; f(x\*) arbitrarily close to x\*, contradicting local minimality in two lines (our own). Global search collapses to local descent.

**Wikipedia:** [Convex optimization](https://en.wikipedia.org/wiki/Convex_optimization). It says: “Convex optimization is a subfield of mathematical optimization that studies the problem of minimizing convex functions over convex sets”

**Sources:**

- Stephen Boyd and Lieven Vandenberghe, Convex Optimization (2004)

### QR factorization solves least squares without squaring condition numbers

**Remember:** Factoring A = QR with orthonormal Q preserves Euclidean norms so min ‖Ax − b‖ becomes triangular Rx = Q<sup>T</sup> b directly.

*True by definition.* Rank \#4575. MSC 97N30 (Numerical algebra (educational aspects)), 65F20. arXiv math.HO, math.NA. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A QR decomposition factors an m × n matrix A as A = QR where Q has orthonormal columns (Q<sup>T</sup> Q = I) and R is upper triangular.

**Problem.** Using A = QR solves the linear least-squares problem min ‖Ax − b‖<sub>2</sub> by back-substitution on Rx = Q<sup>T</sup> b with condition number κ(A) instead of κ(A)<sup>2</sup> from the normal equations A<sup>T</sup> A.

**How the definition helps.** Because orthogonal matrices preserve Euclidean length, ‖Ax − b‖<sub>2</sub><sup>2</sup> = ‖Q<sup>T</sup>(Ax − b)‖<sub>2</sub><sup>2</sup> splits into ‖Rx − Q<sub>1</sub><sup>T</sup> b‖<sub>2</sub><sup>2</sup> + ‖Q<sub>2</sub><sup>T</sup> b‖<sub>2</sub><sup>2</sup>, minimized cleanly when Rx = Q<sub>1</sub><sup>T</sup> b without ever forming A<sup>T</sup> A (our own). Householder reflections keep the entire factorization backward stable.

**Wikipedia:** [QR decomposition](https://en.wikipedia.org/wiki/QR_decomposition). It says: “a QR decomposition, also known as a QR factorization or QU factorization, is a decomposition of a matrix A into a product A = QR of an orthonormal matrix Q and an upper triangular matrix R.”

**Sources:**

- Lloyd N. Trefethen and David Bau III, Numerical Linear Algebra (1997)

### Gershgorin disks trap every eigenvalue directly from matrix entries

**Remember:** Drawing disks centered at a<sub>ii</sub> with radius ∑<sub>j≠i</sub> \|a<sub>ij</sub>\| traps every eigenvalue in their union in three lines.

*True by definition.* Rank \#7501. MSC 97N30 (Numerical algebra (educational aspects)), 15A18, 65F15. arXiv math.HO, math.NA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The i-th Gershgorin disk of an n × n matrix A is the closed complex disk D<sub>i</sub> = {z ∈ ℂ : \|z − a<sub>ii</sub>\| ≤ ∑<sub>j ≠ i</sub> \|a<sub>ij</sub>\|} centered at the diagonal entry with radius equal to the off-diagonal row sum.

**Problem.** Every eigenvalue of A lies in the union ⋃ D<sub>i</sub> of its Gershgorin disks, and any connected component of k disks contains exactly k eigenvalues.

**How the definition helps.** For Av = λv, pick the coordinate k with largest \|v<sub>k</sub>\| &gt; 0; dividing (λ − a<sub>kk</sub>)v<sub>k</sub> = ∑<sub>j≠k</sub> a<sub>kj</sub> v<sub>j</sub> by v<sub>k</sub> and taking moduli immediately puts λ inside D<sub>k</sub> (our own). Eigenvalue localization avoids computing the characteristic polynomial entirely.

**Wikipedia:** [Gershgorin circle theorem](https://en.wikipedia.org/wiki/Gershgorin_circle_theorem). It says: “the Gershgorin circle theorem (also called Gershgorin Disk Theorem) may be used to bound the spectrum of a square matrix.”

**Sources:**

- Roger A. Horn and Charles R. Johnson, Matrix Analysis (2012)

### Strict diagonal dominance forces invertibility and iterative convergence

**Remember:** Requiring \|a<sub>ii</sub>\| &gt; ∑<sub>j≠i</sub> \|a<sub>ij</sub>\| makes any nonzero vector's largest coordinate survive Ax, proving det A ≠ 0.

*Rules out counterexamples.* Rank \#9785. MSC 97N30 (Numerical algebra (educational aspects)), 65F10. arXiv math.HO, math.NA. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A square matrix A is strictly diagonally dominant if \|a<sub>ii</sub>\| &gt; ∑<sub>j ≠ i</sub> \|a<sub>ij</sub>\| in every row i.

**Problem.** Every strictly diagonally dominant matrix is nonsingular (Levy–Desplanques theorem), needs no pivoting for LU factorization, and guarantees convergence of Jacobi and Gauss–Seidel iterations.

**How the definition helps.** If Ax = 0 with x ≠ 0, choose index k maximizing \|x<sub>k</sub>\|; then \|a<sub>kk</sub>\|\|x<sub>k</sub>\| = \|−∑<sub>j≠k</sub> a<sub>kj</sub> x<sub>j</sub>\| ≤ (∑<sub>j≠k</sub> \|a<sub>kj</sub>\|)\|x<sub>k</sub>\| &lt; \|a<sub>kk</sub>\|\|x<sub>k</sub>\|, an instant contradiction (our own). The exact same row bound gives ‖D<sup>-1</sup>(L + U)‖<sub>∞</sub> &lt; 1, making Jacobi iteration a contraction.

**Wikipedia:** [Diagonally dominant matrix](https://en.wikipedia.org/wiki/Diagonally_dominant_matrix). It says: “a square matrix is said to be diagonally dominant if, for every row of the matrix, the magnitude of the diagonal entry in a row is greater than or equal to the sum of the magnitudes of all the other (off-diagonal) entries in that row.”

**Sources:**

- Roger A. Horn and Charles R. Johnson, Matrix Analysis (2012)

### Contraction mappings force unique fixed points geometrically

**Remember:** Requiring d(f(x), f(y)) ≤ k d(x, y) with k &lt; 1 shrinks iterate steps geometrically, making them Cauchy.

*True by definition.* Rank \#10521. MSC 97N40 (Numerical analysis (educational aspects)), 47H10, 54H25. arXiv math.HO, math.NA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A self-map f on a metric space (M, d) is a contraction mapping if there exists 0 ≤ k &lt; 1 such that d(f(x), f(y)) ≤ k d(x, y) for all x, y ∈ M.

**Problem.** Every contraction mapping on a nonempty complete metric space has a unique fixed point, reached from any starting point by iteration x<sub>n+1</sub> = f(x<sub>n</sub>).

**How the definition helps.** Successive steps shrink as d(x<sub>n+1</sub>, x<sub>n</sub>) ≤ kⁿ d(x<sub>1</sub>, x<sub>0</sub>), so the triangle inequality bounds tail distances by a convergent geometric series, proving (x<sub>n</sub>) is Cauchy (our own). Completeness gives a limit x\*, continuity forces f(x\*) = x\*, and two fixed points would satisfy d(x, y) ≤ k d(x, y), forcing x = y (our own).

**Wikipedia:** [Contraction mapping](https://en.wikipedia.org/wiki/Contraction_mapping). It says: “a contraction mapping on a metric space (M, d) is a function f from M to itself, with the property that there is some real number 0≤k&lt;1 such that for all x and y in M, d(f(x),f(y))≤kd(x,y).”

**Sources:**

- Stefan Banach, Sur les opérations dans les ensembles abstraits et leur application aux équations intégrales (1922)

### Order of convergence predicts how fast iterations double accurate digits

**Remember:** Defining order p via \|e<sub>n+1</sub>\| ≤ C\|e<sub>n</sub>\|<sup>p</sup> explains why linear methods add digits steadily while quadratic ones double them.

*True by definition.* Rank \#11005. MSC 97N10 (Comprehensive works on education of numerical mathematics), 65B99. arXiv math.HO, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A sequence (x<sub>n</sub>) converging to x\* has order of convergence p ≥ 1 with rate μ &gt; 0 if lim \|x<sub>n+1</sub> − x\*\| / \|x<sub>n</sub> − x\*\|<sup>p</sup> = μ.

**Problem.** Linear convergence (p = 1, μ &lt; 1) adds roughly −log<sub>10</sub>(μ) correct digits per step, whereas quadratic convergence (p = 2) doubles the number of correct digits on every iteration.

**How the definition helps.** Taking −log<sub>10</sub> of \|e<sub>n+1</sub>\| ≈ μ\|e<sub>n</sub>\|<sup>p</sup> turns the error recurrence into d<sub>n+1</sub> ≈ p d<sub>n</sub> − log<sub>10</sub> μ for the digit count d<sub>n</sub>, making exponential digit doubling for p = 2 immediate (our own). One exponent p classifies bisection, secant, and Newton iterations uniformly.

**Wikipedia:** [Rate of convergence](https://en.wikipedia.org/wiki/Rate_of_convergence). It says: “the rate of convergence and order of convergence of a sequence that converges to a limit are any of several characterizations of how quickly that sequence approaches its limit.”

**Sources:**

- Richard L. Burden and J. Douglas Faires, Numerical Analysis (2015)

### Turing machines make uncomputability a one-page diagonal proof

**Remember:** Encoding any finite-state tape machine as a string lets a universal machine simulate it and diagonalize halting.

*Makes the theorem clean to state or prove.* Rank \#2451. MSC 97P10 (Comprehensive works on computer science (educational aspects)), 97P20, 03D10. arXiv math.HO, cs.LO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Turing machine consists of a finite control state table and a read/write head moving left or right along an unbounded tape of discrete symbols.

**Problem.** No Turing machine can decide for every encoded machine-input pair ⟨M, w⟩ whether M halts on w (undecidability of the Halting Problem).

**How the definition helps.** Because the finite transition table encodes into a finite string ⟨M⟩ that another machine can read as data, assuming a halting decider H lets a diagonal machine D(⟨M⟩) do the opposite of H(⟨M, ⟨M⟩⟩), contradicting D(⟨D⟩) in five lines (our own). Minimal syntax makes self-simulation transparent.

**Wikipedia:** [Turing machine](https://en.wikipedia.org/wiki/Turing_machine). It says: “A Turing machine is a mathematical model of computation describing an abstract machine that manipulates symbols on a strip of tape according to a table of rules. Despite the model's simplicity, it is capable of implementing any computer algorithm.”

**Sources:**

- Michael Sipser, Introduction to the Theory of Computation (2012)

### Shannon entropy pins down the exact limit of lossless data compression

**Remember:** Defining H(X) = −∑ p<sub>i</sub> log<sub>2</sub> p<sub>i</sub> matches Kraft's inequality to bound average prefix-code length in \[H(X), H(X) + 1).

*True by definition.* Rank \#3002. MSC 97P20 (Theoretical computer science (educational aspects)), 94A17. arXiv math.HO, cs.IT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Shannon entropy of a discrete random variable X with probabilities p<sub>i</sub> is H(X) = −∑<sub>i</sub> p<sub>i</sub> log<sub>2</sub> p<sub>i</sub>, the expected surprisal in bits.

**Problem.** Every uniquely decodable binary code for X has expected length L ≥ H(X), and Huffman or Shannon–Fano codes achieve H(X) ≤ L &lt; H(X) + 1 (Shannon's source coding theorem).

**How the definition helps.** Writing L − H(X) = ∑ p<sub>i</sub> log<sub>2</sub>(p<sub>i</sub> / 2<sup>−l<sub>i</sub></sup>) ≥ −log<sub>2</sub>(∑ 2<sup>−l<sub>i</sub></sup>) ≥ 0 by Gibbs' inequality and Kraft's inequality ∑ 2<sup>−l<sub>i</sub></sup> ≤ 1 proves the lower bound in two lines, while choosing l<sub>i</sub> = ⌈−log<sub>2</sub> p<sub>i</sub>⌉ hits H(X) + 1 directly (our own).

**Wikipedia:** [Entropy (information theory)](https://en.wikipedia.org/wiki/Entropy_%28information_theory%29). It says: “the entropy of a random variable quantifies the average level of uncertainty or information associated with the variable's potential states or possible outcomes.”

**Sources:**

- Thomas M. Cover and Joy A. Thomas, Elements of Information Theory (2006)

### Lambda abstraction turns all computation into pure substitution algebra

**Remember:** Building terms from just variables, λx.e, and application makes β-reduction confluent (Church–Rosser) and Turing-complete.

*True by definition.* Rank \#4611. MSC 97P40 (Programming languages (educational aspects)), 03B40, 68N18. arXiv math.HO, cs.PL. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The untyped lambda calculus builds every expression from variables, anonymous function abstraction λx.e, and function application (e<sub>1</sub> e<sub>2</sub>), evaluated solely by β-reduction (λx.e)a → e\[x := a\].

**Problem.** Evaluation order cannot change the final normal form when one exists (Church–Rosser theorem), and the fixed-point combinator Y = λf.(λx.f(xx))(λx.f(xx)) yields general recursion without built-in loops.

**How the definition helps.** Stripping syntax down to just three constructors eliminates side effects and state, so proving the diamond property for parallel β-reduction proves confluence cleanly, and self-application yields Yf = f(Yf) in two substitution steps (our own). Functional languages inherit their semantics directly.

**Wikipedia:** [Lambda calculus](https://en.wikipedia.org/wiki/Lambda_calculus). It says: “the lambda calculus (also written as λ-calculus) is a formal system for expressing computation based on function abstraction and application using variable binding and substitution.”

**Sources:**

- Benjamin C. Pierce, Types and Programming Languages (2002)

### Finite-state automata force long accepted strings to loop by pigeonhole

**Remember:** Restricting memory to p states forces any string of length ≥ p to revisit a state, proving the Pumping Lemma immediately.

*True by definition.* Rank \#6566. MSC 97P20 (Theoretical computer science (educational aspects)), 68Q45. arXiv math.HO, cs.FL. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A deterministic finite automaton (DFA) is a finite set of states Q with a unique transition δ(q, a) for each state and input symbol, accepting strings that end in an accepting state.

**Problem.** Every regular language obeys the Pumping Lemma (so languages like {0<sup>n</sup> 1<sup>n}</sup> are non-regular), and DFAs admit unique minimal realizations via Myhill–Nerode equivalence.

**How the definition helps.** Reading p characters visits p + 1 states, so the pigeonhole principle forces a repeated state whose intervening loop can be repeated any number of times while staying accepted (our own). Finite state count also makes complementation a one-line swap of accept and reject states.

**Wikipedia:** [Deterministic finite automaton](https://en.wikipedia.org/wiki/Deterministic_finite_automaton). It says: “a deterministic finite automaton (DFA) is a finite-state machine that accepts or rejects a given string of symbols, by running through a state sequence uniquely determined by the string.”

**Sources:**

- Michael Sipser, Introduction to the Theory of Computation (2012)

### Potential functions telescope amortized data-structure costs cleanly

**Remember:** Defining amortized cost ĉ<sub>i</sub> = c<sub>i</sub> + Φ(D<sub>i</sub>) − Φ(D<sub>i−1</sub>) with Φ ≥ 0 telescopes to bound total real cost by ∑ ĉ<sub>i</sub>.

*True by definition.* Rank \#6603. MSC 97P50 (Programming techniques (educational aspects)), 68W40, 00A35. arXiv math.HO, cs.DS. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Tarjan's potential method assigns each data-structure state D<sub>i</sub> a nonnegative potential Φ(D<sub>i</sub>) with Φ(D<sub>0</sub>) = 0 and defines the amortized cost of operation i as ĉ<sub>i</sub> = c<sub>i</sub> + Φ(D<sub>i</sub>) − Φ(D<sub>i−1</sub>).

**Problem.** Dynamic arrays, binary counters, and Fibonacci heaps achieve O(1) amortized cost per operation despite occasional O(n) resizing or cascading steps.

**How the definition helps.** Summing ĉ<sub>i</sub> telescopes the potentials to ∑ c<sub>i</sub> = ∑ ĉ<sub>i</sub> − Φ(D<sub>n</sub>) ≤ ∑ ĉ<sub>i</sub> whenever Φ(D<sub>n</sub>) ≥ 0, so a single local check per operation bounds every arbitrary sequence without tracking global worst-case schedules (our own). Stored potential pays for rare expensive bursts.

**Wikipedia:** [Potential method](https://en.wikipedia.org/wiki/Potential_method). It says: “the potential method is a method used to analyze the amortized time and space complexity of a data structure, a measure of its performance over sequences of operations that smooths out the cost of infrequent but expensive operations.”

**Sources:**

- Robert Endre Tarjan, Amortized Computational Complexity (1985)

### Bayesian-network DAGs factor joint distributions into local parent tables

**Remember:** Making each node conditionally independent of non-descendants given its DAG parents factors P(X) = ∏ P(X<sub>i</sub> \| Pa(X<sub>i</sub>)).

*True by definition.* Rank \#6638. MSC 97P80 (Artificial intelligence (educational aspects)), 68T37, 62H22. arXiv math.HO, cs.AI. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Bayesian network is a directed acyclic graph (DAG) whose nodes represent random variables satisfying the local Markov property: each variable is conditionally independent of its non-descendants given its parents.

**Problem.** The full joint probability distribution factors as P(X<sub>1</sub>, …, X<sub>n</sub>) = ∏<sub>i</sub> P(X<sub>i</sub> \| Pa(X<sub>i</sub>)), cutting exponential parameter count to local tables and enabling graphical d-separation checks for independence.

**How the definition helps.** Applying the chain rule of probability along a topological ordering of the DAG lets the local Markov property drop every ancestor except direct parents Pa(X<sub>i</sub>) from each factor in one line (our own). Probabilistic reasoning becomes graph structure.

**Wikipedia:** [Bayesian network](https://en.wikipedia.org/wiki/Bayesian_network). It says: “A Bayesian network (also known as a Bayes network, Bayes net, belief network, or decision network) is a probabilistic graphical model that represents a set of variables and their conditional dependencies via a directed acyclic graph (DAG).”

**Sources:**

- Daphne Koller and Nir Friedman, Probabilistic Graphical Models (2009)

### Context-free productions make hierarchical parsing compositional

**Remember:** Allowing A → α regardless of neighbors turns derivations into independent parse subtrees and unlocks O(n<sup>3</sup>) CYK parsing.

*True by definition.* Rank \#8407. MSC 97P20 (Theoretical computer science (educational aspects)), 68Q42. arXiv math.HO, cs.FL. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A context-free grammar (CFG) is a set of rewrite rules A → α replacing a single nonterminal symbol A by a string α of terminals and nonterminals regardless of surrounding symbols.

**Problem.** Every context-free language can be rewritten in Chomsky normal form and parsed in O(n<sup>3</sup>) time via dynamic programming over contiguous substrings (CYK algorithm).

**How the definition helps.** Because rewriting A never depends on adjacent context, sibling subtrees in a derivation tree are completely independent; checking whether a substring w\[i..j\] derives from A splits cleanly over midpoints k into A → BC with w\[i..k\] from B and w\[k+1..j\] from C (our own).

**Wikipedia:** [Context-free grammar](https://en.wikipedia.org/wiki/Context-free_grammar). It says: “a context-free grammar (CFG) is a formal grammar whose production rules can be applied to a nonterminal symbol regardless of its context.”

**Sources:**

- John E. Hopcroft, Rajeev Motwani, and Jeffrey D. Ullman, Introduction to Automata Theory, Languages, and Computation (2006)

### Lamport logical clocks order distributed events without synchronized time

**Remember:** Updating C(e) = max(local, received) + 1 on each step guarantees every causal link a → b satisfies C(a) &lt; C(b).

*True by definition.* Rank \#8444. MSC 97P30 (Systems, databases (educational aspects)), 68M14. arXiv math.HO, cs.DC. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Lamport timestamps assign each distributed event a scalar counter C(e) incremented on local steps and updated to max(C<sub>local</sub>, C<sub>msg</sub>) + 1 upon receiving a message carrying timestamp C<sub>msg</sub>.

**Problem.** Whenever event a causally precedes event b (a → b in the happened-before partial order), their Lamport timestamps strictly obey C(a) &lt; C(b) without any physical clock synchronization.

**How the definition helps.** Every base link of the happened-before relation (same-process next step or send-to-receive) increases C by at least 1 by construction, so transitivity along any causal chain makes C(a) &lt; C(b) immediate by induction (our own). Breaking ties by process ID extends causality to a total order for consensus.

**Wikipedia:** [Lamport timestamp](https://en.wikipedia.org/wiki/Lamport_timestamp). It says: “The Lamport timestamp algorithm is a simple logical clock algorithm used to determine the order of events in a distributed computer system.”

**Sources:**

- Leslie Lamport, Time, Clocks, and the Ordering of Events in a Distributed System (1978)

### Closed relational algebra turns database query optimization into rewrites

**Remember:** Defining selection, projection, and join as closed table operations lets optimizers push filters past joins safely.

*True by definition.* Rank \#9200. MSC 97P30 (Systems, databases (educational aspects)), 68P15. arXiv math.HO, cs.DB. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** Relational algebra models database tables as finite sets of tuples equipped with closed operators—selection σ, projection π, union, difference, rename, and join ⋈—mapping relations to relations.

**Problem.** Algebraic laws such as commutativity/associativity of joins and pushing selection σ<sub>p</sub>(R ⋈ S) = σ<sub>p</sub>(R) ⋈ S preserve exact query results while shrinking intermediate table sizes exponentially.

**How the definition helps.** Because every operator outputs a relation of the same mathematical type, queries compose as algebraic expressions whose equivalence follows from elementary set-theory identities rather than inspecting storage pointers (our own). Query planning becomes algebraic term rewriting.

**Wikipedia:** [Relational algebra](https://en.wikipedia.org/wiki/Relational_algebra). It says: “The main purpose of relational algebra is to define operators that transform one or more input relations to an output relation. Given that these operators accept relations as input and produce relations as output, they can be combined and used to express complex queries”

**Sources:**

- Hector Garcia-Molina, Jeffrey D. Ullman, and Jennifer Widom, Database Systems: The Complete Book (2008)

### Alpha–beta bounds prune game trees without changing minimax decisions

**Remember:** Carrying guaranteed bounds \[α, β\] down a minimax tree cuts any branch once β ≤ α while preserving the exact root value.

*True by definition.* Rank \#10556. MSC 97P80 (Artificial intelligence (educational aspects)), 68T20, 91A46. arXiv math.HO, cs.AI. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Alpha–beta pruning augments minimax search with the best value α already guaranteed to MAX and the best value β already guaranteed to MIN along the path from the root, stopping exploration of a node whenever β ≤ α.

**Problem.** Alpha–beta pruning always returns the exact same optimal move and minimax value as full search while reducing worst-case branching factor from b<sup>d</sup> to b<sup>d/2</sup> under good move ordering.

**How the definition helps.** Once MIN finds a reply with value ≤ α inside a subtree, MAX already has a better alternative worth α elsewhere and will never allow play into this subtree, so remaining sibling replies cannot change the root minimax value (our own). Two scalar bounds certify exactness of massive tree pruning.

**Wikipedia:** [Alpha–beta pruning](https://en.wikipedia.org/wiki/Alpha%E2%80%93beta_pruning). It says: “When applied to a standard minimax tree, it returns the same move as minimax would, but prunes away branches that cannot possibly influence the final decision.”

**Sources:**

- Stuart Russell and Peter Norvig, Artificial Intelligence: A Modern Approach (2020)

### Functional dependencies make lossless database normalization algebraic

**Remember:** Defining X → Y whenever equal X-values fix Y-values validates Armstrong's axioms and guarantees lossless BCNF splits.

*True by definition.* Rank \#11460. MSC 97P30 (Systems, databases (educational aspects)), 68P15. arXiv math.HO, cs.DB. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A relation R satisfies the functional dependency X → Y between attribute sets X, Y if any two tuples of R agreeing on all attributes in X must also agree on all attributes in Y.

**Problem.** Decomposing R into (X ∪ Y) and (R \\ Y) whenever X → Y holds is guaranteed to be lossless (Heath's theorem), and Boyce–Codd normal form eliminates all dependency-driven redundancy.

**How the definition helps.** Because every X-value maps to a unique Y-value, joining π<sub>XY</sub>(R) and π<sub>R\\Y</sub>(R) on X cannot create spurious cross-matched rows—each tuple recovers its unique original Y-values (our own). Schema design reduces to closing attribute sets under Armstrong's inference rules.

**Wikipedia:** [Functional dependency](https://en.wikipedia.org/wiki/Functional_dependency). It says: “Given a relation R and attribute sets X,Y ⊆ R, then X is said to functionally determine Y (written X → Y) if each X value is associated with precisely one Y value.”

**Sources:**

- Serge Abiteboul, Richard Hull, and Victor Vianu, Foundations of Databases (1995)

### Recursive data types unlock structural induction

**Remember:** Defining lists, trees, and formulas inductively by constructors lets global proofs check each constructor.

*True by definition.* Rank \#13003. MSC 97P40 (Programming languages (educational aspects)), 68N15, 03B70. arXiv math.HO, cs.PL. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An inductively defined recursive data type consists of minimal base objects together with finite constructor rules that build larger structures from immediate substructures.

**Problem.** If a property P holds for all base constructors and is preserved by every constructor rule whenever it holds on immediate substructures, then P holds for every object of the type.

**How the definition helps.** The strict substructure relation is well-founded because every element is built in finitely many constructor steps (our own). Any counterexample would therefore have a minimal counterexample, contradicting either the base check or the constructor step (our own). Data definitions automatically supply their own proof principle.

**Wikipedia:** [Structural induction](https://en.wikipedia.org/wiki/Structural_induction). It says: “The structural induction proof is a proof that the proposition holds for all the minimal structures and that if it holds for the immediate substructures of a certain structure S, then it must hold for S also.”

**Sources:**

- Rod M. Burstall, Proving Properties of Programs by Structural Induction (1969)

### Admissible heuristics guarantee A\* search optimality

**Remember:** Requiring h(n) to never overestimate true remaining cost guarantees A\* never expands a suboptimal goal first.

*True by definition.* Rank \#13330. MSC 97P80 (Artificial intelligence (educational aspects)), 68T20. arXiv math.HO, cs.AI. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In graph pathfinding, a heuristic h(n) is admissible if for every node n, h(n) ≤ h\*(n), where h\*(n) is the true minimum cost from n to a goal.

**Problem.** With an admissible heuristic, tree-search A\* prioritizing f(n) = g(n) + h(n) is guaranteed to return a minimum-cost path to the goal.

**How the definition helps.** Suppose A\* were about to expand a suboptimal goal G<sub>2</sub> with cost C &gt; C\*; some node n on an optimal path to the goal still sits on the frontier (our own). Admissibility gives f(n) = g(n) + h(n) ≤ g(n) + h\*(n) = C\* &lt; C = f(G<sub>2</sub>), so A\* must expand n before G<sub>2</sub>, a contradiction (our own).

**Wikipedia:** [Admissible heuristic](https://en.wikipedia.org/wiki/Admissible_heuristic). It says: “a heuristic function is said to be admissible if it never overestimates the cost of reaching the goal, i.e. the cost it estimates to reach the goal is not higher than the lowest possible cost from the current point in the path.”

**Sources:**

- Peter E. Hart, Nils J. Nilsson, and Bertram Raphael, A Formal Basis for the Heuristic Determination of Minimum Cost Paths (1968)

### Bandlimited spectra let discrete samples reconstruct continuous audio exactly

**Remember:** Restricting a signal's Fourier spectrum to \[−B, B\] prevents aliasing at rate 2B so sinc interpolation recovers f(t) exactly.

*True by definition.* Rank \#4053. MSC 97U80 (Audiovisual media (aspects of mathematics education)), 94A20, 42A38. arXiv math.HO, eess.SP. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** A continuous-time signal f(t) is bandlimited to bandwidth B if its Fourier transform f̂(ξ) vanishes identically for all frequencies \|ξ\| &gt; B.

**Problem.** Any B-bandlimited signal is reconstructed with zero loss from uniform samples f(n/(2B)) via the Whittaker–Shannon sinc series f(t) = ∑ f(n/(2B)) sinc(2Bt − n) (Nyquist–Shannon sampling theorem).

**How the definition helps.** Sampling at period T = 1/(2B) replicates f̂(ξ) periodically at spacing 2B; because the support lies inside \[−B, B\], copies never overlap, so multiplying by a frequency box filter recovers f̂(ξ) exactly—and its inverse Fourier transform is sinc interpolation (our own).

**Wikipedia:** [Nyquist–Shannon sampling theorem](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem). It says: “it establishes a sufficient condition on the sample rate that permits a discrete sequence of samples to capture all the information from a continuous-time signal of finite bandwidth, such that the original signal can be reconstructed exactly from those samples.”

**Sources:**

- Alan V. Oppenheim and Alan S. Willsky, Signals and Systems (1996)

### Continued-fraction convergents yield the best rational approximations

**Remember:** Iterating x ↦ 1/(x − ⌊x⌋) produces convergents p<sub>n</sub>/q<sub>n</sub> with \|x − p<sub>n</sub>/q<sub>n</sub>\| &lt; 1/(q<sub>n</sub> q<sub>n+1</sub>), beating smaller denominators.

*True by definition.* Rank \#5799. MSC 97U70 (Technological tools, calculators (aspects of mathematics education)), 11A55, 11J70. arXiv math.HO, math.NT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A simple continued fraction \[a<sub>0</sub>; a<sub>1</sub>, a<sub>2</sub>, …\] represents a real number x by recursively taking integer parts a<sub>k</sub> = ⌊x<sub>k</sub>⌋ and inverting remainders x<sub>k+1</sub> = 1/(x<sub>k</sub> − a<sub>k</sub>), producing rational convergents p<sub>n</sub>/q<sub>n</sub>.

**Problem.** Convergents alternate above and below x with p<sub>n</sub> q<sub>n−1</sub> − p<sub>n−1</sub> q<sub>n</sub> = (−1)<sup>n−1</sup>, achieving error &lt; 1/q<sub>n</sub><sup>2</sup> and beating every fraction with denominator ≤ q<sub>n</sub> (best rational approximations).

**How the definition helps.** Writing the recurrence as a 2 × 2 matrix product of determinant −1 forces \|p<sub>n</sub>/q<sub>n</sub> − p<sub>n+1</sub>/q<sub>n+1</sub>\| = 1/(q<sub>n</sub> q<sub>n+1</sub>), bracketing x tightly and proving no closer fraction can have smaller denominator (our own). Calculators and computer algebra systems use convergents to recover exact fractions from decimals.

**Wikipedia:** [Continued fraction](https://en.wikipedia.org/wiki/Continued_fraction). It says: “Any positive rational number can be expressed as a finite simple continued fraction, and any positive irrational number can be expressed as an infinite simple continued fraction.”

**Sources:**

- A. Ya. Khinchin, Continued Fractions (1964)

### Circle inversion straightens tangent circles into parallel lines

**Remember:** Inverting P to P' with OP · OP' = r<sup>2</sup> turns circles through O into lines while preserving angles, simplifying Ptolemy.

*True by definition.* Rank \#6668. MSC 97U40 (Problem books, competitions, examinations (aspects of mathematics education)), 51M04. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Inversion in a circle of center O and radius r maps each point P ≠ O to the point P' on ray OP satisfying OP · OP' = r<sup>2</sup>.

**Problem.** Inversion preserves angles, maps generalized circles (circles and lines) to generalized circles, and turns circles through O into straight lines—reducing Ptolemy's theorem and Steiner's porism to elementary line geometry.

**How the definition helps.** Inverting at a vertex D of cyclic quadrilateral ABCD sends the circumcircle to a straight line carrying A', B', C', where collinearity A'B' + B'C' = A'C' transforms via A'B' = r<sup>2</sup> AB/(DA·DB) directly into Ptolemy's identity AC·BD = AB·CD + BC·AD (our own). Tangency problems linearize on contact.

**Wikipedia:** [Inversive geometry](https://en.wikipedia.org/wiki/Inversive_geometry). It says: “inversive geometry is the study of inversion, a transformation of the Euclidean plane that maps circles or lines to other circles or lines and that preserves the angles between crossing curves.”

**Sources:**

- Evan Chen, Euclidean Geometry in Mathematical Olympiads (2016)

### Barycentric coordinates turn triangle concurrency into mass-balance algebra

**Remember:** Writing P = uA + vB + wC with u + v + w = 1 turns centroids, incenters, Ceva's theorem, and collinearity into determinants.

*True by definition.* Rank \#9821. MSC 97U40 (Problem books, competitions, examinations (aspects of mathematics education)), 51N10. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Barycentric coordinates specify a point P relative to triangle ABC by weights (u : v : w) with u + v + w ≠ 0 such that P = (uA + vB + wC)/(u + v + w), the center of mass of masses u, v, w at A, B, C.

**Problem.** Ceva's concurrency criterion, Menelaus's collinearity criterion, and the exact locations of centroid (1:1:1) and incenter (a:b:c) follow immediately from linear algebra of weights.

**How the definition helps.** Placing masses at A, B, C so that two cevians balance on sides AB and AC automatically forces the third cevian through the unique global center of mass P, proving Ceva's product = 1 by balancing levers in three lines (our own). Affine symmetry makes triangle computations coordinate-clean.

**Wikipedia:** [Barycentric coordinate system](https://en.wikipedia.org/wiki/Barycentric_coordinate_system). It says: “The barycentric coordinates of a point can be interpreted as point masses placed at the vertices of the simplex, such that the point is the center of mass (or barycenter) of these masses.”

**Sources:**

- Evan Chen, Euclidean Geometry in Mathematical Olympiads (2016)

### Origami fold axioms solve cubic equations beyond compass and straightedge

**Remember:** Axiom 6 folds two points onto two lines simultaneously, finding a common tangent to two parabolas and solving any cubic.

*True by definition.* Rank \#10602. MSC 97U60 (Manipulative materials (aspects of mathematics education)), 51M15, 00A66. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The Huzita–Hatori axioms formalize the seven elementary single-crease paper folds, notably Axiom 6: placing two points P<sub>1</sub>, P<sub>2</sub> simultaneously onto two lines L<sub>1</sub>, L<sub>2</sub>.

**Problem.** Origami constructions solve arbitrary cubic equations—allowing angle trisection and doubling the cube, both impossible with compass and straightedge alone.

**How the definition helps.** Folding point P onto line L creates a tangent line to the parabola with focus P and directrix L; thus Axiom 6 constructs a common tangent to two parabolas, whose slope satisfies a general cubic equation (Beloch's fold) (our own). Paper folding lifts constructible fields from degree-2 to degree-3 extensions.

**Wikipedia:** [Huzita–Hatori axioms](https://en.wikipedia.org/wiki/Huzita%E2%80%93Hatori_axioms). It says: “The Huzita–Justin axioms or Huzita–Hatori axioms are a set of rules related to the mathematical principles of origami, describing the operations that can be made when folding a piece of paper.”

**Sources:**

- Thomas C. Hull, Project Origami: Activities for Exploring Mathematics (2013)

### CORDIC arctangent steps compute trigonometry with shifts and adds alone

**Remember:** Choosing micro-rotations θ<sub>k</sub> = arctan(2<sup>−k</sup>) turns rotation steps into shifts and adds with one fixed scale factor.

*True by definition.* Rank \#11819. MSC 97U70 (Technological tools, calculators (aspects of mathematics education)), 65D20. arXiv math.HO, math.NA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** CORDIC expresses a rotation by angle θ as a product of micro-rotations by ±θ<sub>k</sub> = ±arctan(2<sup>−k</sup>), factoring out cos θ<sub>k</sub> so each step multiplies only by 1 and ±2<sup>−k</sup>.

**Problem.** Pocket calculators and hardware without multipliers compute sin θ, cos θ, and arctan to n bits of precision in n shift-and-add iterations.

**How the definition helps.** Because tan θ<sub>k</sub> = 2<sup>−k</sup> is a binary bit-shift and the scale factor ∏ cos(±θ<sub>k</sub>) = ∏ (1 + 2<sup>−2k</sup>)<sup>−1/2</sup> is independent of the chosen signs ±1, every iteration avoids general multiplication completely while converging at one bit per step (our own). Choosing angles with power-of-two tangents unlocks multiplier-free trigonometry.

**Wikipedia:** [CORDIC](https://en.wikipedia.org/wiki/CORDIC). It says: “CORDIC, short for coordinate rotation digital computer, is a simple and efficient algorithm to calculate trigonometric functions, hyperbolic functions, square roots, multiplications, divisions, exponentials, and logarithms with arbitrary base, typically converging with one digit (or bit) per iteration.”

**Sources:**

- Jean-Michel Muller, Elementary Functions: Algorithms and Implementation (2016)

### Group inverses force every Cayley multiplication table to be a Latin square

**Remember:** Tabulating all products g·h makes left and right cancellation ensure every group element appears once in each row and column.

*True by definition.* Rank \#12233. MSC 97U30 (Teachers' manuals and planning aids (aspects of mathematics education)), 20D99. arXiv math.HO, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Cayley table of a finite group G is the \|G\| × \|G\| multiplication grid whose (g, h) entry is the group product g · h.

**Problem.** Every row and every column of a finite group's Cayley table contains each group element exactly once (the Latin square property), and abelianness appears immediately as diagonal symmetry.

**How the definition helps.** For fixed g, solving g · x = y uniquely as x = g<sup>−1</sup> y shows every element y appears in row g and cannot repeat (cancellation), proving the Latin-square property in one line (our own). The grid lets students read off inverses, commutativity, and small group classifications visually.

**Wikipedia:** [Cayley table](https://en.wikipedia.org/wiki/Cayley_table). It says: “a Cayley table describes the structure of a finite group by arranging all the possible products of all the group's elements in a square table reminiscent of an addition or multiplication table.”

**Sources:**

- Joseph A. Gallian, Contemporary Abstract Algebra (2020)

### Bayesian knowledge tracing updates mastery via a two-state hidden Markov model

**Remember:** Modeling mastery as a binary hidden Markov state with slip/guess rates lets each answer update mastery in one Bayes step.

*True by definition.* Rank \#12448. MSC 97U50 (Computer-assisted instruction, e-learning (aspects of mathematics education)), 62P15. arXiv math.HO, cs.AI. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Bayesian knowledge tracing (BKT) models a learner's mastery of a skill as a binary hidden Markov state (unmastered or mastered) with transition probability p(T) and noisy observation rates for guess p(G) and slip p(S).

**Problem.** Given any sequence of right and wrong student answers, exact posterior mastery probability updates recursively in O(1) time per step to trigger mastery-learning thresholds.

**How the definition helps.** Because the latent state has only two values and satisfies the Markov property, observing a correct or incorrect response updates P(L<sub>n</sub> \| obs) by one two-term Bayes fraction followed by P(L<sub>n+1</sub>) = P(L<sub>n</sub> \| obs) + (1 − P(L<sub>n</sub> \| obs))p(T) (our own). Adaptive tutoring runs in constant time.

**Wikipedia:** [Bayesian knowledge tracing](https://en.wikipedia.org/wiki/Bayesian_knowledge_tracing). It says: “It models student knowledge in a hidden Markov model as a latent variable, updated by observing the correctness of each student's interaction in which they apply the skill in question.”

**Sources:**

- Albert T. Corbett and John R. Anderson, Knowledge Tracing: Modeling the Acquisition of Procedural Knowledge (1994)

### Entropy weighting decomposes school inequality across groups

**Remember:** Defining Theil inequality as log-share redundancy splits total disparity additively into within and between terms.

*True by definition.* Rank \#13067. MSC 97B20 (Educational policy for general education), 94A17. arXiv econ.GN, math.IT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Theil index of positive shares x<sub>i</sub> with mean μ is (1/n) ∑ (x<sub>i</sub>/μ) ln(x<sub>i</sub>/μ), which equals the Kullback–Leibler divergence from uniform allocation.

**Problem.** For any partition of students into districts or schools, total Theil inequality equals the share-weighted sum of within-group Theil indices plus the between-group Theil index.

**How the definition helps.** Writing x<sub>i</sub>/μ = (x<sub>i</sub>/μ<sub>g</sub>)(μ<sub>g</sub>/μ) lets the logarithm split the product into a sum of within-group and between-group log ratios immediately (our own). Unlike the Gini coefficient, additive separability comes straight from the logarithm.

**Wikipedia:** [Theil index](https://en.wikipedia.org/wiki/Theil_index). It says: “The Theil index TT is the same as redundancy in information theory which is the maximum possible entropy of the data minus the observed entropy.”

**Sources:**

- Henri Theil, Economics and Information Theory (1967)

### Score variance bounds every unbiased ability estimator's precision

**Remember:** Defining Fisher information as score variance makes the Cramér–Rao variance lower bound a one-line Cauchy–Schwarz.

*True by definition.* Rank \#7717. MSC 97C40 (Intelligence and aptitudes (aspects of mathematics education)), 62B10, 62P15. arXiv stat.TH, math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a log-likelihood ℓ(θ; X), the Fisher information is I(θ) = Var(∂ℓ/∂θ), measuring the expected curvature of log-likelihood around the latent trait θ.

**Problem.** Every unbiased estimator θ̂ of latent ability θ has variance at least 1/I(θ) (Cramér–Rao bound), and Fisher information adds across independent test items.

**How the definition helps.** Differentiating E\[θ̂\] = θ under the integral gives Cov(θ̂, ∂ℓ/∂θ) = 1, and Cauchy–Schwarz immediately yields Var(θ̂)·I(θ) ≥ 1 (our own). Item-level additivity then lets adaptive tests pick the next item maximizing I(θ).

**Wikipedia:** [Fisher information](https://en.wikipedia.org/wiki/Fisher_information). It says: “In mathematical statistics, the Fisher information is a way of measuring the amount of information that an observable random variable X carries about an unknown parameter θ of a distribution that models X.”

**Sources:**

- C. R. Rao, Information and the Accuracy Attainable in the Estimation of Statistical Parameters (1945)

### Optimism bounds balance tutoring exploration and exploitation

**Remember:** Defining regret against the best fixed arm lets upper confidence indices cap learning loss at O(log T).

*Makes the theorem clean to state or prove.* Rank \#11165. MSC 97C70 (Teaching-learning processes in mathematics education), 62L05, 68T05. arXiv cs.LG, stat.ML. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** In a K-armed bandit problem, cumulative regret R<sub>T</sub> is T μ\* − ∑<sub>t=1</sub><sup>T</sup> μ<sub>A<sub>t</sub></sub>, the expected reward lost over T rounds relative to always pulling the best instructional arm.

**Problem.** Selecting the arm maximizing its upper confidence bound μ̂<sub>i</sub> + √((2 ln t)/n<sub>i</sub>) achieves logarithmic O(log T) regret, matching the Lai–Robbins information-theoretic lower bound.

**How the definition helps.** A suboptimal arm can only beat the optimal arm's index if either its empirical mean overestimates by a Hoeffding tail event or its confidence radius √((2 ln t)/n<sub>i</sub>) exceeds its suboptimality gap Δ<sub>i</sub>, bounding pulls at O((ln T)/Δ<sub>i</sub>²) (our own). Framing learning via regret turns exploration into one concentration inequality.

**Wikipedia:** [Multi-armed bandit](https://en.wikipedia.org/wiki/Multi-armed_bandit). It says: “In probability theory and machine learning, the multi-armed bandit problem (sometimes called the K- or N-armed bandit problem) is named from imagining a gambler at a row of slot machines”

**Sources:**

- Peter Auer, Nicolò Cesa-Bianchi, and Paul Fischer, Finite-Time Analysis of the Multiarmed Bandit Problem (2002)

### Orthogonal factor models reveal latent-trait rotational freedom

**Remember:** Modeling scores as LF + ε with Cov(F) = I makes LQQᵀF = LF, proving factor loadings are unique only up to rotation.

*True by definition.* Rank \#13479. MSC 97C40 (Intelligence and aptitudes (aspects of mathematics education)), 62H25, 62P15. arXiv math.HO, stat.ME. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The orthogonal common-factor model expresses centered test scores as X − μ = LF + ε, where latent aptitude factors satisfy Cov(F) = I and unique errors ε have diagonal covariance Ψ uncorrelated with F.

**Problem.** For any orthogonal matrix Q (QᵀQ = I), replacing loading matrix L by LQ and factors F by QᵀF yields the exact same observed covariance matrix Σ = LLᵀ + Ψ.

**How the definition helps.** Substituting L' = LQ and F' = QᵀF preserves L'F' = LQQᵀF = LF and satisfies Cov(F') = Qᵀ I Q = I (our own). Thus the observed covariance LLᵀ + Ψ = (LQ)(LQ)ᵀ + Ψ cannot distinguish rotated latent axes, proving why psychometricians must impose an extra rotation criterion to interpret factors (our own).

**Wikipedia:** [Factor analysis](https://en.wikipedia.org/wiki/Factor_analysis). It says: “For any orthogonal matrix Q, if we set L′= LQ and F′=QᵀF, the criteria for being factors and factor loadings still hold. Hence a set of factors and factor loadings is unique only up to an orthogonal transformation.”

**Sources:**

- L. L. Thurstone, Multiple-Factor Analysis (1947)

### Reading proofs as constructions makes logic algorithmic

**Remember:** Interpreting P → Q as a proof-transforming function and ∃x P(x) as a witness pair extracts algorithms from proofs.

*Makes the theorem clean to state or prove.* Rank \#9409. MSC 97E20 (Philosophy and mathematics (educational aspects)), 03F50. arXiv math.LO, cs.LO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Brouwer–Heyting–Kolmogorov (BHK) interpretation defines a proof of A ∧ B as a pair of proofs, A → B as a construction mapping proofs of A to proofs of B, and ∃x A(x) as a witness x together with a proof of A(x).

**Problem.** Every intuitionistic proof of an existential theorem ∃x P(x) yields an explicit computable witness x without needing nonconstructive excluded middle.

**How the definition helps.** Because every connective directly encodes a data constructor or function, stripping away proof annotations leaves an executable program under the Curry–Howard correspondence (our own). Constructive meaning turns abstract logic rules into typed computation.

**Wikipedia:** [Brouwer–Heyting–Kolmogorov interpretation](https://en.wikipedia.org/wiki/Brouwer%E2%80%93Heyting%E2%80%93Kolmogorov_interpretation). It says: “In mathematical logic, the Brouwer–Heyting–Kolmogorov interpretation, or BHK interpretation, is an explanation of the meaning of proof in intuitionistic logic, proposed by L. E. J. Brouwer and Arend Heyting, and independently by Andrey Kolmogorov.”

**Sources:**

- A. S. Troelstra and D. van Dalen, Constructivism in Mathematics (1988)

### Sufficient statistics compress data without losing parameter information

**Remember:** Making P(X \| T(X), θ) free of θ lets Rao–Blackwell conditioning on T strictly improve any unbiased estimator.

*True by definition.* Rank \#6878. MSC 97K70 (Foundations and methodology of statistics (educational aspects)), 62B05. arXiv math.HO, math.ST. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A statistic T(X) is sufficient for a parameter θ if the conditional distribution of the full sample X given T(X) does not depend on θ (equivalently, the density factors as g(T(x), θ)h(x)).

**Problem.** Conditioning any unbiased estimator δ(X) on a sufficient statistic T yields an unbiased estimator E\[δ(X) \| T\] with smaller or equal variance (Rao–Blackwell theorem).

**How the definition helps.** Because P(X \| T) does not depend on θ, E\[δ(X) \| T\] is a valid statistic (computable without knowing θ), preserves unbiasedness by the tower law, and drops the conditional-variance term Var(δ \| T) ≥ 0 by the law of total variance (our own). Data reduction and variance reduction happen together.

**Wikipedia:** [Sufficient statistic](https://en.wikipedia.org/wiki/Sufficient_statistic). It says: “A sufficient statistic for a model parameter contains all of the information that the dataset provides about that parameter.”

**Sources:**

- George Casella and Roger L. Berger, Statistical Inference (2002)

### Likelihood ratios identify the most powerful hypothesis test

**Remember:** Rejecting H<sub>0</sub> where f<sub>1</sub>(x)/f<sub>0</sub>(x) ≥ k puts probability mass where alternative-to-null density is highest, maximizing power.

*True by definition.* Rank \#8650. MSC 97K80 (Applied statistics (educational aspects)), 97K70, 62F03. arXiv math.HO, math.ST. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A likelihood-ratio test between simple hypotheses H<sub>0</sub>: f<sub>0</sub> and H<sub>1</sub>: f<sub>1</sub> rejects H<sub>0</sub> on the region where the likelihood ratio f<sub>1</sub>(x)/f<sub>0</sub>(x) exceeds a threshold k calibrated to significance level α.

**Problem.** Among all level-α tests of H<sub>0</sub> against H<sub>1</sub>, the likelihood-ratio test achieves the maximum possible power P<sub>1</sub>(reject H<sub>0</sub>) (Neyman–Pearson lemma).

**How the definition helps.** For any competing test φ with level ≤ α, the sign of (φ<sub>LR</sub> − φ)(f<sub>1</sub> − k f<sub>0</sub>) is everywhere nonnegative; integrating gives Power(φ<sub>LR</sub>) − Power(φ) ≥ k(α<sub>LR</sub> − α\_φ) ≥ 0 in two lines (our own). Ranking outcomes by density ratio solves an infinite-dimensional optimization over all rejection regions.

**Wikipedia:** [Neyman–Pearson lemma](https://en.wikipedia.org/wiki/Neyman%E2%80%93Pearson_lemma). It says: “the Neyman–Pearson lemma describes the existence and uniqueness of the likelihood ratio as a uniformly most powerful test in certain contexts.”

**Sources:**

- George Casella and Roger L. Berger, Statistical Inference (2002)

### Risk-neutral measures make discounted asset prices martingales

**Remember:** Reweighting probabilities so discounted prices satisfy E<sub>Q</sub>\[S<sub>T</sub> / B<sub>T</sub>\] = S<sub>0</sub> prices every derivative by one expectation.

*True by definition.* Rank \#6002. MSC 97M30 (Financial and insurance mathematics (aspects of mathematics education)), 91G20. arXiv math.HO, q-fin.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A risk-neutral (equivalent martingale) measure Q is a probability measure equivalent to the real-world measure under which every discounted asset price is a martingale.

**Problem.** A market is free of arbitrage if and only if a risk-neutral measure exists, and in a complete market every derivative's fair price is its discounted Q-expectation (Fundamental Theorem of Asset Pricing).

**How the definition helps.** Replacing real-world drift with the risk-free rate eliminates investor risk preferences entirely; any replicating portfolio has the same discounted Q-expectation as its payoff, pinning down Black–Scholes and binomial option prices in one formula (our own). Hard pricing reduces to computing an expectation.

**Wikipedia:** [Risk-neutral measure](https://en.wikipedia.org/wiki/Risk-neutral_measure). It says: “a risk-neutral measure (also called an equilibrium measure, or equivalent martingale measure) is a probability measure such that each share price is exactly equal to the discounted expectation of the share price under this measure.”

**Sources:**

- Steven E. Shreve, Stochastic Calculus for Finance I (2004)
