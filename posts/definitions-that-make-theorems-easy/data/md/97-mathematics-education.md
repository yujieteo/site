### Counting residues gives Hermite’s floor identity

**Remember:** For x ≥ 0, the floor ⌊x⌋ is the number of positive integers at most x.

*True by definition.* MSC 97F40 (Integers, rational numbers (educational aspects)), 11A07. arXiv math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** For x ≥ 0, read ⌊x⌋ as the number of positive integers at most x.

**Problem.** Let x ≥ 0 and let n be a positive integer. Then ⌊x⌋ + ⌊x + 1/n⌋ + ⋯ + ⌊x + (n − 1)/n⌋ = ⌊nx⌋.

**How the definition helps.** Count the positive integers at most nx by their residue modulo n (our own proof). Each one is nk − j with k ≥ 1 and 0 ≤ j &lt; n, and nk − j ≤ nx means k ≤ x + j/n. So the class of j contributes ⌊x + j/n⌋, and the classes together give ⌊nx⌋.

**Paper or page:** [Hermite's identity and the quadratic reciprocity law](https://arxiv.org/abs/2206.01170v1). It says: “For all real values x ≥ 0 and all natural numbers n ≥ 1 we have ⌊x⌋ + ⌊x + 1/n⌋ + … + ⌊x + (n−1)/n⌋ = ⌊nx⌋.”

**Sources:**

- [Franz Lemmermeyer, Hermite's identity and the quadratic reciprocity law](https://arxiv.org/abs/2206.01170v1)

### Mediants minimize the denominator

**Remember:** For fractions a/b and c/d with positive denominators, the mediant (a + c)/(b + d) corresponds to the sum of integer vectors (b, a) and (d, c).

*True by definition.* MSC 97F40 (Integers, rational numbers (educational aspects)), 11B57. arXiv math.HO. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The mediant of two fractions a/b and c/d with positive denominators is (a + c)/(b + d). Treat each fraction a/b as the integer vector (b, a). Then the mediant is the sum of the two vectors.

**Problem.** If a/b &lt; c/d and bc − ad = 1, the mediant is the unique fraction between them with smallest positive denominator.

**How the definition helps.** When bc − ad = 1 the vectors (b, a) and (d, c) have determinant 1, so they form a basis of the integer lattice. So a fraction strictly between them has a vector m(b, a) + n(d, c) with positive integers m and n (our own proof). Its denominator mb + nd takes its smallest value b + d only when m = n = 1, which gives the mediant.

**Wikipedia:** [Mediant (mathematics)](https://en.wikipedia.org/wiki/Mediant_%28mathematics%29). It says: “The vertex of the parallelogram opposite to the origin of coordinates is the point (b+d,a+c), which is the mediant of a/b and c/d.”

**Sources:** none listed.

### Powers of ten detect terminating decimals

**Remember:** A number has a terminating decimal when it equals an integer divided by 10ᵏ for some k ≥ 0, giving k decimal places of 10⁻ᵏ.

*True by definition.* MSC 97F40 (Integers, rational numbers (educational aspects)), 11A63. arXiv math.HO. Level 1: early undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A number has a terminating decimal if it equals an integer divided by 10ᵏ for some k ≥ 0. Its k decimal places then count units of 10⁻ᵏ.

**Problem.** A reduced fraction has a terminating decimal exactly when its positive denominator has no prime factors other than 2 and 5.

**How the definition helps.** A reduced fraction p/q equals an integer over 10ᵏ exactly when q divides 10ᵏ, because p and q share no factor (our own). The divisors of powers of ten are exactly the numbers 2ᵃ5ᵇ (our own).

**Wikipedia:** [Repeating decimal](https://en.wikipedia.org/wiki/Repeating_decimal). It says: “if all the prime factors of the denominator of the fully reduced fractional form are also factors of the base.”

**Paper or page:** [Length of Reciprocal of Product of Powers of 2 and 5](https://proofwiki.org/wiki/Length_of_Reciprocal_of_Product_of_Powers_of_2_and_5). It says: “when expressed as a decimal expansion, terminate after m digits.”

**Sources:** none listed.

### Angles make roots of unity cyclic

**Remember:** The angle of a point on the complex unit circle is its counterclockwise turn from 1, measured in turns modulo one turn.

*True by definition.* MSC 97F50 (Real numbers, complex numbers (educational aspects)), 12D05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The angle of a point on the unit circle of the complex plane is its counterclockwise angle from 1. Measure the angle in turns and count it modulo one turn.

**Problem.** For every positive integer n, the complex nth roots of 1 under multiplication form a group isomorphic to the integers modulo n under addition.

**How the definition helps.** By Euler's formula, multiplying unit complex numbers adds their angles (our own). Raising to the nth power multiplies the angle by n, so the nth roots of 1 have angles j/n for j = 0, …, n − 1 (our own). Multiplying two roots adds their angles, so their indices j add modulo n (our own).

**Paper or page:** [Isomorphism between Roots of Unity under Multiplication and Integers under Modulo Addition](https://proofwiki.org/wiki/Isomorphism_between_Roots_of_Unity_under_Multiplication_and_Integers_under_Modulo_Addition). It says: “Then (Rₙ, ×) and (ℤₙ, +ₙ) are isomorphic algebraic structures.”

**Sources:** none listed.

### Signed triangles add to polygon area

**Remember:** The signed area of triangle PQR is half the determinant of Q − P and R − P, positive when counterclockwise and negating when vertex order reverses.

*Makes the theorem clean to state or prove.* MSC 97G30 (Area and volume (educational aspects)), 51N20, 01A50. arXiv math.HO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The signed area of a triangle PQR is half the determinant of the vectors Q − P and R − P. It is positive when the vertices run counterclockwise and changes sign when their order reverses.

**Problem.** For a simple polygon P₁…Pₙ traced counterclockwise and any point O, the signed areas of the triangles OPᵢPᵢ₊₁ sum to the area of the polygon.

**How the definition helps.** Triangulate the polygon, orient each triangle counterclockwise, and check that the three signed areas from O to its edges sum to its area. Each internal edge appears in two triangles with opposite directions, so its two contributions cancel and only the boundary edges remain (our own proof).

**Wikipedia:** [Shoelace formula](https://en.wikipedia.org/wiki/Shoelace_formula). It says: “The triangle formula sums up the oriented areas Aᵢ of triangles OPᵢPᵢ₊₁:”

**Sources:** none listed.

### Equilateral triangles have no unique Euler line

**Remember:** A triangle's Euler line joins its circumcenter, the center of the circle through its vertices, to its centroid, the average of its vertices, when distinct.

*Rules out counterexamples.* MSC 97G40 (Plane and solid geometry (educational aspects)), 01A50, 51M04. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The circumcenter of a triangle is the center of the circle through its three vertices. The centroid is the average of the three vertices. The Euler line is the line through the circumcenter and the centroid, when these two points differ.

**Problem.** Every nonequilateral triangle determines a unique Euler line, which also contains the orthocenter, where the altitudes meet.

**How the definition helps.** Put the circumcenter at the origin, write a, b, c for the vertex vectors, and let h = a + b + c (our own). Then h − a = b + c is perpendicular to b − c, because b and c have equal length. So h lies on the altitude from a, and in the same way on every altitude, so h is the orthocenter. The centroid is h/3, so h lies on the Euler line, and no line is determined only when h = 0, the equilateral case.

**Wikipedia:** [Euler line](https://en.wikipedia.org/wiki/Euler_line). It says: “In equilateral triangles, these four points coincide, but in any other triangle they are all distinct from each other”

**Sources:** none listed.

### Rhombi include squares for the diagonal test

**Remember:** A rhombus is a simple quadrilateral of positive area having four equal sides, including squares.

*Makes the theorem clean to state or prove.* MSC 97G40 (Plane and solid geometry (educational aspects)), 01A20, 51M04. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A rhombus is a simple quadrilateral of positive area with four equal sides, squares included.

**Problem.** A simple quadrilateral is a rhombus exactly when its diagonals bisect each other at right angles.

**How the definition helps.** Each vertex of a rhombus is equally far from its two neighbours, so it lies on the perpendicular bisector of the diagonal that joins them. So the diagonals are perpendicular and bisect each other (our own proof). Conversely, the four right triangles at the crossing have equal legs, so the four sides are equal. Excluding squares, as Euclid did, would break this exact test.

**Wikipedia:** [Rhombus](https://en.wikipedia.org/wiki/Rhombus). It says: “Euclid's original definition and some English dictionaries' definition of rhombus excludes squares, but modern mathematicians prefer the inclusive definition.”

**Paper or page:** [An analysis of Euclid's geometrical foundations](https://arxiv.org/abs/2501.17406v3). It says: “In every rhombus the diagonals intersect at their midpoints and are mutually perpendicular.”

**Sources:**

- [Peter M Johnson, An analysis of Euclid's geometrical foundations](https://arxiv.org/abs/2501.17406v3)

### Congruent shapes make similarity reflexive

**Remember:** Two plane figures are similar if a positive-factor dilation, possibly by one, followed by a rigid motion maps one onto the other.

*True by definition.* MSC 97G50 (Transformation geometry (educational aspects)), 51M05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Two plane figures are similar if a dilation by some positive factor, possibly one, followed by a rigid motion maps one onto the other.

**Problem.** Similarity is an equivalence relation on plane figures.

**How the definition helps.** Factor one makes every figure similar to itself (our own explanation). Inverting a similarity inverts its factor and composing similarities multiplies factors, which gives symmetry and transitivity. If factor one were excluded, an enlargement followed by its inverse would break transitivity (our own explanation).

**Wikipedia:** [Similarity (geometry)](https://en.wikipedia.org/wiki/Similarity_%28geometry%29). It says: “Two congruent shapes are similar, with a scale factor of 1.”

**Sources:** none listed.

### Center planes determine great circles

**Remember:** A great circle is where a plane through a sphere's center cuts the sphere, and antipodal points are the two ends of a diameter.

*True by definition.* MSC 97G60 (Plane and spherical trigonometry (educational aspects)), 51M09. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A great circle is the intersection of a sphere with a plane through its center. Antipodal points are the two ends of a diameter.

**Problem.** Two distinct nonantipodal points on a given sphere determine exactly one great circle of that sphere.

**How the definition helps.** Great circles through two points correspond to planes that contain the center and both points. Two distinct nonantipodal points have linearly independent radius vectors, which span exactly one plane through the center (our own explanation). Antipodal points have dependent vectors, and every plane containing their diameter gives a great circle through them.

**Wikipedia:** [Great circle](https://en.wikipedia.org/wiki/Great_circle). It says: “For any pair of distinct non-antipodal points on the sphere, there is a unique great circle passing through both.”

**Sources:** none listed.

### Directed angles add without cases

**Remember:** Each ray from a vertex has a counterclockwise direction from a fixed ray, and the directed angle from A to B is B's direction minus A's modulo 360°.

*True by definition. Confidence: medium.* MSC 97G60 (Plane and spherical trigonometry (educational aspects)), 51M04. arXiv math.HO. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Give each ray from a common vertex a direction, its counterclockwise angle from one fixed ray. The directed angle from ray A to ray B is the direction of B minus the direction of A, modulo 360°.

**Problem.** The directed angle from ray A to B plus that from B to C equals that from A to C modulo 360°.

**How the definition helps.** The middle direction cancels: (B − A) + (C − B) = C − A (our own). The ordinary smaller angle fails, since directions 0°, 90° and 0° give two angles of 90° but a total of 0° (our own counterexample).

**Wikipedia:** [Angle](https://en.wikipedia.org/wiki/Angle). It says: “the amount of rotation about the vertex of one ray to the other.”

**Sources:** none listed.

### Dot products handle vertical perpendiculars

**Remember:** The dot product of (a, b) and (c, d) is ac + bd, and a direction vector of a line is any nonzero vector along it.

*True by definition.* MSC 97G70 (Analytic geometry, vector algebra (educational aspects)), 51N20. arXiv math.HO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The dot product of plane vectors (a, b) and (c, d) is ac + bd. A direction vector of a line is any nonzero vector along the line.

**Problem.** In orthonormal plane coordinates, two lines with direction vectors (a, b) and (c, d) are perpendicular exactly when ac + bd = 0. The test needs no special case for vertical lines.

**How the definition helps.** In orthonormal coordinates, the dot product of nonzero vectors is the product of their lengths and the cosine of their angle (our own). So it vanishes exactly at a right angle. The dot product never divides, but the negative-reciprocal slope test is undefined for a vertical line (our own comparison).

**Wikipedia:** [Dot product](https://en.wikipedia.org/wiki/Dot_product). It says: “the cosine of the (non oriented) angle between two vectors of length one is defined as their dot product.”

**Sources:** none listed.

### Factoring makes rank symmetric

**Remember:** The rank of a matrix A is the smallest k with A = BC where B has k columns and C has k rows, taking k = 0 for the zero matrix.

*True by definition.* MSC 97H60 (Linear algebra (educational aspects)), 15A03. arXiv math.HO. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The rank of a matrix A is the smallest k with A = BC, where B has k columns and C has k rows. Take k = 0 for the zero matrix.

**Problem.** Every real matrix has row and column spaces of equal dimension.

**How the definition helps.** Transposing a factorization gives Aᵀ = CᵀBᵀ with the same k, so A and Aᵀ have the same rank (our own proof). The columns of A = BC lie in the span of the k columns of B, so k is at least the column-space dimension. A basis of the column space as the columns of B attains this, so the rank is the column-space dimension (our own proof). Applied to Aᵀ, the same rank is the row-space dimension.

**Paper or page:** [On the Column and Row Ranks of a Matrix](https://arxiv.org/abs/2112.06638v1). It says: “is equal to the dimension of its row space, i.e., the row rank and the column rank of a matrix A are equal.”

**Sources:**

- [Jun Lu, On the Column and Row Ranks of a Matrix](https://arxiv.org/abs/2112.06638v1)

### Odd parts become Fibonacci tilings

**Remember:** A composition writes n as an ordered positive-integer sum, and each odd part 2k + 1 encodes into a length-n tiling of 1-squares and 2-dominoes as k dominoes then one square.

*True by definition.* MSC 97K20 (Combinatorics (educational aspects)), 11B39. arXiv math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A composition of n is a way to write n as an ordered sum of positive integers, called parts. A tiling of length n covers a row of n cells with squares of length one and dominoes of length two. Encode a composition into odd parts as a tiling: each part 2k + 1 becomes k dominoes followed by one square.

**Problem.** For n ≥ 1, the number of compositions of n into odd parts is the nth Fibonacci number, where the sequence starts 1, 1.

**How the definition helps.** The encoding gives a tiling of length n that ends in a square, and cutting after each square recovers the parts. Removing the final square gives a bijection with all tilings of length n − 1 (our own bijection). Splitting by the first tile shows that tilings obey the Fibonacci recurrence, with one tiling each at lengths zero and one.

**Paper or page:** [Classical Fibonacci compositions](https://arxiv.org/abs/2509.04493v1). It says: “the number of compositions of n with only odd parts is the nth Fibonacci number”

**Sources:**

- [Brian Hopkins, Classical Fibonacci compositions](https://arxiv.org/abs/2509.04493v1)

### Parent edges count tree vertices

**Remember:** In a rooted tree, each nonroot vertex has a parent edge, the first edge on its unique path to the root, pairing every nonroot vertex with one edge.

*True by definition.* MSC 97K30 (Graph theory (educational aspects)), 05C05. arXiv math.HO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Pick a root of a tree, and give each other vertex its parent edge, the first edge on its unique path to the root. This pairs each nonroot vertex with one edge.

**Problem.** A finite tree with n vertices has n − 1 edges.

**How the definition helps.** Every edge is the parent edge of exactly one vertex: removing it splits the tree in two, and its endpoint on the side without the root must use it first (our own explanation). So the n − 1 nonroot vertices match the edges one to one.

**nLab:** [tree](https://ncatlab.org/nlab/show/tree). It says: “for every vertex x in G there is exactly one directed path from x to the root.”

**Paper or page:** [Comportamientos extraños del infinito: Gráficas Infinitas](https://arxiv.org/abs/2501.17870v1). It says: “Entonces existe una biyección φ: V ∖ {v₀} ⟶ E”

**Sources:**

- [David J. Fernández-Bretón, Jesús A. Flores Hinostrosa, V. Adrián Meza-Campa, and L. Gerardo Núñez Olmedo, Comportamientos extraños del infinito: Gráficas Infinitas](https://arxiv.org/abs/2501.17870v1)

### Inner products give the parallelogram law

**Remember:** In an inner product space, a vector's squared length ‖x‖² is its inner product ⟨x, x⟩ with itself.

*True by definition.* MSC 97H60 (Linear algebra (educational aspects)), 46C05. arXiv math.HO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In an inner product space, the squared length ‖x‖² of a vector x is its inner product ⟨x, x⟩ with itself.

**Problem.** In an inner product space, the squared diagonal lengths of a parallelogram have the same sum as its four squared side lengths.

**How the definition helps.** The squared length is an inner product, so it expands like a square: ‖x ± y‖² = ‖x‖² + ‖y‖² ± (⟨x, y⟩ + ⟨y, x⟩). For side vectors x and y the diagonals are x + y and x − y (our own explanation). Adding their expanded squared lengths cancels the mixed terms and leaves 2‖x‖² + 2‖y‖², the sum over the four sides.

**Wikipedia:** [Parallelogram law](https://en.wikipedia.org/wiki/Parallelogram_law). It says: “in an inner product space the parallelogram law is an algebraic identity, readily established using the properties of the inner product:”

**Paper or page:** [An Elementary Expository Study: From Metric Spaces to Hilbert Spaces](https://arxiv.org/abs/2510.24997v1). It says: “Let x and y be elements of an inner product space H. Then the following identity holds: ‖x + y‖² + ‖x − y‖² = 2(‖x‖² + ‖y‖²).”

**Sources:**

- [Pascual Jordan and John von Neumann, On Inner Products in Linear, Metric Spaces (1935)](https://doi.org/10.2307/1968653)

### Row swaps rescue triangular factorization

**Remember:** An LU factorization with row swaps of a square matrix A writes PA = LU with a permutation matrix P, lower triangular L having ones on its diagonal, and upper triangular U.

*Makes the theorem clean to state or prove.* MSC 97H60 (Linear algebra (educational aspects)), 15A23. arXiv math.HO. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** An LU factorization with row swaps of a square matrix A is an equation PA = LU. Here P is a permutation matrix, so PA is A with its rows reordered. L is lower triangular with ones on its diagonal, and U is upper triangular.

**Problem.** Every invertible real square matrix has an LU factorization with row swaps.

**How the definition helps.** After each elimination step the remaining block is invertible, so its first column has a nonzero entry to swap into the pivot (our own explanation). Without swaps the matrix with rows (0, 1) and (1, 0) fails (our own example). Its first row forces the first diagonal entry of U to be zero, which makes U singular.

**Wikipedia:** [LU decomposition](https://en.wikipedia.org/wiki/LU_decomposition). It says: “Without a proper ordering or permutations in the matrix, the factorization may fail to materialize.”

**Paper or page:** [Numerical Matrix Decomposition](https://arxiv.org/abs/2107.02579v7). It says: “to compute a full LU decomposition of an n × n nonsingular matrix.”

**Sources:**

- [Jun Lu, Numerical Matrix Decomposition](https://arxiv.org/abs/2107.02579v7)

### Darboux bounds absorb bad endpoints

**Remember:** A bounded function on a closed interval is Darboux integrable if every ε &gt; 0 admits a finite partition with ∑ width × (sup − inf) &lt; ε.

*True by definition.* MSC 97I50 (Integral calculus (educational aspects)), 26A42. arXiv math.HO. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** The oscillation of a bounded function on an interval is its supremum minus its infimum there. For a finite partition of a closed interval, add up width times oscillation over the subintervals. The function is Darboux integrable if, for every ε &gt; 0, some partition makes this sum less than ε.

**Problem.** A real function bounded on a closed interval and continuous at every interior point is Darboux integrable.

**How the definition helps.** Choose M &gt; 0 with \|f\| ≤ M, so every oscillation is at most 2M and a short subinterval adds little to the sum. Make the two end subintervals so short that their total width is below ε/(4M), so they add less than ε/2 (our own proof). On the closed middle interval f is uniformly continuous, so a fine partition adds less than ε/2 as well.

**Paper or page:** [Bounded Function Continuous on Open Interval is Darboux Integrable](https://proofwiki.org/wiki/Bounded_Function_Continuous_on_Open_Interval_is_Darboux_Integrable). It says: “Let f be continuous on (a, b). Let f be bounded on \[a, b\]. Then f is Darboux integrable on \[a, b\].”

**Sources:** none listed.
