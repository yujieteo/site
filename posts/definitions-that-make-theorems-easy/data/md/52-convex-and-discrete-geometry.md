### Intersecting all containing convex sets makes the convex hull smallest

**Remember:** Defining the convex hull as the intersection of all containing convex sets makes minimality instant.

*True by definition.* Rank \#100. MSC 52A05 (Convex sets without dimension restrictions (aspects of convex geometry)), 52A20. arXiv math.MG. Level 1: early undergraduate. Mechanism: Define by Universal Property.

**Definition.** The convex hull of a set X is the intersection of all convex sets that contain X.

**Problem.** The convex hull of X is the unique smallest convex set containing X.

**How the definition helps.** The intersection contains X and lies inside every convex set containing X, by construction. It is convex because a segment between two of its points lies in every set being intersected. The weighted-average definition would need a proof that it gives the same set (our own comparison).

**Wikipedia:** [Convex hull](https://en.wikipedia.org/wiki/Convex_hull). It says: “However, the second definition, the intersection of all convex sets containing X, is well-defined.”

**Paper or page:** [Convex Hull is Smallest Convex Set containing Set](https://proofwiki.org/wiki/Convex_Hull_is_Smallest_Convex_Set_containing_Set). It says: “conv U is convex and if K ⊆ X is a convex subset with U ⊆ K, we have that conv U ⊆ K.”

**Sources:** none listed.

### Epigraphs turn Jensen’s inequality into closure under averages

**Remember:** A function is convex when its epigraph is convex, turning Jensen’s inequality into averaging points.

*True by definition.* Rank \#140. MSC 52A41 (Convex functions and convex programs in convex geometry). arXiv math.OC. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The epigraph of a real function f on a subset D of a real vector space is the region on or above its graph, the pairs (x,t) with x ∈ D and t ≥ f(x). The function is convex if its epigraph contains the segment between any two of its points.

**Problem.** For any finite list of domain points of a convex function, its value at their weighted average is at most their weighted average value. The weights are nonnegative and sum to one.

**How the definition helps.** A convex set contains every finite weighted average of its points, by repeatedly taking points on segments. Averaging the graph points (xᵢ, f(xᵢ)) gives (∑λᵢxᵢ, ∑λᵢf(xᵢ)) in the epigraph, so f(∑λᵢxᵢ) ≤ ∑λᵢf(xᵢ) (our own proof).

**nLab:** [convex function](https://ncatlab.org/nlab/show/convex+function). It says: “A function f : D → ℝ is convex if the set {(x, z) ∈ D × ℝ: z ≥ f(x)} is a convex subspace of D × ℝ.”

**Paper or page:** [Jensen's Inequality (Real Analysis)](https://proofwiki.org/wiki/Jensen's_Inequality_(Real_Analysis)). It says: “Let λ₁, λ₂, …, λₙ ≥ 0 be real numbers, at least one of which is non-zero.”

**Sources:** none listed.

### Defining polyhedra as spheres with disk faces saves Euler’s formula

**Remember:** Requiring a spherical surface with disk faces bars torus and ring monsters, saving V − E + F = 2.

*Rules out counterexamples.* Rank \#210. MSC 52B70 (Polyhedral manifolds), 52B05. arXiv math.MG, math.GT. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Here a polyhedron is a solid whose surface is homeomorphic to a sphere. The surface is divided into finitely many vertices, edges and polygon faces, and each face is homeomorphic to a disk.

**Problem.** Every such polyhedron satisfies V − E + F = 2. Here V, E and F count its vertices, edges and faces.

**How the definition helps.** The sphere condition lets one remove a face, which lowers V − E + F by one, and flatten the rest into the plane (our own). Cauchy's proof then removes edges and vertices step by step without changing V − E + F, until one triangle remains, with value 1 (our own). A polyhedron shaped like a picture frame has a torus surface and V − E + F = 0, and the sphere condition excludes it (our own). A cube with a smaller cube on top has a ring-shaped face and V − E + F = 3, and the disk condition excludes it (our own).

**Wikipedia:** [Proofs and Refutations](https://en.wikipedia.org/wiki/Proofs_and_Refutations), [Imre Lakatos](https://en.wikipedia.org/wiki/Imre_Lakatos), [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “Lakatos termed the polyhedral counterexamples to Euler's formula monsters and distinguished three ways of handling these objects: Firstly, monster-barring, by which means the theorem in question could not be applied to such objects.”

**Sources:**

- [I. Lakatos, Proofs and Refutations: The Logic of Mathematical Discovery, Cambridge University Press (1976)](https://doi.org/10.1017/cbo9781139171472)

### Vertex angular defects sum to 4π on every spherical polyhedron

**Remember:** Setting vertex defect to 2π minus incident face angles turns Euler’s formula into Descartes’ 4π total defect.

*True by definition.* Rank \#3409. MSC 52B70 (Polyhedral manifolds), 52B10. arXiv math.MG, math.GT. Level 1: early undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** At each vertex v of a polyhedral surface, the angular defect δ(v) is 2π minus the sum of the interior angles of all polygonal faces meeting at v.

**Problem.** Descartes’ theorem on total angular defect: for any polyhedron homeomorphic to a sphere (or any closed polyhedral surface of Euler characteristic χ), the sum of angular defects over all vertices equals 4π (in general, 2πχ).

**How the definition helps.** Regrouping the sum of face angles by faces instead of vertices replaces the angles of each k-gon face by (k − 2)π, so the total face angle sum is (2E − 2F)π (our own). Subtracting that from 2πV immediately gives ∑ δ(v) = 2π(V − E + F) = 2πχ, making the discrete Gauss–Bonnet theorem a two-line algebraic rewrite of Euler’s formula (our own).

**Wikipedia:** [Angular defect](https://en.wikipedia.org/wiki/Angular_defect). It says: “A generalization says the number of circles in the total defect equals the Euler characteristic of the polyhedron.”

**Sources:**

- H. S. M. Coxeter, Introduction to Geometry, 2nd ed., Wiley (1969)

### Simple lattice polygons keep Pick’s area formula free of hole corrections

**Remember:** Requiring a single non-crossing integer loop eliminates holes so area equals i + b/2 − 1.

*Rules out counterexamples.* Rank \#7696. MSC 52B20 (Lattice polytopes in convex geometry (including relations with commutative algebra and algebraic geometry)), 51M25. arXiv math.MG, math.CO. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simple lattice polygon is the region bounded by one closed polygonal path with integer vertices that never crosses or touches itself, so it has no holes.

**Problem.** Pick's theorem: a simple lattice polygon with i lattice points inside and b on its boundary has area i + b/2 − 1.

**How the definition helps.** Cut the polygon into lattice triangles with no other lattice points; each has area 1/2 (our own reading). With one boundary and no holes, Euler's formula counts 2i + b − 2 such triangles, which gives the area i + b/2 − 1 (our own reading). With h holes, each bounded by a disjoint simple lattice loop, the same count gives the area i + b/2 + h − 1.

**Wikipedia:** [Pick's theorem](https://en.wikipedia.org/wiki/Pick%27s_theorem). It says: “Generalizations to Pick's theorem to non-simple polygons are more complicated and require more information than just the number of interior and boundary vertices.”

**Sources:**

- [J. E. Reeve, On the volume of lattice polyhedra, Proceedings of the London Mathematical Society 7 (1957) 378–395](https://doi.org/10.1112/plms/s3-7.1.378)

### Coordinate simplices in ℝ⁴ make tetrahedron symmetries pure permutations

**Remember:** Placing a regular tetrahedron at the four unit basis vectors of ℝ⁴ turns its symmetries into S₄.

*True by definition.* Rank \#13075. MSC 52B15 (Symmetry properties of polytopes), 20H15. arXiv math.GR, math.MG. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The coordinate model of the regular tetrahedron takes as its vertices the four coordinate unit vectors of ℝ⁴. These lie in the three-dimensional space where the coordinates sum to one, and every two of them are at distance √2 (our own).

**Problem.** The full symmetry group of a regular tetrahedron is the group of all permutations of four vertices.

**How the definition helps.** Permuting coordinates is an isometry that gives any desired permutation of the four vertices (our own). A symmetry is determined by where it sends the vertices, since the distances to the four vertices fix each point of their space (our own). So the symmetries are exactly the 24 permutations.

**nLab:** [Coxeter group](https://ncatlab.org/nlab/show/Coxeter+group). It says: “Aₙ is the isometry group of a regular n-simplex, and is identified with the symmetric group Sₙ₊₁”

**Sources:** none listed.

### Integer lattice-basis trace restricts crystal rotations to orders 1, 2, 3, 4, 6

**Remember:** A lattice symmetry has integer entries in a lattice basis, forcing 2 cos θ ∈ ℤ and orders 1, 2, 3, 4, 6.

*True by definition.* Rank \#6836. MSC 52C20 (Tilings in 2 dimensions (aspects of discrete geometry)), 52C07, 20H15. arXiv math.MG, math.GR. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A lattice in ℝ² or ℝ³ is the set of all integer combinations of a basis of vectors, and a rotational symmetry of the lattice is an orthogonal rotation mapping the lattice onto itself.

**Problem.** Crystallographic restriction theorem: any rotational symmetry of a two- or three-dimensional lattice can only have order 1, 2, 3, 4, or 6.

**How the definition helps.** In a lattice basis, a lattice symmetry sends every basis vector to an integer combination of basis vectors, so its matrix has integer entries and therefore an integer trace (our own). Trace is basis-invariant, while in an orthonormal basis a rotation by θ has trace 2 cos θ in 2D or 1 + 2 cos θ in 3D. Thus 2 cos θ ∈ {−2, −1, 0, 1, 2}, leaving only angles of order 1, 2, 3, 4, or 6 (our own).

**Wikipedia:** [Crystallographic restriction theorem](https://en.wikipedia.org/wiki/Crystallographic_restriction_theorem). It says: “For a 2D rotation, the trace is 2 cos θ; for a 3D rotation, 1 + 2 cos θ.”

**Sources:**

- H. S. M. Coxeter, Introduction to Geometry, 2nd ed., Wiley (1969)

### Minimal point-line distance turns Sylvester–Gallai into a short contradiction

**Remember:** Picking the closest point and connecting line at positive distance makes that line ordinary at once.

*Makes the theorem clean to state or prove.* Rank \#7777. MSC 52C10 (Erd?s problems and related topics of discrete geometry), 52C30. arXiv math.CO, math.MG. Level 1: early undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a finite set S of points in the plane, a connecting line passes through at least two points of S, and an ordinary line passes through exactly two points of S.

**Problem.** Sylvester–Gallai theorem: every finite set of points in the Euclidean plane that are not all collinear determines at least one ordinary line.

**How the definition helps.** Among all pairs of a point P ∈ S and a connecting line ℓ not containing P, finiteness yields a pair minimizing the positive distance from P to ℓ (Kelly’s proof). If ℓ held three points of S, two would lie on one side of the foot of the perpendicular from P, and dropping a perpendicular from the nearer one to the line joining P to the farther one gives a strictly smaller positive distance, a contradiction (our own). Finiteness plus Euclidean distance does all the work.

**Wikipedia:** [Sylvester–Gallai theorem](https://en.wikipedia.org/wiki/Sylvester%E2%80%93Gallai_theorem). It says: “By finiteness, S must have a point P and a connecting line ℓ that are a positive distance apart such that no other point-line pair has a smaller positive distance.”

**Sources:**

- M. Aigner and G. M. Ziegler, Proofs from THE BOOK, 6th ed., Springer (2018)

### Convex position turns the Happy Ending problem into Ramsey’s theorem

**Remember:** Points are in convex position iff every four form a convex quad, turning Erdős–Szekeres into Ramsey.

*Makes the theorem clean to state or prove.* Rank \#11469. MSC 52C10 (Erd?s problems and related topics of discrete geometry), 52A37. arXiv math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A finite set of points in the plane in general position (no three collinear) is in convex position if every point is a vertex of their convex hull, so they form the vertices of a convex polygon.

**Problem.** Erdős–Szekeres theorem (Happy Ending problem): for every integer n ≥ 3, any sufficiently large set of planar points in general position contains n points in convex position.

**How the definition helps.** A set of n points in general position is in convex position if and only if every 4-element subset is in convex position, because an interior point lies in a triangle of three others (our own). By Esther Klein’s 5-point lemma, every 5 points contain a convex quadrilateral, so coloring 4-tuples by convexity and applying Ramsey’s theorem guarantees a monochromatic convex n-subset (our own). The combinatorial work moves entirely to Ramsey’s theorem.

**Wikipedia:** [Happy ending problem](https://en.wikipedia.org/wiki/Happy_ending_problem). It says: “This was one of the original results that led to the development of Ramsey theory.”

**Sources:**

- P. Erdős and G. Szekeres, A combinatorial problem in geometry, Compositio Mathematica 2 (1935), 463–470

### Minimal empty families turn Helly’s theorem into one Radon step

**Remember:** A minimal empty-intersection family supplies one witness per set, turning Helly into Radon.

*Makes the theorem clean to state or prove.* Rank \#479. MSC 52A35 (Helly-type theorems and geometric transversal theory), 52A20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A family of sets is a minimal empty-intersection family if the sets have no common point but removing any one set leaves a common point. So each set has a witness point that lies in all the other sets but not in it (our own).

**Problem.** In ℝᵈ, a finite minimal empty-intersection family of convex sets has at most d + 1 members.

**How the definition helps.** Suppose there are at least d + 2 sets and pick d + 2 of their witnesses (our own). Radon's theorem splits these witnesses into two groups whose convex hulls meet (our own). Each set misses at most its own witness, so it contains one whole group and hence the meeting point, which contradicts the empty intersection (our own).

**Wikipedia:** [Helly's theorem](https://en.wikipedia.org/wiki/Helly%27s_theorem). It says: “We prove the finite version, using Radon's theorem”

**Sources:**

- [Johann Radon, Mengen konvexer Körper, die einen gemeinsamen Punkt enthalten, Mathematische Annalen 83, 113–115 (1921).](https://link.springer.com/article/10.1007/BF01464231)

### Subdifferentials extend Fermat’s zero-slope minimum test to kinks

**Remember:** Collecting all supporting hyperplane slopes into ∂f(x) makes x a global minimum iff 0 ∈ ∂f(x).

*True by definition.* Rank \#499. MSC 52A41 (Convex functions and convex programs in convex geometry), 49J52, 26B25. arXiv math.OC, math.CA. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A subgradient of a convex function f at x₀ is a vector g whose affine hyperplane supports the graph from below: f(y) ≥ f(x₀) + g·(y − x₀) for every y. The set of all such g is the subdifferential ∂f(x₀).

**Problem.** Fermat’s rule for convex optimization: a point x₀ is a global minimizer of a convex function f if and only if 0 ∈ ∂f(x₀), even where f is not differentiable.

**How the definition helps.** Substituting g = 0 into the subgradient inequality reads f(y) ≥ f(x₀) for all y, which is literally the definition of a global minimum (our own). Relaxing a single tangent gradient to the set of all supporting slopes moves the work to calculus rules for computing ∂f at kinks (our own).

**Wikipedia:** [Subderivative](https://en.wikipedia.org/wiki/Subderivative). It says: “A point x0 is a global minimum of a convex function f if and only if zero is contained in the subdifferential.”

**Sources:**

- R. T. Rockafellar, Convex Analysis, Princeton University Press (1970)

### Fewest nonzero convex weights give Carathéodory’s bound

**Remember:** Taking a convex combination with fewest positive weights drops any extra point beyond d + 1.

*Makes the theorem clean to state or prove.* Rank \#659. MSC 52A37 (Other problems of combinatorial convexity), 52A20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The convex hull of a set is the set of finite weighted averages of its points, with nonnegative weights summing to one. So each point of the hull has an expression with the fewest positive weights.

**Problem.** Every point in the convex hull of a set in ℝᵈ is a weighted average of at most d + 1 points from that set.

**How the definition helps.** Take an expression of the point with the fewest positive weights (our own). If it uses more than d + 1 points, they are affinely dependent: some coefficients, not all zero, have sum zero and give the zero vector (our own). Adding a suitable multiple of these coefficients keeps the point and the weight sum, makes one weight zero and keeps the rest nonnegative, which contradicts minimality (our own).

**Paper or page:** [Carathéodory's Theorem (Convex Analysis)](https://proofwiki.org/wiki/Carathéodory's_Theorem_(Convex_Analysis)). It says: “In particular, x is a convex combination of at most l + 1 points of E.”

**Sources:** none listed.

### Dual cones turn Farkas’ lemma into point-cone separation

**Remember:** Testing a finitely generated cone by its dual cone turns linear infeasibility into a separating vector.

*True by definition.* Rank \#967. MSC 52A20 (Convex sets in n dimensions (including convex hypersurfaces)), 90C05. arXiv math.OC, math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The cone generated by vectors a₁, …, aₙ in ℝᵐ is all nonnegative combinations ∑ xᵢaᵢ with xᵢ ≥ 0. Its dual cone consists of all vectors y with aᵢ·y ≥ 0 for every generator aᵢ.

**Problem.** Farkas’ lemma: either Ax = b has a nonnegative solution x ≥ 0, or there exists y with Aᵀy ≥ 0 and b·y &lt; 0, and never both.

**How the definition helps.** Nonnegative solutions mean b lies in the cone C(A) of columns of A, while Aᵀy ≥ 0 with b·y &lt; 0 means y lies in the dual cone and strictly separates b from C(A) (our own). Both cannot hold since y·(Ax) = (Aᵀy)·x ≥ 0. The geometric work reduces to showing that a finitely generated cone is closed so point-set separation applies (our own).

**Wikipedia:** [Farkas' lemma](https://en.wikipedia.org/wiki/Farkas%27_lemma). It says: “Generalized Farkas' lemma can be interpreted geometrically as follows: either a vector is in a given closed convex cone, or there exists a hyperplane separating the vector from the cone; there are no other possibilities.”

**Sources:**

- G. M. Ziegler, Lectures on Polytopes, Springer (1995)

### Normal cones turn nearest points into strict separating hyperplanes

**Remember:** A nearest point p ∈ C to x puts x − p in the normal cone, giving a strict separating hyperplane.

*True by definition.* Rank \#1830. MSC 52A20 (Convex sets in n dimensions (including convex hypersurfaces)), 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The normal cone of a convex set C at a point p consists of the vectors v with v·(z − p) ≤ 0 for all z ∈ C. So each such v gives a linear function z ↦ v·z that is largest on C at p.

**Problem.** A point x outside a nonempty closed convex set in Euclidean space is strictly separated from it by a hyperplane. There is a positive gap between the value of the separating linear function at x and its values on the set.

**How the definition helps.** Let p be the nearest point of C to x; the projection theorem says that x − p lies in the normal cone at p. So z ↦ (x − p)·z is at most (x − p)·p on C, while its value at x is larger by ‖x − p‖² &gt; 0 (our own calculation).

**Paper or page:** [Strong Separation Theorem](https://proofwiki.org/wiki/Strong_Separation_Theorem). It says: “Then C and D can be strongly separated.”

**Sources:** none listed.

### Keeping the origin makes taking polars twice recover a set

**Remember:** The one-sided polar {y : x·y ≤ 1} is an involution on closed convex sets containing the origin.

*Rules out counterexamples.* Rank \#1881. MSC 52A20 (Convex sets in n dimensions (including convex hypersurfaces)). arXiv math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The one-sided polar of a set A in Euclidean space is the set of vectors y with x·y ≤ 1 for every x in A. It is an intersection of closed half-spaces that all contain the origin.

**Problem.** Taking the one-sided polar twice gives the smallest closed convex set containing both A and zero. Thus it recovers any closed convex set containing zero.

**How the definition helps.** The double polar contains A and is an intersection of closed half-spaces containing the origin, so it contains the closed convex hull of A and zero (our own). Conversely, a point z outside that hull is strictly separated from it (our own). Some u and some c &gt; 0 have u·x ≤ c on the hull and u·z &gt; c, so u/c lies in the polar and excludes z (our own). Without zero the set is not recovered: the double polar of {1} on the real line is \[0, 1\] (our own).

**Paper or page:** [Bipolar Theorem/One-Sided Polar](https://proofwiki.org/wiki/Bipolar_Theorem/One-Sided_Polar). It says: “\\paren {A<sup>\\odot}\_\\odot</sup> = \\map {\\cl\_\\sigma} {\\map {\\operatorname {conv} } {A \\cup \\set { {\\mathbf 0}<sub>X</sub>} } }”

**Sources:** none listed.

### Scaling an origin-symmetric convex body gives a norm

**Remember:** The gauge min{t ≥ 0 : x ∈ tK} turns any origin-symmetric convex body K into the unit ball of a norm.

*Rules out counterexamples.* Rank \#2362. MSC 52A21 (Convexity and finite-dimensional Banach spaces (including special norms, zonoids, etc.) (aspects of convex geometry)), 52A20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a compact convex set K with 0 in its interior, the gauge of x is the smallest t ≥ 0 with x ∈ tK, where 0K = {0}. It measures how far K must be enlarged to reach x.

**Problem.** For an origin-symmetric compact convex set K with 0 in its interior, the gauge is a norm whose closed unit ball is K.

**How the definition helps.** Scaling gives homogeneity, symmetry gives opposite vectors the same gauge, and closedness makes K exactly the points of gauge at most one (our own). Convexity puts a sum of points of aK and bK in (a + b)K, which gives the triangle inequality, and boundedness makes the gauge of a nonzero vector positive (our own). Without symmetry, K = \[−1, 2\] gives −1 and 1 the different gauges 1 and 1/2 (our own).

**Paper or page:** [Minkowski Functional of Symmetric Convex Absorbing Set in Real Vector Space is Seminorm](https://proofwiki.org/wiki/Minkowski_Functional_of_Symmetric_Convex_Absorbing_Set_in_Real_Vector_Space_is_Seminorm). It says: “Then μA is a seminorm.”

**Sources:** none listed.

### Steiner symmetrization preserves area without increasing perimeter

**Remember:** Centering every perpendicular slice on a line keeps area fixed while shortening boundary perimeter.

*Makes the theorem clean to state or prove.* Rank \#2939. MSC 52A10 (Convex sets in 2 dimensions (including convex curves)), 52A40. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Steiner symmetrization about a line replaces each slice of a convex polygon perpendicular to the line by a segment of the same length centered on the line.

**Problem.** Steiner symmetrization of a convex polygon preserves area and does not increase perimeter.

**How the definition helps.** Every slice keeps its length, so the area, the integral of slice lengths, is unchanged (our own). Between changes of boundary slope, each new upper edge vector is the average of the old upper edge vector and the reflected old lower one, so it is no longer than their average length (our own). The new lower edge is its mirror image, and the end slices keep their lengths (our own).

**Wikipedia:** [Symmetrization methods](https://en.wikipedia.org/wiki/Symmetrization_methods). It says: “by replacing each Ω ∩ Lₓ by a line centered at H and with length \|Ω ∩ Lₓ\|”

**Sources:**

- [Jakob Steiner, Einfache Beweise der isoperimetrischen Hauptsätze (1838).](https://www.e-rara.ch/zut/content/titleinfo/1368571)

### Signed affine dependence weights give Radon’s partition

**Remember:** Zero-sum affine weights on d + 2 points split by sign into two subsets with meeting convex hulls.

*Makes the theorem clean to state or prove.* Rank \#4312. MSC 52A37 (Other problems of combinatorial convexity), 52A20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** An affine dependence of points is a list of weights, not all zero, with zero sum and zero weighted sum of the points. Because the weights sum to zero, the positive weights and the negative weights have the same total (our own).

**Problem.** Any d + 2 points in ℝᵈ can be split into two groups whose convex hulls meet.

**How the definition helps.** Dividing by that common total turns the two sides into two averages at the same point, so the two groups have meeting hulls (our own). Unused points can join either group (our own). A dependence exists because appending a coordinate one gives d + 2 vectors in ℝᵈ⁺¹, which are linearly dependent (our own).

**Wikipedia:** [Radon's theorem](https://en.wikipedia.org/wiki/Radon%27s_theorem). It says: “the sum of the multipliers to be zero”

**Sources:**

- [Johann Radon, Mengen konvexer Körper, die einen gemeinsamen Punkt enthalten, Mathematische Annalen 83, 113–115 (1921).](https://link.springer.com/article/10.1007/BF01464231)

### Support functions turn Minkowski addition into ordinary addition

**Remember:** Maximizing u·x on A turns Minkowski sums into h(A + B) = h(A) + h(B), proving set cancellation.

*True by definition.* Rank \#4382. MSC 52A20 (Convex sets in n dimensions (including convex hypersurfaces)), 52A41. arXiv math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For nonempty A ⊆ ℝⁿ, the support function h(A,x) is the supremum of ⟨x,a⟩ over a in A, its farthest reach in direction x. The Minkowski sum A + B is the set of all sums a + b with a in A and b in B.

**Problem.** For nonempty A and B, h(A + B, x) equals h(A, x) + h(B, x). If A and B are also closed and convex, then A + C = B + C implies A = B for nonempty bounded C.

**How the definition helps.** A supremum of ⟨x, a + b⟩ over all pairs splits into the supremum over a plus the supremum over b, so support functions add. Bounded C has finite support values, which cancel direction by direction, so A and B get equal support functions (our own proof). The separation theorem then recovers each closed convex set from its support function.

**Wikipedia:** [Support function](https://en.wikipedia.org/wiki/Support_function). It says: “Furthermore, the support function, as a function of the set A, is compatible with many natural geometric operations, like scaling, translation, rotation and Minkowski addition.”

**Sources:** none listed.

### Invariant line measure turns curve length into intersection counting

**Remember:** Measuring planar lines by motion-invariant dp dφ turns arc length into average line crossings.

*Makes the theorem clean to state or prove.* Rank \#5004. MSC 52A22 (Random convex sets and integral geometry (aspects of convex geometry)), 52A38, 53C65. arXiv math.MG, math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Parametrize an oriented line in the plane by its direction angle φ and signed distance p from the origin; the rigid-motion-invariant measure on lines is dp dφ.

**Problem.** Crofton’s formula: the length of any rectifiable planar curve γ equals (1/4) ∬ n\_γ(φ, p) dφ dp, where n\_γ counts intersections of γ with each oriented line.

**How the definition helps.** Both arc length and the line-intersection integral are additive over curve pieces and invariant under rigid motions, so proving the formula for a single unit segment fixes the universal constant 1/4 for all curves by polygonal approximation (our own). Invariance turns differential arc length into pure linear counting.

**Wikipedia:** [Crofton formula](https://en.wikipedia.org/wiki/Crofton_formula). It says: “Both sides of the Crofton formula are additive over concatenation of curves, so it suffices to prove the formula for a single line segment.”

**Sources:**

- L. A. Santaló, Integral Geometry and Geometric Probability, 2nd ed., Cambridge University Press (2004)

### Coordinate hyperplane projections bound d-dimensional volume by shadows

**Remember:** Product Hölder on the d coordinate-forgetting shadows πⱼ bounds vol(K)<sup>d−1</sup> directly by ∏ vol(πⱼ(K)).

*Makes the theorem clean to state or prove.* Rank \#5076. MSC 52A38 (Length, area, volume and convex sets (aspects of convex geometry)), 52A40. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** For a measurable set K ⊆ ℝᵈ, its j-th coordinate shadow is the image πⱼ(K) ⊆ ℝᵈ⁻¹ under the projection πⱼ(x₁, …, xᵈ) = (x₁, …, xⱼ₋₁, xⱼ₊₁, …, xᵈ) that forgets the j-th coordinate.

**Problem.** Loomis–Whitney inequality: for every measurable set K ⊆ ℝᵈ, its volume satisfies vol<sub>d</sub>(K)<sup>d−1</sup> ≤ ∏<sub>j=1</sub><sup>d</sup> vol<sub>d−1</sub>(πⱼ(K)).

**How the definition helps.** Bounding the indicator function 1<sub>K</sub>(x) by the product ∏ⱼ 1<sub>πⱼ(K)</sub>(πⱼ(x)) turns the geometric volume bound into a pure multilinear integral inequality (our own). Integrating one coordinate at a time and applying Hölder’s inequality inductively drops the dimension by one at each step with zero geometric casework (our own).

**Wikipedia:** [Loomis–Whitney inequality](https://en.wikipedia.org/wiki/Loomis%E2%80%93Whitney_inequality). It says: “In mathematics, the Loomis–Whitney inequality is a result in geometry, which in its simplest form, allows one to estimate the "size" of a d-dimensional set by the sizes of its (d−1)-dimensional projections.”

**Sources:**

- L. H. Loomis and H. Whitney, An inequality related to the isoperimetric inequality, Bull. Amer. Math. Soc. 55 (1949), 961–962

### Shapley–Folkman bounds Minkowski-sum nonconvexity by ambient dimension d

**Remember:** Counting non-extreme summands via Carathéodory shows at most d sets need convexifying in any n-fold Minkowski sum.

*True by definition.* Rank \#5814. MSC 52A27 (Approximation by convex sets), 52A20. arXiv math.MG, math.OC. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** For nonempty subsets Q₁, …, Qₙ ⊆ ℝᵈ, a point in conv(∑ Qᵢ) = ∑ conv(Qᵢ) is represented with defect k if all but k of its summands are drawn directly from Qᵢ rather than conv(Qᵢ).

**Problem.** Shapley–Folkman lemma: every point in the convex hull of the Minkowski sum Q₁ + ⋯ + Qₙ in ℝᵈ can be written as a sum x₁ + ⋯ + xₙ where xᵢ ∈ conv(Qᵢ) for all i and xᵢ ∈ Qᵢ for all but at most d indices.

**How the definition helps.** Writing the representation as a feasible point of a linear system with d coordinate constraints plus n weight-sum constraints makes any extreme solution have at most n + d nonzero weights (our own). Since each of the n summands needs at least one nonzero weight, at most d summands can use two or more points of Qᵢ, leaving at least n − d summands directly inside Qᵢ (our own).

**Wikipedia:** [Shapley–Folkman lemma](https://en.wikipedia.org/wiki/Shapley%E2%80%93Folkman_lemma). It says: “The lemma may be intuitively understood as saying that, if the number of summed sets exceeds the dimension of the vector space, then their Minkowski sum is approximately convex.”

**Sources:**

- R. M. Starr, Quasi-equilibria in markets with non-convex preferences, Econometrica 37 (1969), 25–38
- R. Schneider, Convex Bodies: The Brunn–Minkowski Theory, 2nd ed., Cambridge (2014)

### Minimum enclosing balls bound circumradius by diameter via Helly’s theorem

**Remember:** A smallest ball of radius R covers K iff radius-R balls around points of K meet, yielding Jung’s √(d/(2d+2)) bound.

*Makes the theorem clean to state or prove.* Rank \#6401. MSC 52A40 (Inequalities and extremum problems involving convexity in convex geometry), 52A37. arXiv math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The diameter of a compact set K ⊆ ℝⁿ is D = max<sub>p,q ∈ K</sub> ‖p − q‖, and its circumradius is the smallest R such that some closed ball of radius R contains K.

**Problem.** Jung’s theorem: every compact set K ⊆ ℝⁿ of diameter D is contained in a closed ball of radius R ≤ D√(n/(2n + 2)), with equality attained by the regular n-simplex.

**How the definition helps.** A ball of radius R centered at c contains K if and only if c lies in every closed ball B(p, R) for p ∈ K (our own). By Helly’s theorem in ℝⁿ, this intersection is nonempty as soon as every n + 1 points of K fit in a ball of radius R, reducing the entire theorem to an elementary circumradius check on at most n + 1 points (our own).

**Wikipedia:** [Jung's theorem](https://en.wikipedia.org/wiki/Jung%27s_theorem). It says: “In geometry, Jung's theorem is an inequality between the diameter of a set of points in any Euclidean space and the radius of the minimum enclosing ball of that set.”

**Sources:**

- H. Jung, Ueber die kleinste Kugel, die eine räumliche Figur einschliesst, J. Reine Angew. Math. 123 (1901), 241–257

### Convex sublevel sets define quasiconvexity and survive monotone scaling

**Remember:** Requiring every sublevel set {f ≤ α} to be convex preserves quasiconvexity under any nondecreasing rescaling.

*True by definition.* Rank \#7091. MSC 52A41 (Convex functions and convex programs in convex geometry), 90C25, 26B25. arXiv math.OC, math.MG. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A real-valued function f on a convex set C is quasiconvex if every sublevel set S\_α(f) = {x ∈ C : f(x) ≤ α} is convex (equivalently, f(λx + (1 − λ)y) ≤ max(f(x), f(y))).

**Problem.** For any nondecreasing function m : ℝ → ℝ and quasiconvex f, the composition m ∘ f is quasiconvex; moreover, every strict local minimum of a quasiconvex function is a global minimum.

**How the definition helps.** Defining quasiconvexity through sublevel sets makes monotone invariance immediate because sublevel sets of m ∘ f are simply sublevel sets of f at reindexed thresholds (our own). Likewise, if y had a strictly lower value than a local minimum x, the segment from x to y would lie inside the convex sublevel set {f ≤ f(x)}, contradicting strict local minimality near x (our own).

**Wikipedia:** [Quasiconvex function](https://en.wikipedia.org/wiki/Quasiconvex_function). It says: “An alternative way (see introduction) of defining a quasi-convex function f(x) is to require that each sublevel set Sα(f)={x∣f(x)≤α} is a convex set.”

**Sources:**

- S. Boyd and L. Vandenberghe, Convex Optimization, Cambridge University Press (2004)

### Kirchberger’s theorem reduces linear separability to subsets of size d + 2

**Remember:** Strict hyperplane separation turns each red or blue point into an open half-space, reducing separability to Helly.

*Makes the theorem clean to state or prove.* Rank \#8027. MSC 52A35 (Helly-type theorems and geometric transversal theory), 52A37. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Two finite point sets R and B in ℝᵈ are strictly linearly separable if there exists a hyperplane {x : a·x = b} with a·r &gt; b for all r ∈ R and a·b′ &lt; b for all b′ ∈ B.

**Problem.** Kirchberger’s theorem: finite sets R and B in ℝᵈ are strictly linearly separable if and only if every subset of R ∪ B of size at most d + 2 is strictly linearly separable.

**How the definition helps.** Viewing the separating coefficients (a, b) ∈ ℝᵈ⁺¹ as a point in dual space turns each r ∈ R into the open half-space a·r − b &gt; 0 and each b′ ∈ B into a·b′ − b &lt; 0 (our own). Strict separability of R and B is then equivalent to these open half-spaces having a common point, which by Helly’s theorem in ℝᵈ⁺¹ (or Carathéodory on conv(R) − conv(B)) holds as soon as every d + 2 of them meet (our own).

**Wikipedia:** [Kirchberger's theorem](https://en.wikipedia.org/wiki/Kirchberger%27s_theorem). It says: “More generally, for finitely many red and blue points in d-dimensional Euclidean space, if the red and blue points in every subset of d+2 of the points are linearly separable, then all the red points and all the blue points are linearly separable.”

**Sources:**

- J. Matoušek, Lectures on Discrete Geometry, Springer (2002)

### Relative interior gives every nonempty convex set an inside

**Remember:** Taking interiors inside a set’s affine hull guarantees every nonempty convex set has an interior.

*Rules out counterexamples.* Rank \#8538. MSC 52A20 (Convex sets in n dimensions (including convex hypersurfaces)). arXiv math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The relative interior of a set consists of its points that have a neighborhood, within the set's affine hull, lying entirely in the set. The affine hull is the smallest flat, a translated subspace, that contains the set.

**Problem.** Every nonempty convex subset of Euclidean space has nonempty relative interior.

**How the definition helps.** Pick a point x₀ and points x₁, …, x<sub>k</sub> of the set whose differences from x₀ form a basis of the directions of the affine hull (our own). Their convex hull is a k-simplex inside the set, and its center has a neighborhood in the affine hull inside the simplex, also when k = 0 (our own). Ordinary interior fails: a segment in the plane has none.

**Wikipedia:** [Relative interior](https://en.wikipedia.org/wiki/Relative_interior). It says: “The interior of a line segment in an at least two-dimensional ambient space is empty”

**Sources:** none listed.

### Strong convexity is ordinary convexity after subtracting a quadratic

**Remember:** Defining m-strong convexity via convexity of f(x) − (m/2)‖x‖² yields every gradient bound directly.

*True by definition.* Rank \#8605. MSC 52A41 (Convex functions and convex programs in convex geometry), 90C25. arXiv math.OC. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A function f on a convex Euclidean domain is m-strongly convex (m&gt;0) if it sags below each chord at least as much as (m/2)‖x‖². That is, f(θx+(1−θ)y) ≤ θf(x)+(1−θ)f(y)−(m/2)θ(1−θ)‖x−y‖² for all x, y in the domain and θ ∈ \[0,1\].

**Problem.** On a convex subset of Euclidean space, f is m-strongly convex exactly when f(x) − (m/2)‖x‖² is convex. For differentiable f, it is also equivalent to f(y) ≥ f(x) + ∇f(x)·(y−x) + (m/2)‖y−x‖², and to (∇f(x)−∇f(y))·(x−y) ≥ m‖x−y‖².

**How the definition helps.** The first equivalence is a direct expansion, because ‖θx + (1−θ)y‖² = θ‖x‖² + (1−θ)‖y‖² − θ(1−θ)‖x−y‖². The other two follow from the usual first-order tests for convexity applied to the remainder (our own).

**Paper or page:** [Formalization of Complexity Analysis of the First-order Algorithms for Convex Optimization](https://arxiv.org/abs/2403.11437v3). It says: “The function g(x) = f(x) − (m/2)‖x‖² is convex on s.”

**Sources:**

- [Chenyi Li, Ziyu Wang, Wanyi He, Yuxuan Wu, Shengyang Xu, Zaiwen Wen, Formalization of Complexity Analysis of the First-order Algorithms for Convex Optimization, arXiv:2403.11437v3 (2024)](https://arxiv.org/abs/2403.11437v3)

### Segment-swallowing faces make faces of faces faces

**Remember:** Defining a face by swallowing any segment it meets inside makes faces transitive, unlike exposed faces.

*True by definition.* Rank \#9128. MSC 52A20 (Convex sets in n dimensions (including convex hypersurfaces)). arXiv math.MG, math.OC. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A face of a convex set C is a convex subset F that swallows segments: if a point strictly inside a segment of C lies in F, both endpoints lie in F. An exposed face is the set where some linear function attains its maximum on C.

**Problem.** A face of a face of a convex set is a face of the whole set. The same statement fails for exposed faces.

**How the definition helps.** If G is a face of F and F is a face of C, a segment of C with an inner point in G has both endpoints in F by the rule for F, then in G by the rule for G (our own proof). For exposed faces, take a stadium, a segment thickened by distance 1: an endpoint of its flat top is exposed in the top but not in the stadium. The top line is the only supporting line there, and it exposes the whole top.

**Wikipedia:** [Face (geometry)](https://en.wikipedia.org/wiki/Face_%28geometry%29). It says: “Therefore, not every face of a convex set is an exposed face.”

**Sources:**

- [R. Tyrrell Rockafellar, Convex Analysis, Princeton University Press (1970), §18](https://doi.org/10.1515/9781400873173)

### Heavy half-spaces turn centerpoint existence into Helly’s theorem

**Remember:** Requiring a point in every half-space holding &gt; d/(d+1) of the points makes Helly yield a centerpoint.

*Makes the theorem clean to state or prove.* Rank \#11638. MSC 52A35 (Helly-type theorems and geometric transversal theory), 52A37. arXiv math.MG, cs.CG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A centerpoint of a finite set of n points in ℝᵈ is a point such that every closed half-space containing it contains at least n/(d + 1) of the points. Equivalently, it lies in every open half-space containing strictly more than dn/(d + 1) points (our own).

**Problem.** Centerpoint theorem: every finite nonempty point set in ℝᵈ has at least one centerpoint.

**How the definition helps.** Replace each open half-space holding more than dn/(d + 1) points by the convex hull of the points inside it; each misses strictly fewer than n/(d + 1) points (our own). Thus any d + 1 of these convex hulls miss fewer than n points in total, so they share a point, and Helly’s theorem gives a point common to all of them—a centerpoint (our own). The proof reduces directly to Helly’s theorem plus pigeonhole counting.

**Wikipedia:** [Centerpoint (geometry)](https://en.wikipedia.org/wiki/Centerpoint_%28geometry%29). It says: “Given a set of n points in d-dimensional space, a centerpoint of the set is a point such that any hyperplane that goes through that point divides the set of points in two roughly equal subsets: the smaller part should have at least n/(d+1) of the points.”

**Sources:**

- R. Rado, A theorem on general measure, Journal of the London Mathematical Society 21 (1946), 291–300
- J. Matoušek, Lectures on Discrete Geometry, Springer (2002)

### Support-function width gives perimeter π times the constant width

**Remember:** Defining constant width by h(u) + h(−u) = w makes Barbier’s perimeter πw a one-line integral.

*True by definition.* Rank \#11919. MSC 52A10 (Convex sets in 2 dimensions (including convex curves)), 52A38. arXiv math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The width of a planar convex body K in a direction u is the distance h(u) + h(−u) between its two support lines perpendicular to u, where h(u) = max{x·u ∣ x ∈ K}. K has constant width w if this width is w in every direction.

**Problem.** A planar convex body of constant width w has perimeter πw.

**How the definition helps.** Cauchy's formula gives the perimeter as the integral of the width over directions through half a turn (our own calculation). Constant width makes the integrand w on an interval of length π, so the perimeter is πw. Equivalently, K plus its 180° rotation is a disk of radius w, whose perimeter 2πw is twice that of K.

**Wikipedia:** [Barbier's theorem](https://en.wikipedia.org/wiki/Barbier%27s_theorem). It says: “the Minkowski sum of K and its 180° rotation is a disk with radius w and perimeter 2πw.”

**Sources:** none listed.

### Outward face vector areas cancel by signed shadow projection

**Remember:** Multiplying each face’s area by its outward normal makes front and back shadows cancel to zero.

*True by definition.* Rank \#12473. MSC 52A38 (Length, area, volume and convex sets (aspects of convex geometry)). arXiv math.MG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The vector area of a face is its area times its outward unit normal. Its component along a unit direction is the signed area of the face's shadow on the perpendicular plane. The sign is positive for faces that look forward and negative for faces that look back.

**Problem.** The outward vector areas of all faces of a bounded three-dimensional convex polyhedron sum to zero.

**How the definition helps.** In any direction, almost every line through the solid enters and leaves once, so front and back shadows coincide (our own proof). They cancel, so each coordinate of the vector sum is zero.

**Paper or page:** [Total Vector Area of Polyhedron is Zero](https://proofwiki.org/wiki/Total_Vector_Area_of_Polyhedron_is_Zero). It says: “the total vector area of all the faces of P”

**Sources:** none listed.

### Radial projection identifies convex body boundaries with spheres

**Remember:** Mapping each boundary point to its unit ray from an interior point identifies ∂K with Sᵈ⁻¹.

*Makes the theorem clean to state or prove.* Rank \#13188. MSC 52A20 (Convex sets in n dimensions (including convex hypersurfaces)). arXiv math.MG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Radial projection from an interior point p of a convex set sends each boundary point x to the unit vector (x − p)/‖x − p‖, its direction from p.

**Problem.** Radial projection maps the boundary of a compact convex set with nonempty interior in ℝᵈ onto the unit sphere for d ≥ 1. The map and its inverse are continuous.

**How the definition helps.** Compactness gives a last point of the set on each ray from p, so the map is onto (our own). Convexity joins that point to a ball around p, so all earlier points on the ray are interior and the map is one-to-one (our own). A continuous bijection from a compact space to the Hausdorff sphere has a continuous inverse (our own).

**Paper or page:** [Boundary of Compact Convex Set with Nonempty Interior is Homeomorphic to Sphere](https://proofwiki.org/wiki/Boundary_of_Compact_Convex_Set_with_Nonempty_Interior_is_Homeomorphic_to_Sphere). It says: “Then, the boundary ∂C is homeomorphic to Sⁿ⁻¹, the unit n − 1-sphere.”

**Sources:** none listed.

### Edge half-planes make star-shaped guard kernels convex

**Remember:** Intersecting inward edge half-planes defines a polygon’s guard kernel and makes it convex at once.

*True by definition.* Rank \#13271. MSC 52A30 (Variants of convex sets (star-shaped, (m, n)-convex, etc.)). arXiv cs.CG. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** The kernel of a simple polygon is the intersection of the closed half-planes to the left of its edges, with the boundary traversed counterclockwise. A point sees another point if the segment between them stays in the closed polygon.

**Problem.** The kernel of a simple polygon is convex, possibly empty. It is exactly the set of points that see every point of the polygon.

**How the definition helps.** The kernel is an intersection of half-planes, so it is convex. By the kernel theorem, the kernel is exactly the set of points that see every point of the polygon. That theorem does the real work: it replaces visibility tests along whole segments (our own comparison) with one half-plane per edge.

**Wikipedia:** [Star-shaped polygon](https://en.wikipedia.org/wiki/Star-shaped_polygon). It says: “The kernel of a polygon is the intersection of all its interior half-planes.”

**Sources:**

- [D. T. Lee and F. P. Preparata, An Optimal Algorithm for Finding the Kernel of a Polygon (1979)](https://doi.org/10.1145/322139.322142)

### Valuing the Dehn invariant in a tensor product makes cut-invariance automatic

**Remember:** Summing length ⊗ angle in ℝ ⊗ (ℝ/2πℚ) zeros straight cuts and separates cubes from tetrahedra.

*Makes the theorem clean to state or prove.* Rank \#265. MSC 52B45 (Dissections and valuations (Hilbert's third problem, etc.)), 51M20. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Dehn invariant of a polyhedron adds (edge length) ⊗ (dihedral angle) over its edges, in the tensor product ℝ ⊗ (ℝ/2πℚ) over the integers. It is additive in lengths and in angles, and angles that are rational multiples of π count as zero.

**Problem.** A cube and a regular tetrahedron of equal volume cannot be cut into finitely many polyhedral pieces and reassembled into each other.

**How the definition helps.** Cutting and regluing leaves the sum unchanged by additivity, because new edges have angles totalling π or 2π (our own). The cube's right angles give zero (our own). Niven’s theorem puts the tetrahedron's angle arccos(1/3) outside πℚ, and its six equal tensors are nonzero since both factors are rational vector spaces (our own).

**Wikipedia:** [Dehn invariant](https://en.wikipedia.org/wiki/Dehn_invariant). It says: “in either case this rational multiple of π does not contribute to the Dehn invariant.”

**Sources:**

- [M. Dehn, Ueber den Rauminhalt, Mathematische Annalen 55 (1901) 465–478](https://doi.org/10.1007/BF01448001)
- [B. Jessen, The algebra of polyhedra and the Dehn–Sydler theorem, Mathematica Scandinavica 22 (1968) 241](https://doi.org/10.7146/math.scand.a-10888)

### Boundedness makes finite half-space intersections finite convex hulls

**Remember:** Requiring a finite half-space intersection to be bounded rules out rays, equating H- and V-polytopes.

*Rules out counterexamples.* Rank \#1014. MSC 52B11 (n-dimensional polytopes), 52B05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A polytope is a bounded intersection of finitely many closed half-spaces, so, unlike a general polyhedron, it contains no infinite ray.

**Problem.** Nonempty polytopes are exactly the convex hulls of nonempty finite sets of points.

**How the definition helps.** Minkowski–Weyl writes a nonempty polyhedron as a finite convex hull plus a finitely generated cone, and boundedness removes the cone (our own). Any nonzero cone generator would give an unbounded ray, as in \[0, ∞). Conversely, every finite convex hull is bounded and has a finite inequality description by the same theorem.

**Wikipedia:** [Convex polytope](https://en.wikipedia.org/wiki/Convex_polytope). It says: “By requiring that the intersection of half-spaces results in a bounded set, the definition becomes equivalent to the vertex-representation.”

**Sources:** none listed.

### 3-connected planar graphs characterize all 3D convex polyhedra

**Remember:** Defining polyhedral graphs as 3-connected planar graphs turns 3D polyhedra into pure graph theory.

*Makes the theorem clean to state or prove.* Rank \#1388. MSC 52B10 (Three-dimensional polytopes), 52B05. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A graph is planar if it embeds in the plane without crossing edges, and 3-vertex-connected if it has at least four vertices and stays connected after deleting any two vertices.

**Problem.** Steinitz’s theorem: a finite graph is the vertex-edge graph of a three-dimensional convex polyhedron if and only if it is simple, planar, and 3-vertex-connected.

**How the definition helps.** By replacing geometric realization with the two purely combinatorial conditions of planarity and 3-connectivity, theorems about 3-polyhedra such as Eberhard’s theorem become graph-theoretic arguments with no coordinate geometry (our own). The deep work lives in Steinitz’s inductive reduction via Δ–Y transformations or circle packing (our own).

**Wikipedia:** [Steinitz's theorem](https://en.wikipedia.org/wiki/Steinitz%27s_theorem). It says: “It provides a complete and purely combinatorial description of the vertex-edge graphs of these polyhedra, allowing other results on them, such as Eberhard's theorem on the realization of polyhedra with given types of faces, to be proven more easily, without reference to the geometry of these shapes.”

**Sources:**

- G. M. Ziegler, Lectures on Polytopes, Springer (1995)
- B. Grünbaum, Convex Polytopes, 2nd ed., Springer (2003)

### Linear-functional ascent makes every d-polytope 1-skeleton d-connected

**Remember:** Putting d − 1 cut vertices on a hyperplane lets linear ascent route every remaining vertex to the top or bottom.

*Makes the theorem clean to state or prove.* Rank \#3668. MSC 52B05 (Combinatorial properties of polytopes and polyhedra (number of faces, shortest paths, etc.)), 52B11. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The 1-skeleton (graph) of a convex d-polytope consists of its vertices and edges; a graph is d-vertex-connected if it has more than d vertices and remains connected after deleting any d − 1 vertices.

**Problem.** Balinski’s theorem: the 1-skeleton of every convex d-dimensional polytope is d-vertex-connected.

**How the definition helps.** Deleting any d − 1 vertices S leaves room to pick one extra vertex v₀ and pass a hyperplane {f = 0} through S ∪ {v₀} (our own). By the simplex ascent property of linear functionals on convex polytopes, every vertex with f &gt; 0 walks along edges strictly upward to a global maximizer (and similarly downward for f &lt; 0), while any vertex on {f = 0} outside S has a neighbor off the hyperplane unless S misses all of it, connecting the remaining graph in one stroke (our own).

**Wikipedia:** [Balinski's theorem](https://en.wikipedia.org/wiki/Balinski%27s_theorem). It says: “It states that, if one forms an undirected graph from the vertices and edges of a convex d-dimensional convex polyhedron or polytope (its skeleton), then the resulting graph is at least d-vertex-connected: the removal of any d − 1 vertices leaves a connected subgraph.”

**Sources:**

- M. L. Balinski, On the graph structure of convex polyhedra in n-space, Pacific J. Math. 11 (1961), 431–434
- G. M. Ziegler, Lectures on Polytopes, Springer (1995)

### Extreme points give a polytope its unique minimal generating set

**Remember:** Defining vertices as extreme points outside every open segment gives the unique minimal hull basis.

*Makes the theorem clean to state or prove.* Rank \#4460. MSC 52B05 (Combinatorial properties of polytopes and polyhedra (number of faces, shortest paths, etc.)), 52A20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A polytope is the convex hull of finitely many points. Its vertices are its extreme points, the points that lie strictly between no two distinct points of the polytope.

**Problem.** The vertices of a nonempty polytope form its unique smallest set of convex hull generators.

**How the definition helps.** Every generating set contains each vertex, because an average of other points would place the vertex strictly between two points (our own). Conversely, a nonextreme generator lies strictly between two points, whose expansions as averages of generators give it a weight below one in itself (our own). Rearranging writes it by the other generators, so it can be removed (our own).

**nLab:** [extreme point](https://ncatlab.org/nlab/show/extreme+point). It says: “those not in between any pair of points of the set.”

**Paper or page:** [Extreme Point of Convex Set not contained in Convex Hull of Subset not containing Point](https://proofwiki.org/wiki/Extreme_Point_of_Convex_Set_not_contained_in_Convex_Hull_of_Subset_not_containing_Point). It says: “Then x ∉ conv C.”

**Sources:** none listed.

### Cauchy’s rigidity theorem needs the polyhedra to be convex

**Remember:** Convexity forces four angle-sign flips per changed vertex, making rigid convex polyhedra unique.

*Rules out counterexamples.* Rank \#5144. MSC 52B10 (Three-dimensional polytopes), 52C25. arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A convex polyhedron contains the whole segment between any two of its points, so it has no inward dents. Two polyhedra are combinatorially equivalent if a bijection between their faces of all dimensions preserves inclusion in both directions.

**Problem.** Two combinatorially equivalent bounded convex polyhedra in three dimensions with congruent corresponding faces are congruent. Thus a convex polyhedron made of rigid plates joined by hinges cannot flex.

**How the definition helps.** Mark each edge by whether the angle between its two faces is larger or smaller in the second polyhedron (our own). Convexity forces at least four sign switches around each vertex with a marked edge, and Euler's formula forbids that many at every such vertex (our own). So no angle differs, and the polyhedra are congruent (our own). Without convexity the theorem fails: reflecting one vertex cap of a regular icosahedron through its base plane keeps face shapes and incidences but changes the solid.

**Wikipedia:** [Cauchy's theorem (geometry)](https://en.wikipedia.org/wiki/Cauchy%27s_theorem_%28geometry%29). It says: “To see that convexity is necessary, consider a regular icosahedron. One can "push in" a vertex to create a nonconvex polyhedron that is still combinatorially equivalent to the regular icosahedron”

**Sources:**

- [R. Connelly, A counterexample to the rigidity conjecture for polyhedra, Publ. Math. IHÉS 47 (1977) 333–338](https://doi.org/10.1007/BF02684342)

### Regular n-gons maximize area among all n-gons of fixed perimeter

**Remember:** Equilateral and equiangular polygons equalize all sides and angles, forcing maximal area at fixed perimeter.

*Makes the theorem clean to state or prove.* Rank \#5880. MSC 52B60 (Isoperimetric problems for polytopes), 52A40. arXiv math.MG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A regular n-gon is a convex n-sided polygon that is both equilateral (all sides have equal length) and equiangular (all interior angles are equal).

**Problem.** Zenodorus’s polygonal isoperimetric theorem: among all n-gons of fixed perimeter L, the regular n-gon uniquely maximizes enclosed area, attaining A = L² / (4n tan(π/n)).

**How the definition helps.** Splitting regularity into equal sides and equal angles yields two independent area-increasing moves on any non-regular n-gon: replacing two unequal adjacent sides by an isosceles triangle on the same base raises area at fixed perimeter, and inscribing in a circle (Brahmagupta / Steiner reflection) equalizes angles once sides are equal (our own). Compactness guarantees a maximizer, which must therefore be both equilateral and equiangular (our own).

**Wikipedia:** [Zenodorus (mathematician)](https://en.wikipedia.org/wiki/Zenodorus_%28mathematician%29). It says: “Of all polygons of the same number of sides and equal perimeter the equilateral and equiangular polygon is the greatest in area.”

**Sources:**

- P. M. Gruber, Convex and Discrete Geometry, Springer (2007)

### Counting empty and full faces makes polytope faces a lattice

**Remember:** Including the empty set and the whole polytope as faces guarantees every pair has a meet and join.

*Rules out counterexamples.* Rank \#6482. MSC 52B05 (Combinatorial properties of polytopes and polyhedra (number of faces, shortest paths, etc.)), 06A07. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A nonempty face of a convex polytope P is where some linear function reaches its maximum on P, and the zero function gives P itself. The empty set also counts as a face, so any two faces have a common face below and a common face above.

**Problem.** The faces of a convex polytope form a lattice: every two faces have a greatest common lower face and a least common upper face. This lattice determines the combinatorial type of the polytope.

**How the definition helps.** Faces are closed under intersection, so the meet is the intersection and the join is the intersection of all faces containing both. Combinatorial type is defined by this lattice, and a nonempty intersection of faces maximizes the sum of their functions (our own argument). Without the two extra faces, two vertices have no common lower face and opposite cube facets have no common upper face (our own examples).

**Wikipedia:** [Convex polytope](https://en.wikipedia.org/wiki/Convex_polytope). It says: “The definition of a face given above allows both the polytope itself and the empty set to be considered as faces, ensuring that every pair of faces has a join and a meet in the face lattice.”

**Sources:**

- [G. M. Ziegler, Lectures on Polytopes, Graduate Texts in Mathematics 152, Springer (1995)](https://doi.org/10.1007/978-1-4613-8431-1)
- [B. Grünbaum, Convex Polytopes, Graduate Texts in Mathematics 221, Springer (2003)](https://doi.org/10.1007/978-1-4613-0019-9)

### The moment curve exposes every small vertex set as a face

**Remember:** Placing vertices on (t, t², …, tᵈ) lets nonnegative polynomials expose any ≤ d/2 vertices as a face.

*Makes the theorem clean to state or prove.* Rank \#6564. MSC 52B05 (Combinatorial properties of polytopes and polyhedra (number of faces, shortest paths, etc.)), 52B11. arXiv math.MG. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** For d ≥ 2, a cyclic d-polytope is the convex hull of at least d+1 distinct points (t, t², …, tᵈ) of the moment curve.

**Problem.** Any nonempty subset of at most d/2 vertices of a cyclic d-polytope spans a face.

**How the definition helps.** On the moment curve, every polynomial in t of degree at most d is an affine function of the coordinates (our own). Take the product of (t − s)² over the chosen vertex parameters s, a polynomial of degree at most d (our own). It vanishes at the chosen vertices and is positive at all others (our own). So its affine function reaches its minimum on the polytope exactly on the hull of the chosen vertices, which is therefore a face (our own).

**Wikipedia:** [Cyclic polytope](https://en.wikipedia.org/wiki/Cyclic_polytope). It says: “every set of at most d/2 vertices forms a face.”

**Sources:** none listed.

### Finite convex hulls make affine images and sums of polytopes polytopes

**Remember:** Defining a V-polytope as a finite convex hull makes affine images and Minkowski sums trivial.

*True by definition.* Rank \#7169. MSC 52B11 (n-dimensional polytopes), 52B55. arXiv math.CO, math.MG. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Here a polytope is the convex hull of finitely many points, the set of their weighted averages with nonnegative weights that sum to 1.

**Problem.** The image of a convex polytope under an affine map is a convex polytope. The sum of two convex polytopes is also a convex polytope, where the sum contains every sum of one point from each.

**How the definition helps.** Affine maps preserve weighted averages, so the image is the hull of the images of the points (our own proof). Multiplying weights from the two hulls writes each sum as an average of pairwise sums of points. Conversely, such an average splits into one point from each hull, so the sum is the hull of the pairwise sums.

**Wikipedia:** [Convex polytope](https://en.wikipedia.org/wiki/Convex_polytope). It says: “This is equivalent to defining a bounded convex polytope as the convex hull of a finite set of points”

**Sources:** none listed.

### Order polytope volumes count linear extensions of a poset

**Remember:** Monotone maps P → \[0, 1\] split into one 1/n!-volume simplex per linear extension of the poset.

*True by definition.* Rank \#9202. MSC 52B20 (Lattice polytopes in convex geometry (including relations with commutative algebra and algebraic geometry)). arXiv math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The order polytope of a finite poset P is the set of functions f: P → \[0,1\] with f(a) ≤ f(b) whenever a ≤ b. A linear extension is a total order on P that keeps every comparison. Each one gives the region of the cube where the coordinates increase in that order.

**Problem.** For a partial order on n elements, n! times the order polytope’s volume counts its linear extensions.

**How the definition helps.** Each strict ordering of the coordinates gives a cube region wholly inside or wholly outside the polytope, and the inside ones are the linear extensions. Permuting coordinates gives all n! regions volume 1/n!, and ties have volume zero (our own calculation).

**Wikipedia:** [Order polytope](https://en.wikipedia.org/wiki/Order_polytope). It says: “an order polytope can be partitioned into order simplices in a canonical way”

**Sources:**

- [R. P. Stanley, Two poset polytopes (1986)](https://doi.org/10.1007/BF02187680)

### Reversing face inclusion swaps simple and simplicial polytopes

**Remember:** Simple (d facets per vertex) and simplicial (d vertices per facet) swap at once under polar duality.

*True by definition.* Rank \#10045. MSC 52B05 (Combinatorial properties of polytopes and polyhedra (number of faces, shortest paths, etc.)), 52B11. arXiv math.MG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A d-dimensional polytope is simple if exactly d facets, faces of dimension d − 1, pass through each vertex. It is simplicial if each facet has exactly d vertices, the same count with vertices and facets swapped.

**Problem.** Let P be a full-dimensional polytope with the origin in its interior. Its polar, the set of y with x·y ≤ 1 for all x in P, is simplicial exactly when P is simple.

**How the definition helps.** Polarity reverses face inclusion, so each vertex becomes a facet of the polar whose vertices match the facets through that vertex (our own). Thus d facets at every vertex become d vertices on every facet (our own). This uses the face-duality theorem for polars (our own).

**Wikipedia:** [Simplicial polytope](https://en.wikipedia.org/wiki/Simplicial_polytope). It says: “It is topologically dual to simple polytopes.”

**Sources:** none listed.

### Zonotopes as affine cube images make every face a zonotope

**Remember:** Defining a zonotope as an affine image of \[0, 1\]ⁿ makes every face the image of a cube face.

*True by definition.* Rank \#10117. MSC 52B12 (Special polytopes (linear programming, centrally symmetric, etc.)). arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A zonotope is the image of a cube \[0, 1\]ⁿ under an affine map A. A face of a polytope is the set where some linear function ℓ is largest on the polytope.

**Problem.** Every nonempty face of a zonotope is a zonotope. In particular, each facet, a face of one lower dimension, is a zonotope.

**How the definition helps.** Pull a linear function ℓ on the zonotope back to ℓ ∘ A on the cube (our own). Its maximizers on the cube form a face, which is a lower-dimensional cube. The map A sends that cube onto the maximizers of ℓ on the zonotope, so the face is a zonotope.

**Wikipedia:** [Zonotope](https://en.wikipedia.org/wiki/Zonotope). It says: “The facets of any zonotope are themselves zonotopes of one lower dimension.”

**Sources:** none listed.

### Flag transitivity makes polar duals of regular polytopes regular

**Remember:** Defining regularity by transitive symmetry on nested face flags makes polar duals regular at once.

*True by definition.* Rank \#11155. MSC 52B15 (Symmetry properties of polytopes), 51M20. arXiv math.MG, math.CO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A flag is a chain of nested faces with one face of each dimension. A full-dimensional convex polytope is regular if its symmetries carry any flag to any other. Its polar dual is the set of y with x·y ≤ 1 for all points x of the polytope.

**Problem.** Let a regular convex polytope have its vertex average at the origin. Then its polar dual is regular.

**How the definition helps.** The polar dual reverses face inclusion, so it turns each flag into a flag in reverse order. So a symmetry that carries one flag to another does the same for the reversed flags of the dual, and the dual is regular (our own proof). With the vertex average at the origin, every symmetry is orthogonal, so it also acts on the polar dual and respects the face correspondence. The work is this face correspondence, not a check of the dual's faces one by one.

**Wikipedia:** [Regular polytope](https://en.wikipedia.org/wiki/Regular_polytope). It says: “The dual of a regular polytope is also a regular polytope.”

**Sources:** none listed.

### Polygon triangulations turn diagonal flips into associahedron edges

**Remember:** Realizing polygon triangulations as polytope vertices makes diagonal flips edges and proves connectivity.

*Makes the theorem clean to state or prove.* Rank \#11684. MSC 52B12 (Special polytopes (linear programming, centrally symmetric, etc.)), 52B05. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The associahedron Kₙ is an (n − 2)-dimensional convex polytope whose vertices correspond to triangulations of a convex (n + 1)-gon (equivalently, parenthesizations of n factors) and whose edges correspond to single diagonal flips.

**Problem.** The flip graph of triangulations of a convex (n + 1)-gon is the (n − 2)-connected 1-skeleton of a convex polytope, and all associative rebracketings form a contractible cell complex.

**How the definition helps.** Realizing the combinatorics of parenthesizations and diagonal flips as the face lattice of a convex polytope automatically yields connectivity, contractibility, and Balinski’s (n − 2)-connectivity from general polytope theory (our own). The hard work is constructing coordinates (such as Loday’s or secondary-polytope realizations) whose face lattice matches partial triangulations (our own).

**Wikipedia:** [Associahedron](https://en.wikipedia.org/wiki/Associahedron). It says: “Equivalently, the vertices of an associahedron correspond to the triangulations of a regular polygon with n + 1 sides, and the edges correspond to edge flips in which a single diagonal is removed from a triangulation and replaced by a different diagonal.”

**Sources:**

- J. D. Stasheff, Homotopy associativity of H-spaces I, Trans. Amer. Math. Soc. 108 (1963), 275–292

### Schlegel projection through one facet draws polytope graphs cleanly

**Remember:** Projecting a 3-polytope from just outside one facet draws its edge graph in the plane crossing-free.

*Makes the theorem clean to state or prove.* Rank \#12244. MSC 52B10 (Three-dimensional polytopes), 52B35, 52B05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Schlegel diagram projects the boundary of a convex polytope onto one facet from a point just beyond that facet. The point lies outside the half-space of that facet and strictly inside the half-spaces of all other facets.

**Problem.** Every three-dimensional convex polytope has a Schlegel diagram that draws its vertices and edges in the plane without crossings.

**How the definition helps.** Convexity makes each ray from the projection point through the chosen facet meet the polytope in one interval that starts in the facet (our own). So each ray through the facet's interior meets the rest of the boundary exactly once, and the projection is one-to-one away from the chosen facet (our own). It draws each edge as a straight segment, and because it is one-to-one, distinct edges do not cross (our own).

**Wikipedia:** [Schlegel diagram](https://en.wikipedia.org/wiki/Schlegel_diagram). It says: “through a point just outside one of its facets.”

**Sources:** none listed.

### Origin symmetry turns lattice differences into points of the body

**Remember:** Origin symmetry and convexity turn a Blichfeldt overlap u − v in K/2 straight into a lattice point in K.

*Rules out counterexamples.* Rank \#362. MSC 52C07 (Lattices and convex bodies in n dimensions (aspects of discrete geometry)), 52A20, 11H06. arXiv math.MG, math.NT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An origin-symmetric convex body is a compact convex set with nonempty interior that contains −x whenever it contains x.

**Problem.** An origin-symmetric convex body in ℝᵈ contains a nonzero lattice point if its volume exceeds 2ᵈ times that of a basis parallelepiped of the lattice. Here the lattice is all integer combinations of a basis of ℝᵈ.

**How the definition helps.** The half-size body has volume above one lattice cell, so Blichfeldt’s theorem gives two points u and v in it differing by a nonzero lattice vector (our own). The body contains 2u and, by symmetry, −2v, so by convexity it contains their midpoint u − v (our own). Without symmetry, the rectangle \[0.1, 0.9\] × \[−3, 3\] has area above four but misses every integer point (our own).

**Paper or page:** [Theorem 5.1. (Minkowski)](https://venhance.github.io/napkin/Napkin.pdf). It says: “Let S ⊆ ℝⁿ be a convex set containing 0 which is centrally symmetric (meaning that x ∈ S ⇔ −x ∈ S).”

**Sources:** none listed.

### Dual lattices turn lattice layer spacing into reciprocal vector norms

**Remember:** The dual lattice {y : x·y ∈ ℤ ∀x ∈ L} slices L into parallel layers spaced 1/‖y‖ apart.

*True by definition.* Rank \#1939. MSC 52C07 (Lattices and convex bodies in n dimensions (aspects of discrete geometry)), 11H06. arXiv math.MG, math.NT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The dual lattice L\* of a full-rank lattice L ⊂ ℝⁿ is the set of all vectors y ∈ ℝⁿ whose inner product x·y is an integer for every x ∈ L.

**Problem.** Every nonzero vector y ∈ L\* partitions L into parallel hyperplanes spaced 1/‖y‖ apart, and Poisson summation equates a sum over L to a Fourier sum over L\*.

**How the definition helps.** By definition, x·y takes integer values on L, so the hyperplanes x·y = k cover all of L with adjacent spacing 1/‖y‖ (our own). Thus short dual vectors correspond to wide empty slabs between lattice layers, linking packing, covering, and Fourier analysis on L to short vectors of L\* (our own).

**Wikipedia:** [Dual lattice](https://en.wikipedia.org/wiki/Dual_lattice). It says: “Each f∈L∗∖{0} partitions L according to the level sets corresponding to each of the integer values. Smaller choices of f produce level sets with more distance between them; in particular, the distance between the layers is 1/\|\|f\|\|.”

**Sources:**

- J. H. Conway and N. J. A. Sloane, Sphere Packings, Lattices and Groups, 3rd ed., Springer (1999)

### Crossing number turns planar incidence bounds into a five-line graph proof

**Remember:** Minimizing edge crossings yields cr(G) ≥ e³/(64n²), proving Szemerédi–Trotter in five lines.

*Makes the theorem clean to state or prove.* Rank \#2429. MSC 52C10 (Erd?s problems and related topics of discrete geometry), 05C10. arXiv math.CO. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The crossing number cr(G) of a graph G is the minimum number of pairwise edge crossings over all drawings of G in the Euclidean plane.

**Problem.** Crossing number inequality and Szemerédi–Trotter theorem: any simple graph with n vertices and e ≥ 4n edges has cr(G) ≥ e³/(64n²), which bounds incidences between n points and m lines by O(n<sup>(2/3)</sup>m<sup>(2/3)</sup> + n + m).

**How the definition helps.** Sampling each vertex independently with probability p turns Euler’s bound cr ≥ e − 3n into p⁴ cr ≥ p²e − 3pn, optimizing p = 4n/e gives the crossing lemma (our own). Drawing consecutive points along each line as graph edges has at most m²/2 crossings, so comparing upper and lower bounds on cr immediately yields Szemerédi–Trotter (Székely’s proof) (our own).

**Wikipedia:** [Szemerédi–Trotter theorem](https://en.wikipedia.org/wiki/Szemer%C3%A9di%E2%80%93Trotter_theorem). It says: “Later, László Székely discovered a much simpler proof using the crossing number inequality for graphs.”

**Sources:**

- L. A. Székely, Crossing numbers and hard Erdős problems in discrete geometry, Combin. Probab. Comput. 6 (1997), 353–358

### Hexagonal Voronoi cells prove π/√12 is the densest planar circle packing

**Remember:** Comparing each disk to its Voronoi cell bounds planar packing density by the circumscribed hexagon’s π/(2√3).

*Makes the theorem clean to state or prove.* Rank \#2487. MSC 52C15 (Packing and covering in 2 dimensions (aspects of discrete geometry)), 52C05. arXiv math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a packing of congruent unit disks in the plane, the packing density is the asymptotic fraction of area covered, and each disk sits inside its Voronoi cell of points closer to its center than to any other center.

**Problem.** Thue–Fejes Tóth theorem: no packing of congruent disks in the Euclidean plane has density exceeding π / (2√3) ≈ 0.9069, attained by the hexagonal lattice packing.

**How the definition helps.** Assigning each disk to its disjoint Voronoi cell (or splitting space into Delaunay triangles) reduces a global packing problem to a local cell-area bound (our own). Because each unit disk is contained inside its Voronoi polygon and Euler’s formula limits the average Voronoi polygon to at most 6 sides, the area of a circumscribed k-gon is convex in k and minimized on average at the regular hexagon of area 2√3, yielding density ≤ π / (2√3) (our own).

**Wikipedia:** [Circle packing](https://en.wikipedia.org/wiki/Circle_packing). It says: “In 1890, Axel Thue published a proof that this same density is optimal among all packings, not just lattice packings, but his proof was considered by some to be incomplete. The first rigorous proof is attributed to László Fejes Tóth in 1942.”

**Sources:**

- L. Fejes Tóth, Regular Figures, Pergamon Press (1964)
- P. Brass, W. Moser, and J. Pach, Research Problems in Discrete Geometry, Springer (2005)

### Folding modulo a lattice cell makes Blichfeldt’s pigeonhole lemma immediate

**Remember:** Wrapping a set of area &gt; 1 onto the unit torus forces overlap, giving two points that differ by a nonzero integer.

*Makes the theorem clean to state or prove.* Rank \#3017. MSC 52C05 (Lattices and convex bodies in 2 dimensions (aspects of discrete geometry)), 52C07. arXiv math.MG, math.NT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Reducing points of ℝ² modulo a lattice Λ maps every point into a fundamental cell F of area det(Λ), partitioning any measurable set S into lattice-translated pieces S ∩ (F + v) shifted back into F.

**Problem.** Blichfeldt’s theorem: any measurable subset of ℝᵈ with volume strictly greater than det(Λ) contains two distinct points whose difference is a nonzero vector of Λ (and any planar set of area A can be shifted to cover at least ⌈A⌉ points of ℤ²).

**How the definition helps.** Translating each piece S ∩ (F + v) by −v packs disjoint subsets of S inside the single cell F without changing total volume (our own). Since the summed volumes exceed vol(F) = det(Λ), two translated pieces must overlap at some point x − v₁ = y − v₂, yielding x − y = v₁ − v₂ ∈ Λ \\ {0} by a continuous pigeonhole principle (our own).

**Wikipedia:** [Blichfeldt's theorem](https://en.wikipedia.org/wiki/Blichfeldt%27s_theorem). It says: “Blichfeldt's theorem is a mathematical theorem in the geometry of numbers, stating that whenever a set in the Euclidean plane has area A, it can be shifted to include at least A points of the square lattice.”

**Sources:**

- H. F. Blichfeldt, A new principle in the geometry of numbers, with some applications, Trans. Amer. Math. Soc. 15 (1914), 227–235
- J. Matoušek, Lectures on Discrete Geometry, Springer (2002)

### Orbifold Euler characteristic classifies all 17 wallpaper groups by cost sum

**Remember:** Assigning curvature costs to mirrors, gyration cones, and glides reduces the 17 wallpaper groups to summing to 2.

*True by definition.* Rank \#4535. MSC 52C20 (Tilings in 2 dimensions (aspects of discrete geometry)), 20H15. arXiv math.MG, math.GT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The quotient of the Euclidean plane by a discrete cocompact isometry group G is a flat 2-orbifold, whose Conway orbifold signature lists its handles, cross-caps, mirror boundaries, gyration points of order p, and corner reflectors of order q, each with an explicit fractional Euler cost.

**Problem.** Conway’s Magic Theorem (Fedorov’s classification): there are exactly 17 wallpaper groups in the Euclidean plane, corresponding bijectively to the 17 orbifold signatures whose feature costs sum to 2.

**How the definition helps.** Passing to the quotient orbifold collapses infinite planar symmetry patterns into a compact 2-surface with cone and mirror singularities whose orbifold Euler characteristic χ = 2 − (sum of feature costs) must equal 0 because the plane is flat (our own). Solving the tiny Egyptian-fraction equation (sum of costs) = 2 enumerates all 17 wallpaper groups in a few lines with zero geometric casework (our own).

**Wikipedia:** [Orbifold notation](https://en.wikipedia.org/wiki/Orbifold_notation). It says: “Indeed, Conway's "Magic Theorem" indicates that the 17 wallpaper groups are exactly those with the sum of the feature values equal to 2.”

**Sources:**

- J. H. Conway, H. Burgiel, and C. Goodman-Strauss, The Symmetries of Things, A K Peters (2008)

### Lagrange–Gauss reduction turns shortest 2D lattice vectors into reduced pairs

**Remember:** Requiring ‖u‖ ≤ ‖v‖ and 2\|u·v\| ≤ ‖u‖² forces angle in \[π/3, 2π/3\], making u a shortest 2D lattice vector at once.

*Makes the theorem clean to state or prove.* Rank \#5217. MSC 52C05 (Lattices and convex bodies in 2 dimensions (aspects of discrete geometry)), 11H06. arXiv math.NT, math.MG. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** A basis (u, v) of a two-dimensional lattice Λ ⊆ ℝ² is Lagrange–Gauss reduced if ‖u‖ ≤ ‖v‖ and 2\|u · v\| ≤ ‖u‖² (equivalently, the angle between u and v lies in \[π/3, 2π/3\]).

**Problem.** In any Lagrange–Gauss reduced basis (u, v) of a 2D lattice, u is a shortest nonzero lattice vector and v is a shortest vector independent of u; moreover, ‖u‖² ≤ (2/√3) det(Λ), giving Hermite’s constant γ₂ = 2/√3.

**How the definition helps.** Expanding ‖au + bv‖² = a²‖u‖² + 2ab(u·v) + b²‖v‖² with 2\|u·v\| ≤ ‖u‖² ≤ ‖v‖² gives ‖au + bv‖² ≥ (a² − \|ab\| + b²)‖u‖² ≥ ‖u‖² for every nonzero integer pair (a, b) in one line of algebra (our own). The angle bound sin θ ≥ √3/2 immediately yields det(Λ) = ‖u‖‖v‖ sin θ ≥ (√3/2)‖u‖², proving γ₂ = 2/√3 cleanly (our own).

**Wikipedia:** [Lattice reduction](https://en.wikipedia.org/wiki/Lattice_reduction). It says: “Historically reduction theory was first studied by Lagrange (1773) and independently by Gauss (1801), in order to classify binary quadratic forms, a classic problem in number theory.”

**Sources:**

- P. Q. Nguyen and B. Vallée (eds.), The LLL Algorithm: Survey and Applications, Springer (2010)

### Projective point-line duality turns collinearity into concurrency

**Remember:** Swapping points and lines while preserving incidence lets every planar theorem prove its dual for free.

*True by definition.* Rank \#5951. MSC 52C30 (Planar arrangements of lines and pseudolines (aspects of discrete geometry)), 51A05. arXiv math.MG, cs.CG. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A plane duality in projective geometry is an incidence-preserving bijection exchanging points and lines, for instance mapping point (a, b) to line y = ax − b and vice versa.

**Problem.** Principle of plane duality: every incidence theorem about points and lines in the projective plane yields a dual theorem with points and lines, collinearity and concurrency, interchanged.

**How the definition helps.** Because the incidence relation x·u = 0 is symmetric between homogeneous point vectors x and line vectors u, swapping their labels leaves every axiom and proof untouched (our own). In discrete geometry this converts finite point sets straight into line arrangements and convex hulls into lower envelopes (our own).

**Wikipedia:** [Duality (projective geometry)](https://en.wikipedia.org/wiki/Duality_%28projective_geometry%29). It says: “A plane duality is a map from a projective plane C = (P, L, I) to its dual plane C∗ = (L, P, I∗) (see § Principle of duality above) which preserves incidence.”

**Sources:**

- H. S. M. Coxeter, Projective Geometry, 2nd ed., Springer (1987)

### Inscribed hexagonal cells prove 2π/√27 is the thinnest planar circle covering

**Remember:** Bounding each Dirichlet cell inside its disk shows the hexagonal grid minimizes planar circle covering density.

*Makes the theorem clean to state or prove.* Rank \#7240. MSC 52C15 (Packing and covering in 2 dimensions (aspects of discrete geometry)), 52C20. arXiv math.MG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A covering of the plane by congruent unit disks has covering density equal to the asymptotic ratio of total disk area to covered region area; every point belongs to the Dirichlet (Voronoi) cell of its nearest disk center, which lies wholly inside that disk.

**Problem.** Kershner’s theorem: no covering of the Euclidean plane by congruent disks has covering density below 2π / (3√3) ≈ 1.2092, attained uniquely by the hexagonal lattice arrangement.

**How the definition helps.** Because the disks cover the plane, each disk contains its entire Dirichlet polygon, so minimizing covering density reduces to maximizing the average area of a polygon inscribed in a unit disk (our own). By Euler’s formula the Dirichlet cells average at most 6 sides, and the maximum area of an inscribed k-gon is concave in k, peaking on average at the regular hexagon of area 3√3 / 2 and giving density ≥ π / (3√3 / 2) = 2π / (3√3) (our own).

**Wikipedia:** [Overlapping circles grid](https://en.wikipedia.org/wiki/Overlapping_circles_grid). It says: “Richard Kershner showed in 1939 that no arrangement of circles can cover the plane more efficiently than this hexagonal lattice arrangement.”

**Sources:**

- R. Kershner, The number of circles covering a set, Amer. J. Math. 61 (1939), 665–671
- L. Fejes Tóth, Regular Figures, Pergamon Press (1964)

### Beck’s dichotomy splits planar points into one heavy line or Ω(n²) lines

**Remember:** Binning connecting lines by point multiplicity turns Szemerédi–Trotter into Beck’s collinearity-or-Ω(n²) dichotomy.

*Makes the theorem clean to state or prove.* Rank \#7315. MSC 52C10 (Erd?s problems and related topics of discrete geometry), 52C30. arXiv math.CO, cs.CG. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A line is determined by a finite planar point set P if it passes through at least two points of P; a point pair is j-rich if its connecting line contains between 2ʲ and 2<sup>j+1</sup> points of P.

**Problem.** Beck’s theorem: there exist absolute constants c₁, c₂ &gt; 0 such that for any n points in the plane, either at least c₁n points are collinear, or the points determine at least c₂n² distinct lines.

**How the definition helps.** Partitioning all n(n − 1)/2 point pairs by dyadic buckets of line richness lets the Szemerédi–Trotter incidence bound cap the number of pairs on lines of intermediate richness (2ʲ between C and n/C) to a tiny fraction of n² (our own). If no line has &gt; n/C points, a constant fraction of all pairs must lie on lines of richness &lt; C, forcing Ω(n²) distinct lines immediately (our own).

**Wikipedia:** [Beck's theorem (geometry)](https://en.wikipedia.org/wiki/Beck%27s_theorem_%28geometry%29). It says: “Beck's theorem says that finite collections of points in the plane fall into one of two extremes; one where a large fraction of points lie on a single line, and one where a large number of lines are needed to connect all the points.”

**Sources:**

- J. Beck, On the lattice property of the plane and some problems of Dirac, Motzkin and Erdős in combinatorial geometry, Combinatorica 3 (1983), 281–297

### Pseudoline arrangements relax straightness to pairwise single crossings

**Remember:** Replacing lines by curves crossing once each separates combinatorial arrangement theorems from stretchability.

*Makes the theorem clean to state or prove.* Rank \#9278. MSC 52C30 (Planar arrangements of lines and pseudolines (aspects of discrete geometry)), 52C40. arXiv math.CO, cs.CG. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An arrangement of pseudolines in the real projective plane is a finite family of simple closed curves (non-contractible loops) any two of which intersect in exactly one crossing point.

**Problem.** Levi’s enlargement lemma and non-stretchability: any two points in a pseudoline arrangement can be joined by a new pseudoline preserving single crossings, yet not every pseudoline arrangement is stretchable to straight lines (starting at 9 pseudolines via Pappus’s configuration).

**How the definition helps.** Dropping algebraic straightness in favor of the single-crossing topological axiom preserves combinatorial theorems like Euler’s face count, zone complexity, and Levi’s enlargement while revealing exactly where algebraic geometry (Pappus, Desargues, and the existential theory of the reals) enters via stretchability (our own).

**Wikipedia:** [Arrangement of lines](https://en.wikipedia.org/wiki/Arrangement_of_lines). It says: “An arrangement of pseudolines is a family of curves that share similar topological properties with a line arrangement. These can be defined in the projective plane as simple closed curves any two of which meet in a single crossing point.”

**Sources:**

- B. Grünbaum, Arrangements and Spreads, CBMS Regional Conf. Ser. Math. 10, AMS (1972)

### Line zones keep incremental arrangement construction linear per line

**Remember:** Isolating the cells cut by one new line proves their boundary complexity is O(n), not O(n²).

*Makes the theorem clean to state or prove.* Rank \#10195. MSC 52C30 (Planar arrangements of lines and pseudolines (aspects of discrete geometry)), 52C45. arXiv cs.CG, math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given an arrangement of n lines in the plane and an additional line ℓ, the zone of ℓ is the collection of all faces of the arrangement intersected by ℓ, and its complexity is the total number of edges bounding those faces.

**Problem.** Zone theorem: the zone of any line in an arrangement of n lines in the plane has complexity O(n), allowing the full arrangement to be built incrementally in O(n²) time.

**How the definition helps.** Focusing on the local strip of cells touched by ℓ allows induction by deleting a rightmost line, which splits at most a constant number of zone edges (our own). Knowing each inserted line walks through only O(n) edges makes incremental construction optimal in O(n²) total time (our own).

**Wikipedia:** [Zone theorem](https://en.wikipedia.org/wiki/Zone_theorem). It says: “Given a set of n lines L, the line arrangement A(L), and a line l (not belonging to L), the zone of l is the set of faces intersected by l.”

**Sources:**

- H. Edelsbrunner, R. Seidel, and M. Sharir, On the zone theorem for hyperplane arrangements, SIAM J. Comput. 22 (1993), 418–429

### Half-open parallelepipeds make lattice translates tile space disjointly

**Remember:** Taking basis coefficients in \[0, 1) splits every point uniquely into lattice shift plus tile remainder.

*True by definition. Confidence: medium.* Rank \#11224. MSC 52C07 (Lattices and convex bodies in n dimensions (aspects of discrete geometry)), 11H06. arXiv math.MG, math.NT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a lattice basis b₁, …, bₙ of ℝⁿ, the half-open parallelepiped is the set of points c₁b₁+⋯+cₙbₙ with each cᵢ in \[0, 1). Leaving out 1 stops neighbouring copies from sharing boundary faces.

**Problem.** The translates of the half-open parallelepiped by the lattice vectors are disjoint and cover ℝⁿ.

**How the definition helps.** In basis coordinates, each coordinate of a point splits uniquely into its floor and a remainder in \[0, 1) (our own). The floors pick the lattice translate and the remainders pick the point in it, which proves both cover and disjointness.

**Wikipedia:** [Lattice (group)](https://en.wikipedia.org/wiki/Lattice_%28group%29). It says: “A lattice fills the whole of ℝⁿ with equal tiles, copies of the n-dimensional parallelepiped spanned by the basis vectors”

**Sources:** none listed.

### Power diagrams are flat slices of higher-dimensional Voronoi diagrams

**Remember:** Lifting weighted sites to height √(K − wₚ) turns any power diagram into a Voronoi cross-section.

*True by definition.* Rank \#12510. MSC 52C22 (Tilings in n dimensions (aspects of discrete geometry)). arXiv cs.CG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The power diagram of finitely many weighted sites assigns to each point x the sites p that minimize ‖x−p‖² − wₚ. Here wₚ is the real weight of the site p, and an ordinary Voronoi diagram is the case of equal weights.

**Problem.** Every power diagram of finitely many Euclidean sites is a flat slice of an ordinary Voronoi diagram in one higher dimension.

**How the definition helps.** Lift each site p to height √(K − wₚ) in one more dimension, where K is at least every weight (our own). For a point x at height zero, the squared distance to the lifted site is ‖x−p‖² + K − wₚ (our own). The common constant K keeps every minimizer, including ties, so the power diagram is the height-zero slice of the lifted Voronoi diagram.

**Wikipedia:** [Power diagram](https://en.wikipedia.org/wiki/Power_diagram). It says: “interpreted as a planar cross-section of an unweighted three-dimensional Voronoi diagram”

**Sources:**

- [F. Aurenhammer, Power Diagrams: Properties, Algorithms and Applications (1987)](https://doi.org/10.1137/0216006)

### Hole-free polygon triangulations have tree duals

**Remember:** Each diagonal of a simple polygon splits it in two, making its triangulation’s dual graph a tree.

*Rules out counterexamples.* Rank \#12695. MSC 52C20 (Tilings in 2 dimensions (aspects of discrete geometry)). arXiv cs.CG. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A triangulation of a simple polygon cuts it into triangles whose vertices are all vertices of the polygon. A simple polygon is bounded by a single closed chain with no crossings. The dual graph of the triangulation has one vertex per triangle and joins two triangles when they share an edge.

**Problem.** The dual graph of every triangulation of a simple polygon is a tree.

**How the definition helps.** Every interior edge of the triangulation is a diagonal, which cuts the polygon into two pieces (our own). The dual graph is connected, and removing any of its edges splits it along that diagonal, so it is a tree (our own proof). Between two concentric aligned squares, triangulating the four trapezoids gives a cycle. Joining an interior point of a triangle to its corners also gives a cycle.

**Wikipedia:** [Art gallery problem](https://en.wikipedia.org/wiki/Art_gallery_problem). It says: “the weak dual graph to the triangulation (the undirected graph having one vertex per triangle and one edge per pair of adjacent triangles) is a tree”

**Sources:** none listed.

### Strict-tie relative neighborhood graphs contain every minimum tree

**Remember:** Blocking an edge only for a strictly closer third site keeps every minimum spanning tree inside.

*Rules out counterexamples.* Rank \#13383. MSC 52C45 (Combinatorial complexity of geometric structures). arXiv cs.CG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The relative neighborhood graph joins two sites unless some third site is strictly closer to both of them than they are to each other.

**Problem.** For finitely many distinct plane sites, every spanning tree of least total length lies in the relative neighborhood graph.

**How the definition helps.** A third site strictly closer to both ends of a minimum-tree edge would let a cheaper link replace that edge (our own). Deleting the edge splits the tree in two, and the third site links to the endpoint in the other part. Rejecting ties instead would delete every edge of an equilateral triangle.

**Wikipedia:** [Relative neighborhood graph](https://en.wikipedia.org/wiki/Relative_neighborhood_graph). It says: “the Euclidean minimum spanning tree is a subgraph of it”

**Sources:**

- [G. T. Toussaint, The relative neighbourhood graph of a finite planar set (1980)](https://doi.org/10.1016/0031-3203(80)90066-7)

### The supremum formula makes the convex conjugate convex and closed

**Remember:** Defining f\*(p) = supₓ(⟨p, x⟩ − f(x)) as a supremum of affine functions makes f\* convex and closed.

*True by definition.* Rank \#208. MSC 52A41 (Convex functions and convex programs in convex geometry), 26B25, 49N15. arXiv math.OC, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The convex conjugate f⁎(p) is the supremum of ⟨p,x⟩ − f(x) over all x where f is finite. Here f on ℝⁿ is finite somewhere and never −∞. So f⁎ is a supremum of affine functions of p, one for each such x.

**Problem.** The conjugate is convex, and its epigraph, the set of points on or above its graph, is closed. This holds even when f itself is not convex.

**How the definition helps.** The epigraph of a supremum of affine functions is the intersection of their closed upper half-spaces. An intersection of closed convex sets is closed and convex, whatever f is.

**Wikipedia:** [Convex conjugate](https://en.wikipedia.org/wiki/Convex_conjugate). It says: “The convex conjugate of a function is always lower semi-continuous.”

**Sources:** none listed.

### Outer volume derivatives turn Brunn–Minkowski into isoperimetry

**Remember:** Defining surface area as d/dt vol(K + tB) at 0 makes Brunn–Minkowski prove balls minimize area.

*True by definition.* Rank \#595. MSC 52A40 (Inequalities and extremum problems involving convexity in convex geometry), 52A38. arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** For a convex body K, let V(t) be the volume of the points within distance t of K. Its surface area is the right derivative V′(0), the rate at which volume grows as the body thickens.

**Problem.** Among compact convex sets with interior and a given volume in ℝⁿ, a ball has the least surface area.

**How the definition helps.** Brunn–Minkowski gives V(t)¹⁄ⁿ ≥ V(0)¹⁄ⁿ + t·vol(B)¹⁄ⁿ for the unit ball B, with equality at t = 0 (our own). Differentiating at zero bounds V′(0) below by a quantity that depends only on V(0), and balls attain it. The Minkowski–Steiner formula identifies V′(0) with boundary area.

**Wikipedia:** [Brunn–Minkowski theorem](https://en.wikipedia.org/wiki/Brunn%E2%80%93Minkowski_theorem). It says: “This agrees with the usual meaning of surface area by the Minkowski-Steiner formula.”

**Sources:**

- [Hermann Minkowski, Volumen und Oberfläche, Mathematische Annalen 57 (1903)](https://doi.org/10.1007/BF01445180)

### Extreme points generate every compact convex set in locally convex spaces

**Remember:** Points outside open chords form minimal faces; hyperplane separation shrinks faces to singletons for Krein–Milman.

*True by definition.* Rank \#795. MSC 52A07 (Convex sets in topological vector spaces (aspects of convex geometry)), 46A55. arXiv math.FA, math.MG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A point p of a convex set K in a locally convex topological vector space is an extreme point if it does not lie strictly between any two distinct points of K. An extreme subset is a nonempty closed face that swallows endpoints of any segment of K meeting it in the interior.

**Problem.** Krein–Milman theorem: every compact convex set K in a Hausdorff locally convex topological vector space equals the closed convex hull of its extreme points.

**How the definition helps.** Defining extreme subsets turns finding extreme points into a Zorn’s-lemma descent to a minimal nonempty compact extreme subset (our own). By local convexity, continuous linear functionals separate points, so any non-singleton extreme subset splits along a maximizing hyperplane into a strictly smaller extreme subset, forcing it to be a single extreme point (our own). The hard work moves into Hahn–Banach separation and compactness.

**Wikipedia:** [Krein–Milman theorem](https://en.wikipedia.org/wiki/Krein%E2%80%93Milman_theorem). It says: “If K is a subset of X and p∈K, then p is called an extreme point of K if it does not lie between any two distinct points of K.”

**Sources:**

- W. Rudin, Functional Analysis, 2nd ed., McGraw-Hill (1991)
- M. Krein and D. Milman, On extreme points of regular convex sets, Studia Math. 9 (1940), 133–138

### John’s maximal ellipsoid bounds every symmetric body within √n

**Remember:** Putting the unit ball as maximal inscribed ellipsoid gives contact vectors bounding K inside √n B.

*True by definition.* Rank \#1145. MSC 52A40 (Inequalities and extremum problems involving convexity in convex geometry), 46B07. arXiv math.MG, math.FA. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A convex body symmetric about zero is in John’s position if the ellipsoid of largest volume inside it is the unit ball. A contact vector is a unit vector that lies on the boundary of the body.

**Problem.** In dimension n, a convex body symmetric about zero and in John’s position lies inside the concentric ball of radius √n.

**How the definition helps.** John’s theorem gives contact vectors uᵢ and positive weights cᵢ with ∑ cᵢ uᵢuᵢᵀ = I, so ‖x‖² = ∑ cᵢ (x · uᵢ)² for every x. For x in the body, the supporting hyperplanes at ±uᵢ give \|x · uᵢ\| ≤ 1, so ‖x‖² ≤ ∑ cᵢ (our own proof). The trace of the identity gives ∑ cᵢ = n. The work is John’s theorem, which turns maximal volume into this decomposition.

**Wikipedia:** [John ellipsoid](https://en.wikipedia.org/wiki/John_ellipsoid). It says: “x = ∑ᵐᵢ₌₁ cᵢ (x · uᵢ) uᵢ.”

**Sources:**

- [Fritz John, Extremum Problems with Inequalities as Subsidiary Conditions (1948, reprinted)](https://doi.org/10.1007/978-1-4612-5412-6_25)

### Log-concavity lifts Brunn–Minkowski from sets to functional integrals

**Remember:** Taking log f concave turns convex indicators into functions whose integrals obey Prékopa–Leindler.

*Makes the theorem clean to state or prove.* Rank \#1554. MSC 52A40 (Inequalities and extremum problems involving convexity in convex geometry), 52A23. arXiv math.MG, math.FA. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A nonnegative function f on ℝⁿ is log-concave if f(θx + (1 − θ)y) ≥ f(x)<sup>θ</sup> f(y)<sup>(1−θ)</sup> for all x, y and 0 &lt; θ &lt; 1, which includes 0–1 indicator functions of convex sets and Gaussians.

**Problem.** Prékopa–Leindler inequality: marginals and convolutions of log-concave functions remain log-concave, and applying it to indicators of sets A and B directly implies the Brunn–Minkowski inequality.

**How the definition helps.** Replacing sets by log-concave densities turns Minkowski sums into supremal convolutions and volumes into integrals, allowing a clean induction on dimension from 1D (our own). Setting f = 1<sub>A</sub>, g = 1<sub>B</sub>, h = 1<sub>(1−λ)A + λB</sub> recovers vol((1−λ)A + λB) ≥ vol(A)<sup>(1−λ)</sup> vol(B)<sup>λ</sup> immediately (our own).

**Wikipedia:** [Logarithmically concave function](https://en.wikipedia.org/wiki/Logarithmically_concave_function). It says: “Examples of log-concave functions are the 0-1 indicator functions of convex sets (which requires the more flexible definition), and the Gaussian function.”

**Sources:**

- A. Prékopa, On logarithmic concave measures and functions, Acta Sci. Math. 34 (1973), 335–343
- R. J. Gardner, The Brunn–Minkowski inequality, Bull. Amer. Math. Soc. 39 (2002), 355–405

### Polynomial coefficients make mixed volume multilinear under addition

**Remember:** Reading mixed volumes off the volume polynomial of ∑ tᵢKᵢ makes multilinearity pure algebra.

*True by definition.* Rank \#2114. MSC 52A39 (Mixed volumes and related topics in convex geometry). arXiv math.MG. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For convex bodies K₁, …, Kₙ in ℝⁿ, the volume of t₁K₁ + ⋯ + tₙKₙ is a polynomial in the nonnegative weights. Their mixed volume is the coefficient of t₁⋯tₙ divided by n!, the part using each weight once.

**Problem.** Mixed volume is symmetric and additive under Minkowski addition in each argument. Scaling any one argument by a positive factor scales the mixed volume by the same factor.

**How the definition helps.** Both rules become coefficient checks in the volume polynomial (our own proof). For a first argument αA + βB, give A and B their own weights and substitute αt₁ and βt₁. The coefficient then collects α and β times the two mixed volumes, and renaming weights gives symmetry.

**Wikipedia:** [Mixed volume](https://en.wikipedia.org/wiki/Mixed_volume). It says: “One can show that f is a homogeneous polynomial of degree n, so can be written as”

**Sources:** none listed.

### Tverberg partitions generalize Radon splits to r intersecting convex hulls

**Remember:** Splitting (d+1)(r−1)+1 points into r parts with meeting hulls lifts Radon’s bipartition to Tverberg’s theorem.

*Makes the theorem clean to state or prove.* Rank \#2695. MSC 52A37 (Other problems of combinatorial convexity), 52A35. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Tverberg r-partition of a finite point set P ⊆ ℝᵈ is a partition of P into r pairwise disjoint subsets P₁, …, Pᵣ whose convex hulls all share at least one common point.

**Problem.** Tverberg’s theorem: every set of (d + 1)(r − 1) + 1 points in ℝᵈ admits a Tverberg r-partition.

**How the definition helps.** Framing the problem as a single point lying simultaneously in r disjoint convex hulls lets Sarkaria’s tensor-product lift embed the points into ℝ<sup>(d+1)(r−1)</sup> so that a colorful Carathéodory representation of the origin directly decodes into r disjoint convex combinations with identical barycenter (our own). The hard work sits in Bárány’s colorful Carathéodory theorem.

**Wikipedia:** [Tverberg's theorem](https://en.wikipedia.org/wiki/Tverberg%27s_theorem). It says: “Specifically, for any positive integers d,r and any set of (d+1)(r−1)+1 points in d-dimensional Euclidean space there exists a partition of the given points into r subsets whose convex hulls all have a common point”

**Sources:**

- H. Tverberg, A generalization of Radon’s theorem, J. London Math. Soc. 41 (1966), 123–128
- J. Matoušek, Lectures on Discrete Geometry, Springer (2002)

### Support functions turn Blaschke selection into Arzelà–Ascoli

**Remember:** Identifying compact convex sets with Lipschitz support functions turns Blaschke selection into Arzelà–Ascoli.

*Makes the theorem clean to state or prove.* Rank \#3916. MSC 52A27 (Approximation by convex sets). arXiv math.MG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The support function of a nonempty compact convex set gives its largest dot product with each unit direction. The Hausdorff distance between two such sets is the least r for which each set lies within distance r of the other.

**Problem.** Within a fixed Euclidean ball, every sequence of nonempty compact convex sets has a subsequence converging in Hausdorff distance. Its limit is again nonempty, compact and convex.

**How the definition helps.** For these sets, the Hausdorff distance equals the largest gap between the two support functions. Inside an origin-centred ball of radius R, support functions are bounded by R and R-Lipschitz on the unit sphere, so Arzelà–Ascoli applies (our own). A subsequence converges uniformly, and its sublinear limit is the support function of a nonempty compact convex set. The distance identity turns uniform convergence into Hausdorff convergence.

**Wikipedia:** [Support function](https://en.wikipedia.org/wiki/Support_function). It says: “The mapping τ is an isometry between this cone, endowed with the Hausdorff metric, and a subcone of the family of continuous functions on Sⁿ⁻¹ with the uniform norm.”

**Sources:** none listed.

### Steiner coefficients give quermassintegrals their scaling and invariance

**Remember:** Defining Wⱼ(K) via the tʲ coefficient of vol(K + tB) makes motion invariance and scaling immediate.

*True by definition.* Rank \#5457. MSC 52A39 (Mixed volumes and related topics in convex geometry), 52A22. arXiv math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a convex body K in ℝⁿ, Steiner’s formula expresses the volume within distance t ≥ 0 of K as a polynomial in t. For 0 ≤ j ≤ n, the quermassintegral Wⱼ(K) is the coefficient of tʲ divided by the binomial coefficient n choose j.

**Problem.** Rigid motions leave each Wⱼ unchanged. Scaling the body by s &gt; 0 multiplies Wⱼ by sⁿ⁻ʲ.

**How the definition helps.** The coefficients depend only on thickened volumes, which rigid motions preserve (our own). The t-thickening of sK is s times the (t/s)-thickening of K, so its volume is sⁿ times a polynomial in t/s. So the coefficient of tʲ gains the factor sⁿ⁻ʲ.

**Wikipedia:** [Hadwiger's theorem](https://en.wikipedia.org/wiki/Hadwiger%27s_theorem). It says: “The quermassintegrals Wⱼ : 𝕂ⁿ → ℝ are defined via Steiner's formula”

**Sources:** none listed.

### Surface area measures give the Minkowski problem an exact solution

**Remember:** Replacing Gauss curvature by the normal-direction Borel measure solves Minkowski’s problem without smoothness.

*Makes the theorem clean to state or prove.* Rank \#5531. MSC 52A39 (Mixed volumes and related topics in convex geometry), 35J96. arXiv math.MG, math.AP. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The surface area measure of a convex body K gives each set of unit vectors the area of the boundary part with outer normals in it. It needs no smoothness.

**Problem.** A Borel measure μ on the unit sphere is a surface area measure exactly when μ has centroid 0 and does not live on a great subsphere. The convex body, which has interior, is then unique up to translation.

**How the definition helps.** Measures pass to weak limits, so one solves the problem for finitely many point masses with polytopes and takes limits by Blaschke’s compactness theorem (our own). Both conditions are necessary: area-weighted outer normals sum to zero, and a body with interior has normals off every great subsphere (our own). Uniqueness comes from the equality case of Minkowski’s inequality for mixed volumes (our own).

**Wikipedia:** [Minkowski problem](https://en.wikipedia.org/wiki/Minkowski_problem). It says: “a Borel measure μ on the unit sphere is the surface area measure of a convex body if and only if μ has centroid at the origin and is not concentrated on a great subsphere.”

**Sources:**

- [Hermann Minkowski, Volumen und Oberfläche, Mathematische Annalen 57 (1903), 447–495](https://doi.org/10.1007/BF01445180)

### Mahler volume is linearly invariant and maximized by ellipsoids

**Remember:** Multiplying vol(K)·vol(K°) cancels linear determinants, creating an invariant maximized by ellipsoids.

*Makes the theorem clean to state or prove.* Rank \#9794. MSC 52A40 (Inequalities and extremum problems involving convexity in convex geometry), 52A21. arXiv math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Mahler volume of an origin-symmetric convex body K in ℝⁿ is the dimensionless product M(K) = vol(K)·vol(K°), where K° = {y : x·y ≤ 1 for all x ∈ K} is the polar body of K.

**Problem.** Blaschke–Santaló inequality: M(K) is invariant under all invertible linear transformations and attains its maximum uniquely on ellipsoids.

**How the definition helps.** Under any invertible linear map T, the polar transforms as (TK)° = T⁻ᵀK°, so the factors \|det T\| and \|det T\|⁻¹ cancel identically (our own). Steiner symmetrization increases M(K) while preserving linear invariance, driving bodies toward the Euclidean ball (our own).

**Wikipedia:** [Mahler volume](https://en.wikipedia.org/wiki/Mahler_volume). It says: “In convex geometry, the Mahler volume of a centrally symmetric convex body is a dimensionless quantity that is associated with the body and is invariant under linear transformations.”

**Sources:**

- L. A. Santaló, Un invariante afin para los cuerpos convexos del espacio de n dimensiones, Portugal. Math. 8 (1949), 155–161

### Nondegenerate equilibria on 3D convex bodies obey Euler’s index formula

**Remember:** Nondegenerate distance critical points isolate minima, maxima, and saddles so Morse theory gives S + U − H = 2.

*Rules out counterexamples.* Rank \#10400. MSC 52A15 (Convex sets in 3 dimensions (including convex surfaces)). arXiv math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Equilibria of a smooth convex body about an interior point c are the critical points on the boundary of the squared distance from c. One is nondegenerate if its second-derivative matrix in local surface coordinates has no zero eigenvalue, making it an isolated minimum (stable), maximum (unstable) or saddle.

**Problem.** For a smooth convex body in three dimensions with only nondegenerate equilibria, stable plus unstable equilibria minus saddles equals two.

**How the definition helps.** Morse theory counts nondegenerate critical points with signs, plus for minima and maxima, minus for saddles (our own account), and the total is the sphere's Euler characteristic, two. Without nondegeneracy, every point of a round sphere is an equilibrium relative to its center (our own counterexample).

**Paper or page:** [Centroids and equilibrium points of convex bodies](https://arxiv.org/abs/2407.19177v2). It says: “S−H+U=2.”

**Sources:**

- [Centroids and equilibrium points of convex bodies (Theorem 3.4)](https://arxiv.org/abs/2407.19177v2)

### Well-separated compact families forbid (k − 2)-dimensional flat transversals

**Remember:** Hyperplane separation of every subfamily split blocks affine dependences, ruling out (k − 2)-flat transversals.

*Makes the theorem clean to state or prove.* Rank \#10798. MSC 52A35 (Helly-type theorems and geometric transversal theory). arXiv cs.CG, math.MG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A family of k nonempty compact sets in ℝᵈ is well-separated if, for every split into two nonempty groups, a hyperplane puts the groups on opposite open sides.

**Problem.** For 2≤k≤d+1, k nonempty compact sets in ℝᵈ are well-separated exactly when no affine subspace of dimension k−2 meets all their convex hulls.

**How the definition helps.** For compact sets, such a hyperplane exists exactly when the convex hulls of the unions of the two groups do not meet (our own). A (k−2)-dimensional subspace through one point per hull makes these k points affinely dependent, so splitting them by sign makes two group hulls meet (our own). Conversely, meeting group hulls give an affine dependence among one point per hull, choosing any point for an unused set. These k dependent points lie in an affine subspace of dimension k−2.

**Paper or page:** [Well-Separation and Hyperplane Transversals in High Dimensions](https://arxiv.org/abs/2209.02319v1). It says: “are well-separated if and only if their convex hulls have no (k − 2)-transversal.”

**Sources:**

- [Well-Separation and Hyperplane Transversals in High Dimensions, Lemma 2.1](https://arxiv.org/abs/2209.02319v1)

### Recession directions guard closedness of Minkowski sums

**Remember:** Barring opposite recession rays prevents summands from escaping to infinity, keeping A + B closed.

*Rules out counterexamples.* Rank \#11387. MSC 52A20 (Convex sets in n dimensions (including convex hypersurfaces)), 49J53. arXiv math.OC. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A recession direction d of a set keeps x + td in the set for every member x and every t ≥ 0. For a nonempty closed convex set, one such ray is enough.

**Problem.** Two nonempty closed convex sets in Euclidean space have a closed sum if they have no opposite nonzero recession directions.

**How the definition helps.** If sums aₖ+bₖ converge with aₖ unbounded, rescaling by ‖aₖ‖ along a subsequence gives opposite unit recession directions, by convexity and closedness (our own). So the hypothesis keeps the summands bounded, and a convergent subsequence realizes the limit in the sum. Without it, the horizontal axis plus the region y ≥ exp(x) gives the open upper half-plane (our own).

**Wikipedia:** [Recession cone](https://en.wikipedia.org/wiki/Recession_cone). It says: “Let nonempty closed convex sets A,B ⊂ ℝᵈ such that for any y ∈ recc(A) ∖ {0} then −y ∉ recc(B), then A + B is closed.”

**Sources:** none listed.

### Strict epigraph sums turn infimal convolution into conjugate addition

**Remember:** Adding strict epigraphs makes infimal convolution a Minkowski sum, so its conjugate is f\* + g\*.

*True by definition. Confidence: medium.* Rank \#11441. MSC 52A41 (Convex functions and convex programs in convex geometry), 49N15. arXiv math.OC. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For functions f and g on ℝⁿ, never −∞ and each finite somewhere, the infimal convolution is h(x) = infᵧ(f(x − y) + g(y)). The conjugate of a function F is F⋆(p) = supₓ(⟨p, x⟩ − F(x)). The strict epigraph of F is the set of pairs (x, t) with t &gt; F(x).

**Problem.** Assume the infimal convolution h of f and g is never −∞. Then the conjugate of h is the sum of the conjugates of f and g, and convexity is not required.

**How the definition helps.** The strict epigraph of h is the Minkowski sum of the strict epigraphs of f and g. The conjugate at p is the supremum of ⟨p, x⟩ − t over the strict epigraph, a support value (our own). Support values add over Minkowski sums, so the conjugate of h is the sum of the two conjugates.

**Wikipedia:** [Convex conjugate](https://en.wikipedia.org/wiki/Convex_conjugate). It says: “The (strict) epigraph of the infimal convolution of two functions is the Minkowski sum of the (strict) epigraphs of those functions.”

**Sources:**

- [R. Tyrrell Rockafellar, Convex Analysis, Princeton University Press (1970)](https://doi.org/10.1515/9781400873173)

### Isotropic position normalizes covariance to isolate volume geometry

**Remember:** Normalizing a volume-1 convex body to scalar covariance L<sub>K</sub>² I minimizes its second moment ∫‖x‖² dx.

*Makes the theorem clean to state or prove.* Rank \#12328. MSC 52A23 (Asymptotic theory of convex bodies), 52A40. arXiv math.MG, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A convex body K in ℝⁿ is in isotropic position if it has volume 1, barycenter at the origin, and covariance matrix ∫<sub>K</sub> x xᵀ dx = L<sub>K</sub>² I proportional to the identity matrix.

**Problem.** Every convex body has a unique affine image (up to orthogonal maps) in isotropic position, and this position minimizes the average squared radius ∫<sub>K</sub> ‖x‖² dx among all volume-1 affine images.

**How the definition helps.** Whitening the positive-definite covariance matrix by its inverse square root produces an affine image with scalar covariance automatically (our own). Because det(Cov(TK)) is invariant for det T = 1, AM–GM on eigenvalues shows trace(Cov) = ∫‖x‖² dx is minimized precisely when all eigenvalues are equal (our own).

**Wikipedia:** [Isotropic position](https://en.wikipedia.org/wiki/Isotropic_position). It says: “a probability distribution over vectors is said to be in isotropic position if its covariance matrix is proportional to the identity matrix.”

**Sources:**

- S. Brazitikos, A. Giannopoulos, P. Valettas, and B.-H. Vritsiou, Geometry of Isotropic Convex Bodies, AMS (2014)

### Polytope projection bodies are zonotopes by Cauchy’s shadow formula

**Remember:** Setting h(ΠK, u) to the shadow area of K makes every polytope’s projection body a sum of segments.

*True by definition.* Rank \#12886. MSC 52A39 (Mixed volumes and related topics in convex geometry). arXiv math.MG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The projection body of a convex body in ℝᵈ is the convex body with the following support values, its largest dot products with unit vectors. In each unit direction u, its support value is the (d−1)-volume of the body's shadow on the hyperplane perpendicular to u.

**Problem.** For a full-dimensional convex polytope, the projection body is a zonotope, a Minkowski sum of finitely many segments.

**How the definition helps.** For a polytope, Cauchy’s formula gives the shadow's volume as half the sum over facets of a\|u · v\|, with a the facet's area and v its unit normal (our own). Each term a\|u · v\|/2 is the support function of the segment from −av/2 to av/2 (our own). Support functions add under Minkowski sums and determine compact convex sets, so the projection body is the sum of these segments.

**Wikipedia:** [Projection body](https://en.wikipedia.org/wiki/Projection_body). It says: “the support function of ΠK in the direction u is the (n – 1)-dimensional volume of the projection of K”

**Sources:**

- [J. Bourgain and J. Lindenstrauss, Projection bodies (1988)](https://doi.org/10.1007/BFb0081746)

### Geodesic convexity extends convex optimization to curved manifolds

**Remember:** Requiring unique minimizing geodesics inside C keeps every local minimum global on curved spaces.

*Makes the theorem clean to state or prove.* Rank \#12920. MSC 52A55 (Spherical and hyperbolic convexity), 53C22. arXiv math.DG, math.OC. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A subset C of a Riemannian manifold M is geodesically convex if every two points in C are joined by a unique minimizing geodesic lying inside C; a function on C is geodesically convex if its restriction to every geodesic arc in C is convex.

**Problem.** Every local minimum of a geodesically convex function on a geodesically convex set is a global minimum, while caps larger than a hemisphere on S² fail geodesic convexity.

**How the definition helps.** If f(y) &lt; f(x), restricting f to the unique minimizing geodesic from x to y produces an ordinary 1D convex function decreasing near x, so x cannot be a local minimum (our own). On S², a cap extending past the equator fails because the shortest great-circle arc between two southern points dips outside the cap.

**Wikipedia:** [Geodesic convexity](https://en.wikipedia.org/wiki/Geodesic_convexity). It says: “A subset C of M is said to be a geodesically convex set if, given any two points in C, there is a unique minimizing geodesic contained within C that joins those two points.”

**Sources:**

- C. Udriste, Convex Functions and Optimization Methods on Riemannian Manifolds, Kluwer (1994)

### Anti-exchange closure gives every closed set a unique minimal generator

**Remember:** Anti-exchange closure abstracts convex hulls so every closed set has a unique minimal extreme set.

*Rules out counterexamples.* Rank \#13030. MSC 52A01 (Axiomatic and generalized convexity). arXiv math.CO. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A convex geometry is a closure operator cl on a finite set, enlarging, inclusion-preserving and idempotent, with cl(∅) = ∅. It has anti-exchange: for distinct x, y outside a closed set C, y ∈ cl(C ∪ {x}) implies x ∉ cl(C ∪ {y}).

**Problem.** In a finite convex geometry, each closed set has a unique inclusion-minimal generator. Its closure is the given set, and no proper subset has that closure.

**How the definition helps.** For minimal generators A≠B of a closed set and x ∈ A∖B, add elements of B to A∖{x} until x enters the closure (our own). Just before the last added y, the closure C misses x and y, yet y ∈ cl(C ∪ {x}) because C ∪ {x} contains A. Anti-exchange forbids x ∈ cl(C ∪ {y}), a contradiction.

**Paper or page:** [Cospanning characterizations of antimatroids and convex geometries](https://arxiv.org/abs/2107.08556v1). It says: “is uniquely generated if and only if the operator φ satisfies the anti-exchange property.”

**Sources:**

- [Cospanning characterizations of antimatroids and convex geometries, Theorem 2.8](https://arxiv.org/abs/2107.08556v1)

### Continuous invariant valuations collapse to the n + 1 quermassintegrals

**Remember:** Requiring inclusion-exclusion v(S∪T)+v(S∩T)=v(S)+v(T) plus motion invariance leaves only quermassintegrals.

*Makes the theorem clean to state or prove.* Rank \#817. MSC 52B45 (Dissections and valuations (Hilbert's third problem, etc.)), 52A39, 53C65. arXiv math.MG, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A valuation on compact convex sets in ℝⁿ is a real function v with v(∅) = 0 and v(S ∪ T) + v(S ∩ T) = v(S) + v(T) whenever S ∪ T is convex. It is continuous if continuous in the Hausdorff metric and motion-invariant if unchanged by rigid motions.

**Problem.** Hadwiger’s theorem: every continuous rigid-motion-invariant valuation on compact convex sets in ℝⁿ is a unique linear combination of the n + 1 quermassintegrals W₀, …, Wₙ.

**How the definition helps.** Because any two continuous motion-invariant valuations that agree on the n + 1 quermassintegrals must coincide everywhere, hard integral-geometric formulas like Crofton’s and kinematic formulas reduce to checking a few simple shapes like balls or cubes (our own). Hadwiger’s proof inducts on dimension using Klain’s volume characterization (our own).

**Wikipedia:** [Hadwiger's theorem](https://en.wikipedia.org/wiki/Hadwiger%27s_theorem). It says: “Any continuous valuation v on 𝕂n that is invariant under rigid motions and homogeneous of degree j is a multiple of Wn−j.”

**Sources:**

- H. Hadwiger, Vorlesungen über Inhalt, Oberfläche und Isoperimetrie, Springer (1957)
- D. A. Klain, A short proof of Hadwiger’s characterization theorem, Mathematika 42 (1995), 329–339

### Setting f₋₁ = 1 for the empty face makes Dehn–Sommerville a symmetry

**Remember:** Including f₋₁ = 1 in the h-vector change of coordinates collapses all Dehn–Sommerville equations to hₖ = h\_(d−k).

*Makes the theorem clean to state or prove.* Rank \#3247. MSC 52B05 (Combinatorial properties of polytopes and polyhedra (number of faces, shortest paths, etc.)), 52B11. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A simplicial polytope is one whose proper faces are all simplices. Write fⱼ for its number of j-dimensional faces, with f₋₁ = 1 for the empty face. The h-vector (h₀, …, h<sub>d</sub>) of a d-dimensional simplicial polytope is defined by ∑ᵢ₌₀ᵈ hᵢ t<sup>(d−i)</sup> = ∑ᵢ₌₀ᵈ f\_(i−1)(t−1)<sup>(d−i)</sup>.

**Problem.** The h-vector of a d-dimensional simplicial polytope satisfies hₖ = h\_(d−k) for every integer k from 0 to d.

**How the definition helps.** In h-coordinates, the linear relations among face numbers, Euler's relation included, become exactly hₖ = h\_(d−k). Without the empty face, Euler's relation needs a separate constant term. The proof applies Euler's relation to the link of every face (our own remark).

**Wikipedia:** [Dehn–Sommerville equations](https://en.wikipedia.org/wiki/Dehn%E2%80%93Sommerville_equations). It says: “When k = −1, it expresses the fact that Euler characteristic of a (d − 1)-dimensional simplicial sphere is equal to 1 + (−1)ᵈ⁻¹.”

**Sources:**

- [D. M. Y. Sommerville, The relations connecting the angle-sums and volume of a polytope in space of n dimensions, Proceedings of the Royal Society A 115 (1927) 103–119](https://doi.org/10.1098/rspa.1927.0078)

### Shellings glue facets in order so h-vectors count positive restrictions

**Remember:** Ordering facets so each meets earlier ones in a union of subfacets makes hᵢ count facets with i used faces.

*Makes the theorem clean to state or prove.* Rank \#4000. MSC 52B22 (Shellability for polytopes and polyhedra), 52B05. arXiv math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A shelling of a pure simplicial complex (such as a simplicial polytope’s boundary) is an ordering F₁, …, Fₘ of its facets so that each Fₖ meets F₁ ∪ ⋯ ∪ Fₖ₋₁ in a nonempty union of codimension-1 faces of Fₖ.

**Problem.** For any shellable simplicial polytope, the h-vector entry hᵢ counts facets meeting the union of earlier facets in exactly i codimension-1 faces, proving hᵢ ≥ 0 and hᵢ = h\_(d−i).

**How the definition helps.** Adding facet Fₖ with rₖ shared subfacets contributes exactly the new faces containing its unique minimal new face of size rₖ, multiplying its contribution to the f-polynomial by t<sup>(rₖ)</sup> and adding 1 to h\_(rₖ) (our own). Reversing a line shelling swaps rₖ with d − rₖ, yielding Dehn–Sommerville symmetry hᵢ = h\_(d−i) directly (our own). Bruggesser–Mani line shellings supply the shelling.

**Wikipedia:** [Shelling (topology)](https://en.wikipedia.org/wiki/Shelling_%28topology%29). It says: “A shellable complex may admit many different shellings, but the number of spanning simplices and their dimensions do not depend on the choice of shelling.”

**Sources:**

- H. Bruggesser and P. Mani, Shellable decompositions of cells and spheres, Math. Scand. 29 (1971), 197–205
- G. M. Ziegler, Lectures on Polytopes, Springer (1995)

### Matroid polytopes turn basis exchange into parallel edges eᵢ − eⱼ

**Remember:** Taking the hull of basis 0/1-vectors characterizes matroids as 0/1-polytopes with all edges along eᵢ − eⱼ.

*True by definition.* Rank \#7586. MSC 52B40 (Matroids in convex geometry (realizations in the context of convex polytopes, convexity in combinatorial structures, etc.)), 05B35. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The matroid polytope P<sub>M</sub> of a matroid M on ground set E is the convex hull in ℝ<sup>E</sup> of the 0/1 indicator vectors of the bases of M.

**Problem.** Gelfand–Goresky–MacPherson–Serganova theorem: a 0/1-polytope is a matroid polytope if and only if every one of its edges is parallel to eᵢ − eⱼ for some i, j ∈ E.

**How the definition helps.** An edge parallel to eᵢ − eⱼ between two 0/1 vertices means one basis is obtained from the other by swapping element i for element j, directly geometrizing the symmetric basis exchange axiom (our own). Maximizing a linear weight over P<sub>M</sub> then reproduces the greedy algorithm at a vertex (our own).

**Wikipedia:** [Matroid polytope](https://en.wikipedia.org/wiki/Matroid_polytope). It says: “Every edge of a matroid polytope PM is a parallel translate of ei−ej for some i,j∈E, the ground set of the associated matroid.”

**Sources:**

- I. M. Gelfand, R. M. Goresky, R. D. MacPherson, and V. V. Serganova, Combinatorial geometries, convex polyhedra, and Schubert cells, Adv. Math. 63 (1987), 301–316

### Minkowski sums refine polytope normal fans

**Remember:** Grouping directions by maximized face builds a normal fan whose intersections give the sum’s fan.

*Makes the theorem clean to state or prove.* Rank \#8246. MSC 52B11 (n-dimensional polytopes). arXiv cs.CG, math.MG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The normal cone of a face F of a polytope is the set of directions whose dot product is maximized on all of F. The normal cones of all faces form the normal fan. The Minkowski sum P + Q is the set of sums of one point from each polytope.

**Problem.** The normal fan of a Minkowski sum is the common refinement of the two normal fans. Its cones are intersections of cones from the two fans.

**How the definition helps.** In each direction, the face of P + Q where the dot product is largest is the sum of the corresponding faces of P and Q (our own). So a direction is maximized on a face F + G of the sum exactly when it is maximized on F and on G (our own). So the cones of the sum are intersections of cones from the two fans. The face correspondence for polytopes matches all these intersections with cones of the normal fan of the sum.

**Wikipedia:** [Normal fan](https://en.wikipedia.org/wiki/Normal_fan). It says: “the set of linear functionals w such that the set of points x in P that maximize w(x) contains F”

**Sources:** none listed.

### Paraboloid lifted energy uniquely selects Delaunay triangulations

**Remember:** Lifting sites to height ‖p‖² makes the Delaunay triangulation the unique lower-hull energy minimizer.

*True by definition.* Rank \#8858. MSC 52B55 (Computational aspects related to convexity). arXiv cs.CG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The lifted surface of a triangulation assigns each site p height ‖p‖² and interpolates linearly on each simplex; its energy integrates its height above the paraboloid ‖x‖². A triangulation is Delaunay if no site lies strictly inside any simplex’s circumsphere.

**Problem.** Take finitely many sites spanning ℝᵈ, with every d + 1 affinely independent and no d + 2 on one sphere. Among triangulations using precisely those sites, the Delaunay triangulation uniquely minimizes the energy.

**How the definition helps.** Every lifted surface lies on or above the lower convex hull of the lifted sites (our own). So energy is least when the surface equals the lower hull everywhere, and the lifting theorem projects the lower hull's faces to the Delaunay cells. General position makes these cells simplices, so the Delaunay triangulation attains the lower hull. Any other triangulation lies strictly higher on an open set, so its energy is larger.

**Paper or page:** [Delaunay-like Triangulation of Smooth Orientable Submanifolds by L1-Norm Minimization](https://arxiv.org/abs/2203.06008v3). It says: “the triangulation of P that minimizes the Delaunay energy is unique and is the Delaunay complex of P.”

**Sources:**

- [Delaunay-like Triangulation of Smooth Orientable Submanifolds by L1-Norm Minimization, Theorem 2](https://arxiv.org/abs/2203.06008v3)

### Polytopes with an inscribed sphere minimize surface area for given normals

**Remember:** Making every facet tangent to one insphere equalizes support distances, solving Lindelöf’s polytope isoperimetry.

*Makes the theorem clean to state or prove.* Rank \#8917. MSC 52B60 (Isoperimetric problems for polytopes), 52B11. arXiv math.MG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A convex polytope P ⊆ ℝⁿ is circumscribed about a sphere (tangential) if there exists an inscribed sphere inside P tangent to every facet of P, so every facet has the same support distance r (the inradius) from the sphere’s center.

**Problem.** Lindelöf’s theorem: among all convex polytopes in ℝⁿ with given unit facet normals and fixed volume, surface area is uniquely minimized by a polytope circumscribed about a sphere.

**How the definition helps.** When every facet of Q is tangent to the unit sphere B, the mixed volume V₁(P, Q) reduces to a weighted sum of P’s facet support values times Q’s facet areas, which equals (1/n) times the surface area of P whenever P is scaled and Q is circumscribed about B (our own). Minkowski’s first inequality V₁(P, Q)ⁿ ≥ V(P)ⁿ⁻¹ V(Q) then proves instantly that the circumscribed polytope minimizes S(P)ⁿ / V(P)ⁿ⁻¹ among all polytopes with the same facet normals (our own).

**Wikipedia:** [Inscribed sphere](https://en.wikipedia.org/wiki/Inscribed_sphere). It says: “In geometry, the inscribed sphere or insphere of a convex polyhedron is a sphere that is contained within the polyhedron and tangent to each of the polyhedron's faces.”

**Sources:**

- L. Lindelöf, Propriétés générales des polyèdres qui, sous une étendue superficielle donnée, renferment le plus grand volume, Bull. Acad. Sci. St.-Pétersbourg 14 (1869), 257–269
- R. Schneider, Convex Bodies: The Brunn–Minkowski Theory, 2nd ed., Cambridge (2014)

### Gale complements detect polytope faces by positive dependencies

**Remember:** Encoding affine dependencies as Gale vectors turns face detection into positive sums on the complement.

*True by definition.* Rank \#9865. MSC 52B35 (Gale and other diagrams). arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let a polytope have vertices v₁, …, vₙ. An affine dependency is a list of weights with zero sum and zero weighted sum of the vertices. The Gale vectors g₁, …, gₙ are the rows of a matrix whose columns form a basis of the affine dependencies.

**Problem.** A proper nonempty vertex subset spans a face exactly when its complementary Gale vectors have a weighted sum of zero with every weight positive.

**How the definition helps.** Weights λᵢ satisfy ∑ λᵢgᵢ = 0 exactly when they are the values of one affine function at the vertices (our own). A vertex set spans a face exactly when some affine function is zero on it and positive on the other vertices. Such values are weights with ∑ λᵢgᵢ = 0 that vanish on the face and are positive on its complement. So the face condition is a positive dependence among the complementary Gale vectors (our own).

**Paper or page:** [Eigenpolytope Universality and Graphical Designs](https://arxiv.org/abs/2209.06349v2). It says: “if and only if I is the support of a positive dependence (circuit) of 𝒱.”

**Sources:**

- [David Gale, Neighborly and cyclic polytopes (1963)](https://doi.org/10.1090/pspum/007/0152944)

### Half-open unimodular pieces count Ehrhart h\*-coefficients

**Remember:** Deleting facets visible from an interior point splits a polytope so h\*ᵢ counts simplices with i missing facets.

*True by definition.* Rank \#10877. MSC 52B20 (Lattice polytopes in convex geometry (including relations with commutative algebra and algebraic geometry)). arXiv math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A half-open decomposition takes a unimodular triangulation of a lattice d-polytope, picks a generic interior point q, and deletes from each simplex the facets separating it from q. The Ehrhart h\*-polynomial ∑ h\*ᵢ zⁱ is (1 − z)<sup>(d+1)</sup> ∑ L(t) zᵗ.

**Problem.** Each Ehrhart coefficient h\*ᵢ counts the full-dimensional half-open simplices with exactly i deleted facets, proving h\*ᵢ ≥ 0.

**How the definition helps.** The half-open pieces partition the polytope, so adding their lattice-count series gives the series of the polytope (our own). In a unimodular simplex, the points of the t-th dilation are nonnegative integer vertex weights summing to t, which gives the series 1/(1 − z)<sup>(d+1)</sup> (our own). Removing a facet forces the weight of its opposite vertex to be at least one, which multiplies the series by z. So a piece with i removed facets has series zⁱ/(1 − z)<sup>(d+1)</sup>, and the numerator ∑ h\*ᵢ zⁱ counts pieces by removed facets.

**Paper or page:** [Ehrhart theory of cosmological polytopes](https://arxiv.org/abs/2412.01602v2). It says: “h⁎ᵢ(P) = \|{j ∈ \[m\] : \|vis<sub>q</sub>(Δⱼ)\| = i}\|”

**Sources:**

- [Ehrhart theory of cosmological polytopes, Theorem 2.1](https://arxiv.org/abs/2412.01602v2)

### Reflexive polytopes make Ehrhart numerators palindromic

**Remember:** Integral facet normals a·x ≤ 1 shift strict interior counts by 1, making Ehrhart numerators palindromic.

*Rules out counterexamples.* Rank \#12067. MSC 52B20 (Lattice polytopes in convex geometry (including relations with commutative algebra and algebraic geometry)). arXiv math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A full-dimensional rational polytope P with 0 in its interior is rational reflexive if every facet inequality a·x ≤ 1 has an integer vector a. Its Ehrhart numerator is (1 − z<sup>q</sup>)<sup>(d+1)</sup> ∑ \|mP ∩ ℤᵈ\| zᵐ for the least integer q making qP integral.

**Problem.** The Ehrhart numerator of every rational reflexive polytope is palindromic, reading the same forward and backward.

**How the definition helps.** Because the vectors a are integer, a lattice point lies strictly inside mP exactly when it lies in (m − 1)P (our own). Ehrhart reciprocity relates the series of interior counts to the original series with z replaced by 1/z. The shift from mP to (m − 1)P then makes the numerator's coefficients read the same both ways (our own proof). The interval \[−1, 2\] has the non-integral polar vertex 1/2 and numerator 1 + 2z (our own counterexample).

**Paper or page:** [Boundary h\*-polynomials of rational polytopes](https://arxiv.org/abs/2206.04175v3). It says: “If P is a rational reflexive polytope, then h\*ₚ(z) is palindromic.”

**Sources:**

- [Esme Bajo and Matthias Beck, Boundary h\*-polynomials of rational polytopes (Theorem 5.1)](https://arxiv.org/abs/2206.04175v3)

### For abstract polyhedra, the dual is the same poset turned upside down

**Remember:** Axiomatizing polyhedra as self-dual ranked posets turns duality into reversing the order.

*True by definition. Confidence: medium.* Rank \#12612. MSC 52B05 (Combinatorial properties of polytopes and polyhedra (number of faces, shortest paths, etc.)), 06A11. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An abstract polyhedron is a ranked partially ordered set with a least and a greatest element, whose maximal chains, the flags, have five elements. Between two elements two ranks apart lie exactly two elements, and in every interval any two flags are joined by changing one element at a time.

**Problem.** Reversing the order of an abstract polyhedron gives an abstract polyhedron, its dual, with the same orientability. For finite abstract polyhedra the dual also has the same Euler characteristic V − E + F.

**How the definition helps.** Reversing the order keeps all three conditions and the flags, so it gives an abstract polyhedron, the dual (our own). It swaps vertices with faces and keeps edges, so V − E + F is unchanged. It also keeps which flags differ in one element, and orientability means that this flag graph is bipartite (our own).

**Wikipedia:** [Polyhedron](https://en.wikipedia.org/wiki/Polyhedron). It says: “Abstract polyhedra also have duals, obtained by reversing the partial order defining the polyhedron to obtain its dual or opposite order.”

**Sources:**

- [B. Grünbaum, Are your polyhedra the same as my polyhedra?, in Discrete and Computational Geometry, Algorithms and Combinatorics 25, Springer (2003) 461–488](https://doi.org/10.1007/978-3-642-55566-4_21)

### Unimodular triangulations prevent Reeve’s missing lattice sums

**Remember:** Triangulating into lattice-basis simplices forces every point in mP to sum m lattice points of P.

*Rules out counterexamples.* Rank \#13047. MSC 52B20 (Lattice polytopes in convex geometry (including relations with commutative algebra and algebraic geometry)). arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A unimodular triangulation divides a lattice polytope into simplices whose edge vectors from one vertex form a basis of the lattice.

**Problem.** Suppose a lattice polytope has a unimodular triangulation. Then every lattice point in its dilation by a positive integer m is a sum of m original lattice points.

**How the definition helps.** In a simplex of a unimodular triangulation, a lattice point of the m-th dilation has nonnegative integer vertex weights summing to m (our own). Put x/m in such a simplex, and these weights write x as a sum of m vertices, with repetition (our own). An empty simplex, with no lattice points besides its vertices, is not enough. Reeve’s tetrahedron with vertices 0, (1,0,0), (0,1,0), (1,1,2) is empty, yet (1,1,1) in its double is no sum of two vertices (our own).

**Wikipedia:** [Reeve tetrahedra](https://en.wikipedia.org/wiki/Reeve_tetrahedra). It says: “No other lattice points lie on the surface or in the interior of the tetrahedron.”

**Sources:**

- [J. E. Reeve, On the Volume of Lattice Polyhedra (1957)](https://doi.org/10.1112/plms/s3-7.1.378)

### LLL-reduced bases relax orthogonality to approximate shortest lattice vectors

**Remember:** Size-reduced Gram–Schmidt projections plus Lovász’s swap condition find 2<sup>(n−1)/2</sup>-short vectors in poly time.

*Makes the theorem clean to state or prove.* Rank \#1623. MSC 52C07 (Lattices and convex bodies in n dimensions (aspects of discrete geometry)), 11Y16. arXiv math.NT, cs.CG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A lattice basis b₁, …, bₙ with Gram–Schmidt orthogonalization b₁\*, …, bₙ\* and coefficients μ<sub>i,j</sub> = ⟨bᵢ, bⱼ\*⟩ / ‖bⱼ\*‖² is δ-LLL-reduced (1/4 &lt; δ &lt; 1) if \|μ<sub>i,j</sub>\| ≤ 1/2 for all j &lt; i and δ‖b\*<sub>k−1</sub>‖² ≤ ‖b\*<sub>k</sub>‖² + μ²<sub>k,k−1</sub>‖b\*<sub>k−1</sub>‖² (the Lovász condition).

**Problem.** Lenstra–Lenstra–Lovász theorem: a δ-LLL-reduced basis (for δ = 3/4) can be computed in polynomial time, and its first vector satisfies ‖b₁‖ ≤ 2<sup>(n−1)/2</sup> λ₁(Λ) and ‖b₁‖ ≤ 2<sup>(n−1)/4</sup> det(Λ)<sup>1/n</sup>.

**How the definition helps.** Relaxing exact shortest-basis reduction to the local two-vector Lovász inequality ensures adjacent Gram–Schmidt lengths drop by at most a factor of 2, telescoping to ‖b₁‖² ≤ 2<sup>k−1</sup>‖b\*<sub>k</sub>‖² (our own). Because every nonzero lattice vector has norm at least min<sub>k</sub> ‖b\*<sub>k</sub>‖, this gives the 2<sup>(n−1)/2</sup> approximation at once, while each Lovász swap shrinks the integer product of sublattice determinants by a constant factor to guarantee polynomial termination (our own).

**Wikipedia:** [Lenstra–Lenstra–Lovász lattice basis reduction algorithm](https://en.wikipedia.org/wiki/Lenstra%E2%80%93Lenstra%E2%80%93Lov%C3%A1sz_lattice_basis_reduction_algorithm). It says: “The Lenstra–Lenstra–Lovász (LLL) lattice basis reduction algorithm is a polynomial time lattice reduction algorithm invented by Arjen Lenstra, Hendrik Lenstra and László Lovász in 1982.”

**Sources:**

- A. K. Lenstra, H. W. Lenstra Jr., and L. Lovász, Factoring polynomials with rational coefficients, Math. Ann. 261 (1982), 515–534

### Coin graphs characterize all finite planar graphs via circle packings

**Remember:** Representing vertices by interior-disjoint tangent disks matches coin graphs exactly with simple planar graphs.

*Makes the theorem clean to state or prove.* Rank \#1666. MSC 52C26 (Circle packings and discrete conformal geometry), 52B10. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A coin graph is the tangency graph of a finite collection of interior-disjoint closed disks in the plane, with a vertex for each disk and an edge between every two tangent disks.

**Problem.** Koebe–Andreev–Thurston circle packing theorem: a finite graph is a coin graph if and only if it is simple and planar; moreover, every maximal planar graph has a circle packing on the sphere unique up to Möbius transformations.

**How the definition helps.** Joining centers of tangent disks by straight segments embeds any coin graph without crossings immediately, proving necessity (our own). For sufficiency, triangulating the planar graph turns the disk radii into parameters whose face-angle sums around each interior vertex depend monotonically on the radii, so a discrete Perron–Frobenius / Thurston iteration forces every vertex angle sum to 2π and simultaneously proves Steinitz’s polyhedron theorem via simultaneous primal–dual circle packings (our own).

**Wikipedia:** [Circle packing theorem](https://en.wikipedia.org/wiki/Circle_packing_theorem). It says: “The circle packing theorem states that these are the only requirements for a graph to be a coin graph: every finite connected simple planar graph G has a circle packing in the plane whose intersection graph is isomorphic to G.”

**Sources:**

- K. Stephenson, Introduction to Circle Packing: The Theory of Discrete Analytic Functions, Cambridge University Press (2005)

### Intersection posets let Zaslavsky’s polynomial count arrangement regions

**Remember:** Evaluating the intersection poset’s characteristic polynomial at ±1 counts all regions and bounded regions.

*Makes the theorem clean to state or prove.* Rank \#2760. MSC 52C35 (Arrangements of points, flats, hyperplanes (aspects of discrete geometry)), 06A07, 14N20. arXiv math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The intersection semilattice L(A) of a hyperplane arrangement A in ℝⁿ consists of all nonempty intersections of hyperplanes ordered by reverse inclusion; its characteristic polynomial is p<sub>A</sub>(t) = ∑ μ(ℝⁿ, x) t<sup>(dim x)</sup> via its Möbius function μ.

**Problem.** Zaslavsky’s theorem: the number of regions cut out by A in ℝⁿ equals (−1)ⁿ p<sub>A</sub>(−1), and the number of bounded regions equals (−1)<sup>(rank A)</sup> p<sub>A</sub>(1).

**How the definition helps.** Both region counts and p<sub>A</sub>(t) obey the same deletion–restriction recurrence when one hyperplane is removed or intersected with the rest, so induction matches them identically without ever tracking coordinates (our own). Purely poset-level combinatorics thus determines the topology of the complement (our own).

**Wikipedia:** [Arrangement of hyperplanes](https://en.wikipedia.org/wiki/Arrangement_of_hyperplanes). It says: “These questions can be answered just from the intersection semilattice.”

**Sources:**

- T. Zaslavsky, Facing up to arrangements: face-count formulas for partitions of space by hyperplanes, Mem. Amer. Math. Soc. 154 (1975)

### Averaging over unit-covolume lattices yields Minkowski–Hlawka sphere packings

**Remember:** Averaging lattice sums over all unimodular lattices guarantees a sphere packing of density at least ζ(n)/2<sup>n−1</sup>.

*Makes the theorem clean to state or prove.* Rank \#3308. MSC 52C17 (Packing and covering in n dimensions (aspects of discrete geometry)), 52C07, 11H16. arXiv math.MG, math.NT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The moduli space SL<sub>n</sub>(ℝ)/SL<sub>n</sub>(ℤ) of unit-covolume lattices in ℝⁿ carries a unique invariant probability measure (Siegel’s measure), under which the expected number of nonzero lattice points in a symmetric body K equals vol(K).

**Problem.** Minkowski–Hlawka theorem: for every dimension n ≥ 2, there exists a lattice in ℝⁿ whose sphere packing has density at least ζ(n) / 2<sup>n−1</sup>.

**How the definition helps.** Viewing lattice sphere packings probabilistically over unimodular lattices turns existence into a single mean-value calculation: Siegel’s mean value theorem says the average count of primitive lattice pairs ±v in a ball of volume &lt; 2ζ(n) is strictly less than 1 (our own). Hence some unimodular lattice avoids all nonzero points in that ball, and halving its radius yields a lattice packing of density ≥ ζ(n) / 2<sup>n−1</sup> without constructing a single basis (our own).

**Wikipedia:** [Minkowski–Hlawka theorem](https://en.wikipedia.org/wiki/Minkowski%E2%80%93Hlawka_theorem). It says: “In mathematics, the Minkowski–Hlawka theorem is a result on the lattice packing of hyperspheres in dimension n &gt; 1.”

**Sources:**

- E. Hlawka, Zur Geometrie der Zahlen, Math. Z. 49 (1943), 285–312
- C. L. Siegel, A mean value theorem in geometry of numbers, Ann. of Math. 46 (1945), 340–347

### Orlik–Solomon algebras compute complex arrangement cohomology from the poset

**Remember:** Quotienting the exterior algebra on hyperplanes by dependent circuit boundaries recovers H\*(M(A)) from L(A).

*Makes the theorem clean to state or prove.* Rank \#3374. MSC 52C35 (Arrangements of points, flats, hyperplanes (aspects of discrete geometry)), 55N10, 14N20. arXiv math.CO, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Given a hyperplane arrangement A with intersection semilattice L(A), its Orlik–Solomon algebra quotients the exterior algebra on generators e<sub>H</sub> (H ∈ A) by all products e<sub>H₁</sub> ∧ ⋯ ∧ e<sub>Hₚ</sub> whose hyperplanes have empty intersection and by all boundaries ∂(e<sub>H₁</sub> ∧ ⋯ ∧ e<sub>Hₚ</sub>) whose hyperplanes are linearly dependent.

**Problem.** Orlik–Solomon theorem: for any finite complex hyperplane arrangement A in ℂⁿ, the integral cohomology ring H\*(M(A), ℤ) of the complement M(A) = ℂⁿ \\ ⋃ A is isomorphic to the Orlik–Solomon algebra, so the entire cohomology ring depends only on the combinatorial poset L(A).

**How the definition helps.** Mapping each generator e<sub>H</sub> to the logarithmic differential form (1/2πi) dα<sub>H</sub> / α<sub>H</sub> on the complement automatically satisfies the dependent-circuit boundary relations by partial fractions (our own). Deletion–restriction induction on the arrangement then matches the Poincaré polynomial of the quotient algebra with the topological Betti numbers of M(A) (our own).

**Wikipedia:** [Arrangement of hyperplanes](https://en.wikipedia.org/wiki/Arrangement_of_hyperplanes). It says: “The basic theorem about complex arrangements is that the cohomology of the complement M(A) is completely determined by the intersection semilattice.”

**Sources:**

- P. Orlik and H. Terao, Arrangements of Hyperplanes, Springer (1992)
- P. Orlik and L. Solomon, Combinatorics and topology of complements of hyperplanes, Invent. Math. 56 (1980), 167–189

### Successive minima extend Minkowski’s bound to a full lattice basis

**Remember:** Tracking the smallest scale λₖ capturing k independent lattice vectors bounds ∏λₖ·vol(K) ≤ 2ⁿ det(Λ).

*Makes the theorem clean to state or prove.* Rank \#4067. MSC 52C07 (Lattices and convex bodies in n dimensions (aspects of discrete geometry)), 11H06, 11J13. arXiv math.MG, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For an origin-symmetric convex body K and full-rank lattice Λ in ℝⁿ, the k-th successive minimum λₖ is the smallest λ &gt; 0 such that λK contains k linearly independent vectors of Λ.

**Problem.** Minkowski’s second theorem: the successive minima satisfy (2ⁿ/n!) det(Λ) ≤ λ₁λ₂⋯λₙ vol(K) ≤ 2ⁿ det(Λ).

**How the definition helps.** Replacing the single shortest-vector scale λ₁ with the full staircase 0 &lt; λ₁ ≤ ⋯ ≤ λₙ lets one shrink K anisotropically along independent lattice directions to keep volume fixed while preserving disjointness of translates (our own). This sharpens Minkowski’s first theorem from λ₁ⁿ to the product λ₁⋯λₙ (our own).

**Wikipedia:** [Minkowski's second theorem](https://en.wikipedia.org/wiki/Minkowski%27s_second_theorem). It says: “The successive minima of K or g on Γ are defined by setting the k-th successive minimum λk to be the infimum of the numbers λ such that λK contains k linearly-independent vectors of Γ.”

**Sources:**

- J. W. S. Cassels, An Introduction to the Geometry of Numbers, Springer (1971)

### Finite VC-dimension guarantees small ε-nets independent of point count

**Remember:** Bounding shattered subset size by VC-dimension d guarantees an ε-net of size O((d/ε) log(1/ε)) for any n.

*Makes the theorem clean to state or prove.* Rank \#4127. MSC 52C45 (Combinatorial complexity of geometric structures), 52C10. arXiv cs.CG, math.CO. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** For a range space (X, R), the VC-dimension d is the largest size of a subset shattered by R (every subset cut out by some range). An ε-net of a finite set P ⊆ X is a subset hitting every range containing at least ε\|P\| points of P.

**Problem.** Haussler–Welzl ε-net theorem: every finite point set in a range space of VC-dimension d admits an ε-net of size O((d/ε) log(1/ε)), completely independent of \|P\|.

**How the definition helps.** Finite VC-dimension collapses the number of distinct range intersections on m points from 2ᵐ to O(mᵈ) by Sauer–Shelah, so a random sample of size O((d/ε) log(1/ε)) beats the union bound over all heavy ranges simultaneously (our own). Geometric ranges like half-spaces or balls have small d, yielding size-independent approximations (our own).

**Wikipedia:** [Ε-net (computational geometry)](https://en.wikipedia.org/wiki/%CE%95-net_%28computational_geometry%29). It says: “An ε-net of a subset P of X is a subset N of P such that any range r ∈ R with \|r ∩ P\| ≥ ε\|P\| intersects N.”

**Sources:**

- D. Haussler and E. Welzl, ε-nets and simplex range queries, Discrete Comput. Geom. 2 (1987), 127–151

### Highly symmetric lattices E₈ and Leech nail the kissing numbers in 8D and 24D

**Remember:** Minimal-norm shells of E₈ and the Leech lattice match Delsarte linear-program upper bounds at 240 and 196,560.

*Makes the theorem clean to state or prove.* Rank \#4780. MSC 52C17 (Packing and covering in n dimensions (aspects of discrete geometry)), 52C07. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The kissing number τ(n) of ℝⁿ is the maximum number of non-overlapping unit spheres that can simultaneously touch a central unit sphere, equivalently the maximum spherical code of angular separation at least π/3 on Sⁿ⁻¹.

**Problem.** Odlyzko–Sloane and Levenshtein theorem: the kissing numbers in dimensions 8 and 24 are exact, with τ(8) = 240 (attained uniquely by the E₈ root lattice) and τ(24) = 196,560 (attained uniquely by the Leech lattice).

**How the definition helps.** Restating kissing arrangements as spherical codes of minimum angle π/3 allows Delsarte’s linear programming method — expanding a radial test polynomial in positive-definite Gegenbauer polynomials — to yield exact upper bounds whenever the test polynomial vanishes at every inner product of the configuration (our own). The extraordinarily few inner-product angles in the minimal shells of E₈ and the Leech lattice let low-degree polynomials hit 240 and 196,560 on the nose (our own).

**Wikipedia:** [Kissing number](https://en.wikipedia.org/wiki/Kissing_number). It says: “The existence of the highly symmetrical E8 lattice and Leech lattice has allowed to determine the kissing number for n = 8 (namely, 240) and for n = 24 (namely, 196,560).”

**Sources:**

- J. H. Conway and N. J. A. Sloane, Sphere Packings, Lattices and Groups, 3rd ed., Springer (1999)

### A circle packing’s reflection group turns uniqueness into Mostow rigidity

**Remember:** Lifting circle and dual-circle reflections into ℍ³ turns sphere circle-packing uniqueness into Mostow rigidity.

*True by definition. Confidence: medium.* Rank \#6205. MSC 52C26 (Circle packings and discrete conformal geometry), 57K32, 30F40. arXiv math.GT, math.MG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A circle packing of a sphere triangulation assigns vertices interior-disjoint discs touching along edges. Viewing the sphere as ∂ℍ³, reflections in the hyperbolic planes of the discs and triangle-tangency circles generate its reflection group.

**Problem.** Two circle packings of the same finite triangulation of the sphere differ by a Möbius transformation, possibly followed by a reflection. This is the uniqueness part of the Koebe–Andreev–Thurston circle packing theorem.

**How the definition helps.** The planes of the circles meet the planes of the dual circles at right angles and meet each other only at points at infinity, so they bound a polyhedron of finite volume, and the reflection group is a discrete group of isometries with a quotient of finite volume whose structure as an abstract group depends only on G (our own wording of the article's argument). Mostow rigidity, in Prasad's form for quotients of finite volume, says that such a group is unique up to an isometry of hyperbolic space, and an isometry acts on the boundary sphere as a Möbius map or its mirror image. The work moved entirely to Mostow–Prasad rigidity, whose proof extends a map between two copies of hyperbolic space to a quasiconformal map of the boundary sphere and shows that this map is conformal (our own).

**Wikipedia:** [Circle packing theorem](https://en.wikipedia.org/wiki/Circle_packing_theorem). It says: “These two sets of planes meet at right angles, and form the generators of a reflection group whose fundamental domain can be viewed as a hyperbolic manifold. By Mostow rigidity, the hyperbolic structure of this domain is uniquely determined, up to isometry of the hyperbolic space; these isometries, when viewed in terms of their actions on the Euclidean plane on the boundary of the half-plane model, translate to Möbius transformations.”

**Sources:**

- [G. D. Mostow, Quasi-conformal mappings in n-space and the rigidity of hyperbolic space forms, Publications Mathématiques de l'IHÉS 34 (1968), 53–104](https://doi.org/10.1007/BF02684590)
- [G. Prasad, Strong rigidity of Q-rank 1 lattices, Inventiones Mathematicae 21 (1973), 255–286](https://doi.org/10.1007/BF01418789)

### Oriented matroids abstract sign vectors to realize pseudosphere arrangements

**Remember:** Axiomatizing sign vectors of linear dependencies captures hyperplane arrangements up to pseudospheres.

*Makes the theorem clean to state or prove.* Rank \#6804. MSC 52C40 (Oriented matroids in discrete geometry), 05B35. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An oriented matroid abstracts the sign vectors in {+, −, 0}<sup>E</sup> of minimal linear dependencies (signed circuits) or linear functionals (covectors) of a real vector configuration via signed elimination axioms.

**Problem.** Folkman–Lawrence topological representation theorem: every rank-r oriented matroid is realized by an arrangement of topological pseudospheres on S<sup>(r−1)</sup>, generalizing real hyperplane arrangements.

**How the definition helps.** Keeping only sign patterns drops metric coordinates while preserving orientation, duality, and Farkas-type orthogonality, allowing combinatorial proofs of linear programming and arrangement theorems (our own). Folkman–Lawrence shows the sole gap from straight hyperplanes is topological stretchability (our own).

**Wikipedia:** [Oriented matroid](https://en.wikipedia.org/wiki/Oriented_matroid). It says: “In particular, the Folkman–Lawrence topological representation theorem states that any oriented matroid has a realization as an arrangement of pseudospheres.”

**Sources:**

- J. Folkman and J. Lawrence, Oriented matroids, J. Combin. Theory Ser. B 25 (1978), 199–236
- A. Björner, M. Las Vergnas, B. Sturmfels, N. White, and G. M. Ziegler, Oriented Matroids, 2nd ed., Cambridge University Press (1999)

### Cut-and-project slices of ℤ⁵ generate aperiodic five-fold Penrose tilings

**Remember:** Projecting a thin irrational strip of ℤ⁵ onto ℝ² automatically produces aperiodic five-fold Penrose tilings.

*Makes the theorem clean to state or prove.* Rank \#7657. MSC 52C23 (Quasicrystals and aperiodic tilings in discrete geometry), 52C20. arXiv math.MG, math.CO. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A cut-and-project scheme splits ℝⁿ = E ⊕ E⊥ into a physical plane E and an internal space E⊥, selects all lattice points of ℤⁿ whose E⊥-projection falls inside a bounded window W, and projects those points onto E.

**Problem.** De Bruijn’s theorem: projecting the 2-faces of the 5D cubic lattice ℤ⁵ that lie inside an irrational five-fold invariant strip onto ℝ² produces the rhombic Penrose tilings, automatically guaranteeing five-fold symmetry without translational periodicity.

**How the definition helps.** Lifting the problem to ℤ⁵ makes five-fold cyclic permutation of the five coordinate axes an ordinary lattice symmetry, impossible in ℝ² by the crystallographic restriction (our own). Because the physical plane E has irrational slope (involving the golden ratio) relative to ℤ⁵, no nonzero translation of ℤ⁵ preserves E, making non-periodicity and sharp diffraction immediate consequences of higher-dimensional periodicity (our own).

**Wikipedia:** [Penrose tiling](https://en.wikipedia.org/wiki/Penrose_tiling). It says: “In his "cut and project method", Penrose tilings are obtained as two-dimensional projections from a five-dimensional cubic structure.”

**Sources:**

- N. G. de Bruijn, Algebraic theory of Penrose’s non-periodic tilings of the plane, Indag. Math. 43 (1981), 39–66
- M. Baake and U. Grimm, Aperiodic Order, Vol. 1, Cambridge University Press (2013)

### Generic minimal rigidity makes Laman’s 2n − 3 edge count an exact test

**Remember:** Testing generic placements rules out special alignments so 2n − 3 edges with ≤ 2k − 3 per subset is exact.

*Rules out counterexamples.* Rank \#8324. MSC 52C25 (Rigidity and flexibility of structures (aspects of discrete geometry)), 05C10. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A placement of a graph's vertices in the plane is rigid if every continuous motion keeping all edge lengths keeps the placement congruent to the start. A graph is generically minimally rigid if almost every placement is rigid but deleting any edge destroys this.

**Problem.** For a simple graph with n ≥ 2 vertices, generic minimal rigidity in the plane requires exactly 2n − 3 edges. Together with that count, the condition that every k ≥ 2 vertices span at most 2k − 3 edges is necessary and sufficient.

**How the definition helps.** Ignoring special placements makes rigidity depend on the graph alone, so edge counts can decide it (our own). Laman’s theorem proves that the counts are sufficient. K₃,₃ satisfies the counts but flexes when its two vertex classes lie on perpendicular lines (our own).

**Wikipedia:** [https://en.wikipedia.org/wiki/Laman<sub>graph</sub>](https://en.wikipedia.org/wiki/https%3A//en.wikipedia.org/wiki/Laman_graph). It says: “if one places the vertices of a Laman graph in the Euclidean plane, in general position, there will in general be no simultaneous continuous motion of all the points, other than Euclidean congruences, that preserves the lengths of all the graph edges.”

**Paper or page:** [Combinatorial Resultants in the Algebraic Rigidity Matroid](https://arxiv.org/abs/2103.08432). It says: “A bar-and-joint framework is generically minimally rigid in 2D iff its underlying graph G=(V,E) has exactly \|E\|=2\|V\|−3 edges, and any proper subset V′⊂V of vertices spans at most 2\|V′\|−3 edges.”

**Sources:**

- [Goran Malić, Ileana Streinu, Combinatorial Resultants in the Algebraic Rigidity Matroid, arXiv:2103.08432 (2021)](https://arxiv.org/abs/2103.08432)

### Aperiodic prototiles force tilings with zero translational periodicity

**Remember:** A finite tile set admitting tilings but no periodic one forces global aperiodicity by local matching rules.

*Rules out counterexamples.* Rank \#10451. MSC 52C23 (Quasicrystals and aperiodic tilings in discrete geometry), 52C20, 37B52. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An aperiodic set of prototiles is a finite collection of tile shapes that can tile the plane, yet every valid tiling they form lacks any nonzero translational symmetry.

**Problem.** Existence of aperiodic prototile sets (Berger, Penrose, Smith–Myers–Kaplan–Goodman-Strauss): local matching rules alone—even of a single monotile—can force global non-periodicity.

**How the definition helps.** Separating a merely non-periodic tiling from an aperiodic tile set makes non-periodicity a forced consequence of local rules rather than an accidental arrangement (our own). Inflation–deflation hierarchy rules then prove that any valid tiling decomposes uniquely into larger supertiles at every scale, ruling out any fixed period (our own).

**Wikipedia:** [Aperiodic tiling](https://en.wikipedia.org/wiki/Aperiodic_tiling). It says: “An aperiodic set of prototiles is a set of tile-types that can tile, but only non-periodically.”

**Sources:**

- B. Grünbaum and G. C. Shephard, Tilings and Patterns, Freeman (1987)
- D. Smith, J. S. Myers, C. S. Kaplan, and C. Goodman-Strauss, An aperiodic monotile, Combinatorial Theory 4 (2024)

### Hyperplane arrangement chambers biject with zonotope vertices

**Remember:** Each chamber off the hyperplanes u·vᵢ = 0 fixes signs of u·vᵢ, picking a unique zonotope vertex.

*True by definition.* Rank \#10942. MSC 52C35 (Arrangements of points, flats, hyperplanes (aspects of discrete geometry)). arXiv cs.CG, math.MG. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A zonotope is the sum of segments \[0, vᵢ\] for finitely many nonzero vectors vᵢ. A chamber is a connected region left after removing the hyperplanes through 0 perpendicular to the vᵢ, so inside it each u · vᵢ has a fixed nonzero sign.

**Problem.** Chambers of this arrangement correspond bijectively to vertices of the zonotope.

**How the definition helps.** A direction u in a chamber picks the endpoint vᵢ when u · vᵢ &gt; 0 and 0 otherwise, so the sum of these choices is its unique maximizer (our own). Another chamber flips some choice, so its sum scores strictly lower for u. Every vertex uniquely maximizes some direction, which can be moved off all hyperplanes into a chamber.

**Wikipedia:** [Zonotope](https://en.wikipedia.org/wiki/Zonotope). It says: “The Minkowski sum of a finite set of line segments in ℝᵈ forms a type of convex polytope called a zonotope.”

**Sources:** none listed.

### Davenport–Schinzel alternation bounds control lower-envelope complexity

**Remember:** Encoding minimizing curves as alternation-free words bounds lower envelopes by near-linear O(n α(n)).

*Makes the theorem clean to state or prove.* Rank \#10996. MSC 52C45 (Combinatorial complexity of geometric structures), 05A05. arXiv cs.CG, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Davenport–Schinzel sequence DS(n, s) is a sequence over n symbols with no adjacent duplicates and no alternating subsequence a, b, a, b, … of length s + 2.

**Problem.** The lower envelope of n continuous curves meeting pairwise at most s times has at most λ<sub>s</sub>(n) pieces; for line segments (s = 3), λ₃(n) = Θ(n α(n)) where α is the inverse Ackermann function.

**How the definition helps.** Recording which curve attains the pointwise minimum along the real line produces a word where two symbols can alternate at most s + 1 times because the curves cross at most s times (our own). Combinatorial length bounds on DS(n, s) then translate straight into near-linear geometric envelope complexity (our own).

**Wikipedia:** [Davenport–Schinzel sequence](https://en.wikipedia.org/wiki/Davenport%E2%80%93Schinzel_sequence). It says: “The sequence of these intervals, labeled by the minimizing function within each interval, forms a Davenport–Schinzel sequence.”

**Sources:**

- M. Sharir and P. K. Agarwal, Davenport–Schinzel Sequences and Their Geometric Applications, Cambridge University Press (1995)

### Clipped Voronoi balls make alpha complexes match ball-union homotopy

**Remember:** Clipping each r-ball to its Voronoi cell gives convex pieces whose nerve has the ball union’s homotopy type.

*Makes the theorem clean to state or prove.* Rank \#12099. MSC 52C22 (Tilings in n dimensions (aspects of discrete geometry)). arXiv cs.CG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For finite sites in ℝᵈ, each site’s clipped ball intersects its closed r-ball with its Voronoi cell. The alpha complex records a simplex for every subset of sites whose clipped balls share a common point.

**Problem.** The alpha complex and the union of the original balls have the same homotopy type.

**How the definition helps.** The clipped balls are closed and convex, and their nerve, the complex of groups with a common point, is the alpha complex. A point of some ball also lies in the ball of its nearest site, so the clipped balls have the same union as the balls (our own). The nerve theorem says that the nerve of finitely many closed convex sets has the homotopy type of their union.

**Wikipedia:** [Alpha shape](https://en.wikipedia.org/wiki/Alpha_shape). It says: “the radius of the smallest empty circle containing the edge or triangle”

**Paper or page:** [Good Coverings of Proximal Alexandrov Spaces. Homotopic Cycles in Jordan Curve Theorem Extension](https://arxiv.org/abs/2108.10113v1). It says: “Let F be a finite collection of closed, convex sets in Euclidean space. Then the nerve of F and union of the sets in F have the same homotopy type.”

**Sources:**

- [H. Edelsbrunner, The union of balls and its dual shape (1995)](https://doi.org/10.1007/bf02574053)
- [J. F. Peters and T. Vergili, Good Coverings of Proximal Alexandrov Spaces. Homotopic Cycles in Jordan Curve Theorem Extension, Theorem 4](https://arxiv.org/abs/2108.10113v1)

### Parallelohedra tile space by translations and must be centrally symmetric

**Remember:** Requiring face-to-face translational tiling forces every parallelohedron and its facets to be centrally symmetric.

*True by definition.* Rank \#12368. MSC 52C22 (Tilings in n dimensions (aspects of discrete geometry)), 52B11. arXiv math.MG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A parallelohedron is a convex polytope whose translates (without rotation) tile Euclidean space face-to-face.

**Problem.** Minkowski–Fedorov theorem: every parallelohedron is centrally symmetric with centrally symmetric facets, has at most 2(2ⁿ − 1) facets, and in 3D falls into exactly five combinatorial types.

**How the definition helps.** Face-to-face translational tiling pairs every facet F with an opposite parallel translate F + v of equal area and opposite normal, forcing central symmetry of the body via Minkowski’s uniqueness theorem for surface area measures (our own). In 3D this severely restricts face counts to Fedorov’s five types (our own).

**Wikipedia:** [Parallelohedron](https://en.wikipedia.org/wiki/Parallelohedron). It says: “Each parallelohedron is centrally symmetric with symmetric faces, making it a special case of a zonohedron.”

**Sources:**

- H. Minkowski, Allgemeine Lehrsätze über die konvexen Polyeder, Nachr. Ges. Wiss. Göttingen (1897), 198–219

### Meyer sets model quasicrystals as Delone sets with Delone differences

**Remember:** Requiring both X and X − X to be Delone captures almost-lattices and cut-and-project quasicrystals.

*Makes the theorem clean to state or prove.* Rank \#12773. MSC 52C23 (Quasicrystals and aperiodic tilings in discrete geometry), 52C07. arXiv math.MG. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A subset X of ℝⁿ is Delone if it is uniformly discrete (minimum spacing &gt; 0) and relatively dense (bounded covering radius). It is a Meyer set if both X and its difference set X − X are Delone.

**Problem.** Lagarias–Meyer theorem: a Delone set X is a Meyer set if and only if X − X ⊆ X + F for a finite set F, equivalently X is a subset of a cut-and-project model set.

**How the definition helps.** A lattice satisfies X − X = X; relaxing exact group closure to requiring X − X merely stay uniformly discrete retains enough additive structure to force almost-periodicity and pure-point diffraction (our own). The hard work is Meyer’s harmonic-analysis equivalence with higher-dimensional lattice projections (our own).

**Wikipedia:** [Meyer set](https://en.wikipedia.org/wiki/Meyer_set). It says: “In mathematics, a Meyer set or almost lattice is a relatively dense set X of points in the Euclidean plane or a higher-dimensional Euclidean space such that its Minkowski difference with itself is uniformly discrete.”

**Sources:**

- J. C. Lagarias, Meyer’s concept of quasicrystal and quasiregular sets, Comm. Math. Phys. 179 (1996), 365–376

### Alexandrov–Fenchel makes mixed volumes log-concave across convex bodies

**Remember:** Multilinear volume coefficients obey V(K₁,K₂,…)² ≥ V(K₁,K₁,…)V(K₂,K₂,…), unifying Brunn–Minkowski and isoperimetry.

*Makes the theorem clean to state or prove.* Rank \#1032. MSC 52A39 (Mixed volumes and related topics in convex geometry), 52A40. arXiv math.MG, math.AG. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** The mixed volume V(K₁, …, Kₙ) of convex bodies in ℝⁿ is the symmetric multilinear coefficient of λ₁⋯λₙ in the homogeneous polynomial vol<sub>n</sub>(λ₁K₁ + ⋯ + λₙKₙ).

**Problem.** Alexandrov–Fenchel inequality: for any convex bodies K₁, …, Kₙ in ℝⁿ, V(K₁, K₂, K₃, …, Kₙ)² ≥ V(K₁, K₁, K₃, …, Kₙ) · V(K₂, K₂, K₃, …, Kₙ).

**How the definition helps.** Fixing K₃, …, Kₙ turns (K₁, K₂) ↦ V(K₁, K₂, K₃, …, Kₙ) into a symmetric bilinear form on support functions whose signature has exactly one positive eigenvalue, making the quadratic inequality an immediate reversed Cauchy–Schwarz (Hodge index) statement (our own). Setting subsets of bodies equal recovers Minkowski’s first inequality, Brunn–Minkowski, and isoperimetry in a few lines (our own). The hard work lies in proving the Lorentzian signature of the mixed-area operator on polytopes or smooth bodies.

**Wikipedia:** [Mixed volume](https://en.wikipedia.org/wiki/Mixed_volume). It says: “Numerous geometric inequalities, such as the Brunn–Minkowski inequality for convex bodies and Minkowski's first inequality, are special cases of the Alexandrov–Fenchel inequality.”

**Sources:**

- R. Schneider, Convex Bodies: The Brunn–Minkowski Theory, 2nd ed., Cambridge (2014)

### Almost-Euclidean sections give every high-dimensional norm round slices

**Remember:** Spherical measure concentration carves (1+ε)-ellipsoidal sections of dimension c log n from every symmetric body.

*Makes the theorem clean to state or prove.* Rank \#1403. MSC 52A23 (Asymptotic theory of convex bodies), 52A21. arXiv math.MG, math.FA. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A k-dimensional subspace E of a normed space X is (1 + ε)-Euclidean if its multiplicative Banach–Mazur distance satisfies d(E, ℓ₂ᵏ) ≤ 1 + ε; geometrically, the section E ∩ B<sub>X</sub> lies between an ellipsoid and its (1 + ε)-dilation.

**Problem.** Dvoretzky’s theorem: for every ε &gt; 0 and integer k ≥ 1, every normed space of dimension n ≥ N(k, ε) — in fact whenever k ≤ c(ε) log n — contains a (1 + ε)-Euclidean subspace of dimension k.

**How the definition helps.** Formulating near-roundness via Banach–Mazur distance to ℓ₂ᵏ reduces the search for an ellipsoidal slice to finding a k-subspace where the norm stays within (1 ± ε) of its median on the Euclidean unit sphere (our own). In Milman’s proof, placing the body in John position bounds the Lipschitz constant of the norm on Sⁿ⁻¹, and Lévy’s concentration of measure on the sphere ensures a random k-subspace hits a dense ε-net inside the concentration band (our own).

**Wikipedia:** [Dvoretzky's theorem](https://en.wikipedia.org/wiki/Dvoretzky%27s_theorem). It says: “Equivalently, every high-dimensional bounded symmetric convex set has low-dimensional sections that are approximately ellipsoids.”

**Sources:**

- V. D. Milman and G. Schechtman, Asymptotic Theory of Finite Dimensional Normed Spaces, Springer (1986)
- A. Dvoretzky, Some results on convex bodies and Banach spaces, Proc. Internat. Sympos. Linear Spaces (1961), 123–160

### Choquet simplices give unique extremal probability measures for every point

**Remember:** Replacing finite averages by boundary integrals yields unique representing measures precisely on Choquet simplices.

*Makes the theorem clean to state or prove.* Rank \#5895. MSC 52A07 (Convex sets in topological vector spaces (aspects of convex geometry)), 46A55. arXiv math.FA, math.MG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A probability measure μ on a compact convex set K represents a point x (its barycenter) if ∫ f dμ = f(x) for every continuous affine functional f. A Choquet simplex is a compact convex set whose generated cone in ℝ × V is a lattice cone.

**Problem.** Choquet–Meyer theorem: every point of a metrizable compact convex set is represented by a probability measure supported on its extreme points, and this representing measure is unique for every point if and only if the set is a Choquet simplex.

**How the definition helps.** Generalizing finite convex combinations to probability measures on the extreme boundary lets Krein–Milman become an exact integral representation without taking closures (our own). Requiring the cone over K to be a lattice ensures unique least upper bounds of affine functions, forcing uniqueness of maximal representing measures (our own). The analytic work moves into the Choquet ordering on measures and Hahn–Banach domination.

**Wikipedia:** [Choquet theory](https://en.wikipedia.org/wiki/Choquet_theory). It says: “Any point in a Choquet simplex is represented by a unique probability measure on the extreme points.”

**Sources:**

- R. R. Phelps, Lectures on Choquet’s Theorem, 2nd ed., Springer (2001)

### Polytope logarithms linearize dilation in McMullen’s polytope algebra

**Remember:** Defining log\[P\] = ∑ (−1)<sup>(j+1)</sup>(\[P\] − 1)ʲ/j in the polytope algebra makes \[nP\] = exp(n log\[P\]) polynomial.

*True by definition.* Rank \#12260. MSC 52B45 (Dissections and valuations (Hilbert's third problem, etc.)). arXiv math.CO. Level 4: research. Mechanism: Reparametrize to Linearize.

**Definition.** In McMullen’s rational polytope algebra, classes are translation-invariant with valuation \[P ∪ Q\] + \[P ∩ Q\] = \[P\] + \[Q\] and product \[P\]\[Q\] = \[P + Q\]. The logarithm of a nonempty polytope class a is p = ∑ⱼ₌₁ᵈ (−1)<sup>(j+1)</sup>(a − 1)ʲ/j.

**Problem.** For nonnegative integer n, the class of nP is the finite exponential of np. Its dependence on n is polynomial of degree at most the ambient dimension.

**How the definition helps.** The product rule gives \[nP\] = aⁿ (our own). McMullen’s theorem (a − 1)<sup>(d+1)</sup> = 0 makes the logarithm and exponential finite inverse sums, so aⁿ = exp(np). Since p<sup>(d+1)</sup> = 0, exp(np) is a polynomial in n of degree at most d.

**Paper or page:** [A pithy look at the Polytope Algebra](https://arxiv.org/abs/2111.02820v1). It says: “⟦P⟧ⁿ = ⟦nP⟧”

**Sources:**

- [A pithy look at the Polytope Algebra, Theorem 4.13](https://arxiv.org/abs/2111.02820v1)
- [P. McMullen, The polytope algebra (1989)](https://doi.org/10.1016/0001-8708(89)90029-7)

### Positive geometry canonical forms equal dual polytope volumes

**Remember:** Requiring a unique rational form with recursive boundary residues makes a polytope’s form its dual volume.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13270. MSC 52B11 (n-dimensional polytopes), 14M15, 14P10. arXiv hep-th, math.CO. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** A positive geometry is a closed real region of a projective variety with a unique rational top form Ω having only simple poles along boundary facets, whose residues recursively give the canonical forms of those facets (and ±1 at points).

**Problem.** Let P be a convex polytope of dimension m in ℝᵐ ⊂ ℙᵐ. Then P is a positive geometry. At an interior point x its canonical form is Ω = ±m!·vol(Q) dx₁ ∧ … ∧ dx<sub>m</sub>, where Q = {ξ : ξ·(p − x) ≤ 1 for all p in P} is the dual polytope seen from x (Arkani-Hamed, Bai and Lam). So Ω has no zeros inside P.

**How the definition helps.** The definition makes the form unique: by induction on m two forms have the same residues, so their difference has no poles, and ℙᵐ has no nonzero m-form without poles (our own). For the interval, Q = \[−1/(x − a), 1/(b − x)\] has length (b − a)/((x − a)(b − x)), the coefficient of Ω. For the triangle with vertices (1, 0), (0, 1), (−1, −1) and x = 0, Ω = 9 dx ∧ dy, and Q has vertices (1, 1), (1, −2), (−2, 1) and area 9/2 (our own check). The work is to show that the dual volume has the right poles and residues.

**Paper or page:** [Positive Geometries and Canonical Forms](https://arxiv.org/abs/1703.04541). It says: “The connection between the geometry and physics is provided by a unique differential form canonically determined by the property of having logarithmic singularities (only) on all the boundaries of the space, with residues on each boundary given by the canonical form on that boundary.”

**Sources:**

- [N. Arkani-Hamed, Y. Bai and T. Lam, Positive geometries and canonical forms, Journal of High Energy Physics 2017 (2017), no. 11, 039](https://doi.org/10.1007/JHEP11(2017)039)
- [N. Arkani-Hamed and J. Trnka, The Amplituhedron, Journal of High Energy Physics 2014 (2014), no. 10, 030](https://doi.org/10.1007/JHEP10(2014)030)

### Cohn–Elkies magic functions turn Poisson summation into sphere-packing bounds

**Remember:** A radial function with f(x) ≤ 0 for \|x\| ≥ r and f̂ ≥ 0 turns Poisson summation into a sharp packing bound.

*Makes the theorem clean to state or prove.* Rank \#1445. MSC 52C17 (Packing and covering in n dimensions (aspects of discrete geometry)), 11H31. arXiv math.MG, math.NT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A Cohn–Elkies auxiliary function in ℝⁿ is a radial Schwartz function f with f(0) = f̂(0) &gt; 0, f(x) ≤ 0 for all \|x\| ≥ r, and Fourier transform f̂(y) ≥ 0 everywhere.

**Problem.** Cohn–Elkies linear programming bound (and Viazovska’s theorem): any such function bounds the sphere-packing density in ℝⁿ by vol(B\_(r/2)), proving E₈ optimal in ℝ⁸ and the Leech lattice optimal in ℝ²⁴.

**How the definition helps.** For a lattice Λ with minimum spacing ≥ r, every nonzero lattice point contributes f(x) ≤ 0 while every dual point contributes f̂(y) ≥ 0, so Poisson summation ∑\_Λ f(x) = det(Λ)⁻¹ ∑<sub>Λ\*</sub> f̂(y) yields f(0) ≥ det(Λ)⁻¹ f̂(0), bounding det(Λ) ≥ 1 and packing density by vol(B\_(r/2)) (our own). Constructing magic functions with double zeros at lattice shells via modular forms solves dimensions 8 and 24 (our own).

**Wikipedia:** [Poisson summation formula](https://en.wikipedia.org/wiki/Poisson_summation_formula). It says: “Cohn &amp; Elkies proved an upper bound on the density of sphere packings using the Poisson summation formula, which subsequently led to a proof of optimal sphere packings in dimension 8 and 24.”

**Sources:**

- H. Cohn and N. Elkies, New upper bounds on sphere packings I, Ann. of Math. 157 (2003), 689–714
- M. S. Viazovska, The sphere packing problem in dimension 8, Ann. of Math. 185 (2017), 991–1015

### Polynomial partitioning splits point clouds evenly to bound distinct distances

**Remember:** Zero sets of degree-D polynomials cut ℝᵈ into O(Dᵈ) balanced cells, unlocking Guth–Katz’s Ω(n/log n) distances.

*Makes the theorem clean to state or prove.* Rank \#2450. MSC 52C10 (Erd?s problems and related topics of discrete geometry), 52C45. arXiv math.CO, math.MG. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A degree-D partitioning polynomial for a finite set P ⊆ ℝᵈ is a nonzero polynomial f of degree at most D such that each connected component (cell) of ℝᵈ \\ Z(f) contains at most \|P\| / Dᵈ points of P.

**Problem.** Guth–Katz theorem (Erdős distinct distances problem): every set of n points in the plane determines at least Ω(n / log n) distinct pairwise distances.

**How the definition helps.** Applying the polynomial ham sandwich theorem to Veronese-lifted coordinates guarantees a balanced degree-D partitioning polynomial, splitting incidence counting cleanly into small cell problems plus points on the algebraic hypersurface Z(f) (our own). Combined with the Elekes–Sharir reduction of distance quadruples to line incidences in ℝ³, cellular decomposition and ruled-surface geometry pin down the Ω(n / log n) lower bound (our own).

**Wikipedia:** [Polynomial method in combinatorics](https://en.wikipedia.org/wiki/Polynomial_method_in_combinatorics). It says: “A variation of the polynomial method, often called polynomial partitioning, was introduced by Guth and Katz in their solution to the Erdős distinct distances problem.”

**Sources:**

- L. Guth and N. H. Katz, On the Erdős distinct distances problem in the plane, Ann. of Math. 181 (2015), 155–190
- L. Guth, Polynomial Methods in Combinatorics, AMS (2016)
