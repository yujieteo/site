### Big O notation quotients out constants for growth laws

**Remember:** Writing f = O(g) when \|f(x)\| ≤ M g(x) for large x discards constants and tails so growth bounds compose cleanly.

*Makes the theorem clean to state or prove.* Rank \#2250. MSC 00A05 (Mathematics in general), 26A12, 97P20. arXiv math.GM, cs.DS. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A function f(x) is O(g(x)) as x → ∞ if there exist constants M &gt; 0 and x<sub>0</sub> such that \|f(x)\| ≤ M g(x) for all x ≥ x<sub>0</sub>.

**Problem.** Asymptotic growth rates obey simple algebraic closure rules—O(f) + O(g) = O(max(\|f\|, \|g\|)) and O(f)·O(g) = O(fg)—and classify algorithm runtimes and analytic remainders independent of machine constants or small inputs.

**How the definition helps.** Existentially quantifying the constant M and threshold x<sub>0</sub> quotients out irrelevant scale factors and transient behavior, turning messy inequality chains into dominant-term arithmetic (our own). Recovering concrete finite-n bounds shifts the work to tracking explicit constants when needed (our own).

**Wikipedia:** [Big O notation](https://en.wikipedia.org/wiki/Big_O_notation). It says: “Often, big O notation characterizes functions according to their growth rates as the variable becomes large: different functions with the same asymptotic growth rate may be represented using the same O notation.”

**Sources:**

- Paul Bachmann, Die Analytische Zahlentheorie (1894)
- Edmund Landau, Handbuch der Lehre von der Verteilung der Primzahlen (1909)

### Pigeonhole partitioning turns existence into a box count

**Remember:** Sorting n items into m &lt; n boxes forces a shared box, turning nonconstructive existence proofs into counting.

*True by definition.* Rank \#2674. MSC 00A07 (Problem books), 05A05. arXiv math.GM, math.CO. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A pigeonhole partition maps a finite set of n objects into m &lt; n disjoint boxes (equivalently, observes that no injection exists from an n-element set into an m-element set when n &gt; m).

**Problem.** Whenever n items are placed into m &lt; n containers, at least one container holds two or more items, immediately proving Dirichlet's rational approximation theorem, the Erdős–Szekeres monotone subsequence theorem, and exact collision bounds.

**How the definition helps.** Comparing two finite cardinalities forces a collision without ever identifying which box overflows, turning geometric or number-theoretic existence problems into a one-line inequality n &gt; m (our own). All mathematical ingenuity shifts to designing the boxes so that two items landing in the same box satisfy the desired relation (our own).

**Wikipedia:** [Pigeonhole principle](https://en.wikipedia.org/wiki/Pigeonhole_principle). It says: “In mathematics, the pigeonhole principle states that if n items are put into m containers, with n &gt; m, then at least one container must contain more than one item. ... This seemingly obvious statement, a type of counting argument, can be used to demonstrate possibly unexpected results.”

**Sources:**

- Martin Aigner and Günter M. Ziegler, Proofs from THE BOOK (1998)
- Arthur Engel, Problem-Solving Strategies (1998)

### Empty sum as zero keeps summation formulas case-free

**Remember:** Defining a sum over zero terms as the additive identity 0 makes index splitting and induction base cases uniform.

*Makes the theorem clean to state or prove.* Rank \#4251. MSC 00A05 (Mathematics in general). arXiv math.GM. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An empty sum is a summation with zero terms, defined to equal the additive identity 0 (of numbers, vectors, matrices, or polynomials).

**Problem.** For any finite sequence a<sub>1</sub>, ..., a<sub>m</sub>, the partial sums s<sub>m</sub> = ∑<sub>i=1</sub><sup>m</sup> a<sub>i</sub> satisfy the recurrence s<sub>m</sub> = s<sub>m-1</sub> + a<sub>m</sub> for all m ≥ 1 and split additively over any disjoint partition of the index set, including empty parts.

**How the definition helps.** Setting s<sub>0</sub> = 0 eliminates boundary case splits for empty index sets, so recurrence steps and induction base cases hold uniformly. The mathematical work reduces to verifying the additive identity law 0 + x = x in the ambient algebraic structure (our own).

**Wikipedia:** [Empty sum](https://en.wikipedia.org/wiki/Empty_sum). It says: “Allowing a "sum" with only 1 or 0 terms reduces the number of cases to be considered in many mathematical formulas. Such "sums" are natural starting points in induction proofs, as well as in algorithms.”

**Sources:**

- Ronald L. Graham, Donald E. Knuth, and Oren Patashnik, Concrete Mathematics (1989)

### Iverson brackets turn restricted sums into algebra

**Remember:** Mapping any statement P to \[P\] ∈ {0, 1} moves summation side-conditions into the summand for effortless reindexing.

*Makes the theorem clean to state or prove.* Rank \#5514. MSC 00A05 (Mathematics in general), 05A19. arXiv math.GM, math.CO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a logical statement P, the Iverson bracket \[P\] equals 1 if P is true and 0 if P is false, with the convention that f(k)\[false\] = 0 even where f(k) is undefined.

**Problem.** Any restricted sum ∑<sub>k : P(k)</sub> f(k) rewrites as an unrestricted sum ∑<sub>k</sub> f(k)\[P(k)\], letting sums swap order, split by cases, and absorb boundary inequalities algebraically.

**How the definition helps.** Encoding predicates as 0-1 factors removes bounds from summation signs, so exchanging double sums and combining ranges become ordinary algebraic manipulations (our own). The work moves to simplifying logical conjunctions as products \[P\]\[Q\] = \[P ∧ Q\] (our own).

**Wikipedia:** [Iverson bracket](https://en.wikipedia.org/wiki/Iverson_bracket). It says: “The Iverson bracket allows using capital-sigma notation without restriction on the summation index. That is, for any property P(k) of the integer k, one can rewrite the restricted sum ∑<sub>k:P(k)</sub> f(k) in the unrestricted form ∑<sub>k</sub> f(k)·\[P(k)\].”

**Sources:**

- Donald E. Knuth, Two Notes on Notation, American Mathematical Monthly 99 (1992)
- Kenneth E. Iverson, A Programming Language (1962)

### Buffon's noodle proves needle crossing rates via one circle

**Remember:** Relaxing a straight needle to any curve lets linearity and one circle prove 2ℓ/(πD) with zero calculus.

*Makes the theorem clean to state or prove.* Rank \#6973. MSC 00A09 (Popularization of mathematics), 60D05, 53C65. arXiv math.HO, math.PR. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Buffon's noodle replaces the rigid straight needle in Buffon's crossing problem with an arbitrary plane curve of length ℓ tossed randomly onto parallel lines spaced distance D apart.

**Problem.** The expected number of line crossings is 2ℓ/(πD) for every plane curve of length ℓ regardless of shape, and every closed convex curve of constant width D has perimeter πD (Barbier's theorem).

**How the definition helps.** Dropping straightness makes expected crossings additive over polygonal segments by linearity of expectation—even though segment crossings are dependent—so E\[N\] = c·ℓ for a universal constant c; bending the noodle into a circle of diameter D (length πD), which crosses almost surely twice, fixes c = 2/(πD) instantly, and any curve of constant width D also crosses twice, giving Barbier's theorem in one line. Rigorous extension from polygons to arbitrary rectifiable curves shifts the work to monotone approximation of arc length (our own).

**Wikipedia:** [Buffon's noodle](https://en.wikipedia.org/wiki/Buffon%27s_noodle). It says: “Remarkably, this expected number turns out to be independent of the noodle's shape, an observation that also allows an elegant proof of the formula for this expected number as a function of D and ℓ. ... In particular, if the noodle is any closed curve of constant width D, then the number of crossings is also exactly 2. This means the perimeter has length πD, the same as that of a circle, proving Barbier's theorem.”

**Sources:**

- Joseph-Émile Barbier, Note sur le problème de l'aiguille et le jeu du joint couvert, J. Math. Pures Appl. (1860)
- Daniel A. Klain and Gian-Carlo Rota, Introduction to Geometric Probability (1997)

### Minimal counterexamples turn infinite descent into contradiction

**Remember:** Assuming a smallest positive integer solution makes any smaller constructed solution an immediate contradiction.

*True by definition.* Rank \#8085. MSC 00A35 (Methodology of mathematics), 11D41. arXiv math.GM, math.NT. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A proof by infinite descent assigns each hypothetical solution a positive integer size and shows that any solution produces another solution of strictly smaller positive integer size.

**Problem.** No equation or predicate admitting a size-decreasing transformation on positive integers can have any solution at all (for example, √2 is irrational and x<sup>4</sup> + y<sup>4</sup> = z<sup>2</sup> has no positive integer solutions).

**How the definition helps.** Because the natural numbers are well-ordered, no infinite strictly decreasing sequence of positive integers can exist, so a single descent step refutes all solutions at once. The work shifts entirely to engineering the size parameter and the descent step (our own).

**Wikipedia:** [Proof by infinite descent](https://en.wikipedia.org/wiki/Proof_by_infinite_descent). It says: “Typically, one shows that if a solution to a problem existed, which in some sense was related to one or more natural numbers, it would necessarily imply that a second solution existed, which was related to one or more 'smaller' natural numbers. ... However, there cannot be an infinity of ever-smaller natural numbers.”

**Sources:**

- Pierre de Fermat, Oeuvres de Fermat (1659)
- G. H. Hardy and E. M. Wright, An Introduction to the Theory of Numbers (1938)

### Bitwise nim-sum identifies every losing Nim position

**Remember:** Adding heap sizes by carryless binary XOR makes a normal-play Nim position losing if and only if the nim-sum is 0.

*True by definition.* Rank \#8248. MSC 00A08 (Recreational mathematics), 91A46, 97D80. arXiv math.CO, math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The nim-sum x ⊕ y of nonnegative integers is their bitwise exclusive-OR (binary addition without carries, i.e. vector addition over F<sub>2</sub>).

**Problem.** In normal-play Nim, the second player has a winning strategy if and only if the nim-sum of all heap sizes equals 0.

**How the definition helps.** Because x ⊕ x = 0, changing a single heap from a zero nim-sum always yields a nonzero sum, while from any nonzero sum s one can reduce a heap carrying the highest bit of s to restore nim-sum 0 immediately. Checking the terminal all-zero state finishes Bouton's theorem in three lines (our own).

**Wikipedia:** [Nim](https://en.wikipedia.org/wiki/Nim). It says: “Theorem. In a normal nim game, the player making the first move has a winning strategy if and only if the nim-sum of the sizes of the heaps is not zero. Otherwise, the second player has a winning strategy.”

**Sources:**

- Charles L. Bouton, Nim, A Game with a Complete Mathematical Theory, Annals of Mathematics 3 (1901–1902)

### Logarithmic elasticity makes economic sensitivity unit-free

**Remember:** Defining elasticity as d(ln y)/d(ln x) cancels units and turns power laws and revenue optima into constants.

*Makes the theorem clean to state or prove.* Rank \#8450. MSC 00A06 (Mathematics for nonmathematicians (engineering, social sciences, etc.)), 91B02. arXiv econ.GN, math.GM. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The elasticity of y with respect to x is the dimensionless logarithmic derivative E<sub>y,x</sub> = (d ln y)/(d ln x) = (x/y)(dy/dx), measuring the percentage change in y per one-percent change in x.

**Problem.** Elasticity is invariant under rescaling the units of x and y, equals the constant exponent k for any power law y = c x<sup>k</sup>, and makes total revenue R(P) = P·Q(P) stationary exactly at unit price elasticity ε = −1 (and yields the Lerner markup rule (P − MC)/P = −1/ε).

**How the definition helps.** Passing to log-log coordinates quotients out arbitrary currency and quantity units automatically and converts multiplicative products P·Q into additive sums ln P + ln Q whose derivative is 1 + ε (our own). Empirical estimation shifts the work to identifying causal demand curves without confounding supply shifts (our own).

**Wikipedia:** [Elasticity (economics)](https://en.wikipedia.org/wiki/Elasticity_%28economics%29). It says: “Elasticity is a unitless ratio, independent of the type of quantities being varied. ... Seller revenue (or, alternatively, consumer spending) is maximized when ε=−1 (unit elasticity) because at that point a change in price is exactly cancelled by the quantity response, leaving the total revenue PQ unchanged.”

**Sources:**

- Alfred Marshall, Principles of Economics (1890)
- Hal R. Varian, Microeconomic Analysis (1992)

### Strategy stealing proves first-player wins without finding them

**Remember:** In symmetric games where extra moves never hurt, letting Player 1 steal Player 2's strategy rules out a P2 win.

*True by definition.* Rank \#9116. MSC 00A07 (Problem books), 00A08, 91A46. arXiv math.CO, math.GM. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A strategy-stealing argument applies to a finite, symmetric, two-player perfect-information game in which holding an extra move is never a disadvantage, allowing the first player to play an arbitrary opening move and then follow any hypothetical second-player winning strategy.

**Problem.** In any finite, drawless, symmetric game where an extra move cannot hurt (such as Hex or Chomp), the first player has a guaranteed winning strategy.

**How the definition helps.** If the second player had a winning strategy, the first player could make a dummy first move and adopt that same strategy (substituting another arbitrary move if ever told to play the already-occupied spot), forcing both players to win—an immediate contradiction. Because the proof is nonconstructive, actually finding an explicit winning strategy remains open or hard even on moderate boards (our own).

**Wikipedia:** [Strategy-stealing argument](https://en.wikipedia.org/wiki/Strategy-stealing_argument). It says: “The strategy-stealing argument applies to any symmetric game (one in which either player has the same set of available moves with the same results, so that the first player can "use" the second player's strategy) in which an extra move can never be a disadvantage. A key property of a strategy-stealing argument is that it proves that the first player can win (or possibly draw) the game without actually constructing such a strategy.”

**Sources:**

- Elwyn R. Berlekamp, John H. Conway, and Richard K. Guy, Winning Ways for Your Mathematical Plays (1982)
- John Nash, Some Games and Machines for Playing Them, RAND Report D-1164 (1952)

### Vanishing points unify parallel lines in linear perspective

**Remember:** Adjoining a vanishing point for each 3D direction makes all parallel lines converge cleanly on the picture plane.

*True by definition.* Rank \#11951. MSC 00A66 (Mathematics and visual arts), 51N15. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The vanishing point of a 3D direction is the intersection with the image plane of the ray from the observer's eye parallel to that direction.

**Problem.** Under central perspective projection, every family of parallel lines in 3D space (not parallel to the picture plane) projects to lines meeting at one single vanishing point, and all horizontal families meet along the horizon line.

**How the definition helps.** Each parallel line spans with the eye a plane containing the parallel ray through the eye, so all their intersections with the picture plane pass through that ray's piercing point (our own). Extending this viewpoint algebraically led directly to projective geometry (our own).

**Wikipedia:** [Vanishing point](https://en.wikipedia.org/wiki/Vanishing_point), [Perspective (graphical)](https://en.wikipedia.org/wiki/Perspective_%28graphical%29). It says: “A vanishing point is a point on the image plane of a perspective rendering where the two-dimensional perspective projections of parallel lines in three-dimensional space appear to converge.”

**Sources:**

- Leon Battista Alberti, De pictura (1435)
- Kirsti Andersen, The Geometry of an Art (2007)

### Pitch classes modulo 12 turn fifths into a full cycle

**Remember:** Identifying octaves mod 12 makes fifths (+7) hit all twelve pitch classes because gcd(7, 12) = 1.

*True by definition.* Rank \#12318. MSC 00A65 (Mathematics and music), 11A07. arXiv math.GM, math.HO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A pitch class is an equivalence class of all musical pitches separated by integer numbers of octaves, represented in 12-tone equal temperament as an element of ℤ/12ℤ.

**Problem.** Ascending by 12 equal-tempered perfect fifths visits every pitch class exactly once before returning to the starting class, forming the circle of fifths.

**How the definition helps.** Quotienting out octave register reduces chromatic harmony to arithmetic in ℤ/12ℤ, where adding 7 semitones generates the whole group by elementary coprimality gcd(7, 12) = 1 (our own). Accounting for real acoustic tuning shifts the work to temperament and comma discrepancies (our own).

**Wikipedia:** [Pitch class](https://en.wikipedia.org/wiki/Pitch_class), [Circle of fifths](https://en.wikipedia.org/wiki/Circle_of_fifths). It says: “In music, a pitch class (p.c. or pc) is a set of all pitches that are a whole number of octaves apart ... In music theory, the circle of fifths (sometimes also cycle of fifths) organizes the twelve pitch classes of the chromatic scale in a cycle of ascending perfect fifths.”

**Sources:**

- Allen Forte, The Structure of Atonal Music (1973)
- David Benson, Music: A Mathematical Offering (2006)

### Checkerboard coloring rules out mutilated domino tilings

**Remember:** Coloring a grid alternately black and white forces every domino to cover one of each, blocking imbalanced boards.

*True by definition.* Rank \#12725. MSC 00A08 (Recreational mathematics), 05B45. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A checkerboard coloring assigns alternating black and white colors to adjacent squares of a rectangular grid so that every 2 × 1 domino covers one black and one white square.

**Problem.** An 8 × 8 chessboard with two diagonally opposite corners removed cannot be tiled by 31 dominoes.

**How the definition helps.** Because every domino covers equal numbers of black and white squares, any tilable region must have equal color counts; removing two opposite corners leaves 32 of one color and 30 of the other, ending the proof in one line. Proving the converse—that removing any two opposite-colored squares leaves a tilable board—moves the work to Gomory's Hamiltonian-cycle argument (our own).

**Wikipedia:** [Mutilated chessboard problem](https://en.wikipedia.org/wiki/Mutilated_chessboard_problem). It says: “One proof of its impossibility uses the fact that, with the corners removed, the chessboard has 32 squares of one color and 30 of the other, but each domino must cover equally many squares of each color.”

**Sources:**

- Max Black, Critical Thinking (1946)
- Martin Gardner, My Best Mathematical and Logic Puzzles (1994)

### Gray code maps single bit flips to Tower of Hanoi moves

**Remember:** Ordering n-bit strings so consecutive words flip one bit reads off the optimal 2<sup>n</sup> − 1 Tower of Hanoi moves.

*True by definition.* Rank \#12785. MSC 00A08 (Recreational mathematics), 05A05. arXiv math.HO, cs.DM. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The binary reflected Gray code orders all 2<sup>n</sup> binary strings of length n so that consecutive strings differ in exactly one bit position.

**Problem.** The n-disk Tower of Hanoi puzzle is solved in the minimal 2<sup>n</sup> − 1 moves by moving, at step k, the disk corresponding to the unique bit that flips between Gray code words k − 1 and k.

**How the definition helps.** Because each Gray code transition changes a single bit and reflects recursively around the most significant bit, the bit positions match the unique valid disk moves and prove optimality without backtracking (our own). The work moves to verifying the fixed parity rule for which peg receives the smallest disk (our own).

**Wikipedia:** [Gray code](https://en.wikipedia.org/wiki/Gray_code). It says: “The reflected binary code (RBC), also known as reflected binary (RB) or Gray code after Frank Gray, is an ordering of the binary numeral system such that two successive values differ in only one bit (binary digit). ... It can serve as a solution guide for the Towers of Hanoi problem.”

**Sources:**

- Frank Gray, Pulse Code Communication, U.S. Patent 2,632,058 (1953)
- Martin Gardner, Knotted Doughnuts and Other Mathematical Entertainments (1986)

### Two parities block the 15 puzzle

**Remember:** Multiplying tile permutation sign by the blank's checkerboard sign creates an invariant every slide preserves.

*True by definition.* Rank \#13169. MSC 00A08 (Recreational mathematics), 05A05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The parity invariant of a 15 puzzle board is the product of two signs. The first is the sign of the permutation of the fifteen tiles and the blank. The second is +1 if the blank's square is white on a checkerboard colouring, and −1 if it is black.

**Problem.** The standard solved 15 puzzle board cannot reach a board with just tiles 14 and 15 swapped.

**How the definition helps.** Each slide swaps the blank with a neighbouring tile, so it flips both signs and their product never changes (our own). Swapping only tiles 14 and 15 flips the permutation sign but not the blank's colour, so that board has the other product (our own calculation).

**Wikipedia:** [15 puzzle](https://en.wikipedia.org/wiki/15_puzzle). It says: “This is an invariant because each move changes both the parity of the permutation and the parity of the taxicab distance.”

**Paper or page:** [Modeling the 15 Tile Puzzle Through the Lens of Group Theory](https://arxiv.org/abs/2112.11634v1). It says: “Lloyd's 15 Tile Puzzle is unsolvable”

**Sources:**

- [Wm. Woolsey Johnson and William E. Story, Notes on the "15" Puzzle (1879)](https://doi.org/10.2307/2369492)
- [Viren Khandal, Modeling the 15 Tile Puzzle Through the Lens of Group Theory](https://arxiv.org/abs/2112.11634v1)

### Logarithmic cents turn musical tuning ratios into sums

**Remember:** Measuring intervals as 1200 log<sub>2</sub>(f<sub>2</sub>/f<sub>1</sub>) cents turns tuning ratios into sums and exposes the Pythagorean comma.

*Makes the theorem clean to state or prove.* Rank \#13279. MSC 00A65 (Mathematics and music). arXiv math.GM, math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The cent measures the musical interval between frequencies f<sub>1</sub> and f<sub>2</sub> logarithmically as 1200 log<sub>2</sub>(f<sub>2</sub>/f<sub>1</sub>), dividing each octave (ratio 2:1) into 1200 equal additive units.

**Problem.** Twelve justly tuned perfect fifths (ratio 3:2) never close onto seven octaves (ratio 2:1), overshooting by the Pythagorean comma of 1200 log<sub>2</sub>((3/2)<sup>12</sup> / 2<sup>7</sup>) ≈ 23.46 cents.

**How the definition helps.** Taking logarithms converts multiplicative frequency stacking into linear addition, so comparing tuning systems and distributing commas reduces to subtracting real numbers (our own). Proving that no integer number of pure fifths ever matches exact octaves moves to unique prime factorization of 3<sup>m</sup> ≠ 2<sup>n</sup> (our own).

**Wikipedia:** [Cent (music)](https://en.wikipedia.org/wiki/Cent_%28music%29), [Pythagorean comma](https://en.wikipedia.org/wiki/Pythagorean_comma). It says: “The cent is a logarithmic unit of measure used for musical intervals. Twelve-tone equal temperament divides the octave into 12 semitones of 100 cents each. ... The Pythagorean comma ... is equal to the frequency ratio (1.5)<sup>12</sup> / 2<sup>7</sup> = 531441 / 524288 ≈ 1.01364, or about 23.46 cents.”

**Sources:**

- Hermann von Helmholtz (trans. Alexander J. Ellis), On the Sensations of Tone (1875)
- David Benson, Music: A Mathematical Offering (2006)

### March numbering removes leap day cases

**Remember:** Counting January and February as months 13 and 14 of the prior year puts leap day last, fixing all month offsets.

*Makes the theorem clean to state or prove.* Rank \#13516. MSC 00A08 (Recreational mathematics), 01A55, 11A07. arXiv math.HO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The March-based numbering counts March to December as months 3 to 12 of their own year. It counts January and February as months 13 and 14 of the previous year. The adjusted year of a date is the year that this numbering gives it.

**Problem.** With Gregorian day d, March-based month m and adjusted year 100j + k (0 ≤ k &lt; 100), the weekday is d + ⌊13(m + 1)/5⌋ + k + ⌊k/4⌋ + ⌊j/4⌋ + 5j modulo 7. Remainders 0 to 6 give Saturday to Friday.

**How the definition helps.** The leap day falls at the end of the March-based year, so every month starts at a fixed offset from March 1 (our own). The term ⌊13(m + 1)/5⌋ matches the fixed month lengths from March to January (our own). The terms k, ⌊k/4⌋, ⌊j/4⌋ and 5j add the Gregorian leap-year and century rules (our own).

**Wikipedia:** [Zeller's congruence](https://en.wikipedia.org/wiki/Zeller%27s_congruence). It says: “In this algorithm January and February are counted as months 13 and 14 of the previous year.”

**Sources:**

- [Christian Zeller, Kalender-Formeln](https://doi.org/10.1007/BF02406733)

### Dimensionless Π-groups cut variables by the dimension rank

**Remember:** A basis of the dimension-exponent nullspace reduces any n-variable law in k base units to n − k Π-groups.

*True by definition.* Rank \#3281. MSC 00A69 (General applied mathematics), 00A79, 97M10. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given physical variables q<sub>1</sub>, ..., q<sub>n</sub> whose dimensions form an m × n exponent matrix D of rank k, the dimensionless Π-groups are products q<sub>1</sub><sup>a<sub>1</sub></sup> ··· q<sub>n</sub><sup>a<sub>n</sub></sup> corresponding to a basis of the nullspace of D.

**Problem.** Any unit-invariant physical equation f(q<sub>1</sub>, ..., q<sub>n</sub>) = 0 reduces to an equivalent equation F(Π<sub>1</sub>, ..., Π<sub>n-k</sub>) = 0 in p = n − k independent dimensionless parameters (Buckingham Π theorem).

**How the definition helps.** Formulating dimensional homogeneity as scaling invariance under the k-dimensional unit-change group immediately makes the orbits parameterized by the n − k nullspace invariants Π<sub>j</sub> via rank-nullity (our own). Finding the explicit functional form F still requires physical theory or experiment (our own).

**Wikipedia:** [Buckingham pi theorem](https://en.wikipedia.org/wiki/Buckingham_pi_theorem). It says: “Loosely, the theorem states that if there is a physically meaningful equation involving a certain number n of physical variables, then the original equation can be rewritten in terms of a set of p = n − k dimensionless parameters π<sub>1</sub>, π<sub>2</sub>, ..., π<sub>p</sub> constructed from the original variables, where k is the number of physical dimensions involved; it is obtained as the rank of a particular matrix.”

**Sources:**

- Edgar Buckingham, On Physically Similar Systems, Physical Review 4 (1914)
- G. I. Barenblatt, Scaling, Self-Similarity, and Intermediate Asymptotics (1996)

### Minkowski four-vectors make relativistic kinematics frame-invariant

**Remember:** Packing time and space into Minkowski four-vectors turns relativistic scattering into invariant dot products.

*Makes the theorem clean to state or prove.* Rank \#3477. MSC 00A79 (Physics), 83A05. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A four-vector packs a temporal scalar and spatial 3-vector (such as (ct, x) or four-momentum (E/c, p)) into a 4-tuple equipped with the indefinite Minkowski inner product u · v = u<sub>0</sub> v<sub>0</sub> − u<sub>1</sub> v<sub>1</sub> − u<sub>2</sub> v<sub>2</sub> − u<sub>3</sub> v<sub>3</sub>.

**Problem.** Because every Lorentz transformation preserves the Minkowski inner product, squaring conserved four-momentum sums (p<sub>1</sub> + p<sub>2</sub>)<sup>2</sup> = (p<sub>3</sub> + p<sub>4</sub>)<sup>2</sup> derives invariant rest mass E<sup>2</sup> − \|p\|<sup>2</sup> c<sup>2</sup> = m<sup>2</sup> c<sup>4</sup>, Compton scattering, and reaction threshold energies without ever applying a Lorentz boost.

**How the definition helps.** Keeping space and time inside one Lorentz-covariant vector lets you evaluate an invariant scalar product in whichever inertial frame is simplest—such as the center-of-momentum or rest frame—and equate it to the lab frame in one line (our own). Extending covariance to gravity shifts the work from flat Minkowski space to local tangent spaces and curved metrics (our own).

**Wikipedia:** [Four-vector](https://en.wikipedia.org/wiki/Four-vector). It says: “In special relativity, a four-vector (or 4-vector, sometimes Lorentz vector) is an element of a four-dimensional vector space ... Its magnitude is determined by an indefinite quadratic form, the preservation of which defines the Lorentz transformations ... The primary significance of the Minkowski scalar product is that for any two four-vectors, its value is invariant for all observers; a change of coordinates does not result in a change in value of the scalar product.”

**Sources:**

- Hermann Minkowski, Raum und Zeit, Physikalische Zeitschrift 10 (1909)
- Edwin F. Taylor and John Archibald Wheeler, Spacetime Physics (1992)

### Dirac's bra–ket notation makes inner and outer products associative

**Remember:** Writing vectors as \|ψ⟩ and duals as ⟨φ\| makes inner products, projectors \|ψ⟩⟨φ\|, and basis changes associative.

*Makes the theorem clean to state or prove.* Rank \#3968. MSC 00A79 (Physics), 81Q05, 46C05. arXiv quant-ph, math-ph. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** Dirac's bra–ket notation denotes Hilbert-space vectors by kets \|ψ⟩, their Riesz-dual linear functionals by bras ⟨φ\|, inner products by brackets ⟨φ\|ψ⟩, and rank-one operators by outer products \|ψ⟩⟨φ\|.

**Problem.** Every linear product of bras, kets, operators, and outer products obeys full associativity—so inserting a completeness resolution ∑<sub>n</sub> \|e<sub>n</sub>⟩⟨e<sub>n</sub>\| = I turns basis changes, Parseval's identity, and operator composition into one-line bracket manipulations.

**How the definition helps.** Fusing a vector space and its dual into matching left-right brackets turns matrix elements ⟨φ\|A\|ψ⟩ and orthogonal projections \|e<sub>n</sub>⟩⟨e<sub>n</sub>\| into a single basis-free associative algebra (our own). In infinite dimensions, formal continuous-spectrum kets like \|x⟩ leave the Hilbert space, shifting rigorous justification to spectral measures or rigged Hilbert spaces (our own).

**Wikipedia:** [Bra–ket notation](https://en.wikipedia.org/wiki/Bra%E2%80%93ket_notation). It says: “Bra–ket notation or Dirac notation is a mathematical notation for linear algebra and linear operators on complex vector spaces together with their dual spaces both in the finite- and infinite-dimensional cases. ... Given any expression involving complex numbers, bras, kets, inner products, outer products, and/or linear operators (but not addition), written in bra–ket notation, the parenthetical groupings do not matter (i.e., the associative property holds).”

**Sources:**

- P. A. M. Dirac, The Principles of Quantum Mechanics (1930)
- J. J. Sakurai and Jim Napolitano, Modern Quantum Mechanics (2017)

### Formal systems make proof verification mechanically decidable

**Remember:** Defining a proof as a syntactically checkable symbol sequence turns theoremhood into a mathematical object.

*True by definition.* Rank \#5204. MSC 00A30 (Philosophy of mathematics), 03F03. arXiv math.LO, math.HO. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A formal system specifies a finite alphabet, syntactic formation rules for formulas, a decidable set of axioms, and finite syntactic inference rules; a formal proof is a finite sequence of formulas where each step is an axiom or follows by an inference rule.

**Problem.** Formalizing deduction makes proof checking mechanically verifiable and turns questions about consistency, completeness, and provability into rigorous mathematical theorems (such as Gödel's incompleteness theorems).

**How the definition helps.** Stripping proofs down to purely syntactic finite strings removes informal intuition from validity checks so meta-theorems can quantify over all proofs directly (our own). The cost is that sufficiently rich consistent formal systems cannot prove their own completeness or consistency.

**Wikipedia:** [Formal system](https://en.wikipedia.org/wiki/Formal_system). It says: “A formal system (also called a deductive system, logical calculus, or formalism) is an abstract structure and formalization of an axiomatic system used for deducing, using rules of inference, theorems from axioms. In 1921, David Hilbert proposed to use formal systems as the foundation of knowledge in mathematics.”

**Sources:**

- David Hilbert and Wilhelm Ackermann, Grundzüge der theoretischen Logik (1928)
- Kurt Gödel, Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I (1931)

### Canonical forms reduce equivalence testing to equality

**Remember:** Picking one unique canonical representative per equivalence class turns equivalence checking into direct equality.

*True by definition.* Rank \#5878. MSC 00A05 (Mathematics in general), 68W30, 97D20. arXiv math.GM, cs.SC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a class of objects with an equivalence relation, a canonical form is a rule selecting one unique representative expression from each equivalence class.

**Problem.** Two objects are equivalent—such as two matrices being row-equivalent or similar—if and only if their canonical forms (reduced row echelon form, Jordan normal form) are identical.

**How the definition helps.** Once every class has a unique standard representative, testing equivalence needs no search over transformations: reduce both objects and compare them syntactically (our own). All mathematical difficulty moves into proving existence, uniqueness, and a terminating normalization algorithm (our own).

**Wikipedia:** [Canonical form](https://en.wikipedia.org/wiki/Canonical_form). It says: “More generally, for a class of objects on which an equivalence relation is defined, a canonical form consists in the choice of a specific object in each class. For example: Jordan normal form is a canonical form for matrix similarity.”

**Sources:**

- Garrett Birkhoff and Saunders Mac Lane, A Survey of Modern Algebra (1941)

### The Levi-Civita symbol collapses vector identities into index algebra

**Remember:** Defining ε<sub>ijk</sub> as permutation sign turns determinants, cross products, and curl formularies into one ε–δ rule.

*Makes the theorem clean to state or prove.* Rank \#6088. MSC 00A22 (Formularies), 15A69, 53A45. arXiv math.GM, math-ph. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Levi-Civita symbol ε<sub>i<sub>1</sub>…i<sub>n</sub></sub> equals +1 for even permutations of (1, …, n), −1 for odd permutations, and 0 whenever any two indices repeat.

**Problem.** Determinants, 3D cross products (a × b)<sub>i</sub> = ε<sub>ijk</sub> a<sub>j</sub> b<sub>k</sub>, and entire vector-calculus formularies—including BAC-CAB, ∇ × (∇ × A), ∇ · (∇ × A) = 0, and the Jacobi identity—follow mechanically from the single contraction identity ε<sub>ijk</sub> ε<sub>imn</sub> = δ<sub>jm</sub> δ<sub>kn</sub> − δ<sub>jn</sub> δ<sub>km</sub>.

**How the definition helps.** Encoding orientation and sign alternation inside a single totally antisymmetric array replaces ad hoc coordinate expansions with routine Kronecker-delta contractions (our own). On curved manifolds without a fixed Cartesian frame, tracking orientation shifts the work to normalizing ε by √\|det g\| into a genuine tensor volume form (our own).

**Wikipedia:** [Levi-Civita symbol](https://en.wikipedia.org/wiki/Levi-Civita_symbol). It says: “The key defining property of the symbol is total antisymmetry in the indices. ... If any two indices are equal, the symbol is zero. ... The Levi-Civita symbol allows the determinant of a square matrix, and the cross product of two vectors in three-dimensional Euclidean space, to be expressed in Einstein index notation.”

**Sources:**

- Tullio Levi-Civita, The Absolute Differential Calculus (1926)
- George B. Arfken, Hans J. Weber, and Frank E. Harris, Mathematical Methods for Physicists (2013)

### State functions make thermodynamic changes path-independent

**Remember:** Defining potentials by equilibrium state alone makes their differentials exact and all cyclic integrals zero.

*True by definition.* Rank \#9480. MSC 00A79 (Physics), 80A10. arXiv physics.class-ph, math-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A state function is a thermodynamic quantity depending solely on the current equilibrium state of a system (expressed by an exact differential dΦ), rather than on the process path taken to reach it.

**Problem.** For every state function Φ (such as internal energy U, enthalpy H, or entropy S), the net change along any process depends only on the endpoints, ∫ dΦ = Φ(t<sub>1</sub>) − Φ(t<sub>0</sub>), and vanishes around every closed cycle.

**How the definition helps.** Separating exact differentials dΦ from path-dependent inexact differentials δW and δQ turns path independence and mixed-partial Maxwell relations into immediate consequences of multivariable calculus (our own). Proving experimentally that a physical quantity like entropy actually is a state function carries the load of the laws of thermodynamics (our own).

**Wikipedia:** [State function](https://en.wikipedia.org/wiki/State_function). It says: “Internal energy, enthalpy, and entropy are examples of state quantities or state functions because they quantitatively describe an equilibrium state of a thermodynamic system, regardless of how the system has arrived in that state. They are expressed by exact differentials. ... The integral of dΦ will be equal to Φ(t<sub>1</sub>) − Φ(t<sub>0</sub>).”

**Sources:**

- Herbert B. Callen, Thermodynamics and an Introduction to Thermostatistics (1985)
- Enrico Fermi, Thermodynamics (1937)

### Einstein index pairing automates tensor summation

**Remember:** Summing implicitly over paired upper and lower indices makes basis-invariant tensor contractions read off directly.

*Makes the theorem clean to state or prove.* Rank \#10359. MSC 00A05 (Mathematics in general), 15A72. arXiv math.GM, math-ph. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Einstein summation convention stipulates that an index variable appearing once as a superscript (contravariant) and once as a subscript (covariant) in a single term is implicitly summed over its range.

**Problem.** Contracting a covariant tensor with a contravariant tensor produces a basis-independent scalar or lower-rank tensor whose transformation matrices cancel in pairs automatically.

**How the definition helps.** Matching upper and lower indices visually encodes the pairing between vectors and dual covectors, eliminating cluttered summation signs and immediately revealing invalid contractions or basis dependence (our own). Keeping track of metric raising/lowering shifts the work to tracking the metric tensor g<sub>μν</sub> (our own).

**Wikipedia:** [Einstein notation](https://en.wikipedia.org/wiki/Einstein_notation). It says: “According to this convention, when an index variable appears twice in a single term and is not otherwise defined, it implies summation of that term over all the values of the index. ... Typically, each index occurs once in an upper (superscript) and once in a lower (subscript) position in a term.”

**Sources:**

- Albert Einstein, Die Grundlage der allgemeinen Relativitätstheorie, Annalen der Physik 49 (1916)

### Well-founded loop variants guarantee finite termination

**Remember:** Attaching a state function that strictly drops in a well-founded order at each iteration proves a loop must halt.

*True by definition.* Rank \#10506. MSC 00A35 (Methodology of mathematics), 68Q60. arXiv math.GM, cs.LO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A loop variant (or monovariant) is a function mapping program states into a well-founded ordered set—such as the nonnegative integers—whose value strictly decreases on every iteration of a loop.

**Problem.** Any loop possessing a loop variant terminates after finitely many iterations (provided each loop body terminates).

**How the definition helps.** By definition, a well-founded relation has no infinite strictly descending chains, so strict decrease at every step makes infinite looping impossible immediately. The work shifts to designing a variant (sometimes lexicographic or transfinite) that decreases across every branch of the loop (our own).

**Wikipedia:** [Loop variant](https://en.wikipedia.org/wiki/Loop_variant). It says: “A basic property of a well-founded relation is that it has no infinite descending chains. Therefore a loop possessing a variant will terminate after a finite number of iterations, as long as its body terminates each time.”

**Sources:**

- R. W. Floyd, Assigning Meanings to Programs (1967)
- Edsger W. Dijkstra, A Discipline of Programming (1976)

### Signal-flow graphs turn feedback gain into Mason's loop sum

**Remember:** Drawing linear equations as weighted digraphs lets Mason's loop formula read off transfer gains directly.

*Makes the theorem clean to state or prove.* Rank \#10686. MSC 00A06 (Mathematics for nonmathematicians (engineering, social sciences, etc.)), 93B10, 05C50. arXiv eess.SY, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A signal-flow graph represents a linear system x<sub>j</sub> = ∑ a<sub>ij</sub> x<sub>i</sub> as a weighted directed graph whose nodes are system variables, whose edges carry branch gains a<sub>ij</sub>, and whose directed cycles encode feedback loops.

**Problem.** Mason's gain formula gives the exact input-to-output transfer function as G = (1/Δ) ∑<sub>k</sub> G<sub>k</sub> Δ<sub>k</sub>, where Δ is the alternating sum over sets of pairwise non-touching feedback loops and Δ<sub>k</sub> omits loops touching the k-th forward path.

**How the definition helps.** Encoding a linear system as a digraph replaces algebraic elimination or Cramer's rule with a visual cycle-cover expansion of the system determinant, so coupled multi-loop feedback networks can be solved by inspection (our own). The underlying algebra rests on the Coates–Mason cycle expansion of det(I − A), and large dense graphs shift the work to enumerating all non-touching loop subsets (our own).

**Wikipedia:** [Mason's gain formula](https://en.wikipedia.org/wiki/Mason%27s_gain_formula), [Signal-flow graph](https://en.wikipedia.org/wiki/Signal-flow_graph). It says: “Mason's gain formula (MGF) is a method for finding the transfer function of a linear signal-flow graph (SFG). ... MGF is an alternate method to finding the transfer function algebraically by labeling each signal, writing down the equation for how that signal depends on other signals, and then solving the multiple equations for the output signal in terms of the input signal.”

**Sources:**

- Samuel J. Mason, Feedback Theory — Further Properties of Signal Flow Graphs, Proc. IRE 44 (1956)
- Katsuhiko Ogata, Modern Control Engineering (2010)

### Antithetic variates pair mirror draws to slash Monte Carlo variance

**Remember:** Pairing each uniform draw U with 1 − U stays unbiased while forcing negative covariance on monotone integrands.

*True by definition.* Rank \#10864. MSC 00A72 (General theory of simulation), 65C05. arXiv math.NA, stat.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The antithetic variates estimator pairs each uniform draw U \~ Uniform(0, 1) (or symmetric path ε) with its mirror draw 1 − U (or −ε) and averages ½(f(U) + f(1 − U)) across pairs.

**Problem.** Because Var(½(Y<sub>1</sub> + Y<sub>2</sub>)) = ¼(Var(Y<sub>1</sub>) + Var(Y<sub>2</sub>) + 2 Cov(Y<sub>1</sub>, Y<sub>2</sub>)), antithetic pairing is strictly unbiased and guaranteed to reduce Monte Carlo variance whenever f is monotone (by Chebyshev's sum inequality, Cov(f(U), f(1 − U)) ≤ 0).

**How the definition helps.** Exploiting the distribution's reflection symmetry cancels opposite-sign fluctuations inside every pair with zero extra model assumptions or bias (our own). When f is symmetric around ½ (such as a U-shaped integrand), Cov(f(U), f(1 − U)) becomes positive and antithetic pairing hurts, shifting the work to checking monotonicity or combining with stratification (our own).

**Wikipedia:** [Antithetic variates](https://en.wikipedia.org/wiki/Antithetic_variates). It says: “The antithetic variates technique consists, for every sample path obtained, in taking its antithetic path — that is given a path {ε1,…,εM} to also take {−ε1,…,−εM}. ... so variance is reduced if Cov(Y1,Y2) is negative. If the law of the variable X follows a uniform distribution along \[0, 1\] ... The second sample is built from ... u'i=1−ui.”

**Sources:**

- J. M. Hammersley and K. W. Morton, A New Monte Carlo Technique: Antithetic Variates, Math. Proc. Cambridge Philos. Soc. 52 (1956)
- Paul Glasserman, Monte Carlo Methods in Financial Engineering (2004)

### Natural units set universal constants to 1 without losing dimensions

**Remember:** Setting universal constants c = ħ = G = 1 removes conversion clutter while dimensions uniquely restore them.

*Makes the theorem clean to state or prove.* Rank \#11755. MSC 00A79 (Physics). arXiv physics.class-ph, hep-th. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A system of natural units (such as Planck units) defines base physical units from universal constants—setting c = ħ = G = k<sub>B</sub> = 1—so those constants vanish numerically from physical laws.

**Problem.** Setting c = ħ = G = 1 eliminates arbitrary human scale factors from relativistic and quantum formulas (writing E = m and E = ω), yet every omitted factor of c, ħ, and G is uniquely recoverable from dimensional analysis.

**How the definition helps.** Because the constants c, ħ, and G have linearly independent dimensions of length, mass, and time, setting them to 1 fixes a unique basis of physical units and collapses multi-scale algebra to a single energy scale without losing dimensional information (our own).

**Wikipedia:** [Natural units](https://en.wikipedia.org/wiki/Natural_units), [Planck units](https://en.wikipedia.org/wiki/Planck_units). It says: “In physics, natural unit systems are measurement systems for which selected physical constants have been set to 1 through nondimensionalization of physical units. ... While natural unit systems simplify the form of each equation, it is still necessary to keep track of the non-collapsed dimensions of each quantity or expression in order to reinsert physical constants (such dimensions uniquely determine the full formula).”

**Sources:**

- Max Planck, Über irreversible Strahlungsvorgänge, Sitzungsberichte der Königlich Preußischen Akademie der Wissenschaften (1899)

### Latin hypercubes stratify every coordinate marginal at once

**Remember:** Placing one sample per axis-aligned quantile slice guarantees exact 1D stratification in every coordinate at once.

*True by definition.* Rank \#12604. MSC 00A72 (General theory of simulation), 65C05. arXiv stat.CO, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Latin hypercube sample of size M in N dimensions partitions each variable's range into M equiprobable strata and places M points so that each axis-aligned hyperplane stratum contains exactly one point.

**Problem.** With M samples independent of dimension N, Latin hypercube sampling achieves exact stratification along every single coordinate projection simultaneously, strictly reducing variance over simple random sampling for monotone functions.

**How the definition helps.** Pairing M independent random permutations of {1, ..., M} across the N coordinates avoids the M<sup>N</sup> exponential blowup of full grid stratification while forcing every 1D marginal to hit every quantile bin once (our own). Eliminating higher-order interaction variance shifts the work to orthogonal-array or randomized quasi-Monte Carlo designs (our own).

**Wikipedia:** [Latin hypercube sampling](https://en.wikipedia.org/wiki/Latin_hypercube_sampling). It says: “A Latin hypercube is the generalisation of this concept to an arbitrary number of dimensions, whereby each sample is the only one in each axis-aligned hyperplane containing it. When sampling a function of N variables, the range of each variable is divided into M equally probable intervals.”

**Sources:**

- M. D. McKay, R. J. Beckman, and W. J. Conover, A Comparison of Three Methods for Selecting Values of Input Variables in the Analysis of Output from a Computer Code, Technometrics 21 (1979)

### Orientation and parity invariants split the Rubik's Cube into 12 orbits

**Remember:** Tracking corner twist mod 3, edge flip mod 2, and cubie parity isolates the exact 1/12th solvable cube states.

*True by definition.* Rank \#12969. MSC 00A08 (Recreational mathematics), 20B35. arXiv math.HO, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Represent each Rubik's Cube assembly by its corner and edge permutations together with corner twist coordinates in ℤ/3ℤ and edge flip coordinates in ℤ/2ℤ relative to solved reference faces.

**Problem.** Exactly 1/12 of all physical reassemblies of a Rubik's Cube are solvable by face turns: a configuration is reachable if and only if total corner twist is 0 mod 3, total edge flip is 0 mod 2, and corner and edge permutations have equal parity.

**How the definition helps.** Each 90-degree face turn is an even joint permutation (two 4-cycles) whose corner twists sum to 0 mod 3 and edge flips sum to 0 mod 2, immediately forbidding single corner twists, single edge flips, or single swaps (our own). Showing that all remaining states are reachable shifts the work to building 3-cycles and pair-twist commutators (our own).

**Wikipedia:** [Rubik's Cube group](https://en.wikipedia.org/wiki/Rubik%27s_Cube_group). It says: “since the group of rotations of each corner (resp. edge) cube is ℤ<sub>3</sub> (resp. ℤ<sub>2</sub>), and in each case all but one may be rotated freely, but these rotations determine the orientation of the last one. ... \|G\| = (12!·8!/2)·(2<sup>12</sup>/2)·(3<sup>8</sup>/3).”

**Sources:**

- David Singmaster, Notes on Rubik's Magic Cube (1981)
- David Joyner, Adventures in Group Theory (2002)

### Inverting a hanging catenary puts an arch in pure compression

**Remember:** Inverting a hanging chain reverses pure tension into pure axial compression along the arch with zero bending.

*True by definition.* Rank \#13101. MSC 00A67 (Mathematics and architecture), 74K10. arXiv math.HO, physics.class-ph. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A catenary arch is an arch whose centerline is the vertical reflection of a catenary y = a cosh(x/a), the equilibrium shape of a uniform flexible chain hanging under gravity.

**Problem.** A uniform freestanding catenary arch supports its own weight entirely through axial compression along its centerline, experiencing no bending moment or shear stress (Hooke's arch principle).

**How the definition helps.** A flexible chain cannot resist bending, so its internal force is pure tangential tension balancing downward gravity; inverting the curve vertically reverses the sign of every internal force vector into pure tangential compression along the exact same line of thrust (our own). Handling non-uniform live loads shifts the work to weighted funicular curves (our own).

**Wikipedia:** [Catenary arch](https://en.wikipedia.org/wiki/Catenary_arch), [Catenary](https://en.wikipedia.org/wiki/Catenary). It says: “The 17th-century scientist Robert Hooke wrote: "Ut pendet continuum flexile, sic stabit contiguum rigidum inversum", or, "As hangs a flexible cable so, inverted, stand the touching pieces of an arch." Catenary arches are strong because they redirect the vertical force of gravity into compression forces pressing along the arch's curve.”

**Sources:**

- Robert Hooke, A Description of Helioscopes (1675)
- Jacques Heyman, The Stone Skeleton (1995)

### Golden-ratio weights block Conway's soldiers at row five

**Remember:** Weighting each square by σ<sup>d</sup> where σ² + σ = 1 makes every jump non-increasing and caps total weight below row 5.

*True by definition.* Rank \#13369. MSC 00A08 (Recreational mathematics), 05A05. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Assign a target square weight 1 and every other square at Manhattan distance d weight σ<sup>d</sup>, where σ = (√5 − 1)/2 satisfies σ² + σ = 1; a board's score is the sum of weights of its occupied squares.

**Problem.** No finite sequence of horizontal or vertical peg-solitaire jumps from a half-plane of soldiers can ever place a soldier in the fifth row above the dividing line.

**How the definition helps.** Because σ² + σ = 1, jumping toward the target replaces weights σ<sup>d+2</sup> + σ<sup>d+1</sup> with σ<sup>d</sup> (zero gain), while sideways or backward jumps strictly lose weight; summing the infinite geometric series of the starting half-plane gives exactly 1 for row 5, so any finite starting subset has weight strictly less than 1 and can never reach a target of weight 1.

**Wikipedia:** [Conway's Soldiers](https://en.wikipedia.org/wiki/Conway%27s_Soldiers). It says: “His argument uses a carefully chosen weighting of cells (involving the golden ratio), and he proved that the total weight can only decrease or remain constant. ... when the target square is in the fifth row above the infinite half-plane of soldiers, the starting configuration's score is exactly S<sub>5</sub> = 1 ... it is impossible for any soldier to reach a square in the fifth row after a finite number of moves.”

**Sources:**

- Elwyn R. Berlekamp, John H. Conway, and Richard K. Guy, Winning Ways for Your Mathematical Plays (1982)

### Harmonic brick colorings force box sides to divide evenly

**Remember:** Defining harmonic bricks (each side divides the next) lets cyclic colorings force box sides to be brick multiples.

*True by definition.* Rank \#13416. MSC 00A08 (Recreational mathematics), 05B45. arXiv math.CO, math.HO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A d-dimensional rectangular brick with integer sides a<sub>1</sub> ≤ a<sub>2</sub> ≤ ... ≤ a<sub>d</sub> is harmonic if each side length divides the next (a<sub>1</sub> \| a<sub>2</sub> \| ... \| a<sub>d</sub>).

**Problem.** A harmonic brick can pack a rectangular box completely (even using rotated bricks) if and only if the box dimensions are integer multiples of a permutation of the brick's dimensions (de Bruijn's theorem).

**How the definition helps.** Divisibility lets one color unit cells cyclically by roots of unity or alternating blocks so every placement of the brick has zero net color sum, forcing at least one box side to be a multiple of each brick side sequentially (our own). For non-harmonic bricks (like 2 × 3 in a 5 × 6 box), rotated packings escape this obstruction.

**Wikipedia:** [De Bruijn's theorem](https://en.wikipedia.org/wiki/De_Bruijn%27s_theorem). It says: “According to this theorem, a "harmonic brick" (one in which each side length is a multiple of the next smaller side length) can only be packed into a box whose dimensions are multiples of the brick's dimensions.”

**Sources:**

- N. G. de Bruijn, Filling Boxes with Bricks, American Mathematical Monthly 76 (1969)

### The Tonnetz turns smooth triadic voice leading into lattice flips

**Remember:** Placing major and minor triads as triangles on the Tonnetz turns single-note chord shifts into edge reflections.

*True by definition.* Rank \#13450. MSC 00A65 (Mathematics and music), 20B35. arXiv math.GM, math.HO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Tonnetz is a triangular lattice whose vertices are pitch classes arranged along perfect fifths and major/minor thirds, so major and minor triads appear as dual upright and inverted triangles.

**Problem.** Every parsimonious triadic move that holds two notes fixed and shifts one voice by a semitone or whole step (the neo-Riemannian P, L, and R operations) acts as an edge reflection generating a transitive dihedral group of order 24 on all 24 major and minor triads.

**How the definition helps.** Representing chords geometrically as adjacent faces sharing an edge makes common-tone preservation visible by construction and reduces complex chromatic progressions to group words in P, L, and R (our own). Measuring exact continuous voice-leading distance beyond common tones shifts the work to chord orbifolds (our own).

**Wikipedia:** [Neo-Riemannian theory](https://en.wikipedia.org/wiki/Neo-Riemannian_theory), [Tonnetz](https://en.wikipedia.org/wiki/Tonnetz). It says: “The Riemannian Tonnetz ("tonal grid") is a planar array of pitches along three simplicial axes, corresponding to the three consonant intervals. Major and minor triads are represented by triangles which tile the plane of the Tonnetz. Edge-adjacent triads share two common pitches.”

**Sources:**

- Leonhard Euler, Tentamen novae theoriae musicae (1739)
- Richard Cohn, Neo-Riemannian Operations, Parsimonious Trichords, and their Tonnetz Representations, J. Music Theory 41 (1997)

### Doubly ruled saddle shells are built from straight beams

**Remember:** Sweeping z = xy by two families of straight lines lets doubly curved saddle roofs be framed from straight beams.

*True by definition.* Rank \#13461. MSC 00A67 (Mathematics and architecture), 51N20. arXiv math.MG, math.HO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A surface in ℝ<sup>3</sup> is doubly ruled if through every point of the surface there pass two distinct straight lines lying entirely within the surface.

**Problem.** The hyperbolic paraboloid (z = xy) and hyperboloid of one sheet are doubly ruled curved surfaces, allowing stiff doubly curved architectural shells and cooling towers to be constructed entirely from straight beams or formwork.

**How the definition helps.** Writing the surface as z = xy immediately exhibits the two line rulings (x = c, z = cy) and (y = d, z = dx) through every point (c, d, cd), making straight-element fabrication immediate by construction (our own). Proving that planes, hyperbolic paraboloids, and one-sheet hyperboloids are the only doubly ruled surfaces moves the work to projective quadric classification (our own).

**Wikipedia:** [Ruled surface](https://en.wikipedia.org/wiki/Ruled_surface), [Paraboloid](https://en.wikipedia.org/wiki/Paraboloid). It says: “A surface is doubly ruled if through every one of its points there are two distinct lines that lie on the surface. The hyperbolic paraboloid and the hyperboloid of one sheet are doubly ruled surfaces.”

**Sources:**

- David Hilbert and Stephan Cohn-Vossen, Geometry and the Imagination (1932)
- Dmitry Fuchs and Serge Tabachnikov, Mathematical Omnibus (2007)

### Euclidean division spaces musical beats maximally evenly

**Remember:** Distributing k beats across n pulses by Euclid's remainder step builds maximally even rhythms and scales uniquely.

*True by definition.* Rank \#13504. MSC 00A65 (Mathematics and music), 11A05. arXiv math.HO, cs.DM. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Euclidean rhythm E(k, n) distributes k onsets across n equal time steps by iteratively appending shorter remainder blocks to longer blocks in exact parallel with Euclid's greatest-common-divisor algorithm.

**Problem.** For any 1 ≤ k ≤ n, the Euclidean construction yields a maximally even cyclic spacing of k onsets in n pulses—matching Bresenham's line discretization—and reproduces traditional world timelines and the diatonic scale E(7, 12).

**How the definition helps.** Because each remainder step balances the counts of two adjacent step lengths without ever introducing a third length, evenness is preserved inductively from start to finish (our own). Relating rotations and modes of the resulting pattern shifts the work to necklace symmetries (our own).

**Wikipedia:** [Euclidean rhythm](https://en.wikipedia.org/wiki/Euclidean_rhythm). It says: “The name Euclidean rhythm reflects the fact that these patterns can be obtained by applying a mathematical algorithm, attributed to Euclid, for finding the greatest common divisor of two integers. As proposed by Toussaint, the algorithm spaces rhythmic emphases as nearly equidistantly as possible.”

**Sources:**

- Godfried Toussaint, The Euclidean Algorithm Generates Traditional Musical Rhythms, Proc. BRIDGES (2005)
- John Clough and Jack Douthett, Maximally Even Sets, Journal of Music Theory 35 (1991)

### Retrogradatio cruciata makes sestina stanza cycling a permutation

**Remember:** Encoding sestina end-words by the spiral shuffle (6, 1, 5, 2, 4, 3) makes its 6-stanza return a 6-cycle check.

*True by definition.* Rank \#13535. MSC 00A64 (Mathematics and literature), 05A05. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The sestina stanza rule (retrogradatio cruciata) permutes n end-words from stanza to stanza by pairing outside-in from the bottom: (1, 2, ..., n) ↦ (n, 1, n − 1, 2, ...); for n = 6, this sends 123456 to 615243.

**Problem.** A standard 6-line sestina cycles through all 6 end-word positions without repeating any stanza before returning to 123456 after 6 stanzas, and an n-line generalization (Queneau's n-ina) does so if and only if this spiral permutation is a single n-cycle.

**How the definition helps.** Formulating poetic repetition as an explicit permutation σ ∈ S<sub>n</sub> turns structural completeness into checking whether σ has order n and a single orbit; for n = 6, σ = (1 2 4 5 3 6) is a 6-cycle, while for general n this reduces to 2 generating (ℤ/(2n+1)ℤ)<sup>×</sup>/{±1} (our own).

**Wikipedia:** [Sestina](https://en.wikipedia.org/wiki/Sestina). It says: “Each stanza takes its pattern from a bottom-up pairing of the lines of the preceding stanza (i.e., last and first, then fifth and second, then fourth and third). With the numbers 1 through 6 representing the end-words of the first stanza, this produces 615243 in the second stanza.”

**Sources:**

- Raymond Queneau, Note complémentaire sur la sextine, Subsidia Pataphysica 1 (1965)
- Jacques Roubaud, La sextine, Change 6 (1970)

### BHK proof-constructions explain why constructive logic drops excluded middle

**Remember:** Defining proofs of P → Q as functions from P-proofs to Q-proofs makes modus ponens trivial and blocks P ∨ ¬P.

*True by definition.* Rank \#7542. MSC 00A30 (Philosophy of mathematics), 03F55. arXiv math.LO, math.HO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Brouwer–Heyting–Kolmogorov (BHK) interpretation defines a proof of P ∧ Q as a pair of proofs, of P ∨ Q as a tagged proof of P or Q, of P → Q as a construction converting any proof of P into a proof of Q, and of ¬P as a proof of P → ⊥ (with no proof of ⊥).

**Problem.** Under the BHK interpretation, intuitionistic laws like modus ponens and non-contradiction ¬(P ∧ ¬P) hold by explicit functions, while the law of excluded middle P ∨ ¬P fails in general because it demands a uniform method to decide every proposition.

**How the definition helps.** Treating proofs as concrete mathematical objects (pairs and functions) makes modus ponens simply function evaluation f(⟨a, b⟩) = b(a), while revealing immediately why P ∨ (P → ⊥) cannot be witnessed without deciding P. Formalizing what counts as a valid construction shifts the work to Kleene realizability or type theory (our own).

**Wikipedia:** [Brouwer–Heyting–Kolmogorov interpretation](https://en.wikipedia.org/wiki/Brouwer%E2%80%93Heyting%E2%80%93Kolmogorov_interpretation). It says: “A proof of P → Q is a construction that converts a (hypothetical) proof of P into a proof of Q. ... The formula ¬P is defined as P → ⊥ ... On the other hand, the law of excluded middle P ∨ (¬P) expands to P ∨ (P → ⊥), and in general has no proof.”

**Sources:**

- Arend Heyting, Die intuitionistische Grundlegung der Mathematik (1931)
- Andrey Kolmogorov, Zur Deutung der intuitionistischen Logik, Math. Z. 35 (1932)

### Orthogonal ANOVA splits model output variance into Sobol indices

**Remember:** Requiring each ANOVA subset term to have zero marginal mean makes output variance split additively across inputs.

*True by definition.* Rank \#7743. MSC 00A71 (General theory of mathematical modeling), 62J10, 65C05. arXiv stat.ME, math.ST. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Hoeffding–Sobol functional ANOVA decomposition writes a square-integrable model Y = f(X<sub>1</sub>, …, X<sub>d</sub>) of independent inputs as f<sub>0</sub> + ∑<sub>i</sub> f<sub>i</sub>(X<sub>i</sub>) + ∑<sub>i&lt;j</sub> f<sub>ij</sub>(X<sub>i</sub>, X<sub>j</sub>) + ⋯, where every term f<sub>S</sub> has zero conditional expectation whenever integrated over any single variable in S.

**Problem.** Pairwise L<sup>2-orthogonality</sup> of the subset terms splits the total model variance additively as Var(Y) = ∑<sub>S ≠ ∅</sub> Var(f<sub>S</sub>), so the normalized Sobol sensitivity indices S<sub>S</sub> = Var(f<sub>S</sub>)/Var(Y) are nonnegative, sum to 1, and capture both main effects and exact nonlinear interactions.

**How the definition helps.** Enforcing zero mean along every coordinate kills all cross-terms when squaring and integrating f(X) − f<sub>0</sub>, making global variance accounting a Pythagorean sum for arbitrary nonlinear black-box models. Estimating high-dimensional Sobol indices accurately shifts the work to Monte Carlo or quasi-Monte Carlo pick-freeze sampling and breaks down when inputs are strongly correlated (our own).

**Wikipedia:** [Variance-based sensitivity analysis](https://en.wikipedia.org/wiki/Variance-based_sensitivity_analysis). It says: “Working within a probabilistic framework, it decomposes the variance of the output of the model or system into fractions which can be attributed to inputs or sets of inputs. ... all the terms in the functional decomposition are orthogonal. ... Together, all terms sum to the total variance of the model output.”

**Sources:**

- Ilya M. Sobol, Sensitivity Estimates for Nonlinear Mathematical Models, Math. Modelling Comput. Experiment 1 (1993)
- Andrea Saltelli et al., Global Sensitivity Analysis: The Primer (2008)

### Penrose tensor diagrams turn index contractions into wire topology

**Remember:** Drawing tensors as nodes and contractions as wires erases dummy indices and turns trace laws into topology.

*Makes the theorem clean to state or prove.* Rank \#8968. MSC 00A05 (Mathematics in general), 15A69, 18M10. arXiv math.CT, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Penrose graphical notation represents each multilinear tensor as a node with one open wire per covariant or contravariant index, and represents every index contraction by joining two wires together.

**Problem.** Associativity of tensor contraction, trace cyclicity tr(AB) = tr(BA), and complex tensor-network or Lie-algebra birdtrack identities become planar isotopies of wires without naming or renaming a single dummy index.

**How the definition helps.** Quotienting out arbitrary dummy index labels turns multilinear bookkeeping into wire connectivity, making symmetries and contractions visually immediate (our own). Proving that diagrammatic isotopy captures all algebraic identities faithfully shifts the work to coherence theorems for traced and compact closed monoidal categories (our own).

**Wikipedia:** [Penrose graphical notation](https://en.wikipedia.org/wiki/Penrose_graphical_notation). It says: “In the language of tensor algebra, a particular tensor is associated with a particular shape with many lines projecting upwards and downwards, corresponding to abstract upper and lower indices of tensors respectively. Connecting lines between two shapes corresponds to contraction of indices. One advantage of this notation is that one does not have to invent new letters for new indices.”

**Sources:**

- Roger Penrose, Applications of Negative Dimensional Tensors, in Combinatorial Mathematics and Its Applications (1971)
- Predrag Cvitanović, Group Theory: Birdtracks, Lie's, and Exceptional Groups (2008)

### Conservative extensions add ideal objects without new base theorems

**Remember:** Requiring an extended theory to prove no new base-language sentences guarantees ideal objects preserve consistency.

*True by definition.* Rank \#10061. MSC 00A30 (Philosophy of mathematics), 03F03. arXiv math.LO, math.HO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A theory T<sub>2</sub> extending T<sub>1</sub> is a conservative extension of T<sub>1</sub> if every sentence in the language of T<sub>1</sub> that is provable in T<sub>2</sub> is already provable in T<sub>1</sub>.

**Problem.** Every conservative extension of a consistent theory is automatically consistent, justifying the safe use of convenient new symbols, definitions, or ideal entities (such as classes in NBG over ZF) without altering base-language truth.

**How the definition helps.** If T<sub>2</sub> were inconsistent, it would prove every sentence in the language of T<sub>1</sub> by explosion, contradicting T<sub>1</sub>'s consistency via conservativity in one line. Proving that a rich extension like NBG over ZF or WKL<sub>0</sub> over PRA (for Π<sup>0</sup><sub>2</sub> sentences) actually is conservative carries the proof-theoretic or model-theoretic work (our own).

**Wikipedia:** [Conservative extension](https://en.wikipedia.org/wiki/Conservative_extension). It says: “More formally stated, a theory T<sub>2</sub> is a (proof theoretic) conservative extension of a theory T<sub>1</sub> if every theorem of T<sub>1</sub> is a theorem of T<sub>2</sub>, and any theorem of T<sub>2</sub> in the language of T<sub>1</sub> is already a theorem of T<sub>1</sub>. ... Note that a conservative extension of a consistent theory is consistent.”

**Sources:**

- Joseph R. Shoenfield, Mathematical Logic (1967)

### Self-similar inflation rules force Penrose tilings to be aperiodic

**Remember:** Matching rules forcing unique inflation into larger copies make any translational period shrink forever.

*True by definition.* Rank \#11349. MSC 00A66 (Mathematics and visual arts), 52C23. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Penrose tiling is a plane tiling by two tile shapes (such as kites and darts or fat and thin rhombi) subject to local matching rules that force every valid tiling to compose uniquely into a larger rescaled Penrose tiling (inflation).

**Problem.** Every valid Penrose tiling covers the plane with local fivefold rotational symmetries yet admits no nonzero translational period (it is strictly aperiodic).

**How the definition helps.** If a tiling had a nonzero period vector v, uniqueness of composition would force v to remain a period of arbitrarily inflated tilings whose tiles grow larger than \|v\|, an immediate contradiction (our own). Proving that the local edge-matching rules actually force unique composition carries the combinatorial work (our own).

**Wikipedia:** [Penrose tiling](https://en.wikipedia.org/wiki/Penrose_tiling). It says: “The Penrose tilings are obtained by constraining the ways in which these shapes are allowed to fit together in a way that avoids periodic tiling. ... Penrose tilings are self-similar: they may be converted to equivalent Penrose tilings with different sizes of tiles, using processes called inflation and deflation.”

**Sources:**

- Roger Penrose, The Role of Aesthetics in Pure and Applied Mathematical Research, Bull. IMA 10 (1974)
- N. G. de Bruijn, Algebraic Theory of Penrose's Non-Periodic Tilings of the Plane, Indag. Math. 43 (1981)

### Quotienting chord tuples by permutations creates a voice-leading orbifold

**Remember:** Quotienting chord tuples T<sup>n</sup> by permutations S<sub>n</sub> turns efficient voice leading into orbifold shortest paths.

*Makes the theorem clean to state or prove.* Rank \#13248. MSC 00A65 (Mathematics and music), 57R18. arXiv math.GT, math.HO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The chord space for n-note chords is the orbifold T<sup>n</sup> / S<sub>n</sub> obtained by quotienting the n-torus of ordered pitch classes by the symmetric group S<sub>n</sub> that forgets which voice plays which note.

**Problem.** Minimal voice-leading between unordered chords corresponds directly to geodesic paths in T<sup>n</sup> / S<sub>n</sub> (a Möbius strip for dyads and a twisted triangular prism for triads), explaining why nearly symmetrical chords sit near the center with efficient connections to many keys.

**How the definition helps.** Passing to the symmetric quotient identifies all voice-crossings and re-orderings of the same chord automatically, turning voice-leading optimization into Euclidean geometry with mirror boundaries (our own). Choosing the right norm (L<sup>1</sup> vs L<sup>2</sup>) on paths carries the musical modeling nuances (our own).

**Wikipedia:** [Orbifold](https://en.wikipedia.org/wiki/Orbifold). It says: “Tymoczko models musical chords consisting of n notes, which are not necessarily distinct, as points in the orbifold T<sup>n</sup>/S<sub>n</sub> – the space of n unordered points (not necessarily distinct) in the circle, realized as the quotient of the n-torus T<sup>n</sup> (the space of n ordered points on the circle) by the symmetric group S<sub>n</sub>.”

**Sources:**

- Dmitri Tymoczko, The Geometry of Musical Chords, Science 313 (2006)
- Dmitri Tymoczko, A Geometry of Music (2011)

### Dimension labels preserve unit arithmetic

**Remember:** Treating base dimensions as 1D real vector spaces makes unit changes automatic isomorphisms of quantity arithmetic.

*True by definition.* Rank \#13493. MSC 00A79 (Physics). arXiv math-ph. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Each base dimension, such as length or time, is a one-dimensional real vector space, and a unit is a basis vector of it. A derived dimension is a list of integer powers of the base dimensions. A quantity of a derived dimension is a number times the product of the base units raised to those powers.

**Problem.** Two choices of base units give isomorphic arithmetic on quantities. The change preserves addition within a dimension and multiplication across dimensions.

**How the definition helps.** A change of base units multiplies the number of a quantity by the conversion factors raised to its dimension's powers (our own). All numbers of one dimension get the same factor, so sums within a dimension are preserved (our own). The factor for a product is the product of the factors, because dimension powers add, so products are preserved too (our own).

**Paper or page:** [Measurand Spaces and Dimensioned Hamiltonian Mechanics](https://arxiv.org/abs/2208.08893). It says: “are related by a type-preserving isomorphism of typed fields.”

**Sources:**

- [Carlos Zapata-Carratala, Measurand Spaces and Dimensioned Hamiltonian Mechanics](https://arxiv.org/abs/2208.08893)

### Base system RCA<sub>0</sub> calibrates the exact axioms behind theorems

**Remember:** Fixing the computable base system RCA<sub>0</sub> calibrates the exact set-existence axioms equivalent to ordinary theorems.

*Makes the theorem clean to state or prove.* Rank \#8198. MSC 00A30 (Philosophy of mathematics), 03B30. arXiv math.LO, math.HO. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** RCA<sub>0</sub> (Recursive Comprehension Axiom) is the fragment of second-order arithmetic combining Robinson arithmetic, Σ<sup>0</sup><sub>1</sub> induction, and Δ<sup>0</sup><sub>1</sub> comprehension, capturing computable sets and functions.

**Problem.** Over the weak base system RCA<sub>0</sub>, most theorems of classical analysis, algebra, and combinatorics reverse to—are provably equivalent to—one of a few canonical set-existence axioms (such as WKL<sub>0</sub> or ACA<sub>0</sub>).

**How the definition helps.** Calibration requires a base theory strong enough to state real numbers, continuous functions, and countable structures yet too weak to prove non-computable existence theorems; RCA<sub>0</sub> hits that exact threshold so proving S ⇒ T and T ⇒ S pins down a theorem's logical strength (our own). Carrying out each reversal requires coding combinatorial or analytic constructions computably (our own).

**Wikipedia:** [Reverse mathematics](https://en.wikipedia.org/wiki/Reverse_mathematics). It says: “In reverse mathematics, one starts with a framework language and a base theory—a core axiom system—that is too weak to prove most of the theorems one might be interested in, but still powerful enough to develop the definitions necessary to state these theorems. ... The subsystem RCA<sub>0</sub> is the one most commonly used as a base system for reverse mathematics.”

**Sources:**

- Harvey M. Friedman, Some Systems of Second Order Arithmetic and Their Use, Proc. ICM Vancouver (1975)
- Stephen G. Simpson, Subsystems of Second Order Arithmetic (1999)
