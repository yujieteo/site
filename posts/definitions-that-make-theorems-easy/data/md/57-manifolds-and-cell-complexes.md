### Ambient isotopy keeps knots from shrinking to a point

**Remember:** Ambient isotopy deforms all of ℝ³ continuously from the identity, so no knot can be pulled tight and undone.

*Rules out counterexamples.* Rank \#10374. MSC 57K10 (Knot theory), 57N37. arXiv math.GT. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** An ambient isotopy is a continuous family of homeomorphisms of the whole surrounding space, starting at the identity. Two knots are equivalent when an ambient isotopy carries one onto the other.

**Problem.** Under continuous isotopy through embeddings, every tame knot in ℝ³ is equivalent to the unknot. Under ambient isotopy, the trefoil is inequivalent to the unknot.

**How the definition helps.** The last homeomorphism of an ambient isotopy carries one knot complement onto the other, so the fundamental groups of the complements agree (our own argument). The trefoil's group is nonabelian and the unknot's is infinite cyclic (our own argument). Plain isotopy can shrink a knotted arc to a point while keeping each time slice embedded.

**Wikipedia:** [Knot theory](https://en.wikipedia.org/wiki/Knot_theory), [Ambient isotopy](https://en.wikipedia.org/wiki/Ambient_isotopy). It says: “However, this definition would make every knot equivalent to the unknot, as the knotted portions can be "contracted" down to a straight line.”

**Sources:** none listed.

### Tame knots admit finite diagrams captured by Reidemeister moves

**Remember:** Polygonal tame knots have finite regular diagrams where three Reidemeister moves completely capture isotopy.

*Rules out counterexamples.* Rank \#11018. MSC 57K10 (Knot theory), 57M30. arXiv math.GT. Level 1: early undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A tame knot is a knot that an ambient isotopy carries onto a polygonal knot, a closed loop of finitely many straight segments in ℝ³. A regular diagram is a plane projection with finitely many crossings, each a double point marked over and under (our own).

**Problem.** Two regular diagrams of tame knots represent equivalent knots exactly when planar isotopies and finitely many Reidemeister moves relate them.

**How the definition helps.** Tame knots are exactly the knots with finite regular diagrams, so Reidemeister’s theorem covers all of them. A polygonal knot in general position projects to a finite regular diagram, and every such diagram lifts back to a polygonal knot (our own). Wild knots have no finite diagram, so they are excluded.

**Wikipedia:** [Knot (mathematics)](https://en.wikipedia.org/wiki/Knot_%28mathematics%29), [Wild knot](https://en.wikipedia.org/wiki/Wild_knot), [Wild arc](https://en.wikipedia.org/wiki/Wild_arc). It says: “A tame knot is any knot equivalent to a polygonal knot. Knots which are not tame are called wild, and can have pathological behavior.”

**Sources:**

- [Kurt Reidemeister, Elementare Begründung der Knotentheorie, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 5 (1927) 24–32](https://doi.org/10.1007/BF02952507)
- [Ralph H. Fox and Emil Artin, Some wild cells and spheres in three-dimensional space, Annals of Mathematics 49 (1948) 979–990](https://doi.org/10.2307/1969408)

### Disk removal makes Euler characteristic of surface sums computable

**Remember:** Connected sum deletes two disks and glues boundary circles, making χ(S₁ \# S₂) = χ(S₁) + χ(S₂) − 2 immediate.

*True by definition.* Rank \#12446. MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The connected sum of two closed surfaces removes an open disk from each and glues the two boundary circles together. The Euler characteristic of a surface divided into polygons is vertices minus edges plus faces (our own).

**Problem.** The Euler characteristic of a connected sum of closed surfaces is the sum of their Euler characteristics minus two.

**How the definition helps.** Take each removed disk as one face, with matching subdivisions on the two circles (our own count). Each disk costs one face, and gluing the circles removes equally many vertices and edges, so the total drops by two. That the count does not depend on the subdivision needs a separate proof.

**nLab:** [Euler characteristic](https://ncatlab.org/nlab/show/Euler+characteristic). It says: “the Euler characteristic of their connected sum is the sum of their separate Euler characteristics, minus 2”

**Sources:** none listed.

### Hausdorff and second-countable axioms make topological manifolds metrizable

**Remember:** A topological manifold is locally ℝⁿ, Hausdorff, and second-countable, ruling out pathologies so metrics exist.

*Rules out counterexamples.* Rank \#338. MSC 57N99 (Topological manifolds), 54E35. arXiv math.GT, math.GN. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological n-manifold is a Hausdorff, second-countable topological space in which every point has an open neighborhood homeomorphic to ℝⁿ.

**Problem.** Every topological manifold is paracompact and metrizable, and embeds as a closed subset of some Euclidean space ℝ<sup>N</sup>.

**How the definition helps.** Hausdorffness rules out spaces like the line with two origins, and second-countability rules out the uncountably long line (our own). Together with local Euclidean compactness, they make the space regular and second-countable, so Urysohn's metrization theorem and paracompactness follow immediately (our own).

**Wikipedia:** [Topological manifold](https://en.wikipedia.org/wiki/Topological_manifold). It says: “a topological manifold is a topological space that locally resembles real n-dimensional Euclidean space.”

**Sources:**

- John M. Lee, Introduction to Topological Manifolds (2011)

### Half-space charts make manifold boundaries intrinsic (n−1)-manifolds

**Remember:** Charting boundary points onto Euclidean half-balls makes ∂M an intrinsic boundaryless (n−1)-manifold.

*True by definition.* Rank \#9577. MSC 57N40 (Neighborhoods of submanifolds), 57N99. arXiv math.GT. Level 1: early undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** An n-manifold with boundary is a second-countable Hausdorff space where every point has a neighborhood homeomorphic either to an open n-ball or to a half n-ball {x ∈ Bⁿ : x<sub>1</sub> ≥ 0}.

**Problem.** Because invariance of domain prevents any homeomorphism from mapping an interior point to a boundary hyperplane point, the boundary ∂M is an intrinsic (n−1)-manifold without boundary, enabling Stokes' theorem and cobordism.

**How the definition helps.** Adding half-space charts cleanly incorporates edges while excluding corners or pinched singularities, and invariance of domain guarantees the interior/boundary partition never depends on the choice of chart (our own).

**Wikipedia:** [Manifold](https://en.wikipedia.org/wiki/Manifold). It says: “Every interior point has a neighborhood homeomorphic to the open n-ball. Every boundary point has a neighborhood homeomorphic to the "half" n-ball {(x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>) \| ∑ x<sub>i</sub>² &lt; 1 and x<sub>1</sub> ≥ 0}. Any homeomorphism between half-balls must send points with x<sub>1</sub> = 0 to points with x<sub>1</sub> = 0.”

**Sources:**

- Lee, Introduction to Topological Manifolds (2011)

### Subset-closed set families reduce polyhedral topology to finite combinatorics

**Remember:** Defining an abstract simplicial complex as a subset-closed set family makes simplicial homology purely combinatorial.

*True by definition.* Rank \#3265. MSC 57Q05 (General topology of complexes), 55U10. arXiv math.GT, math.CO. Level 1: early undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** An abstract simplicial complex is a collection of finite sets (simplices) closed under taking nonempty subsets, whose geometric realization embeds every k-element set as a geometric (k−1)-simplex.

**Problem.** Every finite abstract simplicial complex of dimension d has a unique geometric realization up to PL homeomorphism (embeddable in ℝ<sup>2d+1</sup>), allowing topological invariants like homology to be computed purely from finite incidence lists.

**How the definition helps.** Stripping away ambient coordinates and keeping only the face-inclusion poset eliminates point-set geometry while uniquely specifying the linear gluing instructions of geometric simplices (our own).

**Wikipedia:** [Abstract simplicial complex](https://en.wikipedia.org/wiki/Abstract_simplicial_complex). It says: “In combinatorics, an abstract simplicial complex (ASC), often called an abstract complex or just a complex, is a family of sets that is closed under taking subsets, i.e., every subset of a set in the family is also in the family.”

**Sources:**

- Spanier, Algebraic Topology (1966)

### Smooth chart transitions make calculus intrinsic on differentiable manifolds

**Remember:** Smooth transition maps between Euclidean charts make differentiability intrinsic and chart-independent.

*Makes the theorem clean to state or prove.* Rank \#25. MSC 57R10 (Smoothing in differential topology), 57R55. arXiv math.DG, math.GT. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A smooth (differentiable) manifold is a topological manifold equipped with an atlas of Euclidean charts whose overlap transition maps are infinitely differentiable.

**Problem.** Smoothness of real-valued functions and maps between smooth manifolds is well-defined independent of the chosen coordinate charts, so calculus transfers to curved spaces.

**How the definition helps.** By the chain rule, composing a function with a smooth transition map preserves smoothness (our own). Thus testing differentiability in any one chart gives the same answer in every compatible chart, turning local multivariable calculus into an intrinsic global theory (our own).

**Wikipedia:** [Differentiable manifold](https://en.wikipedia.org/wiki/Differentiable_manifold). It says: “a differentiable manifold is a topological manifold with a globally defined differential structure.”

**Sources:**

- John M. Lee, Introduction to Smooth Manifolds (2013)

### Compact boundaryless 2-manifolds are classified by χ and orientability

**Remember:** A closed surface is a compact boundaryless 2-manifold, completely classified by Euler characteristic and orientability.

*Makes the theorem clean to state or prove.* Rank \#1886. MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed surface is a compact two-dimensional manifold without boundary. Examples are the sphere and the torus, but not the disk or the plane.

**Problem.** Every connected closed surface is a sphere with handles or a connected sum of projective planes.

**How the definition helps.** Compactness and the missing boundary rule out the plane, the disk and surfaces with infinitely many handles. The classification of compact connected surfaces then applies with no boundary circles to count (our own). Orientability picks the family, and Euler characteristic picks the number of handles or projective planes.

**Wikipedia:** [Surface (topology)](https://en.wikipedia.org/wiki/Surface_%28topology%29). It says: “In other words, Euler characteristic and orientability completely classify closed surfaces up to homeomorphism.”

**Sources:**

- [C. Thomassen, The Jordan–Schönflies theorem and the classification of surfaces, American Mathematical Monthly 99 (1992) 116–130](https://doi.org/10.2307/2324180)

### Writhe correction turns the Kauffman bracket into the Jones polynomial

**Remember:** Multiplying the Kauffman bracket by (−A³)<sup>(−w)</sup> cancels type-I curls and yields the Jones polynomial directly.

*True by definition.* Rank \#2777. MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The normalized bracket X(L) is the Kauffman bracket ⟨L⟩, a Laurent polynomial in A from smoothing each crossing two ways, times (−A³)⁻ʷ⁽ᴸ⁾. The writhe w(L) counts positive crossings minus negative crossings of the oriented diagram.

**Problem.** The normalized bracket X(L) is an invariant of oriented links. After the substitution A = t⁻¹ᐟ⁴, it is the Jones polynomial.

**How the definition helps.** Invariance follows because the factor undoes the only move that changes the bracket. Moves II and III change neither ⟨L⟩ nor w(L), while move I multiplies ⟨L⟩ by −A±³ and changes w(L) by ±1. The work lies in the bracket’s invariance under moves II and III.

**Wikipedia:** [Jones polynomial](https://en.wikipedia.org/wiki/Jones_polynomial), [Bracket polynomial](https://en.wikipedia.org/wiki/Bracket_polynomial). It says: “The bracket polynomial is known to change by a factor of −A±³ under a type I Reidemeister move. The definition of the X polynomial given above is designed to nullify this change”

**Sources:**

- [Louis H. Kauffman, State models and the Jones polynomial, Topology 26 (1987) 395–407](https://doi.org/10.1016/0040-9383(87)90009-7)
- [Vaughan F. R. Jones, A polynomial invariant for knots via von Neumann algebras, Bulletin of the American Mathematical Society 12 (1985) 103–111](https://doi.org/10.1090/S0273-0979-1985-15304-2)

### Braid groups turn link isotopy into algebraic word moves

**Remember:** Stacking monotone n-strand braids forms Artin's group B<sub>n</sub>, whose closures realize every link (Alexander).

*True by definition.* Rank \#5941. MSC 57K10 (Knot theory), 20F36. arXiv math.GT, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The n-strand braid group B<sub>n</sub> consists of ambient-isotopy classes of n monotone strands joining n top points to n bottom points, multiplied by vertical stacking; closing a braid joins each bottom endpoint back to the matching top endpoint.

**Problem.** Alexander's theorem: every oriented tame link in ℝ³ is isotopic to the closure of some braid β ∈ B<sub>n</sub>, and two braids give equivalent links iff related by Markov conjugation and stabilization moves.

**How the definition helps.** Directing all link strands around a chosen axis reduces arbitrary 3D crossings to monotone Artin generators σ<sub>i</sub> obeying σ<sub>i</sub> σ<sub>i+1</sub> σ<sub>i</sub> = σ<sub>i+1</sub> σ<sub>i</sub> σ<sub>i+1</sub> (our own). Thus link invariants can be constructed algebraically from traces on representations of B<sub>n</sub>, such as Jones's Temperley–Lieb trace (our own).

**Wikipedia:** [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “Example applications of braid groups include knot theory, where any knot may be represented as the closure of certain braids (a result known as Alexander's theorem)”

**Sources:**

- J. W. Alexander, A lemma on systems of knotted curves, Proc. Natl. Acad. Sci. 9 (1923), 93–95

### Seifert surface genus proves the unknot is not a nontrivial sum

**Remember:** Minimizing genus over orientable spanning surfaces makes genus additive, proving no knot has a sum inverse.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7705. MSC 57K10 (Knot theory), 57K14. arXiv math.GT. Level 2: later undergraduate. Mechanism: Cast as Extremal Principle.

**Definition.** The genus of a tame knot in S³ is the least genus of a compact connected orientable surface in S³ whose boundary is the knot.

**Problem.** Knot genus is additive: the genus of K₁ \# K₂ is the genus of K₁ plus the genus of K₂. So a sum of two nontrivial knots is never the unknot.

**How the definition helps.** A knot of genus zero bounds a disk, so only the unknot has genus zero. So each nontrivial summand has positive genus, and additivity gives the sum positive genus (our own deduction). Schubert’s genus additivity theorem supplies the equality.

**Wikipedia:** [Seifert surface](https://en.wikipedia.org/wiki/Seifert_surface), [Connected sum](https://en.wikipedia.org/wiki/Connected_sum). It says: “In three dimensions, the unknot cannot be written as the sum of two non-trivial knots. This fact follows from additivity of knot genus”

**Sources:**

- [Herbert Seifert, Über das Geschlecht von Knoten, Mathematische Annalen 110 (1935) 571–592](https://doi.org/10.1007/BF01448044)

### Gauss map degree makes linking number an isotopy invariant

**Remember:** Defining linking number as the degree of the unit difference map T² → S² makes isotopy invariance immediate.

*True by definition.* Rank \#11570. MSC 57K10 (Knot theory), 55M25. arXiv math.GT, math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Take two disjoint oriented knots in space. The Gauss map sends a pair of points, one on each knot, to the unit vector from the second point to the first. The linking number is the degree of this map from the torus to the sphere, a signed count of preimages of a regular value.

**Problem.** Linking number stays fixed during an isotopy, a motion through disjoint knots.

**How the definition helps.** Moving the knots without collision deforms the Gauss map by a homotopy, and degree is a homotopy invariant. A diagram definition would instead need a check of each Reidemeister move. The deeper facts are the homotopy invariance of degree and its agreement with the crossing count.

**Wikipedia:** [Linking number](https://en.wikipedia.org/wiki/Linking_number). It says: “Isotopy invariance of the linking number is automatically obtained as the degree is invariant under homotopic maps. Any other regular value would give the same number, so the linking number doesn't depend on any particular link diagram.”

**Sources:**

- [Ricca, R. L.; Nipoti, B. (2011). Gauss' linking number revisited. Journal of Knot Theory and Its Ramifications 20(10), 1325–1343.](https://doi.org/10.1142/S0218216511009261)

### Orientation double covers canonically orient every surface

**Remember:** Two local orientations over each point form a double cover that is connected iff the manifold is non-orientable.

*True by definition.* Rank \#11873. MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The orientation double cover of a surface has, over each point, its two local orientations, the two senses of rotation. Nearby choices lie on the same sheet when they give the same sense of rotation in a shared chart.

**Problem.** The orientation double cover of a connected surface is connected exactly when the surface is nonorientable.

**How the definition helps.** A global orientation is a continuous choice of one point over every point, so it and its opposite form two separate sheets. Conversely, each component of a disconnected cover maps onto the connected surface and so holds exactly one orientation over each point (our own). That component is a global orientation.

**Wikipedia:** [Orientability](https://en.wikipedia.org/wiki/Orientability). It says: “Around each point of M there are two local orientations.”

**Sources:** none listed.

### Prime knots give every oriented tame knot a unique factorization

**Remember:** Defining prime knots as nontrivial indivisible knots yields unique prime factorization under connected sum.

*Makes the theorem clean to state or prove.* Rank \#12177. MSC 57K10 (Knot theory). arXiv math.GT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A prime knot is a nontrivial knot that is not a connected sum of two nontrivial knots. Connected sum places two oriented knots in separate balls, cuts a small arc from each, and joins the ends with matching orientations.

**Problem.** Every nontrivial tame oriented knot in S³ is a connected sum of prime knots uniquely up to oriented knot type and order.

**How the definition helps.** Excluding the unknot, the unit for connected sum, is what makes the factorization unique, as excluding 1 does for whole numbers (our own comparison). Schubert’s prime decomposition theorem gives existence and uniqueness. Orientation fixes how the ends are joined, so the factors are oriented knot types.

**Wikipedia:** [Connected sum](https://en.wikipedia.org/wiki/Connected_sum), [Prime knot](https://en.wikipedia.org/wiki/Prime_knot). It says: “Under this operation, oriented knots in 3-space form a commutative monoid with unique prime factorization, which allows us to define what is meant by a prime knot.”

**Sources:** none listed.

### Cyclic sphere quotients give lens spaces cyclic fundamental groups

**Remember:** Quotienting S³ ⊂ ℂ² by (z, w) ↦ (ζz, ζ<sup>q</sup> w) is free, giving the lens space L(p, q) fundamental group ℤ/pℤ.

*True by definition.* Rank \#12540. MSC 57K30 (General topology of 3-manifolds), 57M10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For coprime integers p ≥ 2 and q, the lens space L(p;q) is the unit sphere S³ in ℂ² modulo the group generated by (z,w) ↦ (exp(2πi/p)z, exp(2πiq/p)w).

**Problem.** For every q coprime to p, the fundamental group of L(p;q) is ℤ/pℤ.

**How the definition helps.** The group acts freely on the simply connected sphere S³, so the quotient map is the universal cover (our own). Its deck group, which is ℤ/pℤ, is then the fundamental group (our own). The action is free because the kth power fixes a point with z ≠ 0 only if p divides k. It fixes one with w ≠ 0 only if p divides kq, hence k (our own).

**Wikipedia:** [Lens space](https://en.wikipedia.org/wiki/Lens_space). It says: “The fundamental group of all the lens spaces L(p;q₁,…, qₙ) is ℤ/pℤ independent of the qᵢ.”

**Sources:** none listed.

### Evenly covered neighborhoods lift homotopies and inject π₁

**Remember:** Evenly covered neighborhoods split into disjoint homeomorphic sheets, giving unique path lifts and π₁-injection.

*True by definition.* Rank \#899. MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05, 54C10. arXiv math.AT, math.GN. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Let p : E → X be a continuous map. An open set U of X is evenly covered if p⁻¹(U) is a union of disjoint open sets of E, the sheets over U, each of which p maps homeomorphically onto U. The map p is a covering map if every point of X has an evenly covered open neighbourhood. Some books also require p to be onto. An example is the map ℝ → S¹ that sends t to (cos 2πt, sin 2πt).

**Problem.** Let p : E → X be a covering map, let F : Y × \[0, 1\] → X be a homotopy (a continuous map), and let g : Y → E satisfy p(g(y)) = F(y, 0). Then exactly one homotopy G : Y × \[0, 1\] → E satisfies p ∘ G = F and G(y, 0) = g(y). As a result, p induces an injective homomorphism p<sub>\*</sub> : π₁(E, e₀) → π₁(X, p(e₀)) of fundamental groups, the groups of loops up to deformation with fixed ends.

**How the definition helps.** Lifting with Y an interval is what injectivity needs. Let f be a loop at e₀ such that p ∘ f deforms to the constant loop with its ends fixed. Lift this deformation, starting from f. Each end of the loop moves along a path that lies over one point of X. Such a path is constant, because the points over one point form a discrete set. So the lift deforms f to the constant loop (our own account of the proof). The work is the lifting. One cuts Y × \[0, 1\], near each point of Y, into small pieces that map into evenly covered sets, and lifts each piece through one sheet. A local homeomorphism is not enough. The same formula on the half-line (0, ∞) gives one, and the loop that runs once clockwise from p(1/2) has no lift from 1/2: the lift would have to pass through 0 (our own check).

**Wikipedia:** [Covering space](https://en.wikipedia.org/wiki/Covering_space). It says: “If X is a path-connected space and p: E → X a connected covering, then the induced group homomorphism p<sub>\#</sub>: π₁(E) → π₁(X) with p<sub>\#</sub>(\[γ\]) = \[p ∘ γ\], is injective and the subgroup p<sub>\#</sub>(π₁(E)) of π₁(X) consists of the homotopy classes of loops in X, whose lifts are loops in E.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A simply connected cover covers every connected cover uniquely

**Remember:** A simply connected covering space lifts uniquely onto every connected cover of the same base space.

*True by definition.* Rank \#1910. MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A covering map p : E → X is a continuous map such that each point of X has an open neighbourhood whose preimage is a union of disjoint open sets, each mapped homeomorphically onto it. Then E is a covering space of X. A space is simply connected if it is path-connected and every loop in it deforms to a constant loop with its ends fixed. A universal covering space of X is a covering space that is simply connected. An example is ℝ over the circle S¹.

**Problem.** Let X be path-connected and locally path-connected (each point has arbitrarily small path-connected open neighbourhoods). Let p : Z → X be a universal covering space, and let q : E → X be a covering map with E path-connected. Choose z₀ in Z and e₀ in E over the same point of X. Then exactly one map a : Z → E satisfies q ∘ a = p and a(z₀) = e₀, and a is a covering map onto E.

**How the definition helps.** With this definition the theorem is one use of the lifting criterion. It says that a map f from a path-connected, locally path-connected space lifts through q exactly when f sends the fundamental group π₁, the group of loops up to deformation, into the image of π₁(E, e₀). Take f = p. The space Z is locally path-connected because X is, and π₁(Z) is trivial, so the lift a exists. Lifting paths from e₀ shows that a is onto. Over a path-connected open set that p and q both cover evenly, a maps each sheet of p homeomorphically onto a sheet of q, so a is a covering map (our own account). The work is the lifting criterion. The definition does not give existence: the Hawaiian earring, the circles of radius 1/n in the plane that touch at one point, has no simply connected covering space.

**Wikipedia:** [Covering space](https://en.wikipedia.org/wiki/Covering_space). It says: “A universal covering is a simply connected covering. If they exist, they are unique up to isomorphism.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Semi-local simple connectivity lets path classes build the universal cover

**Remember:** Requiring small neighborhoods whose loops contract in X topologizes fixed-end path classes into a universal cover.

*True by definition.* Rank \#5175. MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The space of path classes has as points the paths from a fixed point, identified when they deform into each other with both endpoints fixed. It projects each class to its endpoint. A basic open set around a class consists of its continuations by paths inside a path-connected open set whose loops contract in the space.

**Problem.** Let every point of a path-connected, locally path-connected space have a neighborhood whose loops contract in the space. Then the space of path classes is a simply connected covering space.

**How the definition helps.** A path class remembers how it reached its endpoint, so a closed lift must project to a loop that contracts (our own). The neighborhood condition makes the projection a covering, because continuations to the same nearby endpoint give the same class (our own). Lifting initial segments shows the cover is path-connected, and lifting a contraction shows each loop upstairs contracts (our own).

**nLab:** [universal covering space](https://ncatlab.org/nlab/show/universal+covering+space). It says: “whose points are homotopy classes of paths in X starting at x₀, with the projection X⁽¹⁾ → X projecting to the endpoint of a path.”

**Sources:** none listed.

### Coset fibers make the deck transformation group N(H)/H

**Remember:** Identifying fibers with cosets H\\π₁ makes the deck group N(H)/H and matches normal covers to normal subgroups.

*True by definition.* Rank \#6727. MSC 57M10 (Covering spaces and low-dimensional topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a connected cover of a path-connected, locally path-connected base B, lifting loops makes G = π₁(B,b) act on the fiber. Choosing a point upstairs turns the fiber into the cosets Hg of its stabilizer H, with G acting by right multiplication. Deck transformations become the permutations of these cosets that commute with this action.

**Problem.** For such a cover, its group of deck transformations is isomorphic to N(H)/H, where N(H) consists of elements n satisfying nHn⁻¹ = H.

**How the definition helps.** Such a permutation is fixed by where it sends H, say to Hn, and then it sends Hg to Hng (our own). This gives a well-defined permutation exactly when Hn has stabilizer H, that is nHn⁻¹ = H (our own). Composition multiplies representatives, and n in H gives the identity, so the group is N(H)/H.

**nLab:** [category of covering spaces](https://ncatlab.org/nlab/show/category+of+covering+spaces). It says: “For X a topological space then forming monodromy is a functor from the category of covering spaces over X to that of permutation groupoid representations of the fundamental groupoid of X”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §1.3, Proposition 1.39](https://pi.math.cornell.edu/~hatcher/AT/ATch1.pdf)

### Complement fundamental groups are knot invariants without diagrams

**Remember:** Defining the knot group as π₁(S³ \\ K) makes it an immediate ambient-isotopy invariant with no Reidemeister check.

*True by definition.* Rank \#7744. MSC 57M05 (Fundamental group, presentations, free differential calculus), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The knot group is the fundamental group of the knot complement, the space left when the knot is removed from the 3-sphere. It is defined from that space alone, with no diagram.

**Problem.** Equivalent knots have isomorphic knot groups.

**How the definition helps.** An equivalence of knots restricts to a homeomorphism of their complements, which induces an isomorphism of fundamental groups. With the diagram-based Wirtinger presentation, one would instead check each Reidemeister move (our own).

**Wikipedia:** [Knot group](https://en.wikipedia.org/wiki/Knot_group). It says: “Such a homeomorphism restricts onto a homeomorphism of the complements of the knots, and this restricted homeomorphism induces an isomorphism of fundamental groups.”

**Sources:** none listed.

### Disjoint translates turn group orbit maps into covering spaces

**Remember:** Requiring every point to have a neighborhood disjoint from its non-identity translates makes Y → Y/G a covering map.

*Rules out counterexamples.* Rank \#7774. MSC 57M10 (Covering spaces and low-dimensional topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A covering space action is an action of a group on a space by homeomorphisms with disjoint translates. That is, each point has an open neighborhood U that meets none of its translates gU for g ≠ 1. The orbit space identifies points in the same orbit.

**Problem.** The orbit map of a covering space action is a covering map. If the original space is path-connected and simply connected, the orbit space has fundamental group isomorphic to the acting group.

**How the definition helps.** The translates of such a U are disjoint sheets, each mapped homeomorphically onto the image of U, so the orbit map is a covering (our own). In a simply connected space, a loop’s lift ends at a unique translate of its start, which matches loop classes with group elements (our own). A free action is not enough: rational translations of the line have dense orbits (our own).

**nLab:** [fundamental theorem of covering spaces](https://ncatlab.org/nlab/show/fundamental+theorem+of+covering+spaces). It says: “the automorphism group of the universal covering space of X coincides with the fundamental group π₁(X,x) itself”

**Sources:** none listed.

### Fundamental domains turn discrete group actions into geometric tilings

**Remember:** Picking one connected polyhedral representative per orbit tiles space by group translates and reads off a group presentation.

*True by definition.* Rank \#7807. MSC 57M60 (Group actions on manifolds and cell complexes in low dimensions), 20H15. arXiv math.GT, math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a group G acting on a topological space X, a fundamental domain is a connected region containing one representative of each orbit (up to boundary identifications) whose G-translates tile X.

**Problem.** Dirichlet (Voronoi) fundamental domains give any discrete isometric action a concrete polyhedral model of X/G, and Poincaré's polyhedron theorem recovers generators and relators of G from its face pairings.

**How the definition helps.** Selecting a single tile replaces the abstract quotient topology with explicit side-pairing identifications, so computing volume, topology, and group presentations reduces to inspecting one polyhedron (our own).

**Wikipedia:** [Fundamental domain](https://en.wikipedia.org/wiki/Fundamental_domain). It says: “A fundamental domain or fundamental region is a subset of the space which contains exactly one point from each of these orbits. The images of a chosen fundamental domain under the group action then tile the space. One general construction of fundamental domains uses Voronoi cells.”

**Sources:**

- Ratcliffe, Foundations of Hyperbolic Manifolds (2006)

### Clasped branching tubes build a 2-sphere whose exterior is not simply connected

**Remember:** Infinitely branching clasped tubes embed S² in ℝ³ with non-simply-connected exterior, refuting naive 3D Schoenflies.

*Rules out counterexamples.* Rank \#8913. MSC 57M30 (Wild embeddings), 57N45. arXiv math.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** The Alexander horned sphere is the topological 2-sphere in ℝ³ obtained by repeatedly pushing pairs of tubes out of a ball, hooking them near each other without touching, and taking the closure along the limit Cantor set.

**Problem.** Although its interior is a topological 3-ball, its exterior has an infinitely generated non-trivial fundamental group, proving that no ambient homeomorphism of ℝ³ can straighten every embedded 2-sphere to the round sphere.

**How the definition helps.** Each stage links a loop around one horn through the next generation of horns so the loop can never contract outside the Cantor limit set, explicitly showing why local flatness is required for the 3D Schoenflies theorem (our own).

**Wikipedia:** [Alexander horned sphere](https://en.wikipedia.org/wiki/Alexander_horned_sphere). It says: “Together with its inside, it is a topological 3-ball, the Alexander horned ball, and so is simply connected; i.e., every loop can be shrunk to a point while staying inside. However, the exterior is not simply connected, unlike the exterior of the usual round sphere.”

**Sources:**

- Alexander, An example of a simply connected surface bounding a region which is not simply connected (1924)

### Wirtinger generators force every knot group abelianization to be ℤ

**Remember:** Giving each diagram arc a loop generator makes crossings conjugations, so abelianizing collapses all arcs to ℤ.

*True by definition.* Rank \#9758. MSC 57M05 (Fundamental group, presentations, free differential calculus), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Wirtinger presentation of a knot group has one generator for each arc of a diagram, a loop circling that arc once. At each crossing, one underpassing generator is the other conjugated by the overpassing generator or its inverse.

**Problem.** The abelianization of a knot group, formed by making all its elements commute, is the infinite cyclic group.

**How the definition helps.** Making generators commute turns every crossing relation into equality of the two underpassing generators. Following the knot, all generators become equal, and no relation remains to give that element finite order (our own). The Wirtinger theorem says this diagram group is the group of loops around the knot.

**Wikipedia:** [Wirtinger presentation](https://en.wikipedia.org/wiki/Wirtinger_presentation). It says: “The abelianization of the group is the integers.”

**Sources:** none listed.

### Twisted Leibniz rules turn free group words into Alexander matrices

**Remember:** Defining Fox derivatives on ℤF by ∂(uv) = ∂u + u∂v turns group relators directly into Alexander ideals and polynomials.

*True by definition.* Rank \#9790. MSC 57M05 (Fundamental group, presentations, free differential calculus), 20F05. arXiv math.GT, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a free group F with generators g<sub>i</sub>, the Fox derivative ∂/∂g<sub>i</sub> : F → ℤF satisfies ∂g<sub>j</sub>/∂g<sub>i</sub> = δ<sub>ij</sub>, ∂e/∂g<sub>i</sub> = 0, and the twisted product rule ∂(uv)/∂g<sub>i</sub> = ∂u/∂g<sub>i</sub> + u·∂v/∂g<sub>i</sub>.

**Problem.** Applying Fox derivatives to the relators of any finite knot or manifold group presentation and projecting to the abelianization yields the Jacobian matrix whose elementary ideals give the Alexander polynomial.

**How the definition helps.** The twisted product rule matches boundary lifting in the universal abelian cover, so differentiating relators algebraically computes the covering chain complex without constructing a geometric cover (our own).

**Wikipedia:** [Fox derivative](https://en.wikipedia.org/wiki/Fox_derivative). It says: “If G is a free group with identity element e and generators g<sub>i</sub>, then the Fox derivative with respect to g<sub>i</sub> is a function from G into the integral group ring ℤG which is denoted ∂/∂g<sub>i</sub>, and obeys the following axioms: ∂/∂g<sub>i</sub>(g<sub>j</sub>) = δ<sub>ij</sub>, ∂/∂g<sub>i</sub>(e) = 0, ∂/∂g<sub>i</sub>(uv) = ∂/∂g<sub>i</sub>(u) + u ∂/∂g<sub>i</sub>(v) for any elements u and v of G.”

**Sources:**

- Fox, Free Differential Calculus I (1953)

### Polygon edge gluings read off surface group presentations directly

**Remember:** Gluing paired polygon edges to one vertex turns the boundary word into the single relator of π₁ of any closed surface.

*True by definition.* Rank \#10540. MSC 57M05 (Fundamental group, presentations, free differential calculus), 57K20. arXiv math.GT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A polygon presentation of a closed surface is a polygon whose edges are glued in pairs, with all vertices glued to one point. The edges then form one circle per pair, all meeting at that point, and the polygon is a disk glued along its boundary word. The boundary word lists the edges once around the polygon, with an inverse for an edge traversed against its arrow.

**Problem.** A closed surface with a polygon presentation has a fundamental group with one generator per edge pair. Its single relation sets the boundary word equal to the identity.

**How the definition helps.** By the van Kampen theorem, gluing a disk to circles meeting at a point adds exactly one relation, the word along the disk’s boundary (our own). The circles give one free generator each.

**nLab:** [surface](https://ncatlab.org/nlab/show/surface). It says: “the attaching map is a representative in this free group of the composition of group commutators”

**Sources:** none listed.

### Nested linked solid tori embed a wild Cantor set in ℝ³

**Remember:** Intersecting nested chains of linked solid tori yields a Cantor set in ℝ³ with non-simply-connected complement.

*Rules out counterexamples.* Rank \#11898. MSC 57M30 (Wild embeddings), 54F65. arXiv math.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** Antoine's necklace is the compact totally disconnected perfect subset of ℝ³ formed as the intersection of nested chains of linked solid tori, each chain winding inside the tori of the previous stage.

**Problem.** Although homeomorphic to the standard middle-thirds Cantor set, Antoine's necklace has a non-simply-connected complement in ℝ³, proving not all Cantor sets in ℝ³ are ambiently homeomorphic.

**How the definition helps.** Because each chain of tori is linked around the core of its parent torus, a meridian loop of the first torus cannot bound a disk missing the intersection, refuting tame equivalence in one geometric construction (our own).

**Wikipedia:** [Antoine's necklace](https://en.wikipedia.org/wiki/Antoine%27s_necklace). It says: “In mathematics, Antoine's necklace is a topological embedding of the Cantor set in 3-dimensional Euclidean space, whose complement is not simply connected. It also serves as a counterexample to the claim that all Cantor spaces are ambiently homeomorphic to each other.”

**Sources:**

- Antoine, Sur l'homéomorphie de deux figures et de leurs voisinages (1921)

### Cyclic vertex orders in a ribbon graph encode surface embeddings

**Remember:** Equipping each vertex with a cyclic order of half-edges thickens any graph to a unique oriented surface.

*True by definition.* Rank \#13181. MSC 57M15 (Relations of low-dimensional topology with graph theory), 05C10. arXiv math.GT, math.CO. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A ribbon graph (or fatgraph) is a finite graph equipped with a cyclic ordering of the half-edges incident to each vertex, equivalently a compact oriented surface with boundary deformation-retracting onto the graph.

**Problem.** Cellular embeddings of a connected graph into closed oriented surfaces correspond bijectively to ribbon graph structures on that graph.

**How the definition helps.** Thickening vertices into oriented disks and edges into untwisted bands according to the cyclic order traces out boundary loops canonically (our own). Gluing a disk onto every boundary loop produces the unique closed oriented surface in which the graph embeds cellularly, turning topological embeddings into finite combinatorics (our own).

**Wikipedia:** [Ribbon graph](https://en.wikipedia.org/wiki/Ribbon_graph). It says: “a ribbon graph is a way to represent graph embeddings, equivalent in power to signed rotation systems and graph-encoded maps.”

**Sources:**

- S. K. Lando and A. K. Zvonkin, Graphs on Surfaces and Their Applications (2004)

### Simple closed curves always split the plane into inside and outside

**Remember:** Requiring injectivity and continuity on S¹ ↪︎ ℝ² splits the plane into bounded interior and unbounded exterior via duality.

*Makes the theorem clean to state or prove.* Rank \#3478. MSC 57N50 (S<sup>n-1</sup>⊂ E<sup>n</sup>, Schoenflies problem), 57N65, 54F50. arXiv math.GT, math.AT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A Jordan curve is the image of an injective continuous map S¹ → ℝ² (and more generally, a topological embedding S<sup>n−1</sup> → ℝⁿ in the Jordan–Brouwer theorem).

**Problem.** The Jordan curve theorem (and Jordan–Brouwer in dimension n) states that every embedded (n−1)-sphere divides ℝⁿ into exactly two connected components—a bounded interior and an unbounded exterior—sharing the sphere as boundary.

**How the definition helps.** Defining the curve strictly as a topological embedding of S<sup>n−1</sup> lets Alexander duality read H̃<sub>0</sub>(Sⁿ \\ S<sup>n−1</sup>) ≅ H̃<sup>n−1</sup>(S<sup>n−1</sup>) ≅ ℤ directly, counting two components in one algebraic step (our own).

**Wikipedia:** [Jordan curve theorem](https://en.wikipedia.org/wiki/Jordan_curve_theorem). It says: “The Jordan curve theorem (JCT), formulated by Camille Jordan in 1887, asserts that every simple closed curve in the plane (known as a Jordan curve) divides the plane into two regions: the interior, bounded by the curve, and an unbounded exterior.”

**Sources:**

- Hatcher, Algebraic Topology (2002)

### Requiring only local injectivity turns immersions into bundle maps

**Remember:** Keeping only injective differentials lets immersions self-intersect and classifies them by bundle monomorphisms.

*True by definition.* Rank \#7837. MSC 57N35 (Embeddings and immersions in topological manifolds), 57R42. arXiv math.GT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An immersion f : M → N is a map that is locally an embedding (in the smooth category, whose differential D<sub>p</sub> f : T<sub>p</sub> M → T<sub>f(p)</sub> N is injective at every point p ∈ M), without requiring global injectivity.

**Problem.** Relaxing embeddings to immersions lets Smale–Hirsch (and Lees in TOP) classify regular homotopy classes of immersions directly by homotopy classes of tangent bundle monomorphisms, yielding sphere eversion.

**How the definition helps.** Dropping the global non-self-intersection constraint turns a nonlocal geometric condition into a local flexibility property satisfying the h-principle, whereas removing self-intersections for embeddings requires Whitney's trick (our own).

**Wikipedia:** [Immersion (mathematics)](https://en.wikipedia.org/wiki/Immersion_%28mathematics%29). It says: “Explicitly, f : M → N is an immersion if D<sub>p</sub> f : T<sub>p</sub> M → T<sub>f(p)</sub> N is an injective function at every point p of M. The function f itself need not be injective, only its derivative must be.”

**Sources:**

- Hirsch, Immersions of manifolds (1959)

### Planar Jordan curves always extend to ambient homeomorphisms of ℝ²

**Remember:** Upgrading separation to an ambient homeomorphism f : ℝ² → ℝ² straightens every planar simple closed curve to the unit circle.

*Makes the theorem clean to state or prove.* Rank \#8943. MSC 57N50 (S<sup>n-1</sup>⊂ E<sup>n</sup>, Schoenflies problem), 57K20. arXiv math.GT. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Jordan–Schoenflies property asks whether an embedding C ⊂ ℝ² of S¹ extends to a global homeomorphism f : ℝ² → ℝ² taking C onto the standard unit circle.

**Problem.** Unlike dimension 3 (where Alexander's horned sphere is wild), every planar simple closed curve is ambiently homeomorphic to the unit circle, with interior and exterior homeomorphic to the standard disk and its complement.

**How the definition helps.** In 2 dimensions, polygonal approximation (or Carathéodory's boundary extension of the Riemann mapping theorem) produces an explicit global coordinate straightening; no local flatness hypothesis is needed in ℝ² (our own).

**Wikipedia:** [Schoenflies problem](https://en.wikipedia.org/wiki/Schoenflies_problem). It says: “An alternative statement is that if C ⊂ ℝ² is a simple closed curve, then there is a homeomorphism f : ℝ² → ℝ² such that f(C) is the unit circle in the plane.”

**Sources:**

- Moise, Geometric Topology in Dimensions 2 and 3 (1977)

### CW weak topology lets maps be checked cell by cell

**Remember:** Defining CW topology by closed-cell continuity lets maps and homotopies be built skeleton by skeleton.

*True by definition.* Rank \#726. MSC 57Q05 (General topology of complexes), 54B17. arXiv math.AT, math.GN. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A CW complex is a space X built in steps. Start with a discrete set X⁰, the 0-cells. Get the n-skeleton Xⁿ from Xⁿ⁻¹ by gluing copies of the closed disc Dⁿ along maps Sⁿ⁻¹ → Xⁿ⁻¹ of their boundary spheres. Each disc gives a map Φ : Dⁿ → X, its characteristic map, and the image of Φ is a closed cell. The space X is the union of the Xⁿ with the weak topology: a subset is closed exactly when it meets each closed cell in a closed set.

**Problem.** Let X be a CW complex and Y any space. A function f : X → Y is continuous exactly when its restriction to each closed cell is continuous, that is, when f ∘ Φ is continuous for every characteristic map Φ. The same holds for a function X × \[0, 1\] → Y and the maps Φ × id. So one can build maps and homotopies one cell at a time.

**How the definition helps.** The weak topology is the statement. If C is closed in Y, then f⁻¹(C) meets each closed cell in a closed set, so f⁻¹(C) is closed (our own account). The work is elsewhere. One must find cells in the spaces of interest. For homotopies one must show that X × \[0, 1\] has the matching weak topology; this holds because \[0, 1\] is compact and Hausdorff (our own). The Hawaiian earring shows what the weak topology excludes. It is the union of the circles in the plane with centre (1/n, 0) and radius 1/n, for n = 1, 2, …. Give the same set the weak topology of these circles; this is the wedge of the circles. The identity map from the Hawaiian earring to the wedge is continuous on each circle. It is not continuous, because the Hawaiian earring is compact and the wedge is not (our own).

**Wikipedia:** [CW complex](https://en.wikipedia.org/wiki/CW_complex). It says: “(weak topology) A subset of X is closed if and only if it meets each closed cell in a closed set.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the American Mathematical Society 55 (1949), 213–245](https://doi.org/10.1090/S0002-9904-1949-09175-9)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Skeleton-preserving cellular approximation makes π<sub>k</sub>(Sⁿ) = 0 for k &lt; n immediate

**Remember:** Deforming any CW map to send n-skeleta into n-skeleta immediately proves every map S<sup>k</sup> → Sⁿ (k &lt; n) is null-homotopic.

*Makes the theorem clean to state or prove.* Rank \#4385. MSC 57Q55 (Approximations in PL-topology), 55P99, 55Q05. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A continuous map f : X → Y between CW complexes is cellular if f(Xⁿ) ⊆ Yⁿ for every n ≥ 0, mapping each n-skeleton into the target n-skeleton.

**Problem.** By the cellular approximation theorem, every continuous map between CW complexes is homotopic to a cellular map (rel any subcomplex where it is already cellular), immediately proving π<sub>k</sub>(Sⁿ) = 0 for k &lt; n.

**How the definition helps.** Because the standard CW structure on Sⁿ has only a 0-cell and an n-cell, any cellular map from S<sup>k</sup> (k &lt; n) must land inside the 0-skeleton—a single point—forcing the map to be constant (our own).

**Wikipedia:** [Cellular approximation theorem](https://en.wikipedia.org/wiki/Cellular_approximation_theorem). It says: “Concretely, if X and Y are CW-complexes, and f : X → Y is a continuous map, then f is said to be cellular if f takes the n-skeleton of X to the n-skeleton of Y for all n, i.e. if f(Xⁿ) ⊆ Yⁿ for all n. The cellular approximation theorem states that any continuous map f : X → Y between CW-complexes X and Y is homotopic to a cellular map.”

**Sources:**

- Hatcher, Algebraic Topology (2002)

### Barycentric subdivision shrinks simplex diameters by n/(n+1) without changing space

**Remember:** Subdividing at face barycenters shrinks simplex diameter by n/(n+1), powering excision and simplicial approximation.

*True by definition.* Rank \#5207. MSC 57Q05 (General topology of complexes), 55U10. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The barycentric subdivision of a geometric simplicial complex inserts the barycenter b\_Δ = (p<sub>0</sub> + ⋯ + p<sub>k</sub>)/(k+1) of every simplex Δ and forms new simplices from strictly nested chains of faces.

**Problem.** Each barycentric subdivision shrinks the maximal simplex diameter of an n-complex by a factor of at most n/(n+1) without altering the underlying polyhedron, making mesh arbitrarily fine for simplicial approximation and singular excision.

**How the definition helps.** Because the distance from a barycenter to any vertex is bounded by n/(n+1) of the simplex diameter, iterating this canonical subdivision forces all simplices inside any chosen open cover automatically (our own).

**Wikipedia:** [Barycentric subdivision](https://en.wikipedia.org/wiki/Barycentric_subdivision). It says: “Let Δ′ be an n-dimensional simplex that comes from the covering of Δ obtained by the barycentric subdivision. Then, diam(Δ′) ≤ (n/(n+1)) diam(Δ). Therefore, by applying barycentric subdivision sufficiently often, the largest edge can be made as small as desired.”

**Sources:**

- Munkres, Elements of Algebraic Topology (1984)

### Alternating cell counts make CW Euler characteristic additive

**Remember:** Defining χ as the alternating sum of CW cell counts makes union and quotient formulas immediate cell counts.

*True by definition.* Rank \#5978. MSC 57Q05 (General topology of complexes), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Euler characteristic χ of a finite CW complex is the alternating sum of its numbers of cells in each dimension. A subcomplex is a union of cells that contains the boundary of each of its cells.

**Problem.** For subcomplexes A and B of a finite CW complex, χ(A ∪ B) = χ(A) + χ(B) − χ(A ∩ B). For a nonempty subcomplex A of X, χ(X) = χ(A) + χ(X/A) − 1.

**How the definition helps.** Both formulas are cell counts. A union counts shared cells once, and X/A keeps the cells outside A and replaces A by one 0-cell (our own). For arbitrary pieces the formula fails: a point and its complement in the line have χ equal to 1 and 2, but the line has χ = 1.

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “If X is a finite CW-complex and A is a subcomplex, then χ(X) = χ(A) + χ(X/A) − 1.”

**Sources:** none listed.

### Free-face collapses simplify complexes while preserving simple homotopy type

**Remember:** Deleting a free face together with its unique maximal coface yields a deformation retraction defining elementary collapses.

*True by definition.* Rank \#6014. MSC 57Q05 (General topology of complexes), 55P10. arXiv math.GT, math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A face τ of a simplicial complex K is a free face if it is properly contained in a unique maximal simplex σ of K; an elementary collapse removes τ and σ (when dim τ = dim σ − 1) from K.

**Problem.** Every elementary collapse is a strong deformation retraction, and finite sequences of elementary collapses and inverse expansions define Whitehead's simple homotopy equivalence.

**How the definition helps.** Pushing the free face τ linearly across σ onto the remaining faces of ∂σ writes down an explicit linear deformation retraction in one step, turning homotopy simplification into local combinatorial moves (our own).

**Wikipedia:** [Collapse (topology)](https://en.wikipedia.org/wiki/Collapse_%28topology%29). It says: “Suppose that τ, σ are two simplices of K such that τ ⊊ σ, σ is a maximal face of K and no other maximal face of K contains τ, then τ is called a free face. A simplicial collapse of K is the removal of all simplices γ such that τ ⊆ γ ⊆ σ, where τ is a free face.”

**Sources:**

- Cohen, A Course in Simple-Homotopy Theory (1973)

### General linear position eliminates degenerate incidences in PL complexes

**Remember:** Forbidding any k vertices from lying in a (k−2)-flat makes PL maps generic so every d-complex embeds in ℝ<sup>2d+1</sup>.

*Rules out counterexamples.* Rank \#6757. MSC 57Q65 (General position and transversality), 52B05. arXiv math.GT, math.CO. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A set of points in d-dimensional affine space ℝ<sup>d</sup> is in general linear position if for every 2 ≤ k ≤ d + 1, no k points lie in a common (k−2)-dimensional affine subspace.

**Problem.** Moving the vertices of any finite simplicial complex slightly puts them in general position in ℝ<sup>2n+1</sup>, immediately embedding every n-dimensional complex linearly and bounding PL double-point dimensions by 2p − n.

**How the definition helps.** Because any two disjoint simplices of dimension ≤ n use at most 2n + 2 vertices, general position in ℝ<sup>2n+1</sup> forces them to be affinely independent and therefore disjoint—proving the embedding theorem in one line (our own).

**Wikipedia:** [General position](https://en.wikipedia.org/wiki/General_position). It says: “A set of points in a d-dimensional affine space is in general linear position (or just general position) if no k of them lie in a (k − 2)-dimensional flat for k = 2, 3, ..., d + 1.”

**Sources:**

- Rourke &amp; Sanderson, Introduction to Piecewise-Linear Topology (1972)

### Closed stars and vertex links localize simplicial complexes into neighborhoods

**Remember:** Taking a simplex's closed star and boundary link builds canonical regular neighborhoods and tests local manifold structure.

*True by definition.* Rank \#7871. MSC 57Q40 (Regular neighborhoods in PL-topology), 57Q05. arXiv math.GT, math.CO. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** In a simplicial complex K, the star st(S) of a subcomplex S consists of all simplices having a face in S, its closed star St(S) is the closure of st(S), and its link Lk(S) = Cl(st(S)) \\ st(Cl(S)) is the boundary of the closed star.

**Problem.** In a second barycentric subdivision, the closed star of any full subcomplex is a Whitehead regular neighborhood—unique up to PL isotopy—acting as the PL analogue of a tubular neighborhood.

**How the definition helps.** Because the closed star is the cone over the link, passing to a second derived subdivision isolates the subcomplex from all other simplices so its closed star collapses linearly onto it with boundary equal to its link (our own).

**Wikipedia:** [Simplicial complex](https://en.wikipedia.org/wiki/Simplicial_complex). It says: “For a single simplex s, the star of s is the set of simplices in K that have s as a face. The closed star of S is the closure of the star. The link of S (denoted Lk S) equals Cl(st(S)) \\ st(Cl(S)). It is the closed star of S minus the stars of all faces of S.”

**Sources:**

- Rourke &amp; Sanderson, Introduction to Piecewise-Linear Topology (1972)

### Simplex-preserving vertex maps make continuous maps finite combinatorial data

**Remember:** Requiring images of every simplex's vertices to span a target simplex turns maps between complexes into finite vertex tables.

*True by definition.* Rank \#7895. MSC 57Q55 (Approximations in PL-topology), 57Q05. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A simplicial map f : K → L between simplicial complexes is a function on vertices such that whenever {v<sub>0</sub>, …, v<sub>k</sub>} spans a simplex of K, {f(v<sub>0</sub>), …, f(v<sub>k</sub>)} spans a simplex of L, extended linearly on each simplex.

**Problem.** Simplicial maps are completely determined by their values on vertices yet (after subdivision) approximate every continuous map up to homotopy, making induced maps on homology finitely computable.

**How the definition helps.** Requiring vertex images of each simplex to lie inside a common target simplex guarantees that barycentric linear interpolation lands inside L and stays continuous across shared faces (our own).

**Wikipedia:** [Simplicial map](https://en.wikipedia.org/wiki/Simplicial_map). It says: “A simplicial map (also called simplicial mapping) is a function between two simplicial complexes, with the property that the images of the vertices of a simplex always span a simplex. Simplicial maps can be used to approximate continuous functions between topological spaces that can be triangulated.”

**Sources:**

- Munkres, Elements of Algebraic Topology (1984)

### Mapping cylinders turn every continuous map into a homotopy-equivalent inclusion

**Remember:** Gluing X × \[0,1\] to Y along f replaces any map f : X → Y with a cofibration X ↪︎ M<sub>f</sub> deformation-retracting onto Y.

*True by definition.* Rank \#8971. MSC 57Q40 (Regular neighborhoods in PL-topology), 55P05, 54B17. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The mapping cylinder M<sub>f</sub> = ((\[0, 1\] × X) ⊔ Y) / ((0, x) \~ f(x)) glues one end of the cylinder X × \[0, 1\] to Y via f, embedding X as {1} × X and Y as the base.

**Problem.** Every continuous map f : X → Y factors as a cofibration X ↪︎ M<sub>f</sub> followed by a strong deformation retraction M<sub>f</sub> → Y, modeling regular neighborhood boundaries as mapping cylinders of projections onto spines.

**How the definition helps.** Stretching f across a unit interval separates the domain X from its image f(X) without altering Y's homotopy type, because sliding the interval down to t = 0 contracts M<sub>f</sub> straight onto Y (our own).

**Wikipedia:** [Mapping cylinder](https://en.wikipedia.org/wiki/Mapping_cylinder). It says: “That is, the mapping cylinder M<sub>f</sub> is obtained by gluing one end of X × \[0,1\] to Y via the map f. Notice that the "top" of the cylinder {1} × X is homeomorphic to X, while the "bottom" is the space f(X) ⊂ Y. Mapping cylinders are central to the definition of cofibrations.”

**Sources:**

- Hatcher, Algebraic Topology (2002)

### The star condition turns continuous maps into finite simplicial ones

**Remember:** Subdividing until vertex stars map into target stars lets any continuous map deform linearly to a simplicial map.

*True by definition.* Rank \#9819. MSC 57Q55 (Approximations in PL-topology), 55U10. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A simplicial map g : K → L between simplicial complexes is a simplicial approximation to a continuous map f : \|K\| → \|L\| if for every vertex v of K, f maps the open star st(v) into the open star st(g(v)).

**Problem.** Simplicial approximation theorem: after finitely many barycentric subdivisions of a finite simplicial complex K, every continuous map f : \|K\| → \|L\| is homotopic to a simplicial map.

**How the definition helps.** By the Lebesgue number lemma, repeated barycentric subdivision shrinks all open stars of K inside preimages of open stars of L, which directly supplies a vertex assignment g(v) (our own). Since f(x) and g(x) then lie in a common closed simplex of L for every x, the straight-line homotopy connects f to g immediately (our own).

**Wikipedia:** [Simplicial approximation theorem](https://en.wikipedia.org/wiki/Simplicial_approximation_theorem). It says: “The general continuous mapping between such spaces can be represented approximately by the type of mapping that is (affine-) linear on each simplex into another simplex, at the cost (i) of sufficient barycentric subdivision of the simplices of the domain, and (ii) replacement of the actual mapping by a homotopic one.”

**Sources:**

- Allen Hatcher, Algebraic Topology (2002)

### Closed modulo exact smooth forms compute real cohomology via de Rham

**Remember:** Quotienting closed smooth forms by exact ones turns integration over cycles into an isomorphism with real cohomology.

*Makes the theorem clean to state or prove.* Rank \#603. MSC 57R19 (Algebraic topology on manifolds and differential topology), 58A12. arXiv math.DG, math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The k-th de Rham cohomology group H<sup>k</sup><sub>dR</sub>(M) of a smooth manifold M is the quotient of closed differential k-forms (dω = 0) by exact k-forms (ω = dη).

**Problem.** Integration of differential forms over smooth chains induces a ring isomorphism from de Rham cohomology H<sup>\*</sup><sub>dR</sub>(M) onto real singular cohomology H<sup>\*</sup>(M; ℝ) (de Rham's theorem).

**How the definition helps.** Stokes's theorem makes integration vanish on exact forms and depend only on homology classes, while the Poincaré lemma makes closed forms locally exact so Mayer–Vietoris induction finishes the proof (our own). Smooth calculus thus computes topological invariants directly.

**Wikipedia:** [De Rham cohomology](https://en.wikipedia.org/wiki/De_Rham_cohomology). It says: “On any smooth manifold, every exact form is closed, but the converse may fail to hold. Roughly speaking, this failure is related to the possible existence of "holes" in the manifold, and the de Rham cohomology groups comprise a set of topological invariants of smooth manifolds that precisely quantify this relationship.”

**Sources:**

- R. Bott and L. W. Tu, Differential Forms in Algebraic Topology (1982)

### Partitions of unity glue local smooth data into global objects

**Remember:** Locally finite nonnegative smooth functions summing to 1 patch local metrics, forms, and integrals globally.

*True by definition.* Rank \#748. MSC 57R12 (Smooth approximations in differential topology), 57R10, 26B15. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A smooth partition of unity subordinate to an open cover {U\_α} of a manifold M is a locally finite family of smooth functions ρ\_α : M → \[0, 1\] with supp(ρ\_α) ⊂ U\_α and ∑\_α ρ\_α(x) = 1 everywhere.

**Problem.** Every smooth manifold admits a Riemannian metric, and local smooth sections of any convex geometric structure glue to a global smooth section.

**How the definition helps.** Pull back the Euclidean inner product on each chart U\_α and form the weighted sum ∑\_α ρ\_α g\_α (our own). Local finiteness makes the sum smooth, and positivity with sum 1 preserves positive-definiteness everywhere (our own). The real work moves to proving paracompactness and bump-function existence.

**Wikipedia:** [Partition of unity](https://en.wikipedia.org/wiki/Partition_of_unity). It says: “Partitions of unity are useful because they often allow one to extend local constructions to the whole space.”

**Sources:**

- John M. Lee, Introduction to Smooth Manifolds (2013)

### Regular values make smooth level sets embedded submanifolds

**Remember:** A regular value has surjective derivative at every preimage, ruling out crossings so fibers are smooth slices.

*Rules out counterexamples.* Rank \#914. MSC 57R35 (Differentiable mappings in differential topology), 58A05, 58C25. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A target point of a smooth map is a regular value if the derivative is onto the target tangent space at every preimage.

**Problem.** For a smooth map between manifolds without boundary, each nonempty fiber over a regular value is an embedded submanifold, locally a coordinate slice. Its dimension equals the source dimension minus the target dimension.

**How the definition helps.** Near each preimage of a regular value, the inverse function theorem supplies coordinates in which the map is a coordinate projection (our own). A fiber of a coordinate projection is a coordinate slice whose dimension is the source dimension minus the target dimension. Without regularity, the zero fiber of (x, y) ↦ xy is two crossing axes (our own).

**nLab:** [regular value](https://ncatlab.org/nlab/show/regular+value). It says: “at a regular value q ∈ Y is a smooth manifold of X.”

**Paper or page:** [Diffgeo: Manifolds](https://venhance.github.io/napkin/Napkin.pdf). It says: “Then M is a manifold of dimension n−m.”

**Sources:**

- [Victor Guillemin and Alan Pollack, Differential Topology](https://web.math.ucsb.edu/~bigelow/books/guillemin_pollack.pdf)

### Signed regular preimages make Brouwer degree a homotopy invariant

**Remember:** Summing ±1 signs over a regular value's preimages defines degree, proving Brouwer's fixed-point theorem in lines.

*True by definition.* Rank \#1101. MSC 57R19 (Algebraic topology on manifolds and differential topology), 55M25, 58C30. arXiv math.GT, math.AT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a smooth map f : M → N between compact oriented manifolds of equal dimension, the Brouwer degree deg(f) is the sum of ±1 signs of det(df<sub>x</sub>) over all preimages x ∈ f⁻¹(y) of any regular value y ∈ N.

**Problem.** The Brouwer degree is independent of the regular value and invariant under smooth homotopy; it vanishes if f extends over a compact manifold bounding M, yielding the Brouwer fixed-point theorem.

**How the definition helps.** By Sard's theorem and the classification of 1-manifolds, a homotopy's regular preimage is a cobordism whose boundary points pair with opposite signs, keeping the signed count constant (our own). Thus the identity on Sⁿ⁻¹ has degree 1 and cannot extend over Bⁿ, proving no retraction Bⁿ → Sⁿ⁻¹ exists (our own).

**Wikipedia:** [Degree of a continuous mapping](https://en.wikipedia.org/wiki/Degree_of_a_continuous_mapping). It says: “The degree of a map between general manifolds was first defined by Brouwer, who showed that the degree is homotopy invariant and used it to prove the Brouwer fixed point theorem.”

**Sources:**

- John W. Milnor, Topology from the Differentiable Viewpoint (1965)

### Transversality gives smooth intersections the expected codimension

**Remember:** Requiring tangent spaces to span the ambient space at intersections makes the overlap a clean submanifold.

*Rules out counterexamples.* Rank \#1116. MSC 57R35 (Differentiable mappings in differential topology), 57R40, 57N75. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Two embedded submanifolds meet transversely if, at every common point, their tangent spaces together span the ambient tangent space.

**Problem.** In a smooth manifold without boundary, a nonempty transverse intersection of two embedded submanifolds without boundary is an embedded submanifold. Its codimension is the sum of their codimensions.

**How the definition helps.** Each submanifold is locally the zero set of independent equations, one per codimension, and transversality keeps the combined equations independent (our own). So the regular value theorem gives a submanifold that loses one dimension per equation, and codimensions add (our own). Without transversality, the surfaces z = 0 and z = xy meet in two crossing lines (our own).

**Wikipedia:** [Transversality](https://en.wikipedia.org/wiki/Transversality). It says: “their separate tangent spaces at that point together generate the tangent space of the ambient manifold at that point”

**Sources:**

- [Victor Guillemin and Alan Pollack, Differential Topology](https://web.math.ucsb.edu/~bigelow/books/guillemin_pollack.pdf)

### Involutive tangent distributions integrate into local foliations (Frobenius)

**Remember:** Requiring Lie brackets of sections in a subbundle D ⊂ TM to stay inside D is the exact condition for integral submanifolds.

*True by definition.* Rank \#1515. MSC 57R25 (Vector fields, frame fields in differential topology), 57R30. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Close Under Key Operations.

**Definition.** A smooth k-dimensional distribution D ⊂ TM is involutive if the Lie bracket \[X, Y\] of any two smooth vector fields taking values in D again takes values in D.

**Problem.** A smooth distribution D ⊂ TM is completely integrable—meaning every point lies in a coordinate chart whose coordinate slices are integral submanifolds tangent to D—if and only if D is involutive (Frobenius's theorem).

**How the definition helps.** Involutivity lets one project D onto local coordinate vector fields whose brackets vanish identically, so their flows commute and sweep out flat coordinate slices (our own). Checking a pointwise algebraic bracket closure replaces solving nonlinear PDE systems.

**Wikipedia:** [Frobenius theorem (differential topology)](https://en.wikipedia.org/wiki/Frobenius_theorem_%28differential_topology%29). It says: “In modern geometric terms, given a family of vector fields, the theorem gives necessary and sufficient integrability conditions for the existence of a foliation by maximal integral manifolds whose tangent bundles are spanned by the given vector fields.”

**Sources:**

- F. W. Warner, Foundations of Differentiable Manifolds and Lie Groups (1983)

### Whitney approximation reduces continuous homotopy classes to smooth maps

**Remember:** Approximating continuous maps by smooth ones inside a tubular neighborhood shows continuous and smooth homotopy agree.

*Makes the theorem clean to state or prove.* Rank \#3517. MSC 57R12 (Smooth approximations in differential topology), 57R35. arXiv math.GT, math.DG. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A smooth approximation of a continuous map f: M → N between smooth manifolds is a smooth map g: M → N uniformly close to f in a metric on N (or in the Whitney C⁰ topology) and homotopic to f.

**Problem.** Every continuous map between smooth manifolds is homotopic to a smooth map, and two smooth maps that are continuously homotopic are smoothly homotopic (Whitney approximation theorem).

**How the definition helps.** Embedding N in ℝ<sup>k</sup> and retracting a tubular neighborhood onto N lets local convolution smooth any continuous map without leaving its homotopy class (our own). The real work lies in proving the existence of a smooth tubular neighborhood retraction and controlling error bounds on noncompact domains.

**Wikipedia:** [Whitney embedding theorem](https://en.wikipedia.org/wiki/Whitney_embedding_theorem). It says: “The weak Whitney embedding theorem states that any continuous function from an n-dimensional manifold to an m-dimensional manifold may be approximated by a smooth embedding provided m &gt; 2n.”

**Sources:**

- J. M. Lee, Introduction to Smooth Manifolds (2013)

### Vacuous regular values let Sard's theorem hold in every dimension

**Remember:** Calling missed target points regular makes regular values dense everywhere, even when source dimension is smaller.

*Makes the theorem clean to state or prove.* Rank \#3549. MSC 57R35 (Differentiable mappings in differential topology), 58K05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A value of a smooth map is regular if the derivative is onto at every preimage. A point that the map misses has no preimages, so it is regular.

**Problem.** Every nonempty open part of the target contains a regular value of a smooth map between manifolds without boundary. If the source has lower dimension than the target, every regular value lies outside the image.

**How the definition helps.** Since missed points count as regular, Sard’s theorem, which says critical values have measure zero, puts regular values in every nonempty open set (our own). If the source has lower dimension, no derivative is onto, so the regular values are exactly the missed points (our own). An image-only definition would give the inclusion of a line into a plane no regular values (our own).

**nLab:** [Sard's theorem](https://ncatlab.org/nlab/show/Sard%27s+theorem). It says: “Then the set of critical values in N is a meager subset (alias first category subset) and a negligible subset (alias measure zero subset) of N.”

**Paper or page:** [Generalizing Andreev's Theorem via circle patterns](https://arxiv.org/abs/2308.14386v2). It says: “has zero measure in N.”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)
- [Arthur Sard, The measure of the critical values of differentiable maps (1942)](https://doi.org/10.1090/S0002-9904-1942-07811-6)

### Smooth collar neighborhoods let manifolds with boundary glue without corners

**Remember:** Embedding ∂M × \[0, 1) smoothly along an inward vector field turns boundary gluing into matching standard coordinates.

*Makes the theorem clean to state or prove.* Rank \#5239. MSC 57R10 (Smoothing in differential topology), 57R40. arXiv math.GT, math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A collar neighborhood of the boundary ∂M of a smooth manifold M is a smooth embedding of ∂M × \[0, 1) onto an open neighborhood of ∂M in M sending (x, 0) to x.

**Problem.** Every smooth manifold with boundary admits a collar neighborhood, so gluing two smooth manifolds along diffeomorphic boundary components produces a well-defined smooth manifold up to diffeomorphism.

**How the definition helps.** Once both sides look like ∂M × \[0, 1) near the seam, gluing simply joins (−1, 0\] and \[0, 1) into (−1, 1) with automatic smooth transitions (our own). The work goes into patching local inward vector fields with a partition of unity and integrating their flow to build the collar.

**Wikipedia:** [Differentiable manifold](https://en.wikipedia.org/wiki/Differentiable_manifold). It says: “In formal terms, a differentiable manifold is a topological manifold with a globally defined differential structure. To induce a global differential structure on the local coordinate systems induced by the homeomorphisms, their compositions on chart intersections in the atlas must be differentiable functions on the corresponding vector space.”

**Sources:**

- M. W. Hirsch, Differential Topology (1976)

### Tubular neighborhoods linearize a submanifold's surroundings

**Remember:** Identifying a neighborhood of S ⊂ M with its normal bundle gives a deformation retraction and linearizes crossings.

*True by definition.* Rank \#6053. MSC 57R40 (Embeddings in differential topology), 57N40. arXiv math.GT, math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** A tubular neighborhood of a smooth submanifold S ⊂ M is a diffeomorphism from the normal bundle N(S) onto an open neighborhood U of S in M that sends the zero section to S.

**Problem.** Every embedded smooth submanifold S ⊂ M has a neighborhood that deformation retracts onto S and looks like its linear normal bundle.

**How the definition helps.** Linear scaling t ↦ t·v in the normal bundle fibers immediately gives a smooth deformation retraction of U onto S (our own). Replacing curved neighborhoods by vector bundles also reduces intersection theory and Thom isomorphism to linear bundle geometry (our own). Existence uses the exponential map of a Riemannian metric.

**Wikipedia:** [Tubular neighborhood](https://en.wikipedia.org/wiki/Tubular_neighborhood). It says: “a tubular neighborhood of a submanifold of a smooth manifold is an open set around it resembling the normal bundle. The tubular neighbourhood deformation retracts onto the submanifold.”

**Sources:**

- Morris W. Hirsch, Differential Topology (1976)

### Slice charts make smooth submanifolds locally flat

**Remember:** An embedded submanifold flattens in ambient charts to a coordinate slice, making smooth restrictions immediate.

*True by definition.* Rank \#6789. MSC 57R40 (Embeddings in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** An embedded submanifold is a subset that, in suitable ambient coordinates near each of its points, becomes a slice where the extra coordinates are zero.

**Problem.** The graph of a smooth map between manifolds without boundary is an embedded submanifold of their product. Projection onto the source gives a smooth bijection with smooth inverse.

**How the definition helps.** In the coordinates (x, y − f(x)), the graph of f is the slice where the second coordinate is zero (our own). This change has smooth inverse (x, y + f(x)), so it is a valid chart (our own). Projection to the source then has smooth inverse x ↦ (x, f(x)) (our own).

**nLab:** [submanifold](https://ncatlab.org/nlab/show/submanifold). It says: “For each point σ ∈ Σ there is a coordinate chart”

**Sources:** none listed.

### The flow Lie bracket immediately detects commuting flows

**Remember:** Defining \[X, Y\] as the initial rate of Y pulled back along X's flow makes \[X, Y\] = 0 mean commuting flows.

*True by definition.* Rank \#6818. MSC 57R25 (Vector fields, frame fields in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Lie bracket \[X, Y\] is the rate of change at time zero of Y pulled back along the flow of X. So \[X, Y\] = 0 says that the flow of X does not change Y at its first instant.

**Problem.** Two smooth vector fields with flows defined for all time have commuting flows exactly when their Lie bracket is zero.

**How the definition helps.** The flow law spreads a zero rate at time zero to all times, so the flow of X preserves Y; the converse reads this backward (our own). A map preserving Y carries flow lines of Y to flow lines of Y, so by uniqueness the flows commute (our own). A standard theorem identifies this rate with the usual commutator of directional derivatives (our own).

**nLab:** [Lie derivative](https://ncatlab.org/nlab/show/Lie+derivative), [Lie bracket of vector fields](https://ncatlab.org/nlab/show/Lie+bracket+of+vector+fields). It says: “Alternatively, we can set \[u,v\] = ℒᵤ v = −ℒᵥ u”

**Sources:** none listed.

### Compact support prevents a smooth flow from escaping in finite time

**Remember:** Vanishing outside a compact set traps trajectories in a bounded region, making the flow exist for all real time.

*Rules out counterexamples.* Rank \#7932. MSC 57R25 (Vector fields, frame fields in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A vector field has compact support if it vanishes outside some compact set. The field is complete if the solution through every point exists for all real times.

**Problem.** Every smooth vector field with compact support on a manifold without boundary is complete.

**How the definition helps.** Every flow line stays in one compact set, because points outside the support are fixed and uniqueness keeps other flow lines from reaching them (our own). A solution that stays in a compact set extends past any finite time (our own). Without compact support, x′ = x² from 1 has solution 1 ÷ (1 − t), which blows up at time one (our own).

**Wikipedia:** [Vector field](https://en.wikipedia.org/wiki/Vector_field). It says: “In particular, compactly supported vector fields on a manifold are complete.”

**Sources:** none listed.

### Vanishing first derivative makes the Hessian intrinsic at critical points

**Remember:** At a critical point df = 0 kills the second-derivative chain-rule term, making the Hessian coordinate-independent.

*Rules out counterexamples.* Rank \#9852. MSC 57R70 (Critical points and critical submanifolds in differential topology), 58A05. arXiv math.DG. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A critical point of a smooth real function is a point where its first derivative vanishes. The Hessian of the function in given coordinates is the matrix of its second partial derivatives.

**Problem.** At a critical point, the Hessian matrices in different coordinates represent the same symmetric bilinear form on tangent vectors. They have the same counts of positive and negative eigenvalues.

**How the definition helps.** Under a change of coordinates with Jacobian J, the Hessian becomes JᵀHJ plus a term with first derivatives, which vanishes at a critical point (our own). Sylvester’s law of inertia then keeps the counts of positive and negative eigenvalues. Away from critical points this fails: f = x has second derivative 0 in x but 2 in y, where x = y + y².

**nLab:** [Hessian](https://ncatlab.org/nlab/show/Hessian). It says: “descends to the tangent space at x, and is pronounced as the Hessian of φ at the critical point x.”

**Sources:** none listed.

### Quotient normal bundles make nested submanifold sequences exact

**Remember:** Defining the normal bundle of X in Y as TY\|<sub>X</sub> / TX avoids metrics and yields exact sequences by linear algebra.

*True by definition. Confidence: medium.* Rank \#11923. MSC 57R40 (Embeddings in differential topology), 57R22. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The normal bundle of a submanifold X in Y is the quotient of TY restricted to X by TX. At each point, its fibre is the tangent vectors of Y modulo those tangent to X.

**Problem.** For embedded submanifolds X ⊂ Y ⊂ Z, the normal bundle of X in Y injects into the normal bundle of X in Z. The quotient is the normal bundle of Y in Z, restricted to X.

**How the definition helps.** At each point the theorem is the third isomorphism theorem (TZ/TX)/(TY/TX) ≅ TZ/TY for TX ⊂ TY ⊂ TZ. Slice charts show that these maps vary smoothly (our own account). With perpendicular vectors, the bundles depend on a metric and the maps need orthogonal projections.

**nLab:** [normal bundle](https://ncatlab.org/nlab/show/normal+bundle). It says: “The normal bundle is fiberwise the quotient of the fiber of the tangent bundle of Y by the fiber of the tangent bundle of X”

**Sources:** none listed.

### Tangent-map degree makes turning number invariant under regular homotopy

**Remember:** Defining turning number as unit-tangent degree makes invariance through plane immersions immediate by homotopy.

*True by definition.* Rank \#11949. MSC 57R42 (Immersions in differential topology), 55M25, 53A04. arXiv math.GT, math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A smooth immersion γ: S¹ → ℝ² is a closed plane curve with nonzero velocity everywhere. Its turning number is the degree of the unit tangent map γ′/‖γ′‖: S¹ → S¹.

**Problem.** The turning number stays fixed in a deformation through immersed closed plane curves with continuously varying velocities.

**How the definition helps.** The nonzero velocities give a homotopy of unit tangent maps throughout the deformation. Homotopy invariance of degree gives the same turning number at both ends.

**Wikipedia:** [Regular homotopy](https://en.wikipedia.org/wiki/Regular_homotopy). It says: “two immersions are regularly homotopic if and only if they have the same turning number – equivalently, total curvature; equivalently, if and only if their Gauss maps have the same degree/winding number.”

**Sources:** none listed.

### Properly discontinuous actions make free discrete quotients covering spaces

**Remember:** Requiring compact sets to meet only finitely many translates makes free discrete quotients covering maps.

*Rules out counterexamples.* Rank \#1936. MSC 57S30 (Discontinuous groups of transformations), 57M10, 22F05. arXiv math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An action of a discrete group Γ on a locally compact Hausdorff space X is properly discontinuous if for every compact subset K ⊂ X, the set {γ ∈ Γ : γK ∩ K ≠ ∅} is finite.

**Problem.** If a discrete group Γ acts freely and properly discontinuously on a manifold X, then the quotient map X → X/Γ is a regular covering map onto a Hausdorff manifold with deck group Γ.

**How the definition helps.** Finiteness of self-overlapping translates lets one shrink a neighborhood around any point until all its Γ-translates are pairwise disjoint, producing evenly covered neighborhoods automatically (our own). Non-Hausdorff quotients like irrational rotations or line-with-two-origins are cleanly excluded.

**Wikipedia:** [Group action](https://en.wikipedia.org/wiki/Group_action). It says: “In mathematics, an action of a group G on a set S is, loosely speaking, an operation that takes an element of G and an element of S and produces another element of S. For example, the group of Euclidean isometries acts on Euclidean space and also on the figures drawn in it.”

**Sources:**

- A. Hatcher, Algebraic Topology (2002)

### Orbit-stabilizer decompositions turn transitive Lie actions into homogeneous spaces

**Remember:** Sending gG<sub>x</sub> ↦ g·x identifies every transitive Lie group orbit with the coset manifold G/G<sub>x</sub>.

*True by definition.* Rank \#2806. MSC 57S20 (Noncompact Lie groups of transformations), 22F30. arXiv math.DG, math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a smooth action of a Lie group G on M and a point x ∈ M, the orbit G·x is the set of images of x, and the stabilizer G<sub>x</sub> is the closed Lie subgroup of elements fixing x.

**Problem.** For any transitive smooth action of a Lie group G on a manifold M, the orbit map G/G<sub>x</sub> → M is a G-equivariant diffeomorphism.

**How the definition helps.** Quotienting G by the closed subgroup G<sub>x</sub> removes the exact redundancy of elements fixing x, and equivariance forces constant rank so Sard's theorem makes the bijection an equivariant diffeomorphism (our own). Spheres, projective spaces, and Grassmannians all become algebraic coset spaces.

**Wikipedia:** [Group action](https://en.wikipedia.org/wiki/Group_action). It says: “More formally, it is a group homomorphism from G to the automorphism group of S (the set of all bijections on S along with group operation being function composition).”

**Sources:**

- J. M. Lee, Introduction to Smooth Manifolds (2013)

### The compact-open topology turns Homeo(X) into a topological group on manifolds

**Remember:** Subbasic sets sending compact sets into open sets make composition and inversion continuous on manifold homeomorphism groups.

*Makes the theorem clean to state or prove.* Rank \#7966. MSC 57S05 (Topological properties of groups of homeomorphisms or diffeomorphisms), 54C35. arXiv math.GN, math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The compact-open topology on the space C(X, Y) of continuous maps is generated by subbasic open sets M(K, U) = {f : f(K) ⊂ U} for compact K ⊂ X and open U ⊂ Y.

**Problem.** If X is locally compact, Hausdorff, and locally connected (in particular, any topological manifold), then Homeo(X) with the compact-open topology is a topological group (Arens's theorem).

**How the definition helps.** Local compactness makes the evaluation map continuous so composition is continuous, while local connectedness keeps compact components controlled enough to make inversion continuous too (our own). Transformation groups thus carry a canonical topology for studying isotopies and homotopy type.

**Wikipedia:** [Compact-open topology](https://en.wikipedia.org/wiki/Compact-open_topology). It says: “In mathematics, the compact-open topology is a topology defined on the set of continuous maps between two topological spaces. That is to say, a sequence of functions converges in the compact-open topology precisely when it converges uniformly on every compact subset of the domain.”

**Sources:**

- R. Arens, Topologies for homeomorphism groups, Amer. J. Math. (1946)

### Two compatible H-space products force commutativity via Eckmann–Hilton

**Remember:** Two unital operations where one distributes over the other automatically coincide and commute, making π<sub>n</sub> (n ≥ 2) abelian.

*True by definition.* Rank \#2467. MSC 57T25 (Homology and cohomology of H-spaces), 55Q05. arXiv math.AT, math.CT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Two unital binary operations ∗ and ∘ on a set (or homotopy category) satisfy the interchange law if (a ∗ b) ∘ (c ∗ d) = (a ∘ c) ∗ (b ∘ d) for all elements.

**Problem.** Whenever two unital operations satisfy the interchange law, they coincide and define a commutative associative monoid, immediately proving that π<sub>n</sub>(X) (n ≥ 2) and π₁(G) of any H-space are abelian (Eckmann–Hilton argument).

**How the definition helps.** Inserting the shared unit e into the interchange law gives a ∗ b = (a ∘ e) ∗ (e ∘ b) = a ∘ b and then a ∗ b = (e ∘ a) ∗ (b ∘ e) = b ∘ a in two lines of pure algebra (our own). Double loop spaces Ω²X thus become homotopy-commutative automatically.

**Wikipedia:** [Eckmann–Hilton argument](https://en.wikipedia.org/wiki/Eckmann%E2%80%93Hilton_argument). It says: “In mathematics, the Eckmann–Hilton argument (or Eckmann–Hilton principle or Eckmann–Hilton theorem) is an argument about two unital magma structures on a set where one is a homomorphism for the other. Given this, the structures are the same, and the resulting magma is a commutative monoid.”

**Sources:**

- B. Eckmann and P. J. Hilton, Group-like structures in general categories I, Math. Ann. (1962)

### Configuration manifolds turn mechanical linkage motion into paths on smooth spaces

**Remember:** Encoding linkage constraints as a smooth submanifold turns robot motion planning into path topology.

*Makes the theorem clean to state or prove.* Rank \#5271. MSC 57Z20 (Relations of manifolds and cell complexes with engineering), 70B15. arXiv cs.RO, math.GT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The configuration space of a mechanical linkage or robot is the set of all generalized coordinate tuples satisfying its geometric joint and collision constraints, typically forming a smooth manifold (or algebraic variety).

**Problem.** Every compact real algebraic set—and hence every closed smooth manifold up to diffeomorphism—is realized as a connected component of the configuration space of a planar mechanical linkage (Kempe–Kapovich–Millson universality theorem).

**How the definition helps.** Replacing moving bars in 3D space by a single point moving on the configuration manifold converts global reachability and obstacle avoidance into connectivity and homotopy classes of paths (our own). Even singular locking positions appear cleanly as non-regular points of the constraint map.

**Wikipedia:** [Configuration space (physics)](https://en.wikipedia.org/wiki/Configuration_space_%28physics%29). It says: “It is often the case that these parameters satisfy mathematical constraints, such that the set of actual configurations of the system is a manifold in the space of generalized coordinates. This manifold is called the configuration manifold of the system.”

**Sources:**

- M. Kapovich and J. J. Millson, Universality theorems for configuration spaces of planar linkages, Topology (2002)

### Non-isotopy to mirror images defines topological chirality of molecular graphs

**Remember:** Defining molecular chirality by failure of ambient isotopy to mirror images proves Möbius ladders chiral without centers.

*True by definition.* Rank \#11181. MSC 57Z15 (Relations of manifolds and cell complexes with chemistry), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A spatial molecular graph embedded in ℝ³ is topologically chiral if it cannot be deformed by an orientation-preserving ambient isotopy of ℝ³ onto its mirror image, regardless of flexible bond rotations.

**Problem.** Even molecules with zero asymmetric carbon stereocenters—such as the synthetic molecular Möbius ladder with three or more rungs—are provably topologically chiral (Simon's theorem).

**How the definition helps.** Replacing rigid Euclidean congruence by ambient isotopy accounts for conformational flexibility in chemistry, letting knot and link invariants of cycles inside the molecular graph prove permanent chirality (our own). Chemical stereoisomerism gains a rigorous topological foundation.

**Wikipedia:** [Chirality (chemistry)](https://en.wikipedia.org/wiki/Chirality_%28chemistry%29). It says: “In chemistry, a molecule or ion is called chiral if it cannot be superposed on its mirror image by any combination of rotations, translations, and some conformational changes. A chiral molecule or ion exists in two stereoisomers that are mirror images of each other, called enantiomers.”

**Sources:**

- E. Flapan, When Topology Meets Chemistry (2000)

### Mechanically interlocked catenane rings form topological bonds without covalent links

**Remember:** Modeling interlocked macrocycles as nontrivial links explains permanent mechanical bonding with zero covalent cross-links.

*True by definition.* Rank \#11586. MSC 57Z15 (Relations of manifolds and cell complexes with chemistry), 57K10. arXiv math.GT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A catenane is a supramolecular architecture of two or more cyclic polymers embedded in ℝ³ as a nontrivial topological link, so the component rings cannot be separated without breaking a covalent bond.

**Problem.** The nonzero linking number (or higher link invariant for Borromean rings) guarantees chemical inseparability of the macrocycles while allowing free internal rotation and translation along each ring.

**How the definition helps.** Identifying chemical inseparability with topological non-splittability of a link turns a physical mechanical bond into a discrete isotopy invariant computable from planar projections (our own). Higher links like Whitehead and Borromean rings inspire new synthetic chemical architectures.

**Wikipedia:** [Catenane](https://en.wikipedia.org/wiki/Catenane). It says: “In macromolecular chemistry, a catenane (from Latin catena 'chain') is a mechanically interlocked molecular architecture consisting of two or more interlocked macrocycles, i.e. a molecule containing two or more intertwined rings. The interlocked rings cannot be separated without breaking the covalent bonds of the macrocycles.”

**Sources:**

- J.-P. Sauvage and C. Dietrich-Buchecker, Molecular Catenanes, Rotaxanes and Knots (1999)

### Topological 4-manifolds realize every unimodular intersection form

**Remember:** Relaxing smoothness lets Freedman classify simply connected topological 4-manifolds by unimodular cup forms.

*Makes the theorem clean to state or prove.* Rank \#1667. MSC 57K40 (General topology of 4-manifolds), 57K41. arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The intersection form of a closed oriented topological 4-manifold M pairs two integral degree-two classes, modulo torsion, by evaluating their cup product on \[M\]. Here M need only be a topological manifold, not a smooth one. A symmetric integer form is unimodular if its matrix has determinant ±1.

**Problem.** Every symmetric unimodular form on a finite-rank free abelian group occurs as the intersection form of a closed simply connected oriented topological 4-manifold. The form and the Kirby–Siebenmann invariant, an element of ℤ/2, classify these manifolds up to orientation-preserving homeomorphism.

**How the definition helps.** Allowing topological manifolds lets Freedman use pieces that are only topologically standard, such as Casson handles, and his disc embedding theorem does the hard work (our own remark). The smooth version fails: by Donaldson’s theorem, no smooth closed simply connected 4-manifold has the E8 form (our own remark). For even forms, the Kirby–Siebenmann invariant must equal one eighth of the signature mod 2.

**Paper or page:** [Algorithms in 4-manifold topology](https://arxiv.org/abs/2411.08775). It says: “There exists a closed, oriented, simply connected, topological 4-manifold X whose intersection form is isometric to λ and with Kirby–Siebenmann invariant ks(X)=k ∈ ℤ/2.”

**Sources:**

- [S. Bastl, R. Burke, R. Chatterjee et al., Algorithms in 4-manifold topology, arXiv:2411.08775 (2024)](https://arxiv.org/abs/2411.08775)
- [M. H. Freedman, The topology of four-dimensional manifolds, J. Differential Geom. 17 (1982) 357-453](https://doi.org/10.4310/jdg/1214437136)

### Surface homeomorphisms modulo isotopy act symplectically on H₁

**Remember:** Mod(S) quotients orientation-preserving surface homeomorphisms by isotopy, giving a symplectic map to Sp<sub>2g</sub>(ℤ).

*True by definition.* Rank \#3740. MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)). arXiv math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The mapping class group of a closed connected oriented surface S is the group of orientation-preserving homeomorphisms of S up to isotopy. An isotopy is a continuous deformation through homeomorphisms.

**Problem.** The mapping class group of a closed genus g surface S acts on H₁(S; ℤ) by matrices in Sp(2g, ℤ). These are the integer matrices that preserve the signed intersection pairing of curves.

**How the definition helps.** Isotopic maps are homotopic, so each mapping class acts on H₁(S; ℤ) by a well-defined map, and no relations among Dehn twists need checking (our own). An orientation-preserving homeomorphism keeps signed intersection numbers, so its matrix preserves the pairing. Surjectivity onto Sp(2g, ℤ) is a separate result.

**Wikipedia:** [Mapping class group of a surface](https://en.wikipedia.org/wiki/Mapping_class_group_of_a_surface). It says: “As singular homology is functorial, the mapping class group Mod(S) acts by automorphisms on the first homology group H₁(S).”

**Sources:** none listed.

### Heegaard splittings represent every closed 3-manifold by two handlebodies

**Remember:** Gluing two genus-g handlebodies along their boundary builds every closed 3-manifold, uniquely up to stabilization.

*Makes the theorem clean to state or prove.* Rank \#3765. MSC 57K30 (General topology of 3-manifolds), 57K20. arXiv math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A genus-g Heegaard splitting decomposes a closed orientable 3-manifold M into two genus-g handlebodies V and W glued along their common boundary surface Σ<sub>g</sub> by a homeomorphism φ ∈ Mod(Σ<sub>g</sub>).

**Problem.** Every closed orientable 3-manifold admits a Heegaard splitting, and any two splittings of M become isotopic after finitely many stabilizations (Reidemeister–Singer theorem).

**How the definition helps.** Thickening the 1-skeleton of any triangulation (or taking a self-indexing Morse function's sublevel sets) immediately splits M into two handlebodies (our own). This translates 3-manifold topology directly into words in the mapping class group Mod(Σ<sub>g</sub>) and curve diagrams on Σ<sub>g</sub> (our own).

**Wikipedia:** [Heegaard splitting](https://en.wikipedia.org/wiki/Heegaard_splitting). It says: “a Heegaard splitting is a decomposition of a compact oriented 3-manifold that results from dividing it into two handlebodies.”

**Sources:**

- Kurt Reidemeister, Zur dreidimensionalen Topologie, Abh. Math. Sem. Univ. Hamburg 9 (1933), 189–194

### The infinite cyclic cover makes the Alexander polynomial a knot invariant

**Remember:** Presenting H₁ of the knot complement's infinite cyclic cover over ℤ\[t, t⁻¹\] makes Δ<sub>K</sub>(t) an automatic invariant.

*True by definition.* Rank \#4598. MSC 57K14 (Knot polynomials), 57M10. arXiv math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let X be the infinite cyclic cover of an oriented knot’s complement, and let t be the deck translation given by a positive meridian. The Alexander module is H₁(X; ℤ), viewed as a module over ℤ\[t, t⁻¹\]. The Alexander polynomial is the determinant of a square matrix over ℤ\[t, t⁻¹\] that presents this module.

**Problem.** Equivalent oriented knots have the same Alexander polynomial up to a factor ±tⁿ.

**How the definition helps.** An equivalence of oriented knots carries complement to complement and positive meridian to positive meridian, so it lifts to X and commutes with t. The Alexander modules are then isomorphic, so the determinants of their square presentation matrices generate the same ideal, the zeroth Fitting ideal (our own deduction). A Seifert matrix gives a square presentation, and two generators of one principal ideal differ by a unit ±tⁿ.

**Wikipedia:** [Alexander polynomial](https://en.wikipedia.org/wiki/Alexander_polynomial). It says: “The transformation t acts on the homology and so we can consider H₁(X) a module over the ring of Laurent polynomials ℤ\[t, t⁻¹\]. This is called the Alexander invariant or Alexander module.”

**Sources:**

- [J. W. Alexander, Topological invariants of knots and links, Transactions of the AMS (1928)](https://doi.org/10.1090/S0002-9947-1928-1501429-1)

### Dehn twists turn handlebody gluings into ±1 surgery on a link

**Remember:** Dehn twists generate Mod(Σ) on thin bands, turning every closed orientable 3-manifold into ±1 link surgery.

*True by definition.* Rank \#4630. MSC 57K30 (General topology of 3-manifolds), 57K20, 57R65. arXiv math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Dehn twist about a simple closed curve c on a surface is the homeomorphism that cuts the surface along c, turns one side by a full rotation and glues it back. It is the identity outside a thin band around c.

**Problem.** Every closed, orientable, connected 3-manifold comes from the 3-sphere by Dehn surgery on a link, with surgery coefficients ±1 (Lickorish, Wallace). Dehn surgery removes a solid torus around each component of the link and glues it back in a different way, which the coefficient records.

**How the definition helps.** Each such manifold is two handlebodies, balls with solid handles attached, glued along their boundary surface (a Heegaard splitting), and the 3-sphere has such a splitting of every genus; the two gluing maps differ by an orientation-preserving homeomorphism of the surface. By the Lickorish twist theorem this homeomorphism is a product of Dehn twists, up to isotopy. A twist is the identity outside a band, so one more twist in the gluing changes the manifold only near one curve, and the change is a ±1 surgery on that curve pushed into a handlebody (our own summary of Lickorish's argument). The work went into the twist theorem and into the existence of Heegaard splittings.

**Wikipedia:** [Lickorish–Wallace theorem](https://en.wikipedia.org/wiki/Lickorish%E2%80%93Wallace_theorem), [Dehn twist](https://en.wikipedia.org/wiki/Dehn_twist). It says: “Lickorish's proof rested on the Lickorish twist theorem, which states that any orientable automorphism of a closed orientable surface is generated by Dehn twists along 3g − 1 specific simple closed curves in the surface, where g denotes the genus of the surface.”

**Sources:**

- [W. B. R. Lickorish, A representation of orientable combinatorial 3-manifolds, Annals of Mathematics 76 (1962), 531–540](https://doi.org/10.2307/1970373)

### Excluding S³ makes 3-manifold prime decomposition unique

**Remember:** Excluding S³ from prime summands makes every closed oriented 3-manifold factor uniquely into prime pieces.

*Rules out counterexamples. Confidence: medium.* Rank \#7032. MSC 57K30 (General topology of 3-manifolds). arXiv math.GT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A closed connected oriented 3-manifold is prime if it is not S³ and each connected sum that equals it has S³ as a summand. S³ is the unit for connected sum, as 1 is for multiplying whole numbers.

**Problem.** Every closed connected oriented smooth 3-manifold other than S³ splits uniquely up to order and oriented homeomorphism into prime summands. Each summand is either S² × S¹ or irreducible and not S³, where irreducible means every embedded 2-sphere bounds a ball.

**How the definition helps.** If S³ counted as prime, one could add any number of S³ summands, so excluding it is what makes uniqueness possible (our own observation). The Kneser–Milnor theorem then gives existence and uniqueness. Among prime manifolds, only S² × S¹ is reducible.

**Wikipedia:** [Prime decomposition of 3-manifolds](https://en.wikipedia.org/wiki/Prime_decomposition_of_3-manifolds). It says: “This sum is unique as long as we specify that each summand is either irreducible or a non-orientable S² bundle over S¹.”

**Paper or page:** [Profinite almost rigidity in 3-manifolds](https://arxiv.org/abs/2410.16002). It says: “with prime decomposition M ≅ M₁ \# ⋯ \# Mₘ \# (S² × S¹)\#ʳ and N ≅ N₁ \# ⋯ \# Nₙ \# (S² × S¹)\#ˢ, where Mᵢ and Nⱼ are irreducible.”

**Sources:**

- [X. Xu, Profinite almost rigidity in 3-manifolds, Adv. Math. 480 (2025) 110505, arXiv:2410.16002](https://arxiv.org/abs/2410.16002)
- [John Milnor, A unique decomposition theorem for 3-manifolds, Amer. J. Math. 84 (1962)](https://doi.org/10.2307/2372800)

### Normalizing f/\|f\| fibers isolated complex singularity links over S¹

**Remember:** Normalizing a singular polynomial f/\|f\| on a small sphere fibers the complement of its higher-dimensional link over S¹.

*True by definition.* Rank \#7069. MSC 57K45 (Higher-dimensional knots and links), 32S55. arXiv math.GT, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a non-constant complex polynomial f(z<sub>0</sub>, …, z<sub>n</sub>) with an isolated singularity at the origin and link K = V(f) ∩ S\_ε<sup>2n+1</sup>, the Milnor map sends x ∈ S\_ε<sup>2n+1</sup> \\ K to f(x)/\|f(x)\| ∈ S¹.

**Problem.** For sufficiently small ε &gt; 0, the Milnor map is a locally trivial smooth fiber bundle over S¹, turning the topology of isolated hypersurface singularities and algebraic high-dimensional links into monodromy of a single fiber.

**How the definition helps.** Dividing f by its modulus projects the link complement directly onto the unit circle by phase, so the level sets form the smooth fibers once ε is small enough; proving local triviality uses Morse theory and curve selection (our own).

**Wikipedia:** [Milnor map](https://en.wikipedia.org/wiki/Milnor_map). It says: “Then, for K = X ∩ S\_ε<sup>2n+1</sup> (a sphere inside ℂ<sup>n+1</sup> of radius ε &gt; 0) the Milnor fibration associated to f is defined as the map φ : (S\_ε<sup>2n+1</sup> \\ K) → S¹ sending x ↦ f(x)/\|f(x)\|, which is a locally trivial smooth fibration for sufficiently small ε.”

**Sources:**

- Milnor, Singular Points of Complex Hypersurfaces (1968)

### Two-sided incompressible surfaces inject π₁ into a 3-manifold

**Remember:** Forbidding compressing disks makes two-sided surfaces π₁-injective and lets Haken 3-manifolds cut down to balls.

*Rules out counterexamples.* Rank \#9178. MSC 57K30 (General topology of 3-manifolds). arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A compressing disk for a surface S is an embedded disk that meets S only in its boundary, which bounds no disk in S. A closed connected locally flat surface S other than a sphere, in the interior of a 3-manifold, is incompressible if it has no compressing disk. It is two-sided if a neighborhood of S is S × (−1,1) with S as the middle slice.

**Problem.** For a two-sided incompressible surface, inclusion induces an injection of fundamental groups: a loop on the surface that contracts in the manifold already contracts on the surface.

**How the definition helps.** The loop theorem turns a loop on S that contracts in the manifold into a compressing disk, and it needs S to be two-sided (our own explanation). So without compressing disks, no such loop exists. The one-sided Klein bottle in the lens space L(4,1) has no compressing disk but infinite fundamental group, while L(4,1) has fundamental group of order four.

**Wikipedia:** [Incompressible surface](https://en.wikipedia.org/wiki/Incompressible_surface). It says: “However, if S is two-sided, the loop theorem implies Kneser's lemma, that if S is incompressible, then it is π₁-injective.”

**Sources:** none listed.

### Hyperbolic 3-space quotients make complete hyperbolic 3-manifolds aspherical

**Remember:** Completeness with curvature −1 makes ℍ³ the universal cover, so every hyperbolic 3-manifold is aspherical.

*True by definition.* Rank \#9213. MSC 57K32 (Hyperbolic 3-manifolds), 57M50. arXiv math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complete hyperbolic 3-manifold is hyperbolic 3-space ℍ³ modulo a discrete group of isometries that acts freely. Freely means that no element other than the identity fixes a point. Equivalently, it is a complete Riemannian 3-manifold of constant curvature −1.

**Problem.** A connected complete hyperbolic 3-manifold is aspherical, meaning its homotopy groups above degree one vanish. Its fundamental group has no nonidentity element of finite order.

**How the definition helps.** The quotient map from ℍ³ is the universal cover, and ℍ³ is contractible, so all homotopy groups above degree one vanish (our own). A finite-order isometry of ℍ³ fixes a point, so a free action has no nontrivial element of finite order (our own). Starting from the curvature definition, one first needs the space form theorem to identify the universal cover with ℍ³ (our own).

**Wikipedia:** [Hyperbolic 3-manifold](https://en.wikipedia.org/wiki/Hyperbolic_3-manifold). It says: “It is generally required that this metric be also complete: in this case the manifold can be realised as a quotient of the 3-dimensional hyperbolic space by a discrete group of isometries (a Kleinian group).”

**Sources:** none listed.

### Excluding overtwisted disks makes the Bennequin inequality hold

**Remember:** Forbidding overtwisted disks separates Bennequin-obeying tight contact structures from homotopic overtwisted ones.

*Rules out counterexamples.* Rank \#9246. MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A contact structure on a 3-manifold is tight when it contains no overtwisted disk. An overtwisted disk is an embedded disk whose boundary is tangent to the contact planes. Along that boundary the planes do not twist relative to the disk.

**Problem.** Let L be a Legendrian knot, one tangent to the planes, with Seifert surface Σ in a tight contact 3-manifold. Then tb(L) + \|rot(L)\| ≤ −χ(Σ), where tb counts turns of the planes along L and rot counts turns of L's tangent in the planes.

**How the definition helps.** Tightness excludes the overtwisted disk, whose boundary is the basic knot that breaks the bound (our own). That boundary is a Legendrian unknot with tb = 0, while the bound for a disk gives tb ≤ −1 (our own). The quote gives Bennequin's case of standard ℝ³, and Eliashberg's proof for all tight structures carries the real work (our own).

**Wikipedia:** [Thurston–Bennequin number](https://en.wikipedia.org/wiki/Thurston%E2%80%93Bennequin_number). It says: “He proved that for all Legendrian knot K in the standard contact ℝ³ the following inequality is true: tb(K)+\|rot(K)\| ≤ −χ(Σ), where χ(Σ) denotes the Euler characteristic of a Seifert surface Σ of K”

**Sources:**

- [Y. Eliashberg, Contact 3-manifolds twenty years since J. Martinet's work, Ann. Inst. Fourier 42 (1992) 165–192](https://doi.org/10.5802/aif.1288)

### Seifert fibered spaces unify six of Thurston's eight 3-manifold geometries

**Remember:** Foliating a 3-manifold into circles modeled on fibered solid tori views it as an S¹-bundle over a 2-orbifold.

*True by definition.* Rank \#10024. MSC 57K35 (Other geometric structures on 3-manifolds), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Seifert fibered space is a 3-manifold partitioned into disjoint circles such that every circle has a fibered solid-torus neighborhood formed by rotating a disk by 2πq/p before gluing its ends.

**Problem.** Seifert fibered spaces are classified by their base 2-orbifold, Euler number, and singular fiber invariants, and comprise all compact orientable manifolds in six of Thurston's eight 3-dimensional geometries.

**How the definition helps.** Collapsing each circle fiber to a point maps the 3-manifold onto a 2-orbifold whose cone points record the exceptional (p, q)-fibers (our own). The sign of the base orbifold's Euler characteristic and the bundle's rational Euler number then directly determine the geometry (our own).

**Wikipedia:** [Seifert fiber space](https://en.wikipedia.org/wiki/Seifert_fiber_space). It says: “A Seifert fiber space is a 3-manifold together with a decomposition as a disjoint union of circles. In other words, it is a S1-bundle (circle bundle) over a 2-dimensional orbifold.”

**Sources:**

- Peter Scott, The geometries of 3-manifolds, Bull. London Math. Soc. 15 (1983), 401–487

### Ignoring spheres makes minimal surface complexity Thurston's seminorm

**Remember:** Minimizing ∑ max(0, −χ(C)) over components representing a class in H₂(M) gives a seminorm governing fibrations.

*Rules out counterexamples.* Rank \#10723. MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let M be a compact oriented 3-manifold. The complexity of a closed embedded oriented surface is the sum of max(0, −χ(C)) over its components C, so spheres count zero. The Thurston norm of a class in H₂(M; ℤ) is the least complexity of a surface that represents it.

**Problem.** The Thurston norm extends to a seminorm x on H₂(M; ℝ). It satisfies the triangle inequality and x(ra) = \|r\|x(a) for every real r and class a.

**How the definition helps.** Without the maximum, each added disjoint null-homologous sphere would lower −χ by 2 without changing the class, so no minimum would exist (our own example). Counting spheres as zero removes this. Thurston’s seminorm theorem then gives the triangle inequality, absolute homogeneity and extension to real classes.

**Wikipedia:** [Thurston norm](https://en.wikipedia.org/wiki/Thurston_norm). It says: “χ₋(F) = max(0, −χ(F)) is the absolute value of the Euler characteristic for surfaces which are not spheres (and 0 for spheres).”

**Paper or page:** [The Thurston norm of graph manifolds](https://arxiv.org/abs/2412.03437). It says: “The null-space of the Thurston norm on H₂(M;ℝ) has dimension \|Γ\|−χ(Γ)+2∑ᵢ₌₁ⁿ gᵢ, where \|Γ\| is the number of connected components of Γ and χ(Γ) is its Euler characteristic.”

**Sources:**

- [A. V. Cigna, The Thurston norm of graph manifolds, arXiv:2412.03437 (2024)](https://arxiv.org/abs/2412.03437)

### Seifert matrices turn spanning surfaces into Alexander and signature formulas

**Remember:** Linking H₁(F) basis loops with positive push-offs computes Δ<sub>K</sub>(t) = det(V − tVᵀ) and knot signature directly.

*Makes the theorem clean to state or prove.* Rank \#11315. MSC 57K10 (Knot theory), 57K14. arXiv math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Seifert surface for a tame oriented link in S³ is a compact connected oriented surface embedded in S³ whose oriented boundary is the link. Being oriented, it has a positive side, so each loop on it can be pushed off to that side. For basis loops of its first homology, the Seifert matrix entry Vᵢⱼ is the linking number of loop i with the pushed-off loop j.

**Problem.** Every tame oriented link has a Seifert surface, and its Seifert matrix V has integer entries. Up to a unit, det(V − tVᵀ) is the Alexander polynomial of the link.

**How the definition helps.** Because the surface has a positive side, each push-off is well defined, so each linking number Vᵢⱼ is a well-defined integer (our own explanation). The positive push-off minus the negative push-off counts intersections, so V − Vᵀ is the intersection matrix of the basis loops, up to sign convention. Seifert’s algorithm, joining separate pieces by tubes, gives existence, and the Seifert matrix formula gives the Alexander polynomial.

**Wikipedia:** [Seifert surface](https://en.wikipedia.org/wiki/Seifert_surface). It says: “The standard Möbius strip has the unknot for a boundary but is not a Seifert surface for the unknot because it is not orientable.”

**Sources:**

- [Herbert Seifert, Über das Geschlecht von Knoten, Mathematische Annalen 110 (1935) 571–592](https://doi.org/10.1007/BF01448044)

### Positive stabilization gives Giroux's open-book correspondence

**Remember:** Quotienting open books by positive stabilization puts them in bijection with contact 3-manifolds up to isotopy.

*Makes the theorem clean to state or prove.* Rank \#11334. MSC 57K33 (Contact structures in 3 dimensions), 57K30. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An open book is a link, the binding, whose complement fibers over the circle by surfaces, the pages, bounded by the binding. It supports a contact structure when some contact form for the structure is positive on the binding and has positive differential on each page. A positive stabilization adds a 1-handle to the page and a right-handed Dehn twist to the return map along a curve crossing the handle once.

**Problem.** On a closed oriented 3-manifold, the supporting relation gives a bijection between contact structures up to isotopy and open books up to positive stabilization (Giroux).

**How the definition helps.** Positive stabilization is the move that keeps the supported structure, so the theorem can state a bijection after dividing out by it (our own). The move is a connected sum with the standard 3-sphere, whose open book has an annulus page (our own). The hard part is Giroux's theorem that two open books supporting one structure have a common positive stabilization (our own).

**Wikipedia:** [Open book decomposition](https://en.wikipedia.org/wiki/Open_book_decomposition). It says: “Then there is a bijection between the set of oriented contact structures on M up to isotopy and the set of open book decompositions of M up to positive stabilization.”

**Sources:**

- [E. Giroux, Géométrie de contact: de la dimension trois vers les dimensions supérieures, Proceedings of the ICM, Beijing 2002, Vol. II, 405–414](https://arxiv.org/abs/math/0305129) (link not checked)

### Forbidding interior maxima on 4-ball disks defines ribbon knots

**Remember:** Requiring a 4-ball slice disk to have no interior radial maxima characterizes ribbon knots and immediately makes them slice.

*True by definition.* Rank \#11718. MSC 57K45 (Higher-dimensional knots and links), 57K10. arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A knot in S³ = ∂D⁴ is a ribbon knot if it bounds an immersed disk in S³ with only ribbon (slit) self-intersections, or equivalently a smoothly embedded disk M ⊂ D⁴ on which the radial function r² has no interior local maxima.

**Problem.** Every ribbon knot is smoothly slice in the 4-ball, and the ribbon condition reduces 4-dimensional slice disks to 3-dimensional band attachments; whether every smoothly slice knot is ribbon is Fox's open slice-ribbon conjecture.

**How the definition helps.** Pushing each interior ribbon slit slightly into the interior of D⁴ removes all self-intersections without creating radial maxima, making the implication ribbon ⇒ slice immediate; reversing it requires ruling out 2-handles (our own).

**Wikipedia:** [Ribbon knot](https://en.wikipedia.org/wiki/Ribbon_knot). It says: “One says ∂M ⊂ ∂D⁴ = S³ is a ribbon knot if f\|<sub>M</sub> : M → ℝ has no interior local maxima. Every ribbon knot is known to be a slice knot.”

**Sources:**

- Fox, Some problems in knot theory (1962)

### The binary icosahedral quotient builds a homology sphere with π₁ ≠ 1

**Remember:** Quotienting S³ by the perfect binary icosahedral group kills H₁ while keeping π₁ = 2I, separating homology from S³.

*True by definition.* Rank \#12068. MSC 57K30 (General topology of 3-manifolds), 57M10. arXiv math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** View the 3-sphere as the group of unit quaternions, which maps two-to-one onto the rotations of 3-space. The binary icosahedral group is the set of 120 unit quaternions that map to the 60 rotations of an icosahedron. The Poincaré sphere is the quotient of the 3-sphere by left multiplication by this group.

**Problem.** The Poincaré sphere has fundamental group of order 120 and the same integral homology as the 3-sphere.

**How the definition helps.** The group acts freely on the simply connected 3-sphere, so it is the fundamental group, of order 2 · 60 = 120. The group is perfect, that is, equal to its own commutator subgroup, so its abelianization, the first homology, is zero. The quotient is a closed oriented 3-manifold, so Poincaré duality and universal coefficients give the rest of the homology of S³ (our own argument).

**Wikipedia:** [Homology sphere](https://en.wikipedia.org/wiki/Homology_sphere). It says: “In this case, the Poincaré homology sphere is isomorphic to S³/Ĩ where Ĩ is the binary icosahedral group, the perfect double cover of I embedded in S³.”

**Sources:** none listed.

### Kirby moves on framed links capture 3-manifold surgery equivalence

**Remember:** Blow-ups and handle slides on framed links completely capture when two surgeries give homeomorphic 3-manifolds.

*Makes the theorem clean to state or prove.* Rank \#12264. MSC 57K40 (General topology of 4-manifolds), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A framed link in S³ specifies 2-handle attachments to B⁴ (and Dehn surgery on its boundary S³); Kirby's two moves are blowing up/down an unlinked ±1-framed unknot and sliding one component over another.

**Problem.** Kirby's theorem: two framed links in S³ produce orientation-preservingly homeomorphic 3-manifolds by Dehn surgery if and only if they are related by a finite sequence of Kirby moves.

**How the definition helps.** Viewing a 3-manifold as the boundary of a 4-dimensional 2-handlebody turns 3-manifold equivalence into 4-dimensional handle slides and stabilization by ±ℂP² (our own). Thus any link invariant surviving just two diagrammatic moves immediately yields a 3-manifold invariant (our own).

**Wikipedia:** [Kirby calculus](https://en.wikipedia.org/wiki/Kirby_calculus). It says: “if M and N are 3-manifolds, resulting from Dehn surgery on framed links L and J respectively, then they are homeomorphic if and only if L and J are related by a sequence of Kirby moves.”

**Sources:**

- Robion Kirby, A calculus for framed links in S³, Invent. Math. 45 (1978), 35–56

### Complex quadratic singularities make Lefschetz monodromy positive Dehn twists

**Remember:** Modeling critical points by z₁² + z₂² turns Lefschetz fibrations into positive Dehn-twist factorizations.

*Makes the theorem clean to state or prove.* Rank \#12424. MSC 57K43 (Symplectic structures in 4 dimensions), 14D05, 57K20. arXiv math.GT, math.SG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A Lefschetz fibration maps a 4-manifold onto a surface. Near each critical point it is (z₁, z₂) ↦ z₁² + z₂² in complex charts that preserve orientation. The vanishing cycle is the circle in a nearby fiber that shrinks to the critical point.

**Problem.** Going once around a critical value changes the fiber by a right-handed Dehn twist: cut along the vanishing cycle and reglue after one full turn. So over the disk, the monodromy around the boundary circle is the product of these twists, one for each critical point.

**How the definition helps.** Every critical point has the same complex model, so its monodromy is the Picard–Lefschetz twist, right-handed because the charts preserve orientation (our own). Achiral fibrations also allow orientation-reversing charts, so they also get left-handed twists, and this positivity is lost (our own). For fiber genus at least 2 over the sphere, Kas showed that such words with product 1 determine the fibration (our own).

**Wikipedia:** [Picard–Lefschetz theory](https://en.wikipedia.org/wiki/Picard%E2%80%93Lefschetz_theory). It says: “The Picard–Lefschetz formula describes the monodromy at a critical point.”

**Paper or page:** [Monodromy factorizations of Seifert fibered spaces](https://arxiv.org/abs/2208.13924v1). It says: “Then the corresponding abstract open book (F, φ) has monodromy φ = Tγ₁⋯Tγₙ, where F is the general fiber and each γᵢ is a vanishing cycle in F.”

**Sources:**

- [A. Kas, On the handlebody decomposition associated to a Lefschetz fibration, Pacific Journal of Mathematics 89 (1980) 89–104](https://doi.org/10.2140/pjm.1980.89.89)

### Contact push-offs make Thurston–Bennequin number writhe minus half the cusps

**Remember:** Linking a Legendrian knot with its vertical contact push-off computes tb(K) = w − c/2 straight from its front.

*True by definition. Confidence: medium.* Rank \#12804. MSC 57K33 (Contact structures in 3 dimensions), 57K10. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A Legendrian knot K is tangent to the contact planes everywhere. Its Thurston–Bennequin number tb(K) is its linking number with a copy pushed slightly off those planes. In standard R³ the z direction leaves the contact planes, and pushing along it moves the front, the projection to the (x, z)-plane, straight up.

**Problem.** For a Legendrian knot with a generic front, tb(K) equals the writhe of the front minus half the number of its cusps. The writhe is the sum of the signs of the crossings of the front.

**How the definition helps.** The copy pushed along ∂z is the front moved up a little, so one front picture shows all its crossings with the knot (our own). Each front crossing gives two such crossings with its sign, and each cusp one of sign −1, so halving gives the formula (our own). With the Seifert-surface definition this count needs a surface, and the work moves into showing that the two definitions agree (our own).

**Wikipedia:** [Thurston–Bennequin number](https://en.wikipedia.org/wiki/Thurston%E2%80%93Bennequin_number). It says: “In this case the Thurston-Bennequin number is tb(K) = writhe(Π(K)) − ½(\# number of cusps),”

**Sources:** none listed.

### Canonical sphere-and-torus splits give every 3-manifold eight geometries

**Remember:** Cutting along canonical spheres and incompressible tori splits every closed 3-manifold into pieces with Thurston geometries.

*Makes the theorem clean to state or prove.* Rank \#1248. MSC 57M50 (General geometric structures on low-dimensional manifolds), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Thurston geometric structure on a 3-manifold is a complete locally homogeneous metric modeled on one of eight maximal 3-dimensional geometries (S³, ℝ³, ℍ³, S² × ℝ, ℍ² × ℝ, SL̃(2, ℝ), Nil, Sol).

**Problem.** Thurston's geometrization theorem (proved by Perelman) states that every closed orientable 3-manifold decomposes canonically along spheres and tori into pieces admitting one of these eight geometries, implying the Poincaré conjecture.

**How the definition helps.** Replacing the impossible demand for a single global homogeneous metric with a canonical prime and JSJ decomposition isolates the pieces where constant-curvature or fibered geometry exists; Ricci flow with surgery supplies the hard existence proof (our own).

**Wikipedia:** [Geometrization conjecture](https://en.wikipedia.org/wiki/Geometrization_conjecture). It says: “In three dimensions, it is not always possible to assign a single geometry to a whole topological space. Instead, the geometrization conjecture states that every closed 3-manifold can be decomposed in a canonical way into pieces that each have one of eight types of geometric structure.”

**Sources:**

- Thurston, Three-dimensional manifolds, Kleinian groups and hyperbolic geometry (1982)

### Graphs of groups turn simplicial tree actions into group splittings

**Remember:** Encoding vertex and edge stabilizers in a graph of groups equates acting on a tree with amalgamated products and HNN splits.

*True by definition.* Rank \#3798. MSC 57M07 (Topological methods in group theory), 20E08. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A graph of groups assigns a vertex group to each vertex and an edge group with monomorphisms into its endpoint vertex groups to each edge of a connected graph, defining a topological fundamental group of the graph of groups.

**Problem.** The fundamental theorem of Bass–Serre theory states that a group acts without inversions on a simplicial tree if and only if it is the fundamental group of a graph of groups built from amalgamated free products and HNN extensions.

**How the definition helps.** Viewing the quotient graph together with orbit stabilizers as a topological space of spaces lets covering-space theory recover the universal Bass–Serre tree directly; proving the group acts faithfully on the constructed tree carries the algebraic work (our own).

**Wikipedia:** [Bass–Serre theory](https://en.wikipedia.org/wiki/Bass%E2%80%93Serre_theory). It says: “The theory relates group actions on trees with decomposing groups as iterated applications of the operations of free product with amalgamation and HNN extension, via the notion of the fundamental group of a graph of groups.”

**Sources:**

- Serre, Trees (1980)

### Interior-only singularities upgrade immersed 3-manifold disks to embeddings

**Remember:** Keeping all self-intersections strictly inside a PL disk's interior guarantees an embedded disk with the same boundary.

*Rules out counterexamples.* Rank \#4659. MSC 57M05 (Fundamental group, presentations, free differential calculus), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A piecewise-linear map f : D² → M into a 3-manifold has interior-only singularities if no point of ∂D² shares its image with any other point of D².

**Problem.** By Dehn's lemma (proved by Papakyriakopoulos), any PL disk in a 3-manifold whose singularities stay inside its interior can be replaced by an embedded PL disk sharing the exact same boundary curve.

**How the definition helps.** Excluding singularities from the boundary lets Papakyriakopoulos's tower of double coverings unwind interior double curves step by step until the lifted disk embeds, then cut-and-paste projects it back (our own).

**Wikipedia:** [Dehn's lemma](https://en.wikipedia.org/wiki/Dehn%27s_lemma). It says: “In mathematics, Dehn's lemma asserts that a piecewise-linear map of a disk into a 3-manifold, with the map's singularity set in the disk's interior, implies the existence of another piecewise-linear map of the disk which is an embedding and has the same image of the boundary.”

**Sources:**

- Papakyriakopoulos, On Dehn's Lemma and the Asphericity of Knots (1957)

### A finite-dimensional K(G, 1) forces the group G to be torsion-free

**Remember:** A finite-dimensional K(G, 1) passes to finite-dimensional covers for subgroups, ruling out cyclic torsion.

*True by definition.* Rank \#8163. MSC 57M07 (Topological methods in group theory), 55P20, 20J06. arXiv math.GR, math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The geometric dimension of a group G is the least dimension of a classifying space K(G,1): a connected CW complex with fundamental group G and contractible universal cover. It is infinite if no classifying space of G has finite dimension.

**Problem.** A group of finite geometric dimension is torsion-free. In particular every group of type F, which means a group with a finite classifying space, is torsion-free.

**How the definition helps.** A subgroup inherits a classifying space by passing to a cover: if X is an n-dimensional K(G,1) and C is a finite cyclic subgroup, the covering space of X with fundamental group C is an n-dimensional K(C,1), so H<sup>k</sup>(C; ℤ) = 0 for k &gt; n (our own). But a cyclic group of order m &gt; 1 has H<sup>2k</sup>(C; ℤ) ≅ ℤ/m for every k ≥ 1, so C is trivial (our own). The work goes into computing the cohomology of finite cyclic groups, from their periodic free resolution.

**Wikipedia:** [Finiteness properties of groups](https://en.wikipedia.org/wiki/Finiteness_properties_of_groups), [Cohomological dimension](https://en.wikipedia.org/wiki/Cohomological_dimension). It says: “A non-trivial finite group is never of type F because it has infinite cohomological dimension. This also implies that a group with a non-trivial torsion subgroup is never of type F.”

**Sources:**

- [Kenneth S. Brown, Cohomology of Groups, Graduate Texts in Mathematics 87, Springer, 1982](https://doi.org/10.1007/978-1-4684-9327-6)

### Monodromy classifies n-sheeted coverings by maps π₁ → S<sub>n</sub>

**Remember:** Lifting loops to fiber permutations matches n-sheeted coverings to conjugacy classes of homomorphisms π₁(X) → S<sub>n</sub>.

*True by definition.* Rank \#9276. MSC 57M10 (Covering spaces and low-dimensional topology), 55R15. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A covering map p : E → X is a continuous map such that each point of X has an open neighbourhood whose preimage is a union of disjoint open sets, each mapped homeomorphically onto it. Paths in X lift uniquely from a given starting point. For e over x₀ and a loop f at x₀, let e·\[f\] be the end of the lift of f that starts at e. It depends only on the class \[f\] in the fundamental group π₁(X, x₀) of loops up to deformation. This right action of π₁(X, x₀) on the fibre p⁻¹(x₀) is the monodromy action.

**Problem.** Let X be path-connected, locally path-connected and semi-locally simply connected: each point x has a neighbourhood U in which every loop at x deforms to a constant loop inside X. Then the covering spaces of X with n points in each fibre, up to homeomorphisms that commute with the maps to X, match the homomorphisms from π₁(X, x₀) to the group Sym(n) of permutations of n things, up to conjugation. For the circle, π₁ is ℤ, so a homomorphism is one permutation, and the classes match the partitions of n. A cycle of length k is the component S¹ → S¹, z ↦ zᵏ.

**How the definition helps.** The definition turns a covering into algebra: a set on which π₁(X, x₀) acts. Numbering the fibre makes the action a homomorphism to Sym(n), with permutations composed from left to right. A new numbering conjugates it. A homeomorphism over X commutes with lifting, so it respects the actions. The work is the converse. Every action comes from a covering space, built from a simply connected covering space of X, which the third condition provides. Every bijection of fibres that respects the actions comes from a homeomorphism; this needs the second condition. The circle example is our own. The quote assumes more: a locally simply connected space.

**Wikipedia:** [Covering space](https://en.wikipedia.org/wiki/Covering_space). It says: “Let X be a connected and locally simply connected space, x ∈ X and G = π₁(X,x) be the fundamental group of X. Since G defines, by lifting of paths and evaluating at the endpoint of the lift, a group action on the fiber of a covering, the functor F: Cov(X) ⟶ G-Set: p ↦ p⁻¹(x) is an equivalence of categories.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Dehn area functions equate solvable word problems with recursive bounds

**Remember:** Bounding minimal diagram area by word length makes the word problem solvable iff the Dehn function is recursive.

*Makes the theorem clean to state or prove.* Rank \#9311. MSC 57M07 (Topological methods in group theory), 20F65. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Dehn function of a finite group presentation maps n to the maximum number of defining relators (2-cells in a van Kampen diagram) needed to deduce w = 1 over all trivial words w of length at most n.

**Problem.** Up to coarse equivalence, the Dehn function is a quasi-isometry invariant, and a finitely presented group has a solvable word problem if and only if its Dehn function is recursive.

**How the definition helps.** Taking the worst-case diagram area converts a decision procedure into a computable search bound: a recursive Dehn function bounds how many relator applications to check, while any word-problem algorithm yields a computable upper bound (our own).

**Wikipedia:** [Dehn function](https://en.wikipedia.org/wiki/Dehn_function). It says: “The growth type of the Dehn function is a quasi-isometry invariant of a finitely presented group. In particular, a finitely presented group has solvable word problem if and only if the Dehn function for a finite presentation of this group is recursive.”

**Sources:**

- Bridson, The geometry of the word problem (2002)

### Bipartite disk-faced surface graphs encode Belyi Riemann surfaces

**Remember:** Embedding a bipartite graph with disk faces on an oriented surface gives a combinatorial bijection with Belyi curves over Q̄.

*True by definition.* Rank \#10751. MSC 57M15 (Relations of low-dimensional topology with graph theory), 14H57. arXiv math.GT, math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A dessin d'enfant is a connected bipartite graph embedded in a closed oriented surface so that every complementary face is a topological disk, determined combinatorially by its cyclic vertex rotation system.

**Problem.** By Belyi's theorem, dessins d'enfants correspond bijectively to algebraic curves defined over the algebraic numbers equipped with a morphism to ℙ¹ ramified only over {0, 1, ∞}, giving a faithful action of Gal(Q̄/ℚ).

**How the definition helps.** Pulling back the interval \[0, 1\] ⊂ ℙ¹ along a Belyi map immediately colors preimages of 0 and 1 black and white with disk faces over ℙ¹ \\ \[0, 1\]; proving every curve over Q̄ admits such a map is Belyi's arithmetic theorem (our own).

**Wikipedia:** [Dessin d'enfant](https://en.wikipedia.org/wiki/Dessin_d%27enfant). It says: “A dessin d'enfant is a graph, with its vertices colored alternately black and white, embedded in an oriented surface that, in many cases, is simply a plane. The faces of the embedding are required to be topological disks. Any dessin can provide the surface it is embedded in with a structure as a Riemann surface.”

**Sources:**

- Grothendieck, Esquisse d'un Programme (1984)

### Flat embeddings characterize linkless 3D graphs by seven forbidden minors

**Remember:** Requiring every cycle to bound a disjoint disk makes linkless 3D embeddability minor-closed with the seven Petersen minors.

*Makes the theorem clean to state or prove.* Rank \#11366. MSC 57M15 (Relations of low-dimensional topology with graph theory), 05C10. arXiv math.GT, math.CO. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A linkless embedding of a graph in ℝ³ places its cycles so no two are topologically linked; a flat embedding requires every cycle to bound an embedded disk whose interior misses the graph.

**Problem.** By the Robertson–Seymour–Thomas theorem, a graph admits a linkless embedding if and only if it admits a flat embedding, if and only if it contains none of the seven Petersen-family graphs as a minor.

**How the definition helps.** Upgrading linklessness to flat disks turns a homological non-linking condition into a topological property stable under edge contractions and ΔY moves; proving the seven Petersen minors suffice uses graph minor structure theory (our own).

**Wikipedia:** [Linkless embedding](https://en.wikipedia.org/wiki/Linkless_embedding). It says: “A flat embedding is an embedding with the property that every cycle is the boundary of a topological disk whose interior is disjoint from the graph. The linklessly embeddable graphs have the Petersen family graphs as their forbidden minors, and include the planar graphs and apex graphs.”

**Sources:**

- Robertson, Seymour &amp; Thomas, Sachs' linkless embedding conjecture (1995)

### Branched coverings generalize covers by allowing finite ramification loci

**Remember:** Letting sheets pinch along a codimension-2 branch locus gives Riemann–Hurwitz and 3-fold covers of S³.

*True by definition.* Rank \#12082. MSC 57M12 (Low-dimensional topology of special (e.g., branched) coverings), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A branched covering f : M → N is a finite-to-one continuous surjection that restricts to an ordinary covering map outside a nowhere-dense codimension-2 branch locus B ⊂ N, locally modeled on z ↦ z<sup>k</sup>.

**Problem.** For closed surfaces, a degree-d branched cover satisfies the Riemann–Hurwitz formula χ(M) = d·χ(N) − ∑(e<sub>p</sub> − 1); in dimension 3, every closed orientable 3-manifold is a 3-fold branched cover of S³ (Hilden–Montesinos).

**How the definition helps.** Triangulating N with the branch locus in the codimension-2 skeleton lets every simplex outside B lift to d copies while branch vertices lose (e<sub>p</sub> − 1) preimages, giving Riemann–Hurwitz by pure cell counting (our own). Allowing branching unlocks manifold representations impossible for unbranched covers of simply connected spheres (our own).

**Wikipedia:** [Branched covering](https://en.wikipedia.org/wiki/Branched_covering). It says: “In topology, a map is a branched covering if it is a covering map everywhere except for a nowhere dense set known as the branch set.”

**Sources:**

- Hugh M. Hilden, Three-fold branched coverings of S³, Amer. J. Math. 98 (1976), 989–997

### Local homology defines orientations and Poincaré duality on all manifolds

**Remember:** Continuous choices of generators in H<sub>n</sub>(M, M \\ {p}) orient topological manifolds without charts (mod 2 always).

*Makes the theorem clean to state or prove.* Rank \#1686. MSC 57N65 (Algebraic topology of manifolds), 55N25, 55M05. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A local orientation at a point p of an n-manifold M without boundary is a generator of Hₙ(M, M ∖ p; ℤ) ≅ ℤ. The orientation cover is the space of all local orientations, a two-sheeted cover of M. An orientation of M is a continuous section of this cover.

**Problem.** Every nonempty connected manifold M without boundary has an orientation cover, which is disconnected exactly when M is orientable. When M is not orientable, the orientation cover is connected and orientable.

**How the definition helps.** A section and its opposite split the cover into two sheets, and conversely each sheet of a disconnected cover is a section. The cover always orients itself, since each point upstairs is a chosen generator (our own observation).

**Wikipedia:** [Orientability](https://en.wikipedia.org/wiki/Orientability). It says: “If M is orientable, then M itself is one of these open sets, so O is the disjoint union of two copies of M. If M is non-orientable, however, then O is connected and orientable.”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Relative fundamental classes extend Poincaré duality to bounded manifolds

**Remember:** Capping with the relative class \[M, ∂M\] ∈ H<sub>n</sub>(M, ∂M) pairs H<sup>k</sup>(M) with H<sub>n−k</sub>(M, ∂M) on any compact manifold with boundary.

*True by definition.* Rank \#2996. MSC 57N65 (Algebraic topology of manifolds), 55M05. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a compact orientable n-manifold M with boundary ∂M, the relative fundamental class \[M, ∂M\] ∈ H<sub>n</sub>(M, ∂M; ℤ) restricts to a generator of H<sub>n</sub>(M, M \\ {x}) at every interior point x.

**Problem.** Lefschetz (Poincaré–Lefschetz) duality asserts that capping with \[M, ∂M\] induces isomorphisms H<sup>k</sup>(M) ≅ H<sub>n−k</sub>(M, ∂M) and H<sup>k</sup>(M, ∂M) ≅ H<sub>n−k</sub>(M) for all k.

**How the definition helps.** Replacing absolute homology by relative homology modulo ∂M absorbs the boundary contributions where local homology vanishes, letting the exact same excision-and-collar induction as closed Poincaré duality go through (our own).

**Wikipedia:** [Lefschetz duality](https://en.wikipedia.org/wiki/Lefschetz_duality). It says: “In mathematics, Lefschetz duality is a version of Poincaré duality in geometric topology, applying to a manifold with boundary. Such a formulation was introduced by Solomon Lefschetz (1926), at the same time introducing relative homology.”

**Sources:**

- Hatcher, Algebraic Topology (2002)

### Alexander duality reads sphere-complement homology directly from subspace cohomology

**Remember:** Relating H̃<sub>q</sub>(Sⁿ \\ X) ≅ H̃<sup>n−q−1</sup>(X) computes knot-complement homology and proves Jordan–Brouwer in a single line.

*True by definition.* Rank \#3829. MSC 57N65 (Algebraic topology of manifolds), 55M05. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a nonempty compact locally contractible subspace X ⊂ Sⁿ, Alexander duality compares the reduced homology of the open complement Sⁿ \\ X with the reduced cohomology of X (or Čech cohomology for arbitrary compact X).

**Problem.** Alexander duality gives an isomorphism H̃<sub>q</sub>(Sⁿ \\ X) ≅ H̃<sup>n−q−1</sup>(X) for all q ≥ 0, immediately showing that any link complement's homology depends only on its component count and that any embedded S<sup>n−1</sup> separates Sⁿ.

**How the definition helps.** Combining Poincaré duality on the open manifold Sⁿ \\ X with excision into a neighborhood of X swaps geometric complement data for intrinsic cohomology of X; using Čech cohomology drops local contractibility (our own).

**Wikipedia:** [Alexander duality](https://en.wikipedia.org/wiki/Alexander_duality). It says: “Let X be a non-empty compact, locally contractible subspace of the sphere Sⁿ of dimension n. Then if H̃ stands for reduced homology or reduced cohomology, with coefficients in a given abelian group, there is an isomorphism H̃<sub>q</sub>(Sⁿ \\ X) ≅ H̃<sup>n−q−1</sup>(X) for all q ≥ 0.”

**Sources:**

- Munkres, Elements of Algebraic Topology (1984)

### Zero curvature forces every compact flat manifold to be torus-covered

**Remember:** Zero Riemann curvature lifts the universal cover to ℝⁿ and forces every compact flat manifold to be torus-covered.

*Makes the theorem clean to state or prove.* Rank \#5471. MSC 57N16 (Geometric structures on manifolds of high or arbitrary dimension), 20H15. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A flat manifold is a complete Riemannian manifold whose Riemann curvature tensor vanishes identically, so its universal cover is isometric to Euclidean space ℝⁿ with deck group a Bieberbach (torsion-free crystallographic) group.

**Problem.** By Bieberbach's theorems, every compact flat n-manifold is finitely covered by the n-torus Tⁿ, only finitely many diffeomorphism types exist in each dimension n, and isomorphic fundamental groups imply affine equivalence.

**How the definition helps.** Zero curvature makes the deck group a discrete cocompact subgroup of Isom(ℝⁿ), so Bieberbach's structure theorem for crystallographic groups extracts a finite-index translation lattice ℤⁿ whose quotient is a torus (our own).

**Wikipedia:** [Flat manifold](https://en.wikipedia.org/wiki/Flat_manifold). It says: “The universal cover of a complete flat manifold is Euclidean space. This can be used to prove the theorem of Bieberbach (1911, 1912) that all compact flat manifolds are finitely covered by tori; the 3-dimensional case was proved earlier by Schoenflies (1891).”

**Sources:**

- Charlap, Bieberbach Groups and Flat Manifolds (1986)

### Handle decompositions give manifolds a thickened CW calculus for surgery

**Remember:** Attaching thickened disks D<sup>i</sup> × D<sup>m−i</sup> gives manifolds a CW calculus whose slides and cancellations prove h-cobordism.

*True by definition.* Rank \#5503. MSC 57N70 (Cobordism and concordance in topological manifolds), 57R65. arXiv math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A handle decomposition of an m-manifold M is a filtration ∅ = M<sub>−1</sub> ⊂ M<sub>0</sub> ⊂ ⋯ ⊂ M<sub>m</sub> = M where each M<sub>i</sub> is formed from M<sub>i−1</sub> by attaching i-handles D<sup>i</sup> × D<sup>m−i</sup> along their attaching region S<sup>i−1</sup> × D<sup>m−i</sup> ⊂ ∂M<sub>i−1</sub>.

**Problem.** Handle decompositions mirror CW complexes while preserving the manifold structure at every stage, letting Smale's handle-cancellation and handle-slide moves prove the h-cobordism theorem and classify surgery traces.

**How the definition helps.** Thickening each i-cell by a transverse (m−i)-disk turns Morse critical-point crossings into explicit manifold gluing operations whose dual decomposition simply reverses handle indices i ↔︎ m − i (our own).

**Wikipedia:** [Handle decomposition](https://en.wikipedia.org/wiki/Handle_decomposition). It says: “A handle decomposition is to a manifold what a CW-decomposition is to a topological space—in many regards the purpose of a handle decomposition is to have a language analogous to CW-complexes, but adapted to the world of smooth manifolds. Thus an i-handle is the smooth analogue of an i-cell.”

**Sources:**

- Milnor, Lectures on the h-Cobordism Theorem (1965)

### Pointwise isometric inversions turn symmetric spaces into Lie quotients G/H

**Remember:** Requiring a geodesic inversion at every point forces parallel curvature and realizes the manifold as a Lie quotient G/H.

*True by definition.* Rank \#6244. MSC 57N16 (Geometric structures on manifolds of high or arbitrary dimension), 53C35. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Riemannian symmetric space is a Riemannian manifold in which every point p admits a global isometry fixing p whose differential on T<sub>p</sub> M is minus the identity.

**Problem.** Every connected symmetric space is complete, homogeneous of the form G/H with parallel curvature tensor ∇R = 0, and Cartan's classification enumerates all irreducible types via Lie theory.

**How the definition helps.** Because reversing every geodesic at every point reverses the sign of ∇R while preserving R, invariance forces ∇R = 0 immediately and lets Cartan classify them via involutive Lie algebras (our own).

**Wikipedia:** [Symmetric space](https://en.wikipedia.org/wiki/Symmetric_space). It says: “In geometric terms, a complete, simply connected Riemannian manifold is a symmetric space if and only if its curvature tensor is invariant under parallel transport. More generally, a Riemannian manifold (M, g) is said to be symmetric if and only if, for each point p of M, there exists an isometry of M fixing p and acting on the tangent space T<sub>p</sub> M as minus the identity.”

**Sources:**

- Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces (1978)

### Hilbert-space charts make homotopy equivalences diffeomorphisms

**Remember:** Charting on infinite-dimensional Hilbert space trivializes all bundles and makes homotopy equivalences diffeomorphisms.

*Makes the theorem clean to state or prove.* Rank \#7101. MSC 57N20 (Topology of infinite-dimensional manifolds), 58B05. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Hilbert manifold is a separable Hausdorff space in which every point has a neighborhood homeomorphic (or smoothly charted) to an infinite-dimensional Hilbert space.

**Problem.** By Kuiper's and Eells–Elworthy–Henderson's theorems, every Hilbert manifold is parallelizable, embeds smoothly as an open subset of Hilbert space, and any two homotopy-equivalent Hilbert manifolds are diffeomorphic.

**How the definition helps.** Infinite-dimensional room makes the general linear group GL(H) contractible (Kuiper), eliminating all vector-bundle and surgery obstructions so homotopy type alone classifies the manifold (our own).

**Wikipedia:** [Hilbert manifold](https://en.wikipedia.org/wiki/Hilbert_manifold). It says: “Kuiper's theorem: If X is a compact topological space or has the homotopy type of a CW complex, then every (real or complex) Hilbert space bundle over X is trivial. In particular, every Hilbert manifold is parallelizable. Every homotopy equivalence between two Hilbert manifolds is homotopic to a diffeomorphism.”

**Sources:**

- Henderson, Infinite-dimensional manifolds are open subsets of Hilbert space (1969)

### The Eilenberg–Mazur swindle cancels summands via infinite connected sums

**Remember:** Regrouping an infinite shrinking connected sum proves A \# B = Sⁿ forces A = B = Sⁿ in Schoenflies and knot theory.

*Makes the theorem clean to state or prove.* Rank \#7132. MSC 57N50 (S<sup>n-1</sup>⊂ E<sup>n</sup>, Schoenflies problem), 57N45. arXiv math.GT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Eilenberg–Mazur swindle is an associative regrouping of a countable convergent connected sum (A \# B) \# (A \# B) \# ⋯ = A \# (B \# A) \# (B \# A) \# ⋯ converging to a single limit point.

**Problem.** Whenever A \# B is trivial and the infinite sum is well-defined up to homeomorphism, regrouping immediately proves A is trivial, powering Mazur's proof of the generalized Schoenflies theorem and non-invertibility of nontrivial knots.

**How the definition helps.** Passing to a convergent infinite sum turns a non-cancellative monoid into one where 0 = (A + B) + (A + B) + ⋯ = A + (B + A) + ⋯ = A, collapsing the entire cancellation proof to a single re-parenthesization (our own).

**Wikipedia:** [Eilenberg–Mazur swindle](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Mazur_swindle). It says: “The analogous argument can be used in some contexts where there is some sort of "addition" defined on some objects for which infinite sums do make sense, to show that if A + B = 0 then A = B = 0.”

**Sources:**

- Mazur, On embeddings of spheres (1959)

### Compactly supported cocycles restore Poincaré duality on non-compact manifolds

**Remember:** Requiring cocycles to vanish outside compact sets makes H<sub>c</sub><sup>k</sup>(M) ≅ H<sub>n−k</sub>(M) hold on every non-compact orientable manifold.

*True by definition.* Rank \#7166. MSC 57N65 (Algebraic topology of manifolds), 55N10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Cohomology with compact support H<sub>c</sub><sup>k</sup>(M) is the direct limit of relative groups H<sup>k</sup>(M, M \\ K) over all compact subsets K ⊂ M (or de Rham cohomology of compactly supported differential forms).

**Problem.** For any oriented n-manifold M (compact or not), compactly supported cohomology satisfies Poincaré duality H<sub>c</sub><sup>k</sup>(M) ≅ H<sub>n−k</sub>(M) and a covariant Mayer–Vietoris sequence for open inclusions.

**How the definition helps.** Requiring cocycles to vanish outside a compact set K lets them pair against finite singular chains on M without needing a global compact fundamental class, and extension by zero gives pushforward maps on open subsets (our own).

**Wikipedia:** [Cohomology with compact support](https://en.wikipedia.org/wiki/Cohomology_with_compact_support). It says: “In mathematics, cohomology with compact support refers to certain cohomology theories, usually with some condition requiring that cocycles should have compact support. De Rham cohomology with compact support satisfies a covariant Mayer–Vietoris sequence.”

**Sources:**

- Bott &amp; Tu, Differential Forms in Algebraic Topology (1982)

### The Hilbert cube absorbs every infinite-dimensional compact convex set

**Remember:** The countable product \[0,1\]<sup>ℕ</sup> is a universal compactum homeomorphic to every infinite-dimensional convex compactum in ℓ².

*Makes the theorem clean to state or prove.* Rank \#8185. MSC 57N17 (Topology of topological vector spaces), 54F45. arXiv math.GT, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Hilbert cube Q is the countable topological product ∏<sub>n≥1</sub> \[0, 1/n\] ⊂ ℓ², homeomorphic to \[0, 1\]<sup>ℕ</sup>.

**Problem.** By Keller's theorem, every infinite-dimensional compact convex subset of ℓ² (or any locally convex metrizable TVS) is homeomorphic to Q, and every second-countable normal space embeds into Q.

**How the definition helps.** Scaling coordinates by 1/n embeds \[0, 1\]<sup>ℕ</sup> isometrically as a compact convex subset of ℓ² while retaining coordinate-projection universality for Urysohn metrization and infinite-dimensional convexity (our own).

**Wikipedia:** [Hilbert cube](https://en.wikipedia.org/wiki/Hilbert_cube). It says: “Let K be any infinite-dimensional, compact, convex subset of ℓ²; or more generally, any such subset of a locally convex topological vector space such that K is also metrizable. Then K is homeomorphic to the Hilbert cube.”

**Sources:**

- van Mill, Infinite-Dimensional Topology (1989)

### Continuous injections between open subsets of ℝⁿ are automatically open

**Remember:** Injectivity on open sets of ℝⁿ forces images to be open, proving topological invariance of dimension and boundary.

*Makes the theorem clean to state or prove.* Rank \#8211. MSC 57N35 (Embeddings and immersions in topological manifolds), 57N65. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A continuous injection f : U → ℝⁿ on an open subset U ⊂ ℝⁿ is an injective continuous map without any assumed openness of its image or continuity of its inverse.

**Problem.** By Brouwer's invariance of domain theorem, f(U) is necessarily open in ℝⁿ and f : U → f(U) is a homeomorphism, immediately proving that ℝᵐ and ℝⁿ are not homeomorphic for m ≠ n.

**How the definition helps.** Local homology H<sub>n</sub>(ℝⁿ, ℝⁿ \\ {x}) ≅ ℤ detects interior points topologically via excision and the Jordan–Brouwer separation of small spheres, forcing injective images of balls to remain open neighborhoods (our own).

**Wikipedia:** [Invariance of domain](https://en.wikipedia.org/wiki/Invariance_of_domain). It says: “If U is an open subset of ℝⁿ and f : U → ℝⁿ is an injective continuous map, then V := f(U) is open in ℝⁿ and f is a homeomorphism between U and V.”

**Sources:**

- Brouwer, Beweis der Invarianz des n-dimensionalen Gebiets (1912)

### Local flatness in codimension 1 guarantees a global product collar

**Remember:** Local (ℝⁿ, ℝ<sup>n−1</sup>) charts at every point guarantee a global product collar N × \[0,1\] with no smooth bundle needed.

*Rules out counterexamples.* Rank \#8243. MSC 57N40 (Neighborhoods of submanifolds), 57N45. arXiv math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An embedded codimension-1 submanifold N ⊂ M is locally flat if every point of N has a neighborhood pair (U, U ∩ N) homeomorphic to (ℝⁿ, ℝ<sup>n−1</sup>) (or (ℝⁿ₊, ℝ<sup>n−1</sup>) on ∂M); it is collared if it has a neighborhood homeomorphic to N × \[0, 1\].

**Problem.** Brown's collaring theorem states that every locally flat (in particular, locally collared) codimension-1 submanifold and every manifold boundary ∂M admits a global product collar N × \[0, 1\].

**How the definition helps.** Local flatness builds local collars on an open cover, and Brown's glue-and-push induction patches local collars together using partitions of unity on collar heights with zero differentiability needed (our own).

**Wikipedia:** [Local flatness](https://en.wikipedia.org/wiki/Local_flatness). It says: “Brown (1962) proved that if d = n − 1, then N is collared; that is, it has a neighborhood which is homeomorphic to N × \[0,1\] with N itself corresponding to N × 1/2 (if N is in the interior of M) or N × 0 (if N is in the boundary of M).”

**Sources:**

- Brown, Locally flat imbeddings of topological manifolds (1962)

### Neighborhood retracts isolate the metric spaces of CW homotopy type

**Remember:** Requiring every closed metric embedding to retract a neighborhood guarantees every ANR has the homotopy type of a CW complex.

*Rules out counterexamples.* Rank \#9343. MSC 57N17 (Topology of topological vector spaces), 54C55, 55M15. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A metric space X is an absolute neighborhood retract (ANR) if for every closed embedding X ↪︎ Y into a metric space Y, X is a retract of some open neighborhood of X in Y.

**Problem.** Every topological manifold and finite-dimensional locally contractible compactum is an ANR, and by Milnor's theorem every ANR has the homotopy type of a CW complex and satisfies Dugundji neighborhood extension.

**How the definition helps.** Embedding any metric space into the convex hull of a normed space turns the neighborhood-retraction axiom directly into the neighborhood-extension property, giving algebraic topology tame local control without triangulation (our own).

**Wikipedia:** [Absolute neighborhood retract](https://en.wikipedia.org/wiki/Absolute_neighborhood_retract). It says: “An absolute neighborhood retract or ANR for c is a topological space X in c such that for each closed embedding X ↪︎ Y into a space Y in c, X is a retract of a neighborhood in Y.”

**Sources:**

- Borsuk, Theory of Retracts (1967)

### Cup-product signature of a 4k-manifold vanishes on boundaries

**Remember:** The signature of the cup form on H<sup>2k</sup>(M; ℝ) vanishes whenever M bounds a compact oriented (4k+1)-manifold.

*True by definition.* Rank \#10052. MSC 57N65 (Algebraic topology of manifolds), 57R75, 55N45. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let M be a closed oriented manifold of dimension 4k: compact, without boundary, with a chosen orientation. The orientation gives a fundamental class \[M\] in H₄ₖ(M; ℝ). The cup product gives a bilinear form on H²ᵏ(M; ℝ): the pair (a, b) goes to the value of a ⌣ b on \[M\]. The form is symmetric, because classes of even degree commute. It is nondegenerate by Poincaré duality. In a suitable basis its matrix is diagonal with r entries 1 and s entries −1. The signature is σ(M) = r − s.

**Problem.** If M is the boundary of a compact oriented (4k + 1)-manifold W, then σ(M) = 0. For ℂP², H²(ℂP²; ℝ) = ℝ and the form is (1) or (−1), so σ(ℂP²) = ±1. So ℂP² is not the boundary of a compact oriented 5-manifold.

**How the definition helps.** With this definition the theorem is linear algebra once duality for W is known. Let L be the image of the restriction H²ᵏ(W; ℝ) → H²ᵏ(M; ℝ). The form is 0 on L. For classes a and b on W, the value of a ⌣ b on \[M\] is its value on the image of \[M\] in the homology of W, and that image is 0 because \[M\] is the boundary of the fundamental class of W. Lefschetz duality for W and the long exact sequence of the pair (W, M) show that L has half the dimension of H²ᵏ(M; ℝ). A nondegenerate symmetric form that is 0 on a subspace of half the dimension has r = s (our own account of the proof). The work is the two duality theorems. Applied to M and N with reversed orientation, this shows that σ is an invariant of oriented cobordism, as Thom proved.

**Wikipedia:** [Signature (topology)](https://en.wikipedia.org/wiki/Signature_%28topology%29). It says: “If M is an oriented boundary, then σ(M)=0. René Thom (1954) showed that the signature of a manifold is a cobordism invariant, and in particular is given by some linear combination of its Pontryagin numbers.”

**Sources:**

- [R. Thom, Quelques propriétés globales des variétés différentiables, Commentarii Mathematici Helvetici 28 (1954) 17–86](https://doi.org/10.1007/BF02566923)
- [J. W. Milnor and J. D. Stasheff, Characteristic Classes, Annals of Mathematics Studies 76, Princeton University Press, 1974](https://doi.org/10.1515/9781400881826)

### Affine chart transitions equip manifolds with flat torsion-free connections

**Remember:** Restricting atlas transitions to affine maps gives a unique flat torsion-free connection and affine holonomy representation.

*True by definition.* Rank \#10781. MSC 57N16 (Geometric structures on manifolds of high or arbitrary dimension), 53C29. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An affine manifold is a manifold equipped with an atlas whose transition maps are affine transformations of ℝⁿ (equivalently, a smooth manifold with a flat, torsion-free linear connection).

**Problem.** The coordinate vector fields in affine charts glue to a unique flat torsion-free connection whose universal cover develops into ℝⁿ with holonomy in Aff(ℝⁿ), linking topology to flat-bundle obstructions.

**How the definition helps.** Because affine transformations preserve straight lines and constant Jacobian frames, local Euclidean connections agree automatically on overlaps, eliminating compatibility checks; global completeness remains the deep Markus/Auslander problem (our own).

**Wikipedia:** [Affine manifold](https://en.wikipedia.org/wiki/Affine_manifold). It says: “Equivalently, it is a manifold equipped with an atlas—called the affine structure—such that all transition functions between charts are affine transformations (that is, have constant Jacobian matrix). These locally defined connections are the same on overlapping parts, so there is a unique connection associated with an affine structure.”

**Sources:**

- Goldman, Geometric Structures on Manifolds (2022)

### Locally flat spheres make the Schoenflies theorem hold in all dimensions

**Remember:** Flattening a sphere in local charts excludes wild horned spheres and makes it bound two balls in Sⁿ (Brown).

*Rules out counterexamples.* Rank \#11395. MSC 57N45 (Flatness and tameness of topological manifolds), 57N50. arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An embedded (n − 1)-sphere in Sⁿ is locally flat if, near each of its points, some chart of Sⁿ makes it a flat coordinate hyperplane.

**Problem.** Every locally flat (n − 1)-sphere in the n-sphere bounds a ball on each side (the generalized Schoenflies theorem).

**How the definition helps.** Local flatness gives the sphere a two-sided collar, and Brown’s proof of the generalized Schoenflies theorem builds a ball on each side from that collar (our own). Local flatness excludes Alexander’s horned sphere, whose wild points have no flat chart and whose exterior is not simply connected.

**Wikipedia:** [Schoenflies problem](https://en.wikipedia.org/wiki/Schoenflies_problem), [Alexander horned sphere](https://en.wikipedia.org/wiki/Alexander_horned_sphere), [Knot (mathematics)](https://en.wikipedia.org/wiki/Knot_%28mathematics%29). It says: “At these Cantor points, the sphere is "wild". This set of wild points is the reason the Schoenflies theorem fails in three dimensions.”

**Sources:**

- [M. Brown, A proof of the generalized Schoenflies theorem, Bull. AMS 66 (1960) 74–76](https://doi.org/10.1090/S0002-9904-1960-10400-4)
- [B. Mazur, On embeddings of spheres, Bull. AMS 65 (1959) 59–65](https://doi.org/10.1090/S0002-9904-1959-10274-3)
- [J. W. Alexander, An example of a simply connected surface bounding a region which is not simply connected, PNAS 10 (1924) 8–10](https://doi.org/10.1073/pnas.10.1.8)

### Non-branching pure complexes preserve orientation and degree with singularities

**Remember:** Requiring every (n−1)-simplex to lie in one or two n-simplices preserves orientation and degree despite singularities.

*True by definition.* Rank \#11417. MSC 57N80 (Stratifications in topological manifolds), 57Q05. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An n-dimensional pseudomanifold is a pure, strongly connected triangulated space in which every (n−1)-simplex is a face of at most two (and for closed pseudomanifolds, exactly two) n-simplices.

**Problem.** Even though pseudomanifolds allow codimension-2 singularities (such as cones over manifolds), they still admit coherent orientations, top-dimensional fundamental classes, and well-defined mapping degrees.

**How the definition helps.** Forbidding three n-simplices to branch along a single (n−1)-face ensures boundary cancellations behave exactly like a manifold along codimension-1 walls, so orienting top simplices compatibly immediately produces a top cycle (our own).

**Wikipedia:** [Pseudomanifold](https://en.wikipedia.org/wiki/Pseudomanifold). It says: “The concepts of orientability, orientation and degree of a mapping make sense for pseudomanifolds and moreover, within the combinatorial approach, pseudomanifolds form the natural domain of definition for these concepts.”

**Sources:**

- Seifert &amp; Threlfall, A Textbook of Topology (1934)

### Coning homeomorphisms makes the ball's mapping class group trivial

**Remember:** Allowing homeomorphisms lets Alexander's coning isotopy shrink any boundary-fixing map of Dⁿ to the identity.

*True by definition.* Rank \#11740. MSC 57N37 (Isotopy and pseudo-isotopy), 57K20, 57S05. arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** The mapping class group of the closed n-dimensional ball D<sup>n</sup> is the group of homeomorphisms of D<sup>n</sup> that fix every boundary point, modulo isotopy, which is a continuous path of such homeomorphisms. The maps need only be continuous with a continuous inverse; the smooth version of the definition uses diffeomorphisms instead.

**Problem.** The mapping class group of D<sup>n</sup> is trivial for every n. Each homeomorphism of the ball that fixes the boundary pointwise is isotopic to the identity through homeomorphisms that fix the boundary (the Alexander trick).

**How the definition helps.** For such a homeomorphism f, set J<sub>t</sub>(x) = t·f(x/t) when \|x\| &lt; t and J<sub>t</sub>(x) = x otherwise. This is a path of homeomorphisms that fix the boundary, from the identity at t = 0 to f at t = 1, and only its continuity needs a check. When f is smooth each J<sub>t</sub> is smooth, but the derivatives of J<sub>t</sub> near the centre do not settle down as t → 0, so the path is not a smooth isotopy and the proof does not work for diffeomorphisms. There the work stays: the smooth statement is a theorem of Smale for the disk and is false in some higher dimensions, for example for the 6-dimensional ball, because of exotic spheres (our own remark).

**Wikipedia:** [Alexander's trick](https://en.wikipedia.org/wiki/Alexander%27s_trick). It says: “Base case: every homeomorphism which fixes the boundary is isotopic to the identity relative to the boundary.”

**Sources:**

- [J. W. Alexander, On the deformation of an n-cell, Proceedings of the National Academy of Sciences 9 (1923), 406–407](https://doi.org/10.1073/pnas.9.12.406)

### Local chart pairs separate smooth-like submanifolds from knotted cones

**Remember:** Demanding local (ℝⁿ, ℝ<sup>d</sup>) chart pairs isolates tame topological submanifolds and detects wildness at the cone over a knot.

*Rules out counterexamples.* Rank \#11763. MSC 57N45 (Flatness and tameness of topological manifolds), 57N35. arXiv math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A d-manifold N ⊂ Mⁿ is locally flat at x ∈ N if some neighborhood U of x in M admits a homeomorphism of pairs (U, U ∩ N) ≅ (ℝⁿ, ℝ<sup>d</sup>) onto the standard subspace inclusion.

**Problem.** Local flatness plays the role of smooth submanifolds inside TOP: even a tame nontrivial knot K ⊂ S³ cones to a 2-disk in D⁴ that fails local flatness at the origin.

**How the definition helps.** Checking the pair (U, U ∩ N) forces arbitrarily small link spheres around x to be unknotted, immediately ruling out cone-over-knot singularities whose local complement retains π₁(S³ \\ K) ≠ ℤ (our own).

**Wikipedia:** [Local flatness](https://en.wikipedia.org/wiki/Local_flatness). It says: “Let K be a non-trivial knot in S³; that is, a connected, locally flat one-dimensional submanifold of S³ such that the pair (S³, K) is not homeomorphic to (S³, S¹). Then the cone on K from the center 0 of D⁴ is a submanifold of D⁴, but it is not locally flat at 0.”

**Sources:**

- Rushing, Topological Embeddings (1973)

### Locally finite chains give non-compact generalized manifolds fundamental classes

**Remember:** Locally finite closed-support chains give non-compact oriented submanifolds and homology manifolds fundamental classes.

*True by definition.* Rank \#7199. MSC 57P05 (Local properties of generalized manifolds), 55N35. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Borel–Moore homology H\_\*<sup>BM</sup>(X) of a locally compact space X is homology with closed supports, formed from locally finite (possibly infinite) chains or via sheaf duality; it agrees with ordinary homology when X is compact.

**Problem.** Every closed oriented submanifold (even non-compact) and every oriented locally compact homology n-manifold defines a fundamental class in H<sub>n</sub><sup>BM</sup>(X), giving Poincaré duality H<sup>k</sup>(X) ≅ H<sub>n−k</sub><sup>BM</sup>(X) on non-compact spaces.

**How the definition helps.** Allowing infinite sums of simplices that meet every compact set only finitely often removes the finite-chain barrier on non-compact spaces, making the sum of all oriented top simplices a genuine cycle (our own).

**Wikipedia:** [Borel–Moore homology](https://en.wikipedia.org/wiki/Borel%E2%80%93Moore_homology). It says: “For reasonable compact spaces, Borel−Moore homology coincides with the usual singular homology. In particular, a closed oriented submanifold defines a class in Borel–Moore homology, but not in ordinary homology unless the submanifold is compact.”

**Sources:**

- Borel &amp; Moore, Homology theory for locally compact spaces (1960)

### Homology spheres supply non-spherical links with sphere local homology

**Remember:** Matching Sⁿ's integral homology with nontrivial π₁ gives links whose suspensions are non-manifold homology manifolds.

*Rules out counterexamples.* Rank \#9380. MSC 57P05 (Local properties of generalized manifolds), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** An integral homology n-sphere is a closed n-manifold X with H<sub>0</sub>(X; ℤ) ≅ H<sub>n</sub>(X; ℤ) ≅ ℤ and H<sub>i</sub>(X; ℤ) = 0 for all 0 &lt; i &lt; n, so its fundamental group is perfect (H<sub>1</sub> = 0) but need not be trivial.

**Problem.** Suspending any non-simply-connected homology sphere produces a genuine generalized homology manifold that is not a topological manifold at the two suspension cone points.

**How the definition helps.** Because the local homology at a cone point equals the reduced homology of the link shifted by 1, any homology sphere link passes the local homology test while its nontrivial π₁ obstructs a Euclidean neighborhood (our own).

**Wikipedia:** [Homology sphere](https://en.wikipedia.org/wiki/Homology_sphere). It says: “In algebraic topology, a homology sphere is an n-manifold X having the homology groups of an n-sphere, for some integer n ≥ 1. It does not follow that X is simply connected, only that its fundamental group is perfect.”

**Sources:**

- Kervaire, Smooth homology spheres and their fundamental groups (1969)

### Every topological 3-manifold carries an essentially unique PL and smooth structure

**Remember:** In dimension 3, Moise's theorem equates TOP, PL, and DIFF manifolds up to unique equivalence—unlike all dimensions ≥ 4.

*Makes the theorem clean to state or prove.* Rank \#3862. MSC 57Q25 (Comparison of PL-structures: classification, Hauptvermutung), 57K30. arXiv math.GT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** A triangulable 3-manifold with a unique PL structure is one where every homeomorphism between triangulations can be approximated by a PL homeomorphism (uniqueness up to isotopy).

**Problem.** Moise's theorem proves that every topological 3-manifold admits a piecewise-linear (and hence smooth) structure, unique up to PL isomorphism and diffeomorphism—a rigidity that fails catastrophically in dimensions ≥ 4.

**How the definition helps.** Because the 2-dimensional Schoenflies theorem and Bing's tame approximation hold cleanly in low dimensions, local PL triangulations on coordinate charts can be isotoped to agree on overlaps without Kirby–Siebenmann obstructions (our own).

**Wikipedia:** [Moise's theorem](https://en.wikipedia.org/wiki/Moise%27s_theorem). It says: “In mathematics, specifically geometric topology, Moise's theorem states that any topological 3-manifold has an essentially unique piecewise-linear structure and smooth structure. The analogue of Moise's theorem in dimension 4 (and above) is false.”

**Sources:**

- Moise, Affine structures in 3-manifolds V (1952)

### The Hauptvermutung tests whether homeomorphic complexes share a subdivision

**Remember:** Asking whether homeomorphic complexes share a subdivision holds in dim ≤ 3 but fails via Milnor torsion in higher dim.

*Makes the theorem clean to state or prove.* Rank \#4696. MSC 57Q25 (Comparison of PL-structures: classification, Hauptvermutung), 57Q15. arXiv math.GT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** The Hauptvermutung (Main Conjecture) of Steinitz and Tietze asks whether any two homeomorphic simplicial complexes admit isomorphic simplicial subdivisions.

**Problem.** While true for manifolds of dimension ≤ 3 (Radó, Moise), Milnor (1961) disproved the Hauptvermutung for finite polyhedra using Reidemeister torsion on lens-space suspensions, and Casson–Sullivan–Kirby–Siebenmann disproved it for manifolds in dimension ≥ 5.

**How the definition helps.** Pinning PL equivalence to existence of a common subdivision lets combinatorial invariants like Reidemeister torsion detect homeomorphic polyhedra whose triangulations can never be refined to match (our own).

**Wikipedia:** [Hauptvermutung](https://en.wikipedia.org/wiki/Hauptvermutung). It says: “The Hauptvermutung of geometric topology is a now refuted conjecture asking whether any two triangulations of a triangulable space have subdivisions that are combinatorially equivalent. The non-manifold version was disproved by John Milnor in 1961 using Reidemeister torsion.”

**Sources:**

- Milnor, Two complexes which are homeomorphic but combinatorially distinct (1961)

### Whitney's embedding dimension 2m and trick drive high-dimensional embeddings

**Remember:** Generic maps embed an n-manifold in ℝ<sup>2n+1</sup> and—via Whitney's double-point trick—sharply into ℝ<sup>2n</sup> for all n ≥ 1.

*Makes the theorem clean to state or prove.* Rank \#4724. MSC 57Q35 (Embeddings and immersions in PL-topology), 57R40. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** In general position, a map Mⁿ → ℝ<sup>m</sup> has double-point set of dimension 2n − m; for m = 2n, isolated transverse double points carry signs that can be paired and canceled along an embedded Whitney 2-disk when n ≥ 3.

**Problem.** Whitney's weak theorem approximates any continuous map Mⁿ → N<sup>m</sup> by an embedding for m &gt; 2n (and an immersion for m &gt; 2n − 1), while the strong Whitney theorem embeds every m-manifold in ℝ<sup>2m</sup>, sharp for ℝP<sup>2<sup>k</sup></sup>.

**How the definition helps.** General position eliminates all self-intersections automatically once m &gt; 2n; at the critical dimension m = 2n, canceling opposite-sign double points via a Whitney disk (which embeds by general position for 2m ≥ 5) finishes the sharp bound (our own).

**Wikipedia:** [Whitney embedding theorem](https://en.wikipedia.org/wiki/Whitney_embedding_theorem). It says: “The strong Whitney embedding theorem states that any smooth real m-dimensional manifold can be smoothly embedded in the real 2m-space ℝ<sup>2m</sup>, if m &gt; 0. The weak Whitney embedding theorem states that any continuous function from an n-dimensional manifold to an m-dimensional manifold may be approximated by a smooth embedding provided m &gt; 2n.”

**Sources:**

- Whitney, The self-intersections of a smooth n-manifold in 2n-space (1944)

### Whitehead's C¹ triangulation gives every smooth manifold a unique PL structure

**Remember:** Requiring simplices to embed smoothly with nondegenerate tangents gives every smooth manifold a unique PL triangulation.

*Makes the theorem clean to state or prove.* Rank \#5534. MSC 57Q15 (Triangulating manifolds), 57Q25. arXiv math.GT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A C¹ triangulation of a smooth manifold M is a homeomorphism \|K\| → M from a simplicial complex that restricts on each simplex to a smooth embedding of full rank.

**Problem.** By Whitehead's triangulation theorem, every smooth manifold admits a C¹ triangulation unique up to PL isomorphism, placing PL cleanly between DIFF and TOP.

**How the definition helps.** Requiring nondegenerate smooth simplex embeddings excludes degenerately flat triangles whose limits could fold back, so small barycentric secant approximations stay injective and PL-unique across choices (our own).

**Wikipedia:** [Piecewise linear manifold](https://en.wikipedia.org/wiki/Piecewise_linear_manifold). It says: “Every smooth manifold has a canonical PL structure — it is uniquely triangulizable, by Whitehead's theorem on triangulation (Whitehead 1940) — but a PL manifold might not have a smooth structure — it might not be smoothable.”

**Sources:**

- Whitehead, On C¹-complexes (1940)

### Reidemeister–Franz torsion distinguishes homotopy-equivalent lens spaces

**Remember:** Taking the determinant of an acyclic twisted chain complex distinguishes lens spaces and equals Ray–Singer torsion.

*True by definition.* Rank \#6280. MSC 57Q10 (Simple homotopy type, Whitehead torsion, Reidemeister-Franz torsion, etc.), 57K31, 19J10. arXiv math.GT, math.KT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Reidemeister (or Reidemeister–Franz) torsion is the combinatorial invariant of a triangulated manifold with an acyclic orthogonal representation of π₁, computed as the alternating product of determinants of boundary matrices on the universal cover's chain complex.

**Problem.** Reidemeister torsion is a PL (and by Chapman, topological) invariant that completely classifies lens spaces up to homeomorphism and equals Ray–Singer analytic torsion by the Cheeger–Müller theorem.

**How the definition helps.** When twisted homology vanishes, ordinary homology sees nothing, yet the exact chain complex's determinant retains subtle basis-change data sensitive to simple homotopy type rather than mere homotopy type (our own).

**Wikipedia:** [Analytic torsion](https://en.wikipedia.org/wiki/Analytic_torsion). It says: “In mathematics, Reidemeister torsion (or R-torsion, or Reidemeister–Franz torsion) is a topological invariant of manifolds introduced by Kurt Reidemeister (1935) for 3-manifolds and generalized to higher dimensions by Wolfgang Franz (1935) and Georges de Rham (1936).”

**Sources:**

- Milnor, Whitehead torsion (1966)

### Simple homotopy type separates lens spaces ordinary homotopy cannot

**Remember:** Restricting equivalences to cell expansions and collapses separates homotopy-equivalent lens spaces L(7;1) and L(7;2).

*Makes the theorem clean to state or prove.* Rank \#7228. MSC 57Q10 (Simple homotopy type, Whitehead torsion, Reidemeister-Franz torsion, etc.), 57K31. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For coprime integers p ≥ 2 and q, the lens space L(p;q) is the unit sphere in ℂ² modulo the powers of one rotation. The rotation is (z,w) ↦ (ζz, ζ<sup>q</sup> w), where ζ = exp(2πi/p). A simple homotopy equivalence is a homotopy equivalence built from elementary expansions and collapses of cells.

**Problem.** L(p;q₁) and L(p;q₂) are homotopy equivalent when q₁q₂ is ± a square mod p, but homeomorphic only when q₁ is ±q₂ or ±q₂⁻¹ mod p. For example (our own), L(7;1) and L(7;2) are homotopy equivalent but not homeomorphic.

**How the definition helps.** Homotopy type sees only whether q₁q₂ is ± a square mod p. Reidemeister torsion, an invariant of simple homotopy type computed from the cells, sees q up to sign and inverse, which gives the stricter congruences. In our own example, 2 ≡ 3² mod 7, but 2 is neither 1 nor −1 mod 7.

**Wikipedia:** [Lens space](https://en.wikipedia.org/wiki/Lens_space). It says: “The homeomorphism classification is more subtle, and is given by Reidemeister torsion.”

**Sources:**

- [Kurt Reidemeister, Homotopieringe und Linsenräume, Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 11 (1935) 102–109](https://doi.org/10.1007/BF02940717)

### Finite-group quotient charts let orbifolds handle non-free group actions cleanly

**Remember:** Modeling neighborhoods as quotients ℝⁿ/Γ by finite groups gives non-free proper actions smooth-like orbifold structure.

*True by definition.* Rank \#7260. MSC 57Q91 (Equivariant PL-topology), 57M60. arXiv math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An n-dimensional orbifold is a Hausdorff space locally modeled on quotients U/Γ of open subsets U ⊂ ℝⁿ by linear actions of finite groups Γ, with compatible equivariant transition charts.

**Problem.** Orbifolds give quotients of manifolds by proper discrete or finite-isotropy actions a genuine differential/PL structure with orbifold fundamental groups, Euler characteristics, and uniformization.

**How the definition helps.** Remembering the local isotropy group Γ in each chart instead of discarding it at singular points lets covering theory, bundles, and triangulation pull back to smooth equivariant models upstairs (our own).

**Wikipedia:** [Orbifold](https://en.wikipedia.org/wiki/Orbifold). It says: “In the mathematical disciplines of topology and geometry, an orbifold (for "orbit-manifold") is a generalization of a manifold. Roughly speaking, an orbifold is a topological space that is locally a finite group quotient of a Euclidean space.”

**Sources:**

- Thurston, The Geometry and Topology of Three-Manifolds (1980)

### Bistellar Pachner moves connect every triangulation of a closed PL manifold

**Remember:** Swapping a subcomplex of ∂Δ<sup>n+1</sup> for its complement connects any two PL triangulations in finitely many local moves.

*True by definition.* Rank \#8275. MSC 57Q15 (Triangulating manifolds), 57Q25. arXiv math.GT, math.CO. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A Pachner move (bistellar flip) on a triangulated PL n-manifold replaces a codimension-0 subcomplex isomorphic to a proper part C of ∂Δ<sup>n+1</sup> with the complementary subcomplex ∂Δ<sup>n+1</sup> \\ C sharing the same boundary.

**Problem.** By Pachner's theorem, two triangulated closed PL manifolds are PL-homeomorphic if and only if they are connected by a finite sequence of Pachner moves, making PL state-sum invariants checkable on n+1 local moves.

**How the definition helps.** Viewing each flip as pushing a triangulation across a single (n+1)-simplex turns global subdivision equivalence into a finite local move set, just as Reidemeister moves localize knot equivalence (our own).

**Wikipedia:** [Pachner moves](https://en.wikipedia.org/wiki/Pachner_moves). It says: “Given a triangulated piecewise linear (PL) n-manifold N, and a co-dimension 0 subcomplex C ⊂ N together with a simplicial isomorphism φ : C → C′ ⊂ ∂Δ<sup>n+1</sup>, the Pachner move on N associated to C is the triangulated manifold (N \\ C) ∪\_φ (∂Δ<sup>n+1</sup> \\ C′). Any two triangulations of a piecewise linear manifold are related by a finite sequence of Pachner moves.”

**Sources:**

- Pachner, P.L. homeomorphic manifolds are equivalent by elementary shellings (1991)

### Axiomatic Pontryagin classes determine cobordism signatures and stay PL-invariant

**Remember:** Naturality and the Whitney sum formula determine Pontryagin classes in H<sup>4k</sup>, whose rational values are PL-invariant.

*True by definition.* Rank \#8312. MSC 57Q20 (Cobordism in PL-topology), 57R20. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Pontryagin classes p<sub>k</sub>(E) ∈ H<sup>4k</sup>(B; ℤ) of a real vector bundle E → B are natural characteristic classes satisfying the Whitney sum formula modulo 2-torsion, with rational classes p<sub>k</sub>(E; ℚ) ∈ H<sup>4k</sup>(B; ℚ).

**Problem.** Rational Pontryagin classes determine oriented cobordism rationally via Pontryagin numbers and—by Thom–Rohlin–Švarc in PL and Novikov in TOP—are invariant under PL and topological homeomorphisms despite depending on smooth bundles.

**How the definition helps.** Because Hirzebruch's L-polynomial expresses rational Pontryagin classes from signatures of transverse submanifolds, PL and topological transversality transfer signature invariance straight into rational Pontryagin invariance (our own).

**Wikipedia:** [Pontryagin class](https://en.wikipedia.org/wiki/Pontryagin_class). It says: “The rational Pontryagin class p<sub>k</sub>(E, ℚ) is defined to be the image of p<sub>k</sub>(E) in H<sup>4k</sup>(M, ℚ), the 4k-cohomology group of M with rational coefficients. For each real vector bundle E → B, the Pontryagin classes p<sub>k</sub>(E) ∈ H<sup>4k</sup>(B; ℤ) are uniquely determined by Naturality and the Whitney sum formula.”

**Sources:**

- Milnor &amp; Stasheff, Characteristic Classes (1974)

### Cylinder cobordism defines concordance strictly between isotopy and homotopy

**Remember:** Embedded cylinders in N × \[0,1\] without level-preservation define concordance, turning knots into an abelian group.

*True by definition.* Rank \#8343. MSC 57Q60 (Cobordism and concordance in PL-topology), 57K10. arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Two links or submanifolds M<sub>0</sub>, M<sub>1</sub> ⊂ N are concordant if there is a properly embedded cylinder (or cobordism) W ⊂ N × \[0, 1\] meeting N × {0} in M<sub>0</sub> and N × {1} in M<sub>1</sub>, without requiring level-by-level slices to be submanifolds.

**Problem.** Concordance sits strictly between isotopy and homotopy, turns knots under connected sum into an abelian concordance group (with slice knots as zero), and by Hudson's theorem implies PL isotopy in codimension ≥ 3.

**How the definition helps.** Dropping the level-preserving requirement of isotopy lets a knot cancel with its mirror image via a spun cylinder in S³ × I, giving inverses that isotopy lacks while keeping linking numbers and signatures invariant (our own).

**Wikipedia:** [Link concordance](https://en.wikipedia.org/wiki/Link_concordance). It says: “In mathematics, two links L<sub>0</sub> ⊂ Sⁿ and L<sub>1</sub> ⊂ Sⁿ are concordant if there exists an embedding f : L<sub>0</sub> × \[0,1\] → Sⁿ × \[0,1\] such that f(L<sub>0</sub> × {0}) = L<sub>0</sub> × {0} and f(L<sub>0</sub> × {1}) = L<sub>1</sub> × {1}. It is weaker than isotopy, and stronger than homotopy: isotopy implies concordance implies homotopy.”

**Sources:**

- Fox &amp; Milnor, Singularities of 2-spheres in 4-space and cobordism of knots (1966)

### Equivariant maps turn symmetries into G-bundles and force Borsuk–Ulam zeros

**Remember:** Requiring f(g·x) = g·f(x) turns symmetries into bundle sections and forces every ℤ/2-equivariant map Sⁿ → ℝⁿ to vanish.

*True by definition.* Rank \#8380. MSC 57Q91 (Equivariant PL-topology), 55P91. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For topological spaces X, Y with actions of a group G, a G-equivariant map f : X →<sub>G</sub> Y satisfies f(g · x) = g · f(x) for all g ∈ G and x ∈ X, corresponding to a section of the induced bundle (X ×<sub>G</sub> Y) → X/G when G acts freely.

**Problem.** Equivariant homotopy and triangulation theory organize symmetric spaces via isotropy strata and yield obstructions like the Borsuk–Ulam theorem: every antipodal (ℤ/2-equivariant) map Sⁿ → ℝⁿ must hit zero.

**How the definition helps.** Viewing an equivariant map as a section of an associated fiber bundle over the quotient X/G turns non-vanishing questions directly into characteristic-class obstructions such as Stiefel–Whitney classes of ℝPⁿ (our own).

**Wikipedia:** [Equivariant topology](https://en.wikipedia.org/wiki/Equivariant_topology). It says: “The notion of symmetry is usually captured by considering a group action of a group G on X and Y and requiring that f is equivariant under this action, so that f(g · x) = g · f(x) for all x ∈ X. A famous theorem of equivariant topology is the Borsuk–Ulam theorem, which asserts that every ℤ₂-equivariant map f : Sⁿ → ℝⁿ necessarily vanishes.”

**Sources:**

- tom Dieck, Transformation Groups (1987)

### Forman's discrete Morse functions compute CW homology from critical cells

**Remember:** Allowing at most one reversed face or coface value per cell turns any cell function into a Morse complex computing homology.

*True by definition.* Rank \#9408. MSC 57Q70 (Discrete Morse theory and related ideas in manifold topology), 55U10. arXiv math.GT, math.CO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A discrete Morse function μ : 𝒳 → ℝ on the cells of a regular CW complex assigns a real value to each cell so that every cell σ has at most one boundary face τ with μ(τ) ≥ μ(σ) and at most one coface τ with μ(τ) ≤ μ(σ).

**Problem.** Every regular CW complex with a discrete Morse function has a Morse complex generated solely by the critical cells (those with zero exceptions) whose homology is isomorphic to the homology of the whole complex.

**How the definition helps.** Allowing at most one value inversion per cell automatically pairs non-critical cells into an acyclic gradient matching without smooth calculus, collapsing all paired cells while preserving homology (our own).

**Wikipedia:** [Discrete Morse theory](https://en.wikipedia.org/wiki/Discrete_Morse_theory). It says: “A real-valued function μ : 𝒳 → ℝ is a discrete Morse function if for any cell σ ∈ 𝒳, the number of cells τ ∈ 𝒳 in the boundary of σ which satisfy μ(σ) ≤ μ(τ) is at most one, and the number of cells τ ∈ 𝒳 containing σ in their boundary which satisfy μ(σ) ≥ μ(τ) is at most one.”

**Sources:**

- Forman, Morse theory for cell complexes (1998)

### Subdivision-linear maps close PL homeomorphisms under composition

**Remember:** Allowing linear maps after arbitrary simplicial refinement makes PL maps and PL homeomorphisms closed under composition.

*True by definition.* Rank \#10086. MSC 57Q37 (Isotopy in PL-topology), 57Q25. arXiv math.GT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A map f : \|K\| → \|L\| between polyhedra is piecewise linear (PL) if there exists a simplicial subdivision K′ of K on which f is affine-linear on every simplex (equivalently, simplicial from some subdivision K′ to some L′).

**Problem.** Unlike piecewise-smooth maps (which fail to compose), PL maps form a well-behaved category whose isomorphisms—PL homeomorphisms—are invariant under subdivision and define PL isotopy cleanly.

**How the definition helps.** Permitting arbitrary domain refinement absorbs the intersection of target simplices with pulled-back simplices into a finer common subdivision, making composition of two PL maps automatically PL (our own).

**Wikipedia:** [Triangulation (topology)](https://en.wikipedia.org/wiki/Triangulation_%28topology%29). It says: “Those conditions ensure that subdivisions does not change the simplicial complex as a set or as a topological space. A map f : K → L between simplicial complexes is said to be piecewise linear if there is a refinement K′ of K such that f is piecewise linear on each simplex of K.”

**Sources:**

- Hudson, Piecewise Linear Topology (1969)

### Collapsible PL manifolds are automatically PL balls

**Remember:** Upgrading contractibility to simplicial collapsibility forces every collapsible PL n-manifold to be a PL n-ball.

*True by definition.* Rank \#10808. MSC 57Q30 (Engulfing), 57Q05. arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A simplicial complex is collapsible if a finite sequence of elementary free-face collapses reduces it to a single vertex (a strictly stronger condition than contractibility, failing for Zeeman's dunce hat and Bing's house).

**Problem.** By Whitehead's regular neighborhood theorem, every collapsible PL n-manifold is PL-isomorphic to the standard n-ball Dⁿ, powering engulfing and handle-cancellation proofs in PL topology.

**How the definition helps.** Expanding back from a single vertex step by step in a PL manifold thickens each elementary expansion into attaching a PL ball along a boundary (n−1)-ball, which preserves the PL n-ball inductively (our own).

**Wikipedia:** [Collapse (topology)](https://en.wikipedia.org/wiki/Collapse_%28topology%29). It says: “A simplicial complex that has a sequence of collapses leading to a point is called collapsible. Every collapsible complex is contractible, but the converse is not true. Any n-dimensional PL manifold that is collapsible is in fact piecewise-linearly isomorphic to an n-ball.”

**Sources:**

- Whitehead, Simplicial spaces, nuclei and m-groups (1939)

### Alexander coning equates topological sphere bundles with disk bundles

**Remember:** Coning boundary homeomorphisms gives BTop(D<sup>n+1</sup>) ≃ BTop(Sⁿ), equating topological sphere bundles with disk bundles.

*True by definition.* Rank \#10839. MSC 57Q50 (Microbundles and block bundles), 55R25. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A sphere bundle (or disk bundle) is a fiber bundle with fiber Sⁿ (or D<sup>n+1</sup>); relaxing local triviality to homotopy-equivalent sphere fibers defines a spherical fibration.

**Problem.** In TOP and PL, sphere bundles and disk bundles are equivalent (BTop(D<sup>n+1</sup>) ≃ BTop(Sⁿ)), and passing to spherical fibrations classifies stable normal data of Poincaré complexes via BG.

**How the definition helps.** Because Alexander's coning trick extends every homeomorphism of Sⁿ canonically to D<sup>n+1</sup>, radial coning turns transition functions of a sphere bundle directly into transition functions of the matching disk bundle (our own).

**Wikipedia:** [Sphere bundle](https://en.wikipedia.org/wiki/Sphere_bundle). It says: “From a topological perspective, there is no difference between sphere bundles and disk bundles: this is a consequence of the Alexander trick, which implies BTop(D<sup>n+1</sup>) ≃ BTop(Sⁿ). A spherical fibration, a generalization of the concept of a sphere bundle, is a fibration whose fibers are homotopy equivalent to spheres.”

**Sources:**

- Rourke &amp; Sanderson, Block bundles I (1968)

### Requiring PL-sphere vertex links defines combinatorial PL manifolds

**Remember:** Requiring every vertex link to be a PL (n−1)-sphere separates PL manifolds from arbitrary triangulated ones.

*Rules out counterexamples.* Rank \#12278. MSC 57Q15 (Triangulating manifolds), 57Q25. arXiv math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The link of a vertex in a simplicial complex consists of the simplices that miss the vertex but lie in a simplex containing it. A combinatorial n-manifold is a simplicial complex in which every vertex link is a PL (piecewise linear) (n−1)-sphere. A triangulated manifold asks only that the whole space be a topological manifold.

**Problem.** The vertex-link condition survives subdivision. Two PL homeomorphic finite closed combinatorial n-manifolds are related by finitely many Pachner moves, which swap two complementary parts of the boundary of an (n+1)-simplex.

**How the definition helps.** The vertex-link condition is local and survives subdivision, so PL manifolds become finite combinatorial objects for Pachner’s moves. It excludes the double suspension of the Poincaré sphere, a topological sphere by the theorem of Edwards and Cannon (our own detail). There the link of a suspension vertex is the single suspension of the Poincaré sphere, which is not a sphere.

**Wikipedia:** [Triangulation (topology)](https://en.wikipedia.org/wiki/Triangulation_%28topology%29), [Hauptvermutung](https://en.wikipedia.org/wiki/Hauptvermutung). It says: “Choosing a triangulation t: \|𝒮\| → S²X obtained via the suspension operation on triangulations the resulting simplicial complex is not a PL-manifold, because there is a vertex v such that link(v) is not a n−1 sphere.”

**Sources:**

- [Robert D. Edwards, Suspensions of homology spheres, arXiv:math/0610573 (2006)](https://arxiv.org/abs/math/0610573)

### Acyclic matchings collapse CW complexes in discrete Morse theory

**Remember:** An acyclic matching of cells with cofaces cancels matched pairs, leaving a homotopy-equivalent critical complex.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13079. MSC 57Q70 (Discrete Morse theory and related ideas in manifold topology), 55U05. arXiv math.AT, math.CO. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A matching on a CW complex is a set of disjoint pairs, each a cell and a coface one dimension up. The coface’s attaching map must cover the open lower cell homeomorphically, and unmatched cells are called critical. The matching is acyclic if the graph of arrows from cells to their codimension-one faces, with matched arrows reversed, has no directed cycle.

**Problem.** A finite CW complex X with an acyclic matching with n critical cells is homotopy equivalent to a CW complex with n cells. The Morse complex, built on the critical cells, has the same integer homology as X.

**How the definition helps.** Each matched pair can be collapsed away, because the coface covers the lower cell homeomorphically. Acyclicity gives an order in which to cancel all pairs, leaving only the critical cells. The discrete Morse theorem makes this a homotopy equivalence, and its boundary formula sums over gradient paths, which acyclicity keeps finite (our own explanation).

**nLab:** [discrete Morse theory](https://ncatlab.org/nlab/show/discrete+Morse+theory). It says: “The first axiom of the partial matching guarantees that one only divides by ±1, while the second axiom guarantees that no such path can go "backwards" from c′ up to c.”

**Sources:**

- [Robin Forman, Morse theory for cell complexes, Advances in Mathematics 134 (1998) 90–145](https://doi.org/10.1006/aima.1997.1650)

### The Pontryagin–Thom collapse reduces cobordism to homotopy of Thom spectra

**Remember:** Collapsing everything outside a tubular neighborhood sends embedded manifolds to maps into Thom spaces, making Ω<sub>n</sub> = π<sub>n</sub>(MO).

*Makes the theorem clean to state or prove.* Rank \#833. MSC 57R75 (O- and SO-cobordism), 55N22, 57Q20. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a closed n-manifold M embedded in S<sup>n+k</sup> with normal bundle ν, the Pontryagin–Thom collapse map S<sup>n+k</sup> → Th(ν) → MO(k) maps the tubular neighborhood onto the disk bundle and sends the entire exterior to the basepoint.

**Problem.** The Pontryagin–Thom construction induces an isomorphism between the unoriented cobordism group Ω<sup>O</sup><sub>n</sub> and the stable homotopy group π<sub>n</sub>(MO), and similarly for oriented and structured cobordism (Thom's theorem).

**How the definition helps.** Collapsing the exterior keeps only the normal bundle geometry, while transverse preimage of the zero section provides the exact inverse from homotopy classes back to cobordism classes (our own). Computing geometric manifold bordism reduces completely to algebraic homotopy theory.

**Wikipedia:** [Cobordism](https://en.wikipedia.org/wiki/Cobordism). It says: “Cobordism is a much coarser equivalence relation than diffeomorphism or homeomorphism of manifolds, and is significantly easier to study and compute.”

**Sources:**

- R. Thom, Quelques propriétés globales des variétés différentiables, Comment. Math. Helv. (1954)

### Simply connected h-cobordisms collapse to products in dim ≥ 5

**Remember:** A cobordism with homotopy-equivalence ends is a cylinder when π₁ = 1 and n ≥ 5, proving generalized Poincaré.

*Makes the theorem clean to state or prove.* Rank \#1270. MSC 57R80 (h- and s-cobordism), 57R60. arXiv math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An h-cobordism (W; M, N) is a compact (n+1)-manifold W with boundary M ⊔ N such that both inclusion maps M ↪︎ W and N ↪︎ W are homotopy equivalences.

**Problem.** Smale's h-cobordism theorem: every simply connected smooth h-cobordism of dimension n + 1 ≥ 6 is diffeomorphic to the product M × \[0, 1\], immediately implying the generalized Poincaré conjecture in dimensions ≥ 5.

**How the definition helps.** Removing two open balls from a homotopy n-sphere Σⁿ leaves a simply connected h-cobordism between two copies of Sⁿ⁻¹ (our own). Once it is a product Sⁿ⁻¹ × \[0, 1\], gluing back the two balls shows Σⁿ is a twisted sphere homeomorphic to Sⁿ (our own). The hard work is canceling all Morse handles via the Whitney trick.

**Wikipedia:** [H-cobordism](https://en.wikipedia.org/wiki/H-cobordism). It says: “an (n + 1)-dimensional cobordism W between n-dimensional manifolds M and N is an h-cobordism (the h stands for homotopy equivalence) if the inclusion maps M↪︎W and N↪︎W are homotopy equivalences.”

**Sources:**

- Stephen Smale, On the structure of manifolds, Amer. J. Math. 84 (1962), 387–399

### The splitting principle reduces all Chern class identities to line bundles

**Remember:** Pulling a complex bundle back along a cohomology-injective flag map splits it into lines, linearizing Chern rules.

*True by definition.* Rank \#1299. MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40, 55R20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A complex vector bundle E over a paracompact space X has Chern classes c<sub>i</sub>(E) in H<sup>2i</sup>(X; ℤ). They commute with pullback, c₀(E) = 1, c<sub>i</sub>(E) = 0 when i is larger than the rank of E, and the total class c = 1 + c₁ + c₂ + … satisfies c(E ⊕ F) = c(E) ⌣ c(F). A line bundle is a bundle of rank 1. The splitting principle says: for E of rank n there are a space Y and a map p : Y → X such that p<sup>\*</sup> is injective on integral cohomology and p<sup>\*</sup>E is a direct sum of line bundles L₁ ⊕ … ⊕ Lₙ. So c(p<sup>\*</sup>E) is the product of the factors 1 + x<sub>i</sub>, with x<sub>i</sub> = c₁(L<sub>i</sub>).

**Problem.** Suppose that both sides of an identity between Chern classes commute with pullback, and that the identity holds for all direct sums of line bundles. Then it holds for all complex vector bundles over paracompact spaces. For example, for E of rank n and a line bundle L, c₁(E ⊗ L) = c₁(E) + n·c₁(L).

**How the definition helps.** The two properties of p make the reduction formal. Pull both sides of the identity back along p. They become the two sides for p<sup>\*</sup>E, a sum of line bundles, so they are equal in the cohomology of Y. Since p<sup>\*</sup> is injective, they are equal on X. For the example, (L₁ ⊕ … ⊕ Lₙ) ⊗ L is the sum of the bundles L<sub>i</sub> ⊗ L, and c₁(L<sub>i</sub> ⊗ L) = x<sub>i</sub> + c₁(L). By the sum formula, the first Chern class of the sum is x₁ + … + xₙ + n·c₁(L) (our own example). The work is the construction of Y. Take the bundle P(E) of lines in the fibres of E. Over it, the pullback of E has a tautological line subbundle, and the Leray–Hirsch theorem shows that the pullback is injective on cohomology. Repeat with the quotient bundle.

**Wikipedia:** [Splitting principle](https://en.wikipedia.org/wiki/Splitting_principle). It says: “There exists a space Y = Fl(E), called the flag bundle associated to E, and a map p : Y → X such that the induced cohomology homomorphism p\*: H\*(X) → H\*(Y) is injective, and the pullback bundle p\*ξ : p\*E → Y breaks up as a direct sum of line bundles: p\*(E) = L₁ ⊕ L₂ ⊕ ⋯ ⊕ Lₙ.”

**Sources:**

- [R. Bott and L. W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4757-3951-0)
- [A. Hatcher, Vector Bundles and K-Theory, book in progress](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html)

### Strong Whitney embedding puts every smooth n-manifold inside ℝ<sup>2n</sup>

**Remember:** Generic projections hit ℝ<sup>2n+1</sup>, and Whitney's double-point disk trick cancels isolated self-intersections down to ℝ<sup>2n</sup>.

*Makes the theorem clean to state or prove.* Rank \#1328. MSC 57R40 (Embeddings in differential topology). arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A smooth embedding of an n-manifold M into ℝ<sup>N</sup> is a smooth immersion M → ℝ<sup>N</sup> that is a homeomorphism onto its image with the subspace topology.

**Problem.** Every smooth Hausdorff second-countable n-manifold (n ≥ 1) embeds smoothly into ℝ<sup>2n</sup>, and this linear bound is sharp for powers of two (strong Whitney embedding theorem).

**How the definition helps.** Secant-chord dimension counting easily embeds M into ℝ<sup>2n+1</sup> and immerses it into ℝ<sup>2n</sup> with isolated double points; pairing opposite-sign double points along an embedded Whitney 2-disk removes them all (our own). That cancellation device later powered Smale's h-cobordism theorem.

**Wikipedia:** [Whitney embedding theorem](https://en.wikipedia.org/wiki/Whitney_embedding_theorem). It says: “The strong Whitney embedding theorem states that any smooth real m-dimensional manifold (required also to be Hausdorff and second-countable) can be smoothly embedded in the real 2m-space, ℝ2m, if m &gt; 0.”

**Sources:**

- H. Whitney, The self-intersections of a smooth n-manifold in 2n-space, Ann. of Math. (1944)

### Surgery swaps S<sup>p</sup> × D<sup>q+1</sup> for D<sup>p+1</sup> × S<sup>q</sup> to simplify manifolds

**Remember:** Replacing S<sup>p</sup> × D<sup>q+1</sup> by D<sup>p+1</sup> × S<sup>q</sup> kills π<sub>p</sub> classes and mirrors attaching a smooth (p+1)-handle.

*True by definition.* Rank \#1713. MSC 57R65 (Surgery and handlebodies), 57R67. arXiv math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A p-surgery on an n-manifold M removes the interior of a framed embedded S<sup>p</sup> × D<sup>q+1</sup> (with p + q + 1 = n) and glues in D<sup>p+1</sup> × S<sup>q</sup> along their common boundary S<sup>p</sup> × S<sup>q</sup>.

**Problem.** Any cobordism between smooth manifolds decomposes into a sequence of elementary surgeries, and in dimensions ≥ 5 surgery theory reduces classifying manifolds in a homotopy type to algebraic L-groups.

**How the definition helps.** Replacing S<sup>p</sup> × D<sup>q+1</sup> by D<sup>p+1</sup> × S<sup>q</sup> is precisely the boundary effect of attaching a (p+1)-handle to M × \[0, 1\] (our own). By killing homotopy classes below the middle dimension, surgery converts a normal map into a homotopy equivalence iff the middle-dimensional Wall obstruction vanishes (our own).

**Wikipedia:** [Surgery theory](https://en.wikipedia.org/wiki/Surgery_theory). It says: “Surgery refers to cutting out parts of the manifold and replacing it with a part of another manifold, matching up along the cut or boundary. This is closely related to, but not identical with, handlebody decompositions.”

**Sources:**

- John Milnor, A procedure for killing homotopy groups of differentiable manifolds, Proc. Symp. Pure Math. 3 (1961), 39–55

### Principal G-bundles unify all associated vector bundles under one free action

**Remember:** A locally trivial free G-space P → X decouples bundle topology from fiber representation, generating every associated bundle.

*Makes the theorem clean to state or prove.* Rank \#1742. MSC 57R22 (Topology of vector bundles and fiber bundles), 55R10. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A principal G-bundle is a locally trivial fiber bundle π: P → X equipped with a continuous right action of a topological group G that preserves fibers and acts freely and transitively on each fiber.

**Problem.** Every representation ρ: G → GL(V) induces an associated vector bundle P ×<sub>G</sub> V → X, and a principal G-bundle is trivial if and only if it admits a global continuous section.

**How the definition helps.** Because G acts simply transitively on fibers, a single section s(x) canonically identifies every fiber with G via s(x)·g ↦ (x, g), and one connection on P induces connections on all associated bundles simultaneously (our own). Global twisting is captured purely by transition cocycles in G.

**Wikipedia:** [Principal bundle](https://en.wikipedia.org/wiki/Principal_bundle). It says: “In the mathematical area of topology, a principal bundle is a mathematical object that formalizes some of the essential features of the Cartesian product X×G of a topological space X with a group G, but without requiring a product structure.”

**Sources:**

- D. Husemoller, Fibre Bundles (1994)

### Framed cobordism identifies submanifolds with homotopy groups of spheres

**Remember:** Trivializing the normal bundle of an embedded submanifold makes framed cobordism classes biject with π<sub>n+k</sub>(S<sup>k</sup>).

*Makes the theorem clean to state or prove.* Rank \#1769. MSC 57R90 (Other types of cobordism), 55Q40. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A framed submanifold of ℝ<sup>n+k</sup> (or S<sup>n+k</sup>) is a closed smooth n-dimensional submanifold equipped with an explicit trivialization (framing) of its normal bundle.

**Problem.** Framed cobordism classes of n-dimensional framed submanifolds in S<sup>n+k</sup> correspond bijectively to the homotopy group π<sub>n+k</sub>(S<sup>k</sup>) (Pontryagin's theorem).

**How the definition helps.** A framing identifies the tubular neighborhood directly with M × ℝ<sup>k</sup>, so collapsing the complement lands straight in the k-sphere S<sup>k</sup>, while taking the regular preimage of a point with pulled-back frame inverts the map (our own). Computing low-dimensional homotopy groups of spheres becomes geometric cobordism.

**Wikipedia:** [Thom space](https://en.wikipedia.org/wiki/Thom_space). It says: “In mathematics, the Thom space, Thom complex, or Pontryagin–Thom construction (named after René Thom and Lev Pontryagin) of algebraic topology and differential topology is a topological space associated to a vector bundle, over any paracompact space.”

**Sources:**

- J. W. Milnor, Topology from the Differentiable Viewpoint (1965)

### Coarsening diffeomorphism to cobordism makes classification computable

**Remember:** Equating closed manifolds that together bound an (n+1)-manifold gives a ring computable via Thom spectra.

*Makes the theorem clean to state or prove.* Rank \#2082. MSC 57R75 (O- and SO-cobordism), 55N22. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Two closed smooth n-manifolds are unoriented cobordant if their disjoint union is the boundary of a compact smooth (n+1)-manifold. The cobordism classes form a graded ring, the unoriented cobordism ring, with disjoint union as sum and Cartesian product as product.

**Problem.** The unoriented cobordism ring is a polynomial ring over ℤ/2 with one generator in each positive degree not of the form 2ᵏ − 1 (Thom). A closed manifold bounds exactly when all its Stiefel–Whitney numbers, mod 2 characteristic numbers of its tangent bundle, vanish.

**How the definition helps.** The definition turns 'bounds' into 'represents zero', so the question becomes one about a ring (our own explanation). The Pontryagin–Thom construction identifies the graded groups with the homotopy groups of the unoriented Thom spectrum. Thom's computation of these groups gives the polynomial generators and shows that Stiefel–Whitney numbers detect zero.

**Wikipedia:** [Cobordism](https://en.wikipedia.org/wiki/Cobordism). It says: “The cobordism class \[M\] ∈ 𝔑ₙ of a closed unoriented n-dimensional manifold M is determined by the Stiefel–Whitney characteristic numbers of M”

**Sources:**

- [René Thom, Quelques propriétés globales des variétés différentiables, Commentarii Mathematici Helvetici 28 (1954) 17–86](https://doi.org/10.1007/BF02566923)

### Stiefel–Whitney axioms obstruct parallelizability of ℝPⁿ in two lines

**Remember:** Whitney's sum rule gives w(TℝPⁿ) = (1 + a)ⁿ⁺¹, so ℝPⁿ can be parallelizable only when n + 1 is a power of 2.

*True by definition. Confidence: medium.* Rank \#2104. MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40, 57R25. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A real vector bundle E over a space X is a family of real vector spaces, one over each point, that is locally a product. Its Stiefel–Whitney classes w<sub>i</sub>(E) lie in Hⁱ(X; ℤ/2), for i ≥ 0. On paracompact spaces four rules determine them. First, w₀(E) = 1, and w<sub>i</sub>(E) = 0 when i is larger than the rank of E. Second, w<sub>i</sub>(f<sup>\*</sup>E) = f<sup>\*</sup>w<sub>i</sub>(E) for the pullback along a map f. Third, the total class w = 1 + w₁ + w₂ + … satisfies the Whitney sum formula w(E ⊕ F) = w(E) ⌣ w(F). Fourth, w₁ of the tautological line bundle over ℝP¹, the open Möbius band, is not zero.

**Problem.** Let a be the nonzero element of H¹(ℝPⁿ; ℤ/2). The total Stiefel–Whitney class of the tangent bundle of ℝPⁿ is (1 + a)ⁿ⁺¹. So if the tangent bundle of ℝPⁿ is trivial, then n + 1 is a power of 2. For example, the total classes for ℝP² and ℝP⁴ are 1 + a + a² and 1 + a + a⁴, so their tangent bundles are not trivial.

**How the definition helps.** The sum formula turns one isomorphism of bundles into a product of classes. The tangent bundle T plus a trivial line bundle is isomorphic to the sum of n + 1 copies of the tautological line bundle L, because a tangent vector at a line ℓ is a linear map from ℓ to its orthogonal complement. The rules give w(L) = 1 + a and w = 1 for a trivial bundle, so w(T) = (1 + a)ⁿ⁺¹. In H<sup>\*</sup>(ℝPⁿ; ℤ/2), the polynomials in a modulo aⁿ⁺¹, this is 1 exactly when the binomial coefficients of n + 1, except the two at the ends, are all even. That holds exactly when n + 1 is a power of 2 (our own account). The work is the existence of the classes and the cohomology ring of ℝPⁿ. The converse fails: by a much deeper theorem, only ℝP¹, ℝP³ and ℝP⁷ have trivial tangent bundles.

**Wikipedia:** [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “Whitney product formula: w(E⊕F) = w(E) ⌣ w(F), that is, the Whitney class of a direct sum is the cup product of the summands' classes.”

**Sources:**

- [J. W. Milnor and J. D. Stasheff, Characteristic Classes, Annals of Mathematics Studies 76, Princeton University Press, 1974](https://doi.org/10.1515/9781400881826)

### Thom spaces turn vector bundles into spaces shifting reduced cohomology

**Remember:** Collapsing the unit sphere bundle of a rank-k bundle to a point makes cupping with the Thom class a degree-k isomorphism.

*Makes the theorem clean to state or prove.* Rank \#2126. MSC 57R22 (Topology of vector bundles and fiber bundles), 55R25. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Thom space Th(E) of a rank-k real vector bundle E → B with inner product is the quotient D(E)/S(E) of its unit disk bundle by its unit sphere bundle.

**Problem.** For an oriented rank-k bundle E → B, cupping with the Thom class u ∈ H<sup>k</sup>(Th(E); ℤ) yields the Thom isomorphism H<sup>i</sup>(B; ℤ) ≅ H̃<sup>i+k</sup>(Th(E); ℤ) for all i.

**How the definition helps.** Collapsing S(E) turns each fiber into a pointed k-sphere where u restricts to the orientation generator, so Mayer–Vietoris over trivializing charts promotes the fiber isomorphism globally (our own). The same space later becomes the target of the Pontryagin–Thom cobordism collapse.

**Wikipedia:** [Thom space](https://en.wikipedia.org/wiki/Thom_space). It says: “In mathematics, the Thom space, Thom complex, or Pontryagin–Thom construction (named after René Thom and Lev Pontryagin) of algebraic topology and differential topology is a topological space associated to a vector bundle, over any paracompact space.”

**Sources:**

- J. W. Milnor and J. D. Stasheff, Characteristic Classes (1974)

### Handle decompositions give smooth manifolds a CW-like building grammar

**Remember:** Thickening i-cells into smooth i-handles D<sup>i</sup> × D<sup>m−i</sup> lets Morse theory build and simplify every manifold by handle moves.

*Makes the theorem clean to state or prove.* Rank \#2147. MSC 57R65 (Surgery and handlebodies), 57R70. arXiv math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An i-handle on an m-manifold with boundary is a copy of D<sup>i</sup> × D<sup>m−i</sup> attached smoothly along S<sup>i−1</sup> × D<sup>m−i</sup> ⊂ ∂M; a handle decomposition builds M from the empty set by attaching finitely many handles.

**Problem.** Every compact smooth manifold admits a handle decomposition, and complementary i- and (i+1)-handles whose belt and attaching spheres meet transversely once cancel cleanly (Smale handle cancellation).

**How the definition helps.** Replacing singular CW cells with thickened smooth products keeps every intermediate stage a smooth manifold with boundary, so isotopy of attaching spheres and handle cancellation simplify topology algebraically (our own). Handle calculus is the engine behind h-cobordism and Kirby calculus.

**Wikipedia:** [Handle decomposition](https://en.wikipedia.org/wiki/Handle_decomposition). It says: “A handle decomposition is to a manifold what a CW-decomposition is to a topological space—in many regards the purpose of a handle decomposition is to have a language analogous to CW-complexes, but adapted to the world of smooth manifolds. Thus an i-handle is the smooth analogue of an i-cell.”

**Sources:**

- J. W. Milnor, Lectures on the h-Cobordism Theorem (1965)

### Two-dimensional topological field theories are commutative Frobenius algebras

**Remember:** A symmetric monoidal functor 2Cob → Vect turns pants and caps directly into a commutative Frobenius algebra.

*Makes the theorem clean to state or prove.* Rank \#3028. MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18M05. arXiv math.QA, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A two-dimensional topological field theory (2d TQFT) is a symmetric monoidal functor Z from 2Cob to vector spaces. The objects of 2Cob are unions of circles, its morphisms are oriented surfaces between them, and Z turns disjoint union into tensor product. A commutative Frobenius algebra is a finite-dimensional commutative algebra with a linear trace ε to the field such that the pairing ε(ab) is nondegenerate.

**Problem.** Two-dimensional TQFTs are equivalent to commutative Frobenius algebras. The equivalence sends Z to Z(S¹) with the product from the pair of pants and the trace from the cap.

**How the definition helps.** In 2Cob the circle is itself a commutative Frobenius algebra, with the pair of pants as product and the cap as trace. Abrams proved that 2Cob is generated by the circle with these operations, subject exactly to the commutative Frobenius algebra relations. So a symmetric monoidal functor from 2Cob is the same as the commutative Frobenius algebra Z(S¹) (our own explanation). The relations make the value independent of how a surface is cut into pieces.

**nLab:** [Frobenius algebra](https://ncatlab.org/nlab/show/Frobenius+algebra), [functorial field theory](https://ncatlab.org/nlab/show/functorial+field+theory). It says: “The PROP for commutative Frobenius algebras is 2Cob, as noted by many people and formally proved in Abrams (1996).”

**Sources:**

- [Lowell Abrams, Two-dimensional topological quantum field theories and Frobenius algebras, J. Knot Theory Ramifications 5 (1996) 569–587](https://doi.org/10.1142/S0218216596000333)
- [Joachim Kock, Frobenius Algebras and 2D Topological Quantum Field Theories, Cambridge University Press (2004)](http://mat.uab.cat/~kock/TQFT.html)

### Lagrangian submanifolds model symplectic neighborhoods as cotangent bundles

**Remember:** Half-dimensional submanifolds where ω vanishes pair their tangent and normal bundles, modeling surroundings as T\*L.

*Makes the theorem clean to state or prove.* Rank \#3066. MSC 57R17 (Symplectic and contact topology in high or arbitrary dimension), 53D12. arXiv math.SG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Lagrangian submanifold L of a 2n-dimensional symplectic manifold (M, ω) is an n-dimensional submanifold on which the pullback of ω vanishes identically.

**Problem.** Every compact Lagrangian submanifold L has a tubular neighborhood in (M, ω) symplectomorphic to a neighborhood of the zero section in its cotangent bundle T\*L (Weinstein's Lagrangian neighborhood theorem).

**How the definition helps.** Because ω vanishes on TL and is nondegenerate on TM, it identifies the normal bundle TM/TL canonically with T\*L; Moser's trick then matches the two symplectic forms near L (our own). Nearby Lagrangians become graphs of closed 1-forms, reducing intersections to critical points.

**Wikipedia:** [Symplectic manifold](https://en.wikipedia.org/wiki/Symplectic_manifold). It says: “In differential geometry, a symplectic manifold is a smooth manifold, M, equipped with a closed nondegenerate differential 2-form, ω, called the symplectic form. Symplectic manifolds arise naturally in abstract formulations of classical mechanics and analytical mechanics as the cotangent bundles of manifolds.”

**Sources:**

- A. Weinstein, Symplectic manifolds and their Lagrangian submanifolds, Adv. Math. (1971)

### Clutching functions classify vector bundles over Sⁿ by π<sub>n−1</sub>(GL)

**Remember:** Trivializing a bundle on both hemispheres of Sⁿ reduces bundle classification to equator maps in π<sub>n−1</sub>(GL).

*True by definition.* Rank \#3100. MSC 57R22 (Topology of vector bundles and fiber bundles), 55R10, 55R25. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A clutching function for a rank-k vector bundle over Sⁿ is a continuous map f: S<sup>n−1</sup> → GL(k) used to glue trivial bundles Dⁿ\_+ × F<sup>k</sup> and Dⁿ\_− × F<sup>k</sup> along their common equator S<sup>n−1</sup>.

**Problem.** Isomorphism classes of rank-k complex (or oriented real) vector bundles over Sⁿ correspond bijectively to homotopy classes in π<sub>n−1</sub>(U(k)) (or π<sub>n−1</sub>(SO(k))).

**How the definition helps.** Because the upper and lower hemispheres are contractible, every bundle is trivial on each half, so all topological twisting lives purely in the equator transition map up to homotopy (our own). This directly feeds Bott periodicity into sphere bundle classification.

**Wikipedia:** [Clutching construction](https://en.wikipedia.org/wiki/Clutching_construction). It says: “In topology, a branch of mathematics, the clutching construction is a way of constructing fiber bundles, particularly vector bundles on spheres.”

**Sources:**

- A. Hatcher, Vector Bundles and K-Theory (2017)

### Exotic spheres separate homeomorphism from diffeomorphism in dim ≥ 7

**Remember:** Distinguishing topological from smooth spheres shows why the generalized Poincaré theorem yields homeomorphism only.

*Rules out counterexamples.* Rank \#3135. MSC 57R60 (Homotopy spheres, Poincaré conjecture), 57R55. arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A homeomorphism is a continuous bijection with continuous inverse, while a diffeomorphism must be smooth both ways. An exotic n-sphere is a smooth manifold that is homeomorphic to Sⁿ but not diffeomorphic to it.

**Problem.** Every homotopy n-sphere, a closed n-manifold with the homotopy type of the n-sphere, is homeomorphic to the n-sphere.

**How the definition helps.** Milnor's exotic 7-spheres are homotopy spheres that are not diffeomorphic to S⁷, so they rule out a smooth conclusion. They are still homeomorphic to S⁷, as the topological statement says.

**Wikipedia:** [Exotic sphere](https://en.wikipedia.org/wiki/Exotic_sphere), [Homotopy sphere](https://en.wikipedia.org/wiki/Homotopy_sphere). It says: “At first, I thought I'd found a counterexample to the generalized Poincaré conjecture in dimension seven. But careful study showed that the manifold really was homeomorphic to S⁷.”

**Sources:**

- [J. Milnor, On manifolds homeomorphic to the 7-sphere, Annals of Mathematics 64 (1956) 399–405](https://doi.org/10.2307/1969983)
- [M. Kervaire and J. Milnor, Groups of homotopy spheres I, Annals of Mathematics 77 (1963) 504–537](https://doi.org/10.2307/1970128)

### The Morse–Smale complex makes the Morse inequalities immediate

**Remember:** Index-k critical points and signed flow lines form a chain complex computing H\_\*(M) and bounding Betti numbers.

*True by definition.* Rank \#3910. MSC 57R70 (Critical points and critical submanifolds in differential topology), 58E05. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Morse function is a smooth function whose critical points all have invertible Hessian, and the index of a critical point counts negative Hessian eigenvalues. Over a field, its Morse complex on a closed manifold has one basis vector in degree k for each index-k critical point. The differential counts, with signs, the downward gradient flow lines of a generic metric between critical points whose indices differ by one.

**Problem.** For a Morse function on a closed manifold, the number of index-k critical points is at least the k-th Betti number.

**How the definition helps.** Degree-k homology is a quotient of a subspace of the degree-k chains, so its dimension is at most the number of index-k critical points (our own argument). The Morse homology theorem identifies it with singular homology.

**Wikipedia:** [Morse homology](https://en.wikipedia.org/wiki/Morse_homology). It says: “From the fact that the Morse homology is isomorphic to the singular homology, the Morse inequalities follow by considering the number of generators”

**Paper or page:** [Witten Deformation and Its Application toward Morse Inequalities](https://arxiv.org/abs/1710.09579v1). It says: “Let M be a closed smooth n-dimensional manifold. Suppose f ∈ C∞(M) is a Morse function. Then we have Weak Morse Inequalities: for each 0 ≤ q ≤ n, b<sub>q</sub> ≤ m<sub>q</sub>”

**Sources:**

- [Edward Witten, Supersymmetry and Morse theory (1982), pp. 661–692](https://doi.org/10.4310/jdg/1214437492)

### Maximally non-integrable hyperplanes make contact structures locally rigid

**Remember:** Requiring α ∧ (dα)ⁿ ≠ 0 makes contact distributions maximally twisted, yielding both local Darboux forms and Gray stability.

*Makes the theorem clean to state or prove.* Rank \#3944. MSC 57R17 (Symplectic and contact topology in high or arbitrary dimension), 53D10. arXiv math.SG, math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A contact structure on a (2n+1)-manifold M is a smooth hyperplane distribution ξ ⊂ TM locally given as ker α for a 1-form α satisfying α ∧ (dα)ⁿ ≠ 0 everywhere.

**Problem.** Every contact manifold is locally contactomorphic to the standard form dz − ∑ y<sub>i</sub> dx<sub>i</sub>, and any smooth family of contact structures on a closed manifold is induced by an ambient isotopy (Gray's stability theorem).

**How the definition helps.** Maximal nondegeneracy of dα on ξ lets Moser's path method solve uniquely for a contact isotopy absorbing any smooth deformation of ξ (our own). The global classification of tight versus overtwisted structures remains genuinely subtle.

**Wikipedia:** [Contact geometry](https://en.wikipedia.org/wiki/Contact_geometry). It says: “In mathematics, contact geometry is the study of a geometric structure on smooth manifolds given by a hyperplane distribution in the tangent bundle satisfying a condition called 'complete non-integrability'. Equivalently, such a distribution may be given (at least locally) as the kernel of a differential one-form, and the non-integrability condition translates into a maximal non-degeneracy condition on the form.”

**Sources:**

- H. Geiges, An Introduction to Contact Topology (2008)

### Transverse intersection numbers turn cup products into signed point counts

**Remember:** Perturbing complementary submanifolds to meet transversely turns cup products into signed point counts.

*Makes the theorem clean to state or prove.* Rank \#3981. MSC 57R19 (Algebraic topology on manifolds and differential topology), 57R35. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For closed oriented submanifolds A and B of complementary dimensions meeting transversely in an oriented manifold M, the intersection number I(A, B) is the sum of signs ±1 according to whether T<sub>pA</sub> ⊕ T<sub>pB</sub> matches or reverses the orientation of T<sub>pM</sub>.

**Problem.** The intersection number I(A, B) depends only on the homology classes \[A\] and \[B\] and equals the Poincaré-dual cup product ⟨PD(A) ⌣ PD(B), \[M\]⟩.

**How the definition helps.** Transversality isolates intersections into finitely many signed points, and a transverse homotopy traces a compact 1-manifold whose boundary endpoints cancel in opposite-sign pairs (our own). Computing topological cup products reduces to counting geometric crossings.

**Wikipedia:** [Intersection number](https://en.wikipedia.org/wiki/Intersection_number). It says: “In mathematics, and especially in algebraic geometry, the intersection number generalizes the intuitive notion of counting the number of times two curves intersect to higher dimensions, multiple (more than 2) curves, and accounting properly for tangency.”

**Sources:**

- V. Guillemin and A. Pollack, Differential Topology (1974)

### Regular homotopy turns sphere eversion into a bundle-homotopy calculation

**Remember:** Allowing self-intersections with injective differentials turns sphere eversion into π₂(SO(3)) = 0.

*Makes the theorem clean to state or prove.* Rank \#4015. MSC 57R42 (Immersions in differential topology). arXiv math.GT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A regular homotopy between two immersions f₀, f₁: M → N is a smooth homotopy f<sub>t</sub>: M → N through immersions whose differentials df<sub>t</sub> vary continuously.

**Problem.** The standard embedding S² ↪︎ ℝ³ is regularly homotopic to its antipodal reflection (sphere eversion), because regular homotopy classes of immersions M → N (dim M &lt; dim N) biject with bundle monomorphisms TM → TN (Smale–Hirsch theorem).

**How the definition helps.** Relaxing embeddings to immersions removes global non-intersection constraints, so the derivative map induces a weak homotopy equivalence to linear frame maps; since π₂(SO(3)) = 0, the standard and inverted frames connect (our own). The hard work is Smale's covering-homotopy proof for immersion spaces.

**Wikipedia:** [Sphere eversion](https://en.wikipedia.org/wiki/Sphere_eversion). It says: “More precisely, let f:S2→ℝ3 be the standard embedding; then there is a regular homotopy of immersions ft:S2→ℝ3 such that f0=f and f1=−f.”

**Sources:**

- S. Smale, A classification of immersions of the two-sphere, Trans. AMS (1959)

### Jet bundles turn generic singularity avoidance into ordinary transversality

**Remember:** Packaging k-th Taylor polynomials into jet manifolds turns higher-derivative avoidance into transversality.

*Makes the theorem clean to state or prove.* Rank \#4047. MSC 57R45 (Singularities of differentiable mappings in differential topology), 58A20. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The k-jet bundle J<sup>k</sup>(M, N) is the smooth manifold of equivalence classes of smooth map germs M → N that share the same Taylor polynomial of degree k in local coordinates, with the k-jet extension j<sup>k</sup> f: M → J<sup>k</sup>(M, N).

**Problem.** For any smooth submanifold W ⊂ J<sup>k</sup>(M, N), the set of smooth maps f: M → N whose k-jet extension j<sup>k</sup> f is transverse to W is residual in C<sup>∞</sup>(M, N) (Thom transversality theorem).

**How the definition helps.** Lifting a map f to j<sup>k</sup> f turns complicated conditions on partial derivatives into a single submanifold W inside a finite-dimensional manifold, where ordinary parametric transversality applies (our own). Morse density, Whitney immersions, and Boardman strata all fall out at once.

**Wikipedia:** [Jet bundle](https://en.wikipedia.org/wiki/Jet_bundle). It says: “In differential topology, the jet bundle is a certain construction that makes a new smooth fiber bundle out of a given smooth fiber bundle. Jets may also be seen as the coordinate free versions of Taylor expansions.”

**Sources:**

- M. Golubitsky and V. Guillemin, Stable Mappings and Their Singularities (1973)

### Ambient isotopy extension lifts submanifold deformations to global diffeotopies

**Remember:** Extending the velocity field of a compact submanifold's isotopy by a bump function integrates into a global diffeotopy.

*Makes the theorem clean to state or prove.* Rank \#4070. MSC 57R52 (Isotopy in differential topology), 57R40. arXiv math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An ambient isotopy (diffeotopy) of M is a smooth 1-parameter family of diffeomorphisms F<sub>t</sub>: M → M starting at F₀ = Id, extending a smooth isotopy of embeddings g<sub>t</sub>: N → M when F<sub>t</sub> ∘ g₀ = g<sub>t</sub>.

**Problem.** Every smooth isotopy of a compact submanifold N inside a manifold M without boundary extends to a compactly supported ambient isotopy of M (Thom–Palais isotopy extension theorem).

**How the definition helps.** Differentiating g<sub>t</sub> gives a time-dependent vector field along the moving submanifold; multiplying a local extension by a compactly supported bump function makes its flow complete and ambient (our own). Submanifold deformations therefore preserve all external ambient topology.

**Wikipedia:** [Ambient isotopy](https://en.wikipedia.org/wiki/Ambient_isotopy). It says: “More precisely, let N and M be manifolds and g and h be embeddings of N in M. A continuous map F:M×\[0,1\]→M is defined to be an ambient isotopy taking g to h if each Ft:M→M,Ft(⋅)=F(⋅,t) is a homeomorphism from M to itself, F0 is the identity map and F1∘g=h.”

**Sources:**

- M. W. Hirsch, Differential Topology (1976)

### Homotopy spheres modulo h-cobordism form a finite abelian group Θ<sub>n</sub>

**Remember:** Homotopy n-spheres under connected sum modulo h-cobordism form a finite abelian group Θ<sub>n</sub> of exotic spheres.

*Makes the theorem clean to state or prove.* Rank \#4758. MSC 57R60 (Homotopy spheres, Poincaré conjecture), 57R80. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An oriented homotopy n-sphere is a closed oriented smooth manifold homotopy equivalent to Sⁿ. An h-cobordism is a compact oriented cobordism whose two boundary inclusions are homotopy equivalences. The set Θₙ consists of the oriented homotopy n-spheres up to h-cobordism, with connected sum as the operation.

**Problem.** Kervaire and Milnor showed that Θₙ is a finite abelian group for every n ≠ 3. For example, Θ₇ has order 28, so there are 28 oriented smooth structures on the 7-sphere.

**How the definition helps.** Up to h-cobordism, M \# (−M) is the standard sphere, so connected sum has inverses and Θₙ is a group (our own explanation). Kervaire and Milnor proved finiteness and computed that Θ₇ has order 28. In dimension seven, the h-cobordism theorem turns h-cobordism classes into oriented diffeomorphism classes.

**Wikipedia:** [Exotic sphere](https://en.wikipedia.org/wiki/Exotic_sphere). It says: “Provided n ≠ 4, this monoid is a group and is isomorphic to the group Θₙ of h-cobordism classes of oriented homotopy n-spheres, which is finite and abelian.”

**Sources:**

- [Michel A. Kervaire and John W. Milnor, Groups of homotopy spheres I, Annals of Mathematics 77 (1963) 504–537](https://doi.org/10.2307/1970128)

### Almost complex structures isolate topological obstructions to complex manifolds

**Remember:** Asking only for a smooth tangent endomorphism J with J² = −I isolates the purely topological data of complex structure.

*Makes the theorem clean to state or prove.* Rank \#4788. MSC 57R15 (Specialized structures on manifolds (spin manifolds, framed manifolds, etc.)), 32Q60. arXiv math.DG, math.SG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An almost complex structure on a smooth 2n-manifold M is a smooth bundle endomorphism J: TM → TM satisfying J² = −Id, giving each tangent space a complex vector space structure.

**Problem.** Every almost complex manifold has canonical Chern classes and admits a complex manifold structure precisely when its Nijenhuis torsion tensor vanishes (Newlander–Nirenberg theorem).

**How the definition helps.** Dropping holomorphic chart compatibility leaves a purely bundle-theoretic reduction from GL(2n, ℝ) to GL(n, ℂ), so characteristic classes and homotopy theory immediately detect obstructions (our own). Recovering true holomorphic coordinates requires the deep PDE analysis of Newlander–Nirenberg.

**Wikipedia:** [Almost complex manifold](https://en.wikipedia.org/wiki/Almost_complex_manifold). It says: “In mathematics, an almost complex manifold is a smooth manifold equipped with a smooth linear complex structure on each tangent space. Every complex manifold is an almost complex manifold, but there are almost complex manifolds that are not complex manifolds.”

**Sources:**

- D. McDuff and D. Salamon, Introduction to Symplectic Topology (2017)

### Chern–Weil curvature forces real Chern classes of flat bundles to vanish

**Remember:** Representing real Chern classes by polynomials in connection curvature makes flat bundles (Ω = 0) drop them at once.

*True by definition.* Rank \#4824. MSC 57R20 (Characteristic classes and numbers in differential topology), 53C05. arXiv math.DG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a smooth complex vector bundle whose connection has curvature Ω, the coefficient of tʲ in det(I + itΩ/2π) represents the jth real Chern class. A connection is flat if Ω vanishes everywhere.

**Problem.** Every positive-degree real Chern class of a bundle with a flat connection vanishes.

**How the definition helps.** If Ω = 0 the determinant is 1, so every positive-degree coefficient is zero. The work is in showing that these forms represent the real Chern classes for every connection. The argument says nothing about integral torsion classes.

**Wikipedia:** [Chern class](https://en.wikipedia.org/wiki/Chern_class). It says: “This is evinced by the fact that a trivial bundle always admits a flat connection.”

**Sources:**

- [Chern, S.-S. (1946). Characteristic classes of Hermitian manifolds. Annals of Mathematics 47(1), 85–121.](https://doi.org/10.2307/1969037)

### Genera reduce Hirzebruch's signature theorem to projective spaces

**Remember:** Treating signature and L-genus as ring maps on Ω<sup>SO</sup> reduces proving σ(M) = L(M) to checking generators ℂP<sup>2k</sup>.

*True by definition.* Rank \#5568. MSC 57R20 (Characteristic classes and numbers in differential topology), 55N22, 58J20. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A genus is a ring homomorphism from the oriented cobordism ring Ω<sup>SO</sup> to a ring. The L-genus is the genus with characteristic power series x/tanh x, so its value on M⁴ⁿ is ⟨Lₙ(p₁, …, pₙ), \[M\]⟩ in the Pontryagin classes.

**Problem.** For a closed oriented smooth 4n-manifold M, the signature of its intersection form on H²ⁿ(M; ℚ) equals the L-genus ⟨Lₙ(p₁(M), …, pₙ(M)), \[M\]⟩. This is Hirzebruch's signature theorem.

**How the definition helps.** Signature and L-genus are both ring homomorphisms Ω<sup>SO</sup> ⊗ ℚ → ℚ, so they agree once they agree on generators. On ℂP²ⁱ both equal 1, because x²ⁱ has coefficient 1 in (x/tanh x)²ⁱ⁺¹ (our own). The work moves into Thom's theorem that Ω<sup>SO</sup> ⊗ ℚ is the polynomial ring on the classes of ℂP²ⁱ. It also moves into showing that the signature is a cobordism invariant and multiplicative.

**Wikipedia:** [Hirzebruch signature theorem](https://en.wikipedia.org/wiki/Hirzebruch_signature_theorem). It says: “it is enough to verify that σ(ℙ²ⁱ) = 1 = ⟨Lᵢ(p₁(ℙ²ⁱ), …, pₙ(ℙ²ⁱ)), \[ℙ²ⁱ\]⟩ for all i.”

**Sources:**

- [Friedrich Hirzebruch, Topological Methods in Algebraic Geometry, Classics in Mathematics, Springer (1995 reprint of the 3rd edition, first German edition 1956)](https://en.wikipedia.org/wiki/Hirzebruch_signature_theorem)

### The determinant line makes w₁ the exact obstruction to orientability

**Remember:** Defining w₁ as the classifying class of the determinant line bundle ∧ⁿE makes orientability equivalent to w₁ = 0.

*True by definition.* Rank \#5603. MSC 57R20 (Characteristic classes and numbers in differential topology), 55R25. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a real rank-n bundle E over a CW complex X, the determinant line is the top exterior power ∧ⁿE. The first Stiefel–Whitney class w₁(E) in H¹(X; ℤ/2) classifies this line bundle, so it is zero exactly when the line is trivial. An orientation of E is the same as an orientation of ∧ⁿE.

**Problem.** A real vector bundle E is orientable exactly when w₁(E) = 0.

**How the definition helps.** An orientation of E is the same as an orientation of ∧ⁿE, and a line bundle is orientable exactly when it is trivial. With a bundle metric, the positive unit vectors give a nowhere-zero section, and conversely a trivialization orients the line (our own argument). So E is orientable exactly when ∧ⁿE is trivial, that is, when w₁(E) = 0.

**Wikipedia:** [Orientation of a vector bundle](https://en.wikipedia.org/wiki/Orientation_of_a_vector_bundle), [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “To give an orientation to a real vector bundle E of rank n is to give an orientation to the (real) determinant bundle det E = ∧ⁿE of E.”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### Cohomological Stiefel–Whitney numbers vanish on smooth boundaries

**Remember:** Evaluating Stiefel–Whitney products on the mod-2 fundamental class makes Stokes-type boundary vanishing immediate.

*True by definition.* Rank \#6313. MSC 57R20 (Characteristic classes and numbers in differential topology), 57R75. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let M be a closed smooth n-manifold with mod 2 fundamental class \[M\]. A Stiefel–Whitney number of M evaluates on \[M\] a product, of total degree n, of Stiefel–Whitney classes of TM.

**Problem.** If M is the boundary of a compact smooth manifold W, then every Stiefel–Whitney number of M is zero.

**How the definition helps.** Along M, the tangent bundle of W is TM plus a trivial line, so the classes of TM are restrictions of classes of W (our own proof). The fundamental class of M bounds the relative fundamental class of W, so it maps to zero in W. Naturality of evaluation then gives zero.

**nLab:** [Stiefel-Whitney number](https://ncatlab.org/nlab/show/Stiefel-Whitney+number). It says: “All Stiefel-Whitney numbers of the boundary of a compact smooth manifold vanish.”

**Sources:**

- [John W. Milnor and James D. Stasheff, Characteristic Classes (1974)](https://press.princeton.edu/books/paperback/9780691081229/characteristic-classes)
- [René Thom, Quelques propriétés globales des variétés différentiables (1954), pp. 17–86 (the converse)](https://doi.org/10.1007/BF02566923)

### Left-right stability classifies generic smooth singularities into normal forms

**Remember:** Calling a map stable when nearby maps match it after source and target diffeomorphisms singles out folds and cusps.

*Makes the theorem clean to state or prove.* Rank \#6344. MSC 57R45 (Singularities of differentiable mappings in differential topology), 58K05. arXiv math.GT, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A smooth map f: M → N is stable if every sufficiently C<sup>∞</sup>-close map g is left-right equivalent to f, meaning g = ψ ∘ f ∘ φ⁻¹ for diffeomorphisms φ of M and ψ of N.

**Problem.** Stable maps between surfaces are dense and have only folds and cusps as local singularities (Whitney's theorem), and Mather proved stability is equivalent to infinitesimal stability via jet transversality.

**How the definition helps.** Focusing on maps whose diffeomorphism orbit is open immediately discards fragile degeneracies and reduces local geometry to a finite list of polynomial normal forms (our own). Mather's hard analytical work proves that linearized infinitesimal stability integrates to genuine stability.

**Wikipedia:** [Singularity theory](https://en.wikipedia.org/wiki/Singularity_theory). It says: “Vladimir Arnold defines the main goal of singularity theory as describing how objects depend on parameters, particularly in cases where the properties undergo sudden change under a small variation of the parameters.”

**Sources:**

- H. Whitney, On singularities of mappings of Euclidean spaces I, Ann. of Math. (1955)

### Flow Lie derivatives make zero derivative mean invariance under the flow

**Remember:** Defining L<sub>X</sub> T as the t = 0 derivative of flow pullback φ<sub>t</sub>\*T makes L<sub>X</sub> T = 0 equivalent to flow invariance.

*True by definition. Confidence: medium.* Rank \#7293. MSC 57R25 (Vector fields, frame fields in differential topology), 37C10. arXiv math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let X be a vector field with flow φₜ, and let T be a tensor field. The Lie derivative of T along X is the derivative at t = 0 of the pullback φₜ\*T. It is the rate at which T changes under the flow.

**Problem.** Let X be a complete vector field. If the Lie derivative of T along X is zero, then every flow map φₜ preserves T.

**How the definition helps.** By the flow law φₜ₊ₛ\*T = φₜ\*(φₛ\*T), the derivative of φₜ\*T at any time t is φₜ\* of the Lie derivative (our own proof). If the Lie derivative is zero, φₜ\*T is constant in t, so it equals φ₀\*T = T.

**Wikipedia:** [Lie derivative](https://en.wikipedia.org/wiki/Lie_derivative). It says: “The Lie derivative is the speed with which the tensor field changes under the space deformation caused by the flow.”

**Sources:** none listed.

### Multiplicative sequences make characteristic genera multiply on products

**Remember:** Building a genus from a power series Q(z) applied to Pontryagin roots makes it multiply on manifold products.

*True by definition.* Rank \#7324. MSC 57R75 (O- and SO-cobordism), 57R20, 55N22. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let Q be a rational power series with constant term 1. Its multiplicative sequence assigns to a real vector bundle the class ∏Q(zⱼ), where the total rational Pontryagin class is written formally as ∏(1+zⱼ). The genus of a closed oriented manifold is the top-degree part of this class for its tangent bundle, evaluated on the fundamental class.

**Problem.** The genus defined by a multiplicative sequence is multiplicative on products of manifolds. It vanishes on oriented boundaries.

**How the definition helps.** The class ∏Q(zⱼ) turns a direct sum of bundles into a product of classes, because a sum has the formal factors of both summands. The tangent bundle of M × N is the sum of the pulled-back tangent bundles, so its class is the product of their classes. Only the top-degree parts pair with \[M × N\] = \[M\] × \[N\], so the genus values multiply. On a boundary ∂W the class extends over W, and every class from W pairs to zero with \[∂W\] (our own calculation).

**Wikipedia:** [Genus of a multiplicative sequence](https://en.wikipedia.org/wiki/Genus_of_a_multiplicative_sequence). It says: “The conditions on Φ can be rephrased as saying that Φ is a ring homomorphism from the cobordism ring of manifolds (with additional structure) to another ring.”

**Sources:** none listed.

### Complexification defines Pontryagin classes directly from Chern classes

**Remember:** Setting p<sub>k</sub>(E) = (−1)<sup>k</sup> c<sub>2k</sub>(E ⊗ ℂ) derives real bundle stability and naturality straight from Chern classes.

*True by definition.* Rank \#8409. MSC 57R20 (Characteristic classes and numbers in differential topology), 55R40. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Pontryagin class pₖ(F) of a real vector bundle F is (−1)ᵏc₂ₖ(F ⊗ ℂ), where F ⊗ ℂ extends each fiber to complex scalars.

**Problem.** For a complex vector bundle E, the Pontryagin classes of the underlying real bundle satisfy 1 − p₁ + p₂ − ⋯ = c(E)c(Ē). Here Ē is E with i acting as −i, and in particular p₁ = c₁² − 2c₂.

**How the definition helps.** When F is a complex bundle E viewed as real, F ⊗ ℂ splits as E ⊕ Ē. The Whitney product rule then gives c(F ⊗ ℂ) = c(E)c(Ē). Conjugation multiplies cᵢ by (−1)ⁱ, so the odd-degree terms cancel and the even terms give the alternating Pontryagin sum. In degree four this reads −p₁ = 2c₂ − c₁², so p₁ = c₁² − 2c₂.

**Wikipedia:** [Pontryagin class](https://en.wikipedia.org/wiki/Pontryagin_class). It says: “This follows from the fact that E⊗ℝℂ ≅ E⊕Ē, the Whitney sum formula, and properties of Chern classes of its complex conjugate bundle.”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### Defining spin structures as homotopy lifts makes w₂ the exact obstruction

**Remember:** A spin structure is a null-homotopy of w₂ ∘ f : X → K(ℤ/2, 2), making w₂(M) = 0 the exact existence criterion.

*True by definition. Confidence: medium.* Rank \#8438. MSC 57R15 (Specialized structures on manifolds (spin manifolds, framed manifolds, etc.)), 55R40, 55R15. arXiv math.DG, math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let f: X → BSO classify the tangent bundle of an oriented smooth manifold X, and view w₂ as a map BSO → K(ℤ/2, 2). Here K(ℤ/2, 2) is the space whose homotopy classes of maps from X are the classes in H²(X; ℤ/2). A spin structure on X is a null-homotopy of w₂ ∘ f, a homotopy from w₂ ∘ f to a constant map.

**Problem.** An oriented smooth manifold X admits a spin structure exactly when w₂(TX) = 0. When spin structures exist, H¹(X; ℤ/2) acts freely and transitively on their isomorphism classes.

**How the definition helps.** A map to K(ℤ/2,2) is null-homotopic exactly when the class it represents, here w₂(TX), vanishes. Two null-homotopies differ by a map to the loop space K(ℤ/2,1), a class in H¹(X; ℤ/2), so H¹ acts freely and transitively on isomorphism classes (our own argument). A null-homotopy is the same as a lift of f to BSpin, the homotopy fiber of w₂.

**nLab:** [spin structure](https://ncatlab.org/nlab/show/spin+structure). It says: “By construction (the universal property of the homotopy fiber) this is the obstruction to the existence of a lift”

**Sources:**

- [John Milnor, Spin structures on manifolds, L'Enseignement Mathématique 9 (1963) 198–203](https://doi.org/10.5169/seals-38784)
- [Michael K. Murray, Michael A. Singer, Gerbes, Clifford modules and the index theorem, 2003, arXiv:math/0302096](https://arxiv.org/abs/math/0302096)

### Smooth triangulations give every differentiable manifold a unique PL structure

**Remember:** Requiring simplices to be smooth embeddings approximating tangent planes gives every smooth manifold a unique PL class.

*Makes the theorem clean to state or prove.* Rank \#8481. MSC 57R05 (Triangulating), 57Q15. arXiv math.GT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A C¹-triangulation of a smooth manifold M is a homeomorphism from a simplicial complex K onto M that is a smooth embedding of full rank on each closed simplex. Two such triangulations are compatible if they admit a common subdivision.

**Problem.** Every smooth manifold admits a C¹-triangulation, and any two C¹-triangulations have isomorphic piecewise-linear subdivisions (Cairns–Whitehead theorem).

**How the definition helps.** Imposing full-rank smoothness on each simplex keeps secant planes close to tangent planes, so fine subdivisions stay nondegenerate and pull back linear structure cleanly (our own). The hard work is constructing sufficiently fine fat triangulations in coordinate charts and patching them across overlaps without collapsing simplex volumes.

**Wikipedia:** [Triangulation (topology)](https://en.wikipedia.org/wiki/Triangulation_%28topology%29). It says: “In mathematics, triangulation describes the replacement of topological spaces with simplicial complexes by the choice of an appropriate homeomorphism. Triangulations can also be used to define a piecewise linear structure for a space, if one exists.”

**Sources:**

- J. H. C. Whitehead, On C¹-complexes, Ann. of Math. (1940)

### Finite leaf π₁ forces nearby foliation leaves to stay compact (Reeb stability)

**Remember:** Encoding transverse return maps as a holonomy homomorphism from π₁(L) lets finite π₁ force nearby leaves to be compact.

*Makes the theorem clean to state or prove.* Rank \#8510. MSC 57R30 (Foliations in differential topology; geometric theory), 37C86. arXiv math.GT, math.DS. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The holonomy group of a leaf L of a foliation is the image of π₁(L) in the group of germs of diffeomorphisms of a transverse slice, obtained by sliding transversals around loops in L.

**Problem.** If a codimension-1 foliation has a compact leaf L with finite fundamental group, then every leaf in a saturated neighborhood of L is compact with finite fundamental group, and on a closed manifold all leaves are (Reeb stability theorem).

**How the definition helps.** Finite π₁(L) makes the holonomy group finite, so every nearby transverse point has a finite orbit under holonomy and traces a finite covering of L that closes up compactly (our own). Global Reeb stability then propagates compactness across connected components.

**Wikipedia:** [Reeb stability theorem](https://en.wikipedia.org/wiki/Reeb_stability_theorem). It says: “In mathematics, Reeb stability theorem, named after Georges Reeb, asserts that if one leaf of a codimension-one foliation is closed and has finite fundamental group, then all the leaves are closed and have finite fundamental group.”

**Sources:**

- A. Candel and L. Conlon, Foliations I (2000)

### Lusternik–Schnirelmann category bounds critical points without nondegeneracy

**Remember:** Counting the fewest nullhomotopic open sets covering M bounds critical points of every smooth function.

*Makes the theorem clean to state or prove.* Rank \#8540. MSC 57R70 (Critical points and critical submanifolds in differential topology), 55M30, 47J10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The Lusternik–Schnirelmann category cat(X) is the smallest integer k such that X can be covered by k open subsets each of which is nullhomotopic in X.

**Problem.** Every smooth real-valued function on a closed manifold M has at least cat(M) critical points—even if they are degenerate—and cat(M) is bounded below by the cohomology cup-length plus one.

**How the definition helps.** Minimax values over subsets of category at least j must strictly separate unless a level set contains infinitely many critical points, so covering category directly forces critical levels without any Hessian hypothesis (our own). Cup-length then provides an algebraic lower bound.

**Wikipedia:** [Lusternik–Schnirelmann category](https://en.wikipedia.org/wiki/Lusternik%E2%80%93Schnirelmann_category). It says: “In mathematics, the Lyusternik–Schnirelmann category (or, Lusternik–Schnirelmann category, LS-category) of a topological space X is the homotopy invariant defined to be the smallest integer number k such that there is an open covering {Ui}1≤i≤k of X with the property that each inclusion map Ui↪︎X is nullhomotopic.”

**Sources:**

- O. Cornea, G. Lupton, J. Oprea, and D. Tanré, Lusternik–Schnirelmann Category (2003)

### Functorial TQFTs turn mapping torus invariants into linear traces

**Remember:** Viewing a TQFT as a symmetric monoidal functor sends glued mapping tori directly to traces of induced maps.

*True by definition.* Rank \#8568. MSC 57R56 (Topological quantum field theories (aspects of differential topology)). arXiv math.QA, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An oriented topological field theory is a symmetric monoidal functor Z from oriented bordisms to vector spaces. It turns gluing of bordisms into composition of linear maps, and disjoint union into tensor product. The mapping torus T(f) of a diffeomorphism f of Σ is Σ × \[0, 1\] with the two ends glued by f.

**Problem.** Let f be an orientation-preserving diffeomorphism of a closed oriented manifold Σ, with mapping torus T(f). Then Z(T(f)) is the trace of the linear map Z(f) on Z(Σ).

**How the definition helps.** Gluing the two ends of a cylinder becomes a trace, because the bent cylinders make Z of Σ with reversed orientation the dual of Z(Σ) (our own explanation). The mapping torus is the cylinder of f composed with these two bent cylinders. Applying Z gives coevaluation, then Z(f), then evaluation, which is the trace of Z(f) (our own).

**Wikipedia:** [Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory). It says: “Z(Σf) = Trace Σ(f)”

**Sources:**

- [Michael Atiyah, Topological quantum field theory (1988)](https://doi.org/10.1007/BF02698547)

### Homeomorphic immersions make proper injective immersions embeddings

**Remember:** Defining an embedding as an immersion homeomorphic onto its image turns every proper injective immersion into one.

*True by definition.* Rank \#9435. MSC 57R40 (Embeddings in differential topology), 58A05. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An embedding is an immersion, a smooth map whose derivative is injective at every point, that is also a homeomorphism onto its image with the subspace topology.

**Problem.** A proper injective immersion, one where preimages of compact sets are compact, is an embedding with closed image.

**How the definition helps.** The immersion part is given, so only a point-set fact remains (our own proof). A proper continuous map into a manifold is closed, since manifolds are locally compact and Hausdorff. A closed continuous injection is a homeomorphism onto its image, and that image is closed.

**nLab:** [embedding of differentiable manifolds](https://ncatlab.org/nlab/show/embedding+of+differentiable+manifolds). It says: “proper injective immersions are equivalently the closed embeddings”

**Sources:** none listed.

### Proper étale Lie groupoids retain finite orbifold isotropy groups

**Remember:** Defining an orbifold as a proper étale Lie groupoid keeps local symmetry groups intact while modeling quotients.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10114. MSC 57R18 (Topology and geometry of orbifolds), 58H05. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An orbifold is a proper étale Lie groupoid up to Morita equivalence, which relates two groupoids that present the same orbit space and symmetry groups. Proper means the map from arrows to pairs of objects has compact preimages of compact sets, and étale means source and target are local diffeomorphisms. So each point keeps its finite group of symmetries, the arrows from the point to itself.

**Problem.** The inertia orbifold of X, whose objects are the automorphisms in X, is the mapping stack, the groupoid of maps, from Bℤ to X. Here Bℤ is the groupoid with one object and automorphism group ℤ.

**How the definition helps.** A map from Bℤ to X picks an object and one of its automorphisms, and maps between such choices act by conjugation, giving the inertia groupoid (our own calculation). The groupoid keeps these automorphisms, while the quotient space alone has lost them (our own). The Moerdijk–Pronk theorem makes maps of orbifolds well defined by inverting Morita equivalences.

**nLab:** [orbifold](https://ncatlab.org/nlab/show/orbifold). It says: “It has been noticed that the topological invariants of the underlying topological space of an orbifold as a topological space with an orbifold structure are not appropriate, but have to be corrected”

**Sources:**

- [Ieke Moerdijk, Orbifolds as Groupoids: an Introduction, Contemp. Math. 310 (2002) 205–222, arXiv:math/0203100](https://arxiv.org/abs/math/0203100)
- [Ieke Moerdijk, Dorette Pronk, Orbifolds, sheaves and groupoids, K-theory 12 (1997) 3–21](https://doi.org/10.1023/A:1007767628271)

### Open manifolds let almost symplectic forms deform to symplectic ones

**Remember:** Dropping closed components lets Gromov's h-principle deform any nondegenerate 2-form to an exact symplectic form.

*Rules out counterexamples.* Rank \#10875. MSC 57R17 (Symplectic and contact topology in high or arbitrary dimension), 53D35, 58A20. arXiv math.SG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An open manifold is one with no compact component without boundary. A condition on derivatives satisfies the h-principle if every formal solution, with derivatives replaced by free variables, deforms to a true solution.

**Problem.** On an open manifold, every nondegenerate 2-form deforms through nondegenerate 2-forms to an exact symplectic form dλ. On closed manifolds this fails: the sphere S⁶ carries a nondegenerate 2-form but no symplectic form.

**How the definition helps.** Gromov's theorem says that on an open manifold every open condition on derivatives that diffeomorphisms preserve satisfies the h-principle. Nondegeneracy of dλ is such a condition on first derivatives of λ, with nondegenerate 2-forms as formal solutions (our own). On a closed 2n-manifold a symplectic class has nonzero n-th power, which fails on S⁶ because its second cohomology vanishes (our own). S⁶ is still almost symplectic, since it has an almost complex structure, so openness removes a real counterexample (our own).

**nLab:** [h-principle](https://ncatlab.org/nlab/show/h-principle). It says: “if B is an open n-manifold, and if R is open as a subspace of X⁽ʳ⁾ and is Diff(B)-invariant, then R satisfies the h-principle”

**Wikipedia:** [Almost symplectic manifold](https://en.wikipedia.org/wiki/Almost_symplectic_manifold). It says: “An almost symplectic manifold is equivalent to an Sp-structure; requiring ω to be closed is an integrability condition.”

**Sources:**

- [M. Gromov, Stable mappings of foliations into manifolds, Math. USSR-Izv. 3 (1969), 671–694](https://doi.org/10.1070/im1969v003n04abeh000796)

### Isotopy-invariant bordisms make TQFT spaces mapping class group modules

**Remember:** Taking bordisms up to boundary-fixing diffeomorphism turns mapping cylinders into a mapping class group action.

*True by definition.* Rank \#10908. MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 57K20, 81T45. arXiv math.GT, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A topological field theory Z is a symmetric monoidal functor from bordisms to vector spaces. Bordisms are taken up to diffeomorphism fixing the boundary, so a diffeomorphism f of a closed manifold Σ gives the mapping cylinder of f, a bordism from Σ to Σ.

**Problem.** For every closed oriented manifold Σ, the state space Z(Σ) is a linear representation of the mapping class group of Σ. This group consists of orientation-preserving diffeomorphisms of Σ up to isotopy.

**How the definition helps.** The action is Z applied to mapping cylinders. The cylinder of a composite is the composite of the cylinders, so functoriality gives a homomorphism (our own explanation). The work is one lemma about manifolds: an isotopy from f to g gives a diffeomorphism between their mapping cylinders that fixes the boundary (our own). So the action of a diffeomorphism depends only on its isotopy class.

**Wikipedia:** [Topological quantum field theory](https://en.wikipedia.org/wiki/Topological_quantum_field_theory). It says: “Z is functorial with respect to orientation preserving diffeomorphisms of Σ and M”

**Sources:**

- [M. Atiyah, Topological quantum field theory, Publications Mathématiques de l'IHÉS 68 (1988), 175–186](https://doi.org/10.1007/BF02698547)

### Wu classes prove tangent Stiefel–Whitney classes are homotopy invariants

**Remember:** Defining v<sub>k</sub> by v<sub>k</sub> ⌣ x = Sq<sup>k</sup>(x) builds v<sub>k</sub> homotopy-invariantly, forcing w(TM) = Sq(v) to be homotopy invariant.

*True by definition.* Rank \#11438. MSC 57R20 (Characteristic classes and numbers in differential topology), 55S10. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let M be a closed smooth n-manifold. Its Wu class vₖ is the unique mod 2 class of degree k with vₖ ⌣ x = Sqᵏ(x) for all x of degree n−k. Here Sqᵏ is the kth Steenrod square, a natural operation on mod 2 cohomology.

**Problem.** A homotopy equivalence between closed smooth manifolds pulls back the Stiefel–Whitney classes of one tangent bundle to those of the other.

**How the definition helps.** Since the definition uses only cup products and Steenrod squares, a homotopy equivalence carries Wu classes to Wu classes (our own argument). Wu's theorem gives the total tangent Stiefel–Whitney class as w = Sq(v), the total Steenrod square of the Wu classes. Steenrod squares commute with pullback, so w is invariant too.

**nLab:** [Wu class](https://ncatlab.org/nlab/show/Wu+class). It says: “is defined to be the class that "represents" Sqᵏ(−) under the cup product”

**Wikipedia:** [Thom space](https://en.wikipedia.org/wiki/Thom_space), [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “since the Steenrod operations are invariant under homotopy equivalence, we conclude that the Stiefel–Whitney classes of a manifold are as well.”

**Sources:**

- [Thom, R. (1952). Espaces fibrés en sphères et carrés de Steenrod. Annales scientifiques de l'École normale supérieure 69, 109–182.](https://doi.org/10.24033/asens.998)

### Fractional Euler characteristic decides the geometry of every 2-orbifold

**Remember:** Subtracting (1 − 1/m<sub>i</sub>) per cone point makes orbifold χ multiply under covers and classify 2-orbifold geometries.

*Makes the theorem clean to state or prove.* Rank \#12812. MSC 57R18 (Topology and geometry of orbifolds), 57K20. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** A 2-orbifold is locally the plane modulo a finite group of rotations and reflections. Its underlying surface X₀ has cone points, from rotation groups of orders mᵢ, and corner reflectors, from dihedral groups of orders 2nᵢ. Its orbifold Euler characteristic is χ = χ(X₀) − Σ(1 − 1/nᵢ)/2 − Σ(1 − 1/mᵢ).

**Problem.** A compact connected 2-orbifold with orbifold Euler characteristic χ is hyperbolic when χ &lt; 0 and Euclidean when χ = 0. When χ &gt; 0 it is either spherical or bad, which means it has no manifold cover.

**How the definition helps.** Each singular point counts as a fraction, so χ multiplies by the degree under a finite orbifold cover. By Gauss–Bonnet χ has the sign of the curvature, so its sign decides the geometry. Orbifold uniformization supplies the structures, with bad orbifolds the only exceptions when χ &gt; 0 (our own explanation).

**Wikipedia:** [Orbifold](https://en.wikipedia.org/wiki/Orbifold), [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “A 2-dimensional compact connected orbifold has a hyperbolic structure if its Euler characteristic is less than 0, a Euclidean structure if it is 0, and if its Euler characteristic is positive it is either bad or has an elliptic structure”

**Sources:**

- [William P. Thurston, The Geometry and Topology of Three-Manifolds, Princeton lecture notes, 1978–1981, chapter 13](https://library.slmath.org/books/gt3m/)

### No small subgroups characterizes Lie groups among topological groups

**Remember:** Requiring an identity neighborhood with no nontrivial subgroups excludes Cantor-like wild groups and forces Lie smoothness.

*Rules out counterexamples.* Rank \#1351. MSC 57S10 (Compact groups of homeomorphisms), 22E15. arXiv math.GR, math.GT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A topological group G has the no-small-subgroups (NSS) property if there exists a neighborhood U of the identity element containing no subgroup other than {e}.

**Problem.** A locally compact topological group is a Lie group if and only if it has no small subgroups; in particular, every locally Euclidean topological group is a Lie group (Gleason–Montgomery–Zippin, Hilbert's fifth problem).

**How the definition helps.** Ruling out arbitrarily small subgroups eliminates pathological compact groups like p-adic integers ℤ<sub>p</sub> and infinite tori, letting one extract one-parameter subgroups that build smooth exponential coordinates (our own). The deep work is Gleason and Yamabe's construction of the Lie algebra from NSS.

**Wikipedia:** [Hilbert's fifth problem](https://en.wikipedia.org/wiki/Hilbert%27s_fifth_problem). It says: “Hilbert's fifth problem is the fifth mathematical problem from the problem list publicized in 1900 by mathematician David Hilbert, and concerns the characterization of Lie groups. The question Hilbert asked was an acute one of making this precise: is there any difference if a restriction to smooth manifolds is imposed? This was eventually confirmed in the early 1950s.”

**Sources:**

- D. Montgomery and L. Zippin, Topological Transformation Groups (1955)

### The slice theorem models orbit neighborhoods as twisted isotropy bundles

**Remember:** Exponentiating the normal space of an orbit turns its invariant neighborhood into the twisted product G ×<sub>G<sub>x</sub></sub> V.

*Makes the theorem clean to state or prove.* Rank \#2182. MSC 57S15 (Compact Lie groups of differentiable transformations), 57S20. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A slice at x for a smooth G-action on M is a G<sub>x</sub>-invariant submanifold S through x transverse to the orbit G·x such that G ×<sub>G<sub>x</sub></sub> S → M maps equivariantly and diffeomorphically onto an open tube around G·x.

**Problem.** Every proper smooth Lie group action (in particular any compact Lie group action) admits a linear slice at every point, immediately proving that free proper quotients M/G are smooth manifolds and principal orbits are open and dense (Koszul–Palais slice theorem).

**How the definition helps.** Averaging a Riemannian metric makes the normal exponential map equivariant, linearizing the transverse direction to an isotropy representation V and turning local orbit-type geometry into linear algebra of subgroups of G<sub>x</sub> (our own). The principal orbit theorem drops out directly from minimal-stabilizer strata.

**Wikipedia:** [Slice theorem (differential geometry)](https://en.wikipedia.org/wiki/Slice_theorem_%28differential_geometry%29). It says: “In differential geometry, the slice theorem states: given a manifold M on which a Lie group G acts as diffeomorphisms, for any x in M, the map G/Gx→M,\[g\]↦g⋅x extends to an invariant neighborhood of G/Gx (viewed as a zero section) in G×GxTxM/Tx(G⋅x) so that it defines an equivariant diffeomorphism from the neighborhood to its image, which contains the orbit of x.”

**Sources:**

- G. E. Bredon, Introduction to Compact Transformation Groups (1972)

### Haar averaging linearizes every smooth compact group action near a fixed point

**Remember:** Averaging a chart over Haar measure conjugates any smooth compact group action near a fixed point to its differential.

*Makes the theorem clean to state or prove.* Rank \#4094. MSC 57S10 (Compact groups of homeomorphisms), 57S15. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a compact group G acting smoothly on M fixing p, the Bochner average of a chart φ: U → T<sub>pM</sub> (with dφ<sub>p</sub> = Id) is Φ(x) = ∫<sub>G</sub> (dg<sub>p</sub>)⁻¹ φ(g·x) dμ(g) using normalized Haar measure μ.

**Problem.** Every smooth action of a compact Lie group on a manifold is equivariantly diffeomorphic near any fixed point to its linear isotropy representation on the tangent space (Bochner's linearization theorem).

**How the definition helps.** Left-invariance of Haar measure makes Φ automatically G-equivariant, and averaging preserves dΦ<sub>p</sub> = Id, so the inverse function theorem makes Φ a local equivariant diffeomorphism in two lines (our own). Local fixed-point geometry becomes pure linear representation theory.

**Wikipedia:** [Compact group](https://en.wikipedia.org/wiki/Compact_group). It says: “In mathematics, a compact (topological) group is a topological group whose topology realizes it as a compact topological space. Compact groups have a well-understood theory, in relation to group actions and representation theory.”

**Sources:**

- S. Bochner, Compact groups of differentiable transformations, Ann. of Math. (1945)

### Polytopal fans turn toric variety topology into convex lattice combinatorics

**Remember:** Encoding torus orbit closures by a rational fan translates Betti numbers and cohomology rings into polytope face counts.

*Makes the theorem clean to state or prove.* Rank \#4124. MSC 57S12 (Toric topology), 14M25. arXiv math.AG, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A toric variety is a normal algebraic variety containing an algebraic torus (ℂ\*)ⁿ as a dense open orbit whose action extends to the entire variety, completely specified by a rational polyhedral fan Σ.

**Problem.** For a smooth projective toric variety associated to a Delzant polytope P, its cohomology ring is the Stanley–Reisner face ring of P modulo linear relations, and its Betti numbers equal the h-vector of P (Danilov–Jurkiewicz theorem).

**How the definition helps.** The dense torus action stratifies the manifold into affine orbits matching cones of Σ, so the algebraic Stanley–Reisner relations mirror empty intersections of orbit-closure divisors directly (our own). Stanley used this bridge to prove the g-theorem for simplicial polytopes.

**Wikipedia:** [Toric variety](https://en.wikipedia.org/wiki/Toric_variety). It says: “The geometry of a toric variety is fully determined by the combinatorics of its associated fan, which often makes computations far more tractable. For a certain special but still quite general class of toric varieties, this information is also encoded in a convex polytope, which creates a powerful connection of the subject with convex geometry.”

**Sources:**

- W. Fulton, Introduction to Toric Varieties (1993)

### Proper actions give noncompact Lie groups compact stabilizers and Hausdorff quotients

**Remember:** Requiring (g, x) ↦ (g·x, x) to be proper bans wild quotients and extends slices to noncompact Lie groups.

*Rules out counterexamples.* Rank \#4858. MSC 57S20 (Noncompact Lie groups of transformations), 57S15. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous action of a topological group G on a space X is proper if the shear map G × X → X × X sending (g, x) to (g·x, x) is a proper map (preimages of compact sets are compact).

**Problem.** Every proper smooth action of a (possibly noncompact) Lie group has compact stabilizers, closed orbits, a Hausdorff orbit space X/G, and linear slices at every point (Palais's theorem).

**How the definition helps.** Properness of the shear map directly forces the orbit equivalence relation to be closed in X × X and restricts each stabilizer G<sub>x</sub> to a compact fiber over (x, x), ruling out irrational-slope tori and wild quotients (our own). Noncompact isometry groups then behave locally just like compact ones.

**Wikipedia:** [Proper map](https://en.wikipedia.org/wiki/Proper_map). It says: “In mathematics, a function between topological spaces is called proper if inverse images of compact subsets are compact.”

**Sources:**

- R. S. Palais, On the existence of slices for actions of non-compact Lie groups, Ann. of Math. (1961)

### Smith theory forces finite p-group fixed sets in spheres to be mod-p spheres

**Remember:** Splitting mod-p chains by (1 − g) and ∑ g forces finite p-group fixed sets in spheres to be mod-p spheres.

*Makes the theorem clean to state or prove.* Rank \#4897. MSC 57S17 (Finite transformation groups), 55M35. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a cyclic group G = ℤ/p acting cellularly on a finite CW complex X, the Smith special complexes use the exact sequence induced by σ = 1 − g and τ = 1 + g + … + g<sup>p−1</sup> over 𝔽<sub>p</sub>, whose kernel-image gap isolates X<sup>G</sup>.

**Problem.** If a finite p-group acts continuously on a finite-dimensional mod-p homology n-sphere (or contractible space), its fixed-point set is a mod-p homology r-sphere with r ≤ n (or mod-p acyclic) (P. A. Smith theorem).

**How the definition helps.** Over 𝔽<sub>p</sub>, (1 − g)<sup>p</sup> = 1 − g<sup>p</sup> = 0 makes the transfer and difference operators chain-exact away from X<sup>G</sup>, forcing the total mod-p Betti sum of X<sup>G</sup> to be bounded by that of X (our own). This rules out exotic fixed sets like two points on a disk.

**Wikipedia:** [Paul Althaus Smith](https://en.wikipedia.org/wiki/Paul_Althaus_Smith). It says: “Smith theory is a theory about homeomorphisms of finite order of manifolds, particularly spheres.”

**Sources:**

- P. A. Smith, Transformations of finite period, Ann. of Math. (1938)

### Fundamental domains turn discrete transformation groups into geometric tilings

**Remember:** Choosing a closed region whose Γ-translates tile X with disjoint interiors reads group relations off its faces.

*Makes the theorem clean to state or prove.* Rank \#4931. MSC 57S30 (Discontinuous groups of transformations), 20H10. arXiv math.GT, math.GR. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fundamental domain for a properly discontinuous group action of Γ on X is a closed subset D ⊂ X (often the closure of an open Dirichlet region) whose Γ-translates cover X and have pairwise disjoint interiors.

**Problem.** For a discrete group of isometries of Euclidean, spherical, or hyperbolic space, the side-pairing transformations of a convex polyhedral fundamental domain generate Γ, and edge-cycle equations give a complete presentation (Poincaré's polyhedron theorem).

**How the definition helps.** Representing each orbit once in the interior of D turns the abstract quotient X/Γ into D with boundary faces glued, so paths crossing faces directly spell group words and loops around codimension-2 edges spell defining relations (our own). Geometric tilings thus yield algebraic group presentations.

**Wikipedia:** [Fundamental domain](https://en.wikipedia.org/wiki/Fundamental_domain). It says: “A fundamental domain or fundamental region is a subset of the space which contains exactly one point from each of these orbits. The images of a chosen fundamental domain under the group action then tile the space. One general construction of fundamental domains uses Voronoi cells.”

**Sources:**

- J. G. Ratcliffe, Foundations of Hyperbolic Manifolds (2019)

### The Borel homotopy quotient defines cohomology for non-free group actions

**Remember:** Replacing a singular quotient X/G by EG ×<sub>G</sub> X restores a cohomology ring that localizes to fixed points.

*True by definition.* Rank \#6376. MSC 57S15 (Compact Lie groups of differentiable transformations), 55N91, 58E40. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a topological group G acting on X, the Borel equivariant cohomology H\*<sub>G</sub>(X) is the ordinary cohomology of the homotopy quotient EG ×<sub>G</sub> X = (EG × X)/G, where EG is a contractible free G-space.

**Problem.** Equivariant cohomology agrees with H\*(X/G) when G acts freely, equals H\*(BG) when X is a point, and for torus actions localizes to the fixed-point set X<sup>T</sup> after inverting nonzero weights.

**How the definition helps.** Multiplying X by the contractible space EG forces the diagonal G-action to be free without changing the homotopy type of X (our own). The resulting bundle EG ×<sub>G</sub> X → BG makes H\*<sub>G</sub>(X) an H\*(BG)-module, enabling Atiyah–Bott–Berline–Vergne localization (our own).

**Wikipedia:** [Equivariant cohomology](https://en.wikipedia.org/wiki/Equivariant_cohomology). It says: “If G acts freely, then the equivariant cohomology ring is just the singular cohomology ring of the quotient space X/G.”

**Sources:**

- Armand Borel, Seminar on Transformation Groups, Annals of Mathematics Studies 46 (1960)

### Equivariant K-theory packages G-vector bundles into representation-ring invariants

**Remember:** Taking the Grothendieck group of G-equivariant vector bundles turns a point into R(G) and localizes topology to fixed points.

*Makes the theorem clean to state or prove.* Rank \#6400. MSC 57S15 (Compact Lie groups of differentiable transformations), 19L47, 55R91. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An equivariant vector bundle over a G-space X is a vector bundle E → X with a compatible G-action acting linearly on fibers; their Grothendieck group forms the equivariant K-theory ring K<sub>G</sub>(X).

**Problem.** K<sub>G</sub>(pt) is the complex representation ring R(G), and Segal's localization theorem shows that inverting primes in R(G) restricts K<sub>G</sub>(X) isomorphically to the fixed-point sets of cyclic subgroups.

**How the definition helps.** Keeping the G-action on fibers enriches ordinary vector bundles into R(G)-modules, so character evaluation at g ∈ G detects geometric fixed points algebraically (our own). Equivariant index theorems live natively inside K<sub>G</sub>.

**Wikipedia:** [Equivariant bundle](https://en.wikipedia.org/wiki/Equivariant_bundle). It says: “For example, an equivariant vector bundle is an equivariant bundle such that the action of G restricts to a linear isomorphism between fibres.”

**Sources:**

- G. Segal, Equivariant K-theory, Publ. Math. IHÉS (1968)

### Whitney C<sup>∞</sup> topology makes Diff(M) a Fréchet Lie group with open identity component

**Remember:** Controlling all derivatives simultaneously makes Diff(M) locally modeled on smooth vector fields via the exponential map.

*Makes the theorem clean to state or prove.* Rank \#7353. MSC 57S05 (Topological properties of groups of homeomorphisms or diffeomorphisms), 58D05. arXiv math.GT, math.DG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The diffeomorphism group Diff(M) of a closed smooth manifold M is the group of smooth bijections with smooth inverses, endowed with the C<sup>∞</sup> topology of uniform convergence of all partial derivatives.

**Problem.** Diff(M) is a Fréchet Lie group whose tangent space at the identity is the Lie algebra of smooth vector fields, and its identity component Diff₀(M) is open and simple (Epstein–Mather–Thurston).

**How the definition helps.** Controlling first derivatives keeps maps invertible in an open neighborhood of the identity, and geodesic exponentiation maps small vector fields bijectively onto nearby diffeomorphisms (our own). Local linearity lets fragmentation decompose any small diffeomorphism into ball-supported factors.

**Wikipedia:** [Diffeomorphism](https://en.wikipedia.org/wiki/Diffeomorphism). It says: “In mathematics, a diffeomorphism is an isomorphism of differentiable manifolds. It is an invertible function that maps one differentiable manifold to another such that both the function and its inverse are continuously differentiable.”

**Sources:**

- A. Banyaga, The Structure of Classical Diffeomorphism Groups (1997)

### Smooth circle actions on 3-manifolds classify into Seifert orbifold bundles

**Remember:** Recording finite isotropy weights and Euler number over the orbit 2-orbifold classifies smooth S¹-actions on 3-manifolds.

*Makes the theorem clean to state or prove.* Rank \#7390. MSC 57S25 (Groups acting on specific manifolds), 57K35, 55R55. arXiv math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A smooth effective S¹-action without fixed points on a closed oriented 3-manifold fibers it into circle orbits whose quotient is a 2-dimensional orbifold with cone points recording finite cyclic stabilizers.

**Problem.** Every fixed-point-free smooth S¹-action on a closed oriented 3-manifold is a Seifert fibration, classified up to equivariant diffeomorphism by its base genus, exceptional orbit weights (α<sub>i</sub>, β<sub>i</sub>), and rational Euler number (Raymond–Orlik).

**How the definition helps.** By the slice theorem, each exceptional orbit sits in a fibered solid torus twisted by coprime integers (α<sub>i</sub>, β<sub>i</sub>), so removing those tubes leaves a genuine principal S¹-bundle over a punctured surface (our own). Three-dimensional circle symmetry reduces completely to finite arithmetic data.

**Wikipedia:** [Seifert fiber space](https://en.wikipedia.org/wiki/Seifert_fiber_space). It says: “A Seifert fiber space is a 3-manifold together with a decomposition as a disjoint union of circles. In other words, it is a S1-bundle (circle bundle) over a 2-dimensional orbifold.”

**Sources:**

- F. Raymond, Classification of the actions of the circle on 3-manifolds, Trans. AMS (1968)

### Quotienting Diff(M) by isotopy isolates the discrete mapping class group

**Remember:** Modding out the path component Diff₀(M) collapses continuous deformations into the discrete group π₀(Diff(M)).

*True by definition.* Rank \#9466. MSC 57S05 (Topological properties of groups of homeomorphisms or diffeomorphisms), 57R50. arXiv math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The smooth mapping class group of a smooth manifold M is the group of path components π₀(Diff(M)) = Diff(M)/Diff₀(M), where two diffeomorphisms are equivalent if joined by a smooth ambient isotopy.

**Problem.** For every closed smooth manifold, π₀(Diff(M)) acts naturally on homology and homotopy invariants; for S², π₀(Diff⁺(S²)) is trivial because Diff⁺(S²) deformation retracts to SO(3) (Smale's theorem).

**How the definition helps.** Modding out Diff₀(M) discards the infinite-dimensional contractible wiggle room of small deformations, leaving a countable algebraic group that captures genuine global symmetries (our own). Computing π₀(Diff(Sⁿ)) connects directly to exotic spheres via twisting gluing maps.

**Wikipedia:** [Ambient isotopy](https://en.wikipedia.org/wiki/Ambient_isotopy). It says: “In the mathematical subject of topology, an ambient isotopy, also called an h-isotopy, is a kind of continuous distortion of an ambient space, for example a manifold, taking a submanifold to another submanifold.”

**Sources:**

- S. Smale, Diffeomorphisms of the 2-sphere, Proc. AMS (1959)

### Proper Lie group actions have smooth fixed-point submanifolds

**Remember:** A proper Lie group action has compact stabilizers, letting slices linearize so fixed-point sets are submanifolds.

*Rules out counterexamples. Confidence: medium.* Rank \#11778. MSC 57S15 (Compact Lie groups of differentiable transformations), 57S20, 22F05. arXiv math.DG, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A smooth action of a Lie group G on a manifold X is proper if the map (g,x) ↦ (g·x,x) is a proper map. A proper map is one for which the preimage of every compact set is compact.

**Problem.** Let a Lie group G act smoothly and properly on a manifold X. Then the fixed locus Xᴳ, the set of points fixed by every element of G, is a smooth submanifold.

**How the definition helps.** By the slice theorem, a proper action near a fixed point is equivalent to a linear representation V. So the fixed locus is locally the linear subspace Vᴳ. Without properness, let ℝ act on ℝ² by the flow of x²y²/(1 + x²y²)·∂/∂x (our own example). Its fixed points are the two axes, a cross, which is not a submanifold.

**nLab:** [fixed point space](https://ncatlab.org/nlab/show/fixed+point+space). It says: “Let X be a smooth manifold, G a Lie group and ρ : G × X → X a proper action by diffeomorphisms. Then the G-fixed locus Xᴳ ↪︎ X is a smooth submanifold.”

**Sources:**

- [Marja Kankaanrinta, Equivariant collaring, tubular neighbourhood and gluing theorems for proper Lie group actions, Algebraic &amp; Geometric Topology 7 (2007) 1–27](https://doi.org/10.2140/agt.2007.7.1)

### Bott periodicity makes homotopy groups of U and O repeat with periods 2 and 8

**Remember:** Morse theory on minimal geodesics in U(n) and O(n) proves Ω²U ≃ U and Ω⁸O ≃ O, stabilizing classical group homotopy.

*Makes the theorem clean to state or prove.* Rank \#554. MSC 57T20 (Homotopy groups of topological groups and homogeneous spaces), 55Q52, 55R45. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** The stable unitary and orthogonal groups U = colim U(n) and O = colim O(n) stabilize the homotopy groups π<sub>i</sub>(U(n)) and π<sub>i</sub>(O(n)) once n is sufficiently large compared to i.

**Problem.** The stable homotopy groups are periodic: π<sub>i+2</sub>(U) ≅ π<sub>i</sub>(U) (alternating 0, ℤ) and π<sub>i+8</sub>(O) ≅ π<sub>i</sub>(O) (ℤ/2, ℤ/2, 0, ℤ, 0, 0, 0, ℤ) (Bott periodicity theorem).

**How the definition helps.** Bott identified the space of minimal geodesics between antipodal elements in a classical symmetric space with the next symmetric space in the cycle, so Morse theory on loop spaces collapses the homotopy difference above the stable range (our own). Complex and real K-theory inherit periodicity directly.

**Wikipedia:** [Bott periodicity theorem](https://en.wikipedia.org/wiki/Bott_periodicity_theorem). It says: “In mathematics, the Bott periodicity theorem describes a periodicity in the homotopy groups of classical groups, discovered by Raoul Bott (1957, 1959), which proved to be of foundational significance for much further research, in particular in K-theory of stable complex vector bundles, as well as the stable homotopy groups of spheres.”

**Sources:**

- R. Bott, The stable homotopy of the classical groups, Ann. of Math. (1959)

### Classifying spaces turn principal G-bundles into homotopy classes \[X, BG\]

**Remember:** Quotienting a contractible free G-space EG yields BG, classifying principal G-bundles over X as \[X, BG\].

*True by definition.* Rank \#1041. MSC 57T30 (Bar and cobar constructions), 55R35. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A classifying space BG of a topological group G is the quotient EG/G of a weakly contractible space EG carrying a free proper G-action, with universal bundle EG → BG.

**Problem.** Isomorphism classes of principal G-bundles over any paracompact space X correspond bijectively to homotopy classes of maps \[X, BG\] via pullback of EG → BG.

**How the definition helps.** Because EG is contractible, any two bundle maps from a principal G-bundle P → X into EG are equivariantly homotopic (our own). Pulling back universal cohomology classes in H\*(BG) then defines all characteristic classes uniformly across all base spaces (our own).

**Wikipedia:** [Classifying space](https://en.wikipedia.org/wiki/Classifying_space). It says: “a classifying space BG of a topological group G is the quotient of a weakly contractible space EG (i.e., a topological space all of whose homotopy groups are trivial) by a proper free action of G. It has the property that any G principal bundle over a paracompact manifold is isomorphic to a pullback of the principal bundle EG→BG.”

**Sources:**

- John Milnor, Construction of universal bundles II, Ann. of Math. 63 (1956), 430–436

### Conjugacy of maximal tori reduces H<sup>\*</sup>(BG; ℚ) to Weyl-invariant polynomials

**Remember:** Restricting to a maximal torus T ⊂ G identifies H<sup>\*</sup>(BG; ℚ) with the Weyl-invariant polynomials H<sup>\*</sup>(BT; ℚ)<sup>W</sup>.

*Makes the theorem clean to state or prove.* Rank \#1371. MSC 57T10 (Homology and cohomology of Lie groups), 22E46. arXiv math.AT, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A maximal torus T of a compact connected Lie group G is a maximal compact connected abelian subgroup; its normalizer quotient W = N<sub>G</sub>(T)/T is the finite Weyl group.

**Problem.** Every element of G lies in a conjugate of T, and pulling back along BT → BG gives an isomorphism H<sup>\*</sup>(BG; ℚ) ≅ H<sup>\*</sup>(BT; ℚ)<sup>W</sup>, a free polynomial ring on generators of even degrees 2d<sub>i</sub> (Borel's theorem).

**How the definition helps.** Because the flag manifold G/T has nonzero Euler characteristic \|W\|, the transfer map makes H<sup>\*</sup>(BG; ℚ) inject onto the Weyl invariants of the polynomial ring H<sup>\*</sup>(BT; ℚ) (our own). Characteristic classes of G-bundles thus reduce completely to symmetric polynomials on a torus.

**Wikipedia:** [Maximal torus](https://en.wikipedia.org/wiki/Maximal_torus). It says: “A torus in a compact Lie group G is a compact, connected, abelian Lie subgroup of G (and therefore isomorphic to the standard torus Tn). The dimension of a maximal torus in G is called the rank of G. The rank is well-defined since all maximal tori turn out to be conjugate.”

**Sources:**

- A. Borel, Sur la cohomologie des espaces fibrés principaux et des espaces homogènes de groupes de Lie compacts, Ann. of Math. (1953)

### Grassmannians classify vector bundles and carry Schubert cell cohomology bases

**Remember:** Parameterizing k-planes in ℂⁿ builds a universal bundle whose limit Gr<sub>k</sub>(ℂ<sup>∞</sup>) = BU(k) carries Schubert-cell cohomology.

*Makes the theorem clean to state or prove.* Rank \#1390. MSC 57T15 (Homology and cohomology of homogeneous spaces of Lie groups), 55R40, 55R15. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Grassmannian Gr<sub>k</sub>(V) is the compact homogeneous manifold of all k-dimensional subspaces of an n-dimensional vector space V, carrying the tautological rank-k bundle whose fiber over W is W itself.

**Problem.** Row-echelon Schubert cells give Gr<sub>k</sub>(ℂⁿ) a torsion-free cohomology basis indexed by partitions in a k × (n−k) box, and passing to n → ∞ gives the classifying space BU(k) (or BO(k)) for all rank-k vector bundles.

**How the definition helps.** Embedding any rank-k bundle into a trivial ℝ<sup>∞</sup>-bundle sends each fiber to its subspace in Gr<sub>k</sub>(ℝ<sup>∞</sup>), making the tautological bundle pull back every bundle uniquely up to homotopy (our own). Universal characteristic classes are simply the cohomology of Grassmannians.

**Wikipedia:** [Grassmannian](https://en.wikipedia.org/wiki/Grassmannian). It says: “In mathematics, a Grassmannian 𝐆𝐫k(V), also known as a Grassmann manifold, is a differentiable manifold that parameterizes the set of all k-dimensional linear subspaces of an n-dimensional vector space V over a field K that has a differentiable structure.”

**Sources:**

- J. W. Milnor and J. D. Stasheff, Characteristic Classes (1974)

### Hopf invariant one restricts sphere H-spaces to dimensions 1, 3, and 7

**Remember:** Measuring cup squares in the mapping cone of a map S<sup>2n−1</sup> → Sⁿ shows only S¹, S³, and S⁷ admit H-space products.

*Makes the theorem clean to state or prove.* Rank \#1409. MSC 57T25 (Homology and cohomology of H-spaces), 55Q25. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Hopf invariant H(f) ∈ ℤ of a map f: S<sup>2n−1</sup> → Sⁿ is the integer satisfying α² = H(f)β in the cohomology of the two-cell mapping cone C<sub>f</sub> = Sⁿ ∪<sub>f</sub> D<sup>2n</sup>.

**Problem.** A sphere S<sup>n−1</sup> admits an H-space multiplication (or is parallelizable) if and only if there exists a map S<sup>2n−1</sup> → Sⁿ of Hopf invariant one, which occurs solely for n = 1, 2, 4, 8 (Adams's theorem).

**How the definition helps.** The Hopf construction turns any H-space product on S<sup>n−1</sup> directly into a map S<sup>2n−1</sup> → Sⁿ with H(f) = 1, converting geometric division-algebra existence into a purely cohomological cup-square question (our own). Adams then ruled out n &gt; 8 via secondary cohomology operations and K-theory Adams operations.

**Wikipedia:** [Hopf invariant](https://en.wikipedia.org/wiki/Hopf_invariant). It says: “In mathematics, in particular in algebraic topology, the Hopf invariant is a homotopy invariant of certain maps between n-spheres.”

**Sources:**

- J. F. Adams, On the non-existence of elements of Hopf invariant one, Ann. of Math. (1960)

### Primitive elements identify cocommutative Hopf algebras with enveloping algebras

**Remember:** Extracting elements with Δ(x) = x ⊗ 1 + 1 ⊗ x yields a graded Lie algebra whose enveloping algebra recovers H\_\*(ΩX; ℚ).

*Makes the theorem clean to state or prove.* Rank \#2212. MSC 57T05 (Hopf algebras (aspects of homology and homotopy of topological groups)), 16T05. arXiv math.AT, math.QA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** An element x of a graded connected Hopf algebra A is primitive if its comultiplication satisfies Δ(x) = x ⊗ 1 + 1 ⊗ x; the primitive elements P(A) form a graded Lie algebra under the graded commutator.

**Problem.** Every connected cocommutative graded Hopf algebra over a characteristic-zero field is isomorphic to U(P(A)); for a simply connected space X, this gives U(π\_\*(ΩX) ⊗ ℚ) ≅ H\_\*(ΩX; ℚ) (Milnor–Moore theorem).

**How the definition helps.** Comultiplication singles out the minimal Lie-like generators P(A), and a PBW filtration shows their universal enveloping algebra exhausts A without hidden relations (our own). Rational loop-space homology is therefore determined purely by rational homotopy groups.

**Wikipedia:** [Milnor–Moore theorem](https://en.wikipedia.org/wiki/Milnor%E2%80%93Moore_theorem). It says: “The theorem states: given a connected, graded, cocommutative Hopf algebra A over a field of characteristic zero with dimAn&lt;∞ for all n, the natural Hopf algebra homomorphism U(P(A))→A from the universal enveloping algebra of the graded Lie algebra P(A) of primitive elements of A to A is an isomorphism.”

**Sources:**

- J. W. Milnor and J. C. Moore, On the structure of Hopf algebras, Ann. of Math. (1965)

### Bi-invariant forms reduce compact Lie group cohomology to Lie algebra cohomology

**Remember:** Averaging forms over left and right translations reduces H<sup>\*</sup>(G; ℝ) to finite-dimensional Lie algebra cohomology.

*Makes the theorem clean to state or prove.* Rank \#2241. MSC 57T10 (Homology and cohomology of Lie groups), 17B56. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Chevalley–Eilenberg complex ∧<sup>\*</sup> 𝔤\* of a Lie algebra 𝔤 computes Lie algebra cohomology H<sup>\*</sup>(𝔤; ℝ) using the exterior derivative of left-invariant differential forms on a Lie group G.

**Problem.** For a compact connected Lie group G with Lie algebra 𝔤, the inclusion of bi-invariant differential forms induces an isomorphism H<sup>\*</sup>(G; ℝ) ≅ (∧<sup>\*</sup> 𝔤\*)<sup>G</sup> ≅ H<sup>\*</sup>(𝔤; ℝ) (Cartan–Chevalley–Eilenberg theorem).

**How the definition helps.** Haar averaging over the connected group G is homotopic to the identity on forms, so every de Rham class has a unique bi-invariant representative with zero exterior derivative (our own). Computing the real cohomology of a compact Lie group becomes pure finite-dimensional invariant theory.

**Wikipedia:** [Lie algebra cohomology](https://en.wikipedia.org/wiki/Lie_algebra_cohomology). It says: “In mathematics, Lie algebra cohomology is a cohomology theory for Lie algebras. It was first introduced in 1929 by Élie Cartan to study the topology of Lie groups and homogeneous spaces by relating cohomological methods of Georges de Rham to properties of the Lie algebra.”

**Sources:**

- C. Chevalley and S. Eilenberg, Cohomology theory of Lie groups and Lie algebras, Trans. AMS (1948)

### Bruhat cells give flag manifolds even-dimensional CW bases indexed by W

**Remember:** Decomposing G/B into affine Bruhat cells BwB/B gives only even-dimensional cells, making H\_\*(G/B; ℤ) free with basis W.

*Makes the theorem clean to state or prove.* Rank \#2272. MSC 57T15 (Homology and cohomology of homogeneous spaces of Lie groups), 14M15. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a reductive complex group G with Borel subgroup B and Weyl group W, the Bruhat decomposition partitions G/B into disjoint Schubert cells C<sub>w</sub> = BwB/B ≅ ℂ<sup>ℓ(w)</sup> indexed by elements w ∈ W.

**Problem.** Every flag manifold G/B is torsion-free with zero odd homology and free integral homology basis indexed by W, with Betti number b<sub>2k</sub>(G/B) equal to the count of Weyl elements of length k.

**How the definition helps.** Because every Bruhat cell has even real dimension 2ℓ(w), all boundary maps in the cellular chain complex vanish identically, making homology literally the free abelian group on the cells (our own). Counting Poincaré polynomials of flag manifolds reduces to Weyl group combinatorics.

**Wikipedia:** [Bruhat decomposition](https://en.wikipedia.org/wiki/Bruhat_decomposition). It says: “In mathematics, the Bruhat decomposition (introduced by François Bruhat for classical groups and by Claude Chevalley in general) G=BWB of certain algebraic groups G=BWB into cells can be regarded as a general expression of the principle of Gauss–Jordan elimination. It is related to the Schubert cell decomposition of flag varieties.”

**Sources:**

- A. Borel, Linear Algebraic Groups (1991)

### Hopf algebra comultiplication forces Lie group cohomology to be exterior

**Remember:** Group multiplication makes H\*(G; ℚ) a Hopf algebra, forcing it to be an exterior algebra on odd generators.

*True by definition.* Rank \#2641. MSC 57T05 (Hopf algebras (aspects of homology and homotopy of topological groups)), 57T10, 55P45. arXiv math.AT, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A graded Hopf algebra over a field combines a graded-commutative associative algebra with a compatible algebra-homomorphism comultiplication Δ : H → H ⊗ H and counit.

**Problem.** Hopf's theorem: the rational cohomology ring of any compact connected Lie group (or finite-dimensional H-space) is a free exterior algebra on odd-degree generators, like a product of odd spheres.

**How the definition helps.** Any even-degree algebra generator x would have nonzero powers x<sup>k</sup> of unbounded degree unless killed by relations, which the algebra homomorphism Δ(x) = x ⊗ 1 + 1 ⊗ x + ∑ a<sub>i</sub> ⊗ b<sub>i</sub> forbids in characteristic zero (our own). Thus finite-dimensionality forces all generators to have odd degree and square to zero (our own).

**Wikipedia:** [Hopf algebra](https://en.wikipedia.org/wiki/Hopf_algebra). It says: “The cohomology algebra (over a field K) of a Lie group G is a Hopf algebra: the multiplication is provided by the cup product, and the comultiplication by the group multiplication G×G→G.”

**Sources:**

- Heinz Hopf, Über die Topologie der Gruppen-Mannigfaltigkeiten und ihrer Verallgemeinerungen, Ann. of Math. 42 (1941), 22–52

### Borel's presentation turns flag-manifold cohomology into coinvariants of W

**Remember:** Quotienting polynomials on the maximal torus by positive-degree Weyl invariants yields the exact rational cohomology of G/T.

*Makes the theorem clean to state or prove.* Rank \#3159. MSC 57T15 (Homology and cohomology of homogeneous spaces of Lie groups), 57T10. arXiv math.AT, math.CO. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The flag manifold G/T of a compact connected Lie group G modulo a maximal torus T carries canonical line bundles indexed by weights in 𝔱\*, defining the characteristic homomorphism S(𝔱\*) → H<sup>\*</sup>(G/T; ℝ).

**Problem.** The characteristic map induces a ring isomorphism from the Weyl coinvariant algebra S(𝔱\*)/(S(𝔱\*)<sup>W\_+</sup>) onto H<sup>\*</sup>(G/T; ℝ) (Borel's theorem).

**How the definition helps.** Because the bundle G → G/T pulls back from the universal fibration G/T → BT → BG, positive-degree Weyl invariants in H<sup>\*</sup>(BG) pull back to zero and generate the exact kernel of the Surjective edge map (our own). Flag-manifold intersection theory becomes polynomial quotient algebra.

**Wikipedia:** [Generalized flag variety](https://en.wikipedia.org/wiki/Generalized_flag_variety). It says: “In mathematics, a generalized flag variety (or simply flag variety) is a homogeneous space whose points are flags in a finite-dimensional vector space V over a field F. When F is the real or complex numbers, a generalized flag variety is a smooth or complex manifold, called a real or complex flag manifold.”

**Sources:**

- M. Mimura and H. Toda, Topology of Lie Groups, I and II (1991)

### Stiefel manifolds fiber by spheres to govern frames and bundle obstructions

**Remember:** Dropping one frame vector at a time fibers V<sub>k</sub>(ℝⁿ) over spheres, revealing its connectivity and mod-2 cohomology directly.

*Makes the theorem clean to state or prove.* Rank \#4963. MSC 57T15 (Homology and cohomology of homogeneous spaces of Lie groups), 57R25, 55R25. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Stiefel manifold V<sub>k</sub>(ℝⁿ) = O(n)/O(n−k) is the compact homogeneous manifold of all orthonormal k-frames in ℝⁿ (with unitary and quaternionic analogues V<sub>k</sub>(ℂⁿ), V<sub>k</sub>(ℍⁿ)).

**Problem.** V<sub>k</sub>(ℝⁿ) is (n−k−1)-connected with π<sub>n−k</sub>(V<sub>k</sub>(ℝⁿ)) equal to ℤ or ℤ/2, governing the primary obstruction to finding k linearly independent sections of a rank-n vector bundle.

**How the definition helps.** Forgetting the last vector produces an iterated tower of sphere bundles S<sup>n−k</sup> → V<sub>k</sub>(ℝⁿ) → V<sub>k−1</sub>(ℝⁿ), so the homotopy long exact sequence reads off connectivity inductively from spheres (our own). Stiefel–Whitney classes originally arose as these exact frame obstructions.

**Wikipedia:** [Stiefel manifold](https://en.wikipedia.org/wiki/Stiefel_manifold). It says: “In mathematics, the Stiefel manifold Vk(ℝn) is the set of all orthonormal k-frames in ℝn; that is, the set of ordered orthonormal k-tuples of vectors in ℝn. Likewise one can define the complex Stiefel manifold Vk(ℂn) of orthonormal k-frames in ℂn and the quaternionic Stiefel manifold Vk(ℍn) of orthonormal k-frames in ℍn.”

**Sources:**

- N. Steenrod, The Topology of Fibre Bundles (1951)

### The Pontryagin product turns H-space multiplication into a graded homology ring

**Remember:** Pushing homology cross-products forward along μ: G × G → G equips H\_\*(G) with an associative ring structure dual to Δ.

*True by definition.* Rank \#5639. MSC 57T05 (Hopf algebras (aspects of homology and homotopy of topological groups)), 57T25, 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an H-space (G, μ), the Pontryagin product on homology is the map H<sub>p</sub>(G) ⊗ H<sub>q</sub>(G) → H<sub>p+q</sub>(G) defined by the composite μ\_\* ∘ × of the homology cross product and μ\_\*.

**Problem.** For any topological group G (or loop space ΩX), the Pontryagin product makes H\_\*(G; k) a graded Hopf algebra, and for a homotopy-commutative H-space (such as Ω²X) it is graded-commutative.

**How the definition helps.** Functoriality of homology automatically promotes homotopy associativity and units of μ into ring axioms on H\_\*(G), compatible with the diagonal coproduct (our own). Homology of topological groups thus gains full algebraic ring power alongside cohomology.

**Wikipedia:** [Pontryagin product](https://en.wikipedia.org/wiki/Pontryagin_product). It says: “In mathematics, the Pontryagin product, introduced by Lev Pontryagin (1939), is a product on the homology of a topological space induced by a product on the topological space. Special cases include the Pontryagin product on the homology of an abelian group, the Pontryagin product on an H-space, and the Pontryagin product on a loop space.”

**Sources:**

- A. Hatcher, Algebraic Topology (2002)

### Whitehead and Samelson products give homotopy groups a graded Lie bracket

**Remember:** Attaching maps of product cells (or commutators in ΩX) define a graded Lie bracket on π\_\*(X) that vanishes on H-spaces.

*Makes the theorem clean to state or prove.* Rank \#8598. MSC 57T20 (Homotopy groups of topological groups and homogeneous spaces), 55Q15. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Whitehead product \[α, β\] ∈ π<sub>p+q−1</sub>(X) pulls back α ∨ β along the attaching map S<sup>p+q−1</sup> → S<sup>p</sup> ∨ S<sup>q</sup> of the top cell of S<sup>p</sup> × S<sup>q</sup>; adjointly on ΩX it is the Samelson commutator product.

**Problem.** The shifted homotopy groups π<sub>\*+1</sub>(X) form a graded Lie algebra under the Whitehead product, and all Whitehead products vanish identically whenever X is an H-space.

**How the definition helps.** An H-space multiplication extends any map S<sup>p</sup> ∨ S<sup>q</sup> → X across the product S<sup>p</sup> × S<sup>q</sup>, nullhomotoping the attaching map immediately (our own). Nonzero Whitehead products like \[ι₂, ι₂\] = 2η on S² therefore obstruct H-space structures.

**Wikipedia:** [Whitehead product](https://en.wikipedia.org/wiki/Whitehead_product). It says: “In mathematics, the Whitehead product is a graded quasi-Lie algebra structure on the homotopy groups of a space. It was defined by J. H. C. Whitehead in (Whitehead 1941).”

**Sources:**

- G. W. Whitehead, Elements of Homotopy Theory (1978)

### Relaxing group axioms to H-spaces still makes π₁ abelian

**Remember:** A homotopy-unital product alone gives an Eckmann–Hilton slide making π₁ abelian and H\*(X) a Hopf algebra.

*True by definition.* Rank \#10148. MSC 57T25 (Homology and cohomology of H-spaces), 55P45. arXiv math.AT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An H-space is a pointed topological space (X, e) with a continuous multiplication μ : X × X → X such that x ↦ μ(x, e) and x ↦ μ(e, x) are each homotopic to the identity.

**Problem.** Every H-space has an abelian fundamental group, and its cohomology ring over a field (when finite-type) is a graded Hopf algebra.

**How the definition helps.** Given two loops f and g at e, the square (a, b) ↦ μ(f(a), g(b)) directly homotopes the concatenation f·g to g·f without needing associativity or inverses (our own). Pulling back cohomology along μ gives the comultiplication Δ = μ\* compatible with the cup product (our own).

**Wikipedia:** [H-space](https://en.wikipedia.org/wiki/H-space). It says: “The fundamental group of an H-space is abelian.”

**Sources:**

- Allen Hatcher, Algebraic Topology (2002)

### Persistent homology turns filtered complexes into stable multiscale shape barcodes

**Remember:** Tracking homology generators across a nested filtration yields a multiset of birth-death bars stable under small data noise.

*Makes the theorem clean to state or prove.* Rank \#1794. MSC 57Z25 (Relations of manifolds and cell complexes with computer and data science), 55N31, 62R40. arXiv math.AT, cs.CG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a filtration K<sub>0</sub> ⊂ K<sub>1</sub> ⊂ … ⊂ K<sub>m</sub> of simplicial complexes, persistent homology records the images of inclusion-induced maps H<sub>p</sub>(K<sub>i</sub>) → H<sub>p</sub>(K<sub>j</sub>), decomposing over a field into a unique persistence barcode of birth-death intervals.

**Problem.** Perturbing the filtration function by at most ε moves the persistence diagram by at most ε in bottleneck distance, guaranteeing noise robustness for topological data analysis (Cohen-Steiner–Edelsbrunner–Harer stability theorem).

**How the definition helps.** Viewing filtered homology as a graded module over k\[t\] invokes the PID structure theorem to split features cleanly into intervals, while interleaving maps bound barcode shifts by function perturbations (our own). Multiscale homology thus becomes a stable summary statistic for high-dimensional data.

**Wikipedia:** [Persistent homology](https://en.wikipedia.org/wiki/Persistent_homology). It says: “In topological data analysis, persistent homology is a method for computing topological features of a space at different spatial resolutions. More persistent features are detected over a wide range of spatial scales and are deemed more likely to represent true features of the underlying space rather than artifacts of sampling, noise, or particular choice of parameters.”

**Sources:**

- H. Edelsbrunner and J. Harer, Computational Topology: An Introduction (2010)

### Čech ball nerves recover offset homotopy type via the nerve theorem

**Remember:** Recording nonempty intersections of convex ε-balls builds a finite simplicial complex homotopy equivalent to their union.

*Makes the theorem clean to state or prove.* Rank \#3185. MSC 57Z25 (Relations of manifolds and cell complexes with computer and data science), 55U10, 62R40. arXiv math.AT, cs.CG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The Čech complex Č\_ε(X) of a point cloud X ⊂ ℝ<sup>d</sup> is the nerve of the cover by closed ε-balls centered at points of X, having a simplex σ whenever the balls centered at vertices of σ share a common point.

**Problem.** Because every nonempty finite intersection of Euclidean balls is convex and hence contractible, the Čech complex Č\_ε(X) is homotopy equivalent to the union of the ε-balls (Nerve theorem).

**How the definition helps.** Replacing a continuous union of balls by its combinatorial intersection nerve preserves exact homotopy type whenever overlaps are contractible, turning continuous geometric unions into finite chain complexes (our own). Computing homology of noisy point clouds thus reduces to finite linear algebra.

**Wikipedia:** [Čech complex](https://en.wikipedia.org/wiki/%C4%8Cech_complex). It says: “In other words, the Čech complex is the nerve of the set of ε-balls centered at points of X. By the nerve lemma, the Čech complex is homotopy equivalent to the union of the balls, also known as the offset filtration.”

**Sources:**

- A. Hatcher, Algebraic Topology (2002)

### Patching gauge potentials on S² quantizes Dirac magnetic monopole charge via c₁

**Remember:** Gluing hemisphere U(1) gauge potentials around a magnetic monopole quantizes magnetic charge via c₁ on S².

*Makes the theorem clean to state or prove.* Rank \#4155. MSC 57Z05 (Relations of manifolds and cell complexes with physics), 53C07. arXiv hep-th, math-ph. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Dirac magnetic monopole is a U(1) principal bundle with connection over ℝ³ ∖ {0} ≃ S² whose curvature 2-form F represents the radial magnetic field, glued along the equator by a gauge transition g: S¹ → U(1).

**Problem.** Because U(1)-bundles over S² are classified by π₁(U(1)) = ℤ (the first Chern number c₁), the product of electric and magnetic charges must be an integer multiple of ℏ/2 (Dirac quantization condition).

**How the definition helps.** Replacing a singular global vector potential with two smooth hemisphere potentials glued by a single-valued U(1) clutching map forces the total flux ∫<sub>S²</sub> F/2π to equal the integer winding number of the transition map (our own). Charge quantization becomes a topological theorem.

**Wikipedia:** [Magnetic monopole](https://en.wikipedia.org/wiki/Magnetic_monopole). It says: “In particle physics, a magnetic monopole is a hypothetical particle that is an isolated magnet with only one magnetic pole (a north pole without a south pole or vice versa). A magnetic monopole would have a net north or south "magnetic charge".”

**Sources:**

- T. T. Wu and C. N. Yang, Concept of nonintegrable phase factors and global formulation of gauge fields, Phys. Rev. D (1975)

### Vietoris–Rips complexes turn pairwise metric thresholds into flag complexes

**Remember:** Filling every clique of diameter ≤ δ builds a complex from pairwise distances alone, interleaving with Čech.

*True by definition.* Rank \#4998. MSC 57Z25 (Relations of manifolds and cell complexes with computer and data science), 55N31, 62R40. arXiv cs.CG, math.AT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The Vietoris–Rips complex VR\_δ(X) of a metric space X at scale δ is the abstract simplicial complex whose simplices are all finite subsets of X with pairwise distances at most δ.

**Problem.** VR\_δ(X) is completely determined by its 1-skeleton graph and interleaves with the Čech complex via Čech\_δ(X) ⊂ VR<sub>2δ</sub>(X) ⊂ Čech<sub>2δ</sub>(X), recovering manifold homotopy type from dense samples (Hausmann–Latschev).

**How the definition helps.** Requiring only pairwise distance bounds avoids checking high-dimensional ambient ball intersections, while the factor-of-2 interleaving transfers Čech homotopy guarantees onto fast graph-clique computations (our own). This makes persistent homology computationally tractable in arbitrary metric spaces.

**Wikipedia:** [Vietoris–Rips complex](https://en.wikipedia.org/wiki/Vietoris%E2%80%93Rips_complex). It says: “It can be defined from any metric space M and distance δ by forming a simplex for every finite set of points that has diameter no more than δ. In other words, if a finite set S has the property that the distance between every pair of points in S is at most δ, then S is included as a simplex in the complex.”

**Sources:**

- J.-C. Hausmann, On the Vietoris–Rips complexes and a cohomology theory for metric spaces, Ann. of Math. Stud. 138 (1995)

### Homotopy groups of order-parameter manifolds classify stable topological defects

**Remember:** Enclosing a defect by a sphere S<sup>k</sup> maps into the vacuum manifold M, making π<sub>k</sub>(M) classify stable defects.

*Makes the theorem clean to state or prove.* Rank \#5671. MSC 57Z05 (Relations of manifolds and cell complexes with physics), 82D30. arXiv cond-mat.soft, hep-th. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A topological defect of codimension k+1 in an ordered medium with order-parameter manifold M is a singularity whose field restricts on a linking k-sphere S<sup>k</sup> to a nontrivial homotopy class in π<sub>k</sub>(M).

**Problem.** Defects cannot be smoothly relaxed away precisely when their class in π<sub>k</sub>(M) is nonzero, and defect coalescence follows the group law (or conjugacy classes of π₁(M) for non-abelian defects in biaxial nematics) (Toulouse–Kléman–Mermin).

**How the definition helps.** Surrounding a singularity by a small sphere converts physical stability against continuous deformations directly into non-nullhomotopy in π<sub>k</sub>(M) (our own). Vortices, hedgehogs, skyrmions, and cosmic strings all obey one unified homotopy classification.

**Wikipedia:** [Topological defect](https://en.wikipedia.org/wiki/Topological_defect). It says: “The stability arises from an obstruction to the decay, which is explained by having the soliton belong to a different topological homotopy class or cohomology class than the base physical system. More simply: it is not possible to continuously transform the system with a soliton in it, to one without it.”

**Sources:**

- N. D. Mermin, The topological theory of defects in ordered media, Rev. Mod. Phys. (1979)

### Combinatorial rigidity predicts linkage flexibility from generic manifold dimension

**Remember:** Testing whether the edge-length rigidity matrix has maximal rank turns planar bar-joint rigidity into Laman's subgraph count.

*Makes the theorem clean to state or prove.* Rank \#8626. MSC 57Z20 (Relations of manifolds and cell complexes with engineering), 52C25. arXiv math.CO, math.MG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A bar-and-joint framework (G, p) in ℝ<sup>d</sup> is infinitesimally rigid if the kernel of the Jacobian of the squared edge-length map consists solely of trivial rigid motions of ℝ<sup>d</sup>.

**Problem.** A generic planar bar-and-joint graph G = (V, E) is minimally rigid if and only if \|E\| = 2\|V\| − 3 and every induced subgraph on k ≥ 2 vertices has at most 2k − 3 edges (Pollaczek-Geiringer–Laman theorem).

**How the definition helps.** Linearizing quadratic distance constraints to the rigidity matrix turns local manifold dimension into linear algebra, where generic full rank becomes a purely combinatorial matroid sparsity condition in dimension 2 (our own). In dimension 3, subtle dependencies like the double banana break pure counting.

**Wikipedia:** [Structural rigidity](https://en.wikipedia.org/wiki/Structural_rigidity). It says: “In discrete geometry and mechanics, structural rigidity is a combinatorial theory for predicting the flexibility of ensembles formed by rigid bodies connected by flexible linkages or hinges.”

**Sources:**

- G. Laman, On graphs and rigidity of plane skeletal structures, J. Eng. Math. (1970)

### Reeb graphs contract scalar level-set components into 1D topological skeletons

**Remember:** Quotienting each connected component of f⁻¹(c) to a single point compresses a manifold's Morse evolution into a 1D graph.

*Makes the theorem clean to state or prove.* Rank \#8663. MSC 57Z25 (Relations of manifolds and cell complexes with computer and data science), 57R70. arXiv cs.CG, math.GT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** The Reeb graph R(M, f) of a continuous real-valued function f: M → ℝ is the quotient space of M identifying two points whenever they lie in the same connected component of the same level set f⁻¹(c).

**Problem.** For a Morse function on a compact manifold, the Reeb graph is a finite 1-dimensional cell complex whose vertices track critical level-set merges and splits, bounding first Betti number b₁(R) ≤ b₁(M) and motivating the Mapper algorithm.

**How the definition helps.** Collapsing each level component eliminates redundant transverse geometry while preserving branching and loop topology across function values (our own). Discretizing level sets into overlapping open intervals turns the Reeb graph directly into the Mapper graph for high-dimensional data.

**Wikipedia:** [Reeb graph](https://en.wikipedia.org/wiki/Reeb_graph). It says: “A Reeb graph (named after Georges Reeb by René Thom) is a mathematical object reflecting the evolution of the level sets of a real-valued function on a manifold. Reeb graphs have also found a wide variety of applications in computational geometry and computer graphics, including topology-based shape matching and topological data analysis.”

**Sources:**

- G. Singh, F. Mémoli, and G. Carlsson, Topological methods for the analysis of high dimensional data sets, Eurographics (2007)

### Rational 2-tangles decode enzyme-driven DNA site-specific recombination

**Remember:** Splitting enzyme-bound DNA into an outside substrate tangle plus an inside enzyme tangle solves strand-exchange topology.

*Makes the theorem clean to state or prove.* Rank \#10934. MSC 57Z10 (Relations of manifolds and cell complexes with biology), 57K10. arXiv math.GT, q-bio.BM. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Conway 2-tangle is a proper embedding of two disjoint arcs into a 3-ball with four fixed boundary endpoints, which models the enzyme-bound DNA synaptic complex while the exterior DNA forms a complementary tangle.

**Problem.** Observing just a few knotted and linked products of processive site-specific recombination uniquely determines the rational tangle surgery performed by enzymes such as Tn3 resolvase (Ernst–Sumners tangle calculus).

**How the definition helps.** Isolating the unobservable enzyme core inside a 3-ball converts biochemical strand exchange into rational tangle replacement, turning observed DNA knots into algebraic tangle equations solved via Conway fractions (our own). Topology thus reveals sub-microscopic molecular mechanisms.

**Wikipedia:** [Tangle (mathematics)](https://en.wikipedia.org/wiki/Tangle_%28mathematics%29). It says: “In John Conway's definition, an n-tangle is a proper embedding of the disjoint union of n arcs into a 3-ball; the embedding must send the endpoints of the arcs to 2n marked points on the ball's boundary. Two n-tangles are considered equivalent if there is an ambient isotopy of one tangle to the other keeping the boundary of the 3-ball fixed.”

**Sources:**

- C. Ernst and D. W. Sumners, A calculus for rational tangles: applications to DNA recombination, Math. Proc. Camb. Phil. Soc. (1990)

### Molecular knots embed nontrivial knot invariants into polymers and proteins

**Remember:** Closing polymer backbones consistently lets knot polynomials classify trefoil and figure-eight folds in molecules.

*Makes the theorem clean to state or prove.* Rank \#12292. MSC 57Z15 (Relations of manifolds and cell complexes with chemistry), 57Z10. arXiv q-bio.BM, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A molecular knot is a single cyclic (or canonically closed) molecular backbone embedded in ℝ³ in a nontrivial knot type, classified by topological knot invariants such as the Alexander or Jones polynomial.

**Problem.** Topological knot invariants distinguish synthetic molecular trefoils and detect deeply knotted protein backbones, predicting mechanical strength and folding constraints.

**How the definition helps.** Representing a flexible polymer backbone as a tame polygonal curve in ℝ³ lets polynomial knot invariants separate topologically trapped conformations that share identical chemical formulas (our own). In open proteins, stochastic closure statistics convert knot invariants into robust structural descriptors.

**Wikipedia:** [Molecular knot](https://en.wikipedia.org/wiki/Molecular_knot). It says: “In chemistry, a molecular knot is a mechanically interlocked molecular architecture that is analogous to a macroscopic knot. Naturally-forming molecular knots are found in organic molecules like DNA, RNA, and proteins.”

**Sources:**

- W. R. Taylor, A deeply knotted protein structure and how it might fold, Nature (2000)

### Smoothness forces definite 4-manifold intersection forms to diagonalize

**Remember:** Donaldson's theorem diagonalizes definite smooth 4-manifold forms over ℤ, proving Freedman's E₈ is non-smoothable.

*Rules out counterexamples.* Rank \#1640. MSC 57K41 (Invariants of 4-manifolds (including Donaldson and Seiberg-Witten invariants)), 57R10. arXiv math.GT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A smooth four-manifold is one with an atlas whose transition maps are smooth. The intersection form of a closed oriented four-manifold pairs second homology classes modulo torsion by signed intersection. The form is definite when all nonzero classes have squares of one strict sign.

**Problem.** Donaldson's theorem. If a closed, oriented, simply connected smooth 4-manifold has definite intersection form, some integer basis makes the form diagonal.

**How the definition helps.** Smoothness excludes Freedman's E₈ manifold, whose definite form has determinant one but only even squares, so it is not diagonal (our own comparison). A definite diagonal form of determinant one has only ±1 on its diagonal, so it has a class of square ±1. Donaldson proves diagonalizability in the smooth case by studying differential equations on the manifold.

**Wikipedia:** [Donaldson's theorem](https://en.wikipedia.org/wiki/Donaldson%27s_theorem). It says: “a definite intersection form of a closed, oriented, smooth manifold of dimension 4 is diagonalizable”

**Sources:**

- [S. K. Donaldson, An application of gauge theory to four-dimensional topology (1983).](https://doi.org/10.4310/jdg/1214437665)

### Khovanov homology categorifies the Jones polynomial and detects the unknot

**Remember:** Lifting the Kauffman state cube to a bigraded homology recovers the Jones polynomial as χ and detects the unknot.

*Makes the theorem clean to state or prove.* Rank \#3493. MSC 57K18 (Homology theories in knot theory (Khovanov, Heegaard-Floer, etc.)), 57K10, 57R58. arXiv math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Take a knot diagram with n crossings. Each crossing can be smoothed in two ways, so there are 2ⁿ smoothings, each a set of circles, at the corners of a cube. Let V be the free abelian group on 1 and x. A corner gets one tensor factor V for each circle. Along an edge two circles merge or one splits. A merge maps 1 ⊗ 1 to 1, 1 ⊗ x and x ⊗ 1 to x, and x ⊗ x to 0. A split maps 1 to 1 ⊗ x + x ⊗ 1 and x to x ⊗ x. With signs these maps give a differential, and Khovanov homology is its homology. The reduced version keeps the terms in which a marked circle carries x.

**Problem.** Khovanov homology does not depend on the diagram (Khovanov). A knot in the 3-sphere is the unknot exactly when its reduced Khovanov homology has rank 1 (Kronheimer and Mrowka). For the trefoil the rank is 3. It is not known whether the Jones polynomial, the graded Euler characteristic of Khovanov homology, detects the unknot.

**How the definition helps.** A homology group, unlike a polynomial, can start a spectral sequence, and the rank can only go down along it. Kronheimer and Mrowka build one from reduced Khovanov homology to instanton knot homology, which they identify with sutured instanton homology. That homology was known to have rank more than 1 for every nontrivial knot. Check: the unknot has a diagram with one circle, so its reduced complex is ℤ (our own check). The work is in gauge theory.

**Wikipedia:** [Khovanov homology](https://en.wikipedia.org/wiki/Khovanov_homology). It says: “Although the Khovanov homology detects the unknot, it is not yet known if the Jones polynomial does.”

**Paper or page:** [Khovanov homology is an unknot-detector](https://arxiv.org/abs/1005.4346). It says: “We prove that a knot is the unknot if and only if its reduced Khovanov cohomology has rank 1.”

**Sources:**

- [P. B. Kronheimer and T. S. Mrowka, Khovanov homology is an unknot-detector, Publications Mathématiques de l'IHÉS 113 (2011) 97–208](https://doi.org/10.1007/s10240-010-0030-y)
- [M. Khovanov, A categorification of the Jones polynomial, Duke Mathematical Journal 101 (2000) 359–426](https://doi.org/10.1215/S0012-7094-00-10131-7)

### Knot Floer homology categorifies Alexander's polynomial and detects genus

**Remember:** Filtering Heegaard Floer chains by a knot lifts Δ<sub>K</sub>(t) to bigraded groups whose top degree detects genus and fibering.

*Makes the theorem clean to state or prove.* Rank \#4465. MSC 57K18 (Homology theories in knot theory (Khovanov, Heegaard-Floer, etc.)), 57K14. arXiv math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Knot Floer homology HFK̂(K) is a bigraded abelian group built from a doubly pointed Heegaard diagram for K by counting pseudoholomorphic disks in the symmetric product of the Heegaard surface.

**Problem.** The graded Euler characteristic of knot Floer homology is the Alexander polynomial Δ<sub>K</sub>(t); moreover, its top Alexander grading equals the exact Seifert genus g(K) (Ozsváth–Szabó), and rank 1 there characterizes fibered knots (Ni).

**How the definition helps.** While the classical Alexander polynomial can suffer cancellation that underestimates knot genus, lifting it to a bigraded homology group eliminates cancellation so the maximal surviving grading sees the true minimal Seifert surface (our own). Combinatorial grid diagrams even make HFK̂(K) algorithmically computable (our own).

**Wikipedia:** [Alexander polynomial](https://en.wikipedia.org/wiki/Alexander_polynomial). It says: “The graded Euler characteristic of knot Floer homology is the Alexander polynomial. While the Alexander polynomial gives a lower bound on the genus of a knot, Ozsváth-Szabó showed that knot Floer homology detects the genus.”

**Sources:**

- Peter Ozsváth and Zoltán Szabó, Holomorphic disks and genus bounds, Geom. Topol. 8 (2004), 311–334
- Yi Ni, Knot Floer homology detects fibred knots, Invent. Math. 170 (2007), 577–608

### Thurston's compactification turns surface classification into a fixed-point proof

**Remember:** Compactifying Teichmüller space to a ball with projective foliations lets Brouwer's theorem classify Mod(S).

*True by definition.* Rank \#5986. MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 37E30, 30F60. arXiv math.GT, math.DS. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let S be a closed orientable surface of genus g ≥ 2. Its Teichmüller space T(S) is the space of hyperbolic metrics on S, those of constant curvature −1, up to isotopy, which is deformation by homeomorphisms that can be moved continuously to the identity. The Thurston compactification sends each metric to the function that gives the geodesic length of every simple closed curve, viewed up to scale, and takes the closure of the image.

**Problem.** Every orientation-preserving mapping class of S, that is every orientation-preserving homeomorphism of S up to isotopy, is of finite order, reducible or pseudo-Anosov (Thurston). Reducible means that it preserves, up to isotopy, a nonempty finite set of disjoint and pairwise non-isotopic simple closed curves, none of which bounds a disk; pseudo-Anosov means that it stretches one measured foliation by a factor λ &gt; 1 and shrinks a transverse one by 1/λ.

**How the definition helps.** Thurston proved that the compactification is a closed ball of dimension 6g − 6 and that each mapping class acts on it by a homeomorphism, so Brouwer's fixed point theorem gives a fixed point. A fixed point inside T(S) gives a class of finite order. A fixed point on the boundary is a measured foliation, a family of curves that fills S with a width across the curves, which the class multiplies by a constant; if the foliation has a closed leaf the class is reducible, and otherwise one finds a second fixed point, a transverse foliation, and deduces that the class is pseudo-Anosov. The work went into the proof that the closure is a ball, and into this boundary case.

**Wikipedia:** [Thurston boundary](https://en.wikipedia.org/wiki/Thurston_boundary), [Nielsen–Thurston classification](https://en.wikipedia.org/wiki/Nielsen%E2%80%93Thurston_classification). It says: “The proof relies on the Brouwer fixed point theorem applied to the action of φ on the Thurston compactification 𝒯̄. If the fixed point is in the interior then the class is of finite order; if it is on the boundary and the underlying foliation has a closed leaf then it is reducible; in the remaining case it is possible to show that there is another fixed point corresponding to a transverse measured foliation, and to deduce the pseudo-Anosov property.”

**Sources:**

- [William P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bulletin of the American Mathematical Society 19 (1988), 417–431](https://doi.org/10.1090/S0273-0979-1988-15685-6)
- [Albert Fathi, François Laudenbach and Valentin Poénaru, Thurston's Work on Surfaces, Princeton University Press (2012), translated from the 1979 French original](https://doi.org/10.1515/9781400839032)

### Scaling transverse foliations keeps pseudo-Anosov maps from fixing curves

**Remember:** A pseudo-Anosov map stretches one transverse foliation by λ &gt; 1 and shrinks the other by 1/λ, fixing no curve.

*True by definition.* Rank \#10415. MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 37E30. arXiv math.GT, math.DS. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A measured foliation on a closed surface is a foliation by curves called leaves, with finitely many singular points, together with a transverse measure, which gives a width to each arc that crosses the leaves. A homeomorphism f of the surface is pseudo-Anosov if it preserves a transverse pair of measured foliations and multiplies their transverse measures by λ and 1/λ for some number λ &gt; 1.

**Problem.** No power f<sup>n</sup> with n ≠ 0 of a pseudo-Anosov map f takes an essential simple closed curve to a curve isotopic to it; essential means that the curve does not bound a disk. So f is never isotopic to a periodic map, or to a reducible map, one that preserves a finite set of disjoint essential curves.

**How the definition helps.** For a curve c, let m(c) be the least transverse measure of a curve isotopic to c, for the foliation whose measure f multiplies by λ. The definition gives m(f<sup>n</sup>(c)) = λ<sup>n·m</sup>(c), so if f<sup>n</sup>(c) is isotopic to c then m(c) = 0 (our own two-line argument). The work went into the lemma that m(c) &gt; 0 for every essential curve c. It holds because the foliations of a pseudo-Anosov map have no closed leaf and no leaf that joins two singular points.

**Wikipedia:** [Pseudo-Anosov map](https://en.wikipedia.org/wiki/Pseudo-Anosov_map), [Nielsen–Thurston classification](https://en.wikipedia.org/wiki/Nielsen%E2%80%93Thurston_classification). It says: “The three types in this classification are not mutually exclusive, though a pseudo-Anosov homeomorphism is never periodic or reducible.”

**Sources:**

- [Albert Fathi, François Laudenbach and Valentin Poénaru, Thurston's Work on Surfaces, Princeton University Press (2012), translated from the 1979 French original](https://doi.org/10.1515/9781400839032)
- [William P. Thurston, On the geometry and dynamics of diffeomorphisms of surfaces, Bulletin of the American Mathematical Society 19 (1988), 417–431](https://doi.org/10.1090/S0273-0979-1988-15685-6)

### H₂, its linking form, and w₂ classify simply connected 5-manifolds

**Remember:** Restricting to simply connected smooth 5-manifolds reduces diffeomorphism completely to H₂(M; ℤ), its linking form, and w₂.

*Makes the theorem clean to state or prove.* Rank \#10438. MSC 57K50 (Low-dimensional manifolds of specific dimension 5 or higher), 57R65. arXiv math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A closed simply connected smooth 5-manifold carries an integral second homology group H₂(M; ℤ), a skew-symmetric torsion linking form on Tor H₂(M; ℤ), and a second Stiefel–Whitney class w₂(M) ∈ H²(M; ℤ/2).

**Problem.** By the Smale–Barden theorem, two closed simply connected smooth 5-manifolds are diffeomorphic if and only if an isomorphism of their H₂ groups preserves both the linking form and w₂, and every such isomorphism is realized by a diffeomorphism.

**How the definition helps.** Because the h-cobordism theorem begins working in dimension 5 while middle-dimensional surgery obstructions vanish for simply connected 5-manifolds, all geometric complexity collapses to the algebraic triple (H₂, linking form, w₂) (our own).

**Wikipedia:** [5-manifold](https://en.wikipedia.org/wiki/5-manifold). It says: “Namely, two simply connected, smooth 5-manifolds are diffeomorphic if and only if there exists an isomorphism of their second homology groups with integer coefficients, preserving the linking form and the second Stiefel–Whitney class. Moreover, any such isomorphism in second homology is induced by some diffeomorphism.”

**Sources:**

- Barden, Simply Connected Five-Manifolds (1965)

### The curve complex gives the mapping class group a hyperbolic space to act on

**Remember:** Taking essential curves as vertices and disjoint collections as simplices builds a δ-hyperbolic complex for Mod(S).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11164. MSC 57K20 (2-dimensional topology (including mapping class groups of surfaces, Teichmüller theory, curve complexes, etc.)), 20F65, 20F67. arXiv math.GT, math.GR. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** The curve complex C(S) of a surface S has a vertex for each essential simple closed curve up to homotopy; essential means that the curve bounds neither a disk nor a disk with one puncture. A finite set of vertices spans a simplex when the curves can be made pairwise disjoint.

**Problem.** For a surface S of genus g with p punctures and 3g − 3 + p ≥ 2, the curve complex is a Gromov hyperbolic space (Masur and Minsky), and the mapping class group of S acts on it by isometries. With Bowditch's theorem that this action is acylindrical, the mapping class group, which is not a hyperbolic group, is acylindrically hyperbolic.

**How the definition helps.** A homeomorphism takes disjoint curves to disjoint curves, so the mapping class group, the group of homeomorphisms of S up to isotopy, acts on C(S) with no further proof. The group contains copies of ℤ<sup>2</sup>, generated by twists about two disjoint curves, and a hyperbolic group contains no such copy (our own remark). The complex is the space where hyperbolicity can be stated: Gromov hyperbolic means that all its triangles are uniformly thin. The work went into Masur and Minsky's proof of this, and into the proof that the action is acylindrical, a weak form of properness, which is due to Bowditch (our own attribution).

**Wikipedia:** [Curve complex](https://en.wikipedia.org/wiki/Curve_complex), [Acylindrically hyperbolic group](https://en.wikipedia.org/wiki/Acylindrically_hyperbolic_group), [Hyperbolic metric space](https://en.wikipedia.org/wiki/Hyperbolic_metric_space). It says: “While the mapping class group itself is not a hyperbolic group, the fact that C(S) is hyperbolic still has implications for its structure and geometry.”

**Sources:**

- [Howard A. Masur and Yair N. Minsky, Geometry of the complex of curves I: Hyperbolicity, Inventiones Mathematicae 138 (1999), 103–149](https://doi.org/10.1007/s002220050343)
- [Brian H. Bowditch, Tight geodesics in the curve complex, Inventiones Mathematicae 171 (2008), 281–300](https://doi.org/10.1007/s00222-007-0081-y)

### Quantum-dimension normalization cancels Kirby blowups in RT invariants

**Remember:** Weighting surgery links by quantum dimensions and dividing ±1-unknot factors cancels Kirby moves in RT theory.

*True by definition.* Rank \#12226. MSC 57K16 (Finite-type and quantum invariants, topological quantum field theories (TQFT)), 81T45. arXiv math.QA. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The Reshetikhin–Turaev link evaluation colors each component of a framed link by the sum of simple labels weighted by quantum dimension. Let u and v be its values on isolated unknots of framing +1 and −1, both nonzero. The normalized Reshetikhin–Turaev surgery value divides the link evaluation by u for each positive and by v for each negative eigenvalue of the linking matrix.

**Problem.** The normalized Reshetikhin–Turaev surgery value is unchanged by adding or removing an isolated unknot of framing +1 or −1.

**How the definition helps.** An isolated unknot of framing +1 multiplies the evaluation by u and adds one positive eigenvalue, so the normalization divides out exactly that u. Framing −1 works the same way with v. Full surgery invariance also needs the separate handle-slide identity.

**Wikipedia:** [Reshetikhin–Turaev invariant](https://en.wikipedia.org/wiki/Reshetikhin%E2%80%93Turaev_invariant). It says: “the first and second bracket ensure that RTᵣ(Mₗ) is invariant under blowing up/down”

**Sources:**

- [Reshetikhin and Turaev, Invariants of 3-manifolds via link polynomials and quantum groups](https://link.springer.com/article/10.1007/BF01239527)

### Topologically slice knots have square determinants

**Remember:** Bounding a locally flat disk in B⁴ forces Δ<sub>K</sub>(t) = f(t)f(t⁻¹), making every topologically slice knot have square det.

*Rules out counterexamples.* Rank \#12566. MSC 57K14 (Knot polynomials), 57K10. arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A knot is topologically slice if it bounds a locally flat disk in the four-ball that meets the boundary sphere exactly in the knot. Locally flat means that near each point the disk looks like a flat plane in four-space, or a half-plane at the boundary.

**Problem.** The absolute value of the Alexander polynomial at −1 is a square for every topologically slice knot.

**How the definition helps.** The Fox–Milnor theorem, which needs local flatness, writes the Alexander polynomial as f(t)f(1/t) up to a signed monomial. At t = −1 both factors equal f(−1), so the absolute value is a square (our own calculation). The trefoil, of determinant 3, bounds the cone on itself, a disk that is not locally flat at the cone point (our own counterexample).

**Wikipedia:** [Slice knot](https://en.wikipedia.org/wiki/Slice_knot). It says: “It follows that the knot's determinant (= Δ(−1)) is a square number.”

**Paper or page:** [Seifert forms and slice Euler characteristic of links](https://arxiv.org/abs/2405.14076v1). It says: “If L bounds a locally flat surface in B⁴ with Euler characteristic 1, then there exists F ∈ ℤ\[t\]”

**Sources:** none listed.

### Vassiliev crossing differences reduce top finite-type values to chord diagrams

**Remember:** Extending invariants via v(K×) = v(K₊) − v(K₋) makes order-n values on n-singular knots depend only on chords.

*True by definition.* Rank \#12578. MSC 57K16 (Finite-type and quantum invariants, topological quantum field theories (TQFT)). arXiv math.GT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A knot invariant v extends to knots with double points by v(K×) = v(K₊) − v(K₋), the difference of the positive and negative resolutions. It has degree at most n if it vanishes on all knots with n + 1 double points. The chord diagram of a singular knot records which pairs of points on the circle its double points join.

**Problem.** For an invariant of degree at most n, its value on a singular knot with n double points depends only on the chord diagram.

**How the definition helps.** With n double points, a crossing change alters v by a value on n + 1 double points, which is zero (our own). Two singular knots with n double points and the same chord diagram are related by isotopy and ordinary crossing changes (our own). To see this, fix matching neighbourhoods of the double points, then move the connecting arcs, letting them cross away from those neighbourhoods (our own). So v takes the same value on both.

**nLab:** [Vassiliev invariant](https://ncatlab.org/nlab/show/Vassiliev+invariant). It says: “Let v be a Vassiliev invariant of degree ≤ n. Then the value of v on a singular knot with n distinct double points depends only on the chord diagram of the singular knot, and not on the knot itself.”

**Sources:**

- [Dror Bar-Natan, On the Vassiliev knot invariants, Topology (1995)](https://doi.org/10.1016/0040-9383(95)93237-2)
- [Joan S. Birman and Xiao-Song Lin, Knot polynomials and Vassiliev's invariants, Inventiones Mathematicae (1993)](https://doi.org/10.1007/BF01231287)

### Pulled-back cocycles make Dijkgraaf–Witten invariants triangulation-free

**Remember:** Averaging ⟨φ\*ω, \[M\]⟩ over φ : π₁(M) → G turns group 3-cocycles into triangulation-free 3-manifold invariants.

*True by definition.* Rank \#13194. MSC 57K31 (Invariants of 3-manifolds (including skein modules, character varieties)), 20J06, 81T45. arXiv math.GT, hep-th. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Fix a finite group G and a class ω ∈ H³(BG; U(1)). For a closed, connected, oriented 3-manifold M, set Z(M) = (1/\|G\|) Σ\_φ ⟨φ\*ω, \[M\]⟩. The sum runs over homomorphisms φ: π₁(M) → G, each read as a map M → BG, and \[M\] is the fundamental class.

**Problem.** The Dijkgraaf–Witten value of a closed oriented 3-manifold is a topological invariant. It depends on the cocycle only through its cohomology class, and reversing the orientation of M replaces it by its complex conjugate.

**How the definition helps.** Each term pairs a cohomology class with a homology class, so no triangulation and no choice of cocycle enters (our own). Reversing orientation replaces \[M\] by −\[M\], which inverts each phase in U(1) (our own). The work moves into showing that the original sum of Dijkgraaf and Witten, over group labels on the edges of a triangulation, equals this formula. It also moves into the gluing laws proved by Freed and Quinn.

**nLab:** [Dijkgraaf-Witten theory](https://ncatlab.org/nlab/show/Dijkgraaf-Witten+theory). It says: “that sends a field φ to the evaluation of α(φ) on the fundamental class of Σ”

**Sources:**

- [R. Dijkgraaf and E. Witten, Topological gauge theories and group cohomology, Communications in Mathematical Physics 129 (1990), 393–429](https://doi.org/10.1007/BF02096988)
- [D. S. Freed and F. Quinn, Chern–Simons theory with finite gauge group, Communications in Mathematical Physics 156 (1993), 435–472](https://doi.org/10.1007/BF02096860)

### Virtual diagrams and knots in thickened surfaces define the same theory

**Remember:** Virtual diagrams modulo detour moves match knots in thickened surfaces up to handle stabilization.

*True by definition.* Rank \#13430. MSC 57K12 (Generalized knots (virtual knots, welded knots, quandles, etc.)). arXiv math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A virtual link diagram marks each crossing as classical or virtual. Virtual isotopy is generated by classical Reidemeister moves and detours, which redraw an arc that meets only virtual crossings and mark every new crossing virtual. The surface link of a virtual diagram lives in a thickened surface, where an added handle carries one strand of each virtual crossing.

**Problem.** Two virtual link diagrams are virtually isotopic exactly when their surface links are equivalent. Equivalence allows isotopy in the thickened surface, orientation-preserving surface diffeomorphisms and handle stabilization.

**How the definition helps.** A detour only changes how the surface link is drawn in the plane, so it keeps the surface link (our own explanation). The correspondence theorem of Kauffman and of Carter, Kamada and Saito proves both directions.

**Paper or page:** [New invariants for virtual knots via spanning surfaces](https://arxiv.org/abs/2207.08129). It says: “Two virtual link diagrams are virtually isotopic if and only if their surface embeddings are equivalent up to isotopy in the thickened surfaces, orientation-preserving diffeomorphisms of the surfaces, and one-handle stabilizations and destabilizations.”

**Sources:**

- [A. Juhász, L. H. Kauffman, E. Ogasa, New invariants for virtual knots via spanning surfaces, arXiv:2207.08129 (2024)](https://arxiv.org/abs/2207.08129)

### Marked metric graphs give Out(F<sub>n</sub>) a contractible Outer space

**Remember:** Modulating volume-1 marked metric graphs builds a contractible Teichmüller analogue on which Out(F<sub>n</sub>) acts properly.

*Makes the theorem clean to state or prove.* Rank \#10465. MSC 57M07 (Topological methods in group theory), 20F28. arXiv math.GR, math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Culler–Vogtmann Outer space CV<sub>n</sub> is the space of volume-1 metric graphs equipped with a homotopy equivalence (marking) from a fixed rose with n petals, up to marking-preserving isometry.

**Problem.** Outer space is contractible with a proper action of Out(F<sub>n</sub>) having finite stabilizers, immediately yielding virtual finite cohomological dimension and rational cohomology computations for Out(F<sub>n</sub>).

**How the definition helps.** Allowing edge lengths to vary continuously turns discrete graph changes into simplex faces whose spine is contractible, letting geometric actions replace pure algebra; proving contractibility uses optimal maps and Whiteheads's algorithm (our own).

**Wikipedia:** [Outer space (mathematics)](https://en.wikipedia.org/wiki/Outer_space_%28mathematics%29). It says: “The Culler–Vogtmann Outer space or just Outer space of a free group F<sub>n</sub> is a topological space consisting of the so-called "marked metric graph structures" of volume 1 on F<sub>n</sub>. The Outer space, denoted X<sub>n</sub> or CV<sub>n</sub>, comes equipped with a natural action of the group of outer automorphisms Out(F<sub>n</sub>) of F<sub>n</sub>.”

**Sources:**

- Culler &amp; Vogtmann, Moduli of graphs and automorphisms of free groups (1986)

### Finite-order symmetries of S³ cannot fix a knotted circle

**Remember:** Requiring an orientation-preserving diffeomorphism of S³ to have finite order forces its fixed circle to be unknotted.

*Makes the theorem clean to state or prove.* Rank \#10496. MSC 57M60 (Group actions on manifolds and cell complexes in low dimensions), 57S25. arXiv math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A periodic symmetry of S³ is a nontrivial orientation-preserving diffeomorphism f : S³ → S³ of finite order whose fixed-point set Fix(f), when nonempty, is by Smith theory a 1-dimensional circle.

**Problem.** The Smith conjecture (proved by Morgan, Bass, Thurston, Meeks–Yau, and Gordon–Litherland) asserts that the fixed circle of any finite-order orientation-preserving diffeomorphism of S³ must be unknotted.

**How the definition helps.** Smith's mod-p homology theory first forces Fix(f) to be a mod-p homology circle, while Thurston's hyperbolization of the quotient orbifold rules out knotted branch loci by showing the symmetry conjugates to an orthogonal rotation (our own).

**Wikipedia:** [Smith conjecture](https://en.wikipedia.org/wiki/Smith_conjecture). It says: “In mathematics, the Smith conjecture states that if f is a diffeomorphism of the 3-sphere of finite order, then the fixed point set of f cannot be a nontrivial knot. Paul A. Smith (1939) showed that a non-trivial orientation-preserving diffeomorphism of finite order with fixed points must have a fixed point set equal to a circle.”

**Sources:**

- Morgan &amp; Bass (eds.), The Smith Conjecture (1984)

### Switch-branched graphs encode surface curves and measured laminations

**Remember:** Merging parallel arcs at tangent switches with no bigon faces turns measured surface laminations into linear edge weights.

*Makes the theorem clean to state or prove.* Rank \#11199. MSC 57M50 (General geometric structures on low-dimensional manifolds), 57K20. arXiv math.GT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A train track on a surface is an embedded graph whose edges meet tangentially at finite vertices called switches, with complementary regions excluding smooth disks, bigons, and nullgons.

**Problem.** Non-negative branch weights satisfying the switch sum equations parameterize piecewise-linear coordinate charts on Thurston's space of measured geodesic laminations and simple closed curves.

**How the definition helps.** Enforcing tangent switches and excluding bigons forces carried curves to stay geodesic-like without backtracking, so weighted splitting moves represent all isotopy classes combinatorially (our own).

**Wikipedia:** [Train track (mathematics)](https://en.wikipedia.org/wiki/Train_track_%28mathematics%29). It says: “In the mathematical area of topology, a train track is a family of curves embedded on a surface, meeting the following conditions: The curves meet at a finite set of vertices called switches.”

**Sources:**

- Penner &amp; Harer, Combinatorics of Train Tracks (1992)

### Infinite plumbed towers (Casson handles) are genuine topological 2-handles

**Remember:** Infinite towers of self-plumbed disks turn out to be topological 2-handles D² × ℝ², classifying topological 4-manifolds.

*Makes the theorem clean to state or prove.* Rank \#2556. MSC 57N70 (Cobordism and concordance in topological manifolds), 57K40. arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A Casson handle is an open 4-manifold constructed as the infinite union of kinky handles (disks with finitely many transverse self-intersections whose double-point loops are capped by further kinky handles at each stage).

**Problem.** Freedman proved that every Casson handle is homeomorphic to the standard open 2-handle D² × ℝ², supplying the missing topological Whitney disk in dimension 4 to prove the 4D topological h-cobordism theorem and classify simply connected topological 4-manifolds.

**How the definition helps.** When the 4-dimensional smooth Whitney disk fails to embed, Casson's infinite tower pushes self-intersections off to infinity, and Freedman's re-embedding and Bing-shrinking machinery proves the resulting open tower is topologically standard (our own).

**Wikipedia:** [Casson handle](https://en.wikipedia.org/wiki/Casson_handle). It says: “In 4-dimensional topology, a branch of mathematics, a Casson handle is a 4-dimensional topological 2-handle constructed by an infinite procedure. Michael Freedman (1982) showed that Casson handles are topological 2-handles, and used this to classify simply connected compact topological 4-manifolds.”

**Sources:**

- Freedman, The topology of four-dimensional manifolds (1982)

### Fixing manifold category separates TOP, PL, and DIFF Poincaré theorems

**Remember:** Stating the generalized Poincaré conjecture separately in TOP, PL, and DIFF explains why it holds in all dims for TOP.

*Makes the theorem clean to state or prove.* Rank \#3530. MSC 57N30 (Engulfing in topological manifolds), 57N99. arXiv math.GT. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** In a fixed category (TOP, PL, or DIFF), the generalized Poincaré conjecture asks whether every closed n-manifold homotopy equivalent to Sⁿ is isomorphic in that category to the standard n-sphere.

**Problem.** The topological generalized Poincaré conjecture holds in every dimension (Smale, Stallings engulfing, Newman, Freedman, Perelman), PL holds in all dimensions except possibly 4, while DIFF fails starting in dimension 7.

**How the definition helps.** Distinguishing topological homeomorphism from smooth diffeomorphism prevents exotic smooth structures from appearing as counterexamples; Stallings' and Newman's engulfing theorems stretch two coordinate balls to cover the entire manifold in dim ≥ 5 (our own).

**Wikipedia:** [Generalized Poincaré conjecture](https://en.wikipedia.org/wiki/Generalized_Poincar%C3%A9_conjecture). It says: “Every homotopy sphere (a closed n-manifold which is homotopy equivalent to the n-sphere) in the chosen category (i.e. topological manifolds, PL manifolds, or smooth manifolds) is isomorphic in the chosen category (i.e. homeomorphic, PL-isomorphic, or diffeomorphic) to the standard n-sphere.”

**Sources:**

- Newman, The engulfing theorem for topological manifolds (1966)

### Double suspension turns every homology sphere into a topological sphere

**Remember:** Suspending a non-simply-connected homology sphere twice yields a genuine topological sphere whose triangulation is not PL.

*Makes the theorem clean to state or prove.* Rank \#5307. MSC 57N60 (Cellularity in topological manifolds), 57Q15. arXiv math.GT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The double suspension Σ²X = S¹ \* X of a homology n-sphere X is the join of X with a circle, carrying a natural simplicial triangulation whenever X is triangulated.

**Problem.** By the Edwards–Cannon double suspension theorem, Σ²X is homeomorphic to the standard (n+2)-sphere S<sup>n+2</sup>, producing simplicial triangulations of spheres (dim ≥ 5) whose vertex links are not spheres and hence are non-PL.

**How the definition helps.** Suspending twice supplies enough codimension (dim ≥ 5) for cell-like approximation and Bing shrinking to resolve the singular suspension circle S¹, while preserving the non-simply-connected link X in the triangulation (our own).

**Wikipedia:** [Double suspension theorem](https://en.wikipedia.org/wiki/Double_suspension_theorem). It says: “In geometric topology, the double suspension theorem of James W. Cannon (1979) and Robert D. Edwards states that the double suspension S²X of a homology sphere X is a topological sphere. If X is a piecewise-linear homology sphere but not a sphere, then its double suspension S²X is an example of a triangulation of a topological sphere that is not piecewise-linear.”

**Sources:**

- Cannon, Shrinking cell-like decompositions of manifolds: codimension three (1979)

### Well-behaved nested spheres bound a topological annulus in all dimensions

**Remember:** Requiring nested spheres to come from ball embeddings excludes wildness so the gap is always S<sup>n−1</sup> × \[0,1\].

*Rules out counterexamples.* Rank \#6019. MSC 57N45 (Flatness and tameness of topological manifolds), 57N50. arXiv math.GT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Given a homeomorphism h : ℝⁿ → ℝⁿ mapping the closed unit ball B into its interior, the region B \\ h(int B) is the topological shell trapped between the two locally flat spheres ∂B and h(∂B).

**Problem.** The annulus theorem (Radó, Moise, Kirby, Quinn) proves that in every dimension n, B \\ h(int B) is homeomorphic to the standard annulus S<sup>n−1</sup> × \[0, 1\], failing if wild embeddings are allowed.

**How the definition helps.** Requiring the inner sphere to be the image of ∂B under an ambient (or locally flat) embedding rules out wild Alexander horns; Brown–Gluck reduce the annulus theorem to stability of homeomorphisms, proved via Kirby's torus trick and Quinn's 4D ends (our own).

**Wikipedia:** [Annulus theorem](https://en.wikipedia.org/wiki/Annulus_theorem). It says: “The annulus theorem states that if any homeomorphism h of ℝⁿ to itself maps the unit ball B into its interior, then B − h(interior(B)) is homeomorphic to the annulus S<sup>n−1</sup> × \[0,1\].”

**Sources:**

- Quinn, Ends of maps III: Dimensions 4 and 5 (1982)

### Kirby's torus trick proves orientation-preserving homeomorphisms are stable

**Remember:** Pulling smooth structures back along Tⁿ \\ Dⁿ ↪︎ ℝⁿ proves every orientation-preserving homeomorphism of ℝⁿ is stable.

*Makes the theorem clean to state or prove.* Rank \#6733. MSC 57N37 (Isotopy and pseudo-isotopy), 57N45. arXiv math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A homeomorphism of ℝⁿ is stable if it is a finite composition of homeomorphisms each equal to the identity on some nonempty open set; Kirby's torus trick immerses Tⁿ \\ Dⁿ into ℝⁿ to pull back structures to a compact torus.

**Problem.** Kirby proved that every orientation-preserving homeomorphism of ℝⁿ (n ≥ 5) is stable, which by Brown–Gluck immediately implies the high-dimensional annulus theorem and underpins Kirby–Siebenmann theory.

**How the definition helps.** Transferring a wild homeomorphism of ℝⁿ onto the compact torus Tⁿ lets high-dimensional surgery classify homotopy tori up to bounded homeomorphism, whose universal cover lift gives the desired stability on ℝⁿ (our own).

**Wikipedia:** [Annulus theorem](https://en.wikipedia.org/wiki/Annulus_theorem). It says: “Robion Kirby's torus trick is a proof method employing an immersion of a punctured torus Tⁿ − Dⁿ into ℝⁿ, where then smooth structures can be pulled back along the immersion and be lifted to covers. The torus trick is used in Kirby's proof of the annulus theorem in dimensions n ≥ 5.”

**Sources:**

- Kirby, Stable homeomorphisms and the annulus conjecture (1969)

### The E₈ topological 4-manifold admits no smooth or triangulable structure

**Remember:** Capping the E₈ plumbing with a fake 4-ball creates a closed topological 4-manifold with no smooth or simplicial structure.

*Rules out counterexamples.* Rank \#6759. MSC 57N70 (Cobordism and concordance in topological manifolds), 57K40. arXiv math.GT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The E₈ manifold is the unique closed, simply connected topological 4-manifold whose intersection form on H₂(M; ℤ) is the positive-definite even unimodular E₈ lattice of signature 8.

**Problem.** Constructed by Freedman via plumbing and capping the Poincaré homology sphere boundary, the E₈ manifold has no smooth structure (by Rokhlin's and Donaldson's theorems) and no simplicial triangulation (by Casson's invariant).

**How the definition helps.** Realizing an even unimodular form of signature 8 contradicts Rokhlin's mod-16 signature divisibility for smooth spin 4-manifolds, immediately demonstrating the sharp gap between TOP and DIFF/PL in dimension 4 (our own).

**Wikipedia:** [E8 manifold](https://en.wikipedia.org/wiki/E8_manifold). It says: “The E₈ manifold is the unique compact, simply connected topological 4-manifold with intersection form the E₈ lattice. Rokhlin's theorem shows that it has no smooth structure (as does Donaldson's theorem), and in fact, combined with the work of Andrew Casson on the Casson invariant, this shows that the E₈ manifold is not even triangulable as a simplicial complex.”

**Sources:**

- Freedman &amp; Quinn, Topology of 4-Manifolds (1990)

### Separable infinite-dimensional Fréchet spaces are all homeomorphic to ℓ²

**Remember:** Forgetting linear norms collapses every infinite-dimensional separable Banach or Fréchet space to the topology of ℓ².

*Makes the theorem clean to state or prove.* Rank \#7741. MSC 57N17 (Topology of topological vector spaces), 46A04. arXiv math.GT, math.FA. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A separable Fréchet space is a complete, metrizable, locally convex topological vector space containing a countable dense subset (including all separable infinite-dimensional Banach spaces).

**Problem.** By the Anderson–Kadec theorem, any two infinite-dimensional separable Fréchet spaces are homeomorphic as topological spaces, so infinite-dimensional linear topology depends only on separability.

**How the definition helps.** Relaxing linear isomorphism to homeomorphism dissolves Banach-space geometry: Kadec's renorming coordinates map every separable Banach space homeomorphically onto ℓ², and Anderson extended the equivalence to ℝ<sup>∞</sup> and all Fréchet spaces (our own).

**Wikipedia:** [Anderson–Kadec theorem](https://en.wikipedia.org/wiki/Anderson%E2%80%93Kadec_theorem). It says: “In mathematics, in the areas of topology and functional analysis, the Anderson–Kadec theorem states that any two infinite-dimensional, separable Banach spaces, or, more generally, Fréchet spaces, are homeomorphic as topological spaces.”

**Sources:**

- Bessaga &amp; Pełczyński, Selected Topics in Infinite-Dimensional Topology (1975)

### Bing's shrinking criterion detects when a quotient space stays homeomorphic

**Remember:** Shrinking every nondegenerate fiber arbitrarily small by ambient homeomorphisms proves a quotient X/G is homeomorphic to X.

*Makes the theorem clean to state or prove.* Rank \#8964. MSC 57N60 (Cellularity in topological manifolds), 57N45. arXiv math.GT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** A decomposition G of a metric space X satisfies Bing's shrinking criterion if for every ε &gt; 0 and open saturated cover U of the nondegenerate elements, an ambient homeomorphism supported in U shrinks every element of G to diameter &lt; ε without moving points outside U by more than ε.

**Problem.** By Bing's shrinking theorem, a cell-like decomposition of a compact metric space yields a quotient X/G homeomorphic to X if and only if the shrinking criterion holds, proving e.g. that doubling Alexander's horned ball gives S³.

**How the definition helps.** Composing a Cauchy sequence of shrinking homeomorphisms whose displacements decay geometrically converges in the limit to a map whose exact point preimages are the decomposition elements, factoring as a homeomorphism on X/G (our own).

**Wikipedia:** [Bing shrinking](https://en.wikipedia.org/wiki/Bing_shrinking). It says: “In geometric topology, a branch of mathematics, the Bing shrinking criterion, introduced by Bing (1952), is a method for showing that a quotient of a space is homeomorphic to the space.”

**Sources:**

- Bing, A homeomorphism between the 3-sphere and the sum of two solid horned spheres (1952)

### Thom–Mather control data stratify singular spaces purely topologically

**Remember:** Partitioning a singular space into manifold strata with tubular projections restores isotopy lemmas purely topologically.

*Makes the theorem clean to state or prove.* Rank \#9746. MSC 57N80 (Stratifications in topological manifolds), 58A35. arXiv math.GT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A Thom–Mather (abstract) stratified space is a topological space partitioned into manifold strata equipped with compatible tubular neighborhoods, projections, and radial distance functions governing how strata fit together.

**Problem.** Every Whitney-stratified algebraic or analytic variety is a Thom–Mather stratified space, and Thom's first and second isotopy lemmas make proper stratified submersions locally topologically trivial.

**How the definition helps.** Replacing differential-geometric Whitney limits with explicit topological neighborhood projections and distance functions lets controlled vector fields integrate to topological trivializations across singularities (our own).

**Wikipedia:** [Thom–Mather stratified space](https://en.wikipedia.org/wiki/Thom%E2%80%93Mather_stratified_space). It says: “An abstract stratified space, or a Thom–Mather stratified space is a topological space X that has been decomposed into pieces called strata; these strata are manifolds and are required to fit together in a certain way. Thom–Mather stratified spaces provide a purely topological setting for the study of singularities.”

**Sources:**

- Mather, Notes on topological stability (1970)

### Nested clasped tori build a contractible 3-manifold not homeomorphic to ℝ³

**Remember:** Exhausting by Whitehead-linked solid tori builds a contractible open 3-manifold that is not simply connected at infinity.

*Rules out counterexamples.* Rank \#10522. MSC 57N30 (Engulfing in topological manifolds), 57N60. arXiv math.GT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** The Whitehead manifold is the union of an ascending chain of solid tori in S³ where each solid torus embeds inside the next as a Whitehead double (null-homotopic but not inside a 3-ball).

**Problem.** The Whitehead manifold is a contractible open 3-manifold that is not homeomorphic to ℝ³, showing that contractibility alone does not characterize Euclidean space without simple connectivity at infinity.

**How the definition helps.** Because each inclusion is null-homotopic, every compact subset contracts inside the next stage, making the union contractible; yet loops outside compact cores fail to shrink at infinity, obstructing engulfing into a ball (our own).

**Wikipedia:** [Whitehead manifold](https://en.wikipedia.org/wiki/Whitehead_manifold). It says: “In mathematics, the Whitehead manifold is an open 3-manifold that is contractible, but not homeomorphic to ℝ³. It was discovered by J. H. C. Whitehead (1935) while trying to prove the Poincaré conjecture.”

**Sources:**

- Whitehead, A certain open manifold whose group is unity (1935)

### Kister–Mazur refines every microbundle uniquely to an ℝⁿ fiber bundle

**Remember:** Every n-microbundle contains a genuine fiber bundle with fiber ℝⁿ unique up to isotopy, turning tangent germs into bundles.

*Makes the theorem clean to state or prove.* Rank \#10551. MSC 57N55 (Microbundles and block bundles), 57R22. arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A refinement of an n-microbundle (E, i, p) over B is an open neighborhood V ⊂ E of the zero section i(B) on which p\|<sub>V</sub> : V → B is a locally trivial fiber bundle with fiber ℝⁿ and structure group Homeo(ℝⁿ, 0).

**Problem.** By the Kister–Mazur theorem, every topological microbundle contains an ℝⁿ-bundle neighborhood of its zero section, unique up to isotopy, so Milnor's microbundles and genuine ℝⁿ-bundles classify the same theory BTOP(n).

**How the definition helps.** Microbundles are effortless to define (just M × M near the diagonal), while Kister–Mazur stretches coordinate neighborhoods radially inside each chart to upgrade germs into genuine global fiber bundles (our own).

**Wikipedia:** [Microbundle](https://en.wikipedia.org/wiki/Microbundle). It says: “A theorem of James Kister and Barry Mazur states that there is a neighborhood of the zero section which is actually a fiber bundle with fiber ℝⁿ and structure group Homeo(ℝⁿ, 0), the group of homeomorphisms of ℝⁿ fixing the origin. This neighborhood is unique up to isotopy.”

**Sources:**

- Kister, Microbundles are fibre bundles (1964)

### The Kirby–Siebenmann class is the sole obstruction to a PL structure

**Remember:** Since TOP/PL ≃ K(ℤ/2, 3), one class κ(M) ∈ H⁴(M; ℤ/2) decides if a manifold (n ≥ 5) admits a PL structure.

*Makes the theorem clean to state or prove.* Rank \#11221. MSC 57N70 (Cobordism and concordance in topological manifolds), 57Q25. arXiv math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** The Kirby–Siebenmann class κ(M) ∈ H⁴(M; ℤ/2) of a topological manifold M is the cohomology class obstructing a lift of its stable tangent microbundle from BTOP to BPL.

**Problem.** For every topological manifold M of dimension ≥ 5, M admits a piecewise-linear (PL) structure if and only if κ(M) = 0, refuting the manifold Hauptvermutung and showing E₈ × Tⁿ is non-PL.

**How the definition helps.** Kirby and Siebenmann proved the homotopy equivalence TOP/PL ≃ K(ℤ/2, 3), which collapses the entire infinite Postnikov tower of lifting obstructions into a single degree-4 mod-2 cohomology class (our own). Nonvanishing of κ(E₈ × S¹) immediately produces closed manifolds with no PL structure (our own).

**Wikipedia:** [Kirby–Siebenmann class](https://en.wikipedia.org/wiki/Kirby%E2%80%93Siebenmann_class). It says: “For a topological manifold M, the Kirby–Siebenmann class κ(M)∈H4(M;ℤ/2) is an element of the fourth cohomology group of M that vanishes if M admits a piecewise linear structure.”

**Sources:**

- Robion C. Kirby and Laurence C. Siebenmann, Foundational Essays on Topological Manifolds, Smoothings, and Triangulations (1977)

### Mazur manifolds show contractible 4-manifolds need not be 4-balls

**Remember:** Algebraically canceling one 1-handle and 2-handle builds a contractible 4-manifold bounded by a nontrivial homology sphere.

*Rules out counterexamples.* Rank \#11243. MSC 57N70 (Cobordism and concordance in topological manifolds), 57K40. arXiv math.GT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A Mazur manifold is a compact contractible smooth 4-manifold with boundary built from a 0-handle by attaching one 1-handle and one 2-handle whose attaching curve wraps algebraically once (but geometrically more than once) around the 1-handle.

**Problem.** Although contractible, a Mazur manifold has a non-simply-connected homology 3-sphere boundary and is therefore not homeomorphic to D⁴, yet its product with I is diffeomorphic to D⁵.

**How the definition helps.** Algebraic cancellation of the 1- and 2-handles kills all homology and π₁ immediately, while geometric winding keeps π₁(∂W) ≠ 1 so ∂W ≠ S³; crossing with I frees the curve in dimension 5 (our own).

**Wikipedia:** [Mazur manifold](https://en.wikipedia.org/wiki/Mazur_manifold). It says: “In differential topology, a branch of mathematics, a Mazur manifold is a contractible, compact, smooth four-dimensional manifold-with-boundary which is not diffeomorphic to the standard 4-ball. The boundary of a Mazur manifold is necessarily a homology 3-sphere.”

**Sources:**

- Mazur, A note on some contractible 4-manifolds (1961)

### Stabilizing quadratic forms builds the 4-periodic Wall surgery L-groups

**Remember:** Quotienting non-degenerate ε-quadratic forms over ℤ\[π₁\] by hyperbolic planes defines the exact 4-periodic surgery groups L<sub>n</sub>.

*True by definition.* Rank \#5339. MSC 57P10 (Poincaré duality spaces), 19G24. arXiv math.GT, math.KT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** For a ring with involution R (especially ℤ\[π₁\]), the even Wall quadratic L-group L<sub>2k</sub>(R) is the Witt group of non-degenerate (−1)<sup>k-quadratic</sup> forms on finitely generated free R-modules modulo stabilization by hyperbolic forms.

**Problem.** Wall's quadratic L-groups L<sub>n</sub>(ℤ\[π₁\]) are 4-periodic and house the complete surgery obstruction deciding when a degree-one normal map (dim ≥ 5) can be surgered to a homotopy equivalence, detecting signature in dim 4k and Kervaire invariant in dim 4k+2.

**How the definition helps.** Quotienting out hyperbolic forms corresponds geometrically to killing trivial surgeries on S<sup>k</sup> × S<sup>k</sup> summands, so the algebraic class vanishes precisely when all middle-dimensional kernel classes can be killed by surgery (our own).

**Wikipedia:** [L-theory](https://en.wikipedia.org/wiki/L-theory). It says: “The even-dimensional L-groups L<sub>2k</sub>(R) are defined as the Witt groups of ε-quadratic forms over the ring R with ε = (−1)<sup>k</sup>. The quadratic L-groups L\_\*(ℤ\[π\]) play a central role in the surgery classification of the homotopy types of n-dimensional manifolds of dimension n &gt; 4.”

**Sources:**

- Ranicki, Algebraic and Geometric Surgery (2002)

### The Spivak spherical fibration supplies a stable normal bundle for Poincaré spaces

**Remember:** Embedding a Poincaré space in ℝᵐ yields a unique spherical fibration whose bundle lifts control manifold existence.

*Makes the theorem clean to state or prove.* Rank \#6058. MSC 57P10 (Poincaré duality spaces), 57R67. arXiv math.GT, math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For a finite n-dimensional Poincaré space X embedded in a high-dimensional Euclidean space ℝ<sup>n+k</sup>, the Spivak normal spherical fibration is the homotopy fiber of the boundary inclusion ∂N ↪︎ N of a regular neighborhood N of X.

**Problem.** Every Poincaré space admits a stably unique Spivak spherical fibration ν<sub>X</sub> : X → BG, and X admits a degree-one normal map from a smooth (or TOP) manifold if and only if ν<sub>X</sub> lifts along BO → BG (or BTOP → BG).

**How the definition helps.** Replacing the nonexistent tangent bundle of a Poincaré complex with the boundary spherical fibration of a high-dimensional thickening converts manifold realization into a standard bundle-lifting problem in homotopy theory (our own).

**Wikipedia:** [Stable normal bundle](https://en.wikipedia.org/wiki/Stable_normal_bundle). It says: “There is also an analogue in homotopy theory for Poincaré spaces, the Spivak spherical fibration, named after Michael Spivak. This construction works for any Poincaré space X: a finite CW-complex admits a stably unique (up to homotopy) embedding in Euclidean space, via general position, and this embedding yields a spherical fibration over X.”

**Sources:**

- Spivak, Spaces satisfying Poincaré duality (1967)

### Degree-one normal maps make surgery on Poincaré spaces algebraic

**Remember:** Pairing a degree-1 map M → X with a bundle cover turns manifold realization into computable normal invariants \[X, G/O\].

*Makes the theorem clean to state or prove.* Rank \#6792. MSC 57P10 (Poincaré duality spaces), 57R67. arXiv math.GT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A degree-one normal map (f, b) : M → X to an n-dimensional Poincaré complex X consists of a degree-1 map f : M → X from a closed n-manifold together with a bundle map b covering f from the stable normal bundle of M to a bundle over X; cobordism classes of these form the normal invariants 𝒩(X).

**Problem.** Normal invariants form a computable generalized cohomology set \[X, G/CAT\], and in dimensions n ≥ 5 a normal map is normally cobordant to a homotopy equivalence if and only if its Wall surgery obstruction vanishes.

**How the definition helps.** Carrying bundle data alongside f ensures embedded spheres in the surgery kernel have trivial normal bundles so surgery can actually be performed step by step until only middle-dimensional algebra remains (our own).

**Wikipedia:** [Normal invariant](https://en.wikipedia.org/wiki/Normal_invariant). It says: “Given a Poincaré complex X (more geometrically a Poincaré space), a normal map on X endows the space, roughly speaking, with some of the homotopy-theoretic global structure of a closed manifold. If the dimension of X is ≥ 5 there is then only the algebraic topology surgery obstruction due to C. T. C. Wall to X actually being homotopy equivalent to a closed manifold.”

**Sources:**

- Browder, Surgery on Simply-Connected Manifolds (1972)

### Spanier–Whitehead duality upgrades sphere-complement duality to stable homotopy

**Remember:** Treating a finite complex as stably dual to its complement in Sⁿ lifts Alexander duality to stable homotopy theory.

*True by definition.* Rank \#9001. MSC 57P10 (Poincaré duality spaces), 55P25. arXiv math.AT, math.GT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** In the stable homotopy category, an n-dual D<sub>n</sub> X of a finite CW complex X ⊂ Sⁿ is a complex homotopy equivalent to Sⁿ \\ X (shifted by suspension), inducing a canonical pairing X ∧ D<sub>n</sub> X → Sⁿ.

**Problem.** Spanier–Whitehead duality turns stable maps \[Y, X\] into \[D<sub>n</sub> X, D<sub>n</sub> Y\] and implies Atiyah duality—that the Thom spectrum of a closed manifold's stable normal bundle is the Spanier–Whitehead dual of M\_+.

**How the definition helps.** Stabilizing by arbitrary suspensions removes embedding-dimension dependence so the sphere complement defines a canonical contravariant duality functor on all finite spectra, generalizing Alexander duality from homology to every cohomology theory (our own).

**Wikipedia:** [Spanier–Whitehead duality](https://en.wikipedia.org/wiki/Spanier%E2%80%93Whitehead_duality). It says: “In mathematics, Spanier–Whitehead duality is a duality theory in homotopy theory, based on a geometrical idea that a topological space X may be considered as dual to its complement in the n-sphere, where n is large enough. Its origins lie in Alexander duality theory, in homology theory, concerning complements in manifolds.”

**Sources:**

- Spanier &amp; Whitehead, Duality in homotopy theory (1955)

### Bing's dogbone space is a non-manifold whose product with ℝ is ℝ⁴

**Remember:** Collapsing a wild Cantor family of tame arcs in ℝ³ gives a non-manifold homology manifold whose product with ℝ is ℝ⁴.

*Rules out counterexamples.* Rank \#9776. MSC 57P05 (Local properties of generalized manifolds), 57N60. arXiv math.GT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** Bing's dogbone space is the quotient of ℝ³ obtained by collapsing each component of an uncountable nested family of tame arcs (built from intertwined figure-eight handles) to a single point.

**Problem.** Although the dogbone space is a generalized homology 3-manifold that fails to be locally Euclidean (hence not a 3-manifold), its product with ℝ is homeomorphic to ℝ⁴, proving manifold factors need not be manifolds.

**How the definition helps.** In ℝ³, the arcs cannot be shrunk simultaneously without entanglement, blocking Bing's shrinking criterion; multiplying by ℝ supplies a fourth dimension to unhook the arcs and shrink them to points (our own).

**Wikipedia:** [Dogbone space](https://en.wikipedia.org/wiki/Dogbone_space). It says: “In geometric topology, the dogbone space, constructed by R. H. Bing, is a quotient space of three-dimensional Euclidean space ℝ³ such that all inverse images of points are points or tame arcs, yet it is not homeomorphic to ℝ³. Bing showed that the product of the dogbone space with ℝ¹ is homeomorphic to ℝ⁴. Although the dogbone space is not a manifold, it is a generalized homological manifold.”

**Sources:**

- Bing, The Cartesian product of a certain nonmanifold and a line is E⁴ (1959)

### Geometric chain complexes abstract Poincaré duality into pure algebra

**Remember:** Equipping a chain complex with a symmetric diagonal and cap duality class μ defines algebraic Poincaré complexes.

*True by definition.* Rank \#9808. MSC 57P10 (Poincaré duality spaces), 57R67. arXiv math.GT, math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** An algebraic n-dimensional Poincaré complex is a chain complex C with a homotopy-symmetric chain diagonal Δ : C → C ⊗ C and a class μ ∈ H<sub>n</sub>(C) whose cap product (⌢ μ) : H<sup>k</sup>(C) → H<sub>n−k</sub>(C) is an isomorphism for all 0 ≤ k ≤ n.

**Problem.** Cobordism classes of algebraic Poincaré complexes over a ring R directly define Ranicki's symmetric L-groups L<sup>n</sup>(R) and give a chain-level surgery obstruction without needing an ambient topological space.

**How the definition helps.** Abstracting the singular chain complex and cap-product isomorphism away from point-set spaces lets cobordism and surgery be performed purely by algebraic chain complexes and algebraic Thom constructions (our own).

**Wikipedia:** [Poincaré complex](https://en.wikipedia.org/wiki/Poincar%C3%A9_complex). It says: “A geometric chain complex is called an algebraic Poincaré complex, of dimension n, if there exists an infinite-ordered element of the n-dimensional homology group, say μ ∈ H<sub>n</sub>(C), such that the maps given by (⌢ μ) : H<sup>k</sup>(C) → H<sub>n−k</sub>(C) are group isomorphisms for all 0 ≤ k ≤ n.”

**Sources:**

- Ranicki, The algebraic theory of surgery I (1980)

### Homology manifolds stay closed under boundaries and topological manifold factors

**Remember:** Allowing local homology to vanish at boundary points keeps homology manifolds closed under boundaries and manifold factors.

*Makes the theorem clean to state or prove.* Rank \#11974. MSC 57P05 (Local properties of generalized manifolds), 57N65. arXiv math.GT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A homology n-manifold with boundary is a locally compact finite-cohomological-dimension space whose local homology H\_\*(X, X \\ {x}) is either H\_\*(ℝⁿ, ℝⁿ \\ {0}) at interior points or zero at boundary points.

**Problem.** The boundary of a first-countable homology n-manifold is a homology (n−1)-manifold, and whenever a Cartesian product X × Y is a topological manifold, both factors X and Y are automatically homology manifolds.

**How the definition helps.** By the Künneth formula for local homology, H\_\*(X × Y, (X × Y) \\ {(x, y)}) splits as a tensor product of local homologies, forcing each factor to have sphere-like local homology even when it fails to be locally Euclidean (our own).

**Wikipedia:** [Homology manifold](https://en.wikipedia.org/wiki/Homology_manifold). It says: “The boundary of an n-dimensional first-countable homology manifold is an n−1 dimensional homology manifold (without boundary). If X × Y is a topological manifold, then X and Y are homology manifolds.”

**Sources:**

- Bredon, Sheaf Theory (1997)

### Homology manifolds preserve Poincaré duality without local Euclidean charts

**Remember:** Requiring local homology H\_\*(X, X \\ {x}) ≅ H\_\*(ℝⁿ, ℝⁿ \\ {0}) keeps Poincaré duality without Euclidean charts.

*True by definition.* Rank \#13259. MSC 57P05 (Local properties of generalized manifolds), 57N65. arXiv math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An n-dimensional homology (generalized) manifold is a finite-dimensional locally compact space X whose local homology H<sub>p</sub>(X, X \\ {x}; ℤ) equals ℤ for p = n and 0 otherwise at every point x ∈ X.

**Problem.** Homology manifolds satisfy Poincaré duality, and a manifold factor X (where X × Y is a manifold) is always a homology manifold; in dim ≥ 5, an ANR homology manifold with the disjoint-disks property and Quinn index 1 is a true topological manifold.

**How the definition helps.** Replacing homeomorphic Euclidean neighborhoods by homological equivalence captures every manifold-like quotient such as double suspensions of homology spheres (our own). Edwards and Quinn then pinpointed exactly what extra geometric condition turns a homology manifold back into a topological manifold (our own).

**Wikipedia:** [Homology manifold](https://en.wikipedia.org/wiki/Homology_manifold). It says: “a homology manifold (or generalized manifold) is a locally compact topological space X that looks locally like a topological manifold from the point of view of homology theory.”

**Sources:**

- Frank Quinn, Resolutions of homology manifolds, and the topological characterization of manifolds, Invent. Math. 72 (1983), 267–284

### Allowing cone points makes the PL Poincaré conjecture true in dim ≥ 5

**Remember:** Accepting cone vertices in PL caps an h-cobordism cylinder into Sⁿ, whereas smoothing fails and creates exotic spheres.

*Makes the theorem clean to state or prove.* Rank \#6093. MSC 57Q25 (Comparison of PL-structures: classification, Hauptvermutung), 57R60. arXiv math.GT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** In the PL category, the cone over a PL (n−1)-sphere is a PL n-ball whose apex vertex has a PL-sphere link, whereas coning a diffeomorphism of S<sup>n−1</sup> loses differentiability at the origin.

**Problem.** Because PL allows Alexander coning, any PL homotopy n-sphere (n ≥ 5) punctured by two balls is an h-cobordism cylinder S<sup>n−1</sup> × I whose two ends cone off directly to the standard PL sphere Sⁿ—proving the PL Poincaré conjecture while explaining exotic smooth spheres.

**How the definition helps.** Relaxing smooth differentiability at a single cone apex lets the Alexander trick extend any PL homeomorphism of S<sup>n−1</sup> across the ball; in DIFF that boundary gluing twist cannot be smoothed at the center, generating Θ<sub>n</sub> (our own).

**Wikipedia:** [Piecewise linear manifold](https://en.wikipedia.org/wiki/Piecewise_linear_manifold). It says: “One way in which PL is better behaved than DIFF is that one can take cones in PL, but not in DIFF — the cone point is acceptable in PL. A consequence is that the Generalized Poincaré conjecture is true in PL for dimensions greater than four — the proof is to take a homotopy sphere, remove two balls, apply the h-cobordism theorem to conclude that this is a cylinder, and then attach cones to recover a sphere.”

**Sources:**

- Rourke &amp; Sanderson, Introduction to Piecewise-Linear Topology (1972)

### Manolescu disproved the triangulation conjecture in all dimensions ≥ 5

**Remember:** Ruling out an order-2 Rokhlin-1 homology 3-sphere proves non-triangulable topological manifolds exist in all dim ≥ 5.

*Rules out counterexamples.* Rank \#6823. MSC 57Q15 (Triangulating manifolds), 57N60. arXiv math.GT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** A topological manifold M is triangulable if it is homeomorphic to the geometric realization of some simplicial complex (not necessarily a combinatorial PL triangulation).

**Problem.** Building on Galewski–Stern and Matumoto's reduction to the homology cobordism group Θ<sub>3</sub><sup>H</sup>, Ciprian Manolescu (2013) used Pin(2)-equivariant Seiberg–Witten Floer homology to prove compact non-triangulable topological manifolds exist in every dimension ≥ 5.

**How the definition helps.** Galewski–Stern translated the existence of high-dimensional simplicial triangulations into a single 3-dimensional algebraic test—whether an order-2 class of Rokhlin invariant 1 exists in Θ<sub>3</sub><sup>H—which</sup> Manolescu's β-invariant ruled out (our own).

**Wikipedia:** [Hauptvermutung](https://en.wikipedia.org/wiki/Hauptvermutung). It says: “In 2013, Ciprian Manolescu proved that there exist compact topological manifolds of dimension 5 (and hence of any dimension greater than 5) that are not homeomorphic to a simplicial complex.”

**Sources:**

- Manolescu, Pin(2)-equivariant Seiberg-Witten Floer homology and the Triangulation Conjecture (2016)

### The J-homomorphism links orthogonal bundle twists to stable homotopy of spheres

**Remember:** The Hopf construction sends orthogonal twists π<sub>r</sub>(SO) into π<sub>r</sub><sup>S</sup>, measuring exotic spheres modulo parallelizable ones.

*True by definition.* Rank \#6859. MSC 57Q50 (Microbundles and block bundles), 55Q50. arXiv math.AT, math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Whitehead's J-homomorphism J : π<sub>r</sub>(SO(q)) → π<sub>r+q</sub>(S<sup>q</sup>) takes a map S<sup>r</sup> → SO(q), views it as S<sup>r</sup> × S<sup>q−1</sup> → S<sup>q−1</sup>, and applies the Hopf construction on the join S<sup>r</sup> \* S<sup>q−1</sup> = S<sup>r+q</sup> → S<sup>q</sup>; stabilizing yields J : π<sub>r</sub>(SO) → π<sub>r</sub><sup>S</sup>.

**Problem.** Adams computed the exact order of im(J) via Bernoulli numbers, and Kervaire–Milnor proved that the quotient π<sub>n</sub><sup>S</sup> / im(J<sub>n</sub>) measures exotic spheres not bounding parallelizable manifolds (and the fiber G/O).

**How the definition helps.** Translating a clutching twist of a framed sphere into a map of spheres directly captures which framed spheres are trivially cobordant, identifying the map BO → BG on homotopy groups (our own).

**Wikipedia:** [J-homomorphism](https://en.wikipedia.org/wiki/J-homomorphism). It says: “Applying the Hopf construction to this gives a map S<sup>r+q</sup> = S<sup>r</sup> \* S<sup>q−1</sup> → S(S<sup>q−1</sup>) = S<sup>q</sup> in π<sub>r+q</sub>(S<sup>q</sup>), which Whitehead defined as the image of the element of π<sub>r</sub>(SO(q)) under the J-homomorphism. Taking a limit as q tends to infinity gives the stable J-homomorphism J : π<sub>r</sub>(SO) → π<sub>r</sub><sup>S</sup>.”

**Sources:**

- Adams, On the groups J(X) IV (1966)

### Quotienting K₁(ℤπ₁) by trivial units builds the Whitehead torsion group

**Remember:** Modding K₁(ℤπ₁) by ±π₁ isolates Wh(π₁), where τ(f) = 0 characterizes simple homotopy equivalence and vanishes for π₁ = 1.

*True by definition.* Rank \#7772. MSC 57Q10 (Simple homotopy type, Whitehead torsion, Reidemeister-Franz torsion, etc.), 19B28. arXiv math.GT, math.KT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** The Whitehead group Wh(G) of a group G is the quotient of K₁(ℤG) = GL(ℤG)/\[GL(ℤG), GL(ℤG)\] by the subgroup of trivial units ±g (g ∈ G); every homotopy equivalence f : X → Y of finite CW complexes defines a torsion τ(f) ∈ Wh(π₁(Y)).

**Problem.** A homotopy equivalence f is a simple homotopy equivalence if and only if τ(f) = 0 in Wh(π₁(Y)); since Wh(1) = 0, homotopy and simple homotopy coincide on simply connected complexes, reducing s-cobordism to h-cobordism.

**How the definition helps.** Quotienting by ±π₁ mods out the exact ambiguities from choosing orientations and lifts of cells in the universal cover, leaving a canonical algebraic invariant whose vanishing permits matrix reduction to elementary moves (our own).

**Wikipedia:** [Whitehead torsion](https://en.wikipedia.org/wiki/Whitehead_torsion). It says: “The obstruction to a homotopy equivalence f : X → Y of finite CW-complexes being a simple homotopy equivalence is its Whitehead torsion τ(f) which is an element in the Whitehead group Wh(π₁(Y)). For simply-connected manifolds, the Whitehead group vanishes, and thus homotopy equivalences and simple homotopy equivalences are the same.”

**Sources:**

- Milnor, Whitehead torsion (1966)

### PL engulfing proves homotopy spheres in dim ≥ 5 are PL spheres

**Remember:** Engulfing complementary dual skeleta into two PL balls proves every PL homotopy n-sphere (n ≥ 5) is PL-homeomorphic to Sⁿ.

*Makes the theorem clean to state or prove.* Rank \#7804. MSC 57Q30 (Engulfing), 57Q25. arXiv math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** PL engulfing (Stallings–Zeeman) stretches a PL ball (or open collar) by ambient PL isotopy inside a k-connected PL n-manifold to swallow any subpolyhedron of dimension ≤ k when codimension ≥ 3.

**Problem.** Using engulfing on dual skeleta, Stallings (n ≥ 7) and Zeeman (n ≥ 5) covered any PL homotopy n-sphere by two PL n-balls, proving the PL generalized Poincaré conjecture independently of Morse handle theory.

**How the definition helps.** Splitting a triangulation into its p-skeleton and dual (n−p−1)-skeleton leaves enough codimension (≥ 3) for each skeleton to be engulfed inside a PL ball; pushing the two balls apart covers the entire manifold by two balls glued along a sphere (our own).

**Wikipedia:** [Generalized Poincaré conjecture](https://en.wikipedia.org/wiki/Generalized_Poincar%C3%A9_conjecture). It says: “For a PL or smooth homotopy n-sphere, in 1960 Stephen Smale proved for n ≥ 7 that it was homeomorphic to the n-sphere and subsequently extended his proof to n ≥ 5. Shortly after Smale's announcement of a proof, John Stallings gave a different proof for dimensions at least 7.”

**Sources:**

- Stallings, Polyhedral homotopy-spheres (1960)

### Tree plumbing of disk bundles builds manifolds with prescribed intersection forms

**Remember:** Gluing disk bundles over spheres by swapping base and fiber disks builds manifolds realizing any tree intersection form.

*True by definition.* Rank \#7835. MSC 57Q35 (Embeddings and immersions in PL-topology), 57R65. arXiv math.GT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** Plumbing two rank-n disk bundles D(E<sub>1</sub>), D(E<sub>2</sub>) over n-manifolds identifies a product neighborhood Dⁿ × Dⁿ in one with Dⁿ × Dⁿ in the other via the coordinate swap (x, y) ↦ (y, x), straightening corners.

**Problem.** Iterating plumbing along a weighted tree (such as the E₈ Dynkin diagram) constructs 2n-manifolds with any prescribed symmetric/skew-symmetric tree intersection form—building Milnor's exotic 7-spheres and Kervaire manifolds on their boundaries.

**How the definition helps.** Swapping base and fiber disks forces the two zero-section spheres to intersect transversely in a single point, so the tree's adjacency matrix directly becomes the manifold's intersection form by construction (our own).

**Wikipedia:** [Plumbing (mathematics)](https://en.wikipedia.org/wiki/Plumbing_%28mathematics%29). It says: “The plumbing of D(E<sub>1</sub>) and D(E<sub>2</sub>) at x<sub>1</sub> and x<sub>2</sub> is defined to be the quotient space P = D(E<sub>1</sub>) ∪<sub>f</sub> D(E<sub>2</sub>) where f : D<sub>1</sub><sup>n</sup> × D<sub>1</sub><sup>n</sup> → D<sub>2</sub><sup>n</sup> × D<sub>2</sub><sup>n</sup> is defined by f(x, y) = (k(y), h(x)).”

**Sources:**

- Browder, Surgery on Simply-Connected Manifolds (1972)

### A single H³(M; ℤ/2) class obstructs isotoping homeomorphisms to PL maps

**Remember:** A single class κ(f) ∈ H³(M; ℤ/2) vanishes iff a homeomorphism between PL manifolds (dim ≥ 5) is isotopic to a PL map.

*Makes the theorem clean to state or prove.* Rank \#9843. MSC 57Q37 (Isotopy in PL-topology), 57Q25. arXiv math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a homeomorphism f : N → M between m-dimensional PL manifolds (m ≥ 5), the relative Kirby–Siebenmann (Casson–Sullivan) invariant κ(f) ∈ H³(M; ℤ/2) measures the difference between the two PL structures via TOP/PL ≃ K(ℤ/2, 3).

**Problem.** In dimensions m ≥ 5, f is ambiently isotopic to a PL homeomorphism if and only if κ(f) = 0 in H³(M; ℤ/2), completely classifying PL structures on a topological manifold up to isotopy.

**How the definition helps.** Because the fiber TOP/PL has only a single nontrivial homotopy group π₃(TOP/PL) ≅ ℤ/2, obstruction theory collapses all potential differences between two PL structures on M into a single cohomology class in H³(M; ℤ/2) (our own).

**Wikipedia:** [Hauptvermutung](https://en.wikipedia.org/wiki/Hauptvermutung). It says: “In dimension m ≥ 5, a homeomorphism f : N → M of m-dimensional piecewise linear manifolds has an invariant κ(f) ∈ H³(M; ℤ/2ℤ) such that f is isotopic to a piecewise linear (PL) homeomorphism if and only if κ(f) = 0.”

**Sources:**

- Kirby &amp; Siebenmann, Foundational Essays on Topological Manifolds, Smoothings, and Triangulations (1977)

### Elliptic Fredholm index equates analytic solution counts to topological integrals

**Remember:** Taking dim ker D − dim coker D cancels dimension jumps, equating an elliptic operator's index to a topological integral.

*Makes the theorem clean to state or prove.* Rank \#555. MSC 57R57 (Applications of global analysis to structures on manifolds), 58J20, 35J56. arXiv math.DG, math.AT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** The analytical index of an elliptic differential operator D between smooth vector bundles on a closed manifold M is ind(D) = dim ker(D) − dim coker(D), which is finite because elliptic operators are Fredholm.

**Problem.** The analytical index of every elliptic operator on a closed manifold equals its topological index, computed from the Chern character of its principal symbol and the Todd class of M (Atiyah–Singer index theorem).

**How the definition helps.** While dim ker(D) and dim coker(D) can jump wildly under perturbations, their difference stays strictly constant under homotopy of the elliptic symbol, reducing the invariant to K-theory and characteristic classes (our own). Gauss–Bonnet, Hirzebruch signature, and Riemann–Roch all emerge as special cases.

**Wikipedia:** [Atiyah–Singer index theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Singer_index_theorem). It says: “In differential geometry, the Atiyah–Singer index theorem, proved by Michael Atiyah and Isadore Singer (1963), states that for an elliptic differential operator on a compact manifold, the analytical index (related to the dimension of the space of solutions) is equal to the topological index (defined in terms of some topological data).”

**Sources:**

- M. F. Atiyah and I. M. Singer, The index of elliptic operators I, Ann. of Math. (1968)

### Floer homology adapts Morse theory to infinite-dimensional action functionals

**Remember:** Counting finite-energy gradient flows between critical loops or connections builds homology despite infinite indices.

*Makes the theorem clean to state or prove.* Rank \#2583. MSC 57R58 (Floer homology), 53D40. arXiv math.SG, math.GT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Floer homology forms a chain complex from critical points of an action functional (such as the symplectic or Chern–Simons functional), with differential counting rigid finite-energy gradient flow trajectories between them.

**Problem.** Symplectic Floer homology equals ordinary homology of a closed symplectic manifold, proving the Arnold conjecture that nondegenerate Hamiltonian diffeomorphisms have at least ∑ b<sub>i</sub> fixed points.

**How the definition helps.** Although every critical point has infinite Morse index and coindex, the relative index difference between two critical points is finite and governed by Fredholm elliptic operators (our own). Compactifying moduli spaces of pseudoholomorphic strips or instantons then makes ∂² = 0 and invariance under deformations work like finite-dimensional Morse theory (our own).

**Wikipedia:** [Floer homology](https://en.wikipedia.org/wiki/Floer_homology). It says: “Floer homology is an invariant that arises as an infinite-dimensional analogue of finite-dimensional Morse homology. Andreas Floer introduced the first version of Floer homology, now called symplectic Floer homology, in his 1988 proof of the Arnold conjecture in symplectic geometry.”

**Sources:**

- Andreas Floer, Morse theory for Lagrangian intersections, J. Differential Geom. 28 (1988), 513–547

### Exotic ℝ⁴ smooth structures exist uniquely in dimension four

**Remember:** A smooth manifold homeomorphic but not diffeomorphic to ℝ⁴ exists only in dim 4, exposing the topological-smooth gap.

*Rules out counterexamples.* Rank \#2610. MSC 57R55 (Differentiable structures in differential topology), 57K41. arXiv math.GT. Level 4: research. Mechanism: Certify by Explicit Witness.

**Definition.** An exotic ℝ⁴ is a smooth 4-manifold that is homeomorphic to standard Euclidean 4-space ℝ⁴ yet admits no diffeomorphism onto ℝ⁴.

**Problem.** Euclidean space ℝⁿ carries a unique smooth structure up to diffeomorphism for every n ≠ 4, whereas ℝ⁴ admits uncountably many pairwise non-diffeomorphic smooth structures (Freedman, Donaldson, Taubes).

**How the definition helps.** Combining Freedman's topological embedding of Casson handles with Donaldson's smooth obstruction traps a compact region inside a fake ℝ⁴ that cannot sit smoothly inside any standard ball (our own). Dimension 4 is thus uniquely sensitive to smoothness.

**Wikipedia:** [Exotic R4](https://en.wikipedia.org/wiki/Exotic_R4). It says: “In mathematics, an exotic ℝ4 is a differentiable manifold that is homeomorphic (i.e. shape preserving) but not diffeomorphic (i.e. non smooth) to the Euclidean space ℝ4. For any positive integer n other than 4, there are no exotic smooth structures ℝn; in other words, if n ≠ 4 then any smooth manifold homeomorphic to ℝn is diffeomorphic to ℝn.”

**Sources:**

- R. E. Gompf and A. I. Stipsicz, 4-Manifolds and Kirby Calculus (1999)

### Complex cobordism MU carries the universal formal group law

**Remember:** Equipping stable normal bundles with complex structures makes the cobordism ring MU\_\* isomorphic to Lazard's universal ring.

*Makes the theorem clean to state or prove.* Rank \#2919. MSC 57R77 (Complex cobordism (U- and SU-cobordism)), 55N22, 19L41. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Complex cobordism Ω<sup>U\_\*</sup> = π\_\*(MU) classifies closed smooth manifolds whose stable normal bundle carries a complex vector bundle structure, up to stably almost complex cobordism.

**Problem.** The complex cobordism ring MU\_\* is a polynomial ring ℤ\[x₁, x₂, …\] with one generator in every even degree, canonically isomorphic to Lazard's ring classifying 1-dimensional formal group laws (Milnor–Novikov, Quillen).

**How the definition helps.** Because MU is complex-oriented, the first Chern class of a tensor product of line bundles defines a formal group law over MU\_\*, and Quillen proved it is the universal one (our own). Chromatic homotopy theory organizes all stable homotopy via the moduli of formal groups.

**Wikipedia:** [Complex cobordism](https://en.wikipedia.org/wiki/Complex_cobordism). It says: “In mathematics, complex cobordism is a generalized cohomology theory related to cobordism of manifolds. Its spectrum is denoted by MU. The generalized homology and cohomology complex cobordism theories were introduced by Michael Atiyah (1961) using the Thom spectrum.”

**Sources:**

- D. Quillen, On the formal group laws of unoriented and complex cobordism theory, Bull. AMS (1969)

### Algebraic L-groups isolate the quadratic obstruction to surgery equivalence

**Remember:** Quadratic forms over ℤ\[π\] modulo hyperbolic summands isolate the exact obstruction to surgering a normal map.

*Makes the theorem clean to state or prove.* Rank \#3564. MSC 57R67 (Surgery obstructions, Wall groups), 19G24. arXiv math.GT, math.KT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Wall's surgery obstruction group L<sub>n</sub>(ℤ\[π\]) is the Witt-type group of nonsingular quadratic forms (for n even) or formations (for n odd) over the group ring ℤ\[π\], defined modulo hyperbolic forms.

**Problem.** For n ≥ 5, a degree-1 normal map f: Mⁿ → Xⁿ is normally cobordant to a simple homotopy equivalence if and only if its algebraic surgery obstruction σ(f) ∈ L<sub>n</sub>(ℤ\[π₁X\]) vanishes (Wall's surgery theorem).

**How the definition helps.** Killing lower homotopy groups by surgery leaves a single middle-dimensional kernel module equipped with equivariant intersection and self-intersection forms; hyperbolic summands correspond exactly to surgeries that kill generators (our own). High-dimensional manifold classification thus reduces to algebraic L-theory.

**Wikipedia:** [L-theory](https://en.wikipedia.org/wiki/L-theory). It says: “In mathematics, algebraic L-theory is the K-theory of quadratic forms; the term was coined by C. T. C. Wall, with L being used as the letter after K. Algebraic L-theory, also known as "Hermitian K-theory", is important in surgery theory.”

**Sources:**

- C. T. C. Wall, Surgery on Compact Manifolds (1970)

### Equivariant localization reduces torus-manifold integrals to fixed-point sums

**Remember:** Inverting equivariant Euler classes localizes integrals of equivariantly closed forms on torus manifolds to fixed points.

*Makes the theorem clean to state or prove.* Rank \#4494. MSC 57R91 (Equivariant algebraic topology of manifolds), 53D20. arXiv math.SG, math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** In the Cartan model of torus-equivariant cohomology, an equivariantly closed form α satisfies (d − ι<sub>X</sub>)α = 0 for the fundamental vector field X of a torus action on a closed manifold M.

**Problem.** The integral ∫<sub>M</sub> α of an equivariantly closed form on a compact torus manifold equals a sum over fixed points p ∈ M<sup>T</sup> of α(p) divided by the equivariant Euler class of T<sub>pM</sub> (Atiyah–Bott / Berline–Vergne localization, implying Duistermaat–Heckman).

**How the definition helps.** Away from the fixed locus, X is nowhere zero, so dividing by the equivariant Euler class makes α equivariantly exact outside arbitrarily small balls around M<sup>T</sup>, collapsing the whole integral to residues at fixed points (our own). Global symplectic volumes reduce to finite algebraic sums.

**Wikipedia:** [Duistermaat–Heckman formula](https://en.wikipedia.org/wiki/Duistermaat%E2%80%93Heckman_formula). It says: “Berline &amp; Vergne (1982) and, independently, Atiyah &amp; Bott (1984) showed how to deduce the Duistermaat–Heckman formula from a localization theorem for equivariant cohomology.”

**Sources:**

- M. F. Atiyah and R. Bott, The moment map and equivariant cohomology, Topology (1984)

### Elliptic complex Lefschetz numbers generalize fixed-point counts to bundles

**Remember:** Taking the alternating cohomology trace on an elliptic complex localizes Lefschetz numbers to isolated fixed points.

*Makes the theorem clean to state or prove.* Rank \#6125. MSC 57R57 (Applications of global analysis to structures on manifolds), 58J20. arXiv math.DG, math.GT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a geometric endomorphism T lifting a map f: M → M with simple fixed points to an elliptic complex of bundles E•, the Lefschetz number is the alternating sum ∑ (−1)<sup>i</sup> Tr(T\* \| H<sup>i</sup>(E•)).

**Problem.** The Lefschetz number of an elliptic complex equals a sum of local fixed-point ratios Tr(T<sub>p</sub>) / \|det(I − df<sub>p</sub>)\| over all fixed points p of f (Atiyah–Bott fixed-point theorem).

**How the definition helps.** Framing the invariant as an alternating trace over an elliptic complex lets heat-kernel or distributional localization cancel everything away from the diagonal fixed locus (our own). Classical Lefschetz, holomorphic fixed-point, and Weyl character formulas all become instances.

**Wikipedia:** [Atiyah–Bott fixed-point theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Bott_fixed-point_theorem). It says: “In mathematics, the Atiyah–Bott fixed-point theorem, proven by Michael Atiyah and Raoul Bott in the 1960s, is a general form of the Lefschetz fixed-point theorem for smooth manifolds M, which uses an elliptic complex on M.”

**Sources:**

- M. F. Atiyah and R. Bott, A Lefschetz fixed point formula for elliptic complexes I, Ann. of Math. (1967)

### Cerf theory tracks birth-death paths to upgrade pseudo-isotopy to isotopy

**Remember:** Stratifying the function space by Morse and birth-death singularities turns 1-parameter handle moves into isotopy proofs.

*Makes the theorem clean to state or prove.* Rank \#7868. MSC 57R50 (Differential topological aspects of diffeomorphisms), 57R70. arXiv math.GT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Cerf theory analyzes generic 1-parameter families f<sub>t</sub>: M → ℝ of smooth functions by stratifying C<sup>∞</sup>(M, ℝ) into Morse functions (codimension 0) and walls of cubic birth-death singularities and handle-slide crossings (codimension 1).

**Problem.** On a simply connected closed smooth manifold of dimension n ≥ 5, every pseudo-isotopy—a diffeomorphism of M × \[0, 1\] fixing M × {0}—is isotopic to an isotopy (Cerf's pseudo-isotopy theorem).

**How the definition helps.** Because generic paths meet only codimension-1 walls, simplifying a path of Morse functions reduces to elementary graphic moves canceling birth-death swallows and handle slides (our own). The delicate work is pushing crossings past one another without introducing new index collisions.

**Wikipedia:** [Cerf theory](https://en.wikipedia.org/wiki/Cerf_theory). It says: “In mathematics, at the junction of singularity theory and differential topology, Cerf theory is the study of families of smooth real-valued functions f:M→ℝ on a smooth manifold M, their generic singularities and the topology of the subspaces these singularities define, as subspaces of the function space.”

**Sources:**

- J. Cerf, La stratification naturelle des espaces de fonctions différentiables réelles, Publ. Math. IHÉS (1970)

### A bounded Euler cocycle makes the Milnor–Wood inequality one line

**Remember:** Lifting circle homeomorphisms to ℝ defines an integer Euler cocycle bounded by 1, giving \|e\| ≤ 2g − 2 at once.

*True by definition.* Rank \#9029. MSC 57R22 (Topology of vector bundles and fiber bundles), 37E10, 20J06. arXiv math.GT, math.DS. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let a group G act on the circle ℝ/ℤ by orientation-preserving homeomorphisms, and lift each g to the homeomorphism g̃ of ℝ that commutes with x ↦ x + 1 and has 0 ≤ g̃(0) &lt; 1. The Euler cocycle is the integer c(g, h) with g̃h̃ = (gh)̃ + c(g, h). Its class in H<sup>2</sup>(G; ℤ) is the Euler class of the action, and for a surface group the Euler number e is the value of this class on the fundamental class of the surface.

**Problem.** For every action of the fundamental group of a closed oriented surface of genus g ≥ 1 on the circle by orientation-preserving homeomorphisms, the Euler number satisfies \|e\| ≤ 2g − 2. This is the Milnor–Wood inequality in the form that Wood proved.

**How the definition helps.** The Euler cocycle is bounded: g̃(h̃(0)) lies in \[0, 2) and (gh)̃(0) lies in \[0, 1), so c takes only the values 0 and 1 (our own). So the real cocycle c − 1/2, which differs from c by a coboundary, has absolute value at most 1/2, and \|e\| is at most 1/2 times the least ℓ¹-norm of a real cycle that represents the fundamental class (our own). The work goes into showing that this least norm is at most 4g − 4: a triangulation with one vertex of a d-sheeted cover has 4d(g − 1) + 2 triangles, and dividing by d gives the bound as d grows (our own). Wood's own proof instead estimates how far a product of g commutators of lifts can move a point (our own).

**Wikipedia:** [Milnor–Wood inequality](https://en.wikipedia.org/wiki/Milnor%E2%80%93Wood_inequality). It says: “Let π: E → Σ<sub>g</sub> be a flat oriented topological circle bundle. Then the Euler number of the bundle satisfies \|e(π)\| ≤ 2g −2.”

**Sources:**

- [J. W. Wood, Bundles with totally disconnected structure group, Commentarii Mathematici Helvetici 46 (1971), 257–273](https://doi.org/10.1007/BF02566843)

### Tautological transgression defines Chern–Simons secondary classes

**Remember:** Transgressing from the tautological trivial connection on π\*P to the pullback yields Chern–Simons forms directly.

*True by definition.* Rank \#9872. MSC 57R20 (Characteristic classes and numbers in differential topology), 53C08. arXiv math.DG, math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Chern–Simons form of a connection on a principal bundle π: P → M is a form on the total space P. The pulled-back bundle π\*P = P ×<sub>M</sub> P has the tautological section p ↦ (p,p), which gives a trivial connection. The Chern–Simons form is the transgression form from that trivial connection to the pulled-back connection, whose derivative is the pulled-back characteristic form.

**Problem.** On the total space, the differential characteristic class evaluates on cycles by integrating this Chern–Simons form modulo integers. A global section gives the same formula on the base.

**How the definition helps.** The trivial connection has zero differential characteristic class in positive degree, by naturality from a point (our own argument). The connection-change formula then makes the class equal the integral of the Chern–Simons form modulo integers. Pullback along any global section gives the base formula.

**nLab:** [secondary characteristic class](https://ncatlab.org/nlab/show/secondary+characteristic+class). It says: “Using refined Chern-Weil theory the notions of curvature characteristic forms and their Chern-Simons forms are unified into the notion of cocycles in ordinary differential cohomology.”

**Wikipedia:** [Chern–Simons form](https://en.wikipedia.org/wiki/Chern%E2%80%93Simons_form). It says: “The right-hand side of this equation is proportional to the k-th Chern character of the connection A.”

**Sources:**

- [Jeff Cheeger and James Simons, Differential characters and geometric invariants (1985), Propositions 2.8–2.9](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/cheeger-simons.pdf)

### Extended TQFT duality makes every morphism of framed TQFTs invertible

**Remember:** Fully dualizable values at a point determine framed n-TQFTs (cobordism hypothesis), making natural maps invertible.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10587. MSC 57R56 (Topological quantum field theories (aspects of differential topology)), 18M05. arXiv math.QA, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A fully extended framed n-dimensional topological field theory (TQFT) is a symmetric monoidal functor from framed bordisms Bordₙ to a symmetric monoidal (∞,n)-category 𝒞. An (∞,n)-category has morphisms between morphisms at every level, and those above level n are invertible. A morphism of theories is a symmetric monoidal natural transformation.

**Problem.** Every morphism between two framed n-dimensional TQFTs with values in 𝒞 is invertible. So two such theories are either equivalent or have no morphism between them.

**How the definition helps.** Every object of Bordₙ has a dual, because bent cylinders give its evaluation and coevaluation maps (our own). A morphism of theories commutes with these maps, so the dual of its component at the dual object is an inverse (our own). By the cobordism hypothesis, evaluation at a point identifies these theories with the ∞-groupoid of fully dualizable objects of 𝒞 (our own explanation). In a groupoid, every morphism is invertible.

**nLab:** [cobordism hypothesis](https://ncatlab.org/nlab/show/cobordism+hypothesis). It says: “In particular, any two of them are either equivalent or have no morphism between them.”

**Sources:**

- [Jacob Lurie, On the Classification of Topological Field Theories, Current Developments in Mathematics 2008 (2009) 129–280, arXiv:0905.0465](https://arxiv.org/abs/0905.0465)

### A Gaussian Thom form turns Chern–Gauss–Bonnet into setting x = 0

**Remember:** Integrating a curvature-weighted Gaussian over odd variables gives a Thom form whose zero-section pullback is Pf(Ω).

*True by definition.* Rank \#10622. MSC 57R20 (Characteristic classes and numbers in differential topology), 58A50, 81T45. arXiv math.DG, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Let E be an oriented Euclidean vector bundle of rank 2m with a metric connection of curvature Ω. The Mathai–Quillen form U is a Berezin integral over odd fibre variables of a Gaussian in the fibre point x, with Ω in the exponent. It is closed, decays like exp(−\|x\|²) on each fibre and has fibre integral one, so it represents the Thom class.

**Problem.** Let M be a closed oriented Riemannian manifold of dimension 2m, and let Ω be the curvature of its Levi-Civita connection. Then χ(M) is the integral over M of the Pfaffian of Ω/2π.

**How the definition helps.** On the zero section x = 0 the Gaussian factor is one. So U restricts to the Berezin integral of the curvature exponential, which is the Pfaffian form (our own). The restriction of a Thom form to the zero section represents the Euler class, and the Euler class of TM evaluated on M is χ(M). The work moves into proving that U is closed with fibre integral one.

**Wikipedia:** [Mathai–Quillen formalism](https://en.wikipedia.org/wiki/Mathai%E2%80%93Quillen_formalism). It says: “they obtained a nice Gaussian shape representative of the Thom class in cohomology, which has a peak along the zero section.”

**Sources:**

- [V. Mathai and D. Quillen, Superconnections, Thom classes, and equivariant differential forms, Topology 25 (1986) 85–110](https://doi.org/10.1016/0040-9383(86)90007-8)

### Haefliger structures give codimension-q foliations a classifying space BΓ<sub>q</sub>

**Remember:** Dropping submersion rank from foliation cocycles yields Haefliger structures with a classifying space BΓ<sub>q</sub>.

*Makes the theorem clean to state or prove.* Rank \#10650. MSC 57R32 (Classifying spaces for foliations; Gelfand-Fuks cohomology), 57R30, 58H10. arXiv math.GT, math.AT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A codimension-q Haefliger structure on a space X is a 1-cocycle of local maps into ℝ<sup>q</sup> glued by germs of local diffeomorphisms of ℝ<sup>q</sup> (the groupoid Γ<sub>q</sub>), without requiring the local maps to be submersions.

**Problem.** Concordance classes of codimension-q Haefliger structures on paracompact spaces are classified by homotopy classes \[X, BΓ<sub>q</sub>\], and Thurston's theorem links BΓ<sub>q</sub> to actual foliations.

**How the definition helps.** Ordinary foliations fail to pull back along non-transverse maps, so they lack a classifying space; relaxing submersions to arbitrary Γ<sub>q</sub>-cocycles restores full functorial pullback and produces BΓ<sub>q</sub> (our own). The hard geometric work is Thurston's h-principle upgrading Haefliger structures back to foliations.

**Wikipedia:** [Haefliger structure](https://en.wikipedia.org/wiki/Haefliger_structure). It says: “In mathematics, a Haefliger structure on a topological space is a generalization of a foliation of a manifold, introduced by André Haefliger in 1970. Any foliation on a manifold induces a special kind of Haefliger structure, which uniquely determines the foliation.”

**Sources:**

- A. Haefliger, Homotopy and integrability, Lecture Notes in Math. 197 (1971)

### Equivariant cobordism restricts G-manifolds to normal bundles over fixed sets

**Remember:** Extracting normal bundles of fixed-point strata reduces equivariant bordism of G-manifolds to computable bundle bordism.

*Makes the theorem clean to state or prove.* Rank \#11259. MSC 57R85 (Equivariant cobordism), 57S15. arXiv math.AT, math.GT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** Equivariant bordism Ω<sup>G</sup><sub>n</sub> classifies closed smooth G-manifolds up to G-equivariant cobordism, and the fixed-point homomorphism records the equivariant normal bundle of the fixed-point submanifold M<sup>G</sup>.

**Problem.** For a cyclic group of prime order (and finite abelian p-groups), the Conner–Floyd exact sequence determines equivariant bordism from the bordism of equivariant normal bundles over fixed-point sets.

**How the definition helps.** Removing a G-invariant tubular neighborhood of M<sup>G</sup> leaves a free G-manifold whose boundary is the sphere bundle of the normal bundle, turning fixed-point data into an algebraic bordism invariant (our own). Complex geometric actions thus decompose into lower-dimensional bundle invariants.

**Wikipedia:** [Equivariant bundle](https://en.wikipedia.org/wiki/Equivariant_bundle). It says: “In geometry and topology, given a group G (which may be a topological or Lie group), an equivariant bundle is a fiber bundle π:E→B such that the total space E and the base space B are both G-spaces (continuous or smooth, depending on the setting) and the projection map π between them is equivariant.”

**Sources:**

- P. E. Conner and E. E. Floyd, Differentiable Periodic Maps (1964)

### Pseudocycles represent exactly the integral homology classes

**Remember:** Allowing limit sets of codimension ≥ 2 lets noncompact moduli spaces represent honest integral homology classes.

*Makes the theorem clean to state or prove.* Rank \#11646. MSC 57R95 (Realizing cycles by submanifolds), 53D45. arXiv math.GT, math.SG. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A pseudocycle is a smooth map f from an oriented manifold, with image of compact closure, whose limit set has codimension at least two. The limit set consists of the limits of f(xₙ) for sequences xₙ that leave every compact set. Codimension two means that smooth maps from manifolds at least two dimensions smaller cover it.

**Problem.** Pseudocycles in a smooth manifold X, up to pseudocycle bordism, correspond one-to-one to the integral homology classes of X (Zinger). So Gromov–Witten invariants defined by pseudocycles are integral homology classes.

**How the definition helps.** A generic pseudocycle of complementary dimension misses a codimension-two limit set, so intersection numbers are well defined (our own). Zinger's theorem identifies these numbers with integral homology, so no triangulation of moduli spaces is needed (our own). A limit set of codimension one would make the counts depend on choices (our own).

**Paper or page:** [Equivalence between Gromov-Witten invariants: Domain dependent perturbation and Kuranishi structure approaches](https://arxiv.org/abs/2507.04798v1). It says: “there exist natural homomorphisms of graded Z-modules Ψ\_\*: H\_\*(X;Z) → ℋ\_\*(X) and Φ\_\*: ℋ\_\*(X) → H\_\*(X;Z), such that Ψ\_\* ∘ Φ\_\* = Id and Φ\_\* ∘ Ψ\_\* = Id.”

**Sources:**

- [A. Zinger, Pseudocycles and integral homology, Trans. Amer. Math. Soc. 360 (2008) 2741–2765](https://doi.org/10.1090/S0002-9947-07-04440-6)

### Defining string structures as homotopy lifts makes ½p₁ the exact obstruction

**Remember:** Defining a string structure as a lift to the homotopy fiber of ½p₁ makes vanishing ½p₁ necessary and sufficient.

*True by definition.* Rank \#12242. MSC 57R15 (Specialized structures on manifolds (spin manifolds, framed manifolds, etc.)), 55R40, 53C27. arXiv math.AT, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A string structure on a spin manifold X is a homotopy lift of its spin classifying map f to BString(n). Here BString(n) is the homotopy fibre of a map λ from BSpin(n) to K(ℤ,4) that represents ½p₁, half the first Pontryagin class. Equivalently, a string structure is a chosen nullhomotopy of λ ∘ f.

**Problem.** A spin manifold X has a string structure exactly when ½p₁(X) = 0. The string structures on X form the homotopy fibre of ½p₁ on X.

**How the definition helps.** A lift exists exactly when λ ∘ f is nullhomotopic, that is when ½p₁(X) = 0 (our own explanation). Mapping out of X preserves homotopy fibres, so the lifts form the homotopy fibre of ½p₁ on X.

**nLab:** [string structure](https://ncatlab.org/nlab/show/string+structure). It says: “The 2-groupoid of string structure on X is the homotopy fiber of ½𝐩₁<sup>X</sup>”

**Sources:**

- [Timothy Killingback, World-sheet anomalies and loop geometry, Nuclear Physics B 288 (1987) 578–588](https://doi.org/10.1016/0550-3213(87)90229-X)
- [Hisham Sati, Urs Schreiber, Jim Stasheff, Twisted differential String and Fivebrane structures, Comm. Math. Phys. 315 (2012), arXiv:0910.4001](https://arxiv.org/abs/0910.4001)

### Godbillon–Vey integrals obstruct foliated cobordism

**Remember:** For a foliation ker α with dα = β ∧ α, integrating β ∧ dβ defines a secondary class obstructing foliated cobordism.

*Makes the theorem clean to state or prove.* Rank \#13201. MSC 57R30 (Foliations in differential topology; geometric theory), 57R20. arXiv math.DG, math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A cooriented codimension-one foliation is the kernel of a nowhere-zero one-form α, and dα = β ∧ α for some one-form β. Its Godbillon–Vey number, on a closed oriented three-manifold, is the integral of β ∧ dβ.

**Problem.** Every real number is the Godbillon–Vey number of some foliation of the three-sphere (Thurston). Two foliations with different numbers have no cooriented foliated cobordism, an oriented manifold whose foliation restricts to them on its boundary.

**How the definition helps.** The form β ∧ dβ is closed wherever the foliation is defined, so Stokes' theorem on a foliated cobordism makes the two boundary integrals equal. The ends keep their original orientations. Our own summary uses independence of α and β for the invariant and Thurston's construction for the range.

**Wikipedia:** [William Thurston](https://en.wikipedia.org/wiki/William_Thurston). It says: “whose Godbillon–Vey invariants (after Claude Godbillon and Jacques Vey) take every real value.”

**Sources:**

- [William Thurston, Noncobordant foliations of S³ (1972)](https://doi.org/10.1090/S0002-9904-1972-12975-6)

### Excluding p-adic actions reduces the Hilbert–Smith conjecture to Lie groups

**Remember:** By Newman's theorem and Gleason–Yamabe, faithful compact manifold actions are Lie groups iff no p-adic group ℤ<sub>p</sub> can act.

*Rules out counterexamples.* Rank \#9067. MSC 57S10 (Compact groups of homeomorphisms), 57S17. arXiv math.GT, math.GR. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Hilbert–Smith conjecture asserts that every locally compact topological group acting faithfully and continuously on a connected topological manifold must be a Lie group.

**Problem.** A locally compact group acts faithfully on a manifold as a Lie group unless it contains a copy of the p-adic integers ℤ<sub>p</sub> acting faithfully; Pardon (2013) proved no such ℤ<sub>p</sub>-action exists on any 3-manifold.

**How the definition helps.** Structure theory of locally compact groups plus Newman's bound on small-orbit finite actions collapses all non-Lie counterexamples to a single concrete test group ℤ<sub>p</sub> (our own). Proving ℤ<sub>p</sub> cannot act faithfully on general n-manifolds remains open for n ≥ 4.

**Wikipedia:** [Hilbert–Smith conjecture](https://en.wikipedia.org/wiki/Hilbert%E2%80%93Smith_conjecture). It says: “In mathematics, the Hilbert–Smith conjecture is concerned with the possible transformation groups of manifolds. The conjecture says that if a locally compact topological group G acts faithfully and continuous on a connected manifold M, then G must be a Lie group.”

**Sources:**

- J. Pardon, The Hilbert–Smith conjecture for three-manifolds, J. AMS (2013)

### Locally standard torus actions encode manifold cohomology in orbit polytopes

**Remember:** Requiring a half-dimensional torus action to look locally like Tⁿ on ℂⁿ encodes cohomology in orbit polytopes.

*Makes the theorem clean to state or prove.* Rank \#11670. MSC 57S12 (Toric topology), 57R91. arXiv math.AT, math.GT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** A torus action of Tⁿ on a 2n-manifold M is locally standard if every point has a Tⁿ-invariant neighborhood equivariantly diffeomorphic to an open subset of the standard coordinate action of Tⁿ on ℂⁿ.

**Problem.** When the orbit space M/Tⁿ is a simple convex polytope P, the equivariant cohomology H<sup>\*</sup><sub>Tⁿ</sub>(M; ℤ) is isomorphic to the Stanley–Reisner face ring of P, and the ordinary cohomology ring follows by quotienting linear forms (Davis–Januszkiewicz).

**How the definition helps.** Local standardness guarantees that stabilizers are coordinate subtori matching faces of P, so gluing equivariant charts over the face poset reproduces the face ring algebraically (our own). Toric topology thus extends toric geometry to non-algebraic smooth manifolds.

**Wikipedia:** [Torus action](https://en.wikipedia.org/wiki/Torus_action). It says: “In differential geometry, one considers an action of a real or complex torus on a manifold (or an orbifold). A normal algebraic variety with a torus acting on it in such a way that there is a dense orbit is called a toric variety.”

**Sources:**

- V. M. Buchstaber and T. E. Panov, Toric Topology (2015)

### Complex structures modulo Diff₀ make surface diffeomorphism components contractible

**Remember:** Fibering contractible complex structures M(S) over contractible T(S) = M(S)/Diff₀(S) makes Diff₀(S) contractible.

*True by definition.* Rank \#12905. MSC 57S05 (Topological properties of groups of homeomorphisms or diffeomorphisms), 30F60, 58D05. arXiv math.GT, math.DG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let S be a closed oriented surface of genus g ≥ 2. Let M(S) be the space of all smooth complex structures on S that agree with its orientation, and let Diff<sub>0</sub>(S) be the group of diffeomorphisms of S isotopic to the identity, which acts on M(S) by pullback. Teichmüller space is defined as the quotient T(S) = M(S)/Diff<sub>0</sub>(S).

**Problem.** For a closed oriented surface S of genus g ≥ 2, the group Diff<sub>0</sub>(S) is contractible. So the group of all orientation-preserving diffeomorphisms of S has the homotopy type of its group of components, the mapping class group.

**How the definition helps.** With this definition Diff<sub>0</sub>(S) is the fibre of the quotient map M(S) → T(S), and both M(S) and T(S) are contractible. On a surface a complex structure is the same as a rotation J by a quarter turn in each tangent plane that agrees with the orientation, and at one point these choices form a disc, so M(S) is contractible (our own). A principal bundle over a contractible base is a product, so M(S) is T(S) × Diff<sub>0</sub>(S) and Diff<sub>0</sub>(S) is contractible (our own). The work moves into the proof of Earle and Eells that the quotient map is a principal bundle, which uses that for g ≥ 2 no conformal automorphism other than the identity is isotopic to the identity, and into Teichmüller's theorem that T(S) is homeomorphic to a ball.

**Wikipedia:** [Diffeomorphism](https://en.wikipedia.org/wiki/Diffeomorphism), [Teichmüller space](https://en.wikipedia.org/wiki/Teichm%C3%BCller_space), [Clifford John Earle Jr.](https://en.wikipedia.org/wiki/Clifford_John_Earle_Jr.). It says: “The diffeomorphism groups of orientable surfaces of genus g &gt; 1 have the homotopy-type of their mapping class groups (i.e. the components are contractible).”

**Sources:**

- [Clifford J. Earle and James Eells, The diffeomorphism group of a compact Riemann surface, Bulletin of the American Mathematical Society 73 (1967) 557–559](https://doi.org/10.1090/S0002-9904-1967-11746-4)
- [Clifford J. Earle and James Eells, A fibre bundle description of Teichmüller theory, Journal of Differential Geometry 3 (1969) 19–43](https://doi.org/10.4310/jdg/1214428816)

### Quasitoric manifolds turn polytope combinatorics into equivariant cohomology

**Remember:** A locally standard Tⁿ-action over a simple polytope makes equivariant cohomology its Stanley–Reisner face ring.

*True by definition.* Rank \#13350. MSC 57S12 (Toric topology), 52B11. arXiv math.AT, math.GT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A quasitoric manifold is a closed smooth 2n-manifold with a smooth, locally standard action of the n-torus Tⁿ whose orbit space is an n-dimensional simple convex polytope P.

**Problem.** Davis–Januszkiewicz theorem: the equivariant cohomology of a quasitoric manifold is the Stanley–Reisner face ring of P, and its ordinary cohomology quotients this by linear relations from the facet isotropy vectors.

**How the definition helps.** Local standardness models each face of P as a coordinate subspace of ℂⁿ, giving a cell decomposition built purely from the polytope's face poset (our own). Thus topological invariants like Betti numbers and Chern classes compute directly from the polytope's h-vector and facet labels (our own).

**Wikipedia:** [Quasitoric manifold](https://en.wikipedia.org/wiki/Quasitoric_manifold). It says: “A smooth 2n-dimensional manifold is a quasitoric manifold if it admits a smooth, locally standard action of an n-dimensional torus, with orbit space an n-dimensional simple convex polytope.”

**Sources:**

- Michael W. Davis and Tadeusz Januszkiewicz, Convex polytopes, Coxeter orbifolds and torus actions, Duke Math. J. 62 (1991), 417–451

### The bar construction turns topological groups into canonical classifying spaces

**Remember:** Simplicially gluing n-tuples \[g₁\|…\|g<sub>n</sub>\] builds a functorial model of BG whose cellular chains are the algebraic bar complex.

*Makes the theorem clean to state or prove.* Rank \#3593. MSC 57T30 (Bar and cobar constructions), 55R35. arXiv math.AT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** The geometric bar construction BG = \|N•G\| is the geometric realization of the nerve of a topological group G, with n-simplices Gⁿ and face maps multiplying adjacent entries, mirrored algebraically by the Eilenberg–Mac Lane bar complex B(C\_\*(G)).

**Problem.** For any well-pointed topological group G, the bar construction produces a functorial universal bundle EG → BG whose chain homology computes group cohomology and feeds the Eilenberg–Moore spectral sequence.

**How the definition helps.** Encoding multiplication directly into simplicial face maps builds both a contractible total space EG and an explicit resolution of ℤ over C\_\*(G) in one stroke (our own). Homotopy theory of BG and homological algebra of bar resolutions thus become literally the same construction.

**Wikipedia:** [Bar complex](https://en.wikipedia.org/wiki/Bar_complex). It says: “In mathematics, the bar complex, also called the bar resolution, bar construction, standard resolution, or standard complex, is a way of constructing resolutions in homological algebra. It was first introduced for the special case of algebras over a commutative ring by Samuel Eilenberg and Saunders Mac Lane.”

**Sources:**

- J. P. May, Classifying Spaces and Fibrations, Mem. AMS (1975)

### Stasheff associahedra parameterize homotopy-coherent associativity of loop spaces

**Remember:** Indexing higher associativity homotopies by convex associahedra K<sub>n</sub> characterizes exactly which spaces are loop spaces ΩX.

*Makes the theorem clean to state or prove.* Rank \#4528. MSC 57T25 (Homology and cohomology of H-spaces), 55P48. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An A<sub>∞</sub>-space is an H-space equipped with a coherent hierarchy of higher associativity homotopies parameterized by the Stasheff associahedra K<sub>n</sub>, whose vertices represent parenthesizations of n inputs.

**Problem.** A connected CW complex has the homotopy type of a loop space ΩX if and only if it admits an A<sub>∞</sub>-space structure (Stasheff's recognition theorem).

**How the definition helps.** Strict associativity is not homotopy-invariant, whereas mere homotopy associativity is too weak to build a classifying space; associahedra encode the exact coherent homotopies needed to assemble BX inductively (our own). This launched operads and A<sub>∞</sub>-algebras across topology and mirror symmetry.

**Wikipedia:** [Associahedron](https://en.wikipedia.org/wiki/Associahedron). It says: “In mathematics, an associahedron Kn is an (n − 2)-dimensional convex polytope in which each vertex corresponds to a way of correctly inserting opening and closing parentheses in a string of n letters, and the edges correspond to single application of the associativity rule. Associahedra are also called Stasheff polytopes after the work of Jim Stasheff.”

**Sources:**

- J. D. Stasheff, Homotopy associativity of H-spaces I &amp; II, Trans. AMS (1963)

### The Eilenberg–Moore spectral sequence computes cohomology of pullback fibrations

**Remember:** Taking derived Tor over H<sup>\*</sup>(B) builds a spectral sequence converging to the cohomology of any pullback fibration.

*Makes the theorem clean to state or prove.* Rank \#4561. MSC 57T35 (Applications of Eilenberg-Moore spectral sequences), 55T20. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a pullback square of a fibration p: E → B along f: X → B over a simply connected base B, the Eilenberg–Moore spectral sequence has E₂-page Tor<sup>-p,q</sup><sub>H<sup>\*</sup>(B)</sub>(H<sup>\*</sup>(X), H<sup>\*</sup>(E)) constructed from the two-sided bar complex.

**Problem.** With field coefficients and simply connected base B, the Eilenberg–Moore spectral sequence converges strongly to H<sup>\*</sup>(X ×<sub>B</sub> E; k), computing H<sup>\*</sup>(ΩB) and homogeneous space cohomology H<sup>\*</sup>(G/H) algebraically.

**How the definition helps.** Replacing the geometric fiber product by a derived bar tensor product over chains C<sup>\*</sup>(B) turns topological pullbacks into homological Tor computations (our own). When G/H sits as the pullback of BH → BG along \* → BG, H<sup>\*</sup>(G/H) drops straight out of Tor<sub>H<sup>\*</sup>(BG)</sub>(k, H<sup>\*</sup>(BH)).

**Wikipedia:** [Eilenberg–Moore spectral sequence](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Moore_spectral_sequence). It says: “In mathematics, in the field of algebraic topology, the Eilenberg–Moore spectral sequence addresses the calculation of the homology groups of a pullback over a fibration. The spectral sequence formulates the calculation from knowledge of the homology of the remaining spaces.”

**Sources:**

- L. Smith, Homological algebra and the Eilenberg–Moore spectral sequence, Trans. AMS (1967)

### Borel's Hopf algebra theorem splits mod-p H-space cohomology into monogenic factors

**Remember:** Compatible product and coproduct force commutative graded Hopf algebras over 𝔽<sub>p</sub> into monogenic tensor factors.

*Makes the theorem clean to state or prove.* Rank \#6894. MSC 57T05 (Hopf algebras (aspects of homology and homotopy of topological groups)), 57T10. arXiv math.AT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** A graded connected Hopf algebra over a field k is simultaneously a graded associative algebra and coassociative coalgebra whose comultiplication Δ: A → A ⊗ A is an algebra homomorphism, with an antipode.

**Problem.** Over a perfect field of characteristic p &gt; 0, every finitely generated graded-commutative connected Hopf algebra splits as an algebra into a tensor product of polynomial algebras and truncated polynomial algebras k\[x\]/(x<sup>p<sup>r</sup></sup>) (Borel's theorem).

**How the definition helps.** Because Δ is an algebra map, any relation of minimal degree must be primitive, which in characteristic p forces relations to be p-th powers of generators and decouples them into monogenic tensor factors (our own). Computing mod-p cohomology of compact Lie groups reduces to finding generator heights.

**Wikipedia:** [Hopf algebra](https://en.wikipedia.org/wiki/Hopf_algebra). It says: “In mathematics, a Hopf algebra, named after Heinz Hopf, is a structure that is simultaneously a (unital associative) algebra and a (counital coassociative) coalgebra, with these structures' compatibility making it a bialgebra, and that moreover is equipped with an antihomomorphism satisfying a certain property.”

**Sources:**

- A. Borel, Sur la cohomologie des espaces fibrés principaux et des espaces homogènes de groupes de Lie compacts, Ann. of Math. (1953)

### Twisted Bloch bundles force robust conducting edge states in topological insulators

**Remember:** Classifying filled electron bands over the Brillouin torus by Chern or ℤ/2 bundle invariants forces gapless boundary modes.

*Makes the theorem clean to state or prove.* Rank \#3621. MSC 57Z05 (Relations of manifolds and cell complexes with physics), 82D20. arXiv cond-mat.mes-hall, math-ph. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A topological insulator is a gapped crystal whose bundle of occupied Bloch eigenstates over the Brillouin torus T<sup>d</sup> carries a nontrivial topological invariant (such as the first Chern number or Kane–Mele ℤ/2 index).

**Problem.** Because discrete bundle invariants cannot change without closing the spectral gap, any interface between a topological insulator and vacuum must support conducting edge or surface states immune to local disorder (bulk-boundary correspondence).

**How the definition helps.** Formulating band structure as a vector bundle over the Brillouin torus makes the integer Chern/K-theory invariant strictly constant under gap-preserving perturbations, forcing a gap closing at the boundary (our own). Quantum Hall plateaus and topological insulators become exact manifestations of bundle topology.

**Wikipedia:** [Topological insulator](https://en.wikipedia.org/wiki/Topological_insulator). It says: “The topological insulator cannot be continuously transformed into a trivial one without untwisting the bands, which closes the band gap and creates a conducting state. Thus, due to the continuity of the underlying field, the border of a topological insulator with a trivial insulator (including vacuum, which is topologically trivial) is forced to support conducting edge states.”

**Sources:**

- D. J. Thouless, M. Kohmoto, M. P. Nightingale, and M. den Nijs, Quantized Hall conductance in a two-dimensional periodic potential, Phys. Rev. Lett. (1982)
