### Explicit postulates turn geometric truth into finite deduction

**Remember:** Isolating five explicit postulates and common notions turns geometry from empirical rules into deductive proof.

*Makes the theorem clean to state or prove.* Rank \#2591. MSC 01A05 (General histories, source books), 51M05. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In Euclid's Elements (c. 300 BCE), a mathematical theory is organized as a deductive system starting from explicitly listed definitions, common notions, and geometric postulates, from which every subsequent proposition must be derived by logical inference alone.

**Problem.** Complex plane, solid, and number-theoretic theorems — from the Pythagorean theorem to the infinitude of primes — become verifiable by finite chains of deductions without appeal to measurement or authority.

**How the definition helps.** Listing the unproved starting assumptions explicitly makes every proof checkable step by step and pinpoints exactly which results depend on the fifth (parallel) postulate (our own). The hard work shifts to discovering auxiliary constructions and intermediate lemmas linking the postulates to deep theorems (our own).

**Wikipedia:** [Euclid's Elements](https://en.wikipedia.org/wiki/Euclid%27s_Elements). It says: “The Elements is the oldest extant large-scale deductive treatment of mathematics. Drawing on the works of earlier mathematicians such as Hippocrates of Chios, Eudoxus of Cnidus, and Theaetetus, the Elements is a collection in 13 books of definitions, postulates, geometric constructions, and theorems with their proofs that covers plane and solid Euclidean geometry, elementary number theory, and incommensurability.”

**Sources:**

- Euclid, Elements, translated by Thomas L. Heath (1908)
- John Stillwell, Mathematics and Its History (2010)

### Cartesian coordinates turn geometric loci into equations

**Remember:** Labeling each plane point by signed distances (x, y) from fixed axes turns curves and intersections into algebra.

*Makes the theorem clean to state or prove.* Rank \#2921. MSC 01A45 (History of mathematics in the 17th century), 51N20, 97A30. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Introduced by René Descartes (La Géométrie, 1637) and Pierre de Fermat, a Cartesian coordinate system identifies each point in the plane with an ordered pair (x, y) of signed distances from two fixed perpendicular oriented axes meeting at the origin.

**Problem.** Every geometric curve defined by distance or incidence conditions becomes an equation f(x, y) = 0, so finding intersections of lines and conics reduces to solving simultaneous polynomial equations.

**How the definition helps.** Distance squared becomes (x<sub>1</sub> − x<sub>2</sub>)<sup>2</sup> + (y<sub>1</sub> − y<sub>2</sub>)<sup>2</sup> by Pythagoras, turning ruler-and-compass loci (lines, circles, conics) into degree-1 and degree-2 polynomials immediately (our own). Geometric construction proofs then become uniform algebraic elimination, classifying all curves by polynomial degree rather than bespoke synthetic tricks (our own).

**Wikipedia:** [Cartesian coordinate system](https://en.wikipedia.org/wiki/Cartesian_coordinate_system). It says: “Cartesian coordinates are named for René Descartes, whose invention thereof in the 17th century revolutionized mathematics by allowing the expression of problems of geometry in terms of algebra and calculus.”

**Sources:**

- René Descartes, La Géométrie (1637)
- Carl B. Boyer, History of Analytic Geometry (1956)

### Inductive closure reduces infinite universal claims to two checks

**Remember:** Defining ℕ as generated from a base element by successor turns proving P(n) for all n into checking base and step.

*True by definition.* Rank \#3045. MSC 01A05 (General histories, source books), 03F30. arXiv math.HO, math.LO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In mathematical induction — traced across historical sourcebooks from Francesco Maurolico (1575) and Blaise Pascal (1654) to Giuseppe Peano (1889) — the natural numbers are characterized as the smallest set containing an initial number and closed under the successor operation k ↦ k + 1.

**Problem.** Any property P(n) that holds at a base index n = 0 (or n = 1) and passes from every k to k + 1 holds simultaneously for all infinitely many natural numbers.

**How the definition helps.** Because ℕ is defined as the minimal set containing the base element and closed under k ↦ k + 1, the truth set {n ∈ ℕ : P(n)} satisfies both closure conditions and must therefore equal all of ℕ (our own). All domain difficulty shifts into formulating a sharp enough induction hypothesis P(k) so that the single step P(k) ⇒ P(k + 1) goes through (our own).

**Wikipedia:** [Mathematical induction](https://en.wikipedia.org/wiki/Mathematical_induction). It says: “Mathematical induction is a method for proving that a statement P(n) is true for every natural number n, that is, that the infinitely many cases P(0), P(1), P(2), P(3), … all hold. This is done by first proving a simple case, then also showing that if we assume the claim is true for a given case, then the next case is also true.”

**Sources:**

- Blaise Pascal, Traité du triangle arithmétique (1654)
- Victor J. Katz, A History of Mathematics: An Introduction (2009)

### Positional place value makes casting out nines immediate

**Remember:** Writing each integer as ∑ d<sub>k</sub> 10<sup>k</sup> with placeholder zero makes every power 10<sup>k</sup> ≡ 1 (mod 9), so digit sums match.

*True by definition.* Rank \#3533. MSC 01A35 (History of mathematics in Late Antiquity and medieval Europe), 11A63, 97A30. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In base-b positional notation, each digit position carries a fixed power b<sup>k</sup> and zero marks an empty place, so a numeral represents the finite sum ∑ d<sub>k</sub> b<sup>k</sup> with 0 ≤ d<sub>k</sub> &lt; b. In base 10 (the Hindu–Arabic system brought to Europe in Fibonacci's Liber Abaci), each symbol's value depends on both the digit and its place.

**Problem.** Every nonnegative integer leaves the same remainder modulo 9 as the sum of its base-10 digits, and multi-digit addition and multiplication reduce to local single-digit tables with carries.

**How the definition helps.** Because the value is defined as ∑ d<sub>k</sub> 10<sup>k</sup> and 10 ≡ 1 (mod 9), every place weight satisfies 10<sup>k</sup> ≡ 1 (mod 9), so replacing each 10<sup>k</sup> by 1 leaves the remainder unchanged (our own). Likewise, linearity of sums and distributivity over powers of 10 isolate carries to adjacent columns (our own). The historical leap was replacing additive tallies with a placeholder zero and fixed place weights.

**Wikipedia:** [Positional notation](https://en.wikipedia.org/wiki/Positional_notation). It says: “Positional notation, also known as place-value notation, is the property of a numeral system that the value represented by each symbol in a written numeral depends not only on its appearance but also on its position. Each symbol fits in a specific place or position, representing a power of a fixed base.”

**Sources:**

- Leonardo of Pisa (Fibonacci), Liber Abaci (1202)
- Georges Ifrah, The Universal History of Numbers (1998)

### Euler's totient counts mod-n units and powers Euler's theorem

**Remember:** Defining φ(n) as \|(ℤ/nℤ)<sup>×\|</sup>, the count of coprimes up to n, makes a<sup>φ(n)</sup> ≡ 1 (mod n) follow by Lagrange.

*True by definition.* Rank \#3642. MSC 01A75 (Collected or selected works; reprintings or translations of classics), 11A25, 97F60. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Euler's totient function φ(n) — named and systematized in Carl Friedrich Gauss's Disquisitiones Arithmeticae (1801) — counts the positive integers k ≤ n satisfying gcd(k, n) = 1, i.e., the order of the multiplicative unit group (ℤ/nℤ)<sup>×</sup>.

**Problem.** For every integer a coprime to n, a<sup>φ(n)</sup> ≡ 1 (mod n) (Euler's theorem, generalizing Fermat's little theorem), and φ is multiplicative: φ(mn) = φ(m)φ(n) whenever gcd(m, n) = 1.

**How the definition helps.** Because the φ(n) coprime residues form a finite group under multiplication mod n, multiplying that entire set by a merely permutes it, so cancelling the product of all totatives yields a<sup>φ(n)</sup> ≡ 1 (mod n) in two lines — a direct instance of Lagrange's theorem (our own). Multiplicativity then follows immediately from the Chinese remainder isomorphism (ℤ/mnℤ)<sup>×</sup> ≅ (ℤ/mℤ)<sup>×</sup> × (ℤ/nℤ)<sup>×</sup> (our own).

**Wikipedia:** [Euler's totient function](https://en.wikipedia.org/wiki/Euler%27s_totient_function), [Disquisitiones Arithmeticae](https://en.wikipedia.org/wiki/Disquisitiones_Arithmeticae). It says: “In number theory, Euler's totient function counts the positive integers up to a given integer n that are relatively prime to n. This function gives the order of the multiplicative group of integers modulo n (the group of units of the ring ℤ/nℤ).”

**Sources:**

- Carl Friedrich Gauss, Disquisitiones Arithmeticae (1801)
- Leonhard Euler, Theoremata arithmetica nova methodo demonstrata (1763)

### Zero and signed numbers unify quadratic solving

**Remember:** Defining zero as a − a and negative debts as genuine numbers closes subtraction and yields one quadratic formula.

*Makes the theorem clean to state or prove.* Rank \#4383. MSC 01A32 (History of Indian mathematics), 11A05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In the Brāhmasphuṭasiddhānta (628 CE), Brahmagupta defines zero (śūnya) as the difference of equal quantities and treats positive numbers (fortunes), negative numbers (debts), and zero as full numbers governed by explicit addition, subtraction, multiplication, and sign rules.

**Problem.** Subtraction is everywhere defined on integers, and every quadratic equation ax<sup>2</sup> + bx = c collapses into one general solution rule rather than separate positive-coefficient cases.

**How the definition helps.** Once zero and negative numbers are first-class operands rather than missing quantities, moving terms across an equation never fails and negative discriminants or coefficients need no separate taxonomy (our own). The work moved into stating consistent sign rules — notably that the product of two negatives is positive — so distributivity holds uniformly (our own).

**Wikipedia:** [Brahmagupta](https://en.wikipedia.org/wiki/Brahmagupta). It says: “The Brāhmasphuṭasiddhānta is the earliest known text to treat zero as a number in its own right, rather than as simply a placeholder digit in representing another number.”

**Sources:**

- Brahmagupta, Brāhmasphuṭasiddhānta (628 CE), Chapter 18
- Kim Plofker, Mathematics in India (2009)

### Euler's graph abstraction solves Königsberg by vertex parity

**Remember:** Keeping only landmasses as vertices and bridges as edges makes any single-pass walk need at most two odd vertices.

*True by definition.* Rank \#5070. MSC 01A50 (History of mathematics in the 18th century), 05C45. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In Leonhard Euler's 1736 solution to the Seven Bridges of Königsberg, all geometric shapes, lengths, and internal paths within each landmass are discarded, retaining only a finite set of vertices (landmasses) and edges (bridges) with the degree (incident edge count) of each vertex.

**Problem.** A connected bridge network admits a walk crossing every bridge exactly once only if at most two landmasses have an odd number of bridges; hence Königsberg's four odd-degree landmasses have no such walk.

**How the definition helps.** Once internal routes are quotiented out, every intermediate visit to a vertex consumes one incoming edge and one outgoing edge — an even count — so only the start and end vertices can have odd degree (our own). Counting degrees (3, 3, 3, 5) settles the puzzle in one glance and founds combinatorial graph theory (our own).

**Wikipedia:** [Seven Bridges of Königsberg](https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg). It says: “Euler first pointed out that the choice of route inside each land mass is irrelevant and that the only important feature of a route is the sequence of bridges crossed. This allowed him to reformulate the problem in abstract terms (laying the foundations of graph theory).”

**Sources:**

- Leonhard Euler, Solutio problematis ad geometriam situs pertinentis, Commentarii Academiae Scientiarum Petropolitanae (1736/1741)
- Norman L. Biggs, E. Keith Lloyd, and Robin J. Wilson, Graph Theory 1736–1936 (1976)

### The Archimedean axiom makes exhaustion prove exact equality

**Remember:** Requiring some integer multiple na &gt; b rules out infinitesimals, forcing magnitudes within every ε &gt; 0 to agree.

*Rules out counterexamples.* Rank \#5680. MSC 01A20 (History of Greek and Roman mathematics), 26A03. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Tune the Quantifier Scope.

**Definition.** The Archimedean property (Eudoxus in Elements V Def. 4; Axiom V of Archimedes's On the Sphere and Cylinder) requires that for any two positive magnitudes x and y, there exists a positive integer n such that n x &gt; y.

**Problem.** If two magnitudes A and B satisfy \|A − B\| &lt; ε for every positive magnitude ε — as in the method of exhaustion using inscribed and circumscribed polygons — then A = B.

**How the definition helps.** If A ≠ B, then \|A − B\| &gt; 0 cannot be strictly smaller than every positive threshold: repeated halving starting from any bound eventually drops below \|A − B\| precisely because the Archimedean property forces 2<sup>n</sup> \|A − B\| to surpass the initial excess for some n (our own). The axiom banishes nonzero infinitesimals that would otherwise break double reductio ad absurdum (our own).

**Wikipedia:** [Archimedean property](https://en.wikipedia.org/wiki/Archimedean_property), [Method of exhaustion](https://en.wikipedia.org/wiki/Method_of_exhaustion). It says: “The property, as typically construed, states that given two positive numbers x and y, there is a positive integer n such that nx &gt; y. Roughly speaking, it is the property of having no infinitely large or infinitely small elements.”

**Sources:**

- Archimedes, On the Sphere and Cylinder (c. 225 BCE), Book I, Assumption 5
- Euclid, Elements (c. 300 BCE), Book V, Definition 4 and Book X, Proposition 1

### Symbolic parameters prove Vieta's root formulas in one sweep

**Remember:** Using letters for known coefficients lets one expansion of ∏(x − r<sub>i</sub>) prove Vieta's root sums for all equations.

*Makes the theorem clean to state or prove.* Rank \#6281. MSC 01A40 (History of mathematics in the 15th and 16th centuries, Renaissance), 12D10. arXiv math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Viète's Isagoge (1591), algebra shifts from numerical examples (logistica numerosa) to symbolic parameters (logistica speciosa), representing both unknowns and unspecified known coefficients by letters in a general polynomial a<sub>0</sub> x<sup>n</sup> + a<sub>1</sub> x<sup>n−1</sup> + ··· + a<sub>n</sub>.

**Problem.** For any degree-n polynomial with roots r<sub>1</sub>, ..., r<sub>n</sub>, the kth elementary symmetric sum of the roots equals (−1)<sup>k</sup> a<sub>k</sub> / a<sub>0</sub> (Vieta's formulas).

**How the definition helps.** Writing general coefficients as symbols lets one equate a<sub>0</sub> x<sup>n</sup> + ··· + a<sub>n</sub> with the factored product a<sub>0</sub> (x − r<sub>1</sub>)···(x − r<sub>n</sub>) once and for all (our own). Expanding the product and matching the coefficient of each power x<sup>n−k</sup> yields all n root–coefficient identities in one stroke, whereas numerical equations hid the symmetric pattern (our own).

**Wikipedia:** [Vieta's formulas](https://en.wikipedia.org/wiki/Vieta%27s_formulas), [François Viète](https://en.wikipedia.org/wiki/Fran%C3%A7ois_Vi%C3%A8te). It says: “Every polynomial P(x) = a<sub>0</sub> x<sup>n</sup> + a<sub>1</sub> x<sup>n−1</sup> + ··· + a<sub>n</sub> of degree n over an integral domain R factors uniquely, up to the order of the factors, as P(x) = a<sub>0</sub> (x − r<sub>1</sub>)···(x − r<sub>n</sub>), where the r<sub>i</sub> belong to an algebraically closed field containing R.”

**Sources:**

- François Viète, In artem analyticem isagoge (1591)
- François Viète, De aequationum recognitione et emendatione (1615)

### Fair expectation solves the problem of points by one-step averaging

**Remember:** Defining a fair share as the mean of the two next-round shares solves the interrupted game by Pascal's triangle.

*True by definition.* Rank \#6390. MSC 01A45 (History of mathematics in the 17th century), 60A05. arXiv math.HO, math.PR. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the 1654 Pascal–Fermat correspondence on the problem of points, the fair value E(r, s) of a player needing r more wins while the opponent needs s more wins (in a fair coin-flip game) is defined recursively as the midpoint E(r, s) = (E(r − 1, s) + E(r, s − 1)) / 2 with boundary values E(0, s) = 1 and E(r, 0) = 0.

**Problem.** The fair division of stakes in any interrupted match equals the tail binomial sum 2<sup>−(r+s−1)</sup> ∑<sub>k=r</sub><sup>r+s−1</sup> C(r + s − 1, k), matching Fermat's enumeration of future games.

**How the definition helps.** Defining fair share by one-step expectation turns equity into a linear boundary-value recurrence on the grid (r, s), which immediately matches Pascal's triangle and yields the unique stake split by backward induction from r = 0 and s = 0 (our own). That definition shifted probability from static counting of equiprobable cases to the recursive calculus of expected value (our own).

**Wikipedia:** [Problem of points](https://en.wikipedia.org/wiki/Problem_of_points). It says: “One of the famous problems that motivated the beginnings of modern probability theory in the 17th century, it led Blaise Pascal to the first explicit reasoning about what today is known as an expected value. Now suppose that the game is interrupted by external circumstances before either player has achieved victory. How does one then divide the pot fairly?”

**Sources:**

- Blaise Pascal and Pierre de Fermat, Correspondence of July–October 1654
- Ian Hacking, The Emergence of Probability (1975)

### Oresme's velocity graph proves the mean speed theorem by area

**Remember:** Graphing velocity vertically over time turns the Merton mean speed theorem into triangle-equals-rectangle.

*True by definition.* Rank \#7014. MSC 01A35 (History of mathematics in Late Antiquity and medieval Europe), 26A06. arXiv math.HO, math.CA. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In Nicole Oresme's Tractatus de configurationibus qualitatum et motuum (c. 1350), a changing quality or motion is represented as a two-dimensional geometric figure whose horizontal base (longitude) is time and whose vertical height (latitude) at each point is instantaneous speed, so total area represents total distance.

**Problem.** A body accelerating uniformly from rest over a time interval travels the exact same distance as a body moving at a constant speed equal to half the final velocity (the Merton mean speed theorem).

**How the definition helps.** Uniform acceleration draws a straight slanted roof, making the velocity figure a right triangle of base T and height v (our own). Slicing off the top half-triangle above height v/2 and rotating it by 180° fits it congruently into the empty lower corner, forming a rectangle of base T and height v/2 with identical area in one visual step (our own).

**Wikipedia:** [Nicole Oresme](https://en.wikipedia.org/wiki/Nicole_Oresme), [Mean speed theorem](https://en.wikipedia.org/wiki/Mean_speed_theorem). It says: “He shows that his method of figuring the latitude of forms is applicable to the movement of a point, on condition that the time is taken as longitude and the speed as latitude; quantity is, then, the space covered in a given time.”

**Sources:**

- Nicole Oresme, Tractatus de configurationibus qualitatum et motuum (c. 1350)
- Marshall Clagett, Nicole Oresme and the Medieval Geometry of Qualities and Motions (1968)

### Marking multiples up to √N makes the sieve of Eratosthenes certify all primes

**Remember:** Marking multiples of every prime p ≤ √N by stride p leaves all primes up to N without any trial division.

*True by definition.* Rank \#7126. MSC 01A20 (History of Greek and Roman mathematics), 11A41. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The sieve of Eratosthenes (3rd century BCE) defines the composite integers up to N operationally by stepping through each unmarked number p ≤ √N and marking all proper multiples 2p, 3p, ... (or p<sup>2</sup> + kp) up to N.

**Problem.** Once multiples of every prime p ≤ √N are marked, the surviving unmarked integers in 2..N are guaranteed to be the exact set of primes up to N, computed using only addition in O(N log log N) operations.

**How the definition helps.** Every composite integer n ≤ N factors as a · b with min(a, b) ≤ √N, so its smallest prime divisor p satisfies p ≤ √N and crosses n off when p is sieved (our own). Stepping by constant stride p eliminates trial division completely, turning primality testing across a range into simple additive marking (our own).

**Wikipedia:** [Sieve of Eratosthenes](https://en.wikipedia.org/wiki/Sieve_of_Eratosthenes). It says: “In mathematics, the sieve of Eratosthenes is an ancient algorithm for finding all prime numbers up to any given limit. Once all the multiples of each discovered prime have been marked as composites, the remaining unmarked numbers are primes.”

**Sources:**

- Nicomachus of Gerasa, Introduction to Arithmetic (c. 100 CE)
- G. H. Hardy and E. M. Wright, An Introduction to the Theory of Numbers (1938)

### The complex plane turns plane rotations into multiplication

**Remember:** Identifying a + bi with (a, b) makes multiplication scale lengths and add angles, turning rotations into products.

*True by definition.* Rank \#7652. MSC 01A50 (History of mathematics in the 18th century), 30A05. arXiv math.HO, math.CV. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Formulated geometrically by Caspar Wessel (1797), Jean-Robert Argand (1806), and Gauss, the complex plane identifies each complex number a + bi with the point (a, b) in ℝ<sup>2</sup>, with real axis horizontally, imaginary axis vertically, modulus r = √(a<sup>2</sup> + b<sup>2</sup>), and argument θ.

**Problem.** Multiplying by a unit complex number cos θ + i sin θ rotates the entire plane counterclockwise by angle θ, and the n-th roots of unity form the vertices of a regular n-gon on the unit circle.

**How the definition helps.** In polar coordinates z = r(cos θ + i sin θ), complex multiplication multiplies moduli and adds arguments (our own). Hence multiplication by a unit complex number preserves every distance while shifting every angle by θ, and solving z<sup>n</sup> = 1 immediately divides 2π into n equal angles around the unit circle (our own).

**Wikipedia:** [Complex plane](https://en.wikipedia.org/wiki/Complex_plane). It says: “The multiplication of two complex numbers can be expressed more easily in polar coordinates: the magnitude or modulus of the product is the product of the two absolute values, or moduli, and the angle or argument of the product is the sum of the two angles, or arguments. In particular, multiplication by a complex number of modulus 1 acts as a rotation.”

**Sources:**

- Caspar Wessel, Om Directionens analytiske Betegning (1797/1799)
- Jean-Robert Argand, Essai sur une manière de représenter les quantités imaginaires (1806)

### Stevin's decimal fractions unify fraction arithmetic with whole numbers

**Remember:** Extending base-10 place value to negative powers 10<sup>−k</sup> reduces fraction arithmetic to integer algorithms.

*True by definition.* Rank \#7776. MSC 01A40 (History of mathematics in the 15th and 16th centuries, Renaissance), 11A63. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In Simon Stevin's De Thiende (1585), positional base-10 notation is extended across a units separator to negative powers of ten, representing terminating decimal fractions as finite sums ∑ d<sub>k</sub> 10<sup>k</sup> over positive, zero, and negative integers k.

**Problem.** Adding, subtracting, multiplying, dividing, and extracting roots of decimal fractions requires no common-denominator conversions — the exact same carry-and-shift integer algorithms work unchanged.

**How the definition helps.** Multiplying any terminating decimal by 10<sup>m</sup> shifts it to an ordinary integer without changing its digit sequence, so every ring operation on decimal fractions reduces directly to integer arithmetic followed by placing the separator (our own). Stevin's uniform place-value convention also paved the way for representing arbitrary real numbers as infinite decimal expansions (our own).

**Wikipedia:** [De Thiende](https://en.wikipedia.org/wiki/De_Thiende). It says: “De Thiende, published in 1585 in the Dutch language by Simon Stevin, is remembered for extending positional notation to the use of decimals to represent fractions. Stevin introduced the decimal separator ⓪ between integer and fractional parts of a decimal number, calling it the "commencement".”

**Sources:**

- Simon Stevin, De Thiende / La Disme (1585)
- Dirk J. Struik, The Principal Works of Simon Stevin, Vol. IIA (1958)

### Infinite alternating subtraction proves incommensurability

**Remember:** Commensurable lengths share a common unit u, so any endless Euclidean subtraction proves their ratio is irrational.

*True by definition.* Rank \#8251. MSC 01A20 (History of Greek and Roman mathematics), 11J70. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In Euclid's Elements Book X, two positive magnitudes a and b are commensurable if both are integer multiples of a common measure g (a = mg, b = ng); otherwise they are incommensurable. Alternating subtraction (anthyphairesis) repeatedly subtracts the smaller magnitude from the larger.

**Problem.** If alternating subtraction on two positive magnitudes never terminates (as for the diagonal and side of a regular pentagon or square), then those magnitudes are incommensurable (their ratio is irrational).

**How the definition helps.** Any common measure g of a and b also measures a − b, so every remainder stays a positive integer multiple of g (our own). If a and b were commensurable, those integer multiples would strictly decrease and hit zero in finitely many steps; thus a self-similar geometric step that reproduces the same ratio forever proves irrationality immediately (our own).

**Wikipedia:** [Euclidean algorithm](https://en.wikipedia.org/wiki/Euclidean_algorithm), [Commensurability (mathematics)](https://en.wikipedia.org/wiki/Commensurability_%28mathematics%29). It says: “Euclid's algorithm can be applied to real numbers, as described by Euclid in Book 10 of his Elements. The goal of the algorithm is to identify a real number g such that two given real numbers, a and b, are integer multiples of it: a = mg and b = ng, where m and n are integers.”

**Sources:**

- Euclid, Elements (c. 300 BCE), Book X, Propositions 1–2
- David H. Fowler, The Mathematics of Plato's Academy (1987)

### Restoration and balancing reduce all quadratics to six forms

**Remember:** Transposing negatives (al-jabr) and merging like terms (al-muqābala) reduces every quadratic to six standard forms.

*True by definition.* Rank \#8871. MSC 01A30 (History of mathematics in the Golden Age of Islam), 12D05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** In Al-Khwarizmi's Al-Jabr (c. 820 CE), every linear or quadratic equation is normalized using two primitive operations: restoration (al-jabr), eliminating subtracted terms by adding them to both sides, and balancing (al-muqābala), combining like terms of squares (x<sup>2</sup>), roots (x), and numbers (c) on opposite sides.

**Problem.** Every quadratic equation with positive coefficients and positive solutions reduces to one of six canonical forms (three monomial-pair forms and three trinomial forms), each solved by a single geometric completing-the-square rule.

**How the definition helps.** By normalizing away subtracted and duplicate terms first, Al-Khwarizmi collapses infinitely many ad hoc word-problem equations into six fixed templates (our own). Each trinomial template then matches one fixed square-dissection proof, separating algebraic simplification from root extraction (our own).

**Wikipedia:** [Al-Jabr](https://en.wikipedia.org/wiki/Al-Jabr). It says: “It also introduced the fundamental concepts of "restoration" or "completion" (al-jabr), meaning the transposition of terms to the other side of an equation by subtraction, and "reduction" or "balancing" (muqābalah), the cancellation of like terms on both sides.”

**Sources:**

- Muhammad ibn Musa al-Khwarizmi, Al-Kitāb al-mukhtaṣar fī ḥisāb al-jabr wal-muqābala (c. 820 CE)
- Victor J. Katz, A History of Mathematics (2009)

### Averaging x and S/x makes Babylonian square roots converge quadratically

**Remember:** Averaging x and S/x makes the error (x<sub>n+1</sub> − √S) equal (x<sub>n</sub> − √S)<sup>2</sup> / (2x<sub>n</sub>), doubling digits each step.

*True by definition.* Rank \#8966. MSC 01A17 (History of Babylonian mathematics), 65D15. arXiv math.HO, math.NA. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** In the Babylonian (Heron) square-root method — reflected in the six-decimal-digit approximation to √2 on Old Babylonian tablet YBC 7289 — an estimate x &gt; 0 of √S is updated to the arithmetic mean x<sub>n+1</sub> = (x<sub>n</sub> + S / x<sub>n</sub>) / 2 of the two sides of a rectangle of area S.

**Problem.** Starting from any positive guess, the sequence decreases monotonically to √S after the first step and roughly doubles the number of accurate digits at every iteration.

**How the definition helps.** Subtracting √S from the midpoint gives x<sub>n+1</sub> − √S = (x<sub>n</sub> − √S)<sup>2</sup> / (2x<sub>n</sub>) ≥ 0 by direct algebra, proving both that every iterate from x<sub>1</sub> onward exceeds √S and that the error squares at every step (our own). Just three iterations from 3/2 already reproduce the exact sexagesimal value 1;24,51,10 on YBC 7289 (our own).

**Wikipedia:** [YBC 7289](https://en.wikipedia.org/wiki/YBC_7289), [Square root algorithms](https://en.wikipedia.org/wiki/Square_root_algorithms). It says: “YBC 7289 is a Babylonian clay tablet notable for containing an accurate sexagesimal approximation to the square root of 2, the length of the diagonal of a unit square. This number is given to the equivalent of six decimal digits, "the greatest known computational accuracy ... in the ancient world".”

**Sources:**

- David Fowler and Eleanor Robson, Square Root Approximations in Old Babylonian Mathematics: YBC 7289 in Context, Historia Mathematica (1998)
- Otto Neugebauer, The Exact Sciences in Antiquity (1957)

### Signed counting rods unify linear column elimination

**Remember:** Coding gains and losses as red and black rods lets fangcheng column elimination run with no sign-case splits.

*Makes the theorem clean to state or prove.* Rank \#9363. MSC 01A25 (History of Chinese mathematics), 15A06. arXiv math.HO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In Chapter 8 (Fangcheng) of The Nine Chapters on the Mathematical Art and Liu Hui's commentary, linear system coefficients are arranged in columns of red rods for positive numbers (zheng) and black rods for negative numbers (fu), with uniform sign rules for adding and subtracting entries.

**Problem.** Every non-degenerate n × n linear system can be triangulated by a single uniform column-elimination procedure (fangcheng), regardless of whether intermediate subtractions cross below zero.

**How the definition helps.** Admitting negative rod entries removes the barrier that subtraction fails when the subtrahend exceeds the minuend, so eliminating a leading coefficient always succeeds by subtracting a multiple of one column from another (our own). The work shifts from separate positive-only case analyses to one sign-cancellation rule (zhengfu shu) applied entry by entry (our own).

**Wikipedia:** [Negative number](https://en.wikipedia.org/wiki/Negative_number), [The Nine Chapters on the Mathematical Art](https://en.wikipedia.org/wiki/The_Nine_Chapters_on_the_Mathematical_Art). It says: “Now there are two opposite kinds of counting rods for gains and losses, let them be called positive and negative. Red counting rods are positive, black counting rods are negative.”

**Sources:**

- The Nine Chapters on the Mathematical Art (Jiuzhang Suanshu, c. 1st century CE), Chapter 8
- Shen Kangshen, John N. Crossley, and Anthony W.-C. Lun, The Nine Chapters on the Mathematical Art: Companion and Commentary (1999)

### Maya base-20 place value with shell zero makes Calendar Rounds exact

**Remember:** Base-20 bar-dot place value with shell zero pairs 260- and 365-day cycles into an 18,980-day Calendar Round.

*True by definition.* Rank \#9472. MSC 01A12 (History of mathematics of the indigenous cultures of the Americas), 01A07, 11A05. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Maya numerals use a vigesimal (base-20) positional system built from just three symbols — a shell for zero, a dot for one, and a bar for five — stacked in vertical powers of 20 (with an 18 × 20 = 360 tun tier in the Long Count calendar).

**Problem.** Arbitrarily large day counts can be written compactly without ambiguity, and the combined 260-day Tzolk'in and 365-day Haab' dates repeat with an exact period of lcm(260, 365) = 18,980 days (52 solar years).

**How the definition helps.** Including an explicit shell glyph for zero keeps every vertical power of 20 aligned, while expressing dates as simultaneous remainders modulo 260 and 365 makes the exact repetition period follow immediately from gcd(260, 365) = 5 and lcm(260, 365) = 260 · 365 / 5 = 18,980 (our own). Modular arithmetic also restricts which day-bearers can open a Haab' year to just four of the twenty day names (our own).

**Wikipedia:** [Maya numerals](https://en.wikipedia.org/wiki/Maya_numerals), [Maya calendar](https://en.wikipedia.org/wiki/Maya_calendar). It says: “The Mayan numeral system was the system to represent numbers and calendar dates in the Maya civilization. It was a vigesimal (base-20) positional numeral system. The numerals are made up of three symbols: zero (a shell), one (a dot) and five (a bar).”

**Sources:**

- Michael P. Closs (ed.), Native American Mathematics (1986)
- Marcia Ascher, Mathematics Elsewhere (2002)

### Aryabhata's half-chord simplifies right-triangle trigonometry

**Remember:** Replacing full chords by half-chords R sin θ of half-arcs matches right-triangle legs directly to tabular entries.

*True by definition.* Rank \#10663. MSC 01A32 (History of Indian mathematics), 51M04. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the Surya Siddhanta and Aryabhata's Āryabhaṭīya (499 CE), the Indian sine (ardha-jyā or jyā) is defined as half the chord of double the arc, R sin θ, paired with the complementary half-chord koti-jyā (R cos θ) and versed sine utkrama-jyā (R(1 − cos θ)).

**Problem.** Right-triangle side ratios and spherical astronomy formulas express directly in terms of single angles θ rather than doubled angles 2θ, and equally spaced sine values obey a linear second-difference recurrence.

**How the definition helps.** Halving the chord drops a perpendicular from the center to the chord, immediately forming a right triangle with hypotenuse R and legs jyā(θ) and koti-jyā(θ) (our own). This removes ubiquitous factors of 2 from every angle and makes jyā(θ + h) − 2 jyā(θ) + jyā(θ − h) proportional to −jyā(θ) directly from half-angle geometry (our own).

**Wikipedia:** [Jyā, koti-jyā and utkrama-jyā](https://en.wikipedia.org/wiki/Jy%C4%81%2C_koti-jy%C4%81_and_utkrama-jy%C4%81). It says: “Indian astronomers and mathematicians realised that computations would be more convenient if one used the halves of the chords instead of the full chords and associated the half-chords with the halves of the arcs.”

**Sources:**

- Aryabhata, Āryabhaṭīya (499 CE), Gaṇitapāda
- Kim Plofker, Mathematics in India (2009)

### Unary tally marks turn cardinality comparison into direct pairing

**Remember:** Representing N as N identical notches makes comparing quantities mere pairing and addition mere concatenation.

*True by definition.* Rank \#10760. MSC 01A10 (History of mathematics in Paleolithic and Neolithic times), 11A63. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the unary numeral system — realized physically by Paleolithic tally sticks such as the Lebombo and Ishango bones — a natural number N is represented by repeating a single unit mark N times, with zero represented by the empty mark.

**Problem.** Two finite collections can be compared for equality without number words, and addition of natural numbers is automatically associative and commutative.

**How the definition helps.** Representing every unit identically turns adding M and N into concatenating two strings of marks, so (M + N) + K and M + (N + K) produce the exact same tally string, and one-to-one notch pairing decides size equality immediately (our own). The trade-off is exponential length, which later drove grouped tallies and positional bases (our own).

**Wikipedia:** [Unary numeral system](https://en.wikipedia.org/wiki/Unary_numeral_system), [Ishango bone](https://en.wikipedia.org/wiki/Ishango_bone), [Lebombo bone](https://en.wikipedia.org/wiki/Lebombo_bone). It says: “The unary numeral system is the simplest numeral system to represent natural numbers: to represent a number N, a symbol representing 1 is repeated N times. The use of tally marks in counting is an application of the unary numeral system.”

**Sources:**

- Georges Ifrah, The Universal History of Numbers (1998)
- Marcia Ascher, Ethnomathematics: A Multicultural View of Mathematical Ideas (1991)

### Āryabhaṭa's pulverizer reduces linear Diophantine equations to remainder 1

**Remember:** Pulverizing coefficients of ax + by = c by Euclidean division hits gcd 1 so back-substitution gives a root.

*True by definition.* Rank \#11069. MSC 01A32 (History of Indian mathematics), 11D04. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Āryabhaṭa's Kuṭṭaka (pulverizer, Āryabhaṭīya, 499 CE, expounded by Bhāskara I), a linear Diophantine equation ax − by = c with coprime a, b is transformed recursively by Euclidean division a = qb + r into the smaller equation r x' − b y' = ±c with strictly smaller coefficients.

**Problem.** Every linear congruence ax ≡ c (mod b) with gcd(a, b) = 1 has an explicit integer solution (and planetary conjunction periods in Indian astronomy can be computed exactly).

**How the definition helps.** Because each division step replaces (a, b) by (b, r) with 0 ≤ r &lt; b while preserving gcd(a, b) = 1, the coefficients strictly descend until one coefficient equals 1, where an integer solution is trivial, and reversing the quotient substitutions lifts it back to (x, y) (our own). Well-ordering of positive integers guarantees termination in O(log b) steps (our own).

**Wikipedia:** [Kuṭṭaka](https://en.wikipedia.org/wiki/Ku%E1%B9%AD%E1%B9%ADaka). It says: “Kuṭṭaka is an algorithm for finding integer solutions of linear Diophantine equations. The algorithm in essence is a process where the coefficients in a given linear Diophantine equation are broken up into smaller numbers to get a linear Diophantine equation with smaller coefficients.”

**Sources:**

- Āryabhaṭa, Āryabhaṭīya (499 CE), with commentary by Bhāskara I (629 CE)
- Kim Plofker, Mathematics in India (2009)

### Arbitrary monomial powers free polynomials from 3D geometry

**Remember:** Defining positive and negative powers x<sup>n</sup> with x<sup>m·x^n</sup> = x<sup>m+n</sup> lets polynomials multiply like decimals.

*Makes the theorem clean to state or prove.* Rank \#11585. MSC 01A30 (History of mathematics in the Golden Age of Islam), 12D05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Al-Fakhri (c. 1010), Al-Karaji defines an open-ended sequence of positive powers of the unknown (x, x<sup>2</sup>, x<sup>3</sup>, ...) and their reciprocals (1/x, 1/x<sup>2</sup>, ...), governed by the additive exponent rule for multiplying and dividing monomials.

**Problem.** Polynomials of arbitrary degree can be added, subtracted, multiplied, and expanded via binomial coefficients by the exact same column algorithms used for base-10 integers.

**How the definition helps.** Replacing geometric lengths, areas, and volumes (which stopped at dimension 3) by abstract indexed powers lets every polynomial sit in a uniform table of coefficients indexed by exponent (our own). Distributivity then turns polynomial multiplication directly into shifted column-by-column addition, just like decimal arithmetic (our own).

**Wikipedia:** [Al-Karaji](https://en.wikipedia.org/wiki/Al-Karaji). It says: “He systematically studied the algebra of exponents, and was the first to define the rules for monomials like x, x<sup>2</sup>, x<sup>3</sup> and their reciprocals in the cases of multiplication and division.”

**Sources:**

- Al-Karaji, Al-Fakhrī fī'l-jabr wa'l-muqābala (c. 1010)
- Roshdi Rashed, The Development of Arabic Mathematics: Between Arithmetic and Algebra (1994)

### Ptolemy's chord function turns cyclic quads into trig formulas

**Remember:** Defining crd(θ) on a fixed circle turns Ptolemy's cyclic-quad theorem into chord sum and difference laws.

*True by definition.* Rank \#11978. MSC 01A20 (History of Greek and Roman mathematics), 51M04. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In Book I of the Almagest, Ptolemy defines the chord function crd(θ) as the length of the straight segment subtending a central angle θ in a circle of fixed diameter D = 120 (in modern terms, crd(θ) = D sin(θ/2)).

**Problem.** From a few constructible chords (36°, 60°, 72°), one obtains exact formulas for crd(α ± β) and crd(θ/2) to compute a complete astronomical chord table.

**How the definition helps.** Inscribing a quadrilateral with one side equal to the diameter D lets Ptolemy's theorem (diagonal product = sum of opposite side products) read directly as a relation among chords of α, β, α ± β, and their supplements 180° − α (our own). The work moves from ad hoc geometry to one universal cyclic-quadrilateral identity (our own).

**Wikipedia:** [Ptolemy's table of chords](https://en.wikipedia.org/wiki/Ptolemy%27s_table_of_chords). It says: “He used Ptolemy's theorem on quadrilaterals inscribed in a circle to derive formulas for the chord of a half-arc, the chord of the sum of two arcs, and the chord of a difference of two arcs.”

**Sources:**

- Claudius Ptolemy, Almagest (c. 150 CE), Book I, Chapters 10–11
- Glen Van Brummelen, The Mathematics of the Heavens and the Earth (2009)

### Depressing the cubic kills x<sup>2</sup> so splitting solves it

**Remember:** Shifting x = t − b/(3a) kills the quadratic term, reducing every cubic to t<sup>3</sup> + pt + q = 0 solved by a quadratic.

*True by definition.* Rank \#12173. MSC 01A40 (History of mathematics in the 15th and 16th centuries, Renaissance), 12D05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A depressed cubic is a monic cubic polynomial with zero quadratic term, t<sup>3</sup> + pt + q = 0, obtained from any general cubic ax<sup>3</sup> + bx<sup>2</sup> + cx + d = 0 by the linear shift t = x + b/(3a).

**Problem.** Every general cubic equation over a field of characteristic not 2 or 3 reduces to a quadratic equation in u<sup>3</sup> and therefore admits an explicit solution in radicals (del Ferro–Tartaglia–Cardano).

**How the definition helps.** Expanding a(t − b/(3a))<sup>3</sup> + b(t − b/(3a))<sup>2</sup> cancels the t<sup>2</sup> term identically (our own). Without a t<sup>2</sup> term, substituting t = u + v expands to u<sup>3</sup> + v<sup>3</sup> + (3uv + p)(u + v) + q = 0, so imposing 3uv = −p leaves u<sup>3</sup> + v<sup>3</sup> = −q and u<sup>3</sup> v<sup>3</sup> = −p<sup>3</sup>/27 — immediately a quadratic in u<sup>3</sup> (our own).

**Wikipedia:** [Cubic equation](https://en.wikipedia.org/wiki/Cubic_equation). It says: “They are much simpler than general cubics, but are fundamental, because by a Tschirnhaus transformation, the study of any cubic may be reduced by a simple change of variable to that of a depressed cubic.”

**Sources:**

- Gerolamo Cardano, Ars Magna (1545)
- Jean-Pierre Tignol, Galois' Theory of Algebraic Equations (2001)

### Defining h-index as a Durfee square caps it immediately by √C

**Remember:** Viewing h-index as the Durfee square side of the citation diagram immediately proves h<sup>2</sup> ≤ total citations C.

*True by definition.* Rank \#12228. MSC 01A90 (Bibliographic studies), 05A17. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** Proposed by Jorge E. Hirsch in 2005, an author's h-index is the largest integer h such that at least h papers have each received at least h citations — identically the side length of the Durfee square inside the Ferrers diagram of the sorted citation counts.

**Problem.** An author's h-index satisfies the universal bound h ≤ √C (where C is total citations), is insensitive to arbitrary citation inflation on a single blockbuster paper, and is subadditive under merging disjoint bibliographies: h(A ∪ B) ≤ h(A) + h(B).

**How the definition helps.** Fitting an h × h square of dots inside the Ferrers diagram of area C immediately gives h<sup>2</sup> ≤ C and hence h ≤ √C by counting dots, while adding citations to one already-tall column cannot widen the square past h + 1 (our own). The same Durfee-square geometry explains why h-index simultaneously enforces both breadth (rows) and depth (columns) (our own).

**Wikipedia:** [H-index](https://en.wikipedia.org/wiki/H-index), [Durfee square](https://en.wikipedia.org/wiki/Durfee_square). It says: “A partition of n has a Durfee square of size s if s is the largest number such that the partition contains at least s parts with values ≥ s. An equivalent, but more visual, definition is that the Durfee square is the largest square that is contained within a partition's Ferrers diagram.”

**Sources:**

- Jorge E. Hirsch, An Index to Quantify an Individual's Scientific Research Output, PNAS (2005)
- George E. Andrews, The Theory of Partitions (1976)

### Inscribed 2N-gon areas turn circle area into half radius times arc

**Remember:** Pairing an N-gon's perimeter with radius R gives Area(2N-gon) = (1/2) R · P<sub>N</sub>, proving Area = (1/2) R C directly.

*True by definition.* Rank \#12492. MSC 01A25 (History of Chinese mathematics), 51M25. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Liu Hui's 263 CE commentary on the Nine Chapters, a circle of radius R is exhausted by successively doubling inscribed regular N-gons, where each 2N-gon decomposes into N kites whose diagonals are a side s<sub>N</sub> of the N-gon and the circle's radius R.

**Problem.** The area of a circle equals half its circumference multiplied by its radius, A = (1/2) R C, and the exact inequality Area(2N-gon) &lt; A &lt; Area(2N-gon) + (Area(2N-gon) − Area(N-gon)) bounds π to any precision.

**How the definition helps.** Because each kite of the 2N-gon has perpendicular diagonals R and s<sub>N</sub>, its area is (1/2) R s<sub>N</sub>, so summing N kites gives Area(2N-gon) = (1/2) R · Perimeter(N-gon) identically at every finite stage (our own). Sending N → ∞ turns the left side into the circle's area and the perimeter into C in one step (our own).

**Wikipedia:** [Liu Hui's π algorithm](https://en.wikipedia.org/wiki/Liu_Hui%27s_%CF%80_algorithm). It says: “In general, multiplying half of the circumference of a N-gon by its radius yields the area of a 2N-gon. Liu Hui used this result repetitively in his π algorithm.”

**Sources:**

- Liu Hui, Commentary on The Nine Chapters on the Mathematical Art (263 CE), Chapter 1
- Jean-Claude Martzloff, A History of Chinese Mathematics (1997)

### Quipu knot tiers and top cords turn census sums into tree invariants

**Remember:** Encoding decimal tiers by knot type and summing pendant groups onto top cords makes Inca accounting self-checking.

*True by definition. Confidence: medium.* Rank \#12760. MSC 01A12 (History of mathematics of the indigenous cultures of the Americas), 01A07, 11A63. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An Inca quipu encodes nonnegative integers in base-10 positional notation along hanging knotted cords — using figure-eight knots for 1, long knots for 2–9 in the units place, clusters of single knots in higher decimal tiers, and empty space for zero — grouped beneath upward top cords that record subtotals.

**Problem.** Multi-level administrative accounts across provinces can be audited for transcription errors by comparing each top cord against the sum of its pendant cords at every branch of the hierarchy.

**How the definition helps.** Using distinct knot shapes for the units tier fixes the orientation and place value of every cord without a written baseline, while the hierarchical parent-equals-sum-of-children convention turns the entire quipu into a balanced additive tree invariant (our own). Any single knotting mistake breaks the local top-cord checksum immediately (our own).

**Wikipedia:** [Quipu](https://en.wikipedia.org/wiki/Quipu). It says: “The Inca, in particular, used knots tied in a decimal positional system to store numbers and other values in quipu cords. Inca administration used quipus extensively for a variety of uses: monitoring tax obligations, collecting census records, keeping calendrical information”

**Sources:**

- Marcia Ascher and Robert Ascher, Code of the Quipu (1981)
- Gary Urton, Signs of the Inka Khipu (2003)

### Binary doubling reduces multiplication to repeated addition

**Remember:** Decomposing a multiplier into distinct powers of 2 turns any product into summing selected doublings.

*True by definition.* Rank \#12949. MSC 01A16 (History of Egyptian mathematics), 11A63. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In ancient Egyptian multiplication (Rhind Mathematical Papyrus), a positive integer multiplier m is expressed as a sum of distinct powers of two, m = ∑ 2<sup>e<sub>i</sub></sup>, paired with the successive doublings 2<sup>k</sup> · n of the multiplicand n.

**Problem.** Any product m · n of positive integers can be computed using only halving, doubling, and addition, without any multiplication table.

**How the definition helps.** By distributivity, writing m = ∑ 2<sup>e<sub>i</sub></sup> makes m · n = ∑ (2<sup>e<sub>i</sub></sup> · n), so selecting the rows whose powers of two sum to m yields the exact product immediately (our own). The work moves to guaranteeing every positive integer has a binary decomposition, which follows by repeated halving with remainder (our own).

**Wikipedia:** [Ancient Egyptian multiplication](https://en.wikipedia.org/wiki/Ancient_Egyptian_multiplication). It says: “It decomposes one of the multiplicands (preferably the smaller) into a set of numbers of powers of two and then creates a table of doublings of the second multiplicand by every value of the set which is summed up to give result of multiplication.”

**Sources:**

- Rhind Mathematical Papyrus, transcribed by Ahmes (c. 1650 BCE)
- Richard J. Gillings, Mathematics in the Time of the Pharaohs (1972)

### Coauthorship shortest paths turn collaboration into a graph metric

**Remember:** Defining the Erdős number as shortest-path distance in the coauthorship graph makes coauthors differ by at most 1.

*True by definition. Confidence: medium.* Rank \#13108. MSC 01A80 (Sociology (and profession) of mathematics), 05C12. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In the mathematical collaboration graph (vertices = authors, edges = joint papers), an author's Erdős number is defined as the length of a shortest path to Paul Erdős (0 for Erdős himself, and ∞ if no path exists).

**Problem.** Collaboration distance obeys the metric axioms (including the triangle inequality, so any two coauthors' Erdős numbers differ by at most 1) and lets sociologists quantify small-world clustering and median distance across the mathematical profession.

**How the definition helps.** Defining distance as the infimum of path lengths automatically makes it symmetric and subadditive: concatenating a shortest path from u to Erdős with edge (u, v) gives d(v) ≤ d(u) + 1 (our own). Empirical analysis of the Mathematical Reviews graph reveals that most publishing mathematicians lie in a single giant component of median Erdős number 5 (our own).

**Wikipedia:** [Erdős number](https://en.wikipedia.org/wiki/Erd%C5%91s_number). It says: “The Erdős number describes the "collaborative distance" between mathematician Paul Erdős and another person, measured by joint authorship of mathematical papers. The same principle has been applied in other fields.”

**Sources:**

- Casper Goffman, And What Is Your Erdős Number?, American Mathematical Monthly (1969)
- Jerrold W. Grossman and Patrick D. F. Ion, On a Portion of the Well-Known Collaboration Graph, Congressus Numerantium (1995)

### Regular numbers characterize terminating base-60 reciprocals

**Remember:** A regular number has prime factors only in {2, 3, 5}, so 1/n terminates in base 60 iff n is regular.

*True by definition.* Rank \#13236. MSC 01A17 (History of Babylonian mathematics), 11A05. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In Babylonian sexagesimal arithmetic, a positive integer n is called a regular (or 5-smooth) number if it evenly divides some power of 60 — equivalently, if its only prime divisors belong to {2, 3, 5}.

**Problem.** A unit fraction 1/n has a finite terminating expansion in base 60 if and only if n is a regular number.

**How the definition helps.** A base-60 expansion terminates after k places exactly when 60<sup>k</sup> / n is an integer, i.e., n divides 60<sup>k</sup> = 2<sup>2k</sup> · 3<sup>k</sup> · 5<sup>k</sup> (our own). By unique prime factorization, that holds if and only if every prime factor of n lies in {2, 3, 5}, which is the definition itself (our own). This explains why Babylonian reciprocal tables omitted irregular divisors like 7 and 11.

**Wikipedia:** [Regular number](https://en.wikipedia.org/wiki/Regular_number). It says: “Regular numbers are numbers that evenly divide powers of 60 (or, equivalently, powers of 30). Equivalently, they are the numbers whose only prime divisors are 2, 3, and 5.”

**Sources:**

- Otto Neugebauer, The Exact Sciences in Antiquity (1957)
- Eleanor Robson, Mathematics in Ancient Iraq (2008)

### The Egyptian seked turns pyramid incline into a linear cotangent ratio

**Remember:** Defining seked as horizontal palms per cubit rise (7 cot φ) turns any pyramid height-base problem into one ratio.

*True by definition.* Rank \#13257. MSC 01A16 (History of Egyptian mathematics), 51M04. arXiv math.HO, math.MG. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In ancient Egyptian geometry (Rhind Mathematical Papyrus, Problems 56–60), the seked of a right pyramid face is defined as the horizontal displacement in palms (and quarter-palm digits) for each 1 royal cubit (= 7 palms) of vertical rise, so s = 7 cot φ.

**Problem.** Given any two of a pyramid's base half-width, vertical height, and face seked, the third quantity is determined by a single proportional multiplication with no angle measurement or trigonometry table.

**How the definition helps.** Defining incline as run-per-unit-rise directly matches the horizontal setback of each stone course as masons build upward layer by layer: half-base equals height times s / 7 identically (our own). Measuring slope as a dimensionless cotangent ratio avoids degree units altogether while guaranteeing uniform face inclination from base to apex (our own).

**Wikipedia:** [Seked](https://en.wikipedia.org/wiki/Seked). It says: “Seked (or seqed) is an ancient Egyptian term describing the inclination of the triangular faces of a right pyramid. The inclination of measured slopes was therefore expressed as the number of horizontal palms and digits relative to each royal cubit rise. The seked is proportional to the reciprocal of our modern measure of slope or gradient, and to the cotangent of the angle of elevation.”

**Sources:**

- Rhind Mathematical Papyrus, Problems 56–60 (c. 1650 BCE)
- Annette Imhausen, Mathematics in Ancient Egypt: A Contextual History (2016)

### Binary syllable coding counts poetic meters by binomials

**Remember:** Coding light and heavy syllables as binary bits maps n-syllable meters to 0..2<sup>n</sup> − 1 and weight counts to C(n, k).

*True by definition.* Rank \#13314. MSC 01A32 (History of Indian mathematics), 05A10. arXiv math.HO, math.CO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Pingala's Chandaḥśāstra (c. 3rd–2nd century BCE), each n-syllable Sanskrit meter is encoded as an n-bit sequence of light (laghu) and heavy (guru) syllables, ordered recursively in the prastāra table by prefixing light and heavy to all (n − 1)-syllable meters.

**Problem.** There are exactly 2<sup>n</sup> distinct n-syllable meters, the number containing exactly k heavy syllables is the binomial coefficient C(n, k), and each meter's rank in the table is read off directly from its binary digits.

**How the definition helps.** Doubling the (n − 1)-syllable table by prefixing 0 and 1 makes the total count double at each step to 2<sup>n</sup> and makes the k-heavy count satisfy Pascal's recurrence C(n, k) = C(n − 1, k) + C(n − 1, k − 1) by definition (our own). Binary place values directly invert a meter to its table index (uddiṣṭa) and back (naṣṭa) without listing prior rows (our own).

**Wikipedia:** [Pingala](https://en.wikipedia.org/wiki/Pingala). It says: “Prastāra (permutation/expansion): A systematic, recursive table generating all combinations of laghu (light, short) and guru (heavy, long) syllables for an n-syllable meter. The two syllable types can be represented as binary symbols, so the procedure corresponds mathematically to enumerating all 2<sup>n</sup> binary sequences.”

**Sources:**

- Pingala, Chandaḥśāstra (c. 3rd–2nd century BCE)
- Kim Plofker, Mathematics in India (2009)

### Tian yuan shu turns polynomial shifts into rod-column moves

**Remember:** Storing polynomial coefficients in a vertical rod column turns multiplying by x into a one-row shift.

*True by definition.* Rank \#13433. MSC 01A25 (History of Chinese mathematics), 12D05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Song–Yuan Chinese algebra (tian yuan shu, "method of the celestial unknown", perfected by Li Zhi and Zhu Shijie), a polynomial in one unknown x is represented as a vertical column of counting-rod coefficients indexed by powers of x, with one marked marker row for the constant or linear term.

**Problem.** Multiplying a polynomial by x<sup>k</sup>, adding polynomials, and shifting roots x ↦ x + c (Horner-style root finding) all become mechanical row shifts and column additions.

**How the definition helps.** Because the exponent is encoded purely by vertical position rather than written symbols, multiplying by x merely shifts every row down by one cell without touching any coefficient (our own). Repeated column sweeps then compute P(x + c) directly on the counting board, turning high-degree numerical solving into uniform arithmetic (our own).

**Wikipedia:** [Tian yuan shu](https://en.wikipedia.org/wiki/Tian_yuan_shu). It says: “Tian yuan shu means "method of the heavenly element" or "technique of the celestial unknown". The "heavenly element" is the unknown variable, usually written x in modern notation. It is a positional system of rod numerals to represent polynomial equations.”

**Sources:**

- Li Zhi, Ceyuan haijing (Sea Mirror of Circle Measurements, 1248)
- Zhu Shijie, Siyuan yujian (Jade Mirror of the Four Unknowns, 1303)

### Reciprocal pairs generate Pythagorean triples identically

**Remember:** Setting leg (x − 1/x)/2 and hypotenuse (x + 1/x)/2 for a regular pair (x, 1/x) satisfies a<sup>2</sup> + 1 = c<sup>2</sup> identically.

*True by definition.* Rank \#13454. MSC 01A17 (History of Babylonian mathematics), 11D09. arXiv math.HO, math.NT. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In the reciprocal-pair construction of the Old Babylonian tablet Plimpton 322, one starts from a regular sexagesimal fraction x &gt; 1 and its exact reciprocal 1/x, and defines the normalized triangle sides a = (x − 1/x)/2, b = 1, and c = (x + 1/x)/2.

**Problem.** Every regular sexagesimal pair (x, 1/x) produces an exact terminating sexagesimal rational right triangle satisfying a<sup>2</sup> + 1 = c<sup>2</sup>, and clearing denominators yields an integer Pythagorean triple.

**How the definition helps.** Expanding squares gives c<sup>2</sup> − a<sup>2</sup> = (x<sup>2</sup> + 2 + x<sup>−2</sup>)/4 − (x<sup>2</sup> − 2 + x<sup>−2</sup>)/4 = 1 identically, with no trial search for squares (our own). Requiring x to be regular guarantees that 1/x, a, and c all terminate in base 60, moving the whole construction into a reciprocal lookup table (our own).

**Wikipedia:** [Plimpton 322](https://en.wikipedia.org/wiki/Plimpton_322). It says: “In the reciprocal-pair proposal, the starting point is a single regular sexagesimal fraction x along with its reciprocal, 1/x. The quantities (x−1/x)/2, 1, and (x+1/x)/2 then form what would now be called a rational Pythagorean triple.”

**Sources:**

- Eleanor Robson, Neither Sherlock Holmes nor Babylon: A Reassessment of Plimpton 322, Historia Mathematica (2001)
- Otto Neugebauer and Abraham Sachs, Mathematical Cuneiform Texts (1945)

### Klein's Erlangen program moves symmetries by conjugation

**Remember:** Fixing a geometry's transformation group makes any congruent shape's symmetries conjugate: g h g<sup>−1</sup>.

*True by definition.* Rank \#5346. MSC 01A55 (History of mathematics in the 19th century), 51N25. arXiv math.HO, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A geometry, in Klein's Erlangen program, fixes one group of allowed transformations. The symmetries of a shape are the allowed transformations that carry the whole shape onto itself.

**Problem.** Suppose g is an allowed transformation taking shape A onto shape B. The symmetries of B are exactly the transformations g h g⁻¹ for symmetries h of A.

**How the definition helps.** All transformations lie in one group, so g h g⁻¹ is allowed and can be tested on B. g⁻¹ takes B to A, h keeps A, and g returns A to B, so g h g⁻¹ preserves B (our own proof). The same argument with g⁻¹ shows that every symmetry of B has this form.

**nLab:** [Klein geometry](https://ncatlab.org/nlab/show/Klein+geometry). It says: “by which the geometric properties of configurations in space remain entirely unchanged”

**Sources:**

- [Felix Klein, Vergleichende Betrachtungen über neuere geometrische Forschungen (1872, journal publication 1893)](https://doi.org/10.1007/BF01446615)

### Uninterpreted relational axioms prove geometric independence by models

**Remember:** Treating 'point' and 'line' as uninterpreted terms in Hilbert's 20 axioms lets counter-models prove independence.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5456. MSC 01A73 (History of mathematics at specific universities), 51M05. arXiv math.HO, math.LO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In David Hilbert's Grundlagen der Geometrie (University of Göttingen, 1899), 'point', 'line', and 'plane' are left as uninterpreted primitive terms constrained solely by 20 axioms grouped into incidence, order, congruence, parallels, and continuity.

**Problem.** One can rigorously prove that the parallel postulate, the Archimedean axiom, and Desargues's theorem are logically independent of the remaining axioms, and that Euclidean geometry is consistent relative to real arithmetic.

**How the definition helps.** Because the axioms depend only on relational rules rather than visual intuition, any algebraic structure (such as non-Archimedean ordered fields or the Poincaré disk) satisfying all axioms except one constitutes an immediate airtight independence proof (our own). Hilbert's formalist shift turned axiomatics into modern model theory across every branch of mathematics (our own).

**Wikipedia:** [Hilbert's axioms](https://en.wikipedia.org/wiki/Hilbert%27s_axioms). It says: “Hilbert's axioms are a set of 20 assumptions proposed by David Hilbert in 1899 in his book Grundlagen der Geometrie (tr. The Foundations of Geometry) as the foundation for a modern treatment of Euclidean geometry.”

**Sources:**

- David Hilbert, Grundlagen der Geometrie (1899)
- Jeremy Gray, Worlds Out of Nothing: A Course in the History of Geometry in the 19th Century (2007)

### Dirichlet's correspondence definition separates functions from formulas

**Remember:** Defining a function as any single-valued correspondence x ↦ f(x) admits nowhere-continuous functions like 1\_ℚ.

*Makes the theorem clean to state or prove.* Rank \#5950. MSC 01A55 (History of mathematics in the 19th century), 26A15. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Credited to Nikolai Lobachevsky (1834) and Peter Gustav Lejeune Dirichlet (1837), a function is defined as any correspondence assigning to each value x in a domain a unique value f(x), without requiring a single analytic formula or geometric curve.

**Problem.** A function need not be continuous anywhere — Dirichlet's indicator 1\_ℚ(x) (1 on rationals, 0 on irrationals) is well-defined yet discontinuous at every real number and not Riemann integrable.

**How the definition helps.** Dropping Euler's requirement of an analytic expression lets one specify f(x) piecewise by membership in arbitrary sets like ℚ (our own). Because every open interval contains both rationals and irrationals, 1\_ℚ immediately separates the notions of well-defined function, continuity, and Riemann integrability (our own).

**Wikipedia:** [History of the function concept](https://en.wikipedia.org/wiki/History_of_the_function_concept), [Dirichlet function](https://en.wikipedia.org/wiki/Dirichlet_function). It says: “Nikolai Lobachevsky and Peter Gustav Lejeune Dirichlet are traditionally credited with independently giving the modern "formal" definition of a function as a relation in which every first element has a unique second element.”

**Sources:**

- P. G. Lejeune Dirichlet, Über die Darstellung ganz willkürlicher Functionen durch Sinus- und Cosinusreihen (1837)
- Israel Kleiner, Evolution of the Function Concept: A Brief Survey, College Math. J. (1989)

### Bombelli's imaginary unit resolves the irreducible cubic

**Remember:** Adjoining formal square roots of −1 lets conjugate imaginary cube roots cancel to give all three real cubic roots.

*Makes the theorem clean to state or prove.* Rank \#6685. MSC 01A40 (History of mathematics in the 15th and 16th centuries, Renaissance), 12D05. arXiv math.HO. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In L'Algebra (1572), Rafael Bombelli adjoins formal square roots of negative numbers (più di meno for +√−1 and meno di meno for −√−1) obeying ordinary distributive algebra together with the sign rule (√−1)(√−1) = −1.

**Problem.** In Cardano's casus irreducibilis — where a depressed cubic x<sup>3</sup> = px + q has three distinct real roots yet (q/2)<sup>2</sup> − (p/3)<sup>3</sup> &lt; 0 — Cardano's formula still yields the exact real roots (e.g. x = 4 for x<sup>3</sup> = 15x + 4).

**How the definition helps.** Computing formally with √−1 shows (2 + √−1)<sup>3</sup> = 2 + 11√−1 and (2 − √−1)<sup>3</sup> = 2 − 11√−1, so adding the two conjugate cube roots cancels ±√−1 to recover (2 + √−1) + (2 − √−1) = 4 (our own). Enlarging the number system removes a fatal roadblock inside purely real algebra (our own).

**Wikipedia:** [Rafael Bombelli](https://en.wikipedia.org/wiki/Rafael_Bombelli), [Casus irreducibilis](https://en.wikipedia.org/wiki/Casus_irreducibilis). It says: “Cardano's formula for solution in radicals of a cubic equation was discovered at this time. It applies in the casus irreducibilis, but, in this case, requires the computation of the square root of a negative number, which involves knowledge of complex numbers, unknown at the time.”

**Sources:**

- Rafael Bombelli, L'Algebra (1572)
- Paul J. Nahin, An Imaginary Tale: The Story of √−1 (1998)

### Alternating arctangent series turn π into a rational sum

**Remember:** Expanding arctan x as ∑ (−1)<sup>k</sup> x<sup>2k+1</sup>/(2k+1) turns computing π/4 and trig tables into pure rational arithmetic.

*True by definition.* Rank \#6790. MSC 01A72 (Schools of mathematics), 01A32, 40A05. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the 14th–16th century Kerala school of astronomy and mathematics founded by Mādhava of Sangamagrama, the trigonometric and inverse-tangent functions are represented by their alternating Maclaurin power series: arctan x = ∑<sub>k=0</sub><sup>∞</sup> (−1)<sup>k</sup> x<sup>2k+1</sup> / (2k + 1) for \|x\| ≤ 1, along with the matching odd and even series for sin θ and cos θ.

**Problem.** Evaluating arctan 1 = π/4 (and arctan(1/√3) = π/6) expresses π as an exact infinite rational sum, and appending Mādhava's rational correction terms accelerates convergence to 11 decimal places.

**How the definition helps.** Expanding the geometric series 1 / (1 + t<sup>2</sup>) = ∑ (−1)<sup>k</sup> t<sup>2k</sup> and integrating term by term (proved geometrically via circle-arc slicing in Jyeṣṭhadeva's Yuktibhāṣā) produces the exact alternating series immediately (our own). Because the terms alternate and shrink monotonically, truncating at any index gives an immediate two-sided error bracket (our own).

**Wikipedia:** [Madhava series](https://en.wikipedia.org/wiki/Madhava_series), [Kerala school of astronomy and mathematics](https://en.wikipedia.org/wiki/Kerala_school_of_astronomy_and_mathematics). It says: “In mathematics, the Maclaurin series of the sine, cosine, and arctangent functions are sometimes called Madhava series because they were discovered in the 14th or 15th century by the Indian mathematician Madhava of Sangamagrama or his followers in the Kerala school of astronomy and mathematics.”

**Sources:**

- Jyeṣṭhadeva, Yuktibhāṣā (c. 1530), edited and translated by K. V. Sarma (2008)
- Kim Plofker, Mathematics in India (2009)

### Boole's binary algebra reduces logic to equation solving

**Remember:** Coding logical classes and truth values as {0, 1} algebraic variables reduces syllogisms to equational elimination.

*True by definition.* Rank \#7421. MSC 01A55 (History of mathematics in the 19th century), 03G05. arXiv math.HO, math.LO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In George Boole's Mathematical Analysis of Logic (1847) and The Laws of Thought (1854), logical propositions and classes are represented by algebraic variables taking truth values in {0, 1} (obeying x<sup>2</sup> = x), with conjunction as multiplication and negation as 1 − x.

**Problem.** Every classical Aristotelian syllogism and propositional deduction reduces to algebraic elimination of middle variables from polynomial equations over {0, 1}.

**How the definition helps.** Once "all X are Y" becomes x(1 − y) = 0 and "no X are Y" becomes xy = 0, eliminating an intermediate term y reduces to multiplying and adding equations under y<sup>2</sup> = y (our own). Deduction becomes mechanical calculation rather than memorizing dozens of verbal syllogistic moods (our own).

**Wikipedia:** [Boolean algebra](https://en.wikipedia.org/wiki/Boolean_algebra), [The Laws of Thought](https://en.wikipedia.org/wiki/The_Laws_of_Thought). It says: “Boolean algebra was introduced by George Boole in his first book The Mathematical Analysis of Logic (1847), and set forth more fully in his An Investigation of the Laws of Thought (1854). First, the values of the variables are the truth values true and false, usually denoted by 1 and 0.”

**Sources:**

- George Boole, The Mathematical Analysis of Logic (1847)
- George Boole, An Investigation of the Laws of Thought (1854)

### Equal cross-sections give the sphere's volume in one slice

**Remember:** Equating volumes whenever horizontal cross-sections match gives the sphere's volume (4/3)πr<sup>3</sup> in one slice.

*True by definition.* Rank \#8065. MSC 01A25 (History of Chinese mathematics), 01A45, 51M25. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Formulated independently by Zu Chongzhi and Zu Gengzhi (5th century CE) and Bonaventura Cavalieri (1635), the equal-slice principle states that two solids bounded between parallel planes whose cross-sections at every height h have equal area must have equal volume.

**Problem.** A sphere of radius r has volume (4/3)πr<sup>3</sup>, and any two pyramids or cones of equal base area and equal height have equal volume.

**How the definition helps.** At height h above the equator, a hemisphere slice has area π(r<sup>2</sup> − h<sup>2</sup>), which equals the annular slice of a radius-r cylinder minus an inverted radius-r cone at height h (our own). Comparing slices at every height immediately yields Volume(hemisphere) = πr<sup>3</sup> − (1/3)πr<sup>3</sup> = (2/3)πr<sup>3</sup> without computing any antiderivative (our own). (Zu Geng used the same slice equality on the bicylinder complement against a square pyramid.)

**Wikipedia:** [Cavalieri's principle](https://en.wikipedia.org/wiki/Cavalieri%27s_principle), [Steinmetz solid](https://en.wikipedia.org/wiki/Steinmetz_solid). It says: “If every plane parallel to these two planes intersects both regions in cross-sections of equal area, then the two regions have equal volumes. In the 5th century AD, Zu Chongzhi and his son Zu Gengzhi established a similar method to find a sphere's volume.”

**Sources:**

- Zu Gengzhi, Commentary on The Nine Chapters (c. 500 CE, preserved in Li Chunfeng's 656 CE edition)
- Bonaventura Cavalieri, Geometria indivisibilibus continuorum nova quadam ratione promota (1635)

### Homogeneous coordinates give points at infinity finite form

**Remember:** Coding plane points as nonzero triples \[X : Y : Z\] up to scale puts infinity at Z = 0 and symmetrizes duality.

*Makes the theorem clean to state or prove.* Rank \#8546. MSC 01A55 (History of mathematics in the 19th century), 51N15. arXiv math.HO, math.AG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Introduced by August Ferdinand Möbius (1827) and Julius Plücker (1831), homogeneous coordinates represent a point in the projective plane by a nonzero triple \[X : Y : Z\] modulo nonzero scalar multiples, embedding affine points as \[x : y : 1\] and points at infinity as \[X : Y : 0\].

**Problem.** Every pair of distinct projective lines meets in a unique point, every projective transformation is a single invertible 3 × 3 matrix, and point–line incidence aX + bY + cZ = 0 is completely symmetric between points and lines.

**How the definition helps.** Lifting affine (x, y) to rays in ℝ<sup>3</sup> removes division by zero when lines are parallel, because the solution of two linear equations with Z = 0 is an ordinary nonzero vector \[X : Y : 0\] (our own). Because point \[X : Y : Z\] and line \[a : b : c\] enter aX + bY + cZ = 0 identically, swapping points and lines preserves every incidence theorem automatically (our own).

**Wikipedia:** [Homogeneous coordinates](https://en.wikipedia.org/wiki/Homogeneous_coordinates). It says: “Homogeneous coordinates or projective coordinates, introduced by August Ferdinand Möbius in his 1827 work Der barycentrische Calcul, are a system of coordinates used in projective geometry. They have the advantage that the coordinates of points, including points at infinity, can be represented using finite coordinates.”

**Sources:**

- August Ferdinand Möbius, Der barycentrische Calcul (1827)
- Julius Plücker, Analytisch-geometrische Entwicklungen (1831)

### Logarithmic decibans turn Bayesian cryptanalysis into running sums

**Remember:** Measuring Bayes likelihood ratios in decibans (10 log<sub>10</sub>) turns sequential Enigma updating into plain sums.

*True by definition.* Rank \#8653. MSC 01A74 (History of mathematics at institutions and academies (non-university)), 62B10. arXiv math.HO, math.ST. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** In Alan Turing's Banburismus process at Bletchley Park (1940), the weight of evidence in favor of a hypothesis H over ¬H from data E is measured in bans (and tenths of a ban, decibans): W(H : E) = 10 log<sub>10</sub> (P(E \| H) / P(E \| ¬H)).

**Problem.** Combining independent ciphertext coincidences to identify naval Enigma wheel orders reduces to summing integer deciban scores until a predetermined confidence threshold is crossed (anticipating Wald's sequential probability ratio test).

**How the definition helps.** Taking base-10 logarithms converts Bayes's multiplicative rule for posterior odds — (posterior odds) = (prior odds) × ∏ (likelihood ratios) — into plain addition of signed integers readable from precomputed tables (our own). Every +10 decibans multiplies the odds tenfold, letting human cryptanalysts accumulate evidence accurately under wartime speed constraints (our own).

**Wikipedia:** [Banburismus](https://en.wikipedia.org/wiki/Banburismus), [Hartley (unit)](https://en.wikipedia.org/wiki/Hartley_%28unit%29). It says: “Banburismus was a cryptanalytic process developed by Alan Turing at Bletchley Park in Britain during the Second World War. The process used sequential conditional probability to infer information about the likely settings of the Enigma machine. It gave rise to Turing's invention of the ban as a measure of the weight of evidence in favour of a hypothesis.”

**Sources:**

- I. J. Good, Studies in the History of Probability and Statistics XXXVII: A. M. Turing's Statistical Work in World War II, Biometrika (1979)
- Alan M. Turing, The Applications of Probability to Cryptography (c. 1941, declassified 2012)

### Discrete strip symmetry groups classify all band ornaments into seven

**Remember:** A discrete strip isometry group with one translation axis forces every band ornament into exactly seven classes.

*True by definition.* Rank \#9722. MSC 01A07 (Ethnomathematics (general)), 20H15. arXiv math.HO, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A frieze group is the symmetry group of a two-dimensional repeating band pattern: a discrete subgroup of Euclidean plane isometries whose translational symmetries form an infinite cyclic group along one direction.

**Problem.** Every periodic ornamental band design across cultures — from textiles and pottery to architecture — falls into exactly seven algebraic symmetry classes.

**How the definition helps.** Fixing the minimal translation vector restricts all other isometries to reflections across the strip axis, perpendicular reflections, half-turns, and glide reflections, whose finite combinations yield at most seven distinct group presentations (our own). Ethnomathematicians such as Dorothy Washburn and Donald Crowe used this exact invariant to compare decorative traditions across cultures objectively (our own).

**Wikipedia:** [Frieze group](https://en.wikipedia.org/wiki/Frieze_group). It says: “In mathematics, a frieze or frieze pattern is a two-dimensional design that repeats in one direction. Frieze patterns can be classified into seven types according to their symmetries. The set of symmetries of a frieze pattern is called a frieze group.”

**Sources:**

- Dorothy K. Washburn and Donald W. Crowe, Symmetries of Culture (1988)
- John H. Conway, Heidi Burgiel, and Chaim Goodman-Strauss, The Symmetries of Things (2008)

### Additive expected crossings turn Buffon's needle into an instant π formula

**Remember:** Additive expected crossings scale strictly with length, so testing a diameter-t circle proves E = 2l / (πt).

*True by definition.* Rank \#9831. MSC 01A50 (History of mathematics in the 18th century), 60D05. arXiv math.HO, math.PR. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Buffon's needle problem (1777) and Barbier's noodle extension, a random plane curve of length l dropped onto parallel lines spaced distance t apart is assigned its expected crossing count E(l) — an additive functional over disjoint sub-arcs.

**Problem.** Any plane curve (straight or bent) of length l has expected crossing count E(l) = 2l / (πt); for a straight needle with l ≤ t, the crossing probability is identically p = 2l / (πt).

**How the definition helps.** Because expectation is linear even for dependent pieces of the same curve, E(l) = c · l for a universal constant c independent of shape; testing on a circle of diameter t (perimeter πt), which almost surely crosses the parallel lines exactly twice, forces c · (πt) = 2 and hence c = 2/(πt) with zero integration (our own). The hard work reduces to approximating smooth curves by polygonal chains (our own).

**Wikipedia:** [Buffon's needle problem](https://en.wikipedia.org/wiki/Buffon%27s_needle_problem). It says: “In probability theory, Buffon's needle problem is a question first posed in the 18th century by Georges-Louis Leclerc, Comte de Buffon: Suppose we have a floor made of parallel strips of wood, each the same width, and we drop a needle onto the floor. What is the probability that the needle will lie across a line between two strips?”

**Sources:**

- Georges-Louis Leclerc, Comte de Buffon, Essai d'arithmétique morale (1777)
- Martin Aigner and Günter M. Ziegler, Proofs from THE BOOK (1998)

### Archimedes's lever centroid weighs slices to find volumes

**Remember:** Axiomatizing centroids by lever balance lets Archimedes weigh parallel slices to find parabola and sphere volumes.

*True by definition.* Rank \#10295. MSC 01A20 (History of Greek and Roman mathematics), 28A75. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In On the Equilibrium of Planes and The Method of Mechanical Theorems, Archimedes defines the center of gravity via lever axioms: equal weights at equal distances balance, and any figure may be replaced by its total weight concentrated at its centroid, while solids are sliced into parallel indivisible cross-sections.

**Problem.** A parabolic segment has area 4/3 of its inscribed triangle, and a sphere has volume 2/3 of its circumscribing cylinder (twice the inscribed cone).

**How the definition helps.** Hanging each circular slice of a sphere and cone at distance 2R from the fulcrum balances the matching slice of a cylinder at its own position x, slice by slice (our own). Summing all slices immediately puts the sphere-plus-cone weight at 2R balancing the cylinder at its midpoint R, giving Volume(sphere) + Volume(cone) = (1/2) Volume(cylinder) in one equation (our own).

**Wikipedia:** [The Method of Mechanical Theorems](https://en.wikipedia.org/wiki/The_Method_of_Mechanical_Theorems). It says: “The palimpsest includes Archimedes' account of the "mechanical method", so called because it relies on the center of weights of figures (centroid) and the law of the lever, which were demonstrated by Archimedes in On the Equilibrium of Planes.”

**Sources:**

- Archimedes, The Method of Mechanical Theorems (c. 225 BCE, rediscovered 1906)
- Reviel Netz and William Noel, The Archimedes Codex (2007)

### Generalized binomial coefficients unify root power series

**Remember:** Defining C(α, k) = α(α−1)···(α−k+1)/k! for any α turns (1 + x)<sup>α</sup> into one power series for all fractional roots.

*True by definition.* Rank \#10376. MSC 01A45 (History of mathematics in the 17th century), 40A05. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** Discovered by Isaac Newton (c. 1665, announced in his 1676 Epistola prior), the generalized binomial coefficient for any real or complex exponent α and nonnegative integer k is defined by C(α, k) = α(α − 1)···(α − k + 1) / k! (with C(α, 0) = 1).

**Problem.** For every exponent α and \|x\| &lt; 1, (1 + x)<sup>α</sup> = ∑<sub>k=0</sub><sup>∞</sup> C(α, k) x<sup>k</sup>, recovering finite polynomials for nonnegative integers α and expanding roots like √(1 − x<sup>2</sup>) for term-by-term quadrature.

**How the definition helps.** Replacing factorials n!/(k!(n−k)!) by the falling product of k factors removes the restriction that α be a positive integer while keeping the k-th derivative of (1 + x)<sup>α</sup> at 0 equal to k! C(α, k) identically (our own). When α is a nonnegative integer n, the factor (n − n) kills all terms for k &gt; n automatically (our own).

**Wikipedia:** [Binomial series](https://en.wikipedia.org/wiki/Binomial_series). It says: “The binomial series is a generalization of the binomial formula to cases where the exponent is not a positive integer, where α is any complex number, and the power series on the right-hand side is expressed in terms of the (generalized) binomial coefficients.”

**Sources:**

- Isaac Newton, Epistola prior to Henry Oldenburg (13 June 1676)
- Derek T. Whiteside, The Mathematical Papers of Isaac Newton, Vol. I (1967)

### Orthogonal Latin squares build order-n magic squares in one sum

**Remember:** Two orthogonal order-n Latin squares hit every pair once, so M<sub>ij</sub> = n·A<sub>ij</sub> + B<sub>ij</sub> + 1 is a magic square.

*True by definition.* Rank \#10459. MSC 01A29 (History of East and Southeast Asian mathematics (non-Chinese, non-Japanese)), 05B15. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Two order-n Latin squares A and B with entries in {0, ..., n − 1} are mutually orthogonal (introduced in Choi Seok-jeong's 1700 Korean treatise Gusuryak, 67 years before Euler) if the n<sup>2</sup> superimposed ordered pairs (A<sub>ij</sub>, B<sub>ij</sub>) are all distinct.

**Problem.** Whenever an orthogonal pair (A, B) of order n exists with constant main-diagonal sums, the base-n combination M<sub>ij</sub> = n · A<sub>ij</sub> + B<sub>ij</sub> + 1 immediately yields a magic square of order n using 1..n<sup>2</sup>.

**How the definition helps.** Because the pairs (A<sub>ij</sub>, B<sub>ij</sub>) form a bijection onto {0, ..., n − 1}<sup>2</sup>, the base-n digits M<sub>ij</sub> hit every integer from 1 to n<sup>2</sup> exactly once, while the Latin property forces every row and column of A and B to sum to n(n − 1)/2 identically (our own). All the difficulty moves to constructing orthogonal pairs of a given order n — famously impossible for n = 2 and n = 6, yet solved for n = 9 by Choi Seok-jeong (our own).

**Wikipedia:** [Choi Seok-jeong](https://en.wikipedia.org/wiki/Choi_Seok-jeong), [Mutually orthogonal Latin squares](https://en.wikipedia.org/wiki/Mutually_orthogonal_Latin_squares). It says: “He published the Gusuryak in 1700, the first known literature on Latin squares, predating Leonhard Euler by at least 67 years. In combinatorics, two Latin squares of the same size (order) are said to be orthogonal if when superimposed the ordered paired entries in the positions are all distinct.”

**Sources:**

- Choi Seok-jeong, Gusuryak (1700)
- Charles J. Colbourn and Jeffrey H. Dinitz, Handbook of Combinatorial Designs (2007)

### Bhāvanā composition turns auxiliary triples into Pell solutions

**Remember:** Composing triples of x<sup>2</sup> − N y<sup>2</sup> = k multiplies their right-hand values k<sub>1</sub> k<sub>2</sub>, bootstrapping Pell solutions.

*True by definition.* Rank \#11287. MSC 01A32 (History of Indian mathematics), 11D09. arXiv math.HO, math.NT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In Brahmagupta's Brāhmasphuṭasiddhānta (628 CE) and Jayadeva–Bhāskara II's chakravala method, the composition (bhāvanā / samāsa) of two solution triples (x<sub>1</sub>, y<sub>1</sub>, k<sub>1</sub>) and (x<sub>2</sub>, y<sub>2</sub>, k<sub>2</sub>) of x<sup>2</sup> − N y<sup>2</sup> = k is the new triple (x<sub>1</sub> x<sub>2</sub> + N y<sub>1</sub> y<sub>2</sub>, x<sub>1</sub> y<sub>2</sub> + x<sub>2</sub> y<sub>1</sub>, k<sub>1</sub> k<sub>2</sub>).

**Problem.** If x<sup>2</sup> − N y<sup>2</sup> = k has an integer solution with k ∈ {−1, ±2, ±4}, then Pell's equation x<sup>2</sup> − N y<sup>2</sup> = 1 has a nontrivial integer solution (and infinitely many).

**How the definition helps.** By Brahmagupta's identity, (x<sub>1</sub><sup>2</sup> − N y<sub>1</sub><sup>2</sup>)(x<sub>2</sub><sup>2</sup> − N y<sub>2</sub><sup>2</sup>) = (x<sub>1</sub> x<sub>2</sub> + N y<sub>1</sub> y<sub>2</sub>)<sup>2</sup> − N(x<sub>1</sub> y<sub>2</sub> + x<sub>2</sub> y<sub>1</sub>)<sup>2</sup>, so composition is closed and strictly multiplies the residue k (our own). Squaring a k = −1 solution immediately gives k = 1, and scaling down by k for k = ±2 or ±4 yields an integer k = 1 solution in one or two steps (our own).

**Wikipedia:** [Chakravala method](https://en.wikipedia.org/wiki/Chakravala_method), [Brahmagupta's identity](https://en.wikipedia.org/wiki/Brahmagupta%27s_identity). It says: “From Brahmagupta's identity, we observe that for given N, for the equation x<sup>2</sup> − Ny<sup>2</sup> = k, this allows the "composition" (samāsa) of two solution triples (x<sub>1</sub>, y<sub>1</sub>, k<sub>1</sub>) and (x<sub>2</sub>, y<sub>2</sub>, k<sub>2</sub>) into a new triple.”

**Sources:**

- Brahmagupta, Brāhmasphuṭasiddhānta (628 CE), Chapter 18
- Bhāskara II, Bījagaṇita (1150 CE)

### Orthographic plan-elevation projections solve 3D geometry in 2D

**Remember:** Projecting 3D points orthogonally onto folded plan and elevation planes turns solid geometry into 2D drawings.

*True by definition. Confidence: medium.* Rank \#11368. MSC 01A73 (History of mathematics at specific universities), 51N05. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In Gaspard Monge's descriptive geometry (taught at the founding of the École Polytechnique in 1795), every point P = (x, y, z) in space is uniquely encoded by its pair of orthographic projections (x, y) onto a horizontal plane and (x, z) onto a perpendicular vertical plane hinged flat along the ground line.

**Problem.** True lengths, dihedral angles, tangent planes, and curves of intersection of three-dimensional surfaces can be constructed exactly on a flat sheet using only straightedge and compass.

**How the definition helps.** Because both orthographic views share the same x-coordinate along a single perpendicular projector line, a point's full 3D position is recovered without loss of metric information; rotating a plane into the horizontal or vertical reference plane turns any 3D measurement into an ordinary 2D Euclidean construction (our own). Monge's system standardized engineering drawing and directly inspired Poncelet's projective geometry (our own).

**Wikipedia:** [Descriptive geometry](https://en.wikipedia.org/wiki/Descriptive_geometry). It says: “Descriptive geometry is a type of technical drawing and the branch of geometry which allows the representation of three-dimensional objects in two dimensions by using a specific set of procedures. Gaspard Monge (1746–1818) is usually credited with the invention of descriptive geometry, called the "father of descriptive geometry" due to his developments in geometric problem solving.”

**Sources:**

- Gaspard Monge, Géométrie descriptive (1799)
- Ivor Grattan-Guinness, Convolutions in French Mathematics, 1800–1840 (1990)

### Apollonius's symptom unifies all three conics on one cone

**Remember:** Classifying a conic by whether y<sup>2</sup> equals, falls short of, or exceeds px unifies all three curves on one cone.

*True by definition.* Rank \#11769. MSC 01A20 (History of Greek and Roman mathematics), 51N20. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In Apollonius of Perga's Conics (Book I), any plane cutting a single oblique double cone defines a conic characterized by its symptom: comparing the square on the ordinate y<sup>2</sup> against the rectangle px on the abscissa x and latus rectum p gives equality (parabola), deficit (ellipse), or excess (hyperbola).

**Problem.** Parabolas, ellipses, and hyperbolas arise from one single cone rather than three distinct right cones (acute, right, obtuse), and their diameter, conjugate-diameter, and tangent theorems follow uniformly from the symptom.

**How the definition helps.** By replacing the cone's apex angle with an intrinsic area-application relation along a diameter of the section, Apollonius expresses all three curves in one coordinate-like family y<sup>2</sup> = px ± (p/d)x<sup>2</sup> (our own). Varying the cutting-plane tilt continuously interpolates all three types and reveals both branches of the hyperbola at once (our own).

**Wikipedia:** [Apollonius of Perga](https://en.wikipedia.org/wiki/Apollonius_of_Perga). It says: “Given a function, f(x), such that, in the applicability case, y<sup>2</sup> = g(x), in the no applicability case, either y<sup>2</sup> &gt; g(x) or y<sup>2</sup> &lt; g(x). In the former, g(x) falls short of y<sup>2</sup> by a quantity termed the ellipsis, "deficit". In the latter, g(x) overshoots by a quantity termed the hyperbole, "excess".”

**Sources:**

- Apollonius of Perga, Conics (c. 200 BCE), Book I, Propositions 11–13
- Michael N. Fried and Sabetai Unguru, Apollonius of Perga's Conica: Text, Context, Subtext (2001)

### Anthyphairetic quotient sequences compare ratios without real numbers

**Remember:** Equating ratios by alternating-subtraction quotients proves √2 irrational in one periodic loop \[1; 2, 2, ...\].

*True by definition. Confidence: medium.* Rank \#11823. MSC 01A85 (Historiography), 01A20, 11J70. arXiv math.HO, math.NT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** In David Fowler's historiographical reconstruction of pre-Eudoxean Greek ratio theory (anthyphairesis), the ratio of two magnitudes a &gt; b is defined by the sequence of integer quotients \[q<sub>0</sub>; q<sub>1</sub>, q<sub>2</sub>, ...\] generated by repeatedly subtracting the smaller magnitude from the larger (the simple continued fraction of a/b).

**Problem.** Two magnitudes are commensurable if and only if their anthyphairetic quotient sequence terminates, and geometric self-similarity proves incommensurability of the square's diagonal immediately via periodicity √2 = \[1; 2, 2, ...\].

**How the definition helps.** Subtracting the side from the diagonal of a unit square yields a similar smaller square whose residual ratio repeats after quotient 2, proving the quotient sequence is purely periodic and therefore never terminates — no real-number field or parity arithmetic needed (our own). This historiographical definition also recovers remarkably tight rational convergents (side and diagonal numbers) directly from Greek texts (our own).

**Wikipedia:** [David Fowler (mathematician)](https://en.wikipedia.org/wiki/David_Fowler_%28mathematician%29), [Continued fraction](https://en.wikipedia.org/wiki/Continued_fraction). It says: “David Herbert Fowler was a historian of Greek mathematics who published work on pre-Eudoxian ratio theory (using the process he called anthyphairesis). Any positive rational number can be expressed as a finite simple continued fraction, and any positive irrational number can be expressed as an infinite simple continued fraction.”

**Sources:**

- David H. Fowler, The Mathematics of Plato's Academy: A New Reconstruction (1987)
- Oskar Becker, Eudoxos-Studien I, Quellen und Studien zur Geschichte der Mathematik (1933)

### Fermat's adequality finds extrema by polynomial division

**Remember:** Setting f(x + e) adequal to f(x), dividing out e, and setting e = 0 finds polynomial extrema without limits.

*True by definition.* Rank \#12330. MSC 01A45 (History of mathematics in the 17th century), 26A06. arXiv math.HO, math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** In Fermat's Methodus ad disquirendam maximam et minimam (c. 1636), an extremum of a polynomial f(x) is characterized by adequality: setting f(x + e) approximately equal to f(x), canceling identical terms, dividing both sides by the nonzero increment e, and finally discarding every remaining term containing e.

**Problem.** Every local extremum (and tangent slope) of a polynomial f(x) satisfies the exact algebraic stationary equation f'(x) = 0, derived purely by finite polynomial arithmetic.

**How the definition helps.** For any polynomial, f(x + e) − f(x) is divisible by e with quotient f'(x) + e · g(x, e), so dividing by e before setting e = 0 isolates the linear coefficient f'(x) cleanly without ever dividing by zero (our own). Fermat thus extracts the algebraic derivative directly from the binomial expansion (our own).

**Wikipedia:** [Adequality](https://en.wikipedia.org/wiki/Adequality). It says: “Adequality is a technique developed by Pierre de Fermat in his treatise Methodus ad disquirendam maximam et minimam (a Latin treatise circulated in France c. 1636) to calculate maxima and minima of functions, tangents to curves, area, center of mass, least action, and other problems in calculus.”

**Sources:**

- Pierre de Fermat, Methodus ad disquirendam maximam et minimam (c. 1636)
- Carl B. Boyer, The History of the Calculus and Its Conceptual Development (1949)

### Circumcircle inscription makes cyclic polygon inradius sums invariant

**Remember:** Every triangle in a cyclic polygon shares circumradius R, so Carnot's identity makes total inradius invariant.

*True by definition.* Rank \#12390. MSC 01A27 (History of Japanese mathematics), 51M04. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In Edo-period Japanese temple geometry (sangaku), a cyclic n-gon is a convex polygon whose vertices all lie on a single circumcircle of radius R, partitioned into n − 2 triangles by non-intersecting diagonals.

**Problem.** The sum of the inradii of the triangles in any triangulation of a cyclic polygon is independent of the chosen triangulation, and conversely this invariance characterizes cyclic polygons (the Japanese theorem).

**How the definition helps.** By Carnot's theorem, each triangle satisfies r + R = d<sub>1</sub> + d<sub>2</sub> + d<sub>3</sub> (signed circumcenter-to-side distances); summing over all n − 2 triangles cancels every internal diagonal's opposite signed distances identically, leaving ∑ r<sub>i</sub> + (n − 2)R equal to the fixed sum of signed distances to the polygon's outer edges (our own). Sharing one circumcircle forces the common R that makes diagonal flips cancel (our own).

**Wikipedia:** [Japanese theorem for cyclic polygons](https://en.wikipedia.org/wiki/Japanese_theorem_for_cyclic_polygons), [Sangaku](https://en.wikipedia.org/wiki/Sangaku). It says: “In geometry, the Japanese theorem states that no matter how one triangulates a cyclic polygon, the sum of inradii of triangles is constant. Conversely, if the sum of inradii is independent of the triangulation, then the polygon is cyclic. The Japanese theorem follows from Carnot's theorem; it is a Sangaku problem.”

**Sources:**

- Hidetoshi Fukagawa and Tony Rothman, Sacred Mathematics: Japanese Temple Geometry (2008)
- Roger A. Johnson, Advanced Euclidean Geometry (1929)

### Seki's determinant reduces polynomial elimination to one scalar

**Remember:** Defining the determinant as a signed diagonal sum lets Seki eliminate a variable by testing one resultant = 0.

*True by definition.* Rank \#12610. MSC 01A27 (History of Japanese mathematics), 15A15. arXiv math.HO. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In Kaifukudai no Hō (1683, predating Leibniz's 1693 letter), the Japanese wasan master Seki Takakazu defines the determinant of a square array of polynomial coefficients as a signed sum of products of entries chosen one from each row and column (crossed diagonals with signs).

**Problem.** Two univariate polynomials share a common root if and only if the determinant of their coefficient elimination array (the resultant) vanishes.

**How the definition helps.** Writing the elimination condition as a homogeneous linear system in powers of the eliminated variable reduces existence of a common root to linear dependence of rows, which vanishes precisely when the signed diagonal sum is zero (our own). Seki replaces repeated ad hoc substitutions with one systematic scalar invariant (our own).

**Wikipedia:** [Seki Takakazu](https://en.wikipedia.org/wiki/Seki_Takakazu). It says: “In 1683, Seki pushed ahead with elimination theory, based on resultants, in the Kaifukudai no Hō. To express the resultant, he developed the notion of the determinant.”

**Sources:**

- Seki Takakazu, Kaifukudai no Hō (Method of Solving Hidden Problems, 1683)
- David Eugene Smith and Yoshio Mikami, A History of Japanese Mathematics (1914)

### Sona mirror grids make single-line loop counts equal gcd(m, n)

**Remember:** Modeling Chokwe sona sand drawings as 45° billiard paths on an m × n dot grid makes the loop count equal gcd(m, n).

*True by definition. Confidence: medium.* Rank \#12647. MSC 01A11 (History of mathematics of the indigenous cultures of Africa, Asia, and Oceania), 01A07, 05C45. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In Chokwe and Luchazi sona (singular lusona) sand drawings — formalized mathematically by Paulus Gerdes via mirror curves — a closed curve weaves at 45° around an m × n rectangular grid of dots, reflecting off the rectangle boundary like light rays off mirrors.

**Problem.** A rectangular m × n sona mirror grid is traced by a single unbroken closed line (monolinear drawing) if and only if m and n are coprime, and in general splits into exactly gcd(m, n) closed loops.

**How the definition helps.** Unfolding the billiard reflections tiles the plane with a 2m × 2n torus on which the 45° trajectory is a straight line of slope 1, whose orbit period is lcm(2m, 2n) and hence whose total number of distinct closed components is 2mn / lcm(m, n) = gcd(m, n) (our own). Adding internal mirrors then merges loops locally to force monolinearity for composite grids (our own).

**Wikipedia:** [Lusona](https://en.wikipedia.org/wiki/Lusona), [Paulus Gerdes](https://en.wikipedia.org/wiki/Paulus_Gerdes). It says: “Sona (sing. lusona) drawing is an ideographic tradition known across eastern Angola, northwestern Zambia and adjacent areas of the Democratic Republic of the Congo, and is mainly practiced by the Chokwe and Luchazi peoples. These ideographs function as mnemonic devices to help remember proverbs, fables, games, riddles and animals, and to transmit knowledge.”

**Sources:**

- Paulus Gerdes, Geometry from Africa: Mathematical and Educational Explorations (1999)
- Marcia Ascher, Mathematics Elsewhere (2002)

### Alternating over-under crossings make Celtic knot diagrams 2-colorable

**Remember:** Alternating over-under crossings along every strand make knot regions checkerboard 2-colorable and minimal.

*True by definition.* Rank \#12690. MSC 01A15 (History of mathematics of the indigenous cultures of Europe (pre-Greek, etc.)), 57K10. arXiv math.HO, math.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** An alternating knot or link diagram — pervasive in Insular and Celtic interlaced knotwork — is a planar projection in which crossings strictly alternate over, under, over, under as one traverses every closed strand.

**Problem.** The faces of every alternating link diagram admit a consistent checkerboard 2-coloring whose black faces define a planar Tait graph, and every reduced alternating diagram achieves the minimum possible crossing number (Tait's first conjecture).

**How the definition helps.** Because every vertex of the flattened shadow has degree 4, its dual graph is bipartite, giving the checkerboard 2-coloring immediately; the alternating rule then ensures all edges of the corresponding Tait graph carry the same crossing sign (our own). Proving that no sequence of Reidemeister moves can lower the crossing count of a reduced alternating diagram moved the deep work to the Jones polynomial in 1987 (our own).

**Wikipedia:** [Alternating knot](https://en.wikipedia.org/wiki/Alternating_knot), [Celtic knot](https://en.wikipedia.org/wiki/Celtic_knot). It says: “In knot theory, a knot or link diagram is alternating if the crossings alternate under, over, under, over, as one travels along each component of the link. This fact and useful properties of alternating knots, such as the Tait conjectures, was what enabled early knot tabulators, such as Tait, to construct tables with relatively few mistakes or omissions.”

**Sources:**

- Peter G. Tait, On Knots I–III, Transactions of the Royal Society of Edinburgh (1877–1885)
- Peter R. Cromwell, Knots and Links (2004)

### The angle of parallelism creates an absolute length scale

**Remember:** Defining the limiting parallel angle Π(a) via tan(Π(a)/2) = e<sup>−a</sup> pairs lengths bijectively with angles.

*True by definition.* Rank \#12839. MSC 01A55 (History of mathematics in the 19th century), 51M10. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** In Nikolai Lobachevsky's hyperbolic geometry (1829), given a point at perpendicular distance a from a line L, the angle of parallelism Π(a) is the least angle with the perpendicular such that a ray through the point fails to intersect L, satisfying tan(Π(a)/2) = e<sup>−a</sup> (in curvature −1 units).

**Problem.** Hyperbolic geometry possesses an intrinsic absolute unit of length (the distance a with Π(a) = π/4), and no two non-congruent triangles can be similar.

**How the definition helps.** Because Π(a) decreases strictly from π/2 to 0 as a runs from 0 to ∞, every positive length corresponds uniquely to an angle, which is intrinsically dimensionless (our own). Rescaling a triangle's sides changes its angle sum, so angle equality forces congruence — a striking contrast to Euclidean scale invariance (our own).

**Wikipedia:** [Angle of parallelism](https://en.wikipedia.org/wiki/Angle_of_parallelism). It says: “Given a point not on a line, drop a perpendicular to the line from the point. Let a be the length of this perpendicular segment, and Π(a) be the least angle such that the line drawn through the point does not intersect the given line.”

**Sources:**

- Nikolai I. Lobachevsky, On the Principles of Geometry (1829) and Geometrische Untersuchungen zur Theorie der Parallellinien (1840)
- Roberto Bonola, Non-Euclidean Geometry (1912)

### Eigenfactor weights citations recursively so Perron–Frobenius ranks journals

**Remember:** Defining journal rank as the stationary vector of a teleporting citation walk guarantees uniqueness by Perron.

*True by definition.* Rank \#12873. MSC 01A90 (Bibliographic studies), 15B51. arXiv math.HO, cs.DL. Level 2: later undergraduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Eigenfactor score (Bergstrom and West, 2007) models a researcher hopping across the journal-to-journal citation matrix with zero self-citations and a small random-teleportation restart, defining each journal's influence as its component in the stationary eigenvector of this stochastic transition matrix.

**Problem.** Every journal in a bibliographic network receives a unique, strictly positive, self-consistent importance score that resists manipulation by self-citation cliques.

**How the definition helps.** Adding a positive teleportation term makes the column-stochastic citation matrix strictly positive (primitive), so the Perron–Frobenius theorem immediately guarantees a unique strictly positive dominant eigenvector with eigenvalue 1 that power iteration converges to geometrically (our own). Zeroing the diagonal and weighting incoming citations by the citing journal's own score prevents small mutual-citation rings from inflating their rank (our own).

**Wikipedia:** [Eigenfactor](https://en.wikipedia.org/wiki/Eigenfactor). It says: “Journals are rated according to the number of incoming citations, with citations from highly ranked journals weighted to make a larger contribution to the eigenfactor than those from poorly ranked journals. Citation metrics like eigenfactor or PageRank-based scores reduce the effect of self-referential groups.”

**Sources:**

- Carl T. Bergstrom, Jevin D. West, and Marc A. Wiseman, The Eigenfactor Metrics, Journal of Neuroscience (2008)
- Oskar Perron, Zur Theorie der Matrices, Mathematische Annalen (1907)

### Intersecting conics construct every positive cubic root

**Remember:** Reading positive cubic roots as abscissas where a parabola meets a circle or hyperbola solves all 14 cubic types.

*True by definition.* Rank \#13024. MSC 01A30 (History of mathematics in the Golden Age of Islam), 14H50. arXiv math.HO, math.AG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** In Omar Khayyam's Treatise on Demonstration of Problems of Algebra (c. 1070), after fixing a unit length for dimensional homogeneity, the positive real roots of a cubic equation (such as x<sup>3</sup> + a<sup>2</sup> x = a<sup>2</sup> b) are defined geometrically as the x-coordinates of intersection points of two conic sections (here the parabola x<sup>2</sup> = ay and the circle x<sup>2</sup> + y<sup>2</sup> = bx).

**Problem.** Every one of the fourteen irreducible cubic equation types with positive terms admits a geometric construction of all its positive real roots via intersections of circles, parabolas, and hyperbolas.

**How the definition helps.** Substituting y = x<sup>2</sup>/a splits a degree-3 condition into two degree-2 equations whose loci are familiar Apollonian conics (our own). Existence and root counts then follow visually from whether the two conics cross or touch, bypassing algebraic radicals that remained unknown for five centuries (our own).

**Wikipedia:** [Omar Khayyam](https://en.wikipedia.org/wiki/Omar_Khayyam). It says: “As a mathematician, Omar Khayyam was the first to provide a general solution for all third-degree polynomials by using the intersection of two conic sections, a method often later attributed to Descartes.”

**Sources:**

- Omar Khayyam, Risāla fī'l-barāhīn 'alā masā'il al-jabr wa'l-muqābala (c. 1070)
- Roshdi Rashed and Bijan Vahabzadeh, Omar Khayyam the Mathematician (2000)

### Kinship permutation groups certify consistent marriage-class cycles

**Remember:** Encoding Aboriginal marriage sections as a permutation group reduces consistent cross-cousin rules to closure.

*True by definition. Confidence: medium.* Rank \#13051. MSC 01A11 (History of mathematics of the indigenous cultures of Africa, Asia, and Oceania), 01A07, 20B05. arXiv math.HO, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In André Weil's group-theoretic formalization of Australian Aboriginal kinship systems (such as the four-section Kariera and eight-subsection Aranda/Warlpiri systems), marriage types form a finite set acted on by two permutations: mother-to-child and father-to-child descent.

**Problem.** A kinship system enforces symmetric reciprocal marriage rules without forbidding any lineage from marrying if and only if the descent permutations generate a transitive regular group action (such as the Klein four-group or the dihedral group D<sub>4</sub>).

**How the definition helps.** Representing each descent step as a group generator turns checking multi-generation marriage consistency — such as whether a child's cross-cousins always fall in the permitted spouse class — into verifying simple group relations like r<sup>4</sup> = s<sup>2</sup> = 1 and srs = r<sup>−1</sup> (our own). All ethnographic complexity distills into the Cayley graph of a tiny finite group (our own).

**Wikipedia:** [Australian Aboriginal kinship systems](https://en.wikipedia.org/wiki/Australian_Aboriginal_kinship_systems). It says: “Aboriginal Australian kinship comprises the systems of Aboriginal customary law governing social interaction relating to kinship in traditional Aboriginal cultures. It is an integral part of the culture of every Aboriginal group across Australia, and particularly important with regard to marriages between Aboriginal people.”

**Sources:**

- André Weil, On the Algebraic Study of Certain Types of Marriage Laws, in C. Lévi-Strauss, Les structures élémentaires de la parenté (1949)
- Marcia Ascher, Ethnomathematics: A Multicultural View of Mathematical Ideas (1991)

### Thābit numbers make the amicable-pair divisor-sum check algebraic

**Remember:** Defining p = 3·2<sup>n−1</sup> − 1, q = 3·2<sup>n</sup> − 1, r = 9·2<sup>2n−1</sup> − 1 forces σ(2<sup>n</sup> pq) = σ(2<sup>n</sup> r) = 2<sup>n</sup>(pq + r) when prime.

*True by definition. Confidence: medium.* Rank \#13167. MSC 01A30 (History of mathematics in the Golden Age of Islam), 11A25. arXiv math.HO, math.NT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Thābit number (introduced by 9th-century Baghdadi mathematician Thābit ibn Qurra) is an integer of the form K<sub>n</sub> = 3 · 2<sup>n</sup> − 1, paired with K<sub>n−1</sub> = 3 · 2<sup>n−1</sup> − 1 and R<sub>n</sub> = 9 · 2<sup>2n−1</sup> − 1.

**Problem.** Whenever p = K<sub>n−1</sub>, q = K<sub>n</sub>, and r = R<sub>n</sub> are all prime (for n ≥ 2), the integers M = 2<sup>n</sup> pq and N = 2<sup>n</sup> r form an amicable pair, meaning each equals the sum of the proper divisors of the other.

**How the definition helps.** Because the sum-of-divisors function σ is multiplicative and p + 1 = 3·2<sup>n−1</sup>, q + 1 = 3·2<sup>n</sup>, r + 1 = 9·2<sup>2n−1</sup> = (p + 1)(q + 1), one gets σ(2<sup>n</sup> pq) = (2<sup>n+1</sup> − 1)(p + 1)(q + 1) = σ(2<sup>n</sup> r) = 2<sup>n</sup>(pq + r) identically (our own). The infinite search for amicable pairs collapses to checking primality of three numbers, yielding (220, 284), (17296, 18416), and (9363584, 9437056) (our own).

**Wikipedia:** [Thabit number](https://en.wikipedia.org/wiki/Thabit_number). It says: “In number theory, a Thabit number, Thâbit ibn Qurra number, or 321 number is an integer of the form 3·2<sup>n</sup> − 1 for a non-negative integer n. The 9th century mathematician, physician, astronomer and translator Thābit ibn Qurra is credited as the first to study these numbers and their relation to amicable numbers.”

**Sources:**

- Thābit ibn Qurra, Book on the Determination of Amicable Numbers (9th century)
- J. L. Berggren, Episodes in the Mathematics of Medieval Islam (1986)

### Shared copying errors organize surviving manuscripts into a stemma tree

**Remember:** Grouping manuscripts by shared scribal errors builds a descent tree where independent branches fix the archetype.

*True by definition. Confidence: medium.* Rank \#13182. MSC 01A85 (Historiography), 05C05. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In stemmatic textual criticism (Lachmann's method, fundamental to editing historical mathematical manuscripts such as Euclid, Archimedes, and Diophantus), witnesses are grouped into a directed family tree (stemma codicum) by shared conjunctive errors — non-trivial copying mistakes too unlikely to arise independently.

**Problem.** When copying is strictly vertical (no cross-contamination), any reading shared by two independent branches of a three-branch stemma uniquely determines the lost archetype reading, and a manuscript's copy adds zero independent authority once its exemplar survives.

**How the definition helps.** Treating shared conjunctive errors as irreversible mutations along tree edges turns manuscript affiliation into phylogenetic tree reconstruction: two branches cannot independently invent the same complex corruption, so their agreement must trace back to their lowest common ancestor (our own). Historiographical work then focuses on detecting contamination where scribes merged multiple exemplars (our own).

**Wikipedia:** [Textual criticism](https://en.wikipedia.org/wiki/Textual_criticism). It says: “Historically, scribes who were paid to copy documents may have been literate, but many were simply copyists, mimicking the shapes of letters without necessarily understanding what they meant. This means that unintentional alterations were common when copying manuscripts by hand. If a scholar has several versions of a manuscript but no known original, then established methods of textual criticism can be used”

**Sources:**

- Paul Maas, Textual Criticism (1958)
- Reviel Netz and William Noel, The Archimedes Codex (2007)

### The evolute of a cycloid constructs an isochronous pendulum

**Remember:** Defining the evolute as the envelope of normals shows a cycloid's evolute is a congruent cycloid, giving isochrony.

*True by definition.* Rank \#13355. MSC 01A45 (History of mathematics in the 17th century), 53A04. arXiv math.HO, math.DG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Developed systematically by Christiaan Huygens in Horologium Oscillatorium (1673), the evolute of a smooth plane curve is the locus of its centers of curvature — equivalently, the envelope of its normal lines — and the original curve is an involute traced by the end of a taut string unwinding from the evolute.

**Problem.** A pendulum bob whose cord wraps against two cycloidal cheeks swings along a congruent cycloid and therefore has a period strictly independent of its starting amplitude (the tautochrone property).

**How the definition helps.** Because the involute's tangent is perpendicular to the unwinding string, knowing the evolute of a cycloid is a congruent shifted cycloid immediately forces a flexible string wrapping along cycloidal cheeks to guide the bob along an exact cycloid (our own). Huygens turns a curved constraint-design problem into one curvature-locus calculation (our own).

**Wikipedia:** [Evolute](https://en.wikipedia.org/wiki/Evolute), [Tautochrone curve](https://en.wikipedia.org/wiki/Tautochrone_curve). It says: “In the differential geometry of curves, the evolute of a curve is the locus of all its centers of curvature. Equivalently, an evolute is the envelope of the normals to a curve. Huygens formulated his theory of evolutes sometime around 1659 to help solve the problem of finding the tautochrone curve.”

**Sources:**

- Christiaan Huygens, Horologium Oscillatorium (1673)
- Joella G. Yoder, Unrolling Time: Christiaan Huygens and the Mathematization of Nature (1988)

### Lotka's inverse-square law fixes single-paper share via ∑ 1/n<sup>2</sup>

**Remember:** Modeling author productivity by p(n) = C / n<sup>2</sup> fixes C = 6/π<sup>2</sup> ≈ 60.8% directly from the Basel sum ∑ 1/n<sup>2</sup> = π<sup>2</sup>/6.

*True by definition. Confidence: medium.* Rank \#13368. MSC 01A80 (Sociology (and profession) of mathematics), 62P25. arXiv math.HO, math.ST. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Alfred J. Lotka's 1926 inverse-square law of scientific productivity models the proportion of publishing authors who contribute exactly n papers in a field as p(n) = C / n<sup>2</sup> (or more generally C / n<sup>α</sup>).

**Problem.** Under the exact inverse-square exponent α = 2, normalizing the probability distribution forces the single-paper share to be C = 6 / π<sup>2</sup> ≈ 60.8%, with 15.2% writing two papers and 6.8% writing three.

**How the definition helps.** Requiring ∑<sub>n=1</sub><sup>∞</sup> C / n<sup>2</sup> = 1 immediately evaluates C = 1 / ζ(2) = 6 / π<sup>2</sup> from Euler's Basel identity with no free parameters left to fit (our own). Checking whether a real discipline's publication histogram matches 6/π<sup>2</sup> turns a sociological productivity question into a sharp one-parameter statistical test (our own).

**Wikipedia:** [Lotka's law](https://en.wikipedia.org/wiki/Lotka%27s_law). It says: “Lotka's law, named after Alfred J. Lotka, is one of a variety of special applications of Zipf's law. It describes the frequency of publication by authors in any given field.”

**Sources:**

- Alfred J. Lotka, The Frequency Distribution of Scientific Productivity, Journal of the Washington Academy of Sciences (1926)

### Complementary vertex pairs solve Choi's hexagonal tortoise sum

**Remember:** Pairing vertices of Choi's honeycomb to sum to N + 1 forces every hexagon's six vertices to sum to 3(N + 1).

*True by definition. Confidence: medium.* Rank \#13411. MSC 01A29 (History of East and Southeast Asian mathematics (non-Chinese, non-Japanese)), 05C78. arXiv math.HO, math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In Choi Seok-jeong's hexagonal tortoise problem (Jisugwimundo, Gusuryak, 1700), the N vertices of a planar honeycomb of hexagons are labeled bijectively with 1..N so that each hexagon's six vertices decompose into three complementary pairs summing to N + 1.

**Problem.** Every hexagon in Choi's 9-cell, 30-vertex tortoise lattice automatically achieves the identical vertex sum 3(30 + 1) = 93 without trial-and-error arithmetic across overlapping faces.

**How the definition helps.** Restricting labels to complementary pairs (k, N + 1 − k) placed along matching edges of every hexagon makes every 6-vertex face sum to three copies of N + 1 identically (our own). The combinatorial task reduces from solving linear equations over 30 variables to finding a valid pairing of edges across the hexagonal graph (our own).

**Wikipedia:** [Hexagonal tortoise problem](https://en.wikipedia.org/wiki/Hexagonal_tortoise_problem). It says: “The hexagonal tortoise problem was invented by Korean aristocrat and mathematician Choi Seok-jeong (1646–1715). It is a mathematical problem that involves a hexagonal lattice, like the hexagonal pattern on some tortoises' shells, to the (N) vertices of which must be assigned integers (from 1 to N) in such a way that the sum of all integers at the vertices of each hexagon is the same.”

**Sources:**

- Choi Seok-jeong, Gusuryak (1700)
- Sung Sa Hong, History of Mathematics in Korea, in Encounters between Mathematics and History (2014)

### Signed circle bend puts four kissing circles in one quadratic

**Remember:** Defining a circle's bend as k = ±1/r (negative if enclosing, 0 for a line) turns four-circle tangency into one law.

*True by definition.* Rank \#13444. MSC 01A45 (History of mathematics in the 17th century), 01A27, 51M04. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** In Descartes's 1643 letter to Princess Elisabeth (and independently in Edo-period Japanese sangaku geometry and Frederick Soddy's 1936 formulation), the bend (signed curvature) of a circle of radius r is k = +1/r for external tangency, k = −1/r if it encloses the other circles, and k = 0 for a straight line.

**Problem.** Any four mutually tangent circles (or lines) satisfy the single symmetric quadratic equation (k<sub>1</sub> + k<sub>2</sub> + k<sub>3</sub> + k<sub>4</sub>)<sup>2</sup> = 2(k<sub>1</sub><sup>2</sup> + k<sub>2</sub><sup>2</sup> + k<sub>3</sub><sup>2</sup> + k<sub>4</sub><sup>2</sup>).

**How the definition helps.** Replacing radii by signed reciprocals k = ±1/r absorbs internal tangency as a sign flip and straight lines as the continuous limit k = 0 (our own). Without signed bends, Descartes's original radius relation breaks into separate non-symmetric cases for enclosing circles and tangent lines (our own).

**Wikipedia:** [Descartes's theorem](https://en.wikipedia.org/wiki/Descartes%27s_theorem). It says: “In geometry, Descartes's theorem states that for every four kissing, or mutually tangent circles, the radii of the circles satisfy a certain quadratic equation. Frederick Soddy's 1936 poem The Kiss Precise summarizes the theorem in terms of the bends (signed inverse radii) of the four circles.”

**Sources:**

- René Descartes, Letter to Princess Elisabeth of Bohemia (November 1643)
- Hidetoshi Fukagawa and Tony Rothman, Sacred Mathematics: Japanese Temple Geometry (2008)

### The Tusi couple generates straight motion from two circles

**Remember:** A point on a radius-r circle rolling inside a radius-2r circle traces a straight diameter from circular motion.

*True by definition.* Rank \#13517. MSC 01A30 (History of mathematics in the Golden Age of Islam), 51N20. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** Introduced by Nasir al-Din al-Tusi in his 1247 Tahrir al-Majisti, a Tusi couple consists of a circle of radius r rolling without slipping inside a fixed circle of radius 2r, with a marked point P fixed on the circumference of the smaller circle.

**Problem.** As the small circle's center orbits at angular rate θ, the marked point P oscillates purely back and forth along a single straight diameter of the large circle as x(θ) = 2r cos θ, y(θ) = 0.

**How the definition helps.** Rolling without slipping inside a circle of twice the radius forces the small circle to counter-rotate at rate −θ relative to the center-line, so the two radius vectors r(cos θ, sin θ) and r(cos θ, −sin θ) cancel their vertical components identically (our own). Pure rectilinear harmonic motion thus emerges from two uniform circular motions (our own).

**Wikipedia:** [Tusi couple](https://en.wikipedia.org/wiki/Tusi_couple). It says: “The Tusi couple (also known as Tusi's mechanism) is a mathematical device in which a small circle rotates inside a larger circle twice the diameter of the smaller circle. Rotations of the circles cause a point on the circumference of the smaller circle to oscillate back and forth in linear motion along a diameter of the larger circle.”

**Sources:**

- Nasir al-Din al-Tusi, Tahrir al-Majisti (1247) and Tadhkira fi 'ilm al-hay'a (1261)
- George Saliba, Islamic Science and the Making of the European Renaissance (2007)

### Horn angle metric bisection gives a parabola

**Remember:** Points outside a disk equally far from circle and tangent are equidistant from center and shifted tangent.

*True by definition.* Rank \#13536. MSC 01A20 (History of Greek and Roman mathematics), 51M04. arXiv math.HO, math.MG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A horn angle is formed by a circle and one of its tangent lines. Its metric bisector is the set of points equally far from the circle and the tangent. Only points outside the open disk, on the circle's side of the tangent or on the tangent, are taken.

**Problem.** The metric bisector is a parabola. Its focus is the circle’s center and its directrix is the tangent shifted one radius away from the circle.

**How the definition helps.** Outside the open disk, the distance to the circle is the distance to the center minus the radius. So adding the radius to both distances makes the point equally far from the center and from the shifted tangent (our own derivation). Conversely, with origin at the contact point, y the signed height toward the center and r the radius, the parabola is x² = 4ry. So y ≥ 0, and the center distance y + r puts the point outside the open disk.

**Paper or page:** [Bisecting horn angles](https://arxiv.org/abs/2206.09499v1). It says: “The metric bisector of a horn angle formed by a circle and a tangent is the parabola with focus at the center of the circle, focal distance equal to the circle’s radius, and directrix parallel to the tangent.”

**Sources:**

- [Sergiy Koshkin, Bisecting horn angles](https://arxiv.org/abs/2206.09499v1)

### Abelian composition chains turn radical solvability into group theory

**Remember:** Defining a solvable group by a chain of abelian quotients reduces solvability by radicals to testing A<sub>5</sub>.

*True by definition.* Rank \#2564. MSC 01A70 (Biographies, obituaries, personalia, bibliographies), 12F10. arXiv math.HO, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite group G is solvable (the structural criterion sketched in Évariste Galois's 1832 eve-of-duel testament) if it admits a subnormal series 1 = G<sub>0</sub> ◁ G<sub>1</sub> ◁ ... ◁ G<sub>k</sub> = G with every quotient G<sub>i</sub> / G<sub>i−1</sub> abelian — equivalently, if its derived series terminates at 1.

**Problem.** A polynomial over a characteristic-zero field is solvable by radicals if and only if its Galois group of root permutations is solvable; hence the general quintic has no radical formula because S<sub>5</sub> contains the non-abelian simple group A<sub>5</sub>.

**How the definition helps.** Adjoining an nth root corresponds precisely to a cyclic (hence abelian) Galois quotient, so a tower of radical extensions mirrors a chain of abelian quotients of the symmetry group step for step (our own). All 350 years of algebraic manipulation collapse to verifying that A<sub>5</sub> has no nontrivial normal subgroups (our own).

**Wikipedia:** [Évariste Galois](https://en.wikipedia.org/wiki/%C3%89variste_Galois), [Solvable group](https://en.wikipedia.org/wiki/Solvable_group). It says: “While still in his teens, he was able to determine a necessary and sufficient condition for a polynomial to be solvable by radicals, thereby solving a problem that had been open for 350 years. Equivalently, a solvable group is a group whose derived series terminates in the trivial subgroup.”

**Sources:**

- Évariste Galois, Lettre à Auguste Chevalier (29 May 1832)
- Harold M. Edwards, Galois Theory (1984)

### Lagrange resolvents detect Galois subgroups by a rational root

**Remember:** A polynomial whose roots are the orbit of a G-invariant root expression has a rational root iff Gal(p) lies in G.

*True by definition.* Rank \#10075. MSC 01A50 (History of mathematics in the 18th century), 12F10. arXiv math.HO, math.AC. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Introduced by Joseph-Louis Lagrange (1770) to unify cubic and quartic radical formulas, a resolvent of a polynomial p for a permutation subgroup G is a polynomial whose coefficients depend polynomially on those of p and whose roots are the orbit of an expression invariant under G.

**Problem.** If the Galois group of p is contained in G, the resolvent has a rational root (and conversely when that root is simple), unifying the quadratic resolvent of the cubic and the cubic resolvent of the quartic while explaining why degree 5 resists reduction.

**How the definition helps.** An expression fixed by every permutation in G takes at most \[S<sub>n</sub> : G\] distinct values under S<sub>n</sub>, so its orbit polynomial has degree \[S<sub>n</sub> : G\] with symmetric (hence rational) coefficients (our own). When Gal(p) ⊂ G, that value is fixed by the entire Galois group and therefore rational — reducing degrees 3 and 4 to degrees 2 and 3, whereas in S<sub>5</sub> the smallest non-trivial index &gt; 2 is 5 or 6 (our own).

**Wikipedia:** [Resolvent (Galois theory)](https://en.wikipedia.org/wiki/Resolvent_%28Galois_theory%29). It says: “A resolvent for a permutation group G is a polynomial whose coefficients depend polynomially on the coefficients of a given polynomial p and has, roughly speaking, a rational root if and only if the Galois group of p is included in G. Resolvents were introduced by Joseph Louis Lagrange and systematically used by Évariste Galois.”

**Sources:**

- Joseph-Louis Lagrange, Réflexions sur la résolution algébrique des équations (1770–1771)
- David A. Cox, Galois Theory (2012)

### Fractal dimension quantifies rough self-similar sets exactly

**Remember:** Defining fractals by Hausdorff dimension above topological dimension gives self-similar scaling log N / log(1/r).

*Makes the theorem clean to state or prove.* Rank \#11551. MSC 01A60 (History of mathematics in the 20th century), 28A80. arXiv math.HO, math.MG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Coined and systematized by Benoit Mandelbrot (1975), a fractal is a geometric set whose Hausdorff–Besicovitch scaling dimension strictly exceeds its integer topological dimension, capturing fine structure at arbitrarily small scales.

**Problem.** A self-similar fractal made of N non-overlapping copies scaled by factor r (such as the Cantor set or Koch snowflake) has exact non-integer scaling dimension D = log(N) / log(1/r), distinguishing rough curves that all share topological dimension 1.

**How the definition helps.** Replacing integer topological dimension by the scaling exponent D for which r<sup>D-weighted</sup> covers remain finite and positive turns N · r<sup>D</sup> = 1 directly into D = log(N)/log(1/r) (our own). Thus the Koch curve has exact dimension log 4 / log 3 ≈ 1.262, resolving classical 19th-century "monsters" into a quantitative geometry of roughness (our own).

**Wikipedia:** [Fractal](https://en.wikipedia.org/wiki/Fractal). It says: “In mathematics, a fractal is a geometric shape containing detailed structure at arbitrarily small scales, usually having a fractal dimension strictly exceeding the topological dimension.”

**Sources:**

- Benoit B. Mandelbrot, Les Objets Fractals: Forme, Hasard et Dimension (1975)
- Benoit B. Mandelbrot, The Fractal Geometry of Nature (1982)

### Kuratowski's closure axioms cap closure-complement sets at 14

**Remember:** Axiomatizing closure k as extensive, idempotent, and additive collapses every word in {k, c} to at most 14 sets.

*True by definition.* Rank \#13226. MSC 01A60 (History of mathematics in the 20th century), 54A05. arXiv math.HO, math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** In Kazimierz Kuratowski's 1922 doctoral thesis, a topological space is defined by a closure operator k on subsets satisfying four axioms: k(∅) = ∅, S ⊂ k(S) (extensivity), k(k(S)) = k(S) (idempotence), and k(A ∪ B) = k(A) ∪ k(B) (finite additivity).

**Problem.** Repeatedly applying closure k and complement c to any single subset S of a topological space produces at most 14 distinct sets (Kuratowski's closure-complement theorem).

**How the definition helps.** Writing the topology directly via k and complement c reduces the whole theorem to three monoid identities: c<sup>2</sup> = 1, k<sup>2</sup> = k, and (k c)<sup>3</sup> k = k c k (which follows in two lines from extensivity and monotonicity of k) (our own). Every alternating word in k and c thus simplifies to length at most 7, giving at most 2 × 7 = 14 distinct operators (our own).

**Wikipedia:** [Kuratowski's closure-complement problem](https://en.wikipedia.org/wiki/Kuratowski%27s_closure-complement_problem), [Kuratowski closure axioms](https://en.wikipedia.org/wiki/Kuratowski_closure_axioms). It says: “In point-set topology, Kuratowski's closure-complement problem asks for the largest number of distinct sets obtainable by repeatedly applying the set operations of closure and complement to a given starting subset of a topological space. The answer is 14.”

**Sources:**

- Kazimierz Kuratowski, Sur l'opération Ā de l'Analysis Situs, Fundamenta Mathematicae (1922)
- John L. Kelley, General Topology (1955)

### The Langlands dual group makes automorphic functoriality statable

**Remember:** Swapping roots and coroots and extending by the Galois group forms ^L G, making automorphic lifts functorial.

*Makes the theorem clean to state or prove.* Rank \#3768. MSC 01A65 (Development of contemporary mathematics), 11S37. arXiv math.HO, math.NT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Introduced by Robert Langlands in his 1967 letter to André Weil, the Langlands dual group ^L G of a reductive algebraic group G over a field k is the semidirect product of the complex dual group Ĝ (obtained by swapping roots and coroots in the root datum) with the Galois (or Weil) group of k.

**Problem.** Automorphic representations of different reductive groups — including classical class field theory, Artin L-functions, and elliptic-curve modularity — organize into one functorial correspondence governed by homomorphisms ^L H → ^L G.

**How the definition helps.** Automorphic forms are not functorial in G itself, because G-homomorphisms go the wrong way or fail to exist between dual pairs like Sp<sub>2n</sub> and SO<sub>2n+1</sub>; passing to ^L G supplies the exact symmetry group whose semisimple conjugacy classes parametrize local unramified representations via the Satake isomorphism (our own). Proving functoriality for each specific map ^L H → ^L G remains the central engine of contemporary number theory (our own).

**Wikipedia:** [Langlands dual group](https://en.wikipedia.org/wiki/Langlands_dual_group). It says: “In mathematics, the Langlands dual group LG of a reductive algebraic group G (also called the L-group of G) is a group that controls the representation theory of G. The Langlands dual was introduced by Robert Langlands in a 1967 letter to André Weil. It is not exactly G with respect to which automorphic forms and representations are functorial, but LG.”

**Sources:**

- Robert P. Langlands, Letter to André Weil (January 1967)
- Stephen Gelbart, An Elementary Introduction to the Langlands Program, Bull. AMS (1984)

### The vanishing order of L(E, s) at s = 1 encodes global rational rank

**Remember:** Defining analytic rank as the zero order of L(E, s) at s = 1 turns rational rank into a local derivative test.

*Makes the theorem clean to state or prove.* Rank \#4648. MSC 01A67 (Future perspectives in mathematics), 11G40. arXiv math.HO, math.NT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For an elliptic curve E over ℚ, its Hasse–Weil L-function L(E, s) is defined as the Euler product over all primes p encoding the mod-p point counts \#E(𝔽<sub>p</sub>); the analytic rank of E is the order of vanishing ord<sub>s=1</sub> L(E, s) at the central point s = 1.

**Problem.** The Birch and Swinnerton-Dyer conjecture — a Millennium Prize Problem shaping future arithmetic geometry — asserts that the global Mordell–Weil rank of rational points E(ℚ) equals the analytic rank ord<sub>s=1</sub> L(E, s).

**How the definition helps.** Packaging easily computable finite-field counts \#E(𝔽<sub>p</sub>) into one analytic function L(E, s) translates an undecidably subtle global Diophantine question (infinitely many rational solutions) into a local Taylor-series check L(E, 1) = 0 (our own). The hard work lies in analytic continuation (via modularity) and constructing rational points (such as Heegner points) whenever L(E, 1) vanishes (our own).

**Wikipedia:** [Birch and Swinnerton-Dyer conjecture](https://en.wikipedia.org/wiki/Birch_and_Swinnerton-Dyer_conjecture). It says: “The points E(K) over a number field, for example over the rationals ℚ, are subtle and difficult to determine, but the L-function depends only on the points modulo all prime p and is much simpler: thus the conjecture is a local-to-global statement. More specifically, it is conjectured that the rank of the abelian group E(K) of points of E is the order of the zero of L(E, s) at s = 1”

**Sources:**

- B. J. Birch and H. P. F. Swinnerton-Dyer, Notes on Elliptic Curves I–II, J. Reine Angew. Math. (1963–1965)
- Andrew Wiles, The Birch and Swinnerton-Dyer Conjecture, in The Millennium Prize Problems (2006)

### Univalence equates isomorphic structures so transport is automatic

**Remember:** Viewing types as spaces and equating equivalence with identity makes theorems transport across isomorphisms.

*Makes the theorem clean to state or prove.* Rank \#6538. MSC 01A61 (History of mathematics in the 21st century), 03B38. arXiv math.HO, math.LO. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** In Vladimir Voevodsky's univalent foundations (2006–2013) and homotopy type theory, mathematical objects are types interpreted as homotopy spaces, equality between elements corresponds to paths, and the univalence axiom identifies equality of types (A = B) with homotopy equivalence (A ≃ B).

**Problem.** Every property or theorem proved about a mathematical structure (group, ring, space) transfers automatically along any isomorphism without manually re-proving invariance, and homotopy groups of spheres can be reasoned about synthetically inside a proof assistant.

**How the definition helps.** Because type-theoretic identity already obeys indiscernibility of identicals (transport along paths), declaring equivalences to be equalities turns the informal 'structure identity principle' into a formal theorem by one application of path induction (our own). The hard work shifts to constructing cubical or Kan-simplicial models proving univalence is consistent and computational (our own).

**Wikipedia:** [Univalent foundations](https://en.wikipedia.org/wiki/Univalent_foundations), [Homotopy type theory](https://en.wikipedia.org/wiki/Homotopy_type_theory). It says: “Types in univalent foundations do not correspond exactly to anything in set-theoretic foundations, but they may be thought of as spaces, with equal types corresponding to homotopy equivalent spaces and with equal elements of a type corresponding to points of a space connected by a path.”

**Sources:**

- The Univalent Foundations Program, Homotopy Type Theory: Univalent Foundations of Mathematics (2013)
- Vladimir Voevodsky, The Equivalence Axiom and Univalent Models of Type Theory (2010)
