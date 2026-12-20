### Min-plus matrix powers turn shortest-path algorithms into tropical linear algebra

**Remember:** Multiplying edge-weight matrices over the min-plus semiring computes k-step shortest paths as powers A<sup>⊗k</sup>.

*True by definition.* Rank \#1924. MSC 14T90 (Applications of tropical geometry), 05C38, 90C24. arXiv math.CO, cs.DS. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a weighted directed graph with edge-weight matrix A (setting A<sub>ij</sub> = ∞ for absent edges and 0 on the diagonal), its tropical matrix product (A ⊗ B)<sub>ij</sub> = min<sub>k</sub> (A<sub>ik</sub> + B<sub>kj</sub>) multiplies matrices over the tropical semiring (ℝ ∪ {∞}, min, +).

**Problem.** When a graph has no negative-weight cycles, the (n − 1)-th tropical matrix power A<sup>⊗(n−1)</sup> gives the exact all-pairs shortest-path distance matrix, unifying Bellman–Ford, Floyd–Warshall, and tropical eigenvalue cycle-mean theorems inside semiring linear algebra.

**How the definition helps.** Replacing ordinary (+, ×) in matrix multiplication by (min, +) literally reads (A<sup>⊗k</sup>)<sub>ij</sub> = min over k-edge paths of the sum of edge weights, making dynamic programming for shortest paths associative matrix exponentiation (our own). The hard work is exploiting tropical sparsity and fast subcubic approximations for large graphs.

**Wikipedia:** [Shortest path problem](https://en.wikipedia.org/wiki/Shortest_path_problem), [Tropical semiring](https://en.wikipedia.org/wiki/Tropical_semiring). It says: “In graph theory, the shortest path problem is the problem of finding a path between two vertices (or nodes) in a graph such that the sum of the weights of its constituent edges is minimized. In idempotent analysis, the tropical semiring is a semiring of extended real numbers with the operations of minimum (or maximum) and addition.”

**Sources:**

- P. Butkovič, Max-linear Systems: Theory and Algorithms, Springer (2010)

### Radical ideals give each affine algebraic set one ideal

**Remember:** A radical ideal contains f whenever it contains fⁿ, giving a one-to-one Nullstellensatz with zero sets.

*Rules out counterexamples.* Rank \#1009. MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** An ideal I is radical if f lies in I whenever some power fⁿ lies in I. Such an ideal never separates f from fⁿ, which have the same zeros (our own).

**Problem.** Over an algebraically closed field, affine algebraic sets correspond to radical ideals in the polynomial ring. The correspondence reverses inclusion.

**How the definition helps.** The strong Nullstellensatz says that the polynomials vanishing on V(I) form the radical √I, so each zero set comes from exactly one radical ideal. The ideals (x) and (x²) have the same zeros, but only (x) is radical (our own).

**Paper or page:** [Alg Geom: Affine Var, Theorem 4.4. (Hilbert's Nullstellensatz)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Given an affine variety V = V(I), the set of polynomials which vanish on all points of V is precisely √I.”

**Sources:** none listed.

### Coordinate rings turn affine variety maps into reverse ring maps

**Remember:** The coordinate ring k\[X\] holds polynomial functions on X, turning affine morphisms into reverse k-algebra maps.

*Makes the theorem clean to state or prove.* Rank \#2230. MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The coordinate ring k\[X\] consists of polynomial functions on the affine variety X over k. A map is polynomial if each output coordinate is a polynomial function.

**Problem.** For affine varieties X and Y over an algebraically closed field k, polynomial maps X → Y correspond to k-algebra maps k\[Y\] → k\[X\].

**How the definition helps.** Substitution along a polynomial map sends each function on Y to a function on X, which gives a k-algebra map (our own). Conversely, a k-algebra map sends the coordinates of Y to functions on X that satisfy the equations of Y, so they define a polynomial map X → Y (our own). The two constructions are inverse because the coordinates generate k\[Y\] (our own).

**nLab:** [affine variety](https://ncatlab.org/nlab/show/affine+variety). It says: “the algebra can be recovered as the coordinate ring of the variety; this correspondence is an equivalence of categories, if the morphisms are properly defined.”

**Sources:** none listed.

### Polynomial equations make polynomial maps Zariski continuous

**Remember:** The Zariski topology takes polynomial zero sets as closed, making every polynomial map continuous at once.

*True by definition.* Rank \#396. MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** In the Zariski topology on an affine variety, the closed sets are the common zero sets of polynomial functions.

**Problem.** Every polynomial map between affine varieties is continuous for the Zariski topology.

**How the definition helps.** The inverse image of a zero set is cut out by substituting the map's coordinate polynomials into its equations (our own). The results are still polynomials, so the inverse image is closed (our own).

**nLab:** [Zariski topology](https://ncatlab.org/nlab/show/Zariski+topology). It says: “These subsets are called the Zariski closed subsets.”

**Sources:** none listed.

### Affine charts reduce projective equations to ordinary polynomials

**Remember:** Projective points are nonzero vectors up to scaling, so setting xᵢ = 1 covers projective space by affine charts.

*True by definition.* Rank \#2107. MSC 14A10 (Varieties and morphisms). arXiv math.AG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A projective point is a nonzero coordinate vector up to a nonzero scalar. Its ith affine chart consists of the points with nonzero ith coordinate, which can then be scaled to 1.

**Problem.** The n + 1 affine charts cover every variety in projective n-space. Setting the chosen coordinate to 1 gives ordinary polynomial equations for each piece.

**How the definition helps.** Every point has some nonzero coordinate, so the n + 1 charts cover it, and in chart i it has a unique representative with xᵢ = 1 (our own). Homogeneous equations keep their zeros under rescaling, so setting xᵢ = 1 gives ordinary polynomial equations (our own).

**Wikipedia:** [Projective variety](https://en.wikipedia.org/wiki/Projective_variety). It says: “Thus, X is an algebraic variety covered by (n+1) open affine charts X ∩ Uᵢ.”

**Sources:** none listed.

### Elimination ideals cut out the Zariski closure of a projection

**Remember:** Intersecting an ideal I ⊂ k\[x, y\] with k\[y\] drops the x-variables and cuts out the closure of the y-projection.

*Makes the theorem clean to state or prove.* Rank \#8071. MSC 14A10 (Varieties and morphisms), 13P10. arXiv math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let I be an ideal of polynomials in two groups of variables x and y over a field k. The elimination ideal I ∩ k\[y\] consists of the polynomials in I that involve only the variables y.

**Problem.** Let k be algebraically closed, and let P be the projection of the zero set V(I) onto the y coordinates. The Zariski closure of P, the smallest zero set that contains P, is the zero set of I ∩ k\[y\].

**How the definition helps.** A polynomial in y vanishes on the projection exactly when it vanishes on V(I), and the strong Nullstellensatz then puts a power of it in I ∩ k\[y\] (our own). The projection itself need not be closed, since xy = 1 projects onto the line minus zero (our own).

**Wikipedia:** [Gröbner basis](https://en.wikipedia.org/wiki/Gr%C3%B6bner_basis). It says: “the (Zariski closure of) the projection of the algebraic set defined by the ideal I into the Y-subspace is defined by the ideal I ∩ K\[Y\].”

**Sources:** none listed.

### Irreducible spaces are nonempty, so prime ideals match irreducible varieties

**Remember:** Requiring irreducible spaces to be nonempty matches prime ideals bijectively with irreducible varieties.

*Rules out counterexamples.* Rank \#3550. MSC 14A10 (Varieties and morphisms), 13A15. arXiv math.AG, math.AC. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A space is irreducible if it is nonempty and cannot be expressed as a union of two proper closed subsets.

**Problem.** For a radical ideal I of ℂ\[x₁, …, xₙ\], I is prime exactly when its zero set V(I) is irreducible. Here V(I) has the Zariski topology, whose closed sets are the zero sets of ideals.

**How the definition helps.** Nonemptiness matches the rule that a prime ideal is proper, since the whole ring has an empty zero set (our own). For radical I, the Nullstellensatz makes I the ideal of all polynomials that vanish on V(I) (our own). Then ab ∈ I with a, b ∉ I splits V(I) into the proper closed sets V(I) ∩ V(a) and V(I) ∩ V(b), and the converse runs backward (our own).

**Wikipedia:** [Hyperconnected space](https://en.wikipedia.org/wiki/Hyperconnected_space). It says: “However some authors, especially those interested in applications to algebraic geometry, add an explicit condition that an irreducible space must be nonempty.”

**Paper or page:** [An Infinitely Large Napkin: Alg Geom: Affine Var](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let I be a radical ideal, and V = 𝕍(I) a nonempty variety. Then I is prime if and only if V is irreducible.”

**Sources:**

- [Evan Chen, An Infinitely Large Napkin (open textbook)](https://venhance.github.io/napkin/Napkin.pdf)

### Complex points at infinity with local lengths make Bézout's count exact

**Remember:** Counting complex projective crossings by local ring length mod both equations makes Bézout's count equal mn.

*Makes the theorem clean to state or prove.* Rank \#947. MSC 14C17 (Intersection theory, characteristic classes, intersection multiplicities in algebraic geometry), 14H50. arXiv math.AG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let P be a common point of two complex projective plane curves with no common component. In an affine chart around P, the local ring at P consists of the polynomial fractions whose denominators are nonzero at P. The intersection multiplicity at P is the dimension over ℂ of this local ring modulo both curve equations.

**Problem.** For complex projective plane curves of degrees m and n without a common component, the sum of their intersection multiplicities is mn.

**How the definition helps.** The definition counts complex points, points at infinity and tangencies, each with the right weight, so no intersection is lost. Bézout’s theorem is the deep fact that these weights add up to mn, the product of the degrees (our own). Without complex points, points at infinity and weights, the circle x² + y² = 1 and the line y = 2 would not meet at all (our own).

**Wikipedia:** [Bézout's theorem](https://en.wikipedia.org/wiki/B%C3%A9zout%27s_theorem). It says: “To properly account for all intersection points, it may be necessary to allow complex coordinates and include the points on the infinite line in the projective plane.”

**Sources:**

- [J.-P. Serre, Algèbre locale · multiplicités, Lecture Notes in Mathematics 11, Springer (1965; 3rd edition 1975)](https://doi.org/10.1007/978-3-540-37123-6)

### Linear systems of divisors turn spaces of sections into rational maps to ℙⁿ

**Remember:** Projectivizing a subspace V ⊂ H⁰(X, 𝒪(D)) turns divisor families into rational maps X ⇢ ℙ(V\*) regular off the base locus.

*True by definition.* Rank \#4056. MSC 14C20 (Divisors, linear systems, invertible sheaves), 14E25. arXiv math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A linear system of divisors on a variety X is a projective subspace \|V\| = ℙ(V) of the complete linear system \|D\| = ℙ(H⁰(X, 𝒪<sub>X</sub>(D))), parametrizing effective divisors linearly equivalent to D; its base locus is the common zero set of all sections in V.

**Problem.** Every linear system \|V\| of dimension r defines a rational map X ⇢ ℙʳ (the Kodaira map) sending x to the hyperplane of divisors passing through x, which is a regular morphism wherever the base locus is empty and an embedding when V separates points and tangent vectors.

**How the definition helps.** By definition, evaluating sections at a point x outside the base locus gives a nonzero linear functional on V up to scaling, producing a canonical map to ℙ(V\*) directly from divisor algebra (our own). The hard work in birational geometry is proving basepoint-freeness and computing H⁰(X, 𝒪(D)) via Riemann–Roch and vanishing theorems (our own).

**Wikipedia:** [Linear system of divisors](https://en.wikipedia.org/wiki/Linear_system_of_divisors). It says: “In algebraic geometry, a linear system of divisors is an algebraic generalization of the geometric notion of a family of curves; the dimension of the linear system corresponds to the number of parameters of the family. Linear systems of dimension 1, 2, or 3 are called a pencil, a net, or a web, respectively. A map determined by a linear system is sometimes called the Kodaira map.”

**Sources:**

- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)

### Pencils of hypersurfaces sweep a variety into a fibration after blowing up the base

**Remember:** A one-parameter family λF + μG = 0 maps X ⇢ ℙ¹ and becomes a fibration over ℙ¹ once its base locus F = G = 0 is blown up.

*Makes the theorem clean to state or prove.* Rank \#5931. MSC 14C21 (Pencils, nets, webs in algebraic geometry), 14D05. arXiv math.AG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A pencil in algebraic geometry is a one-dimensional linear system of divisors or hypersurfaces {λF + μG = 0 : \[λ:μ\] ∈ ℙ¹} spanned by two independent members; its base locus is the intersection {F = G = 0} common to all members of the pencil.

**Problem.** Blowing up the base locus resolves the rational map x ↦ \[F(x):G(x)\] into a genuine morphism X̃ → ℙ¹, sweeping the variety into a one-parameter family of hypersurface fibers whose topology controls that of X.

**How the definition helps.** Because a pencil is parameterized by a single projective ratio \[λ:μ\] ∈ ℙ¹, every point outside the base locus lies on a unique fiber, immediately reducing the geometry of an n-fold to a 1-parameter family of (n − 1)-folds (our own). The hard work is choosing a generic (Lefschetz) pencil whose singular fibers have only ordinary double points (our own).

**Wikipedia:** [Pencil (geometry)](https://en.wikipedia.org/wiki/Pencil_%28geometry%29). It says: “In geometry, a pencil is a family of geometric objects with a common property, for example the set of lines that pass through a given point or the set of circles that pass through two given points. Although the definition of a pencil is rather vague, the common characteristic is that the pencil is defined by a parameter whose value can be determined from any two of its members.”

**Sources:**

- Griffiths &amp; Harris, Principles of Algebraic Geometry (1978)

### The Segre embedding makes projective products projective via rank-1 matrices

**Remember:** Mapping (\[x<sub>i</sub>\], \[y<sub>j</sub>\]) to the rank-1 matrix \[x<sub>i</sub> y<sub>j</sub>\] embeds ℙᵐ × ℙⁿ as the vanishing of 2 × 2 minors in ℙ<sup>(m+1)(n+1)−1</sup>.

*True by definition.* Rank \#3720. MSC 14E25 (Embeddings in algebraic geometry), 14A10, 14N05. arXiv math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Segre embedding σ: ℙᵐ × ℙⁿ → ℙ<sup>(m+1)(n+1)−1</sup> sends (\[x<sub>0</sub>:…:x<sub>m</sub>\], \[y<sub>0</sub>:…:y<sub>n</sub>\]) to the projective class of all pairwise products \[x<sub>i</sub> y<sub>j</sub>\], equivalently the projectivized tensor map (\[u\], \[v\]) ↦ \[u ⊗ v\].

**Problem.** The Segre image is cut out explicitly by the quadratic equations z<sub>ij</sub> z<sub>kl</sub> − z<sub>il</sub> z<sub>kj</sub> = 0 (vanishing of all 2 × 2 minors), proving immediately that the product of any two projective varieties is again a projective variety.

**How the definition helps.** Because a nonzero matrix has rank one if and only if it is an outer product u ⊗ v and if and only if all its 2 × 2 minors vanish, linear algebra hands us the exact projective equations of ℙᵐ × ℙⁿ (our own). The remaining work is checking that σ is a closed immersion on standard affine charts z<sub>ij</sub> ≠ 0 (our own).

**Wikipedia:** [Segre embedding](https://en.wikipedia.org/wiki/Segre_embedding). It says: “In mathematics, the Segre embedding is a map used in projective geometry to consider the cartesian product of two projective spaces as a projective variety. The Segre variety Σ<sub>n,m</sub> is the categorical product (in the category of projective varieties and homogeneous polynomial maps) of ℙ<sup>n</sup> and ℙ<sup>m</sup>.”

**Sources:**

- Shafarevich, Basic Algebraic Geometry 1 (2013)

### Lüroth's theorem forces every unirational curve to be rational via function fields

**Remember:** Translating dominant maps ℙ¹ ⇢ C into intermediate fields K ⊂ L ⊂ K(t) makes Gauss's lemma force L = K(u) and C ≅ ℙ¹.

*Makes the theorem clean to state or prove.* Rank \#2242. MSC 14E08 (Rationality questions in algebraic geometry), 12F20. arXiv math.AG, math.AC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A variety X of dimension d over a field K is rational if its function field K(X) ≅ K(t<sub>1</sub>, …, t<sub>d</sub>), and unirational if K(X) embeds into some purely transcendental extension K(t<sub>1</sub>, …, t<sub>m</sub>) (equivalently, X is dominated by a rational map from projective space).

**Problem.** Lüroth's theorem proves that every intermediate field K ⊊ L ⊆ K(t) is purely transcendental L = K(u), so every unirational curve over any field is rational—whereas in dimension three cubic threefolds and Artin–Mumford double solids are unirational yet irrational.

**How the definition helps.** Translating unirational curves into subfields of K(t) turns geometry into polynomial divisibility: taking a minimal polynomial of t over L with a nonconstant rational coefficient u ∈ L immediately forces \[K(t):K(u)\] ≤ \[K(t):L\] by Gauss's lemma, hence L = K(u) (our own). The hard work in higher dimensions is building birational invariants like intermediate Jacobians or torsion in H³ to refute Lüroth's problem (our own).

**Wikipedia:** [Lüroth's theorem](https://en.wikipedia.org/wiki/L%C3%BCroth%27s_theorem). It says: “In mathematics, Lüroth's theorem asserts that every field that lies between a field K and the rational function field K(X) must be generated as an extension of K by a single element of K(X). This result is named after Jacob Lüroth, who proved it in 1876.”

**Sources:**

- Hartshorne, Algebraic Geometry (1977)

### Birational varieties share a field of rational functions

**Remember:** Equating varieties with isomorphic dense open sets matches birational equivalence to function-field isomorphism.

*True by definition. Confidence: medium.* Rank \#2861. MSC 14E05 (Rational and birational maps), 14A10. arXiv math.AG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A rational function on an irreducible variety is a regular function on some nonempty open set. Two rational functions are equal if they agree on a smaller nonempty open set. Two irreducible varieties over k are birational if they have isomorphic nonempty open subsets.

**Problem.** Birational irreducible varieties over k have isomorphic fields of rational functions over k.

**How the definition helps.** Any two nonempty open sets of an irreducible variety meet, so rational functions can be added, multiplied and inverted, and they form a field (our own). An isomorphism between nonempty open subsets pulls regular functions back in both directions, so it identifies the two fields of rational functions (our own). Shrinking to the open subset loses nothing, because each rational function lives on some smaller open set anyway (our own).

**nLab:** [rational function on an affine variety](https://ncatlab.org/nlab/show/rational+function+on+an+affine+variety). It says: “A rational function is any element of the field of fractions of 𝒪(X), that is the function field of the variety.”

**Sources:** none listed.

### The canonical divisor turns Riemann's inequality into Riemann–Roch

**Remember:** Adding the dual specialty term ℓ(K − D) upgrades Riemann's bound to the exact equation ℓ(D) − ℓ(K − D) = deg D + 1 − g.

*Makes the theorem clean to state or prove.* Rank \#743. MSC 14H55 (Riemann surfaces; Weierstrass points; gap sequences), 14H05, 14C40. arXiv math.AG, math.CV. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** On a compact Riemann surface C of genus g, a divisor D is a finite formal integer sum of points, ℓ(D) = dim H⁰(C, 𝒪(D)) counts meromorphic functions with pole divisor ≤ D, and K is the divisor of a nonzero meromorphic 1-form.

**Problem.** The Riemann–Roch theorem states that ℓ(D) − ℓ(K − D) = deg(D) + 1 − g for every divisor D on a smooth projective curve of genus g.

**How the definition helps.** Recognizing the obstruction space H¹(C, 𝒪(D)) as dual to H⁰(C, 𝒪(K − D)) via Serre duality converts an uncomputable error term into another function-space count (our own). The hard work goes into proving finiteness of cohomology and Serre duality via residues of meromorphic differentials.

**Wikipedia:** [Riemann–Roch theorem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Roch_theorem). It says: “The Riemann–Roch theorem is an important theorem in mathematics, specifically in complex analysis and algebraic geometry, for the computation of the dimension of the space of meromorphic functions with prescribed zeros and allowed poles. It relates the complex analysis of a connected compact Riemann surface with the surface's purely topological genus g, in a way that can be carried over into purely algebraic settings.”

**Sources:**

- Miranda, Algebraic Curves and Riemann Surfaces (1995)

### The point at infinity gives the chord-tangent rule an identity

**Remember:** Placing an elliptic curve in ℙ² adds a flex at infinity that serves as zero for the chord-tangent group law.

*Makes the theorem clean to state or prove.* Rank \#37. MSC 14H52 (Elliptic curves), 11G05. arXiv math.AG, math.NT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Take the smooth cubic Y²Z = X³ + aXZ² + bZ³ over a field k of characteristic not 2 or 3. The chord-tangent rule draws the line through two points of the cubic, or the tangent line if the two points are equal. The sum of the two points is the third point where this line meets the cubic, reflected by Y ↦ −Y.

**Problem.** The chord-tangent rule makes the points of the cubic an abelian group with identity O = \[0:1:0\]. The points with coordinates in k form a subgroup.

**How the definition helps.** Bézout’s theorem gives every line three intersections with the cubic, counted with multiplicity, so the sum is always defined (our own). The line through P and O is vertical, so its third point is the reflection of P, and P + O = P (our own). Associativity follows by sending P to the divisor class of P − O and using Riemann–Roch (our own). For points with coordinates in k, the line, the third point and the reflection are all defined over k (our own).

**Wikipedia:** [Elliptic curve](https://en.wikipedia.org/wiki/Elliptic_curve). It says: “In the projective plane, each line will intersect a cubic at three points when accounting for multiplicity.”

**Sources:** none listed.

### Complex elliptic curves as lattice quotients have n² n-torsion points

**Remember:** Presenting a complex elliptic curve as ℂ/Λ turns n-torsion into (n⁻¹Λ)/Λ ≅ (ℤ/nℤ)², counting n² points at once.

*True by definition.* Rank \#176. MSC 14H52 (Elliptic curves), 33E05. arXiv math.AG, math.NT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Over ℂ, an elliptic curve is ℂ/Λ, where Λ is the integer span of two ℝ-linearly independent complex numbers. A point z is killed by n exactly when nz lies in Λ.

**Problem.** For a positive integer n, the points P with nP = 0 form a group isomorphic to (ℤ/nℤ) × (ℤ/nℤ). Thus there are n² such points.

**How the definition helps.** In a basis of Λ, nz ∈ Λ means both coordinates of z lie in (1/n)ℤ, taken modulo ℤ. This gives two independent coordinates in ℤ/nℤ (our own computation). The real work is identifying the complex cubic with this lattice quotient.

**Wikipedia:** [Elliptic curve](https://en.wikipedia.org/wiki/Elliptic_curve). It says: “This also allows an easy understanding of the torsion points on an elliptic curve: if the lattice Λ is spanned by the fundamental periods ω₁ and ω₂, then the n-torsion points are the (equivalence classes of) points of the form”

**Sources:** none listed.

### The chord-tangent rule identifies cubic flexes with 3-torsion points

**Remember:** Defining a flex as multiplicity-3 tangent contact with flex origin O turns collinearity directly into P + P + P = O.

*True by definition.* Rank \#7223. MSC 14H52 (Elliptic curves), 14H50. arXiv math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A flex of a smooth plane cubic is a point where the tangent line meets the cubic with multiplicity three at that point. With a flex O as the identity, any three points on one line sum to O, counted with multiplicity.

**Problem.** A point P on the smooth cubic is a flex if and only if P + P + P = O.

**How the definition helps.** The tangent at P meets the cubic at P, P and a third point R, so P + P + R = O (our own). Thus P + P + P = O exactly when R = P, which says that P is a flex (our own).

**Wikipedia:** [Elliptic curve](https://en.wikipedia.org/wiki/Elliptic_curve). It says: “In the projective plane, each line will intersect a cubic at three points when accounting for multiplicity.”

**Sources:** none listed.

### Blowing up six general points in ℙ² explains the 27 lines on a cubic surface

**Remember:** Realizing a smooth cubic surface as Bl₆(ℙ²) immediately lists all 27 lines: 6 exceptionals, 15 joining lines, and 6 conics.

*True by definition.* Rank \#1047. MSC 14J26 (Rational and ruled surfaces), 14J70. arXiv math.AG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A smooth cubic surface in ℙ³ is the zero locus of a nonsingular homogeneous cubic in four variables, realizable as the anticanonical embedding of the blow-up of ℙ² at 6 points with no 3 collinear and not all 6 on a conic.

**Problem.** Cayley and Salmon's theorem states that every smooth cubic surface over an algebraically closed field contains exactly 27 lines, whose incidence symmetries form the Weyl group W(E₆) of order 51,840.

**How the definition helps.** Once the cubic is identified with Bl₆(ℙ²), lines in ℙ³ are precisely (−1)-curves, and elementary intersection arithmetic immediately counts 6 + C(6,2) + 6 = 27 of them (our own). The hard work is proving every smooth cubic surface contains a line and six pairwise disjoint lines to contract down to ℙ².

**Wikipedia:** [Cubic surface](https://en.wikipedia.org/wiki/Cubic_surface). It says: “More strongly, Clebsch showed that every smooth cubic surface in 𝐏3 over an algebraically closed field is isomorphic to the blow-up of 𝐏2 at 6 points. More precisely, Arthur Cayley and George Salmon showed in 1849 that every smooth cubic surface over an algebraically closed field contains exactly 27 lines.”

**Sources:**

- Reid, Undergraduate Algebraic Geometry (1988)

### Classical groups as form stabilizers unify types A, B, C, D over every field

**Remember:** Defining GL<sub>n</sub>, SL<sub>n</sub>, SO<sub>n</sub>, Sp<sub>2n</sub> by polynomial form invariance builds type A–D algebraic groups over every field.

*True by definition.* Rank \#767. MSC 14L35 (Classical groups (algebro-geometric aspects)), 20G15. arXiv math.AG, math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The classical algebraic groups are the linear algebraic groups defined as stabilizers of nondegenerate bilinear, alternating, quadratic, or Hermitian forms on a finite-dimensional vector space, corresponding to Dynkin types A<sub>n</sub>, B<sub>n</sub>, C<sub>n</sub>, and D<sub>n</sub>.

**Problem.** Defining classical groups by polynomial form-preservation uniformly produces the connected reductive groups of types A–D over arbitrary fields, whose invariant rings are generated by contractions and determinants (Weyl's fundamental theorems).

**How the definition helps.** Expressing invariance MᵀJM = J as polynomial equations directly yields affine group schemes over ℤ and every field without relying on analytic Lie theory (our own). The hard work is classifying forms over non-algebraically closed fields via Galois cohomology and proving Weyl's invariant theory.

**Wikipedia:** [Classical group](https://en.wikipedia.org/wiki/Classical_group). It says: “In mathematics, the classical groups are the matrix groups arising from finite-dimensional vector spaces and from nondegenerate bilinear, sesquilinear, quadratic, and Hermitian forms. In the language of linear algebraic groups, the connected classical groups are the connected reductive groups of Dynkin types An, Bn, Cn, and Dn, together with their forms over arbitrary fields.”

**Sources:**

- Weyl, The Classical Groups (1939)

### Plücker coordinates make the Grassmannian a projective variety

**Remember:** Mapping each k-plane to the wedge product of a basis embeds the Grassmannian into projective space.

*Makes the theorem clean to state or prove.* Rank \#1283. MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 15A75. arXiv math.AG, math.RA. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Plücker map sends a k-dimensional subspace W of V to the line spanned by w₁ ∧ ⋯ ∧ wₖ, for any basis w₁, …, wₖ of W. A change of basis multiplies this wedge by a nonzero determinant, so the line depends only on W (our own).

**Problem.** The Plücker map is injective, so the Grassmannian is a subset of projective space. Its image is cut out by homogeneous quadratic equations, the Plücker relations, so the Grassmannian is a projective algebraic variety.

**How the definition helps.** The wedge u determines W as the set of v with v ∧ u = 0, so the map is injective (our own). The Plücker relations are quadratic equations that hold exactly for wedges of k vectors.

**Wikipedia:** [Plücker embedding](https://en.wikipedia.org/wiki/Pl%C3%BCcker_embedding), [Exterior algebra](https://en.wikipedia.org/wiki/Exterior_algebra). It says: “This is an embedding of the Grassmannian into the projectivization ℙ(⋀ᵏ V). The image can be completely characterized as the intersection of a number of quadrics, the Plücker quadrics”

**Sources:** none listed.

### Global complete intersections cut out codimension c with exactly c equations

**Remember:** Cutting out codimension c with exactly c homogeneous equations makes degree and canonical bundle immediate.

*True by definition.* Rank \#5099. MSC 14M10 (Complete intersections), 14N05. arXiv math.AG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A projective variety V ⊂ ℙⁿ of dimension m is a (global) complete intersection if its homogeneous ideal is generated by exactly codim V = n − m homogeneous polynomials F₁, …, F<sub>n−m</sub>, whose degrees form the multidegree (d₁, …, d<sub>n−m</sub>).

**Problem.** A smooth complete intersection of multidegree (d₁, …, d<sub>c</sub>) in ℙⁿ has degree ∏ dᵢ, canonical bundle 𝒪<sub>V</sub>(∑ dᵢ − n − 1), and Hodge numbers completely determined by its multidegree (Hirzebruch–Kodaira).

**How the definition helps.** Matching the number of defining polynomials to the codimension means the equations form a regular sequence, so the Koszul complex resolves 𝒪<sub>V</sub> explicitly and iterated adjunction computes the canonical bundle and cohomology in one stroke (our own). The hard work for arbitrary varieties is deciding whether an ideal can be generated by so few equations, which is subtle already in codimension 2.

**Wikipedia:** [Complete intersection](https://en.wikipedia.org/wiki/Complete_intersection). It says: “In mathematics, an algebraic variety V in projective space is a complete intersection if the ideal of V is generated by exactly codim V elements. That is, if V has dimension m and lies in projective space ℙⁿ, there should exist n − m homogeneous polynomials Fᵢ(X₀, …, Xₙ), 1 ≤ i ≤ n − m, which generate all other homogeneous polynomials that vanish on V.”

**Sources:**

- R. Hartshorne, Algebraic Geometry, Springer (1977)

### The Veronese embedding linearizes degree-d hypersurfaces into hyperplanes

**Remember:** Mapping ℙⁿ into ℙᴺ by all degree-d monomials turns every degree-d hypersurface into a hyperplane section.

*Makes the theorem clean to state or prove.* Rank \#5454. MSC 14N05 (Projective techniques in algebraic geometry), 14A10, 51M35. arXiv math.AG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For integers n, d ≥ 1, the d-uple Veronese embedding ν<sub>d</sub>: ℙⁿ → ℙᴺ (with N = C(n+d, d) − 1) sends \[x₀ : ⋯ : xₙ\] to the tuple of all monomials of degree d in x₀, …, xₙ.

**Problem.** Every hypersurface of degree d in ℙⁿ is the preimage under ν<sub>d</sub> of a single hyperplane in ℙᴺ, reducing polynomial geometry of degree d to linear geometry.

**How the definition helps.** A homogeneous polynomial of degree d in x₀, …, xₙ is literally a linear combination of the degree-d monomials, hence a linear form in the coordinates of ℙᴺ (our own). Verifying ν<sub>d</sub> is a closed immersion cut out by quadratic relations moves the work to elementary monomial algebra (our own).

**Wikipedia:** [Veronese surface](https://en.wikipedia.org/wiki/Veronese_surface). It says: “Given n, d ∈ ℕ<sub>&gt;0</sub> and letting f₀, f₁, …, f<sub>N</sub> be the set of monomials of degree d, the Veronese embedding sends ℙⁿ → ℙᴺ by mapping x ↦ \[f₀(x) : f₁(x) : … : f<sub>N</sub>(x)\].”

**Sources:**

- Joe Harris, Algebraic Geometry: A First Course, Springer (1992)

### Projective dual curves make biduality involutive and yield Plücker's formulas

**Remember:** Mapping a plane curve C to its tangent lines in (ℙ²)<sup>∨</sup> makes (C<sup>∨</sup>)<sup>∨</sup> = C and links degree, class, and cusps.

*True by definition.* Rank \#4210. MSC 14N05 (Projective techniques in algebraic geometry), 14H50. arXiv math.AG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The dual curve C<sup>∨</sup> ⊂ (ℙ²)<sup>∨</sup> of an irreducible plane algebraic curve C ⊂ ℙ² (not a line) is the closure of the set of tangent lines to smooth points of C; its degree is called the class of C.

**Problem.** In characteristic zero, projective duality is an involution ((C<sup>∨</sup>)<sup>∨</sup> = C) preserving geometric genus, and Plücker's formulas relate the degree d, class d<sup>∨</sup>, nodes δ, cusps κ, bitangents, and inflection points of a general curve.

**How the definition helps.** Treating lines as points of the dual projective plane swaps points and tangents symmetrically, turning bitangents into nodes and inflections into cusps of C<sup>∨</sup> so genus invariance immediately links all numerical invariants (our own). The hard work is tracking local tangency multiplicities at nodes and cusps (and handling wild reflexivity failures in positive characteristic).

**Wikipedia:** [Dual curve](https://en.wikipedia.org/wiki/Dual_curve), [Plücker formula](https://en.wikipedia.org/wiki/Pl%C3%BCcker_formula). It says: “In projective geometry, a dual curve of a given plane curve C is a curve in the dual projective plane consisting of the set of lines tangent to C. Duality is an involution: the dual of the dual of C is the original curve C.”

**Sources:**

- P. Griffiths and J. Harris, Principles of Algebraic Geometry, Wiley (1978)

### M-curves saturate Harnack's bound of g + 1 real connected components

**Remember:** Bounding real plane curve components by g + 1 singles out maximal M-curves obeying Rokhlin–Gudkov congruences.

*Makes the theorem clean to state or prove.* Rank \#5884. MSC 14P25 (Topology of real algebraic varieties), 14H50. arXiv math.AG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An M-curve (maximal curve) is a smooth real projective algebraic curve of genus g whose real locus C(ℝ) attains the maximum possible number g + 1 of connected components (for a plane curve of degree m, (m−1)(m−2)/2 + 1).

**Problem.** Harnack's curve theorem proves that a real plane curve of degree m has at most (m−1)(m−2)/2 + 1 connected components, and every integer in the allowed range is realized; in higher dimensions this generalizes to the Smith–Thom inequality ∑ bᵢ(X(ℝ); 𝔽₂) ≤ ∑ bᵢ(X(ℂ); 𝔽₂).

**How the definition helps.** Comparing the real locus against the complex Riemann surface under complex conjugation cuts C(ℂ) along C(ℝ), so at most g + 1 circles can avoid disconnecting the surface more than twice (our own). The hard work is Harnack's small-perturbation construction achieving every component count and Rokhlin's 4-manifold congruences restricting M-curve embeddings.

**Wikipedia:** [Harnack's curve theorem](https://en.wikipedia.org/wiki/Harnack%27s_curve_theorem). It says: “For any algebraic curve of degree m in the real projective plane, the number of components c is bounded by (1 − (−1)ᵐ)/2 ≤ c ≤ (m−1)(m−2)/2 + 1. The maximum number is one more than the maximum genus of a curve of degree m, attained when the curve is nonsingular. A curve which attains the maximum number of real components is called an M-curve.”

**Sources:**

- A. Harnack, Über die Vieltheiligkeit der ebenen algebraischen Curven, Math. Ann. (1876)

### Puiseux series adjoin bounded-denominator fractional powers to close ℂ((x))

**Remember:** Bounded-denominator fractional powers algebraically close ℂ((x)) and expand every local plane-curve branch.

*True by definition.* Rank \#1821. MSC 14Q05 (Computational aspects of algebraic curves), 14H20, 12J10. arXiv math.AG, cs.SC. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Puiseux series over a field K is a formal series ∑<sub>k ≥ k₀</sub> c<sub>k</sub> x<sup>k/n</sup> with rational exponents having a fixed common denominator n ≥ 1 (equivalently a Laurent series in x<sup>1/n</sup>).

**Problem.** The Newton–Puiseux theorem proves that over an algebraically closed field of characteristic zero, the field of Puiseux series is algebraically closed, so every branch of an algebraic plane curve P(x, y) = 0 admits a convergent local Puiseux parametrization y(x).

**How the definition helps.** Requiring a single common denominator n per series keeps the field of Puiseux series a directed union of finite ramified extensions K((x<sup>1/n</sup>)) while supplying enough roots to split every local curve singularity into explicit analytic branches (our own). The hard work is showing the Newton–Puiseux algorithm terminates with bounded denominators and converges over ℂ.

**Wikipedia:** [Puiseux series](https://en.wikipedia.org/wiki/Puiseux_series). It says: “The definition of a Puiseux series includes that the denominators of the exponents must be bounded. Puiseux's theorem asserts that, given a polynomial equation P(x, y) = 0 with complex coefficients, its solutions in y, viewed as functions of x, may be expanded as Puiseux series in x that are convergent in some neighbourhood of 0.”

**Sources:**

- R. J. Walker, Algebraic Curves, Princeton (1950)

### Elimination ideals compute closures of projections from lexicographic bases

**Remember:** Intersecting I ∩ k\[x<sub>r+1</sub>,…,xₙ\] via a lex Gröbner basis gives the exact Zariski closure of any projection.

*True by definition.* Rank \#2879. MSC 14Q15 (Computational aspects of higher-dimensional varieties), 13P10. arXiv math.AG, cs.SC. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given an ideal I ⊂ k\[x₁, …, xₙ\], its r-th elimination ideal is I<sub>r</sub> = I ∩ k\[x<sub>r+1</sub>, …, xₙ\], capturing all polynomial relations depending solely on the remaining variables.

**Problem.** The Elimination Theorem proves that if G is a Gröbner basis of I under a lexicographic order with x₁ &gt; ⋯ &gt; xₙ, then G ∩ k\[x<sub>r+1</sub>, …, xₙ\] is a Gröbner basis of I<sub>r</sub>, and V(I<sub>r</sub>) equals the Zariski closure of the projection of V(I) onto the last n − r coordinates.

**How the definition helps.** Ordering the eliminated variables strictly above the kept variables forces every polynomial independent of x₁, …, x<sub>r</sub> to reduce only against elements already inside k\[x<sub>r+1</sub>, …, xₙ\], so projection becomes simple filtering of the basis (our own). The hard work is the Extension Theorem identifying the bad leading-coefficient locus where a partial solution fails to lift.

**Wikipedia:** [Elimination theory](https://en.wikipedia.org/wiki/Elimination_theory). It says: “In commutative algebra and algebraic geometry, elimination theory is the classical name for algorithmic approaches to eliminating some variables between polynomials of several variables, in order to solve systems of polynomial equations.”

**Sources:**

- D. A. Cox, J. Little, and D. O'Shea, Ideals, Varieties, and Algorithms, Springer (2015)

### Lüroth's theorem gives every unirational curve a proper rational parametrization

**Remember:** Every intermediate field K ⊂ L ⊂ K(t) is singly generated, letting any rational curve be properly parametrized.

*Makes the theorem clean to state or prove.* Rank \#3787. MSC 14Q05 (Computational aspects of algebraic curves), 14E08, 12F20. arXiv math.AG, cs.SC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A field extension K ⊂ L ⊂ K(t) is purely transcendental of transcendence degree 1 (a rational function field) if L = K(u) for a single rational function u ∈ K(t); geometrically this means a curve admits a birational (proper) parametrization by ℙ¹.

**Problem.** Lüroth's theorem proves that every intermediate field K ⊊ L ⊆ K(t) equals K(u) for some u ∈ K(t), so every nonconstant rational parametrization of an algebraic curve can be algorithmically reparametrized into an injective (birational) parametrization.

**How the definition helps.** Translating curve reparametrization into subfields of K(t) lets Gauss's lemma on minimal polynomials over L\[x\] extract a single minimal-degree generator u(t) directly from the gcd of coefficients (our own). The hard work is making generator extraction effective over non-algebraically-closed fields via subresultants.

**Wikipedia:** [Lüroth's theorem](https://en.wikipedia.org/wiki/L%C3%BCroth%27s_theorem). It says: “In mathematics, Lüroth's theorem asserts that every field that lies between a field K and the rational function field K(X) must be generated as an extension of K by a single element of K(X). This result is named after Jacob Lüroth, who proved it in 1876.”

**Sources:**

- J. R. Sendra, F. Winkler, and S. Pérez-Díaz, Rational Algebraic Curves: A Computer Algebra Approach, Springer (2008)

### The Newton polygon reads off all leading Puiseux branch exponents from slopes

**Remember:** The lower convex hull of monomial exponents reads off every leading Puiseux exponent and valuation from its slopes.

*Makes the theorem clean to state or prove.* Rank \#2295. MSC 14Q05 (Computational aspects of algebraic curves), 14H20, 11S05. arXiv math.AG, math.NT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a bivariate polynomial P(x, y) = ∑ c<sub>ij</sub> x<sup>i</sup> y<sup>j</sup> (or polynomial over a valued field), its Newton polygon is the lower convex hull of the exponent points (i, j) with c<sub>ij</sub> ≠ 0 (or (j, v(a<sub>j</sub>)) over a valued field).

**Problem.** The negative slopes of the segments of the Newton polygon give the exact leading exponents r of all Puiseux branches y = a x<sup>r</sup> + ⋯ of P(x, y) = 0, and each segment's horizontal length equals the number of branches with that exponent (counted with multiplicity).

**How the definition helps.** In order for the lowest-order terms of P(x, a x<sup>r</sup> + ⋯) to cancel, at least two monomials must tie for the minimum value of i + rj—which is literally a supporting lower edge of slope −1/r on the Newton polygon (our own). The hard work is iterating the substitution step to resolve repeated roots of the edge polynomial and compute all characteristic exponents.

**Wikipedia:** [Newton polygon](https://en.wikipedia.org/wiki/Newton_polygon). It says: “The Newton polygon is an effective device for understanding the leading terms aXʳ of the power series expansion solutions to equations P(F(X)) = 0 where P is a polynomial with coefficients in K\[X\]. The exponents r here are certain rational numbers, depending on the branch chosen.”

**Sources:**

- E. Brieskorn and H. Knörrer, Plane Algebraic Curves, Birkhäuser (1986)

### The Jacobian rank drop cuts out the exact singular locus of any algebraic variety

**Remember:** Adjoining all codimension-c Jacobian minors cuts out the exact singular locus of any variety algebraically.

*True by definition.* Rank \#5983. MSC 14Q10 (Computational aspects of algebraic surfaces), 14Q15, 14B05. arXiv math.AG, cs.SC. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an equidimensional affine variety V = V(f₁, …, f<sub>m</sub>) ⊂ 𝔸ⁿ of codimension c over an algebraically closed field, a point p ∈ V is singular if the Jacobian matrix (∂fᵢ/∂xⱼ(p)) has rank strictly less than c, so the singular locus is defined by I(V) plus all c × c minors of the Jacobian.

**Problem.** The Jacobian criterion decides smoothness and computes the exact closed subscheme of singular points of any curve, surface, or higher-dimensional variety purely by polynomial ideal operations, forming the first step of algorithmic resolution of singularities.

**How the definition helps.** Differentiating the defining equations algebraically turns the geometric failure of a constant-dimension tangent space into an explicit determinantal ideal computable without ever finding numerical points (our own). The hard work in positive characteristic or non-equidimensional schemes is decomposing into equidimensional components and replacing naive differentials with regular-local-ring tests over imperfect fields.

**Wikipedia:** [Singular point of an algebraic variety](https://en.wikipedia.org/wiki/Singular_point_of_an_algebraic_variety). It says: “In the mathematical field of algebraic geometry, a singular point of an algebraic variety V is a point P that is 'special' (so, singular), in the geometric sense that at this point the tangent space at the variety may not be regularly defined. An algebraic variety that has no singular point is said to be non-singular or smooth.”

**Sources:**

- D. Eisenbud, Commutative Algebra with a View Toward Algebraic Geometry, Springer (1995)

### Real-root isolation certifies every real root in a unique Descartes interval

**Remember:** Bisecting intervals via Möbius maps until Descartes sign changes hit 0 or 1 isolates every real root exactly.

*Makes the theorem clean to state or prove.* Rank \#6407. MSC 14Q30 (Computational real algebraic geometry), 68W30, 26C10. arXiv cs.SC, math.NA. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Real-root isolation of a square-free polynomial p ∈ ℝ\[x\] produces pairwise disjoint intervals each containing exactly one real root of p and together capturing all real roots. Descartes's rule of signs bounds positive real roots by the coefficient sign changes (matching parity).

**Problem.** Combining Möbius interval transforms with Descartes's rule (Vincent–Collins–Akritas algorithm) guarantees exact real-root isolation: whenever sign variations equal 0 or 1, the root count in that interval is exact, terminating in polynomial time for integer polynomials.

**How the definition helps.** Unlike floating-point solvers that can miss close real roots or confuse near-real complex pairs, certified isolating intervals give an exact algebraic encoding of every real root using only integer sign counts (our own). The hard work is Vincent's theorem proving that repeated bisection eventually separates every complex root outside the one-circle/two-circle Obreshkoff disks.

**Wikipedia:** [Real-root isolation](https://en.wikipedia.org/wiki/Real-root_isolation), [Descartes's rule of signs](https://en.wikipedia.org/wiki/Descartes%27s_rule_of_signs). It says: “Real-root isolation of a polynomial consists of producing disjoint intervals of the real line, which contain each one (and only one) real root of the polynomial, and, together, contain all the real roots of the polynomial. In particular, when the number of sign changes is zero or one, then there are exactly zero or one positive roots.”

**Sources:**

- S. Basu, R. Pollack, and M.-F. Roy, Algorithms in Real Algebraic Geometry, Springer (2006)

### Parametric vs implicit forms trade rapid sampling for exact membership testing

**Remember:** Pairing rational parametrizations with implicit equations gives fast surface sampling and exact incidence tests.

*Makes the theorem clean to state or prove.* Rank \#3213. MSC 14Q10 (Computational aspects of algebraic surfaces), 14Q05, 68W30. arXiv math.AG, cs.SC. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A rational parametric representation expresses coordinates of a curve or surface as rational functions of 1 or 2 parameters, whereas an implicit representation gives the vanishing locus of polynomial equations obtained by eliminating those parameters.

**Problem.** Every rationally parametrized algebraic curve or surface admits an exact implicit polynomial equation (computable via resultants, Gröbner bases, or moving-surface μ-bases), while testing whether an implicit surface admits a rational parametrization requires computing its birational invariants.

**How the definition helps.** Viewing a surface as both the image of a parameter map and the zero locus of an elimination ideal gives complementary computational strengths: parameters enumerate points effortlessly, whereas implicit equations decide membership and compute intersections algebraically (our own). The hard work in surface implicitization is handling base points where the rational map fails to be defined.

**Wikipedia:** [Parametric equation](https://en.wikipedia.org/wiki/Parametric_equation). It says: “In mathematics, a parametric equation expresses several quantities, such as the coordinates of a point, as functions of one or more variables called parameters. In the case of two parameters, the point describes a surface, called a parametric surface.”

**Sources:**

- D. A. Cox, J. Little, and D. O'Shea, Ideals, Varieties, and Algorithms, Springer (2015)

### Irreducibility matches affine algebraic varieties bijectively with prime ideals

**Remember:** Requiring an affine algebraic set to be irreducible makes its coordinate ring an integral domain.

*True by definition.* Rank \#4953. MSC 14R05 (Classification of affine varieties), 14A10. arXiv math.AG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** An affine algebraic set is the common zero locus in kⁿ of a family of polynomials in k\[x₁, …, xₙ\]; it is an affine variety when it is irreducible (cannot be written as the union of two proper algebraic subsets), equivalently when its vanishing ideal is prime.

**Problem.** Over an algebraically closed field, affine varieties correspond bijectively to finitely generated integral domains over k, and every affine algebraic set decomposes uniquely into a finite irredundant union of affine varieties.

**How the definition helps.** Isolating irreducible components ensures the coordinate ring has no zero divisors, so every affine variety carries a well-defined function field and dimension equal to its transcendence degree (our own). The hard work is Hilbert's Nullstellensatz and primary decomposition guaranteeing uniqueness of irreducible components.

**Wikipedia:** [Affine variety](https://en.wikipedia.org/wiki/Affine_variety). It says: “An affine variety is an affine algebraic set which is not the union of two smaller algebraic sets; algebraically, this means that (the radical of) the ideal generated by the defining polynomials is prime.”

**Sources:**

- I. R. Shafarevich, Basic Algebraic Geometry 1, Springer (2013)

### A constant nonzero Jacobian makes a polynomial endomorphism locally étale

**Remember:** Requiring det(∂F/∂x) to be a nonzero constant defines Keller maps—globally unramified maps of 𝔸ⁿ.

*Makes the theorem clean to state or prove.* Rank \#4466. MSC 14R15 (Jacobian problem), 14B25. arXiv math.AG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Keller map is a polynomial map F: 𝔸ⁿ → 𝔸ⁿ over a characteristic-0 field whose Jacobian determinant det(∂Fᵢ/∂xⱼ) is a nonzero constant.

**Problem.** The Jacobian conjecture asks whether every Keller map has a polynomial inverse; it is trivial for n = 1, open in general, and always implies F is an étale endomorphism of 𝔸ⁿ.

**How the definition helps.** Because the Jacobian determinant is a nonzero constant, it never vanishes anywhere on 𝔸ⁿ, making F locally an analytic isomorphism everywhere by the inverse function theorem (our own). Whether global topology and polynomial growth force injectivity remains the deep open heart of affine geometry (our own).

**Wikipedia:** [Jacobian conjecture](https://en.wikipedia.org/wiki/Jacobian_conjecture). It says: “the Jacobian conjecture is a conjecture concerning polynomials in several variables that states that if a polynomial function from an n-dimensional space to itself has a Jacobian determinant that is a non-zero constant, then the function has a polynomial inverse.”

**Sources:**

- H. Bass, E. H. Connell, D. Wright, The Jacobian conjecture: reduction of degree and formal expansion of the inverse, Bull. Amer. Math. Soc. 7 (1982), 287–330

### The Newton polytope turns polynomial multiplication into Minkowski addition

**Remember:** The convex hull of nonzero exponents satisfies Newt(fg) = Newt(f) + Newt(g), turning factors into Minkowski sums.

*True by definition.* Rank \#1410. MSC 14T10 (Foundations of tropical geometry and relations with algebra), 14M25, 52B20. arXiv math.AG, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Newton polytope Newt(f) ⊂ ℝⁿ of a multivariate Laurent polynomial f(x) = ∑ c<sub>a</sub> x<sup>a</sup> is the convex hull of all exponent vectors a ∈ ℤⁿ with nonzero coefficient c<sub>a</sub> ≠ 0.

**Problem.** Newton polytopes satisfy the homomorphism identity Newt(fg) = Newt(f) + Newt(g) under Minkowski addition (Ostrowski), so indecomposability of a lattice polytope proves absolute irreducibility of f, and normal fans of Newton polytopes govern tropical hypersurfaces and Gröbner bases.

**How the definition helps.** Extreme vertices of a Minkowski sum come from unique pairs of extreme vertices of the summands, so their leading coefficients cannot cancel—preserving exact convex hulls under multiplication (our own). The hard work is using mixed subdivisions of Newton polytopes to count solutions and compute tropical factorizations.

**Wikipedia:** [Newton polytope](https://en.wikipedia.org/wiki/Newton_polytope), [Minkowski addition](https://en.wikipedia.org/wiki/Minkowski_addition). It says: “Then the Newton polytope associated to f is the convex hull of the vectors a<sub>k</sub>. The Newton polytope satisfies the following homomorphism-type property: Newt(fg) = Newt(f) + Newt(g) where the addition is in the sense of Minkowski. Newton polytopes are the central object of study in tropical geometry and characterize the Gröbner bases for an ideal.”

**Sources:**

- B. Sturmfels, Solving Systems of Polynomial Equations, AMS (2002)

### The tropical semiring replaces (+, ×) with (min, +) to linearize algebraic valuations

**Remember:** Replacing (+, ×) by (min, +) turns non-Archimedean valuations into homomorphisms and polynomials into PL graphs.

*True by definition.* Rank \#1869. MSC 14T10 (Foundations of tropical geometry and relations with algebra), 16Y60, 12K10. arXiv math.AG, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The tropical (min-plus) semiring (ℝ ∪ {∞}, ⊕, ⊗) equips the extended reals with tropical addition x ⊕ y = min(x, y) and tropical multiplication x ⊗ y = x + y, with additive identity ∞ and multiplicative identity 0.

**Problem.** Because a non-Archimedean valuation satisfies val(ab) = val(a) + val(b) and val(a + b) = min(val(a), val(b)) whenever valuations are distinct, tropicalization maps polynomial algebra directly to concave piecewise-linear functions whose bending loci form polyhedral complexes.

**How the definition helps.** Idempotence min(x, x) = x removes additive inverses while keeping distributivity x + min(y, z) = min(x + y, x + z), so classical algebraic identities degenerate cleanly into convex piecewise-linear geometry (our own). The hard work is recovering true algebraic cancellation where two minimum terms tie.

**Wikipedia:** [Tropical semiring](https://en.wikipedia.org/wiki/Tropical_semiring), [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “In idempotent analysis, the tropical semiring is a semiring of extended real numbers with the operations of minimum (or maximum) and addition replacing the usual ('classical') operations of addition and multiplication, respectively. The tropical semiring forms the basis of tropical geometry.”

**Sources:**

- D. Maclagan and B. Sturmfels, Introduction to Tropical Geometry, AMS (2015)

### Using prime ideals, not maximal ideals, makes Spec a functor

**Remember:** Spec R takes all prime ideals of R so preimages stay prime, making Spec a contravariant functor.

*Makes the theorem clean to state or prove.* Rank \#1059. MSC 14A15 (Schemes and morphisms), 13A15, 13B10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The spectrum Spec R is the set of prime ideals of a commutative ring R, with closed sets V(I), the primes containing I. A ring map R → S sends each prime of S back to its inverse image, which is again prime.

**Problem.** Every ring homomorphism R → S gives a continuous map Spec S → Spec R. So Spec is a functor that reverses arrows, and with the structure sheaf, affine schemes are commutative rings with the arrows reversed.

**How the definition helps.** Inverse images of primes are prime and compose in reverse order, so Spec reverses arrows (our own). The inverse image of V(I) is V(IS), so the map is continuous (our own). Maximal ideals do not work: under ℤ → ℚ the maximal ideal (0) pulls back to a prime that is not maximal (our own).

**Wikipedia:** [Spectrum of a ring](https://en.wikipedia.org/wiki/Spectrum_of_a_ring). It says: “since the inverse image of a prime ideal by a ring homomorphism is always a prime ideal.”

**Sources:** none listed.

### Points with values in rings determine a scheme and its morphisms

**Remember:** A scheme's functor of points R ↦ Hom(Spec R, X) determines X and its morphisms uniquely by Yoneda.

*True by definition.* Rank \#3961. MSC 14A15 (Schemes and morphisms), 18F20. arXiv math.AG, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a scheme X and commutative ring R, an R-valued point of X is a morphism Spec R → X. Varying R gives the functor of points R ↦ X(R) from commutative rings to sets.

**Problem.** Compatible maps X(R) → Y(R) for all commutative rings R arise from a unique morphism of schemes X → Y; in particular, its functor of points determines a scheme up to isomorphism.

**How the definition helps.** With all schemes T as tests, the theorem is the Yoneda lemma: a compatible family of maps X(T) → Y(T) comes from one morphism X → Y, the image of the identity of X under X(X) → Y(X). So the definition of a point as a morphism makes that case formal. The work is to pass to affine tests (our own account of the standard proof). Every scheme T is covered by affine open sets, and morphisms of schemes glue: a morphism T → Y is the same as morphisms on the pieces that agree on the overlaps. So maps given on affine tests extend to all T in exactly one way. The underlying set alone does not determine a scheme: Spec ℚ and Spec ℝ each have one point (our own example).

**Wikipedia:** [Functor represented by a scheme](https://en.wikipedia.org/wiki/Functor_represented_by_a_scheme). It says: “A scheme is determined up to isomorphism by its functor of points. This is a stronger version of the Yoneda lemma, which says that a X is determined by the map Hom(−,X) : Schemesᵒᵖ → Sets.”

**Sources:**

- [D. Eisenbud and J. Harris, The Geometry of Schemes, Graduate Texts in Mathematics 197, Springer, 2000](https://doi.org/10.1007/b97680)

### Moduli stacks give fine moduli spaces for objects with automorphisms

**Remember:** Replacing moduli sets by groupoids keeps automorphisms intact so universal families exist without losing symmetry.

*Makes the theorem clean to state or prove.* Rank \#146. MSC 14A20 (Generalizations (algebraic spaces, stacks)), 14D22. arXiv math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A moduli stack assigns to each test scheme S the groupoid of families over S, that is, the families together with their isomorphisms. Families pull back along maps of test schemes. Families and isomorphisms glue along covers, a property called descent.

**Problem.** A moduli problem with a nontrivial automorphism, such as that of elliptic curves, has no scheme whose maps from S match the groupoid of families over S. The moduli stack does: families over S match maps from S, and isomorphisms of families match isomorphisms of maps.

**How the definition helps.** Maps from S to a scheme form a set, a groupoid with only identity arrows, so they cannot match a groupoid with a nonidentity automorphism (our own). The stack retains these arrows, and the groupoid form of Yoneda identifies its S-families with maps from S (our own).

**nLab:** [moduli space](https://ncatlab.org/nlab/show/moduli+space), [Deligne-Mumford stack](https://ncatlab.org/nlab/show/Deligne-Mumford+stack), [algebraic stack](https://ncatlab.org/nlab/show/algebraic+stack). It says: “A type of objects that has nontrivial automorphisms cannot have a fine moduli space.”

**Sources:**

- [Pierre Deligne, David Mumford, The irreducibility of the space of curves of given genus, Publications Mathématiques de l'IHÉS 36 (1969) 75–109](https://doi.org/10.1007/BF02684599)

### Closed diagonals and universal closedness give separated and proper maps

**Remember:** Requiring a closed diagonal replaces Hausdorffness, and universal closedness replaces compactness for schemes.

*Makes the theorem clean to state or prove.* Rank \#4777. MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A morphism X → Y is separated if its diagonal X → X ×ᵧ X is a closed immersion. It is proper if it is separated, of finite type, and closed after every base change.

**Problem.** For a quasi-separated finite type morphism X → Y, test every valuation ring A with fraction field K and every map Spec K → X over Spec A → Y. The morphism is separated exactly when each such diagram has at most one lift Spec A → X, and proper exactly when it has exactly one.

**How the definition helps.** The valuative criteria (EGA II 7.2.3 and 7.3.8) turn the closed diagonal into uniqueness of limits along valuation rings, and universal closedness into their existence. The diagonal uses the scheme fibre product, not the product of spaces, so it works although separated schemes are typically not Hausdorff.

**nLab:** [separated morphism of schemes](https://ncatlab.org/nlab/show/separated+morphism+of+schemes), [valuative criterion of separatedness](https://ncatlab.org/nlab/show/valuative+criterion+of+separatedness), [valuative criterion of properness](https://ncatlab.org/nlab/show/valuative+criterion+of+properness), [proper morphism](https://ncatlab.org/nlab/show/proper+morphism). It says: “For example, the underlying topological space of a separated scheme is typically not Hausdorff.”

**Sources:**

- [Alexander Grothendieck, Éléments de géométrie algébrique II: Étude globale élémentaire de quelques classes de morphismes, Publ. Math. IHÉS 8 (1961) 5–222](http://www.numdam.org/item?id=PMIHES_1961__8__5_0)

### Omitting the irrelevant ideal turns graded rings into projective schemes via Proj

**Remember:** Taking homogeneous primes not containing S\_+ lets degree-zero localizations glue graded rings into projective schemes.

*True by definition.* Rank \#3177. MSC 14A15 (Schemes and morphisms), 13A02. arXiv math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For an ℕ-graded commutative ring S = ⊕<sub>i ≥ 0</sub> S<sub>i</sub>, its irrelevant ideal is S\_+ = ⊕<sub>i &gt; 0</sub> S<sub>i</sub>. The scheme Proj S consists of all homogeneous prime ideals 𝔭 ⊂ S not containing S\_+, covered by affine charts D\_+(f) ≅ Spec (S<sub>f</sub>)<sub>0</sub> for homogeneous f ∈ S\_+.

**Problem.** For any ring A, Proj A\[x<sub>0</sub>, …, x<sub>n</sub>\] constructs projective n-space ℙⁿ<sub>A</sub> intrinsically without fixing a field, and every homogeneous ideal I defines a closed subscheme Proj(S/I) inside Proj S.

**How the definition helps.** Excluding primes containing S\_+ throws away the cone's origin so every remaining point lies in some affine chart Spec (S<sub>f</sub>)<sub>0</sub> where homogeneous ratios of degree zero become ordinary functions (our own). The technical work is checking that these affine charts satisfy the cocycle gluing condition and behave well under base change and twisting sheaves 𝒪(n) (our own).

**Wikipedia:** [Proj construction](https://en.wikipedia.org/wiki/Proj_construction). It says: “The irrelevant ideal of S is the ideal of elements of positive degree S\_+ = ⨁<sub>i&gt;0</sub> S<sub>i</sub>. We say an ideal is homogeneous if it is generated by homogeneous elements. Then, as a set, Proj S = {P ⊆ S homogeneous prime ideal, S\_+ ⊈ P}.”

**Sources:**

- Grothendieck, EGA II (1961)
- Vakil, The Rising Sea (2025)

### Fiber products of schemes represent compatible pairs of T-points

**Remember:** Defining X ×<sub>S</sub> Y by pairs of T-points builds products globally by gluing tensor products of rings.

*True by definition.* Rank \#3085. MSC 14A15 (Schemes and morphisms), 18A30. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The fiber product X ×<sub>S</sub> Y of schemes over S is the scheme whose T-valued points are pairs of T-points of X and Y with equal image in S. On affine pieces Spec A ×<sub>Spec R</sub> Spec B = Spec(A ⊗<sub>R</sub> B).

**Problem.** For every scheme T, (X ×<sub>S</sub> Y)(T) = X(T) ×<sub>S(T)</sub> Y(T), even though the underlying point set of X ×<sub>S</sub> Y is not the set-theoretic fiber product (e.g., Spec(ℂ ⊗\_ℝ ℂ) has two points).

**How the definition helps.** The first statement is the universal property read on sets, so it needs no proof. For the example, ℂ ⊗<sub>ℝ</sub> ℂ = ℂ\[t\]/(t² + 1) = ℂ × ℂ, a ring with two prime ideals (our own computation). For the points, take T = Spec K for a field K (our own sketch). A morphism Spec K → X is a point x with a field map κ(x) → K. So a morphism Spec K → X ×<sub>S</sub> Y is a pair x, y over one s with a ring map κ(x) ⊗<sub>κ(s)</sub> κ(y) → K, and its kernel is a prime ideal. The work is the existence of X ×<sub>S</sub> Y: one glues the schemes Spec(A ⊗<sub>R</sub> B) and checks that the result is universal.

**Wikipedia:** [Fiber product of schemes](https://en.wikipedia.org/wiki/Fiber_product_of_schemes). It says: “That is, a k-point of X ×<sub>Y</sub> Z can be identified with a pair of k-points of X and Z that have the same image in Y. This is immediate from the universal property of the fiber product of schemes.”

**Paper or page:** [Schemes, Lemma 26.17.5](https://stacks.math.columbia.edu/tag/01JT). It says: “Points z of X ×<sub>S</sub> Y are in bijective correspondence to quadruples (x, y, s, 𝔭) where x ∈ X, y ∈ Y, s ∈ S are points with f(x) = s, g(y) = s and 𝔭 is a prime ideal of the ring κ(x) ⊗<sub>κ(s)</sub> κ(y).”

**Sources:**

- [A. Grothendieck, Éléments de géométrie algébrique (rédigés avec la collaboration de J. Dieudonné): I. Le langage des schémas, Publ. Math. IHÉS 4 (1960) 5–228](https://doi.org/10.1007/BF02684778)
- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### Unique generic points match scheme points with irreducible closed sets

**Remember:** Including a point whose closure is Z puts scheme points in bijection with irreducible closed subsets.

*True by definition.* Rank \#1752. MSC 14A15 (Schemes and morphisms), 54D10. arXiv math.AG, math.GN. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A generic point of a closed set Z is a point whose closure is all of Z.

**Problem.** Every irreducible closed subset of a scheme has exactly one generic point. A constructible subset of an irreducible variety, meaning a finite union of locally closed subsets, contains the generic point exactly when it contains a dense open subset.

**How the definition helps.** In Spec A the closure of a prime p is V(p), the set of primes containing p, so p is the only generic point of V(p) (our own). An affine open meeting Z meets it in a dense irreducible closed subset V(p) of that affine open (our own). Any generic point of Z lies in every open set meeting Z, so it lies in this affine open and equals p (our own). The second claim uses that a dense constructible set in an irreducible variety contains a dense open set (our own).

**Wikipedia:** [Generic point](https://en.wikipedia.org/wiki/Generic_point). It says: “Oscar Zariski, a colleague of Weil's at São Paulo just after World War II, always insisted that generic points should be unique.”

**Sources:** none listed.

### Normal schemes equate integral closure with immunity to finite birational splits

**Remember:** Requiring every local ring to be integrally closed ensures every finite birational map to X is an isomorphism.

*Rules out counterexamples.* Rank \#4784. MSC 14A05 (Relevant commutative algebra), 13B22. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A scheme X is normal if every local ring 𝒪<sub>X,x</sub> is an integrally closed domain (a domain containing every root in its fraction field of a monic polynomial with coefficients in the ring). An irreducible affine variety is normal precisely when its coordinate ring is integrally closed.

**Problem.** A variety X over a field is normal if and only if every finite birational morphism Y → X from an integral variety is an isomorphism. On a normal Noetherian variety, regular functions extend across closed subsets of codimension at least two.

**How the definition helps.** By definition, any finite birational map corresponds locally to an integral ring extension inside the same fraction field, which collapses to an equality when the base ring is integrally closed (our own). The deeper commutative algebra goes into showing normality is preserved by localization, yields Serre's criterion R<sub>1</sub> + S<sub>2</sub>, and produces finite normalizations for varieties over a field (our own).

**Wikipedia:** [Normal scheme](https://en.wikipedia.org/wiki/Normal_scheme). It says: “In algebraic geometry, an algebraic variety or scheme X is normal if it is normal at every point, meaning that the local ring at the point is an integrally closed domain. A variety X over a field is normal if and only if every finite birational morphism from any variety Y to X is an isomorphism.”

**Sources:**

- Hartshorne, Algebraic Geometry (1977)

### Stein factorization splits proper maps into connected fibers and finite maps

**Remember:** Taking relative Spec of f\_\*𝒪<sub>X</sub> factors any proper map into a map with connected fibers followed by a finite map.

*Makes the theorem clean to state or prove.* Rank \#8513. MSC 14A15 (Schemes and morphisms), 14D06. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let f: X → S be a proper morphism of schemes: separated, of finite type, and closed after every base change. The pushforward f∗𝒪<sub>X</sub> is the sheaf of rings on S whose sections over an open set U are the functions on f⁻¹(U). Its relative spectrum S′ is the scheme over S that, over each affine open set Spec A of S, is Spec of the ring of functions on the preimage of Spec A in X. The Stein factorization of f is X → S′ → S. Write f′: X → S′ and π: S′ → S for its two morphisms.

**Problem.** Let S be a locally Noetherian scheme and let f: X → S be a proper morphism. Then π: S′ → S is finite, f′: X → S′ is proper with f′∗𝒪<sub>X</sub> = 𝒪<sub>S′</sub>, and every fibre of f′ is connected, also after every extension of the residue field. So the points of S′ over a point s of S match the connected components of the fibre of f over s.

**How the definition helps.** The equality f′∗𝒪<sub>X</sub> = 𝒪<sub>S′</sub> holds by construction, because S′ is built from the functions on X. The work is in two theorems. The finiteness theorem for proper morphisms says that f∗𝒪<sub>X</sub> is coherent when S is locally Noetherian, and this makes π finite. Zariski's connectedness theorem, proved with the theorem on formal functions, says that a proper morphism f′ with f′∗𝒪<sub>X</sub> = 𝒪<sub>S′</sub> has connected fibres. Without the Noetherian condition, π is only integral (Stacks tag 03H2). A simple case (our own): for X the disjoint union of two copies of S, the scheme S′ is X, and π is the finite morphism X → S.

**Wikipedia:** [Stein factorization](https://en.wikipedia.org/wiki/Stein_factorization). It says: “By construction, f′∗𝒪<sub>X</sub> = 𝒪<sub>S′</sub>. One then uses the theorem on formal functions to show that the last equality implies f′ has connected fibers.”

**Sources:**

- [The Stacks Project, Tag 03H0 (More on Morphisms, Theorem 37.53.4)](https://stacks.math.columbia.edu/tag/03H0)
- [A. Grothendieck, Éléments de géométrie algébrique (rédigés avec la collaboration de J. Dieudonné): III. Étude cohomologique des faisceaux cohérents, Première partie, Publ. Math. IHÉS 11 (1961) 5–167](https://doi.org/10.1007/BF02684273)

### Finite modules make finite morphisms universally closed with finite fibers

**Remember:** Requiring Spec A → Spec R to be a finitely generated R-module gives going-up, closed images, and finite fibers.

*True by definition.* Rank \#1806. MSC 14A15 (Schemes and morphisms), 13B21. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Spec R is the space of prime ideals of a ring R with its sheaf of rings, and an affine open set of a scheme is an open subscheme of this form. A morphism of schemes f : X → S is finite if, for every affine open set Spec R of S, the preimage is an affine open set Spec A and A is a finitely generated R-module. For example Spec k\[x\] → Spec k\[t\] with t ↦ x² is finite, because k\[x\] = k\[t\] ⊕ k\[t\]x.

**Problem.** A finite morphism f : X → S sends closed sets to closed sets, and the fibre f⁻¹(s) over each point s of S is a finite set. Both facts stay true after every base change, that is, for X ×<sub>S</sub> S′ → S′ with any morphism S′ → S, because a base change of a finite morphism is finite.

**How the definition helps.** The module condition turns both claims into algebra over one affine open set Spec R with preimage Spec A. The fibre over s is Spec(A ⊗<sub>R</sub> κ(s)), where κ(s) is the residue field at s. This ring has finite dimension over a field, so it is Artinian and has finitely many prime ideals (our own account of the fibre). For closedness, every element of A is a root of a monic polynomial over R, and the going up theorem shows that the image of a closed set is closed. The work is in these two facts of commutative algebra. Finite fibres alone are not enough (our own remark): the inclusion of the punctured line Spec k\[x, 1/x\] in the line Spec k\[x\] has fibres of at most one point, but k\[x, 1/x\] is not a finitely generated k\[x\]-module, and the image is not closed.

**Wikipedia:** [Finite morphism](https://en.wikipedia.org/wiki/Finite_morphism). It says: “Finite morphisms are closed, hence (because of their stability under base change) proper. This follows from the going up theorem of Cohen-Seidenberg in commutative algebra.”

**Paper or page:** [Morphisms of Schemes, Lemma 29.45.10](https://stacks.math.columbia.edu/tag/02NU), [Morphisms of Schemes, Definition 29.45.1](https://stacks.math.columbia.edu/tag/01WH). It says: “A finite morphism is quasi-finite.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 01WH (Morphisms of Schemes, Definition 29.45.1)](https://stacks.math.columbia.edu/tag/01WH)
- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### Quotient stacks \[X/G\] encode equivariant cohomology as ordinary cohomology

**Remember:** Replacing X/G by the stack of G-torsors with equivariant maps to X turns equivariant cohomology into H\*(\[X/G\]).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5976. MSC 14A20 (Generalizations (algebraic spaces, stacks)), 14L30, 14F43. arXiv math.AG, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a Lie group G acting on X, the quotient stack \[X/G\] assigns to U principal G-bundles over U with equivariant maps to X. Its arrows are bundle isomorphisms over U commuting with those maps.

**Problem.** Let a Lie group G act on a manifold X, not necessarily freely. The cohomology of the quotient stack \[X/G\] is the equivariant cohomology of X.

**How the definition helps.** The action groupoid presents the quotient stack, so its classifying space computes stack cohomology (our own). The bar construction identifies that space up to homotopy with EG ×<sub>G</sub> X, whose cohomology defines Borel equivariant cohomology (our own).

**nLab:** [derived stack](https://ncatlab.org/nlab/show/derived+stack), [quotient stack](https://ncatlab.org/nlab/show/quotient+stack). It says: “The cohomology of the stack is then indeed the equivariant cohomology of the original manifold.”

**Sources:**

- [Jochen Heinloth, Notes on differentiable stacks, Mathematisches Institut, Seminars, Universität Göttingen (2004–05) 1–32](https://math.nyu.edu/~tschinke/WS04/pdf/heinloth.pdf)

### Weil restriction defined by test points commutes with base change

**Remember:** Defining Res<sub>L/K</sub>(X)(R) = X(L ⊗<sub>K</sub> R) on test rings makes Weil restriction commute with base change by Yoneda.

*True by definition. Confidence: medium.* Rank \#6245. MSC 14A15 (Schemes and morphisms). arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let L/K be a finite field extension and X a quasi-projective L-variety. Its Weil restriction represents the functor sending each K-algebra R to X(L ⊗<sub>K</sub> R).

**Problem.** Let K′ be an extension of K, and let L′ = L ⊗ K′, a finite K′-algebra that need not be a field. Then the Weil restriction of X, base changed to K′, is the Weil restriction from L′ to K′ of X base changed to L′.

**How the definition helps.** For every K′-algebra R, associativity identifies (L ⊗<sub>K</sub> K′) ⊗<sub>K</sub>′ R with L ⊗<sub>K</sub> R (our own). The two schemes therefore represent naturally isomorphic point functors and are canonically isomorphic (our own).

**Wikipedia:** [Weil restriction](https://en.wikipedia.org/wiki/Weil_restriction). It says: “From the standpoint of sheaves of sets, restriction of scalars is just a pushforward”

**Sources:**

- [Siegfried Bosch, Werner Lütkebohmert and Michel Raynaud, Néron Models, §7.6 (1990)](https://doi.org/10.1007/978-3-642-51438-8)

### Geometrically reduced algebras stay reduced under every field base change

**Remember:** Requiring K ⊗<sub>k</sub> S to have no nilpotents for every extension K/k makes reducedness survive all base changes.

*True by definition.* Rank \#10364. MSC 14A05 (Relevant commutative algebra), 13B02. arXiv math.AC, math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A k-algebra S is geometrically reduced if K ⊗ₖ S has no nonzero nilpotent element for every field extension K of k.

**Problem.** If S is geometrically reduced over k and k′ is a field extension of k, then k′ ⊗ S is geometrically reduced over k′.

**How the definition helps.** For every field extension K of k′, tensor associativity identifies K ⊗ₖ′ (k′ ⊗ₖ S) with K ⊗ₖ S (our own). This is reduced since K extends k (our own).

**Paper or page:** [Varieties, Lemma 33.6.6.](https://stacks.math.columbia.edu/tag/0384), [Algebra, Lemma 10.44.4.](https://stacks.math.columbia.edu/tag/030V). It says: “In particular, X is geometrically reduced over k if and only if Xₖ′ is geometrically reduced over k′.”

**Sources:** none listed.

### Algebraic spaces allow quotients by free finite group actions

**Remember:** Gluing affine schemes along étale equivalence relations rather than Zariski opens makes free quotients exist.

*Makes the theorem clean to state or prove.* Rank \#9052. MSC 14A20 (Generalizations (algebraic spaces, stacks)), 14L30. arXiv math.AG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An algebraic space is the quotient of a scheme U by an equivalence relation R ⇉ U whose two projections are étale, taken as a sheaf in the étale topology. An étale map is the algebraic analogue of a local homeomorphism.

**Problem.** The quotient of an algebraic space by a free action of a finite group is an algebraic space. The quotient of a scheme by such an action need not be a scheme.

**How the definition helps.** A free finite group action gives an equivalence relation whose two projections are étale (our own). Pulling the relation back to a scheme atlas gives an étale scheme presentation of the quotient (our own). Hironaka’s example, a threefold with a free involution, has a quotient that is not a scheme (our own).

**Wikipedia:** [Algebraic space](https://en.wikipedia.org/wiki/Algebraic_space), [Hironaka's example](https://en.wikipedia.org/wiki/Hironaka%27s_example). It says: “the quotient of an algebraic space by a discrete group acting freely is an algebraic space, but the quotient of a scheme by a discrete group acting freely need not be a scheme (even if the group is finite).”

**Sources:**

- [Donald Knutson, Algebraic Spaces, Lecture Notes in Mathematics 203 (1971)](https://doi.org/10.1007/BFb0059750)

### A regular sequence of length r makes the conormal sheaf locally free of rank r

**Remember:** A regular sequence has each fᵢ a nonzerodivisor mod earlier ones, making the conormal sheaf ℐ/ℐ² locally free.

*True by definition. Confidence: medium.* Rank \#8951. MSC 14A15 (Schemes and morphisms), 14M10, 13C15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A sequence f<sub>1</sub>, …, f<sub>r</sub> in a ring A is regular if each f<sub>i</sub> is a nonzerodivisor modulo (f<sub>1</sub>, …, f<sub>i−1</sub>) and A/(f<sub>1</sub>, …, f<sub>r</sub>) ≠ 0. A closed immersion Z → X is a regular immersion of codimension r if its ideal ℐ is locally generated by a regular sequence of length r.

**Problem.** If Z → X is a regular immersion of codimension r, its conormal sheaf ℐ/ℐ² is locally free of rank r, with the classes of a local regular sequence forming a basis.

**How the definition helps.** The classes of the f<sub>i</sub> generate I/I² because the f<sub>i</sub> generate I. Independence comes from the definition. Suppose that a<sub>1</sub> f<sub>1</sub> + … + a<sub>r</sub> f<sub>r</sub> = 0. Then a<sub>r</sub> lies in (f<sub>1</sub>, …, f<sub>r−1</sub>), because f<sub>r</sub> is not a zero divisor modulo these. Subtract a relation with coefficients in I, and induction on r puts every a<sub>i</sub> in I. A relation modulo I² differs from such a relation by coefficients in I (our own account). Stacks uses weaker notions too; a quasi-regular immersion asks for this basis directly, and every regular immersion is one.

**Wikipedia:** [Glossary of algebraic geometry](https://en.wikipedia.org/wiki/Glossary_of_algebraic_geometry), [Regular embedding](https://en.wikipedia.org/wiki/Regular_embedding). It says: “If i is a regular embedding, then the conormal sheaf of i, that is, ℐ/ℐ² when ℐ is the ideal sheaf of X, is locally free.”

**Paper or page:** [Divisors, Lemma 31.22.5](https://stacks.math.columbia.edu/tag/063M), [Divisors, Lemma 31.22.2](https://stacks.math.columbia.edu/tag/063K), [Divisors, Definition 31.22.1](https://stacks.math.columbia.edu/tag/063J). It says: “Then i is a quasi-regular immersion if and only if the following conditions are satisfied (1) i is locally of finite presentation, (2) the conormal sheaf 𝒞<sub>Z/X</sub> is finite locally free, and (3) the map (31.20.1.2) is an isomorphism.”

**Sources:**

- [A. Grothendieck and J. Dieudonné, Éléments de géométrie algébrique IV: Étude locale des schémas et des morphismes de schémas, Quatrième partie, Publications Mathématiques de l'IHÉS 32 (1967) 5–361](https://doi.org/10.1007/BF02732123)

### Étale morphisms give algebraic geometry an inverse function theorem

**Remember:** Flat, unramified morphisms with invertible Jacobian act as local analytic isomorphisms in algebraic geometry.

*Makes the theorem clean to state or prove.* Rank \#1780. MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14F20. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A morphism is étale if it is flat, locally of finite presentation and unramified, which means that its relative differentials vanish. A family of étale maps covers its target in the étale topology if their images together contain every point.

**Problem.** For a morphism between smooth varieties over a field, an invertible differential at a geometric point makes the morphism an étale-local isomorphism there. A finite étale morphism becomes a disjoint union of copies of the base étale-locally.

**How the definition helps.** The differential criterion makes the morphism étale near the chosen point (our own). After pulling an étale morphism back along itself, its diagonal is an open section giving a local inverse (our own). The étale splitting theorem trivializes all sheets of a finite étale map on a common étale cover (our own).

**Wikipedia:** [Étale morphism](https://en.wikipedia.org/wiki/%C3%89tale_morphism). It says: “However, there is no (Zariski-)local inverse of f, just because the square root is not an algebraic map, not being given by polynomials. However, there is a remedy for this situation, using the étale topology.”

**Sources:**

- [Alexander Grothendieck, Michèle Raynaud, Revêtements étales et groupe fondamental (SGA 1), Lecture Notes in Mathematics 224 (1971)](https://doi.org/10.1007/BFb0058656)

### Flatness keeps fiber dimension and Hilbert polynomial constant in families

**Remember:** Requiring exact tensor products defines flat families whose fibers share the same Hilbert polynomial.

*Makes the theorem clean to state or prove.* Rank \#3125. MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14D05. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A morphism f from X to S is flat if 𝒪<sub>X</sub>,x is flat over 𝒪<sub>S</sub>,f(x) for every x ∈ X. An A-module is flat if tensoring with it preserves every injection of A-modules.

**Problem.** For a flat morphism of locally Noetherian schemes, the local dimension at a point x is the local dimension of the base plus that of the fibre. In a flat family of closed subschemes of projective space over a connected locally Noetherian base, all fibres have the same Hilbert polynomial.

**How the definition helps.** Flat local maps satisfy going down, which gives the dimension formula (our own). For a flat projective family, the pushforward of the m-th twist of the structure sheaf is locally free for large m (our own). Its rank is the value at m of the Hilbert polynomial of each fibre, so this polynomial is locally constant, and constant on a connected base (our own). The coefficients of the Hilbert polynomial determine degree and arithmetic genus, so all fibres share these too (our own).

**Wikipedia:** [Flat morphism](https://en.wikipedia.org/wiki/Flat_morphism). It says: “Another non-example of a flat morphism is a blowup since a flat morphism necessarily has equi-dimensional fibers.”

**Sources:**

- [Jean-Pierre Serre, Géométrie algébrique et géométrie analytique, Annales de l'Institut Fourier 6 (1956) 1–42](https://doi.org/10.5802/aif.59)

### Nilpotents let tangent vectors be maps from the dual numbers

**Remember:** Allowing ε² = 0 turns tangent vectors to a scheme into morphisms from Spec k\[ε\]/(ε²).

*True by definition.* Rank \#2991. MSC 14B10 (Infinitesimal methods in algebraic geometry), 14A15. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The tangent space at a K-rational point x is the dual of 𝔪/𝔪², where 𝔪 is the maximal ideal of the local ring at x. The dual numbers K\[ε\]/(ε²) have ε² = 0, so maps from them see 𝔪 only modulo 𝔪².

**Problem.** K-maps from Spec K\[ε\]/(ε²) to a K-scheme X correspond to K-rational points equipped with tangent vectors. Every K-morphism therefore induces maps on tangent spaces at corresponding rational points.

**How the definition helps.** A local K-algebra map to K\[ε\]/(ε²) has the form a ↦ a(x) + ελ(a − a(x)), and it respects products exactly when λ is a functional on 𝔪 that kills 𝔪² (our own). Composition then gives the maps on tangent spaces (our own).

**Wikipedia:** [Zariski tangent space](https://en.wikipedia.org/wiki/Zariski_tangent_space). It says: “morphisms from Spec K\[t\]/(t²) to a scheme X over K correspond to a choice of a rational point x ∈ X(k) and an element of the tangent space at x.”

**Sources:** none listed.

### Zariski tangent dimension bounds Krull dimension with equality at regular points

**Remember:** Defining T<sub>x</sub> X = (𝔪/𝔪²)\* gives dim T<sub>x</sub> X ≥ dim 𝒪<sub>X,x</sub>, with equality characterizing regularity.

*True by definition.* Rank \#4704. MSC 14B05 (Singularities in algebraic geometry), 13H05, 14A15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let x be a point of a scheme X. The local ring 𝒪<sub>X,x</sub> has one maximal ideal 𝔪, the functions near x that vanish at x, and the residue field κ(x) = 𝒪<sub>X,x</sub>/𝔪. The quotient 𝔪/𝔪² is a vector space over κ(x) that keeps only the linear part of each such function. The Zariski tangent space at x is its dual, the space of κ(x)-linear maps 𝔪/𝔪² → κ(x). For the scheme f<sub>1</sub> = ⋯ = f<sub>r</sub> = 0 in affine n-space over a field k and a point with coordinates in k, it is the set of vectors in kⁿ that the gradient of every f<sub>i</sub> kills.

**Problem.** At every point x of a locally Noetherian scheme, the dimension of the tangent space is at least the Krull dimension of 𝒪<sub>X,x</sub>, the greatest length of a chain of prime ideals. Equality holds exactly at the regular points, by the definition of regular. On the curve y² = x³ over a field, the tangent space at the origin has dimension 2, and the origin is the only point that is not regular.

**How the definition helps.** By Nakayama's lemma, the dimension of 𝔪/𝔪² is the least number of generators of 𝔪, so the definition turns the claim into a count of generators (our own). Krull's height theorem says that a prime ideal that is minimal over r elements has height at most r. Applied to 𝔪, it gives the inequality (our own). The work is Krull's theorem. On the cusp, y² − x³ has no linear term, so x and y stay independent in 𝔪/𝔪² at the origin (our own). For a scheme over a field k, the other definition, by maps from Spec k\[ε\]/(ε²), gives the same space at the points with residue field k.

**Wikipedia:** [Zariski tangent space](https://en.wikipedia.org/wiki/Zariski_tangent_space). It says: “If R is a Noetherian local ring, the dimension of the tangent space is at least the dimension of R”

**Sources:**

- [O. Zariski, The concept of a simple point of an abstract algebraic variety, Trans. Amer. Math. Soc. 62 (1947), 1–52](https://doi.org/10.1090/S0002-9947-1947-0021694-1)
- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### The theorem on formal functions computes completed higher direct images on fibers

**Remember:** Completing R<sup>p</sup> f\_\* ℱ along S<sub>0</sub> equals the limit of fiber cohomologies on thickenings, yielding Zariski's main theorem.

*Makes the theorem clean to state or prove.* Rank \#8435. MSC 14B20 (Formal neighborhoods in algebraic geometry), 14F06. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a proper morphism f: X → S of Noetherian schemes, a closed subscheme S<sub>0</sub> = V(ℐ) ⊂ S, and a coherent sheaf ℱ on X, the formal completion (R<sup>p</sup> f\_\* ℱ)∧ is compared via restriction to the inverse system of cohomologies R<sup>p</sup> f\_\*(ℱ ⊗ 𝒪<sub>S</sub>/ℐ<sup>k+1</sup>) on infinitesimal neighborhoods of the fiber X<sub>0</sub> = f<sup>−1</sup>(S<sub>0</sub>).

**Problem.** Grothendieck's theorem on formal functions asserts that the canonical map (R<sup>p</sup> f\_\* ℱ)∧ → lim←k R<sup>p</sup> f\*(ℱ/ℐ<sup>k+1</sup>ℱ) is an isomorphism for every p ≥ 0, immediately implying Zariski's connectedness theorem, Stein factorization, and Grothendieck's existence theorem.

**How the definition helps.** Expressing the completed stalk of R<sup>p</sup> f\_\* ℱ purely as an inverse limit of cohomology on finite thickenings of the fiber turns global questions like connectedness of fibers into local checks on formal neighborhoods (our own). The hard work is controlling Mittag-Leffler conditions and Artin–Rees bounds across the inverse system of coherent sheaves (our own).

**Wikipedia:** [Theorem on formal functions](https://en.wikipedia.org/wiki/Theorem_on_formal_functions). It says: “Let f: X → S be a proper morphism of noetherian schemes with a coherent sheaf ℱ on X. Let S<sub>0</sub> be a closed subscheme of S defined by ℐ and X̂, Ŝ formal completions with respect to X<sub>0</sub> = f<sup>−1</sup>(S<sub>0</sub>) and S<sub>0</sub>. Then for each p ≥ 0 the canonical (continuous) map (R<sup>p</sup> f\_\* ℱ)∧ → lim←k R<sup>p</sup> f\* ℱ<sub>k</sub> is an isomorphism of (topological) 𝒪<sub>Ŝ</sub>-modules.”

**Sources:**

- Grothendieck, EGA III (1961)
- Hartshorne, Algebraic Geometry (1977)

### Defining smoothness by infinitesimal lifting makes base change automatic

**Remember:** Requiring maps from rings mod square-zero ideals to lift makes formal smoothness stable under base change.

*True by definition.* Rank \#5147. MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14B10. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An S-scheme X is smooth if it is locally of finite presentation and lifts along nilpotent thickenings. That is, for every affine S-scheme T and closed subscheme T₀ cut out by a nilpotent ideal, every S-map T₀ → X extends to T.

**Problem.** Smooth morphisms are stable under base change and composition.

**How the definition helps.** After base change, lift the X-component and pair it with the given map to the new base (our own). For a composite, lift first to the intermediate scheme, then over that lift to the source (our own). Local finite presentation is stable under both operations (our own).

**Wikipedia:** [Smooth morphism](https://en.wikipedia.org/wiki/Smooth_morphism), [Étale morphism](https://en.wikipedia.org/wiki/%C3%89tale_morphism). It says: “One can define smoothness without reference to geometry.”

**Sources:**

- [Alexander Grothendieck, Éléments de géométrie algébrique IV, quatrième partie, Publications Mathématiques de l'IHÉS 32 (1967)](https://doi.org/10.1007/BF02732123)

### Faithfully flat quasi-compact maps give the target the quotient topology

**Remember:** Combining surjectivity, flatness, and quasi-compactness ensures open sets descend and underpins fpqc descent.

*Rules out counterexamples.* Rank \#5640. MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14A15, 13C11. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A morphism of schemes f: X → Y is faithfully flat if it is flat and onto. Flat means that each local ring 𝒪<sub>X,x</sub> is a flat module over 𝒪<sub>Y,f(x)</sub>: tensoring with it keeps injective maps injective. For Spec B → Spec A, where Spec A is the space of prime ideals of a ring A, this says that B is flat over A and M ⊗<sub>A</sub> B ≠ 0 for every nonzero A-module M. A morphism is quasi-compact if the preimage of every open set Spec A is a finite union of open sets of this form.

**Problem.** Let f: X → Y be faithfully flat and quasi-compact. Then a subset T of Y is open exactly when f⁻¹(T) is open, so Y has the quotient topology of X. Quasi-compactness is needed. Let ℤ<sub>(p)</sub> be the ring of fractions with denominator prime to p, and let X be the disjoint union of the schemes Spec ℤ<sub>(p)</sub> for all primes p. Then X → Spec ℤ is flat and onto. The generic point has an open preimage, but it is not open in Spec ℤ.

**How the definition helps.** Onto makes T the image of f⁻¹(T). Suppose that f⁻¹(T) is closed; the open case follows by complements. Let t′ lie in the closure of a point t of T, and pick x′ over t′. Going down for flat maps gives a point x over t with x′ in its closure. So x, and then x′, lie in f⁻¹(T), and T contains t′ (our own account). The restriction of f to the closed set f⁻¹(T) is again a quasi-compact morphism, and the image of a quasi-compact morphism is closed when it contains the closure of each of its points. Onto is also needed: the preimage of the origin in 𝔸¹ minus the origin is empty.

**Wikipedia:** [Flat morphism](https://en.wikipedia.org/wiki/Flat_morphism). It says: “A morphism of schemes is called faithfully flat if it is both surjective and flat.”

**Paper or page:** [Morphisms of Schemes, Lemma 29.26.12](https://stacks.math.columbia.edu/tag/02JY). It says: “Let f : X → Y be a quasi-compact, surjective, flat morphism. A subset T ⊂ Y is open (resp. closed) if and only f⁻¹(T) is open (resp. closed).”

**Sources:**

- [A. Grothendieck and J. Dieudonné, Éléments de géométrie algébrique IV: Étude locale des schémas et des morphismes de schémas, Seconde partie, Publications Mathématiques de l'IHÉS 24 (1965) 5–231](https://doi.org/10.1007/BF02684322)

### Artin approximation upgrades formal power-series solutions to étale algebraic ones

**Remember:** In Henselian local rings, every formal solution of polynomial equations is approximated to any order by algebraic ones.

*Makes the theorem clean to state or prove.* Rank \#7735. MSC 14B12 (Local deformation theory, Artin approximation, etc.), 13B40, 32K07. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A local ring R is Henselian if Hensel's lemma holds for lifting simple roots from its residue field; the Henselization R<sup>h</sup> of a smooth local ring is the stalk of the étale topology, sitting between R and its formal completion R̂.

**Problem.** Artin's approximation theorem states that for any system of polynomial equations over a field k (or excellent DVR), every formal power-series solution in k\[\[x<sub>1</sub>, …, x<sub>n</sub>\]\] can be approximated to arbitrarily high order by a solution in the Henselization k⟨x<sub>1</sub>, …, x<sub>n</sub>⟩ (algebraic power series).

**How the definition helps.** Replacing the Zariski local ring (too small for implicit functions) by the Henselian local ring gives exactly the algebraic analogue of convergent power series where implicit-function approximation succeeds (our own). The hard work is Artin's induction on dimension using Weierstrass preparation and Néron desingularization (our own).

**Wikipedia:** [Artin approximation theorem](https://en.wikipedia.org/wiki/Artin_approximation_theorem). It says: “In mathematics, the Artin approximation theorem is a fundamental result of Michael Artin (1969) in deformation theory which implies that formal power series with coefficients in a field k are well-approximated by the algebraic functions on k.”

**Sources:**

- Artin, Algebraic approximation of structures over complete local rings (1969)

### Regular local rings are domains so components of regular schemes never cross

**Remember:** Requiring 𝔪 to be generated by dim R elements makes regular local rings integral domains with no crossing branches.

*Rules out counterexamples.* Rank \#5743. MSC 14B05 (Singularities in algebraic geometry), 13H05, 14A15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Noetherian local ring R with maximal ideal 𝔪 and residue field κ = R/𝔪 is regular if 𝔪 can be generated by dim R elements. Equivalently, the κ-vector space 𝔪/𝔪², the cotangent space, has dimension dim R. Here dim R is the Krull dimension, the greatest length of a chain of prime ideals. A scheme is regular if it is locally Noetherian (covered by affine open sets with Noetherian rings) and all its local rings are regular.

**Problem.** Every regular local ring is an integral domain. So a regular scheme is reduced (it has no nonzero nilpotent functions), two different irreducible components of it never meet, and a connected regular scheme is integral (reduced and irreducible).

**How the definition helps.** The definition makes R look like the local ring of affine space at the origin, and the proof compares R with a polynomial ring. Let d = dim R. The graded ring built from the quotients 𝔪ⁿ/𝔪ⁿ⁺¹ is a polynomial ring in d variables over κ (Lemma 10.106.1 of the source). The powers of 𝔪 have intersection 0, so a nonzero a in R lies in some 𝔪ⁿ and not in 𝔪ⁿ⁺¹, and its class there is its leading form. If ab = 0 with a and b nonzero, two nonzero leading forms would have product 0 in a polynomial ring (our own summary). A point on two irreducible components has a local ring with two minimal primes, which is not a domain (our own). The work is the lemma on the graded ring. The crossing lines xy = 0 are excluded: at the origin the dimension is 1 and 𝔪/𝔪² has dimension 2.

**Paper or page:** [Commutative Algebra, Lemma 10.106.2](https://stacks.math.columbia.edu/tag/00NP), [Properties of Schemes, Lemma 28.9.2](https://stacks.math.columbia.edu/tag/02IT), [Properties of Schemes, Lemma 28.7.7](https://stacks.math.columbia.edu/tag/033N). It says: “Any regular local ring is a domain.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 00NP (Commutative Algebra, Lemma 10.106.2)](https://stacks.math.columbia.edu/tag/00NP)
- [H. Matsumura, Commutative Ring Theory, Cambridge Studies in Advanced Mathematics 8, Cambridge University Press, 1987](https://doi.org/10.1017/CBO9781139171762)

### Local cohomology measures exact obstructions to extending sections off a closed set

**Remember:** Deriving the I-torsion functor Γ<sub>I</sub>(M) produces modules H<sup>i</sup><sub>I</sub>(M) whose first nonvanishing degree equals the I-depth of M.

*True by definition.* Rank \#2814. MSC 14B15 (Local cohomology and algebraic geometry), 13D45. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an ideal I in a commutative ring R and an R-module M, the I-torsion submodule is Γ<sub>I</sub>(M) = {m ∈ M : Iⁿ m = 0 for some n}. The local cohomology modules H<sup>i</sup><sub>I</sub>(M) are the right derived functors R<sup>i</sup> Γ<sub>I</sub>(M), equivalently sheaf cohomology with support in V(I).

**Problem.** For a finitely generated module M over a Noetherian ring with IM ≠ M, the smallest index i with H<sup>i</sup><sub>I</sub>(M) ≠ 0 equals depth<sub>I</sub>(M), and H<sup>i</sup><sub>I</sub>(M) = 0 for i &gt; dim M (Grothendieck's vanishing theorem); geometrically H¹<sub>Z</sub> measures the failure to extend regular functions across Z.

**How the definition helps.** Defining H<sup>i</sup><sub>I</sub> directly as derived sections supported on Z ties algebraic depth straight to the open-complement exact sequence 0 → Γ<sub>Z</sub> → Γ(X) → Γ(X − Z) → H¹<sub>Z</sub> (our own). The work lies in comparing Γ<sub>I</sub> with the Čech complex on generators of I and proving Grothendieck's local duality theorem (our own).

**Wikipedia:** [Local cohomology](https://en.wikipedia.org/wiki/Local_cohomology). It says: “Given a function (more generally, a section of a quasicoherent sheaf) defined on an open subset of an algebraic variety (or scheme), local cohomology measures the obstruction to extending that function to a larger domain. The rational function 1/x, for example, is defined only on the complement of 0 on the affine line 𝔸<sub>K</sub><sup>1</sup> over a field K, and cannot be extended to a function on the entire space. The local cohomology module H<sub>(x)</sub><sup>1</sup>(K\[x\]) detects this in the nonvanishing of a cohomology class \[1/x\].”

**Sources:**

- Grothendieck, Local Cohomology (SGA 2, 1968)

### Jacobian smoothness factors every smooth map locally as étale over affine n-space

**Remember:** Requiring an invertible c × c Jacobian minor locally presents any smooth map of relative dimension n as étale over 𝔸ⁿ.

*True by definition.* Rank \#7176. MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 14A15. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Write Spec A for the space of prime ideals of a ring A. A morphism of schemes f: X → S is smooth of relative dimension n if every point of X has an open neighbourhood Spec B that maps into an open set Spec R of S, with B isomorphic as an R-algebra to R\[x<sub>1</sub>, …, x<sub>m</sub>\]/(f<sub>1</sub>, …, f<sub>c</sub>), where m − c = n and the determinant of the c × c matrix of partial derivatives of f<sub>1</sub>, …, f<sub>c</sub> by x<sub>1</sub>, …, x<sub>c</sub> is invertible in B. This is the Jacobian criterion used as a definition. A morphism is étale if it is smooth of relative dimension 0.

**Problem.** Let f: X → S be smooth of relative dimension n. Then every point of X has an open neighbourhood U on which f is an étale morphism U → 𝔸ⁿ<sub>S</sub> followed by the projection 𝔸ⁿ<sub>S</sub> → S. Here 𝔸ⁿ<sub>S</sub> is affine n-space over S, which is Spec R\[t<sub>1</sub>, …, t<sub>n</sub>\] over each open set Spec R of S. So a smooth morphism has n local coordinates over the base, up to an étale morphism.

**How the definition helps.** With the definition by equations, the proof reads the same presentation in a new way. Let R′ be the polynomial ring over R in the last n variables, x<sub>c+1</sub> to x<sub>m</sub>. Then B is R′\[x<sub>1</sub>, …, x<sub>c</sub>\]/(f<sub>1</sub>, …, f<sub>c</sub>), with c variables, c equations and the same invertible determinant. So Spec B → Spec R′ is étale, and Spec R′ is affine n-space over Spec R (our own account). Stacks defines smooth by the cotangent complex and proves that smooth maps are locally of this form, with Ω<sub>X/S</sub> free of rank m − c. The work is that proof.

**Wikipedia:** [Smooth morphism](https://en.wikipedia.org/wiki/Smooth_morphism). It says: “Locally, f factors into X →ᵍ 𝔸ⁿ<sub>S</sub> → S where g is étale.”

**Paper or page:** [Morphisms of Schemes, Definition 29.35.13](https://stacks.math.columbia.edu/tag/02G2), [Morphisms of Schemes, Lemma 29.37.21](https://stacks.math.columbia.edu/tag/054L), [Commutative Algebra, Definition 10.137.5](https://stacks.math.columbia.edu/tag/00T6). It says: “We say a morphism of schemes f : X → S is smooth of relative dimension d if f is smooth and Ω<sub>X/S</sub> is finite locally free of constant rank d.”

**Sources:**

- [A. Grothendieck and J. Dieudonné, Éléments de géométrie algébrique IV: Étude locale des schémas et des morphismes de schémas, Quatrième partie, Publications Mathématiques de l'IHÉS 32 (1967) 5–361](https://doi.org/10.1007/BF02732123)

### Formal schemes package all infinitesimal neighborhoods of a subscheme into one space

**Remember:** Completing the structure sheaf along an ideal I creates a topologically ringed space Spf Â unifying every thickening mod Iⁿ.

*Makes the theorem clean to state or prove.* Rank \#5329. MSC 14B20 (Formal neighborhoods in algebraic geometry), 14A15, 32K07. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A formal affine scheme Spf A for an I-adically complete topological ring A is the space of open prime ideals endowed with the inverse-limit sheaf of topological rings lim← (A/Iⁿ)\~; a formal scheme is locally isomorphic to Spf A, notably the formal completion X̂<sub>Z</sub> of a scheme X along a closed subscheme Z.

**Problem.** Formal schemes unify ordinary locally Noetherian schemes (with the discrete topology) and infinitesimal neighborhoods into one category in which formal deformations, formal groups, and completions along fibers behave as honest geometric spaces.

**How the definition helps.** Replacing the ordinary ring sheaf by the inverse limit of rings modulo Iⁿ remembers every finite-order thickening simultaneously without losing the underlying Zariski topology of Z (our own). The hard work is handling adic topologies and coherent sheaves over non-Noetherian or formal bases (our own).

**Wikipedia:** [Formal scheme](https://en.wikipedia.org/wiki/Formal_scheme). It says: “Unlike an ordinary scheme, a formal scheme includes infinitesimal data that, in effect, points in a direction off of the scheme. A locally Noetherian scheme is a locally Noetherian formal scheme in the canonical way: the formal completion along itself.”

**Sources:**

- Grothendieck, EGA I (1960)
- Hartshorne, Algebraic Geometry (1977)

### Schlessinger's criterion uses formal hulls when moduli functors are not representable

**Remember:** Replacing universal families by formally smooth hulls lets three gluing checks classify formal deformations.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5711. MSC 14B12 (Local deformation theory, Artin approximation, etc.), 14D15. arXiv math.AG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A hull of a deformation functor F on local Artin k-algebras is a complete Noetherian local k-algebra R with a map Hom(R,−) → F. The map must be formally smooth, lifting along surjections, and bijective on the dual numbers k\[ε\]/(ε²).

**Problem.** A deformation functor F has a hull exactly when Schlessinger’s conditions hold: the gluing conditions H1 and H2, and H3, a finite-dimensional tangent space. F is prorepresentable, that is, isomorphic to some Hom(R,−), exactly when the stronger gluing condition H4 holds as well.

**How the definition helps.** A hull asks only for smooth lifting and a match on tangent spaces, not for a bijection on every Artin algebra (our own). So Schlessinger can give a hull exactly under H1–H3, while full prorepresentability needs the extra uniqueness condition H4 (our own).

**nLab:** [deformation functor](https://ncatlab.org/nlab/show/deformation+functor). It says: “The main theorem of Schlessinger's paper says that (H1), (H2), and (H3) are satisfied if and only if F has a hull.”

**Sources:**

- [Michael Schlessinger, Functors of Artin rings, Transactions of the American Mathematical Society 130 (1968) 208–222](https://doi.org/10.1090/S0002-9947-1968-0217093-3)

### Versal deformations classify every flat smoothing of an isolated singularity

**Remember:** A versal family pulls back to every flat deformation of a singularity germ, with tangent space given by the Tjurina algebra.

*Makes the theorem clean to state or prove.* Rank \#7392. MSC 14B07 (Deformations of singularities), 32S30. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A deformation of a singularity germ X<sub>0</sub> is a flat morphism 𝔛 → B with special fiber X<sub>0</sub>; it is versal if every other deformation of X<sub>0</sub> is induced by pulling back along some morphism of base germs S → B (and miniversal if the induced map on tangent spaces is unique).

**Problem.** Every isolated complex singularity germ admits a semi-universal (miniversal) deformation (Grauert), and for a hypersurface f = 0 its base is smooth of dimension equal to the Tjurina number dim\_ℂ ℂ{z}/(f, ∂<sub>1</sub> f, …, ∂<sub>n</sub> f).

**How the definition helps.** Weakening unique pullback (universal) to existence of a pullback with unique derivative (miniversal) bypasses non-trivial automorphisms of the singularity while still organizing every smoothing into one finite-dimensional base (our own). The hard work is proving convergence of the formal hull built by Schlessinger's criterion and constructing the analytic Grauert space (our own).

**Wikipedia:** [Deformation (mathematics)](https://en.wikipedia.org/wiki/Deformation_%28mathematics%29). It says: “The most general form of a deformation is a flat map f: X → S of complex-analytic spaces, schemes, or germs of functions on a space. The general idea is there should exist a universal family 𝔛 → B such that any deformation can be found as a unique pullback square... One of the useful and readily computable areas of deformation theory comes from the deformation theory of germs of complex spaces.”

**Sources:**

- Greuel, Lossen, Shustin, Introduction to Singularities and Deformations (2007)

### Geometric regularity equates smooth and regular schemes over perfect fields

**Remember:** Defining k-smoothness as regularity after all field extensions separates it from regularity only over imperfect fields.

*Rules out counterexamples.* Rank \#6231. MSC 14B25 (Local structure of morphisms in algebraic geometry: étale, flat, etc.), 13H05, 14G17. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Noetherian local ring is regular if its maximal ideal can be generated by as many elements as its Krull dimension. A scheme is regular if it is locally Noetherian and all its local rings are regular. Let X be a scheme locally of finite type over a field k: locally X is Spec A, the space of prime ideals of a finitely generated k-algebra A. Then X is smooth over k when the base change X<sub>K</sub>, locally Spec(A ⊗<sub>k</sub> K), is regular for every field extension K of k.

**Problem.** Let X be locally of finite type over k. Then X is smooth over k exactly when X<sub>k′</sub> is regular for every finite purely inseparable extension k′ of k, which in characteristic p is generated by roots of order a power of p. A perfect field (characteristic 0, or every element a p-th power) has no such extension but itself, so over it smooth is the same as regular. Over k = 𝔽<sub>p</sub>(t), take the field E = k(s) with s<sup>p</sup> = t. Then Spec E is regular but not smooth over k: E ⊗<sub>k</sub> E is E\[x\]/((x − s)<sup>p</sup>), and x − s is nilpotent and not zero.

**How the definition helps.** Asking for regularity after every extension makes smoothness survive extension of the base field, which regularity alone does not, as the example shows. It also turns the theorem into a question of which test fields are enough. Stacks shows that the finite purely inseparable ones are enough, and over a perfect field the only one is k itself. The work is this reduction, and the proof that the definition agrees with the Jacobian criterion and with the Stacks definition (Stacks, Lemma 33.12.6).

**Wikipedia:** [Smooth scheme](https://en.wikipedia.org/wiki/Smooth_scheme). It says: “For a perfect field k, a scheme X is smooth over k if and only if X is locally of finite type over k and X is regular.”

**Paper or page:** [Varieties, Lemma 33.12.6](https://stacks.math.columbia.edu/tag/038X), [Varieties, Lemma 33.12.3](https://stacks.math.columbia.edu/tag/038V). It says: “Then X is geometrically regular at x if and only if X → Spec(k) is smooth at x (Morphisms, Definition 29.35.1).”

**Sources:**

- [O. Zariski, The concept of a simple point of an abstract algebraic variety, Transactions of the American Mathematical Society 62 (1947) 1–52](https://doi.org/10.1090/s0002-9947-1947-0021694-1)
- [A. Grothendieck and J. Dieudonné, Éléments de géométrie algébrique IV: Étude locale des schémas et des morphismes de schémas, Seconde partie, Publications Mathématiques de l'IHÉS 24 (1965) 5–231](https://doi.org/10.1007/BF02684322)

### Defining supported cohomology as a mapping fiber makes localization automatic

**Remember:** Setting RΓ<sub>Z</sub>(X, ℱ) = fib(RΓ(X, ℱ) → RΓ(U, ℱ)) produces the localization long exact sequence immediately.

*True by definition. Confidence: medium.* Rank \#10903. MSC 14B15 (Local cohomology and algebraic geometry), 14F06. arXiv math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let Z be closed in X with open complement U, and let ℱ be a sheaf of abelian groups on X. The supported cohomology complex is the mapping fiber of restriction RΓ(X,ℱ) → RΓ(U,ℱ\|U), that is, its cone shifted by −1.

**Problem.** Cohomology with support in Z fits in a long exact sequence with the cohomology of X and of U. In derived terms, the three form a distinguished triangle.

**How the definition helps.** Every mapping fiber sits in a distinguished triangle with the map’s source and target, so the long exact sequence comes for free (our own). The real work is showing that this fiber is the derived functor of sections supported in Z (our own). On an injective sheaf, restriction to U is onto, so the kernel already computes the fiber (our own).

**Paper or page:** [Cohomology, Lemma 20.34.5](https://stacks.math.columbia.edu/tag/0G71). It says: “There is a distinguished triangle”

**Sources:** none listed.

### Henselian local rings are the stalks of the Nisnevich and étale topologies

**Remember:** A local ring obeying Hensel's lemma lifts coprime factorizations and serves as a Nisnevich or étale stalk.

*True by definition.* Rank \#11830. MSC 14B12 (Local deformation theory, Artin approximation, etc.), 13J15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A local ring (R, 𝔪) is Henselian if every coprime monic factorization over R/𝔪 of a monic polynomial in R\[x\] lifts to R\[x\]; it is strictly Henselian if R/𝔪 is also separably closed.

**Problem.** Henselian local rings are precisely the local rings for the Nisnevich topology (every Nisnevich cover of Spec R splits), and strictly Henselian rings are the stalks of the étale topology.

**How the definition helps.** Hensel's lemma lifts simple roots and splits finite algebras into products of local rings, which is exactly what splits étale neighborhoods with a rational point (our own). Replacing completion by the universal Henselization keeps rings algebraic and Noetherian (our own).

**Wikipedia:** [Henselian ring](https://en.wikipedia.org/wiki/Henselian_ring). It says: “Henselian rings are the local rings with respect to the Nisnevich topology in the sense that if R is a Henselian local ring, and {Uᵢ → X} is a Nisnevich covering of X = Spec(R), then one of the Uᵢ → X is an isomorphism.”

**Sources:**

- M. Nagata, On the theory of Henselian rings, Nagoya Math. J. 5 (1953), 45–57
- J. S. Milne, Étale Cohomology, Princeton University Press (1980)

### Rational singularities preserve line bundle cohomology under resolution

**Remember:** Asking Rⁱf\_\*𝒪<sub>Y</sub> = 0 on a resolution lets Leray equate Hⁱ(X, L) with Hⁱ(Y, f\*L) for every line bundle.

*Rules out counterexamples. Confidence: medium.* Rank \#13377. MSC 14B05 (Singularities in algebraic geometry), 14J17, 14E15. arXiv math.AG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A normal variety X over a characteristic-0 field has rational singularities if for a resolution f: Y → X the higher direct images Rⁱf\_\*𝒪<sub>Y</sub> vanish for all i &gt; 0.

**Problem.** If X is projective with rational singularities and f: Y → X is a resolution, then Hⁱ(X, L) ≅ Hⁱ(Y, f\*L) for every line bundle L and all i; rational singularities are also Cohen–Macaulay.

**How the definition helps.** The definition is made for this proof. On a normal variety f∗𝒪<sub>Y</sub> = 𝒪<sub>X</sub>, so f∗f\*L = L and Rⁱf∗f\*L = L ⊗ Rⁱf∗𝒪<sub>Y</sub> = 0 for i &gt; 0, and the Leray spectral sequence gives the isomorphism (our own). For the cubic cone, the resolution replaces the vertex by a curve of genus 1, which gives the nonzero R¹f∗𝒪<sub>Y</sub> (our own check). The work is the independence of the resolution and the proofs that given singularities are rational.

**Wikipedia:** [Rational singularity](https://en.wikipedia.org/wiki/Rational_singularity). It says: “a scheme X has rational singularities, if it is normal, of finite type over a field of characteristic zero, and there exists a proper birational map f : Y → X from a regular scheme Y such that the higher direct images of f∗ applied to 𝒪<sub>Y</sub> are trivial.”

**Sources:**

- [G. Kempf, F. Knudsen, D. Mumford and B. Saint-Donat, Toroidal Embeddings I, Lecture Notes in Mathematics 339, Springer, 1973](https://doi.org/10.1007/BFb0070318)
- [J.-F. Boutot, Singularités rationnelles et quotients par les groupes réductifs, Inventiones Mathematicae 88 (1987), 65–68](https://doi.org/10.1007/BF01405091)

### Correcting by the Todd class makes Chern character commute with pushforward

**Remember:** Multiplying ch(F) by the Todd class Td(T<sub>X</sub>) turns Riemann–Roch into functoriality of ch under proper pushforward.

*Makes the theorem clean to state or prove.* Rank \#1928. MSC 14C40 (Riemann-Roch theorems), 14C17, 19E20. arXiv math.AG, math.KT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Chern character ch(E) = ∑ e<sup>xᵢ</sup> converts K₀(X) into a ring homomorphism to rational Chow groups, and the Todd class Td(T<sub>X</sub>) = ∏ xᵢ/(1 − e<sup>−xᵢ</sup>) measures the defect of pushforward.

**Problem.** Grothendieck–Riemann–Roch: for a proper morphism f: X → Y of smooth projective varieties, ch(f\_! F) · Td(T<sub>Y</sub>) = f\_\*(ch(F) · Td(T<sub>X</sub>)), specializing to Hirzebruch–Riemann–Roch when Y is a point.

**How the definition helps.** Making the statement relative to any morphism f: X → Y lets you factor f as a closed immersion followed by a projective projection, reducing the global theorem to two explicit local checks (our own). The Todd factor precisely absorbs the normal-bundle excess in closed immersions (our own).

**Wikipedia:** [Grothendieck–Riemann–Roch theorem](https://en.wikipedia.org/wiki/Grothendieck%E2%80%93Riemann%E2%80%93Roch_theorem). It says: “The Grothendieck–Riemann–Roch theorem sets both theorems in a relative situation of a morphism between two manifolds (or more general schemes) and changes the theorem from a statement about a single bundle, to one applying to chain complexes of sheaves.”

**Sources:**

- A. Borel and J.-P. Serre, Le théorème de Riemann–Roch, Bull. Soc. Math. France 86 (1958), 97–136
- W. Fulton, Intersection Theory, Springer (2nd ed., 1998)

### Hirzebruch–Riemann–Roch computes Euler characteristics by pairing ch(E) with td(X)

**Remember:** Pairing the additive Chern character ch(E) with the Todd class td(TX) turns χ(X, E) into a single topological integral.

*Makes the theorem clean to state or prove.* Rank \#1756. MSC 14C40 (Riemann-Roch theorems), 32L10. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a holomorphic vector bundle E on a compact complex manifold X, the Chern character ch(E) = ∑ e<sup>α<sub>i</sub></sup> is additive in exact sequences and multiplicative in tensors, while the Todd class td(TX) = ∏ β<sub>j</sub>/(1 − e<sup>−β<sub>j</sub></sup>) is the unique multiplicative genus equal to 1 on projective spaces.

**Problem.** The Hirzebruch–Riemann–Roch theorem states that χ(X, E) = ∑ (−1)<sup>i</sup> dim H<sup>i</sup>(X, E) = ∫<sub>X</sub> ch(E) · td(TX), unifying classical Riemann–Roch for curves and Noether's formula for surfaces across all dimensions.

**How the definition helps.** Choosing the exact power series x/(1 − e<sup>−x</sup>) for the Todd class forces ∫<sub>ℙⁿ</sub> td(Tℙⁿ) = 1 = χ(ℙⁿ, 𝒪), calibrating the multiplicative genus so topological integration matches analytic sheaf cohomology (our own). The hard work was Hirzebruch's proof using Thom's cobordism ring and splitting principle, later superseded by Grothendieck's functorial proof (our own).

**Wikipedia:** [Hirzebruch–Riemann–Roch theorem](https://en.wikipedia.org/wiki/Hirzebruch%E2%80%93Riemann%E2%80%93Roch_theorem). It says: “Hirzebruch's theorem states that χ(X, E) is computable in terms of the Chern classes c<sub>k</sub>(E) of E, and the Todd classes td<sub>j</sub>(X) of the holomorphic tangent bundle of X. Significant special cases are when E is a complex line bundle, and when X is an algebraic surface (Noether's formula).”

**Sources:**

- Hirzebruch, Topological Methods in Algebraic Geometry (1956)

### Defining ampleness via powers lets intersection numbers detect projectivity

**Remember:** Calling a line bundle ample when some positive power embeds X makes projectivity testable by curve intersections.

*Makes the theorem clean to state or prove.* Rank \#3543. MSC 14C20 (Divisors, linear systems, invertible sheaves), 14C17. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The closed cone of curves of a projective scheme is the closure of the cone spanned by effective curves, in the real space of curve classes. Two curves give the same class when every line bundle has the same degree on them. A line bundle is ample if some positive tensor power of it embeds the scheme in projective space.

**Problem.** On a projective scheme, a line bundle is ample exactly when it is positive on every nonzero class in the closed cone of curves (Kleiman). So ampleness depends only on the degrees of the bundle on curves.

**How the definition helps.** Degree is a linear function on this space, so positivity on the cone depends only on degrees on curves (our own). Kleiman’s criterion says that strict positivity on its nonzero classes is equivalent to ampleness.

**Wikipedia:** [Ample line bundle](https://en.wikipedia.org/wiki/Ample_line_bundle). It says: “An ample line bundle on a projective variety X has positive degree on every curve in X. The converse is not quite true, but there are corrected versions of the converse, the Nakai–Moishezon and Kleiman criteria for ampleness.”

**Sources:**

- [Steven L. Kleiman, Toward a numerical theory of ampleness, Annals of Mathematics 84 (1966) 293–344](https://doi.org/10.2307/1970447)

### Flat subschemes with fixed Hilbert polynomial form the Hilbert scheme

**Remember:** Parametrizing flat closed subschemes with fixed Hilbert polynomial produces a projective moduli scheme.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#3620. MSC 14C05 (Parametrization (Chow and Hilbert schemes)), 14D20. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Fix projective space over a field and a polynomial P. The Hilbert functor assigns each base scheme T the flat, finitely presented closed subschemes of projective space over T with fibrewise Hilbert polynomial P.

**Problem.** The Hilbert functor is represented by a projective scheme, the Hilbert scheme (Grothendieck). So every flat family of closed subschemes with Hilbert polynomial P is pulled back from one universal family.

**How the definition helps.** Grothendieck’s theorem gives a projective scheme H representing the functor, and its identity map corresponds to a universal family. Every flat family over T is then the pullback along its map T → H. Flatness allows nonreduced fibres, such as the double point formed when two points collide (our own example).

**Wikipedia:** [Hilbert scheme](https://en.wikipedia.org/wiki/Hilbert_scheme). It says: “H is universal with respect to all flat families of subschemes of X having Hilbert polynomial P.”

**Sources:**

- [Alexander Grothendieck, Techniques de construction et théorèmes d'existence en géométrie algébrique IV, les schémas de Hilbert, Séminaire Bourbaki 6 (1960–1961), exposé 221](http://www.numdam.org/item/SB_1960-1961__6__249_0/)

### The principal polarization on the Jacobian recovers any smooth projective curve

**Remember:** Remembering the theta divisor alongside the Jacobian torus makes the period map M<sub>g</sub> → A<sub>g</sub> injective (Torelli's theorem).

*Makes the theorem clean to state or prove.* Rank \#5193. MSC 14C34 (Torelli problem), 14H40. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Jacobian J(C) = H⁰(C, Ω¹)\*/H₁(C, ℤ) of a smooth projective curve C of genus g carries a canonical principal polarization given by the intersection pairing on H₁(C, ℤ), geometrically encoded by the theta divisor Θ ⊂ J(C) up to translation.

**Problem.** Torelli's theorem states that a smooth projective curve C is determined up to isomorphism by its principally polarized Jacobian (J(C), Θ); equivalently, the period morphism M<sub>g</sub> → A<sub>g</sub> from the moduli of curves to principally polarized abelian varieties is injective.

**How the definition helps.** Without the theta polarization, distinct curves can have isomorphic complex tori as Jacobians; keeping the principal polarization encodes the symmetric product C<sup>(g−1)</sup> as the theta divisor, from whose Gauss map or singularities C can be reconstructed (our own). The hard work lies in Andreotti's or Matsusaka–Ran's geometric reconstruction of C from Θ (our own).

**Wikipedia:** [Torelli theorem](https://en.wikipedia.org/wiki/Torelli_theorem). It says: “In mathematics, the Torelli theorem, named after Ruggiero Torelli, is a classical result of algebraic geometry over the complex number field, stating that a non-singular projective algebraic curve (compact Riemann surface) C is determined by its Jacobian variety J(C), when the latter is given in the form of a principally polarized abelian variety. It can be recast to read that a certain natural morphism, the period mapping, from the moduli space of curves of a fixed genus, to a moduli space of abelian varieties, is injective (on geometric points).”

**Sources:**

- Arbarello, Cornalba, Griffiths, Harris, Geometry of Algebraic Curves (1985)

### Viewing line bundles as 𝒪\*-torsors makes H¹(X, 𝒪\*) classify the Picard group

**Remember:** Transition functions of a rank-1 bundle are 1-cocycles in 𝒪\*, identifying Pic(X) canonically with H¹(X, 𝒪\*).

*True by definition. Confidence: medium.* Rank \#3343. MSC 14C22 (Picard groups), 14F06. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The frame sheaf of a line bundle sends each open set to the bases of the bundle there. It is an 𝒪\*-torsor: it has sections locally, and any two frames on the same open set differ by a unique unit.

**Problem.** Isomorphism classes of line bundles on a scheme X match the elements of H¹(X, 𝒪\*), the first sheaf cohomology of the units. This group is the Picard group of X.

**How the definition helps.** So line bundles are 𝒪\*-torsors, and for any abelian sheaf ℋ, ℋ-torsors up to isomorphism match H¹(X, ℋ) (Stacks Project, Cohomology, Lemma 20.4.3). A torsor gives back its line bundle by gluing copies of 𝒪 along the units, so frames and bundles determine each other (our own).

**Paper or page:** [Cohomology, Lemma 20.4.3](https://stacks.math.columbia.edu/tag/02FQ). It says: “There is a canonical bijection between the set of isomorphism classes of ℋ-torsors and H¹(X, ℋ).”

**Sources:** none listed.

### Rational equivalence makes Chow groups match algebraic K-theory rationally

**Remember:** Modding algebraic cycles out by divisors of rational functions makes CH\*(X)\_ℚ isomorphic to K₀(X)\_ℚ.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#1265. MSC 14C15 ((Equivariant) Chow groups and rings; motives), 14C35, 14C40. arXiv math.AG, math.KT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Chow group is algebraic cycles, finite integer sums of subvarieties, modulo rational equivalence. A cycle is rationally equivalent to zero when it is a sum of divisors of rational functions on subvarieties one dimension higher.

**Problem.** For a smooth quasi-projective scheme X over a field, the Chern character identifies K₀(X) ⊗ ℚ with CH\*(X) ⊗ ℚ. Here K₀(X) is the group generated by vector bundles, with a relation for each short exact sequence, and CH\*(X) is the sum of the Chow groups.

**How the definition helps.** Rational equivalence is the relation K-theory already imposes: the divisor of a function f on W is the leading term of the class of 𝒪<sub>W</sub>/f, which is zero in K₀ (our own). The Chern character, made an isomorphism rationally by Riemann–Roch for smooth X, then gives the identification.

**Wikipedia:** [Chow group](https://en.wikipedia.org/wiki/Chow_group). It says: “This isomorphism shows the importance of rational equivalence, compared to any other adequate equivalence relation on algebraic cycles.”

**Sources:**

- [Armand Borel, Jean-Pierre Serre, Le théorème de Riemann-Roch, Bulletin de la Société Mathématique de France (1958) 97–136](https://doi.org/10.24033/bsmf.1500)

### Defining Hodge structures as ℂ\*-representations gives tensor operations free

**Remember:** Encoding a Hodge decomposition as a real algebraic action of ℂ\* gives tensors, duals, and maps automatically.

*True by definition.* Rank \#2753. MSC 14C30 (Transcendental methods, Hodge theory (algebro-geometric aspects)), 20G05, 18M25. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A real Hodge structure is a finite-dimensional real vector space V with a real algebraic homomorphism h: ℂ\* → GL(V), where V<sup>p,q</sup> is the eigenspace on which z acts by z<sup>−p</sup> z̄<sup>−q</sup>.

**Problem.** Tensor products, duals, internal Homs, and morphisms of Hodge structures follow directly from representation theory of the Deligne torus 𝕊 = Res<sub>ℂ/ℝ</sub> 𝔾ₘ.

**How the definition helps.** Representations of a group have tensor products, duals and maps that commute with the group, and the kernel and image of such a map are again representations. So all four statements hold with no new definition. The types add because the product of z<sup>−a</sup> z̄<sup>−b</sup> and z<sup>−c</sup> z̄<sup>−d</sup> is z<sup>−(a+c)</sup> z̄<sup>−(b+d)</sup> (our own step). With the older definition each construction needs its own definition and its own check of the conjugation rule (our own). The work is to match the two definitions. A representation of ℂ<sup>×</sup> of this kind splits V<sub>ℂ</sub> into parts on which z acts by z<sup>−p</sup> z̄<sup>−q</sup>, and h(z) has real entries, so conjugation swaps the parts of types (p, q) and (q, p) (our own).

**Wikipedia:** [Weil restriction](https://en.wikipedia.org/wiki/Weil_restriction). It says: “the Tannakian category of real Hodge structures is equivalent to the category of representations of 𝕊.”

**Sources:**

- [P. Deligne, Théorie de Hodge II, Publ. Math. IHÉS 40 (1971)](https://doi.org/10.1007/BF02684692)
- [P. Deligne, J. S. Milne, A. Ogus and K.-y. Shih, Hodge Cycles, Motives, and Shimura Varieties, Lecture Notes in Mathematics 900, Springer, 1982](https://doi.org/10.1007/978-3-540-38955-2)

### First Chern classes embed the Néron–Severi group into H<sup>1,1</sup> ∩ H²(X, ℤ)

**Remember:** Dividing Pic(X) by algebraic equivalence embeds NS(X) into H²(X, ℤ) of type (1, 1), bounding Picard rank by h<sup>1,1</sup>.

*True by definition.* Rank \#4726. MSC 14C22 (Picard groups), 14C30, 14C20. arXiv math.AG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let X be a smooth projective variety over ℂ. The Picard group Pic(X) is the group of line bundles up to isomorphism. Its subgroup Pic⁰(X) holds the classes that an algebraic family joins to the trivial bundle (algebraic equivalence). The Néron–Severi group is NS(X) = Pic(X)/Pic⁰(X), and its rank ρ(X) is the Picard number. Over ℂ, NS(X) is also the image of the first Chern class c₁ from Pic(X) to H²(X, ℤ).

**Problem.** NS(X) is a finitely generated abelian group, and ρ(X) ≤ h<sup>1,1</sup>(X), the dimension of the part of H²(X, ℂ) of Hodge type (1,1). More exactly, NS(X) is the group of classes in H²(X, ℤ) whose image in H²(X, ℂ) has type (1,1) (Lefschetz). So ρ(ℙ²) = 1, ρ(ℙ¹ × ℙ¹) = 2, and ρ ≤ 20 for a complex K3 surface. In characteristic p NS(X) is still finitely generated (Néron), but some K3 surfaces have ρ = 22.

**How the definition helps.** By GAGA, analytic line bundles are algebraic, so the exponential sequence 0 → ℤ → 𝒪 → 𝒪<sup>×</sup> → 0 gives an exact sequence H¹(X, 𝒪) → Pic(X) → H²(X, ℤ) → H²(X, 𝒪), with c₁ in the middle. So NS(X) lies in H²(X, ℤ), which is finitely generated because X is a compact manifold. The last map is the projection to the (0,2) part, and a real class with no (0,2) part has no (2,0) part, by complex conjugation (our own account). The work is to match the algebraic definition: the image of H¹(X, 𝒪) is exactly Pic⁰(X) (our own).

**Wikipedia:** [Néron–Severi group](https://en.wikipedia.org/wiki/N%C3%A9ron%E2%80%93Severi_group). It says: “The first arrow is the first Chern class on the Picard group c₁: Pic(V) → H²(V, ℤ), and the Neron-Severi group can be identified with its image.”

**Sources:**

- [P. Griffiths and J. Harris, Principles of Algebraic Geometry, Wiley, 1978 (reprinted 1994)](https://doi.org/10.1002/9781118032527)

### Top-form determinants make hypersurface adjunction a one-line tensor identity

**Remember:** Taking determinants of the conormal exact sequence yields ω<sub>D</sub> ≅ (ω<sub>X</sub> ⊗ 𝒪(D))\|<sub>D</sub> immediately for smooth hypersurfaces.

*True by definition.* Rank \#4944. MSC 14C20 (Divisors, linear systems, invertible sheaves), 32L05. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The canonical bundle is the line bundle of top-degree holomorphic forms, the determinant of the cotangent bundle. For a smooth hypersurface D, the conormal bundle, functions vanishing on D modulo products of two such, is the line bundle 𝒪(−D) restricted to D.

**Problem.** Let D be a smooth hypersurface in a complex manifold X. Its canonical bundle is the restriction to D of the ambient canonical bundle tensored with the line bundle of D.

**How the definition helps.** Determinants multiply along exact sequences, so the conormal sequence 0 → 𝒪(−D)\|<sub>D</sub> → Ω<sub>X</sub>\|<sub>D</sub> → Ω<sub>D</sub> → 0 gives K<sub>X</sub>\|<sub>D</sub> ≅ 𝒪(−D)\|<sub>D</sub> ⊗ K<sub>D</sub> (our own). Moving the conormal factor across gives K<sub>D</sub> ≅ (K<sub>X</sub> ⊗ 𝒪(D))\|<sub>D</sub>.

**Wikipedia:** [Adjunction formula](https://en.wikipedia.org/wiki/Adjunction_formula). It says: “The conormal bundle I/I² is i\*O(−D), which, combined with the formula above, gives”

**Paper or page:** [Lipschitz geometry of complex surface germs via inner rates of primary ideals](https://arxiv.org/abs/2407.14265v2). It says: “Let S be a complex surface and C ⊂ S be a compact Riemann surface embedded in S.”

**Sources:** none listed.

### Surface intersection numbers via Euler characteristics need no moving lemma

**Remember:** Defining D·C = χ(C, 𝒪(D)\|<sub>C</sub>) − χ(C, 𝒪<sub>C</sub>) works for self-intersections without moving and gives E² = −1 on blowups.

*True by definition. Confidence: medium.* Rank \#7775. MSC 14C17 (Intersection theory, characteristic classes, intersection multiplicities in algebraic geometry), 14C20, 14J26. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let X be a smooth projective surface over an algebraically closed field. A curve C in X is a closed integral subscheme of dimension 1, and a divisor D is a finite integer sum of curves. The divisor D has a line bundle 𝒪(D), whose sections are the rational functions f with div(f) + D ≥ 0. The intersection number D·C is the degree of the restriction of 𝒪(D) to C. The degree of a line bundle ℒ on C is χ(C, ℒ) − χ(C, 𝒪<sub>C</sub>), a difference of Euler characteristics. If ℒ has a nonzero section, it is the number of zeros of the section, counted with multiplicity.

**Problem.** The number D·C depends only on the linear equivalence class of D, and (D + D′)·C = D·C + D′·C. If D is a curve different from C, then D·C is the number of points of D ∩ C counted with multiplicity, so it is at least 0. But C·C can be negative. Let X be the blow-up of a smooth projective surface at a point and let E be the exceptional curve. Then E·E = −1.

**How the definition helps.** Linearly equivalent divisors have isomorphic line bundles 𝒪(D), and 𝒪(D + D′) is the tensor product of 𝒪(D) and 𝒪(D′), whose degrees add. So the first two claims hold by definition, and, unlike the older definition, no divisor has to be moved (our own). For a curve D other than C, the function 1 is a section of 𝒪(D) that vanishes exactly on D, so on C its zeros are the points of D ∩ C (our own). On the blow-up, 𝒪(−E) is the ideal sheaf of E, and its restriction to E ≅ ℙ¹ is the conormal sheaf 𝒪(1). So 𝒪(E) has degree −1 on E. The work is to show that the degree on a singular curve is additive, which the Stacks Project does with Euler characteristics.

**Wikipedia:** [Nef line bundle](https://en.wikipedia.org/wiki/Nef_line_bundle). It says: “if X is the blow-up of a smooth projective surface Y at a point, then the exceptional curve E of the blow-up π: X → Y has E²=−1.”

**Paper or page:** [Varieties, Lemma 33.45.12](https://stacks.math.columbia.edu/tag/0BEY). It says: “Then (ℒ · Z) = deg(ℒ\|<sub>Z</sub>) where deg(ℒ\|<sub>Z</sub>) is as in Definition 33.44.1.”

**Sources:**

- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)
- [The Stacks Project, Tag 0BEY (Varieties, Lemma 33.45.12)](https://stacks.math.columbia.edu/tag/0BEY)

### Adequate equivalence relations make algebraic cycles a functorial intersection ring

**Remember:** Axiomatizing linearity, moving lemmas, and pushforward compatibility makes cycles modulo equivalence an intersection ring.

*True by definition.* Rank \#10666. MSC 14C25 (Algebraic cycles), 14C15. arXiv math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An adequate equivalence relation (Samuel, 1958) on algebraic cycles of smooth projective varieties is an equivalence relation compatible with addition, pullbacks along flat/general maps via Chow's moving lemma, and proper pushforwards; examples include rational, algebraic, homological, and numerical equivalence.

**Problem.** For every adequate equivalence relation ∼, cycles modulo ∼ form a graded commutative intersection ring with functorial pullback and pushforward, and define a corresponding category of pure motives.

**How the definition helps.** Packaging the exact axioms needed for intersection products and functoriality turns the messy geometry of non-transverse subvarieties into a clean algebraic quotient that works uniformly across rational, homological, and numerical equivalence (our own). The hard work is proving that specific relations like rational equivalence satisfy the moving lemma (our own).

**Wikipedia:** [Adequate equivalence relation](https://en.wikipedia.org/wiki/Adequate_equivalence_relation). It says: “In algebraic geometry, a branch of mathematics, an adequate equivalence relation is an equivalence relation on algebraic cycles of smooth projective varieties used to obtain a well-working theory of such cycles, and in particular, well-defined intersection products. They are called "adequate" because dividing out by the equivalence relation is functorial, i.e. push-forward (with change of codimension) and pull-back of cycles is well-defined.”

**Sources:**

- Fulton, Intersection Theory (1998)

### Cut-and-paste relations define K₀(Var<sub>k</sub>) so finite-field point counts are ring maps

**Remember:** Imposing \[X\] = \[Z\] + \[X − Z\] and \[X × Y\] = \[X\]\[Y\] makes every additive multiplicative invariant a ring homomorphism.

*True by definition.* Rank \#9740. MSC 14C15 ((Equivariant) Chow groups and rings; motives), 14G15. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Fix a field k. A variety over k is a space glued from finitely many solution sets of polynomial equations with coefficients in k. The Grothendieck ring K₀(Var<sub>k</sub>) is the abelian group with one generator \[X\] for each variety X and two kinds of relations: \[X\] = \[Y\] when X and Y are isomorphic, and \[X\] = \[Z\] + \[X − Z\] when Z is a closed subvariety of X. The product is \[X\]·\[Y\] = \[X × Y\]. The class of a point is 1, and 𝕃 is the class of the affine line 𝔸¹.

**Problem.** Let k be the finite field 𝔽<sub>q</sub>. Sending \[X\] to the number of points of X with coordinates in 𝔽<sub>q</sub> gives a well-defined ring homomorphism from K₀(Var<sub>k</sub>) to ℤ. Over every field, \[ℙⁿ\] = 1 + 𝕃 + 𝕃² + … + 𝕃ⁿ. So the projective space ℙⁿ has 1 + q + … + qⁿ points over 𝔽<sub>q</sub>.

**How the definition helps.** The ring is given by generators and relations. So a rule that gives a number to each variety is a ring homomorphism as soon as it respects the relations. Counting points does: the points of X are those of Z together with those of X − Z, and a point of X × Y is a pair of points (our own check). For ℙⁿ, a hyperplane is a closed copy of ℙⁿ⁻¹ and its complement is 𝔸ⁿ, with class 𝕃ⁿ, so induction gives the sum (our own). The work moves into the study of the ring itself, which is hard: over ℂ the class 𝕃 is a zero divisor (Borisov, 2014).

**Wikipedia:** [Motivic zeta function](https://en.wikipedia.org/wiki/Motivic_zeta_function). It says: “For example if k is a finite field and A=ℤ is the ring of integers, then μ(X)=\#(X(k)) defines a motivic measure, the counting measure.”

**Sources:**

- [L. Borisov, Class of the affine line is a zero divisor in the Grothendieck ring, arXiv:1412.6194 (2014)](https://arxiv.org/abs/1412.6194)

### Factorial local rings make Weil divisors and Cartier divisors coincide

**Remember:** When every local ring is a UFD, codimension-1 cycles (Weil) match locally single-equation divisors (Cartier).

*Makes the theorem clean to state or prove.* Rank \#5245. MSC 14C20 (Divisors, linear systems, invertible sheaves), 14M05, 14C22. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A Noetherian scheme is locally factorial if every local ring is a unique factorization domain. A Weil divisor is an integer sum of prime divisors, which are the integral closed subschemes of codimension one. A Cartier divisor is a divisor that locally has one equation.

**Problem.** On a locally factorial Noetherian scheme, every Weil divisor is Cartier. So if the scheme is also integral and separated, its divisor class group equals its Picard group, which can fail on singular schemes.

**How the definition helps.** In a unique factorization domain each height-one prime has one generator, and a product of powers of these generators is a local equation for any Weil divisor. On an integral separated scheme, Cartier divisors modulo principal ones classify line bundles (our own). On the quadric cone xy = z², the line x = z = 0 is not Cartier (our own).

**Wikipedia:** [Divisor (algebraic geometry)](https://en.wikipedia.org/wiki/Divisor_%28algebraic_geometry%29). It says: “On singular varieties, this property can also fail, and so one has to distinguish between codimension-1 subvarieties and varieties which can locally be defined by one equation.”

**Sources:** none listed.

### Codim-2 excision keeps divisor classes so normal varieties get canonical divisors

**Remember:** Weil divisors ignore codimension ≥ 2, so the canonical class of the smooth locus extends uniquely to any normal variety.

*Makes the theorem clean to state or prove.* Rank \#7174. MSC 14C20 (Divisors, linear systems, invertible sheaves), 14M05. arXiv math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** On a normal variety X, the class group Cl(X) is the group of integer sums of prime divisors, the codimension-one subvarieties, modulo divisors of nonzero rational functions.

**Problem.** For a closed subset Z of codimension at least two in a normal variety X, restriction identifies Cl(X) with Cl(X − Z). Over a perfect field, the canonical class of the smooth locus therefore extends uniquely to X.

**How the definition helps.** Removing Z of codimension at least two keeps every prime divisor, its local ring and the function field, so restriction is a bijection on divisors and on principal relations (our own). Over a perfect field a normal variety is smooth in codimension one, so the singular locus has codimension at least two and the canonical class extends.

**Wikipedia:** [Divisor (algebraic geometry)](https://en.wikipedia.org/wiki/Divisor_%28algebraic_geometry%29). It says: “If Z has codimension at least 2 in X, then the restriction Cl(X) → Cl(X − Z) is an isomorphism.”

**Sources:**

- [Oscar Zariski, Some results in the arithmetic theory of algebraic varieties, American Journal of Mathematics 61 (1939) 249–294](https://doi.org/10.2307/2371499)

### Hilbert schemes of n points on smooth surfaces are smooth of dimension 2n

**Remember:** Parametrizing length-n subschemes instead of unordered n-tuples resolves the symmetric product into a smooth 2n-fold.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9491. MSC 14C05 (Parametrization (Chow and Hilbert schemes)), 14J10. arXiv math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let k be an algebraically closed field and R = k\[x, y\]. A point of the Hilbert scheme of n points of the plane is an ideal I of R such that R/I has dimension n over k. For n distinct points, I is the ideal of the polynomials that vanish at them. When points collide, the ideal keeps a direction: (x, y²) and (x², y) are different points for n = 2. For a scheme X, a map from a scheme T to the Hilbert scheme of n points of X is a closed subscheme of T × X whose functions are locally free of rank n over the functions on T.

**Problem.** Fogarty's theorem. Let X be a smooth connected quasi-projective surface over an algebraically closed field. Then the Hilbert scheme of n points of X is smooth and irreducible of dimension 2n. In dimension 3 this fails: the Hilbert scheme of 4 points of 3-space is irreducible of dimension 12, but its tangent space at (x, y, z)² has dimension 18.

**How the definition helps.** The definition by families gives the tangent space at I: the R-linear maps from I to R/I (our own). At I = (x, y²) such a map sends x and y² to any two elements of R/I, which has basis 1, y, so the dimension is 4 = 2n (our own check). At (x, y, z)² the relations between the six generators force their images into the span of x, y, z, so the dimension is 6 · 3 = 18 (our own check). The work is Fogarty's two steps: every point is a limit of n distinct points, and every tangent space has dimension 2n. Together they give smoothness.

**Wikipedia:** [Hilbert scheme](https://en.wikipedia.org/wiki/Hilbert_scheme). It says: “For example, one might expect the Hilbert scheme of d points (more precisely dimension 0, length d subschemes) of a scheme of dimension n to have dimension dn, but if n ≥ 3 its irreducible components can have much larger dimension.”

**Sources:**

- [J. Fogarty, Algebraic families on an algebraic surface, American Journal of Mathematics 90 (1968), 511–521](https://doi.org/10.2307/2373541)

### Polarizations give every rational sub-Hodge structure an orthogonal complement

**Remember:** A bilinear form with ψ(x, h(i)y) positive definite splits every sub-Hodge structure, making polarized structures semisimple.

*True by definition. Confidence: medium.* Rank \#2774. MSC 14C30 (Transcendental methods, Hodge theory (algebro-geometric aspects)), 14K02, 32G20. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A rational Hodge structure of weight n is a finite-dimensional vector space V over ℚ with a homomorphism h from ℂ<sup>×</sup> to GL(V ⊗ ℝ) such that the matrix entries of h(z) are polynomials in the real and imaginary parts of z and in 1/(z z̄), and h(r) = r<sup>−n</sup> for real r. A polarization of V is a bilinear form ψ on V with rational values such that ψ(h(z)x, h(z)y) = (z z̄)<sup>−n</sup> ψ(x, y), and such that the form ψ(x, h(i)y) on V ⊗ ℝ is symmetric and positive definite. Authors differ in the sign and in a power of 2πi. A sub-Hodge structure is a subspace W of V such that every h(z) maps W ⊗ ℝ to itself.

**Problem.** Let ψ be a polarization of V and let W be a sub-Hodge structure. Then the set W<sup>⊥</sup> of all x with ψ(x, w) = 0 for every w in W is a sub-Hodge structure, and V = W ⊕ W<sup>⊥</sup>. So every rational Hodge structure with a polarization is a direct sum of sub-Hodge structures that have no proper nonzero sub-Hodge structure. For abelian varieties this gives the complete reducibility theorem of Poincaré: an abelian subvariety B of A has a complement C in A such that the sum map from B × C to A is onto with finite kernel.

**How the definition helps.** Each h(z) changes ψ only by the scalar (z z̄)<sup>−n</sup>, so h(z) maps W<sup>⊥</sup> to itself. Let x be a real vector in both W and W<sup>⊥</sup>. Then h(i)x is in W, so ψ(x, h(i)x) = 0, and the positive definite form gives x = 0. So W and W<sup>⊥</sup> meet in 0, and a count of dimensions gives V = W ⊕ W<sup>⊥</sup> (our own proof). The restriction of ψ to W is again a polarization, so induction on the dimension gives the direct sum of pieces with no proper nonzero sub-Hodge structure (our own). A complex torus that is not an abelian variety can have a complex subtorus with no such complement (our own). The work is the Hodge–Riemann bilinear relations, which show that the cohomology of a smooth projective variety has a polarization.

**Wikipedia:** [Hodge structure](https://en.wikipedia.org/wiki/Hodge_structure). It says: “A polarized Hodge structure of weight n consists of a Hodge structure (H<sub>ℤ</sub>, H<sup>p,q</sup>) and a non-degenerate integer bilinear form Q on H<sub>ℤ</sub>”

**Sources:**

- [P. Deligne, Théorie de Hodge II, Publ. Math. IHÉS 40 (1971)](https://doi.org/10.1007/BF02684692)

### Defining nef line bundles by curve degrees makes nefness survive every pullback

**Remember:** Requiring deg(ℒ\|<sub>C</sub>) ≥ 0 on every curve is preserved by projection formula under arbitrary morphisms, unlike ampleness.

*True by definition. Confidence: medium.* Rank \#10653. MSC 14C20 (Divisors, linear systems, invertible sheaves), 14C17. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let X be a proper scheme over a field, for example a projective variety. A curve in X is a closed integral subscheme of dimension 1. A line bundle ℒ on X restricts to each curve C, and the restriction has an integer degree. On a smooth curve over an algebraically closed field this is the number of zeros minus the number of poles of a nonzero rational section. The line bundle ℒ is nef if its degree on every curve C in X is at least 0. A Cartier divisor D is nef if 𝒪(D) is nef, that is, if the intersection number D·C is at least 0 for every curve C. An ample line bundle has positive degree on every curve, so it is nef.

**Problem.** Let f : Y → X be a morphism of proper schemes over a field, and let ℒ be a nef line bundle on X. Then the pullback f\*ℒ is nef on Y. The same statement is false for ample line bundles. Let π be the blow-up of the projective plane at a point. Then π\*𝒪(1) has degree 0 on the exceptional curve, so it is nef and not ample.

**How the definition helps.** Nefness is a test on curves, and a morphism sends each curve to a curve or to a point. Let C be a curve in Y. If f(C) is a curve, the projection formula says that the degree of f\*ℒ on C is the degree of the map C → f(C) times the degree of ℒ on f(C). If f(C) is a point, the degree of f\*ℒ on C is 0. Both numbers are at least 0 (our own step from the quoted lemma). Ampleness needs positive degrees, and it fails on the curves that f sends to a point. The work is the projection formula, with the degree on a singular curve defined by Euler characteristics.

**Wikipedia:** [Nef line bundle](https://en.wikipedia.org/wiki/Nef_line_bundle). It says: “a line bundle L on a proper scheme X over a field k is said to be nef if it has nonnegative degree on every (closed irreducible) curve in X.”

**Paper or page:** [Varieties, Lemma 33.45.7](https://stacks.math.columbia.edu/tag/0BET). It says: “Then (f\*ℒ<sub>1</sub> ⋯ f\*ℒ<sub>d</sub> · Z) = deg(f\|<sub>Z</sub> : Z → f(Z)) (ℒ<sub>1</sub> ⋯ ℒ<sub>d</sub> · f(Z)) where deg(Z → f(Z)) is as in Morphisms, Definition 29.52.8 or 0 if dim(f(Z)) &lt; d.”

**Sources:**

- [R. Lazarsfeld, Positivity in Algebraic Geometry I, Ergebnisse der Mathematik und ihrer Grenzgebiete 48, Springer, 2004](https://doi.org/10.1007/978-3-642-18808-4)
- [S. L. Kleiman, Toward a numerical theory of ampleness, Ann. of Math. 84 (1966), 293–344](https://doi.org/10.2307/1970447)

### Chow varieties parametrize effective projective cycles via their Chow forms

**Remember:** Encoding a subvariety by the hypersurface of linear spaces meeting it embeds all effective cycles into projective space.

*True by definition.* Rank \#10071. MSC 14C05 (Parametrization (Chow and Hilbert schemes)), 14C25. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Chow form of an irreducible projective subvariety Z ⊂ ℙ<sup>n−1</sup> of dimension k − 1 and degree d is the defining equation of the hypersurface in the Grassmannian of linear subspaces of codimension k that meet Z; Chow coordinates extend this multiplicatively to effective cycles, forming the Chow variety Gr(k, d, n).

**Problem.** Effective algebraic cycles of fixed dimension k − 1 and degree d in ℙ<sup>n−1</sup> are parametrized by a projective variety, the Chow variety Gr(k, d, n), which generalizes the Plücker embedding of Grassmannians (the d = 1 case).

**How the definition helps.** Testing a cycle against dual linear subspaces of complementary dimension converts arbitrary higher-codimension subvarieties into single hypersurfaces, whose coefficients furnish projective coordinates directly (our own). The hard work is proving that the image of cycles in this projective space is Zariski closed and analyzing its singularities versus the Hilbert scheme (our own).

**Wikipedia:** [Chow variety](https://en.wikipedia.org/wiki/Chow_variety). It says: “More precisely, the Chow variety Gr(k,d,n) is the fine moduli variety parametrizing all effective algebraic cycles of dimension k−1 and degree d in ℙ<sup>n−1</sup>. The Chow variety Gr(k,d,n) may be constructed via a Chow embedding into a sufficiently large projective space. This is a direct generalization of the construction of a Grassmannian variety via the Plücker embedding, as Grassmannians are the d=1 case of Chow varieties.”

**Sources:**

- Kollár, Rational Curves on Algebraic Varieties (1996)

### The extended Rees algebra deforms any subscheme to its normal cone

**Remember:** Blowing up Z × {0} in X × 𝔸¹ deforms X into the normal cone of Z, reducing intersection theory to vector bundles.

*True by definition.* Rank \#3636. MSC 14C17 (Intersection theory, characteristic classes, intersection multiplicities in algebraic geometry), 14F42, 14A15. arXiv math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let Z ⊂ X = Spec A be the closed subscheme cut out by an ideal I. The extended Rees algebra is the subring R = A\[t, I t⁻¹\] of A\[t, t⁻¹\]: the finite sums of terms a t<sup>−j</sup> with a in I<sup>j</sup> for j &gt; 0 and a in A for j ≤ 0. The deformation space is D = Spec R, a scheme over the affine line 𝔸¹ = Spec k\[t\]. For a general X the same construction glues over affine opens.

**Problem.** The deformation space D is flat over 𝔸¹. Over t ≠ 0 it is X × 𝔾<sub>m</sub>, and its fibre over t = 0 is the normal cone, the spectrum of the graded ring ⊕ I<sup>j</sup> / I<sup>j+1</sup>. It contains Z × 𝔸¹ as a closed subscheme, which meets the fibre over 0 in the zero section of the normal cone. If Z and X are smooth over a field, the normal cone is the normal bundle.

**How the definition helps.** Every claim is a short computation in R (our own). Inverting t gives A\[t, t⁻¹\], which is X × 𝔾<sub>m</sub>. In degree −j the quotient R/tR is I<sup>j</sup> / I<sup>j+1</sup>, so the fibre at 0 is the normal cone. R lies in A\[t, t⁻¹\], where t is not a zero divisor, so R is torsion free over k\[t\] and hence flat. Sending t to t and killing the terms with j &gt; 0 is a surjective ring map R → (A/I)\[t\], which embeds Z × 𝔸¹ (our own). Motivic homotopy theory uses D to prove homotopy purity, X/(X − Z) ≃ Th(N), the Thom space of the normal bundle N (our own summary of Morel and Voevodsky). There the work is to show that both fibre inclusions into D/(D − Z × 𝔸¹) are 𝔸¹-weak equivalences.

**Wikipedia:** [Normal cone (algebraic geometry)](https://en.wikipedia.org/wiki/Normal_cone_%28algebraic_geometry%29). It says: “This can be deformed to the embedding of X inside the normal cone C<sub>X/Y</sub> (as the zero section)”

**Sources:**

- [W. Fulton, Intersection Theory, 2nd edition, Springer, 1998](https://doi.org/10.1007/978-1-4612-1700-8)
- [F. Morel and V. Voevodsky, 𝔸¹-homotopy theory of schemes, Publ. Math. IHÉS 90 (1999), 45–143](https://doi.org/10.1007/BF02698831)

### The relative Picard functor divides out line bundles from the base

**Remember:** Modding Pic(X ×<sub>S</sub> T) out by pullbacks from T makes line bundles on a family a representable scheme.

*Rules out counterexamples.* Rank \#11748. MSC 14C22 (Picard groups), 14A15. arXiv math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The relative Picard functor of f: X → S sends an S-scheme T to the line bundles on X<sub>T</sub> = X ×<sub>S</sub> T modulo those pulled back from T, and then sheafifies in the fppf topology.

**Problem.** The functor T ↦ Pic(X<sub>T</sub>) can fail to be a sheaf and hence fail to be representable. For projective flat families of finite presentation with geometrically integral fibres over a locally Noetherian base, the relative Picard functor is representable by a scheme.

**How the definition helps.** When X = S, a nontrivial line bundle on T becomes trivial on a cover, so the naive functor T ↦ Pic(X<sub>T</sub>) breaks the sheaf condition (our own). Dividing out pulled-back bundles and sheafifying removes this failure. Grothendieck’s Picard scheme theorem then gives representability under the stated hypotheses.

**nLab:** [Picard scheme](https://ncatlab.org/nlab/show/Picard+scheme). It says: “has no hope of being representable as it is not even a sheaf.”

**Sources:**

- [Steven L. Kleiman, The Picard scheme, in: Fundamental Algebraic Geometry: Grothendieck's FGA Explained, AMS (2005); arXiv:math/0504020](https://arxiv.org/abs/math/0504020)

### Slope stability cuts out a separated quasi-projective moduli space of vector bundles

**Remember:** Requiring every proper subbundle F ⊂ E to satisfy μ(F) &lt; μ(E) isolates simple bundles forming a separated moduli variety.

*Rules out counterexamples.* Rank \#5510. MSC 14D20 (Algebraic moduli problems, moduli of vector bundles), 14H60. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The slope of a nonzero vector bundle (or torsion-free sheaf) E on a smooth projective curve is μ(E) = deg(E)/rk(E). E is slope-semistable (respectively slope-stable) if every nonzero proper subsheaf F ⊂ E satisfies μ(F) ≤ μ(E) (respectively μ(F) &lt; μ(E)).

**Problem.** Every slope-stable bundle is simple (End(E) = k), and Mumford proved that stable bundles of fixed rank and degree on a smooth projective curve form a separated quasi-projective moduli variety, compactified by S-equivalence classes of semistable bundles.

**How the definition helps.** The strict slope inequality forbids any nonzero non-isomorphism between stable bundles of equal slope—its image would simultaneously have slope &gt; μ and &lt; μ—killing jumping families and extra automorphisms that prevent a Hausdorff moduli space (our own). The hard work is proving boundedness of semistable families and constructing the GIT quotient (our own).

**Wikipedia:** [Stable vector bundle](https://en.wikipedia.org/wiki/Stable_vector_bundle). It says: “A slope of a holomorphic vector bundle W over a nonsingular algebraic curve (or over a Riemann surface) is a rational number μ(W) = deg(W)/rank(W). A torsion-free coherent sheaf E is μ-semistable if for any nonzero subsheaf F ⊆ E the slopes satisfy the inequality μ(F) ≤ μ(E). It's μ-stable if, in addition, for any nonzero subsheaf F ⊆ E of smaller rank the strict inequality μ(F) &lt; μ(E) holds.”

**Sources:**

- Mumford, Projective invariants of projective structures and applications (1963)

### The Kodaira–Spencer map identifies first-order deformations with H¹(X, T<sub>X</sub>)

**Remember:** Differentiating chart gluings along a tangent vector gives a 1-cocycle in H¹(X, T<sub>X</sub>) classifying first-order deformations.

*True by definition.* Rank \#3528. MSC 14D15 (Formal methods and deformations in algebraic geometry), 32G05, 14J10. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a smooth deformation 𝔛 → B with central fiber X = 𝔛<sub>0</sub>, the Kodaira–Spencer map ρ: T<sub>0</sub> B → H¹(X, T<sub>X</sub>) is the connecting homomorphism of the short exact tangent sequence 0 → T<sub>X</sub> → T\_𝔛\|<sub>X</sub> → T<sub>0</sub> B ⊗ 𝒪<sub>X</sub> → 0.

**Problem.** Isomorphism classes of first-order deformations of a smooth projective variety X over k\[ε\]/(ε²) are in canonical bijection with H¹(X, T<sub>X</sub>), while obstructions to extending deformations to higher order lie in H²(X, T<sub>X</sub>).

**How the definition helps.** Every first-order deformation is locally trivial on affine charts, so its global twist is purely a 1-cocycle of infinitesimal automorphisms—vector fields—making H¹(X, T<sub>X</sub>) the exact tangent space to moduli (our own). The hard work is Kodaira–Nirenberg–Spencer's theorem integrating unobstructed cocycles when H²(X, T<sub>X</sub>) = 0 and proving Tian–Todorov unobstructedness for Calabi–Yau manifolds (our own).

**Wikipedia:** [Kodaira–Spencer map](https://en.wikipedia.org/wiki/Kodaira%E2%80%93Spencer_map). It says: “In mathematics, the Kodaira–Spencer map, introduced by Kunihiko Kodaira and Donald C. Spencer, is a map associated to a deformation of a scheme or complex manifold X, taking a tangent space of a point of the deformation space to the first cohomology group of the sheaf of vector fields on X.”

**Sources:**

- Sernesi, Deformations of Algebraic Schemes (2006)

### Coarse moduli spaces classify objects universally when automorphisms block fine ones

**Remember:** Dropping the universal family lets a coarse moduli space M classify isomorphism classes universally despite automorphisms.

*Makes the theorem clean to state or prove.* Rank \#491. MSC 14D22 (Fine and coarse moduli spaces), 14H10. arXiv math.AG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A scheme M is a coarse moduli space for a moduli functor F if there is a natural transformation τ: F → Hom(−, M) that is a bijection on geometric points and initial among all natural transformations from F to representable functors (unlike a fine moduli space, no universal family over M is demanded).

**Problem.** Whenever nontrivial automorphisms prevent a fine moduli space—for instance, hyperelliptic involutions block a universal curve over M<sub>g</sub>—a unique coarse moduli space still exists as a scheme (by Keel–Mori for separated Deligne–Mumford stacks), parametrizing isomorphism classes faithfully.

**How the definition helps.** Relaxing functor representability to a universal approximation F → Hom(−, M) stops isotropy groups from obstructing existence while still fixing M uniquely up to isomorphism (our own). The hard work is constructing the coarse space as a separated algebraic space or quasi-projective scheme via Keel–Mori slices or GIT (our own).

**Wikipedia:** [Moduli space](https://en.wikipedia.org/wiki/Moduli_space). It says: “Fine moduli spaces are desirable, but they do not always exist and are frequently difficult to construct, so mathematicians sometimes use a weaker notion, the idea of a coarse moduli space. A space M is a coarse moduli space for the functor F if there exists a natural transformation τ : F → Hom(−, M) and τ is universal among such natural transformations.”

**Sources:**

- Keel &amp; Mori, Quotients by groupoids (1997)

### The Harder–Narasimhan filtration splits any vector bundle canonically by slope

**Remember:** Peeling off the unique maximal-slope subbundle iteratively filters every bundle into decreasing semistable slope pieces.

*Makes the theorem clean to state or prove.* Rank \#9543. MSC 14D20 (Algebraic moduli problems, moduli of vector bundles), 14H60, 32L05. arXiv math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Harder–Narasimhan filtration of a vector bundle E on a smooth projective curve is a filtration 0 = E<sub>0</sub> ⊂ E<sub>1</sub> ⊂ ⋯ ⊂ E<sub>m</sub> = E whose successive quotients F<sub>i</sub> = E<sub>i</sub>/E<sub>i−1</sub> are semistable with strictly decreasing slopes μ(F<sub>1</sub>) &gt; μ(F<sub>2</sub>) &gt; ⋯ &gt; μ(F<sub>m</sub>).

**Problem.** Every vector bundle (and every torsion-free sheaf on a polarized projective variety) possesses a unique Harder–Narasimhan filtration, stratifying the stack Bun<sub>n</sub> so Harder and Narasimhan could compute the Betti numbers of the stable bundle moduli space.

**How the definition helps.** Because no nonzero map exists from a semistable bundle of higher slope to one of lower slope, the decreasing-slope requirement forces uniqueness immediately and stratifies unstable bundles cleanly by their slope polygons (our own). The hard work is showing the maximal destabilizing subsheaf exists (boundedness of slopes from above) and summing the Tamagawa measure over all strata (our own).

**Wikipedia:** [Stable vector bundle](https://en.wikipedia.org/wiki/Stable_vector_bundle). It says: “Any holomorphic vector bundle may be built from stable ones using Harder–Narasimhan filtration... such that the associated graded components F<sub>i</sub> := E<sub>i+1</sub>/E<sub>i</sub> are semistable vector bundles and the slopes decrease, μ(F<sub>i</sub>) &gt; μ(F<sub>i+1</sub>). This filtration was introduced in Harder &amp; Narasimhan (1975) and is called the Harder-Narasimhan filtration.”

**Sources:**

- Harder &amp; Narasimhan, On the cohomology groups of moduli spaces of vector bundles on curves (1975)

### Period mappings turn smooth projective families into holomorphic maps to flag domains

**Remember:** Sending each fiber X<sub>s</sub> to its Hodge filtration in a fixed cohomology space yields a holomorphic, horizontal period map.

*True by definition.* Rank \#8481. MSC 14D07 (Variation of Hodge structures (algebro-geometric aspects)), 32G20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Given a smooth projective family f: X → S of complex manifolds, parallel transport identifies each fiber's cohomology H<sup>k</sup>(X<sub>s</sub>, ℤ) with a fixed lattice H up to monodromy Γ; the period mapping Φ: S → Γ\\D sends s to the Hodge filtration F• H<sup>k</sup>(X<sub>s</sub>, ℂ) inside the classifying period domain D.

**Problem.** Griffiths proved that the period mapping is holomorphic and horizontal (tangent to the Griffiths transversality distribution), restricting the possible complex deformations and driving Torelli and rigidity theorems.

**How the definition helps.** Fixing the topological lattice H by local triviality isolates the varying complex structure into the position of a single holomorphic flag F• ⊂ H\_ℂ inside a homogeneous space D (our own). The hard work is proving holomorphicity of the Hodge bundle, curvature negativity in horizontal directions, and Schmid's nilpotent orbit theorem at the boundary (our own).

**Wikipedia:** [Period mapping](https://en.wikipedia.org/wiki/Period_mapping). It says: “In mathematics, in the field of algebraic geometry, the period mapping relates families of Kähler manifolds to families of Hodge structures. Griffiths proved that the period map is holomorphic. His transversality theorem limits the range of the period map.”

**Sources:**

- Carlson, Müller-Stach, Peters, Period Mappings and Period Domains (2017)

### Scheme-theoretic closure over a DVR gives the unique flat projective extension

**Remember:** Since flatness over a DVR means π-torsion-free, closing Z ⊂ ℙⁿ<sub>K</sub> in ℙⁿ<sub>R</sub> yields its unique flat projective model.

*True by definition.* Rank \#3896. MSC 14D10 (Arithmetic ground fields (finite, local, global) and families or fibrations), 14B25, 13C11. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let R be a discrete valuation ring with uniformizer π (a generator of its maximal ideal), fraction field K and residue field k = R/πR. For a scheme X over R, the generic fibre X<sub>K</sub> is the fibre over the generic point of Spec R, and the special fibre X<sub>k</sub> is the fibre over the closed point. On an affine open set Spec A they are Spec A\[1/π\] and Spec A/πA.

**Problem.** An R-module is flat exactly when π is not a zero divisor on it. So let Z be a closed subscheme of projective space ℙⁿ over K, and let W be its scheme-theoretic closure in ℙⁿ over R, the smallest closed subscheme that contains Z. Then W is flat over R with generic fibre Z, and it is the only closed subscheme of ℙⁿ over R with these two properties. For example, the K-point x = 1/π of the affine line has closure the R-point \[1 : π\] of ℙ¹. Its special fibre is the point at infinity.

**How the definition helps.** The fibres turn flatness into a statement about π. Every nonzero element of R is a unit times a power of π. So a module is torsion free exactly when π is not a zero divisor on it, and the quoted lemma says that this is flatness. On an affine open set Spec A, a closed subscheme with generic fibre Z is Spec A/I, where I generates the ideal J of Z in A\[1/π\]. The ring A/I has no π-torsion exactly when I is the whole preimage of J in A. This preimage is the ideal of the closure, so one computation gives existence and uniqueness (our own account). Flatness excludes the subscheme πx = 0 of the affine line over R. Its generic fibre is the point x = 0, but its special fibre is the whole line.

**Wikipedia:** [Generic point](https://en.wikipedia.org/wiki/Generic_point). It says: “For morphisms to Spec(R), the fiber above the special point is the special fiber, an important concept for example in reduction modulo p, monodromy theory and other theories about degeneration. The generic fiber, equally, is the fiber above the generic point.”

**Paper or page:** [More on Algebra, Lemma 15.22.11](https://stacks.math.columbia.edu/tag/0AUW). It says: “Let A be a Dedekind domain (for example a discrete valuation ring or more generally a PID). An A-module is flat if and only if it is torsion free.”

**Sources:**

- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### Deligne–Mumford stacks are exactly algebraic stacks with unramified diagonal

**Remember:** Asking for an unramified diagonal isolates algebraic stacks with finite discrete stabilizers and étale atlases.

*Makes the theorem clean to state or prove.* Rank \#10141. MSC 14D23 (Stacks and moduli problems), 14B25. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An algebraic stack is Deligne–Mumford if some scheme maps onto it by an étale surjective map. The diagonal 𝒳 → 𝒳 × 𝒳 of a stack records the automorphism groups of its objects, which are called stabilizer groups.

**Problem.** An algebraic stack is Deligne–Mumford exactly when its diagonal is unramified. Equivalently, the stabilizer at every geometric point is discrete and reduced.

**How the definition helps.** For an étale cover U → 𝒳, the diagonal pulls back to U ×\_𝒳 U → U × U, which is unramified because its composite to U is étale (our own). The hard direction builds an étale cover from a smooth cover by a slicing argument (our own). ‘Reduced’ cannot be dropped: in characteristic p, μₚ is finite but not reduced, and its classifying stack is not Deligne–Mumford (our own example). So the moduli stack of stable curves of genus at least 2, with finite reduced automorphism groups, is Deligne–Mumford (our own).

**Paper or page:** [J. Alper, Stacks and Moduli, Theorem 2.3 (Characterization of Deligne–Mumford Stacks)](https://sites.math.washington.edu//~jarod/moduli.pdf). It says: “Let 𝒳 be an algebraic stack. The following are equivalent: (1) the stack 𝒳 is a Deligne–Mumford; (2) the diagonal 𝒳 → 𝒳 × 𝒳 is unramified; and (3) every point of 𝒳 has a discrete and reduced stabilizer group.”

**Sources:**

- [J. Alper, Stacks and Moduli (lecture notes), theorem titled Characterization of Deligne–Mumford Stacks](https://sites.math.washington.edu//~jarod/moduli.pdf)
- [P. Deligne, D. Mumford, The irreducibility of the space of curves of given genus, Publ. Math. IHÉS 36 (1969) 75–109](https://doi.org/10.1007/bf02684599)

### Weighting elliptic curves by 1/\|Aut\| gives M<sub>1,1</sub> Euler characteristic −1/12

**Remember:** Counting stack points with weight 1/\|Aut\| repairs the j-line's naive Euler characteristic 1 to ζ(−1) = −1/12.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11047. MSC 14D23 (Stacks and moduli problems), 14H52, 11F11. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An elliptic curve over a base S is a smooth proper family of curves of genus 1 over S with a chosen section. The moduli stack M<sub>1,1</sub> assigns to each S the groupoid of elliptic curves over S and their isomorphisms. Over ℂ every elliptic curve is ℂ/(ℤ + ℤτ) for some τ in the upper half-plane ℍ, and two values of τ give isomorphic curves exactly when a matrix in SL₂(ℤ) carries one to the other. So M<sub>1,1</sub> is the quotient of ℍ by SL₂(ℤ) in which each point keeps its stabiliser, the automorphism group of the curve. Its orbifold Euler characteristic weights each piece by 1 over the order of this group.

**Problem.** The orbifold Euler characteristic of M<sub>1,1</sub> over ℂ is −1/12, the value ζ(−1) of the Riemann zeta function. The j-line ℂ, whose points are the isomorphism classes of elliptic curves, has Euler characteristic 1.

**How the definition helps.** No finite cell complex has Euler characteristic −1/12, so the statement needs the stack. The curve with τ = i has 4 automorphisms, the curve with τ = e<sup>2πi/3</sup> has 6, and all others have 2. The j-line minus these two points has Euler characteristic −1, so the count is −1/2 + 1/4 + 1/6 = −1/12 (our own). A second count agrees: the matrices congruent to the identity modulo 3 form a subgroup of index 24 that acts freely on ℍ, the quotient is a sphere minus 4 points, and −2/24 = −1/12 (our own). The work is that the count does not depend on such choices (our own).

**Wikipedia:** [Moduli stack of elliptic curves](https://en.wikipedia.org/wiki/Moduli_stack_of_elliptic_curves). It says: “Then, the moduli stack of elliptic curves over ℂ is given by the stack quotient ℳ<sub>1,1</sub> ≅ \[SL₂(ℤ)\\𝔥\]”

**Sources:**

- [J. Harer and D. Zagier, The Euler characteristic of the moduli space of curves, Inventiones Mathematicae 85 (1986), 457–485](https://doi.org/10.1007/BF01390325)
- [R. Hain, Lectures on Moduli Spaces of Elliptic Curves, arXiv:0812.1803](https://arxiv.org/abs/0812.1803)

### Lefschetz pencils restrict singular fibers to isolated ordinary double points

**Remember:** Slicing a projective variety by a generic pencil leaves only isolated quadratic nodes for monodromy induction.

*Rules out counterexamples.* Rank \#11518. MSC 14D05 (Structure of families (Picard-Lefschetz, monodromy, etc.)), 14F20. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Lefschetz pencil on a smooth projective variety V ⊂ ℙⁿ is a 1-parameter family of hyperplane sections whose axis meets V transversely and whose singular fibers each have only a single ordinary double point.

**Problem.** Blowing up the base locus turns V into a fibration over ℙ¹ whose monodromy around each singular fiber is given explicitly by the Picard–Lefschetz vanishing-cycle formula.

**How the definition helps.** Restricting degenerations to nondegenerate quadratic nodes acts as an algebraic Morse function, reducing the topology and étale cohomology of V to that of a hyperplane section plus vanishing cycles (our own). Existence of a Lefschetz pencil after a Veronese twist moves the work to dual-variety geometry (our own).

**Wikipedia:** [Lefschetz pencil](https://en.wikipedia.org/wiki/Lefschetz_pencil). It says: “A Lefschetz pencil restricts the nature of the acquired singularities, so that the topology may be analysed by the vanishing cycle method. The fibres with singularities are required to have a unique quadratic singularity, only.”

**Sources:**

- P. Deligne and N. Katz, Groupes de monodromie en géométrie algébrique (SGA 7 II), Lecture Notes in Math. 340, Springer (1973)

### Griffiths transversality makes variations of Hodge structure closed under tensors

**Remember:** Requiring flat derivatives of Fᵖ to land in F<sup>p−1</sup> governs period maps and passes to tensor products by Leibniz.

*True by definition. Confidence: medium.* Rank \#6585. MSC 14D07 (Variation of Hodge structures (algebro-geometric aspects)), 32G20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A variation of Hodge structure on a complex manifold B is a local system of lattices with a holomorphic Hodge filtration Fᵖ satisfying Griffiths transversality: ∇(Fᵖ) ⊂ F<sup>p−1</sup> ⊗ Ω¹<sub>B</sub>.

**Problem.** Tensor products and symmetric powers of variations of Hodge structure remain variations of Hodge structure, with Griffiths transversality following immediately from the product rule.

**How the definition helps.** The product rule gives the derivative of v ⊗ w as v′ ⊗ w + v ⊗ w′. If v is in F<sup>r</sup> and w is in F<sup>s</sup>, then both terms lie in step r + s − 1 of the tensor product (our own proof). Near each point every holomorphic family of vectors in the new step p is a sum of products f·(v ⊗ w) with f a holomorphic function, so the same rule covers it. At each point the tensor product is a Hodge structure, and the new subspaces vary holomorphically. The definition uses the filtration and not the parts, because the parts do not vary holomorphically: in the example the part of type (0,1) is the line through (τ̄, 1) (our own). In the example, the derivative of ω(τ)<sup>p</sup> s is p ω(τ)<sup>p−1</sup> (1, 0) s plus ω(τ)<sup>p</sup> s′. It lies in step p − 1, and in general not in step p (our own check). So the drop by one step is exactly what happens. The work is the theorem of Griffiths that the cohomology of a family of smooth projective varieties satisfies transversality. The symmetric powers of the example are the variations behind modular forms of weight k + 2 (our own).

**Wikipedia:** [Hodge structure](https://en.wikipedia.org/wiki/Hodge_structure). It says: “The natural connection on S ⊗ O<sub>X</sub> maps F<sup>n</sup> into F<sup>n−1</sup> ⊗ Ω¹<sub>X</sub>.”

**Sources:**

- [P. A. Griffiths, Periods of Integrals on Algebraic Manifolds, II: Local Study of the Period Mapping, Amer. J. Math. 90 (1968)](https://doi.org/10.2307/2373485)

### Resolution of singularities reduces birational geometry to smooth models

**Remember:** A proper birational map from a smooth variety resolves singularities into smooth models with normal crossings.

*Makes the theorem clean to state or prove.* Rank \#895. MSC 14E15 (Global theory and resolution of singularities (algebro-geometric aspects)), 14B05. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A resolution of singularities of an algebraic variety V is a proper birational morphism f: W → V from a smooth variety W, often required to make the exceptional locus a simple normal-crossings divisor.

**Problem.** Hironaka's theorem: every algebraic variety over a field of characteristic 0 admits a resolution of singularities by a sequence of blowups along smooth centers.

**How the definition helps.** Working with proper birational maps keeps the function field unchanged while removing every singular point so smooth tools (differential forms, Hodge theory, intersection theory) apply directly (our own). Hironaka's massive inductive machinery handles the existence of smooth blowup centers (our own).

**Wikipedia:** [Resolution of singularities](https://en.wikipedia.org/wiki/Resolution_of_singularities). It says: “the problem of resolution of singularities asks whether every algebraic variety V has a resolution, which is a non-singular variety W with a proper birational map W → V. For varieties over fields of characteristic 0, this was proved by Heisuke Hironaka in 1964.”

**Sources:**

- H. Hironaka, Resolution of singularities of an algebraic variety over a field of characteristic zero, Ann. of Math. 79 (1964), 109–326
- J. Kollár, Lectures on Resolution of Singularities, Princeton University Press (2007)

### Defining the blowup by a universal property makes it intrinsic

**Remember:** The blowup is the terminal map turning a closed center into an effective Cartier divisor, needing no coordinates.

*True by definition.* Rank \#4482. MSC 14E05 (Rational and birational maps), 14A15. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The blowup of X along a closed subscheme with ideal sheaf I is the universal morphism π to X that makes I locally principal, generated by a non-zero-divisor. Every other morphism with this property factors through π in exactly one way.

**Problem.** The blowup of X along a closed subscheme is unique up to unique isomorphism, so it does not depend on coordinates or on an embedding. The blowup of an open subset U is the restriction of the blowup of X over U.

**How the definition helps.** Universal factorization gives inverse maps between any two blowups, unique over X (our own). Whether a test scheme over U makes the ideal invertible does not depend on viewing it over U or over X, so the restriction is the blowup of U (our own).

**Wikipedia:** [Blowing up](https://en.wikipedia.org/wiki/Blowing_up). It says: “From this perspective, a blowup is the universal (in the sense of category theory) way to turn a subvariety into a Cartier divisor.”

**Sources:** none listed.

### Finite generation of the canonical ring builds the canonical model directly as Proj

**Remember:** Collecting all pluricanonical sections into R(X, K<sub>X</sub>) = ⊕ H⁰(X, K<sub>X</sub><sup>⊗ n</sup>) makes its Proj the unique canonical model.

*True by definition.* Rank \#4819. MSC 14E05 (Rational and birational maps), 14E30. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a smooth projective variety X with canonical bundle K<sub>X</sub>, the canonical (pluricanonical) ring is the graded ring R(X, K<sub>X</sub>) = ⊕<sub>n ≥ 0</sub> H⁰(X, K<sub>X</sub><sup>⊗ n</sup>). Its Proj, when finitely generated, is the canonical model of X, and its Krull dimension minus one is the Kodaira dimension.

**Problem.** Because every pluricanonical space H⁰(X, K<sub>X</sub><sup>⊗ n</sup>) is a birational invariant, Birkar–Cascini–Hacon–McKernan's theorem that R(X, K<sub>X</sub>) is finitely generated produces a canonical projective birational model for every variety of general type in characteristic zero.

**How the definition helps.** Packaging all powers of K<sub>X</sub> into one birationally invariant graded ring turns the search for a canonical projective model into a single algebraic question—finite generation—since Proj R(X, K<sub>X</sub>) automatically depends only on the birational class of X (our own). The immense hard work is proving finite generation via the MMP with scaling and multiplier ideals (our own).

**Wikipedia:** [Canonical ring](https://en.wikipedia.org/wiki/Canonical_ring). It says: “In mathematics, the pluricanonical ring of an algebraic variety V (which is nonsingular), or of a complex manifold, is the graded ring R(V,K) = R(V,K<sub>V</sub>) of sections of powers of the canonical bundle K. The projective variety defined by this graded ring is called the canonical model of V, and the dimension of the canonical model is called the Kodaira dimension of V.”

**Sources:**

- Birkar, Cascini, Hacon, McKernan, Existence of minimal models for varieties of log general type (2010)

### Very ample line bundles characterize projective embeddings via global sections

**Remember:** Requiring global sections of ℒ to separate points and tangent vectors equates very ampleness with closed immersions into ℙⁿ.

*True by definition.* Rank \#1676. MSC 14E25 (Embeddings in algebraic geometry), 14C20. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An invertible sheaf ℒ on a proper k-scheme X is basepoint-free if its global sections generate every stalk, and very ample if its complete linear system defines a closed immersion i: X ↪︎ ℙⁿ<sub>k</sub> with ℒ ≅ i\*𝒪<sub>ℙⁿ</sub>(1); ℒ is ample if some positive power ℒ<sup>⊗ m</sup> is very ample.

**Problem.** A globally generated line bundle on a proper variety over an algebraically closed field defines a closed immersion into projective space if and only if its sections separate distinct closed points and separate tangent directions at every point.

**How the definition helps.** Translating an extrinsic embedding X ↪︎ ℙⁿ into intrinsic properties of one line bundle ℒ = i\*𝒪(1) lets cohomology vanishing (Serre, Kodaira) test projectivity without constructing explicit homogeneous equations (our own). The hard work is verifying that point-and-tangent separation gives an isomorphism on completed local rings and hence a closed immersion (our own).

**Wikipedia:** [Ample line bundle](https://en.wikipedia.org/wiki/Ample_line_bundle). It says: “In more detail, a line bundle is called basepoint-free if it has enough sections to give a morphism to projective space. More strongly, a line bundle on a complete variety X is very ample if it has enough sections to give a closed immersion (or "embedding") of X into a projective space. A line bundle is ample if some positive power is very ample.”

**Sources:**

- Hartshorne, Algebraic Geometry (1977)

### Zariski's main theorem gives proper birational maps connected fibers at normal points

**Remember:** Normal local rings are unibranch, forcing every fiber of a proper birational map over a normal point to be connected.

*True by definition.* Rank \#7329. MSC 14E05 (Rational and birational maps), 14A15, 14M05. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A morphism f : X → Y of integral schemes is birational if it restricts to an isomorphism from a nonempty open subset of X onto a nonempty open subset of Y. Then X and Y have the same field of rational functions. The exceptional locus of f is the closed set of points of X that have no open neighbourhood which f maps isomorphically onto an open subset of Y. For the blow-up of a point in the plane, it is the exceptional line. A scheme Y is normal at a point y if the local ring 𝒪<sub>Y,y</sub> is a domain that is integrally closed in its fraction field.

**Problem.** Let f : X → Y be a birational projective morphism of Noetherian integral schemes, and let y be a point at which Y is normal. Then the fibre f⁻¹(y) is connected. Normality is needed: in characteristic not 2, the normalization of the nodal cubic y² = x²(x + 1) is birational and finite, and its fibre over the node is two points.

**How the definition helps.** Birational means that X and Y have the same function field K. So the pushforward f∗𝒪<sub>X</sub> is a sheaf of subrings of K that contains 𝒪<sub>Y</sub>. It is coherent because f is projective, so its sections are integral over 𝒪<sub>Y</sub>. At a normal point y they lie in 𝒪<sub>Y,y</sub>, so the stalk of f∗𝒪<sub>X</sub> at y is 𝒪<sub>Y,y</sub> (our own account of Hartshorne III.11.4). If the fibre over y were not connected, the theorem on formal functions would split the completion of this stalk into a product of two rings, but the completion of a local ring is local. The work is that theorem. When Y is normal, the exceptional locus is the union of the fibres with more than one point: near a one-point fibre, f has finite fibres and so is finite, and a finite birational morphism onto a normal scheme is an isomorphism (our own).

**Wikipedia:** [Zariski's main theorem](https://en.wikipedia.org/wiki/Zariski%27s_main_theorem). It says: “If f:X→Y is a birational projective morphism between noetherian integral schemes, then the inverse image of every normal point of Y is connected.”

**Sources:**

- [O. Zariski, Foundations of a general theory of birational correspondences, Trans. Amer. Math. Soc. 53 (1943), 490–542](https://doi.org/10.1090/S0002-9947-1943-0008468-9)
- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### Castelnuovo's criterion identifies (−1)-curves as the exact smooth surface blowdowns

**Remember:** A smooth rational curve C ≅ ℙ¹ with C² = −1 is the exact criterion to contract C to a smooth point on a surface.

*True by definition.* Rank \#6746. MSC 14E15 (Global theory and resolution of singularities (algebro-geometric aspects)), 14J26, 32S25. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An exceptional curve of the first kind—or (−1)-curve—on a smooth projective surface X is a smooth irreducible curve C ≅ ℙ¹ with self-intersection number C · C = −1 (equivalently C · K<sub>X</sub> = −1 and C² &lt; 0 by adjunction).

**Problem.** Castelnuovo's contraction theorem states that a curve C on a smooth projective surface X is the exceptional divisor of a blow-up of a smooth point on another smooth surface Y if and only if C is a (−1)-curve; repeatedly blowing down all (−1)-curves constructs a minimal model.

**How the definition helps.** Because blowing up a smooth surface point always produces a (−1)-curve and drops the Picard rank by one upon contraction, checking the two numerical conditions C ≅ ℙ¹ and C² = −1 lets one run the 2-dimensional minimal model program completely constructively (our own). The hard work is finding an ample divisor H and proving H + (H·C)C is basepoint-free and contracts precisely C (our own).

**Wikipedia:** [Castelnuovo's contraction theorem](https://en.wikipedia.org/wiki/Castelnuovo%27s_contraction_theorem). It says: “More precisely, if X is a smooth projective surface over ℂ and C a (−1)-curve on X (which means a smooth rational curve of self-intersection number −1), then there exists a morphism from X to another smooth projective surface Y such that the curve C has been contracted to one point P, and moreover this morphism is an isomorphism outside C.”

**Sources:**

- Beauville, Complex Algebraic Surfaces (1996)

### Simple normal crossings divisors reduce singularities to monomial coordinates

**Remember:** Blowing up until the boundary looks locally like z<sub>1</sub> ⋯ z<sub>k</sub> = 0 reduces singularities and discrepancies to combinatorics.

*Makes the theorem clean to state or prove.* Rank \#9091. MSC 14E15 (Global theory and resolution of singularities (algebro-geometric aspects)), 14B05. arXiv math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A divisor D on a smooth variety X has simple normal crossings (snc) if every irreducible component of D is smooth and near every point D is defined in local analytic or étale coordinates by a monomial equation z<sub>1</sub> z<sub>2</sub> ⋯ z<sub>k</sub> = 0.

**Problem.** Embedded resolution of singularities (Hironaka) transforms any divisor or subvariety in characteristic zero into a simple normal crossings divisor inside a smooth ambient variety, enabling logarithmic de Rham cohomology, mixed Hodge structures, and multiplier ideal calculations.

**How the definition helps.** Forcing boundary components to be smooth and intersect like coordinate hyperplanes makes every local differential, valuation, and discrepancy calculation completely monomial (our own). The hard work is Hironaka's induction proving that a sequence of smooth-center blow-ups always reaches snc form (our own).

**Wikipedia:** [Normal crossing singularity](https://en.wikipedia.org/wiki/Normal_crossing_singularity). It says: “In algebraic geometry, a normal crossing singularity looks locally like a union of coordinate hyperplanes. There are two variants of the concept, a divisor with normal crossings or with simple normal crossings. Several theorems on resolution of singularities relate an arbitrary variety to a divisor with simple normal crossings in a smooth variety.”

**Sources:**

- Kollár, Lectures on Resolution of Singularities (2007)

### Zariski–Nagata purity forces branch loci over regular schemes to have codim 1

**Remember:** Over a regular scheme, finite covers cannot ramify only in codim ≥ 2, so étale covers extend across high-codim subsets.

*Rules out counterexamples.* Rank \#9604. MSC 14E22 (Ramification problems in algebraic geometry), 14B25. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The branch locus of a finite morphism f: Y → X of normal integral schemes is the closed subset of X over which f fails to be étale; purity of the branch locus asserts that every irreducible component of the branch locus has pure codimension 1 whenever X is regular.

**Problem.** By the Zariski–Nagata purity theorem, if X is a regular scheme and Z ⊂ X has codimension ≥ 2, then every finite étale covering of X − Z extends uniquely to a finite étale covering of X, so π₁<sup>ét</sup>(X − Z) ≅ π₁<sup>ét</sup>(X).

**How the definition helps.** Because a regular local ring is a UFD, the discriminant determinant cuts out the ramification locus by a single principal equation whenever Y is free over X, forcing codimension one automatically in the Cohen–Macaulay case (our own). The hard work is handling non-flat finite normal covers over higher-dimensional regular local rings via local cohomology and Grothendieck's SGA 2 proof (our own).

**Wikipedia:** [Purity (algebraic geometry)](https://en.wikipedia.org/wiki/Purity_%28algebraic_geometry%29). It says: “In the mathematical field of algebraic geometry, purity is a theme covering a number of results and conjectures, which collectively address the question of proving that "when something happens, it happens in a particular codimension". A classical result, Zariski–Nagata purity of Masayoshi Nagata and Oscar Zariski, called also purity of the branch locus, proves that on a non-singular algebraic variety a branch locus...”

**Sources:**

- Grothendieck, Cohomologie locale des faisceaux cohérents (SGA 2, 1968)

### The McKay graph links SL₂(ℂ) representations directly to resolution curves of ℂ²/Γ

**Remember:** Tensoring irreducible Γ-representations with ℂ² produces the exact affine ADE graph of the minimal resolution of ℂ²/Γ.

*Makes the theorem clean to state or prove.* Rank \#8930. MSC 14E16 (McKay correspondence), 14B05. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a finite subgroup Γ ⊂ SL₂(ℂ) with natural representation V = ℂ², the McKay graph has vertices the irreducible representations χ<sub>i</sub> of Γ and n<sub>ij</sub> edges from χ<sub>i</sub> to χ<sub>j</sub> where n<sub>ij</sub> is the multiplicity of χ<sub>j</sub> in V ⊗ χ<sub>i</sub>.

**Problem.** The McKay correspondence identifies the McKay graph of every finite subgroup Γ ⊂ SL₂(ℂ) with an extended ADE Dynkin diagram, matching nontrivial irreducible representations bijectively with the (−2)-curves of the minimal resolution of ℂ²/Γ and lifting to a derived equivalence Dᵇ(Y) ≅ Dᵇ\_Γ(ℂ²).

**How the definition helps.** Tensoring irreducible representations with the defining 2-dimensional representation immediately turns group character multiplication into an adjacency matrix (2I − A) matching the intersection matrix of (−2)-curves (our own). The hard work is explaining the bijection geometrically via Gonzalez-Sprinberg–Verdier tautological bundles and Bridgeland–King–Reid derived equivalence in dimension 3 (our own).

**Wikipedia:** [McKay graph](https://en.wikipedia.org/wiki/McKay_graph). It says: “If χ<sub>i</sub>, χ<sub>j</sub> are irreducible representations of G, then there is an arrow from χ<sub>i</sub> to χ<sub>j</sub> if and only if χ<sub>j</sub> is a constituent of the tensor product V ⊗ χ<sub>i</sub>. The McKay correspondence, named after John McKay, states that there is a one-to-one correspondence between the McKay graphs of the finite subgroups of SL(2,ℂ) and the extended Dynkin diagrams.”

**Sources:**

- Reid, La correspondance de McKay (2002)

### Normalization in a function-field extension builds algebraic branched covers

**Remember:** Taking the integral closure of normal W in a finite extension L/K(W) yields the unique normal branched cover with field L.

*True by definition.* Rank \#6594. MSC 14E20 (Coverings in algebraic geometry), 14H30. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An algebraic branched covering is a dominant finite morphism f: V → W of normal varieties of the same dimension whose generic fiber has finite degree d = \[K(V):K(W)\], ramifying over a proper closed branch locus where fibers have fewer than d distinct points.

**Problem.** Every finite separable extension L of the function field K(W) of a normal variety is realized by a unique normal finite branched covering V → W (the normalization of W in L), turning Galois theory of function fields directly into covering geometry.

**How the definition helps.** Integral closure over affine opens glues canonically because localization commutes with integral closure, building a finite normal cover without ad hoc equations or analytic continuation (our own). The hard work is controlling the singularities of V over the branch locus and computing ramification divisors (our own).

**Wikipedia:** [Branched covering](https://en.wikipedia.org/wiki/Branched_covering). It says: “In algebraic geometry, the term branched covering is used to describe morphisms f from an algebraic variety V to another one W, the two dimensions being the same, and the typical fibre of f being of dimension 0. Branched coverings are easily constructed as Kummer extensions, i.e. as algebraic extension of the function field. The hyperelliptic curves are prototypic examples.”

**Sources:**

- Hartshorne, Algebraic Geometry (1977)

### The differential ramification divisor makes Riemann–Hurwitz a degree count

**Remember:** Defining the ramification divisor as the length of Ω<sub>X/Y</sub> turns Riemann–Hurwitz into comparing canonical degrees.

*True by definition.* Rank \#9852. MSC 14E22 (Ramification problems in algebraic geometry), 14H30, 14H05. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a separable finite morphism f: X → Y of smooth proper curves, the ramification divisor R is ∑ length(Ω<sub>X/Y, x</sub>) · \[x\], which equals (e<sub>x</sub> − 1)\[x\] at tamely ramified points.

**Problem.** Riemann–Hurwitz formula: 2g<sub>X</sub> − 2 = (2g<sub>Y</sub> − 2) deg(f) + deg(R), expressing the cover's genus directly from base genus, degree, and ramification.

**How the definition helps.** By the definition of R, Ω<sub>X/k</sub> ≅ f\*Ω<sub>Y/k</sub> ⊗ 𝒪<sub>X</sub>(R). Taking degrees gives the formula, because the differential forms on a curve of genus g have degree 2g − 2 and a pullback multiplies degrees by deg(f). The work is in that first fact, which needs Riemann–Roch and Serre duality. Locally, if t = u·sᵉ with u a unit, then dt = (e·u + s·u′)·sᵉ⁻¹ ds (our own summary). The count ∑ (e<sub>x</sub> − 1) x fails under wild ramification: in characteristic p, the map y ↦ yᵖ − y from ℙ¹ to ℙ¹ is ramified only at infinity, with e = p, and the formula forces d = 2p − 2 there, not p − 1 (our own).

**Paper or page:** [Algebraic Curves, Lemma 53.12.2](https://stacks.math.columbia.edu/tag/0C1D), [Algebraic Curves, Lemma 53.12.4](https://stacks.math.columbia.edu/tag/0C1F). It says: “Let f : X → Y be a morphism of smooth proper curves over a field k which satisfies the equivalent conditions of Lemma 53.12.1. If k = H⁰(Y, 𝒪<sub>Y</sub>) = H⁰(X, 𝒪<sub>X</sub>) and X and Y have genus g<sub>X</sub> and g<sub>Y</sub>, then 2g<sub>X</sub> − 2 = (2g<sub>Y</sub> − 2) deg(f) + deg(R) where R ⊂ X is the effective Cartier divisor cut out by the different of f.”

**Sources:**

- [A. Hurwitz, Ueber Riemann'sche Flächen mit gegebenen Verzweigungspunkten, Math. Ann. 39 (1891), 1–60](https://doi.org/10.1007/BF01199469)
- [The Stacks Project, Tag 0C1F (Algebraic Curves, Lemma 53.12.4)](https://stacks.math.columbia.edu/tag/0C1F)

### The strict transform of a subscheme is its own blow-up along the center intersection

**Remember:** Killing E-torsion on X ×<sub>S</sub> S′ recovers the universal blow-up of X along X ∩ Z, separating branches cleanly.

*True by definition.* Rank \#9876. MSC 14E05 (Rational and birational maps), 14A15. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let Z be a closed subscheme of a scheme S. The blow-up b : S′ → S along Z is the universal morphism under which the preimage E of Z, the exceptional divisor, becomes an effective Cartier divisor: cut out locally by one function that is not a zero divisor. Let f : X → S be a morphism, for example a closed subscheme. The fibre product X ×<sub>S</sub> S′, the preimage of X in S′, often has extra parts inside the preimage of E. The strict transform X′ is the closed subscheme of X ×<sub>S</sub> S′ cut out by the functions that a power of a local equation of E kills.

**Problem.** The strict transform X′ is the blow-up of X along the closed subscheme f⁻¹(Z). Example, in characteristic not 2: blow up the plane at the origin and let X be the nodal cubic y² = x²(x + 1). In the chart y = xt the preimage of X is x²(t² − x − 1) = 0, and the strict transform is the smooth curve t² = x + 1. It meets the exceptional line x = 0 at t = 1 and t = −1, one point for each tangent direction at the node.

**How the definition helps.** Both schemes have the same universal property. On X′ the local equation of E is not a zero divisor, because the definition cut away exactly the functions that a power of it kills. So the preimage of f⁻¹(Z) in X′ is an effective Cartier divisor, and X′ maps to the blow-up X″ of X along f⁻¹(Z) (our own account). In the other direction, X″ → S turns Z into a Cartier divisor, so it factors through S′ and gives X″ → X ×<sub>S</sub> S′. The work is to show that this map is a closed immersion with image X′, which the Stacks Project checks on affine charts.

**Paper or page:** [Divisors, Lemma 31.34.2](https://stacks.math.columbia.edu/tag/080E), [Divisors, Definition 31.34.1](https://stacks.math.columbia.edu/tag/080D). It says: “The strict transform X′ of X is the blowup of X in the closed subscheme f⁻¹Z of X.”

**Sources:**

- [The Stacks Project, Tag 080E (Divisors, Lemma 31.34.2)](https://stacks.math.columbia.edu/tag/080E)
- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### Abhyankar's lemma kills tame ramification by extracting roots on the base

**Remember:** For tame ramification index b coprime to char, adjoining a base root of index divisible by b makes the compositum unramified.

*Makes the theorem clean to state or prove.* Rank \#11468. MSC 14E20 (Coverings in algebraic geometry), 14E22, 11S15. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A finite extension of local fields or discrete valuation rings is tamely ramified if its residue field extension is separable and its ramification index e is not divisible by the residue characteristic p.

**Problem.** Abhyankar's lemma proves that if B/C is tamely ramified of index b and A/C has ramification index a divisible by b, then the compositum AB/A is unramified; geometrically this describes every tamely ramified cover along a normal crossings divisor locally as Kummer root extraction.

**How the definition helps.** Because tame extensions are locally cyclic Kummer extensions generated by extracting b-th roots of a uniformizer, pulling back along a cover whose uniformizer is already an a-th power absorbs the root extraction completely (our own). The hard work is extending the local statement to higher-dimensional regular local rings with normal crossings branch divisors (our own).

**Wikipedia:** [Abhyankar's lemma](https://en.wikipedia.org/wiki/Abhyankar%27s_lemma). It says: “In mathematics, Abhyankar's lemma (named after Shreeram Shankar Abhyankar) allows one to kill tame ramification by taking an extension of a base field. More precisely, Abhyankar's lemma states that if A, B, C are local fields such that A and B are finite extensions of C, with ramification indices a and b, and B is tamely ramified over C and b divides a, then the compositum AB is an unramified extension of A.”

**Sources:**

- Grothendieck, Revêtements étales et groupe fondamental (SGA 1, 1971)

### Reduced source and separated target give every rational map a unique maximal domain

**Remember:** Closed diagonals make maps agreeing on dense opens agree on their union, giving every rational map a largest domain.

*Rules out counterexamples.* Rank \#11524. MSC 14E05 (Rational and birational maps), 14A15. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A rational map from a scheme X to a scheme Y is a class of pairs (U, f), where U is a dense open subset of X and f : U → Y is a morphism. Two pairs (U, f) and (V, g) are in the same class if f and g agree on a dense open subset of U ∩ V. The rational map is defined at a point x if x lies in U for some pair (U, f) in the class. The domain of definition is the set of these points.

**Problem.** Let X be a reduced scheme: no open set has a nonzero nilpotent function. Let Y be a separated scheme: the diagonal Y → Y × Y is a closed immersion. Let φ be a rational map from X to Y with domain of definition U. Then exactly one morphism U → Y represents φ. So U is the largest open set on which φ is a morphism.

**How the definition helps.** Take two pairs (U′, f) and (V, g) in the class (our own summary of the Stacks proof). Since Y is separated, the locus in U′ ∩ V where f = g is a closed subscheme. It contains a dense open set, so its underlying set is all of U′ ∩ V. Since X is reduced, this closed subscheme is all of U′ ∩ V. So f = g there, and the morphisms of all pairs glue to one morphism on U. The work is the lemma that a closed diagonal makes the locus of agreement closed. Each condition excludes an example (our own). For Y the line with a doubled origin, the two inclusions of the line agree away from the origin and differ at it. For X = Spec k\[x, y\]/(xy, y²), the functions 0 and y agree on the dense open set where x is invertible and differ on X.

**Paper or page:** [Morphisms of Schemes, Lemma 29.50.9](https://stacks.math.columbia.edu/tag/0A1Y), [Morphisms of Schemes, Definition 29.50.8](https://stacks.math.columbia.edu/tag/0A1X), [Morphisms of Schemes, Definition 29.50.1](https://stacks.math.columbia.edu/tag/01RS). It says: “Assume X reduced and Y separated. Let φ be a rational map from X to Y with domain of definition U ⊂ X. Then there exists a unique morphism f : U → Y representing φ.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 0A1Y (Morphisms of Schemes, Lemma 29.50.9)](https://stacks.math.columbia.edu/tag/0A1Y)

### Weil cohomology gives rationality and the functional equation of zeta functions

**Remember:** Finite-dimensional cohomology with cycle classes, Künneth, and Poincaré duality forces rationality of Z(X, t).

*True by definition.* Rank \#2061. MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14G10. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The zeta function of a smooth projective variety X over 𝔽<sub>q</sub> is Z(X,t) = exp(∑ₙ≥₁ \#X(𝔽<sub>qⁿ</sub>)tⁿ/n). A Weil cohomology gives each such variety finite-dimensional graded vector spaces with cycle classes, a Künneth formula and Poincaré duality.

**Problem.** Given a Weil cohomology theory, the zeta function of a smooth projective variety over a finite field is rational and satisfies a functional equation.

**How the definition helps.** These axioms give the Lefschetz formula, which counts the points over 𝔽<sub>qⁿ</sub> as an alternating sum of traces of the nth power of Frobenius. Putting this formula into the series turns Z into an alternating product of determinants det(1 − tF), one per cohomology degree, hence rational (our own). Poincaré duality pairs the Frobenius eigenvalues in degree i with those in degree 2d − i, which gives the functional equation.

**nLab:** [Weil cohomology theory](https://ncatlab.org/nlab/show/Weil+cohomology+theory), [Weil conjectures](https://ncatlab.org/nlab/show/Weil+conjectures), [Lefschetz trace formula](https://ncatlab.org/nlab/show/Lefschetz+trace+formula). It says: “It was realized that the all except one of the conjectures (the Riemann hypothesis) would follow formally from the existence of a suitable cohomology theory on algebraic varieties”

**Sources:**

- [James S. Milne, Lectures on Étale Cohomology (course notes)](https://www.jmilne.org/math/CourseNotes/lec.html)

### Requiring finitely generated local kernels makes coherent sheaves abelian

**Remember:** Adding finite generation of every local relation kernel makes coherent sheaves closed under kernels and cokernels.

*Rules out counterexamples. Confidence: medium.* Rank \#1520. MSC 14F06 (Sheaves in algebraic geometry), 18F20. arXiv math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A sheaf of modules F on a ringed space is coherent if it is locally finitely generated and satisfies a kernel condition. The condition is that for every open U and every finite p, each map 𝒪<sub>U</sub>ᵖ → F\|<sub>U</sub> has a locally finitely generated kernel.

**Problem.** On any ringed space, coherent sheaves form an abelian category that is closed under extensions. If two terms of a short exact sequence are coherent, so is the third.

**How the definition helps.** The kernel condition is what survives kernels, cokernels and extensions on any ringed space, so the abelian category and the two-out-of-three property follow (Serre). Finitely presented sheaves lack it outside Noetherian schemes, and even the structure sheaf can fail to be coherent. For example, in k\[x, y₁, y₂, …\]/(xy₁, xy₂, …) the kernel of multiplication by x is the ideal (y₁, y₂, …), which is not finitely generated (our own). On Noetherian schemes the two notions agree.

**nLab:** [coherent sheaf](https://ncatlab.org/nlab/show/coherent+sheaf). It says: “this is not true on a general scheme or general analytic space; sometimes even the structure sheaf”

**Sources:**

- [Jean-Pierre Serre, Faisceaux algébriques cohérents, Annals of Mathematics 61 (1955) 197–278](https://doi.org/10.2307/1969915)

### Serre's GAGA equates coherent algebraic and analytic sheaves on projective varieties

**Remember:** Analytification ℱ ↦ ℱ<sup>an</sup> on a complex projective variety is an equivalence of coherent sheaves preserving cohomology.

*Makes the theorem clean to state or prove.* Rank \#1631. MSC 14F25 (Classical real and complex (co)homology in algebraic geometry), 32C35, 14F06. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a scheme X of finite type over ℂ, its analytification X<sup>an</sup> is the complex analytic space on X(ℂ) with holomorphic structure sheaf 𝒪\_{X<sup>an</sup>}, and analytification sends an algebraic sheaf ℱ to ℱ<sup>an</sup> = λ<sup>−1</sup>ℱ ⊗\_{λ<sup>−1</sup>𝒪<sub>X</sub>} 𝒪\_{X<sup>an</sup>}.

**Problem.** Serre's GAGA theorem proves that for every projective (or proper) complex variety X, analytification is an equivalence between coherent algebraic sheaves on X and coherent analytic sheaves on X<sup>an</sup>, inducing isomorphisms H<sup>i</sup>(X, ℱ) ≅ H<sup>i</sup>(X<sup>an</sup>, ℱ<sup>an</sup>) and Chow's theorem that closed analytic subvarieties of ℙⁿ are algebraic.

**How the definition helps.** Properness prevents transcendental growth at infinity, so analytic and algebraic sections agree on ℙⁿ by Liouville's theorem and induction on dimension using exact sequences and Serre's vanishing extends the equivalence to all coherent sheaves (our own). The hard work is proving Cartan–Serre coherence and verifying the comparison inductively on ℙⁿ (our own).

**Wikipedia:** [Algebraic geometry and analytic geometry](https://en.wikipedia.org/wiki/Algebraic_geometry_and_analytic_geometry). It says: “In slightly lesser generality, the GAGA theorem asserts that the category of coherent algebraic sheaves on a complex projective variety X and the category of coherent analytic sheaves on the corresponding analytic space X<sup>an</sup> are equivalent.”

**Sources:**

- Serre, Géométrie algébrique et géométrie analytique (1956)

### Kodaira vanishing turns Euler characteristics of K<sub>X</sub> ⊗ L into exact section counts

**Remember:** Twisting the canonical bundle K<sub>X</sub> by an ample line bundle L kills H<sup>q</sup>(X, K<sub>X</sub> ⊗ L) for all q &gt; 0 in characteristic zero.

*Makes the theorem clean to state or prove.* Rank \#2722. MSC 14F17 (Vanishing theorems in algebraic geometry), 14C20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a smooth projective variety X of dimension d over a field of characteristic zero, an invertible sheaf L is ample if some positive power gives a projective embedding (over ℂ, equivalently admitting a Hermitian metric with strictly positive curvature form).

**Problem.** The Kodaira vanishing theorem proves H<sup>q</sup>(X, K<sub>X</sub> ⊗ L) = 0 for all q &gt; 0 whenever L is ample on a smooth projective variety in characteristic zero, forcing h⁰(X, K<sub>X</sub> ⊗ L) = χ(X, K<sub>X</sub> ⊗ L) and enabling Hirzebruch–Riemann–Roch to produce global sections.

**How the definition helps.** Positivity of L makes the Bochner–Kodaira–Nakano curvature operator strictly positive on harmonic (d, q)-forms for q &gt; 0, leaving zero harmonic representatives and killing higher cohomology completely (our own). The algebraic proof by Deligne–Illusie reduces to characteristic p via the Cartier isomorphism, while Raynaud's surfaces show characteristic 0 is essential (our own).

**Wikipedia:** [Kodaira vanishing theorem](https://en.wikipedia.org/wiki/Kodaira_vanishing_theorem). It says: “In mathematics, the Kodaira vanishing theorem is a basic result of complex manifold theory and complex algebraic geometry, describing general conditions under which sheaf cohomology groups with indices q &gt; 0 are automatically zero. The implications for the group with index q = 0 is usually that its dimension — the number of independent global sections — coincides with a holomorphic Euler characteristic that can be computed using the Hirzebruch–Riemann–Roch theorem.”

**Sources:**

- Lazarsfeld, Positivity in Algebraic Geometry I (2004)

### The Grothendieck–Lefschetz trace formula writes point counts as Frobenius traces

**Remember:** Fixed points of Frobenius on X(𝔽̄<sub>q</sub>) equal the alternating sum of Frobenius traces on ℓ-adic cohomology.

*Makes the theorem clean to state or prove.* Rank \#3929. MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14G15, 11G25. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let X be a separated scheme of finite type over 𝔽<sub>q</sub>, and X̄ the same equations over an algebraic closure. The Frobenius map F of X̄ raises each coordinate to the qth power, so the fixed points of Fⁿ are the points of X over 𝔽<sub>qⁿ</sub>. For a prime ℓ not dividing q, F acts on the ℓ-adic cohomology groups with compact supports Hⁱ<sub>c</sub>(X̄, ℚ<sub>ℓ</sub>), which are finite-dimensional and 0 unless 0 ≤ i ≤ 2 dim X. The trace formula says that \#X(𝔽<sub>qⁿ</sub>) = ∑ (−1)ⁱ tr(Fⁿ \| Hⁱ<sub>c</sub>(X̄, ℚ<sub>ℓ</sub>)).

**Problem.** The formula holds for every such X and every n ≥ 1 (Grothendieck). So \#X(𝔽<sub>qⁿ</sub>) = ∑ ±αⁿ over the eigenvalues α of F, with sign (−1)ⁱ on Hⁱ<sub>c</sub>. For the line minus the origin, qⁿ − 1 comes from q on H²<sub>c</sub> and 1 on H¹<sub>c</sub>. For an elliptic curve the count is qⁿ + 1 − αⁿ − βⁿ with αβ = q, so the count over 𝔽<sub>q</sub> fixes all others. The curve y² = x³ − x has 4 points over 𝔽₃, with the point at infinity, so α = √−3 and β = −√−3. Its counts over 𝔽₃, 𝔽₉, 𝔽₂₇ and 𝔽₈₁ are 4, 16, 28 and 64.

**How the definition helps.** The trace of the nth power of a matrix is the sum of the nth powers of its eigenvalues, so one list of eigenvalues serves every n. Each fixed point counts once, because the derivative of x ↦ x<sup>q</sup> is 0 and so the graph of Fⁿ meets the diagonal transversally (our own account). For an elliptic curve H¹ has dimension 2, and αβ = q by Poincaré duality (our own). The work is the construction of ℓ-adic cohomology with compact supports and the proof of the formula.

**Wikipedia:** [Grothendieck trace formula](https://en.wikipedia.org/wiki/Grothendieck_trace_formula). It says: “the Grothendieck trace formula expresses the number of points of a variety over a finite field in terms of the trace of the Frobenius endomorphism on its cohomology groups.”

**Sources:**

- [P. Deligne, Cohomologie étale (SGA 4½), Lecture Notes in Mathematics 569, Springer, 1977](https://doi.org/10.1007/BFb0091516)
- [A. Grothendieck, Cohomologie ℓ-adique et fonctions L (SGA 5), edited by L. Illusie, Lecture Notes in Mathematics 589, Springer, 1977](https://doi.org/10.1007/BFb0096802)

### Lefschetz hyperplane theorem locks low-degree topology to any ample hyperplane slice

**Remember:** Because X − Y is affine (Stein) of dimension n, H<sup>k</sup>(X) → H<sup>k</sup>(Y) is an isomorphism for every k &lt; n − 1.

*Makes the theorem clean to state or prove.* Rank \#1893. MSC 14F25 (Classical real and complex (co)homology in algebraic geometry), 14C30. arXiv math.AG, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a smooth complex projective variety X ⊂ ℙ<sup>N</sup> of complex dimension n, a hyperplane section Y = X ∩ H is the intersection of X with a hyperplane H (more generally, the zero locus of a section of an ample line bundle) such that X − Y is smooth and affine.

**Problem.** The Lefschetz hyperplane theorem asserts that restriction H<sup>k</sup>(X, ℤ) → H<sup>k</sup>(Y, ℤ) (and π<sub>k</sub>(Y) → π<sub>k</sub>(X)) is an isomorphism for k &lt; n − 1 and injective (surjective on π<sub>n−1</sub>) for k = n − 1, enabling inductive computation of cohomology and Picard groups of hypersurfaces.

**How the definition helps.** Because X − Y is an n-dimensional Stein manifold, Andreotti–Frankel Morse theory shows X − Y has the homotopy type of a CW complex of real dimension at most n, killing relative cohomology H<sub>c</sub><sup>k</sup>(X − Y) for k &lt; n and immediately locking H<sup>k</sup>(X) to H<sup>k</sup>(Y) (our own). Proving the analogous statement in étale cohomology in characteristic p requires Artin's affine vanishing theorem (our own).

**Wikipedia:** [Lefschetz hyperplane theorem](https://en.wikipedia.org/wiki/Lefschetz_hyperplane_theorem). It says: “More precisely, the theorem says that for a variety X embedded in projective space and a hyperplane section Y, the homology, cohomology, and homotopy groups of X determine those of Y. Similar results have since been found for homotopy groups, in positive characteristic, and in other homology and cohomology theories.”

**Sources:**

- Milnor, Morse Theory (1963)
- Voisin, Hodge Theory and Complex Algebraic Geometry II (2003)

### Finite étale covers unify Galois groups and topological fundamental groups

**Remember:** Defining π₁(X) as automorphisms of the fiber functor on finite étale covers gives π₁(Spec k) = Gal(k<sup>sep</sup>/k).

*True by definition.* Rank \#1275. MSC 14F35 (Homotopy theory and fundamental groups in algebraic geometry), 11R32, 11S20. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The étale fundamental group π₁<sup>ét</sup>(X, x̄) of a connected scheme X is the profinite automorphism group of the fiber functor sending each finite étale cover Y → X to its geometric fiber over x̄.

**Problem.** For a field k, π₁<sup>ét</sup>(Spec k) is the absolute Galois group Gal(k<sup>sep</sup>/k); for Spec ℤ it is trivial by Minkowski's theorem, and for 𝔽<sub>q</sub> it is ℤ̂ generated by Frobenius.

**How the definition helps.** With covers in the definition, each statement is a list of covers. A connected cover of Spec k is Spec of a finite separable extension, so the first statement is Galois theory. 𝔽<sub>q</sub> has one extension of each degree, with a cyclic Galois group generated by Frobenius (our own account). A connected cover of Spec ℤ is Spec of the ring of integers of a number field of degree n in which no prime ramifies, so its discriminant d is ±1. Minkowski's bound \|d\| ≥ (π/4)ⁿ(nⁿ/n!)² exceeds 1 for n ≥ 2, so the field is ℚ (our own). The work is Grothendieck's theorem and Minkowski's bound.

**Wikipedia:** [Étale fundamental group](https://en.wikipedia.org/wiki/%C3%89tale_fundamental_group). It says: “Essentially by definition, the fundamental group of k can be shown to be isomorphic to the absolute Galois group Gal(k<sup>sep</sup>/k).”

**Sources:**

- [A. Grothendieck and M. Raynaud, Revêtements étales et groupe fondamental (SGA 1), Lecture Notes in Mathematics 224, Springer, 1971](https://doi.org/10.1007/BFb0058656)

### Module-built quasi-coherent sheaves make global sections exact on affine schemes

**Remember:** Defining M\~ via localizations M<sub>f</sub> equates QCoh(Spec A) with Mod<sub>A</sub>, killing higher cohomology on every affine scheme.

*True by definition.* Rank \#2206. MSC 14F06 (Sheaves in algebraic geometry), 14A15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let A be a ring. Spec A is the space of prime ideals of A, and D(f) is the open set of primes that do not contain f. For an A-module M, the sheaf M\~ on Spec A has sections M<sub>f</sub> over D(f), where M<sub>f</sub> is M with f inverted. Its stalk at a prime 𝔭 is the localization of M at 𝔭. A sheaf of modules on a scheme is quasi-coherent if open sets of the form Spec A cover the scheme and on each of them the sheaf is M\~ for some A-module M.

**Problem.** On X = Spec A, every quasi-coherent sheaf ℱ is M\~ for M = Γ(X, ℱ), its module of global sections. A sequence of quasi-coherent sheaves on X is exact exactly when the sequence of their global sections is exact. Also Hⁱ(X, ℱ) = 0 for every i &gt; 0.

**How the definition helps.** The stalks of M\~ are the localizations of M, and a sequence of sheaves is exact when it is exact on stalks. A sequence of modules is exact exactly when it is exact after localizing at every prime. So exactness passes both ways (our own). The Stacks Project defines quasi-coherent by local presentations with free sheaves instead. The work is in two places (our own): a sheaf that has the form M\~ only on the sets of a cover of Spec A has that form on all of Spec A, and the higher cohomology vanishes by a Čech computation. On the projective line over a field k, global sections are not exact: restricting functions to two points is a surjective map of sheaves, but on global sections it is the map k → k² (our own).

**Paper or page:** [Cohomology of Schemes, Lemma 30.2.2](https://stacks.math.columbia.edu/tag/01XB), [Schemes, Lemma 26.7.5](https://stacks.math.columbia.edu/tag/01IB). It says: “Let X be a scheme. Let ℱ be a quasi-coherent 𝒪<sub>X</sub>-module. For any affine open U ⊂ X we have Hᵖ(U, ℱ) = 0 for all p &gt; 0.”

**Sources:**

- [J.-P. Serre, Faisceaux algébriques cohérents, Ann. of Math. 61 (1955)](https://doi.org/10.2307/1969915)
- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### The dualizing sheaf extends Serre duality to Cohen–Macaulay schemes

**Remember:** Defining ω<sub>X</sub> as the representing object of Hⁿ(X, −)\* extends Serre duality beyond smooth varieties.

*Makes the theorem clean to state or prove.* Rank \#1519. MSC 14F10 (Differentials and other special sheaves; D-modules; Bernstein-Sato ideals and polynomials), 14M05. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a Cohen–Macaulay scheme X of pure dimension n over a field, the normalized dualizing complex has cohomology only in degree −n, and the dualizing sheaf ω is that one sheaf. On smooth X, ω is the sheaf of top differential forms.

**Problem.** Let X be proper, Cohen–Macaulay and of pure dimension n over a field, with dualizing sheaf ω. For every coherent sheaf E, Hⁱ(X, E) is dual to Extⁿ⁻ⁱ(E, ω), even for singular X such as complete intersections.

**How the definition helps.** Since the dualizing complex is ω\[n\], Grothendieck duality for the proper map to the point gives Hⁱ(X,E)\* ≅ Extⁿ⁻ⁱ(E,ω) in each degree (our own).

**Wikipedia:** [Serre duality](https://en.wikipedia.org/wiki/Serre_duality). It says: “As a first step in generalizing Serre duality, Grothendieck showed that this version works for schemes with mild singularities, Cohen–Macaulay schemes, not just smooth schemes.”

**Sources:**

- [Jean-Pierre Serre, Un théorème de dualité, Commentarii Mathematici Helvetici 29 (1955) 9–26](https://doi.org/10.1007/BF02564268)
- [Robin Hartshorne, Residues and Duality, Lecture Notes in Mathematics 20 (1966)](https://doi.org/10.1007/BFb0080482)

### Period integration equates algebraic de Rham cohomology with Betti cohomology

**Remember:** Pairing algebraic differential forms against topological cycles yields the comparison isomorphism whose entries are periods.

*Makes the theorem clean to state or prove.* Rank \#2370. MSC 14F40 (de Rham cohomology and algebraic geometry), 11J81, 14C30. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let X be a smooth algebraic variety over ℚ. Its algebraic de Rham cohomology Hⁿ<sub>dR</sub>(X/ℚ) is the hypercohomology of the complex of sheaves of algebraic differential forms; it is a ℚ-vector space. Its Betti cohomology is the singular cohomology Hⁿ(X(ℂ), ℚ) of the space of complex points. The period isomorphism is the isomorphism from Hⁿ<sub>dR</sub>(X/ℚ) ⊗ ℂ to Hⁿ(X(ℂ), ℚ) ⊗ ℂ that sends the class of a closed form ω to the function on cycles γ ↦ ∫ ω over γ. In bases of the two ℚ-vector spaces its matrix is the period matrix, and its entries are periods of X.

**Problem.** Grothendieck: for every smooth variety X over ℚ the period map is an isomorphism. For X = 𝔾ₘ = Spec ℚ\[x, 1/x\], the form dx/x is a basis of H¹<sub>dR</sub>, the unit circle is a basis of the first homology of ℂ minus 0, and the period matrix is the 1 × 1 matrix (2πi). Since 2πi is not rational, the isomorphism does not send one ℚ-structure to the other.

**How the definition helps.** The definition by integration makes the case of 𝔾ₘ a residue computation: the integral of dx/x over the unit circle is 2πi. On the de Rham side the complex is ℚ\[x, 1/x\] → ℚ\[x, 1/x\]dx, and xⁿdx is exact unless n = −1, so dx/x spans H¹. On the Betti side X(ℂ) contracts to a circle. This is the model for the other bridges between cohomology theories. Two theories with coefficients ℚ become isomorphic only after a tensor product with a ring of periods, here ℂ, and the isomorphism is not rational. In p-adic Hodge theory Fontaine's period rings take the place of ℂ. The work is Grothendieck's theorem that algebraic forms compute the cohomology of X(ℂ). He proved it over ℂ with Hironaka's resolution of singularities (our own remark). Base change from ℚ to ℂ and de Rham's theorem give the statement above.

**Wikipedia:** [P-adic Hodge theory](https://en.wikipedia.org/wiki/P-adic_Hodge_theory). It says: “This isomorphism can be obtained by considering a pairing obtained by integrating differential forms in the algebraic de Rham cohomology over cycles in the singular cohomology. The result of such an integration is called a period and is generally a complex number.”

**Sources:**

- [A. Grothendieck, On the de Rham cohomology of algebraic varieties, Publications Mathématiques de l'IHÉS 29 (1966), 95–103](https://doi.org/10.1007/BF02684807)

### Three adjoint pairs make Grothendieck's six functors propagate rules automatically

**Remember:** Pairing (f\*, f\_\*), (⊗, Hom), and (f\_!, f<sup>!</sup>) turns every left-adjoint rule into its right-adjoint dual by Yoneda.

*True by definition.* Rank \#4308. MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 55N30, 18A40. arXiv math.AG, math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The six functors act on categories D(X), such as the derived category of sheaves of abelian groups on a locally compact Hausdorff space X. They form three adjoint pairs. For a map f: X → Y, the pullback f<sup>\*</sup>: D(Y) → D(X) is left adjoint to the direct image f<sub>\*</sub>. The tensor product − ⊗ A is left adjoint to the internal Hom(A, −). The direct image with compact support f<sub>!</sub>: D(X) → D(Y) is left adjoint to f<sup>!</sup>. For p: ℝⁿ → pt, p<sup>\*</sup>ℤ is the constant sheaf, p<sub>\*</sub>p<sup>\*</sup>ℤ = ℤ, p<sub>!</sub>p<sup>\*</sup>ℤ = ℤ\[−n\] and p<sup>!</sup>ℤ = ℤ\[n\]. The left adjoints obey three rules. Pullback commutes with ⊗. Base change: g<sup>\*</sup>f<sub>!</sub> ≅ f′<sub>!</sub>g′<sup>\*</sup> for a pullback square. Projection formula: f<sub>!</sub>(A ⊗ f<sup>\*</sup>B) ≅ f<sub>!</sub>A ⊗ B.

**Problem.** Each rule gives a rule for the right adjoints, with no new proof. The first gives Hom(A, f<sub>\*</sub>C) ≅ f<sub>\*</sub>Hom(f<sup>\*</sup>A, C). Base change gives f<sup>!</sup>g<sub>\*</sub> ≅ g′<sub>\*</sub>f′<sup>!</sup>. The projection formula gives Hom(f<sub>!</sub>A, C) ≅ f<sub>\*</sub>Hom(A, f<sup>!</sup>C), called local Verdier duality, and f<sup>!</sup>Hom(B, C) ≅ Hom(f<sup>\*</sup>B, f<sup>!</sup>C).

**How the definition helps.** Isomorphic functors have isomorphic right adjoints. The right adjoint of a composite is the composite of the right adjoints in the opposite order. So read each rule as an isomorphism of functors of one variable, and take right adjoints (our own account). In the projection formula, fix A. Then B ↦ f<sub>!</sub>(A ⊗ f<sup>\*</sup>B) has the right adjoint C ↦ f<sub>\*</sub>Hom(A, f<sup>!</sup>C), and B ↦ f<sub>!</sub>A ⊗ B has the right adjoint C ↦ Hom(f<sub>!</sub>A, C). Check on ℝⁿ → pt with A = C = ℤ: both sides are ℤ\[n\]. The work is in the three rules, above all base change and the projection formula for f<sub>!</sub>.

**Wikipedia:** [Six operations](https://en.wikipedia.org/wiki/Six_operations). It says: “The functors f<sup>\*</sup> and f<sub>\*</sub> form an adjoint functor pair, as do f<sub>!</sub> and f<sup>!</sup>. Similarly, internal tensor product is left adjoint to internal Hom.”

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “Notably, every second functor is the right adjoint of the previous one; pullback is symmetric monoidal; and f<sub>!</sub> satisfies general base change and projection formula.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)

### The Nisnevich topology sits between the Zariski and étale topologies

**Remember:** Asking étale covers to split at every point places Nisnevich sheaves between Zariski and étale with excision.

*Makes the theorem clean to state or prove.* Rank \#1814. MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14F42. arXiv math.AG, math.KT. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A Nisnevich covering of U is a family of étale maps Vᵢ → U such that every point u of U has a point v above it in some Vᵢ with the same residue field, κ(u) ≅ κ(v).

**Problem.** On finite-dimensional Noetherian schemes, nonconnective K-theory of perfect complexes satisfies Nisnevich and Zariski descent, while étale descent can fail. Nisnevich cohomological dimension is at most the Krull dimension, and Nisnevich neighbourhoods give étale excision.

**How the definition helps.** Each point lifts with no residue field extension, as in a Zariski cover, so the étale neighbourhoods keep the points where excision takes place (our own). The Thomason–Trobaugh descent theorem supplies K-theory descent, and the Nisnevich cohomological dimension theorem supplies the bound.

**nLab:** [Nisnevich site](https://ncatlab.org/nlab/show/Nisnevich+site), [motivic homotopy theory](https://ncatlab.org/nlab/show/motivic+homotopy+theory). It says: “Algebraic K-theory satisfies descent over the Nisnevich site -- as is true for the Zariski site but not in full generality for the etale site”

**Sources:**

- [Yevsey Nisnevich, The completely decomposed topology on schemes and associated descent spectral sequences in algebraic K-theory, in: Algebraic K-Theory: Connections with Geometry and Topology, NATO ASI Ser. C 279, Kluwer (1989) 241–342](https://doi.org/10.1007/978-94-009-2399-7_11)

### Kähler differentials yield the conormal sequence and Jacobian matrix

**Remember:** Defining Ω<sub>B/A</sub> by universal A-derivations makes the conormal exact sequence and Jacobian test automatic.

*True by definition.* Rank \#3688. MSC 14F10 (Differentials and other special sheaves; D-modules; Bernstein-Sato ideals and polynomials), 13N05. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a ring map A → B, the Kähler differentials Ω<sub>B/A</sub> form the B-module generated by symbols db subject to additivity, the Leibniz rule d(bc) = b dc + c db, and da = 0 for a ∈ A.

**Problem.** For a closed subscheme Z ⊂ X over S with ideal sheaf ℐ, the sequence ℐ/ℐ² → Ω<sub>X/S</sub>\|<sub>Z</sub> → Ω<sub>Z/S</sub> → 0 is exact, expressing Ω<sub>Z/S</sub> directly via the Jacobian matrix of defining equations.

**How the definition helps.** With generators and relations, the theorem can be read off. A function on Z is a function on X modulo ℐ. So Ω<sub>Z/S</sub> has the generators of Ω<sub>X/S</sub> and the extra relations df = 0 for f in ℐ. The product rule makes d(fg) zero on Z when f and g are in ℐ, so the first map is defined on ℐ/ℐ² (our own account). Affine n-space has the free differentials dx<sub>1</sub>, …, dx<sub>n</sub>, which gives the example. In the quote, 𝒞<sub>Z/X</sub> is ℐ/ℐ². Hartshorne defines the sheaf Ω<sub>X/S</sub> by ℐ/ℐ² for the diagonal in X ×<sub>S</sub> X instead. The work is the proof that the two definitions agree.

**Paper or page:** [Morphisms of Schemes, Lemma 29.33.15](https://stacks.math.columbia.edu/tag/01UZ). It says: “Let i : Z → X be an immersion of schemes over S. There is a canonical exact sequence 𝒞<sub>Z/X</sub> → i\*Ω<sub>X/S</sub> → Ω<sub>Z/S</sub> → 0 where the first arrow is induced by d<sub>X/S</sub> and the second arrow comes from Lemma 29.33.8.”

**Sources:**

- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)
- [A. Grothendieck and J. Dieudonné, Éléments de géométrie algébrique IV: Étude locale des schémas et des morphismes de schémas, Quatrième partie, Publications Mathématiques de l'IHÉS 32 (1967) 5–361](https://doi.org/10.1007/BF02732123)

### Constructible sets are exactly what finitely presented morphism images produce

**Remember:** Closing open sets under finite Boolean combinations gives the exact class preserved by algebraic maps (Chevalley).

*Makes the theorem clean to state or prove.* Rank \#5002. MSC 14F45 (Topological properties in algebraic geometry), 14A15. arXiv math.AG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A constructible set is a finite union of differences U minus V of retrocompact open sets, those whose intersection with every quasi-compact open is quasi-compact. In a Noetherian space, these are the finite unions of locally closed sets.

**Problem.** Chevalley's theorem says that a finitely presented morphism of schemes sends locally constructible sets to locally constructible sets. A set is locally constructible if it is constructible in each member of some open cover.

**How the definition helps.** Images need finite unions: (x,y) ↦ (x,xy) has image the open set x≠0 plus the origin, which is not locally closed (our own). Chevalley’s theorem shows that these unions are stable under finitely presented images. The general definition needs the opens to be retrocompact.

**Wikipedia:** [Constructible set (topology)](https://en.wikipedia.org/wiki/Constructible_set_%28topology%29). It says: “Chevalley's theorem in the generality stated above would fail if the simplified definition of constructible sets (without restricting to retrocompact open sets in the definition) were used.”

**Sources:**

- [Alexander Grothendieck, Éléments de géométrie algébrique IV, première partie, Publications Mathématiques de l'IHÉS 20 (1964), Théorème 1.8.4](https://doi.org/10.1007/BF02684747)

### A cover by r affine opens kills quasi-coherent cohomology from degree r on

**Remember:** Computing sheaf cohomology by Čech cochains on an affine cover immediately forces H<sup>n</sup>(X, ℱ) = 0 for all n ≥ r.

*True by definition.* Rank \#6546. MSC 14F06 (Sheaves in algebraic geometry), 14F17. arXiv math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let open sets U<sub>1</sub>, …, U<sub>r</sub> cover a space X, and let ℱ be a sheaf of abelian groups on X. Their Čech complex has in degree p the product of the groups of sections of ℱ over the intersections of p + 1 of the sets, one factor for each choice of indices i<sub>0</sub> &lt; … &lt; i<sub>p</sub>. Its differential is the alternating sum of the restriction maps that leave out one index. Čech cohomology is the cohomology of this complex. A term of degree p needs p + 1 different indices, so the complex is zero in every degree p ≥ r.

**Problem.** Let X be a scheme in which the intersection of two affine open sets is affine; every separated scheme is one. Suppose r affine open sets cover X. Then Hⁿ(X, ℱ) = 0 for all n ≥ r and every quasi-coherent sheaf ℱ: every sheaf of modules that on each affine open set Spec A comes from an A-module. Projective n-space over a ring has n + 1 affine charts, so its quasi-coherent sheaves have no cohomology above degree n.

**How the definition helps.** The Čech complex of the cover has no terms in degrees r and above, so the bound holds for Čech cohomology by counting. The work is the comparison theorem: when all finite intersections of the sets of a cover are affine, the Čech cohomology of a quasi-coherent sheaf equals its derived functor cohomology. The bound is sharp: on projective n-space over a field, Hⁿ of the sheaf 𝒪(−n − 1) is not zero (our own). The complex over all tuples of indices has the same cohomology, but it has terms in every degree, so the count needs increasing indices (our own).

**Paper or page:** [Cohomology of Schemes, Lemma 30.4.2](https://stacks.math.columbia.edu/tag/01XI), [Cohomology of Schemes, Lemma 30.2.6](https://stacks.math.columbia.edu/tag/01XD). It says: “Let X be a quasi-compact scheme with affine diagonal (for example if X is separated). Let t = t(X) be the minimal number of affine opens needed to cover X. Then Hⁿ(X, ℱ) = 0 for all n ≥ t and all quasi-coherent sheaves ℱ.”

**Sources:**

- [J.-P. Serre, Faisceaux algébriques cohérents, Ann. of Math. 61 (1955)](https://doi.org/10.2307/1969915)
- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### Serre functors package Serre duality intrinsically on proper Gorenstein schemes

**Remember:** Axiomatizing Hom(K, L) ≅ Hom(L, SK)\* turns Serre duality into a categorical invariant S(K) = ω• ⊗ K.

*Makes the theorem clean to state or prove.* Rank \#2781. MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80, 14F06. arXiv math.AG, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Serre functor on a triangulated category over a field is an equivalence S with natural isomorphisms Hom(K, L) ≅ Hom(L, S K)\*. A scheme is Gorenstein if its local rings have finite injective dimension over themselves. Its dualizing complex ω• is then locally a shifted line bundle.

**Problem.** Let X be a proper Gorenstein scheme over a field k. Then K ↦ ω• ⊗ K is a Serre functor on perfect complexes, so Hom(K, L) ≅ Hom(L, ω• ⊗ K)\* for all perfect complexes K and L.

**How the definition helps.** The Serre functor packs Serre duality, for every pair of complexes and every degree, into one functor. Grothendieck duality for the map from X to a point supplies ω• and the duality isomorphism (our own). The Gorenstein condition makes ω• locally a shifted line bundle, so tensoring with it is an equivalence on perfect complexes (our own). On a smooth projective variety this functor is E ↦ E ⊗ ω\[n\].

**nLab:** [Serre functor](https://ncatlab.org/nlab/show/Serre+functor). It says: “In the derived category of coherent sheaves on a smooth projective variety X, the functor (· ⊗ ω<sub>X</sub>)\[n\] is a Serre functor, in view of Serre-Grothendieck duality, where ω<sub>X</sub> is the canonical sheaf and n is the dimension of X.”

**Paper or page:** [Derived Categories of Varieties, Lemma 57.4.1](https://stacks.math.columbia.edu/tag/0FY8). It says: “Then the functor S : D<sub>perf</sub>(𝒪<sub>X</sub>) ⟶ D<sub>perf</sub>(𝒪<sub>X</sub>), K ⟼ S(K) = ω<sub>X•</sub> ⊗ K is a Serre functor.”

**Sources:**

- [A. I. Bondal and M. M. Kapranov, Representable functors, Serre functors, and mutations, Mathematics of the USSR-Izvestiya 35 (1990) 519–541](https://doi.org/10.1070/IM1990v035n03ABEH000716)

### The fppf topology makes the Kummer sequence exact even when p divides n

**Remember:** Allowing flat finite-presentation covers lets x ↦ xⁿ surject onto 𝔾<sub>m</sub> even in characteristic p \| n, unlike étale covers.

*True by definition.* Rank \#2057. MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14L15. arXiv math.AG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An fppf covering of a scheme T is a family of flat morphisms Tᵢ → T, locally of finite presentation, whose images cover T. A sequence 0 → G′ → G → G″ → 0 of commutative group schemes over S is exact in the fppf topology if G′ is the kernel of G → G″ and each point of G″(T) lifts to G after pullback to the members of some fppf covering of T.

**Problem.** For every n ≥ 1 and every scheme S, the sequence 0 → μₙ → 𝔾ₘ → 𝔾ₘ → 0 is exact in the fppf topology. Here 𝔾ₘ is the multiplicative group, μₙ is the group scheme of n-th roots of unity, and the second map is u ↦ uⁿ. If n is invertible on S, the sequence is also exact in the étale topology. Over 𝔽ₚ it is not: the unit t of 𝔽ₚ\[t, 1/t\] is not a p-th power on any étale covering.

**How the definition helps.** The definition allows the covering that solves the equation. For a unit a of a ring A, the ring A\[x\]/(xⁿ − a) is free of rank n over A. So its spectrum is an fppf covering of Spec A, and on it a = xⁿ. This covering is étale only when n is invertible. Let B ≠ 0 be étale over A = 𝔽ₚ\[t, 1/t\]. Then dt is not zero in the differentials of B, while d(uᵖ) = p·uᵖ⁻¹du = 0, so t is not a p-th power in B (our own). In the same way, a flat surjective homomorphism G → G″ locally of finite presentation is surjective as a map of fppf sheaves: the pullback of G along a point T → G″ is a covering of T on which the point lifts (our own). The quotient of G by a finite flat closed subgroup scheme is a scheme (Wikipedia quote), so such sequences are plentiful.

**Wikipedia:** [Group scheme](https://en.wikipedia.org/wiki/Group_scheme). It says: “However, if H is finite, flat, and closed in G, then the quotient is representable, and admits a canonical left G-action by translation.”

**Paper or page:** [Étale Cohomology, Lemma 59.28.3](https://stacks.math.columbia.edu/tag/040N), [Étale Cohomology, Remark 59.28.4](https://stacks.math.columbia.edu/tag/040O), [Étale Cohomology, Lemma 59.28.1](https://stacks.math.columbia.edu/tag/03PL). It says: “For any n ∈ ℕ the sequence 0 → μ<sub>n,S</sub> → 𝔾<sub>m,S</sub> —(·)ⁿ→ 𝔾<sub>m,S</sub> → 0 is a short exact sequence of sheaves on the site (Sch/S)<sub>fppf</sub> and (Sch/S)<sub>syntomic</sub>. … Lemma 59.28.3 is false for the smooth, étale, or Zariski topology.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 040N (Étale Cohomology, Lemma 59.28.3)](https://stacks.math.columbia.edu/tag/040N)
- [J. S. Milne, Étale Cohomology, Princeton Mathematical Series 33, Princeton University Press, 1980](https://doi.org/10.1515/9781400883981)

### The Cartier isomorphism identifies Frobenius-twisted forms with de Rham cohomology

**Remember:** In characteristic p, mapping dx to \[x<sup>p−1</sup>dx\] identifies Ω<sup>i</sup><sub>X′</sub> with ℋ<sup>i</sup>(F\_\*Ω•<sub>X</sub>), explaining de Rham degeneration.

*True by definition.* Rank \#9731. MSC 14F40 (de Rham cohomology and algebraic geometry), 14G17, 14A20. arXiv math.AG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The Cartier isomorphism is an isomorphism of sheaves on the Frobenius twist of a smooth scheme in characteristic p. Let X be smooth over a ring k in which p = 0. The Frobenius twist X′ is the base change of X along the p-th power map of k, and F : X → X′ is the relative Frobenius. The differential of the de Rham complex Ω<sup>•</sup> kills p-th powers, so F<sub>\*</sub>Ω<sup>•</sup> is 𝒪-linear on X′. The Cartier isomorphism goes from the i-forms on X′ to the cohomology sheaf ℋⁱ(F<sub>\*</sub>Ω<sup>•</sup>). It sends dx to the class of x<sup>p−1</sup>dx. For X = 𝔸¹, the kernel of d on k\[x\] is k\[xᵖ\], and the cokernel is free over k\[xᵖ\] with basis x<sup>p−1</sup>dx.

**Problem.** Let X be smooth over a ring k in which p = 0. Its de Rham stack (X/k)<sup>dR</sup> is a stack (a sheaf of groupoids on k-algebras) whose structure sheaf has the de Rham cohomology of X as its cohomology. A map ν from (X/k)<sup>dR</sup> to X′ makes it a torsor under BG. Here BG is the classifying stack of G, the divided power envelope of the zero section in the tangent bundle. Then Rν<sub>\*</sub>𝒪 is F<sub>\*</sub>Ω<sup>•</sup>, and Rⁱν<sub>\*</sub>𝒪 is the sheaf of i-forms on X′.

**How the definition helps.** The cohomology sheaves become the cohomology of a classifying stack. For the trivial torsor, a Koszul computation gives the i-forms on X′ in degree i. The notes prove that the sheaves Rⁱν<sub>\*</sub>𝒪 of a BG-torsor do not depend on the torsor. The torsor comes from the ring stack 𝔾ₐ<sup>dR</sup>, the cone of 𝔾ₐ<sup>♯</sup> → 𝔾ₐ: here 𝔾ₐ<sup>♯</sup> is the divided power envelope of 0, and (X/k)<sup>dR</sup> sends R to the maps from Spec 𝔾ₐ<sup>dR</sup>(R) to X. In characteristic p, 𝔾ₐ<sup>dR</sup> is a square-zero extension of 𝔾ₐ, with scalars acting through Frobenius. The notes omit the details of Rν<sub>\*</sub>𝒪 ≅ F<sub>\*</sub>Ω<sup>•</sup>. They do not check that their isomorphism is the classical Cartier map (our own remark).

**Wikipedia:** [Cartier isomorphism](https://en.wikipedia.org/wiki/Cartier_isomorphism). It says: “The Cartier isomorphism is then the assertion that the map C<sup>−1</sup> is an isomorphism if f is a smooth morphism.”

**Paper or page:** [B. Bhatt, Prismatic F-gauges (lecture notes, Fall 2022)](https://www.math.ias.edu/~bhatt/teaching/mat549f22/lectures.pdf), [B. Bhatt, Prismatic F-gauges (lecture notes, Fall 2022)](https://www.math.ias.edu/~bhatt/teaching/mat549f22/lectures.pdf). It says: “The k-stack (X/k)<sup>dR</sup> is naturally identified with a BV(T<sub>X⁽¹⁾/k</sub>)<sup>♯</sup>-torsor over the Frobenius twist X⁽¹⁾ of X relative to k.”

**Sources:**

- [B. Bhatt, Prismatic F-gauges, lecture notes for a course at Princeton University, Fall 2022](https://www.math.ias.edu/~bhatt/teaching/mat549f22/lectures.pdf)
- [N. M. Katz, Nilpotent connections and the monodromy theorem: applications of a result of Turrittin, Publ. Math. IHÉS 39 (1970) 175–232](https://doi.org/10.1007/BF02684688)

### 𝔸¹-invariance makes every vector bundle projection a cohomology equivalence

**Remember:** Contracting fibers by scalar multiplication makes 𝔸¹-invariant presheaves send every vector bundle E → X to an isomorphism.

*True by definition.* Rank \#11357. MSC 14F42 (Motivic cohomology; motivic homotopy theory), 14J60. arXiv math.AG, math.KT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A vector bundle of rank r on a scheme X is a map p: E → X with an open cover of X by sets U such that the part of E over U is isomorphic to U × 𝔸<sup>r</sup> over U, and on each overlap the change of trivialization is an invertible r × r matrix of functions. The changes are linear, so two structures are defined on all of E: the zero section s: X → E, and scalar multiplication 𝔸¹ × E → E.

**Problem.** Let k be a field, and let F be a presheaf on smooth k-schemes that is 𝔸¹-invariant: the projection induces a bijection F(Y) → F(Y × 𝔸¹) for every smooth Y. Then for every vector bundle p: E → X over a smooth X, the pullback along p is a bijection F(X) → F(E), with inverse the pullback along s. For example, Bloch proved that his higher Chow groups are 𝔸¹-invariant on quasi-projective schemes, so those of E and X agree. Also p is an 𝔸¹-weak equivalence in motivic homotopy theory.

**How the definition helps.** For a map g, write g\* for the pullback on F. The map h(v, t) = t·v from E × 𝔸¹ to E is defined on all of E because the changes of trivialization are linear (our own). At t = 1 it is the identity of E, and at t = 0 it is s∘p. The inclusions i₀ and i₁ of E into E × 𝔸¹ at t = 0 and t = 1 are sections of the projection, which induces a bijection on F, so i₀\* = i₁\* (our own). Then (s∘p)\* = i₀\*h\* = i₁\*h\* = id, and p∘s = id gives s\*p\* = id (our own). The bundle need not be trivial: only the global scaling map is used. The work is the 𝔸¹-invariance of F itself, a real theorem for higher Chow groups, for the K-theory of regular schemes and for motivic cohomology.

**Wikipedia:** [Bloch's higher Chow group](https://en.wikipedia.org/wiki/Bloch%27s_higher_Chow_group). It says: “If E → X is an algebraic vector bundle, then there is the homotopy equivalence CH\*(X,n) ≅ CH\*(E,n)”

**Sources:**

- [F. Morel and V. Voevodsky, 𝔸¹-homotopy theory of schemes, Publ. Math. IHÉS 90 (1999), 45–143](https://doi.org/10.1007/BF02698831)
- [S. Bloch, Algebraic cycles and higher K-theory, Adv. Math. 61 (1986), 267–304](https://doi.org/10.1016/0001-8708(86)90081-2)

### Full strong exceptional collections turn Dᵇ(X) into a derived module category

**Remember:** One-way generating objects with no higher Exts form a tilting sum T identifying Dᵇ(X) with Dᵇ(End(T)-mod).

*Makes the theorem clean to state or prove.* Rank \#9371. MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80, 16E35. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A full strong exceptional collection is an ordered list of objects E₁,…,Eₘ that generates a k-linear triangulated category. It must have End(Eᵢ) = k and no maps from a later Eⱼ to an earlier Eᵢ. It must also have Hom(Eᵢ, Eⱼ\[t\]) = 0 for all i, j and all t ≠ 0, which is the meaning of strong.

**Problem.** Let a smooth projective X over k have a full strong exceptional collection in Dᵇ(X), the bounded derived category of coherent sheaves, with sum T. Then RHom(T,−) identifies Dᵇ(X) with the bounded derived category of finitely generated right End(T)-modules.

**How the definition helps.** The conditions say that the sum T of the Eᵢ generates and has Hom(T, T\[t\]) = 0 for t ≠ 0 (our own). So End(T) is an ordinary algebra and Bondal’s tilting theorem applies (our own). It sends T to the free module End(T) and gives the equivalence. For Beilinson’s collection on ℙⁿ, End(T) is a quiver path algebra with relations.

**nLab:** [exceptional collection](https://ncatlab.org/nlab/show/exceptional+collection). It says: “It is a full exceptional collection if in addition it generates the category.”

**Wikipedia:** [Derived noncommutative algebraic geometry](https://en.wikipedia.org/wiki/Derived_noncommutative_algebraic_geometry). It says: “is a strong exceptional collection if in addition, for any ℓ ≠ 0 and any i, j, we have Hom(Eᵢ, Eⱼ\[+ℓ\]) = 0”

**Sources:**

- [A. I. Bondal, Representation of associative algebras and coherent sheaves, Mathematics of the USSR-Izvestiya 34 (1990) 23–42](https://doi.org/10.1070/im1990v034n01abeh000583)
- [A. A. Beilinson, Coherent sheaves on Pⁿ and problems of linear algebra, Functional Analysis and Its Applications 12 (1978) 214–216](https://doi.org/10.1007/bf01681436)

### The product rule makes coherent D-modules vector bundles with flat connection

**Remember:** Encoding PDEs as modules over differential operators forces 𝒪<sub>X</sub>-coherent D-modules to be flat vector bundles.

*Rules out counterexamples.* Rank \#4522. MSC 14F10 (Differentials and other special sheaves; D-modules; Bernstein-Sato ideals and polynomials), 16S32. arXiv math.AG, math.RA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A D-module on a smooth variety X is a module over the sheaf 𝒟<sub>X</sub> of algebraic differential operators, where derivations act by the Leibniz rule D(fm) = (Df)m + f(Dm).

**Problem.** Every D<sub>X</sub>-module that is coherent over 𝒪<sub>X</sub> is automatically locally free, identifying 𝒪<sub>X</sub>-coherent D-modules with vector bundles carrying an integrable connection.

**How the definition helps.** A finitely generated module over the polynomials can have torsion, such as a space supported at one point a, and the product rule excludes this (our own). If (x − a)m = 0 and m ≠ 0, then (x − a)<sup>j</sup> D<sup>j</sup> m = (−1)<sup>j</sup> j! m ≠ 0, so no fixed power of x − a kills every D<sup>j</sup> m (our own). So a D-module with torsion is never finitely generated over the functions, and a finitely generated module without torsion over the polynomials is free (our own). The delta module at a point, spanned by the D<sup>j</sup> m, is the example that the hypothesis excludes (our own).

**Wikipedia:** [D-module](https://en.wikipedia.org/wiki/D-module). It says: “A D<sub>X</sub>-module that is coherent as an O<sub>X</sub>-module can be shown to be necessarily locally free (of finite rank).”

**Sources:** none listed.

### Isocrystal slopes classify p-divisible groups up to isogeny by Newton polygons

**Remember:** Decomposing Frobenius semilinear modules into pure slope-s/r blocks classifies p-divisible groups by one convex polygon.

*True by definition. Confidence: medium.* Rank \#11717. MSC 14F30 (p-adic cohomology, crystalline cohomology), 14L05, 14K10. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let k be an algebraically closed field of characteristic p, let K be the fraction field of its ring of Witt vectors, and let σ be the Frobenius map of K. An isocrystal is a K-vector space N of finite dimension with a bijective additive map F such that F(av) = σ(a)F(v). For coprime integers s and r with r &gt; 0, the isocrystal of slope s/r has a basis v, Fv, …, F<sup>r−1</sup>v with Fʳv = pˢv. The Dieudonné–Manin classification says that every isocrystal is a direct sum of such isocrystals, and that the summands are unique. The Newton polygon of N is the list of its slopes, where each summand of slope s/r adds the slope s/r to the list r times. An abelian variety A of dimension g has an isocrystal of dimension 2g: the Dieudonné module of A, a lattice over the Witt vectors with a Frobenius-linear map, with p inverted.

**Problem.** An abelian surface over k has one of exactly three Newton polygons: the slopes are (0, 0, 1, 1), or (0, 1/2, 1/2, 1), or (1/2, 1/2, 1/2, 1/2). An elliptic curve has slopes (0, 1) or (1/2, 1/2). Each of these lists occurs.

**How the definition helps.** The classification turns the theorem into a count of lists of fractions. Three facts limit the list of an abelian variety (our own account of standard facts). The slopes lie between 0 and 1, because F and pF⁻¹ both preserve a lattice in N. The list is symmetric: the slopes λ and 1 − λ occur equally often, because A is isogenous to its dual. A slope with denominator r occurs a multiple of r times. For a list of length 4, a slope 1/3 would need 2/3 as well and so 6 places, a slope 1/4 would need 8, and a denominator of 5 or more needs at least 5 places. So the slopes are 0, 1/2 and 1, and symmetry leaves the three lists. Products of ordinary and supersingular elliptic curves give all three (our own). The work is the classification theorem, which says that the category of isocrystals is semisimple and names its simple objects.

**Wikipedia:** [F-crystal](https://en.wikipedia.org/wiki/F-crystal). It says: “The category of such F-isocrystals is abelian and semisimple, so every F-isocrystal is a direct sum of simple F-isocrystals.”

**Sources:**

- [Yu. I. Manin, The theory of commutative formal groups over fields of finite characteristic, Russian Math. Surveys 18 (1963)](https://doi.org/10.1070/RM1963v018n06ABEH001142)
- [M. Demazure, Lectures on p-divisible groups, Lecture Notes in Mathematics 302, Springer, 1972](https://doi.org/10.1007/BFb0060741)

### Deligne cohomology's cone couples integral Hodge classes with intermediate Jacobians

**Remember:** Taking the shifted cone of (2πi)<sup>pℤ</sup> → Ω•/F<sup>p</sup> fits intermediate Jacobians and Hodge (p, p)-classes into one exact sequence.

*True by definition.* Rank \#13135. MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)). arXiv math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let Z(p) = (2πi)ᵖℤ, and let Ω•/Fᵖ be the complex of holomorphic forms of degree below p. Weight p Deligne cohomology is the cohomology of the cone of Z(p) → Ω•/Fᵖ, shifted by −1.

**Problem.** On a smooth projective complex variety, degree 2p Deligne cohomology of weight p maps onto the integral classes whose complex images have type (p,p). Its kernel is the intermediate Jacobian: degree 2p−1 complex cohomology modulo Fᵖ and the image of cohomology with Z(p) coefficients.

**How the definition helps.** In the cone’s long exact sequence, the Jacobian quotient comes just before degree 2p Deligne cohomology and integral classes come after it (our own). The holomorphic de Rham theorem and Hodge degeneration identify the cohomology of Ω•/Fᵖ with complex cohomology modulo Fᵖ (our own). Hodge decomposition shows that an integral class dies there exactly when its image has type (p,p), torsion included (our own).

**nLab:** [intermediate Jacobian](https://ncatlab.org/nlab/show/intermediate+Jacobian). It says: “is characterised as being the fiber of a canonical map from (complex analytic) Deligne cohomology”

**Sources:**

- [Hélène Esnault and Eckart Viehweg, Deligne–Beilinson cohomology, §§2 and 7](https://archive.mpim-bonn.mpg.de/2980/1/preprint_1987_2.pdf)

### Divided powers make the Poincaré lemma hold in characteristic p

**Remember:** Adjoining formal xⁿ/n! to ideals lets polynomials integrate in characteristic p, enabling crystalline cohomology.

*Rules out counterexamples.* Rank \#4160. MSC 14F30 (p-adic cohomology, crystalline cohomology), 13N05. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The divided power algebra k⟨x⟩ is free over k on symbols x⁽ⁿ⁾, standing for xⁿ/n!, with x⁽ⁿ⁾x⁽ᵐ⁾ = binom(n+m, n) x⁽ⁿ⁺ᵐ⁾. Its differential sends x⁽ⁿ⁾ to x⁽ⁿ⁻¹⁾dx for n ≥ 1 and kills x⁽⁰⁾ = 1, so every x⁽ⁿ⁾dx has the primitive x⁽ⁿ⁺¹⁾.

**Problem.** For every ring k, the divided power de Rham complex of k⟨x⟩ has cohomology k in degree 0 and nothing in degree 1. Over the ordinary polynomial ring 𝔽ₚ\[x\], this fails: xᵖ is a nonconstant closed function and xᵖ⁻¹dx is a closed form with no primitive.

**How the definition helps.** Integration term by term needs no division, so every one-form is exact, and a function is closed only when it is constant. In 𝔽ₚ\[x\], d(xᵖ) = pxᵖ⁻¹dx = 0, and a primitive of xᵖ⁻¹dx would need xᵖ/p (our own example).

**Wikipedia:** [Crystalline cohomology](https://en.wikipedia.org/wiki/Crystalline_cohomology). It says: “in order to prove exactness of the de Rham complex, one needs some sort of Poincaré lemma, whose proof in turn uses integration, and integration requires various divided powers, which exist in characteristic 0 but not always in characteristic p.”

**Sources:**

- [P. Berthelot and A. Ogus, Notes on Crystalline Cohomology, Princeton University Press (1978)](https://doi.org/10.1515/9781400867318)

### Fourier–Mukai kernels compose by convolution so transforms stay closed

**Remember:** Representing derived functors by objects on X × Y turns composition of functors into kernel convolution.

*True by definition.* Rank \#6860. MSC 14F08 (Derived categories of sheaves, dg categories, and related constructions in algebraic geometry), 18G80. arXiv math.AG, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Fourier–Mukai transform with kernel K on X ×<sub>S</sub> Y pulls a complex back from X, tensors it with K, and pushes it forward to Y: M ↦ Rp₂\*(Lp₁\*M ⊗ᴸ K).

**Problem.** Let X,Y,Z be quasi-compact separated schemes over S, with Y flat and X and Z Tor-independent over S. For quasi-coherent derived kernels K on X ×<sub>S</sub> Y and K′ on Y ×<sub>S</sub> Z, the composite of their transforms is the transform of a kernel on X ×<sub>S</sub> Z.

**How the definition helps.** Base change and the projection formula merge two pull–tensor–push steps into one on X ×<sub>S</sub> Y ×<sub>S</sub> Z, where pᵢⱼ projects to factors i and j (our own). The composite kernel is Rp₁₃\*(Lp₁₂\*K ⊗ᴸ Lp₂₃\*K′) (our own). The flatness and Tor-independence hypotheses make the base change step valid.

**Wikipedia:** [Fourier–Mukai transform](https://en.wikipedia.org/wiki/Fourier%E2%80%93Mukai_transform). It says: “Given two kernels K₁ ∈ Dᵇ(X×Y) and K₂ ∈ Dᵇ(Y×Z), the composed functor ΦK₂ ∘ ΦK₁ is also a Fourier-Mukai transform.”

**Paper or page:** [Derived Categories of Varieties, Lemma 57.8.3](https://stacks.math.columbia.edu/tag/0FYS). It says: “If X and Z are tor independent over S and Y → S is flat, then Φ<sub>K</sub>′ ∘ Φ<sub>K</sub> = Φ<sub>K</sub>″”

**Sources:**

- [S. Mukai, Duality between D(X) and D(X̂) with its application to Picard sheaves, Nagoya Mathematical Journal 81 (1981) 153–175](https://doi.org/10.1017/S002776300001922X)
- [D. Huybrechts, Fourier–Mukai Transforms in Algebraic Geometry, Oxford University Press (2006)](https://doi.org/10.1093/acprof:oso/9780199296866.001.0001)

### Azumaya algebras generalize central simple algebras into the Brauer group

**Remember:** Étale-locally matrix algebras modulo Morita equivalence define the Brauer group Br(X) inside H²\_ét(X, 𝔾ₘ).

*True by definition.* Rank \#5879. MSC 14F22 (Brauer groups of schemes), 16H05. arXiv math.AG, math.RA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An Azumaya algebra on a scheme X is a locally free 𝒪<sub>X</sub>-algebra 𝒜 that becomes isomorphic to a matrix algebra M<sub>n</sub>(𝒪<sub>U</sub>) on an étale cover U → X. The Brauer group Br(X) is Azumaya algebras modulo Morita equivalence.

**Problem.** Br(X) injects into the torsion cohomological Brauer group H²\_ét(X, 𝔾ₘ), generalizing the Brauer group of fields and providing the Brauer–Manin obstruction to rational points.

**How the definition helps.** Defining Azumaya algebras as étale forms of M<sub>n</sub> makes them PGL<sub>n</sub>-torsors, immediately producing a coboundary class in H²\_ét(X, 𝔾ₘ) from the exact sequence 1 → 𝔾ₘ → GL<sub>n</sub> → PGL<sub>n</sub> → 1 (our own). Comparing Br(X) with all torsion in H²\_ét is a deep theorem of Gabber and de Jong (our own).

**Wikipedia:** [Azumaya algebra](https://en.wikipedia.org/wiki/Azumaya_algebra), [Brauer group](https://en.wikipedia.org/wiki/Brauer_group). It says: “More generally, the Brauer group of a scheme is defined in terms of Azumaya algebras, or equivalently using projective bundles.”

**Sources:**

- A. Grothendieck, Le groupe de Brauer I–III, in Dix Exposés sur la Cohomologie des Schémas, North-Holland (1968)

### Log resolutions compute multiplier ideals directly from discrepancy divisors

**Remember:** Local L²-integrability defines multiplier ideals that compute via log resolutions and drive Nadel vanishing.

*True by definition.* Rank \#8302. MSC 14F18 (Multiplier ideals). arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The multiplier ideal of an ideal generated locally by g₁,…,gₘ at c &gt; 0 consists of the holomorphic f with \|f\|²/(∑ⱼ\|gⱼ\|²)ᶜ integrable near each point. A resolution of the ideal is a proper birational map π from a smooth variety. After π, the ideal and the Jacobian of π are locally generated by monomials in coordinates zⱼ.

**Problem.** On a smooth complex variety, let π be a resolution of the ideal, with the ideal of order mⱼ and the Jacobian of order kⱼ along zⱼ = 0. Then f lies in the multiplier ideal exactly when ordⱼ(f∘π) + kⱼ ≥ ⌊cmⱼ⌋ for every j.

**How the definition helps.** Changing variables along the resolution multiplies the integrand by the squared Jacobian, so the test becomes one-variable tests along the coordinate divisors (our own). Each converges exactly when ordⱼ(f∘π) + kⱼ − cmⱼ &gt; −1, which for integers is the stated bound. The deep step is the existence of the resolution, which is Hironaka’s theorem (our own).

**Wikipedia:** [Multiplier ideal](https://en.wikipedia.org/wiki/Multiplier_ideal). It says: “where the fᵢ are a finite set of local generators of the ideal.”

**Sources:** none listed.

### Genus g ≥ 2 forces curves over number fields to have finitely many rational points

**Remember:** Genus g ≥ 2 cleanly separates curves with finitely many K-rational points (Faltings) from ℙ¹ and elliptic curves.

*Makes the theorem clean to state or prove.* Rank \#1150. MSC 14G05 (Rational points), 11G30. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The genus g = dim H⁰(C, Ω¹<sub>C</sub>) of a smooth projective geometrically connected curve C over a number field K is a single topological-algebraic integer; curves with g ≥ 2 have ample canonical bundle and negative Euler characteristic 2 − 2g &lt; 0.

**Problem.** Faltings's theorem (the Mordell conjecture, 1983) proves that every smooth projective curve of genus g ≥ 2 over a number field K has only finitely many K-rational points, immediately showing Fermat curves xⁿ + yⁿ = 1 (n ≥ 4) have only finitely many rational solutions.

**How the definition helps.** The single geometric invariant g ≥ 2 predicts arithmetic finiteness across every number field cleanly, with zero dependence on the defining equations (our own). The monumental hard work was Faltings's proof of the Tate and Shafarevich conjectures for abelian varieties using modular heights and Parshin's trick (and later Vojta's Diophantine approximation proof) (our own).

**Wikipedia:** [Faltings' theorem](https://en.wikipedia.org/wiki/Faltings%27_theorem). It says: “Faltings' theorem is a result in arithmetic geometry, according to which a non-singular algebraic curve of genus greater than 1 over the field ℚ of rational numbers has only finitely many rational points. This was conjectured in 1922 by Louis Mordell, and known as the Mordell conjecture until its 1983 proof by Gerd Faltings.”

**Sources:**

- Faltings, Endlichkeitssätze für abelsche Varietäten über Zahlkörpern (1983)

### Weil conjectures tie finite-field point counts to Frobenius eigenvalue purity

**Remember:** Exponentiating point counts into Z(X, T) turns point counting into rationality, duality, and \|α\| = q<sup>i/2</sup> purity.

*Makes the theorem clean to state or prove.* Rank \#288. MSC 14G10 (Zeta functions and related questions in algebraic geometry (e.g., Birch-Swinnerton-Dyer conjecture)), 14F20, 11G25. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a smooth projective variety X of dimension d over 𝔽<sub>q</sub> with N<sub>n</sub> = \#X(𝔽<sub>qⁿ</sub>), the local zeta function is Z(X, T) = exp(∑<sub>n ≥ 1</sub> N<sub>n</sub> Tⁿ/n), whose logarithmic derivative generates all extension point counts.

**Problem.** The Weil conjectures (proved by Dwork, Grothendieck, and Deligne) state that Z(X, T) = P<sub>1</sub>(T)⋯P<sub>2d−1</sub>(T)/(P<sub>0</sub>(T)⋯P<sub>2d</sub>(T)) is a rational function satisfying a Poincaré-duality functional equation, with each reciprocal root α of P<sub>i</sub>(T) having archimedean absolute value \|α\| = q<sup>i/2</sup>.

**How the definition helps.** Exponentiating the point-count generating series converts multiplicative Euler products and Lefschetz trace formulas into a rational function whose poles and zeros are precisely the Frobenius eigenvalues on ℓ-adic cohomology (our own). The immense hard work was constructing étale cohomology (Grothendieck–Artin) and proving the Riemann hypothesis \|α\| = q<sup>i/2</sup> via Lefschetz pencils and Rankin–Selberg methods (Deligne) (our own).

**Wikipedia:** [Weil conjectures](https://en.wikipedia.org/wiki/Weil_conjectures). It says: “The generating function has coefficients derived from the numbers N<sub>k</sub> of points over the extension field with q<sup>k</sup> elements. Weil conjectured that such zeta functions for smooth varieties are rational functions, satisfy a certain functional equation, and have their zeros in restricted places.”

**Sources:**

- Deligne, La conjecture de Weil I (1974)

### Hasse's bound pins finite-field elliptic curve point counts within 2√q of q + 1

**Remember:** Writing \#E(𝔽<sub>q</sub>) = deg(1 − φ<sub>q</sub>) makes positivity of degree on End(E) force \|\#E(𝔽<sub>q</sub>) − (q + 1)\| ≤ 2√q by discriminant.

*Makes the theorem clean to state or prove.* Rank \#2871. MSC 14G15 (Finite ground fields in algebraic geometry), 11G20, 14H52. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For an elliptic curve E over 𝔽<sub>q</sub>, the q-power Frobenius endomorphism φ<sub>q</sub> ∈ End(E) has degree q and fixes exactly the rational points E(𝔽<sub>q</sub>) = ker(1 − φ<sub>q</sub>), making \#E(𝔽<sub>q</sub>) = deg(1 − φ<sub>q</sub>) because 1 − φ<sub>q</sub> is separable.

**Problem.** Hasse's theorem proves \|\#E(𝔽<sub>q</sub>) − (q + 1)\| ≤ 2√q (and Weil's generalization for genus-g curves gives \|\#C(𝔽<sub>q</sub>) − (q + 1)\| ≤ 2g√q), proving the Riemann hypothesis for function fields of curves over finite fields.

**How the definition helps.** Because the degree map on End(E) is a positive-definite quadratic form, writing deg(m − nφ<sub>q</sub>) = m² − mn·t + n²q ≥ 0 for all integers m, n forces the discriminant t² − 4q ≤ 0 immediately, giving \|t\| ≤ 2√q in two lines (our own). The hard work is proving positivity of the degree form (and the Hodge index theorem on C × C for Weil's genus-g proof) (our own).

**Wikipedia:** [Hasse's theorem on elliptic curves](https://en.wikipedia.org/wiki/Hasse%27s_theorem_on_elliptic_curves). It says: “Formally, the theorem states that if N is the number of points on the elliptic curve E over a finite field with q elements, then \|N − (q+1)\| ≤ 2√q. Hasse's theorem is equivalent to the determination of the absolute value of the roots of the local zeta-function of E.”

**Sources:**

- Silverman, The Arithmetic of Elliptic Curves (2009)

### Siegel's theorem makes integral points finite on affine curves of g ≥ 1 or r ≥ 3

**Remember:** Negative Euler characteristic 2 − 2g − r &lt; 0 of an affine curve forces finitely many 𝒪<sub>S</sub>-integral points over number fields.

*Makes the theorem clean to state or prove.* Rank \#4119. MSC 14G25 (Global ground fields in algebraic geometry), 11D45, 11G30. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** For an affine algebraic curve U = C − D (smooth projective curve C minus a nonempty set D of r points at infinity) defined over a number field K, an integral point is a point of U(K) whose affine coordinates lie in the ring of integers 𝒪<sub>K</sub> (or S-integers 𝒪<sub>S</sub>).

**Problem.** Siegel's theorem (1929) states that an affine curve over a number field has only finitely many S-integral points whenever its genus g ≥ 1, or when g = 0 and it has at least r ≥ 3 points at infinity—covering all elliptic integral equations y² = x³ + ax + b and S-unit equations x + y = 1.

**How the definition helps.** Identifying the exact geometric threshold 2g − 2 + r &gt; 0 unifies Thue equations, S-unit equations, and integral points on elliptic curves under one genus-and-punctures criterion (our own). The hard work is combining the Mordell–Weil theorem (or Chevalley–Weil covers) with Roth/Thue–Siegel–Dyson Diophantine approximation to show integral points cannot pile up near infinity (our own).

**Wikipedia:** [Siegel's theorem on integral points](https://en.wikipedia.org/wiki/Siegel%27s_theorem_on_integral_points). It says: “In mathematics, Siegel's theorem on integral points states that a smooth algebraic curve of genus greater than zero, defined over a number field, has only finitely many integral points. More generally, the same conclusion holds for an affine curve of genus zero with at least three points at infinity.”

**Sources:**

- Hindry &amp; Silverman, Diophantine Geometry: An Introduction (2000)

### Brauer–Manin reciprocity obstructs rational points even when local points exist

**Remember:** Requiring local Brauer invariants to sum to zero cuts out a subset of adelic points containing all global rational points.

*Makes the theorem clean to state or prove.* Rank \#3401. MSC 14G12 (Hasse principle, weak and strong approximation, Brauer-Manin obstruction), 14G05. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Brauer–Manin set of a variety over a number field contains the families of local points, one in each completion and integral at almost all primes, that pass every Brauer test. A family passes the test of a Brauer class when the invariants in ℚ/ℤ of its local evaluations sum to zero.

**Problem.** Every rational point gives a family in the Brauer–Manin set. An empty Brauer–Manin set therefore rules out a rational point even when points exist in every completion.

**How the definition helps.** A rational point evaluates each Brauer class to a global class, so global reciprocity makes the local invariants sum to zero (our own). So the family given by a rational point passes every test.

**Paper or page:** [Pullback Method with Applications to Severi-Brauer Fibrations](https://arxiv.org/abs/2410.15125v3). It says: “Moreover, the obstruction is captured by a single Brauer class of order p.”

**Sources:**

- [Pullback Method with Applications to Severi-Brauer Fibrations](https://arxiv.org/abs/2410.15125v3)

### Exponentiating point counts turns the local zeta function into an Euler product

**Remember:** Defining Z(X, t) = exp(∑ N<sub>m</sub> tᵐ/m) packages point counts over 𝔽<sub>qᵐ</sub> into the Euler product ∏ (1 − t<sup>deg x</sup>)⁻¹.

*True by definition.* Rank \#1841. MSC 14G10 (Zeta functions and related questions in algebraic geometry (e.g., Birch-Swinnerton-Dyer conjecture)), 11G25, 11M38. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a variety X over 𝔽<sub>q</sub> with N<sub>m</sub> = \#X(𝔽<sub>qᵐ</sub>), the local zeta function is Z(X, t) = exp(∑<sub>m≥1</sub> N<sub>m</sub> tᵐ / m).

**Problem.** Z(X, t) factors as the Euler product ∏<sub>x</sub> (1 − t<sup>deg x</sup>)⁻¹ over all closed points x of X, where deg x is the degree of the residue field over 𝔽<sub>q</sub>.

**How the definition helps.** A closed point of degree d gives d points to Nₘ when d divides m, and none otherwise. So its share of ∑ Nₘtᵐ/m is ∑ d·t<sup>dk</sup>/(dk) = −log(1 − tᵈ), and the exponential makes this 1/(1 − tᵈ). Shares add, so factors multiply; the 1/m and the exponential are chosen for this (our own account). On the affine line the closed points are the irreducible polynomials with leading coefficient 1, and the product is unique factorisation: 1/(1 − qt) counts the qⁿ such polynomials of degree n (our own). The product costs nothing; the work is Dwork's theorem that Z is rational.

**Wikipedia:** [Local zeta function](https://en.wikipedia.org/wiki/Local_zeta_function). It says: “An infinite product formula for Z(X, t) is Z(X, t) = ∏ (1 − t<sup>deg(x)</sup>)⁻¹. Here, the product ranges over all closed points x of X, and deg(x) is the degree of x.”

**Sources:**

- [A. Weil, Numbers of solutions of equations in finite fields, Bulletin of the American Mathematical Society 55 (1949) 497–508](https://doi.org/10.1090/S0002-9904-1949-09219-4)

### Weil height bounds leave only finitely many rational points of bounded complexity

**Remember:** Measuring projective coordinates across all places defines a height with only finitely many points below any bound.

*Makes the theorem clean to state or prove.* Rank \#7123. MSC 14G05 (Rational points), 11G50. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Weil height of a projective point P = \[x₀ : ⋯ : xₙ\] ∈ ℙⁿ(ℚ) with coprime integers xᵢ is H(P) = max<sub>i</sub> \|xᵢ\| (and over a number field, the product over all places v of max<sub>i</sub> \|xᵢ\|<sub>v</sub>, scaled logarithmically).

**Problem.** Northcott's theorem: for any bound B and degree d, ℙⁿ(ℚ̄) has only finitely many points of height at most B and field degree at most d, powering Mordell–Weil descent and Diophantine finiteness.

**How the definition helps.** By the product formula, rescaling homogeneous coordinates leaves the height unchanged, while bounding all archimedean and finite valuations traps coordinates in a finite box (our own). Pairing heights with ample line bundles turns geometry into Diophantine complexity bounds (our own).

**Wikipedia:** [Height function](https://en.wikipedia.org/wiki/Height_function). It says: “For instance, the set of rational numbers of naive height (the maximum of the numerator and denominator when expressed in lowest terms) below any given constant is finite despite the set of rational numbers being infinite.”

**Sources:**

- M. Hindry and J. H. Silverman, Diophantine Geometry: An Introduction, Springer (2000)

### Absolute Frobenius fixes every point and commutes with every morphism in char p

**Remember:** Raising sections to the p-th power is a universal homeomorphism commuting with every characteristic-p morphism.

*True by definition.* Rank \#3631. MSC 14G17 (Positive characteristic ground fields in algebraic geometry), 13A35, 14A15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let p be a prime number. A scheme X has characteristic p if p = 0 in its sheaf of functions 𝒪<sub>X</sub>. The absolute Frobenius F<sub>X</sub>: X → X is the identity on the underlying space and sends each function g to gᵖ. Now let X be a scheme over S, both of characteristic p. Let X<sup>(p)</sup> be the fibre product of X → S with F<sub>S</sub>: S → S. Over a field, X<sup>(p)</sup> is cut out by the equations of X with each coefficient raised to the power p. The relative Frobenius F<sub>X/S</sub>: X → X<sup>(p)</sup> is the one morphism over S whose composite with the projection X<sup>(p)</sup> → X is F<sub>X</sub>.

**Problem.** For every morphism f: X → Y of schemes of characteristic p, f ∘ F<sub>X</sub> = F<sub>Y</sub> ∘ f. The absolute Frobenius F<sub>X</sub> is a universal homeomorphism: it is a homeomorphism and stays one after every base change. For a nonempty scheme X over a field k, F<sub>X</sub> is a morphism over k only when k has p elements. The relative Frobenius is always a morphism over the base.

**How the definition helps.** The first fact comes straight from the definition: a ring homomorphism φ has φ(aᵖ) = φ(a)ᵖ, and this is the commuting square. A prime ideal contains aᵖ exactly when it contains a, so a ↦ aᵖ gives the identity map on Spec A. The map a ↦ aᵖ is additive only because p = 0, by the binomial theorem (our own remark). The universal homeomorphism needs more: F<sub>X</sub> is integral and bijective and gives purely inseparable extensions of residue fields. F<sub>X</sub> respects k only when aᵖ = a for all a in k, so only for the field with p elements (our own check). The commuting square for X → S and the universal property of the fibre product give F<sub>X/S</sub>.

**Paper or page:** [Varieties, Lemma 33.36.3](https://stacks.math.columbia.edu/tag/0CC8), [Varieties, Lemma 33.36.2](https://stacks.math.columbia.edu/tag/0CC7), [Varieties, Definition 33.36.4](https://stacks.math.columbia.edu/tag/0CC9). It says: “Then the absolute frobenius F<sub>X</sub> : X → X is a universal homeomorphism, is integral, and induces purely inseparable residue field extensions.”

**Sources:** none listed.

### First Galois cohomology of Aut(X) classifies all twisted forms of a variety

**Remember:** Cocycle twists in H¹(Gal(L/K), Aut(X<sub>L</sub>)) classify K-varieties becoming X over L, turning conics into twists of ℙ¹.

*True by definition. Confidence: medium.* Rank \#7295. MSC 14G05 (Rational points), 12G05, 11E72. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let X be a variety over a field K, and let L be a finite Galois extension of K with group G. An L/K-form (or twist) of X is a variety Y over K such that Y<sub>L</sub> and X<sub>L</sub> are isomorphic over L. The group G acts on the group Aut(X<sub>L</sub>) of automorphisms of X<sub>L</sub> over L, through its action on coefficients. A 1-cocycle is a map σ ↦ a<sub>σ</sub> from G to Aut(X<sub>L</sub>) with a<sub>στ</sub> = a<sub>σ</sub>·σ(a<sub>τ</sub>). Two cocycles a and b are equivalent if b<sub>σ</sub> = c⁻¹·a<sub>σ</sub>·σ(c) for one c in Aut(X<sub>L</sub>). The set of classes is H¹(G, Aut(X<sub>L</sub>)).

**Problem.** Let X be quasi-projective: an open subscheme of a projective variety. Then the L/K-forms of X, up to isomorphism over K, are in bijection with H¹(G, Aut(X<sub>L</sub>)). For the projective line, Aut(X<sub>L</sub>) is PGL₂(L), the invertible 2 × 2 matrices up to scalars, and the forms of the projective line are the smooth conics in the plane. Over ℝ there are two: the projective line and the conic x² + y² + z² = 0, which has no real point.

**How the definition helps.** A form comes with an isomorphism f : X<sub>L</sub> → Y<sub>L</sub>, and a<sub>σ</sub> = f⁻¹·σ(f) measures how far f is from being defined over K. A short check shows that a is a cocycle and that its class depends only on Y. So the map from forms to H¹ is defined and one-to-one by the definitions alone (our own account, after Serre). The work is to show that every cocycle comes from a form. A cocycle gives a new action of G on X<sub>L</sub>, and Y is the quotient of X<sub>L</sub> by this action. This quotient exists when every orbit lies in an affine open set, which holds for quasi-projective varieties; this step is Galois descent. The conics need one more step (our own): a form of the projective line is a curve of genus 0, and the dual of its canonical bundle has degree 2 and embeds it in the plane as a conic.

**Wikipedia:** [Severi–Brauer variety](https://en.wikipedia.org/wiki/Severi%E2%80%93Brauer_variety). It says: “They represent (at least if K is a perfect field) Galois cohomology classes in H¹(G(Kˢ/K),PGLₙ), where PGLₙ is the projective linear group, and n is one more than the dimension of the variety V.”

**Sources:**

- [J.-P. Serre, Galois Cohomology, Springer Monographs in Mathematics, Springer, 1997](https://doi.org/10.1007/978-3-642-59141-9)

### Belyi's theorem characterizes curves over ℚ̄ via covers ramified over {0, 1, ∞}

**Remember:** A Riemann surface is defined over ℚ̄ iff it covers ℙ¹ ramified only at {0, 1, ∞}, giving faithful Galois actions on dessins.

*Makes the theorem clean to state or prove.* Rank \#3745. MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)), 14H30. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Belyi function on a compact Riemann surface X is a nonconstant holomorphic map β: X → ℙ¹ whose critical values all lie in {0, 1, ∞}; the preimage β<sup>−1</sup>(\[0, 1\]) is a bipartite graph embedded in X called a dessin d'enfant.

**Problem.** Belyi's theorem (1979) proves that a smooth projective complex curve is defined over the algebraic numbers ℚ̄ if and only if it admits a Belyi function, embedding Gal(ℚ̄/ℚ) faithfully into the outer automorphisms of the profinite free group π₁<sup>ét</sup>(ℙ¹ − {0, 1, ∞}) and onto combinatorial dessins.

**How the definition helps.** Pinning all ramification to the three rigid points {0, 1, ∞} removes all continuous moduli so finite covers become purely combinatorial bipartite graphs whose Galois orbits mirror Gal(ℚ̄/ℚ) faithfully (our own). The clever hard work is Belyi's elementary polynomial algorithm pushing any finite set of algebraic branch points iteratively into {0, 1, ∞} (our own).

**Wikipedia:** [Belyi's theorem](https://en.wikipedia.org/wiki/Belyi%27s_theorem). It says: “In mathematics, Belyi's theorem on algebraic curves states that any non-singular algebraic curve C, defined by algebraic number coefficients, represents a compact Riemann surface which is a ramified covering of the Riemann sphere, ramified at three points only. It spurred Grothendieck to develop his theory of dessins d'enfant, which describes non-singular algebraic curves over the algebraic numbers using combinatorial data.”

**Sources:**

- Grothendieck, Esquisse d'un Programme (1984)

### Closed-point Euler products make arithmetic zeta functions multiply over pieces

**Remember:** Defining ζ(X, s) = ∏<sub>x</sub> (1 − N(x)<sup>−s</sup>)<sup>−1</sup> over closed points makes ζ(X, s) = ζ(U, s)ζ(X − U, s) by definition.

*True by definition.* Rank \#4622. MSC 14G10 (Zeta functions and related questions in algebraic geometry (e.g., Birch-Swinnerton-Dyer conjecture)), 11M41. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The arithmetic zeta function of a nonempty scheme X of finite type over ℤ is the product, over its closed points x, of (1 − N(x)⁻ˢ)⁻¹. Here N(x) is the size of the finite residue field at x.

**Problem.** For a closed part U of X with open complement V, ζ(X, s) = ζ(U, s)ζ(V, s) when the real part of s exceeds dim X. In the same range, ζ(X, s) is the product of the zeta functions of the reductions of X modulo all primes p.

**How the definition helps.** Each closed point lies in exactly one of U and V, and over exactly one prime p, so both identities regroup the same factors. Regrouping is valid because the product converges absolutely when the real part of s exceeds dim X (our own).

**Wikipedia:** [Arithmetic zeta function](https://en.wikipedia.org/wiki/Arithmetic_zeta_function). It says: “the zeta function of X is the product of the ones of the reduction of X modulo the primes p”

**Sources:** none listed.

### Lang's theorem makes every torsor under a smooth connected group over 𝔽<sub>q</sub> trivial

**Remember:** Surjectivity of the Lang isogeny g ↦ g<sup>−1</sup>F(g) on connected groups forces H¹(𝔽<sub>q</sub>, G) = 1 and gives every G-torsor a point.

*Rules out counterexamples.* Rank \#4214. MSC 14G15 (Finite ground fields in algebraic geometry), 14G05. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A torsor under an algebraic group G over a finite field is a space with a G-action that becomes G acting on itself by translations over an algebraic closure. Here G must be smooth and stay connected over the algebraic closure.

**Problem.** Every torsor under a smooth connected algebraic group over a finite field has a rational point.

**How the definition helps.** For connected G, Lang’s theorem writes every element a as g⁻¹F(g), with F the Frobenius. Pick a geometric point t with F(t) = ta; then tg⁻¹ is fixed by Frobenius, a rational point (our own). Connectedness excludes the constant group of order two, whose torsor from the quadratic extension has no rational point (our own).

**Wikipedia:** [Lang's theorem](https://en.wikipedia.org/wiki/Lang%27s_theorem). It says: “and, consequently, any G-bundle on Spec 𝔽q is isomorphic to the trivial one.”

**Sources:**

- [Serge Lang, Algebraic Groups Over Finite Fields (1956)](https://doi.org/10.2307/2372673)

### Severi–Brauer varieties turn central simple algebras into geometric twists of ℙⁿ

**Remember:** A K-form of ℙⁿ matches a central simple K-algebra, which splits as M<sub>n+1</sub>(K) precisely when the variety has a K-point.

*True by definition.* Rank \#4182. MSC 14G27 (Other nonalgebraically closed ground fields in algebraic geometry), 14F22, 16K50. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Severi–Brauer variety over a field K is a smooth projective K-variety V such that V ×<sub>K</sub> K̄ ≅ ℙⁿ<sub>K̄</sub>; equivalently, it is a twisted form of ℙⁿ classified by H¹(Gal(K<sup>s</sup>/K), PGL<sub>n+1</sub>), matching central simple K-algebras of degree n + 1 via Skolem–Noether.

**Problem.** Châtelet's theorem states that a Severi–Brauer variety V is isomorphic to ℙⁿ<sub>K</sub> if and only if V(K) ≠ ∅, which holds if and only if the corresponding central simple algebra A splits as M<sub>n+1</sub>(K)—unifying quaternion algebras with smooth plane conics.

**How the definition helps.** Because Aut(ℙⁿ) = PGL<sub>n+1</sub> = Aut(M<sub>n+1</sub>), the exact same Galois 1-cocycle classifies both twists of ℙⁿ and central simple algebras, turning algebraic splitting into existence of a single rational point (our own). The hard work is showing one rational point produces an explicit hyperplane class defined over K and hence an isomorphism V ≅ ℙⁿ<sub>K</sub> (our own).

**Wikipedia:** [Severi–Brauer variety](https://en.wikipedia.org/wiki/Severi%E2%80%93Brauer_variety). It says: “In mathematics, a Severi–Brauer variety over a field K is an algebraic variety V which becomes isomorphic to a projective space over an algebraic closure of K. The varieties are associated to central simple algebras in such a way that the algebra splits over K if and only if the variety has a rational point over K.”

**Sources:**

- Gille &amp; Szamuely, Central Simple Algebras and Galois Cohomology (2017)

### Spreading out over 𝒪<sub>K</sub>\[1/N\] gives smooth varieties good reduction almost everywhere

**Remember:** Since finite equations use finitely many denominators, every smooth proper K-variety extends smoothly over 𝒪<sub>K</sub>\[1/N\].

*True by definition.* Rank \#4258. MSC 14G25 (Global ground fields in algebraic geometry), 14D10, 11G35. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let K be a number field with ring of integers 𝒪<sub>K</sub>. For a nonzero integer N, the ring 𝒪<sub>K</sub>\[1/N\] holds the elements of K whose denominators divide a power of N, and K is the union of these rings. To spread out a variety X over K is to choose N and a scheme 𝒳 of finite type over 𝒪<sub>K</sub>\[1/N\] whose generic fibre, the base change of 𝒳 to K, is X. The variety X has good reduction at a prime ideal 𝔭 if X is the generic fibre of a smooth proper scheme over the local ring of 𝒪<sub>K</sub> at 𝔭.

**Problem.** Every variety X over K spreads out over 𝒪<sub>K</sub>\[1/N\] for some N. Two ways to spread out X become isomorphic after N is replaced by a multiple. If X is smooth and proper over K, then N can be chosen such that 𝒳 is smooth and proper over 𝒪<sub>K</sub>\[1/N\]. So X has good reduction at all primes outside a finite set. For the elliptic curve y² = x³ + p over ℚ, with p a prime, the projective equation is smooth over ℤ\[1/6p\], so the curve has good reduction at every prime other than 2, 3 and p.

**How the definition helps.** Finitely many equations with finitely many coefficients define X, and the coefficients have finitely many denominators; let N be a multiple of all of them. For a closed subscheme of projective space this is the whole proof of the first claim (our own account). The quoted lemma says the same for all schemes: Spec K is the limit of the schemes Spec 𝒪<sub>K</sub>\[1/N\], so every scheme of finite presentation over K comes from one of them. The same lemma for morphisms gives the second claim. The work is to show that a property of the generic fibre holds over an open set of the base. The Stacks Project proves this for smooth and for proper morphisms (Limits of Schemes, Lemmas 32.8.9 and 32.13.1).

**Wikipedia:** [Glossary of arithmetic and diophantine geometry](https://en.wikipedia.org/wiki/Glossary_of_arithmetic_and_diophantine_geometry). It says: “In general there will be a finite set S of primes for a given variety V, assumed smooth, such that there is otherwise a smooth reduced V<sub>p</sub> over Z/pZ.”

**Paper or page:** [Limits of Schemes, Lemma 32.10.1](https://stacks.math.columbia.edu/tag/01ZM), [Limits of Schemes, Lemma 32.8.9](https://stacks.math.columbia.edu/tag/0C0C), [Limits of Schemes, Lemma 32.13.1](https://stacks.math.columbia.edu/tag/081F). It says: “For any morphism of finite presentation X → S there exists an index i ∈ I and a morphism of finite presentation X<sub>i</sub> → S<sub>i</sub> such that X ≅ X<sub>i, S</sub> as schemes over S.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 01ZM (Limits of Schemes, Lemma 32.10.1)](https://stacks.math.columbia.edu/tag/01ZM)
- [A. Grothendieck, Éléments de géométrie algébrique IV: Étude locale des schémas et des morphismes de schémas, Troisième partie, Publications Mathématiques de l'IHÉS 28 (1966) 5–255](https://doi.org/10.1007/BF02684343)

### Good reduction makes inertia act trivially on ℓ-adic cohomology

**Remember:** Having a smooth proper model over a DVR forces smooth-and-proper base change, making inertia act trivially on H\*\_ét.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#5350. MSC 14G20 (Local ground fields in algebraic geometry), 11G25, 14F20. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let R be a discrete valuation ring with fraction field K and residue field k of characteristic p ≥ 0. A smooth proper variety X over K has good reduction if there is a smooth proper scheme 𝒳 over R whose generic fibre, its base change to K, is isomorphic to X. Otherwise X has bad reduction. Good reduction is a property of X, not of a chosen equation: y² = x³ + p⁶ is singular modulo p, but it is isomorphic to y² = x³ + 1, which is smooth modulo p for p ≥ 5.

**Problem.** Let X have good reduction, and let ℓ be a prime different from p. Fix a separable closure K<sup>s</sup> of K. The inertia group is the subgroup of Gal(K<sup>s</sup>/K) that keeps an extension of the valuation and acts trivially on its residue field. It acts trivially on the étale cohomology groups Hⁱ of X over K<sup>s</sup> with coefficients ℤ/ℓⁿ, ℤ<sub>ℓ</sub> or ℚ<sub>ℓ</sub>. For example, for every odd prime p the elliptic curve y² = x³ + p over ℚₚ has bad reduction.

**How the definition helps.** The definition makes the theorem possible to state, and the proof is deep. The smooth and proper base change theorems give the quoted lemma: for a smooth proper morphism and torsion coefficients of order prime to p, the specialization maps are isomorphisms. Over Spec R, they match the cohomology of X over K<sup>s</sup> with that of the special fibre, on which the inertia group acts trivially. Coefficients ℤ<sub>ℓ</sub> and ℚ<sub>ℓ</sub> follow by a limit over n (our own step). The example uses ℓ = 2, which differs from p because p is odd (our own). The points of order 2 are (r, 0) with r³ = −p, and H¹ with coefficients ℤ/2 is dual to the group they form with 0. The polynomial x³ + p is Eisenstein at p, also for p = 3, so r generates a ramified extension, and the inertia group moves r.

**Wikipedia:** [Glossary of arithmetic and diophantine geometry](https://en.wikipedia.org/wiki/Glossary_of_arithmetic_and_diophantine_geometry), [Néron–Ogg–Shafarevich criterion](https://en.wikipedia.org/wiki/N%C3%A9ron%E2%80%93Ogg%E2%80%93Shafarevich_criterion). It says: “Good reduction refers to the reduced variety having the same properties as the original, for example, an algebraic curve having the same genus, or a smooth variety remaining smooth.”

**Paper or page:** [Étale Cohomology, Lemma 59.94.4](https://stacks.math.columbia.edu/tag/0GKD), [Semistable Reduction, Definition 55.14.8](https://stacks.math.columbia.edu/tag/0CDJ). It says: “Then for every geometric point s̄ of S and every geometric point t̄ of Spec(𝒪<sup>sh</sup><sub>S, s̄</sub>) the specialization map sp : (Rf<sub>\*</sub>ℱ)<sub>s̄</sub> → (Rf<sub>\*</sub>ℱ)<sub>t̄</sub> is an isomorphism.”

**Sources:**

- [P. Deligne, Cohomologie étale (SGA 4½), Lecture Notes in Mathematics, Springer, 1977](https://doi.org/10.1007/BFb0091516)

### The Tate–Shafarevich group isolates failures of the Hasse principle

**Remember:** Collecting A-torsors with points over every completion K<sub>v</sub> builds Ш(A/K), measuring obstructions to global points.

*True by definition.* Rank \#4927. MSC 14G12 (Hasse principle, weak and strong approximation, Brauer-Manin obstruction), 11G10. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let A be an abelian variety over a number field k. An A-torsor is a k-variety with an A-action that becomes A acting on itself by translations over an algebraic closure. The Tate–Shafarevich group consists of the isomorphism classes of A-torsors that have a point over every completion of k.

**Problem.** The Tate–Shafarevich group of A is zero exactly when every A-torsor with a point over every completion of k has a k-point.

**How the definition helps.** A k-point serves as an origin, so a torsor has a k-point exactly when it is isomorphic to A, the zero class (our own). So every such torsor has a k-point exactly when the group has no nonzero class.

**Wikipedia:** [Tate–Shafarevich group](https://en.wikipedia.org/wiki/Tate%E2%80%93Shafarevich_group). It says: “the group measures the extent to which the Hasse principle fails to hold for rational equations”

**Sources:**

- [Serge Lang and John Tate, Principal Homogeneous Spaces Over Abelian Varieties (1958)](https://doi.org/10.2307/2372778)

### Adelic points of proper varieties equal the local product, framing approximation

**Remember:** Local points integral almost everywhere collapse to ∏<sub>v</sub> X(K<sub>v</sub>) for proper X, letting density test weak approximation.

*True by definition. Confidence: medium.* Rank \#8407. MSC 14G12 (Hasse principle, weak and strong approximation, Brauer-Manin obstruction), 11R56, 14G05. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let K be a number field. For each place v let K<sub>v</sub> be the completion of K at v, and for a finite place let 𝒪<sub>v</sub> be the ring of integers of K<sub>v</sub>. Let X be a variety over K with a model: a separated scheme 𝒳 of finite type over the ring of integers of K with finitely many primes inverted, whose base change to K is X. An adelic point of X is a family (x<sub>v</sub>) with x<sub>v</sub> in X(K<sub>v</sub>) for each place v, such that x<sub>v</sub> lies in 𝒳(𝒪<sub>v</sub>) for all but finitely many v. The set of adelic points, X(𝔸<sub>K</sub>), does not depend on the model. The variety X satisfies weak approximation if X(K) is dense in the product of the spaces X(K<sub>v</sub>) over all places v.

**Problem.** If X is proper over K, then X(𝔸<sub>K</sub>) is the product of all the sets X(K<sub>v</sub>). Projective space ℙⁿ satisfies weak approximation: given finitely many places and a point of ℙⁿ(K<sub>v</sub>) at each of them, some point of ℙⁿ(K) is arbitrarily close to all of them. For the affine line, X(𝔸<sub>K</sub>) is the adele ring, which is smaller than the product of the fields K<sub>v</sub>. An elliptic curve E over ℚ with E(ℚ) finite does not satisfy weak approximation, because E(ℝ) is infinite.

**How the definition helps.** For a proper variety the condition at almost all places is empty (our own account, after Conrad). A proper X has a proper model 𝒳, by spreading out. By the valuative criterion every point of X(K<sub>v</sub>) extends to a point of 𝒳(𝒪<sub>v</sub>), so 𝒳(𝒪<sub>v</sub>) = X(K<sub>v</sub>) at each place where the model is defined. For ℙⁿ the quoted theorem about the field K does the work. Write each given point with n + 1 homogeneous coordinates. For each i, choose an element of K close to the i-th coordinate at all the given places. These elements are the coordinates of the point wanted. The work is the existence of a proper model and the theorem for K. The Brauer–Manin set, which holds the closure of X(K), is a subset of X(𝔸<sub>K</sub>).

**Wikipedia:** [Adele ring](https://en.wikipedia.org/wiki/Adele_ring). It says: “Embed K diagonally in K₁×⋯×K<sub>N</sub>. Then K is everywhere dense in K₁×⋯×K<sub>N</sub>.”

**Sources:**

- [B. Conrad, Weil and Grothendieck approaches to adelic points, L'Enseignement Mathématique 58 (2012) 61–97](https://doi.org/10.4171/LEM/58-1-3)
- [B. Poonen, Rational Points on Varieties, Graduate Studies in Mathematics 186, American Mathematical Society, 2017](https://doi.org/10.1090/gsm/186)

### Scheme-theoretic p-torsion keeps degree p² even on supersingular elliptic curves

**Remember:** Taking E\[pⁿ\] as the scheme fiber over 0 keeps length p<sup>2n</sup> via nilpotents even on supersingular curves.

*Makes the theorem clean to state or prove.* Rank \#6704. MSC 14G17 (Positive characteristic ground fields in algebraic geometry), 14H52. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an elliptic curve E in characteristic p, the kernel E\[pⁿ\] is the scheme-theoretic fibre of multiplication by pⁿ over the origin. Its length is the dimension of its coordinate algebra, so it counts points with multiplicity. E is supersingular when E\[p\] has only the origin as a geometric point.

**Problem.** For every positive integer n, the kernel E\[pⁿ\] has length p²ⁿ. On a supersingular elliptic curve, it has only one geometric point.

**How the definition helps.** Multiplication by pⁿ has degree p²ⁿ, so its fibre over the origin has length p²ⁿ. On a supersingular curve, a geometric point killed by pⁿ is the origin, by induction from E\[p\]. So one point carries the whole length (our own).

**nLab:** [the Barsotti-Tate group of an abelian variety](https://ncatlab.org/nlab/show/the+Barsotti-Tate+group+of+an+abelian+variety). It says: “Then A(p) := ⋃ⱼ ker pʲ idₐ is a p-divisible group.”

**Wikipedia:** [Supersingular elliptic curve](https://en.wikipedia.org/wiki/Supersingular_elliptic_curve). It says: “an elliptic curve is supersingular if and only if the group of geometric points of order p is trivial.”

**Sources:** none listed.

### Arakelov Green functions equate arithmetic divisor classes with Hermitian bundles

**Remember:** Pairing divisor D with a log\|f\|²-singular Green function equates Hermitian line bundles with arithmetic divisor classes.

*True by definition.* Rank \#10357. MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights). arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An arithmetic divisor is a pair (D, g) of a divisor D and a real, conjugation-invariant function g defined off D. For every local equation f of D, the function g + log\|f\|² must be smooth. Arithmetic divisor classes divide out the pairs (div u, −log\|u\|²) for nonzero rational functions u.

**Problem.** On a smooth projective integral variety over an arithmetic field, isometry classes of hermitian line bundles correspond one-to-one to arithmetic divisor classes. The map sends a bundle with nonzero rational section s to the class of (div s, −log‖s‖²).

**How the definition helps.** Give the canonical section of 𝒪(D) the squared norm exp(−g), which is a smooth metric because g + log\|f\|² is smooth for each local equation f (our own). A pair (div u, −log\|u\|²) changes the section by u and leaves the metric the same up to isometry (our own). Conversely, a rational section s of a hermitian line bundle gives (div s, −log‖s‖²), and the two constructions are inverse (our own).

**Paper or page:** [Arithmetic Cycles with Modulus](https://arxiv.org/abs/2501.03408v1). It says: “The assignment (ℒ, ‖·‖) ↦ ĉ₁(ℒ, ‖·‖) defines a group isomorphism”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://www.numdam.org/item/PMIHES_1990__72__93_0/)
- [Souvik Goswami and Rahul Gupta, Arithmetic Cycles with Modulus](https://arxiv.org/abs/2501.03408v1)

### Integral points depend on the model, matching rational points on proper models

**Remember:** Defining S-integral points as 𝒪<sub>S</sub>-sections of a model makes valuative properness equate integral and rational points.

*True by definition. Confidence: medium.* Rank \#11840. MSC 14G05 (Rational points), 11G35, 11D45. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let K be a number field and S a finite set of prime ideals of its ring of integers. The ring of S-integers 𝒪<sub>S</sub> holds the elements of K whose denominators involve only primes of S. Here a model over 𝒪<sub>S</sub> of a variety X over K is a separated scheme 𝒳 of finite type over 𝒪<sub>S</sub> whose generic fibre, the base change of 𝒳 to K, is X. An S-integral point of 𝒳 is a section of 𝒳 → Spec 𝒪<sub>S</sub>, that is, an element of 𝒳(𝒪<sub>S</sub>). For 𝒳 = Spec 𝒪<sub>S</sub>\[x₁, …, xₙ\]/(f₁, …, fₘ) these are the solutions with all coordinates in 𝒪<sub>S</sub>.

**Problem.** The set of S-integral points depends on the model. The affine line over ℚ has the models Spec ℤ\[x\] and Spec ℤ\[y\] with y = x/2; their integral points are the integers and the even integers. But two models of X become isomorphic over 𝒪<sub>T</sub> for some finite set T that contains S, so finiteness of the T-integral points for every finite T does not depend on the model. If 𝒳 is proper over 𝒪<sub>S</sub>, then every K-rational point is S-integral: 𝒳(𝒪<sub>S</sub>) = X(K).

**How the definition helps.** A point is a morphism, so an integral point is a morphism from Spec 𝒪<sub>S</sub>, and the valuative criterion applies (our own account). Let P be a K-point of the proper scheme 𝒳. For each prime 𝔭 outside S, the local ring of 𝒪<sub>S</sub> at 𝔭 is a discrete valuation ring, so P extends in exactly one way over this local ring. Each extension spreads to an open neighbourhood of 𝔭, because 𝒳 is of finite type, and two extensions agree where both exist, because 𝒳 is separated. So they glue to a section. For projective space this says: scale the coordinates until, at 𝔭, all are integral and one is a unit. The work is the valuative criterion. So integral points are a new notion only on varieties that are not proper, such as the affine curves of the quotation.

**Wikipedia:** [Siegel's theorem on integral points](https://en.wikipedia.org/wiki/Siegel%27s_theorem_on_integral_points). It says: “For a smooth algebraic curve C of genus g defined over a number field K, presented in affine space in a given coordinate system, there are only finitely many points on C with coordinates in the ring of integers O of K, provided g &gt; 0.”

**Sources:**

- [M. Hindry and J. H. Silverman, Diophantine Geometry: An Introduction, Graduate Texts in Mathematics 201, Springer, 2000](https://doi.org/10.1007/978-1-4612-1210-2)

### Residue codes give the exact orthogonal dual of algebraic-geometry evaluation codes

**Remember:** Pairing function evaluations against differential residues makes the residue theorem force orthogonality of dual AG codes.

*True by definition. Confidence: medium.* Rank \#10421. MSC 14G50 (Applications to coding theory and cryptography of arithmetic geometry), 11T71. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Take a smooth projective geometrically connected curve over a finite field, a sum D of distinct rational points, and a divisor G avoiding them. The evaluation code is the vectors of values at D of f = 0 and of functions with div(f) ≥ −G. The residue code is the vectors of residues at D of ω = 0 and of differentials with div(ω) ≥ G − D.

**Problem.** If 2g − 2 &lt; deg(G) &lt; deg(D), the residue code equals the ordinary dot-product dual of the evaluation code. Here g is the genus of the curve.

**How the definition helps.** For such f and ω, fω has at most simple poles, only at D, so the dot product of their vectors is the sum of all residues of fω (our own). The residue theorem makes this sum zero. In the stated degree range, Riemann–Roch gives dimensions deg(G)+1−g and deg(D)−deg(G)−1+g, which sum to the code length.

**Paper or page:** [Weierstrass Semigroup, Pure Gaps and Codes on Function Fields](https://arxiv.org/abs/2304.02128). It says: “Given the AG codes $C<sub>\\mathcal L</sub>(D, G)$ and $C<sub>\\Omega</sub>(D, G)$ with parameters $\[N, k, d\]$ and $\[N, k<sub>\\Omega</sub>, d<sub>\\Omega</sub>\]$ respectively, we have that if $2g-2&lt;{  deg}(G)&lt;N$, then
$$
k={  deg}(G)+1-g\\quad \\text{and}\\quad d\\geq N-{  deg}(G),
$$
and
$$k<sub>\\Omega</sub>=N-{  deg}(G)-1+g\\quad \\text{and}\\quad d<sub>\\Omega</sub>\\geq {  deg}(G)-(2g-2).
$$”

**Sources:** none listed.

### Adding archimedean metrics makes arithmetic principal divisors have degree zero

**Remember:** Pairing a divisor on an arithmetic curve with −log\|f\| at infinite places gives every principal divisor degree zero.

*True by definition. Confidence: medium.* Rank \#9980. MSC 14G40 (Arithmetic varieties and schemes; Arakelov theory; heights), 11G50. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An arithmetic divisor on a number field has an integer at each finite prime, almost all zero, and a conjugation-invariant real number at each complex embedding. Its degree sums the prime coefficients times log of the residue field size, plus the embedding coefficients. A nonzero a gives the principal divisor with coefficients ord\_𝔭(a) and −log\|σ(a)\|.

**Problem.** Every principal arithmetic divisor has degree zero. So the arithmetic degree is well defined on classes of arithmetic divisors.

**How the definition helps.** The product formula makes the finite and infinite terms cancel (our own). The prime terms sum to log\|Norm(a)\|, and the embedding terms sum to −log\|Norm(a)\|.

**nLab:** [arithmetic Chow group](https://ncatlab.org/nlab/show/arithmetic+Chow+group). It says: “pairs consisting of a codimension p subvariety of X together with a Green current for it.”

**Sources:**

- [Henri Gillet and Christophe Soulé, Arithmetic intersection theory (1990)](https://doi.org/10.1007/bf02699132)

### Admissible covers make analytic functions on the rigid projective line constant

**Remember:** Restricting p-adic analytic covers to admissible ones restores connectedness and Liouville's theorem over ℚ<sub>p</sub>.

*Rules out counterexamples. Confidence: medium.* Rank \#6125. MSC 14G22 (Rigid analytic geometry), 32P05, 30G06. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A rigid analytic space over a nonarchimedean field K is glued from affinoid spectra Sp(K⟨x₁, …, xₙ⟩/I) using Tate's Grothendieck topology of admissible open sets and admissible covers.

**Problem.** Gluing two closed unit discs along \|x\| = 1 builds the rigid projective line, on which every global rigid analytic function is constant despite total disconnectedness of ℙ¹(ℚ<sub>p</sub>).

**How the definition helps.** A function is a pair f = ∑ aₖxᵏ and g = ∑ bₖyᵏ, over k ≥ 0, that agree on the circle. Functions on the circle are the series ∑ cₖxᵏ over all integers k with cₖ → 0 both ways, each in one way, so aₖ = bₖ = 0 for k ≥ 1 (our own account). The step function needs the cover by \|x\| ≤ 1 and \|y\| &lt; 1, which is not admissible: an affinoid piece inside \|y\| &lt; 1 has a largest \|y\| below 1, but \|y\| &lt; 1 has points with \|y\| as close to 1 as we like (our own). The work is Tate's acyclicity theorem: functions glue along admissible covers.

**Wikipedia:** [Rigid analytic space](https://en.wikipedia.org/wiki/Rigid_analytic_space). It says: “The topology on affinoids is subtle, using notions of affinoid subdomains (which satisfy a universality property with respect to maps of affinoid algebras) and admissible open sets (which satisfy a finiteness condition for covers by affinoid subdomains).”

**Sources:**

- [J. Tate, Rigid analytic spaces, Inventiones Mathematicae 12 (1971) 257–289](https://doi.org/10.1007/BF01403307)
- [S. Bosch, Lectures on Formal and Rigid Geometry, Lecture Notes in Mathematics 2105, Springer, 2014](https://doi.org/10.1007/978-3-319-04417-0)

### Berkovich spectra give locally path-connected p-adic analytic spaces

**Remember:** Adding all bounded multiplicative seminorms fills ℚ<sub>p</sub>'s gaps to give Hausdorff, locally path-connected spaces.

*Makes the theorem clean to state or prove.* Rank \#10288. MSC 14G22 (Rigid analytic geometry), 54D05. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Berkovich spectrum of an affinoid algebra A over a nonarchimedean field is the set of bounded multiplicative seminorms on A. Each seminorm must extend the absolute value of the field. The topology is the weakest one that makes each map x ↦ \|a\|ₓ continuous, where \|a\|ₓ is the value of the seminorm x at a.

**Problem.** Smooth Berkovich analytic spaces over ℚₚ are locally contractible and hence locally connected. Domains in ℚₚⁿ with their subspace topology are totally disconnected.

**How the definition helps.** Seminorms can vary continuously, for example the sup norms on discs of growing radius, so the space has paths (our own). Berkovich’s theorem proves that smooth spaces are locally contractible. In ℚₚⁿ, clopen balls separate any two distinct points (our own).

**nLab:** [analytic spectrum](https://ncatlab.org/nlab/show/analytic+spectrum), [p-adic number](https://ncatlab.org/nlab/show/p-adic+number), [Berkovich space](https://ncatlab.org/nlab/show/Berkovich+space). It says: “Moreover, one may sensibly assign to an p-adic domain a topological space which is well behaved (in particular locally connected and even locally contractible), this is the analytic spectrum construction.”

**Sources:**

- [Vladimir G. Berkovich, Spectral Theory and Analytic Geometry over Non-Archimedean Fields, Mathematical Surveys and Monographs 33, American Mathematical Society (1990)](https://doi.org/10.1090/surv/033)

### On a proper integral model, every rational point reduces uniquely modulo π

**Remember:** On a proper model over a DVR, every K-point extends to a unique R-point reducing cleanly to the special fiber.

*True by definition.* Rank \#11984. MSC 14G20 (Local ground fields in algebraic geometry), 11G25, 14A15. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a discrete valuation ring R with fraction field K, an integral model of a K-variety X is a flat R-scheme 𝒳 with generic fiber X; a K-point reduces via its extension Spec R → 𝒳.

**Problem.** If 𝒳 → Spec R is proper, every K-point of X extends uniquely to an R-point of 𝒳, giving a canonical reduction map X(K) → 𝒳(k) (clearing denominators on ℙⁿ).

**How the definition helps.** Proper is exactly what the definition needs. The existence half of the valuative criterion gives the R-point, and the uniqueness half, which is separatedness, makes the reduction well defined. For ℙⁿ, divide the coordinates by one of least valuation. The new coordinates lie in R and one is 1, and two such scalings differ by a unit of R (our own account). The work is the proof of the valuative criterion. Each half excludes a bad example (our own). On the affine line over R, which is not proper, the K-point 1/π has no reduction. Two copies of the affine line over R glued along their generic fibres form a scheme that is not separated, and there the K-point 0 has two reductions.

**Wikipedia:** [Glossary of arithmetic and diophantine geometry](https://en.wikipedia.org/wiki/Glossary_of_arithmetic_and_diophantine_geometry), [Valuative criterion](https://en.wikipedia.org/wiki/Valuative_criterion). It says: “With a little extra sophistication, homogeneous coordinates allow clearing of denominators by multiplying by a common scalar. For a given, single point one can do this and not leave a common factor p.”

**Sources:**

- [Q. Liu, Algebraic Geometry and Arithmetic Curves, Oxford Graduate Texts in Mathematics 6, Oxford University Press, 2002](https://doi.org/10.1093/oso/9780198502845.001.0001)

### One open adic subring unifies schemes, formal schemes, and rigid spaces

**Remember:** A Huber ring has an open I-adic subring, letting adic spectra treat discrete, formal, and Banach rings uniformly.

*True by definition.* Rank \#10808. MSC 14G22 (Rigid analytic geometry), 13J99. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Huber ring is a topological ring A containing an open subring A₀ whose subspace topology is I-adic for a finitely generated ideal I ⊂ A₀.

**Problem.** Discrete rings, I-adic formal rings, and nonarchimedean Banach algebras are all Huber rings, uniting schemes, formal schemes, and rigid analytic spaces inside Huber's adic spaces.

**How the definition helps.** The definition asks for an adic topology only on one open subring, so each case needs one choice. For a discrete ring, take A<sub>0</sub> = A and I = 0. For a ring with the I-adic topology, take A<sub>0</sub> = A. For a Banach algebra, take A<sub>0</sub> to be the unit ball and I = gA<sub>0</sub>, where g is a nonzero element of the field with \|g\| &lt; 1. The work comes later. The text sets as its goal that formal schemes and rigid spaces become full subcategories of adic spaces, but it states only that Spa is fully faithful on sheafy complete Huber pairs (Proposition 3.2.2, from Huber). The two embeddings are proved in Huber's 1994 paper (our own pointer).

**Paper or page:** [Definition 2.2.1 and Example 2.2.2](https://doi.org/10.23943/princeton/9780691202082.001.0001). It says: “We give three examples to indicate that adic spaces encompass schemes, formal schemes, and rigid spaces, respectively.”

**Sources:**

- [R. Huber, Continuous valuations, Math. Z. 212 (1993)](https://doi.org/10.1007/BF02571668)
- [R. Huber, A generalization of formal schemes and rigid analytic varieties, Math. Z. 217 (1994)](https://doi.org/10.1007/BF02571959)

### Arithmetic genus makes Riemann–Roch hold on singular Gorenstein curves

**Remember:** Defining genus as p<sub>a</sub> = 1 − χ(𝒪<sub>C</sub>) keeps Riemann–Roch valid on nodal and singular Gorenstein curves.

*Makes the theorem clean to state or prove.* Rank \#278. MSC 14H20 (Singularities of curves, local rings), 14C40, 13H10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The arithmetic genus of a projective curve C over a field is 1 − χ(C,𝒪<sub>C</sub>), computed from cohomology rather than from a smooth model. For a geometrically integral curve it equals dim H¹(C,𝒪<sub>C</sub>).

**Problem.** For an integral projective Gorenstein curve over an algebraically closed field and a Cartier divisor D, ℓ(D)−ℓ(K−D)=deg(D)+1−g. Here g is the arithmetic genus and K is a canonical Cartier divisor.

**How the definition helps.** Riemann–Roch for Euler characteristics gives χ(𝒪(D)) = deg(D) + 1 − g with this g, whether or not C is singular. Gorenstein duality identifies the dual of H¹(C,𝒪(D)) with H⁰(C,𝒪(K−D)), which gives the formula (our own).

**Wikipedia:** [Riemann–Roch theorem](https://en.wikipedia.org/wiki/Riemann%E2%80%93Roch_theorem), [Arithmetic genus](https://en.wikipedia.org/wiki/Arithmetic_genus). It says: “the same statement as above holds, provided that the geometric genus as defined above is replaced by the arithmetic genus”

**Sources:**

- [Robin Hartshorne, Generalized divisors on Gorenstein curves and a theorem of Noether, Journal of Mathematics of Kyoto University 26 (1986) 375–386](https://doi.org/10.1215/kjm/1250520873)

### Stable curves give the Deligne–Mumford compactification of M<sub>g</sub>

**Remember:** Allowing nodal curves with finite automorphism group compactifies M<sub>g</sub> into a proper Deligne–Mumford stack.

*Rules out counterexamples. Confidence: medium.* Rank \#5034. MSC 14H10 (Families, moduli of curves (algebraic)), 14D23. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A stable n-pointed curve of genus g is a proper geometrically connected nodal curve of arithmetic genus g with n distinct smooth marked points. It must have only finitely many automorphisms that fix the marked points.

**Problem.** The stack M̄(g, n) of stable n-pointed curves of genus g is a smooth proper Deligne–Mumford stack. It contains the stack M(g, n) of smooth curves as an open substack.

**How the definition helps.** Allowing nodes lets every family acquire a stable limit, which gives properness, and finite automorphisms give the Deligne–Mumford property (our own). Deformation theory of nodes gives smoothness. The definition excludes a rational component with fewer than three special points, nodes or markings, which has infinitely many automorphisms.

**nLab:** [basic ideas of moduli stacks of curves and Gromov-Witten theory](https://ncatlab.org/nlab/show/basic+ideas+of+moduli+stacks+of+curves+and+Gromov-Witten+theory), [Deligne-Mumford compactification](https://ncatlab.org/nlab/show/Deligne-Mumford+compactification), [stable map](https://ncatlab.org/nlab/show/stable+map). It says: “Deligne and Mumford were able to prove many theorems about the ordinary moduli space of curves by studying instead the compactification. For example they were able to prove that M<sub>g</sub>,n is irreducible.”

**Sources:**

- [Pierre Deligne, David Mumford, The irreducibility of the space of curves of given genus, Publ. Math. IHÉS 36 (1969) 75–109](https://doi.org/10.1007/BF02684599)
- [William Fulton, Rahul Pandharipande, Notes on stable maps and quantum cohomology, 1996, arXiv:alg-geom/9608011](https://arxiv.org/abs/alg-geom/9608011)

### The canonical linear system \|K\| embeds every non-hyperelliptic curve in ℙ<sup>g−1</sup>

**Remember:** Mapping a genus g ≥ 2 curve by \|K\| → ℙ<sup>g−1</sup> either double-covers ℙ¹ (hyperelliptic) or embeds it canonically.

*Makes the theorem clean to state or prove.* Rank \#6494. MSC 14H45 (Special algebraic curves and curves of low genus), 14H05. arXiv math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a smooth projective curve C of genus g ≥ 2, the canonical map is the morphism C → ℙ(H⁰(C, ω<sub>C</sub>)\*) ≅ ℙ<sup>g−1</sup> defined by the base-point-free canonical linear system \|K<sub>C</sub>\|.

**Problem.** For every smooth curve of genus g ≥ 2, the canonical map is either a degree-2 morphism onto a rational normal curve (precisely when C is hyperelliptic) or a projectively normal closed embedding of degree 2g − 2 into ℙ<sup>g−1</sup>.

**How the definition helps.** Because Riemann–Roch determines h⁰(K − p − q) directly from h⁰(p + q), checking whether \|K\| separates points reduces to checking whether C has a degree-2 pencil g¹<sub>2</sub> (our own). The hard work in Max Noether's theorem is showing the canonical coordinate ring is generated in degree 1.

**Wikipedia:** [Complete algebraic curve](https://en.wikipedia.org/wiki/Complete_algebraic_curve). It says: “Let g be the genus of a smooth curve C. If g=0, then \|K\| is empty while if g=1, then \|K\|=0. If g≥2, then the canonical linear system \|K\| can be shown to have no base point and thus determines the morphism f:C→ℙg−1. If the degree of f or equivalently the degree of the linear system is 2, then C is called a hyperelliptic curve. Max Noether's theorem implies that a non-hyperelliptic curve is projectively normal when it is embedded into a projective space”

**Sources:**

- Hartshorne, Algebraic Geometry (1977)

### Abel–Jacobi embeds a curve in its Jacobian, birational to Symᵍ(C)

**Remember:** Sending x to \[x − P\] in Pic⁰(C) embeds any genus g ≥ 1 curve in its Jacobian and makes Symᵍ(C) → Jac(C) birational.

*Makes the theorem clean to state or prove.* Rank \#2759. MSC 14H40 (Jacobians, Prym varieties), 14K30. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let C be a smooth, projective, geometrically connected curve of genus g over a field k, with a rational point P. The Jacobian J of C is the abelian variety over k (a proper, geometrically integral group scheme) that represents families of line bundles of degree 0 on C. A morphism T → J is a line bundle on C × T of degree 0 on each fibre C × t, up to line bundles pulled back from T. So J(k) = Pic⁰(C), the group of line bundles of degree 0 on C, and J has dimension g. The Abel–Jacobi map f : C → J sends x to the class of 𝒪((x) − (P)).

**Problem.** Assume g ≥ 1. Then the Abel–Jacobi map f : C → J is a closed immersion. Let Symᵍ(C) be the g-th symmetric power of C, whose points are the effective divisors of degree g. The map Symᵍ(C) → J that sends D to the class of 𝒪(D − gP) is surjective and birational. So J is the only abelian variety birational to Symᵍ(C). For g = 1 the map f is an isomorphism: a curve of genus 1 with a rational point is its own Jacobian, so it is a group.

**How the definition helps.** Because J represents families, the map from Symʳ(C) to J has known fibres: two effective divisors have the same image exactly when they are linearly equivalent. If f(x) = f(y) with x ≠ y, then (x) − (y) is the divisor of a function of degree 1, so C ≅ ℙ¹ and g = 0. So f is one-to-one for g ≥ 1, and a look at tangent spaces shows that it is a closed immersion. By the Riemann–Roch theorem a general effective divisor of degree g is the only effective divisor in its class. So the map from Symᵍ(C) is one-to-one on a dense open set, and both sides have dimension g (our own account, after Milne's notes, chapter III, Proposition 2.3 and Theorem 5.1). The work is the existence of J: one must show that the functor is representable.

**Wikipedia:** [Jacobian variety](https://en.wikipedia.org/wiki/Jacobian_variety). It says: “If p is a point of C, then the curve C can be mapped to a subvariety of J with the given point p mapping to the identity of J, and C generates J as a group.”

**Paper or page:** [Picard Schemes of Curves, Lemma 44.6.7](https://stacks.math.columbia.edu/tag/0BA0). It says: “Let k be a separably closed field. Let X be a smooth projective curve of genus g over k. … the morphism Hilbᵍ<sub>X/k</sub> → Picᵍ<sub>X/k</sub> is birational.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)
- [J. S. Milne, Jacobian Varieties, in: G. Cornell and J. H. Silverman (editors), Arithmetic Geometry, Springer, 1986, 167–212](https://doi.org/10.1007/978-1-4613-8655-1_7)

### DVR local rings extend every curve rational map to a morphism

**Remember:** A regular curve has discrete valuation local rings, so valuative properness extends every rational map uniquely.

*True by definition.* Rank \#5536. MSC 14H05 (Algebraic functions and function fields in algebraic geometry), 14E05. arXiv math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A curve over a field k is here an integral separated scheme of finite type over k of dimension 1. It is regular at a closed point x if the maximal ideal of the local ring 𝒪<sub>X,x</sub> has one generator t. Then 𝒪<sub>X,x</sub> is a discrete valuation ring: every nonzero rational function is a unit times tⁿ for one integer n, its order at x. For a curve, regular is the same as normal. A rational map from X to a variety Y is a morphism from a nonempty open subset of X to Y, where two such maps are the same if they agree on a smaller nonempty open set.

**Problem.** Let X be a regular curve over a field k and let Y be a proper variety over k, for example a projective variety. Then every rational map from X to Y extends in exactly one way to a morphism X → Y. So a birational map between regular projective curves is an isomorphism. The theorem fails for a surface: the map (x, y) ↦ \[x : y\] from the plane to ℙ¹ has no value at the origin.

**How the definition helps.** At a point x where the map is not yet defined, the definition gives a discrete valuation ring R = 𝒪<sub>X,x</sub> with fraction field the function field K of X. The rational map is a morphism Spec K → Y. Because Y is proper, the valuative criterion extends it in exactly one way to Spec R → Y, and the extension spreads to an open neighbourhood of x (our own account). The work is the valuative criterion. A singular curve can fail: on the nodal cubic y² = x²(x + 1), in characteristic not 2, the function y/x takes the values 1 and −1 at the two points above the node, so it has no value at the node (our own).

**Paper or page:** [Algebraic Curves, Lemma 53.2.2](https://stacks.math.columbia.edu/tag/0BXZ), [Algebraic Curves, Lemma 53.2.1](https://stacks.math.columbia.edu/tag/0BXY). It says: “Let k be a field. Let X be a normal curve and Y a proper variety. The set of rational maps from X to Y is the same as the set of morphisms X → Y.”

**Sources:**

- [The Stacks Project, Tag 0BXZ (Algebraic Curves, Lemma 53.2.2)](https://stacks.math.columbia.edu/tag/0BXZ)
- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### The Brill–Noether number ρ(g,r,d) predicts the dimension of special divisors

**Remember:** The Brill–Noether number ρ = g − (r + 1)(g − d + r) gives the expected and exact dimension of Wʳ<sub>d</sub>(C) on a general curve.

*Makes the theorem clean to state or prove.* Rank \#7324. MSC 14H51 (Special divisors on curves (gonality, Brill-Noether theory)), 14H10. arXiv math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a smooth curve C of genus g, Wʳ<sub>d</sub>(C) ⊂ Picᵈ(C) is the locus of degree-d divisor classes with h⁰(D) ≥ r + 1, and its Brill–Noether number is ρ(g, r, d) = g − (r + 1)(g − d + r).

**Problem.** Every component of Wʳ<sub>d</sub>(C) has dimension at least ρ(g, r, d), and the Griffiths–Harris Brill–Noether theorem states that on a general curve of genus g, Wʳ<sub>d</sub>(C) is empty if ρ &lt; 0 and has pure dimension ρ if ρ ≥ 0.

**How the definition helps.** Expressing Wʳ<sub>d</sub>(C) as a determinantal degeneracy locus of a map between vector bundles over Picᵈ(C) immediately predicts its expected dimension ρ from the matrix rank formula (our own). The hard work is degenerating to a chain of elliptic curves to prove transversality on a general curve.

**Wikipedia:** [Brill–Noether theory](https://en.wikipedia.org/wiki/Brill%E2%80%93Noether_theory). It says: “The basic statement can be formulated in terms of the Picard variety Pic(C) of a smooth curve C, and the subset of Pic(C) corresponding to divisor classes of divisors D, with given values d of deg(D) and r of l(D) – 1 in the notation of the Riemann–Roch theorem. There is a lower bound ρ for the dimension dim(d, r, g) of this subscheme in Pic(C)”

**Sources:**

- Griffiths and Harris, On the variety of special linear systems on a general algebraic curve (1980)

### Transition matrices split every vector bundle on ℙ¹ into line bundles

**Remember:** Describing bundles on ℙ¹ by one overlap matrix g(z) reduces Birkhoff–Grothendieck splitting to Birkhoff factorization.

*Makes the theorem clean to state or prove.* Rank \#6079. MSC 14H60 (Vector bundles on curves and their moduli), 32L05. arXiv math.AG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A vector bundle of rank n on a curve attaches an n-dimensional vector space to every point, in a way that varies smoothly with the point. On each small patch of the curve one can choose a basis, and on the overlap of two patches an invertible matrix of functions g<sub>ij</sub> changes one basis into the other. These matrices satisfy g<sub>ij</sub>g<sub>jk</sub> = g<sub>ik</sub>, and two sets of them give the same bundle when they differ by a change of basis on each patch.

**Problem.** Every holomorphic vector bundle on the complex projective line is a direct sum 𝒪(a<sub>1</sub>) ⊕ … ⊕ 𝒪(a<sub>n</sub>) of line bundles, and the integers a<sub>i</sub> are unique up to order. In matrix terms, every invertible matrix g(t) of Laurent polynomials factors as A(t)·diag(t<sup>a<sub>1</sub></sup>, …, t<sup>a<sub>n</sub></sup>)·B(1/t), where A is invertible over the polynomials in t and B is invertible over the polynomials in 1/t.

**How the definition helps.** The projective line has two patches, where t is finite and where 1/t is finite, and every bundle on either patch has a basis (our own). So a bundle is one transition matrix g(t) on the overlap, and a change of basis on the two patches replaces g(t) by A(t)g(t)B(1/t) (our own). The classification of bundles becomes a normal form for matrices. The work is the factorization itself, which is Birkhoff factorization (our own).

**Wikipedia:** [Birkhoff–Grothendieck theorem](https://en.wikipedia.org/wiki/Birkhoff%E2%80%93Grothendieck_theorem). It says: “every holomorphic vector bundle over ℂℙ¹ is a direct sum of holomorphic line bundles”

**Sources:**

- [A. Grothendieck, Sur la classification des fibrés holomorphes sur la sphère de Riemann, Amer. J. Math. 79 (1957)](https://doi.org/10.2307/2372388)

### Slope stability characterizes bundles coming from unitary representations

**Remember:** Requiring every proper subbundle to have strictly smaller degree/rank ratio isolates irreducible unitary bundles.

*Makes the theorem clean to state or prove.* Rank \#7958. MSC 14H60 (Vector bundles on curves and their moduli), 32L05. arXiv math.AG, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The slope of a vector bundle on a curve is its degree divided by its rank. A bundle is stable when every proper nonzero subbundle has strictly smaller slope.

**Problem.** On a compact Riemann surface of positive genus with a fixed point, a rank-n degree-d holomorphic bundle is stable exactly when it comes from an irreducible unitary representation of the punctured surface group. The loop around the point goes to the prescribed scalar for degree d, so the representation descends projectively to the closed surface group.

**How the definition helps.** Narasimhan–Seshadri proves both directions, and the strict slope test is exactly its bundle condition for irreducible representations (our own). In degree zero, 𝒪(p) ⊕ 𝒪(−p) fails the test because it contains a line of positive degree (our own).

**Wikipedia:** [Narasimhan–Seshadri theorem](https://en.wikipedia.org/wiki/Narasimhan%E2%80%93Seshadri_theorem). It says: “says that a holomorphic vector bundle over a compact Riemann surface is stable if and only if it comes from an irreducible projective unitary representation of the fundamental group.”

**Paper or page:** [The Narasimhan-Seshadri Theorem revisited](https://arxiv.org/abs/2509.24617v1), [The Narasimhan-Seshadri Theorem revisited](https://arxiv.org/abs/2509.24617v1). It says: “If E is a stable holomorphic vector bundle on X of rank n and degree m, then there exists an irreducible representation ρ : π₁(X − x, y) → U(n) … such that E is isomorphic to E(ρ).”

**Sources:**

- [The Narasimhan-Seshadri Theorem revisited, arXiv:2509.24617v1 (2025)](https://arxiv.org/abs/2509.24617v1)
- [M. S. Narasimhan, C. S. Seshadri, Stable and unitary vector bundles on a compact Riemann surface, Annals of Mathematics 82 (1965)](https://doi.org/10.2307/1970710)

### Weierstrass gap weights always sum to g³ − g on any genus-g curve

**Remember:** Weighting each point by its pole-gap surplus over 1,…,g forces total Weierstrass weight to equal g³ − g.

*True by definition.* Rank \#8066. MSC 14H55 (Riemann surfaces; Weierstrass points; gap sequences), 30F10. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** At a point P on a smooth curve C of genus g, the Weierstrass gaps are the g positive integers k with h⁰(kP) = h⁰((k − 1)P); P is a Weierstrass point if its gaps differ from 1, 2, …, g, with weight ∑ (gap<sub>i</sub> − i).

**Problem.** On every smooth curve of genus g ≥ 2, the sum of weights of all Weierstrass points equals g(g² − 1) = g³ − g, guaranteeing finitely many canonical marked points and at most 2g + 2 of them in the hyperelliptic case.

**How the definition helps.** Expressing the Weierstrass weight as the vanishing order of the Wronskian of a basis of holomorphic 1-forms turns the sum of weights into the degree of K<sub>C</sub><sup>⊗ g(g+1)/2</sup>, which equals (g − 1)g(g + 1) = g³ − g (our own). The hard work is verifying the Wronskian is a well-defined nonzero holomorphic pluridifferential.

**Wikipedia:** [Weierstrass point](https://en.wikipedia.org/wiki/Weierstrass_point). It says: “In mathematics, a Weierstrass point P on a nonsingular algebraic curve C defined over the complex numbers is a point such that there are more functions on C, with their poles restricted to P only, than would be predicted by the Riemann–Roch theorem. This is introduced because of a counting theorem: on a Riemann surface the sum of the weights of the Weierstrass points is g(g2−1).”

**Sources:**

- Farkas and Kra, Riemann Surfaces (1992)

### Dessins d'enfants turn Gal(ℚ̄/ℚ)-actions on curves into ribbon graphs

**Remember:** Encoding curves branched only over {0, 1, ∞} as bipartite ribbon graphs lets Gal(ℚ̄/ℚ) act faithfully on them.

*Makes the theorem clean to state or prove.* Rank \#9759. MSC 14H57 (Dessins d'enfants theory), 14H30, 11G32. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A dessin d'enfant is a finite bipartite graph with black and white vertices embedded in a compact oriented surface so that all faces are topological disks, obtained as the preimage of \[0, 1\] under a Belyi map C → ℙ¹ ramified only over {0, 1, ∞}.

**Problem.** Belyi's theorem states that a smooth complex projective curve is definable over ℚ̄ if and only if it admits a Belyi map, giving a faithful action of the absolute Galois group Gal(ℚ̄/ℚ) on isomorphism classes of dessins d'enfants.

**How the definition helps.** Restricting branch loci to the three points {0, 1, ∞} collapses continuous complex moduli to discrete monodromy permutations around 0 and 1, captured faithfully by a bipartite ribbon graph (our own). The hard work is Belyi's elementary polynomial-composition trick reducing any finite algebraic branch locus into {0, 1, ∞}.

**Wikipedia:** [Dessin d'enfant](https://en.wikipedia.org/wiki/Dessin_d%27enfant), [Belyi's theorem](https://en.wikipedia.org/wiki/Belyi%27s_theorem). It says: “In mathematics, Belyi's theorem on algebraic curves states that any non-singular algebraic curve C, defined by algebraic number coefficients, represents a compact Riemann surface which is a ramified covering of the Riemann sphere, ramified at three points only. This is a result of G. V. Belyi from 1979. At the time it was considered surprising, and it spurred Grothendieck to develop his theory of dessins d'enfant, which describes non-singular algebraic curves over the algebraic numbers using combinatorial data.”

**Sources:**

- Lando and Zvonkin, Graphs on Surfaces and Their Applications (2004)

### Clifford's theorem bounds special divisor dimension by half its degree

**Remember:** For effective special divisors h⁰(K − D) &gt; 0, Clifford bounds dim\|D\| ≤ deg(D)/2, with equality for hyperelliptic curves.

*Makes the theorem clean to state or prove.* Rank \#8439. MSC 14H51 (Special divisors on curves (gonality, Brill-Noether theory)), 14H45. arXiv math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A divisor D on a smooth projective curve C is special if h¹(C, 𝒪(D)) = h⁰(C, 𝒪(K − D)) &gt; 0; the Clifford index of C is the minimum of deg(D) − 2(h⁰(D) − 1) over nontrivial noncanonical special divisors.

**Problem.** Clifford's theorem states that every effective special divisor D satisfies h⁰(D) − 1 ≤ deg(D)/2, with equality only when D = 0, D ∼ K, or C is hyperelliptic and D is a multiple of the hyperelliptic pencil.

**How the definition helps.** Pairing sections of D and K − D into H⁰(K) via bilinear multiplication bounds h⁰(D) + h⁰(K − D) − 1 ≤ h⁰(K) = g, which combined with Riemann–Roch immediately yields h⁰(D) − 1 ≤ deg(D)/2 (our own). The hard work is analyzing the equality case via base-point-free reduction.

**Wikipedia:** [Clifford's theorem on special divisors](https://en.wikipedia.org/wiki/Clifford%27s_theorem_on_special_divisors). It says: “A divisor is called special if ℓ(K − D) &gt; 0, where K is the canonical divisor. Clifford's theorem states that for an effective special divisor D, one has: and that equality holds only if D is zero or a canonical divisor, or if C is a hyperelliptic curve and D linearly equivalent to an integral multiple of a hyperelliptic divisor.”

**Sources:**

- Hartshorne, Algebraic Geometry (1977)

### With arithmetic genus, every plane curve has genus (d−1)(d−2)/2

**Remember:** Using p<sub>a</sub> = 1 − χ(𝒪<sub>C</sub>) makes the genus-degree formula (d−1)(d−2)/2 hold for singular plane curves too.

*Rules out counterexamples.* Rank \#10224. MSC 14H50 (Plane and space curves), 14H20. arXiv math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an integral projective curve C over an algebraically closed field, the arithmetic genus is 1 − χ(C,𝒪<sub>C</sub>), so it depends only on the cohomology of the structure sheaf. The geometric genus is the genus of the normalization.

**Problem.** An integral projective plane curve of degree d over an algebraically closed field has arithmetic genus (d−1)(d−2)/2. Its geometric genus is smaller whenever it is singular.

**How the definition helps.** The equation gives 0 → 𝒪(−d) → 𝒪 → 𝒪<sub>C</sub> → 0 on the plane, so χ(𝒪<sub>C</sub>) depends only on d and gives (d−1)(d−2)/2 (our own). At a singular point the normalization’s structure sheaf is strictly larger, and this extra length lowers the geometric genus (our own).

**Wikipedia:** [Genus–degree formula](https://en.wikipedia.org/wiki/Genus%E2%80%93degree_formula). It says: “If the curve is non-singular, then the geometric genus and the arithmetic genus are equal, but if the curve is singular, with only ordinary singularities, then the geometric genus is smaller.”

**Sources:** none listed.

### Reading elliptic points as ideal classes makes chord addition associative

**Remember:** Mapping affine points (x,y) to ideal classes (X − x, Y − y) inherits associativity straight from the ideal class group.

*True by definition.* Rank \#8255. MSC 14H52 (Elliptic curves), 13C20. arXiv cs.LO, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The class map of a Weierstrass elliptic curve over a field F sends each affine F-point (x,y) to the class of the ideal (X−x, Y−y). This class lies in the class group of the affine coordinate ring, the group of invertible fractional ideals modulo principal ones. The map sends the origin at infinity to the identity class.

**Problem.** The chord-and-tangent addition on the points of a Weierstrass elliptic curve over any field is associative, so the points form an abelian group.

**How the definition helps.** Points become elements of a known abelian group, so associativity carries over once the map is injective and turns addition of points into multiplication of classes. One lemma shows that the map turns chord-and-tangent addition into multiplication of classes. A second lemma shows that the map is injective, by a computation with norms and degrees that works in any characteristic (our own remark).

**Paper or page:** [An Elementary Formal Proof of the Group Law on Weierstrass Elliptic Curves in any Characteristic](https://arxiv.org/abs/2302.10640v2), [An Elementary Formal Proof of the Group Law on Weierstrass Elliptic Curves in any Characteristic](https://arxiv.org/abs/2302.10640v2). It says: “The function W(F) → Cl(F\[W\]) is injective.”

**Sources:**

- [An Elementary Formal Proof of the Group Law on Weierstrass Elliptic Curves in any Characteristic, arXiv:2302.10640 (2023)](https://arxiv.org/abs/2302.10640v2)

### Residue-field-weighted degree makes every principal divisor degree zero

**Remember:** Weighting divisor points by residue field degree \[κ(p):k\] forces every principal divisor to have total degree zero.

*True by definition.* Rank \#11020. MSC 14H05 (Algebraic functions and function fields in algebraic geometry), 14C20. arXiv math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let X be a regular projective curve over a field k: an integral scheme of dimension 1, projective over k, whose local rings at closed points are discrete valuation rings. A divisor on X is a finite integer sum D = ∑ n<sub>p</sub> p of closed points. The residue field κ(p) of a closed point is a finite extension of k, and the degree of the point p is \[κ(p) : k\]. The degree of D is deg D = ∑ n<sub>p</sub> · \[κ(p) : k\]. Over an algebraically closed field every closed point has degree 1, and deg D is the sum of the coefficients.

**Problem.** On a regular projective curve over a field k, the divisor of every nonzero rational function has degree zero. So a function has as many zeros as poles, counted with multiplicity and with the degrees of the points. Linearly equivalent divisors, which differ by the divisor of a function, have the same degree.

**How the definition helps.** The weights make every fibre of a map to the projective line count the same. A function f that is not algebraic over k is a finite morphism from X to ℙ¹ of some degree n, and div(f) is the fibre over 0 minus the fibre over ∞, each point counted with its ramification index e<sub>p</sub> (our own account). Over a point q, the fibre has degree ∑ e<sub>p</sub> · \[κ(p) : k\] = n · \[κ(q) : k\]. The points 0 and ∞ have degree 1, so both fibres have degree n. The work is this formula for a finite extension of discrete valuation rings (our own). A function that is algebraic over k has no zeros and no poles. Without the weights the theorem fails: on ℙ¹ over ℝ, the function x² + 1 has a simple zero at one point, with residue field ℂ, and a double pole at ∞ (our own).

**Wikipedia:** [Divisor (algebraic geometry)](https://en.wikipedia.org/wiki/Divisor_%28algebraic_geometry%29). It says: “If X is a projective curve over k, then the divisor of a nonzero rational function f on X has degree zero.”

**Sources:**

- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)

### Gonality stratifies algebraic curves by minimal degree of maps to ℙ¹

**Remember:** Defining gonality as the minimal degree of a nonconstant map C → ℙ¹ gives a birational invariant bounded above by ⌊(g+3)/2⌋.

*True by definition.* Rank \#11404. MSC 14H51 (Special divisors on curves (gonality, Brill-Noether theory)), 14H45. arXiv math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The gonality of an algebraic curve C over a field K is the minimum degree of a nonconstant rational map C → ℙ¹, equivalently the minimum degree \[K(C) : K(f)\] over nonconstant functions f ∈ K(C).

**Problem.** Over an algebraically closed field, gonality equals 1 iff g = 0, equals 2 for elliptic and hyperelliptic curves, equals 3 for trigonal curves, and satisfies the Brill–Noether upper bound gon(C) ≤ ⌊(g + 3)/2⌋ for every curve of genus g.

**How the definition helps.** Taking the minimum over all pencils g¹<sub>d</sub> produces a clean birational invariant that refines genus for g ≥ 3, and setting r = 1 in ρ(g, 1, d) ≥ 0 immediately yields the bound d ≤ ⌊(g + 3)/2⌋ (our own). The hard work is proving the general curve attains equality and connecting gonality to syzygies.

**Wikipedia:** [Gonality of an algebraic curve](https://en.wikipedia.org/wiki/Gonality_of_an_algebraic_curve). It says: “In mathematics, the gonality of an algebraic curve C is defined as the lowest degree of a nonconstant rational map from C to the projective line. In more algebraic terms, if C is defined over the field K and K(C) denotes the function field of C, then the gonality is the minimum value taken by the degrees of field extensions K(C)/K(f) of the function field over its subfields generated by single functions f.”

**Sources:**

- Arbarello, Cornalba, Griffiths, and Harris, Geometry of Algebraic Curves (1985)

### Degree-2 covers of ℙ¹ count hyperelliptic moduli as dimension 2g − 1

**Remember:** Specifying a hyperelliptic curve by 2g + 2 branch points modulo PGL₂ immediately fixes its moduli dimension at 2g − 1.

*True by definition.* Rank \#6080. MSC 14H45 (Special algebraic curves and curves of low genus), 14H10. arXiv math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A hyperelliptic curve of genus g ≥ 2 is a compact Riemann surface with a holomorphic map of degree two to the Riemann sphere. The other definition asks that the canonical map, which the holomorphic 1-forms define, is not an embedding.

**Problem.** The hyperelliptic curves of genus g form a set of dimension 2g − 1 in the moduli space of curves of genus g, which has dimension 3g − 3. So for g ≥ 3 a general curve is not hyperelliptic.

**How the definition helps.** A double cover of the sphere is determined by its branch points, and the Riemann–Hurwitz formula gives exactly 2g + 2 of them for genus g. The Möbius maps of the sphere, a group of dimension three, move the branch points without changing the curve, which leaves (2g + 2) − 3 parameters. With the canonical-map definition this count is not visible (our own). The work goes into the theorem that for g ≥ 2 the degree-two map of a hyperelliptic curve is unique up to Möbius maps of the sphere, so that different branch sets up to Möbius maps give different curves (our own).

**Wikipedia:** [Hyperelliptic curve](https://en.wikipedia.org/wiki/Hyperelliptic_curve). It says: “Counting constants, with n = 2g + 2, the collection of n points subject to the action of the automorphisms of the projective line has (2g + 2) − 3 degrees of freedom, which is less than 3g − 3, the number of moduli of a curve of genus g, unless g is 2.”

**Sources:** none listed.

### Testing only Higgs-invariant subbundles yields Hitchin's correspondence

**Remember:** Testing slope stability only on φ-invariant subbundles lets unstable bundles solve Hitchin's equations.

*Rules out counterexamples.* Rank \#9289. MSC 14H60 (Vector bundles on curves and their moduli), 53C07, 53D30. arXiv math.DG, math.AG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A Higgs bundle on a compact Riemann surface is a holomorphic bundle E with a holomorphic map φ: E → E ⊗ K, where K is the canonical bundle. It is stable when every nonzero proper subbundle F with φ(F) ⊂ F ⊗ K has smaller slope, degree over rank, than E. Polystable means a direct sum of stable Higgs bundles of equal slope.

**Problem.** Let (E,φ) be a degree-zero Higgs bundle on a compact Riemann surface. It is polystable exactly when a Hermitian metric solves Hitchin’s equations for its Chern connection and Higgs field.

**How the definition helps.** The Hitchin–Simpson correspondence uses exactly this invariant-subbundle slope test (our own). In genus at least two take L² = K and E = L ⊕ L⁻¹, with φ mapping L isomorphically onto L⁻¹ ⊗ K and killing L⁻¹. The only invariant line subbundle is L⁻¹, of negative degree, so (E,φ) is stable though L destabilizes E (our own).

**Paper or page:** [The Algebraic and Analytic Compactifications of the Hitchin Moduli Space](https://arxiv.org/abs/2304.08198), [The moduli space of solutions to the Extended Bogomolny equations on Σ×ℝ₊](https://arxiv.org/abs/2401.10999). It says: “A Higgs bundle (E,φ) is polystable if and only if there exists a Hermitian metric H such that the corresponding Chern connection A and Higgs field ϕ=φ+φ† solve the Hitchin equations”

**Sources:**

- [S. He, R. Mazzeo, X. Na and R. Wentworth, The Algebraic and Analytic Compactifications of the Hitchin Moduli Space, Moduli 1 (2024) e2](https://arxiv.org/abs/2304.08198)
- [N. J. Hitchin, The Self-Duality Equations on a Riemann Surface, Proceedings of the London Mathematical Society s3-55 (1987)](https://doi.org/10.1112/plms/s3-55.1.59)

### Taking the norm kernel builds the Prym variety of a curve cover

**Remember:** Taking the connected norm kernel of Jac(C₁) → Jac(C₂) gives the Prym variety, principally polarized for étale 2-covers.

*True by definition.* Rank \#8915. MSC 14H40 (Jacobians, Prym varieties), 14K05. arXiv math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a nonconstant morphism φ : C₁ → C₂ of smooth projective curves, the Prym variety of φ is the connected component of the identity in the kernel of the norm homomorphism Nm : Jac(C₁) → Jac(C₂).

**Problem.** For an unramified double cover of a genus-g curve, the Prym variety is an abelian variety of dimension g − 1 carrying a canonical principal polarization equal to half the restricted theta divisor.

**How the definition helps.** Isolating the identity component of ker(Nm) discards finite torsion and the pulled-back Jacobian Jac(C₂), cleanly leaving the complementary abelian factor (our own). The hard work is Mumford's theorem showing that the restricted principal polarization is divisible by 2 on the Prym variety.

**Wikipedia:** [Prym variety](https://en.wikipedia.org/wiki/Prym_variety). It says: “Given a non-constant morphism φ: C1 → C2 of algebraic curves, write Ji for the Jacobian variety of Ci. Then from φ construct the corresponding morphism ψ: J1 → J2, which can be defined on a divisor class D of degree zero by applying φ to each point of the divisor. This is a well-defined morphism, often called the norm homomorphism. Then the Prym variety of φ is the kernel of ψ. To qualify that somewhat, to get an abelian variety, the connected component of the identity of the reduced scheme underlying the kernel may be intended.”

**Sources:**

- Mumford, Prym Varieties I (1974)

### Castelnuovo's bound caps the genus of non-degenerate space curves in ℙⁿ

**Remember:** Non-degeneracy of a degree-d curve in ℙⁿ caps its genus at (n − 1)m(m − 1)/2 + mε, achieved on scrolls or Veronese.

*Makes the theorem clean to state or prove.* Rank \#13089. MSC 14H50 (Plane and space curves), 14H45. arXiv math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A curve C ⊂ ℙⁿ is non-degenerate if it is not contained in any hyperplane; a Castelnuovo curve is an irreducible non-degenerate curve of degree d in ℙⁿ attaining the maximal possible arithmetic genus.

**Problem.** Castelnuovo's theorem bounds the genus of any irreducible non-degenerate degree-d curve in ℙⁿ by g ≤ (n − 1)m(m − 1)/2 + mε, where d − 1 = m(n − 1) + ε (0 ≤ ε &lt; n − 1), and extremal curves lie on a rational normal scroll or the Veronese surface.

**How the definition helps.** Non-degeneracy guarantees general hyperplane sections are d points in uniform position in ℙ<sup>n−1</sup>, giving a sharp lower bound on the Hilbert function of the section that integrates to the genus cap (our own). The hard work is proving the uniform position lemma and classifying extremal scrolls.

**Wikipedia:** [Castelnuovo curve](https://en.wikipedia.org/wiki/Castelnuovo_curve). It says: “In algebraic geometry, a Castelnuovo curve, studied by Castelnuovo (1889), is a curve in projective space Pn of maximal genus g among irreducible non-degenerate curves of given degree d. Castelnuovo showed that the maximal genus is given by the Castelnuovo bound g≤(n−1)m(m−1)/2+mϵ where m and ε are the quotient and remainder when dividing d–1 by n–1.”

**Sources:**

- Arbarello, Cornalba, Griffiths, and Harris, Geometry of Algebraic Curves (1985)

### Dual graphs split a nodal curve's genus into component genera plus cycles

**Remember:** Turning components into vertices and nodes into edges makes a nodal curve's genus equal Σ g<sub>i</sub> + b₁(Γ).

*True by definition. Confidence: medium.* Rank \#6489. MSC 14H20 (Singularities of curves, local rings), 14H10, 11G20. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let k be an algebraically closed field. Let X be a connected semistable curve over k: a connected proper curve that is reduced and has only nodes, points where two smooth branches cross, as singular points. The dual graph Γ of X has one vertex for each irreducible component X<sub>i</sub> and one edge for each node. The edge joins the components that carry the two branches; it is a loop when both lie on one component. Label the vertex of X<sub>i</sub> by the genus g<sub>i</sub> of its normalization Y<sub>i</sub>, a smooth curve. If X has c components and d nodes, Γ has b = d − c + 1 independent cycles.

**Problem.** The arithmetic genus of X, the dimension of H¹(X, 𝒪), is g<sub>1</sub> + … + g<sub>c</sub> + b. More exactly, there is an exact sequence 0 → H¹(Γ, k) → H¹(X, 𝒪) → ⊕ H¹(Y<sub>i</sub>, 𝒪) → 0, where H¹(Γ, k) is the cohomology of the graph, of dimension b. For example, a cycle of n projective lines has genus 0 + 1 = 1, and two curves of genus 1 that cross at one point give genus 2.

**How the definition helps.** The graph is defined so that its cochain complex compares functions on the components at the nodes. Let ν: Y → X be the normalization, the disjoint union of the Y<sub>i</sub>. A function on Y comes from X exactly when it takes the same value at the two points over each node. So there is an exact sequence of sheaves 0 → 𝒪<sub>X</sub> → ν∗𝒪<sub>Y</sub> → ⊕ k → 0, with one copy of k at each node. On H⁰ the last map sends a function on the vertices to its differences along the edges: the cochain complex of Γ, with kernel k and cokernel H¹(Γ, k). As ν is finite, the long exact sequence gives the claim (our own account). The label must be the genus of the normalization: the nodal cubic has one vertex with label 0 and one loop.

**Wikipedia:** [Moduli of algebraic curves](https://en.wikipedia.org/wiki/Moduli_of_algebraic_curves). It says: “The total genus g is the sum of the g<sub>v</sub> plus the number of closed cycles in the graph.”

**Sources:**

- [Q. Liu, Algebraic Geometry and Arithmetic Curves, Oxford Graduate Texts in Mathematics 6, Oxford University Press, 2002](https://doi.org/10.1093/oso/9780198502845.001.0001)

### Reading theta parity as an Arf invariant counts even theta characteristics

**Remember:** Matching theta characteristics L² ≅ K with quadratic forms on H¹(C, ℤ/2) counts 2ᵍ⁻¹(2ᵍ + 1) even and 2ᵍ⁻¹(2ᵍ − 1) odd ones.

*True by definition. Confidence: medium.* Rank \#10869. MSC 14H42 (Theta functions and curves; Schottky problem), 57R15. arXiv math.AG, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A theta characteristic on a curve C of genus g is a line bundle L whose square is the canonical bundle. It is even or odd as dim H⁰(L) is even or odd. Each L gives a quadratic form q<sub>L</sub> on H¹(C, ℤ/2), and the Arf invariant of q<sub>L</sub> is the value q<sub>L</sub> takes on most vectors.

**Problem.** A compact Riemann surface of genus g has exactly 2ᵍ⁻¹(2ᵍ + 1) even and 2ᵍ⁻¹(2ᵍ − 1) odd theta characteristics.

**How the definition helps.** The theorem of Atiyah and Mumford says that the parity of L equals the Arf invariant of q<sub>L</sub>, so the count becomes a count of quadratic forms. The forms q<sub>L</sub> are exactly the quadratic forms on H¹(C, ℤ/2) whose bilinear form is the intersection form, a symplectic form in dimension 2g (our own). An induction on g, splitting off one hyperbolic plane at a time, gives 2ᵍ⁻¹(2ᵍ + 1) such forms of Arf invariant zero (our own).

**Wikipedia:** [Theta characteristic](https://en.wikipedia.org/wiki/Theta_characteristic). It says: “It turns out that on C there are 2ᵍ⁻¹(2ᵍ + 1) even and 2ᵍ⁻¹(2ᵍ − 1) odd theta characteristics.”

**Sources:**

- [D. Mumford, Theta characteristics of an algebraic curve, Ann. Sci. École Norm. Sup. (4) 4 (1971) 181–192](https://doi.org/10.24033/asens.1209)

### The Hasse invariant makes supersingularity one polynomial equation

**Remember:** Defining the Hasse invariant as Frobenius's scalar on H¹(E, 𝒪) reduces supersingularity to one polynomial vanishing.

*True by definition.* Rank \#11484. MSC 14H52 (Elliptic curves), 11G20, 14G17. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let E be an elliptic curve over a field k of characteristic p. The cohomology group H¹(E, O) of the sheaf O of functions on E is a line over k, a vector space of dimension 1. The pth power map on functions gives a map F\* of this line with F\*(av) = aᵖF\*(v). Choose a basis vector v. Then F\*(v) = Av for one number A, the Hasse invariant. The vector cv gives c<sup>p−1</sup>A in place of A, so only the statement A = 0 is independent of v. The curve E is supersingular, which means that it has no point of order p over the algebraic closure, exactly when A = 0.

**Problem.** Let E be the plane cubic curve f(x, y, z) = 0. Then E is supersingular if and only if the coefficient of (xyz)<sup>p−1</sup> in f<sup>p−1</sup> is zero. For the curve y² = x(x − 1)(x − λ) with p odd, this says that the sum of C(n, i)²λⁱ over 0 ≤ i ≤ n is zero, where n = (p − 1)/2 and C(n, i) is the binomial coefficient. So at most (p − 1)/2 values of λ give a supersingular curve.

**How the definition helps.** A map of a line is one number, so the definition makes supersingularity one equation, and the equation can be computed. For a plane cubic, the line H¹(E, O) is the same as the cohomology group H² of the plane with coefficients in the sheaf O(−3), and this group is spanned by the class of 1/(xyz) (our own account of Hartshorne's proof). The pth power map on E lifts to the map that sends g to f<sup>p−1</sup>gᵖ. It sends 1/(xyz) to f<sup>p−1</sup>/(xyz)ᵖ. In this cohomology group only the monomial (xyz)<sup>p−1</sup> of f<sup>p−1</sup> gives a nonzero class, so A is its coefficient (our own). The work is the proof that A = 0 exactly when E has no point of order p. It uses that the dual of the Frobenius map is separable exactly when A is not zero (our own).

**Wikipedia:** [Hasse–Witt matrix](https://en.wikipedia.org/wiki/Hasse%E2%80%93Witt_matrix). It says: “For a plane curve defined by a cubic f(X,Y,Z) = 0, the Hasse invariant is zero if and only if the coefficient of (XYZ)<sup>p−1</sup> in f<sup>p−1</sup> is zero.”

**Sources:**

- [R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977](https://doi.org/10.1007/978-1-4757-3849-0)
- [J. H. Silverman, The Arithmetic of Elliptic Curves, 2nd edition, Graduate Texts in Mathematics 106, Springer, 2009](https://doi.org/10.1007/978-0-387-09494-6)

### Curves of genus ≥ 1 have a unique minimal regular model over a DVR

**Remember:** Forbidding contractible (−1)-curves in the special fiber yields a unique minimal regular proper model whenever g ≥ 1.

*Makes the theorem clean to state or prove.* Rank \#10426. MSC 14H25 (Arithmetic ground fields for curves), 14E30, 11G20. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let R be a discrete valuation ring with fraction field K and uniformizer π. Let C be a smooth projective curve over K with H⁰(C, 𝒪) = K. A regular proper model of C is a regular scheme, proper and flat over R, with generic fibre C. A morphism of models is a morphism over R that is the identity on C. An exceptional curve is a curve in the special fibre that a morphism of models contracts to a regular point. A regular proper model is relatively minimal if it has no exceptional curve, and minimal if every regular proper model maps to it. The Stacks Project calls the first a minimal model.

**Problem.** Every regular proper model maps to a relatively minimal one. If C has genus at least 1, the relatively minimal model is unique up to isomorphism, and it is minimal, so its special fibre depends only on C. In genus 0 this fails. ℙ¹ over R with coordinate t and ℙ¹ over R with coordinate t/π are two relatively minimal models of the projective line over K, and the identity of the generic fibre extends to a morphism in neither direction.

**How the definition helps.** The two definitions separate two questions: can more be contracted, and does the order of the contractions matter? Given a regular proper model, which exists by resolution of singularities, existence is short. Contract exceptional curves one at a time by Castelnuovo's criterion; each step removes a component of the special fibre. The work is in uniqueness (Stacks, Lemmas 55.10.1 and 55.10.2). If two relatively minimal models differ, a regular model that maps to both has two exceptional curves that meet, and then C has genus 0 (Stacks, Lemma 55.9.11). The conic xy = πz² in ℙ² over R is this case: contracting either line gives one of the two models above (Stacks, Example 55.10.3).

**Paper or page:** [Semistable Reduction, Lemma 55.10.1](https://stacks.math.columbia.edu/tag/0C6B), [Semistable Reduction, Lemma 55.10.2](https://stacks.math.columbia.edu/tag/0C9Z), [Semistable Reduction, Example 55.10.3](https://stacks.math.columbia.edu/tag/0CA0), [Semistable Reduction, Lemma 55.9.11](https://stacks.math.columbia.edu/tag/0C6A). It says: “Let C be a smooth projective curve over K with H⁰(C, 𝒪<sub>C</sub>) = K and genus &gt; 0. There is a unique minimal model for C.”

**Sources:**

- [S. Lichtenbaum, Curves over discrete valuation rings, American Journal of Mathematics 90 (1968), starting on page 380](https://doi.org/10.2307/2373535)
- [T. Chinburg, Minimal models for curves over Dedekind rings, in: G. Cornell and J. H. Silverman (editors), Arithmetic Geometry, Springer, 1986, 309–326](https://doi.org/10.1007/978-1-4613-8655-1_13)

### Purely inseparable \[p\] forces every supersingular j-invariant into 𝔽<sub>p²</sub>

**Remember:** Defining supersingular elliptic curves by trivial p-torsion makes \[p\] factor through F², pinning j(E) inside 𝔽<sub>p²</sub>.

*True by definition.* Rank \#9898. MSC 14H52 (Elliptic curves), 11G20, 14K10. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let A be an abelian variety of dimension g over an algebraically closed field of characteristic p. It is ordinary if it has pᵍ points of order dividing p, the largest possible number. An elliptic curve E is supersingular if it has no point of order p. This is the same as to say that multiplication by p on E is purely inseparable: it is one-to-one on points. An abelian variety is supersingular if it is isogenous to a product of supersingular elliptic curves, that is, joined to the product by a surjective homomorphism with finite kernel. An elliptic curve is ordinary or supersingular, but an abelian variety of dimension 2 or more can be neither.

**Problem.** The j-invariant is the number that classifies elliptic curves up to isomorphism over the algebraic closure. The j-invariant of every supersingular elliptic curve in characteristic p lies in the field 𝔽<sub>p²</sub> with p² elements. So there are at most p² supersingular elliptic curves up to isomorphism over the algebraic closure, while there are infinitely many ordinary ones.

**How the definition helps.** With this definition the proof compares two maps of degree p². The Frobenius map F raises the coordinates of a point to the pth power. It maps E to the curve E<sup>(p)</sup> whose equation has the coefficients of E raised to the pth power. A purely inseparable map of degree p² that starts at E is F applied twice, followed by an isomorphism (our own, a standard fact on curves). Multiplication by p has degree p² and ends at E. So E is isomorphic to the curve whose coefficients are those of E raised to the power p², and j(E) equals its own power p². The elements of the algebraic closure with this property are the p² elements of 𝔽<sub>p²</sub>. The work is to show that the definitions of supersingular agree, which uses the factorization of multiplication by p as F followed by its dual map (our own).

**Wikipedia:** [Supersingular elliptic curve](https://en.wikipedia.org/wiki/Supersingular_elliptic_curve). It says: “All supersingular j-invariants in characteristic p lie in the finite field 𝔽<sub>p²</sub>.”

**Sources:**

- [M. Deuring, Die Typen der Multiplikatorenringe elliptischer Funktionenkörper, Abh. Math. Sem. Univ. Hamburg 14 (1941)](https://doi.org/10.1007/BF02940746)
- [J. H. Silverman, The Arithmetic of Elliptic Curves, 2nd edition, Graduate Texts in Mathematics 106, Springer, 2009](https://doi.org/10.1007/978-0-387-09494-6)

### Allowing nodal special fibers gives every curve semistable reduction

**Remember:** Allowing ordinary nodes in the special fiber lets every curve attain semistable reduction after base change.

*Makes the theorem clean to state or prove.* Rank \#8404. MSC 14H25 (Arithmetic ground fields for curves), 11G20, 14D06. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A proper curve over a discrete valuation ring R has semistable reduction if its geometric special fiber is reduced with at worst ordinary double points (nodes).

**Problem.** Deligne–Mumford semistable reduction theorem: every smooth proper curve over Frac(R) acquires semistable reduction after passing to a finite separable field extension.

**How the definition helps.** The definition allows the mildest singular points that cannot be avoided, so a theorem with no exceptions becomes possible. The proof is deep. Deligne and Mumford reduce it to Grothendieck's semistable reduction theorem for the Jacobian of C. The Stacks Project follows Artin and Winters, who study the special fibre of a regular model (Theorem 55.18.1). The example is our own. The closure of y² = x³ + p in the projective plane over ℤₚ is regular: x and y generate the maximal ideal at the cusp of the special fibre, which is smooth elsewhere. That fibre is one cuspidal cubic and contains no exceptional curve, so the model is minimal. By Stacks, Lemma 55.14.5, semistable reduction would force every minimal model to have only nodes.

**Wikipedia:** [Semistable reduction theorem](https://en.wikipedia.org/wiki/Semistable_reduction_theorem). It says: “The important semistable reduction theorem for algebraic curves was first proved by Deligne and Mumford.”

**Paper or page:** [Semistable Reduction, Theorem 55.18.1](https://stacks.math.columbia.edu/tag/0CDN), [Semistable Reduction, Definition 55.14.6](https://stacks.math.columbia.edu/tag/0CDH), [Semistable Reduction, Lemma 55.14.5](https://stacks.math.columbia.edu/tag/0CDG). It says: “Then there exists an extension of discrete valuation rings R ⊂ R′ which induces a finite separable extension of fraction fields K′/K such that C<sub>K′</sub> has semistable reduction.”

**Sources:**

- [P. Deligne and D. Mumford, The irreducibility of the space of curves of given genus, Publications Mathématiques de l'IHÉS 36 (1969) 75–109](https://doi.org/10.1007/BF02684599)
- [M. Artin and G. Winters, Degenerate fibres and stable reduction of curves, Topology 10 (1971) 373–383](https://doi.org/10.1016/0040-9383(71)90028-0)

### Tame covers obey Riemann–Hurwitz, ruling out tame covers of 𝔸¹ in char p

**Remember:** Forbidding ramification indices divisible by p restores Riemann–Hurwitz, proving 𝔸¹ has trivial tame fundamental group.

*Rules out counterexamples.* Rank \#9345. MSC 14H30 (Coverings of curves, fundamental group), 14F35, 14G17. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let k be an algebraically closed field of characteristic p &gt; 0, X a smooth projective curve over k, and U the complement of finitely many points. A connected finite étale cover V → U of degree n extends to a map Y → X of smooth projective curves. A point y of Y over a missing point has a ramification index e<sub>y</sub>, the order to which a local coordinate at the missing point vanishes at y. The cover is tame if no e<sub>y</sub> is divisible by p. The tame fundamental group of U is the quotient of π₁(U) that classifies the tame covers.

**Problem.** The tame fundamental group of the affine line over k is trivial: the affine line has no connected tame cover of degree n &gt; 1. Its full π₁ is large. The equation yᵖ − y = x gives a connected étale cover of degree p (Artin–Schreier), wild at ∞. The covers yᵖ − y = xᵐ, for m ≥ 1 prime to p, are infinitely many different covers with group ℤ/p, so π₁ is not topologically finitely generated.

**How the definition helps.** For a tame cover the Riemann–Hurwitz formula has its classical form: 2g(Y) − 2 = n(2g(X) − 2) + ∑ (e<sub>y</sub> − 1). Here X is the projective line, g(X) = 0, and the only missing point is ∞. With r points over ∞, the e<sub>y</sub> add up to n, so 2g(Y) − 2 = −2n + n − r. The left side is at least −2 and r ≥ 1, so n = 1 (our own account). At a wild point the term is larger: for yᵖ − y = x, Y is the y-line, n = p, r = 1, and the term at ∞ is 2p − 2 (our own). The work is the Riemann–Hurwitz formula with its wild term.

**Wikipedia:** [Étale fundamental group](https://en.wikipedia.org/wiki/%C3%89tale_fundamental_group). It says: “The tame fundamental group of some scheme U is a quotient of the usual fundamental group of U which takes into account only covers that are tamely ramified along D, where X is some compactification and D is the complement of U in X. For example, the tame fundamental group of the affine line is zero.”

**Sources:**

- [A. Grothendieck and M. Raynaud, Revêtements étales et groupe fondamental (SGA 1), Lecture Notes in Mathematics 224, Springer, 1971](https://doi.org/10.1007/BFb0058656)

### Generalized Jacobians turn nodal cubics into 𝔾ₘ and cuspidal into 𝔾ₐ

**Remember:** Taking Pic⁰(C) of multidegree-0 line bundles on singular curves yields 𝔾ₘ for a nodal cubic and 𝔾ₐ for a cuspidal cubic.

*True by definition.* Rank \#12580. MSC 14H40 (Jacobians, Prym varieties), 14K30, 14H20. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let C be a reduced, connected, projective curve over an algebraically closed field k, possibly singular. Pic(C) is the group of line bundles on C up to isomorphism, and Pic⁰(C) is the subgroup of those of degree 0 on every irreducible component. The generalized Jacobian of C is Pic⁰(C) with its structure of a connected commutative algebraic group. For a smooth curve it is the Jacobian, an abelian variety (a proper connected group variety).

**Problem.** Let C′ → C be the normalization. If the only singular points of C are nodes (ordinary double points), then Pic⁰(C) is an extension of the abelian variety Pic⁰(C′) by a torus of dimension δ − c + 1, a product of copies of the multiplicative group 𝔾ₘ. Here C has δ nodes and c irreducible components. For the nodal cubic y² = x³ + x² (characteristic not 2), C′ is the projective line and Pic⁰(C) ≅ 𝔾ₘ. For the cuspidal cubic y² = x³, Pic⁰(C) ≅ 𝔾ₐ, the additive group.

**How the definition helps.** Pic(C) is H¹ of the sheaf of invertible functions, so the computation is one exact sequence (our own account; the quoted lemmas do one node and one cusp). Rosenlicht built these groups in another way, from a smooth curve and a modulus. An invertible function on C near a node is an invertible function on C′ with the same value at the two points above the node. So the quotient of the two sheaves is a copy of k<sup>×</sup> at each node, and cohomology gives 1 → k<sup>×</sup> → (k<sup>×</sup>)ᶜ → (k<sup>×</sup>)<sup>δ</sup> → Pic(C) → Pic(C′) → 0. The image of (k<sup>×</sup>)ᶜ has dimension c − 1, which leaves a torus of dimension δ − c + 1. For the nodal cubic, δ = c = 1, so Pic⁰(C) = k<sup>×</sup>. At a cusp the condition is that the derivative of the function at the point is 0, the quotient is (k, +), and Pic⁰(C) = k. The work is to construct the Picard scheme, which makes these isomorphisms of algebraic groups.

**Wikipedia:** [Generalized Jacobian](https://en.wikipedia.org/wiki/Generalized_Jacobian). It says: “Generalized Jacobians of a curve are extensions of the Jacobian of the curve by a commutative affine algebraic group, giving nontrivial examples of Chevalley's structure theorem.”

**Paper or page:** [Algebraic Curves, Lemma 53.15.5](https://stacks.math.columbia.edu/tag/0C1M), [Algebraic Curves, Lemma 53.15.6](https://stacks.math.columbia.edu/tag/0C1N). It says: “If f : X′ → X is the glueing of two points a, b as in Example 53.15.2, then there is an exact sequence k<sup>\*</sup> → Pic(X) → Pic(X′) → 0. The first map is zero if a and b are on different connected components of X′ and injective if X′ is proper and a and b are on the same connected component of X′.”

**Sources:**

- [M. Rosenlicht, Generalized Jacobian varieties, Annals of Mathematics 59 (1954), first page 505](https://doi.org/10.2307/1969715)
- [J.-P. Serre, Algebraic Groups and Class Fields, Graduate Texts in Mathematics 117, Springer, 1988](https://doi.org/10.1007/978-1-4612-1035-1)

### Translation-defined Weil pairings map n-torsion into nth roots of unity

**Remember:** Evaluating rational functions for n-torsion divisors gives a nondegenerate alternating pairing into μₙ.

*True by definition.* Rank \#11469. MSC 14H52 (Elliptic curves), 14K05. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let n be invertible in the field, and let P and Q be geometric n-torsion points of an elliptic curve. Choose a function F with divisor \[n\]\*((P)−(O)), the pullback of (P)−(O) under multiplication by n. The Weil pairing of P and Q is the ratio F(X+Q)/F(X), which does not depend on the point X.

**Problem.** The Weil pairing of two n-torsion points P and Q is an nth root of unity.

**How the definition helps.** The ratio is constant in X because translation by Q preserves the pulled-back divisor (our own). Multiplying the ratio over X, X+Q, …, X+(n−1)Q gives F(X+nQ)/F(X), which is the nth power of the constant (our own). Since nQ = O, this equals one (our own).

**Wikipedia:** [Weil pairing](https://en.wikipedia.org/wiki/Weil_pairing). It says: “then by construction G has the same divisor”

**Sources:**

- [Joseph H. Silverman, The Arithmetic of Elliptic Curves, Chapter III, §8 (2009)](https://doi.org/10.1007/978-0-387-09494-6)

### Vanishing first Chern class guarantees a unique Ricci-flat Kähler metric

**Remember:** Vanishing c₁(X) = 0 on a compact Kähler manifold guarantees a unique Ricci-flat Kähler metric per Kähler class.

*Makes the theorem clean to state or prove.* Rank \#479. MSC 14J32 (Calabi-Yau manifolds (algebro-geometric aspects)), 32Q25, 53C25. arXiv math.AG, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Calabi–Yau manifold is a compact Kähler manifold with vanishing real first Chern class c₁(X) = 0 (often also requiring trivial canonical bundle ω<sub>X</sub> ≅ 𝒪<sub>X</sub> and finite fundamental group).

**Problem.** Yau's proof of the Calabi conjecture shows that every compact Kähler manifold with c₁(X) = 0 admits a unique Ricci-flat Kähler metric in each Kähler class, giving SU(n) holonomy and the Beauville–Bogomolov splitting up to finite étale cover.

**How the definition helps.** Because the Ricci form represents 2π c₁(X), vanishing c₁(X) = 0 removes the sole cohomological obstruction to solving for a Ricci-flat Kähler potential (our own). The hard work is Yau's a priori C⁰, C², and C³ estimates solving the nonlinear complex Monge–Ampère equation.

**Wikipedia:** [Calabi–Yau manifold](https://en.wikipedia.org/wiki/Calabi%E2%80%93Yau_manifold). It says: “Their name was coined by Candelas et al. (1985), after Eugenio Calabi (1954, 1957), who first conjectured that compact complex manifolds of Kähler type with vanishing first Chern class always admit Ricci-flat Kähler metrics, and Shing-Tung Yau (1978), who proved the Calabi conjecture.”

**Sources:**

- Yau, On the Ricci curvature of a compact Kähler manifold and the complex Monge–Ampère equation I (1978)

### Kodaira vanishing kills Hⁱ(X, K<sub>X</sub> ⊗ L) for every ample bundle in char 0

**Remember:** Twisting an ample bundle L by K<sub>X</sub> kills all Hⁱ(K<sub>X</sub> ⊗ L) for i &gt; 0 in char 0, reducing h⁰ directly to χ.

*Makes the theorem clean to state or prove.* Rank \#2082. MSC 14J40 (n-folds (n&gt;4)), 14F17, 32L20. arXiv math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a smooth projective variety X of dimension n over ℂ with canonical bundle K<sub>X</sub>, an ample line bundle L admits a smooth Hermitian metric of strictly positive curvature.

**Problem.** Kodaira's vanishing theorem states that Hⁱ(X, K<sub>X</sub> ⊗ L) = 0 for all i &gt; 0 and every ample line bundle L on a smooth complex projective n-fold, making h⁰(K<sub>X</sub> ⊗ L) = χ(K<sub>X</sub> ⊗ L) directly computable by Hirzebruch–Riemann–Roch.

**How the definition helps.** Adding K<sub>X</sub> cancels the Ricci curvature term in the Bochner–Kodaira–Nakano identity, leaving a strictly positive curvature operator that forces harmonic (n, i)-forms with values in L to vanish for i &gt; 0 (our own). The hard work is establishing the Kähler identities or Deligne–Illusie's algebraic reduction to char p.

**Wikipedia:** [Kodaira vanishing theorem](https://en.wikipedia.org/wiki/Kodaira_vanishing_theorem). It says: “In mathematics, the Kodaira vanishing theorem is a basic result of complex manifold theory and complex algebraic geometry, describing general conditions under which sheaf cohomology groups with indices q &gt; 0 are automatically zero. The implications for the group with index q = 0 is usually that its dimension — the number of independent global sections — coincides with a holomorphic Euler characteristic that can be computed using the Hirzebruch–Riemann–Roch theorem.”

**Sources:**

- Lazarsfeld, Positivity in Algebraic Geometry I (2004)

### The Lefschetz hyperplane theorem matches cohomology below middle dimension

**Remember:** Cutting an n-fold X by an ample hypersurface Y leaves an affine complement X \\ Y, forcing Hᵏ(X) ≅ Hᵏ(Y) for all k &lt; n − 1.

*Makes the theorem clean to state or prove.* Rank \#1208. MSC 14J70 (Hypersurfaces and algebraic geometry), 14F25, 32Q55. arXiv math.AG, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An ample hypersurface section Y ⊂ X of a smooth n-dimensional projective variety X is the zero locus of a section of an ample line bundle, so its complement U = X \\ Y is an affine variety.

**Problem.** The Lefschetz hyperplane theorem states that the inclusion Y ↪︎ X induces isomorphisms on π<sub>k</sub>, H<sub>k</sub>, and Hᵏ for k &lt; n − 1 and surjection (resp. injection) at k = n − 1, immediately proving smooth hypersurfaces of dim ≥ 3 have Pic(Y) ≅ ℤ.

**How the definition helps.** Because the complement X \\ Y is an n-dimensional affine manifold, Morse theory (Andreotti–Frankel) gives it the homotopy type of an n-dimensional CW complex, vanishing all relative cohomology in low degrees (our own). The hard work is constructing a strictly plurisubharmonic Morse exhaustion on affine space or Artin's étale vanishing.

**Wikipedia:** [Lefschetz hyperplane theorem](https://en.wikipedia.org/wiki/Lefschetz_hyperplane_theorem). It says: “More precisely, the theorem says that for a variety X embedded in projective space and a hyperplane section Y, the homology, cohomology, and homotopy groups of X determine those of Y.”

**Sources:**

- Milnor, Morse Theory (1963)

### The adjunction formula computes a hypersurface's canonical bundle directly

**Remember:** Taking determinants of the conormal sequence yields K<sub>D</sub> = (K<sub>X</sub> + D)\|<sub>D</sub>, giving 2g − 2 = C·(C + K<sub>S</sub>) on surfaces.

*Makes the theorem clean to state or prove.* Rank \#2806. MSC 14J25 (Special surfaces), 14J70, 14C20. arXiv math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a smooth hypersurface D in a smooth variety X, the adjunction formula expresses the canonical bundle of D as ω<sub>D</sub> ≅ (ω<sub>X</sub> ⊗ 𝒪<sub>X</sub>(D))\|<sub>D</sub>, or K<sub>D</sub> = (K<sub>X</sub> + D)\|<sub>D</sub> in divisor classes.

**Problem.** On a smooth projective surface S, adjunction gives 2p<sub>a</sub>(C) − 2 = C · (C + K<sub>S</sub>) for every curve C ⊂ S, and for a degree-d hypersurface X ⊂ ℙⁿ it immediately yields ω<sub>X</sub> ≅ 𝒪<sub>X</sub>(d − n − 1).

**How the definition helps.** Taking top exterior powers of the conormal exact sequence 0 → 𝒪<sub>D</sub>(−D) → Ω¹<sub>X</sub>\|<sub>D</sub> → Ω¹<sub>D</sub> → 0 shifts ω<sub>X</sub> by the normal bundle 𝒪<sub>D</sub>(D) in one line (our own). The hard work is establishing the conormal sequence and extending it to singular divisors via dualizing sheaves.

**Wikipedia:** [Adjunction formula](https://en.wikipedia.org/wiki/Adjunction_formula). It says: “Given a smooth degree d hypersurface i:X↪︎ℙSn we can compute its canonical and anti-canonical bundles using the adjunction formula. This reads asωX≅i∗ωℙn⊗𝒪X(d)which is isomorphic to 𝒪X(−n−1+d).”

**Sources:**

- Hartshorne, Algebraic Geometry (1977)

### Nef canonical class defines minimal models across higher dimensions

**Remember:** Requiring K<sub>X</sub> · C ≥ 0 for every curve C generalizes minimal surfaces to all dimensions, unique for κ ≥ 0 surfaces.

*Makes the theorem clean to state or prove.* Rank \#2982. MSC 14J10 (Families, moduli, classification: algebraic theory), 14E30. arXiv math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A projective variety X (with mild terminal singularities) is a minimal model if its canonical divisor K<sub>X</sub> is nef, meaning K<sub>X</sub> · C ≥ 0 for every irreducible curve C ⊂ X.

**Problem.** Every smooth projective surface with Kodaira dimension κ ≥ 0 has a unique minimal model with nef K<sub>X</sub>, and the minimal model program predicts that every non-uniruled variety is birational to a minimal model.

**How the definition helps.** Replacing 'no (−1)-curves' with the intersection inequality K<sub>X</sub> · C ≥ 0 cleanly captures minimality in every dimension and interfaces directly with Mori's cone theorem (our own). The hard work is constructing flips and proving termination to reach nef K<sub>X</sub> in dimension ≥ 3.

**Wikipedia:** [Minimal model program](https://en.wikipedia.org/wiki/Minimal_model_program). It says: “κ(X)⩾0. We want to find X′ birational to X, with the canonical class KX′ nef. In this case, X′ is a minimal model for X.”

**Sources:**

- Kollár and Mori, Birational Geometry of Algebraic Varieties (1998)

### Castelnuovo's criterion characterizes rational surfaces by q = P₂ = 0

**Remember:** Checking P₂ = 0 instead of just p<sub>g</sub> = 0 excludes Enriques surfaces, making q = P₂ = 0 an exact criterion for rationality.

*Rules out counterexamples.* Rank \#3381. MSC 14J26 (Rational and ruled surfaces), 14E08. arXiv math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A smooth projective surface S is rational if it is birational to ℙ²; its irregularity is q = h¹(𝒪<sub>S</sub>) and its second plurigenus is P₂ = h⁰(S, 𝒪(2K<sub>S</sub>)).

**Problem.** Castelnuovo's rationality criterion states that a smooth projective surface over an algebraically closed field is rational if and only if q = 0 and P₂ = 0, immediately implying every unirational complex surface is rational.

**How the definition helps.** Requiring the second plurigenus P₂ = 0 rather than merely p<sub>g</sub> = 0 rules out Enriques and Godeaux surfaces (which have q = p<sub>g</sub> = 0 but P₂ &gt; 0), pinning down rationality by two computable birational invariants (our own). The hard work is constructing a pencil of rational curves using adjunction termination and Zariski's char-p proof.

**Wikipedia:** [Rational surface](https://en.wikipedia.org/wiki/Rational_surface). It says: “Guido Castelnuovo proved that any complex surface such that q and P2 (the irregularity and second plurigenus) both vanish is rational. This is used in the Enriques–Kodaira classification to identify the rational surfaces. Zariski (1958) proved that Castelnuovo's theorem also holds over fields of positive characteristic.”

**Sources:**

- Beauville, Complex Algebraic Surfaces (1996)

### Bogomolov–Miyaoka–Yau caps c₁² ≤ 3c₂ on surfaces of general type

**Remember:** Bounding Chern numbers by c₁² ≤ 3c₂ on minimal general-type surfaces forces equality iff the surface is a ball quotient.

*Makes the theorem clean to state or prove.* Rank \#2558. MSC 14J29 (Surfaces of general type), 32Q20, 32J15. arXiv math.AG, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A minimal surface of general type is a smooth minimal projective surface with Kodaira dimension κ(S) = 2 (equivalently K<sub>S</sub> nef and K<sub>S</sub>² &gt; 0), with Chern numbers c₁² = K<sub>S</sub>² and c₂ = e(S).

**Problem.** The Bogomolov–Miyaoka–Yau inequality states that every minimal complex surface of general type satisfies c₁² ≤ 3c₂, with equality if and only if the surface is a quotient of the complex 2-ball by a cocompact discrete subgroup of PU(2, 1).

**How the definition helps.** Expressing the curvature norm squared of a Kähler–Einstein metric (or Bogomolov's tangent-bundle stability) directly yields the non-negativity of 3c₂ − c₁², with zero curvature anomaly iff constant holomorphic sectional curvature (our own). The hard work is Yau's solution of the complex Monge–Ampère equation or Miyaoka's algebraic-geometric semistability bound.

**Wikipedia:** [Bogomolov–Miyaoka–Yau inequality](https://en.wikipedia.org/wiki/Bogomolov%E2%80%93Miyaoka%E2%80%93Yau_inequality). It says: “In mathematics, the Bogomolov–Miyaoka–Yau inequality is the inequality c12≤3c2 between Chern numbers of compact complex surfaces of general type. Its major interest is the way it restricts the possible topological types of the underlying real 4-manifold. It was proved independently by Shing-Tung Yau (1977, 1978) and Yoichi Miyaoka (1977)”

**Sources:**

- Yau, Calabi's conjecture and some new results in algebraic geometry (1977)

### Noether's formula links χ(𝒪<sub>S</sub>), K<sub>S</sub>², and topological Euler characteristic

**Remember:** Evaluating Hirzebruch–Riemann–Roch at 𝒪<sub>S</sub> gives 12 χ(𝒪<sub>S</sub>) = K<sub>S</sub>² + c₂(S), forcing 12 \| (K<sub>S</sub>² + e(S)).

*Makes the theorem clean to state or prove.* Rank \#3485. MSC 14J25 (Special surfaces), 14C40. arXiv math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a smooth projective surface S, Noether's formula expresses the holomorphic Euler characteristic χ(𝒪<sub>S</sub>) = 1 − q + p<sub>g</sub> in terms of the canonical self-intersection K<sub>S</sub>² = c₁(S)² and topological Euler characteristic e(S) = c₂(S).

**Problem.** Every smooth projective surface satisfies Noether's formula χ(𝒪<sub>S</sub>) = (K<sub>S</sub>² + c₂(S))/12, giving an exact divisibility constraint on Chern numbers and simplifying surface Riemann–Roch to χ(D) = χ(𝒪<sub>S</sub>) + D·(D − K<sub>S</sub>)/2.

**How the definition helps.** Evaluating the degree-2 Todd class (c₁² + c₂)/12 turns the analytic Euler characteristic into a pure topological-intersection identity (our own). The hard work is proving Hirzebruch–Riemann–Roch (or classically tracing blow-up invariance and Lefschetz pencils).

**Wikipedia:** [Riemann–Roch theorem for surfaces](https://en.wikipedia.org/wiki/Riemann%E2%80%93Roch_theorem_for_surfaces). It says: “Noether's formula states that χ=c12+c212=(K.K)+e12 where χ=χ(0) is the holomorphic Euler characteristic, c12 = (K.K) is a Chern number and the self-intersection number of the canonical class K, and e = c2 is the topological Euler characteristic.”

**Sources:**

- Griffiths and Harris, Principles of Algebraic Geometry (1978)

### Ample anticanonical bundle classifies smooth del Pezzo surfaces by degree 1..9

**Remember:** Ample −K<sub>X</sub> bounds degree d = K² ∈ \[1, 9\], classifying smooth del Pezzo surfaces as ℙ¹×ℙ¹ or Bl<sub>r</sub>(ℙ²) for r ≤ 8.

*True by definition.* Rank \#6785. MSC 14J26 (Rational and ruled surfaces), 14J45. arXiv math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A smooth del Pezzo surface is a smooth projective surface X with ample anticanonical divisor −K<sub>X</sub>, and its degree is the self-intersection number d = K<sub>X</sub>².

**Problem.** Over an algebraically closed field, every smooth del Pezzo surface has 1 ≤ d ≤ 9 and is isomorphic either to ℙ¹ × ℙ¹ (d = 8) or to ℙ² blown up at 9 − d points in general position, with only finitely many (−1)-curves matching E<sub>r</sub> root systems.

**How the definition helps.** Ample −K<sub>X</sub> forces K<sub>X</sub>² &gt; 0 and bounds every irreducible curve's self-intersection below by −1 via adjunction, so blowing down (−1)-curves climbs straight to ℙ² or ℙ¹ × ℙ¹ (our own). The hard work is characterizing the general-position condition on up to 8 points and matching the (−1)-curves with Weyl groups.

**Wikipedia:** [Del Pezzo surface](https://en.wikipedia.org/wiki/Del_Pezzo_surface). It says: “A del Pezzo surface is a complete non-singular surface with ample anticanonical bundle. The degree d of a del Pezzo surface X is by definition the self intersection number (K, K) of its canonical class K. Any curve on a del Pezzo surface has self intersection number at least −1. The blowdown of any (−1)-curve on a del Pezzo surface is a del Pezzo surface of degree 1 more.”

**Sources:**

- Manin, Cubic Forms (1986)

### Minimality forces singular elliptic fibers into Kodaira's affine ADE list

**Remember:** Forbidding (−1)-curves in an elliptic fibration makes fiber matrices affine ADE Cartan matrices, giving Kodaira's list.

*Rules out counterexamples.* Rank \#6021. MSC 14J27 (Elliptic surfaces, elliptic or Calabi-Yau fibrations), 14D06, 32J15. arXiv math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A relatively minimal elliptic surface is a smooth projective surface with a morphism to a curve whose general fiber is a smooth genus-1 curve and whose fibers contain no (−1)-curves.

**Problem.** Kodaira and Néron classified all possible singular fibers of a minimal elliptic surface into the exact finite list of types I<sub>n</sub>, II, III, IV, I\*<sub>n</sub>, II\*, III\*, IV\*, whose dual graphs match the extended affine ADE Dynkin diagrams.

**How the definition helps.** Because the fiber class F satisfies F² = 0 and contains no (−1)-curves, Zariski's lemma forces every reducible fiber's component intersection matrix to be negative semidefinite with diagonal −2, which uniquely characterizes affine ADE Cartan matrices (our own). The hard work is computing local monodromy and Tate's algorithm for minimal Weierstrass equations.

**Wikipedia:** [Elliptic surface](https://en.wikipedia.org/wiki/Elliptic_surface). It says: “Geometric arguments show that the intersection matrix of the components of the fiber must be negative semidefinite, connected, symmetric, and have no diagonal entries equal to −1 (by minimality). Such a matrix must be 0 or a multiple of the Cartan matrix of an affine Dynkin diagram of type ADE.”

**Sources:**

- Miranda, The Basic Theory of Elliptic Surfaces (1989)

### Polarized period domains turn families of varieties into holomorphic Hodge maps

**Remember:** Tracking the moving Hodge flag inside a fixed cohomology lattice maps moduli holomorphically into a period domain.

*Makes the theorem clean to state or prove.* Rank \#7610. MSC 14J15 (Moduli, classification: analytic theory; relations with modular forms), 14D07, 32G20. arXiv math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The polarized period domain 𝒟 is the locally closed open subset of a flag manifold parametrizing Hodge filtrations on a fixed polarized lattice satisfying the Hodge–Riemann bilinear relations; the period map sends each fiber X<sub>b</sub> of a smooth projective family to its Hodge flag.

**Problem.** Griffiths's theorem shows that the period mapping of any smooth projective family is holomorphic and horizontal (satisfying Griffiths transversality), turning geometric moduli problems into complex analytic Lie-group quotients.

**How the definition helps.** Fixing a topological reference fiber trivializes cohomology locally while keeping the complex-analytic Hodge filtration moving inside a concrete flag variety (our own). The hard work is proving holomorphicity, Griffiths transversality, and nilpotent orbit asymptotics near degenerations.

**Wikipedia:** [Period mapping](https://en.wikipedia.org/wiki/Period_mapping). It says: “In mathematics, in the field of algebraic geometry, the period mapping relates families of Kähler manifolds to families of Hodge structures. The polarized local period domain is the subset of the unpolarized local period domain whose flags satisfy these additional conditions.”

**Sources:**

- Carlson, Müller-Stach, and Peters, Period Mappings and Period Domains (2017)

### Noether–Lefschetz proves very general degree d ≥ 4 surfaces in ℙ³ have Pic = ℤ

**Remember:** Restricting to very general degree d ≥ 4 surfaces in ℙ³ (outside countably many loci) forces Pic(S) = ℤ·𝒪(1).

*Rules out counterexamples.* Rank \#10210. MSC 14J70 (Hypersurfaces and algebraic geometry), 14C22. arXiv math.AG. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A property holds for a very general point of a parameter space if it holds outside a countable union of proper closed subvarieties (the Noether–Lefschetz locus for surfaces in ℙ³).

**Problem.** The Noether–Lefschetz theorem states that every very general smooth surface S ⊂ ℙ³ of degree d ≥ 4 has Picard group generated by the hyperplane class 𝒪<sub>S</sub>(1), so every curve on S is a complete intersection.

**How the definition helps.** Because Hodge classes lie in a countable lattice H²(S, ℤ), jumping of Picard rank only occurs along countably many proper loci where h<sup>2,0</sup> &gt; 0 imposes nontrivial period equations (our own). The hard work is Lefschetz's monodromy argument (or Griffiths's infinitesimal variation of Hodge structure) showing each locus is proper.

**Wikipedia:** [Max Noether's theorem on curves](https://en.wikipedia.org/wiki/Max_Noether%27s_theorem_on_curves). It says: “In algebraic geometry, Max Noether's theorem on curves is a theorem about curves lying on algebraic surfaces, which are hypersurfaces in P3, or more generally complete intersections. It states that, for degree at least four for hypersurfaces, the generic such surface has no curve on it apart from the hyperplane section. In more modern language, the Picard group is infinite cyclic, other than for a short list of degrees. This is now often called the Noether-Lefschetz theorem.”

**Sources:**

- Voisin, Hodge Theory and Complex Algebraic Geometry II (2003)

### The intersection pairing on curves on a surface has signature (1, ρ − 1)

**Remember:** Restricting to the hyperplane orthogonal H<sup>⊥</sup> makes surface intersection negative definite, giving (D·H)² ≥ D²H².

*Makes the theorem clean to state or prove.* Rank \#9421. MSC 14J25 (Special surfaces), 14C17. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a smooth projective surface V, the Néron–Severi space NS(V)\_ℝ carries the symmetric bilinear intersection pairing (C, D) ↦ C · D, with an ample hyperplane class H satisfying H² &gt; 0.

**Problem.** Hodge index theorem: the intersection pairing on NS(V)\_ℝ has signature (1, ρ(V) − 1), meaning it is negative definite on H<sup>⊥</sup> and implies the Cauchy–Schwarz-like inequality (D · H)² ≥ D² H².

**How the definition helps.** Once H<sup>⊥</sup> is negative definite, any divisor D splits as a multiple of H plus a class in H<sup>⊥</sup> of nonpositive square, yielding key bounds across surface classification and even Weil's proof of the Riemann hypothesis for curves (our own). The work sits in Hodge theory or Riemann–Roch on surfaces (our own).

**Wikipedia:** [Hodge index theorem](https://en.wikipedia.org/wiki/Hodge_index_theorem). It says: “The Hodge index theorem says that the subspace spanned by H in D has a complementary subspace on which the intersection pairing is negative definite. Therefore, the signature (often also called index) is (1, ρ(V)−1).”

**Sources:**

- R. Hartshorne, Algebraic Geometry, Springer (1977), Chapter V

### Simple normal crossing divisors reduce singularities to coordinate hyperplanes

**Remember:** Requiring divisor components to be smooth and meet transversely makes every singular locus locally look like x₁⋯x<sub>k</sub> = 0.

*Rules out counterexamples.* Rank \#10272. MSC 14J17 (Singularities of surfaces or higher-dimensional varieties), 14E15, 32S45. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A divisor D = ∑ D<sub>i</sub> on a smooth variety X has simple normal crossings (snc) if every irreducible component D<sub>i</sub> is smooth and at each point the components passing through it cut out coordinate hyperplanes x₁⋯x<sub>k</sub> = 0 in local analytic or étale coordinates.

**Problem.** Hironaka's embedded resolution replaces any subvariety by a simple normal crossing divisor, letting logarithmic differential forms Ω<sup>p</sup><sub>X</sub>(log D) remain locally free and compute open-variety cohomology cleanly.

**How the definition helps.** Forcing transverse smooth components reduces arbitrary boundary geometry to elementary monomial equations x₁⋯x<sub>k</sub> = 0 where logarithmic poles and residues are explicit (our own). The hard work is Hironaka's blow-up algorithm achieving simple normal crossings in characteristic 0.

**Wikipedia:** [Normal crossing singularity](https://en.wikipedia.org/wiki/Normal_crossing_singularity). It says: “In algebraic geometry, a normal crossing singularity looks locally like a union of coordinate hyperplanes. There are two variants of the concept, a divisor with normal crossings or with simple normal crossings. These can be considered the simplest kind of singularities. Several theorems on resolution of singularities relate an arbitrary variety to a divisor with simple normal crossings in a smooth variety.”

**Sources:**

- Lazarsfeld, Positivity in Algebraic Geometry I (2004)

### Hirzebruch surfaces ℙ(𝒪 ⊕ 𝒪(−n)) list all minimal rational surfaces beyond ℙ²

**Remember:** Projectivizing 𝒪 ⊕ 𝒪(−n) over ℙ¹ produces Σ<sub>n</sub> with a unique (−n)-section, listing every minimal rational surface besides ℙ².

*True by definition.* Rank \#6327. MSC 14J26 (Rational and ruled surfaces). arXiv math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For each integer n ≥ 0, the Hirzebruch surface Σ<sub>n</sub> is the ℙ¹-bundle ℙ(𝒪<sub>ℙ¹</sub> ⊕ 𝒪<sub>ℙ¹</sub>(−n)) over ℙ¹.

**Problem.** Every minimal smooth rational surface is isomorphic either to ℙ² or to a Hirzebruch surface Σ<sub>n</sub> with n = 0 (ℙ¹ × ℙ¹) or n ≥ 2, while Σ<sub>1</sub> is ℙ² blown up at a point.

**How the definition helps.** Because Birkhoff–Grothendieck splits every rank-2 bundle on ℙ¹ as 𝒪(a) ⊕ 𝒪(b), twisting by 𝒪(−a) classifies all ℙ¹-bundles over ℙ¹ by one integer n ≥ 0 with an explicit negative section of square −n (our own). The hard work is proving every minimal rational surface is either ℙ² or a ℙ¹-bundle over ℙ¹.

**Wikipedia:** [Hirzebruch surface](https://en.wikipedia.org/wiki/Hirzebruch_surface), [Rational surface](https://en.wikipedia.org/wiki/Rational_surface). It says: “The Hirzebruch surface Σn is the ℙ1-bundle (a projective bundle) over the projective line ℙ1, associated to the sheaf𝒪⊕𝒪(−n). The surface Σ0 is isomorphic to ℙ1×ℙ1; and Σ1 is isomorphic to the projective plane ℙ2 blown up at a point.”

**Sources:**

- Beauville, Complex Algebraic Surfaces (1996)

### Gieseker stability refines slope stability to make higher-dim sheaf moduli projective

**Remember:** Comparing reduced Hilbert polynomials P(F, m)/rk(F) instead of slopes makes sheaf moduli on surfaces projective.

*Rules out counterexamples.* Rank \#11108. MSC 14J60 (Vector bundles on surfaces and higher-dimensional varieties, and their moduli), 14D20. arXiv math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** On a polarized projective variety (X, H), a torsion-free coherent sheaf E is Gieseker (semi)stable if for every proper nonzero subsheaf F ⊂ E its reduced Hilbert polynomial satisfies p<sub>F</sub>(m) &lt; p<sub>E</sub>(m) (resp. ≤) for all large m.

**Problem.** Gieseker and Maruyama proved that Gieseker-semistable sheaves with fixed Hilbert polynomial form a projective coarse moduli space via GIT, refining slope stability (which only compares the leading coefficient μ = deg/rk).

**How the definition helps.** Using the full polynomial p<sub>E</sub>(m) rather than its leading term breaks ties between sheaves of equal slope in exactly the way demanded by GIT linearization on Grothendieck's Quot scheme (our own). The hard work is boundedness of semistable sheaves and verifying GIT stability equals Gieseker stability.

**Wikipedia:** [Stable vector bundle](https://en.wikipedia.org/wiki/Stable_vector_bundle). It says: “For bundles on curves the stability defined by slopes and by growth of Hilbert polynomial coincide. In higher dimensions, these two notions are different and have different advantages. Gieseker stability has an interpretation in terms of geometric invariant theory, while μ-stability has better properties for tensor products, pullbacks, etc.”

**Sources:**

- Huybrechts and Lehn, The Geometry of Moduli Spaces of Sheaves (2010)

### Trivial canonical bundle and q = 0 make K3 surfaces lattice-governed models

**Remember:** Requiring ω<sub>X</sub> ≅ 𝒪<sub>X</sub> and H¹(𝒪<sub>X</sub>) = 0 forces H²(X, ℤ) to be an even unimodular lattice of signature (3, 19).

*True by definition.* Rank \#3507. MSC 14J28 (K3 surfaces and Enriques surfaces), 14C34. arXiv math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A K3 surface is a smooth proper geometrically connected algebraic surface X with trivial canonical bundle ω<sub>X</sub> ≅ 𝒪<sub>X</sub> and irregularity h¹(X, 𝒪<sub>X</sub>) = 0.

**Problem.** Every complex K3 surface is simply connected with H²(X, ℤ) isometric to the unique even unimodular lattice of signature (3, 19), and its period point in H² determines X up to isomorphism (Torelli theorem).

**How the definition helps.** Vanishing irregularity eliminates abelian surfaces while trivial canonical bundle fixes Kodaira dimension 0 and χ(𝒪<sub>X</sub>) = 2, pinning down all Betti numbers by Noether's formula (our own). Global Torelli then reduces moduli and automorphisms of K3 surfaces to arithmetic of the K3 lattice (our own).

**Wikipedia:** [K3 surface](https://en.wikipedia.org/wiki/K3_surface). It says: “An (algebraic) K3 surface over any field means a smooth, proper, geometrically connected algebraic surface that satisfies the same conditions.”

**Sources:**

- D. Huybrechts, Lectures on K3 Surfaces, Cambridge University Press (2016)

### Enriques surfaces have 2K = 0, K ≠ 0, separating P₂ = 0 from p<sub>g</sub> = 0

**Remember:** Quotienting a K3 surface by a free involution gives q = p<sub>g</sub> = 0 yet 2K = 0, showing rationality needs P₂ = 0.

*Rules out counterexamples.* Rank \#9484. MSC 14J28 (K3 surfaces and Enriques surfaces). arXiv math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An Enriques surface is a smooth projective surface with irregularity q = h¹(𝒪<sub>S</sub>) = 0 whose canonical bundle K<sub>S</sub> is nontrivial yet satisfies 2K<sub>S</sub> ∼ 0.

**Problem.** Over char ≠ 2, Enriques surfaces are precisely the quotients of K3 surfaces by fixed-point-free involutions, providing the classic κ = 0 surfaces with q = p<sub>g</sub> = 0 that are not rational because P₂ = 1.

**How the definition helps.** Taking a free double quotient preserves K² = 0 and kills H⁰(K) while keeping H⁰(2K) = ℂ, immediately producing a non-rational surface with q = p<sub>g</sub> = 0 (our own). The hard work is proving every Enriques surface is projective, admits an elliptic fibration, and classifying the char-2 singular/supersingular cases.

**Wikipedia:** [Enriques surface](https://en.wikipedia.org/wiki/Enriques_surface). It says: “In mathematics, Enriques surfaces are algebraic surfaces such that the irregularity q = 0 and the canonical line bundle K is non-trivial but has trivial square. Over fields of characteristic not 2 they are quotients of K3 surfaces by a group of order 2 acting without fixed points and their theory is similar to that of algebraic K3 surfaces.”

**Sources:**

- Cossec and Dolgachev, Enriques Surfaces I (1989)

### Noether's inequality bounds K² ≥ 2p<sub>g</sub> − 4 on surfaces of general type

**Remember:** Restricting K to a canonical curve D ∈ \|K\| applies Clifford's theorem to prove K² ≥ 2p<sub>g</sub> − 4 on general-type surfaces.

*Makes the theorem clean to state or prove.* Rank \#9432. MSC 14J29 (Surfaces of general type). arXiv math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a minimal projective surface X of general type, the canonical self-intersection K² and geometric genus p<sub>g</sub> = h⁰(X, K) are its two primary numerical invariants; surfaces on the boundary K² = 2p<sub>g</sub> − 4 are Horikawa surfaces.

**Problem.** Noether's inequality states that every minimal smooth projective surface of general type over an algebraically closed field satisfies K² ≥ 2p<sub>g</sub> − 4, forming the sharp lower boundary of the geography of surfaces.

**How the definition helps.** Restricting K to an effective canonical divisor D gives h⁰(D, K\|<sub>D</sub>) ≥ p<sub>g</sub> − 1 while adjunction gives K<sub>D</sub> = 2K\|<sub>D</sub>, so Clifford's theorem on D immediately produces K² ≥ 2p<sub>g</sub> − 4 (our own). The hard work is handling base components and reducible or non-reduced canonical divisors.

**Wikipedia:** [Noether inequality](https://en.wikipedia.org/wiki/Noether_inequality). It says: “In mathematics, the Noether inequality, named after Max Noether, is a property of compact minimal complex surfaces that restricts the topological type of the underlying topological 4-manifold. It holds more generally for minimal projective surfaces of general type over an algebraically closed field. Surfaces where equality holds (i.e. on the Noether line) are called Horikawa surfaces.”

**Sources:**

- Barth, Hulek, Peters, and Van de Ven, Compact Complex Surfaces (2004)

### Noether–Castelnuovo generates the plane Cremona group by PGL₃ and \[yz:zx:xy\]

**Remember:** Collecting birational self-maps of ℙⁿ into the Cremona group Cr<sub>n</sub> lets PGL₃ and one quadratic involution generate Cr₂(ℂ).

*Makes the theorem clean to state or prove.* Rank \#8431. MSC 14J50 (Automorphisms of surfaces and higher-dimensional varieties), 14E07, 14R10. arXiv math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Cremona group Cr<sub>n</sub>(k) = Bir(ℙⁿ<sub>k</sub>) is the group of birational automorphisms of n-dimensional projective space over k, equivalently the k-automorphism group of the rational function field k(x₁, …, x<sub>n</sub>).

**Problem.** The Noether–Castelnuovo theorem states that over an algebraically closed field, the plane Cremona group Cr₂(k) is generated by PGL₃(k) and the standard quadratic involution \[x:y:z\] ↦ \[yz:zx:xy\], whereas Cr<sub>n</sub>(k) for n ≥ 3 needs unbounded-degree generators.

**How the definition helps.** Tracking the degree of a homaloidal net of curves under the quadratic involution at its three highest-multiplicity base points systematically lowers the degree until it becomes linear (our own). The hard work is handling infinitely near base points (Noether's inequality on multiplicities) and Blanc–Lamy's non-simplicity.

**Wikipedia:** [Cremona group](https://en.wikipedia.org/wiki/Cremona_group). It says: “In two dimensions, Max Noether and Guido Castelnuovo showed that the complex Cremona group is generated by the standard quadratic transformation \[x:y:z\]↦\[yz:zx:xy\], along with PGL(3,k), though there was some controversy about whether their proofs were correct.”

**Sources:**

- Alberich-Carramiñana, Geometry of the Plane Cremona Maps (2002)

### A holomorphic volume form makes Calabi–Yau threefold moduli have dimension h<sup>2,1</sup>

**Remember:** Contracting with a nowhere-vanishing top form Ω identifies tangent deformations H¹(T<sub>X</sub>) with H<sup>2,1</sup>(X).

*True by definition.* Rank \#9335. MSC 14J32 (Calabi-Yau manifolds (algebro-geometric aspects)), 32G05, 14J33. arXiv math.AG, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Calabi–Yau threefold X is a compact Kähler threefold with a nowhere-vanishing holomorphic 3-form Ω, so its canonical bundle is trivial. First-order deformations of its complex structure form H¹(X, T<sub>X</sub>).

**Problem.** For a Calabi–Yau threefold X, the space H¹(X, T<sub>X</sub>) of first-order complex deformations has dimension h<sup>(2,1)</sup>(X), the dimension of H¹(X, Ω²<sub>X</sub>).

**How the definition helps.** Contraction with Ω identifies T<sub>X</sub> with Ω²<sub>X</sub>, so H¹(T<sub>X</sub>) ≅ H¹(Ω²) = H<sup>(2,1)</sup> (our own). The work moves into the Bogomolov–Tian–Todorov theorem, which says these deformations are unobstructed, so the moduli space is smooth of this dimension.

**Wikipedia:** [Serre duality](https://en.wikipedia.org/wiki/Serre_duality). It says: “Since the Calabi–Yau property ensures K<sub>X</sub> ≅ 𝒪<sub>X</sub> Serre duality shows us that H¹(X,TX) ≅ H²(X, 𝒪<sub>X</sub>⊗Ω<sub>X</sub>) ≅ H²(X, Ω<sub>X</sub>) showing the number of complex moduli is equal to h<sup>(2,1)</sup> in the Hodge diamond.”

**Sources:**

- [A. N. Todorov, The Weil–Petersson geometry of the moduli space of SU(n ≥ 3) (Calabi–Yau) manifolds I, Communications in Mathematical Physics 126 (1989), 325–346](https://doi.org/10.1007/BF02125128)

### The McKay graph matches finite SL₂(ℂ) representations with ADE resolutions

**Remember:** Wiring irreps of Γ ⊂ SL₂(ℂ) via tensoring with ℂ² reproduces the extended ADE diagram of the resolution of ℂ²/Γ.

*True by definition.* Rank \#7789. MSC 14J17 (Singularities of surfaces or higher-dimensional varieties), 20C15. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The McKay graph of a finite subgroup Γ ⊂ SL₂(ℂ) has one vertex per irreducible representation χ<sub>i</sub> of Γ and n<sub>ij</sub> edges from χ<sub>i</sub> to χ<sub>j</sub> where ℂ² ⊗ χ<sub>i</sub> = ⊕ n<sub>ij</sub> χ<sub>j</sub>.

**Problem.** The McKay correspondence identifies the McKay graph of Γ ⊂ SL₂(ℂ) with the extended ADE Dynkin diagram, matching nontrivial irreps of Γ bijectively with the exceptional (−2)-curves resolving ℂ²/Γ.

**How the definition helps.** Packaging tensor decomposition by the defining 2D representation into a quiver directly reproduces the Cartan matrix of the minimal resolution (our own). The hard work is Gonzalez-Sprinberg–Verdier's geometric construction of tautological vector bundles realizing the bijection and Bridgeland–King–Reid's derived equivalence.

**Wikipedia:** [McKay graph](https://en.wikipedia.org/wiki/McKay_graph). It says: “The McKay correspondence, named after John McKay, states that there is a one-to-one correspondence between the McKay graphs of the finite subgroups of SL(2,ℂ) and the extended Dynkin diagrams”

**Sources:**

- Gonzalez-Sprinberg and Verdier, Construction géométrique de la correspondance de McKay (1983)

### Resolving the 16 nodes of A/{±1} builds Kummer K3 surfaces explicitly

**Remember:** Resolving the 16 fixed 2-torsion nodes of A/{±1} keeps ω trivial and kills q, building an explicit K3 surface.

*True by definition.* Rank \#8896. MSC 14J28 (K3 surfaces and Enriques surfaces), 14K05. arXiv math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Kummer surface Km(A) of a two-dimensional complex torus or abelian surface A is the minimal resolution of the quotient A/{±1}, obtained by blowing up the 16 ordinary double points at the 2-torsion points A\[2\].

**Problem.** Every Kummer surface Km(A) is a K3 surface containing 16 pairwise disjoint smooth rational (−2)-curves, and for A = Jac(C) of a genus-2 curve the singular quotient embeds in ℙ³ as a 16-nodal quartic surface.

**How the definition helps.** The involution −1 fixes the holomorphic 2-form dz₁ ∧ dz₂ while negating 1-forms, so quotienting kills q = h<sup>0,1</sup> and resolving the 16 A₁ nodes preserves K = 0 by Du Val crepancy (our own). The hard work is Nikulin's converse showing any K3 with 16 disjoint (−2)-curves is a Kummer surface.

**Wikipedia:** [Kummer surface](https://en.wikipedia.org/wiki/Kummer_surface). It says: “The Kummer involution has 16 fixed points: the 16 2-torsion point of the Jacobian, and they are the 16 singular points of the quartic surface. Resolving the 16 double points of the quotient of a (possibly nonalgebraic) torus by the Kummer involution gives a K3 surface with 16 disjoint rational curves; these K3 surfaces are also sometimes called Kummer surfaces.”

**Sources:**

- Barth, Hulek, Peters, and Van de Ven, Compact Complex Surfaces (2004)

### Bombieri's theorem makes \|5K\| birational for every surface of general type

**Remember:** Taking Proj of the canonical ring contracts (−2)-curves to Du Val points, and \|5K\| embeds every general-type surface.

*Makes the theorem clean to state or prove.* Rank \#10434. MSC 14J29 (Surfaces of general type), 14J10. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The canonical model of a minimal surface S of general type is X<sub>can</sub> = Proj ⊕<sub>n ≥ 0</sub> H⁰(S, nK<sub>S</sub>), obtained by contracting all (−2)-curves to Du Val singularities so K<sub>X<sub>can</sub></sub> becomes ample.

**Problem.** Bombieri's theorem (and Ekedahl in char p) proves that for every minimal surface of general type, the pluricanonical map φ<sub>nK</sub> is a birational morphism onto the canonical model whenever n ≥ 5, bounding moduli uniformly by K² and χ.

**How the definition helps.** Allowing mild Du Val singularities on X<sub>can</sub> eliminates the obstruction of (−2)-curves where K · E = 0, making high multiples of K uniformly very ample off them (our own). The hard work is Ramanujam vanishing and Reider/Bombieri's 2-connectedness analysis of effective divisors.

**Wikipedia:** [Surface of general type](https://en.wikipedia.org/wiki/Surface_of_general_type). It says: “Bombieri (1973) proved that the multicanonical map φnK for a complex surface of general type is a birational isomorphism onto its image whenever n≥5, and Ekedahl (1988) showed that the same result still holds in positive characteristic. There are some surfaces for which it is not a birational isomorphism when n is 4.”

**Sources:**

- Bombieri, Canonical models of surfaces of general type (1973)

### Ample anticanonical bundle guarantees rational curves and vanishing Hⁱ(𝒪<sub>X</sub>)

**Remember:** Requiring −K<sub>X</sub> to be ample defines Fano varieties, forcing Hⁱ(X, 𝒪<sub>X</sub>) = 0 and rational connectedness.

*True by definition.* Rank \#7079. MSC 14J45 (Fano varieties), 14M22, 32J17. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Fano variety is a smooth (or mildly singular) projective variety X whose anticanonical line bundle ω<sub>X</sub>⁻¹ = 𝒪<sub>X</sub>(−K<sub>X</sub>) is ample.

**Problem.** Every smooth complex Fano variety has Hⁱ(X, 𝒪<sub>X</sub>) = 0 for all i &gt; 0, is rationally connected (any two points lie on a rational curve), and falls into finitely many deformation families in each dimension.

**How the definition helps.** Writing 𝒪<sub>X</sub> = K<sub>X</sub> ⊗ (−K<sub>X</sub>), Kodaira vanishing kills all higher cohomology Hⁱ(X, 𝒪<sub>X</sub>) in one line because −K<sub>X</sub> is ample (our own). Positivity of −K<sub>X</sub> also feeds Mori's bend-and-break argument to produce abundant rational curves (our own).

**Wikipedia:** [Fano variety](https://en.wikipedia.org/wiki/Fano_variety). It says: “Formally, a Fano variety is a complete variety X whose anticanonical bundle K<sub>X</sub>\* is ample.”

**Sources:**

- V. A. Iskovskikh and Yu. G. Prokhorov, Fano Varieties, Springer (1999)

### Irregularity q = h¹(𝒪<sub>S</sub>) measures the gap between geometric and arithmetic genus

**Remember:** Defining irregularity q = h¹(𝒪<sub>S</sub>) = p<sub>g</sub> − p<sub>a</sub> captures dim Alb(S) and separates rational/K3 from ruled surfaces.

*True by definition.* Rank \#11281. MSC 14J25 (Special surfaces), 14K30. arXiv math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The irregularity of a smooth projective surface S is the Hodge number q(S) = dim H¹(S, 𝒪<sub>S</sub>), equaling the difference p<sub>g</sub> − p<sub>a</sub> between geometric and arithmetic genus.

**Problem.** Over ℂ, q(S) equals half the first Betti number b₁(S) and the dimension of the Picard and Albanese varieties of S, vanishing for every smooth surface in ℙ³ and every rational or K3 surface.

**How the definition helps.** Isolating the middle term H¹(𝒪<sub>S</sub>) of χ(𝒪<sub>S</sub>) = 1 − q + p<sub>g</sub> explains why classical arithmetic and geometric genera differed and ties it directly to holomorphic 1-forms and Albanese fibrations (our own). The hard work is Hodge symmetry h<sup>0,1</sup> = h<sup>1,0</sup> and tracking non-reduced Picard schemes in positive characteristic.

**Wikipedia:** [Irregularity of a surface](https://en.wikipedia.org/wiki/Irregularity_of_a_surface). It says: “In mathematics, the irregularity of a complex surface X is the Hodge number h0,1=dim⁡H1(𝒪X), usually denoted by q. The irregularity then appeared as a new "correction" term measuring the difference pg−pa of the geometric genus and the arithmetic genus of more complicated surfaces.”

**Sources:**

- Beauville, Complex Algebraic Surfaces (1996)

### Noether's theorem makes every ℙ¹-fibration over ℙ¹ a rational surface

**Remember:** Viewing a ℙ¹-fibration over ℙ¹ as a conic over ℂ(t) uses Tsen's theorem to find a section, proving rationality.

*Makes the theorem clean to state or prove.* Rank \#12290. MSC 14J26 (Rational and ruled surfaces). arXiv math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A rational fibration (or ruled surface over ℙ¹) is a smooth projective surface S equipped with a morphism φ : S → ℙ¹ whose general fiber is isomorphic to ℙ¹.

**Problem.** Noether's rationality theorem states that every smooth projective complex surface admitting a morphism to ℙ¹ with general fiber ℙ¹ is birational to ℙ².

**How the definition helps.** Viewing the generic fiber as a smooth genus-0 curve over the function field ℂ(t) turns rationality into finding a single rational point, which Tsen's theorem guarantees because ℂ(t) is C₁ (our own). The hard work is proving Tsen's theorem or contracting degenerate fiber components to a Hirzebruch surface.

**Wikipedia:** [Noether's theorem on rationality for surfaces](https://en.wikipedia.org/wiki/Noether%27s_theorem_on_rationality_for_surfaces). It says: “In mathematics, Noether's theorem on rationality for surfaces is a classical result of Max Noether on complex algebraic surfaces, giving a criterion for a rational surface. Let S be an algebraic surface that is non-singular and projective. Suppose there is a morphism φ from S to the projective line, with general fibre also a projective line. Then the theorem states that S is rational.”

**Sources:**

- Beauville, Complex Algebraic Surfaces (1996)

### Complete connected algebraic groups are automatically commutative

**Remember:** Rigidity on complete varieties forces conjugation to be constant, making every abelian variety commutative.

*Rules out counterexamples.* Rank \#1351. MSC 14K05 (Algebraic theory of abelian varieties), 14L10. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An abelian variety over an algebraically closed field is a connected smooth algebraic group that is proper (complete) over the field.

**Problem.** Every complete connected algebraic group over an algebraically closed field is commutative.

**How the definition helps.** The rigidity lemma says that a map from X × Y with X complete, constant on one slice, is constant on all parallel slices. The commutator map (x,y) ↦ xyx⁻¹y⁻¹ is constant on the slices x = e and y = e, so rigidity makes it constant, equal to e (our own proof). Finite noncommutative groups show that connectedness is needed, and GL₂ shows that properness is needed (our own examples).

**nLab:** [abelian variety](https://ncatlab.org/nlab/show/abelian+variety). It says: “gives at least two proofs that every complete algebraic group over an algebraically closed field is automatically abelian.”

**Sources:**

- [David Mumford, Abelian varieties, Tata Institute of Fundamental Research Studies in Mathematics 5, Oxford University Press (1970)](https://wstein.org/edu/Fall2003/252/references/mumford-abvar/Mumford-Abelian_Varieties.pdf)

### Poincaré reducibility splits abelian varieties into simples up to isogeny

**Remember:** Inverting isogenies splits every abelian subvariety, making End⁰(A) of a simple abelian variety a division algebra.

*True by definition.* Rank \#740. MSC 14K05 (Algebraic theory of abelian varieties), 14K02, 16K20. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An abelian variety over a field k is a proper, geometrically integral group scheme over k. An abelian subvariety of A is a closed subgroup scheme that is an abelian variety. A nonzero abelian variety A is simple if its only abelian subvarieties are 0 and A. An isogeny is a surjective homomorphism with finite kernel. Write End⁰(A) for the algebra End(A) ⊗ ℚ.

**Problem.** Let k be a perfect field, and let B be an abelian subvariety of an abelian variety A over k. Then there is an abelian subvariety B′ of A such that B ∩ B′ is finite and the sum map B × B′ → A is an isogeny (Poincaré). So A is isogenous to a product of powers of simple abelian varieties A₁, …, A<sub>r</sub>, no two of them isogenous. If A is simple, End⁰(A) is a division algebra. In general End⁰(A) is a product of matrix algebras over the division algebras End⁰(Aᵢ), so it is semisimple.

**How the definition helps.** The definition of simple gives the division algebra as in Schur's lemma. Let α be a nonzero endomorphism of a simple A. Its image is a nonzero abelian subvariety, so it is A, and then α has finite kernel. An isogeny α has an isogeny β with β ∘ α equal to multiplication by an integer n ≥ 1, so α has an inverse in End⁰(A). The work is the complement B′ (our own account, after Milne, chapter I, Proposition 10.1). An ample line bundle L on A gives a map from A to the dual abelian variety A<sup>∨</sup>, and restriction gives A<sup>∨</sup> → B<sup>∨</sup>. Let B′ be the identity component of the kernel of the composite A → B<sup>∨</sup>. On B the composite is the map of L restricted to B, which has finite kernel. So B ∩ B′ is finite, and a count of dimensions finishes the proof. Some authors define simple as not isogenous to a product of lower dimension; the theorem makes the two definitions agree.

**Wikipedia:** [Abelian variety](https://en.wikipedia.org/wiki/Abelian_variety), [Honda–Tate theorem](https://en.wikipedia.org/wiki/Honda%E2%80%93Tate_theorem). It says: “An abelian variety is simple if it is not isogenous to a product of abelian varieties of lower dimension. Any abelian variety is isogenous to a product of simple abelian varieties. … Since A is simple, End(A) ⊗ ℚ is a division algebra”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### Néron's mapping property makes rational points extend uniquely to models

**Remember:** Defining a Néron model by unique extension of smooth-scheme generic maps makes K-points become R-points by definition.

*True by definition.* Rank \#2484. MSC 14K15 (Arithmetic ground fields for abelian varieties), 14G40, 14D10. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let R be a Dedekind domain with fraction field K, and A an abelian variety over K. A Néron model of A is a smooth separated R-scheme N of finite type with generic fibre A and the following property. For every smooth R-scheme X, each K-map from the generic fibre of X to A extends uniquely to an R-map X → N.

**Problem.** Every K-point of A extends uniquely to an R-point of its Néron model. A Néron model, if it exists, is unique up to unique isomorphism, so its fibre at each prime gives a well-defined reduction of A.

**How the definition helps.** Taking X = Spec R extends points (our own). Taking X to be either model extends the generic identity in both directions. Uniqueness makes the composites identities.

**Wikipedia:** [Néron model](https://en.wikipedia.org/wiki/N%C3%A9ron_model). It says: “If a Néron model exists then it is unique up to unique isomorphism.”

**Sources:**

- [André Néron, Modèles minimaux des variétés abéliennes sur les corps locaux et globaux, Publications Mathématiques de l'IHÉS 21 (1964) 5–128](https://doi.org/10.1007/BF02684271)

### Tate's isogeny theorem matches 𝔽<sub>q</sub>-isogeny with Frobenius eigenvalues

**Remember:** Packing ℓ-power torsion into the Tate module T\_ℓA identifies End(A) ⊗ ℤ\_ℓ with Frobenius-commuting endomorphisms.

*True by definition. Confidence: medium.* Rank \#3725. MSC 14K02 (Isogeny), 11G20, 11G10. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let A be an abelian variety over the finite field 𝔽<sub>q</sub>, and let ℓ be a prime other than the characteristic. The Tate module T<sub>ℓ</sub>A is the inverse limit of the groups of points of order dividing ℓⁿ over the algebraic closure. It is a free module of rank 2·dim A over the ℓ-adic integers ℤ<sub>ℓ</sub>, and the qth power map, the Frobenius map, acts on it. Tate's isogeny theorem says that the natural map from Hom(A, B) ⊗ ℤ<sub>ℓ</sub> to the ℤ<sub>ℓ</sub>-linear maps from T<sub>ℓ</sub>A to T<sub>ℓ</sub>B that commute with the Frobenius map is an isomorphism. An isogeny is a surjective homomorphism with finite kernel, and two abelian varieties are isogenous if there is an isogeny from one to the other.

**Problem.** Two elliptic curves over 𝔽<sub>q</sub> are isogenous over 𝔽<sub>q</sub> if and only if they have the same number of points over 𝔽<sub>q</sub>. In general, two abelian varieties over 𝔽<sub>q</sub> are isogenous if and only if the Frobenius map has the same characteristic polynomial on their Tate modules.

**How the definition helps.** The theorem turns the search for an isogeny into linear algebra. An elliptic curve E has q + 1 − a points, where a is the trace of the Frobenius map on T<sub>ℓ</sub>E, and the determinant is q. So two curves with the same number of points have the same characteristic polynomial x² − ax + q (our own). The Frobenius map is semisimple on the Tate module with ℓ inverted, so equal characteristic polynomials give an isomorphism of the two modules that commutes with the Frobenius map (our own). By the theorem this isomorphism is a combination of homomorphisms from A to B with ℓ-adic coefficients. A combination with rational coefficients that are ℓ-adically close is still an isomorphism on the modules, and a multiple of it is an isogeny (our own). The other direction is easy: an isogeny gives an isomorphism of the Tate modules with ℓ inverted. The work is Tate's proof, which uses that a finite field has only finitely many abelian varieties of a given dimension with a polarization of a given degree.

**Wikipedia:** [Isogeny](https://en.wikipedia.org/wiki/Isogeny). It says: “states that two abelian varieties over a finite field are isogenous if and only if their Tate modules are isomorphic (as Galois representations).”

**Sources:**

- [J. Tate, Endomorphisms of abelian varieties over finite fields, Invent. Math. 2 (1966)](https://doi.org/10.1007/BF01404549)

### Quasi-periodic theta functions give explicit sections embedding abelian varieties

**Remember:** Relaxing double periodicity to exponential quasi-periodicity evades Liouville and embeds ℂᵍ/Λ via theta sections.

*True by definition.* Rank \#886. MSC 14K25 (Theta functions and abelian varieties), 14K20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Riemann theta function on ℂᵍ × ℍ<sub>g</sub> is the entire series θ(z, τ) = ∑<sub>n ∈ ℤᵍ</sub> exp(πi nᵀτn + 2πi nᵀz), periodic under ℤᵍ and quasi-periodic with an exponential factor under τℤᵍ.

**Problem.** Because entire doubly periodic functions are constant by Liouville's theorem, quasi-periodic theta functions realize global sections of every positive line bundle on a complex abelian variety, and 3rd-order theta functions embed ℂᵍ/Λ into projective space (Lefschetz).

**How the definition helps.** Replacing exact invariance f(z + λ) = f(z) by a cocycle multiplier e\_λ(z) lets holomorphic functions descend to sections of nontrivial line bundles on the torus (our own). The hard work is the Appell–Humbert theorem matching cocycle multipliers to Riemann forms and Lefschetz's very-ampleness of 3Θ.

**Wikipedia:** [Theta function](https://en.wikipedia.org/wiki/Theta_function). It says: “For any fixed τ, the function is an entire function on the complex plane, so by Liouville's theorem, it cannot be doubly periodic in 1,τ unless it is constant, and so the best we can do is to make it periodic in 1 and quasi-periodic in τ. Abstractly, this quasiperiodicity comes from the cohomology class of a line bundle on a complex torus”

**Sources:**

- Mumford, Tata Lectures on Theta I (1983)

### Properness forces every zero-preserving abelian morphism to be a homomorphism

**Remember:** Properness and irreducibility of an abelian variety force every morphism sending 0 to 0 to be a homomorphism.

*Rules out counterexamples.* Rank \#5761. MSC 14K05 (Algebraic theory of abelian varieties), 14L10. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let k be a field. An abelian variety over k is a group scheme A over k that is proper over k and geometrically integral: it stays reduced and irreducible over an algebraic closure of k. A group scheme is a scheme with morphisms for sum, inverse and zero that satisfy the group axioms. The condition 'smooth, proper and geometrically connected' gives the same objects. An elliptic curve is an abelian variety of dimension 1.

**Problem.** Let f : A → B be a morphism of varieties between abelian varieties over k with f(0) = 0. Then f is a homomorphism of groups. So every morphism A → B is a homomorphism followed by a translation, and the variety with its point 0 fixes the group law. The word proper is needed: on the additive group 𝔾ₐ over ℚ, which is not proper, the map x ↦ x² sends 0 to 0 and is not a homomorphism.

**How the definition helps.** Properness is the part of the definition that the proof uses. The rigidity lemma says: let V be a proper variety and φ : V × W → U a morphism, with V × W geometrically irreducible; if φ sends one slice V × w₀ and one slice v₀ × W to the same point, then φ is constant. Apply it to φ(a, a′) = f(a + a′) − f(a′) − f(a) on A × A. It is 0 on A × 0 and on 0 × A, so it is 0 everywhere (our own account, after Milne, chapter I, Theorem 1.1 and Corollary 1.2). The work is the rigidity lemma. Its proof uses two facts: the projection V × W → W is a closed map, and a proper connected variety has only constant morphisms to an affine variety. Applied to x ↦ −x, the theorem gives the quoted lemma: the group law is commutative.

**Wikipedia:** [Isogeny](https://en.wikipedia.org/wiki/Isogeny). It says: “This is equivalent to the above notion, as every dense morphism between two abelian varieties of the same dimension is automatically surjective with finite fibres, and if it preserves identities then it is a homomorphism of groups.”

**Paper or page:** [Groupoid Schemes, Definition 39.9.1](https://stacks.math.columbia.edu/tag/03RO), [Groupoid Schemes, Lemma 39.9.5](https://stacks.math.columbia.edu/tag/0BFD). It says: “Let k be a field. An abelian variety is a group scheme over k which is also a proper, geometrically integral variety over k. … An abelian variety is an abelian group scheme, i.e., the group law is commutative.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### The theorem of the cube makes translation pullback a map A → Pic⁰(A)

**Remember:** Triviality on three slices of A³ forces t<sub>x+y</sub>\*L ⊗ L ≅ t<sub>x</sub>\*L ⊗ t<sub>y</sub>\*L, making x ↦ t<sub>x</sub>\*L ⊗ L⁻¹ a homomorphism.

*Makes the theorem clean to state or prove.* Rank \#10557. MSC 14K05 (Algebraic theory of abelian varieties), 14C22. arXiv math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let A be an abelian variety over a field k (a proper, geometrically integral group scheme over k; its group law is commutative). For a point x of A(k), the translation t<sub>x</sub> : A → A sends y to x + y. A line bundle L on A pulls back along t<sub>x</sub> to a line bundle t<sub>x</sub><sup>\*</sup>L. Pic(A) is the group of line bundles on A up to isomorphism, under the tensor product. Define φ<sub>L</sub> : A(k) → Pic(A) by φ<sub>L</sub>(x) = t<sub>x</sub><sup>\*</sup>L ⊗ L⁻¹.

**Problem.** For every line bundle L on A and all points x and y of A(k), t<sub>x+y</sub><sup>\*</sup>L ⊗ L ≅ t<sub>x</sub><sup>\*</sup>L ⊗ t<sub>y</sub><sup>\*</sup>L. In other words, φ<sub>L</sub> is a homomorphism of groups. For divisors: if D<sub>x</sub> is the translate of a divisor D by x, then D<sub>x+y</sub> + D is linearly equivalent to D<sub>x</sub> + D<sub>y</sub>. On an elliptic curve with D the point 0, this says that (x + y) + (0) is linearly equivalent to (x) + (y), the usual description of the group law by divisor classes.

**How the definition helps.** The map φ<sub>L</sub> turns a statement about four line bundles into the statement that one map is a homomorphism, and the proof is a substitution. The theorem of the cube implies: for three morphisms f, g, h from a variety V to A, the line bundle (f + g + h)<sup>\*</sup>L ⊗ (f + g)<sup>\*</sup>L⁻¹ ⊗ (g + h)<sup>\*</sup>L⁻¹ ⊗ (f + h)<sup>\*</sup>L⁻¹ ⊗ f<sup>\*</sup>L ⊗ g<sup>\*</sup>L ⊗ h<sup>\*</sup>L is trivial. Take V = A, f the identity, and g and h the constant maps with values x and y. A pull-back by a constant map is trivial, and what remains is the theorem (our own account, after Milne, chapter I, Corollary 5.3 and Theorem 5.5). The work is the theorem of the cube: a line bundle on a product of three proper, geometrically irreducible varieties is trivial if it is trivial on the three faces through one point.

**Wikipedia:** [Theorem of the cube](https://en.wikipedia.org/wiki/Theorem_of_the_cube). It says: “The theorem of the square is a corollary (also due to Weil) applying to an abelian variety A. One version of it states that the function φ<sub>L</sub> taking x∈A to T<sub>x</sub><sup>\*</sup>L⊗L⁻¹ is a group homomorphism from A to Pic(A) (where T<sub>x</sub><sup>\*</sup> is translation by x on line bundles).”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### Scheme-theoretic n-torsion A\[n\] has order n<sup>2g</sup> in every characteristic

**Remember:** Taking the scheme-theoretic fiber of \[n\] over 0 gives a finite flat group scheme of rank n<sup>2g</sup>, étale iff char(k) ∤ n.

*True by definition.* Rank \#6969. MSC 14K05 (Algebraic theory of abelian varieties), 14L15. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let A be an abelian variety of dimension g over a field k: a proper, geometrically integral group scheme over k, with a commutative group law. For an integer n ≥ 1, the morphism \[n\] : A → A sends x to x + … + x with n summands. The n-torsion subgroup A\[n\] is the kernel of \[n\], taken as a scheme: the fibre of \[n\] over 0. It is a group scheme over k, and not only the set of points x with nx = 0. The order of a finite group scheme over k is the dimension over k of its ring of functions.

**Problem.** The morphism \[n\] is finite and flat of degree n<sup>2g</sup>. So A\[n\] is a finite group scheme of order n<sup>2g</sup> in every characteristic. For g ≥ 1, \[n\] is étale exactly when the characteristic of k does not divide n. Then A\[n\] has n<sup>2g</sup> points over a separable closure of k, and they form a group isomorphic to (ℤ/n)<sup>2g</sup>. In characteristic p the group scheme A\[p\] has order p<sup>2g</sup> but at most pᵍ points.

**How the definition helps.** Because A\[n\] is a fibre, its order is the degree of \[n\], so one computation covers all characteristics. The degree comes from line bundles (our own summary, after Milne, chapter I, Theorem 7.2). Choose an ample line bundle L with \[−1\]<sup>\*</sup>L ≅ L. The theorem of the cube shows that \[n\]<sup>\*</sup>L is the n²-th tensor power of L. On the kernel this line bundle is both ample and trivial, so the kernel is finite. Intersection numbers then give deg\[n\] · (Lᵍ) = n<sup>2g</sup> · (Lᵍ), where the self-intersection number (Lᵍ) is positive. This is the work. The differential of \[n\] at 0 is multiplication by n on the tangent space. So \[n\] is étale at 0 exactly when n is invertible in k, and translations carry this to every point. A group of order n<sup>2g</sup> in which each divisor d of n kills exactly d<sup>2g</sup> elements is (ℤ/n)<sup>2g</sup>.

**Paper or page:** [Groupoid Schemes, Lemma 39.9.8](https://stacks.math.columbia.edu/tag/0BFG), [Groupoid Schemes, Lemma 39.9.9](https://stacks.math.columbia.edu/tag/0BFH), [Groupoid Schemes, Lemma 39.9.10](https://stacks.math.columbia.edu/tag/0C0Y), [Groupoid Schemes, Proposition 39.9.11](https://stacks.math.columbia.edu/tag/03RP). It says: “Let \[d\] : A → A be the multiplication by d. Then \[d\] is finite locally free of degree d<sup>2 dim(A)</sup>. … Let A be a nonzero abelian variety over k. Then \[d\] : A → A is étale if and only if d is invertible in k.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### Positivity of the Rosati involution makes polarized automorphisms finite

**Remember:** Conjugating dualization by a polarization λ gives a positive involution f† on End⁰(A), forcing Aut(A, λ) to be finite.

*True by definition.* Rank \#2724. MSC 14K05 (Algebraic theory of abelian varieties), 16W10, 14K02. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let A be an abelian variety with a polarization λ. A polarization is a surjective map with finite kernel from A to its dual abelian variety A<sup>∨</sup> that comes from an ample line bundle. Let End⁰(A) = End(A) ⊗ ℚ. The Rosati involution sends f in End⁰(A) to f† = λ⁻¹ ∘ f<sup>∨</sup> ∘ λ, where f<sup>∨</sup> is the dual map of A<sup>∨</sup>. It satisfies (fh)† = h†f† and (f†)† = f. Over ℂ, with A = V/Λ and λ given by an alternating form ψ on Λ, the map f† is the adjoint of f: ψ(fx, y) = ψ(x, f†y). An involution b ↦ b\* of a finite-dimensional algebra over ℚ is positive if the trace of the map x ↦ b\*bx is positive for every nonzero b.

**Problem.** The Rosati involution is positive: for every nonzero f in End⁰(A), the trace of f†f is positive. The trace is taken on the first homology of A over ℂ, and on a Tate module of A over other fields. As a consequence, the group of automorphisms of A that preserve λ is finite.

**How the definition helps.** An automorphism f preserves λ exactly when f<sup>∨</sup> ∘ λ ∘ f = λ, and this says f†f = 1 by the definition of †. So the trace of f†f is the trace of the identity, the same number 2g for every such f. By positivity, the trace of f†h is a positive definite inner product on the real vector space End(A) ⊗ ℝ, and End(A) is a lattice in this space. The automorphisms that preserve λ are points of a lattice on a sphere, so there are finitely many (our own). The work is the positivity. Over ℂ it is short: ψ(ix, y) is a positive definite symmetric form on V, the map f† is the adjoint of f for it, and the trace of an adjoint times the map is a sum of squares of lengths (our own). Over other fields the proof uses intersection numbers of ample divisors. Positivity also shows that End⁰(A) is a semisimple algebra, and it is the first condition in the data of a Shimura variety of PEL type.

**Wikipedia:** [Abelian variety](https://en.wikipedia.org/wiki/Abelian_variety), [Rosati involution](https://en.wikipedia.org/wiki/Rosati_involution). It says: “Polarised abelian varieties have finite automorphism groups.”

**Sources:**

- [C. Rosati, Sulle corrispondenze algebriche fra i punti di due curve algebriche, Annali di Matematica Pura ed Applicata (3) 28, 35–60 (volume dated 1918 in common citations; Crossref gives December 1919)](https://doi.org/10.1007/BF02419717)

### Riemann forms pass to finite-index lattices, preserving algebraicity

**Remember:** Scaling a Riemann form E(iv, v) &gt; 0 passes across finite-index lattices, so isogeny preserves algebraicity.

*True by definition.* Rank \#5737. MSC 14K20 (Analytic theory of abelian varieties; abelian integrals and differentials), 14K02. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let V be a complex vector space and Λ a lattice in V, a discrete subgroup that spans V over ℝ. The quotient V/Λ is a complex torus. A Riemann form on Λ is an alternating bilinear form E from Λ × Λ to ℤ whose real bilinear extension to V satisfies E(iv, iw) = E(v, w) for all v and w, and E(iv, v) &gt; 0 for v ≠ 0. An abelian variety is a complex torus that is a closed complex submanifold of a projective space. The criterion of Riemann says that V/Λ is an abelian variety exactly when Λ has a Riemann form.

**Problem.** Every complex torus of dimension 1 is an abelian variety. Let two complex tori be isogenous: there is a holomorphic homomorphism from one onto the other with finite kernel. If one of them is an abelian variety, then the other is also an abelian variety.

**How the definition helps.** For the lattice ℤ + ℤτ with Im τ &gt; 0, the form E(v, w) = Im(v w̄)/Im τ is a Riemann form: E(τ, 1) = 1, E(iv, iw) = E(v, w), and E(iv, v) = \|v\|²/Im τ (our own check). Every lattice in ℂ is c(ℤ + ℤτ) for some nonzero complex number c, and E(v/c, w/c) is then a Riemann form on it. An isogeny lifts to a complex linear bijection F from V to V′ that sends Λ onto a subgroup of some finite index m in Λ′. A Riemann form on Λ′ gives one on Λ by E(Fv, Fw). A Riemann form E on Λ gives the form m²E(F⁻¹v, F⁻¹w) on Λ′, which has integer values because mΛ′ lies in F(Λ) (our own). Both conditions on E hold for all v and w in V, so they stay true. With the definition by projective embeddings, one must build an embedding of the other torus. The work is the criterion: theta functions made from E give the embedding, and a projective embedding gives E.

**Wikipedia:** [Riemann form](https://en.wikipedia.org/wiki/Riemann_form). It says: “the complex torus ℂ<sup>g</sup>/Λ admits the structure of an abelian variety if and only if there exists an alternating bilinear form α such that (Λ,α) is a Riemann form.”

**Sources:**

- [C. Birkenhake and H. Lange, Complex Abelian Varieties, second edition, Grundlehren der mathematischen Wissenschaften 302, Springer, 2004](https://doi.org/10.1007/978-3-662-06307-1)

### Universal-property Albanese makes every abelian variety its own Albanese

**Remember:** Defining Alb(X) as the initial pointed morphism to an abelian variety makes Alb(A) = A immediate by universality.

*True by definition.* Rank \#8283. MSC 14K30 (Picard schemes, higher Jacobians), 14K05. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Albanese of a pointed variety X is an abelian variety with a pointed morphism a from X. Every pointed morphism from X to an abelian variety factors uniquely through a by a homomorphism.

**Problem.** The Albanese variety of an abelian variety, pointed at its identity, is that same abelian variety.

**How the definition helps.** With the universal property, one only checks that the identity of A is universal. It is, because every pointed map between abelian varieties is a homomorphism, by the rigidity lemma (our own). A Picard construction would instead need biduality, the theorem that the dual of the dual of A is A (our own).

**nLab:** [Albanese variety](https://ncatlab.org/nlab/show/Albanese+variety). It says: “Moreover, the Albanese variety of the Albanese variety is the Albanese variety.”

**Sources:**

- [James S. Milne, Abelian Varieties (course notes)](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### Complex multiplication occurs iff the period ratio is imaginary quadratic

**Remember:** Extra endomorphisms force an elliptic curve's period τ into an imaginary quadratic field, building class fields.

*True by definition.* Rank \#3288. MSC 14K22 (Complex multiplication and abelian varieties), 11G15, 11G05. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A complex abelian variety A of dimension g has complex multiplication if its endomorphism algebra End(A) ⊗ ℚ contains a commutative semisimple subalgebra of dimension 2g over ℚ. Commutative semisimple means a product of number fields; the main case is a CM field of degree 2g. For an elliptic curve, g = 1, and the condition says that End(A) is larger than ℤ.

**Problem.** Let τ be a complex number with Im τ &gt; 0. The elliptic curve ℂ/(ℤ + ℤτ) has complex multiplication exactly when τ is an imaginary quadratic number. Then its endomorphism ring is an order in the field ℚ(τ).

**How the definition helps.** An endomorphism of ℂ/Λ is multiplication by a complex number α with αΛ ⊂ Λ. For Λ = ℤ + ℤτ this says that α = a + bτ and ατ = c + dτ for integers a, b, c and d (our own). If α is not an integer, then b ≠ 0. Substituting the first equation into the second gives bτ² + (a − d)τ − c = 0, so τ is quadratic, and it is not real because Im τ &gt; 0 (our own). Conversely, if Aτ² + Bτ + C = 0 with integers A ≠ 0, B and C, then α = Aτ maps 1 to Aτ and τ to −Bτ − C, so it preserves Λ and is not an integer (our own). The endomorphisms then form a ring of rank 2 inside ℚ(τ), an order (our own). For g &gt; 1 the work is harder: the 2g dimensions force the tangent action to split into g embeddings, a CM type, and Shimura showed that such varieties are defined over number fields.

**Wikipedia:** [Complex multiplication](https://en.wikipedia.org/wiki/Complex_multiplication), [Complex multiplication of abelian varieties](https://en.wikipedia.org/wiki/Complex_multiplication_of_abelian_varieties). It says: “The points of the upper half-plane τ which correspond to the period ratios of elliptic curves over the complex numbers with complex multiplication are precisely the imaginary quadratic numbers.”

**Sources:**

- [J. H. Silverman, The Arithmetic of Elliptic Curves, 2nd edition, Graduate Texts in Mathematics 106, Springer, 2009](https://doi.org/10.1007/978-0-387-09494-6)
- [G. Shimura, Abelian Varieties with Complex Multiplication and Modular Functions, Princeton University Press, 1998](https://doi.org/10.1515/9781400883943)

### Finite translation stabilizer characterizes ample effective divisors on A

**Remember:** An effective divisor D on an abelian variety is ample iff K(𝒪(D)) is finite, proving every abelian variety is projective.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11337. MSC 14K05 (Algebraic theory of abelian varieties), 14C20. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let A be an abelian variety over an algebraically closed field k (a proper integral group variety over k), and let L be a line bundle on A. For a point x, let t<sub>x</sub> be the translation y ↦ x + y. The group K(L) is the set of points x of A with t<sub>x</sub><sup>\*</sup>L ≅ L; it is a closed subgroup of A. A line bundle is ample if a positive power of it gives an embedding in a projective space. For an effective divisor D, let H be the group of points x with D + x = D, where D + x is the translate of D. Then H lies in K(𝒪(D)).

**Problem.** Let D be an effective divisor on A and L = 𝒪(D). Then these are equivalent: L is ample; K(L) is finite; H is finite. So every abelian variety is projective. On E × E, for an elliptic curve E, the divisor E × 0 is not ample, because K contains E × 0. The divisor E × 0 + 0 × E is ample. A nonzero section is needed: if L is ample and dim A &gt; 0, then L⁻¹ has the same finite group K but is not ample.

**How the definition helps.** The group K(L) turns ampleness into a question about a subgroup. For projectivity, let U be an affine open neighbourhood of 0 and D its complement, a divisor. A point x of H has U + x = U, so x lies in U. So H is a closed subgroup inside U; it is proper and affine, hence finite, and D is ample. The theorem itself is the work. Milne (chapter I, Proposition 8.1) proves only that ample implies K(L) finite: the identity component B of K(L) is an abelian variety on which L ⊗ \[−1\]<sup>\*</sup>L is both ample and trivial, so B is a point. Mumford's book Abelian Varieties proves the rest (our own summary). If H is finite, the theorem of the square makes D<sub>x</sub> + D<sub>−x</sub> linearly equivalent to 2D for the translates D<sub>x</sub> of D. So the linear system of 2D has no base point, and a curve that its map contracts would give infinitely many x with D + x = D.

**Wikipedia:** [Theta representation](https://en.wikipedia.org/wiki/Theta_representation). It says: “More generally, one can associate to a line bundle L on an abelian variety A its theta group G(L). … When L is ample, K(L) is finite, and G(L) is a finite algebraic analogue of the Heisenberg group.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### The dual abelian variety parametrizes translation-invariant line bundles

**Remember:** Defining A<sup>∨</sup> as Pic⁰(A) with the universal Poincaré bundle makes double duality A ≅ (A<sup>∨</sup>)<sup>∨</sup> canonical.

*Makes the theorem clean to state or prove.* Rank \#10790. MSC 14K05 (Algebraic theory of abelian varieties), 14K30, 14C22. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The dual abelian variety A<sup>∨</sup> of A represents Pic⁰(A), the functor of translation-invariant line bundles on A, equipped with a universal Poincaré line bundle 𝒫 on A × A<sup>∨</sup>.

**Problem.** A<sup>∨</sup> is an abelian variety of the same dimension as A, isogenous to A via any ample line bundle, and canonically satisfies (A<sup>∨</sup>)<sup>∨</sup> ≅ A.

**How the definition helps.** The universal property makes the statements possible, and it gives the formal ones at once. For example, a homomorphism f : A → B has a dual f<sup>∨</sup> : B<sup>∨</sup> → A<sup>∨</sup>, given by pulling the Poincaré bundle of B back to A × B<sup>∨</sup>. Existence is the work. One shows that φ<sub>L</sub> maps A onto Pic⁰(A) when L is ample, and then makes A<sup>∨</sup> as the quotient A/K(L). In characteristic p, K(L) is a finite group scheme that need not be reduced, so one needs quotients by group schemes. The dual of the dual comes from a symmetric test. Let L be a line bundle on A × B that is trivial on A × 0 and on 0 × B. Then L makes B the dual of A exactly when it makes A the dual of B (our own account, after Milne, chapter I, Theorem 8.9 and Proposition 8.14).

**Wikipedia:** [Dual abelian variety](https://en.wikipedia.org/wiki/Dual_abelian_variety). It says: “Then there is a variety Aᵛ and a line bundle P → A × A<sup>∨</sup>, called the Poincaré bundle, which is a family of degree 0 line bundles parametrized by Aᵛ in the sense of the above definition. Moreover, this family is universal, that is, to any family L parametrized by T is associated a unique morphism f: T → Aᵛ so that L is isomorphic to the pullback of P along the morphism 1<sub>A</sub>×f: A×T → A×Aᵛ.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### Dual isogeny kernels are Cartier duals of the original isogeny kernel

**Remember:** Defining f<sup>∨</sup> : B<sup>∨</sup> → A<sup>∨</sup> by pulling back Pic⁰ bundles makes ker(f<sup>∨</sup>) the Cartier dual of ker(f), preserving degree.

*True by definition.* Rank \#9072. MSC 14K02 (Isogeny), 14L15, 14K05. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let f : A → B be an isogeny of abelian varieties over a field k: a surjective homomorphism whose kernel N is a finite group scheme. The dual abelian variety A<sup>∨</sup> parametrizes the group Pic⁰(A) of line bundles on A that translations do not change. The dual isogeny f<sup>∨</sup> : B<sup>∨</sup> → A<sup>∨</sup> pulls line bundles back along f. The Cartier dual N<sup>∨</sup> of a finite commutative group scheme N is the group scheme of homomorphisms from N to the multiplicative group 𝔾ₘ. The dual of ℤ/n is μₙ, the group scheme of n-th roots of 1.

**Problem.** The dual f<sup>∨</sup> is an isogeny, and its kernel is the Cartier dual N<sup>∨</sup> of the kernel N of f. So f and f<sup>∨</sup> have the same degree. For multiplication by n this says that A<sup>∨</sup>\[n\] is the Cartier dual of A\[n\], which gives a perfect pairing A\[n\] × A<sup>∨</sup>\[n\] → μₙ, the Weil pairing. Let E be an ordinary elliptic curve (one with a point of order p) over an algebraically closed field of characteristic p. The kernel of its Frobenius isogeny, which raises coordinates to the p-th power, is μₚ. So the dual isogeny has kernel ℤ/p and is separable.

**How the definition helps.** By definition, a point of the kernel of f<sup>∨</sup> is a line bundle M on B whose pull-back to A is trivial. Since B is the quotient A/N, such an M is the trivial line bundle on A with an action of N that lifts the translations by N. Such an action is multiplication by an invertible function on N × A. Because A is proper and connected, the function depends only on the point of N, and the rule for an action makes it a homomorphism N → 𝔾ₘ. So the kernel of f<sup>∨</sup> is N<sup>∨</sup> (our own account of the idea; the theorem is Milne, chapter I, Theorem 9.1, which refers to proofs by Mumford and by Oort). The work is descent of line bundles along A → A/N for a finite group scheme N.

**Wikipedia:** [Dual abelian variety](https://en.wikipedia.org/wiki/Dual_abelian_variety). It says: “The n-torsion of an abelian variety and the n-torsion of its dual are dual to each other when n is coprime to the characteristic of the base. In general - for all n - the n-torsion group schemes of dual abelian varieties are Cartier duals of each other.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)
- [F. Oort, Commutative Group Schemes, Lecture Notes in Mathematics 15, Springer, 1966](https://doi.org/10.1007/BFb0097479)

### Every rational map from a smooth variety to an abelian variety is a morphism

**Remember:** Translation symmetry spreads any indeterminacy, so rational maps from smooth varieties to abelian varieties extend.

*Rules out counterexamples. Confidence: medium.* Rank \#11850. MSC 14K05 (Algebraic theory of abelian varieties), 14E05. arXiv math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A rational map from a variety V to a variety W over a field k is a morphism U → W from a dense open subset U of V; two such maps are the same if they agree on a dense open subset. It is defined at a point x if some representative has x in U. An abelian variety over k is a group scheme over k that is proper and geometrically integral.

**Problem.** Let V be a smooth variety over k and A an abelian variety over k. Then every rational map from V to A is a morphism V → A (Weil). So two abelian varieties that are birational are isomorphic, and every rational map from the projective line ℙ¹ to A is constant. Each half of the definition is needed. The map (x, y) ↦ \[x : y\] from the plane to ℙ¹ has no value at the origin: ℙ¹ is proper and is not a group. The map x ↦ 1/x from the line to the multiplicative group 𝔾ₘ has no value at 0: 𝔾ₘ is a group and is not proper.

**How the definition helps.** The proof has one step for each half of the definition (our own account, after Milne, chapter I, Theorems 3.1 and 3.2, Lemma 3.3 and Proposition 3.9). A is proper and V is normal, so by the valuative criterion the map is defined outside a closed set of codimension at least 2. A is a group, so the set where the map φ is not defined is empty or has pure codimension 1. One sees this from the map (x, y) ↦ φ(x) − φ(y) near the diagonal of V × V, because the poles of a rational function on a smooth variety form a divisor. This second step is the work. For ℙ¹: after a translation the map α is a morphism on the line with α(0) = 0, so it is a homomorphism for addition (Milne, Corollary 3.7). On the line minus 0 it also satisfies α(xy) = α(x) + α(y) + c. Then α(x(y − 1)) = α(xy) − α(x) = α(y) + c does not depend on x, so α is constant.

**Wikipedia:** [Convexity (algebraic geometry)](https://en.wikipedia.org/wiki/Convexity_%28algebraic_geometry%29). It says: “If the only maps from a rational curve to X are constants maps, then the pullback of the tangent sheaf is the free sheaf 𝒪<sub>C</sub><sup>⊕n</sup> where n = dim(X). … In particular, Abelian varieties have this property since the Albanese variety of a rational curve C is trivial, and every map from a variety to an Abelian variety factors through the Albanese.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### A principal polarization puts a complex abelian variety in Siegel space

**Remember:** A unimodular Riemann form turns any g-dimensional complex abelian variety into a symmetric matrix with Im(τ) &gt; 0.

*True by definition.* Rank \#11841. MSC 14K10 (Algebraic moduli of abelian varieties, classification), 14K20, 32G20. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A principal polarization on a complex torus V/Λ is a unimodular alternating form on Λ whose associated Hermitian form on V is positive definite.

**Problem.** Every principally polarized complex abelian variety of dimension g is isomorphic to ℂᵍ/(ℤᵍ + τℤᵍ) for a period matrix τ in the Siegel upper half-space ℋ<sub>g</sub>, unique up to Sp<sub>2g</sub>(ℤ).

**How the definition helps.** Principal means that ψ is an alternating form of determinant 1 on Λ, and Λ is a copy of ℤ<sup>2g</sup>. Every such form has a symplectic basis e₁, …, e<sub>g</sub>, f₁, …, f<sub>g</sub>: the form pairs e<sub>k</sub> with f<sub>k</sub> to 1, and all other pairs of basis vectors to 0 (our own). The condition ψ(ix, x) &gt; 0 makes f₁, …, f<sub>g</sub> a complex basis of V. In this basis Λ is ℤ<sup>g</sup> + τℤ<sup>g</sup>, the condition ψ(ix, iy) = ψ(x, y) says that τ is symmetric, and ψ(ix, x) &gt; 0 says that the imaginary part of τ is positive definite (our own). Two symplectic bases differ by a matrix in Sp<sub>2g</sub>(ℤ), and this gives the rule for τ′. For a polarization that is not principal, the form has a diagonal matrix D of elementary divisors, the lattice is Dℤ<sup>g</sup> + τℤ<sup>g</sup>, and Sp<sub>2g</sub>(ℤ) must be replaced by another group (our own). The work is the linear algebra that turns the two conditions on ψ into the two conditions on τ, and the theorem of Lefschetz that a torus with such a form embeds in a projective space.

**Wikipedia:** [Moduli of abelian varieties](https://en.wikipedia.org/wiki/Moduli_of_abelian_varieties), [Siegel upper half-space](https://en.wikipedia.org/wiki/Siegel_upper_half-space). It says: “It turns out all principally polarized Abelian varieties arise this way, giving H<sub>g</sub> the structure of a parameter space for all principally polarized Abelian varieties.”

**Sources:**

- [C. Birkenhake and H. Lange, Complex Abelian Varieties, 2nd edition, Grundlehren der mathematischen Wissenschaften 302, Springer, 2004](https://doi.org/10.1007/978-3-662-06307-1)

### The Weil–Châtelet group H¹(K, A) shows torsor period divides index

**Remember:** Identifying A-torsors with H¹(K, A) makes restriction-corestriction kill any torsor split over degree d.

*True by definition.* Rank \#9746. MSC 14K15 (Arithmetic ground fields for abelian varieties), 12G05, 11G05. arXiv math.NT, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let A be an abelian variety (a connected projective group variety) over a field K with separable closure K̄. A torsor under A, or principal homogeneous space, is a variety X over K with an action A × X → X that becomes, over K̄, the action of A on itself by translation. It is trivial, that is, isomorphic to A with this action, exactly when X has a K-point. The Weil–Châtelet group WC(A/K) is the set of isomorphism classes of torsors. Choose x in X(K̄), and for σ in Gal(K̄/K) let a(σ) be the point of A(K̄) with a(σ) + x = σ(x). This cocycle gives a bijection from WC(A/K) to the Galois cohomology group H¹(K, A), which defines the group law.

**Problem.** Let X be a torsor under A with a point over a finite separable extension L of K of degree d. Then d times the class of X is 0. So the order of the class, called the period, divides every such d. Example: Selmer's curve 3x³ + 4y³ + 5z³ = 0 over ℚ is a torsor under its Jacobian with no rational point. A line meets it in a point of degree 3, so its period is 3.

**How the definition helps.** The bijection with H¹ turns a question on varieties into group cohomology, where two standard maps do the work (our own account). Restriction to L sends the class of X to the class of X over L, which is 0 because X has an L-point. Corestriction back to K after restriction is multiplication by d. So d kills the class. The work is the bijection: every cocycle class must come from a variety, and Weil's descent theorem provides it. In the example, a rational line meets the curve in a divisor of degree 3 defined over ℚ. It is one point of degree 3, because the curve has no rational point. So the period divides 3, and it is not 1.

**Wikipedia:** [Weil–Châtelet group](https://en.wikipedia.org/wiki/Weil%E2%80%93Ch%C3%A2telet_group). It says: “It can be defined directly from Galois cohomology, as H¹(G<sub>K</sub>,A), where G<sub>K</sub> is the absolute Galois group of K.”

**Sources:**

- [S. Lang and J. Tate, Principal homogeneous spaces over abelian varieties, American Journal of Mathematics 80 (1958) 659–684](https://doi.org/10.2307/2372778)
- [S. Lichtenbaum, The period-index problem for elliptic curves, American Journal of Mathematics 90 (1968) 1209–1223](https://doi.org/10.2307/2373297)

### Weight-1 Hodge structures match complex tori with linear algebra

**Remember:** Reading J² = −1 as a Hodge structure of type (−1,0),(0,−1) identifies complex tori with Hodge-equipped lattices.

*True by definition. Confidence: medium.* Rank \#10635. MSC 14K20 (Analytic theory of abelian varieties; abelian integrals and differentials), 14C30, 15A04. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A complex structure on a real vector space V is a real linear map J from V to V with J² = −1. It makes V a complex vector space in which i acts as J. A real Hodge structure on V is a homomorphism h from ℂ<sup>×</sup> to GL(V) whose matrix entries are polynomials in a, b and 1/(a² + b²), where z = a + bi. It has type (−1,0), (0,−1) if every eigenvalue of h(z) on V ⊗ ℂ is z or z̄. The complex structure J gives the homomorphism h(a + bi) = a + bJ.

**Problem.** The rule J = h(i) is a bijection from the Hodge structures of type (−1,0), (0,−1) on V to the complex structures on V. A complex torus is a quotient V/Λ of a complex vector space by a lattice, a discrete subgroup that spans V over ℝ. So a complex torus is the same as a lattice Λ with a Hodge structure of this type on Λ ⊗ ℝ. The homomorphisms of complex tori from V/Λ to V′/Λ′ are the additive maps from Λ to Λ′ whose real extension commutes with h(z) for every z.

**How the definition helps.** If h has this type, then h(z) acts on V ⊗ ℂ as z on one part and as z̄ on the other part. So h(a + bi) = a + b·h(i), and h(i)² = h(−1) = −1 (our own step). In the other direction, a + bJ has the eigenvalue a + bi where J is i, and a − bi where J is −i. A real linear map commutes with every h(z) exactly when it commutes with J, and that means it is complex linear. The work for tori is the fact that every holomorphic homomorphism from V/Λ to V′/Λ′ comes from a complex linear map from V to V′ that sends Λ into Λ′ (our own). The gain is that the general tools for Hodge structures now apply to complex tori (our own).

**Wikipedia:** [Linear complex structure](https://en.wikipedia.org/wiki/Linear_complex_structure). It says: “A complex structure on a real vector space V is a real linear transformation J : V → V such that J² = −id<sub>V</sub>.”

**Sources:**

- [P. Deligne, Théorie de Hodge II, Publ. Math. IHÉS 40 (1971)](https://doi.org/10.1007/BF02684692)
- [C. Birkenhake and H. Lange, Complex Abelian Varieties, second edition, Grundlehren der mathematischen Wissenschaften 302, Springer, 2004](https://doi.org/10.1007/978-3-662-06307-1)

### Zarhin's trick gives (A × A<sup>∨</sup>)⁴ a principal polarization

**Remember:** Combining any polarization with a 4-squares identity on End(A × A<sup>∨</sup>) equips (A × A<sup>∨</sup>)⁴ with an isomorphism to its dual.

*Makes the theorem clean to state or prove.* Rank \#4515. MSC 14K05 (Algebraic theory of abelian varieties), 14K10, 11G10. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let A be an abelian variety over a field k, and let A<sup>∨</sup> be its dual abelian variety, which parametrizes the line bundles on A that translations do not change. A line bundle L on A gives a homomorphism φ<sub>L</sub> : A → A<sup>∨</sup>, x ↦ t<sub>x</sub><sup>\*</sup>L ⊗ L⁻¹, where t<sub>x</sub> is translation by x. A polarization of A is an isogeny λ : A → A<sup>∨</sup> that becomes equal to φ<sub>L</sub> for some ample L after extension to an algebraic closure of k; L need not exist over k (Milne's convention). An isogeny is a surjective homomorphism with finite kernel. The polarization is principal if λ is an isomorphism.

**Problem.** An elliptic curve E has a canonical principal polarization, φ<sub>L</sub> for L = 𝒪((0)). Not every abelian variety has a principal polarization: over ℂ, an abelian surface whose polarizations are all multiples of one polarization of degree 4 has none (our own). Zarhin's trick: if A has a polarization of degree prime to the characteristic of k (always true in characteristic 0), then (A × A<sup>∨</sup>)⁴ has a principal polarization.

**How the definition helps.** The definition asks for a map, not a line bundle, so it works over any field. For an elliptic curve, φ<sub>L</sub> sends x to 𝒪((−x) − (0)), an isomorphism onto E<sup>∨</sup> = Pic⁰(E). The work in Zarhin's trick is this (our own summary of Milne, chapter I, Corollary 13.11 and Theorem 13.12). Let λ have kernel inside A\[m\], with m prime to the characteristic. Corollary 13.11 says: if an endomorphism α of A maps the kernel of λ into itself and α<sup>∨</sup> ∘ λ ∘ α = −λ on A\[m²\], then A × A<sup>∨</sup> is principally polarized. Apply it to A⁴ with λ on each factor. By Lagrange's four-square theorem there are integers a, b, c, d with a² + b² + c² + d² ≡ −1 modulo m². Let α be the 4 × 4 integer matrix of multiplication by the quaternion a + bi + cj + dk. Its dual is its transpose, and the transpose times α is a² + b² + c² + d², which is −1 on A\[m²\].

**Wikipedia:** [Abelian variety](https://en.wikipedia.org/wiki/Abelian_variety), [Zarhin trick](https://en.wikipedia.org/wiki/Zarhin_trick). It says: “A polarisation of an abelian variety is an isogeny from an abelian variety to its dual that is symmetric with respect to double-duality for abelian varieties and for which the pullback of the Poincaré bundle along the associated graph morphism is ample (so it is analogous to a positive definite quadratic form). … In mathematics, the Zarhin trick is a method for eliminating the polarization of abelian varieties A by observing that the abelian variety A⁴ × Â⁴ is principally polarized.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)
- [Ju. G. Zarhin, A remark on endomorphisms of abelian varieties over function fields of finite characteristic, Mathematics of the USSR-Izvestiya 8 (1974) 477–480](https://doi.org/10.1070/IM1974v008n03ABEH002115)

### The Picard scheme isolates the Brauer obstruction to rational line bundles

**Remember:** Sheafifying Pic in fppf gives 0 → Pic(C) → Pic<sub>C/K</sub>(K) → Br(K), showing K-points lift to line bundles.

*Rules out counterexamples. Confidence: medium.* Rank \#10811. MSC 14K30 (Picard schemes, higher Jacobians), 14C22, 14F22. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let C be a smooth, projective, geometrically integral curve over a field K. Let K<sub>s</sub> be a separable closure of K and G its Galois group over K. Pic(C) is the group of line bundles on C. The Picard functor Pic<sub>C/K</sub> is the fppf sheafification of the rule that sends a K-scheme T to Pic(C × T), and a scheme represents it. Its group of K-points is the group of classes of line bundles on C over K<sub>s</sub> that G fixes; such a class need not come from a line bundle on C. Br(K) is the Brauer group, the classes of central simple algebras over K.

**Problem.** There is an exact sequence 0 → Pic(C) → Pic<sub>C/K</sub>(K) → Br(K) → Br(C). If C has a K-point, then Pic(C) → Pic<sub>C/K</sub>(K) is an isomorphism. Let C be the conic x² + y² + z² = 0 over ℝ, which has no real point. Over ℂ it is the projective line, so Pic<sub>C/ℝ</sub>(ℝ) = ℤ, generated by a class of degree 1. But every closed point of C has degree 2, so every line bundle on C has even degree and Pic(C) is 2ℤ. The class of degree 1 maps to the class of Hamilton's quaternions in Br(ℝ) = ℤ/2.

**How the definition helps.** The sheaf condition makes the functor representable, and the sequence is its price (our own account; the terms with Br come from the Hochschild–Serre spectral sequence for C over K<sub>s</sub>). A K-point x of C removes the obstruction. A line bundle with a chosen basis of its fibre at x has no automorphisms, so it descends from K<sub>s</sub> to K; this is the quoted lemma. For the conic, a line bundle of degree 1 would have a space of sections of dimension 2, by the Riemann–Roch theorem, and the zero of a section would be a real point. So the class of degree 1 is a real point of the Picard scheme that no line bundle on C gives. The work is Grothendieck's theorem that the Picard scheme exists.

**Paper or page:** [Picard Schemes of Curves, Lemma 44.7.1](https://stacks.math.columbia.edu/tag/0CDT), [Picard Schemes of Curves, Definition 44.4.1](https://stacks.math.columbia.edu/tag/0B9L), [Picard Schemes of Curves, Lemma 44.4.3](https://stacks.math.columbia.edu/tag/0B9N). It says: “Let k be a field. Let X be a quasi-compact and quasi-separated scheme over k with H⁰(X, 𝒪<sub>X</sub>) = k. If X has a k-rational point, then for any Galois extension k′/k we have Pic(X) = Pic(X<sub>k′</sub>)<sup>Gal(k′/k)</sup>.”

**Sources:**

- [S. Bosch, W. Lütkebohmert and M. Raynaud, Néron Models, Springer, 1990 (chapter 8, the Picard functor)](https://doi.org/10.1007/978-3-642-51438-8)
- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### Dual isogenies make being isogenous an equivalence relation

**Remember:** A surjective map of abelian varieties with finite kernel of degree n has a dual map back multiplying by n.

*True by definition.* Rank \#11338. MSC 14K02 (Isogeny), 14L15. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An isogeny f: A → B of abelian varieties is a surjective homomorphism with finite kernel; its degree n is the order of ker(f).

**Problem.** Every degree-n isogeny f: A → B admits a dual isogeny g: B → A with g ∘ f = \[n\] and f ∘ g = \[n\], making isogeny an equivalence relation.

**How the definition helps.** The kernel N of f is a finite commutative group scheme of order n, and such a group scheme is killed by n (a theorem of Deligne). So N lies in the kernel A\[n\] of \[n\]. The map f makes B the quotient A/N, and \[n\] is trivial on N, so \[n\] factors as g ∘ f. Then f ∘ g ∘ f = f ∘ \[n\] = \[n\] ∘ f, and f is surjective, so f ∘ g = \[n\] (our own account, after Milne, chapter I, Remark 8.6). The work is in three facts: \[n\] is an isogeny, quotients by finite group schemes exist, and Deligne's theorem. The kernel must be taken as a scheme. In characteristic p the Frobenius isogeny of an elliptic curve, which raises coordinates to the p-th power, has degree p and a kernel with only one point.

**Wikipedia:** [Isogeny](https://en.wikipedia.org/wiki/Isogeny). It says: “Two abelian varieties E₁ and E₂ are called isogenous if there is an isogeny E₁ → E₂. This can be shown to be an equivalence relation; in the case of elliptic curves, symmetry is due to the existence of the dual isogeny.”

**Sources:**

- [J. S. Milne, Abelian Varieties (v2.00), course notes, 2008](https://www.jmilne.org/math/CourseNotes/AV.pdf)

### Function-field degree makes isogeny degrees multiply in every characteristic

**Remember:** Defining deg(f) as the function-field extension degree \[K(A):f\*K(B)\] captures inseparable factors so degrees multiply.

*True by definition. Confidence: medium.* Rank \#12010. MSC 14K02 (Isogeny), 14K05. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An isogeny is a surjective homomorphism of abelian varieties with finite kernel. Its degree is the degree of the function field extension it induces by pullback, which also counts inseparable parts such as Frobenius.

**Problem.** The degree of a composite of isogenies is the product of their degrees, also in positive characteristic.

**How the definition helps.** With field degrees, multiplicativity is the tower law for K(C) ⊂ K(B) ⊂ K(A) (our own). Counting kernel points misses the inseparable degree: the p-power Frobenius of an elliptic curve has degree p but no nonzero kernel points (our own).

**Wikipedia:** [Isogeny](https://en.wikipedia.org/wiki/Isogeny). It says: “The degree of the extension K(A) / im f\* is called degree of isogeny”

**Sources:**

- [Joseph H. Silverman, The Arithmetic of Elliptic Curves, Chapter III (2009)](https://doi.org/10.1007/978-0-387-09494-6)

### Borel subgroups are all conjugate and yield the Bruhat cell decomposition

**Remember:** A maximal connected solvable subgroup B makes G/B projective, all Borels conjugate, and G = ⨆ BwB by the Weyl group.

*Makes the theorem clean to state or prove.* Rank \#868. MSC 14L17 (Affine algebraic groups, hyperalgebra constructions), 20G15, 14M17. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Borel subgroup B of a linear algebraic group G is a maximal Zariski-closed connected solvable subgroup (such as upper-triangular matrices in GL<sub>n</sub>).

**Problem.** Over an algebraically closed field, all Borel subgroups of G are conjugate, G/B is a projective variety, and any connected reductive group admits the Bruhat decomposition G = ⨆<sub>w ∈ W</sub> BwB indexed by the Weyl group W = N<sub>G</sub>(T)/T.

**How the definition helps.** Maximality among connected solvable subgroups makes the quotient G/B complete, so Borel's fixed-point theorem immediately forces any other Borel to fix a point of G/B and hence be conjugate to B (our own). The hard work is proving G/B is projective via Chevalley's theorem and building the (B, N)-pair axioms.

**Wikipedia:** [Borel subgroup](https://en.wikipedia.org/wiki/Borel_subgroup), [Bruhat decomposition](https://en.wikipedia.org/wiki/Bruhat_decomposition). It says: “In the theory of algebraic groups, a Borel subgroup of an algebraic group G is a maximal Zariski closed and connected solvable algebraic subgroup. For groups realized over algebraically closed fields, there is a single conjugacy class of Borel subgroups. Borel subgroups are one of the two key ingredients in understanding the structure of simple (more generally, reductive) algebraic groups, in Jacques Tits' theory of groups with a (B, N) pair.”

**Sources:**

- Borel, Linear Algebraic Groups (1991)

### The Hilbert–Mumford criterion tests GIT stability by 1-parameter weights

**Remember:** Testing stability only against 1-parameter subgroups λ : 𝔾ₘ → G reduces GIT stability to a sign check on weights.

*Makes the theorem clean to state or prove.* Rank \#5938. MSC 14L24 (Geometric invariant theory), 14D20. arXiv math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a reductive group G acting linearly on V, a 1-parameter subgroup is a homomorphism λ : 𝔾ₘ → G, decomposing V = ⊕ V<sub>i</sub> into weight spaces λ(t)·v = tⁱv; a point x is numerically semistable if every λ has a non-positive weight in x.

**Problem.** The Hilbert–Mumford criterion proves that a point is GIT semistable (resp. stable) for the full reductive group G if and only if it is semistable (resp. stable) for every 1-parameter subgroup λ : 𝔾ₘ → G.

**How the definition helps.** Reducing an arbitrary non-abelian reductive group action to 1-dimensional 𝔾ₘ-actions replaces finding invariant polynomials with an explicit inequality on integer weights (our own). The hard work is Iwahori–Cartan decomposition over formal Laurent series k((t)) producing a destabilizing 1-parameter subgroup whenever 0 lies in the orbit closure.

**Wikipedia:** [Hilbert–Mumford criterion](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Mumford_criterion). It says: “In mathematics, the Hilbert–Mumford criterion, introduced by David Hilbert and David Mumford, characterizes the semistable and stable points of a group action on a vector space in terms of eigenvalues of 1-parameter subgroups. The Hilbert–Mumford criterion essentially says that the multiplicative group case is the typical situation.”

**Sources:**

- Mumford, Fogarty, and Kirwan, Geometric Invariant Theory (1994)

### Restricting to GIT semistable points produces projective group quotients

**Remember:** Discarding the unstable nullcone where all invariant sections vanish yields a separated projective GIT quotient.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2018. MSC 14L24 (Geometric invariant theory), 14L30. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let a reductive group act on a projective variety with a linearised ample line bundle L, a line bundle with a lift of the action. A point is semistable if some invariant section of a positive power of L is nonzero there. It is stable if, in addition, its orbit is closed among semistable points and its stabiliser is finite.

**Problem.** Let a reductive group act on a projective variety with a linearised ample line bundle. Then the semistable points have a quotient that is a projective variety, and its points over the stable points are exactly the orbits of stable points.

**How the definition helps.** The invariant sections serve as homogeneous coordinates of the quotient, so they define it exactly on the semistable points, and Mumford’s theorem makes it a projective variety (our own summary). Closed orbits make each fibre over a stable point a single orbit (our own).

**nLab:** [geometric invariant theory](https://ncatlab.org/nlab/show/geometric+invariant+theory). It says: “such that the quotient stack on these is "close" to being represented by another projective variety”

**Sources:**

- [David Mumford, John Fogarty, Frances Kirwan, Geometric Invariant Theory, 3rd edition, Ergebnisse der Mathematik 34, Springer (1994; first edition by Mumford, 1965)](https://doi.org/10.1007/978-3-642-57916-5)

### Root data classify connected split reductive groups and define Langlands duals

**Remember:** Pairing characters, cocharacters, roots, and coroots classifies split reductive groups and swaps to the Langlands dual.

*True by definition.* Rank \#2170. MSC 14L17 (Affine algebraic groups, hyperalgebra constructions), 20G15, 20G07. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A root datum is a quadruple (X\*, Φ, X\_\*, Φ<sup>∨</sup>) consisting of dual free ℤ-modules of characters and cocharacters of a split maximal torus T together with finite sets of roots Φ ⊂ X\* and coroots Φ<sup>∨</sup> ⊂ X\_\*.

**Problem.** Demazure–Chevalley's classification states that connected split reductive algebraic groups over any field are in bijection with reduced root data (capturing the center as well as the Dynkin diagram), and swapping (X\*, Φ) ↔︎ (X\_\*, Φ<sup>∨</sup>) canonically builds the Langlands dual group ᴸG.

**How the definition helps.** Including the exact character lattice X\* alongside the root system remembers the center and isogeny class that a Dynkin diagram alone misses, and makes dualizing the group an elementary lattice swap (our own). The hard work is proving every reduced root datum integrates to a unique split reductive group scheme over ℤ (SGA 3).

**Wikipedia:** [Root datum](https://en.wikipedia.org/wiki/Root_datum). It says: “A connected split reductive algebraic group over K is uniquely determined (up to isomorphism) by its root datum, which is always reduced. Conversely, for any root datum there is a reductive algebraic group. A root datum contains slightly more information than the Dynkin diagram, because it also determines the center of the group. If G is a connected reductive group over K, then its Langlands dual group LG is the complex connected reductive group whose root datum is dual to that of G.”

**Sources:**

- Demazure and Grothendieck, Schémas en groupes (SGA 3) (1970)

### Connected solvable actions on complete varieties always have a fixed point

**Remember:** Completeness forces a minimal-dimension orbit of a connected solvable group to be a fixed point, yielding Lie–Kolchin.

*Makes the theorem clean to state or prove.* Rank \#6252. MSC 14L30 (Group actions on varieties or schemes (quotients)), 14L17. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A connected linear algebraic group G is solvable if its derived series terminates at 1; an action on a nonempty complete variety V over an algebraically closed field k is a regular morphism G × V → V.

**Problem.** Borel's fixed-point theorem states that every connected solvable linear algebraic group acting on a nonempty complete variety over k̄ has a fixed point, immediately implying Lie–Kolchin triangularization and conjugacy of Borel subgroups.

**How the definition helps.** By induction on dim G, a closed orbit of minimal dimension is both complete and affine (being a quotient of the abelian group G/\[G,G\]), forcing it to be a single fixed point (our own). The hard work is proving that quotients of connected solvable groups are affine and that a minimal-dimension orbit is closed.

**Wikipedia:** [Borel fixed-point theorem](https://en.wikipedia.org/wiki/Borel_fixed-point_theorem). It says: “If G is a connected, solvable, linear algebraic group acting regularly on a non-empty, complete algebraic variety V over an algebraically closed field k, then there is a G fixed-point of V. The Lie-Kolchin theorem proves this result under the stronger hypothesis that V is a projective variety.”

**Sources:**

- Borel, Groupes linéaires algébriques (1956)

### Chevalley bases construct split simple and exceptional algebraic groups over ℤ

**Remember:** Choosing a Chevalley basis with integer brackets builds split simple and exceptional algebraic groups over every field.

*True by definition.* Rank \#1846. MSC 14L40 (Other algebraic groups (geometric aspects)), 20G40, 17B20. arXiv math.AG, math.RT, math.GR. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Chevalley basis of a complex simple Lie algebra 𝔤 is a basis of coroots H<sub>α<sub>i</sub></sub> and root vectors E\_α whose Lie brackets all have integer structure constants, allowing reduction modulo every prime p.

**Problem.** Chevalley's construction exponentiates the integral Chevalley lattice to define split simple algebraic groups (including the five exceptional groups G₂, F₄, E₆, E₇, E₈) over ℤ and every field, whose finite-field points produce the Chevalley groups of Lie type.

**How the definition helps.** Choosing integer structure constants eliminates denominators so the divided powers E\_αⁿ/n! preserve an integral lattice, turning complex Lie algebras directly into universal group schemes over ℤ (our own). The hard work is verifying signs for extraspecial root pairs and proving simplicity of the resulting finite groups.

**Wikipedia:** [Chevalley basis](https://en.wikipedia.org/wiki/Chevalley_basis), [Group of Lie type](https://en.wikipedia.org/wiki/Group_of_Lie_type). It says: “In mathematics, a Chevalley basis for a simple complex Lie algebra is a basis constructed by Claude Chevalley with the property that all structure constants are integers. Chevalley used these bases to construct analogues of Lie groups over finite fields, called Chevalley groups.”

**Sources:**

- Chevalley, Sur certains groupes simples (1955)

### Cartier's theorem makes every finite-type char-0 group scheme smooth

**Remember:** Translation symmetry forces a char-0 group scheme to be reduced everywhere, whereas μ<sub>p</sub> shows nilpotents arise in char p.

*True by definition.* Rank \#1274. MSC 14L15 (Group schemes), 14G17. arXiv math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let S be a scheme. A group scheme over S is a scheme G over S with a group structure on each set G(T) of morphisms T → G over S, such that each morphism T′ → T over S gives a group homomorphism G(T) → G(T′). Examples: the additive group 𝔾ₐ, with 𝔾ₐ(T) the functions on T under addition; the multiplicative group 𝔾ₘ, with the invertible functions; and μₙ, with the functions f such that fⁿ = 1. Over a field K they are Spec K\[x\], Spec K\[x, 1/x\] and Spec K\[x\]/(xⁿ − 1).

**Problem.** Cartier's theorem: every group scheme locally of finite type over a field K of characteristic 0 is smooth over K. In particular its rings of functions have no nilpotent elements. In characteristic p this fails. Over 𝔽ₚ the group schemes μₚ = Spec 𝔽ₚ\[x\]/(xᵖ − 1) and αₚ = Spec 𝔽ₚ\[x\]/(xᵖ), the kernel of x ↦ xᵖ on 𝔾ₐ, have one point each and are not reduced.

**How the definition helps.** Translations move any point to the identity, so a group scheme looks the same at all its points. In exact form, the sheaf of differentials of G over K is free (Stacks Lemma 39.6.3). In characteristic 0, a scheme locally of finite type over a field with locally free differentials is smooth (Stacks Lemma 33.25.1). This second lemma carries the work, and it uses the characteristic. In characteristic p the derivative of xᵖ is 0, so μₚ and αₚ have free differentials of rank 1 although they have dimension 0 (our own check). Points with values in A = 𝔽ₚ\[ε\]/(ε²) show that they are not trivial: 1 + ε lies in μₚ(A), and ε lies in αₚ(A) (our own).

**Wikipedia:** [Group scheme](https://en.wikipedia.org/wiki/Group_scheme). It says: “If n is not invertible in the base, then this scheme is not smooth. In particular, over a field of characteristic p, μₚ is not smooth.”

**Paper or page:** [Groupoid Schemes, Lemma 39.8.2](https://stacks.math.columbia.edu/tag/047N), [Groupoid Schemes, Lemma 39.6.3](https://stacks.math.columbia.edu/tag/047I), [Varieties, Lemma 33.25.1](https://stacks.math.columbia.edu/tag/04QN). It says: “Let k be a field of characteristic 0. Let G be a locally algebraic group scheme over k. Then the structure morphism G → Spec(k) is smooth, i.e., G is a smooth group scheme.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 047N (Groupoid Schemes, Lemma 39.8.2)](https://stacks.math.columbia.edu/tag/047N)
- [W. C. Waterhouse, Introduction to Affine Group Schemes, Graduate Texts in Mathematics 66, Springer, 1979](https://doi.org/10.1007/978-1-4612-6217-6)

### Étale and fppf torsors classify principal G-bundles via H¹(X, G)

**Remember:** Allowing étale or fppf local trivializations makes G-torsors classify Galois extensions and H¹(X, G).

*Makes the theorem clean to state or prove.* Rank \#5111. MSC 14L30 (Group actions on varieties or schemes (quotients)), 14F20, 14L15. arXiv math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A G-torsor (principal G-bundle) over a scheme X for a Grothendieck topology 𝒯 (such as étale or fppf) is an X-scheme P with a right G-action that becomes G-equivariantly isomorphic to G ×<sub>X</sub> U<sub>i</sub> over some 𝒯-covering {U<sub>i</sub> → X}.

**Problem.** Isomorphism classes of G-torsors are classified by the non-abelian cohomology set H¹\_𝒯(X, G), generalizing Galois extensions (for finite constant G) and line bundles (for G = 𝔾ₘ, where Hilbert's Theorem 90 makes étale and Zariski torsors agree).

**How the definition helps.** Because Zariski opens are too large to trivialize finite covers or conic bundles, passing to étale or fppf local triviality gives the exact geometric objects represented by H¹(X, G) (our own). The hard work is Grothendieck's faithfully flat descent showing every 1-cocycle glues to a scheme when G is affine.

**Wikipedia:** [Torsor (algebraic geometry)](https://en.wikipedia.org/wiki/Torsor_%28algebraic_geometry%29). It says: “In algebraic geometry, a torsor or a principal bundle is an analogue of a principal bundle in algebraic topology. Because there are few open sets in Zariski topology, it is more common to consider torsors in étale topology or some other flat topologies. The notion also generalizes a Galois extension in abstract algebra.”

**Sources:**

- Milne, Étale Cohomology (1980)

### Commutative Hopf algebras make affine group scheme points functorial groups

**Remember:** Comultiplication, counit, and antipode on A turn Hom(A, R) into a group functorially for every ring R.

*True by definition.* Rank \#2287. MSC 14L15 (Group schemes), 16T05. arXiv math.QA, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A commutative Hopf k-algebra is a commutative k-algebra H whose spectrum Spec H is a group object, a scheme with multiplication, identity and inverse morphisms that obey the group axioms.

**Problem.** Let H be a commutative Hopf algebra over k. For each commutative k-algebra R, the algebra maps H → R form a group, naturally in R.

**How the definition helps.** An algebra map H → R is a point of Spec H with values in R, and the group morphisms act on these points (our own). The group axioms are identities of morphisms, so they hold on points, naturally in R (our own).

**nLab:** [Hopf algebra](https://ncatlab.org/nlab/show/Hopf+algebra). It says: “A commutative Hopf monoid in a symmetric monoidal category V is the same as a group object in the opposite category CMon(V)ᵒᵖ”

**Sources:** none listed.

### Algebraic tori correspond contravariantly to free ℤ-lattices with Galois action

**Remember:** Defining a k-torus by splitting to 𝔾ₘʳ over k̄ turns all k-tori contravariantly into finite-rank Galois ℤ-lattices.

*True by definition.* Rank \#1575. MSC 14L40 (Other algebraic groups (geometric aspects)), 14L17, 20G15. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** An algebraic torus T of rank r over a field k is a k-group scheme that becomes isomorphic to 𝔾ₘʳ over a separable closure kˢ (the minimal splitting field E/k trivializing T).

**Problem.** The character-group functor T ↦ X\*(T) = Hom<sub>kˢ</sub>(T<sub>kˢ</sub>, 𝔾ₘ) gives an anti-equivalence between algebraic tori over k and finitely generated free ℤ-modules with continuous Gal(kˢ/k)-action, reducing twisted tori to integral representations of finite Galois groups.

**How the definition helps.** Testing T by homomorphisms into 𝔾ₘ over kˢ captures both the rank r and the exact Galois twist in a single lattice, turning geometric classification into linear algebra over ℤ (our own). The hard work is Galois descent showing every continuous lattice gives a smooth algebraic torus over k.

**Wikipedia:** [Algebraic torus](https://en.wikipedia.org/wiki/Algebraic_torus). It says: “In mathematics, an algebraic torus, where a one dimensional torus is typically denoted by 𝐆𝐦, 𝔾m, 𝕋, or GL⁡(1), is a type of commutative affine algebraic group commonly found in projective algebraic geometry and toric geometry. The torus is said to be split over a field extension E/F if 𝐓(E)≅(E×)r. There is a unique minimal finite extension of F over which 𝐓 is split, which is called the splitting field of 𝐓.”

**Sources:**

- Voskresenskii, Algebraic Groups and Their Birational Invariants (1998)

### Dieudonné modules classify p-divisible groups by semilinear F and V

**Remember:** Encoding p-divisible groups over perfect char-p fields as Witt modules with FV = p classifies height-1 groups.

*True by definition. Confidence: medium.* Rank \#6375. MSC 14L05 (Formal groups, p-divisible groups), 14F30. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let k be a perfect field of characteristic p, let W be its ring of Witt vectors (the p-adic integers ℤₚ when k has p elements), and let σ be the map of W that lifts x ↦ xᵖ. A Dieudonné module is a free W-module M of finite rank with two additive maps F and V such that F(am) = σ(a)F(m), V(σ(a)m) = aV(m) and FV = VF = p. A p-divisible group of height h is a chain of finite commutative group schemes Gₙ of order p<sup>nh</sup>, where Gₙ is the kernel of multiplication by pⁿ on G<sub>n+1</sub>. The Dieudonné functor is an equivalence, which reverses arrows, from the p-divisible groups over k to the Dieudonné modules. It sends the height to the rank.

**Problem.** Over an algebraically closed field of characteristic p there are, up to isomorphism, exactly two p-divisible groups of height 1. They are the constant group ℚₚ/ℤₚ and the group of roots of unity of p-power order.

**How the definition helps.** The functor turns the theorem into a question about modules of rank 1. Let M = We with Fe = ae and Ve = be. Then FV = p gives a·σ(b) = p. So either a is a unit and b is p times a unit, or b is a unit and a is p times a unit (our own). In the first case replace e by ce for a unit c. This multiplies a by σ(c)/c. Over an algebraically closed field every unit of W has the form c/σ(c), so we can make a = 1 and then b = p (our own). The second case is the same with V in place of F. So there are exactly two modules, and they belong to ℚₚ/ℤₚ, where F is bijective, and to the roots of unity, where V is bijective. The work is the proof that the Dieudonné functor is an equivalence.

**Wikipedia:** [Dieudonné module](https://en.wikipedia.org/wiki/Dieudonn%C3%A9_module). It says: “connected p-group schemes correspond to D-modules for which F is nilpotent, and étale group schemes correspond to modules for which F is an isomorphism.”

**Sources:**

- [M. Demazure, Lectures on p-divisible groups, Lecture Notes in Mathematics 302, Springer, 1972](https://doi.org/10.1007/BFb0060741)
- [Yu. I. Manin, The theory of commutative formal groups over fields of finite characteristic, Russian Math. Surveys 18 (1963)](https://doi.org/10.1070/RM1963v018n06ABEH001142)

### Kempf–Ness matches polystable GIT orbits with moment-map zeros

**Remember:** Defining polystable points by closed affine lifts matches them exactly with orbits meeting μ⁻¹(0).

*Rules out counterexamples.* Rank \#7139. MSC 14L24 (Geometric invariant theory), 53D20. arXiv math.DG, math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a complex reductive group acting on projective space through a representation, a point is polystable if the orbit of a nonzero lift in the vector space is closed.

**Problem.** Use the moment map μ of the linearisation and a Hermitian metric invariant under a maximal compact subgroup K. A projective orbit is polystable exactly when it meets μ⁻¹(0), and the intersection is then one K-orbit.

**How the definition helps.** By Kempf–Ness, the moment map vanishes exactly at the shortest vectors of the orbit of a lift (our own summary). A closed orbit contains shortest vectors, and they form one K-orbit (our own summary). With weights 1, −1, 0, the orbit of the lift (1,0,1) approaches (0,0,1) without reaching it, so that point is not polystable (our own example).

**Paper or page:** [Stability conditions and canonical metrics](https://arxiv.org/abs/2302.04966), [Stability conditions and canonical metrics](https://arxiv.org/abs/2302.04966). It says: “A point x∈X is GIT polystable for the G action if and only if G·x intersects μ⁻¹(0). Furthermore, if x is polystable then G·x intersects μ⁻¹(0) is a unique K-orbit.”

**Sources:**

- [J. B. McCarthy, Stability conditions and canonical metrics, arXiv:2302.04966 (2023)](https://arxiv.org/abs/2302.04966)
- [G. Kempf and L. Ness, The length of vectors in representation spaces, Algebraic Geometry, Lecture Notes in Mathematics 732 (1979) 233–243](https://doi.org/10.1007/bfb0066647)

### Formal logarithms linearize char-0 laws while height sorts char-p laws

**Remember:** Integrating 1/F₁(0, x) linearizes 1D formal groups over ℚ-algebras, while p-series height sorts char-p laws.

*True by definition.* Rank \#2208. MSC 14L05 (Formal groups, p-divisible groups), 11S31. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A commutative one-dimensional formal group law over a ring R is a power series F(x, y) over R with F(x, 0) = x, F(x, y) = F(y, x) and F(F(x, y), z) = F(x, F(y, z)). Written in a coordinate x at the identity, a function that generates the ideal of the identity section, the group law of a smooth commutative group scheme of relative dimension 1 over R is such a series. The additive group gives x + y, and the multiplicative group, with x = u − 1, gives x + y + xy. Let F₁ be the derivative of F in its first variable. Over a ℚ-algebra, the logarithm log<sub>F</sub> is the series with constant term 0 and derivative 1/F₁(0, x).

**Problem.** Let F be a commutative one-dimensional formal group law over a ℚ-algebra R. Then log<sub>F</sub>(F(x, y)) = log<sub>F</sub>(x) + log<sub>F</sub>(y), so log<sub>F</sub> is an isomorphism from F to the additive law x + y. Over a field of characteristic p this fails: multiplication by p is the series 0 for x + y and xᵖ for x + y + xy, so these two laws are not isomorphic. The height of F is the number h such that the series for multiplication by p has its first nonzero term in degree pʰ, and ∞ if the series is 0.

**How the definition helps.** The definition of the logarithm makes the theorem a short check. The form dx/F₁(0, x) is invariant, so the derivative in x of log<sub>F</sub>(F(x, y)) equals the derivative of log<sub>F</sub>(x). So log<sub>F</sub>(F(x, y)) − log<sub>F</sub>(x) does not depend on x, and at x = 0 it is log<sub>F</sub>(y). The work is the invariance, which follows from the associative law by a derivative at 0 (our own account). Integrating xⁿ⁻¹ gives xⁿ/n, so the logarithm needs a ℚ-algebra. In characteristic p the height takes its place: over an algebraically closed field it is the only invariant (Lazard; second quote).

**Wikipedia:** [Formal group law](https://en.wikipedia.org/wiki/Formal_group_law). It says: “If F is a commutative n-dimensional formal group law over a commutative ℚ-algebra R, then it is strictly isomorphic to the additive formal group law. … Two one-dimensional formal group laws over an algebraically closed field of characteristic p &gt; 0 are isomorphic if and only if they have the same height, and the height can be any positive integer or ∞.”

**Sources:**

- [J. H. Silverman, The Arithmetic of Elliptic Curves, second edition, Graduate Texts in Mathematics 106, Springer, 2009](https://doi.org/10.1007/978-0-387-09494-6)
- [M. Lazard, Sur les groupes de Lie formels à un paramètre, Bulletin de la Société Mathématique de France 83 (1955) 251–274](https://doi.org/10.24033/bsmf.1462)

### Finite étale group schemes equal finite groups with Galois actions

**Remember:** Requiring a finite group scheme Spec A to be étale makes G ↦ G(Kˢ) an equivalence with finite continuous Gal(Kˢ/K)-groups.

*True by definition.* Rank \#3000. MSC 14L15 (Group schemes), 12F10. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let K be a field, Kˢ a separable closure and G<sub>K</sub> = Gal(Kˢ/K). For a finite group Γ, the constant group scheme Γ<sub>K</sub> is a disjoint union of copies of Spec K, one for each element of Γ. The product sends the copies for g and h to the copy for gh. A finite group scheme G = Spec A over K is étale if A is a finite product of finite separable field extensions of K.

**Problem.** The functor G ↦ G(Kˢ) is an equivalence from the finite étale group schemes over K to the finite groups with a continuous action of G<sub>K</sub> by group automorphisms; continuous means that an open subgroup acts trivially. G is constant exactly when the action is trivial. For n invertible in K, μₙ = Spec K\[x\]/(xⁿ − 1) is finite étale, and it is constant exactly when K holds n distinct n-th roots of unity. So μ₃ is not constant over ℚ, and it becomes ℤ/3 over ℚ(√−3).

**How the definition helps.** The quoted lemma matches the schemes étale over K with the sets that carry a continuous action of G<sub>K</sub>. The equivalence respects products, so a group structure on one side gives a group structure on the other (our own). The work is in the lemma, which is Galois theory in Grothendieck's form: the points of Spec L with values in Kˢ are the embeddings of L in Kˢ. A constant group scheme has all its points over K, so the action is trivial. For μₙ the group is the n-th roots of unity in Kˢ, with the usual Galois action. In characteristic p, μₚ has one point and is not étale, so no Galois set describes it (our own).

**Wikipedia:** [Group scheme](https://en.wikipedia.org/wiki/Group_scheme). It says: “Given a group G, one can form the constant group scheme G<sub>S</sub>. As a scheme, it is a disjoint union of copies of S, and by choosing an identification of these copies with elements of G, one can define the multiplication, unit, and inverse maps by transport of structure.”

**Paper or page:** [Fundamental Groups of Schemes, Lemma 58.2.2](https://stacks.math.columbia.edu/tag/03QR), [Groupoid Schemes, Example 39.5.6](https://stacks.math.columbia.edu/tag/03YW). It says: “Let K be a field. Let K<sup>sep</sup> be a separable closure of K. Consider the profinite group G = Gal(K<sup>sep</sup>/K). The functor schemes étale over K ⟶ G-Sets, X/K ⟼ Mor<sub>Spec(K)</sub>(Spec(K<sup>sep</sup>), X) is an equivalence of categories.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 03QR (Fundamental Groups of Schemes, Lemma 58.2.2)](https://stacks.math.columbia.edu/tag/03QR)
- [W. C. Waterhouse, Introduction to Affine Group Schemes, Graduate Texts in Mathematics 66, Springer, 1979](https://doi.org/10.1007/978-1-4612-6217-6)

### The Lazard ring carries the universal one-dimensional formal group law

**Remember:** Modding coefficient polynomials by associativity and commutativity builds the universal ring of formal group laws.

*True by definition.* Rank \#2800. MSC 14L05 (Formal groups, p-divisible groups), 55N22. arXiv math.AG, math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Lazard ring L is the polynomial ring on the coefficients aᵢⱼ of a general power series F(x,y) = x+y+∑ᵢ,ⱼ≥₁ aᵢⱼxⁱyʲ, divided by exactly the relations that make F commutative and associative.

**Problem.** Every one-dimensional commutative formal group law over a commutative ring R comes from F by a unique ring map L → R.

**How the definition helps.** A ring map L → R is a choice of values for the aᵢⱼ that obeys exactly these relations, which is a formal group law over R (our own explanation). The map is unique because its values on the aᵢⱼ are the coefficients of the law (our own explanation).

**nLab:** [formal group](https://ncatlab.org/nlab/show/formal+group), [Lazard ring](https://ncatlab.org/nlab/show/Lazard+ring). It says: “But this is guaranteed by the vary choice of relations imposed in the definition of the Lazard ring.”

**Sources:**

- [Michel Lazard, Sur les groupes de Lie formels à un paramètre, Bulletin de la Société Mathématique de France 83 (1955) 251](https://doi.org/10.24033/bsmf.1462)
- [Daniel Quillen, On the formal group laws of unoriented and complex cobordism theory, Bulletin of the American Mathematical Society 75 (1969) 1293–1298](https://doi.org/10.1090/S0002-9904-1969-12401-8)

### Frobenius and Verschiebung satisfy V ∘ F = \[p\] and sort order-p groups

**Remember:** Pairing relative Frobenius F with its dual Verschiebung V satisfying V ∘ F = \[p\] cleanly separates ℤ/p, μ<sub>p</sub>, and α<sub>p</sub>.

*True by definition. Confidence: medium.* Rank \#12048. MSC 14L15 (Group schemes), 14G17. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let k be a field of characteristic p and G a commutative group scheme of finite type over k. The scheme G<sup>(p)</sup> is G with each coefficient of its equations raised to the p-th power. The relative Frobenius F : G → G<sup>(p)</sup> raises each coordinate to the p-th power. The Verschiebung V : G<sup>(p)</sup> → G is the natural morphism from G<sup>(p)</sup> to the p-th symmetric power of G, followed by the sum of the p factors. For finite G it is the Cartier dual of the Frobenius of the dual G<sup>D</sup>, the group scheme of homomorphisms from G to the multiplicative group.

**Problem.** V ∘ F is multiplication by p on G, and F ∘ V is multiplication by p on G<sup>(p)</sup>. On the constant group scheme ℤ/p, F is an isomorphism and V = 0. On μₚ, the group scheme of p-th roots of unity, F = 0 and V is an isomorphism. On αₚ, the kernel of x ↦ xᵖ on the additive group, F = 0 and V = 0.

**How the definition helps.** The symmetric-power construction makes V ∘ F = p true by construction. F followed by the morphism to the symmetric power is the diagonal g ↦ (g, …, g), and the sum of p copies of g is pg. Frobenius commutes with every morphism, so F ∘ V equals V ∘ F for the group scheme G<sup>(p)</sup>, which is p (our own summary of Demazure's notes). The work is the morphism to the symmetric power, which exists only in characteristic p, and the proof that V is the Cartier dual of F. In the examples, F is the identity on ℤ/p, and F = 0 on μₚ and αₚ because xᵖ = 1 and xᵖ = 0 there. Cartier duality exchanges ℤ/p and μₚ, fixes αₚ and turns F into V. So V = 0 on ℤ/p and αₚ, and V is an isomorphism on μₚ (our own).

**Wikipedia:** [Verschiebung operator](https://en.wikipedia.org/wiki/Verschiebung_operator). It says: “For finite group schemes it is the Cartier dual of the Frobenius homomorphism. … The Verschiebung operator V and the Frobenius operator F are related by FV = VF = \[p\], where \[p\] is the pth power homomorphism of an abelian group scheme.”

**Sources:**

- [M. Demazure, Lectures on p-Divisible Groups, Lecture Notes in Mathematics 302, Springer, 1972](https://doi.org/10.1007/BFb0060741)
- [S. S. Shatz, Group schemes, formal groups, and p-divisible groups, in: G. Cornell and J. H. Silverman (editors), Arithmetic Geometry, Springer, 1986, 29–78](https://doi.org/10.1007/978-1-4613-8655-1_3)

### Finite flat group schemes split into connected and étale parts

**Remember:** Over a henselian local ring, taking the identity component G⁰ gives 0 → G⁰ → G → G<sup>ét</sup> → 0, splitting over perfect fields.

*True by definition. Confidence: medium.* Rank \#4239. MSC 14L15 (Group schemes), 14G17, 14H52. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let R be a henselian local ring with residue field k: every finite R-algebra is a product of local rings. Fields and complete discrete valuation rings are examples. Let G = Spec A be a commutative finite flat group scheme over R, so A is a product of local rings. The connected part G⁰ is the spectrum of the factor through which the identity section passes. The étale quotient G<sup>ét</sup> is the spectrum of the largest subalgebra of A that is finite étale over R.

**Problem.** G⁰ is a closed subgroup scheme, and G → G<sup>ét</sup> is a flat surjective homomorphism with kernel G⁰. This is the connected–étale sequence 0 → G⁰ → G → G<sup>ét</sup> → 0. If R = k is a perfect field, the sequence splits: G ≅ G⁰ × G<sup>ét</sup>. Let E be an ordinary elliptic curve over an algebraically closed field of characteristic p: the kernel E\[p\] of multiplication by p has p points. Then E\[p\] ≅ μₚ × ℤ/p, where μₚ is the group scheme of p-th roots of unity.

**How the definition helps.** By definition G⁰ has a connected special fibre and G<sup>ét</sup> is étale. The product maps G⁰ × G⁰ into G⁰ because G⁰ × G⁰ is again connected (our own summary of Tate's account). The work is to show that G → G<sup>ét</sup> is a homomorphism with kernel G⁰. Over a perfect field the reduced subscheme G<sub>red</sub> is a closed subgroup scheme (quote), and it maps isomorphically onto G<sup>ét</sup>, which splits the sequence. Over an imperfect field G<sub>red</sub> need not be a subgroup scheme (our own remark). For the ordinary curve, E\[p\]⁰ has order p. The Weil pairing makes E\[p\] its own Cartier dual. So the dual sequence puts μₚ, the dual of the quotient ℤ/p, inside E\[p\]. Since μₚ is connected, it is E\[p\]⁰ (our own).

**Wikipedia:** [Group scheme](https://en.wikipedia.org/wiki/Group_scheme). It says: “Then G is an extension of a finite étale group scheme by G⁰. G has a unique maximal reduced subscheme G<sub>red</sub>, and if k is perfect, then G<sub>red</sub> is a smooth group variety that is a subgroup scheme of G.”

**Paper or page:** [Groupoid Schemes, Lemma 39.7.6](https://stacks.math.columbia.edu/tag/047R). It says: “Let G be a group scheme over a perfect field k. Then the reduction G<sub>red</sub> of G is a closed subgroup scheme of G.”

**Sources:**

- [J. Tate, Finite flat group schemes, in: G. Cornell, J. H. Silverman and G. Stevens (editors), Modular Forms and Fermat's Last Theorem, Springer, 1997, 121–154](https://doi.org/10.1007/978-1-4612-1974-3_5)
- [S. S. Shatz, Group schemes, formal groups, and p-divisible groups, in: G. Cornell and J. H. Silverman (editors), Arithmetic Geometry, Springer, 1986, 29–78](https://doi.org/10.1007/978-1-4613-8655-1_3)

### Cartier duality exchanges finite commutative group schemes like ℤ/n and μₙ

**Remember:** Taking G<sup>D</sup> = Hom(G, 𝔾ₘ) gives an exact involutive duality of finite flat commutative group schemes.

*True by definition.* Rank \#12249. MSC 14L15 (Group schemes), 16T05. arXiv math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a finite locally free commutative group scheme G over S, its Cartier dual G<sup>D</sup> represents the functor T ↦ Hom<sub>T-gp</sub>(G<sub>T</sub>, 𝔾<sub>m,T</sub>) of characters into the multiplicative group.

**Problem.** G<sup>D</sup> is again finite locally free of the same order, satisfies (G<sup>D</sup>)<sup>D</sup> ≅ G, and swaps ℤ/n with μ<sub>n</sub> while sending α<sub>p</sub> to itself.

**How the definition helps.** With the first definition the dual of ℤ/n needs no proof. A homomorphism ℤ/n → 𝔾ₘ over T is fixed by the image u of 1, an invertible function with uⁿ = 1, and that is a point of μₙ(T). With the second definition the double dual is the double dual of a locally free module of finite rank, which is the module itself. The work is to show that the two definitions agree. A character is a function u on G<sub>T</sub> with m<sup>\*</sup>u = u ⊗ u, where m is the product of G, and such functions are the algebra homomorphisms from Hom(A, 𝒪<sub>S</sub>) to the functions on T (our own account). For αₚ the pairing is (a, b) ↦ 1 + ab + (ab)²/2! + ⋯ + (ab)<sup>p−1</sup>/(p − 1)!, the exponential series cut off before degree p. It is bilinear because aᵖ = bᵖ = 0 (our own check).

**Wikipedia:** [Cartier duality](https://en.wikipedia.org/wiki/Cartier_duality). It says: “This functor is representable by a finite flat S-group scheme, and Cartier duality forms an additive involutive antiequivalence from the category of finite flat commutative S-group schemes to itself. … The Cartier dual of the cyclic group ℤ/nℤ of order n is the n-th roots of unity μₙ.”

**Sources:**

- [J. Tate and F. Oort, Group schemes of prime order, Annales scientifiques de l'École normale supérieure (4) 3 (1970) 1–21](https://doi.org/10.24033/asens.1186)
- [S. S. Shatz, Group schemes, formal groups, and p-divisible groups, in: G. Cornell and J. H. Silverman (editors), Arithmetic Geometry, Springer, 1986, 29–78](https://doi.org/10.1007/978-1-4613-8655-1_3)

### Defining stabilizers as fiber products makes them closed subgroup schemes

**Remember:** Forming the stabilizer G<sub>x</sub> as the fiber product of the orbit map with x automatically makes it closed when X is separated.

*True by definition. Confidence: medium.* Rank \#12059. MSC 14L30 (Group actions on varieties or schemes (quotients)), 14L15. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let G be a group scheme over a scheme S: a scheme over S with a multiplication that makes each set G(T) of points with values in T a group. An action of G on a scheme X over S is a morphism σ: G ×<sub>S</sub> X → X over S such that G(T) acts on the set X(T) for every T over S. Let x: S → X be a section of X → S. The orbit map G → X sends g to g·x. The stabilizer G<sub>x</sub> is the fibre product of the orbit map with x: S → X, so G<sub>x</sub>(T) is the set of g in G(T) with g·x = x.

**Problem.** The stabilizer G<sub>x</sub> is a subgroup scheme of G. If X is separated over S, then G<sub>x</sub> is a closed subscheme of G. If S = Spec k for a field k, so that x is a k-rational point, then G<sub>x</sub> is closed in G with no condition on X.

**How the definition helps.** For each T, the set G<sub>x</sub>(T) is the stabilizer of a point in the group G(T), so it is a subgroup. This is the whole proof of the group property (our own wording). The morphism G<sub>x</sub> → G is the base change of x: S → X along the orbit map. A section is always an immersion, so G<sub>x</sub> is a subscheme of G. A section of a separated morphism is a closed immersion, and closed immersions are stable under base change, so G<sub>x</sub> is closed. Over a field, a k-rational point is always a closed immersion Spec k → X (our own remark). Separatedness is needed (our own example). Let the group of order 2 over the affine line S swap the two origins of the affine line with a doubled origin. The stabilizer of one copy of the line is S together with S minus the origin, which is open and not closed in G.

**Wikipedia:** [Group-scheme action](https://en.wikipedia.org/wiki/Group-scheme_action). It says: “The stabilizer of x is the fiber over σ<sub>x</sub> of the map (x, 1<sub>T</sub>): T → X ×<sub>S</sub> T.”

**Paper or page:** [Schemes, Lemma 26.21.11](https://stacks.math.columbia.edu/tag/01KT). It says: “Then s is an immersion. If f is separated then s is a closed immersion.”

**Sources:**

- [The Stacks Project, Tag 022Y (Groupoids, Section 39.10, Actions of group schemes)](https://stacks.math.columbia.edu/tag/022Y)

### Semi-abelian varieties have ℓ-adic Tate modules of rank 2a + t

**Remember:** Extending an a-dimensional abelian variety by a t-dimensional torus makes n-torsion rank n<sup>2a+t</sup> and Tate rank 2a + t.

*True by definition.* Rank \#3609. MSC 14L10 (Group varieties), 14K15, 11G10. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let K be a field with separable closure Kˢ. An abelian variety is a group scheme over K that is smooth, connected and proper. A torus is a group scheme over K that becomes a product of copies of the multiplicative group 𝔾ₘ over Kˢ. A semi-abelian variety is a connected smooth commutative group scheme G of finite type over K with a closed subgroup scheme T that is a torus, such that the quotient A = G/T is an abelian variety. Write t = dim T and a = dim A. For a prime ℓ, the Tate module T<sub>ℓ</sub>G is the inverse limit, along multiplication by ℓ, of the groups of points of order dividing ℓᵐ in G(Kˢ).

**Problem.** Let n be invertible in K. Then the kernel G\[n\] of multiplication by n is finite étale of order n<sup>2a+t</sup>, and G\[n\](Kˢ) ≅ (ℤ/n)<sup>2a+t</sup>. So for a prime ℓ different from the characteristic, T<sub>ℓ</sub>G is a free ℤ<sub>ℓ</sub>-module of rank 2a + t. A unipotent part would add nothing: a connected unipotent group, such as the additive group 𝔾ₐ, has no point of order n other than 0, and in characteristic 0 it has no torsion at all.

**How the definition helps.** The definition is an exact sequence 0 → T → G → A → 0, and the theorem is the snake lemma for multiplication by n on it. Multiplication by n is surjective on T, because over Kˢ it is the n-th power map on each factor 𝔾ₘ. So 0 → T\[n\] → G\[n\] → A\[n\] → 0 is exact. Over Kˢ the group T\[n\] is t copies of the n-th roots of unity, of order nᵗ. The work is the theorem that A\[n\] has order n<sup>2a</sup> (quote). An extension of free ℤ/n-modules is free, which gives the group structure, and the limit over the powers of ℓ gives the Tate module (our own account).

**Wikipedia:** [Abelian variety](https://en.wikipedia.org/wiki/Abelian_variety). It says: “A semiabelian variety is a commutative group variety which is an extension of an abelian variety by a torus.”

**Paper or page:** [Groupoid Schemes, Proposition 39.9.11](https://stacks.math.columbia.edu/tag/03RP). It says: “Let A be an abelian variety over a field k. Then … A\[n\] = Ker(\[n\] : A → A) is a finite group scheme of degree n<sup>2 dim A</sup> over k”

**Sources:**

- [J.-P. Serre and J. Tate, Good reduction of abelian varieties, Annals of Mathematics 88 (1968) 492–517](https://doi.org/10.2307/1970722)
- [S. Bosch, W. Lütkebohmert and M. Raynaud, Néron Models, Ergebnisse der Mathematik und ihrer Grenzgebiete (3) 21, Springer, 1990](https://doi.org/10.1007/978-3-642-51438-8)

### Chevalley's theorem splits connected algebraic groups into linear and abelian

**Remember:** Over a perfect field, any connected smooth algebraic group splits uniquely as an abelian variety by a linear one.

*Makes the theorem clean to state or prove.* Rank \#11595. MSC 14L10 (Group varieties), 20G15, 14K05. arXiv math.AG, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An algebraic group is linear if it is affine (embeds in GL<sub>n</sub>) and an abelian variety if it is proper and connected.

**Problem.** Chevalley's structure theorem: every connected smooth algebraic group G over a perfect field has a unique normal connected smooth linear subgroup H with G/H an abelian variety.

**How the definition helps.** The definitions make the theorem statable, and they give the uniqueness. A connected smooth linear group has only the trivial homomorphism to an abelian variety: the image would be affine, proper and connected, so a point. So if H and H′ both satisfy the theorem, H maps trivially to G/H′, so H lies in H′, and the same holds the other way (our own summary). The existence of H is hard, and the definitions do not help with it. For commutative H the splitting into a torus and a unipotent part is the Jordan decomposition, which needs K perfect (our own remark). Over an imperfect field a smallest such linear subgroup still exists, but it need not be smooth (quote).

**Wikipedia:** [Chevalley's structure theorem](https://en.wikipedia.org/wiki/Chevalley%27s_structure_theorem). It says: “Chevalley's structure theorem states that a smooth connected algebraic group over a perfect field has a unique normal smooth connected affine algebraic subgroup such that the quotient is an abelian variety. … Over non-perfect fields there is still a smallest normal connected linear subgroup such that the quotient is an abelian variety, but the linear subgroup need not be smooth.”

**Sources:**

- [B. Conrad, A modern proof of Chevalley's theorem on algebraic groups, Journal of the Ramanujan Mathematical Society 17 (2002) 1–18](https://math.stanford.edu/~conrad/papers/chev.pdf)
- [S. Bosch, W. Lütkebohmert and M. Raynaud, Néron Models, Ergebnisse der Mathematik und ihrer Grenzgebiete (3) 21, Springer, 1990](https://doi.org/10.1007/978-3-642-51438-8)

### p-divisible groups preserve height 2g and bound p-torsion of abelian varieties

**Remember:** Packaging all pⁿ-torsion schemes A\[pⁿ\] into one p-divisible group preserves height 2g even in characteristic p.

*True by definition. Confidence: medium.* Rank \#13025. MSC 14L05 (Formal groups, p-divisible groups), 14K05, 14G17. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A p-divisible (Barsotti–Tate) group of height h is an inductive system G<sub>1</sub> ⊂ G<sub>2</sub> ⊂ ⋯ of finite flat group schemes of order p<sup>nh</sup> with G<sub>n</sub> = ker(pⁿ : G<sub>n+m</sub> → G<sub>n+m</sub>).

**Problem.** The p-power torsion A\[p<sup>∞</sup>\] of a g-dimensional abelian variety is a p-divisible group of height 2g, implying at most pᵍ physical p-torsion points in characteristic p.

**How the definition helps.** The group scheme A\[p\] has order p<sup>2g</sup> in every characteristic, so the points that seem to be missing are still counted, as multiplicity. Over a perfect field, a finite commutative group scheme is the product of a connected part, which has one point, and an étale part, which has as many points as its order (our own). So the number of points of order dividing p is the order of the étale part of A\[p\], a power pʳ of p. The Frobenius map of A raises coordinates to the pth power. Its kernel is a connected group scheme of order pᵍ. It lies in A\[p\], because multiplication by p is the Frobenius map followed by another map, the Verschiebung (our own). So the connected part of A\[p\] has order at least pᵍ, and the étale part has order at most p<sup>2g</sup>/pᵍ = pᵍ. The work is the proof that A\[pⁿ\] is a finite group scheme of order p<sup>2ng</sup>. It comes from the degree of multiplication by pⁿ on A (our own).

**Wikipedia:** [Barsotti–Tate group](https://en.wikipedia.org/wiki/Barsotti%E2%80%93Tate_group). It says: “This is a p-divisible group of height 2d where d is the dimension of the Abelian variety.”

**Sources:**

- [J. T. Tate, p-divisible groups, in Proceedings of a Conference on Local Fields (Driebergen, 1966), Springer, 1967](https://doi.org/10.1007/978-3-642-87942-5_12)
- [M. Demazure, Lectures on p-divisible groups, Lecture Notes in Mathematics 302, Springer, 1972](https://doi.org/10.1007/BFb0060741)

### Normality rules out finite birational maps that glue or pinch

**Remember:** Integral closure of every local ring forbids gluing or pinching, making finite birational maps open immersions.

*Rules out counterexamples.* Rank \#7398. MSC 14M05 (Varieties defined by ring conditions (factorial, Cohen-Macaulay, seminormal)), 14E05. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A variety is normal if each local ring is a domain that contains every fraction satisfying a monic polynomial over it.

**Problem.** A birational morphism with finite fibres between integral varieties over an algebraically closed field is an open immersion if the target is normal. A normal point has only one branch, which means one point of the normalization above it.

**How the definition helps.** A finite birational map onto a normal variety is an isomorphism, because its functions are fractions integral over the target (our own). Zariski’s main theorem factors the morphism as an open immersion followed by such a finite birational map (our own). A normal variety is its own normalization, so a normal point has one branch (our own). The cusp x² = y³ shows the need: t ↦ (t³, t²) is finite and birational but not an isomorphism.

**Wikipedia:** [Normal scheme](https://en.wikipedia.org/wiki/Normal_scheme), [Zariski's main theorem](https://en.wikipedia.org/wiki/Zariski%27s_main_theorem). It says: “the cuspidal cubic curve X in the affine plane A² defined by x² = y³ is not normal, because there is a finite birational morphism A¹ → X (namely, t maps to (t³, t²)) which is not an isomorphism.”

**Sources:**

- [Oscar Zariski, Foundations of a general theory of birational correspondences, Transactions of the American Mathematical Society 53 (1943) 490–542](https://doi.org/10.1090/S0002-9947-1943-0008468-9)
- [Oscar Zariski, Some results in the arithmetic theory of algebraic varieties, American Journal of Mathematics 61 (1939) 249–294](https://doi.org/10.2307/2371499)

### Cohen–Macaulay schemes force all maximal prime chains to have equal length

**Remember:** Requiring a length-d regular sequence at every d-dimensional point forces unmixed, equal-length prime chains.

*Rules out counterexamples.* Rank \#5467. MSC 14M05 (Varieties defined by ring conditions (factorial, Cohen-Macaulay, seminormal)), 13H10, 13C15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Noetherian local ring R of dimension d is Cohen–Macaulay if its maximal ideal contains elements x<sub>1</sub>, …, x<sub>d</sub> such that each x<sub>i</sub> is a nonzerodivisor on R/(x<sub>1</sub>, …, x<sub>i−1</sub>). Such a list is a regular sequence, and the condition says that the depth of R equals its dimension. A scheme is Cohen–Macaulay if it is locally Noetherian (covered by affine open sets with Noetherian rings) and all its local rings are Cohen–Macaulay.

**Problem.** Let R be the local ring of a Cohen–Macaulay scheme X at a point x. Every maximal chain of prime ideals of R has length dim R, and dim R = dim R<sub>𝔭</sub> + dim R/𝔭 for every prime ideal 𝔭, where R<sub>𝔭</sub> is the local ring of R at 𝔭. So the closure of x has the same codimension in every irreducible component of X through x. Also, a Noetherian Cohen–Macaulay ring A is universally catenary: in each finitely generated A-algebra, all maximal chains of primes between two primes have the same length.

**How the definition helps.** A regular sequence can be removed one element at a time. Dividing R by a nonzerodivisor in the maximal ideal lowers the dimension by exactly 1 and leaves a Cohen–Macaulay ring, so the proofs go by induction on the dimension (our own summary). The work is in the theory of depth: all maximal regular sequences have the same length, and the property passes to localizations and to polynomial rings. A plane and a line that meet in one point, the scheme of k\[x,y,z\]/(xz, yz), are excluded. At the origin the dimension is 2, but the chain from the line to the origin is maximal and has length 1 (our own example).

**Paper or page:** [Commutative Algebra, Lemma 10.104.4](https://stacks.math.columbia.edu/tag/00NA), [Commutative Algebra, Lemma 10.105.9](https://stacks.math.columbia.edu/tag/00NM), [Commutative Algebra, Lemma 10.104.3](https://stacks.math.columbia.edu/tag/00N9). It says: “For any prime 𝔭 ⊂ R we have dim(R) = dim(R<sub>𝔭</sub>) + dim(R/𝔭). … A Noetherian Cohen-Macaulay ring is universally catenary.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 00NA (Commutative Algebra, Lemma 10.104.4)](https://stacks.math.columbia.edu/tag/00NA)
- [The Stacks Project Authors, The Stacks Project, Tag 00NM (Commutative Algebra, Lemma 10.105.9)](https://stacks.math.columbia.edu/tag/00NM)

### Generalized flag varieties G/P are automatically smooth projective homogeneous spaces

**Remember:** Quotienting a reductive group G by a parabolic subgroup P builds every flag variety as a projective space.

*True by definition.* Rank \#5391. MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 14M17, 14L35. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A generalized flag variety is a smooth projective variety X over a field F with a transitive action of a reductive algebraic group G and smooth stabilizer subgroup P, equivalently the homogeneous quotient G/P for a parabolic subgroup P ⊂ G.

**Problem.** Every generalized flag variety G/P embeds equivariantly into projective space via a highest-weight representation, generalizes Grassmannians and partial flag manifolds uniformly across all Lie types, and decomposes into Bruhat–Schubert affine cells.

**How the definition helps.** Defining flag varieties by transitive reductive action with parabolic stabilizer bypasses type-by-type incidence coordinates and transfers all geometry directly to root systems and highest-weight representations (our own). The hard work is constructing the quotient scheme G/P and embedding it via the orbit of a highest-weight line.

**Wikipedia:** [Generalized flag variety](https://en.wikipedia.org/wiki/Generalized_flag_variety). It says: “In the most general sense, a generalized flag variety is defined to mean a projective homogeneous variety, that is, a smooth projective variety X over a field F with a transitive action of a reductive group G (and smooth stabilizer subgroup; that is no restriction for F of characteristic zero).”

**Sources:**

- M. Brion, Lectures on the Geometry of Flag Varieties, Birkhäuser (2005)

### Rationally connected varieties are deformation-invariant and cover all Fano varieties

**Remember:** Connecting any two points by a rational curve gives a deformation-invariant class containing all Fano varieties.

*Makes the theorem clean to state or prove.* Rank \#4355. MSC 14M22 (Rationally connected varieties), 14J45, 14J40. arXiv math.AG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A projective algebraic variety V over an algebraically closed field is rationally connected if through every two general (or arbitrary) points of V there passes the image of a morphism ℙ¹ → V.

**Problem.** Unlike rationality, rational connectedness is invariant under smooth projective deformations in characteristic zero, every smooth Fano variety is rationally connected (Campana; Kollár–Miyaoka–Mori), and any rationally connected fibration over a rationally connected base is rationally connected (Graber–Harris–Starr).

**How the definition helps.** Replacing global birationality to ℙⁿ with path-connectedness by rational curves drops brittle birational obstructions while keeping enough free rational curves to deform stably in families (our own). The hard work is bend-and-break and smoothing combs of rational curves to connect arbitrary pairs of points.

**Wikipedia:** [Rational variety](https://en.wikipedia.org/wiki/Rational_variety). It says: “A rationally connected variety V is a projective algebraic variety over an algebraically closed field such that through every two points there passes the image of a regular map from the projective line into V. Equivalently, a variety is rationally connected if every two points are connected by a rational curve contained in the variety.”

**Sources:**

- J. Kollár, Rational Curves on Algebraic Varieties, Springer (1996)

### Requiring normality matches toric varieties bijectively with rational fans

**Remember:** Normal varieties containing a dense acting torus correspond bijectively to rational polyhedral fans in ℝⁿ.

*Rules out counterexamples.* Rank \#3703. MSC 14M25 (Toric varieties, Newton polyhedra, Okounkov bodies), 32M12. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A normal toric variety is a normal separated variety that contains a split torus as a dense open subset, such that the torus action on itself extends to the variety. A fan is a finite set of strongly convex rational cones in the cocharacter space of the torus. It is closed under taking faces, and any two of its cones meet in a common face.

**Problem.** For a fixed split torus, fans in its cocharacter lattice classify normal toric varieties up to isomorphism restricting to the identity on the torus.

**How the definition helps.** Normality makes each torus-invariant affine chart the semigroup ring of the characters in a rational cone, and the dual cones form the fan (our own). Without normality the cusp, which has a dense torus, gives a chart from a non-saturated semigroup and no cone (our own). The fundamental theorem of toric geometry recovers the fan from the charts and glues the charts of a fan back into the variety (our own summary).

**Wikipedia:** [Toric variety](https://en.wikipedia.org/wiki/Toric_variety). It says: “This correspondence is called the fundamental theorem for toric geometry, and it gives a one-to-one correspondence between normal toric varieties and fans of strongly convex rational cones.”

**Sources:**

- [Michel Demazure, Sous-groupes algébriques de rang maximum du groupe de Cremona, Annales scientifiques de l'École Normale Supérieure 3 (1970) 507–588](https://doi.org/10.24033/asens.1201)
- [G. Kempf, F. Knudsen, D. Mumford, B. Saint-Donat, Toroidal Embeddings I, Lecture Notes in Mathematics 339 (1973)](https://doi.org/10.1007/BFb0070318)

### Serre's R₁ and S₂ conditions characterize normality of schemes

**Remember:** A Noetherian scheme is normal iff it is regular in codimension 1 (R₁) and has depth ≥ 2 elsewhere (S₂).

*Makes the theorem clean to state or prove.* Rank \#7309. MSC 14M05 (Varieties defined by ring conditions (factorial, Cohen-Macaulay, seminormal)), 13C15, 13B22. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Noetherian ring A satisfies R<sub>k</sub> if A\_𝔭 is regular for all primes 𝔭 of height ≤ k, and S<sub>k</sub> if depth A\_𝔭 ≥ min(k, height 𝔭) for every prime 𝔭.

**Problem.** Serre's criterion: a Noetherian ring or locally Noetherian scheme is reduced iff R₀ and S₁ hold, and normal iff R₁ and S₂ hold.

**How the definition helps.** The conditions split normality into a part in codimension 1 and a part about depth. R<sub>1</sub> says that the local rings at primes of height 1 are discrete valuation rings: Noetherian local domains whose maximal ideal has one generator. For a domain, S<sub>2</sub> gives that the ring is the intersection of these local rings, and an intersection of integrally closed rings is integrally closed (our own summary). For a ring that is not a domain, R<sub>0</sub> and S<sub>1</sub> first make it reduced, the same formula holds in its ring of fractions, and the ring is then a finite product of normal domains (our own summary). The work is the intersection formula. Both conditions are needed (our own examples, over a field F). The curve y² = x³ has S<sub>2</sub> and fails R<sub>1</sub> at the origin. Two planes that meet in one point, with ring F\[x,y,z,w\]/(xz, xw, yz, yw), have R<sub>1</sub> and fail S<sub>2</sub> there. F\[x\]/(x²) has S<sub>1</sub> and fails R<sub>0</sub>, and F\[x,y\]/(x², xy) has R<sub>0</sub> and fails S<sub>1</sub>.

**Paper or page:** [Commutative Algebra, Lemma 10.157.4](https://stacks.math.columbia.edu/tag/031S), [Commutative Algebra, Lemma 10.157.3](https://stacks.math.columbia.edu/tag/031R), [Commutative Algebra, Definition 10.157.1](https://stacks.math.columbia.edu/tag/031P), [Properties of Schemes, Lemma 28.12.5](https://stacks.math.columbia.edu/tag/0345). It says: “Let R be a Noetherian ring. The following are equivalent: R is a normal ring, and R has properties (R<sub>1</sub>) and (S<sub>2</sub>).”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 031S (Commutative Algebra, Lemma 10.157.4)](https://stacks.math.columbia.edu/tag/031S)
- [A. Grothendieck, Éléments de géométrie algébrique IV. Étude locale des schémas et des morphismes de schémas, Seconde partie, Publications Mathématiques de l'IHÉS 24 (1965)](https://doi.org/10.1007/BF02684322)

### Unirationality relaxes rationality to dominance by ℙⁿ, splitting in dimension 3

**Remember:** Allowing a dominant map ℙⁿ ⇢ V matches rationality in dim ≤ 2 but separates from it in dim ≥ 3.

*Makes the theorem clean to state or prove.* Rank \#7264. MSC 14M20 (Rational and unirational varieties), 14E08. arXiv math.AG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An algebraic variety V over a field K is unirational if there exists a dominant rational map ℙⁿ ⇢ V, equivalently if its function field K(V) embeds in a purely transcendental extension K(t₁, …, tₙ).

**Problem.** Unirational curves (Lüroth) and complex unirational surfaces (Castelnuovo) are automatically rational, but in dimension three unirational non-rational varieties exist—including smooth quartic threefolds (Iskovskikh–Manin) and Artin–Mumford threefolds with 2-torsion in H³(V, ℤ).

**How the definition helps.** Weakening birational isomorphism to finite dominance keeps explicit rational parametrizations available while making Lüroth's question crisp: whether a subfield of K(t₁,…,tₙ) must itself be purely transcendental (our own). The hard work is inventing birational invariants—like intermediate Jacobians, birational rigidity, or torsion in H³—that survive unirationality yet obstruct rationality.

**Wikipedia:** [Rational variety](https://en.wikipedia.org/wiki/Rational_variety). It says: “A unirational variety V over a field K is one dominated by a rational variety, so that its function field K(V) lies in a pure transcendental field of finite type. Iskovskih &amp; Manin (1971) showed that all non-singular quartic threefolds are irrational, though some of them are unirational. Artin &amp; Mumford (1972) found some unirational 3-folds with non-trivial torsion in their third cohomology group, which implies that they are not rational.”

**Sources:**

- M. Artin and D. Mumford, Some elementary examples of unirational varieties which are not rational, Proc. LMS (1972)

### The Thom–Porteous formula computes degeneracy loci as Chern-class determinants

**Remember:** The rank-≤r degeneracy locus of a bundle map E → F has universal Schur-determinant class in c(F − E).

*Makes the theorem clean to state or prove.* Rank \#10782. MSC 14M12 (Determinantal varieties), 14C17. arXiv math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a morphism φ : E → F of vector bundles of ranks e and f on a variety X, the r-th degeneracy locus D<sub>r</sub>(φ) is the determinantal subscheme where rank(φ) ≤ r, expected to have codimension (e − r)(f − r).

**Problem.** The Thom–Porteous formula asserts that when D<sub>r</sub>(φ) has expected codimension (e − r)(f − r), its fundamental class in the Chow ring equals the Schur determinant Δ<sup>(e−r)</sup><sub>(f−r)</sub>(c(F − E)) in the relative Chern classes of F − E.

**How the definition helps.** Packaging bundle degeneracies as determinantal loci reduces every enumerative rank-drop condition (such as Brill–Noether special divisors) to one universal polynomial in Chern classes (our own). The hard work is lifting φ to the Grassmannian bundle Gr(e − r, E), where the degeneracy locus resolves smoothly to the zero locus of a bundle section.

**Wikipedia:** [Porteous formula](https://en.wikipedia.org/wiki/Porteous_formula). It says: “In mathematics, the Porteous formula, or Thom–Porteous formula, or Giambelli–Thom–Porteous formula, is the expression for the fundamental class of a degeneracy locus (or determinantal variety) of a morphism of vector bundles in terms of Chern classes.”

**Sources:**

- W. Fulton, Intersection Theory, Springer (1998)

### Finite Gorenstein schemes carry a linear form making multiplication nondegenerate

**Remember:** Finite self-injective dimension turns a finite k-algebra into a self-dual Frobenius algebra with perfect pairing.

*True by definition.* Rank \#11228. MSC 14M05 (Varieties defined by ring conditions (factorial, Cohen-Macaulay, seminormal)), 13H10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Noetherian local ring is Gorenstein if it has finite injective dimension as a module over itself: it has a finite resolution by injective modules. A scheme is Gorenstein if it is locally Noetherian and all its local rings are Gorenstein. Let A be a ring of finite dimension as a vector space over a field k. Its scheme Spec A is a finite set of points. For such A the condition says that A is an injective A-module, because finite injective dimension equals the depth (Bass), and the depth is 0 here.

**Problem.** Let A be a commutative algebra of finite dimension over a field k. Then Spec A is Gorenstein exactly when there is a k-linear map e: A → k such that the form (x, y) ↦ e(xy) is nondegenerate. For A = k\[x,y\]/(x², y²) the coefficient of xy is such a map. The algebra k\[x,y\]/(x², xy, y²) has none, so it is not Gorenstein.

**How the definition helps.** The definition says that the ring is its own dual, and over a field the dual is explicit. Let A\* be the space of k-linear maps A → k, with (aφ)(b) = φ(ab). It is an injective A-module, because A-linear maps M → A\* are the same as k-linear maps M → k (our own). A map e gives the A-linear map A → A\* that sends a to b ↦ e(ab). The form is nondegenerate exactly when this map is injective, hence bijective by counting dimensions (our own). The work is the converse. Each local factor of an injective A is an indecomposable injective module, so by Matlis it is the injective hull of its residue field; its dual is the same hull, so A ≅ A\* and e is the image of 1 (our own). In k\[x,y\]/(x², xy, y²) every e is zero on some nonzero v = ax + by, and each multiple of v is a scalar times v, so v pairs to 0 with everything (our own).

**Wikipedia:** [Gorenstein ring](https://en.wikipedia.org/wiki/Gorenstein_ring). It says: “for a field F, a commutative F-algebra R of finite dimension as an F-vector space (hence of dimension zero as a ring) is Gorenstein if and only if there is an F-linear map e: R → F such that the symmetric bilinear form (x, y) := e(xy) on R (as an F-vector space) is nondegenerate.”

**Sources:**

- [H. Bass, On the ubiquity of Gorenstein rings, Mathematische Zeitschrift 82 (1963), 8–28](https://doi.org/10.1007/BF01112819)
- [D. Eisenbud, Commutative Algebra with a View Toward Algebraic Geometry, Graduate Texts in Mathematics 150, Springer, 1995](https://doi.org/10.1007/978-1-4612-5350-1)

### Determinantal varieties cut out rank-≤r matrices by vanishing (r+1)-minors

**Remember:** Vanishing (r+1)-minors cut out rank-≤r matrices as reduced Cohen–Macaulay varieties of codimension (m−r)(n−r).

*True by definition.* Rank \#7285. MSC 14M12 (Determinantal varieties), 13C40. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A determinantal variety is the locus of m × n matrices of rank at most r, defined algebraically by the ideal generated by all (r + 1) × (r + 1) minors of a generic (or parametrized) matrix of linear forms.

**Problem.** Generic determinantal varieties are irreducible, normal, and Cohen–Macaulay of exact codimension (m − r)(n − r), with singular locus equal to the next smaller rank stratum (rank ≤ r − 1); examples include Segre varieties as rank-1 matrices.

**How the definition helps.** Expressing rank bounds directly via minors packages a geometric incidence condition into one GL<sub>m</sub> × GL<sub>n</sub>-invariant ideal whose generic codimension matches parameter counting (our own). The hard work is proving via the Eagon–Northcott complex or Hochster–Eagon principal radical systems that the minor ideal is prime and Cohen–Macaulay.

**Wikipedia:** [Determinantal variety](https://en.wikipedia.org/wiki/Determinantal_variety). It says: “In algebraic geometry, determinantal varieties are spaces of matrices with a given upper bound on their ranks. Their significance comes from the fact that many examples in algebraic geometry are of this form, such as the Segre embedding of a product of two projective spaces.”

**Sources:**

- W. Bruns and U. Vetter, Determinantal Rings, Springer (1988)

### Dimension excess dim V + dim W &gt; n forces projective intersections to be connected

**Remember:** Lifting intersections V ∩ W to the diagonal Δ ⊂ ℙⁿ × ℙⁿ turns dim V + dim W &gt; n into Fulton–Hansen connectedness.

*Makes the theorem clean to state or prove.* Rank \#12489. MSC 14M07 (Low codimension problems in algebraic geometry), 14C17. arXiv math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For irreducible projective subvarieties V, W ⊂ ℙⁿ, rewriting their intersection as the preimage of the diagonal Δ ⊂ ℙⁿ × ℙⁿ under the product inclusion f : V × W → ℙⁿ × ℙⁿ frames intersection connectedness as a property of arbitrary morphisms f : Z → ℙⁿ × ℙⁿ with dim f(Z) &gt; n.

**Problem.** The Fulton–Hansen connectedness theorem states that if Z is a projective variety and f : Z → ℙⁿ × ℙⁿ is a morphism with dim f(Z) &gt; n over an algebraically closed field, then f⁻¹(Δ) is connected; in particular, V ∩ W is connected whenever dim V + dim W &gt; n.

**How the definition helps.** Formulating the statement for any morphism into ℙⁿ × ℙⁿ lets one pass to the join construction in ℙ<sup>2n+1</sup>, where the diagonal becomes a linear subspace and Bertini connectedness applies directly (our own). The hard work is handling inseparability and singular ambient images in arbitrary characteristic.

**Wikipedia:** [Fulton–Hansen connectedness theorem](https://en.wikipedia.org/wiki/Fulton%E2%80%93Hansen_connectedness_theorem). It says: “The formal statement is that if V and W are irreducible algebraic subvarieties of a projective space P, all over an algebraically closed field, and if dim(V) + dim(W) &gt; dim(P), then the intersection U of V and W is connected. More generally, if Z is a projective variety and f : Z → ℙⁿ × ℙⁿ is any morphism such that dim f(Z) &gt; n, then f⁻¹Δ is connected.”

**Sources:**

- W. Fulton and J. Hansen, A connectedness theorem for projective varieties, Ann. of Math. (1979)

### Uniruled varieties are covered by rational curves and have Kodaira dimension −∞

**Remember:** Covering X by a dominant map Y × ℙ¹ ⇢ X kills all plurigenera and characterizes non-pseudoeffective K<sub>X</sub>.

*True by definition.* Rank \#10788. MSC 14M22 (Rationally connected varieties), 14E30. arXiv math.AG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An algebraic variety X over a field k is uniruled if there exist a variety Y and a dominant rational map Y × ℙ¹ ⇢ X that does not factor through the projection to Y—meaning a rational curve passes through every general point of X.

**Problem.** Every smooth projective uniruled variety in characteristic zero has Kodaira dimension −∞, and conversely a smooth projective complex variety is uniruled if and only if its canonical bundle K<sub>X</sub> is not pseudoeffective (Boucksom–Demailly–Păun–Peternell).

**How the definition helps.** Weakening ruledness (birationality to Y × ℙ¹) to mere dominance by Y × ℙ¹ keeps the easy implication that holomorphic pluricanonical forms pull back to zero along the ℙ¹-fibers, while becoming stable under finite covers and birational maps (our own). The hard work is Miyaoka–Mori's bend-and-break proof that negative canonical intersection produces rational curves.

**Wikipedia:** [Ruled variety](https://en.wikipedia.org/wiki/Ruled_variety). It says: “A variety is uniruled if it is covered by a family of rational curves. (More precisely, a variety X is uniruled if there is a variety Y and a dominant rational map Y × ℙ¹ → X which does not factor through the projection to Y.)”

**Sources:**

- O. Debarre, Higher-Dimensional Algebraic Geometry, Springer (2001)

### Bounded lattices make the affine Grassmannian of GL<sub>n</sub> ind-projective

**Remember:** Bounding Laurent-series lattices between t<sup>N</sup> and t<sup>−N</sup> filters the affine Grassmannian into projective varieties.

*True by definition.* Rank \#6402. MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 22E67. arXiv math.AG, math.RT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A lattice is a free ℂ\[\[t\]\]-submodule Λ of rank n in ℂ((t))ⁿ. The affine Grassmannian of GLₙ is the space of all lattices, made precise as a functor that sends a ring R to the R-families of lattices. A lattice Λ is bounded by N when tᴺℂ\[\[t\]\]ⁿ ⊂ Λ ⊂ t⁻ᴺℂ\[\[t\]\]ⁿ.

**Problem.** The affine Grassmannian of GLₙ is an increasing union of projective schemes. So it is an ind-projective ind-scheme.

**How the definition helps.** A lattice bounded by N is the same as a t-stable subspace of the finite-dimensional space t⁻ᴺℂ\[\[t\]\]ⁿ/tᴺℂ\[\[t\]\]ⁿ (our own). Being t-stable is a closed condition in an ordinary Grassmannian, which is projective. Every lattice is bounded by some N, so these closed pieces exhaust the affine Grassmannian (our own). For a general reductive G the work moves into showing that a faithful representation gives a closed embedding of affine Grassmannians (our own).

**nLab:** [affine Grassmannian](https://ncatlab.org/nlab/show/affine+Grassmannian). It says: “An R-family of lattices in k((t))ⁿ is a finitely generated projective submodule Λ of R((t))ⁿ such that Λ ⊗<sub>R</sub>\[\[t\]\] R((t)) = R((t))ⁿ.”

**Wikipedia:** [Affine Grassmannian](https://en.wikipedia.org/wiki/Affine_Grassmannian). It says: “When G is a reductive group, Gr<sub>G</sub> is in fact ind-projective, i.e., an inductive limit of projective schemes.”

**Sources:** none listed.

### Local complete intersections are automatically Cohen–Macaulay and Gorenstein

**Remember:** Cutting out a subscheme by codimension-many equations forces every local ring to be Cohen–Macaulay and Gorenstein.

*True by definition.* Rank \#10382. MSC 14M10 (Complete intersections), 13H10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A scheme of finite type over a field is a local complete intersection if each local ring is a regular local ring modulo a regular sequence (as many equations as its codimension).

**Problem.** Every local complete intersection is Cohen–Macaulay (depth equals dimension at every point) and in fact Gorenstein, so it has no embedded components and carries an invertible dualizing sheaf.

**How the definition helps.** The count of equations becomes a regular sequence (a list as in the problem). The local rings of the polynomial ring are regular (the maximal ideal has as many generators as the dimension), hence Cohen–Macaulay and Gorenstein. In a Cohen–Macaulay local ring, c elements that lower the dimension by c form a regular sequence, and dividing by a nonzerodivisor keeps both properties. So both pass from the polynomial ring to S (our own summary). On a Cohen–Macaulay scheme every associated point is the generic point of an irreducible component, so a dense open set contains them all (our own). The converse fails. The three coordinate axes in 3-space, Spec k\[x,y,z\]/(xy, yz, zx), are reduced of dimension 1, so they are Cohen–Macaulay. Dividing by the nonzerodivisor x + y + z gives k\[x,y\]/(x², xy, y²). There x and y are both killed by the maximal ideal, so this quotient is not Gorenstein, and neither are the axes, and no two equations cut them out near the origin (our own calculation).

**Wikipedia:** [Gorenstein ring](https://en.wikipedia.org/wiki/Gorenstein_ring). It says: “Every local complete intersection ring, in particular every regular local ring, is Gorenstein.”

**Paper or page:** [Commutative Algebra, Lemma 10.135.3](https://stacks.math.columbia.edu/tag/00SB), [Commutative Algebra, Definition 10.135.1](https://stacks.math.columbia.edu/tag/00S9). It says: “If S is a local complete intersection, then S is a Cohen-Macaulay ring.”

**Sources:**

- [The Stacks Project Authors, The Stacks Project, Tag 00SB (Commutative Algebra, Lemma 10.135.3)](https://stacks.math.columbia.edu/tag/00SB)

### Pfaffians take the polynomial square root of skew-symmetric minors

**Remember:** Square-root Pfaffians pf(A)² = det(A) give reduced skew-rank equations and classify codim-3 Gorenstein ideals.

*True by definition.* Rank \#2005. MSC 14M12 (Determinantal varieties), 13H10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a 2m × 2m skew-symmetric matrix A, the Pfaffian pf(A) is the unique degree-m polynomial in the entries of A (normalized on skew-tridiagonal matrices) satisfying pf(A)² = det(A). The Pfaffian variety of skew-symmetric matrices of rank ≤ 2r is cut out by the principal (2r + 2)-Pfaffians.

**Problem.** Principal Pfaffians generate the exact prime radical ideal of skew-symmetric determinantal varieties, and by the Buchsbaum–Eisenbud structure theorem every codimension-3 Gorenstein ideal in a regular local ring is generated by the submaximal Pfaffians of an alternating matrix.

**How the definition helps.** Using the full determinant of a skew-symmetric matrix gives a double equation that is never reduced, whereas extracting its polynomial square root pf(A) immediately supplies the true reduced defining equations and syzygy symmetries (our own). The hard work is Cayley's identity pf(A)² = det(A) and Buchsbaum–Eisenbud's alternating structure on minimal free resolutions.

**Wikipedia:** [Pfaffian](https://en.wikipedia.org/wiki/Pfaffian). It says: “In mathematics, the determinant of an m-by-m skew-symmetric matrix can always be written as the square of a polynomial in the matrix entries. Explicitly, for a skew-symmetric matrix A, pf(A)² = det(A), which was first proved by Cayley (1849).”

**Sources:**

- D. A. Buchsbaum and D. Eisenbud, Algebra structures for finite free resolutions, Amer. J. Math. (1977)

### Residual linkage in a complete intersection forces Cayley–Bacharach dependence

**Remember:** Linking residuals inside a complete intersection preserves Cohen–Macaulayness and forces Cayley–Bacharach.

*Makes the theorem clean to state or prove.* Rank \#5441. MSC 14M06 (Linkage), 14M10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Two equidimensional projective subschemes X, Y ⊂ ℙⁿ of the same codimension are directly linked (in liaison) if their union is a complete intersection Z, algebraically encoded by ideal quotients I<sub>Y</sub> = (I<sub>Z</sub> : I<sub>X</sub>) and I<sub>X</sub> = (I<sub>Z</sub> : I<sub>Y</sub>).

**Problem.** Direct linkage preserves the Cohen–Macaulay property (Peskine–Szpiro), and for two plane cubics meeting in nine points it yields the Cayley–Bacharach theorem: every cubic passing through eight of the nine points automatically passes through the ninth.

**How the definition helps.** Because a complete intersection is Gorenstein, linking X to its residual Y pairs the canonical module of one with the ideal of the other inside Z, so homological properties and linear-system constraints transfer directly across the residual (our own). The hard work is tracking Ext-vanishing and Hilbert functions through the ideal-quotient exact sequence.

**Wikipedia:** [Cayley–Bacharach theorem](https://en.wikipedia.org/wiki/Cayley%E2%80%93Bacharach_theorem), [Complete intersection](https://en.wikipedia.org/wiki/Complete_intersection). It says: “Assume that two cubics C₁ and C₂ in the projective plane meet in nine (different) points, as they do in general over an algebraically closed field. Then every cubic that passes through any eight of the points also passes through the ninth point.”

**Sources:**

- C. Peskine and L. Szpiro, Liaison des variétés algébriques, Invent. Math. (1974)

### Castelnuovo–Mumford regularity controls global generation and Hilbert polynomials

**Remember:** Requiring Hⁱ(ℙⁿ, F(r − i)) = 0 for i &gt; 0 propagates to all higher twists and forces F(r) globally generated.

*True by definition.* Rank \#6615. MSC 14N05 (Projective techniques in algebraic geometry), 14F06, 13D02. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A coherent sheaf F on ℙⁿ is r-regular (in the sense of Castelnuovo–Mumford) if Hⁱ(ℙⁿ, F(r − i)) = 0 for every i &gt; 0; its regularity is the smallest such integer r.

**Problem.** If F is r-regular, then F is s-regular for all s ≥ r, F(r) is generated by global sections, multiplication H⁰(F(m)) ⊗ H⁰(𝒪(1)) → H⁰(F(m+1)) is surjective for m ≥ r, and dim H⁰(F(m)) agrees with its Hilbert polynomial for all m ≥ r.

**How the definition helps.** Shifting the twist downward by the cohomological degree i matches the exact connecting shift in a hyperplane-section sequence, so induction on ambient dimension n propagates vanishing across every higher twist automatically (our own). The hard work is bounding regularity in terms of geometric invariants like degree and codimension (Eisenbud–Goto / Gruson–Lazarsfeld–Peskine).

**Wikipedia:** [Castelnuovo–Mumford regularity](https://en.wikipedia.org/wiki/Castelnuovo%E2%80%93Mumford_regularity). It says: “In algebraic geometry, the Castelnuovo–Mumford regularity of a coherent sheaf F over projective space ℙⁿ is the smallest integer r such that it is r-regular, meaning that Hⁱ(ℙⁿ, F(r − i)) = 0 whenever i &gt; 0. An r-regular sheaf is s-regular for any s ≥ r. If a coherent sheaf is r-regular then F(r) is generated by its global sections.”

**Sources:**

- D. Mumford, Lectures on Curves on an Algebraic Surface, Princeton (1966)

### Schubert cells turn linear incidence problems into cohomology multiplication

**Remember:** Stratifying the Grassmannian by flag incidences builds affine cells whose closures form a cohomology basis.

*True by definition.* Rank \#7626. MSC 14N15 (Classical problems, Schubert calculus), 14M15. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix a complete flag V₁ ⊂ ⋯ ⊂ Vₙ in a vector space V. A Schubert cell in Gr(k, V) consists of k-planes having prescribed intersection dimensions with each Vᵢ, and its closure is a Schubert variety.

**Problem.** Schubert classes form a ℤ-basis of the Chow and cohomology ring of Gr(k, V), turning enumerative counts of linear subspaces (such as the 2 lines meeting 4 lines in ℙ³) into cup products.

**How the definition helps.** Each Schubert cell is an affine space, so the cells give a cellular decomposition with no odd cohomology and immediate basis classes (our own). Moving flags into general position turns transverse geometric intersections into Littlewood–Richardson multiplication (our own).

**Wikipedia:** [Schubert calculus](https://en.wikipedia.org/wiki/Schubert_calculus). It says: “The objects introduced by Schubert are the Schubert cells, which are locally closed sets in a Grassmannian defined by conditions of incidence of a linear subspace in projective space with a given flag.”

**Sources:**

- W. Fulton, Young Tableaux: With Applications to Representation Theory and Geometry, Cambridge University Press (1997)

### Counting plane curves as stable maps gives Kontsevich's recursion

**Remember:** Compactifying maps from nodal marked curves turns rational curve counts on ℙ² into WDVV boundary recursions.

*Makes the theorem clean to state or prove.* Rank \#6460. MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14N10, 53D45. arXiv math.AG, math.SG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** N(d) is the number of rational plane curves of degree d through 3d − 1 general points, defined as a genus-zero Gromov–Witten invariant. This invariant is an intersection number on the compact space of stable maps. A stable map is a map from a nodal curve that has finitely many automorphisms.

**Problem.** The numbers N(d) satisfy Kontsevich's recursion, which computes every N(d) from N(1) = 1. For example, N(2) = 1, N(3) = 12 and N(4) = 620.

**How the definition helps.** The numbers N(d) are the coefficients of the quantum product of the projective plane (our own). The WDVV equation, which says that this product is associative, becomes Kontsevich's recursion when read coefficient by coefficient (our own). The work went into associativity, and into showing that for the projective plane these invariants count actual curves (our own).

**Wikipedia:** [Gromov–Witten invariant](https://en.wikipedia.org/wiki/Gromov%E2%80%93Witten_invariant). It says: “the rest of these numbers can be calculated using a recursive formula, obtained through intersection theory in the moduli space of stable maps”

**Sources:**

- [M. Kontsevich and Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Comm. Math. Phys. 164 (1994) 525–562](https://doi.org/10.1007/BF02101490)
- [W. Fulton and R. Pandharipande, Notes on stable maps and quantum cohomology, Proc. Sympos. Pure Math. 62.2 (1997) 45–96](https://doi.org/10.1090/pspum/062.2/1492534)

### Complete conics resolve double-line degeneracy to count Steiner's 3264 tangent conics

**Remember:** Blowing up double lines in the ℙ⁵ of plane conics removes excess tangencies to count Steiner's 3264 conics.

*Rules out counterexamples.* Rank \#11299. MSC 14N10 (Enumerative problems (combinatorial problems) in algebraic geometry), 14N15. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The space of complete conics is the blowup of the ℙ⁵ of plane conics along the Veronese surface of double lines, equivalently the closure of the graph mapping a smooth conic to its pair (C, C<sup>∨</sup>) of point conic and dual envelope conic in ℙ⁵ × (ℙ⁵)<sup>∨</sup>.

**Problem.** Steiner's conic problem asks for the number of smooth plane conics tangent to five general conics; while naive Bézout counting in ℙ⁵ gives 6⁵ = 7776 (polluted by double lines), intersection theory on the space of complete conics yields the exact answer 3264 (Chasles).

**How the definition helps.** Keeping track of the dual conic alongside the point conic separates degenerate double lines by remembering two marked points on the line, turning the tangency condition into a base-point-free divisor whose five-fold self-intersection is clean and transverse (our own). The hard work is computing the Chow ring of the blown-up space and verifying transversality.

**Wikipedia:** [Steiner's conic problem](https://en.wikipedia.org/wiki/Steiner%27s_conic_problem). It says: “In enumerative geometry, Steiner's conic problem is the problem of finding the number of smooth conics tangent to five given conics in the plane in general position. If the problem is considered in the complex projective plane ℂℙ², the correct solution is 3264.”

**Sources:**

- D. Eisenbud and J. Harris, 3264 and All That, Cambridge (2016)

### Pieri's and Giambelli's formulas compute Grassmannian cohomology from special cycles

**Remember:** Expanding Schubert classes as determinants of single-row special cycles turns intersection into Young-box addition.

*True by definition.* Rank \#8545. MSC 14N15 (Classical problems, Schubert calculus), 14M15, 05E05. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In the cohomology ring H\*(Gr(k, n), ℤ), a special Schubert class σ<sub>r</sub> represents k-planes meeting a single linear subspace of codimension k + r − 1, corresponding to a single-row partition (r).

**Problem.** Pieri's formula multiplies any Schubert class σ\_μ by σ<sub>r</sub> as the sum over partitions λ obtained by adding r boxes with no two in the same column, and Giambelli's formula expresses every Schubert class σ\_λ = det(σ<sub>λᵢ+j−i</sub>) as a determinant of special classes—completely determining all intersection numbers.

**How the definition helps.** Isolating single-row special Schubert cycles as ring generators makes intersection with one hyperplane-type condition purely combinatorial, and determinant elimination immediately expands every general Schubert class in terms of them (our own). The hard work is moving flags transversely to verify the multiplicity-1 Pieri rule.

**Wikipedia:** [Pieri's formula](https://en.wikipedia.org/wiki/Pieri%27s_formula), [Giambelli's formula](https://en.wikipedia.org/wiki/Giambelli%27s_formula). It says: “In mathematics, Pieri's formula describes the product of a Schubert cycle by a special Schubert cycle in the Schubert calculus. Giambelli's formula expresses Schubert classes as determinants in terms of special Schubert classes: σ\_λ = det(σ<sub>λᵢ+j−i</sub>).”

**Sources:**

- W. Fulton, Young Tableaux, Cambridge (1997)

### Adjoint bundles K<sub>X</sub> + mL control base-point freeness and inductive adjunction theory

**Remember:** Twisting ample L by canonical K<sub>X</sub> unlocks Kodaira vanishing, inductive adjunction, and Fujita freeness bounds.

*Makes the theorem clean to state or prove.* Rank \#9917. MSC 14N30 (Adjunction problems), 14C20. arXiv math.AG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a smooth projective n-fold X with ample line bundle L, an adjoint bundle is a twist K<sub>X</sub> + mL pairing the canonical bundle with a positive multiple of L; by the adjunction formula, restricting K<sub>X</sub> + D to a smooth hypersurface D recovers K<sub>D</sub>.

**Problem.** Adjunction theory classifies polarized varieties by the nef threshold of K<sub>X</sub> + mL, and Fujita's conjecture predicts that K<sub>X</sub> + (n + 1)L is always base-point-free and K<sub>X</sub> + (n + 2)L is always very ample (proved for curves, surfaces by Reider, and low dimensions).

**How the definition helps.** Adding K<sub>X</sub> to mL puts every higher cohomology group inside the exact range of Kodaira vanishing, and restriction to a divisor D literally shifts K<sub>X</sub> + D down to K<sub>D</sub> for dimension induction (our own). The hard work is controlling singular members of \|mL\| via multiplier ideals (Angehrn–Siu) to eliminate base points.

**Wikipedia:** [Adjunction formula](https://en.wikipedia.org/wiki/Adjunction_formula), [Fujita conjecture](https://en.wikipedia.org/wiki/Fujita_conjecture). It says: “In mathematics, especially in algebraic geometry and the theory of complex manifolds, the adjunction formula relates the canonical bundle of a variety and a hypersurface inside that variety. It is often used to deduce facts about varieties embedded in well-behaved spaces such as projective space or to prove theorems by induction.”

**Sources:**

- M. C. Beltrametti and A. J. Sommese, The Adjunction Theory of Complex Projective Varieties, de Gruyter (1995)

### Secant varieties turn additive decomposition rank into closed algebraic geometry

**Remember:** Closing the union of k-secant planes turns additive rank bounds into projective varieties with Terracini tangents.

*True by definition.* Rank \#12375. MSC 14N07 (Secant varieties, tensor rank, varieties of sums of powers), 14N05. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The k-th secant variety Σ<sub>k</sub>(V) of a projective variety V ⊂ ℙʳ is the Zariski closure of the union of all linear spaces spanned by k + 1 points of V (with k = 1 giving the variety of secant lines and tangent lines).

**Problem.** For a d-dimensional variety V ⊂ ℙʳ, Σ<sub>k</sub>(V) has dimension at most min(r, kd + d + k), is singular along Σ<sub>k−1</sub>(V) unless it fills ℙʳ, and has tangent space at a general point of ⟨p₀, …, p<sub>k</sub>⟩ given by the span of T<sub>pᵢ</sub>V (Terracini's lemma).

**How the definition helps.** Closing the union of secant planes removes the non-closedness of exact rank-≤k sums (allowing tangent limits), turning additive decomposition problems into projective subvarieties amenable to incidence projections and differential tangent computation (our own). The hard work is classifying defective varieties where Σ<sub>k</sub>(V) drops below its expected dimension.

**Wikipedia:** [Secant variety](https://en.wikipedia.org/wiki/Secant_variety). It says: “More generally, the kth secant variety is the Zariski closure of the union of the linear spaces spanned by collections of k + 1 points on V. If V has dimension d, the dimension of Σ<sub>k</sub> is at most kd + d + k. A useful tool for computing the dimension of a secant variety is Terracini's lemma.”

**Sources:**

- J. M. Landsberg, Tensors: Geometry and Applications, AMS (2012)

### Tensor rank and border rank measure minimal sums of decomposable rank-one tensors

**Remember:** Summing minimal rank-1 Segre atoms—and closing to border rank—links tensor complexity to secant equations.

*Makes the theorem clean to state or prove.* Rank \#10284. MSC 14N07 (Secant varieties, tensor rank, varieties of sums of powers), 15A69. arXiv math.AG, math.NA. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The tensor rank of a multilinear tensor T ∈ V₁ ⊗ ⋯ ⊗ V<sub>d</sub> is the smallest R such that T is a sum of R rank-1 (decomposable) tensors; its border rank is the smallest k such that \[T\] lies in the k-th secant variety of the Segre variety.

**Problem.** Unlike matrix rank, tensor rank is not lower semicontinuous (limits of rank-2 tensors can have rank 3), whereas border rank is cut out by polynomial equations of secant varieties—governing the asymptotic exponent ω of fast matrix multiplication (Strassen).

**How the definition helps.** Breaking tensors into rank-1 Segre atoms lifts matrix rank to higher order, and passing to the closure (border rank) repairs the failure of semicontinuity so algebraic equations (like Strassen's invariants and flattenings) can prove lower bounds (our own). The hard work is finding explicit defining equations of secant varieties of Segre products.

**Wikipedia:** [Tensor rank decomposition](https://en.wikipedia.org/wiki/Tensor_rank_decomposition). It says: “In multilinear algebra, the tensor rank decomposition or rank-R decomposition is the decomposition of a tensor as a sum of R rank-1 tensors, where R is minimal. Computing this decomposition is an open problem.”

**Sources:**

- J. M. Landsberg, Tensors: Geometry and Applications, AMS (2012)

### Castelnuovo's bound forces maximal-genus curves onto minimal-degree surfaces

**Remember:** Bounding hyperplane-section Hilbert functions yields Castelnuovo's genus bound, attained on scrolls or Veronese.

*Makes the theorem clean to state or prove.* Rank \#12782. MSC 14N25 (Varieties of low degree), 14H50. arXiv math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Castelnuovo curve in ℙⁿ is a nondegenerate irreducible curve of degree d attaining Castelnuovo's maximum possible arithmetic genus g ≤ (n − 1)m(m − 1)/2 + mε, where d − 1 = m(n − 1) + ε with 0 ≤ ε &lt; n − 1.

**Problem.** Every nondegenerate degree-d curve in ℙⁿ satisfies Castelnuovo's genus bound, and for d ≥ 2n + 1 every extremal Castelnuovo curve lies on a surface of minimal degree—either a rational normal scroll or the Veronese surface.

**How the definition helps.** Slicing C by a general hyperplane produces d points in uniform position whose Hilbert function grows as slowly as possible only when they impose minimal independent conditions on quadrics, pinning the curve inside a minimal-degree surface (our own). The hard work is proving the uniform-position lemma and reconstructing the ambient surface from the quadrics vanishing on the hyperplane section.

**Wikipedia:** [Castelnuovo curve](https://en.wikipedia.org/wiki/Castelnuovo_curve). It says: “In algebraic geometry, a Castelnuovo curve, studied by Castelnuovo (1889), is a curve in projective space ℙⁿ of maximal genus g among irreducible non-degenerate curves of given degree d. Castelnuovo showed that the maximal genus is given by the Castelnuovo bound g ≤ (n − 1)m(m − 1)/2 + mε. Castelnuovo described the curves satisfying this bound, showing in particular that they lie on either a rational normal scroll or on the Veronese surface.”

**Sources:**

- E. Arbarello, M. Cornalba, P. A. Griffiths, and J. Harris, Geometry of Algebraic Curves I, Springer (1985)

### Genus-zero Gromov–Witten invariants deform cup product into quantum cohomology

**Remember:** Using 3-point Gromov–Witten counts as structure constants builds an associative quantum ring with unit \[X\].

*True by definition.* Rank \#5987. MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45. arXiv math.AG, math.SG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Gromov–Witten invariants are integrals over moduli spaces of stable maps, and these spaces carry forgetful maps that drop a marked point and stabilize the domain. Inserting the unit class 1 at a marked point means integrating a class pulled back along this map.

**Problem.** A genus-zero invariant with the unit class inserted vanishes unless the curve class is zero and there are three marked points. So the unit class 1 is the identity element of the quantum product.

**How the definition helps.** The integrand is pulled back along the forgetful map from a space of real dimension two less, so its integral is zero (our own). The usual proof counts curves through a cycle dual to the unit and needs general position; the forgetful map avoids this (our own). The exception is constant maps with three marked points, where the invariant is the cup product (our own).

**Wikipedia:** [Quantum cohomology](https://en.wikipedia.org/wiki/Quantum_cohomology). It says: “The identity element 1 ∈ H⁰(X) is also the identity element for small quantum cohomology.”

**Paper or page:** [Gromov-Witten invariants in family and quantum cohomology](https://arxiv.org/abs/2408.06616v2). It says: “The following holds: T₀\*Tᵢ = Tᵢ = Tᵢ\*T₀ for all 0 ≤ i ≤ m.”

**Sources:**

- [M. Kontsevich and Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Comm. Math. Phys. 164 (1994) 525–562](https://doi.org/10.1007/BF02101490)

### Minimal-degree varieties deg X = codim X + 1 are scrolls, quadrics, or Veronese

**Remember:** Hitting the lower bound deg X = codim X + 1 classifies all nondegenerate surfaces into scrolls and Veronese.

*Rules out counterexamples.* Rank \#12987. MSC 14N25 (Varieties of low degree), 14M07. arXiv math.AG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A nondegenerate irreducible projective variety X ⊂ ℙᵐ satisfies the universal lower bound deg(X) ≥ codim(X) + 1; it is a variety of minimal degree when equality deg(X) = codim(X) + 1 holds. A rational normal scroll is a smooth ruled surface of minimal degree m − 1 in ℙᵐ.

**Problem.** The del Pezzo–Bertini theorem classifies every irreducible nondegenerate variety of minimal degree: it is either a quadric hypersurface, a rational normal scroll, the Veronese surface in ℙ⁵, or a cone over one of these.

**How the definition helps.** Requiring degree to hit the sharpest possible lower bound leaves zero room for extra syzygies or positive genus in generic hyperplane sections, forcing inductive projections from points on X to stay rational and ruled (our own). The hard work is distinguishing the single non-scroll exception—the Veronese surface—during hyperplane induction.

**Wikipedia:** [Rational normal scroll](https://en.wikipedia.org/wiki/Rational_normal_scroll). It says: “In mathematics, a rational normal scroll is a ruled surface of degree n in projective space of dimension n + 1. A non-degenerate irreducible surface of degree m − 1 in ℙᵐ is either a rational normal scroll or the Veronese surface.”

**Sources:**

- D. Eisenbud and J. Harris, On varieties of minimal degree, Proc. Symp. Pure Math. (1987)

### Convexity makes genus-zero stable map spaces smooth of expected dimension

**Remember:** Requiring H¹(ℙ¹, f\*TX) = 0 on every rational curve makes genus-0 stable map moduli smooth of expected dimension.

*Rules out counterexamples.* Rank \#10936. MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14D23. arXiv math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth projective variety X is convex when H¹(P¹, f\*TX) = 0 for every map f from the projective line to X. Homogeneous spaces such as projective spaces, Grassmannians and flag varieties are convex.

**Problem.** For convex X, the space of genus-zero stable maps with n marked points in curve class β is a smooth proper orbifold. Its complex dimension is dim X + c₁(β) + n − 3, where c₁(β) is the degree of the tangent bundle of X on β.

**How the definition helps.** Deformations of a stable map are obstructed in H¹(C, f\*TX), so vanishing makes the space smooth of expected dimension (our own). Excluded is a rigid rational curve in a Calabi–Yau threefold, whose degree-d covers form a family of dimension 2d − 2, not zero (our own). The work went into the deformation theory of stable maps (our own).

**Wikipedia:** [Stable map](https://en.wikipedia.org/wiki/Stable_map). It says: “However, when X is convex - that is, when h¹(C, f\*TX) = 0 for every genus 0 stable map (C, p₁, …, pₙ, f) - the space M̄<sub>0</sub>,n(X, β) is well-behaved”

**Sources:**

- [W. Fulton and R. Pandharipande, Notes on stable maps and quantum cohomology, Proc. Sympos. Pure Math. 62.2 (1997) 45–96](https://doi.org/10.1090/pspum/062.2/1492534)

### Allowing denominators makes every nonnegative polynomial a sum of rational squares

**Remember:** Relaxing polynomial sums of squares to rational squares solves Hilbert's 17th problem for all nonnegative forms.

*Makes the theorem clean to state or prove.* Rank \#5620. MSC 14P05 (Real algebraic sets), 11E25. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A multivariate polynomial f ∈ ℝ\[x₁, …, xₙ\] is nonnegative (positive semidefinite) if f(x) ≥ 0 for all x ∈ ℝⁿ; Hilbert's 17th problem asks whether every such f is a sum of squares of rational functions ∑ (pᵢ/qᵢ)².

**Problem.** Artin's theorem proves that every globally nonnegative real polynomial is a finite sum of squares of rational functions, even though polynomial sums of squares strictly fail (as shown by Hilbert's non-constructive proof and Motzkin's explicit sextic).

**How the definition helps.** Allowing squared denominators removes the rigid Newton-polytope constraints that block polynomial sums of squares, letting Artin–Schreier field orderings test positivity directly: if f fails to be a sum of rational squares, some ordering makes f negative and Tarski transfer yields a real counterexample point (our own). The hard work is Artin's specialization lemma from real closures of function fields back to ℝⁿ.

**Wikipedia:** [Hilbert's seventeenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_seventeenth_problem). It says: “Hilbert's seventeenth problem is one of the 23 of Hilbert's problems set out in a celebrated list compiled in 1900 by David Hilbert. The original question may be reformulated as: Given a multivariate polynomial that takes only non-negative values over the reals, can it be represented as a sum of squares of rational functions?”

**Sources:**

- E. Artin, Über die Zerlegung definiter Funktionen in Quadrate, Abh. Math. Sem. Hamburg (1927)

### O-minimal structures force tame cell decomposition from a one-dimensional axiom

**Remember:** Requiring every definable 1D set to be finitely many points and intervals enforces tame topology in all dimensions.

*True by definition.* Rank \#6743. MSC 14P10 (Semialgebraic sets and related spaces), 03C64, 32B20. arXiv math.LO, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An expansion (M, &lt;, …) of a dense linear order is an o-minimal structure if every definable subset of M (with parameters) is a finite union of points and open intervals.

**Problem.** Every o-minimal structure satisfies cell decomposition, uniform finiteness of connected components, and triangulation in all dimensions ℝⁿ—simultaneously governing semialgebraic sets, restricted subanalytic sets (ℝ<sub>an</sub>), and the real exponential field ℝ<sub>exp</sub> (Wilkie).

**How the definition helps.** Forbidding pathological oscillations already on the line ℝ propagates inductively via fiberwise projections to every ℝⁿ, delivering Grothendieck's dream of tame topology from a single 1-dimensional axiom (our own). The hard work is Knight–Pillay–Steinhorn's monotonicity theorem and Wilkie's model-completeness proof for exp.

**Wikipedia:** [O-minimal theory](https://en.wikipedia.org/wiki/O-minimal_theory). It says: “In mathematical logic, and more specifically in model theory, an infinite structure (M, &lt;, …) that is totally ordered by &lt; is called an o-minimal structure if and only if every definable subset X ⊆ M (with parameters taken from M) is a finite union of intervals and points.”

**Sources:**

- L. van den Dries, Tame Topology and O-minimal Structures, Cambridge (1998)

### Real radical ideals are determined by their real zeros

**Remember:** Closing an ideal so ∑ fⱼ² ∈ I forces each fⱼ ∈ I makes real radical ideals match real zero sets bijectively.

*Rules out counterexamples.* Rank \#10564. MSC 14P05 (Real algebraic sets), 13A15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An ideal I in ℝ\[x₁,…,xₙ\] is real radical if, for every finite list of polynomials, ∑ⱼ fⱼ² ∈ I implies every fⱼ ∈ I.

**Problem.** Let I be a real radical ideal in a polynomial ring in finitely many variables over ℝ. Then I consists exactly of the polynomials vanishing on all common real zeros of I.

**How the definition helps.** A sum of real squares is zero only when each square is, so the ideal of all polynomials vanishing on a real set is real radical. The real Nullstellensatz gives the converse (our own). The prime ideal (x² + y²) is not real radical: it misses x, although x vanishes at its only real zero (our own example).

**Wikipedia:** [Real radical](https://en.wikipedia.org/wiki/Real_radical). It says: “However, one can recover a similar theorem, the real Nullstellensatz, by using the real radical in place of the (ordinary) radical.”

**Sources:** none listed.

### Subanalytic sets close semi-analytic sets under proper real-analytic projections

**Remember:** Closing semi-analytic sets under proper real-analytic projections fixes projection failure while staying tame.

*True by definition.* Rank \#8028. MSC 14P15 (Real-analytic and semi-analytic sets), 32B20. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A subset X of a real-analytic manifold M is subanalytic if locally every point has a neighborhood U in which X ∩ U is a finite union of sets of the form f(A) \\ g(B), where f, g are proper real-analytic maps and A, B are relatively compact semi-analytic sets.

**Problem.** Unlike semi-analytic sets (whose projections can fail to be semi-analytic, as in Osgood's example), subanalytic sets are closed under finite unions, intersections, proper projections, and complements (Gabrielov's theorem), and admit locally finite Whitney stratifications.

**How the definition helps.** Explicitly building proper projections into the definition cures the failure of quantifier elimination for real-analytic inequalities while retaining enough local finiteness to remain tame (our own). The hard work is Gabrielov's complement theorem and Hironaka's uniformization/rectilinearization of subanalytic sets.

**Wikipedia:** [Subanalytic set](https://en.wikipedia.org/wiki/Subanalytic_set). It says: “In mathematics, particularly in the subfield of real analytic geometry, a subanalytic set is a set of points (for example in Euclidean space) defined in a way broader than for semianalytic sets. Subanalytic sets still have a reasonable local description in terms of submanifolds.”

**Sources:**

- E. Bierstone and P. D. Milman, Semianalytic and subanalytic sets, Publ. Math. IHÉS (1988)

### Compactness turns strict positivity on semialgebraic sets into preordering sums

**Remember:** Compactness of W lets Schmüdgen certify every strictly positive polynomial in the preordering without denominators.

*Rules out counterexamples.* Rank \#6839. MSC 14P05 (Real algebraic sets), 14P10, 13J30. arXiv math.AG, math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a finite family F ⊂ ℝ\[x₁,…,xₙ\] cutting out a basic closed semialgebraic set W = {x ∈ ℝⁿ : f(x) ≥ 0 for all f ∈ F}, a polynomial p is strictly positive on W if p(x) &gt; 0 for every x ∈ W.

**Problem.** Schmüdgen's Positivstellensatz states that when W ⊂ ℝⁿ is compact, every polynomial p strictly positive on W lies in the preordering generated by F—a finite sum of products of elements of F multiplied by polynomial sums of squares, with no denominators needed.

**How the definition helps.** Compactness of W rules out runaway behavior at infinity, allowing functional-analytic moment theory (or real-spectrum bounds) to eliminate the denominators of Stengle's general Positivstellensatz (our own). The hard work is Schmüdgen's operator-theoretic solution of the K-moment problem.

**Wikipedia:** [Krivine–Stengle Positivstellensatz](https://en.wikipedia.org/wiki/Krivine%E2%80%93Stengle_Positivstellensatz), [Positive polynomial](https://en.wikipedia.org/wiki/Positive_polynomial). It says: “If the semialgebraic set W = {x ∈ ℝⁿ \| ∀f ∈ F, f(x) ≥ 0} is compact, then each polynomial p ∈ ℝ\[X₁, …, Xₙ\] that is strictly positive on W can be written as a polynomial in the defining functions of W with sums-of-squares coefficients.”

**Sources:**

- K. Schmüdgen, The K-moment problem for compact semi-algebraic sets, Math. Ann. (1991)

### Nash manifolds realize every compact smooth manifold as a real algebraic variety

**Remember:** Semialgebraic analytic submanifolds let Nash–Tognoli realize every compact smooth manifold algebraically.

*True by definition.* Rank \#11090. MSC 14P20 (Nash functions and manifolds), 14P25, 57R12. arXiv math.AG, math.GT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Nash manifold is a semialgebraic real-analytic submanifold of ℝⁿ, with Nash mappings defined as real-analytic maps having semialgebraic graphs; its local ring of germs is the Henselization of rational functions.

**Problem.** Nash proved every compact smooth manifold is diffeomorphic to a connected component of a real algebraic set (hence admits a Nash manifold structure), and Tognoli proved it is diffeomorphic to a whole nonsingular affine real algebraic variety; moreover, the ring of global Nash functions is Noetherian (Risler–Efroymson).

**How the definition helps.** Combining analytic smoothness with semialgebraic algebraicity keeps the implicit function theorem and tubular approximations available while forcing every coordinate function to obey a polynomial equation (our own). The hard work is Tognoli's algebraic cobordism approximation killing unwanted extra connected components.

**Wikipedia:** [Nash function](https://en.wikipedia.org/wiki/Nash_function). It says: “Along with Nash functions one defines Nash manifolds, which are semialgebraic analytic submanifolds of some ℝⁿ. Nash functions and manifolds are named after John Forbes Nash, Jr., who proved (1952) that any compact smooth manifold admits a Nash manifold structure. The fact that the ring of Nash functions on a Nash manifold is noetherian was proved independently (1973) by Jean-Jacques Risler and Gustave Efroymson.”

**Sources:**

- J. Nash, Real algebraic manifolds, Ann. of Math. (1952)

### Real oval schemes frame the topological classification in Hilbert's sixteenth problem

**Remember:** Recording nested ovals of real plane curves as real schemes frames Hilbert's 16th problem and topological bounds.

*Makes the theorem clean to state or prove.* Rank \#8021. MSC 14P25 (Topology of real algebraic varieties), 14H50. arXiv math.AG, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The real scheme (isotopy type) of a smooth degree-m real plane curve C ⊂ ℝℙ² records the nesting tree of its ovals (two-sided components) in ℝℙ², distinguishing positive and negative ovals by nesting parity (as in Ragsdale's 1906 conjecture).

**Problem.** The first part of Hilbert's 16th problem asks which real schemes occur for smooth real plane curves of degree m; classified completely through degree 7 (Gudkov, Viro), while Ragsdale's bound on positive/negative oval imbalance was disproved by Viro (1979) and Itenberg.

**How the definition helps.** Reducing continuous embeddings in ℝℙ² to discrete nesting trees of ovals converts real algebraic topology into finite combinatorial invariants constrained by Bézout's theorem, branched double covers of ℂℙ², and signature theorems (our own). The hard work is ruling out fake schemes with 4-manifold Rokhlin congruences and realizing all valid ones.

**Wikipedia:** [Hilbert's sixteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_sixteenth_problem), [Ragsdale conjecture](https://en.wikipedia.org/wiki/Ragsdale_conjecture). It says: “Actually the problem consists of two similar problems: An investigation of the relative positions of the branches of real algebraic curves of degree n (and similarly for algebraic surfaces). The Ragsdale conjecture concerns the possible arrangements of real algebraic curves embedded in the projective plane.”

**Sources:**

- O. Ya. Viro, Progress in the topology of real algebraic varieties over the last six years, Russian Math. Surveys (1986)

### Preorderings turn real semialgebraic infeasibility into algebraic certificates

**Remember:** Generating a preordering by inequalities and squares turns semialgebraic emptiness into a certificate for −1.

*True by definition.* Rank \#12071. MSC 14P10 (Semialgebraic sets and related spaces), 13J30. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For finite polynomial sets F, G in ℝ\[x₁, …, xₙ\], the preordering P(F) is the subsemiring generated by F and all squares of polynomials, and I(G) is the ideal generated by G.

**Problem.** Krivine–Stengle Positivstellensatz: the semialgebraic set {f ≥ 0 (f ∈ F), g = 0 (g ∈ G)} is empty over ℝ (or any real closed field) if and only if −1 ∈ P(F) + I(G).

**How the definition helps.** Any element of P(F) + I(G) is manifestly nonnegative on the semialgebraic set, so writing −1 in P(F) + I(G) instantly certifies emptiness (our own). The converse uses Artin–Schreier orderings and generalizes Hilbert's Nullstellensatz to real inequalities (our own).

**Wikipedia:** [Krivine–Stengle Positivstellensatz](https://en.wikipedia.org/wiki/Krivine%E2%80%93Stengle_Positivstellensatz). It says: “In other words, P(F, G) = C + I, where C is the cone generated by F (i.e., the subsemiring of R\[X₁, ..., Xₙ\] generated by F and arbitrary squares) and I is the ideal generated by G.”

**Sources:**

- J. Bochnak, M. Coste, M.-F. Roy, Real Algebraic Geometry, Springer (1998)
- G. Stengle, A Nullstellensatz and a Positivstellensatz in semialgebraic geometry, Math. Ann. 207 (1974), 87–97

### Effective Nullstellensatz bounds reduce insolvability to finite linear algebra

**Remember:** Bounding deg(gᵢfᵢ) ≤ max(3, d)ⁿ in 1 = ∑ gᵢfᵢ turns Hilbert's Weak Nullstellensatz into finite linear algebra.

*Makes the theorem clean to state or prove.* Rank \#2491. MSC 14Q20 (Effectivity, complexity and computational aspects of algebraic geometry), 14A10, 13P15. arXiv math.AG, cs.CC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A Nullstellensatz certificate for an inconsistent system f₁ = ⋯ = f<sub>m</sub> = 0 in K\[x₁, …, xₙ\] over an algebraically closed field is a Bézout identity 1 = ∑ gᵢfᵢ; an effective Nullstellensatz gives an explicit a priori upper bound on deg(gᵢfᵢ) in terms of n and d = max deg(fᵢ).

**Problem.** Kollár's sharp effective Nullstellensatz (improving Brownawell) proves that if f₁, …, f<sub>m</sub> have no common zero over K̄ and d ≥ 3, then 1 = ∑ gᵢfᵢ holds with deg(gᵢfᵢ) ≤ dⁿ—making algebraic feasibility decidable by finite linear algebra in single-exponential time.

**How the definition helps.** Once the cofactor degrees are bounded a priori, equating coefficients of 1 = ∑ gᵢfᵢ becomes an explicit linear system over K, turning an existential algebraic theorem into a finite decision procedure (our own). The hard work is Kollár's intersection-theoretic proof achieving the sharp Bézout bound dⁿ instead of doubly exponential bounds.

**Wikipedia:** [Hilbert's Nullstellensatz](https://en.wikipedia.org/wiki/Hilbert%27s_Nullstellensatz). It says: “If the system does not have a solution (a₁, …, aₙ) ∈ Kⁿ, then there is an 'algebraic reason' for this situation: namely, this occurs precisely when there exist polynomials g₁, …, g<sub>m</sub> ∈ K\[X₁, …, Xₙ\] such that g₁f₁ + ⋯ + g<sub>mf</sub><sub>m</sub> = 1.”

**Sources:**

- J. Kollár, Sharp effective Nullstellensatz, J. AMS (1988)

### Macaulay's multivariate resultant detects projective roots in one determinant ratio

**Remember:** Taking Macaulay's critical-degree determinant ratio eliminates all n variables of n homogeneous equations at once.

*True by definition.* Rank \#7556. MSC 14Q20 (Effectivity, complexity and computational aspects of algebraic geometry), 13P15. arXiv math.AG, cs.SC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The multivariate (Macaulay) resultant Res(F₁, …, Fₙ) of n homogeneous polynomials in n variables of degrees d₁, …, dₙ is the unique irreducible integer polynomial in their coefficients (normalized on x₁<sup>d₁</sup>, …, xₙ<sup>dₙ</sup>) that vanishes if and only if F₁ = ⋯ = Fₙ = 0 has a nontrivial projective solution.

**Problem.** Macaulay proved that Res(F₁, …, Fₙ) equals the exact quotient det(M)/det(M') of two explicit Sylvester-type coefficient matrices in degree D = 1 + ∑ (dᵢ − 1), providing closed-form single-step multivariate elimination without Buchberger degree blowup.

**How the definition helps.** Working in the exact critical degree D where a regular sequence's Koszul complex becomes exact turns simultaneous root existence into rank drop of a finite-dimensional linear multiplication map (our own). The hard work is Macaulay's cancellation theorem proving the extraneous factor det(M') divides det(M) identically.

**Wikipedia:** [Resultant](https://en.wikipedia.org/wiki/Resultant). It says: “The resultant of n homogeneous polynomials in n variables (also called multivariate resultant, or Macaulay's resultant) is a generalization of the usual n = 2 case, due to Macaulay. It is, along with Gröbner bases, one of the main tools of elimination theory.”

**Sources:**

- D. A. Cox, J. Little, and D. O'Shea, Using Algebraic Geometry, Springer (2005)

### Chow forms encode any d-dimensional projective variety as one hypersurface

**Remember:** Recording which codimension-(d+1) planes meet X encodes any d-dimensional variety as a single polynomial.

*True by definition.* Rank \#8825. MSC 14Q15 (Computational aspects of higher-dimensional varieties), 14C05. arXiv math.AG, cs.SC. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The Chow form of an irreducible d-dimensional projective variety X ⊂ ℙⁿ of degree δ is the unique (up to scale) defining polynomial of the hypersurface in the Grassmannian Gr(n − d, n + 1) parametrizing linear subspaces of codimension d + 1 that intersect X; its coefficients give the Chow embedding into projective space.

**Problem.** The Chow form uniquely determines X (and more generally any effective algebraic cycle of fixed dimension and degree, forming the projective Chow variety Gr(d+1, δ, n+1)), generalizing Plücker coordinates of linear subspaces to arbitrary degree-δ varieties.

**How the definition helps.** Testing incidence with linear subspaces of complementary dimension converts a multi-equation ideal of arbitrary codimension into a single hypersurface polynomial of degree δ whose linear factors recover points of X (our own). The hard work is computing Chow forms efficiently via elimination and describing the defining equations of the Chow variety itself.

**Wikipedia:** [Chow variety](https://en.wikipedia.org/wiki/Chow_variety). It says: “More precisely, the Chow variety Gr(k, d, n) is the fine moduli variety parametrizing all effective algebraic cycles of dimension k − 1 and degree d in ℙ<sup>n−1</sup>. The Chow variety Gr(k, d, n) may be constructed via a Chow embedding into a sufficiently large projective space. This is a direct generalization of the construction of a Grassmannian variety via the Plücker embedding.”

**Sources:**

- I. M. Gelfand, M. M. Kapranov, and A. V. Zelevinsky, Discriminants, Resultants, and Multidimensional Determinants, Birkhäuser (1994)

### The Gröbner fan partitions all monomial orders of an ideal into finitely many cones

**Remember:** Grouping weight vectors with identical initial ideals partitions ℝⁿ into a finite fan governing all Gröbner bases.

*Makes the theorem clean to state or prove.* Rank \#10682. MSC 14Q20 (Effectivity, complexity and computational aspects of algebraic geometry), 13P10, 14T15. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Gröbner fan of a homogeneous polynomial ideal I ⊂ k\[x₁, …, xₙ\] is the polyhedral fan in ℝⁿ whose cones are equivalence classes of weight vectors w inducing the same initial ideal in<sub>w</sub>(I).

**Problem.** Every polynomial ideal has only finitely many distinct initial ideals (Mora–Robbiano; Bayer–Morrison), its Gröbner fan is a complete polyhedral fan (normal fan of the state polytope), and the tropical variety Trop(I) is precisely the subfan of cones whose initial ideals contain no monomials.

**How the definition helps.** Replacing the uncountable space of all monomial orders with equivalence cones of weight vectors turns Gröbner-basis conversion (Gröbner walk) into walking across walls of a finite convex fan (our own). The hard work is proving finiteness of distinct initial ideals and convexity of the state polytope.

**Wikipedia:** [Gröbner fan](https://en.wikipedia.org/wiki/Gr%C3%B6bner_fan). It says: “In computer algebra, the Gröbner fan of an ideal in the ring of polynomials is a concept in the theory of Gröbner bases. It is defined to be a fan consisting of cones that correspond to different monomial orders on that ideal. Gröbner fan is a base for the nowadays active field of tropical geometry.”

**Sources:**

- B. Sturmfels, Gröbner Bases and Convex Polytopes, AMS (1996)

### Homotopy continuation tracks all isolated roots along generic complex paths

**Remember:** Inserting a random complex γ into γt g(x) + (1−t) f(x) avoids real singularities so paths track all isolated roots.

*Makes the theorem clean to state or prove.* Rank \#8351. MSC 14Q65 (Geometric aspects of numerical algebraic geometry), 65H10, 14N10. arXiv math.AG, math.NA. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** In numerical algebraic geometry, homotopy continuation solves a target polynomial system f(x) = 0 by choosing a start system g(x) = 0 with known roots and tracking the solution paths of H(x, t) = γ t g(x) + (1 − t) f(x) = 0 from t = 1 to t = 0 for a generic complex constant γ ∈ ℂ\*.

**Problem.** Because the discriminant locus of singular systems has complex codimension at least 1 (real codimension ≥ 2), a generic complex γ-trick avoids all singularities along t ∈ (0, 1\] with probability 1 (Bertini's theorem), guaranteeing every isolated complex solution of f = 0 is reached.

**How the definition helps.** Lifting the real interval \[0, 1\] into complex parameter space via the random phase γ turns real codimension-1 walls into real codimension-2 points that paths miss completely, letting ODE predictor-corrector tracking find all solutions in parallel (our own). The hard work is building sharp start systems (like polyhedral BKK homotopies) and certifying singular endpoints via endgames.

**Wikipedia:** [Numerical algebraic geometry](https://en.wikipedia.org/wiki/Numerical_algebraic_geometry). It says: “Because f and g are polynomial, homotopy continuation in this context is theoretically guaranteed to compute all solutions of f, due to Bertini's theorem. The choice of start system impacts the computational time, in that those that take significant effort (such as the polyhedral method) are much sharper.”

**Sources:**

- A. J. Sommese and C. W. Wampler, The Numerical Solution of Systems of Polynomials Arising in Engineering and Science, World Scientific (2005)

### Hyperelliptic normal form turns Jacobian arithmetic into fast polynomial algebra

**Remember:** Writing a curve as y² + h(x)y = f(x) lets Cantor's algorithm add Jacobian classes via pairs of small polynomials.

*True by definition.* Rank \#4978. MSC 14Q05 (Computational aspects of algebraic curves), 14H40, 11G30. arXiv math.AG, math.NT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A hyperelliptic curve of genus g ≥ 2 is a smooth curve admitting a degree-2 cover of ℙ¹, given in affine normal form by y² + h(x)y = f(x) with deg f = 2g + 1 or 2g + 2, deg h ≤ g + 1, and no singular points.

**Problem.** Every divisor class in the Jacobian of an imaginary hyperelliptic curve has a unique reduced Mumford representation (u(x), v(x)) with deg u ≤ g and u \| (v² + hv − f), letting Cantor's algorithm perform group addition in O(g²) field operations.

**How the definition helps.** Realizing the curve as a double cover of ℙ¹ equips it with the hyperelliptic involution (x, y) ↦ (x, −y − h(x)), so Riemann–Roch reduction cancels conjugate pairs by Euclidean polynomial division instead of solving high-dimensional linear systems (our own). The hard work is proving uniqueness of reduced divisors and extending Cantor's composition-reduction steps to even-degree models.

**Wikipedia:** [Hyperelliptic curve](https://en.wikipedia.org/wiki/Hyperelliptic_curve). It says: “In algebraic geometry, a hyperelliptic curve is an algebraic curve of genus g &gt; 1, given by an equation of the form y² + h(x)y = f(x) where f(x) is a polynomial of degree n = 2g + 1 &gt; 4 or n = 2g + 2 &gt; 4 with n distinct roots, and h(x) is a polynomial of degree &lt; g + 2.”

**Sources:**

- D. G. Cantor, Computing in the Jacobian of a hyperelliptic curve, Math. Comp. (1987)

### Noether's criterion reduces ℙ¹-fibered surface parametrization to conics over k(t)

**Remember:** A ℙ¹-fibration over ℙ¹ certifies surface rationality and reduces parametrization to solving one conic over k(t).

*Makes the theorem clean to state or prove.* Rank \#10443. MSC 14Q10 (Computational aspects of algebraic surfaces), 14J26, 14E08. arXiv math.AG, cs.SC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A rational surface is a surface birational to ℙ²; a pencil of rational curves on a smooth projective surface S defines a morphism φ : S → ℙ¹ whose generic fiber is a smooth conic (isomorphic to ℙ¹ over an algebraic closure).

**Problem.** Noether's theorem on rationality for surfaces proves that any smooth projective complex surface admitting a morphism φ : S → ℙ¹ with general fiber ℙ¹ is rational—providing the core engine of Schicho's algorithm for parametrizing rational surfaces.

**How the definition helps.** Viewing the general fiber as a conic curve over the function field ℂ(t) invokes Tsen's theorem to find a rational section over ℂ(t), which immediately parametrizes the entire surface birationally as ℙ¹ × ℙ¹ (our own). The hard work in algorithmic surface parametrization is using adjoint linear systems to find a conic bundle or del Pezzo model first.

**Wikipedia:** [Noether's theorem on rationality for surfaces](https://en.wikipedia.org/wiki/Noether%27s_theorem_on_rationality_for_surfaces), [Rational surface](https://en.wikipedia.org/wiki/Rational_surface). It says: “Let S be an algebraic surface that is non-singular and projective. Suppose there is a morphism φ from S to the projective line, with general fibre also a projective line. Then the theorem states that S is rational.”

**Sources:**

- J. Schicho, Rational parametrization of surfaces, J. Symbolic Comput. (1998)

### Wu's characteristic sets automate geometry proofs by ascending pseudo-division

**Remember:** Pseudo-dividing hypotheses into an ascending Ritt–Wu chain proves generic geometry theorems by zero remainders.

*True by definition.* Rank \#10942. MSC 14Q15 (Computational aspects of higher-dimensional varieties), 68W30. arXiv cs.SC, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A characteristic set (Ritt–Wu) of a polynomial ideal is a minimal ascending chain of polynomials ordered by main variable and degree such that every polynomial in the ideal has pseudo-remainder zero upon iterated pseudo-division by the chain.

**Problem.** Wu's method decomposes any geometric hypothesis system into finitely many ascending characteristic sets and proves a polynomial conclusion holds generically (away from explicit nondegeneracy initials) whenever its successive pseudo-remainder vanishes.

**How the definition helps.** Pseudo-division clears denominators automatically using powers of leading initials, sidestepping field inversions and explicitly isolating the exact geometric nondegeneracy conditions (such as non-collinearity) required for a theorem to hold (our own). The hard work is factoring irreducible ascending chains when a geometry problem splits into degenerate and generic branches.

**Wikipedia:** [Wu's method of characteristic set](https://en.wikipedia.org/wiki/Wu%27s_method_of_characteristic_set). It says: “Wenjun Wu's method is an algorithm for solving multivariate polynomial equations introduced in the late 1970s by the Chinese mathematician Wen-Tsun Wu. This method is based on the mathematical concept of characteristic set introduced in the late 1940s by J. F. Ritt. Wu's method is powerful for mechanical theorem proving in elementary geometry.”

**Sources:**

- W.-T. Wu, Basic principles of mechanical theorem proving in elementary geometries, J. Automated Reasoning (1986)

### Regular chains split polynomial systems into triangular equidimensional components

**Remember:** Triangularizing polynomial systems into regular chains with invertible initials splits equidimensional components.

*True by definition.* Rank \#8823. MSC 14Q15 (Computational aspects of higher-dimensional varieties), 13P15, 68W30. arXiv cs.SC, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A triangular decomposition expresses the solution set of a polynomial system S as a finite union of quasi-components defined by regular chains—triangular sequences of polynomials in strictly increasing main variables whose leading coefficients (initials) are nonzerodivisors modulo the earlier equations.

**Problem.** Every algebraic variety decomposes algorithmically into finitely many unmixed equidimensional regular-chain components (Kalkbrener; Lazard; Aubry–Maza), avoiding full primary decomposition while supporting exact dimension, emptiness, and real-root solving.

**How the definition helps.** Enforcing invertibility of leading initials at every triangular step prevents degenerate vanishing of leading terms from injecting lower-dimensional extraneous components, making back-substitution behave like Gaussian elimination for nonlinear systems (our own). The hard work is splitting cases whenever a gcd modulo a previous chain branches.

**Wikipedia:** [Triangular decomposition](https://en.wikipedia.org/wiki/Triangular_decomposition). It says: “In computer algebra, a triangular decomposition of a polynomial system S is a set of simpler polynomial systems S₁, …, S<sub>e</sub> such that a point is a solution of S if and only if it is a solution of one of the systems S₁, …, S<sub>e</sub>. When the purpose is to describe the solution set of S in the algebraic closure of its coefficient field, those simpler systems are regular chains.”

**Sources:**

- C. Chen and M. Moreno Maza, Algorithms for computing triangular decomposition of polynomial systems, J. Symbolic Comput. (2012)

### Witness sets reduce positive-dimensional varieties to isolated homotopy points

**Remember:** Slicing a d-dimensional variety by a generic codimension-d plane represents it by finitely many witness points.

*Makes the theorem clean to state or prove.* Rank \#10814. MSC 14Q65 (Geometric aspects of numerical algebraic geometry), 65H10. arXiv math.AG, math.NA. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A witness set for an equidimensional affine variety V(F) ⊂ ℂⁿ of dimension d is the triple (F, L, W), where L is a generic linear space of codimension d and W = V(F) ∩ L is the finite set of deg(V) intersection points.

**Problem.** Numerical homotopy continuation tracks isolated solutions of a start system to W, enabling numerical irreducible decomposition, degree computation, and membership testing for positive-dimensional varieties.

**How the definition helps.** Bertini's theorem ensures that a generic linear slice of complementary dimension meets V transversely in deg(V) isolated points, turning continuous varieties into discrete 0-dimensional systems solvable by path tracking (our own). Varying L by monodromy loops permutes W to separate irreducible components (our own).

**Wikipedia:** [Numerical algebraic geometry](https://en.wikipedia.org/wiki/Numerical_algebraic_geometry). It says: “The witness set for an affine variety that is equidimensional consists of three pieces of information. The first piece of information is a system of equations F. These equations define the algebraic variety V(F) that is being studied. The second piece of information is a linear space L. The dimension of L is the codimension of V(F)”

**Sources:**

- A. J. Sommese and C. W. Wampler, The Numerical Solution of Systems of Polynomials Arising in Engineering and Science, World Scientific (2005)

### Quillen–Suslin proves every algebraic vector bundle over affine space 𝔸ⁿ is trivial

**Remember:** Viewing vector bundles on 𝔸ⁿ as projective k\[x₁,…,xₙ\]-modules lets Quillen–Suslin prove every one is trivial.

*Makes the theorem clean to state or prove.* Rank \#4213. MSC 14R25 (Affine fibrations), 13C10, 14F06. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** By Serre's equivalence, algebraic vector bundles on affine n-space 𝔸ⁿ<sub>k</sub> correspond bijectively to finitely generated projective modules over the polynomial ring k\[x₁, …, xₙ\], with trivial bundles corresponding to free modules.

**Problem.** The Quillen–Suslin theorem (1976, solving Serre's 1955 problem) proves that every finitely generated projective module over a polynomial ring k\[x₁, …, xₙ\] is free—hence every algebraic vector bundle over 𝔸ⁿ is globally trivial.

**How the definition helps.** Reducing global triviality of vector bundles to freeness of projective modules lets Quillen's patching theorem glue local triviality across maximal ideals of k\[x₁,…,x<sub>n−1</sub>\] after Horrocks's monic-polynomial extension to ℙ¹ (our own). The hard work is proving Quillen patching and Suslin's unimodular-row monic-polynomial trick.

**Wikipedia:** [Quillen–Suslin theorem](https://en.wikipedia.org/wiki/Quillen%E2%80%93Suslin_theorem). It says: “The Quillen–Suslin theorem, also known as Serre's problem or Serre's conjecture, is a theorem in commutative algebra concerning the relationship between free modules and projective modules over polynomial rings. In the geometric setting it is a statement about the triviality of vector bundles on affine space. The theorem states that every finitely generated projective module over a polynomial ring is free.”

**Sources:**

- T. Y. Lam, Serre's Problem on Projective Modules, Springer (2006)

### Categorical vs geometric quotients explain why affine GIT quotients always exist

**Remember:** Relaxing orbit spaces to universal invariant quotients makes Spec(A<sup>G</sup>) exist for every reductive affine action.

*True by definition.* Rank \#7029. MSC 14R20 (Group actions on affine varieties), 14L24. arXiv math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A categorical quotient π : X → Y for a G-action is a G-invariant morphism through which every G-invariant morphism factors uniquely; it is a geometric quotient if in addition π is surjective with fibers equal to single G-orbits and 𝒪<sub>Y</sub> ≅ (π\_\*𝒪<sub>X</sub>)<sup>G</sup>.

**Problem.** For a reductive group G acting on an affine variety X = Spec(A), the affine GIT quotient X//G = Spec(A<sup>G</sup>) always exists as a universal categorical quotient parametrizing closed orbits, and restricts to a geometric quotient on the open locus of closed orbits.

**How the definition helps.** Demanding that every single orbit be a separate point fails whenever one orbit lies in the closure of another; replacing orbit-separation by the universal property of invariant morphisms turns Spec(A<sup>G</sup>) into the exact quotient that exists universally (our own). The hard work is Nagata's finite-generation theorem for A<sup>G</sup> and showing closed orbits are separated by invariants.

**Wikipedia:** [Categorical quotient](https://en.wikipedia.org/wiki/Categorical_quotient), [Geometric quotient](https://en.wikipedia.org/wiki/Geometric_quotient). It says: “A categorical quotient of an object X with action of a group G is a morphism π : X → Y that (i) is invariant and (ii) satisfies the universal property: any invariant morphism X → Z uniquely factors through π. A basic result is that geometric quotients (e.g., G/H) and GIT quotients (e.g., X//G) are categorical quotients.”

**Sources:**

- D. Mumford, J. Fogarty, and F. Kirwan, Geometric Invariant Theory, Springer (1994)

### Hilbert's 14th problem separates reductive invariants from wild unipotent rings

**Remember:** Testing finite generation of K ∩ k\[x₁,…,xₙ\] separates dim ≤ 2 (Zariski) from unipotent counterexamples in dim ≥ 3.

*Rules out counterexamples.* Rank \#4782. MSC 14R20 (Group actions on affine varieties), 13A50. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Hilbert's 14th problem asks whether, for any subfield K of the rational function field k(x₁, …, xₙ), the intersection subalgebra R = K ∩ k\[x₁, …, xₙ\] (which includes invariant rings k\[x₁, …, xₙ\]<sup>G</sup> of algebraic group actions) is finitely generated over k.

**Problem.** Zariski (1954) proved R is always finitely generated whenever trdeg<sub>k</sub> K ≤ 2 (in particular n ≤ 2), whereas Nagata (1958, n = 32) and later Kuroda (2005, n = 3 in characteristic zero) constructed explicit unipotent-action counterexamples whose invariant rings are not finitely generated.

**How the definition helps.** Framing invariant rings as intersections K ∩ k\[x₁,…,xₙ\] translates finite generation into geometry of rational contractions of ℙⁿ (Zariski's Castelnuovo-type finiteness for surfaces vs blowups of points on curves with infinitely many negative curves for Nagata) (our own). The hard work is Nagata's construction of 16 general points in ℙ² whose linear systems violate finite generation.

**Wikipedia:** [Hilbert's fourteenth problem](https://en.wikipedia.org/wiki/Hilbert%27s_fourteenth_problem). It says: “Let k be a field and let K be a subfield of the field of rational functions k(x₁, …, xₙ) containing k. Hilbert asked whether the k-algebra R := K ∩ k\[x₁, …, xₙ\] is always finitely generated over k. Oscar Zariski (1954) proved that R is finitely generated whenever r ≤ 2; Masayoshi Nagata constructed the first counterexamples in 1958, and Shigeru Kuroda constructed counterexamples with n = 3 in 2005.”

**Sources:**

- M. Nagata, On the fourteenth problem of Hilbert, Amer. J. Math. (1959)

### Logarithmic forms give open affine varieties intrinsic birational invariants

**Remember:** Allowing at most simple poles along a normal-crossings boundary D defines logarithmic Kodaira dimension of U.

*Makes the theorem clean to state or prove.* Rank \#11843. MSC 14R05 (Classification of affine varieties), 14F10, 14E05. arXiv math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given a smooth projective compactification X of an open (e.g. affine) variety U = X \\ D with simple normal-crossings boundary divisor D, a logarithmic p-form in Ωᵖ<sub>X</sub>(log D) is a meromorphic p-form ω holomorphic on U such that both ω and dω have poles of order at most 1 along D.

**Problem.** Deligne proved that logarithmic forms compute the algebraic de Rham cohomology and mixed Hodge structure of open varieties U, and Iitaka showed the logarithmic Kodaira dimension κ̄(U) = κ(X, K<sub>X</sub> + D) is independent of the compactification—classifying open affine surfaces (Miyanishi–Sugie–Fujita).

**How the definition helps.** Permitting poles like dz/z (order 1) along the boundary D keeps just enough pole data to record the topology and open geometry of U without depending on blowups of D (our own). The hard work is proving independence of the chosen normal-crossings compactification via Hironaka resolution.

**Wikipedia:** [Logarithmic form](https://en.wikipedia.org/wiki/Logarithmic_form). It says: “In short, logarithmic differentials have the mildest possible singularities needed in order to give information about an open submanifold (the complement of the divisor of poles). If both ω and dω have a pole of order at most 1 along D, then ω is said to have a logarithmic pole along D.”

**Sources:**

- S. Iitaka, Algebraic Geometry: An Introduction to Birational Geometry of Algebraic Varieties, Springer (1982)

### The Makar-Limanov invariant separates exotic affine spaces from 𝔸ⁿ via 𝔾<sub>a</sub>-invariants

**Remember:** Intersecting all locally nilpotent derivation kernels gives ML(A), trivial on 𝔸ⁿ yet nontrivial on exotic spaces.

*True by definition.* Rank \#11588. MSC 14R10 (Affine spaces (automorphisms, embeddings, exotic structures, cancellation problem)), 14R20, 13N15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Makar-Limanov invariant ML(X) of an affine variety X = Spec(A) in characteristic zero is the intersection ⋂<sub>∂ ∈ LND(A)</sub> ker(∂) of the kernels of all locally nilpotent derivations of A, equivalently the subring of regular functions invariant under all algebraic 𝔾<sub>a</sub>-actions.

**Problem.** While ML(𝔸ⁿ) = k (trivial, since coordinate partial derivatives annihilate only constants), the Koras–Russell cubic threefold has ML(X) = ℂ\[x\] ≠ ℂ—proving it is not isomorphic to 𝔸³, and enabling cancellation counterexamples like Danielewski surfaces.

**How the definition helps.** Topological invariants fail completely on contractible exotic affine spaces; replacing topology with the intersection of all additive-group invariant rings creates a purely algebraic isomorphism invariant sensitive to missing polynomial symmetries (our own). The hard work is computing ML(A) explicitly by analyzing associated graded rings under weighted degree filtrations.

**Wikipedia:** [Locally nilpotent derivation](https://en.wikipedia.org/wiki/Locally_nilpotent_derivation). It says: “The intersection of the kernels of all locally nilpotent derivations of the coordinate ring, or, equivalently, the ring of invariants of all 𝔾<sub>a</sub>-actions, is called Makar-Limanov invariant and is an important algebraic invariant of an affine variety. For example, it is trivial for an affine space; but for the Koras–Russell cubic threefold, which is diffeomorphic to ℂ³, it is not.”

**Sources:**

- G. Freudenburg, Algebraic Theory of Locally Nilpotent Derivations, Springer (2017)

### Cubic-homogeneous reduction shrinks the Jacobian problem to degree three

**Remember:** Slack variables reduce the Jacobian problem to cubic maps x + H(x) with nilpotent JH (disproved for n ≥ 3, 2026).

*Makes the theorem clean to state or prove.* Rank \#6049. MSC 14R15 (Jacobian problem), 13F20. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A polynomial map F : ℂⁿ → ℂⁿ is of cubic-homogeneous type if F(x) = x + H(x) where every component Hᵢ is homogeneous of degree 3 (or zero) and the Jacobian matrix JH is nilpotent (forcing det JF = 1).

**Problem.** Bass, Connell, and Wright (and Yagzhev) proved that the Jacobian conjecture for all n follows from—and is equivalent across all n to—the cubic-homogeneous case (and Drużkowski/de Bondt–van den Essen added symmetric Jacobian). While n = 2 remains open, an explicit 3-variable counterexample was presented in July 2026, disproving the conjecture for all n ≥ 3 and forcing cubic-homogeneous counterexamples to exist.

**How the definition helps.** Introducing auxiliary variables replaces high-degree monomials by products of lower-degree ones while preserving invertibility and the Jacobian determinant, collapsing arbitrary degrees to degree 3 at the cost of raising dimension (our own). The hard work is keeping the stabilization algebraically invertible while forcing JH to be strictly nilpotent.

**Wikipedia:** [Jacobian conjecture](https://en.wikipedia.org/wiki/Jacobian_conjecture). It says: “Hyman Bass, Edwin Connell, and David Wright showed that the general case follows from the special case where the polynomials are of degree 3, or even more specifically, of cubic homogeneous type, meaning of the form F = (X₁ + H₁, …, Xₙ + Hₙ). On July 19, 2026, Levent Alpöge presented an explicit counterexample in three variables, disproving the conjecture for n &gt; 2; the case n = 2 remains unresolved.”

**Sources:**

- H. Bass, E. H. Connell, and D. Wright, The Jacobian conjecture: reduction of degree and formal expansion of the inverse, Bull. AMS (1982)

### A slice ∂s = 1 splits any locally nilpotent derivation into a trivial 𝔸¹-fibration

**Remember:** A slice s with ∂s = 1 forces A = (ker ∂)\[s\], splitting any 𝔾<sub>a</sub>-action with a slice into a trivial 𝔸¹-bundle.

*True by definition.* Rank \#12292. MSC 14R25 (Affine fibrations), 14R20, 13N15. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A slice of a locally nilpotent derivation ∂ on a k-algebra A (char k = 0) is an element s ∈ A satisfying ∂(s) = 1; a local slice is r ∈ ker(∂²) \\ ker(∂), which becomes a slice after localizing at f = ∂(r) ∈ ker(∂).

**Problem.** The Slice Theorem proves that if ∂ admits a slice s, then A = (ker ∂)\[s\] is a polynomial ring in one variable over ker(∂) with ∂ = d/ds; geometrically, every nontrivial 𝔾<sub>a</sub>-action on an affine variety is Zariski-locally a trivial 𝔸¹-fibration U × 𝔸¹ → U over an open set of its quotient.

**How the definition helps.** With ∂s = 1, the finite Taylor operator exp(−s ∂)(a) = ∑ (−s)<sup>n</sup> ∂<sup>n</sup>(a)/n! projects every element of A directly into ker(∂), explicitly inverting the isomorphism (ker ∂)\[s\] → A in one formula (our own). The hard work in general affine fibrations is passing from local slices on Zariski opens to global triviality or classifying singular fibers.

**Wikipedia:** [Locally nilpotent derivation](https://en.wikipedia.org/wiki/Locally_nilpotent_derivation). It says: “Assume that ∂ ∈ LND(A) admits a slice, i.e. s ∈ A such that ∂s = 1. The slice theorem asserts that A is a polynomial algebra (ker ∂)\[s\] and ∂ = d/ds. For any local slice we can apply the slice theorem to the localization A<sub>∂r</sub>, and thus obtain that A is locally a polynomial algebra.”

**Sources:**

- G. Freudenburg, Algebraic Theory of Locally Nilpotent Derivations, Springer (2017)

### Nowhere-vanishing real Jacobians fail global invertibility already in the real plane

**Remember:** Relaxing constant Jacobian to merely det(JF) &gt; 0 on ℝ² fails global injectivity, as Pinchuk's plane map shows.

*Rules out counterexamples.* Rank \#10894. MSC 14R15 (Jacobian problem), 14P05. arXiv math.AG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The strong real Jacobian conjecture asked whether every polynomial map F : ℝⁿ → ℝⁿ whose Jacobian determinant never vanishes on ℝⁿ (so F is a local diffeomorphism everywhere) must be globally injective (a global diffeomorphism).

**Problem.** Sergey Pinchuk (1994) disproved the strong real Jacobian conjecture already for n = 2 by constructing an explicit real polynomial map (P, Q) : ℝ² → ℝ² with strictly positive Jacobian everywhere that is nevertheless non-injective.

**How the definition helps.** Replacing the rigid algebraic condition det(JF) = const with the real sign condition det(JF) &gt; 0 allows non-proper asymptotic folds at infinity where real sheets miss complex branch points yet still collide, breaking Hadamard's covering-map criterion (our own). The hard work is Pinchuk's delicate algebraic construction forcing a sum-of-squares Jacobian while losing properness.

**Wikipedia:** [Jacobian conjecture](https://en.wikipedia.org/wiki/Jacobian_conjecture). It says: “The strong real Jacobian conjecture was the assertion that a real polynomial map with a nowhere vanishing Jacobian determinant has a smooth global inverse. Sergey Pinchuk constructed a counterexample to the strong real Jacobian conjecture.”

**Sources:**

- S. Pinchuk, A counterexample to the strong real Jacobian conjecture, Math. Z. (1994)

### Locally nilpotent derivations encode 𝔾ₐ-actions and detect exotic affine spaces

**Remember:** Derivations killing every element in finite steps correspond to 𝔾ₐ-actions, whose common kernel detects exotic 𝔸³s.

*True by definition.* Rank \#13346. MSC 14R20 (Group actions on affine varieties), 14R10. arXiv math.AG, math.AC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A derivation ∂ on a commutative algebra A over a characteristic-0 field is locally nilpotent if for every a ∈ A there exists n ≥ 1 with ∂ⁿ(a) = 0. The Makar-Limanov invariant ML(A) is the intersection of ker(∂) over all locally nilpotent derivations.

**Problem.** Locally nilpotent derivations on A correspond bijectively to algebraic 𝔾ₐ-actions on Spec A via exp(t∂), and ML(A) ≠ ℂ distinguishes exotic affine 3-spaces (like the Koras–Russell cubic threefold) from 𝔸³.

**How the definition helps.** Local nilpotence makes the exponential series ∑ tⁿ∂ⁿ/n! terminate into a genuine polynomial group action of (k, +) (our own). Since ML(k\[x, y, z\]) = k via coordinate partials, any variety with nontrivial ML-invariant cannot be isomorphic to 𝔸³ (our own).

**Wikipedia:** [Locally nilpotent derivation](https://en.wikipedia.org/wiki/Locally_nilpotent_derivation). It says: “Over a field k of characteristic zero, to give a locally nilpotent derivation on the integral domain A, finitely generated over the field, is equivalent to giving an action of the additive group (k, +) to the affine variety X = Spec(A).”

**Sources:**

- G. Freudenburg, Algebraic Theory of Locally Nilpotent Derivations, Springer (2nd ed., 2017)

### Every algebraic line in the complex affine plane straightens by an automorphism

**Remember:** Any algebraic embedding 𝔸¹ ↪︎ 𝔸² in characteristic 0 maps to a coordinate axis by an automorphism of 𝔸².

*Makes the theorem clean to state or prove.* Rank \#12403. MSC 14R10 (Affine spaces (automorphisms, embeddings, exotic structures, cancellation problem)), 14H50. arXiv math.AG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** An algebraic embedding of the affine line into 𝔸² is an isomorphism of 𝔸¹ onto a closed curve C = {f(x, y) = 0} ⊂ 𝔸²; it is rectifiable if some automorphism of 𝔸² sends C to a line.

**Problem.** Abhyankar–Moh–Suzuki theorem: over any field of characteristic 0, every algebraic embedding of 𝔸¹ into 𝔸² is rectifiable, so the defining polynomial f(x, y) is a coordinate variable of k\[x, y\].

**How the definition helps.** Calling an embedding rectifiable frames plane-curve uniqueness as coordinate change (our own). Because C has only one branch at infinity, Newton–Puiseux degree reductions force the degree of one coordinate to divide the other until a triangular automorphism straightens the curve (our own).

**Wikipedia:** [Abhyankar–Moh theorem](https://en.wikipedia.org/wiki/Abhyankar%E2%80%93Moh_theorem). It says: “the Abhyankar–Moh theorem states that if L is a complex line in the complex affine plane ℂ², then every embedding of L into ℂ² extends to an automorphism of the plane.”

**Sources:**

- S. S. Abhyankar and T.-T. Moh, Embeddings of the line in the plane, J. Reine Angew. Math. 276 (1975), 148–166

### Monomial-free initial ideals equate tropicalizations with valuation closures

**Remember:** Defining Trop(X) by weights with monomial-free initial ideal equates it with the closure of val(X).

*True by definition.* Rank \#5696. MSC 14T10 (Foundations of tropical geometry and relations with algebra), 13P10. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an ideal I ⊂ K\[x₁<sup>±1</sup>, …, xₙ<sup>±1</sup>\] over a valued field K and weight vector w ∈ ℝⁿ, the initial ideal in<sub>w</sub>(I) is generated by the initial forms of elements of I attaining minimal weighted valuation; the tropical variety Trop(X) is the set of w for which in<sub>w</sub>(I) contains no monomial (equivalently in<sub>w</sub>(I) ≠ (1)).

**Problem.** The Fundamental Theorem of Tropical Geometry (Kapranov; Einsiedler–Kapranov–Lind; Payne) proves that three descriptions coincide: the intersection of tropical hypersurfaces Trop(f) for f ∈ I, the locus of weights with in<sub>w</sub>(I) ≠ (1), and the Euclidean closure of coordinatewise valuations val(X(K̄)).

**How the definition helps.** In a Laurent polynomial ring, a monomial is a unit, so excluding monomials from in<sub>w</sub>(I) means the initial degeneration V(in<sub>w</sub>(I)) is nonempty in the residue torus—precisely the condition for a valued point of valuation w to lift (our own). The hard work is lifting points from the special fiber to the valued field via Kapranov's lemma and Hensel/Noether normalization.

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “For X an algebraic variety in the algebraic torus (K×)ⁿ, the tropical variety of X or tropicalization of X, denoted Trop(X), is a subset of ℝⁿ that can be defined in several ways. The equivalence of these definitions is referred to as the Fundamental Theorem of Tropical Geometry.”

**Sources:**

- D. Maclagan and B. Sturmfels, Introduction to Tropical Geometry, AMS (2015)

### Chip-firing linear equivalence gives graphs and tropical curves a Riemann–Roch law

**Remember:** Defining graph divisor equivalence by chip-firing yields Baker–Norine's exact Riemann–Roch formula.

*True by definition.* Rank \#6310. MSC 14T20 (Geometric aspects of tropical varieties), 05C50, 14H51. arXiv math.CO, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a connected finite graph G (or metric tropical curve) of first Betti number g = \|E\| − \|V\| + 1, a divisor is an integer vertex weighting, two divisors are linearly equivalent if connected by chip-firing moves (adding the graph Laplacian of a function), and the rank r(D) is the largest k such that D − E stays winnable (effective) for every degree-k effective divisor E.

**Problem.** The Baker–Norine Riemann–Roch theorem proves r(D) − r(K<sub>G</sub> − D) = deg(D) − g + 1 for every divisor D on G (where K<sub>G</sub>(v) = deg(v) − 2), characterizing winnability of the dollar game and enabling tropical proofs of the Brill–Noether theorem (Cools–Draisma–Payne–Robeva).

**How the definition helps.** Chip-firing by the graph Laplacian is the exact discrete analogue of taking the divisor of a rational function, and the Baker–Norine rank definition restores exact duality between effective divisors and orientations without needing cohomology sheaves (our own). The hard work is proving the duality between maximal unwinnable divisors (acyclic orientations) and canonical divisors K<sub>G</sub>.

**Wikipedia:** [Chip-firing game](https://en.wikipedia.org/wiki/Chip-firing_game), [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “In this dollar game, negative integer values (representing debt) are assigned to some of the vertices of the finite graph G. A game is called winnable if there exists a state where all the vertices can be made positive. A graph-theoretic analogue of Riemann–Roch theorem can be used to characterize if a game is winnable or not.”

**Sources:**

- M. Baker and S. Norine, Riemann–Roch and Abel–Jacobi theory on a finite graph, Adv. Math. (2007)

### The zero-tension balancing condition characterizes tropical varieties intrinsically

**Remember:** Weighted primitive edge vectors summing to zero around ridges make tropical intersections translation-invariant.

*True by definition.* Rank \#8442. MSC 14T15 (Combinatorial aspects of tropical varieties), 14T20. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A pure d-dimensional weighted rational polyhedral complex in ℝⁿ satisfies the zero-tension (balancing) condition if around every (d−1)-dimensional cell τ, the weighted sum ∑ m\_σ v<sub>σ/τ</sub> of primitive normal lattice directions of incident d-cells σ vanishes modulo the affine span of τ.

**Problem.** Every irreducible algebraic tropicalization Trop(X) is a pure-dimensional, codimension-1-connected, balanced weighted polyhedral complex (Structure Theorem), and balancing is the exact algebraic condition guaranteeing that stable tropical intersection products depend only on recession fans.

**How the definition helps.** In 1D, zero-tension says the weighted outgoing integer rays at every vertex sum to zero—mirroring the classical fact that the degree of a principal divisor on a projective curve is zero—so sliding two tropical cycles past a vertex leaves their total intersection multiplicity unchanged (our own). The hard work is proving the Structure Theorem via initial degenerations and Fulton–Sturmfels fan intersection theory.

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “A set V in ℝⁿ is an irreducible tropical variety if it is the support of a weighted polyhedral complex of pure dimension d that satisfies the zero-tension condition and is connected in codimension one.”

**Sources:**

- D. Maclagan and B. Sturmfels, Introduction to Tropical Geometry, AMS (2015)

### Mixed volumes of Newton polytopes turn generic torus root counts into convex geometry

**Remember:** Polarizing Vol(λ₁P₁ + ⋯ + λₙPₙ) extracts mixed volumes counting tropical and BKK torus intersections exactly.

*Makes the theorem clean to state or prove.* Rank \#6070. MSC 14T15 (Combinatorial aspects of tropical varieties), 52A39, 14M25. arXiv math.CO, math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The mixed volume MV(P₁, …, Pₙ) of n convex bodies in ℝⁿ is the coefficient of λ₁⋯λₙ in the homogeneous polynomial Vol(λ₁P₁ + ⋯ + λₙPₙ) (scaled by 1/n! in some conventions), computable as the sum of volumes of mixed cells in a fine mixed subdivision.

**Problem.** Mixed volumes satisfy Alexandrov–Fenchel log-concavity, equal the exact tropical intersection number of n generic tropical hypersurfaces with Newton polytopes P₁, …, Pₙ, and power Huber–Sturmfels polyhedral homotopies that track only the sharp BKK number of paths.

**How the definition helps.** Replacing Bézout's uniform degree product with the polarized volume of the actual Newton polytopes discards all missing monomials and counts only genuine mixed cells where one edge comes from each polytope (our own). The hard work is computing fine mixed subdivisions and proving the Alexandrov–Fenchel inequalities.

**Wikipedia:** [Mixed volume](https://en.wikipedia.org/wiki/Mixed_volume). It says: “In mathematics, more specifically, in convex geometry, the mixed volume is a way to associate a non-negative number to a tuple of convex bodies in ℝⁿ. This number depends on the size and shape of the bodies, and their relative orientation to each other.”

**Sources:**

- B. Huber and B. Sturmfels, A polyhedral method for solving sparse polynomial systems, Math. Comp. (1995)

### Regular Newton subdivisions are combinatorially dual to tropical hypersurfaces

**Remember:** Lifting Newton-polytope vertices by coefficient valuations projects a regular subdivision dual to Trop(V(f)).

*True by definition.* Rank \#1739. MSC 14T15 (Combinatorial aspects of tropical varieties), 52B11. arXiv math.CO, math.AG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Given a polynomial f = ∑ c<sub>u</sub> x<sup>u</sup> over a valued field, lifting each exponent u ∈ Newt(f) to height val(c<sub>u</sub>) in ℝ<sup>n+1</sup> and projecting the lower faces of the convex hull back to Newt(f) produces a regular (coherent) polyhedral subdivision—generalizing Delaunay triangulations (which use parabolic heights ‖u‖²).

**Problem.** The tropical hypersurface Trop(V(f)) is combinatorially dual to the regular subdivision of Newt(f) induced by val(c<sub>u</sub>): k-dimensional cells of Trop(V(f)) correspond orthogonally to (n − k)-dimensional faces of the subdivision, with weights equal to lattice lengths/volumes.

**How the definition helps.** The tropical polynomial is literally the Legendre transform (piecewise-linear dual) of the lower convex hull of lifted points (u, val(c<sub>u</sub>)), so domains of linearity dualize to vertices and corner loci dualize to edges and higher cells (our own). The hard work is characterizing which subdivisions are regular via the secondary polytope of Gelfand–Kapranov–Zelevinsky.

**Wikipedia:** [Delaunay triangulation](https://en.wikipedia.org/wiki/Delaunay_triangulation), [Newton polytope](https://en.wikipedia.org/wiki/Newton_polytope). It says: “In computational geometry, a Delaunay triangulation of a set of points in the plane subdivides their convex hull into triangles whose circumcircles do not contain any of the points. Newton polytopes are the central object of study in tropical geometry.”

**Sources:**

- J. A. De Loera, J. Rambau, and F. Santos, Triangulations: Structures for Algorithms and Applications, Springer (2010)

### Amoeba complements are convex regions injecting into Newton-polytope lattice points

**Remember:** Componentwise log\|·\| maps V(f) to an amoeba whose complement components are convex and inject into Newt(f) ∩ ℤⁿ.

*Makes the theorem clean to state or prove.* Rank \#8645. MSC 14T20 (Geometric aspects of tropical varieties), 14M25, 32A60. arXiv math.AG, math.CV. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The amoeba 𝒜<sub>f</sub> ⊂ ℝⁿ of a Laurent polynomial f ∈ ℂ\[z₁<sup>±1</sup>, …, zₙ<sup>±1</sup>\] is the image of its zero locus V(f) ⊂ (ℂ\*)ⁿ under the logarithmic map Log(z₁, …, zₙ) = (log\|z₁\|, …, log\|zₙ\|).

**Problem.** Every connected component of the complement ℝⁿ \\ 𝒜<sub>f</sub> is convex, injects canonically into the lattice points Newt(f) ∩ ℤⁿ (with all vertices hit, and interior lattice points giving bounded components), and scaling Log<sub>t</sub> as t → ∞ shrinks 𝒜<sub>f</sub> onto a tropical hypersurface (Gelfand–Kapranov–Zelevinsky; Mikhalkin).

**How the definition helps.** Taking log\|zᵢ\| collapses the compact torus (S¹)ⁿ fibers of (ℂ\*)ⁿ so domains of convergence of Laurent expansions of 1/f become convex Reinhardt tubes whose integer order vectors inject into Newt(f) ∩ ℤⁿ (our own). The hard work is Passare–Rullgård's spine construction and Mikhalkin's characterization of Harnack curves by maximal amoeba area.

**Wikipedia:** [Amoeba (mathematics)](https://en.wikipedia.org/wiki/Amoeba_%28mathematics%29). It says: “Any connected component of the complement ℝⁿ \\ 𝒜<sub>p</sub> is convex. There is an injection from the set of connected components of complement ℝⁿ \\ 𝒜<sub>p</sub> to Δ<sub>f</sub> ∩ ℤⁿ. The vertices of Δ<sub>f</sub> are in the image under this injection. A connected component of complement ℝⁿ \\ 𝒜<sub>p</sub> is bounded if and only if its image is in the interior of Δ<sub>f</sub>.”

**Sources:**

- G. Mikhalkin, Amoebas of algebraic varieties and tropical geometry, Different Faces of Geometry (2004)

### Recurrent chip-firing states form the graph Jacobian counting spanning trees

**Remember:** Degree-0 graph divisors modulo chip-firing form the finite Jacobian group whose order counts spanning trees.

*True by definition.* Rank \#5832. MSC 14T20 (Geometric aspects of tropical varieties), 05C50, 14H40. arXiv math.CO, math.AG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Jacobian group (sandpile group or critical group) Jac(G) of a connected finite graph G is the finite abelian group Div⁰(G) / Prin(G) of degree-0 divisors modulo chip-firing moves, canonically represented by stable recurrent configurations of the abelian sandpile model with a sink vertex q.

**Problem.** Dhar's abelian sandpile theorem and Kirchhoff's matrix-tree theorem prove that every degree-0 divisor class has a unique stable recurrent representative, and \|Jac(G)\| equals the exact number of spanning trees of G (matching the component group of the Néron model of a degenerating curve Jacobian).

**How the definition helps.** Abelianness of avalanche topplings ensures the stabilization map is well-defined independent of firing order, turning combinatorial sandpile dynamics into a canonical finite abelian group isomorphic to ℤ<sup>V−1</sup>/im(L<sub>red</sub>) (our own). The hard work is proving uniqueness of the recurrent representative in every Laplacian coset via Dhar's burning algorithm.

**Wikipedia:** [Chip-firing game](https://en.wikipedia.org/wiki/Chip-firing_game), [Abelian sandpile model](https://en.wikipedia.org/wiki/Abelian_sandpile_model). It says: “The set of states which are stable (i.e. for which only q can fire) and recurrent for this game can be given the structure of an abelian group which is isomorphic to the direct product of ℤ and the sandpile group (also referred to as Jacobian group or critical group). The order of the latter is the tree number of the graph.”

**Sources:**

- C. Klivans, The Mathematics of Chip-Firing, CRC Press (2018)

### Phylogenetic tree space is the tropical Grassmannian via the four-point condition

**Remember:** Tropicalizing Gr(2, n) Plücker relations yields the exact four-point condition characterizing metric trees.

*Makes the theorem clean to state or prove.* Rank \#3643. MSC 14T90 (Applications of tropical geometry), 92B10, 14T15. arXiv math.CO, q-bio.PE. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A pairwise distance matrix (d<sub>ij</sub>) on n taxa is realized by an unrooted metric phylogenetic tree if and only if it satisfies the four-point condition: among d<sub>ij</sub> + d<sub>kl</sub>, d<sub>ik</sub> + d<sub>jl</sub>, and d<sub>il</sub> + d<sub>jk</sub>, the maximum (or minimum for −d) is attained at least twice—precisely the tropical Plücker relations of Gr(2, n).

**Problem.** Speyer and Sturmfels proved that the space of phylogenetic trees on n leaves equals the tropical Grassmannian Trop(Gr(2, n)), making tree space a tropically convex balanced polyhedral fan and enabling tropical PCA and consensus-tree algorithms.

**How the definition helps.** Replacing classical 3-term Plücker identities p<sub>ij</sub>p<sub>kl</sub> − p<sub>ik</sub>p<sub>jl</sub> + p<sub>il</sub>p<sub>jk</sub> = 0 by their tropical min-attained-twice condition literally yields Buneman's four-point metric tree characterization (our own). The hard work is analyzing tropical convexity and statistical optimization over the exponentially many cones of Trop(Gr(2, n)).

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry), [Phylogenetic tree](https://en.wikipedia.org/wiki/Phylogenetic_tree). It says: “Tropical geometry has also found applications in phylogenetics. The space of phylogenetic trees forms a tropical linear space, which is tropically convex. This connection has motivated research into statistical methods on tree spaces, including non-parametric approaches to finding consensus trees based on tropical optimization.”

**Sources:**

- D. Speyer and B. Sturmfels, The tropical Grassmannian, Adv. Geom. (2004)

### A tropical hypersurface is the locus where the minimum is attained twice

**Remember:** Replacing sum by min turns polynomials into piecewise-linear functions bending along a polyhedral hypersurface.

*Makes the theorem clean to state or prove.* Rank \#11464. MSC 14T10 (Foundations of tropical geometry and relations with algebra), 14T20. arXiv math.AG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let f = ∑ᵤ aᵤxᵘ be a Laurent polynomial over a valued field. Its tropical hypersurface is the set of weight vectors w where the minimum of val(aᵤ) + u·w over the terms of f is attained at least twice. The tropical variety of a torus subvariety with ideal I is the intersection of the tropical hypersurfaces of all nonzero f in I.

**Problem.** Over an algebraically closed field with a nontrivial real valuation, the tropical variety is the closure of the coordinatewise valuations of the points of the subvariety. It is also the set of weight vectors whose initial ideal contains no monomial.

**How the definition helps.** At a zero of f, a unique term of least valuation could never cancel (our own). The minimum terms form the initial form, linking ties to initial ideals (our own). The fundamental theorem of tropical geometry identifies both descriptions with the closure of valuation vectors.

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “The equivalence of these definitions is referred to as the Fundamental Theorem of Tropical Geometry.”

**Sources:**

- [Manfred Einsiedler, Mikhail Kapranov, Douglas Lind, Non-archimedean amoebas and tropical varieties, Journal für die reine und angewandte Mathematik 601 (2006) 139–157, arXiv math/0408311](https://arxiv.org/abs/math/0408311)

### Lattice-area multiplicity makes tropical Bézout an exact area count

**Remember:** Weighting tropical crossings by \|det(v, w)\| · m · m′ makes degree-d and degree-e tropical curves meet de times.

*True by definition. Confidence: medium.* Rank \#11169. MSC 14T15 (Combinatorial aspects of tropical varieties), 14T10, 14N10. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A degree-d tropical plane curve is the bend locus of min(c<sub>i,j</sub> + ix + jy) over i + j ≤ d. At a transverse crossing of edges with weights m, m′ and primitive directions v, w, the multiplicity is m·m′·\|det(v, w)\|.

**Problem.** Tropical Bézout theorem: two tropical plane curves of degrees d and e meeting transversely intersect in exactly de points counted with lattice-area multiplicity.

**How the definition helps.** With this multiplicity the theorem is an area count. The union of the curves is the curve of the ordinary sum of the two tropical polynomials, dual to a division of the triangle with vertices (0, 0), (d + e, 0), (0, d + e). The vertices of the two curves give cells of total area d²/2 and e²/2, and each crossing gives a parallelogram of area m·m′·\|det(u, v)\|. The triangle has area (d + e)²/2, so the parallelograms have total area d·e (our own account). The lines with vertices (0, 0) and (2, 1) meet only at (1, 0), with directions (−1, −1) and (1, 0) and determinant 1 (our own check).

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “Equivalently, V(F) is the set of points where the minimum among the terms of F is achieved at least twice.”

**Sources:**

- [J. Richter-Gebert, B. Sturmfels and T. Theobald, First steps in tropical geometry, in Idempotent Mathematics and Mathematical Physics, Contemporary Mathematics 377, American Mathematical Society, 2005, 289–317, arXiv:math/0306366](https://doi.org/10.1090/conm/377/06998)

### Derived fiber products make base change hold without flatness

**Remember:** Keeping all Tor<sub>i</sub><sup>B</sup>(A, B′) in Spec(A ⊗<sup>L</sup><sub>B</sub> B′) makes quasi-coherent base change hold without any flatness hypothesis.

*True by definition.* Rank \#9130. MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14F08. arXiv math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The derived fibre product of affine schemes Spec A and Spec B′ over Spec B is the spectrum of the derived tensor product A ⊗<sup>L</sup><sub>B</sub> B′, a ring up to homotopy whose homotopy groups are the groups Tor<sub>i</sub><sup>B</sup>(A, B′). Derived schemes are glued from such spectra. The ordinary fibre product keeps only Tor₀.

**Problem.** Let f: X → S and g: S′ → S be maps of quasi-compact, quasi-separated derived schemes, and let f′: X′ → S′ and g′: X′ → X be the projections from the derived fibre product. Then g<sup>\*f\_\*</sup> ≅ f′\_\*g′<sup>\*</sup> on quasi-coherent sheaves, with derived pullback and pushforward and with no flatness assumption.

**How the definition helps.** For affine schemes both sides send an A-module M to M ⊗<sub>B</sub> B′, because M ⊗<sub>A</sub> (A ⊗<sub>B</sub> B′) ≅ M ⊗<sub>B</sub> B′ by associativity of the derived tensor product. The work moves into reducing to this case with finite affine covers, which is where quasi-compact and quasi-separated are used. With the ordinary fibre product the formula fails unless the higher Tor groups vanish, as they do when g is flat.

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems). It says: “Derived algebraic geometry provides a means to drop the flatness assumption, provided that the pullback X' is replaced by the homotopy pullback.”

**Sources:**

- [David Ben-Zvi, John Francis and David Nadler, Integral transforms and Drinfeld centers in derived algebraic geometry, Journal of the American Mathematical Society 23 (2010) 909–966](https://doi.org/10.1090/S0894-0347-10-00669-7)

### Derived intersections give exact intersection counts without transversality

**Remember:** Taking the derived fiber product keeps higher Tor groups as homotopy, building Serre's intersection count in.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12637. MSC 14A30 (Fundamental constructions in algebraic geometry involving higher and derived categories (homotopical algebraic geometry, derived algebraic geometry, etc.)), 14C17. arXiv math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** In derived geometry, two subschemes intersect in their derived fibre product, whose functions are the derived tensor product of their structure sheaves. Its homotopy groups are the Tor groups, so the higher Tor terms that correct the naive count are built in.

**Problem.** Let complementary-dimensional subvarieties of a smooth complex projective variety meet in finitely many points. The sum of their local alternating Tor lengths equals the degree of the product of their cohomology classes.

**How the definition helps.** The derived tensor product has the local Tor modules as its homotopy groups (our own). Its Euler characteristic is therefore the alternating length in Serre’s intersection formula (our own). Compatibility of the cycle class map with products identifies the resulting degree with the cohomological degree (our own).

**nLab:** [intersection theory](https://ncatlab.org/nlab/show/intersection+theory), [derived algebraic geometry](https://ncatlab.org/nlab/show/derived+algebraic+geometry), [derived stack](https://ncatlab.org/nlab/show/derived+stack). It says: “the cup product of two virtual fundamental classes of mid-dimensional subspaces equals the fundamental class of their derived intersection”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry V: Structured Spaces, arXiv:0905.0459](https://arxiv.org/abs/0905.0459)

### Defining noncommutative Proj as Serre's quotient makes truncation harmless

**Remember:** Defining qgr A as graded A-modules modulo bounded-degree torsion makes tail truncations isomorphic automatically.

*True by definition.* Rank \#11218. MSC 14A22 (Noncommutative algebraic geometry), 16W50, 14A15. arXiv math.AG, math.RA. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let A be a noetherian connected graded algebra over a field k, not necessarily commutative. The category qgr A is the category of finitely generated graded A-modules modulo torsion modules. A module is torsion when each element is killed by the part of A in degrees at least n, for some n.

**Problem.** Two finitely generated graded A-modules that agree in all large degrees become isomorphic in qgr A. In particular, a module M and each truncation M≥n give the same object.

**How the definition helps.** The quotient inverts the inclusion of each high-degree truncation because its cokernel is torsion (our own). Modules with isomorphic high-degree truncations therefore become isomorphic (our own).

**nLab:** [noncommutative algebraic geometry](https://ncatlab.org/nlab/show/noncommutative+algebraic+geometry). It says: “Serre's theorem on Proj of a graded ring is taken as a definition in the noncommutative case: quasicoherent sheaves over a Proj of a graded ring is the category of graded modules modulo the modules of finite length.”

**Paper or page:** [Coherent, Proposition 30.14.4](https://stacks.math.columbia.edu/tag/0BXD). It says: “Set X = Proj(A). The functor M ↦ M̃ induces an equivalence Mod<sup>fg</sup><sub>A</sub>/Mod<sup>fg</sup><sub>A, torsion</sub> ⟶ Coh(𝒪<sub>X</sub>)”

**Sources:**

- [M. Artin and J. J. Zhang, Noncommutative projective schemes, Advances in Mathematics 109 (1994) 228–287](https://doi.org/10.1006/aima.1994.1087)

### Quasi-free algebras have smooth representation schemes in every dimension

**Remember:** Requiring maps A → E/N to lift across nilpotent ideals gives formal smoothness for every matrix scheme Rep<sub>n</sub>(A).

*True by definition.* Rank \#12369. MSC 14A22 (Noncommutative algebraic geometry), 16E40. arXiv math.RA, math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An associative algebra A over a field k is quasi-free if every k-algebra map A → E/N lifts to E, for every associative k-algebra E and every nilpotent two-sided ideal N.

**Problem.** If A is finitely generated and quasi-free, then for each n the scheme Repₙ(A) of n-dimensional representations is smooth. This scheme sends a commutative ring C to the algebra maps from A to the matrix ring Mₙ(C).

**How the definition helps.** For every square-zero ideal J of a commutative k-algebra C, reduction of matrices has square-zero kernel Mₙ(J) (our own). Quasi-freeness thus lifts each representation over C/J to one over C (our own). Finite generation makes the representation scheme finite type over k, so the infinitesimal criterion gives smoothness (our own).

**nLab:** [quasi-free algebra](https://ncatlab.org/nlab/show/quasi-free+algebra), [Kontsevich-Rosenberg principle](https://ncatlab.org/nlab/show/Kontsevich-Rosenberg+principle). It says: “However most commutative formally smooth algebras are not formally smooth in the associative noncommutative sense.”

**Wikipedia:** [Quasi-free algebra](https://en.wikipedia.org/wiki/Quasi-free_algebra). It says: “In particular, a polynomial ring over a field is quasi-free if and only if the number of variables is at most one.”

**Sources:**

- [J. Cuntz and D. Quillen, Algebra extensions and nonsingularity, Journal of the American Mathematical Society 8 (1995) 251–289](https://doi.org/10.1090/s0894-0347-1995-1303029-0)
- [M. Kontsevich and A. L. Rosenberg, Noncommutative smooth spaces, The Gelfand Mathematical Seminars 1996–1999, Birkhäuser (2000) 85–108](https://doi.org/10.1007/978-1-4612-1340-6_5)

### Pointed finite sets as 𝔽₁-vector spaces make K(𝔽₁) the sphere spectrum

**Remember:** Taking finite pointed sets with wedge sums as 𝔽₁-vector spaces makes K(𝔽₁) the sphere spectrum by Barratt–Priddy.

*True by definition. Confidence: medium.* Rank \#12043. MSC 14A23 (Geometry over the field with one element), 19D23, 55P42. arXiv math.AG, math.KT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** In this model a finite-dimensional 𝔽₁-vector space is a finite pointed set. Its isomorphisms are pointed bijections, and its direct sum joins the two sets at their basepoints.

**Problem.** If finite-dimensional 𝔽₁-vector spaces are pointed finite sets, then the algebraic K-theory K(𝔽₁) is the sphere spectrum 𝕊. So algebraic K-theory over 𝔽₁ is stable cohomotopy.

**How the definition helps.** Deleting the basepoint identifies this symmetric monoidal groupoid with finite sets and bijections under disjoint union (our own). Its group completion gives the sphere spectrum by the Barratt–Priddy–Quillen theorem (our own).

**nLab:** [field with one element](https://ncatlab.org/nlab/show/field+with+one+element), [K-theory of a permutative category](https://ncatlab.org/nlab/show/K-theory+of+a+permutative+category). It says: “With the identification 𝔽₁ Mod ≃ FinSet∗/ from above it follows that the algebraic K-theory over 𝔽₁ is stable cohomotopy”

**Sources:**

- [Chenghao Chu, Oliver Lorscheid, Rekha Santhanam, Sheaves and K-theory for 𝔽₁-schemes, Advances in Mathematics 229 (2012), arXiv:1010.2896](https://arxiv.org/abs/1010.2896)
- [Anton Deitmar, Remarks on zeta functions and K-theory over F1, 2006, arXiv:math/0605429](https://arxiv.org/abs/math/0605429)
- [Graeme Segal, Categories and cohomology theories, Topology 13 (1974) 293–312](https://doi.org/10.1016/0040-9383(74)90022-6)

### Log structures make semistable degenerations smooth in logarithmic geometry

**Remember:** Adding a monoid sheaf M → 𝒪<sub>X</sub> recording boundary divisors makes normal-crossings degenerations log smooth.

*Makes the theorem clean to state or prove.* Rank \#13518. MSC 14A21 (Logarithmic algebraic geometry, log schemes), 14D06. arXiv math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A logarithmic structure on a scheme X is a sheaf of commutative monoids M with a homomorphism α: M → (𝒪<sub>X</sub>, ·) that induces an isomorphism α⁻¹(𝒪<sub>X</sub>\*) → 𝒪<sub>X</sub>\*, generalizing the monoid of functions invertible away from a boundary divisor.

**Problem.** Semistable families with normal-crossings special fibers become log smooth morphisms, extending de Rham differentials, deformation theory, and Hodge theory smoothly across degenerate fibers.

**How the definition helps.** Remembering the boundary monoid replaces ordinary differentials by logarithmic differentials like dx/x, which remain locally free across normal-crossings nodes (our own). Infinitesimal lifting for log rings then makes degenerating families behave like smooth maps (our own).

**Wikipedia:** [Log structure](https://en.wikipedia.org/wiki/Log_structure). It says: “In algebraic geometry, a log structure provides an abstract context to study semistable schemes, and in particular the notion of logarithmic differential form and the related Hodge-theoretic concepts.”

**Sources:**

- K. Kato, Logarithmic structures of Fontaine–Illusie, in Algebraic Analysis, Geometry, and Number Theory, Johns Hopkins Univ. Press (1989), 191–224
- A. Ogus, Lectures on Logarithmic Algebraic Geometry, Cambridge University Press (2018)

### The cotangent complex linearizes morphisms to control deformations and obstructions

**Remember:** Left-deriving Kähler differentials via polynomial resolutions governs all square-zero thickenings and obstructions.

*True by definition.* Rank \#3434. MSC 14B10 (Infinitesimal methods in algebraic geometry), 13D03, 14D15. arXiv math.AG, math.AC. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a ring map A → B, the André–Quillen cotangent complex 𝐋<sub>B/A</sub> is Ω¹<sub>P<sub>•</sub>/A</sub> ⊗<sub>P<sub>•</sub></sub> B for a simplicial polynomial resolution P<sub>•</sub> → B over A; Illusie globalizes it to a complex of sheaves 𝐋<sub>X/Y</sub> in the derived category of any morphism of ringed topoi.

**Problem.** For any square-zero thickening, Ext⁰(𝐋<sub>X/Y</sub>, I), Ext¹(𝐋<sub>X/Y</sub>, I), and Ext²(𝐋<sub>X/Y</sub>, I) classify automorphisms, deformations, and obstructions of morphisms and schemes uniformly, even when X is singular.

**How the definition helps.** Resolving a singular ring by free polynomial rings replaces non-exact Kähler differentials with a derived complex whose transitivity triangle automatically generates the exact obstruction classes to lifting maps across square-zero ideals (our own). The hard work is showing independence of the resolution and globalizing simplicial resolutions to ringed topoi (our own).

**Wikipedia:** [Cotangent complex](https://en.wikipedia.org/wiki/Cotangent_complex). It says: “If f: X → Y is a morphism of geometric or algebraic objects, the corresponding cotangent complex 𝐋<sub>X/Y</sub>∙ can be thought of as a universal "linearization" of it, which serves to control the deformation theory of f. Michel André and Daniel Quillen independently came up with the correct definition for a morphism of commutative rings, using simplicial methods to make precise the idea of the cotangent complex as given by taking the (non-abelian) left derived functor of Kähler differentials.”

**Sources:**

- Illusie, Complexe cotangent et déformations I (1971)

### Derived formal moduli problems in characteristic 0 equal dg Lie algebras

**Remember:** Testing deformation functors on Artin dg-algebras matches every formal moduli problem to a dg Lie algebra.

*Makes the theorem clean to state or prove.* Rank \#12019. MSC 14B12 (Local deformation theory, Artin approximation, etc.), 14A30, 17B70. arXiv math.AG, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Over a field k, a formal moduli problem is a functor F from augmented connective derived Artinian k-algebras with residue field k to spaces. It takes k to a contractible space and preserves pullbacks A ×<sub>B</sub> C whenever π₀(A) → π₀(B) is surjective.

**Problem.** Over a field of characteristic zero, formal moduli problems are equivalent to differential graded Lie algebras. Thus a differential graded Lie algebra governs each deformation functor satisfying the formal moduli conditions.

**How the definition helps.** Pullback preservation links values on successive infinitesimal extensions. The Pridham–Lurie theorem identifies functors satisfying this condition and the point condition with differential graded Lie algebras in characteristic zero (our own).

**nLab:** [formal moduli problem](https://ncatlab.org/nlab/show/formal+moduli+problem). It says: “The clause about pullbacks is what makes the behaviour at arbitrary infinitesimal order be all controlled by that at first order”

**Sources:**

- [Jonathan P. Pridham, Unifying derived deformation theories, Adv. Math. 224 (2010) 772–826, arXiv:0705.0344](https://arxiv.org/abs/0705.0344)

### Matrix factorizations make the Jacobian ideal kill singularity morphisms

**Remember:** Differentiating d² = W·1 turns partial derivatives ∂<sub>i</sub> W into null-homotopies on hypersurface matrix factorizations.

*True by definition.* Rank \#5281. MSC 14B05 (Singularities in algebraic geometry), 13D02. arXiv math.AG, math.AC. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let W be a polynomial over a field k of characteristic not 2. A matrix factorization (E, d) of W is a ℤ/2-graded free module E with a map d that swaps the two parts and has d² = W·1. A morphism in the homotopy category is a grading-preserving map f with d′f = fd, modulo maps Dh = d′h + hd, where h swaps the parts.

**Problem.** Every morphism space between matrix factorizations of W in the homotopy category is a finitely generated module over the Tjurina algebra k\[x\]/(W, ∂₁W, …, ∂ₙW). So when that algebra is finite-dimensional, for example for an isolated singularity, every morphism space is finite-dimensional.

**How the definition helps.** Differentiating d² = W in xᵢ gives (∂ᵢd)d + d(∂ᵢd) = ∂ᵢW, so multiplication by ∂ᵢW is D(∂ᵢd), a null-homotopic map (our own). Likewise W·1 = D(d/2) (our own). Composing a closed map with a null-homotopic one gives a null-homotopic map, so these elements act by zero (our own). The work moves into finiteness of the Hom complexes and into Dyckerhoff's identification of Hochschild homology with the Jacobian ring.

**nLab:** [matrix factorization](https://ncatlab.org/nlab/show/matrix+factorization). It says: “Dyckerhoff has proved that the Hochschild homology of the matrix factorizations category of an isolated singularity is the Jacobian ring of the singularity.”

**Wikipedia:** [Jacobian ideal](https://en.wikipedia.org/wiki/Jacobian_ideal). It says: “In mathematics, the Jacobian ideal or gradient ideal is the ideal generated by the Jacobian of a function or function germ.”

**Sources:**

- [Tobias Dyckerhoff, Compact generators in categories of matrix factorizations, Duke Math. J. 159 (2011) 223–274](https://doi.org/10.1215/00127094-1415869)

### Pure weight quotients make mixed Hodge morphisms strict and abelian

**Remember:** Requiring Hodge filtrations on Wₙ/Wₙ₋₁ to be pure forces every morphism to be strict, making the category abelian.

*Rules out counterexamples.* Rank \#4453. MSC 14C30 (Transcendental methods, Hodge theory (algebro-geometric aspects)), 32S35, 18E10. arXiv math.AG. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A mixed Hodge structure on a finite-dimensional ℚ-vector space H consists of an increasing weight filtration Wₙ on H and a decreasing Hodge filtration Fᵖ on H ⊗ ℂ inducing a pure weight-n Hodge structure on each Wₙ/Wₙ₋₁.

**Problem.** Deligne's theorem: every morphism of mixed Hodge structures is strictly compatible with both W and F, so mixed Hodge structures form an abelian category.

**How the definition helps.** For one filtration this fails: the identity of ℚ, from the filtration with W₀ = 0, W₁ = ℚ to the one with W₀ = ℚ, is bijective but not strict (our own). Purity of the weight quotients excludes such maps. Deligne splits H ⊗ ℂ into subspaces I<sup>p,q</sup>, built from W, F and the conjugate of F, with Wₙ ⊗ ℂ the sum of the I<sup>p,q</sup> with p + q ≤ n and Fᵖ the sum of the I<sup>a,b</sup> with a ≥ p (our own account). Every morphism respects these splittings, so it is strict. The work is the construction of the splitting.

**Wikipedia:** [Hodge structure](https://en.wikipedia.org/wiki/Hodge_structure). It says: “Mixed Hodge structures form an abelian category. The kernels and cokernels in this category coincide with the usual kernels and cokernels in the category of vector spaces, with the induced filtrations.”

**Sources:**

- [P. Deligne, Théorie de Hodge II, Publ. Math. Inst. Hautes Études Sci. 40 (1971), 5–57](https://doi.org/10.1007/BF02684692)

### Virtual fundamental classes always carry the expected dimension on singular moduli

**Remember:** Intersecting the intrinsic normal cone with the zero section in an obstruction bundle gives a cycle of expected dimension.

*Makes the theorem clean to state or prove.* Rank \#9265. MSC 14C17 (Intersection theory, characteristic classes, intersection multiplicities in algebraic geometry), 14N35, 14A30. arXiv math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The virtual fundamental class of a space with a perfect obstruction theory of amplitude \[−1,0\] is defined in two steps. Place the intrinsic normal cone of the space inside the vector bundle stack that the obstruction theory gives. Then intersect the cone with the zero section.

**Problem.** The moduli stack of stable maps of fixed genus, markings and curve class to a smooth complex projective variety carries a virtual fundamental class of the expected dimension. Integration against it defines Gromov–Witten invariants even when components exceed that dimension.

**How the definition helps.** Intersection with the zero section lands in the Chow group of degree equal to the virtual rank, which is the expected dimension, whatever the actual dimension of the space (our own). The Behrend–Fantechi construction applies to the standard obstruction theory of stable maps to a smooth projective target, and properness allows integration (our own).

**nLab:** [virtual fundamental class](https://ncatlab.org/nlab/show/virtual+fundamental+class), [perfect obstruction theory](https://ncatlab.org/nlab/show/perfect+obstruction+theory), [hidden smoothness principle](https://ncatlab.org/nlab/show/hidden+smoothness+principle). It says: “The virtual fundamental class always lives in the expected dimension.”

**Sources:**

- [Maxim Kontsevich, Enumeration of rational curves via torus actions, in: The moduli space of curves, Progr. Math. 129 (1995), arXiv:hep-th/9405035](https://arxiv.org/abs/hep-th/9405035)
- [Kai Behrend, Barbara Fantechi, The intrinsic normal cone, Invent. Math. 128 (1997) 45–88, arXiv:alg-geom/9601010](https://arxiv.org/abs/alg-geom/9601010)

### Pure motives form the universal target of all Weil cohomology theories

**Remember:** Replacing morphisms by algebraic correspondences and splitting projectors builds the universal cohomology category.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10045. MSC 14C15 ((Equivariant) Chow groups and rings; motives). arXiv math.AG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A rational Chow motive (X,p) is a smooth projective variety X of pure dimension d with a projector p. Here p is a correspondence, that is, a rational Chow class of codimension d on X × X, with p ∘ p = p under composition. Finite direct sums and integer Tate twists of such pairs are also motives, and maps between motives are correspondences.

**Problem.** Every Weil cohomology, a cohomology theory with Poincaré duality, a Künneth formula and cycle classes, factors through rational Chow motives. The factorization is unique up to canonical isomorphism, compatibly with its action on correspondences.

**How the definition helps.** Every Weil cohomology lets correspondences act through the cycle class map, so it can send (X,p) to the image of p acting on the cohomology of X (our own). A Tate twist goes to the matching cohomological twist. These rules fix the realization functor up to canonical isomorphism.

**nLab:** [pure motive](https://ncatlab.org/nlab/show/pure+motive), [motive](https://ncatlab.org/nlab/show/motive), [Chow motive](https://ncatlab.org/nlab/show/Chow+motive). It says: “such that every good cohomology theory factors through the functor M.”

**Sources:**

- [Tony Scholl, Classical motives, in: Motives, Seattle 1991, Proc. Symp. Pure Math. 55 part 1 (1994) 163–187](https://www.dpmms.cam.ac.uk/~ajs1005/preprints/classical_motives.pdf)
- [James S. Milne, Motives — Grothendieck's Dream (2012)](https://www.jmilne.org/math/xnotes/MOT.pdf)

### Numerical equivalence makes the category of pure motives semisimple

**Remember:** Quotienting cycles by zero intersection with all complementary cycles makes pure motives semisimple (Jannsen).

*Makes the theorem clean to state or prove.* Rank \#10765. MSC 14C15 ((Equivariant) Chow groups and rings; motives), 14C25. arXiv math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Cycles of the same dimension on a smooth projective variety are numerically equivalent if their intersection degrees agree against every complementary-dimensional cycle.

**Problem.** With coefficients in a field of characteristic 0, numerical motives form a semisimple abelian category (Jannsen). Conversely, numerical equivalence is the only adequate relation whose motives form a semisimple abelian category.

**How the definition helps.** The intersection pairing detects exactly the correspondences that disappear in numerical motives (our own). Jannsen’s semisimplicity theorem proves both the semisimplicity statement and its converse for adequate relations.

**nLab:** [numerical motive](https://ncatlab.org/nlab/show/numerical+motive), [pure motive](https://ncatlab.org/nlab/show/pure+motive). It says: “numerical equivalence is precisely the only adequate equivalence relation relation that gives the category of pure motives this property.”

**Sources:**

- [Uwe Jannsen, Motives, numerical equivalence, and semi-simplicity, Inventiones Mathematicae 107 (1992) 447–452](https://epub.uni-regensburg.de/26642/)

### Chow correspondences turn algebraic cycles on products into morphisms of motives

**Remember:** Taking CH<sup>d</sup>(X × Y) as morphisms lets idempotent cycles split varieties into direct-sum Chow motives.

*True by definition. Confidence: medium.* Rank \#5169. MSC 14C15 ((Equivariant) Chow groups and rings; motives), 14F42. arXiv math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let k be a perfect field of characteristic zero. A Chow correspondence from a smooth projective variety X to a smooth projective Y of dimension d is an element of CH<sup>d</sup>(X × Y). These compose by the usual intersection formula. An effective Chow motive is a smooth projective X together with an idempotent correspondence from X to itself. Voevodsky's functor sends X to its motive M(X) in the category DM<sup>eff</sup>(k) of effective motives.

**Problem.** For smooth projective X and Y with dim Y = d, Hom(M(X), M(Y)) ≅ CH<sup>d</sup>(X × Y), and composition of maps matches composition of correspondences. So effective Chow motives form a full subcategory of DM<sup>eff</sup>(k). For a finite Galois extension L/k with group G, the endomorphisms of M(Spec L) form a ring isomorphic to the group ring ℤ\[G\].

**How the definition helps.** In the stable category of motives, which cancellation identifies with DM<sup>eff</sup>(k) on effective objects, the dual of M(Y) is M(Y)(−d)\[−2d\]. So Hom(M(X), M(Y)) = H<sup>2d,d</sup>(X × Y), motivic cohomology of degree 2d and weight d (our own). By the comparison with Chow groups this is CH<sup>d</sup>(X × Y) (our own). For X = Y = Spec L, the scheme Spec L × Spec L is a disjoint union of copies of Spec L, one for each element of G. So CH⁰ is free on G, and composition is composition in G (our own). The work is in duality for smooth projective varieties and in the comparison of H<sup>2d,d</sup> with Chow groups. Duality needs resolution of singularities, so we state the result in characteristic zero (our own).

**Wikipedia:** [Motive (algebraic geometry)](https://en.wikipedia.org/wiki/Motive_%28algebraic_geometry%29). It says: “The category contains Chow motives as a full subcategory and gives the "right" motivic cohomology.”

**Sources:**

- [V. Voevodsky, Triangulated categories of motives over a field, in Cycles, Transfers, and Motivic Homology Theories, Annals of Mathematics Studies 143, Princeton University Press, 2000](https://doi.org/10.1515/9781400837120.188)
- [C. Mazza, V. Voevodsky and C. Weibel, Lecture notes on motivic cohomology, Clay Mathematics Monographs 2, American Mathematical Society, 2006](https://www.claymath.org/library/monographs/cmim02.pdf)

### Mumford–Tate groups turn Hodge substructures into algebraic-group representations

**Remember:** Taking the ℚ-Zariski closure of h(ℂ\*) inside GL(V) turns sub-Hodge structures and Hodge tensors into group invariants.

*True by definition. Confidence: medium.* Rank \#13018. MSC 14C30 (Transcendental methods, Hodge theory (algebro-geometric aspects)), 20G30, 14K22. arXiv math.AG, math.NT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A rational Hodge structure is a finite-dimensional vector space V over ℚ with a homomorphism h from ℂ<sup>×</sup> to GL(V ⊗ ℝ) whose matrix entries are polynomials in the real and imaginary parts of z and in 1/(z z̄). An algebraic subgroup of GL(V) over ℚ is a subgroup that polynomial equations with rational coefficients in the matrix entries define. The Mumford–Tate group MT(V) is the smallest algebraic subgroup of GL(V) over ℚ whose real points contain h(z) for every z. Some authors use only the z with \|z\| = 1 and call the result the Hodge group.

**Problem.** A subspace W of V is a sub-Hodge structure, which means that every h(z) maps W ⊗ ℝ to itself, exactly when MT(V) maps W to itself. A linear map from V to V commutes with every h(z) exactly when it commutes with MT(V). Let E be the elliptic curve ℂ/(ℤ + ℤτ) and V = ℚ + ℚτ its first rational homology, with h(z) multiplication by z. If τ lies in an imaginary quadratic field K, then MT(V) is the group K<sup>×</sup>, which acts on V = K by multiplication. For every other τ, MT(V) is GL₂.

**How the definition helps.** The subgroup of GL(V) that maps W to itself is algebraic over ℚ. By the definition it contains MT(V) exactly when it contains every h(z). The same argument works for the subgroup that commutes with a given rational linear map (our own proof). If τ is in K, then multiplication by an element of K commutes with every h(z), so MT(V) commutes with K and lies in K<sup>×</sup>. The maps h(z) are all the real points of K<sup>×</sup>, and no smaller algebraic subgroup contains them, so MT(V) = K<sup>×</sup> (our own). The case of GL₂ is harder. It uses the fact that MT(V) is connected and reductive, which means that its representations split into irreducible pieces, and the list of such subgroups of GL₂ that contain the scalars (our own). A torus there would give V a second endomorphism, so τ would lie in an imaginary quadratic field (our own). The work is in this structure theory. The older way treats each property of V, such as its endomorphisms, one at a time. The Wikipedia page states the definition with the circle \|z\| = 1, which is the Hodge group above.

**Wikipedia:** [Mumford–Tate group](https://en.wikipedia.org/wiki/Mumford%E2%80%93Tate_group). It says: “MT(F) is by definition the smallest algebraic group defined over Q containing this image.”

**Sources:**

- [D. Mumford, Families of abelian varieties, in Algebraic Groups and Discontinuous Subgroups, Proc. Sympos. Pure Math. 9, Amer. Math. Soc., 1966](https://doi.org/10.1090/pspum/009/0206003)
- [P. Deligne, J. S. Milne, A. Ogus and K.-y. Shih, Hodge Cycles, Motives, and Shimura Varieties, Lecture Notes in Mathematics 900, Springer, 1982](https://doi.org/10.1007/978-3-540-38955-2)

### Bloch's higher Chow groups extend the localization sequence for algebraic cycles

**Remember:** Using cycles on X × Δⁿ meeting faces properly builds a chain complex whose homology gives exact localization sequences.

*Makes the theorem clean to state or prove.* Rank \#13491. MSC 14C25 (Algebraic cycles), 14F42. arXiv math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a quasi-projective variety X over a field, the higher Chow groups are the homology of Bloch’s chain complex. In degree n, its elements are cycles of dimension r + n on X × Δⁿ, where Δⁿ is the algebraic simplex. Each cycle must meet X × F in dimension at most r + dim F for every face F, and the boundary is the alternating sum of face restrictions.

**Problem.** For Z closed in X with complement U, and for each r, the higher Chow groups of Z, X and U form a long exact sequence. In degree zero it ends with the ordinary sequence CH(Z) → CH(X) → CH(U) → 0.

**How the definition helps.** Cycles supported on Z form a subcomplex, so dividing by it gives a long exact sequence in homology (our own). Bloch’s localization theorem says that this quotient computes the higher Chow groups of U. In degree zero the sequence is the ordinary one CH(Z) → CH(X) → CH(U) → 0.

**Wikipedia:** [Bloch's higher Chow group](https://en.wikipedia.org/wiki/Bloch%27s_higher_Chow_group). It says: “it yields the long exact sequence for higher Chow groups (called the localization sequence).”

**Sources:**

- [Carlo Mazza, Vladimir Voevodsky and Charles Weibel, Lecture Notes on Motivic Cohomology (2006)](https://www.claymath.org/library/monographs/cmim02.pdf)
- [Spencer Bloch, Algebraic cycles and higher K-theory (1986)](https://doi.org/10.1016/0001-8708(86)90081-2)

### The Hitchin fibration makes Higgs moduli an integrable system of spectral curves

**Remember:** Mapping each Higgs pair (E, Φ) to the characteristic polynomial of Φ fibers the moduli space by Jacobians of spectral curves.

*True by definition.* Rank \#7288. MSC 14D06 (Fibrations, degenerations in algebraic geometry), 14H70, 14D20. arXiv math.AG, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A Higgs bundle on a smooth projective curve C is a vector bundle E with a twisted endomorphism Φ: E → E ⊗ K<sub>C</sub>; the Hitchin fibration sends (E, Φ) to the characteristic coefficients of Φ in the affine Hitchin base ⊕<sub>i=1</sub><sup>n</sup> H⁰(C, K<sub>C</sub><sup>⊗ i</sup>).

**Problem.** The Hitchin map is proper and turns the moduli space of Higgs bundles into an algebraically completely integrable system whose smooth fibers are Jacobians (or Prym varieties) of spectral covers of C, forming the geometric engine of Ngô's proof of the Fundamental Lemma.

**How the definition helps.** Taking the characteristic polynomial of Φ constructs a branched cover (the spectral curve) inside T\*C on which the eigenspaces of Φ form a line bundle, turning nonabelian Higgs bundles into abelian Jacobians fiberwise (our own). The hard work is proving properness of the Hitchin map and controlling singular fibers via the support theorem (our own).

**Wikipedia:** [Hitchin system](https://en.wikipedia.org/wiki/Hitchin_system). It says: “The Hitchin fibration is the map from the moduli space of Hitchin pairs to characteristic polynomials, a higher genus analogue of the map Garnier used to define the spectral curves. Ngô (2006, 2010) used Hitchin fibrations over finite fields in his proof of the fundamental lemma.”

**Sources:**

- Hitchin, Stable bundles and integrable systems (1987)

### Nilpotent singular support makes the de Rham geometric Langlands equivalence hold

**Remember:** Restricting ind-coherent sheaves on LocSys<sub>ᴸG</sub> to the global nilpotent cone corrects the spectral side for D(Bun<sub>G</sub>).

*Makes the theorem clean to state or prove.* Rank \#4428. MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 14F10, 14D23. arXiv math.AG, math.RT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The nilpotent spectral category consists of ind-coherent sheaves on the derived stack of Langlands-dual de Rham local systems whose singular support lies in the global nilpotent cone. Singular support measures how far a sheaf is from quasi-coherent, so this adds to quasi-coherent sheaves only the nilpotent directions.

**Problem.** Fix a connected reductive group and a smooth projective complex curve. The de Rham geometric Langlands equivalence identifies the half-canonically twisted D-modules on the bundle stack with the nilpotent spectral category.

**How the definition helps.** Quasi-coherent sheaves alone are too few, as Lafforgue’s example with SL₂ on ℙ¹ shows (our own summary). Nilpotent singular support adds exactly the objects the automorphic side needs (our own). The proof of the geometric Langlands conjecture gives the equivalence (our own).

**nLab:** [geometric Langlands correspondence](https://ncatlab.org/nlab/show/geometric+Langlands+correspondence). It says: “A refined formulation of the conjecture due to Arinkin &amp; Gaitsgory 12, meant to fix this failure, replaces plain quasicoherent sheaves with certain "nilpotent" ind-objects of quasicoherent sheaves”

**Sources:**

- [D. Arinkin, D. Gaitsgory, Singular support of coherent sheaves, and the geometric Langlands conjecture, arXiv:1201.6343 (2012)](https://arxiv.org/abs/1201.6343)
- [D. Gaitsgory, S. Raskin, Proof of the geometric Langlands conjecture I: construction of the functor, arXiv:2405.03599 (2024)](https://arxiv.org/abs/2405.03599)

### Keeping automorphisms gives the bundle stack Bun<sub>G</sub> exact dimension (g − 1) dim G

**Remember:** Subtracting dim Aut(P) from deformation dimension makes Bun<sub>G</sub> smooth of constant dimension (g − 1) dim G even for g = 0.

*Makes the theorem clean to state or prove.* Rank \#13040. MSC 14D23 (Stacks and moduli problems), 14H60, 14D20. arXiv math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Fix a smooth connected projective curve X over an algebraically closed field. The moduli stack Bun<sub>n</sub> sends each test space S to the rank n vector bundles on X × S together with their isomorphisms. So a point of Bun<sub>n</sub> is a bundle with its group of automorphisms, as a vector space comes with its invertible self-maps, and Bun<sub>G</sub> does the same for principal G-bundles, with Bun<sub>n</sub> the case G = GLₙ.

**Problem.** Let X have genus g. Then Bun<sub>n</sub> is a smooth algebraic stack of dimension n<sup>2</sup>(g − 1), and for a connected reductive group G, Bun<sub>G</sub> is smooth of dimension (g − 1) dim G. For g = 0 the dimension is −n<sup>2</sup>, and the trivial bundle shows why: it has no deformations, and its automorphism group GLₙ has dimension n<sup>2</sup>.

**How the definition helps.** The dimension of a stack at a point is the dimension of the deformations minus the dimension of the automorphisms, here h<sup>1</sup>(X, End E) − h<sup>0</sup>(X, End E) (our own). The bundle End E has rank n<sup>2</sup> and degree 0, so the Riemann–Roch theorem gives n<sup>2</sup>(g − 1) for every E, while each of the two numbers jumps from bundle to bundle (our own). There are no obstructions, because H<sup>2</sup> vanishes on a curve (our own). The work is in showing that Bun<sub>n</sub> is an algebraic stack.

**Wikipedia:** [Moduli stack of principal bundles](https://en.wikipedia.org/wiki/Moduli_stack_of_principal_bundles). It says: “It is known that Bun<sub>G</sub>(X) is a smooth stack of dimension (g(X) − 1) dim G where g(X) is the genus of X.”

**Sources:** none listed.

### S-equivalence identifies exactly the semistable bundles glued in the coarse moduli

**Remember:** Declaring semistable bundles equivalent when their Jordan–Hölder graded sums match produces a separated moduli space.

*Makes the theorem clean to state or prove.* Rank \#11766. MSC 14D23 (Stacks and moduli problems), 14H60. arXiv math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A semistable bundle has a Jordan–Hölder filtration, whose successive quotients are stable bundles of the same slope. Two semistable bundles are S-equivalent if the direct sums of these stable quotients are isomorphic. Two points of a stack are quasi-S-equivalent if filtrations, which are maps from \[𝔸¹/𝔾ₘ\], degenerate them to isomorphic associated graded points.

**Problem.** Two semistable bundles on a smooth projective curve have the same image in the moduli space exactly when they are S-equivalent. For locally reductive stacks of finite type with an adequate moduli space, the same holds with quasi-S-equivalence.

**How the definition helps.** A filtration joins a point to its associated graded point, so the moduli map gives both the same image (our own). For bundles the associated graded point is the direct sum of the stable quotients (our own). Zhang’s comparison theorem supplies the converse for locally reductive stacks (our own).

**Paper or page:** [S-equivalence for algebraic stacks](https://arxiv.org/abs/2411.04053v1). It says: “Two semistable vector bundles are identified in the adequate moduli space if and only if they are S-equivalent.”

**Sources:**

- [Xucheng Zhang, S-equivalence for algebraic stacks, arXiv:2411.04053v1 (2024)](https://arxiv.org/abs/2411.04053v1)
- [C. S. Seshadri, Space of unitary vector bundles on a compact Riemann surface, Annals of Mathematics 85 (1967)](https://doi.org/10.2307/1970444)

### Bundles trivialized off finite sets make Beilinson–Drinfeld Grassmannians factorize

**Remember:** Parametrizing G-bundles trivialized away from {x<sub>1</sub>, …, x<sub>n</sub>} splits into products off diagonals and merges on diagonals.

*True by definition.* Rank \#9334. MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 14M15, 22E67. arXiv math.AG, math.RT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix a smooth curve X and a group G. Over points x₁, …, xₙ of X, the Beilinson–Drinfeld Grassmannian classifies G-bundles on X with a trivialization off {x₁, …, xₙ}. For n = 1 this is the affine Grassmannian at x₁.

**Problem.** Over pairwise distinct points the fibre is a product of n affine Grassmannians, and over the small diagonal it is one affine Grassmannian. More generally the fibre has one factor for each distinct point, which makes the Beilinson–Drinfeld Grassmannian a factorization space.

**How the definition helps.** Because the definition uses bundles on the whole curve, the local data sit on formal discs around the points (our own). By the Beauville–Laszlo theorem, such a bundle is the trivial bundle off the points, glued to bundles on these discs. Distinct points have disjoint discs, so the data split into one piece per point. The work moves into the Beauville–Laszlo gluing theorem.

**Wikipedia:** [Affine Grassmannian](https://en.wikipedia.org/wiki/Affine_Grassmannian). It says: “By the Beauville–Laszlo theorem, it is also possible to specify this data by fixing an algebraic curve X over k, a k-point x on X, and taking E to be a G-bundle on X<sub>A</sub>”

**Sources:**

- [Alexander Beilinson, Vladimir Drinfeld, Chiral Algebras, AMS Colloquium Publications 51 (2004)](https://doi.org/10.1090/coll/051)

### Harmonic metrics match semisimple flat bundles with polystable Higgs bundles

**Remember:** Nonabelian Hodge theory equates semisimple π₁-representations with polystable Higgs bundles via harmonic metrics.

*True by definition. Confidence: medium.* Rank \#11790. MSC 14D20 (Algebraic moduli problems, moduli of vector bundles), 53C07, 58E20. arXiv math.AG, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A Higgs bundle on a smooth projective complex variety X is a holomorphic vector bundle E with an 𝒪<sub>X</sub>-linear Higgs field θ: E → E ⊗ Ω¹<sub>X</sub> satisfying θ ∧ θ = 0.

**Problem.** Corlette–Simpson nonabelian Hodge correspondence: topologically trivial polystable Higgs bundles correspond bijectively to semisimple representations of π₁(X).

**How the definition helps.** A harmonic bundle carries both the flat connection ∇ + ψ and the Higgs structure (∂̄, θ), so it joins the two sides by definition (our own wording). The work, by Corlette and Simpson, is existence. Simpson pairs c₂ with a power of the Kähler class; for polystable bundles this agrees (our own remark). Smallest case: rank 1. A character of π₁(X) in ℂ minus 0 is a unitary character times a positive one. The unitary part gives a holomorphic line bundle of degree 0, and the positive part gives one holomorphic 1-form θ (our own account, by Hodge theory).

**Wikipedia:** [Nonabelian Hodge correspondence](https://en.wikipedia.org/wiki/Nonabelian_Hodge_correspondence). It says: “A Higgs bundle (which is topologically trivial) arises from a semisimple representation of the fundamental group if and only if it is polystable. Furthermore it arises from an irreducible representation if and only if it is stable.”

**Sources:**

- [C. T. Simpson, Higgs bundles and local systems, Publications Mathématiques de l'IHÉS 75 (1992), 5–95](https://doi.org/10.1007/BF02699491)
- [K. Corlette, Flat G-bundles with canonical metrics, Journal of Differential Geometry 28 (1988), 361–382](https://doi.org/10.4310/jdg/1214442469)

### Serre–Tate coordinates identify ordinary abelian deformations with formal torus units

**Remember:** Lifting an ordinary elliptic curve over char p depends only on its p-divisible group, giving canonical coordinate q.

*True by definition. Confidence: medium.* Rank \#13036. MSC 14D15 (Formal methods and deformations in algebraic geometry), 14L05, 14K10. arXiv math.AG, math.NT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** Let k be an algebraically closed field of characteristic p. Let R be a local ring with residue field k whose maximal ideal m is nilpotent. A deformation of an abelian variety A₀ over k to R is an abelian scheme A over R, a family of abelian varieties over R, with an isomorphism from its reduction modulo m to A₀. The p-divisible group of A₀ is the system of the kernels A₀\[pⁿ\] of multiplication by pⁿ, taken as group schemes; a deformation of it is defined in the same way. The Serre–Tate theorem says that the rule that sends A to its p-divisible group is an equivalence between the deformations of A₀ to R and the deformations of the p-divisible group of A₀ to R.

**Problem.** Let E₀ be an ordinary elliptic curve over k: a curve with exactly p points of order dividing p. After the choice of a generator of the group of compatible systems of p-power torsion points of E₀, the deformations of E₀ to R correspond one to one to the elements q of 1 + m, the units of R that reduce to 1. So the ring that classifies the deformations of E₀ is the power series ring W\[\[q − 1\]\] in one variable over the ring W of Witt vectors of k, a complete ring with residue field k in which p generates the maximal ideal.

**How the definition helps.** By the theorem it is enough to deform the p-divisible group, and that is a small computation. The p-divisible group of E₀ is the product of μ, the group of roots of unity of p-power order, and the constant group ℚₚ/ℤₚ (our own account, after Katz). Each of the two factors has exactly one deformation to R. So a deformation of the product is an extension of ℚₚ/ℤₚ by μ over R. To give such an extension is to give a homomorphism from ℤₚ to the group 1 + m, and so one element q of 1 + m (our own). The element q = 1 gives the product. It is the canonical lift, the one lift whose p-divisible group stays a product. The work is the proof of the Serre–Tate theorem. It uses that a fixed power of p kills every point of A that reduces to the origin modulo m (our own).

**Wikipedia:** [Serre–Tate theorem](https://en.wikipedia.org/wiki/Serre%E2%80%93Tate_theorem). It says: “the Serre–Tate theorem says that an abelian scheme and its p-divisible group have the same infinitesimal deformation theory.”

**Sources:**

- [N. Katz, Serre–Tate local moduli, in Surfaces Algébriques, Lecture Notes in Mathematics 868, Springer, 1981](https://doi.org/10.1007/BFb0090648)
- [W. Messing, The crystals associated to Barsotti–Tate groups: with applications to abelian schemes, Lecture Notes in Mathematics 264, Springer, 1972](https://doi.org/10.1007/BFb0058301)

### Scaling Leibniz's rule by λ interpolates flat connections to Higgs fields

**Remember:** Replacing ∇(fv) = df·v + f∇v with λ·df·v + f∇v degenerates flat bundles (λ = 1) continuously to Higgs bundles (λ = 0).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12001. MSC 14D20 (Algebraic moduli problems, moduli of vector bundles), 53C07. arXiv math.AG, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let ℏ be a number. An ℏ-connection on a vector bundle, also called a λ-connection, is a rule ∇ on sections with the scaled product rule ∇(fv) = ℏf′v + f∇v, and on a coordinate patch with a basis it is ℏD + A(x), where D is differentiation and A(x) is a matrix of functions. At ℏ = 1 it is a connection. At ℏ = 0 the rule becomes ∇(fv) = f∇v, so ∇ is multiplication by the matrix A(x) in that coordinate, and such a ∇ is called a Higgs field.

**Problem.** For ℏ ≠ 0, dividing by ℏ turns the ℏ-connections on a bundle into its connections, one to one, and the ℏ-connections at ℏ = 0 are exactly the Higgs fields. So on a compact Riemann surface the bundles with an ℏ-connection, for all ℏ at once, form one family over the ℏ-line that joins bundles with a connection at ℏ = 1 to Higgs bundles at ℏ = 0.

**How the definition helps.** Both statements follow from the scaled product rule in one line (our own). If ℏ ≠ 0, then ∇/ℏ obeys the usual product rule, and if ℏ = 0, then ∇ commutes with multiplication by functions, so it is a matrix of functions in each basis (our own). Simpson reads Deligne's space of λ-connections as the Hodge filtration on the moduli of flat connections, and building that space as a moduli space is where the work goes. The harmonic metrics of Corlette and Simpson give a deeper link, a homeomorphism between the two moduli spaces, and that needs hard analysis (our own).

**Paper or page:** [The Hodge filtration on nonabelian cohomology](https://arxiv.org/abs/alg-geom/9604005). It says: “the interpretation of Deligne's space of λ-connections as the Hodge filtration of the nonabelian de Rham cohomology”

**Sources:**

- [C. Simpson, The Hodge filtration on nonabelian cohomology (1996)](https://arxiv.org/abs/alg-geom/9604005)

### Shifting the ADHM moment map produces smooth hyperkähler instanton moduli

**Remember:** Setting the real ADHM moment map to ζ·1 ≠ 0 resolves singular instantons and yields Hilb<sup>k</sup>(ℂ²) at rank one.

*True by definition. Confidence: medium.* Rank \#9362. MSC 14D21 (Applications of vector bundles and moduli spaces in mathematical physics (twistor theory, instantons, quantum field theory)), 53C26, 14C05. arXiv math.AG, hep-th. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** ADHM data of rank r and charge k are k × k matrices B₁, B₂ and maps I: ℂʳ → ℂᵏ and J: ℂᵏ → ℂʳ. The moment maps are μ\_ℂ = \[B₁,B₂\] + IJ and μ\_ℝ = \[B₁,B₁†\] + \[B₂,B₂†\] + II† − J†J. The deformed moduli space takes μ\_ℂ = 0 and μ\_ℝ = ζ·1 with ζ ≠ 0, modulo U(k), instead of ζ = 0.

**Problem.** For ζ ≠ 0 the deformed ADHM moduli space is a smooth hyperkähler manifold of real dimension 4kr. For r = 1 it is the Hilbert scheme of k points in ℂ², so it is nonempty, although ordinary U(1) instantons of nonzero charge on ℝ⁴ do not exist.

**How the definition helps.** At a nonzero level, U(k) acts freely on the solutions, so the hyperkähler quotient is smooth of dimension 4(k² + kr) − 4k² (our own). For r = 1, the data with ζ &gt; 0 force J = 0 and make the image of I generate ℂᵏ under B₁ and B₂ (our own). Such data are exactly the ideals of colength k in ℂ\[x, y\]. The work moves into this stability argument (Nakajima's lectures, chapter 1) and into the identification of the quotient with framed sheaves on the projective plane.

**Wikipedia:** [ADHM construction](https://en.wikipedia.org/wiki/ADHM_construction). It says: “the moment map μ⃗ is set equal to the self-dual projection of the noncommutativity matrix of the spacetime times the identity matrix. In this case instantons exist even when the gauge group is U(1).”

**Sources:**

- [N. Nekrasov and A. Schwarz, Instantons on noncommutative ℝ⁴, and (2,0) superconformal six dimensional theory, Communications in Mathematical Physics 198 (1998) 689–703](https://doi.org/10.1007/s002200050490)
- [H. Nakajima, Lectures on Hilbert schemes of points on surfaces, University Lecture Series 18, American Mathematical Society (1999)](https://doi.org/10.1090/ulect/018)

### Equivariant localization turns Nekrasov's partition function into partition sums

**Remember:** Integrating 1 over framed sheaf moduli M(r, n) by torus localization reduces instanton counting to Young diagrams.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12147. MSC 14D21 (Applications of vector bundles and moduli spaces in mathematical physics (twistor theory, instantons, quantum field theory)), 81T13, 05E10. arXiv math.AG, hep-th. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let M(r,n) be the moduli space of framed torsion-free sheaves of rank r and second Chern class n on the projective plane. A torus T of dimension r + 2 acts on it, with Lie algebra coordinates ε₁, ε₂ and a = (a₁, …, a<sub>r</sub>). The Nekrasov partition function is Z = Σ<sub>n</sub> qⁿ ∫<sub>M(r,n)</sub> 1, where the localization formula over the T-fixed points defines each integral.

**Problem.** Each coefficient of Z is a finite sum of rational functions of ε₁, ε₂ and a over r-tuples of Young diagrams with n boxes in all. Moreover ε₁ε₂ log Z tends to the instanton part of the Seiberg–Witten prepotential as ε₁, ε₂ → 0.

**How the definition helps.** The fixed points of T are the direct sums of r monomial ideals, one for each Young diagram, and they are isolated (our own). So the localization definition gives a finite sum of inverse tangent weights, with no compactness needed. With Z defined this way, Nekrasov's conjecture about its limit is a precise claim. Nekrasov and Okounkov, and Nakajima and Yoshioka, proved it.

**Wikipedia:** [Seiberg–Witten theory](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_theory). It says: “The Seiberg–Witten prepotential can then be extracted using the localization approach of Nikita Nekrasov. It arises in the flat space limit ε₁, ε₂ → 0, of the partition function of the theory subject to the so-called Ω-background.”

**Sources:**

- [N. A. Nekrasov, Seiberg–Witten prepotential from instanton counting, Advances in Theoretical and Mathematical Physics 7 (2003) 831–864](https://doi.org/10.4310/ATMP.2003.v7.n5.a4)
- [H. Nakajima and K. Yoshioka, Instanton counting on blowup. I. 4-dimensional pure gauge theory, Inventiones Mathematicae 162 (2005) 313–355](https://doi.org/10.1007/s00222-005-0444-1)
- [N. A. Nekrasov and A. Okounkov, Seiberg–Witten theory and random partitions, in The Unity of Mathematics, Progress in Mathematics 244 (2006) 525–596](https://doi.org/10.1007/0-8176-4467-9_15)

### Equal Weyl groups give Langlands dual groups isomorphic Hitchin bases

**Remember:** Building the Hitchin base from invariant polynomial degrees on 𝔤 makes G and ᴸG share one base for SYZ mirror duality.

*True by definition.* Rank \#12538. MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 14H60, 14H70. arXiv math.AG, hep-th. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let d₁, …, d<sub>r</sub> be the degrees of the basic invariant polynomials on the Lie algebra 𝔤 of a reductive group G. The Hitchin base of G on a curve X is ⊕ᵢ H⁰(X, K<sup>dᵢ</sup>), where K is the canonical bundle.

**Problem.** A reductive group G and its Langlands dual ᴸG have isomorphic Hitchin bases. So their Hitchin fibrations sit over the same space.

**How the definition helps.** By Chevalley's theorem, the invariant polynomials on 𝔤 are the Weyl-group invariants on a Cartan subalgebra 𝔱. The dual group has Cartan subalgebra 𝔱\* with the same Weyl group acting dually (our own). A finite reflection group has the same invariant degrees on a representation and on its dual, so the degrees dᵢ and the bases agree (our own). The work moves into the Donagi–Pantev theorem that the generic fibres over a common point are dual abelian varieties (our own summary).

**nLab:** [Kapustin-Witten TQFT](https://ncatlab.org/nlab/show/Kapustin-Witten+TQFT). It says: “S-duality manifests as mirror symmetry between ℳ<sub>H</sub>(G) and ℳ<sub>H</sub>(ᴸG), where ᴸG is the Langlands dual group of G.”

**Sources:**

- [R. Donagi, T. Pantev, Langlands duality for Hitchin systems, Inventiones mathematicae 189 (2012) 653–735](https://doi.org/10.1007/s00222-012-0373-8)
- [A. Kapustin, E. Witten, Electric-magnetic duality and the geometric Langlands program, Communications in Number Theory and Physics 1 (2007) 1–236](https://doi.org/10.4310/CNTP.2007.v1.n1.a1)

### Vector bundles on the filtered de Rham stack encode Griffiths transversality

**Remember:** Descending vector bundles along X × 𝔸¹/𝔾<sub>m</sub> → X<sup>dR,+</sup> packages flat connections with Griffiths-transverse filtrations.

*True by definition.* Rank \#13197. MSC 14D07 (Variation of Hodge structures (algebro-geometric aspects)), 14F40, 14C30. arXiv math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let X be a smooth variety over a field k of characteristic 0. A variation of Hodge structure on X has a de Rham part: a triple (E, ∇, F). Here E is a vector bundle and ∇ : E → Ω¹ ⊗ E is a flat connection. F is a finite filtration of E by subbundles … ⊃ Fⁱ ⊃ Fⁱ⁺¹ ⊃ … with Griffiths transversality: ∇(Fⁱ) ⊂ Ω¹ ⊗ Fⁱ⁻¹. The filtered de Rham stack X<sup>dR,+</sup> is a stack (a functor from rings to groupoids) over 𝔸¹/𝔾ₘ, the line with coordinate t modulo scaling. Where t ≠ 0, its points in a ring R are X(R<sub>red</sub>), the points of X in R modulo nilpotent elements.

**Problem.** Pullback along the cover X × 𝔸¹/𝔾ₘ → X<sup>dR,+</sup> identifies the vector bundles on X<sup>dR,+</sup> with the triples (E, ∇, F) above (Remark 2.3.7 of the notes, which states the result without proof). For a smooth p-adic formal scheme the notes state the same, again without proof, with one more condition: the connection has nilpotent p-curvature modulo p (Remark 2.5.8).

**How the definition helps.** Coefficients are now sheaves on a stack, so pullback, tensor product and cohomology of coefficients need no new definition. Smallest example: for X a point, the stack is 𝔸¹/𝔾ₘ, and a vector bundle on it is a vector space with a finite filtration. On X × 𝔸¹/𝔾ₘ a bundle is a filtered bundle (E, F), through its Rees module ⊕ Fⁱ·t⁻ⁱ. Descent to X<sup>dR,+</sup> adds the connection. Étale locally the stack is the quotient of X × 𝔸¹/𝔾ₘ by a formal group that acts through t times the derivatives. So the operator on the Rees module is t∇. It preserves this module exactly when ∇(Fⁱ) ⊂ Ω¹ ⊗ Fⁱ⁻¹. Thus the geometry forces Griffiths transversality (our own explanation). The work is the descent statement.

**Paper or page:** [B. Bhatt, Prismatic F-gauges (lecture notes, Fall 2022)](https://www.math.ias.edu/~bhatt/teaching/mat549f22/lectures.pdf), [B. Bhatt, Prismatic F-gauges (lecture notes, Fall 2022)](https://www.math.ias.edu/~bhatt/teaching/mat549f22/lectures.pdf). It says: “Via pullback along the map X × 𝔸¹/𝔾ₘ → X<sup>dR,+</sup> appearing above, the category Vect(X<sup>dR,+</sup>) of vector bundles on X<sup>dR,+</sup> can be identified with the category of triples (E, ∇, F<sup>∗</sup>), where E is a vector bundle on X, ∇ : E → Ω¹<sub>X/k</sub> ⊗<sub>𝒪<sub>X</sub></sub> E is a flat connection, and F<sup>∗</sup> is a finite filtration of E by subbundles satisfying Griffiths transversality, i.e., ∇(Fⁱ) ⊂ Ω¹<sub>X/k</sub> ⊗<sub>𝒪<sub>X</sub></sub> Fⁱ⁻¹.”

**Sources:**

- [B. Bhatt, Prismatic F-gauges, lecture notes for a course at Princeton University, Fall 2022](https://www.math.ias.edu/~bhatt/teaching/mat549f22/lectures.pdf)
- [C. Simpson, The Hodge filtration on nonabelian cohomology, arXiv:alg-geom/9604005](https://arxiv.org/abs/alg-geom/9604005)

### Hecke eigensheaves make dual-group local systems eigenvalues on Bun<sub>G</sub>

**Remember:** Requiring Hecke modifications to tensor a sheaf by a local system E states the geometric Langlands correspondence.

*Makes the theorem clean to state or prove.* Rank \#6918. MSC 14D24 (Geometric Langlands program (algebro-geometric aspects)), 11R39. arXiv math.AG, math.RT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Let E be a local system of rank n on a curve X. A Hecke eigensheaf with eigenvalue E is a nonzero sheaf F on Bun<sub>n</sub> with an isomorphism H(F) ≅ E ⊠ F, where H is the standard Hecke functor taken at all points of X at once. At one point x it reads H<sub>x</sub>(F) ≅ E<sub>x</sub> ⊗ F, which is Tv = λv with the fibre E<sub>x</sub> in the place of the number λ.

**Problem.** Let X be a smooth, projective, geometrically connected curve over a finite field. Let E be an ℓ-adic local system of rank n on X that stays irreducible over the algebraic closure of the field. Then there is a perverse sheaf on Bun<sub>n</sub>, irreducible on each connected component, that is a Hecke eigensheaf with eigenvalue E.

**How the definition helps.** The theorem says that every eigenvalue of this kind has an eigenvector, so it cannot be stated without the definition. A number cannot record how the eigenvalue changes with x, and the local system E does (our own). Deligne proved the case n = 1 and Drinfeld the case n = 2. Frenkel, Gaitsgory and Vilonen reduced the general case to a vanishing statement and proved that over finite fields with results of Lafforgue, and Gaitsgory later proved the vanishing statement in general (our own summary).

**Wikipedia:** [Geometric Langlands correspondence](https://en.wikipedia.org/wiki/Geometric_Langlands_correspondence). It says: “The geometric Langlands conjecture was proved for GL(1) by Pierre Deligne and for GL(2) by Drinfeld in 1983.”

**Paper or page:** [On the geometric Langlands conjecture](https://arxiv.org/abs/math/0012255). It says: “we prove this vanishing conjecture, and hence the geometric Langlands conjecture, in the case when the ground field is finite”

**Sources:**

- [E. Frenkel, D. Gaitsgory, K. Vilonen, On the geometric Langlands conjecture, J. Amer. Math. Soc. 15 (2002)](https://doi.org/10.1090/S0894-0347-01-00388-5)
- [V. G. Drinfeld, Two-dimensional ℓ-adic representations of the fundamental group of a curve over a finite field and automorphic forms on GL(2), Amer. J. Math. 105 (1983)](https://doi.org/10.2307/2374382)
- [D. Gaitsgory, On a vanishing conjecture appearing in the geometric Langlands correspondence (2002)](https://arxiv.org/abs/math/0204081)

### Exact invariant pushforward defines good moduli spaces for Artin stacks

**Remember:** Asking π\_\* on quasi-coherent sheaves to be exact with π\_\*𝒪\_𝒳 = 𝒪<sub>X</sub> generalizes GIT quotients to Artin stacks.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13378. MSC 14D23 (Stacks and moduli problems), 14D22, 14L24. arXiv math.AG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A good moduli space is a map π : 𝒳 → X from an algebraic stack to an algebraic space that behaves like taking invariants. Precisely, π is quasi-compact, π∗ is exact on quasi-coherent sheaves, and 𝒪<sub>X</sub> → π∗𝒪\_𝒳 is an isomorphism.

**Problem.** Let π : 𝒳 → X be a good moduli space with X quasi-separated. Then π is surjective and universally closed, and it gives a bijection between the closed points of 𝒳 and of X. If 𝒳 is Noetherian, π is also universal for maps to algebraic spaces.

**How the definition helps.** Exactness makes images of closed substacks closed and keeps disjoint closed substacks apart, which gives universal closedness and the bijection on closed points (our own). Alper’s good moduli space theorem derives these properties and the universal property from these conditions (our own).

**Paper or page:** [J. Alper, Stacks and Moduli, Theorem 2.9 (good moduli spaces)](https://sites.math.washington.edu//~jarod/moduli.pdf). It says: “If π : 𝒳 → X is a good moduli space with X quasi-separated, then (1) π is surjective and universally closed; … In particular, π induces a bijection between closed points in 𝒳 and closed points in X”

**Sources:**

- [J. Alper, Stacks and Moduli (lecture notes), main theorem on properties of good moduli spaces](https://sites.math.washington.edu//~jarod/moduli.pdf)
- [J. Alper, Good moduli spaces for Artin stacks, Annales de l'Institut Fourier 63 (2013) 2349–2402](https://doi.org/10.5802/aif.2833)

### Mori's cone theorem makes the K<sub>X</sub>-negative cone of curves polyhedral and rational

**Remember:** Cutting NĒ(X) along K<sub>X</sub> &lt; 0 isolates discrete extremal rays spanned by rational curves that contract projectively.

*Makes the theorem clean to state or prove.* Rank \#8196. MSC 14E30 (Minimal model program (Mori theory, extremal rays)), 14C20. arXiv math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** For a projective variety X, the Kleiman–Mori cone of curves NĒ(X) is the closure of the convex cone spanned by classes of effective 1-cycles in N<sub>1</sub>(X)\_ℝ; a K<sub>X</sub>-negative extremal ray is a half-line R ⊂ NĒ(X) with K<sub>X</sub> · R &lt; 0 that cannot be split into two distinct classes in NĒ(X).

**Problem.** Mori's cone theorem states that on a smooth (or klt) projective variety X, NĒ(X) = NĒ(X)<sub>K<sub>X</sub> ≥ 0</sub> + ∑ ℝ<sub>≥ 0</sub>\[C<sub>i</sub>\], where the K<sub>X</sub>-negative extremal rays are locally discrete, spanned by rational curves with 0 &lt; −K<sub>X</sub> · C<sub>i</sub> ≤ dim X + 1, and each contracts to a projective variety.

**How the definition helps.** Encoding birational contractions as supporting hyperplanes of the convex cone NĒ(X) turns the quest for minimal models into locating discrete K<sub>X</sub>-negative corners of a cone (our own). The monumental hard work is Mori's bend-and-break in positive characteristic (to produce rational curves) and Kawamata's basepoint-free theorem (to contract each ray) (our own).

**Wikipedia:** [Cone of curves](https://en.wikipedia.org/wiki/Cone_of_curves). It says: “Briefly, the goal of that theory is as follows: given a (mildly singular) projective variety X, find a (mildly singular) variety X′ which is birational to X, and whose canonical divisor K<sub>X′</sub> is nef. The above process of contractions could not proceed without the fundamental result on the structure of the cone of curves known as the Cone Theorem.”

**Sources:**

- Kollár &amp; Mori, Birational Geometry of Algebraic Varieties (1998)

### Closing the cone of curves turns ampleness and contractions into convex geometry

**Remember:** The closed Kleiman–Mori cone of curves turns ampleness and K<sub>X</sub>-negative contractions into convex geometry.

*Makes the theorem clean to state or prove.* Rank \#12316. MSC 14E30 (Minimal model program (Mori theory, extremal rays)), 14C20. arXiv math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The cone of curves NE(X) is the convex cone in N₁(X)\_ℝ generated by numerical classes of effective 1-cycles on a projective variety X, and NE(X)̄ is its closure in the real topology.

**Problem.** Kleiman's criterion characterizes ampleness as strict positivity on NE(X)̄ \\ {0}, and Mori's Cone Theorem states that the K<sub>X</sub> &lt; 0 half of NE(X)̄ is locally polyhedral, spanned by contractible rational extremal rays.

**How the definition helps.** Taking the real closure turns testing ampleness or choosing a birational step into dual linear functionals on a convex cone (our own). Mori's bend-and-break supplies the rational curves spanning every K<sub>X</sub>-negative extremal face (our own).

**Wikipedia:** [Cone of curves](https://en.wikipedia.org/wiki/Cone_of_curves). It says: “the Kleiman condition, which says that a (Cartier) divisor D on a complete variety X is ample if and only if D · x &gt; 0 for any nonzero element x in NE(X)̄, the closure of the cone of curves in the usual real topology.”

**Sources:**

- J. Kollár and S. Mori, Birational Geometry of Algebraic Varieties, Cambridge University Press (1998)

### Flips and flops perform codim-2 birational surgery via relative canonical Proj

**Remember:** Taking Proj<sub>Z</sub> of the relative canonical ring replaces a small K<sub>X</sub>-negative locus by a K<sub>X⁺</sub>-ample locus, driving MMP.

*True by definition.* Rank \#12173. MSC 14E30 (Minimal model program (Mori theory, extremal rays)), 14E05. arXiv math.AG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Given a small extremal contraction f: X → Z (exceptional locus of codimension ≥ 2) with −K<sub>X</sub> f-ample, its flip is the small birational morphism f⁺: X⁺ → Z with K<sub>X⁺</sub> f⁺-ample, constructed canonically as X⁺ = Proj<sub>Z</sub> ⊕<sub>m ≥ 0</sub> f\_\* 𝒪<sub>X</sub>(mK<sub>X</sub>); a flop is the analogous surgery when K<sub>X</sub> ≡<sub>Z</sub> 0.

**Problem.** In dimension ≥ 3, small contractions destroy ℚ-factoriality so K<sub>Z</sub> is not ℚ-Cartier; performing a flip (whose existence in all dimensions is proved by BCHM) restores mild singularities and increases discrepancies so the MMP can continue, while any two minimal models are linked by flops.

**How the definition helps.** Defining the flipped variety X⁺ directly as relative Proj of the canonical algebra automatically makes K<sub>X⁺</sub> ample over Z and guarantees uniqueness (our own). The extreme difficulty lies in proving finite generation of the relative canonical ring (existence of flips) and proving that any sequence of flips terminates (our own).

**Wikipedia:** [Flip (algebraic geometry)](https://en.wikipedia.org/wiki/Flip_%28algebraic_geometry%29). It says: “In algebraic geometry, flips and flops are codimension-2 surgery operations arising in the minimal model program, given by blowing up along a relative canonical ring. In dimension 3 flips are used to construct minimal models, and any two birationally equivalent minimal models are connected by a sequence of flops.”

**Sources:**

- Kollár &amp; Mori, Birational Geometry of Algebraic Varieties (1998)

### Motivic integration turns arc-space change of variables into Hodge-number equality

**Remember:** Measuring arc cylinders by \[π<sub>n</sub>(A)\] 𝕃<sup>−nd</sup> in completed K₀(Var) proves birational Calabi–Yau varieties share Hodge numbers.

*True by definition.* Rank \#12954. MSC 14E18 (Arcs and motivic integration), 14C15. arXiv math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Motivic integration assigns to cylinder subsets A of the arc space ℒ(X) of a smooth d-dimensional variety X a measure μ(A) = lim<sub>n→∞</sub> \[π<sub>n</sub>(A)\] 𝕃<sup>−nd</sup> in the completion of K₀(Var<sub>k</sub>)\[𝕃<sup>−1</sup>\], where 𝕃 = \[𝔸¹\] and π<sub>n</sub> truncates arcs to n-jets.

**Problem.** Kontsevich's change-of-variables formula ∫<sub>ℒ(Y)</sub> 𝕃<sup>−ord K<sub>Y/X</sub></sup> dμ<sub>Y</sub> = ∫<sub>ℒ(X)</sub> dμ<sub>X</sub> immediately implies that any two birationally equivalent smooth projective Calabi–Yau varieties have the exact same Hodge numbers.

**How the definition helps.** When K<sub>X</sub> and K<sub>Y</sub> are trivial, the relative canonical divisor K<sub>Y/X</sub> agrees on a common resolution, so both sides integrate 1 over the arc space and yield equal classes in the completed Grothendieck ring—whose Hodge realization forces equal Hodge polynomials in one stroke (our own). The hard work is proving the arc-space change-of-variables formula via Denef–Loeser's analysis of jet-scheme fibers (our own).

**Wikipedia:** [Motivic integration](https://en.wikipedia.org/wiki/Motivic_integration). It says: “Motivic integration is a notion in algebraic geometry that was introduced by Maxim Kontsevich in 1995 and was developed by Jan Denef and François Loeser. Roughly speaking, motivic integration assigns to subsets of the arc space of an algebraic variety, a volume living in the Grothendieck ring of algebraic varieties.”

**Sources:**

- Denef &amp; Loeser, Germs of arcs on singular algebraic varieties and motivic integration (1999)

### Crepant resolutions preserve K<sub>X</sub> and equate Hodge numbers of Calabi–Yau models

**Remember:** Requiring K<sub>Y</sub> = f\*K<sub>X</sub> (zero discrepancy) preserves Calabi–Yau structure and gives birational models equal Hodge numbers.

*True by definition.* Rank \#10945. MSC 14E16 (McKay correspondence), 14E15, 14J32. arXiv math.AG. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A birational resolution f: Y → X of a normal Gorenstein (or ℚ-Gorenstein) variety X is crepant if the discrepancy divisor K<sub>Y</sub> − f\*K<sub>X</sub> is zero, i.e., f\*K<sub>X</sub> = K<sub>Y</sub>.

**Problem.** Crepant resolutions of Du Val surface singularities exist uniquely, crepant resolutions of 3-fold canonical Gorenstein singularities exist and are connected by flops, and any two smooth crepant resolutions of X share the same Hodge numbers (Batyrev) and are expected to be derived equivalent.

**How the definition helps.** Zero discrepancy forces the Jacobian determinant of f to have vanishing order zero along every exceptional divisor, so volume forms and motivic integrals pull back without weight shifts (our own). The hard work is proving existence in dimension 3 via G-Hilbert schemes and showing crepant resolutions need not exist in dimension ≥ 4 (our own).

**Wikipedia:** [Crepant resolution](https://en.wikipedia.org/wiki/Crepant_resolution). It says: “In algebraic geometry, a crepant resolution of a singularity is a resolution that does not affect the canonical class of the manifold. In 2 dimensions, crepant resolutions of complex Gorenstein quotient singularities (du Val singularities) always exist and are unique, in 3 dimensions they exist but need not be unique as they can be related by flops, and in dimensions greater than 3 they need not exist.”

**Sources:**

- Reid, Minimal models of canonical 3-folds (1983)

### Arc spaces of irreducible varieties are irreducible in characteristic zero

**Remember:** Defining arcs as formal power-series solutions k\[\[t\]\] → X makes Kolchin's theorem yield irreducible arc spaces in char 0.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13052. MSC 14E18 (Arcs and motivic integration), 14B05, 12H05. arXiv math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let X be a variety in affine n-space over a field k, cut out by f₁ = … = fᵣ = 0. An m-jet of X is an n-tuple of polynomials in t of degree at most m that satisfies every equation modulo tᵐ⁺¹. The coefficients of the m-jets form the mth jet scheme Xₘ, so X₀ = X and X₁ is the union of the tangent spaces of X. An arc of X is an n-tuple of power series in t that satisfies every equation. The arc space is the inverse limit of the jet schemes under the maps that forget the top coefficient, and its points are the arcs.

**Problem.** Kolchin's theorem. Let X be a variety, not assumed irreducible, over a field of characteristic 0. Then the arc space of X is irreducible exactly when X is irreducible. Jet schemes can be reducible: for the curve y² = x³, X₁ has two components of dimension 2. In characteristic p the theorem fails for the irreducible surface xᵖ = yᵖz.

**How the definition helps.** The theorem needs a space whose points are the arcs. For y² = x³, a 1-jet is a point (x, y) of the curve and a vector (a, b) with 2yb = 3x²a. At the origin every (a, b) is allowed, and this plane is a second component (our own check). Arcs do not see it: an arc through the origin is (u², u³) for a power series u, so its tangent vector is 0 (our own). On xᵖ = yᵖz an arc with y ≠ 0 has z = (x/y)ᵖ, a series in tᵖ, so the arcs in the line x = y = 0 are not all limits of such arcs (our own check). The work is to show, in characteristic 0, that every arc in the singular set is a limit of arcs outside it.

**Paper or page:** [Irreducibility for log arc schemes](https://arxiv.org/abs/1401.5393). It says: “We characterise when the log arc scheme of a fine log scheme (X, M), with X a variety over a field of characteristic zero, is irreducible. This generalises the theorem of Kolchin that the (ordinary) arc scheme of X is irreducible exactly when X is irreducible.”

**Sources:**

- [S. Ishii and J. Kollár, The Nash problem on arc families of singularities, Duke Mathematical Journal 120 (2003), 601–620](https://doi.org/10.1215/S0012-7094-03-12034-7)

### Generalized pairs make adjunction hold for log canonical centers of any codimension

**Remember:** Adding a b-nef moduli divisor M to K<sub>X</sub> + B closes log pairs under canonical bundle formulas and arbitrary-codim adjunction.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13401. MSC 14E30 (Minimal model program (Mori theory, extremal rays)), 14B05. arXiv math.AG. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A generalized pair on a normal variety Z is a boundary divisor B plus a nef part M, with K<sub>Z</sub>+B+M ℝ-Cartier. Here M is the pushforward of a nef ℝ-Cartier divisor on a higher birational model. The pair is generalized log canonical if, after pullback with the nef data to every higher model, all boundary coefficients are at most one.

**Problem.** Let W be a log canonical center of a pair (X, Δ), of any codimension, with normalization Z. Then (X, Δ) is log canonical near W exactly when the induced generalized pair on Z is generalized log canonical (Fujino–Hashizume).

**How the definition helps.** Adjunction along the normalization ν : Z → W gives a generalized pair on Z with ν\*(K<sub>X</sub>+Δ) ∼ℝ K<sub>Z</sub>+B+M (our own). Adjunction to a center of high codimension produces the nef moduli part M, which a plain boundary cannot record (our own). Fujino–Hashizume prove that generalized log canonicity of this pair matches log canonicity of (X, Δ) near W.

**Paper or page:** [Adjunction and inversion of adjunction](https://arxiv.org/abs/2105.14531v2), [Adjunction and inversion of adjunction](https://arxiv.org/abs/2105.14531v2). It says: “We establish adjunction and inversion of adjunction for log canonical centers of arbitrary codimension in full generality.”

**Sources:**

- [Osamu Fujino, Kenta Hashizume, Adjunction and inversion of adjunction, arXiv:2105.14531v2 (2022)](https://arxiv.org/abs/2105.14531v2)

### Perverse sheaves restore Poincaré duality and Hard Lefschetz on singular varieties

**Remember:** Symmetric support and cosupport bounds in D<sup>b</sup><sub>c</sub>(X) carve out a Verdier-self-dual abelian heart containing IC<sub>X</sub>.

*True by definition.* Rank \#2589. MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)), 32S60, 14F08. arXiv math.AG, math.AT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A perverse sheaf on a stratified complex algebraic variety X is a bounded constructible complex K ∈ D<sup>b</sup><sub>c</sub>(X) satisfying the middle-perversity support condition dim supp ℋ<sup>i</sup>(K) ≤ −i and its Verdier dual condition dim supp ℋ<sup>i</sup>(𝔻K) ≤ −i.

**Problem.** Perverse sheaves form an Artinian and Noetherian abelian category closed under Verdier duality whose simple objects are the intersection cohomology complexes IC<sub>Z</sub>(L); the BBDG decomposition theorem splits Rf\_\* IC<sub>X</sub> into shifted simple perverse sheaves for every proper map, restoring Poincaré duality and Hard Lefschetz on singular spaces.

**How the definition helps.** Choosing the symmetric middle-perversity dimension bounds makes the t-structure heart self-dual under Verdier duality by construction, forcing every intersection cohomology complex IC<sub>X</sub> to satisfy Poincaré duality automatically (our own). The monumental hard work is proving the BBDG decomposition theorem by reduction to characteristic p and Deligne's Weil II purity theorem (our own).

**Wikipedia:** [Perverse sheaf](https://en.wikipedia.org/wiki/Perverse_sheaf). It says: “The concept was introduced in the work of Joseph Bernstein, Alexander Beilinson, and Pierre Deligne and Ofer Gabber (1982) as a consequence of the Riemann-Hilbert correspondence, which establishes a connection between the derived category of regular holonomic D-modules and the derived category of constructible sheaves. A key observation was that the intersection homology of Mark Goresky and Robert MacPherson could be described using sheaf complexes that are actually perverse sheaves.”

**Sources:**

- Beilinson, Bernstein, Deligne, Faisceaux pervers (1982)

### Kawamata–Viehweg vanishing extends Kodaira vanishing to big and nef ℚ-divisors

**Remember:** Relaxing ampleness to big-and-nef ℚ-divisors keeps H<sup>i</sup>(X, K<sub>X</sub> ⊗ L) = 0 and survives blow-ups to power the MMP.

*Makes the theorem clean to state or prove.* Rank \#7709. MSC 14F17 (Vanishing theorems in algebraic geometry), 14E30, 32F32. arXiv math.AG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A divisor (or line bundle) L on a smooth projective variety X of dimension d is nef if L · C ≥ 0 for every curve C, and big if h⁰(X, L<sup>⊗ m</sup>) grows like c m<sup>d</sup> (equivalently, for nef L, the top self-intersection L<sup>d</sup> &gt; 0).

**Problem.** The Kawamata–Viehweg vanishing theorem proves H<sup>i</sup>(X, K<sub>X</sub> ⊗ L) = 0 for all i &gt; 0 whenever L is a big and nef line bundle (or round-up of a big and nef ℚ-divisor with snc fractional part) in characteristic zero, powering the basepoint-free and rationality theorems of the MMP.

**How the definition helps.** Because pullbacks along birational morphisms destroy ampleness but preserve bigness and nefness, relaxing ampleness to big-and-nef creates a vanishing theorem that survives blowing up and resolution of singularities (our own). The hard work is passing to cyclic branched covers along snc divisors to reduce back to Kodaira vanishing (our own).

**Wikipedia:** [Kawamata–Viehweg vanishing theorem](https://en.wikipedia.org/wiki/Kawamata%E2%80%93Viehweg_vanishing_theorem). It says: “In algebraic geometry, the Kawamata–Viehweg vanishing theorem is an extension of the Kodaira vanishing theorem, on the vanishing of coherent cohomology groups, to logarithmic pairs, proved independently by Viehweg and Kawamata in 1982. The theorem states that if L is a big nef line bundle (for example, an ample line bundle) on a complex projective manifold with canonical line bundle K, then the coherent cohomology groups H<sup>i</sup>(L ⊗ K) vanish for all positive i.”

**Sources:**

- Lazarsfeld, Positivity in Algebraic Geometry I (2004)

### Hodge–Tate decomposition splits p-adic étale cohomology into twisted Hodge groups

**Remember:** Tensoring Hⁿ\_ét(X, ℚ<sub>p</sub>) with ℂ<sub>p</sub> splits it into ⊕ H<sup>n−i</sup>(Ω<sup>i</sup>) ⊗ ℂ<sub>p</sub>(−i), so Galois action determines Hodge numbers.

*Makes the theorem clean to state or prove.* Rank \#10754. MSC 14F30 (p-adic cohomology, crystalline cohomology), 11F80, 14G20. arXiv math.NT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let K be a finite extension of ℚₚ, G its absolute Galois group, and ℂₚ the completion of an algebraic closure of K, on which G acts. The cyclotomic character χ sends g in G to the p-adic unit χ(g) such that g raises every root of unity of p-power order to the power χ(g). The Tate twist ℂₚ(i) is ℂₚ with the action g·z = χ(g)ⁱg(z). A finite-dimensional ℂₚ-vector space with a semilinear action of G is Hodge–Tate if it is a direct sum of twists ℂₚ(i). A representation V of G over ℚₚ is Hodge–Tate if V ⊗ ℂₚ is.

**Problem.** Faltings, as Tate conjectured: let X be a smooth proper variety over K. For every n there is an isomorphism, compatible with G, from the étale cohomology Hⁿ of X over the algebraic closure with coefficients ℚₚ, tensored with ℂₚ, to the direct sum over i of H<sup>n−i</sup>(X, Ωⁱ) ⊗ ℂₚ(−i), with the tensor product over K. So the étale cohomology is Hodge–Tate, and the number of summands ℂₚ(−i) is the Hodge number dim H<sup>n−i</sup>(X, Ωⁱ).

**How the definition helps.** The twists make the theorem statable, and a theorem of Tate makes the decomposition unique: the elements of ℂₚ(i) fixed by G are K for i = 0 and 0 for i ≠ 0. So the fixed vectors of Hⁿ ⊗ ℂₚ(i) are H<sup>n−i</sup>(X, Ωⁱ) (our own deduction), and the Galois representation alone gives the Hodge numbers. Smallest case: X = ℙ¹, n = 2. The étale H² is ℚₚ(−1), and the Hodge side is H¹(ℙ¹, Ω¹) ⊗ ℂₚ(−1). For an elliptic curve E, H¹ ⊗ ℂₚ is the sum of H¹(E, 𝒪) ⊗ ℂₚ and H⁰(E, Ω¹) ⊗ ℂₚ(−1). This bridges étale and Hodge cohomology; over the prism Ainf it matches reduction modulo the ideal of the prism, the Hodge–Tate comparison (our own remark). The work is the comparison map, which Faltings built with almost étale extensions.

**Wikipedia:** [P-adic Hodge theory](https://en.wikipedia.org/wiki/P-adic_Hodge_theory), [Hodge–Tate module](https://en.wikipedia.org/wiki/Hodge%E2%80%93Tate_module). It says: “In the mid sixties, Tate conjectured that a similar isomorphism should hold for proper smooth schemes X over K between algebraic de Rham cohomology and p-adic étale cohomology (the Hodge–Tate conjecture, also called C<sub>HT</sub>).”

**Sources:**

- [G. Faltings, p-adic Hodge theory, Journal of the American Mathematical Society 1 (1988), 255–299](https://doi.org/10.2307/1990970)

### The pro-étale site makes ℓ-adic coefficients genuine sheaves, not inverse systems

**Remember:** Using weakly étale profinite covers gives constant ℤ\_ℓ-sheaves whose cohomology equals continuous ℓ-adic cohomology.

*Makes the theorem clean to state or prove.* Rank \#5520. MSC 14F20 (Étale and other Grothendieck topologies and (co)homologies), 14B25. arXiv math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The pro-étale site of X has weakly étale X-schemes, those flat with flat diagonal, and fpqc covering families. On it, ℤℓ = lim ℤ/ℓⁿ is a genuine sheaf, and ℚℓ = ℤℓ\[1/ℓ\].

**Problem.** For a quasi-compact quasi-separated scheme X, ℓ-adic cohomology with rational coefficients is the sheaf cohomology of ℚℓ on its pro-étale site. This computes it directly from one coefficient sheaf.

**How the definition helps.** The pro-étale site admits enough weakly contractible affines for the inverse system of coefficient sheaves to compute the derived limit (our own). The pro-étale comparison theorem identifies the resulting sheaf cohomology with ℓ-adic cohomology (our own).

**nLab:** [pro-étale site](https://ncatlab.org/nlab/show/pro-%C3%A9tale+site), [ℓ-adic cohomology](https://ncatlab.org/nlab/show/%E2%84%93-adic+cohomology). It says: “This is rectified by passing to pro-étale cohomology.”

**Sources:**

- [Bhargav Bhatt, Peter Scholze, The pro-étale topology for schemes, Astérisque 369 (2015) 99–201, arXiv:1309.1198](https://arxiv.org/abs/1309.1198)

### Motivic complexes built from 𝔾<sub>m</sub> match H<sup>n,n</sup>(F) with Milnor K-theory

**Remember:** Defining ℤ(q) from finite correspondences into 𝔾<sub>m</sub><sup>∧q</sup> identifies H<sup>n,n</sup>(Spec F) directly with K<sub>n</sub><sup>M</sup>(F).

*True by definition.* Rank \#4546. MSC 14F42 (Motivic cohomology; motivic homotopy theory), 19D45. arXiv math.KT, math.AG. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Over a field k, let ℤ<sub>tr</sub>(𝔾<sub>m</sub><sup>∧q</sup>) be the quotient of the sheaf of finite correspondences into (𝔾<sub>m</sub>)<sup>q</sup> by the images of the q inclusions that put 1 in one coordinate. The motivic complex is ℤ(q) = C(ℤ<sub>tr</sub>(𝔾<sub>m</sub><sup>∧q</sup>))\[−q\], where C is the Suslin complex; it lives in cohomological degrees at most q. Motivic cohomology is H<sup>p,q</sup>(X) = H<sup>p</sup>(X, ℤ(q)), the Zariski (or Nisnevich) hypercohomology of a smooth X. In this entry p is the cohomological degree and q is the weight.

**Problem.** Take F as the base field. Then for every field F, H<sup>n,n</sup>(Spec F) ≅ K<sub>n</sub><sup>M</sup> (F), the nth Milnor K-group. This group is generated by symbols {a₁, …, aₙ} with each aᵢ in F<sup>×</sup>, subject to multilinearity and the Steinberg relation {a, 1 − a} = 0. For n = 1 it says that H<sup>1,1</sup>(F) = F<sup>×</sup>. Also H<sup>p,q</sup>(Spec F) = 0 for p &gt; q. No perfect field is needed.

**How the definition helps.** On a field, Zariski or Nisnevich hypercohomology is the cohomology of the complex of sections, and ℤ(q) has nothing above degree q. This gives the vanishing for p &gt; q at once (our own). The top group H<sup>n,n</sup>(F) is a cokernel: zero-cycles on (𝔾<sub>m</sub>)<sup>n</sup> modulo those with a coordinate equal to 1 and modulo the boundaries of curves finite over 𝔸¹ (our own). A point (a₁, …, aₙ) with coordinates in F is such a zero-cycle, and the symbol {a₁, …, aₙ} goes to it (our own). The work is the Steinberg relation and the inverse map. That map sends a closed point with residue field E to the norm from E to F of its symbol, and it needs norms on Milnor K-theory to be well defined (our own). Nesterenko and Suslin, and independently Totaro, proved the matching statement K<sub>n</sub><sup>M</sup> (F) ≅ CH<sup>n</sup>(F, n) for Bloch's higher Chow groups, and the proof here follows the same plan.

**Wikipedia:** [Motivic cohomology](https://en.wikipedia.org/wiki/Motivic_cohomology). It says: “Since Milnor K-theory of a field is defined explicitly by generators and relations, this is a useful description of one piece of the motivic cohomology of k.”

**Sources:**

- [Yu. P. Nesterenko and A. A. Suslin, Homology of the full linear group over a local ring, and Milnor's K-theory, Mathematics of the USSR-Izvestiya 34 (1990) 121–145](https://doi.org/10.1070/IM1990v034n01ABEH000610)
- [B. Totaro, Milnor K-theory is the simplest part of algebraic K-theory, K-Theory 6 (1992) 177–189](https://doi.org/10.1007/BF01771011)
- [C. Mazza, V. Voevodsky and C. Weibel, Lecture notes on motivic cohomology, Clay Mathematics Monographs 2, American Mathematical Society, 2006](https://www.claymath.org/library/monographs/cmim02.pdf)

### Bernstein–Sato polynomials continue f<sup>s</sup> meromorphically and detect monodromy

**Remember:** Minimal b<sub>f</sub>(s) solving P(s)f<sup>s+1</sup> = b<sub>f</sub>(s)f<sup>s</sup> continues f<sup>s</sup> meromorphically and encodes Milnor monodromy eigenvalues.

*True by definition.* Rank \#9564. MSC 14F10 (Differentials and other special sheaves; D-modules; Bernstein-Sato ideals and polynomials), 32S40. arXiv math.AG, math.CV. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a nonzero polynomial or holomorphic germ f, its Bernstein–Sato polynomial (b-function) b<sub>f</sub>(s) is the monic polynomial of least degree for which there exists a differential operator P(s) ∈ D\[s\] satisfying the functional equation P(s) f<sup>s+1</sup> = b<sub>f</sub>(s) f<sup>s</sup>.

**Problem.** Every polynomial has a nonzero Bernstein–Sato polynomial (Bernstein, Kashiwara) with strictly negative rational roots; it gives meromorphic continuation of ∫ \|f\|<sup>2s</sup> φ, and exp(2πiα) for roots α of b<sub>f</sub>(s) yields all eigenvalues of Milnor monodromy (Malgrange, Kashiwara).

**How the definition helps.** Iterating the identity f<sup>s</sup> = b<sub>f</sub>(s)<sup>−1</sup> P(s) f<sup>s+1</sup> shifts Re(s) upward by integer steps, immediately producing meromorphic continuation of f<sup>s</sup> with poles restricted to translates of the roots of b<sub>f</sub>(s) (our own). The hard work is proving existence via holonomicity of D\[s\]f<sup>s</sup> and Kashiwara's rationality theorem via log resolutions (our own).

**Wikipedia:** [Bernstein–Sato polynomial](https://en.wikipedia.org/wiki/Bernstein%E2%80%93Sato_polynomial). It says: “In mathematics, the Bernstein–Sato polynomial is a polynomial related to differential operators, introduced independently by Joseph Bernstein (1971) and Mikio Sato and Takuro Shintani (1972, 1974), Sato (1990). It is also known as the b-function, the b-polynomial, and the Bernstein polynomial, though it is not related to the Bernstein polynomials used in approximation theory. It has applications to singularity theory, monodromy theory, and quantum field theory.”

**Sources:**

- Kashiwara, D-modules and Microlocal Calculus (2003)

### Algebraic cobordism is the universal oriented cohomology theory in char zero

**Remember:** Imposing the exact axioms of an oriented cohomology theory on projective cycles makes Ω\*(X) map uniquely to every theory.

*True by definition.* Rank \#9589. MSC 14F43 (Other algebro-geometric (co)homologies (e.g., intersection, equivariant, Lawson, Deligne (co)homologies)), 14C15, 55N22. arXiv math.AG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let k be a field of characteristic zero and X a smooth quasi-projective k-scheme. Levine and Morel generate Ω\*(X) by cobordism cycles (f: Y → X; L₁, …, L<sub>r</sub>), with Y smooth, f projective and L<sub>i</sub> line bundles on Y. They impose three relations: a dimension relation, which kills cycles whose line bundles come from a variety of too small dimension; a section relation, which says that c₁ of a line bundle with a transverse section is the class of its zero locus; and a formal group law relation, which makes c₁ of a tensor product follow the universal law over the Lazard ring L.

**Problem.** Over a field k of characteristic zero, Ω\* is the universal oriented cohomology theory on smooth quasi-projective k-schemes. That is, for each oriented theory A there is exactly one map of oriented theories Ω\* → A. For Chow groups this map induces an isomorphism Ω\*(X) ⊗ ℤ ≅ CH\*(X), the tensor product over L, where L acts on ℤ through the additive law x + y.

**How the definition helps.** Universality is almost built in. Each generator and each relation of Ω\* is something that every oriented theory already has, so the map must send the cycle (f: Y → X; L₁, …, L<sub>r</sub>) to f<sub>\*</sub>(c₁(L₁)⋯c₁(L<sub>r</sub>)), and the relations hold in A (our own outline). This forced formula gives uniqueness. Tensoring with ℤ over L turns the formal group law relation into c₁(L ⊗ M) = c₁(L) + c₁(M), which holds in Chow groups (our own). The work is to show that Ω\* is an oriented theory at all, with pullbacks and the projective bundle formula, and that the map to CH\* is bijective. Levine and Morel use resolution of singularities and weak factorization, which is why the field must have characteristic zero (our own summary).

**Wikipedia:** [Algebraic cobordism](https://en.wikipedia.org/wiki/Algebraic_cobordism). It says: “Over a field of characteristic 0, algebraic cobordism is the universal oriented cohomology theory for smooth varieties.”

**Sources:**

- [M. Levine and F. Morel, Algebraic Cobordism, Springer Monographs in Mathematics, Springer, 2007](https://doi.org/10.1007/3-540-36824-8)

### Prismatic cohomology unites étale, crystalline, and de Rham in one Frobenius complex

**Remember:** Over a δ-ring prism (A, I), one complex carries a Frobenius becoming an isomorphism once I is inverted.

*Makes the theorem clean to state or prove.* Rank \#12376. MSC 14F30 (p-adic cohomology, crystalline cohomology), 14G45. arXiv math.AG, math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A prism (A, I) is a δ-ring (a ring with a Frobenius lift φ) and an invertible ideal I such that A is (p, I)-complete and p ∈ I + φ(I)A. Prismatic cohomology RΓ\_Δ(X/A) is cohomology on the prismatic site.

**Problem.** Bhatt–Scholze: prismatic cohomology carries a Frobenius φ that becomes an isomorphism after inverting I, and specializes to de Rham, crystalline, and étale cohomology.

**How the definition helps.** The definition uses no coordinates and no lift of X. So the product, the Frobenius and the functoriality in X and in the prism come with it. Four operations give the classical theories. Reduce modulo I: Hodge–Tate cohomology, whose cohomology sheaves are differential forms. Pull back along φ of A, then reduce modulo I: de Rham cohomology of X over A/I. If I = (p), pull back along φ: crystalline cohomology. If φ is bijective, reduce modulo pⁿ, invert I and take the fixed points of φ: étale cohomology of the generic fibre with coefficients ℤ/pⁿ. Smallest case: for X = Spf(A/I), the prism (A, I) is a final object of the site, so the answer is A (our own check). The work is the Hodge–Tate comparison. It gives perfectness modulo I for proper X, and completeness lifts it to A.

**Paper or page:** [Prisms and prismatic cohomology](https://arxiv.org/abs/1905.08229). It says: “The linearization φ<sub>A</sub><sup>\*RΓ\_Δ</sup>(X/A) → RΓ\_Δ(X/A) of φ becomes an isomorphism after inverting I.”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, arXiv:1905.08229](https://arxiv.org/abs/1905.08229)

### Crystalline differential operators make D-modules flat connections in char p

**Remember:** Generating operators only by functions and vector fields keeps D-modules equivalent to flat connections in every char.

*True by definition.* Rank \#7861. MSC 14F10 (Differentials and other special sheaves; D-modules; Bernstein-Sato ideals and polynomials), 13N10, 14F30. arXiv math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** On a smooth k-scheme, crystalline differential operators form the enveloping algebra of the tangent Lie algebroid. It is generated by functions and vector fields, respecting their module structure, with commutators \[v,f\]=v(f) and \[v,w\] equal to the Lie bracket.

**Problem.** On a smooth scheme over a field of any characteristic, modules over crystalline differential operators are exactly the O-modules with a flat connection. For Grothendieck's full ring of differential operators this fails in characteristic p.

**How the definition helps.** An action of vector fields satisfying the function commutator is a connection, and the bracket relation is flatness. Conversely, these relations extend the action uniquely to the enveloping algebra. Grothendieck’s differential operators in positive characteristic also impose higher divided-power data (our own).

**nLab:** [D-module](https://ncatlab.org/nlab/show/D-module), [crystalline differential operator](https://ncatlab.org/nlab/show/crystalline+differential+operator). It says: “In contrast, modules over the ring of crystalline differential operators are tautologically O<sub>X</sub>-modules equipped with an integrable connection.”

**Sources:**

- [Roman Bezrukavnikov, Ivan Mirković, Dmitriy Rumynin, Localization of modules for a semisimple Lie algebra in prime characteristic, Annals of Mathematics 167 (2008), arXiv:math/0205144](https://arxiv.org/abs/math/0205144)

### Perfectoid spaces tilt mixed-characteristic étale problems to characteristic p

**Remember:** Surjective Frobenius mod p tilts mixed-characteristic spaces into characteristic p with the same étale site.

*Makes the theorem clean to state or prove.* Rank \#3988. MSC 14G45 (Perfectoid spaces and mixed characteristic), 14G22. arXiv math.AG, math.NT. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** A perfectoid ring is a complete Tate ring A whose power-bounded elements A° form a bounded set. It has a pseudo-uniformizer ϖ with ϖᵖ dividing p in A°, such that Frobenius from A°/ϖ to A°/ϖᵖ is an isomorphism. Its tilt A♭ is the limit of A under x ↦ xᵖ, made into a ring of characteristic p.

**Problem.** For a perfectoid ring R, tilting gives an equivalence between finite étale R-algebras and finite étale R♭-algebras. For a perfectoid space X, it gives an equivalence between the étale sites of X and of its tilt X♭.

**How the definition helps.** Scholze’s tilting theorem, proved with almost purity, identifies finite étale algebras over R and R♭, and the étale sites of X and X♭. Since the tilt has characteristic p, étale questions move there (our own summary).

**nLab:** [perfectoid space](https://ncatlab.org/nlab/show/perfectoid+space). It says: “this is generalized by the statement that the perfectoid spaces over fields related this way are equivalent.”

**Sources:**

- [Peter Scholze, Perfectoid spaces, arXiv:1111.4914](https://arxiv.org/abs/1111.4914)

### Quotienting Witt-vector adic spectra by Frobenius builds the Fargues–Fontaine curve

**Remember:** Dividing {p, \[ϖ\] ≠ 0} ⊂ Spa W(𝒪<sub>C</sub>) by Witt Frobenius turns characteristic-0 untilts of C into closed points of a curve.

*Makes the theorem clean to state or prove.* Rank \#5915. MSC 14G45 (Perfectoid spaces and mixed characteristic), 14G22, 11S20. arXiv math.NT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let C be an algebraically closed perfectoid field of characteristic p, and choose ϖ with 0 &lt; \|ϖ\| &lt; 1. Let Y be the part of Spa W(𝒪<sub>C</sub>), the adic spectrum of the Witt vectors, where neither p nor \[ϖ\] vanishes. The analytic Fargues–Fontaine curve is Y modulo the powers of Witt Frobenius.

**Problem.** The closed points of the Fargues–Fontaine curve correspond, up to Frobenius, to the characteristic-0 untilts of C, the perfectoid fields whose tilt is C. The residue field at each point is the corresponding untilt.

**How the definition helps.** Each untilt gives a surjection θ from W(𝒪<sub>C</sub>) onto its valuation ring, and the kernel of θ defines a point of Y (our own explanation). Frobenius moves this point to the point of the Frobenius-twisted untilt (our own explanation). Fargues and Fontaine’s classification of closed points gives the converse and identifies the residue fields.

**nLab:** [Fargues-Fontaine curve](https://ncatlab.org/nlab/show/Fargues-Fontaine+curve). It says: “The Fargues-Fontaine curve X<sub>C</sub> is a complete algebraic curve whose closed points parametrize the untilts of C. Such an untilt may be recovered as the residue field of the corresponding point.”

**Sources:**

- [L. Fargues and J.-M. Fontaine, Courbes et fibrés vectoriels en théorie de Hodge p-adique, Astérisque 406 (2018)](https://doi.org/10.24033/ast.1056)

### Perfect prisms are equivalent to integral perfectoid rings via A ↦ A/I

**Remember:** Requiring the Frobenius lift φ on a prism (A, I) to be bijective makes A/I match integral perfectoid rings via Witt vectors.

*Makes the theorem clean to state or prove.* Rank \#7203. MSC 14G45 (Perfectoid spaces and mixed characteristic), 14F30, 13F35. arXiv math.AG, math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A prism (A, I) is a δ-ring A, roughly a ring with a lift φ of Frobenius, with an invertible ideal I. It must satisfy p ∈ I + φ(I)A, and A must be derived (p,I)-complete. A prism is perfect if φ is bijective.

**Problem.** The functor (A, I) ↦ A/I is an equivalence from perfect prisms to integral perfectoid rings. Its inverse sends R to the Witt vectors W(R♭) of the tilt, with the kernel of Fontaine’s map θ from W(R♭) to R as ideal.

**How the definition helps.** Bijective Frobenius and completeness make A the Witt vectors W(A/p) of the perfect ring A/p. So the quotient A/I is integral perfectoid with tilt A/p, and I is the kernel of θ. Bhatt and Scholze prove that the two constructions are inverse (our own summary).

**nLab:** [prismatic cohomology](https://ncatlab.org/nlab/show/prismatic+cohomology). It says: “A prism (A,I) is perfect if A is perfect. The category of perfect prisms is equivalent to the category of integral perfectoid rings”

**Paper or page:** [Galois representations, (φ, Γ)-modules and prismatic F-crystals](https://arxiv.org/abs/2104.12105). It says: “The category of perfect prisms is equivalent to the category of integral perfectoid rings. The equivalence functors are (A,I) → A/I, and R → (W(R♭), Ker(θ)).”

**Sources:**

- [B. Bhatt and P. Scholze, Prisms and prismatic cohomology, Annals of Mathematics 196 (2022)](https://doi.org/10.4007/annals.2022.196.3.5)

### Deligne's Shimura datum axioms make every component Hermitian symmetric

**Remember:** A reductive group G with a conjugacy class of maps 𝕊 → G\_ℝ packages Hermitian symmetric domains and Shimura models.

*True by definition. Confidence: medium.* Rank \#11721. MSC 14G35 (Modular and Shimura varieties), 11G18, 32M15. arXiv math.AG, math.NT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Shimura datum (G, X) is a reductive ℚ-group G with a G(ℝ)-conjugacy class X of homomorphisms h: 𝕊 → G\_ℝ whose adjoint weights lie in {(−1,1), (0,0), (1,−1)} with Cartan involution inn(h(i)).

**Problem.** Deligne's axioms imply X is a finite disjoint union of Hermitian symmetric domains whose quotients by congruence subgroups form algebraic Shimura varieties over number fields.

**How the definition helps.** The axioms list what a point needs to be a point of a Hermitian symmetric domain, so no case-by-case list of domains is needed. X is one orbit, so X = G(ℝ)/K, where K is the stabilizer of a point h (our own). The element h(i) commutes with h, so it fixes the point h. The tangent space at h is the part of the Lie algebra with the characters z/z̄ and z̄/z, and h(i) acts on it by i/(−i) = −1 (our own). So h(i) is the symmetry at h. The image of K in the adjoint group commutes with h(i), so by the second axiom it lies in a compact group, and an average over it gives a G(ℝ)-invariant metric (our own). The first axiom gives a rule J with J² = −1 on each tangent space: the action of h(e<sup>πi/4</sup>), which is multiplication by i or −i there (our own). The third axiom is not used here; it is needed for the arithmetic of the quotients. The work is in two places. First, J must come from complex coordinates. One proof uses the symmetry: the tensor that measures the failure takes two tangent vectors and gives one, so the symmetry −1 changes its sign, and it is 0. Another proof sends h to its Hodge filtration and so places X in a flag variety, a complex manifold (our own account of both). Second, each component is a bounded domain, which comes from Cartan's theory of symmetric spaces.

**Wikipedia:** [Shimura variety](https://en.wikipedia.org/wiki/Shimura_variety). It says: “X is a finite disjoint union of hermitian symmetric domains.”

**Sources:**

- [P. Deligne, Travaux de Shimura, Séminaire Bourbaki 1970/71, exposé 389, Lecture Notes in Mathematics 244, Springer, 1971](https://doi.org/10.1007/BFb0058700)
- [P. Deligne, Variétés de Shimura: interprétation modulaire, et techniques de construction de modèles canoniques, Proc. Sympos. Pure Math. 33, part 2, Amer. Math. Soc., 1979](https://doi.org/10.1090/pspum/033.2/546620)

### Raynaud's theorem equates quasi-compact rigid spaces with formal models up to blowups

**Remember:** Localizing admissible formal R-schemes at admissible blow-ups turns rigid analytic geometry into formal scheme theory.

*Makes the theorem clean to state or prove.* Rank \#12739. MSC 14G22 (Rigid analytic geometry), 14D15. arXiv math.AG, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let R be a complete valuation ring of rank 1 with fraction field K, and π a nonzero element with \|π\| &lt; 1. An admissible formal R-scheme is glued from formal spectra Spf A, with A a quotient of R⟨x₁, …, xₙ⟩ (power series whose coefficients tend to 0) by a finitely generated ideal and π not a zero divisor in A. Its generic fibre is the rigid space glued from the affinoid spaces of the algebras A\[1/π\]. A formal model of a rigid space X is such a scheme with generic fibre X. An admissible blow-up is the blow-up of a finitely generated ideal that locally contains a power of π.

**Problem.** Raynaud's theorem: the generic fibre is an equivalence from quasi-compact admissible formal R-schemes, with admissible blow-ups made invertible, to quasi-compact and quasi-separated rigid spaces over K. For example, Spf ℤₚ⟨x⟩ is a formal model of the closed unit disc over ℚₚ, and so is its blow-up in (p, x), with charts Spf ℤₚ⟨x, u⟩/(x − pu) over \|x\| ≤ \|p\| and Spf ℤₚ⟨x, v⟩/(xv − p) over \|p\| ≤ \|x\| ≤ 1.

**How the definition helps.** A rigid space has many formal models, so an equivalence must make some maps of models invertible. Admissible blow-ups keep the generic fibre and change only the fibre modulo π: in the example, a line becomes a line and a projective line that meet in a point (our own example). The work is the converse: after an admissible blow-up, every map of rigid spaces and every finite cover by affinoid pieces comes from formal models (our own account).

**Wikipedia:** [Rigid analytic space](https://en.wikipedia.org/wiki/Rigid_analytic_space). It says: “In particular, he showed that the category of quasi-compact quasi-separated rigid spaces over k is equivalent to the localization of the category of quasi-compact admissible formal schemes over R with respect to admissible formal blow-ups.”

**Sources:**

- [S. Bosch and W. Lütkebohmert, Formal and rigid geometry. I. Rigid spaces, Mathematische Annalen 295 (1993) 291–317](https://doi.org/10.1007/BF01444889)
- [S. Bosch, Lectures on Formal and Rigid Geometry, Lecture Notes in Mathematics 2105, Springer, 2014](https://doi.org/10.1007/978-3-319-04417-0)

### Special points defined by ℚ-tori isolate CM points inside every Shimura variety

**Remember:** Requiring h(ℂ\*) to lie in a ℚ-torus T ⊂ G picks out exactly CM abelian varieties and imaginary quadratic modular points.

*True by definition. Confidence: medium.* Rank \#9212. MSC 14G35 (Modular and Shimura varieties), 11G15, 14D07. arXiv math.AG, math.NT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Shimura datum (G, X) is a reductive group G over ℚ and a G(ℝ)-conjugacy class X of homomorphisms h from ℂ<sup>×</sup>, viewed as a real algebraic group, to G(ℝ), with Deligne's axioms. A torus is an algebraic group that becomes a product of copies of the multiplicative group over ℂ. A point h of X is special if there is a torus T ⊂ G defined over ℚ such that h takes values in T(ℝ). Equivalently, the Mumford–Tate group of h is a torus; this is the smallest algebraic subgroup of G defined over ℚ whose real points contain the image of h.

**Problem.** For the Siegel datum, whose points h are the Hodge structures H₁(A, ℚ) of polarized abelian varieties A of dimension g, the point of A is special exactly when A has complex multiplication: its endomorphism algebra End(A) ⊗ ℚ contains a commutative semisimple algebra of dimension 2g. In the smallest case, the modular curve, a point τ of the upper half-plane is special exactly when τ is imaginary quadratic.

**How the definition helps.** The definition by tori turns the statement into linear algebra in both directions. Let V = H₁(A, ℚ), of dimension 2g. Suppose h takes values in a ℚ-torus T. The ℚ-span of T(ℚ) in End(V) is a commutative semisimple algebra, and it lies in a maximal commutative semisimple subalgebra L of End(V), which has dimension 2g (our own). The algebra L commutes with T(ℚ), and T(ℚ) is Zariski dense in T, so L commutes with every h(z). Hence L preserves the complex structure h(i) and lies in End(A) ⊗ ℚ (our own). Conversely, if End(A) ⊗ ℚ contains such an L of dimension 2g, then h commutes with L. The space V is free of rank 1 over L, so L is its own centralizer and h takes values in the units of L ⊗ ℝ. The units of L that are symplectic similitudes form a commutative group over ℚ, and its connected part is a torus that contains the image of h (our own). For g = 1 the condition says that ℤ + ℤτ has an endomorphism other than an integer, which happens exactly for imaginary quadratic τ (our own). The work lies elsewhere: in showing that every Shimura datum has special points, and in their arithmetic through the main theorem of complex multiplication.

**Wikipedia:** [Zilber–Pink conjecture](https://en.wikipedia.org/wiki/Zilber%E2%80%93Pink_conjecture), [Shimura variety](https://en.wikipedia.org/wiki/Shimura_variety). It says: “In the modular setting special points are the singular moduli and special varieties are irreducible components of varieties defined by modular equations.”

**Sources:**

- [P. Deligne, Variétés de Shimura: interprétation modulaire, et techniques de construction de modèles canoniques, in Automorphic Forms, Representations and L-Functions, Proc. Sympos. Pure Math. 33, Part 2, AMS, 1979, 247–289](https://doi.org/10.1090/pspum/033.2/546620)

### Normalized associators form a torsor under the graded Grothendieck–Teichmüller group

**Remember:** Framing associators as operad isomorphisms from braids to chord diagrams makes any two differ by one GT symmetry.

*True by definition.* Rank \#12630. MSC 14G32 (Universal profinite groups (relationship to moduli spaces, projective and moduli towers, Galois theory)). arXiv math.AG, math.NT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the operad description, a normalized associator is an object-fixing isomorphism from completed parenthesized braids to completed parenthesized chord diagrams preserving the prescribed normalized crossing. It must respect all operad compositions and the symmetric group actions.

**Problem.** Over a characteristic-zero field, any two normalized associators differ by exactly one graded Grothendieck–Teichmüller symmetry of scale one. In the operad description, such a symmetry is an object-fixing automorphism of the completed parenthesized chord diagrams that preserves the crossing.

**How the definition helps.** Two isomorphisms with the same source and target differ by exactly one automorphism of the target: compose the second with the inverse of the first (our own explanation). This automorphism preserves the prescribed crossing. Bar-Natan identifies these isomorphisms with solutions of the associator equations and these automorphisms with the scale-one group.

**nLab:** [Drinfeld associator](https://ncatlab.org/nlab/show/Drinfeld+associator). It says: “This acts freely on the set of Drinfeld associators.”

**Sources:**

- [Dror Bar-Natan, On associators and the Grothendieck–Teichmüller group I (1998)](https://www.math.toronto.edu/drorbn/papers/GT1/GT1.pdf)

### Witten's generating function turns M̄<sub>g,n</sub> intersections into KdV

**Remember:** Packing all ψ-class intersection numbers on M̄<sub>g,n</sub> into one formal power series makes its exponential a KdV τ-function.

*Makes the theorem clean to state or prove.* Rank \#10627. MSC 14H81 (Relationships between algebraic curves and physics), 14H10, 37K10. arXiv math.AG, math-ph. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Witten's free energy F(t₀, t₁, …) is the generating series whose coefficients are the top intersection numbers ⟨τ<sub>d₁</sub> ⋯ τ<sub>dₙ</sub>⟩<sub>g</sub> = ∫\_{M̄<sub>g,n</sub>} ψ₁<sup>d₁</sup> ⋯ ψₙ<sup>dₙ</sup> of cotangent-line Chern classes on stable-curve moduli.

**Problem.** Witten's conjecture (Kontsevich's theorem) states that U = ∂²F/∂t₀² satisfies the Korteweg–de Vries (KdV) hierarchy of partial differential equations, determining every ψ-class intersection number recursively from ⟨τ₀³⟩₀ = 1.

**How the definition helps.** Assembling all genera and markings simultaneously into one formal potential exposes the hidden Virasoro/KdV recursion that is invisible in any fixed genus g (our own). The hard work is Kontsevich's ribbon-graph cell decomposition of M<sub>g,n</sub> matching F with a Hermitian matrix integral.

**Wikipedia:** [Witten conjecture](https://en.wikipedia.org/wiki/Witten_conjecture). It says: “The partition function for one of these models can be described in terms of intersection numbers on the moduli stack of algebraic curves, and the partition function for the other is the logarithm of the τ-function of the KdV hierarchy. Identifying these partition functions gives Witten's conjecture that a certain generating function formed from intersection numbers should satisfy the differential equations of the KdV hierarchy.”

**Sources:**

- Kontsevich, Intersection theory on the moduli space of curves and the matrix Airy function (1992)

### The Schottky locus isolates Jacobians inside moduli of abelian varieties

**Remember:** Embedding M<sub>g</sub> into A<sub>g</sub> via Torelli defines the Schottky locus of dimension 3g − 3, first codimension 1 at g = 4.

*Makes the theorem clean to state or prove.* Rank \#11365. MSC 14H42 (Theta functions and curves; Schottky problem), 14K10. arXiv math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Schottky locus is the closure in the moduli space A<sub>g</sub> of principally polarized g-dimensional abelian varieties of the image of the Torelli map Jac : M<sub>g</sub> → A<sub>g</sub>; the Schottky problem asks to characterize it via theta constants or geometric conditions.

**Problem.** While dim M<sub>g</sub> = 3g − 3 equals dim A<sub>g</sub> = g(g + 1)/2 for g ≤ 3, at g = 4 the Schottky locus has codimension 1, cut out by a single modular form in Siegel theta constants (and in general characterized by the KP equation).

**How the definition helps.** Comparing dimensions of M<sub>g</sub> and A<sub>g</sub> under the injective Torelli morphism makes the Schottky locus a sharply defined subvariety of Siegel modular space (our own). The hard work goes into Schottky's theta-constant identity at g = 4 and Shiota's proof of Novikov's KP characterization.

**Wikipedia:** [Schottky problem](https://en.wikipedia.org/wiki/Schottky_problem). It says: “The dimension of ℳg is 3g−3, for g≥2, while the dimension of 𝒜g is g(g + 1)/2. This means that the dimensions are the same (0, 1, 3, 6) for g = 0, 1, 2, 3. Therefore g=4 is the first case where the dimensions change, and this was studied by F. Schottky in the 1880s. Schottky applied the theta constants, which are modular forms for the Siegel upper half-space, to define the Schottky locus in 𝒜g.”

**Sources:**

- Arbarello, Cornalba, Griffiths, and Harris, Geometry of Algebraic Curves (1985)

### Dual graphs factor boundary strata of M̄<sub>g,n</sub> into smaller moduli spaces

**Remember:** Encoding component genera, nodes, and markings in a dual graph factors M̄<sub>g,n</sub> strata into smaller moduli.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11210. MSC 14H10 (Families, moduli of curves (algebraic)), 14D23. arXiv math.AG. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A stable curve is a compact connected complex curve whose only singular points are nodes, where two branches cross, and which, with its distinct smooth marked points, has only finitely many automorphisms. Its dual graph has one vertex for each irreducible component, labelled by the genus g<sub>v</sub> of that component after its nodes are separated, one edge for each node and one numbered loose half-edge for each marked point.

**Problem.** In the moduli space of stable curves of genus g with n marked points, the curves with a given dual graph Γ form the product, over the vertices v of Γ, of the moduli spaces of smooth curves of genus g<sub>v</sub> with n<sub>v</sub> marked points, divided by the finite group of automorphisms of Γ. Here n<sub>v</sub> counts the half-edges at v, the codimension of this set is the number of edges of Γ, and g is the sum of the g<sub>v</sub> plus the number of independent cycles of Γ.

**How the definition helps.** Separating the two branches at every node turns a curve with dual graph Γ into one smooth curve for each vertex, marked at the points that the half-edges name, and gluing those points in pairs gives the curve back (our own). The only choice is the naming of the pieces and of the points, and two namings differ by an automorphism of Γ. The quote states this for the closure with the compactified spaces M̄<sub>g<sub>v</sub>,n<sub>v</sub></sub>; there the gluing map is only finite onto the closure and is its normalization, since a curve with two nodes of the same kind is glued in two ways (our own). The work goes into the construction of the moduli space of stable curves, and of the gluing maps as maps between moduli spaces (Deligne and Mumford, Knudsen).

**Wikipedia:** [Moduli of algebraic curves](https://en.wikipedia.org/wiki/Moduli_of_algebraic_curves). It says: “The closure of the locus of curves with a given dual graph in M̄<sub>g,n</sub> is isomorphic to the stack quotient of a product ∏<sub>v</sub> M̄<sub>g<sub>v</sub>,n<sub>v</sub></sub> of compactified moduli spaces of curves by a finite group.”

**Sources:**

- [P. Deligne, D. Mumford, The irreducibility of the space of curves of given genus, Publications Mathématiques de l'IHÉS 36 (1969), 75–109](https://doi.org/10.1007/BF02684599)
- [F. F. Knudsen, The projectivity of the moduli space of stable curves, II: The stacks M<sub>g,n</sub>, Mathematica Scandinavica 52 (1983), 161–199](https://doi.org/10.7146/math.scand.a-12001)

### Pushforward closure defines tautological rings containing ψ and κ classes

**Remember:** Defining tautological rings as the smallest pushforward-closed subrings captures ψ, κ, and boundary classes.

*True by definition.* Rank \#13460. MSC 14H10 (Families, moduli of curves (algebraic)), 14C15, 14C17. arXiv math.AG. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** The Chow ring of a space is the ring of its algebraic cycles up to rational equivalence, with intersection as the product. The tautological rings are the smallest family of subrings of the Chow rings of the moduli spaces of stable curves, for all genera and all numbers of marked points at once, that is closed under pushforward, which sends a cycle to its image, along the maps that forget a marked point and the maps that glue two marked points together.

**Problem.** The class of every boundary stratum, the set of curves with a given pattern of nodes, is tautological, and so is every ψ class and every κ class. Here ψ<sub>k</sub> is the first Chern class of the line bundle of cotangent lines at the k-th marked point, and κ<sub>i</sub> is the pushforward of the power ψ<sup>i+1</sup> at an extra marked point along the map that forgets this point.

**How the definition helps.** Each of these classes is built from the class 1 by the allowed maps: a boundary stratum is the image of a gluing map, ψ<sub>k</sub> is minus the pushforward of the square of a boundary divisor class, and κ<sub>i</sub> is a pushforward of ψ<sup>i+1</sup>. Mumford's first definition, the ring generated by the κ classes on the smooth curves of one genus, could not relate different genera (our own). The work goes into the theorem that these classes span the tautological rings, and that the rings are also closed under pullback (Faber and Pandharipande, Graber and Pandharipande).

**Wikipedia:** [Tautological ring](https://en.wikipedia.org/wiki/Tautological_ring). It says: “The tautological rings R<sup>•</sup>(M̄<sub>g,n</sub>) are simultaneously defined as the smallest subrings of the Chow rings closed under pushforward by forgetful and gluing maps.”

**Sources:**

- [C. Faber, R. Pandharipande, Relative maps and tautological classes, Journal of the European Mathematical Society 7 (2005), no. 1, 13–49](https://doi.org/10.4171/JEMS/20)
- [T. Graber, R. Pandharipande, Constructions of nontautological classes of moduli spaces of curves, Michigan Mathematical Journal 51 (2003), no. 1, 93–110](https://doi.org/10.1307/mmj/1049832895)
- [D. Mumford, Towards an enumerative geometry of the moduli space of curves, in Arithmetic and Geometry, vol. II, Birkhäuser (1983), 271–328](https://doi.org/10.1007/978-1-4757-9286-7_12)

### Theta characteristics as spin structures make parity deformation-invariant

**Remember:** Reading L² ≅ K as a spin structure makes h⁰(L) mod 2 the mod-2 index of a skew-adjoint Dirac operator, hence invariant.

*True by definition. Confidence: medium.* Rank \#13005. MSC 14H42 (Theta functions and curves; Schottky problem), 58J20, 53C27. arXiv math.AG, math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A theta characteristic on a compact Riemann surface is a holomorphic line bundle L with L ⊗ L ≅ K, the canonical bundle. Atiyah read L as a spin structure, so H⁰(L) is the kernel of the chiral Dirac operator. In dimension two this operator, combined with a conjugate-linear structure from L² ≅ K, becomes a real skew-adjoint elliptic operator.

**Problem.** Let a compact Riemann surface and a theta characteristic L on it vary continuously in a family. Then dim H⁰(L) modulo 2 stays constant along the family.

**How the definition helps.** Atiyah's definition makes the parity of dim H⁰(L) a mod 2 index of a real skew-adjoint elliptic operator (our own summary). Such an index cannot change under deformation. The work moves into identifying theta characteristics with spin structures and into building the skew-adjoint operator. Mumford gave an algebraic proof for families of algebraic curves.

**Wikipedia:** [Theta characteristic](https://en.wikipedia.org/wiki/Theta_characteristic). It says: “for a compact complex manifold, choices of theta characteristics correspond bijectively to spin structures”

**Sources:**

- [M. F. Atiyah, Riemann surfaces and spin structures, Ann. Sci. École Norm. Sup. (4) 4 (1971) 47–62](https://doi.org/10.24033/asens.1205)
- [D. Mumford, Theta characteristics of an algebraic curve, Ann. Sci. École Norm. Sup. (4) 4 (1971) 181–192](https://doi.org/10.24033/asens.1209)

### Regular model intersection matrices give Jacobian Néron component groups

**Remember:** Encoding special-fiber intersections of a regular curve model in a matrix computes its Jacobian Néron component group.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12735. MSC 14H40 (Jacobians, Prym varieties), 14K30, 11G20. arXiv math.AG, math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let R be a complete discrete valuation ring with fraction field K and algebraically closed residue field k. Let C be a smooth projective geometrically connected curve over K with Jacobian J, the abelian variety of line bundles of degree 0 on C. Let X be a regular model of C: a regular scheme, proper and flat over R, with generic fibre C. Its special fibre is d₁C₁ + … + dₙCₙ, with components Cᵢ of multiplicity dᵢ; assume that the dᵢ have greatest common divisor 1. M is the matrix of intersection numbers Cᵢ·Cⱼ. Let Φ be the group of components of the special fibre of the Néron model 𝒩 of J.

**Problem.** Raynaud's theorem: the line bundles on X of degree 0 on every Cᵢ form a smooth group scheme over R, the identity component of 𝒩. Φ is the group of integer vectors (a₁, …, aₙ) with d₁a₁ + … + dₙaₙ = 0, divided by the image of M. Example: for Kodaira type Iₙ the special fibre is a cycle of n projective lines with Cᵢ·Cᵢ = −2, and Φ ≅ ℤ/n. For n = 2 the two lines meet twice, M has rows (−2, 2) and (2, −2), and its image has index 2 in the vectors (a, −a).

**How the definition helps.** The mapping property does not compute the Néron model; this deep theorem does. The easy part is on points (our own account; the quote names Raynaud's description). Because X is regular, every line bundle on C extends to X, and two extensions differ by 𝒪(D) with D a combination of the Cᵢ. A line bundle has a vector a of degrees on the components. Degree 0 on C means d₁a₁ + … + dₙaₙ = 0, and 𝒪(Cⱼ) has column j of M as its vector. So the vectors modulo the image of M label the components. The work is Raynaud's: the part of the Picard functor of X of total degree 0, divided by the closure of its unit section, is the Néron model.

**Paper or page:** [B. W. Jordan, K. A. Ribet and A. J. Scholl, Modular curves and Néron models of generalized Jacobians](https://arxiv.org/abs/2207.13203). It says: “We describe its Néron model, together with the character and component groups of the special fibre, in terms of a regular model of X over R. This generalizes Raynaud's well-known description for the usual Jacobian.”

**Sources:**

- [M. Raynaud, Spécialisation du foncteur de Picard, Publications Mathématiques de l'IHÉS 38 (1970) 27–76](https://doi.org/10.1007/BF02684651)
- [S. Bosch, W. Lütkebohmert and M. Raynaud, Néron Models, Ergebnisse der Mathematik und ihrer Grenzgebiete (3) 21, Springer, 1990](https://doi.org/10.1007/978-3-642-51438-8)

### Trivial canonical bundle on T\*C gives the spectral curve genus by adjunction

**Remember:** Placing the spectral curve Σ inside T\*C, whose canonical bundle is trivial, gives g(Σ) = n²(g − 1) + 1 by adjunction.

*True by definition.* Rank \#13528. MSC 14H70 (Relationships between algebraic curves and integrable systems), 14D20. arXiv math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let X be a curve of genus g with canonical bundle K. The spectral curve Σ of a rank-n Higgs bundle lies in the surface T\*X, the total space of K. It is the zero set of a section of π\*Kⁿ, where π: T\*X → X is the projection, and T\*X has trivial canonical bundle.

**Problem.** A smooth spectral curve of a rank-n Higgs bundle on a curve of genus g has genus n²(g − 1) + 1. This equals the dimension of the moduli of rank-n bundles and of the Hitchin base when g ≥ 2.

**How the definition helps.** Placing Σ in a surface with trivial canonical bundle makes the genus one line of adjunction, with no count of branch points by Riemann–Hurwitz (our own). Adjunction gives K\_Σ as the normal bundle π\*Kⁿ restricted to Σ, of degree n · n(2g − 2), so 2g\_Σ − 2 = n²(2g − 2) (our own). Riemann–Roch for H⁰(Kᵏ), k = 1, …, n, gives the same number for the dimension of the Hitchin base (our own).

**Wikipedia:** [Hitchin system](https://en.wikipedia.org/wiki/Hitchin_system). It says: “For trivial reasons these functions are algebraically independent, and some calculations show that their number is exactly half of the dimension of the phase space.”

**Sources:**

- [A. Beauville, M. S. Narasimhan, S. Ramanan, Spectral curves and the generalised theta divisor, J. reine angew. Math. 398 (1989) 169–179](https://doi.org/10.1515/crll.1989.398.169)

### Companion-matrix Higgs fields give the Hitchin fibration a section

**Remember:** Putting characteristic coefficients a<sub>k</sub> ∈ H⁰(Kᵏ) into a companion matrix on ⊕ K⁻ⁱ builds a section of the Hitchin map.

*True by definition.* Rank \#13490. MSC 14H60 (Vector bundles on curves and their moduli), 14D20, 14H70. arXiv math.AG, math.DG. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A Higgs bundle on a curve X with canonical bundle K is a vector bundle E with a map φ: E → E ⊗ K. Given sections aₖ ∈ H⁰(Kᵏ) for k = 1, …, n, take E = 𝒪 ⊕ K⁻¹ ⊕ … ⊕ K⁻⁽ⁿ⁻¹⁾. The companion Higgs field φ has identity maps just below the diagonal and the sections aₖ in its last column.

**Problem.** The Hitchin map sends a Higgs bundle of rank n to the coefficients of the characteristic polynomial of φ, which lie in ⊕ₖ H⁰(X, Kᵏ). On a curve of genus g ≥ 2 this map is surjective, and it even has an algebraic section.

**How the definition helps.** The characteristic polynomial of a companion matrix has the entries of its last column as coefficients, up to sign (our own). So every point (a₁, …, aₙ) of the base is hit. The work moves into stability: Hitchin shows that these Higgs bundles are stable, so the section lands in the moduli space (our own summary). For SLₙ one uses a square root of K to make the determinant trivial.

**Wikipedia:** [Hitchin system](https://en.wikipedia.org/wiki/Hitchin_system). It says: “The Hitchin fibration is the map from the moduli space of Hitchin pairs to characteristic polynomials, a higher genus analogue of the map Garnier used to define the spectral curves.”

**Sources:**

- [N. Hitchin, Lie groups and Teichmüller space, Topology 31 (1992) 449–473](https://doi.org/10.1016/0040-9383(92)90044-I)

### Viewing Higgs bundles as sheaves on T\*C turns Hitchin fibers into Jacobians

**Remember:** Reading the Higgs field as action of cotangent coordinates lifts Higgs bundles to line bundles on spectral curves.

*True by definition.* Rank \#7621. MSC 14H70 (Relationships between algebraic curves and integrable systems), 14H60, 14H40. arXiv math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A Higgs bundle on a curve X is a vector bundle E with a map φ: E → E ⊗ K, where K is the canonical bundle. Equivalently, it is a coherent sheaf F on the total space of K, finite over X, with pushforward E: the fibre coordinate acts on F as φ. The spectral curve Σ is the zero set of the characteristic polynomial of φ in the total space of K.

**Problem.** When Σ is integral, rank-n Higgs bundles with a given characteristic polynomial correspond one to one with torsion-free rank-one sheaves on Σ. For smooth Σ the Hitchin fibre is a torsor for the Jacobian of Σ.

**How the definition helps.** The Cayley–Hamilton theorem says that the characteristic polynomial kills φ, so the sheaf F is supported on Σ (our own). Since Σ → X has degree n and E has rank n, F has rank one on Σ (our own). The work goes into torsion-freeness and the inverse map by pushforward, which Beauville, Narasimhan and Ramanan check (our own summary).

**nLab:** [spectral curve](https://ncatlab.org/nlab/show/spectral+curve). It says: “A point in the cotangent bundle of this bundle is a stable vector bundle equipped with a 1-form valued endomorphism; to each such datum one associates a spectral curve.”

**Sources:**

- [A. Beauville, M. S. Narasimhan, S. Ramanan, Spectral curves and the generalised theta divisor, J. reine angew. Math. 398 (1989) 169–179](https://doi.org/10.1515/crll.1989.398.169)

### The oper condition forces an SL₂-oper's line subbundle to be a spin bundle

**Remember:** Requiring ∇ mod L : L → (E/L) ⊗ K to be an isomorphism on a determinant-trivial rank-2 bundle forces L² ≅ K.

*True by definition.* Rank \#13236. MSC 14H60 (Vector bundles on curves and their moduli), 34M45, 17B80. arXiv math.AG, math-ph. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An SL₂-oper on a curve X is a rank-two bundle E with trivial determinant, a holomorphic connection ∇, and a line subbundle L. The oper condition says that the second fundamental form L → (E/L) ⊗ K, sending s to ∇s modulo L, is an isomorphism.

**Problem.** The line subbundle L of an SL₂-oper is a square root of the canonical bundle K. So every SL₂-oper picks out a theta characteristic of X.

**How the definition helps.** Trivial determinant gives E/L ≅ L⁻¹, and the oper condition gives L ≅ L⁻¹ ⊗ K, so L² ≅ K (our own). The second fundamental form is 𝒪-linear because ∇ obeys the Leibniz rule (our own). The deeper theorem is that SL₂-opers form an affine space over H⁰(K²), as projective structures do (our own).

**Wikipedia:** [Oper (mathematics)](https://en.wikipedia.org/wiki/Oper_%28mathematics%29). It says: “A G-oper on X is a triple (𝔉, ∇, 𝔉<sub>B</sub>) where 𝔉 is a principal G-bundle, ∇ is a connection on 𝔉 and 𝔉<sub>B</sub> is a B-reduction of 𝔉”

**Sources:**

- [V. Drinfeld, V. Sokolov, Lie algebras and equations of Korteweg–de Vries type, Journal of Soviet Mathematics 30 (1985) 1975–2036](https://doi.org/10.1007/BF02105860)

### Reduced Artin–Schreier pole orders determine wild degree-p curve genus

**Remember:** Shifting y by h to make every pole order of f prime to p in yᵖ − y = f(x) computes the cover's genus directly.

*Rules out counterexamples.* Rank \#12960. MSC 14H30 (Coverings of curves, fundamental group), 11G20. arXiv math.AG, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** An Artin–Schreier cover of the line in characteristic p has equation yᵖ − y = f(x), with f a rational function. Replacing y by y + h changes f by hᵖ − h and gives the same cover. The equation is reduced if, over the algebraic closure, every pole of f has order prime to p (our own).

**Problem.** For a connected degree p cover of the projective line with a reduced equation, the genus g satisfies 2g = (p − 1)(∑(m + 1) − 2). The sum is over the geometric poles of f, and m is the order of each pole.

**How the definition helps.** For a reduced equation, each pole order m is the ramification jump at that pole (our own). The ramification theorem then gives each pole a contribution (p − 1)(m + 1) to the Riemann–Hurwitz formula (our own explanation). For example, in odd characteristic xᵖ + x² reduces to x + x² by subtracting xᵖ − x, so the jump at infinity is two (our own).

**Paper or page:** [A Mass Formula For Artin--Schreier Curves Over Finite Fields](https://arxiv.org/abs/2203.10187). It says: “Let π be an Artin–Schreier cover with equation yᵖ − y = u(x)”

**Sources:** none listed.

### Tangential base points make puncture filling canonical on π₁

**Remember:** Using a nonzero tangent vector to pick Puiseux sheets gives a canonical Galois-equivariant surjection π₁(C − x) → π₁(C).

*Makes the theorem clean to state or prove.* Rank \#13334. MSC 14H30 (Coverings of curves, fundamental group), 14F35. arXiv math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let x be a rational point on a smooth geometrically connected curve C over a characteristic-zero field k. Let v be a nonzero rational tangent at x, and t a local parameter at x with dt(v) = 1. The tangential fiber of a cover of C minus x is its fiber over the point given by the union of the fields k̄((t¹⁄ⁿ)).

**Problem.** After extending scalars to an algebraic closure, filling x gives a canonical surjection from the punctured curve’s étale fundamental group to that of C. These groups act on the sheets of all finite étale covers.

**How the definition helps.** For every cover extending across x, the tangential fiber agrees with the ordinary fiber at x. Each connected cover of C stays connected after deleting the points above x, so the induced map of groups is surjective (our own).

**Paper or page:** [Universality of the Galois action on the fundamental group of $\\mathbb{P}<sup>1\\setminus\\{0</sup>,1,\\infty\\}$](https://arxiv.org/abs/2109.09301). It says: “the geometric fibers of U at x and of U\|C∖x at xᵥ are canonically identified.”

**Sources:**

- [Pierre Deligne, Le groupe fondamental de la droite projective moins trois points (1989)](https://doi.org/10.1007/978-1-4613-9649-9_3)

### Anti-self-dual instanton moduli force definite 4-manifold forms to be diagonal

**Remember:** Charge-1 SU(2) ASD instanton moduli form a 5D cobordism forcing any definite smooth 4-manifold form to be diagonal.

*Makes the theorem clean to state or prove.* Rank \#4159. MSC 14J80 (Topology of surfaces (Donaldson polynomials, Seiberg-Witten invariants)), 57K41. arXiv math.DG, math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For an oriented Riemannian 4-manifold M, an anti-self-dual (ASD) Yang–Mills connection solves \*F<sub>A</sub> = −F<sub>A</sub>; its gauge moduli space provides cobordisms and polynomial invariants of smooth 4-manifolds and algebraic surfaces.

**Problem.** Donaldson's theorem states that a closed oriented smooth 4-manifold with a definite intersection form has a diagonalizable form ±I over ℤ, ruling out E₈-type forms and distinguishing exotic smooth structures on algebraic surfaces.

**How the definition helps.** The Uhlenbeck-compactified 5-manifold of charge-1 ASD instantons gives a smooth cobordism between M itself and links of reducible connections counted by vectors of square ±1, forcing the form to be diagonal (our own). The hard work is Taubes's gluing, Uhlenbeck compactness, and transversality.

**Wikipedia:** [Donaldson's theorem](https://en.wikipedia.org/wiki/Donaldson%27s_theorem). It says: “In mathematics, and especially differential topology and gauge theory, Donaldson's theorem states that a definite intersection form of a closed, oriented, smooth manifold of dimension 4 is diagonalizable. If the intersection form is positive (negative) definite, it can be diagonalized to the identity matrix (negative identity matrix) over the integers.”

**Sources:**

- Donaldson and Kronheimer, The Geometry of Four-Manifolds (1990)

### Mirror symmetry swaps Hodge diamonds to turn curve counts into periods

**Remember:** Swapping h<sup>p,q</sup>(X) = h<sup>3−p,q</sup>(X<sup>∨</sup>) for mirror Calabi–Yau 3-folds turns Gromov–Witten counts into period integrals.

*Makes the theorem clean to state or prove.* Rank \#1019. MSC 14J33 (Mirror symmetry (algebro-geometric aspects)), 14N35, 32G81. arXiv math.AG, hep-th. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A mirror pair (X, X<sup>∨</sup>) of Calabi–Yau threefolds swaps Kähler (symplectic) moduli of X with complex-structure moduli of X<sup>∨</sup>, exchanging Hodge numbers h<sup>1,1</sup>(X) = h<sup>2,1</sup>(X<sup>∨</sup>) and h<sup>2,1</sup>(X) = h<sup>1,1</sup>(X<sup>∨</sup>).

**Problem.** Mirror symmetry predicts the exact number of rational curves of every degree on a quintic Calabi–Yau threefold (Candelas–de la Ossa–Green–Parkes, proved by Givental and Lian–Liu–Yau) from classical period integrals of its mirror.

**How the definition helps.** Exchanging the difficult A-model quantum cohomology of X with the classical B-model variation of Hodge structure on X<sup>∨</sup> reduces enumerative geometry to solving one ODE (our own). The hard work is Givental and Lian–Liu–Yau's localization proof matching the J-function to hypergeometric periods.

**Wikipedia:** [Mirror symmetry (string theory)](https://en.wikipedia.org/wiki/Mirror_symmetry_%28string_theory%29). It says: “Mathematicians became interested in this relationship around 1990 when Philip Candelas, Xenia de la Ossa, Paul Green, and Linda Parkes showed that it could be used as a tool in enumerative geometry, a branch of mathematics concerned with counting the number of solutions to geometric questions. Candelas and his collaborators showed that mirror symmetry could be used to count rational curves on a Calabi–Yau manifold, thus solving a longstanding problem.”

**Sources:**

- Cox and Katz, Mirror Symmetry and Algebraic Geometry (1999)

### K-polystability characterizes exactly which Fano varieties are Kähler–Einstein

**Remember:** Testing positivity of Donaldson–Futaki invariants on 𝔾ₘ-degenerations characterizes Kähler–Einstein Fano manifolds.

*Makes the theorem clean to state or prove.* Rank \#8382. MSC 14J45 (Fano varieties), 32Q20, 14L24. arXiv math.AG, math.DG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A Fano variety X is K-polystable if the Donaldson–Futaki invariant is non-negative for every special 𝔾ₘ-equivariant test configuration degenerating X, vanishing only for product configurations.

**Problem.** The Yau–Tian–Donaldson theorem (proved by Chen–Donaldson–Sun and Tian) states that a smooth Fano manifold admits a Kähler–Einstein metric if and only if it is K-polystable, and K-polystable Fano varieties form projective K-moduli spaces.

**How the definition helps.** Translating the analytic Futaki obstruction on degenerations into an algebraic weight invariant modeled on Hilbert–Mumford GIT converts a nonlinear PDE existence problem into algebraic stability (our own). The hard work is Cheeger–Colding–Tian convergence along the continuity method with cone angles.

**Wikipedia:** [K-stability](https://en.wikipedia.org/wiki/K-stability), [Kähler–Einstein metric](https://en.wikipedia.org/wiki/K%C3%A4hler%E2%80%93Einstein_metric). It says: “The notion of K-stability was first introduced by Gang Tian and reformulated more algebraically later by Simon Donaldson. The definition was inspired by a comparison to geometric invariant theory (GIT) stability. In the special case of Fano varieties, K-stability precisely characterises the existence of Kähler–Einstein metrics.”

**Sources:**

- Chen, Donaldson, and Sun, Kähler–Einstein metrics on Fano manifolds (2015)

### Kobayashi–Hitchin matches slope-stable bundles with Hermitian–Einstein metrics

**Remember:** Slope stability on a compact Kähler manifold is equivalent to admitting a Hermitian–Einstein metric ΛF = c·Id.

*Makes the theorem clean to state or prove.* Rank \#4660. MSC 14J60 (Vector bundles on surfaces and higher-dimensional varieties, and their moduli), 53C07, 32L05. arXiv math.AG, math.DG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A Hermitian–Einstein metric on a holomorphic vector bundle E over a compact Kähler manifold (X, ω) is a Hermitian metric whose Chern connection curvature satisfies iΛ\_ω F = c · Id<sub>E</sub> for a topological constant c.

**Problem.** The Donaldson–Uhlenbeck–Yau theorem (Kobayashi–Hitchin correspondence) proves that an indecomposable holomorphic vector bundle on a compact Kähler manifold admits a Hermitian–Einstein metric if and only if it is μ-stable, immediately implying Bogomolov's inequality 2r c₂ ≥ (r − 1)c₁².

**How the definition helps.** Equating algebraic slope stability with a constant-curvature PDE transfers gauge-theoretic curvature inequalities (like Bogomolov's discriminant bound) directly to algebraic bundles (our own). The hard work is Uhlenbeck–Yau's analytic continuity/heat-flow proof producing a destabilizing reflexive subsheaf when the PDE fails.

**Wikipedia:** [Kobayashi–Hitchin correspondence](https://en.wikipedia.org/wiki/Kobayashi%E2%80%93Hitchin_correspondence). It says: “In differential geometry, algebraic geometry, and gauge theory, the Kobayashi–Hitchin correspondence (or Donaldson–Uhlenbeck–Yau theorem) relates stable vector bundles over a complex manifold to Einstein–Hermitian vector bundles. This was proven by Simon Donaldson for projective algebraic surfaces and later for projective algebraic manifolds, by Karen Uhlenbeck and Shing-Tung Yau for compact Kähler manifolds”

**Sources:**

- Uhlenbeck and Yau, On the existence of Hermitian–Yang–Mills connections in stable vector bundles (1986)

### Seiberg–Witten monopole moduli are compact and detect canonical classes

**Remember:** Trading SU(2) instantons for abelian U(1) monopoles gives compact moduli that recover K<sub>S</sub> as a smooth invariant.

*Makes the theorem clean to state or prove.* Rank \#6266. MSC 14J80 (Topology of surfaces (Donaldson polynomials, Seiberg-Witten invariants)), 57K41. arXiv math.DG, math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The Seiberg–Witten invariants of a closed oriented smooth 4-manifold M count gauge classes of solutions (A, ψ) to the coupled abelian Dirac and self-dual curvature equations on a Spinᶜ structure.

**Problem.** Because the Seiberg–Witten moduli space is compact, Seiberg–Witten invariants immediately prove the Thom conjecture, show the canonical class ±K<sub>S</sub> and Kodaira dimension of minimal Kähler surfaces are smooth diffeomorphism invariants, and reprove Donaldson's theorem.

**How the definition helps.** Replacing non-abelian Yang–Mills with abelian U(1) monopoles gives an elementary pointwise maximum-principle bound on \|ψ\| that forces compactness without bubbling (our own). The hard work is Witten's perturbation on Kähler surfaces showing only the canonical Spinᶜ structure contributes.

**Wikipedia:** [Seiberg–Witten invariants](https://en.wikipedia.org/wiki/Seiberg%E2%80%93Witten_invariants). It says: “They are technically much easier to work with than Donaldson invariants; for example, the Seiberg–Witten moduli space of solutions of the Seiberg–Witten equations up to gauge tends to be compact, so one avoids the hard problems involved in compactifying the Yang–Mills moduli space of solutions of the Yang–Mills equations up to gauge in Donaldson theory.”

**Sources:**

- Morgan, The Seiberg–Witten Equations and Applications to the Topology of Smooth Four-Manifolds (1996)

### Flips and flops replace small curves to make 3-fold minimal models exist

**Remember:** Codimension-2 surgery along a relative canonical ring replaces small K-negative curves so 3-fold minimal models exist.

*Makes the theorem clean to state or prove.* Rank \#10194. MSC 14J30 (3-folds), 14E30. arXiv math.AG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A flip (resp. flop) of a small birational contraction f : X → Y (contracting no divisors) with −K<sub>X</sub> f-ample (resp. K<sub>X</sub> f-trivial) is a small birational modification f⁺ : X⁺ → Y over Y with K<sub>X⁺</sub> f⁺-ample (resp. D-ample for a flipped divisor).

**Problem.** Mori's theorem proves that 3-fold flips exist and terminate, allowing every projective 3-fold to reach a minimal model or Mori fiber space, and Kawamata–Kollár proved any two birational 3-fold minimal models are linked by a sequence of flops.

**How the definition helps.** Taking Proj<sub>Y</sub> of the relative canonical ring ⊕ f\_\*𝒪<sub>X</sub>(mK<sub>X</sub>) builds the flipped variety canonically whenever that ring is finitely generated, resolving the failure of smooth contractions in dimension 3 (our own). The hard work is Mori's classification of 3-fold flipping neighborhoods and BCHM's general finite generation.

**Wikipedia:** [Flip (algebraic geometry)](https://en.wikipedia.org/wiki/Flip_%28algebraic_geometry%29). It says: “In algebraic geometry, flips and flops are codimension-2 surgery operations arising in the minimal model program, given by blowing up along a relative canonical ring. In dimension 3 flips are used to construct minimal models, and any two birationally equivalent minimal models are connected by a sequence of flops.”

**Sources:**

- Mori, Flip theorem and the existence of minimal models for 3-folds (1988)

### Homological mirror symmetry equates Dᵇ(Coh(X)) with the Fukaya category

**Remember:** Upgrading mirror symmetry to an equivalence Dᵇ(Coh(X)) ≃ Dπ Fuk(Y) explains numerical mirror predictions categorically.

*Makes the theorem clean to state or prove.* Rank \#6202. MSC 14J33 (Mirror symmetry (algebro-geometric aspects)), 14F08, 53D37. arXiv math.AG, math.SG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Homological mirror symmetry (Kontsevich) formulates mirror duality for a pair (X, Y) of Calabi–Yau manifolds as an equivalence of triangulated A<sub>∞</sub>-categories between the derived category of coherent sheaves Dᵇ(Coh(X)) and the derived Fukaya category of Lagrangian submanifolds Dπ Fuk(Y).

**Problem.** Equating Dᵇ(Coh(X)) with Dπ Fuk(Y) (proved for elliptic curves, quartic K3 surfaces, and quintic threefolds by Polishchuk–Zaslow, Seidel, and Sheridan) implies equality of Hochschild cohomology and enumerative mirror predictions.

**How the definition helps.** Working at the level of triangulated categories rather than just Hodge numbers captures both objects (sheaves vs. Lagrangians) and higher Massey/Floer products in one equivalence (our own). The hard work is constructing the Fukaya A<sub>∞</sub>-category via pseudoholomorphic disks and verifying generator equivalences.

**Wikipedia:** [Homological mirror symmetry](https://en.wikipedia.org/wiki/Homological_mirror_symmetry). It says: “In an address to the 1994 International Congress of Mathematicians in Zürich, Kontsevich (1994) speculated that mirror symmetry for a pair of Calabi–Yau manifolds X and Y could be explained as an equivalence of a triangulated category constructed from the algebraic geometry of X (the derived category of coherent sheaves on X) and another triangulated category constructed from the symplectic geometry of Y”

**Sources:**

- Kontsevich, Homological algebra of mirror symmetry (1995)

### The period map of marked K3 surfaces gives the Global Torelli theorem

**Remember:** Sending a marked K3 surface to the line H<sup>2,0</sup>(X) in Λ makes every K3 surface determined by its Hodge structure.

*Makes the theorem clean to state or prove.* Rank \#5400. MSC 14J15 (Moduli, classification: analytic theory; relations with modular forms), 14J28, 14C34. arXiv math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A marking of a K3 surface X is an isometry H²(X, ℤ) ≅ Λ with the K3 lattice; the period map sends (X, φ) to the complex line φ(H⁰(X, Ω²<sub>X</sub>)) inside the 20-dimensional period domain 𝒟 = {\[ω\] ∈ ℙ(Λ ⊗ ℂ) : ω·ω = 0, ω·ω̄ &gt; 0}.

**Problem.** The Global Torelli theorem for K3 surfaces states that two K3 surfaces are isomorphic if and only if there is a Hodge isometry between their second integral cohomology lattices H²(X, ℤ), and the period map is surjective.

**How the definition helps.** Encoding a K3 surface's complex structure purely by a single isotropic line H<sup>2,0</sup> inside the fixed even unimodular lattice Λ reduces geometry and automorphisms to lattice theory (our own). The hard work is Piatetski-Shapiro–Shafarevich and Burns–Rapoport's proof of injectivity and Kulikov–Todorov surjectivity.

**Wikipedia:** [K3 surface](https://en.wikipedia.org/wiki/K3_surface). It says: “The period mapping N→D sends a marked K3 surface X to the complex line H0(X,Ω2)⊂H2(X,ℂ)≅Λ⊗ℂ. This is surjective, and a local isomorphism, but not an isomorphism (in particular because D is Hausdorff and N is not). However, the global Torelli theorem for K3 surfaces says that the quotient map of sets”

**Sources:**

- Huybrechts, Lectures on K3 Surfaces (2016)

### Intermediate Jacobians prove smooth cubic threefolds are irrational

**Remember:** Attaching the intermediate Jacobian J³(X) = H<sup>2,1</sup>\*/H₃ obstructs rationality whenever J³(X) is not a curve Jacobian.

*Makes the theorem clean to state or prove.* Rank \#11621. MSC 14J30 (3-folds), 14E08, 14K30. arXiv math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The Griffiths intermediate Jacobian of a smooth projective threefold X with h<sup>3,0</sup>(X) = 0 is the principally polarized abelian variety J³(X) = H<sup>2,1</sup>(X)\*/H₃(X, ℤ).

**Problem.** Clemens and Griffiths proved that every smooth cubic threefold in ℙ⁴ is unirational yet non-rational by showing its 5-dimensional intermediate Jacobian has a unique theta-divisor singularity of multiplicity 3, unlike any product of curve Jacobians.

**How the definition helps.** Blowing up points or curves on a rational threefold only adds Jacobians of curves to J³(X), so a non-Jacobian intermediate Jacobian gives a clean birational obstruction to rationality (our own). The hard work is analyzing the Fano surface of lines on the cubic threefold to compute the singular locus of its theta divisor.

**Wikipedia:** [Cubic threefold](https://en.wikipedia.org/wiki/Cubic_threefold), [Intermediate Jacobian](https://en.wikipedia.org/wiki/Intermediate_Jacobian). It says: “Cubic threefolds are all unirational, but Clemens &amp; Griffiths (1972) used intermediate Jacobians to show that non-singular cubic threefolds are not rational. The space of lines on a non-singular cubic 3-fold is a Fano surface.”

**Sources:**

- Clemens and Griffiths, The intermediate Jacobian of the cubic threefold (1972)

### Holomorphic symplectic 2-forms equip compact Kähler manifolds with Sp(n) metrics

**Remember:** A closed nondegenerate holomorphic 2-form on a compact Kähler manifold guarantees a unique Sp(n) hyperkähler metric.

*True by definition.* Rank \#6050. MSC 14J42 (Holomorphic symplectic varieties, hyper-Kähler varieties), 53C26. arXiv math.AG, math.DG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A compact hyperkähler (irreducible holomorphic symplectic) manifold is a simply connected compact Kähler manifold M of dimension 2n carrying a unique (up to scaling) nondegenerate holomorphic 2-form Ω, equivalently a Riemannian metric with holonomy Sp(n).

**Problem.** By Yau's Calabi–Yau theorem and Beauville–Bogomolov theory, every compact Kähler holomorphically symplectic manifold admits a unique compatible hyperkähler metric per Kähler class and carries the canonical Beauville–Bogomolov–Fujiki quadratic form on H²(M, ℤ).

**How the definition helps.** Combining the real and imaginary parts of the holomorphic symplectic form Ω with a Ricci-flat Kähler metric automatically generates quaternionic complex structures I, J, K with Sp(n) holonomy (our own). The hard work is Yau's metric existence theorem and Fujiki–Beauville's proof that ∫ α<sup>2n</sup> = c · q(α)ⁿ.

**Wikipedia:** [Hyperkähler manifold](https://en.wikipedia.org/wiki/Hyperk%C3%A4hler_manifold). It says: “Conversely, Shing-Tung Yau's proof of the Calabi conjecture implies that a compact, Kähler, holomorphically symplectic manifold (M,I,Ω) is always equipped with a compatible hyperkähler metric. Such a metric is unique in a given Kähler class.”

**Sources:**

- Beauville, Variétés Kähleriennes dont la première classe de Chern est nulle (1983)

### Mori fiber spaces classify all uniruled 3-folds without minimal models

**Remember:** Ending κ = −∞ MMP at an extremal Fano contraction sorts uniruled 3-folds into Fanos, del Pezzo fibrations, and conic bundles.

*Makes the theorem clean to state or prove.* Rank \#12763. MSC 14J30 (3-folds), 14E30. arXiv math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A Mori fiber space is an extremal contraction f : X → Y with dim Y &lt; dim X, relative Picard number ρ(X/Y) = 1, and −K<sub>X</sub> relatively ample, so its general fiber is a Fano variety.

**Problem.** Every projective 3-fold with Kodaira dimension −∞ is birational to a Mori fiber space: a ℚ-Fano 3-fold (dim Y = 0), a del Pezzo fibration over a curve (dim Y = 1), or a conic bundle over a surface (dim Y = 2).

**How the definition helps.** Whenever K<sub>X</sub> fails to be nef and a contraction lowers dimension, relative Picard rank 1 isolates an irreducible building block whose general fiber is positively curved (our own). The hard work is running the minimal model program with flips and studying birational links (Sarkisov program) between distinct Mori fiber spaces.

**Wikipedia:** [Fano fibration](https://en.wikipedia.org/wiki/Fano_fibration). It says: “In algebraic geometry, a Fano fibration or Fano fiber space, named after Gino Fano, is a morphism of varieties whose general fiber is a Fano variety (in other words has ample anticanonical bundle) of positive dimension. The ones arising from extremal contractions in the minimal model program are called Mori fibrations or Mori fiber spaces (for Shigefumi Mori). They appear as standard forms for varieties without a minimal model.”

**Sources:**

- Kollár and Mori, Birational Geometry of Algebraic Varieties (1998)

### Hilbert schemes of points on K3 surfaces build higher-dim hyperkähler manifolds

**Remember:** Resolving Symⁿ(S) of a K3 surface via Hilbⁿ(S) builds a smooth 2n-dimensional compact hyperkähler manifold.

*True by definition.* Rank \#8289. MSC 14J42 (Holomorphic symplectic varieties, hyper-Kähler varieties), 14C05, 14J28. arXiv math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Hilbert scheme of n points Hilbⁿ(S) on a smooth projective surface S parametrizes 0-dimensional closed subschemes of length n on S, giving a crepant resolution of the symmetric product Symⁿ(S).

**Problem.** Beauville proved that for any K3 surface S and integer n ≥ 1, Hilbⁿ(S) is a smooth 2n-dimensional compact hyperkähler manifold (and the fiber over 0 of Hilb<sup>n+1</sup>(A) → A for an abelian surface gives generalized Kummer manifolds).

**How the definition helps.** Fogarty's smoothness theorem makes Hilbⁿ(S) smooth in dimension 2, and the symmetric-product symplectic form extends without zeros across the punctual Hilbert-Chow divisor (our own). The hard work is proving simple connectedness and verifying the holomorphic 2-form extends nondegenerately over the big diagonal.

**Wikipedia:** [Hyperkähler manifold](https://en.wikipedia.org/wiki/Hyperk%C3%A4hler_manifold). It says: “As was shown by Beauville, the Hilbert scheme of k points on a compact hyperkähler 4-manifold is a hyperkähler manifold of dimension 4k. This gives rise to two series of compact examples: Hilbert schemes of points on a K3 surface and generalized Kummer varieties.”

**Sources:**

- Beauville, Variétés Kähleriennes dont la première classe de Chern est nulle (1983)

### Smooth Fano n-folds form a bounded family in every dimension

**Remember:** Ample −K<sub>X</sub> caps minimal rational curves at −K·C ≤ n + 1, bounding smooth Fano n-folds into finitely many families.

*Makes the theorem clean to state or prove.* Rank \#9745. MSC 14J45 (Fano varieties), 14J40. arXiv math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A smooth Fano variety of dimension n is a smooth projective n-fold X whose anticanonical bundle −K<sub>X</sub> is ample; its boundedness means all such varieties over ℂ arise as fibers of finitely many algebraic families.

**Problem.** Kollár, Miyaoka, and Mori proved that in every dimension n over a characteristic-0 field, smooth Fano n-folds have bounded anticanonical degree (−K<sub>X</sub>)ⁿ and fall into only finitely many deformation families.

**How the definition helps.** Positive anticanonical curvature forces minimal rational curves through general points to have −K<sub>X</sub> · C ≤ n + 1, bounding the geometry of chains connecting any two points and hence (−K<sub>X</sub>)ⁿ (our own). The hard work is Mori's bend-and-break in characteristic p lifted back to characteristic 0 and Birkar's BAB theorem for singular Fanos.

**Wikipedia:** [Fano variety](https://en.wikipedia.org/wiki/Fano_variety). It says: “Kollár–Miyaoka–Mori also showed that the smooth Fano varieties of a given dimension over an algebraically closed field of characteristic zero form a bounded family, meaning that they are classified by the points of finitely many algebraic varieties. In particular, there are only finitely many deformation classes of Fano varieties of each dimension.”

**Sources:**

- Kollár, Miyaoka, and Mori, Rational connectedness and boundedness of Fano manifolds (1992)

### Reflexive lattice polytopes build mirror Calabi–Yau pairs by polar duality

**Remember:** Requiring a lattice polytope's polar dual P\* to be a lattice polytope makes dual toric hypersurfaces mirror pairs.

*True by definition.* Rank \#11166. MSC 14J33 (Mirror symmetry (algebro-geometric aspects)), 14M25, 52B20. arXiv math.AG, math.CO. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A d-dimensional convex lattice polytope P containing 0 in its interior is reflexive if its polar dual P\* = {u : ⟨u, v⟩ ≥ −1 for all v ∈ P} is also a lattice polytope.

**Problem.** Batyrev's theorem shows that crepant resolutions of anticanonical Calabi–Yau hypersurfaces in the toric varieties of dual reflexive polytopes P and P\* satisfy the mirror Hodge diamond swap h<sup>p,q</sup>(X<sub>P</sub>) = h<sup>d−1−p,q</sup>(X<sub>P\*</sub>).

**How the definition helps.** Polar duality reverses face lattices and satisfies (P\*)\* = P, turning the geometric mirror swap into an elementary combinatorial involution on lattice points (our own). The hard work is proving Batyrev's stringy Hodge number formula and classifying all 473,800,776 reflexive 4-polytopes.

**Wikipedia:** [Combinatorial mirror symmetry](https://en.wikipedia.org/wiki/Combinatorial_mirror_symmetry). It says: “A purely combinatorial approach to mirror symmetry was suggested by Victor Batyrev using the polar duality for d-dimensional convex polyhedra. In Batyrev's combinatorial approach to mirror symmetry the polar duality is applied to special d-dimensional convex lattice polytopes which are called reflexive polytopes.”

**Sources:**

- Batyrev, Dual polyhedra and mirror symmetry for Calabi–Yau hypersurfaces in toric varieties (1994)

### Semiorthogonal decompositions isolate the noncommutative K3 core of Dᵇ(X)

**Remember:** Peeling ⟨𝒪, 𝒪(1), 𝒪(2)⟩ off Dᵇ(X) extracts the Kuznetsov component, a 2-CY category governing cubic fourfolds.

*True by definition.* Rank \#12253. MSC 14J35 (4-folds), 14F08, 18G80. arXiv math.AG. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A semiorthogonal decomposition Dᵇ(X) = ⟨𝒜₁, …, 𝒜<sub>m</sub>⟩ divides a triangulated category into admissible subcategories with Hom(𝒜<sub>j</sub>, 𝒜<sub>i</sub>) = 0 for j &gt; i; an exceptional collection E₁, …, E<sub>k</sub> with Hom(E<sub>i</sub>, E<sub>i</sub>\[t\]) = k·δ<sub>t,0</sub> generates the simplest pieces.

**Problem.** Peeling off ⟨𝒪<sub>X</sub>, 𝒪<sub>X</sub>(1), 𝒪<sub>X</sub>(2)⟩ from Dᵇ(X) of a cubic fourfold leaves its Kuznetsov component 𝒜<sub>X</sub>, a 2-Calabi–Yau category that becomes equivalent to Dᵇ(S) of a K3 surface on Hassett's Hodge-special divisors.

**How the definition helps.** Requiring one-way orthogonality Hom(𝒜<sub>j</sub>, 𝒜<sub>i</sub>) = 0 rather than full direct sums lets non-trivial derived categories of Fano fourfolds factor into elementary pieces plus one geometric core (our own). The hard work is Kuznetsov's mutation calculus and Addington–Thomas's theorem comparing 𝒜<sub>X</sub> with Hodge theory.

**Wikipedia:** [Semiorthogonal decomposition](https://en.wikipedia.org/wiki/Semiorthogonal_decomposition). It says: “In mathematics, a semiorthogonal decomposition is a way to divide a triangulated category into simpler pieces. One way to produce a semiorthogonal decomposition is from an exceptional collection, a special sequence of objects in a triangulated category. For an algebraic variety X, it has been fruitful to study semiorthogonal decompositions of the bounded derived category of coherent sheaves, Db(X).”

**Sources:**

- Kuznetsov, Derived categories of cubic fourfolds (2010)

### The SYZ conjecture realizes mirror symmetry as dual Lagrangian torus fibrations

**Remember:** Fibering a Calabi–Yau by special Lagrangian tori builds its mirror geometrically by fiberwise dualizing each torus.

*Makes the theorem clean to state or prove.* Rank \#9956. MSC 14J81 (Relationships between surfaces, higher-dimensional varieties, and physics), 14J33, 53C38. arXiv math.AG, math.SG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A special Lagrangian torus fibration on a Calabi–Yau n-fold X is a map X → B whose smooth fibers are compact n-tori calibrated by Re(Ω); the Strominger–Yau–Zaslow (SYZ) conjecture proposes that mirror manifolds carry dual such fibrations over the same base.

**Problem.** In the semi-flat limit (and for abelian varieties and elliptically fibered K3 surfaces), fiberwise dualization T ↦ T̂ = H¹(T, ℝ/ℤ) geometrically explains mirror symmetry as T-duality and guides Gross–Siebert's tropical mirror construction.

**How the definition helps.** Dualizing torus fibers over a common integral affine base turns abstract mirror symmetry into explicit fiberwise Fourier–Mukai / Pontryagin duality (our own). The hard work is incorporating quantum disk-instanton corrections across the singular discriminant locus in B.

**Wikipedia:** [SYZ conjecture](https://en.wikipedia.org/wiki/SYZ_conjecture). It says: “The important geometric feature of a pair of Lagrangian torus fibrations X,X̂→B which encodes mirror symmetry is the dual torus fibres of the fibration. Given a Lagrangian torus T⊂X, the dual torus is given by the Jacobian variety of T, denoted T̂=Jac(T).”

**Sources:**

- Strominger, Yau, and Zaslow, Mirror symmetry is T-duality (1996)

### Cubic fourfold period domains mirror K3 surfaces and govern rationality

**Remember:** A cubic fourfold's middle Hodge numbers (0,1,21,1,0) mirror a K3 surface, tying its moduli and rationality to K3s.

*Makes the theorem clean to state or prove.* Rank \#13429. MSC 14J35 (4-folds), 14J70, 14E08. arXiv math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A cubic fourfold is a smooth degree-3 hypersurface X ⊂ ℙ⁵, whose primitive middle cohomology H⁴<sub>prim</sub>(X, ℤ) carries a Hodge structure of K3 type with h<sup>3,1</sup> = 1 and h<sup>2,2</sup><sub>prim</sub> = 20.

**Problem.** Voisin's Global Torelli theorem and Laza–Looijenga's period isomorphism identify the GIT and K-moduli compactifications of cubic fourfolds with an arithmetic ball quotient, while very general cubic fourfolds are irrational.

**How the definition helps.** Reading H⁴(X, ℤ) as a shifted K3 lattice puts cubic fourfolds into the exact lattice-theoretic period machinery of K3 surfaces, stratifying special cubic fourfolds by Hassett divisors (our own). The hard work is Voisin's Torelli proof via the Fano variety of lines and the rationality/irrationality theory.

**Wikipedia:** [Cubic fourfold](https://en.wikipedia.org/wiki/Cubic_fourfold). It says: “In algebraic geometry, a cubic fourfold is a degree 3 hypersurface of dimension 4 in 5-dimensional projective space. Using geometric invariant theory (GIT), Radu Laza constructed a compactification of cubic fourfolds with ADE singularities (including all smooth cubic fourfolds). He further showed that this compactification is isomorphic, via the period map, to Looijenga's compactification”

**Sources:**

- Hassett, Special cubic fourfolds (2000)

### Conic bundles turn 3-fold rationality into Brauer classes and Prym varieties

**Remember:** Fibering a variety by plane conics X² + aXY + bY² = P(T) encodes rationality in a Brauer symbol and discriminant Prym.

*Makes the theorem clean to state or prove.* Rank \#13053. MSC 14J30 (3-folds), 14E08, 14M20. arXiv math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A conic bundle is a flat morphism X → S whose general fiber is a smooth plane conic (a genus-0 curve), locally modeled by a ternary quadratic form over the base function field.

**Problem.** A conic bundle over a curve corresponds to a quaternion class in H²(k(S), ℤ/2), and for a standard conic bundle threefold over ℙ² its intermediate Jacobian is the Prym variety of the discriminant curve, detecting irrationality when the discriminant has high degree.

**How the definition helps.** Viewing the generic fiber as a conic over the base function field translates global rationality directly into a Brauer symbol and discriminant double-cover geometry (our own). The hard work is Beauville's identification of the intermediate Jacobian with the Prym variety and Sarkisov's rationality bound.

**Wikipedia:** [Conic bundle](https://en.wikipedia.org/wiki/Conic_bundle). It says: “In algebraic geometry, a conic bundle is an algebraic variety that appears as a solution to a Cartesian equation of the form: X2+aXY+bY2=P(T). It can be associated with the symbol (a,P) in the second Galois cohomology of the field k through an isomorphism.”

**Sources:**

- Beauville, Variétés de Prym et jacobiennes intermédiaires (1977)

### F-theory encodes string gauge groups as Kodaira fibers of elliptic Calabi–Yau 4-folds

**Remember:** Encoding the IIB coupling τ in an elliptic fiber turns 7-brane gauge groups into Kodaira fibers on a CY 4-fold.

*Makes the theorem clean to state or prove.* Rank \#11616. MSC 14J81 (Relationships between surfaces, higher-dimensional varieties, and physics), 14J27, 81T30. arXiv hep-th, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** An F-theory compactification is a non-perturbative Type IIB string vacuum defined by an elliptically fibered Calabi–Yau manifold (especially a Calabi–Yau fourfold) whose elliptic fiber modulus τ encodes the varying complexified string coupling.

**Problem.** F-theory translates physical SL₂(ℤ) duality, 7-brane locations, and non-abelian ADE gauge algebras directly into the algebraic geometry of singular Kodaira fibers and Mordell–Weil groups of elliptically fibered Calabi–Yau varieties.

**How the definition helps.** Geometrizing a multi-valued SL₂(ℤ)-varying coupling τ into the complex structure of an auxiliary torus fiber turns monodromy singularities into ordinary algebraic geometry (our own). The hard work is resolving singular Weierstrass fourfolds crepantly and matching matter spectra with intersection numbers.

**Wikipedia:** [F-theory](https://en.wikipedia.org/wiki/F-theory). It says: “The new vacua described by F-theory were discovered by Vafa and allowed string theorists to construct new realistic vacua — in the form of F-theory compactified on elliptically fibered Calabi–Yau four-folds. More generally, one can compactify F-theory on an elliptically fibered manifold (elliptic fibration), i.e. a fiber bundle whose fiber is a two-dimensional torus (also called an elliptic curve).”

**Sources:**

- Vafa, Evidence for F-theory (1996)

### Clifford multiplication by a positive plane builds Kuga–Satake varieties

**Remember:** Left multiplication by e₁e₂ for a positive 2-plane defines J² = −1 on the Clifford algebra, producing Kuga–Satake tori.

*True by definition. Confidence: medium.* Rank \#12416. MSC 14J28 (K3 surfaces and Enriques surfaces), 11G18, 15A66. arXiv math.AG, math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let V be a rational vector space with a quadratic form q of signature (2, n): over ℝ it has 2 plus signs and n minus signs. Let X be the set of oriented planes P in V ⊗ ℝ on which q is positive definite. It is a complex manifold of dimension n. The orthogonal Shimura variety belongs to X and to the group GSpin(V), an extension of the special orthogonal group of q by the scalars. A point P of X is the same as a Hodge structure of weight 2 on V in which the part of type (2, 0) is the line spanned by e₁ + ie₂, for an oriented orthonormal basis e₁, e₂ of P. The second cohomology of a K3 surface, cut down by a polarization, gives such a structure with n = 19. The Clifford algebra C(V) is the algebra generated by V with the relations v·v = q(v). It has dimension 2<sup>n+2</sup>. For a point P, put J = e₁e₂ in C(V ⊗ ℝ). For a lattice L in V, the Kuga–Satake variety of P is the quotient of C(V ⊗ ℝ) by the ring generated by L, with the complex structure of left multiplication by J. Kuga and Satake used the even part C⁺(V), spanned by products of an even number of vectors; it gives a variety of half the dimension, and the full algebra gives a variety isogenous to the square of it.

**Problem.** The element J satisfies J² = −1, and it does not depend on the choice of the oriented orthonormal basis of P. So the Kuga–Satake variety is a complex torus of dimension 2<sup>n+1</sup>, and it is an abelian variety (Kuga and Satake, 1967). The construction embeds the datum of GSpin(V) in the Siegel datum of the vector space C(V), so the orthogonal Shimura variety is of Hodge type. For a polarized K3 surface it gives an abelian variety of dimension 2<sup>20</sup>.

**How the definition helps.** The relations of the Clifford algebra give e₁e₂ = −e₂e₁ and e₁² = e₂² = 1. So J² = e₁e₂e₁e₂ = −e₁²e₂² = −1, in one line. A rotation of the basis by an angle θ multiplies e₁e₂ by cos²θ + sin²θ = 1, so J depends only on P (our own). Left multiplication by an element g of GSpin(V) commutes with right multiplication and takes the complex structure of P to the complex structure of the plane gP, so the construction respects the group (our own). The work is the polarization: one needs an alternating form on C(V), built from the trace and a fixed element of C(V), and its positivity uses the signature (2, n) (our own). The construction goes through the Hodge structure, not through equations, so it is hard to control over number fields and modulo primes. Deligne did this and used the Kuga–Satake variety to prove the Weil conjectures for K3 surfaces from the known case of abelian varieties.

**Paper or page:** [Kuga-Satake varieties and the Hodge conjecture](https://arxiv.org/abs/math/9903146). It says: “Kuga-Satake varieties are abelian varieties associated to certain weight two Hodge structures, for example the second cohomology group of a K3 surface.”

**Sources:**

- [M. Kuga and I. Satake, Abelian varieties attached to polarized K3-surfaces, Mathematische Annalen 169 (1967), 239–242](https://doi.org/10.1007/BF01399540)
- [P. Deligne, La conjecture de Weil pour les surfaces K3, Inventiones Mathematicae 15 (1972), 206–226](https://doi.org/10.1007/BF01404126)

### Saturation of the trivial lattice recovers elliptic surface torsion sections

**Remember:** Taking all Néron–Severi classes with a positive multiple in the trivial lattice T isolates torsion sections as T<sup>sat</sup>/T.

*True by definition.* Rank \#13239. MSC 14J27 (Elliptic surfaces, elliptic or Calabi-Yau fibrations), 14J28. arXiv math.AG, math.NT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** On a projective complex elliptic K3 surface, the Néron–Severi group is the group of divisor classes modulo algebraic equivalence. Let T be its subgroup generated by the zero section and every fiber component. The saturation of T consists of all classes D such that mD belongs to T for some positive integer m.

**Problem.** The sections of finite order form a group isomorphic to the saturation of T modulo T.

**How the definition helps.** Shioda’s theorem identifies the group of sections with Néron–Severi classes modulo T. A class in that quotient has finite order exactly when a positive multiple lies in T, that is, when it lies in the saturation (our own explanation).

**Paper or page:** [Elliptic fibrations on toric K3 hypersurfaces and mirror symmetry derived from Fano polytopes](https://arxiv.org/abs/2208.01465v2). It says: “Let MW(π, O)ₜₒᵣ be the torsion part of MW(π, O). Then, MW(π, O)ₜₒᵣ ≃ T̂/T.”

**Sources:** none listed.

### On an elliptic surface, rational points become sections inside Néron–Severi

**Remember:** Turning generic-fiber points into surface sections embeds Mordell–Weil in NS(S)/T, proving finite generation.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13119. MSC 14J27 (Elliptic surfaces, elliptic or Calabi-Yau fibrations), 11G05, 14C22. arXiv math.AG, math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** An elliptic surface π: S → C is a smooth projective surface whose generic fiber is an elliptic curve E over k(C) with a chosen zero section.

**Problem.** Shioda–Tate formula: when π has a singular fiber, E(k(C)) ≅ NS(S)/T (modulo vertical components and zero section), proving E(k(C)) is finitely generated.

**How the definition helps.** The surface turns a point into a curve (our own account, after Shioda). A K-point of E is a morphism Spec K → S over C. The curve C is smooth and π is proper, so the valuative criterion extends this morphism to a section, whose image is a divisor on S. In the other direction, a divisor on S restricts to a divisor on E, and the group law of E adds up its points. This gives a map from NS(S) onto E(K), and Shioda proved that its kernel is T. The theorem of the base, which holds the work, says that NS(S) is finitely generated. The singular fibre excludes the product E₀ × C of a fixed elliptic curve E₀ with C; there E(K) contains E₀(k), which is not finitely generated.

**Wikipedia:** [Elliptic surface](https://en.wikipedia.org/wiki/Elliptic_surface). It says: “In mathematics, an elliptic surface is a surface that has an elliptic fibration, in other words a proper morphism with connected fibers to an algebraic curve such that almost all fibers are smooth curves of genus 1.”

**Paper or page:** [Numerical equivalence of ℝ-divisors and Shioda-Tate formula for arithmetic varieties](https://arxiv.org/abs/2010.16134). It says: “We give a formula that relates the dimension of the first Arakelov-Chow vector space of X with the Mordell-Weil rank of the Albanese variety of X<sub>K</sub> and the rank of the Néron-Severi group of X<sub>K</sub>. This is a higher dimensional and arithmetic version of the classical Shioda-Tate formula for elliptic surfaces.”

**Sources:**

- [M. Schütt and T. Shioda, Elliptic surfaces, in: Algebraic Geometry in East Asia – Seoul 2008, Advanced Studies in Pure Mathematics 60, Mathematical Society of Japan, 2010](https://doi.org/10.2969/aspm/06010051)

### Mordell–Lang classifies intersections of subvarieties with finite-rank subgroups

**Remember:** Testing V against a finite-rank subgroup Γ ⊂ A unifies Faltings and Manin–Mumford into a finite union of cosets.

*Makes the theorem clean to state or prove.* Rank \#8983. MSC 14K12 (Subvarieties of abelian varieties), 11G30, 14G05. arXiv math.AG, math.NT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A subgroup Γ of a complex abelian (or semi-abelian) variety A has finite rank if Γ ⊗\_ℤ ℚ is a finite-dimensional ℚ-vector space (containing both finitely generated subgroups and the full torsion subgroup).

**Problem.** The Mordell–Lang theorem (Faltings, Vojta, Hindry, McQuillan) proves that for any subvariety V ⊂ A and finite-rank subgroup Γ ⊂ A in characteristic 0, the Zariski closure of V ∩ Γ is a finite union of translates of algebraic subgroups of A.

**How the definition helps.** Formulating the ambient subgroup as finite-rank rather than merely finitely generated or torsion captures both Mordell's conjecture and Manin–Mumford in one unified coset statement (our own). The hard work is Faltings's Diophantine approximation on abelian varieties and Hindry–McQuillan's reduction from finite rank to finitely generated.

**Wikipedia:** [Faltings' theorem](https://en.wikipedia.org/wiki/Faltings%27_theorem). It says: “Because of the Mordell–Weil theorem, Faltings' theorem can be reformulated as a statement about the intersection of a curve C with a finitely generated subgroup Γ of an abelian variety A. Generalizing by replacing A by a semiabelian variety, C by an arbitrary subvariety of A, and Γ by an arbitrary finite-rank subgroup of A leads to the Mordell–Lang conjecture, which was proved in 1995 by McQuillan”

**Sources:**

- Faltings, The general case of S. Lang's conjecture (1994)

### Torsion cosets classify all subvarieties with Zariski-dense torsion points

**Remember:** Torsion cosets x + B are the exact irreducible subvarieties of an abelian variety with Zariski-dense torsion points.

*Makes the theorem clean to state or prove.* Rank \#9645. MSC 14K12 (Subvarieties of abelian varieties), 11G10. arXiv math.AG, math.NT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A torsion coset in an abelian variety A is a translate x + B of an abelian subvariety B ⊂ A by a torsion point x ∈ A<sub>tors</sub>.

**Problem.** Raynaud's theorem (the Manin–Mumford conjecture) states that over a field of characteristic 0, an irreducible subvariety V ⊂ A has a Zariski-dense set of torsion points if and only if V is a torsion coset; in particular a genus g ≥ 2 curve meets Jac(C)<sub>tors</sub> in only finitely many points.

**How the definition helps.** Isolating torsion cosets names the exact obvious sources of infinitely many torsion points, allowing a clean if-and-only-if structure theorem for all subvarieties (our own). The hard work is Raynaud's p-adic reduction and Frobenius-lifting proof (or Ullmo–Zhang's Arakelov equidistribution).

**Wikipedia:** [Bogomolov conjecture](https://en.wikipedia.org/wiki/Bogomolov_conjecture). It says: “More generally, in the spirit of the Bombieri–Lang conjecture, one may ask when does an irreducible subvariety V of an abelian variety A have a Zariski dense set of torsion points. The Manin–Mumford conjecture asserts that this occurs if and only if V is a torsion coset, that is, V is of the form x+B where B is an abelian subvariety of A and x a torsion point of A.”

**Sources:**

- Raynaud, Courbes sur une variété abélienne et points de torsion (1983)

### Complex multiplication abelian varieties realize Kronecker's Jugendtraum

**Remember:** Having a 2g-dimensional commutative algebra in End⁰(A) makes torsion values generate abelian extensions of CM-fields.

*Makes the theorem clean to state or prove.* Rank \#5215. MSC 14K22 (Complex multiplication and abelian varieties), 11G15. arXiv math.NT, math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** An abelian variety A of dimension g has complex multiplication (CM) if End⁰(A) contains a commutative semisimple ℚ-algebra of degree 2g (so its action on Lie(A) splits into 1-dimensional eigenspaces, defining a CM-type).

**Problem.** The Main Theorem of Complex Multiplication (Shimura–Taniyama) explicitly describes the Galois action on torsion points of CM abelian varieties via the reflex norm, generating abelian extensions of imaginary quadratic fields and CM-fields.

**How the definition helps.** Having a full 2g-dimensional commutative endomorphism algebra forces the Galois action on Tate modules to commute with it and therefore lie in the idele class group of the CM-field (our own). The hard work is Shimura–Taniyama's reciprocity law relating Frobenius reduction to the reflex norm.

**Wikipedia:** [Complex multiplication](https://en.wikipedia.org/wiki/Complex_multiplication). It says: “There is also the higher-dimensional complex multiplication theory of abelian varieties A having enough endomorphisms in a certain precise sense, roughly that the action on the tangent space at the identity element of A is a direct sum of one-dimensional modules. Kronecker first postulated that the values of elliptic functions at torsion points should be enough to generate all abelian extensions for imaginary quadratic fields”

**Sources:**

- Shimura and Taniyama, Complex Multiplication of Abelian Varieties (1961)

### Poincaré bundles make Fourier–Mukai turn convolution into tensor product

**Remember:** Using the Poincaré bundle on A × A<sup>∨</sup> as kernel turns Pontryagin convolution on Dᵇ(A) into tensor product.

*True by definition.* Rank \#12617. MSC 14K05 (Algebraic theory of abelian varieties), 14F08. arXiv math.AG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The dual abelian variety Â parametrizes the line bundles L on A with m\*L ≅ p\*L ⊗ q\*L, for the group law m and the projections p, q. The Poincaré bundle P on A × Â is the universal family. The Pontryagin product of F and G is the convolution F ∗ G = Rm\_\*(F ⊠ G).

**Problem.** Mukai's Fourier transform is S(F) = Rπ̂\_\*(π\*F ⊗ P), where π and π̂ are the projections from A × Â. It satisfies S(F ∗ G) ≅ S(F) ⊗ S(G) for objects F and G of Dᵇ(A), so it turns convolution into tensor product.

**How the definition helps.** The defining property of the line bundles in Â, with the seesaw principle, gives (m × 1)\*P ≅ P₁₃ ⊗ P₂₃ on A × A × Â (our own). The projection formula and flat base change then write both sides as one push-forward from A × A × Â (our own). The work moves into constructing Â and P, and into Mukai's theorem that S is an equivalence.

**Wikipedia:** [Dual abelian variety](https://en.wikipedia.org/wiki/Dual_abelian_variety), [Fourier–Mukai transform](https://en.wikipedia.org/wiki/Fourier%E2%80%93Mukai_transform). It says: “We define Pic⁰(A) ⊂ Pic(A) to be the subgroup of the Picard group consisting of line bundles L such that m\*L ≅ p\*L ⊗ q\*L, where m, p, q are the multiplication and projection maps”

**Sources:**

- [Shigeru Mukai, Duality between D(X) and D(X̂) with its application to Picard sheaves, Nagoya Mathematical Journal 81 (1981) 153–175](https://doi.org/10.1017/S002776300001922X)

### Mumford's Heisenberg theta group makes H⁰(A, L) its unique irreducible module

**Remember:** Lifting K(L) translations to bundle automorphisms builds a Heisenberg group whose unique weight-1 irrep is H⁰(A, L).

*True by definition.* Rank \#5207. MSC 14K25 (Theta functions and abelian varieties), 14K05. arXiv math.AG, math.RT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an ample line bundle L on an abelian variety A, Mumford's theta group 𝒢(L) is the central extension 1 → 𝔾ₘ → 𝒢(L) → K(L) → 0 of pairs (x, φ) lifting translation t<sub>x</sub> to an isomorphism L → t<sub>x</sub>\*L, whose commutator is a nondegenerate Weil pairing making it a finite Heisenberg group.

**Problem.** By the algebraic Stone–von Neumann theorem (Mumford), 𝒢(L) has a unique irreducible representation of weight 1—namely H⁰(A, L)—forcing dim H⁰(A, L) = √\|K(L)\| and yielding canonical quadratic theta relations for projective embeddings.

**How the definition helps.** Keeping the central 𝔾ₘ-scaling phase alongside translations reveals a Heisenberg symmetry group whose representation theory rigidly determines the dimension and basis of theta functions (our own). The hard work is verifying nondegeneracy of the commutator pairing and deducing Mumford's equations defining A in projective space.

**Wikipedia:** [Theta representation](https://en.wikipedia.org/wiki/Theta_representation), [Heisenberg group](https://en.wikipedia.org/wiki/Heisenberg_group). It says: “In mathematics, the theta representation is a particular representation of the Heisenberg group of quantum mechanics. It gains its name from the fact that the Jacobi theta function is invariant under the action of a discrete subgroup of the Heisenberg group. The representation was popularized by David Mumford.”

**Sources:**

- Mumford, On the equations defining abelian varieties I (1966)

### Unipotent inertia on T\_ℓA characterizes semi-abelian reduction

**Remember:** Testing whether inertia acts unipotently on ℓ-adic Tate modules detects semi-abelian reduction purely from Galois action.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11086. MSC 14K15 (Arithmetic ground fields for abelian varieties), 11G10, 11F80. arXiv math.AG, math.NT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let R be a henselian discrete valuation ring with fraction field K and residue field k of characteristic p ≥ 0, and let A be an abelian variety over K. A has semi-abelian reduction if the identity component of the special fibre of its Néron model, the smooth group scheme of finite type over R with generic fibre A to which morphisms from smooth R-schemes extend, is an extension of an abelian variety by a torus. For a prime ℓ ≠ p, the inertia group I (the part of the Galois group of K that fixes the maximal unramified extension) acts on the Tate module T<sub>ℓ</sub>A, the inverse limit of the groups of points of order dividing ℓⁿ. σ acts unipotently if a power of σ − 1 is zero.

**Problem.** A has semi-abelian reduction exactly when every element of I acts unipotently on T<sub>ℓ</sub>A, and then (σ − 1)² = 0 for every σ in I. Examples: on the Tate module of a Tate curve, inertia acts through matrices with rows (1, c) and (0, 1). On that of y² = x³ + p over ℚₚ with p ≥ 5, which has additive reduction, inertia acts through a nontrivial finite group.

**How the definition helps.** The definition lets Galois theory test a property of a group scheme, and the proof is hard (our own summary of SGA 7; the quote states the criterion). One direction is a count from two results. First, T<sub>ℓ</sub>(A)<sup>I</sup> is the Tate module of the special fibre of the Néron model, of rank 2a + t for abelian rank a and toric rank t. Second, Grothendieck's orthogonality theorem: under the Weil pairing with the Tate module of the dual abelian variety, the toric part of T<sub>ℓ</sub>(A)<sup>I</sup> is the part orthogonal to the fixed part of the dual. If dim A = a + t, a count of ranks puts this orthogonal part inside T<sub>ℓ</sub>(A)<sup>I</sup>. The quotient by it is dual to a fixed part, so I acts trivially on it, and (σ − 1)² = 0. The converse is the harder direction.

**Paper or page:** [A. Silverberg and Yu. G. Zarhin, Subgroups of inertia groups arising from abelian varieties](https://arxiv.org/abs/alg-geom/9706002). It says: “X has semistable reduction at v if and only if ℐ<sub>v</sub> acts unipotently on V<sub>ℓ</sub>(X).”

**Sources:**

- [A. Grothendieck, with M. Raynaud and D. S. Rim, Groupes de monodromie en géométrie algébrique (SGA 7 I), Lecture Notes in Mathematics 288, Springer, 1972](https://doi.org/10.1007/BFb0068688)
- [S. Bosch, W. Lütkebohmert and M. Raynaud, Néron Models, Ergebnisse der Mathematik und ihrer Grenzgebiete (3) 21, Springer, 1990](https://doi.org/10.1007/978-3-642-51438-8)

### Symplectic level structure turns Siegel modular varieties into ℚ-varieties

**Remember:** Adding symplectic level N ≥ 3 kills automorphisms, turning principally polarized moduli A<sub>g,N</sub> into a ℚ-variety.

*True by definition.* Rank \#7667. MSC 14K10 (Algebraic moduli of abelian varieties, classification), 11G18, 14G35. arXiv math.AG, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Fix integers g ≥ 1 and N ≥ 3. The Siegel modular variety A<sub>g,N</sub> is the moduli space of triples (A, λ, α). Here A is an abelian variety of dimension g. The principal polarization λ is an isomorphism from A to its dual abelian variety that comes from an ample line bundle. The level N structure α is an isomorphism from (ℤ/N)<sup>2g</sup> to the group A\[N\] of points that N kills, and it must take the standard alternating form to the Weil pairing for some choice of a primitive Nth root of unity. The other definition is analytic: the quotient Γ(N)\\ℍ<sub>g</sub>. Here the Siegel upper half-space ℍ<sub>g</sub> is the set of symmetric g × g complex matrices with positive definite imaginary part, and Γ(N) is the group of matrices in Sp<sub>2g</sub>(ℤ) that are congruent to the identity modulo N.

**Problem.** The moduli space A<sub>g,N</sub> is a smooth quasi-projective variety over ℚ of dimension g(g+1)/2 (Mumford). Its complex points form a disjoint union of φ(N) copies of Γ(N)\\ℍ<sub>g</sub>. They are also the points of the Shimura variety of the similitude group GSp<sub>2g</sub> at the level of the matrices with entries in the profinite integers that are congruent to the identity modulo N. For g = 1 this is the modular curve of full level N.

**How the definition helps.** The moduli problem speaks only of abelian varieties, polarizations and points of order N. These make sense over every field of characteristic 0. So the space that solves the problem is defined over ℚ by definition, and a point with coordinates in a number field F is a triple defined over F (our own). The analytic quotient is only a complex manifold. To find equations over ℚ for it directly, one needs modular forms with rational Fourier coefficients (our own). The dimension is the number of entries of a symmetric matrix. The work is in three theorems. Mumford's geometric invariant theory shows that the moduli space exists as a quasi-projective variety. For N ≥ 3 a triple has no automorphism except the identity, so the space carries a universal family. Deformation theory shows that the space is smooth, because the deformations of a principally polarized abelian variety form a smooth space of dimension g(g+1)/2. The classical theory of period matrices identifies the complex points with the analytic quotients.

**Wikipedia:** [Siegel modular variety](https://en.wikipedia.org/wiki/Siegel_modular_variety), [Moduli of abelian varieties](https://en.wikipedia.org/wiki/Moduli_of_abelian_varieties). It says: “The Siegel modular variety A<sub>g</sub>(n), which parametrize principally polarized abelian varieties of dimension g with a level n-structure, arises as the quotient of the Siegel upper half-space by the action of the principal congruence subgroup of level n of a symplectic group.”

**Sources:**

- [D. Mumford, J. Fogarty and F. Kirwan, Geometric Invariant Theory, 3rd edition, Ergebnisse der Mathematik und ihrer Grenzgebiete 34, Springer, 1994](https://doi.org/10.1007/978-3-642-57916-5)
- [C. L. Siegel, Symplectic geometry, American Journal of Mathematics 65 (1943), 1–86](https://doi.org/10.2307/2371774)

### Luna's slice theorem models reductive quotients étale-locally by stabilizers

**Remember:** An étale G<sub>x</sub>-slice W at a closed orbit models X locally as G ×<sup>G<sub>x</sub></sup> W and X//G locally as W//G<sub>x</sub>.

*Makes the theorem clean to state or prove.* Rank \#12795. MSC 14L30 (Group actions on varieties or schemes (quotients)), 14L24, 14R20. arXiv math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a reductive group G acting on an affine variety X in characteristic 0 and a point x with closed orbit, an étale slice is a locally closed G<sub>x</sub>-invariant affine subvariety W ∋ x such that the induced map G ×<sup>G<sub>x</sub></sup> W → X is étale with affine saturated image.

**Problem.** Luna's slice theorem guarantees an étale slice at every closed orbit of a reductive group action in char 0, reducing local smoothness, singularities, and quotient fibers of X//G to the linear action of the reductive stabilizer G<sub>x</sub> on the normal space.

**How the definition helps.** Replacing Zariski open neighborhoods (which are too coarse for group actions) with étale G-saturated neighborhoods gives an algebraic analogue of the differentiable slice theorem (our own). The hard work is Matsushima's theorem showing G<sub>x</sub> is reductive and lifting a G<sub>x</sub>-equivariant normal slice.

**Wikipedia:** [Luna's slice theorem](https://en.wikipedia.org/wiki/Luna%27s_slice_theorem). It says: “In mathematics, Luna's slice theorem, introduced by Luna (1973), describes the local behavior of an action of a reductive algebraic group on an affine variety. It is an analogue in algebraic geometry of the theorem that a compact Lie group acting on a smooth manifold X has a slice at each point x, in other words a subvariety W such that X looks locally like G×Gx W.”

**Sources:**

- Luna, Slices étales (1973)

### Tate's theorem matches p-divisible group maps with Galois-equivariant maps

**Remember:** Packaging A\[pⁿ\] into a p-divisible group over a mixed-char complete DVR makes Hom(G, H) equal Galois maps on Tate modules.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12471. MSC 14L05 (Formal groups, p-divisible groups), 14L15, 11G10. arXiv math.AG, math.NT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A p-divisible group (Barsotti–Tate group) of height h over a scheme S is a chain G₁ ⊂ G₂ ⊂ ⋯ of commutative finite locally free group schemes over S, where the functions on Gₙ have rank p<sup>nh</sup> and Gₙ is the kernel of multiplication by pⁿ on Gₙ₊₁. Examples: the constant groups ℤ/pⁿ and the groups of pⁿ-th roots of unity, of height 1, and the pⁿ-torsion of an abelian scheme of relative dimension g, of height 2g. Over a field K of characteristic 0, the Tate module T(G), the inverse limit of the groups Gₙ(K̄), is a free ℤₚ-module of rank h, on which Gal(K̄/K) acts.

**Problem.** Tate's theorem: let R be a complete discrete valuation ring with fraction field K of characteristic 0 and perfect residue field of characteristic p. Let G and H be p-divisible groups over R. Then every homomorphism G<sub>K</sub> → H<sub>K</sub> of the generic fibres extends uniquely to a homomorphism G → H. So the homomorphisms G → H are the ℤₚ-linear maps T(G<sub>K</sub>) → T(H<sub>K</sub>) that commute with Gal(K̄/K). This fails for single finite flat group schemes: over ℤₚ\[ζ\], with ζ a primitive p-th root of unity, ℤ/p and μₚ have isomorphic generic fibres but are not isomorphic.

**How the definition helps.** The definition makes the statement possible: it joins all the levels Gₙ in one object. In the example, 1 ↦ ζ is an isomorphism ℤ/p → μₚ over K, and its inverse does not extend: μₚ is connected over R, and ℤ/p is a disjoint union of copies of Spec R (our own check). The ramification index here is p − 1; below p − 1 the generic fibre determines the maps (our own remark, after Raynaud). Uniqueness is easy: Gₙ is flat over R, so its generic fibre is dense. Existence is hard: Tate shows that T(G<sub>K</sub>) determines the dimension of G, which fixes the discriminant of each Gₙ, and a generic isomorphism with equal discriminants is an isomorphism (our own summary).

**Wikipedia:** [Barsotti–Tate group](https://en.wikipedia.org/wiki/Barsotti%E2%80%93Tate_group). It says: “Take Gₙ to be the subgroup scheme of elements of order pⁿ of an abelian variety. This is a p-divisible group of height 2d where d is the dimension of the Abelian variety.”

**Paper or page:** [Boundedness results for finite flat group schemes over discrete valuation rings of mixed characteristic](https://arxiv.org/abs/0911.2474). It says: “As an application we obtain a new proof of an extension theorem for homomorphisms of truncated Barsotti–Tate groups which strengthens Tate's extension theorem for homomorphisms of p-divisible groups.”

**Sources:**

- [J. T. Tate, p-divisible groups, in: Proceedings of a Conference on Local Fields (Driebergen, 1966), Springer, 1967, 158–183](https://doi.org/10.1007/978-3-642-87942-5_12)
- [S. S. Shatz, Group schemes, formal groups, and p-divisible groups, in: G. Cornell and J. H. Silverman (editors), Arithmetic Geometry, Springer, 1986, 29–78](https://doi.org/10.1007/978-1-4613-8655-1_3)

### Betti-number h-vectors make unimodality a consequence of hard Lefschetz

**Remember:** Reading a simplicial polytope's h-vector as toric Betti numbers makes unimodality immediate from hard Lefschetz.

*True by definition.* Rank \#8709. MSC 14M25 (Toric varieties, Newton polyhedra, Okounkov bodies), 52B05, 52B20. arXiv math.AG, math.CO. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a rational simplicial polytope with projective toric variety X, the h-vector entry hₖ is the dimension of the degree-2k rational cohomology of X. The usual definition computes hₖ from the face numbers, which gives no reason for inequalities.

**Problem.** The h-vector of a simplicial n-polytope rises weakly up to its middle entry: h₀ ≤ h₁ ≤ … up to index ⌊n/2⌋. This is part of the necessity half of the g-theorem.

**How the definition helps.** The h-vector rises because, by hard Lefschetz, a hyperplane class maps each even degree below the middle injectively into the next (our own). Moving the vertices slightly makes any simplicial polytope rational with the same faces, so rationality costs nothing (our own). The work went into hard Lefschetz for this mildly singular variety and into reading its Betti numbers off the polytope (our own).

**Wikipedia:** [Dehn–Sommerville equations](https://en.wikipedia.org/wiki/Dehn%E2%80%93Sommerville_equations). It says: “Richard Stanley gave an interpretation of the components of the h-vector of a simplicial convex polytope P in terms of the projective toric variety X associated with (the dual of) P.”

**Sources:**

- [R. P. Stanley, The number of faces of a simplicial convex polytope, Advances in Mathematics 35 (1980) 236–238](https://doi.org/10.1016/0001-8708(80)90050-X)

### Character varieties identify representations whose conjugation orbit closures meet

**Remember:** Identifying conjugation orbits whose closures intersect builds the affine GIT moduli of semisimple representations.

*True by definition.* Rank \#8310. MSC 14M35 (Character varieties), 14L24, 57M05. arXiv math.AG, math.GT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a finitely generated group π and a reductive algebraic group G acting on Hom(π, G) by conjugation, the G-character variety is the GIT quotient ℜ(π, G) = Hom(π, G)//G, whose points are equivalence classes of homomorphisms identifying two representations whenever their conjugation orbit closures intersect.

**Problem.** Every equivalence class in ℜ(π, G) contains a unique closed orbit corresponding to a completely reducible (semisimple) representation, making ℜ(π, G) an affine algebraic variety (the Betti moduli space in nonabelian Hodge theory) parametrized by trace functions.

**How the definition helps.** The naive orbit space Hom(π, G)/G is non-Hausdorff whenever reducible representations degenerate into semisimple ones; collapsing intersecting orbit closures is the weakest equivalence relation restoring separatedness and affine algebraic structure (our own). The hard work is Hilbert–Mumford stability and Procesi's theorem that traces of words generate the invariant ring.

**Wikipedia:** [Character variety](https://en.wikipedia.org/wiki/Character_variety). It says: “More precisely, G acts on Hom(π, G) by conjugation, and two homomorphisms are defined to be equivalent (denoted ∼) if and only if their orbit closures intersect. This is the weakest equivalence relation on the set of conjugation orbits, Hom(π, G)/G, that yields a Hausdorff space.”

**Sources:**

- A. Lubotzky and A. R. Magid, Varieties of Representations of Finitely Generated Groups, Mem. AMS (1985)

### Finitely generated Cox rings characterize Mori dream spaces as torus GIT quotients

**Remember:** Gathering all line-bundle sections into a finitely generated Cox ring turns Mori chambers into torus GIT quotients.

*True by definition.* Rank \#12279. MSC 14M25 (Toric varieties, Newton polyhedra, Okounkov bodies), 14E30, 14L24. arXiv math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Cox ring (total coordinate ring) of a projective variety X with finitely generated free class group is the direct sum Cox(X) = ⨁<sub>L ∈ Pic(X)</sub> H⁰(X, L). A Mori dream space is a projective variety whose Cox ring is finitely generated (equivalently, whose effective cone decomposes into finitely many Mori chambers).

**Problem.** Hu and Keel proved that a normal projective variety is a Mori dream space if and only if its Cox ring is finitely generated, in which case X and all its small ℚ-factorial modifications arise as GIT quotients of Spec(Cox(X)) by the Néron–Severi torus.

**How the definition helps.** Gathering all line bundles simultaneously into one multigraded ring generalizes the homogeneous coordinate ring of ℙⁿ and of toric varieties, making variation of GIT polarization execute the entire minimal model program for every divisor automatically (our own). The hard work is proving that finite generation of Cox(X) is equivalent to polyhedrality and chamber decomposition of the effective cone.

**Wikipedia:** [Cox ring](https://en.wikipedia.org/wiki/Cox_ring), [Mori dream space](https://en.wikipedia.org/wiki/Mori_dream_space). It says: “In algebraic geometry, a Cox ring (or total coordinate ring) is a sort of universal homogeneous coordinate ring for a projective variety, and is (roughly speaking) a direct sum of the spaces of sections of all isomorphism classes of line bundles.”

**Sources:**

- Y. Hu and S. Keel, Mori dream spaces and GIT, Michigan Math. J. (2000)

### Newton–Okounkov bodies turn asymptotic divisor volumes into Euclidean convex volumes

**Remember:** Valuation vectors of a linear series build a convex Okounkov body whose volume equals the divisor's volume.

*Makes the theorem clean to state or prove.* Rank \#13314. MSC 14M25 (Toric varieties, Newton polyhedra, Okounkov bodies), 14C20. arXiv math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Given a big divisor (or graded linear series) on an n-dimensional variety and a full-rank valuation (e.g., from a flag of subvarieties), its Newton–Okounkov body Δ(D) ⊂ ℝⁿ is the closed convex hull of the rescaled value semigroup of sections of mD as m → ∞.

**Problem.** For any big divisor D on a projective n-fold, the Euclidean volume of its Newton–Okounkov body satisfies vol(D) = n! · Vol<sub>ℝⁿ</sub>(Δ(D)), reducing Hodge-index and Brunn–Minkowski inequalities for divisors to convex geometry (Lazarsfeld–Mustață; Kaveh–Khovanskii).

**How the definition helps.** Generalizing the Newton polytope of a toric variety via an arbitrary valuation semigroup converts arbitrary projective linear series into convex bodies where Brunn–Minkowski applies verbatim (our own). The hard work is Khovanskii's asymptotic lattice-point theorem for non-finitely-generated semigroups.

**Wikipedia:** [Newton–Okounkov body](https://en.wikipedia.org/wiki/Newton%E2%80%93Okounkov_body). It says: “In algebraic geometry, a Newton–Okounkov body, also called an Okounkov body, is a convex body in Euclidean space associated to a divisor (or more generally a linear system) on a variety. The convex geometry of a Newton–Okounkov body encodes (asymptotic) information about the geometry of the variety and the divisor.”

**Sources:**

- R. Lazarsfeld and M. Mustață, Convex bodies associated to linear series, Ann. Sci. ÉNS (2009)

### An open Borel orbit defines spherical varieties across toric and symmetric spaces

**Remember:** One dense Borel orbit forces finitely many B-orbits and makes projective spherical varieties Mori dream spaces.

*True by definition.* Rank \#11641. MSC 14M27 (Compactifications; symmetric and spherical varieties), 20G15, 32M12. arXiv math.AG, math.RT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Given a reductive algebraic group G and a Borel subgroup B ⊂ G, a spherical variety is a normal G-variety admitting a dense open B-orbit—simultaneously generalizing toric varieties (G = B = T), flag varieties (G/P), and symmetric spaces.

**Problem.** Every spherical variety has only finitely many B-orbits (Brion–Vinberg), its equivariant embeddings are classified combinatorially by colored fans (Luna–Vust theory), and every projective spherical variety is a Mori dream space.

**How the definition helps.** A single open Borel orbit forces the coordinate ring of any affine spherical variety to be multiplicity-free as a G-representation, turning representation-theoretic invariants into convex cones and colored fans just like toric varieties (our own). The hard work is Luna's classification of spherical subgroups via homogeneous spherical data.

**Wikipedia:** [Spherical variety](https://en.wikipedia.org/wiki/Spherical_variety). It says: “In algebraic geometry, given a reductive algebraic group G and a Borel subgroup B, a spherical variety is a G-variety with an open dense B-orbit. Examples are flag varieties, symmetric spaces and (affine or projective) toric varieties. A projective spherical variety is a Mori dream space. Spherical embeddings are classified by so-called colored fans.”

**Sources:**

- D. Luna, Variétés sphériques de type A, Publ. Math. IHÉS (2001)

### Toroidal embeddings localize compactifications to toric models for semistability

**Remember:** Modeling U ↪︎ X étale-locally on torus-in-toric embeddings reduces semistable reduction to fan subdivisions.

*True by definition.* Rank \#13408. MSC 14M27 (Compactifications; symmetric and spherical varieties), 14M25, 14E15. arXiv math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A toroidal embedding U ↪︎ X is an open immersion of algebraic varieties that is étale-locally (or formally) isomorphic at every point to the inclusion of the dense torus T into an affine toric variety X\_σ.

**Problem.** Kempf, Knudsen, Mumford, and Saint-Donat proved that every family of complex algebraic varieties over a curve admits semistable reduction after finite base change by translating birational modifications of toroidal embeddings into subdivisions of conical polyhedral complexes.

**How the definition helps.** Keeping only the local monomial structure of toric varieties drops the global torus action while preserving the exact dictionary between boundary blowups and polyhedral subdivisions (our own). The hard work is constructing a global barycentric-style subdivision of the conical polyhedral complex that makes all cone multiplicities equal to 1.

**Wikipedia:** [Toroidal embedding](https://en.wikipedia.org/wiki/Toroidal_embedding). It says: “In algebraic geometry, a toroidal embedding is an open embedding of algebraic varieties that locally looks like the embedding of the open torus into a toric variety. The notion was introduced by Mumford to prove the existence of semistable reductions of algebraic varieties over one-dimensional bases.”

**Sources:**

- G. Kempf, F. Knudsen, D. Mumford, and B. Saint-Donat, Toroidal Embeddings I, LNM 339 (1973)

### The totally nonnegative Grassmannian is a closed ball cut into positroid cells

**Remember:** Requiring all Plücker minors to share a sign cuts Gr<sub>≥0</sub>(k, n) into open-ball positroid cells forming a ball.

*Makes the theorem clean to state or prove.* Rank \#11758. MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 15B48, 05E14. arXiv math.CO, math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A k-dimensional subspace of ℝⁿ is the row space of a k × n matrix of rank k. Its Plücker coordinates are the k × k minors of the matrix; another matrix for the same subspace multiplies them all by one nonzero number. The totally nonnegative Grassmannian Gr<sub>≥0</sub>(k, n), or positive Grassmannian, is the set of subspaces whose Plücker coordinates can all be made ≥ 0 at once. A positroid cell is the set of its points whose positive coordinates are a given set. For k = 1 the space is a simplex, and the cells are its open faces.

**Problem.** Each nonempty positroid cell is homeomorphic to an open ball (Postnikov). The whole space Gr<sub>≥0</sub>(k, n) is homeomorphic to a closed ball of dimension k(n − k) (Galashin, Karp and Lam). For example Gr<sub>≥0</sub>(2, 4) has 33 cells: 6, 12, 10, 4 and 1 of dimensions 0, 1, 2, 3 and 4, and 6 − 12 + 10 − 4 + 1 = 1 is the Euler characteristic of a ball.

**How the definition helps.** For k = 1 the theorem is the simplex with its open faces. Gr(2, 4) is the set of points of projective 5-space with p₁₃p₂₄ = p₁₂p₃₄ + p₁₄p₂₃. A set of coordinates is a cell exactly when this equation has a solution positive on the set and 0 off it, and 33 sets pass (our own count). The work is large. Postnikov parametrised each cell by positive weights on a planar network. Galashin, Karp and Lam used a flow from the cyclic shift of the columns that moves the space into its interior and contracts it to a point, which forces a closed ball (our own summary).

**Paper or page:** [The totally nonnegative Grassmannian is a ball](https://arxiv.org/abs/1707.02010). It says: “We prove that three spaces of importance in topological combinatorics are homeomorphic to closed balls: the totally nonnegative Grassmannian, the compactification of the space of electrical networks, and the cyclically symmetric amplituhedron.”

**Sources:**

- [A. Postnikov, Total positivity, Grassmannians, and networks, arXiv:math/0609764 (2006)](https://arxiv.org/abs/math/0609764)
- [P. Galashin, S. N. Karp and T. Lam, The totally nonnegative Grassmannian is a ball, Advances in Mathematics 397 (2022), 108123](https://doi.org/10.1016/j.aim.2021.108123)

### Wonderful compactifications close symmetric spaces with smooth orbit closures

**Remember:** Compactifying G/G<sup>σ</sup> so every orbit closure is smooth with normal crossings classifies symmetric degenerations.

*True by definition.* Rank \#13409. MSC 14M27 (Compactifications; symmetric and spherical varieties), 14M17. arXiv math.AG, math.RT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A wonderful compactification of a G-variety is a smooth projective G-equivariant compactification whose boundary is a strict normal-crossings divisor such that the G-orbit closures are precisely the intersections of boundary components (hence every orbit closure is smooth).

**Problem.** De Concini and Procesi proved that every adjoint symmetric variety G/G<sup>σ</sup> (including any adjoint group G ≅ (G × G)/G) admits a canonical wonderful compactification, unifying spaces of complete quadrics and complete collineations.

**How the definition helps.** Requiring orbit closures to be exact intersections of smooth normal-crossings boundary divisors removes excess degenerations and ensures transverse intersections for enumerative problems on symmetric spaces (our own). The hard work is constructing the compactification equivariantly via closures in Grassmannians of Lie subalgebras or projective representations.

**Wikipedia:** [Wonderful compactification](https://en.wikipedia.org/wiki/Wonderful_compactification). It says: “In algebraic group theory, a wonderful compactification of a variety acted on by an algebraic group G is a G-equivariant compactification such that the closure of each orbit is smooth. Corrado de Concini and Claudio Procesi (1983) constructed a wonderful compactification of any symmetric variety given by a quotient G/G<sup>σ</sup>.”

**Sources:**

- C. De Concini and C. Procesi, Complete symmetric varieties, Invariant Theory, LNM 996 (1983)

### The dot action centered at −ρ makes Borel–Weil–Bott one formula

**Remember:** Shifting Weyl reflections by ρ locates the single nonzero cohomology group of any line bundle on G/B.

*Makes the theorem clean to state or prove.* Rank \#8208. MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 22E46, 17B56. arXiv math.RT, math.AG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let G be a complex semisimple group with Borel subgroup B and Weyl group W. The dot action of W on weights is w·λ = w(λ+ρ) − ρ, where ρ is half the sum of the positive roots. It is the usual reflection action moved so that its center is −ρ.

**Problem.** For an integral weight λ, the line bundle L(λ) on G/B from the character −λ of B has no cohomology if λ+ρ lies on a reflecting wall. Otherwise a unique w makes w·λ dominant, and the only cohomology is the dual irreducible module of highest weight w·λ, in degree ℓ(w), the length of w.

**How the definition helps.** With the dot action, the two cases become one test: either a dot reflection fixes λ, or one Weyl element moves λ by the dot action to a dominant weight. Without it, the statement needs a list of shifted chambers. Bott’s computation, or Demazure’s short proof, supplies the cohomology.

**Wikipedia:** [Borel–Weil–Bott theorem](https://en.wikipedia.org/wiki/Borel%E2%80%93Weil%E2%80%93Bott_theorem). It says: “For any integral weight λ and w in the Weyl group W, we set w\*λ := w(λ+ρ)−ρ, where ρ denotes the half-sum of positive roots of G.”

**Sources:**

- [R. Bott, Homogeneous vector bundles, Ann. of Math. 66 (1957) 203–248](https://doi.org/10.2307/1969996)

### The Bott–Samelson resolution turns singular Schubert varieties into smooth ℙ¹-towers

**Remember:** Iterating minimal parabolic ℙ¹-bundles along a reduced Weyl word resolves every singular Schubert variety smoothly.

*True by definition.* Rank \#13178. MSC 14M15 (Grassmannians, Schubert varieties, flag manifolds), 14E15. arXiv math.AG, math.RT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** For a reduced expression w = s<sub>i<sub>1</sub></sub> ⋯ s<sub>i\_ℓ</sub> in the Weyl group, the Bott–Samelson variety is the iterated quotient P<sub>i<sub>1</sub></sub> ×<sup>B</sup> P<sub>i<sub>2</sub></sub> ×<sup>B</sup> ⋯ ×<sup>B</sup> P<sub>i\_ℓ</sub>/B, a smooth tower of ℙ¹-bundles mapping birationally onto the Schubert variety X<sub>w</sub> ⊂ G/B.

**Problem.** The Bott–Samelson morphism is a canonical B-equivariant resolution of singularities of X<sub>w</sub>, proving via Frobenius splitting or Demazure operators that all Schubert varieties are normal, Cohen–Macaulay, and have rational singularities.

**How the definition helps.** Factoring a Weyl word into simple reflections splits a potentially singular Schubert variety into a sequence of elementary ℙ¹-fibrations whose cohomology and pushforwards compute inductively step by step (our own). The hard work is Demazure's and Ramanathan's proof that higher direct images of 𝒪 vanish under the resolution.

**Wikipedia:** [Bott–Samelson resolution](https://en.wikipedia.org/wiki/Bott%E2%80%93Samelson_resolution). It says: “In algebraic geometry, the Bott–Samelson resolution of a Schubert variety is a resolution of singularities. It was introduced by Bott &amp; Samelson (1958) in the context of compact Lie groups. The algebraic formulation is independently due to Hansen (1973) and Demazure (1974).”

**Sources:**

- M. Demazure, Désingularisation des variétés de Schubert généralisées, Ann. Sci. ÉNS (1974)

### The Berezinian replaces the determinant to define supervariety canonical sheaves

**Remember:** Defining Ber = det(A − BD⁻¹C)/det(D) restores multiplicativity and defines canonical sheaves for superintegration.

*True by definition.* Rank \#12765. MSC 14M30 (Supervarieties), 15A75. arXiv math.AG, math-ph. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Berezinian (or superdeterminant) of an invertible even block supermatrix \[\[A, B\], \[C, D\]\] is Ber = det(A − BD⁻¹C) · det(D)⁻¹. The Berezinian sheaf Ber(X) of a supervariety transforms by the Berezinian of coordinate-change super-Jacobians.

**Problem.** The Berezinian is multiplicative on invertible supermatrices, supplies the correct change-of-variables Jacobian for Berezin integration on supermanifolds, and serves as the dualizing/canonical line bundle in Serre duality for algebraic supervarieties.

**How the definition helps.** Because integration over odd variables behaves like differentiation (transforming inversely to even differentials), ordinary determinants fail; putting det(D) in the denominator compensates the opposite odd scaling and restores multiplicativity (our own). The hard work is proving Ber(XY) = Ber(X)Ber(Y) via block LDU factorization over supercommutative rings.

**Wikipedia:** [Berezinian](https://en.wikipedia.org/wiki/Berezinian). It says: “In mathematics and theoretical physics, the Berezinian or superdeterminant is a generalization of the determinant to the case of supermatrices. The Berezinian plays a role analogous to the determinant when considering coordinate changes for integration on a supermanifold.”

**Sources:**

- P. Deligne and J. W. Morgan, Notes on Supersymmetry, Quantum Fields and Strings, AMS (1999)

### The Horrocks–Mumford bundle builds codimension-2 abelian surfaces in ℙ⁴

**Remember:** One Heisenberg-invariant rank-2 bundle on ℙ⁴ cuts out smooth degree-10 abelian surfaces as section zero loci.

*Makes the theorem clean to state or prove.* Rank \#13517. MSC 14M07 (Low codimension problems in algebraic geometry), 14F06. arXiv math.AG. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The Horrocks–Mumford bundle is an indecomposable rank-2 algebraic vector bundle F on ℙ⁴ with c₁(F) = 5 and c₂(F) = 10, built via a monad invariant under the Heisenberg group of level 5. The zero locus of a general global section of F is a smooth codimension-2 subvariety of ℙ⁴.

**Problem.** The zero sets of general sections of the Horrocks–Mumford bundle are smooth degree-10 abelian surfaces in ℙ⁴—the celebrated counterexample showing that non-complete-intersection smooth codimension-2 surfaces exist in ℙ⁴ (unlike Hartshorne's conjecture for ℙⁿ, n ≥ 6).

**How the definition helps.** By the Serre correspondence, codimension-2 subcanonical subvarieties of ℙ⁴ are literally zero loci of rank-2 vector bundles, so constructing one indecomposable bundle with det F = 𝒪(5) automatically constructs abelian surfaces with trivial canonical bundle by adjunction (our own). The hard work is finding the exact Heisenberg-equivariant monad whose cohomology is locally free.

**Wikipedia:** [Horrocks–Mumford bundle](https://en.wikipedia.org/wiki/Horrocks%E2%80%93Mumford_bundle). It says: “In algebraic geometry, the Horrocks–Mumford bundle is an indecomposable rank 2 vector bundle on 4-dimensional projective space ℙ⁴ introduced by Geoffrey Horrocks and David Mumford (1973). The zero sets of sections of the Horrocks–Mumford bundle are abelian surfaces of degree 10, called Horrocks–Mumford surfaces.”

**Sources:**

- G. Horrocks and D. Mumford, A rank 2 vector bundle on P⁴ with 15,000 symmetries, Topology (1973)

### Scorza varieties isolate every extremal low-codimension secant exception

**Remember:** Defining k-Scorza varieties by maximal dimension with defective (k−1)-secant variety classifies all Zak exceptions.

*Rules out counterexamples.* Rank \#13524. MSC 14M07 (Low codimension problems in algebraic geometry), 14N07. arXiv math.AG. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A k-Scorza variety is a smooth nondegenerate projective variety X ⊂ ℙᴺ of maximal possible dimension among those whose (k−1)-th secant variety fails to fill ℙᴺ. For k = 2 these are the Severi varieties of dimension n in ℙ<sup>3n/2+2</sup> admitting an isomorphic projection to a hyperplane.

**Problem.** Zak's classification theorem proves there are only four complex Severi varieties (dimensions 2, 4, 8, 16: the Veronese surface, Segre ℙ² × ℙ², Grassmannian Gr(2, 6), and the Cayley plane E₆/P₁), corresponding to the four normed division algebras.

**How the definition helps.** Pinning down the exact boundary dimension where secant defectivity can survive turns low-codimension embedding obstructions into a rigid classification problem (our own). The hard work is Zak's theorem on tangencies and the Jordan-algebra geometry forcing only four solutions.

**Wikipedia:** [Scorza variety](https://en.wikipedia.org/wiki/Scorza_variety). It says: “In algebraic geometry, a k-Scorza variety is a smooth projective variety, of maximal dimension among those whose k−1 secant varieties are not the whole of projective space. Scorza varieties were introduced and classified by Zak (1993), who named them after Gaetano Scorza. The special case of 2-Scorza varieties are sometimes called Severi varieties.”

**Sources:**

- F. L. Zak, Tangents and Secants of Algebraic Varieties, AMS (1993)

### One generating function of ψ-class integrals makes Witten's conjecture statable

**Remember:** Packaging all-genus ψ-class integrals into one free energy F makes exp(F) a tau function of the KdV hierarchy.

*Makes the theorem clean to state or prove.* Rank \#8590. MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14H10, 37K10. arXiv math.AG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** Witten's free energy F is the generating function of all intersection numbers of ψ-classes on the moduli spaces of stable curves, in all genera. The ψ-class at a marked point is the first Chern class of the line of cotangent vectors there.

**Problem.** The function exp F is a tau function of the KdV hierarchy, a classical family of integrable differential equations; Kontsevich proved this. Together with the string equation, this determines every intersection number from ⟨τ₀³⟩ = 1.

**How the definition helps.** With all numbers in one function, the whole family of recursions becomes a single classical integrable hierarchy (our own). The string and dilaton equations become simple linear differential equations for F (our own). The work went into Kontsevich's proof with ribbon graphs and a matrix integral (our own).

**Wikipedia:** [Witten conjecture](https://en.wikipedia.org/wiki/Witten_conjecture). It says: “Witten's conjecture states that the partition function Z = exp F is a τ-function for the KdV hierarchy”

**Sources:**

- [M. Kontsevich, Intersection theory on the moduli space of curves and the matrix Airy function, Comm. Math. Phys. 147 (1992) 1–23](https://doi.org/10.1007/BF02099526)

### Automorphism-weighted Hurwitz numbers equal Hodge integrals via the ELSV formula

**Remember:** Weighting branched sphere covers by 1/\|Aut\| equates combinatorial Hurwitz numbers with Hodge integrals (ELSV).

*Makes the theorem clean to state or prove.* Rank \#9192. MSC 14N10 (Enumerative problems (combinatorial problems) in algebraic geometry), 14H10, 14N35. arXiv math.AG, math.CO. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A simple Hurwitz number h<sub>g; μ</sub> counts branched coverings of ℙ¹ by connected genus-g curves with one specified ramification profile μ = (μ₁, …, μₙ) over ∞ and simple ramifications elsewhere, each cover weighted by 1/\|Aut\|.

**Problem.** The ELSV formula expresses simple Hurwitz numbers as explicit combinatorial factors times linear Hodge integrals ∫\_{M̄<sub>g,n</sub>} (1 − λ₁ + ⋯ ± λ<sub>g</sub>) / ∏ (1 − μᵢψᵢ), yielding new proofs of Witten's conjecture and the λ<sub>g</sub>-conjecture.

**How the definition helps.** Dividing each cover by its automorphism count makes Hurwitz numbers stacky degrees of the Lyashko–Looijenga / branch morphism, so virtual localization on spaces of relative maps reduces the count directly to Hodge classes on M̄<sub>g,n</sub> (our own). The hard work is Graber–Vakil's virtual localization calculation matching the combinatorial prefactors.

**Wikipedia:** [ELSV formula](https://en.wikipedia.org/wiki/ELSV_formula). It says: “In mathematics, the ELSV formula, named after its four authors Torsten Ekedahl, Sergei Lando, Michael Shapiro, Alek Vainshtein, is an equality between a Hurwitz number (counting ramified coverings of the sphere) and an integral over the moduli space of stable curves. Several fundamental results in the intersection theory of moduli spaces of curves can be deduced from the ELSV formula, including the Witten conjecture.”

**Sources:**

- T. Ekedahl, S. Lando, M. Shapiro, and A. Vainshtein, Hurwitz numbers and intersections on moduli spaces of curves, Invent. Math. (2001)

### Cohomological field theories let semisimple theories be rebuilt from genus zero

**Remember:** Axiomatizing gluing-compatible classes across all M̄<sub>g,n</sub> lets Givental–Teleman reconstruct semisimple theories.

*Makes the theorem clean to state or prove.* Rank \#11340. MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45, 14H10. arXiv math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A cohomological field theory on a vector space V with a pairing assigns classes to the moduli spaces of stable curves of every genus. The classes must be symmetric and compatible with the maps that glue curves at nodes. It is semisimple when its genus-zero product is semisimple.

**Problem.** Every homogeneous semisimple cohomological field theory is determined by its genus-zero part, through Givental's translation and R-matrix actions (Teleman). So the higher-genus Gromov–Witten invariants of projective spaces are determined by genus-zero data.

**How the definition helps.** The axioms ask only for compatibility with gluing, so Givental's group acts on all such theories (our own). Teleman showed that this action is free and transitive, so every target with semisimple quantum cohomology is covered (our own). The work went into Teleman's proof, which uses the Madsen–Weiss theorem on the stable cohomology of moduli of curves (our own).

**Paper or page:** [Relations on $\\overline M<sub>g,n</sub>$ via equivariant Gromov-Witten theory of $\\mathbb P<sup>1$</sup>](https://arxiv.org/abs/1509.08421v3), [Shifted Witten classes and topological recursion](https://arxiv.org/abs/2203.16523v2). It says: “In cohomology, the R-matrix action is free and transitive on the space of semisimple CohFTs based on a given Frobenius algebra.”

**Sources:**

- [M. Kontsevich and Yu. Manin, Gromov–Witten classes, quantum cohomology, and enumerative geometry, Comm. Math. Phys. 164 (1994) 525–562](https://doi.org/10.1007/BF02101490)
- [C. Teleman, The structure of 2D semi-simple field theories, Invent. Math. 188 (2012) 525–588](https://doi.org/10.1007/s00222-011-0352-5)

### Virtual fundamental classes make curve counts deformation-invariant

**Remember:** Intersecting the normal cone with a perfect obstruction theory puts curve counts in the expected dimension.

*Makes the theorem clean to state or prove.* Rank \#12222. MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14D23. arXiv math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Algebraic Gromov–Witten invariants are integrals against the virtual fundamental class of the moduli space of stable maps. This class lives in the expected dimension and is built from a perfect obstruction theory that varies well in families.

**Problem.** Gromov–Witten invariants of a smooth projective variety stay constant in smooth families. For example, the genus-zero degree-one invariant of every smooth quintic threefold is 2875, the number of lines on a general quintic.

**How the definition helps.** A family of targets has a relative obstruction theory whose virtual class restricts to each fibre's class, so the integrals are constant (our own). Actual counts can jump: the Fermat quintic has infinitely many lines, yet its invariant is still 2875 (our own). The work went into constructing virtual classes and proving their compatibility with base change (our own).

**Wikipedia:** [Gromov–Witten invariant](https://en.wikipedia.org/wiki/Gromov%E2%80%93Witten_invariant). It says: “However, the major advantage that GW invariants have over the classical enumerative counts is that they are invariant under deformations of the complex structure of the target.”

**Sources:**

- [K. Behrend and B. Fantechi, The intrinsic normal cone, Invent. Math. 128 (1997) 45–88](https://doi.org/10.1007/s002220050136)

### Double-point interpolation solves the generic polynomial Waring problem

**Remember:** Terracini duality turns symmetric Waring rank into double-point interpolation, solved by Alexander–Hirschowitz.

*Makes the theorem clean to state or prove.* Rank \#12994. MSC 14N07 (Secant varieties, tensor rank, varieties of sums of powers), 14C20. arXiv math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A homogeneous polynomial of degree d vanishes to order at least 2 at a collection X of k double points in ℙⁿ if both the polynomial and all its first partial derivatives vanish at each point of X, dual via Terracini's lemma to hyperplanes containing tangent spaces of the Veronese variety.

**Problem.** The Alexander–Hirschowitz theorem proves that k general double points in ℙⁿ impose independent conditions on degree-d forms (so the k-th secant variety of the d-th Veronese has expected dimension) for all (n, d, k) except d = 2 and four sporadic cases: (2,4,5), (3,4,9), (4,3,7), and (4,4,14).

**How the definition helps.** Translating sums of d-th powers of linear forms into interpolation of double points turns an additive algebraic problem into linear-system cohomology on blown-up projective spaces (our own). The hard work is the delicate Horace-method induction on n and d handling every low-degree exception.

**Wikipedia:** [Alexander–Hirschowitz theorem](https://en.wikipedia.org/wiki/Alexander%E2%80%93Hirschowitz_theorem). It says: “The Alexander–Hirschowitz theorem states that a general collection X of k double points in the projective space ℙⁿ over an algebraically closed field of characteristic zero imposes independent conditions on homogenous polynomials of degree d in the hypersurface through X, with several previously known exceptions. It is related to the version of the Waring's problem stated for polynomials.”

**Sources:**

- J. Alexander and A. Hirschowitz, Polynomial interpolation in several variables, J. Alg. Geom. (1995)

### Gopakumar–Vafa invariants strip multiple covers so integrality becomes statable

**Remember:** Subtracting universal 1/k³ multiple-cover terms from rational Gromov–Witten invariants yields integer curve counts.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12201. MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 53D45, 14J32. arXiv math.AG, math.SG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Gopakumar–Vafa invariants are defined from Gromov–Witten invariants by removing the known contributions of multiple covers and of ghost handles through one fixed universal formula. In genus zero this is the multiple-cover formula, which gives a degree-k cover of a rigid curve the weight 1/k³.

**Problem.** Gopakumar–Vafa invariants are integers, although Gromov–Witten invariants are only rational. Ionel and Parker proved this in all genera for symplectic Calabi–Yau threefolds, and in genus zero for semi-positive targets.

**How the definition helps.** The definition strips the multiple-cover contributions off by a fixed formula, so integrality is a clean statement about what remains (our own). The removed fractions are the Aspinwall–Morrison terms 1/k³ (our own). The work went into Ionel and Parker's cluster decomposition of the moduli spaces (our own).

**Paper or page:** [Integrality of genus zero Gopakumar-Vafa type invariants of semi-positive varieties](https://arxiv.org/abs/2312.01413v2). It says: “Let X be a semi-positive variety and γᵢ ∈ H<sup>2\*</sup>(X;Z) be cohomology classes with even degree. The invariants GV\_β(γ₁,…,γₙ) are integers.”

**Sources:**

- [E.-N. Ionel and T. H. Parker, The Gopakumar–Vafa formula for symplectic manifolds, Ann. of Math. 187 (2018) 1–64](https://doi.org/10.4007/annals.2018.187.1.1)

### The wonderful model of the braid arrangement is M̄<sub>0,n</sub>

**Remember:** Blowing up irreducible arrangement flats replaces the braid complement with the smooth moduli space M̄<sub>0,n</sub>.

*True by definition. Confidence: medium.* Rank \#12384. MSC 14N20 (Configurations and arrangements of linear subspaces), 52C35, 14H10. arXiv math.AG, math.CO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Take finitely many hyperplanes through 0 in a complex vector space V, meeting only in 0, and let M be the set of points of the projective space ℙ(V) on none of them. A flat is an intersection of some of the hyperplanes. It is irreducible if the linear forms of the hyperplanes through it cannot be split into two nonempty groups whose spans meet only in 0. The wonderful model of De Concini and Procesi is the closure of the image of M in ℙ(V) times the spaces ℙ(V/G), over the irreducible flats G ≠ 0. Equivalently, blow up ℙ(V) along the irreducible flats in order of dimension, points first.

**Problem.** The wonderful model is a smooth projective variety that contains M as an open set. The rest is a divisor with normal crossings, with one smooth component for each irreducible flat G ≠ 0 (De Concini and Procesi). For the hyperplanes x<sub>i</sub> = x<sub>j</sub> in ℂⁿ modulo the constant vectors, with n ≥ 3, the model is the moduli space M̄<sub>0,n+1</sub> of stable curves of genus 0 with n + 1 marked points. For n = 4 it is ℙ² blown up at the 4 points where three of the 6 lines meet, with 6 + 4 = 10 boundary curves.

**How the definition helps.** A closed subset of a product of projective spaces is compact, so the definition gives a compactification at once. The factor ℙ(V/G) records the direction in which a point leaves the flat G (our own remark). The work is the proof that the closure is smooth with normal crossings. For n = 4, the 3 points where only two lines meet are reducible flats, so they are not blown up. A point of M is a list of n distinct numbers up to shift and scaling, that is, n + 1 distinct points of the projective line with the last one at ∞ (our own summary).

**Paper or page:** [On models of the braid arrangement and their hidden symmetries](https://arxiv.org/abs/1406.1304). It says: “The De Concini-Procesi wonderful models of the braid arrangement of type A<sub>n−1</sub> are equipped with a natural S<sub>n</sub> action, but only the minimal model admits an 'hidden' symmetry, i.e. an action of S<sub>n+1</sub> that comes from its moduli space interpretation.”

**Sources:**

- [C. De Concini and C. Procesi, Wonderful models of subspace arrangements, Selecta Math. (N.S.) 1 (1995), 459–494](https://doi.org/10.1007/BF01589496)

### A quadratic Euler number counts the 27 lines on a cubic surface as 15⟨1⟩ + 12⟨−1⟩

**Remember:** Summing local 𝔸¹-degrees in GW(k) gives a quadratic Euler count refining 27 complex lines into 15⟨1⟩ + 12⟨−1⟩.

*Makes the theorem clean to state or prove.* Rank \#13219. MSC 14N15 (Classical problems, Schubert calculus), 14F42, 14J26. arXiv math.AG, math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let k be a field of characteristic not 2, and let ⟨a⟩ be the rank one form axy. Let E be a vector bundle of rank r on a smooth proper variety X of dimension r over k. E is relatively oriented if det E ⊗ ω<sub>X</sub> is the square of a line bundle, where ω<sub>X</sub> is the canonical bundle. Then each isolated zero of a section σ has a local index in the Grothendieck–Witt ring GW(k): the local 𝔸¹-degree of σ in local coordinates, traced down to k when the zero is not a rational point. The Euler number of E is the sum of the local indices. Under a mild condition on sections, which Kass and Wickelgren verify for cubic surfaces, it does not depend on σ. It is the degree of the Euler class of E in the Chow–Witt group of X.

**Problem.** (Kass and Wickelgren) Let X be a smooth cubic surface in ℙ³ over a field k of characteristic not 2. Each line ℓ is defined over a field k(ℓ), which is automatically separable over k. Each line has a type ⟨D⟩ with D in k(ℓ)<sup>×</sup>/squares: D = 1 if the two fixed points of a natural involution of ℓ are defined over k(ℓ), and otherwise k(ℓ)(√D) is the field of definition of the fixed points. Then the sum over the lines of the trace from k(ℓ) to k of ⟨D⟩ equals 15⟨1⟩ + 12⟨−1⟩ in GW(k). Over ℂ the rank gives 27 lines. Over ℝ the signature gives Segre's count: the real hyperbolic lines outnumber the real elliptic lines by 3.

**How the definition helps.** A cubic form f gives a section of the bundle E = Sym³S<sup>∨</sup> of cubic forms on lines, over the Grassmannian of lines in ℙ³, which has dimension 4. The zeros of this section are the lines on X, and E is relatively oriented, so the weighted count is its Euler number. The definition makes the answer independent of X, so one cubic surface computes it for all (our own). The work went into two steps: identifying the local index at ℓ with the type ⟨D⟩, which is the geometric heart of the paper, and computing the Euler number of E once. Over ℝ, a pair of complex conjugate lines contributes a trace form of signature 0, and a real line of type ⟨D⟩ contributes the sign of D, so only real lines count (our own check).

**Paper or page:** [An Arithmetic Count of the Lines on a Smooth Cubic Surface](https://arxiv.org/abs/1708.01175). It says: “We give an arithmetic count of the lines on a smooth cubic surface over an arbitrary field k, generalizing the counts that over ℂ there are 27 lines, and over ℝ the number of hyperbolic lines minus the number of elliptic lines is 3.”

**Sources:**

- [J. L. Kass and K. Wickelgren, An arithmetic count of the lines on a smooth cubic surface, Compositio Mathematica 157 (2021) 677–709](https://doi.org/10.1112/S0010437X20007691)
- [J. Barge and F. Morel, Groupe de Chow des cycles orientés et classe d'Euler des fibrés vectoriels, Comptes Rendus de l'Académie des Sciences, Série I 330 (2000) 287–290](https://doi.org/10.1016/S0764-4442(00)00158-0)

### Seshadri constants measure local jet separation of ample line bundles at a point

**Remember:** Measuring blowup nefness ε(L; x) = inf (L·C)/mult<sub>x</sub>(C) quantifies local positivity and states Nagata's conjecture.

*Makes the theorem clean to state or prove.* Rank \#12984. MSC 14N30 (Adjunction problems), 14C20. arXiv math.AG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Seshadri constant ε(L; x) of an ample line bundle L at a smooth point x ∈ X is the supremum of real t ≥ 0 such that π\*L − tE is nef on the blowup π : Bl<sub>x</sub> X → X, equivalently inf<sub>C ∋ x</sub> (L · C) / mult<sub>x</sub>(C) over all curves through x.

**Problem.** Seshadri's ampleness criterion states that L is ample iff inf<sub>x</sub> ε(L; x) &gt; 0, Demailly showed large Seshadri constants force Fujita-type jet separation of K<sub>X</sub> + mL, and Nagata's conjecture on plane curves through r ≥ 10 very general points asserts the multipoint Seshadri constant of 𝒪<sub>ℙ²</sub>(1) equals 1/√r.

**How the definition helps.** Blowing up a single point x converts asymptotic jet separation of sections of L<sup>k</sup> into a single nefness threshold of π\*L − tE, turning local positivity into curve-intersection bounds (our own). The hard work is ruling out sub-maximal curves of unexpectedly high multiplicity at very general points.

**Wikipedia:** [Seshadri constant](https://en.wikipedia.org/wiki/Seshadri_constant), [Nagata's conjecture on curves](https://en.wikipedia.org/wiki/Nagata%27s_conjecture_on_curves). It says: “In algebraic geometry, a Seshadri constant is an invariant of an ample line bundle L at a point on an algebraic variety. It was introduced by Jean-Pierre Demailly to measure a certain 'rate of growth' of the tensor powers of L in terms of the jets of the sections of the L<sup>k</sup>. It is known that Nagata's conjecture on algebraic curves is equivalent to the assertion that for more than nine general points, the Seshadri constants of the projective plane are maximal.”

**Sources:**

- R. Lazarsfeld, Positivity in Algebraic Geometry I, Springer (2004)

### Behrend's weighted Euler characteristic makes Donaldson–Thomas intrinsic

**Remember:** Weighting χ(M) by the intrinsic constructible Behrend function shows DT counts depend only on M as a scheme.

*True by definition.* Rank \#12398. MSC 14N35 (Gromov-Witten invariants, quantum cohomology, Gopakumar-Vafa invariants, Donaldson-Thomas invariants (algebro-geometric aspects)), 14B05, 32S55. arXiv math.AG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Behrend function ν<sub>M</sub> of a scheme M is an integer-valued constructible function built from M alone. It is the local Euler obstruction of a cycle made from the intrinsic normal cone of M. If M is locally the critical locus of f on a smooth n-dimensional space, then ν<sub>M</sub>(p) = (−1)ⁿ(1 − χ(F<sub>p</sub>)), with F<sub>p</sub> the Milnor fibre of f at p.

**Problem.** For a proper scheme M with a symmetric obstruction theory, the virtual count ∫<sub>\[M\]<sup>vir</sup></sub> 1 equals the weighted Euler characteristic χ(M, ν<sub>M</sub>) = Σ<sub>k</sub> k·χ({ν<sub>M</sub> = k}). In particular, any two symmetric obstruction theories on M give the same count.

**How the definition helps.** The weighted Euler characteristic never mentions the obstruction theory, so the independence is immediate (our own). The work went into Behrend's theorem that the two sides agree (our own). Its proof uses microlocal geometry: for a symmetric theory, the obstruction cone is a conic Lagrangian cycle in the cotangent bundle (our own).

**Wikipedia:** [Donaldson–Thomas theory](https://en.wikipedia.org/wiki/Donaldson%E2%80%93Thomas_theory), [Behrend function](https://en.wikipedia.org/wiki/Behrend_function). It says: “The Donaldson–Thomas invariant of the moduli space M is equal to the weighted Euler characteristic of M. The weight function associates to every point in M an analogue of the Milnor number of a hyperplane singularity.”

**Sources:**

- [K. Behrend, Donaldson–Thomas type invariants via microlocal geometry, Ann. of Math. 170 (2009) 1307–1338](https://doi.org/10.4007/annals.2009.170.1307)

### Viro's patchworking builds real plane curves combinatorially from signed triangles

**Remember:** Assigning vertex signs to a regular Newton triangulation glues piecewise-linear curves isotopic to real curves.

*True by definition.* Rank \#10725. MSC 14P25 (Topology of real algebraic varieties), 14T90, 14M25. arXiv math.AG, math.CO. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Combinatorial (Viro) patchworking takes a regular convex triangulation of a Newton polygon Δ together with a sign ± at every lattice vertex, reflects Δ across coordinate axes by parity, and joins edges separating opposite signs into a piecewise-linear curve.

**Problem.** Viro's patchworking theorem proves that for sufficiently small t &gt; 0, the real algebraic curve ∑ s\_ω t<sup>ν(ω)</sup> x<sup>ω</sup> = 0 is isotopic in ℝℙ² to this piecewise-linear curve—yielding Viro's classification of degree-7 real plane curves and counterexamples to Ragsdale's conjecture.

**How the definition helps.** Rescaling monomial coefficients by powers of t separates the polynomial onto individual triangles of the regular subdivision where each piece is linear, so gluing charts across coordinate quadrants preserves exact isotopy (our own). The hard work is controlling singular behavior at infinity and proving convexity of the lifting height function ν ensures smooth gluing.

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry), [Oleg Viro](https://en.wikipedia.org/wiki/Oleg_Viro). It says: “Oleg Viro used tropical curves to classify real curves of degree 7 in the plane up to isotopy. His method of patchworking gives a procedure to build a real curve of a given isotopy class from its tropical curve.”

**Sources:**

- O. Ya. Viro, Gluing of plane real algebraic curves and constructions of curves of degrees 6 and 7, LNM 1060 (1984)

### Archimedean quadratic modules drop cross-products from Schmüdgen certificates

**Remember:** Adding a ball witness R − ‖x‖² removes exponential cross-products in Putinar's Positivstellensatz.

*Rules out counterexamples.* Rank \#13215. MSC 14P10 (Semialgebraic sets and related spaces), 13J30, 90C22. arXiv math.AG, math.OC. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The quadratic module M(g₁, …, g<sub>m</sub>) generated by polynomials gᵢ ∈ ℝ\[x₁,…,xₙ\] consists of sums σ₀ + ∑ σᵢgᵢ with each σᵢ a sum of squares; it is Archimedean if it contains N − ∑ xⱼ² for some constant N &gt; 0.

**Problem.** Putinar's Positivstellensatz proves that if M(g₁, …, g<sub>m</sub>) is Archimedean, then every polynomial strictly positive on {gᵢ ≥ 0} lies in M(g₁, …, g<sub>m</sub>) itself—dropping all 2ᵐ pairwise products of gᵢ required by Schmüdgen and powering Lasserre's SDP hierarchy.

**How the definition helps.** Building an explicit algebraic certificate of boundedness directly into the quadratic module gives the GNS representation bounded multiplication operators without needing all products g<sub>i<sub>1</sub></sub>⋯g<sub>i<sub>k</sub></sub> (our own). The hard work is Putinar's spectral/separation proof showing the Archimedean witness alone implies compactness and positivity.

**Wikipedia:** [Krivine–Stengle Positivstellensatz](https://en.wikipedia.org/wiki/Krivine%E2%80%93Stengle_Positivstellensatz). It says: “It should be remarked that Schmüdgen's Positivstellensatz has a weaker assumption than Putinar's Positivstellensatz, but the conclusion is also weaker. Define the quadratic module associated with W.”

**Sources:**

- M. Putinar, Positive polynomials on compact semi-algebraic sets, Indiana Univ. Math. J. (1993)

### Monsky–Washnitzer cohomology lifts affine varieties for p-adic point counting

**Remember:** Weakly completing char-0 lifts of smooth affine 𝔽<sub>q</sub>-varieties yields finite p-adic cohomology for zeta functions.

*Makes the theorem clean to state or prove.* Rank \#11858. MSC 14Q25 (Computational algebraic geometry over arithmetic ground fields), 14F30, 11G25. arXiv math.AG, math.NT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Monsky–Washnitzer cohomology lifts a smooth affine variety Spec(A₀) over 𝔽<sub>q</sub> to a smooth ℤ<sub>q</sub>-algebra A, passes to its weak (overconvergent) completion A<sup>†</sup> of power series with linear growth in p-adic valuation, and takes algebraic de Rham cohomology H\*<sub>MW</sub>(A₀) = H\*(Ω\*<sub>A<sup>†</sup></sub> ⊗ ℚ<sub>q</sub>).

**Problem.** Unlike ordinary algebraic de Rham cohomology (which fails in characteristic p) or full p-adic completion (which becomes infinite-dimensional), Monsky–Washnitzer cohomology is finite-dimensional with a Lefschetz trace formula for Frobenius—powering Kedlaya's quasi-linear p-adic algorithm for zeta functions of hyperelliptic curves.

**How the definition helps.** Restricting to overconvergent series in A<sup>†</sup> kills formal exact differentials that would have infinite radius of convergence, restoring finite-dimensionality while still allowing Frobenius to lift smoothly to characteristic zero (our own). The hard work is proving independence of lift, finite-dimensionality, and explicit p-adic precision bounds for Frobenius reduction.

**Wikipedia:** [Monsky–Washnitzer cohomology](https://en.wikipedia.org/wiki/Monsky%E2%80%93Washnitzer_cohomology). It says: “It uses liftings of smooth affine algebras to characteristic zero, together with a weak completion that permits certain convergent infinite power series. Unlike ordinary algebraic de Rham cohomology in positive characteristic, it produces finite-dimensional vector spaces over a field of characteristic zero for smooth affine varieties of finite type.”

**Sources:**

- K. S. Kedlaya, Counting points on hyperelliptic curves using Monsky–Washnitzer cohomology, J. Ramanujan Math. Soc. (2001)

### Faugère's signature criteria eliminate zero-reductions on regular sequences

**Remember:** Tracking leading module signatures lets F5 discard trivial Koszul syzygies before ever reducing them to zero.

*Rules out counterexamples.* Rank \#13165. MSC 14Q20 (Effectivity, complexity and computational aspects of algebraic geometry), 13P10, 68W30. arXiv cs.SC, math.AC. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** In Faugère's F4 and F5 algorithms, F4 reduces batches of S-polynomials simultaneously by sparse Gaussian elimination on Macaulay matrices, while F5 attaches to each derived polynomial a signature recording the leading module term of its representation in the input generators.

**Problem.** For any regular sequence of homogeneous polynomials, Faugère's F5 algorithm computes a Gröbner basis without performing a single reduction to zero—dramatically accelerating polynomial system solving and cryptanalysis.

**How the definition helps.** Tracking signatures lets the algorithm recognize trivial Koszul syzygies fᵢfⱼ − fⱼfᵢ purely by comparing monomials against previously computed leading terms, skipping wasted matrix rows before reduction even begins (our own). The hard work is proving termination and correctness of the F5 signature rewrite criteria for arbitrary ideals.

**Wikipedia:** [Faugère's F4 and F5 algorithms](https://en.wikipedia.org/wiki/Faug%C3%A8re%27s_F4_and_F5_algorithms). It says: “This strategy allows the algorithm to apply two new criteria based on what Faugère calls signatures of polynomials. Thanks to these criteria, the algorithm can compute Gröbner bases for a large class of interesting polynomial systems, called regular sequences, without ever simplifying a single polynomial to zero.”

**Sources:**

- J.-C. Faugère, A new efficient algorithm for computing Gröbner bases without reduction to zero (F5), ISSAC (2002)

### The Koras–Russell cubic threefold is diffeomorphic to ℂ³ yet algebraically exotic

**Remember:** One contractible cubic threefold with nontrivial Makar-Limanov invariant exhibits an exotic affine 3-space.

*Rules out counterexamples.* Rank \#13482. MSC 14R05 (Classification of affine varieties), 14R10. arXiv math.AG. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The Koras–Russell cubic threefold is the smooth complex affine hypersurface {x + x²y + z² + t³ = 0} ⊂ ℂ⁴, carrying a hyperbolic ℂ\*-action with a unique fixed point whose quotient matches the tangent-space quotient.

**Problem.** Although diffeomorphic to ℝ⁶ (contractible and topologically indistinguishable from ℂ³), the Koras–Russell cubic threefold is NOT algebraically isomorphic to 𝔸³ (Kaliman–Makar-Limanov)—completing Koras and Russell's proof of the ℂ\*-Linearization Conjecture in dimension 3.

**How the definition helps.** Pinpointing the exact list of exotic candidates that could obstruct linearizing a ℂ\*-action on 𝔸³ reduced the 3D Linearization Conjecture to showing none of them is isomorphic to 𝔸³, solved by detecting a rigid coordinate x fixed by every 𝔾<sub>a</sub>-action (our own). The hard work is Kaliman and Makar-Limanov's degree-filtration proof that x lies in the kernel of every locally nilpotent derivation.

**Wikipedia:** [Koras–Russell cubic threefold](https://en.wikipedia.org/wiki/Koras%E2%80%93Russell_cubic_threefold). It says: “In algebraic geometry, the Koras–Russell cubic threefolds are smooth affine complex threefolds diffeomorphic to ℂ³ studied by Koras &amp; Russell (1997). M. Koras and P. Russell proved that the Linearization Conjecture for n = 3 holds if all those threefolds are exotic affine 3-spaces, that is, none of them is isomorphic to 𝔸³.”

**Sources:**

- S. Kaliman and L. Makar-Limanov, On the Russell–Koras contractible threefolds, J. Alg. Geom. (1997)

### The Dixmier conjecture on Weyl algebras is stably equivalent to Jacobian

**Remember:** Quantizing polynomials to Weyl algebras Aₙ makes endomorphism surjectivity stably equivalent to Jacobian maps.

*Makes the theorem clean to state or prove.* Rank \#7701. MSC 14R15 (Jacobian problem), 16S32. arXiv math.RA, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The n-th Weyl algebra Aₙ over a field of characteristic zero is the ring of polynomial differential operators generated by x₁, …, xₙ, ∂₁, …, ∂ₙ with \[∂ᵢ, xⱼ\] = δᵢⱼ. The Dixmier conjecture asks whether every algebra endomorphism of Aₙ is an automorphism.

**Problem.** Tsuchimoto (2005) and Belov-Kanel–Kontsevich (2007) proved stable equivalence: the Dixmier conjecture for Aₙ implies the Jacobian conjecture in n variables, and the Jacobian conjecture in 2n variables implies Dixmier for Aₙ; hence the July 2026 counterexample for JC₃ disproves Dixmier for all Aₙ (n ≥ 3), leaving A₁ and A₂ open.

**How the definition helps.** Because Aₙ is a simple ring, every endomorphism is automatically injective without needing a Jacobian determinant hypothesis, and reducing modulo large primes p turns Aₙ into an Azumaya algebra over its polynomial center whose symplectomorphisms recover Jacobian maps (our own). The hard work is passing from characteristic zero to prime characteristic p via ultraproducts and Poisson limits.

**Wikipedia:** [Dixmier conjecture](https://en.wikipedia.org/wiki/Dixmier_conjecture), [Weyl algebra](https://en.wikipedia.org/wiki/Weyl_algebra). It says: “Tsuchimoto in 2005, and independently Belov-Kanel and Kontsevich in 2007, showed that the Dixmier conjecture is stably equivalent to the Jacobian conjecture: the Dixmier conjecture for the n-th Weyl algebra Aₙ implies the Jacobian conjecture for polynomial maps in n variables, while conversely the Jacobian conjecture in 2n variables implies the Dixmier conjecture for Aₙ.”

**Sources:**

- A. Belov-Kanel and M. Kontsevich, The Jacobian conjecture is stably equivalent to the Dixmier conjecture, Mosc. Math. J. (2007)

### Nagata's automorphism exhibits an explicit wild polynomial symmetry of affine 3-space

**Remember:** Twisting (x, y, z) by Δ = xz + y² gives an invertible 𝔸³ map that cannot factor into affine and triangular maps.

*Rules out counterexamples.* Rank \#12545. MSC 14R10 (Affine spaces (automorphisms, embeddings, exotic structures, cancellation problem)), 13F20. arXiv math.AG, math.AC. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** Nagata's automorphism of k\[x, y, z\] is φ(x, y, z) = (x − 2Δy − Δ²z, y + Δz, z) where Δ = xz + y²; it is invertible (since Δ is φ-invariant) and becomes tame after adjoining a fourth variable, yet is conjecturally—and provably—wild in three variables.

**Problem.** Shestakov and Umirbaev (2004) proved Nagata's conjecture in characteristic zero: Nagata's automorphism is genuinely wild, showing that unlike Aut(𝔸²) (Jung–van der Kulk), affine and elementary triangular maps do not generate Aut(𝔸³).

**How the definition helps.** Choosing Δ = xz + y² so that φ arises from the exponential of a locally nilpotent derivation with fixed variable z guarantees polynomial invertibility at sight while hiding a degree reduction impossible for any tame sequence (our own). The hard work is Shestakov and Umirbaev's Poisson-bracket analysis of elementary reductions in free/polynomial algebras.

**Wikipedia:** [Nagata's conjecture](https://en.wikipedia.org/wiki/Nagata%27s_conjecture). It says: “In algebra, Nagata's conjecture states that Nagata's automorphism of the polynomial ring k\[x, y, z\] is wild. The conjecture was proposed by Nagata (1972) and proved by Ualbai U. Umirbaev and Ivan P. Shestakov (2004). Nagata's automorphism is given by φ(x, y, z) = (x − 2Δy − Δ²z, y + Δz, z), where Δ = xz + y².”

**Sources:**

- I. P. Shestakov and U. U. Umirbaev, The tame and the wild automorphisms of polynomial rings in three variables, J. AMS (2004)

### Tame vs wild automorphisms separate plane symmetry from Nagata's 3-space map

**Remember:** Affine and triangular maps generate all of Aut(𝔸²) as tame automorphisms but miss Nagata's wild map on 𝔸³.

*Rules out counterexamples.* Rank \#13230. MSC 14R10 (Affine spaces (automorphisms, embeddings, exotic structures, cancellation problem)), 13F20. arXiv math.AG, math.AC. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** An automorphism of k\[x₁, …, xₙ\] is elementary if it fixes all variables except one, shifting xᵢ ↦ axᵢ + f(x<sub>j</sub> (j ≠ i)); it is tame if it is a composition of affine and elementary automorphisms, and wild otherwise.

**Problem.** Jung–van der Kulk's theorem proves every automorphism of 𝔸² is tame, whereas Shestakov–Umirbaev proved Nagata's conjecture that Nagata's automorphism of ℂ\[x, y, z\] is wild.

**How the definition helps.** Building automorphisms from affine and triangular generators gives a clean amalgamated-product structure in dimension 2 (our own). In dimension 3, Nagata's map exp(Δ ∂) with Δ = xz + y² resists every elementary degree reduction, exposing wild affine symmetries (our own).

**Wikipedia:** [Nagata's conjecture](https://en.wikipedia.org/wiki/Nagata%27s_conjecture). It says: “Nagata's conjecture states that Nagata's automorphism of the polynomial ring k\[x, y, z\] is wild. The conjecture was proposed by Nagata (1972) and proved by Ualbai U. Umirbaev and Ivan P. Shestakov (2004).”

**Sources:**

- I. P. Shestakov and U. U. Umirbaev, The tame and the wild automorphisms of polynomial rings in three variables, J. Amer. Math. Soc. 17 (2004), 197–227

### Matroid flats determine tropical linear spaces completely as balanced Bergman fans

**Remember:** Linear-dependence flats define a matroid whose Bergman fan is the tropical linear space, unlocking Hodge theory.

*True by definition.* Rank \#540. MSC 14T15 (Combinatorial aspects of tropical varieties), 05B35, 14N20. arXiv math.CO, math.AG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A matroid abstracts linear independence via its lattice of flats (or circuits); the Bergman fan of a matroid M is the balanced polyhedral fan supported on indicator vectors of chains of flats of M (with weight 1 on every maximal cone).

**Problem.** Sturmfels and Ardila–Klivans proved that the tropicalization of any linear subspace L ⊂ ℂⁿ depends solely on its underlying matroid M and coincides with the Bergman fan of M, and Adiprasito–Huh–Katz proved the Hodge–Riemann relations on the Chow ring of every Bergman fan—establishing log-concavity of characteristic polynomials for all matroids.

**How the definition helps.** For a linear ideal, a weight vector w yields a monomial-free initial ideal if and only if no circuit attains its unique minimum on one element, which is purely a matroid-flat condition independent of field coefficients (our own). The hard work is Adiprasito–Huh–Katz's purely combinatorial proof of Poincaré duality, Hard Lefschetz, and Hodge–Riemann without any underlying algebraic variety.

**Wikipedia:** [Matroid](https://en.wikipedia.org/wiki/Matroid), [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “In combinatorics, a matroid is a structure that abstracts and generalizes the notion of linear independence in vector spaces. In the language of partially ordered sets, a finite simple matroid is equivalent to a geometric lattice.”

**Sources:**

- K. Adiprasito, J. Huh, and E. Katz, Hodge theory for combinatorial geometries, Ann. of Math. (2018)

### Gross-substitutes valuations guarantee equilibria via tropical hypersurfaces

**Remember:** Non-decreasing demand when other prices rise makes indifference loci unimodular tropical matroid hypersurfaces.

*True by definition.* Rank \#11366. MSC 14T90 (Applications of tropical geometry), 91B26, 52B40. arXiv econ.TH, math.CO. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A valuation function u on bundles of indivisible goods satisfies the gross substitutes (GS) property if raising the prices of some items while holding others fixed never decreases an agent's demand for the unraised items; its indirect utility function u\*(p) = max<sub>S</sub> (u(S) − p·S) is a tropical polynomial.

**Problem.** Kelso–Crawford, Gul–Stacchetti, and Baldwin–Klemperer proved that gross substitutes is the maximal domain guaranteeing existence of competitive (Walrasian) equilibrium prices—precisely when agents' demand-indifference tropical hypersurfaces have unimodular matroidal edge directions (used in Klemperer's Bank of England product-mix auctions).

**How the definition helps.** Because the indirect utility u\*(p) is a max-plus linear function of prices, price vectors where an agent is indifferent between bundles form a tropical hypersurface, and the GS condition restricts every normal edge to elementary eᵢ − eⱼ vectors so tropical intersection always succeeds without fractional gaps (our own). The hard work is Baldwin–Klemperer's unimodularity theorem characterizing equilibrium existence for arbitrary demand types.

**Wikipedia:** [Gross substitutes (indivisible items)](https://en.wikipedia.org/wiki/Gross_substitutes_%28indivisible_items%29), [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “An agent is said to have a GS valuation if, whenever the prices of some items increase and the prices of other items remain constant, the agent's demand for the items whose price remain constant weakly increases. A tropical line appeared in Paul Klemperer's design of auctions used by the Bank of England during the financial crisis in 2007.”

**Sources:**

- E. Baldwin and P. Klemperer, Understanding preferences: 'demand types', and the existence of equilibrium with indivisibilities, Econometrica (2019)

### The inverse limit of tropicalizations recovers the Berkovich analytification

**Remember:** Taking closures of coordinate valuations gives finite polyhedral shadows whose inverse limit rebuilds X<sup>an</sup>.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12466. MSC 14T20 (Geometric aspects of tropical varieties), 14G22. arXiv math.AG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a subvariety X ⊂ (K\*)ⁿ over a valued field (K, v), its tropicalization Trop(X) is the closure in ℝⁿ of the coordinatewise valuation image (v(x₁), …, v(xₙ)).

**Problem.** Payne's theorem: for any quasiprojective variety X over a nonarchimedean field, its Berkovich analytification X<sup>an</sup> is homeomorphic to the inverse limit of all its tropicalizations.

**How the definition helps.** A point x of the analytification is a seminorm, so it gives a size ‖f‖<sub>x</sub> to every function f. An embedding with coordinates f<sub>1</sub>, …, f<sub>n</sub> sends x to the point (−log‖f<sub>1</sub>‖<sub>x</sub>, …, −log‖f<sub>n</sub>‖<sub>x</sub>), and the image of this continuous map is the tropicalization (our own description; the abstract does not give it). So each tropicalization is a picture of the analytification that keeps the sizes of finitely many functions. A seminorm is the list of the sizes of all functions, so the theorem can be stated: all pictures together recover the space. That the embeddings are embeddings in quasiprojective toric varieties is our own reading of the abstract. The work is to show that the map to the inverse limit is a homeomorphism, and to define tropicalization where a coordinate is 0.

**Wikipedia:** [Tropical geometry](https://en.wikipedia.org/wiki/Tropical_geometry). It says: “By acting coordinate-wise, v defines a map from the algebraic torus (K<sup>×</sup>)<sup>n</sup> to ℝ<sup>n</sup>.”

**Paper or page:** [Analytification is the limit of all tropicalizations, abstract](https://arxiv.org/abs/0805.1916). It says: “the analytification of a quasprojective variety over a nonarchimedean field is naturally homeomorphic to the inverse limit of the tropicalizations of its quasiprojective embeddings.”

**Sources:**

- [S. Payne, Analytification is the limit of all tropicalizations, Math. Res. Lett. 16 (2009), no. 3, 543–556](https://doi.org/10.4310/MRL.2009.v16.n3.a13)
