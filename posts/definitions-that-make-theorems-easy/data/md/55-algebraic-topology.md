### Defining degree via top homology makes it multiplicative and invariant

**Remember:** The degree d of f : X → Y satisfies f\_\*\[X\] = d\[Y\] on top homology, making degree homotopy-invariant and multiplicative.

*True by definition.* Rank \#645. MSC 55M25 (Degree, winding number), 57R19. arXiv math.AT, math.GT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let X and Y be connected closed oriented n-manifolds, with fundamental classes \[X\] and \[Y\] in top homology. The degree of a continuous map f from X to Y is the integer d with f∗\[X\] = d\[Y\].

**Problem.** For maps f: X → Y and g: Y → Z of such manifolds, deg(g ∘ f) = deg(g) · deg(f).

**How the definition helps.** Functoriality gives (g ∘ f)∗\[X\] = g∗(deg(f)\[Y\]) = deg(f)deg(g)\[Z\], and the coefficient of \[Z\] is the degree of g ∘ f (our own).

**nLab:** [degree of a continuous function](https://ncatlab.org/nlab/show/degree+of+a+continuous+function). It says: “Given a continuous map f : X → Y between two such manifolds, the homomorphism f∗ = Hₙ(f) : Hₙ(X) → Hₙ(Y) is therefore specified by the integer n such that f∗\[ω<sub>X</sub>\] = n\[ω<sub>Y</sub>\]. This integer is called the degree of f.”

**Sources:**

- [John W. Milnor, Topology from the Differentiable Viewpoint, §§5–6](https://press.princeton.edu/books/paperback/9780691048338/topology-from-the-differentiable-viewpoint)

### Angle-lift winding numbers force complex polynomials to have roots

**Remember:** Lifting a plane loop's angle continuously to ℝ counts integer net turns, proving the fundamental theorem of algebra.

*True by definition.* Rank \#25. MSC 55M25 (Degree, winding number), 30C15. arXiv math.AT, math.CV. Level 1: early undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The winding number of a loop in the plane that avoids 0 is the net number of turns made by a continuous choice of its angle.

**Problem.** Every nonconstant complex polynomial has a complex root.

**How the definition helps.** The winding number is an integer, so it cannot change while a loop deforms without touching 0. Suppose p has no root, and let the radius R of a circle shrink from large to 0 (our own). The image of the circle under p never touches 0, so its winding number stays fixed. For large R the leading term gives winding number equal to the degree, but at R = 0 the constant loop gives 0 (our own).

**Wikipedia:** [Fundamental theorem of algebra](https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra), [Winding number](https://en.wikipedia.org/wiki/Winding_number). It says: “Now changing R continuously will deform the loop continuously. At some R the winding number must change. But that can only happen if the curve P(R) includes the origin (0,0) for some R.”

**Sources:** none listed.

### Defining Euler characteristic by Betti numbers makes it homotopy invariant

**Remember:** Setting χ(X) = ∑ (−1)<sup>n</sup> dim H<sub>n</sub>(X; ℚ) frees the Euler characteristic from triangulations and makes it invariant.

*Makes the theorem clean to state or prove.* Rank \#50. MSC 55N10 (Singular homology and cohomology theory), 57Q05. arXiv math.AT. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Euler characteristic of a finite CW complex X is ∑ₙ (−1)ⁿ bₙ, where the Betti number bₙ = dim Hₙ(X; ℚ) counts the n-dimensional holes. Betti numbers depend only on the space, not on how it is cut into cells (our own).

**Problem.** Every bounded three-dimensional convex polyhedron has V − E + F = 2.

**How the definition helps.** The surface of a convex polyhedron is homeomorphic to S², whose Betti numbers b₀ = b₂ = 1 and b₁ = 0 give 2. The Euler–Poincaré formula equates this sum with the cell count V − E + F of the surface (our own).

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “any convex polyhedron is homeomorphic to the three-dimensional ball, so its surface is homeomorphic (hence homotopy equivalent) to the two-dimensional sphere, which has Euler characteristic 2. This explains why the surface of a convex polyhedron has Euler characteristic 2.”

**Sources:** none listed.

### Homotopy equivalences become isomorphisms under homotopy-invariant functors

**Remember:** Maps with inverses up to continuous deformation become isomorphisms under any homotopy-invariant functor.

*True by definition.* Rank \#9. MSC 55P10 (Homotopy equivalences in algebraic topology), 55N10. arXiv math.AT. Level 1: early undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A homotopy between f, g : X → Y is a continuous map X × \[0, 1\] → Y connecting f at time 0 to g at time 1. A map f : X → Y is a homotopy equivalence if there is g : Y → X with g ∘ f ≃ id<sub>X</sub> and f ∘ g ≃ id<sub>Y</sub>.

**Problem.** Every functor sending homotopic maps to equal morphisms sends homotopy equivalences to isomorphisms, making contractible spaces indistinguishable from a point.

**How the definition helps.** The definition is the definition of an isomorphism with = replaced by ≃. So a functor that turns ≃ into = turns a homotopy equivalence into an isomorphism. Indeed F(g) ∘ F(f) = F(g ∘ f) = F(id<sub>X</sub>), which is an identity, and in the same way F(f) ∘ F(g) is an identity (our own account). The work is to show that a given functor sends homotopic maps to equal maps. For singular homology this is a real theorem: one cuts the prism Δⁿ × \[0, 1\] into simplices to compare the two induced maps (our own). Homotopy type forgets dimension and compactness: ℝⁿ is homotopy equivalent to a point.

**Wikipedia:** [Homotopy](https://en.wikipedia.org/wiki/Homotopy). It says: “Two topological spaces X and Y are isomorphic in this category if and only if they are homotopy equivalent. Then a functor on the category of topological spaces is homotopy invariant if it can be expressed as a functor on the homotopy category.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Retractions split homology, blocking retractions onto boundaries

**Remember:** A retraction r : X → A fixing A pointwise makes H<sub>n</sub>(A) a direct summand of H<sub>n</sub>(X), ruling out boundary retractions.

*True by definition. Confidence: medium.* Rank \#7937. MSC 55P10 (Homotopy equivalences in algebraic topology), 55N10. arXiv math.AT, math.GN. Level 1: early undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let A be a subspace of a space X, with inclusion i : A → X. A retraction of X onto A is a continuous map r : X → A with r(a) = a for all a in A, that is, r ∘ i = id<sub>A</sub>. If a retraction exists, A is a retract of X. The definition asks for no deformation: every point of a nonempty space is a retract of it.

**Problem.** If A is a retract of X, then H<sub>n</sub>(A) injects as a direct summand of H<sub>n</sub>(X). In particular, neither the disk nor the Möbius band retracts onto its boundary circle.

**How the definition helps.** The definition is an equation between maps, and every functor keeps it: r<sub>\*</sub> ∘ i<sub>\*</sub> is the identity of Hₙ(A) (our own account). So i<sub>\*</sub> has a left inverse, which gives the direct sum. The work is in computing the homology groups. For the disc with n ≥ 2, the group Hₙ₋₁(Sⁿ⁻¹) ≅ ℤ cannot embed in Hₙ₋₁(Dⁿ) = 0. For n = 1, the disc is connected and S⁰ is not. For the Möbius band both groups H₁ are ℤ. The boundary circle runs twice around the core circle, so i<sub>\*</sub> is multiplication by 2. Then r<sub>\*</sub>(2) = 2 · r<sub>\*</sub>(1) can never be 1 (our own). For the last claim, A is the set where the maps i ∘ r and the identity agree, and such a set is closed in a Hausdorff space. So the open interval (0, 1) is not a retract of ℝ.

**Wikipedia:** [Retraction (topology)](https://en.wikipedia.org/wiki/Retraction_%28topology%29). It says: “If X is Hausdorff, then A must be a closed subset of X. … The boundary of the n-dimensional ball, that is, the (n−1)-sphere, is not a retract of the ball.”

**Sources:**

- [K. Borsuk, Sur les rétractes, Fundamenta Mathematicae 17 (1931) 152–170](https://doi.org/10.4064/fm-17-1-152-170)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Fixing loop endpoints makes homotopy classes of loops a group

**Remember:** Taking loops at x<sub>0</sub> up to endpoint-fixed homotopy turns path concatenation into the fundamental group π<sub>1</sub>(X, x<sub>0</sub>).

*Rules out counterexamples.* Rank \#580. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A based homotopy of loops at a point x deforms one loop into another while both ends stay at x throughout.

**Problem.** Based homotopy classes of loops form the fundamental group under concatenation, which follows one loop after another.

**How the definition helps.** Both ends stay at x, so two based homotopies can be joined end to end at every moment, and concatenation is well defined on classes (our own). With a moving base point, b and aba⁻¹ on a wedge of two circles become equal, yet b·b and aba⁻¹·b do not (our own). The group laws follow by changing speed and cancelling a loop with its reverse (our own).

**Paper or page:** [Homotopic Paths Implies Homotopic Composition](https://proofwiki.org/wiki/Homotopic_Paths_Implies_Homotopic_Composition). It says: “Then the concatenated paths f₁ ∗ g₁ and f₂ ∗ g₂ are homotopic.”

**Sources:** none listed.

### The cone turns null-homotopies into continuous extensions

**Remember:** Collapsing X × {1} in X × \[0, 1\] to a tip forms the cone CX, turning null-homotopies into extensions over CX.

*True by definition.* Rank \#8609. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55P10. arXiv math.AT. Level 1: early undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The cone on X is X × \[0, 1\] with the top end X × {1} collapsed to one point, and its base is X × {0}.

**Problem.** A continuous map from a nonempty space deforms to a constant exactly when it extends continuously over the cone. For a sphere, this means it extends over the ball.

**How the definition helps.** Reading the cone's second coordinate as time matches deformations to a constant with extensions over the cone (our own). The quotient topology makes both directions continuous (our own). The cone on a sphere is a ball (our own).

**nLab:** [cone](https://ncatlab.org/nlab/show/cone). It says: “is the space obtained by taking the X-shaped cylinder X × I, where I may be an interval object, and squashing one end down to a point.”

**Sources:** none listed.

### Alternating face signs make the boundary of a boundary zero

**Remember:** Summing faces of an ordered simplex with signs (−1)<sup>i</sup> cancels codimension-2 faces in pairs, forcing ∂<sup>2</sup> = 0.

*Rules out counterexamples.* Rank \#552. MSC 55U10 (Simplicial sets and complexes in algebraic topology), 55N10. arXiv math.AT. Level 1: early undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The boundary of an ordered simplex v₀…vₙ with n ≥ 1 is the sum of its faces, the face that omits vᵢ having sign (−1)ⁱ. A vertex has boundary zero.

**Problem.** The simplicial boundary followed by another boundary is zero. Thus every boundary is a cycle, which means its own boundary is zero.

**How the definition helps.** Omitting vᵢ then vⱼ gives the same face as the other order, but with opposite sign, because the first omission shifts the later index (our own). With all signs positive, the second boundary of a triangle would count each vertex twice (our own).

**Wikipedia:** [Simplicial homology](https://en.wikipedia.org/wiki/Simplicial_homology). It says: “we declare that each oriented simplex is equal to the negative of the simplex with the opposite orientation.”

**Sources:** none listed.

### Capping with the fundamental class makes Poincaré duality one explicit map

**Remember:** Cap product with a closed oriented n-manifold's fundamental class \[M\] gives the duality isomorphism H<sup>k</sup>(M) ≅ H<sub>n−k</sub>(M).

*True by definition.* Rank \#411. MSC 55M05 (Duality in algebraic topology), 55N45. arXiv math.AT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** An orientation of a closed connected n-manifold M picks a fundamental class \[M\] ∈ H<sub>n</sub>(M; ℤ) restricting to a generator of local homology H<sub>n</sub>(M, M ∖ {x}; ℤ) at every point x. The cap product pairs α ∈ H<sup>k</sup>(M) with \[M\] to produce \[M\] ⌢ α ∈ H<sub>n−k</sub>(M).

**Problem.** For any closed oriented n-manifold M and any coefficient ring R, capping with \[M\] yields an isomorphism H<sup>k</sup>(M; R) → H<sub>n−k</sub>(M; R) for all k; over ℤ/2 it holds without orientability.

**How the definition helps.** Packaging local orientations into one global class \[M\] turns Poincaré duality from an abstract equality of Betti numbers into an explicit homomorphism α ↦ \[M\] ⌢ α (our own). The proof moves to a Mayer–Vietoris induction over Euclidean charts using compact supports on open subsets (our own).

**Wikipedia:** [Poincaré duality](https://en.wikipedia.org/wiki/Poincar%C3%A9_duality). It says: “if M is a closed oriented n-manifold, then there is a canonically defined isomorphism H<sup>k</sup>(M, ℤ) → H<sub>n−k</sub>(M, ℤ) for any integer k. To define such an isomorphism, one chooses a fixed fundamental class \[M\] of M, which will exist if M is oriented.”

**Sources:**

- Allen Hatcher, Algebraic Topology, §3.3 (2002)

### Homology degree of odd sphere maps proves the Borsuk–Ulam theorem

**Remember:** Top-homology degree is odd for every antipodal map S<sup>n</sup> → S<sup>n</sup>, forcing antipodal coincidences.

*Makes the theorem clean to state or prove.* Rank \#759. MSC 55M25 (Degree, winding number), 55M20, 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The degree of a continuous map from a sphere to itself is the integer by which it multiplies the top reduced homology group ℤ.

**Problem.** Every continuous map from the n-sphere to Euclidean n-space agrees at some pair of opposite points when n ≥ 1. Equivalently, no continuous odd map takes the n-sphere into the sphere one dimension lower.

**How the definition helps.** If f(x) ≠ f(−x) for every x, then (f(x) − f(−x)) / \|f(x) − f(−x)\| is an odd map to the sphere one dimension lower (our own). Its restriction to the equator extends over a hemisphere, which is a ball with zero reduced homology, so the restriction has degree zero (our own). The odd-degree theorem says that this odd restriction has odd degree, a contradiction.

**Wikipedia:** [Borsuk–Ulam theorem](https://en.wikipedia.org/wiki/Borsuk%E2%80%93Ulam_theorem). It says: “any odd map Sⁿ⁻¹ → Sⁿ⁻¹ has odd degree”

**Sources:**

- [Karol Borsuk, Drei Sätze über die n-dimensionale euklidische Sphäre, Fundamenta Mathematicae 20 (1933), 177–190](https://doi.org/10.4064/fm-20-1-177-190)

### The fixed-point index localizes the Lefschetz number to isolated fixed points

**Remember:** Taking the small-sphere degree of (x − f(x))/‖x − f(x)‖ counts each fixed point locally and sums to the Lefschetz number.

*True by definition.* Rank \#4909. MSC 55M20 (Fixed points and coincidences in algebraic topology), 55M25, 37C25. arXiv math.AT, math.DS. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** At an isolated fixed point x<sub>0</sub> of a continuous self-map f on ℝ<sup>n</sup> (or a manifold), the fixed-point index i(f, x<sub>0</sub>) is the Brouwer degree of g(x) = (x − f(x))/‖x − f(x)‖ on a small sphere around x<sub>0</sub>; on a compact ANR it extends uniquely by additivity and homotopy invariance.

**Problem.** For a continuous self-map f of a compact polyhedron or manifold with isolated fixed points, the sum of all local fixed-point indices equals the global Lefschetz number L(f) (the Lefschetz–Hopf theorem).

**How the definition helps.** Measuring each fixed point by a small-sphere degree makes the index homotopy invariant and additive over disjoint open subsets, bridging local zeros to global homology traces (our own). The hard work goes into proving the normalization axiom equating the global index sum with the alternating trace on homology.

**Wikipedia:** [Fixed-point index](https://en.wikipedia.org/wiki/Fixed-point_index). It says: “If x<sub>0</sub> is an isolated fixed point of f, then let g be the function defined by g(x) = (x − f(x))/‖x − f(x)‖. Then g has an isolated singularity at x<sub>0</sub>, and maps the boundary of some deleted neighborhood of x<sub>0</sub> to the unit sphere. We define i(f, x<sub>0</sub>) to be the Brouwer degree of the mapping induced by g on some suitably chosen small sphere around x<sub>0</sub>.”

**Sources:**

- Brown, The Lefschetz Fixed Point Theorem (1971)

### Preimage parity defines mod-2 degree without requiring orientations

**Remember:** Counting regular-value preimages mod 2 ignores signs, making degree work on non-orientable manifolds.

*Makes the theorem clean to state or prove.* Rank \#5278. MSC 55M25 (Degree, winding number), 57R35. arXiv math.DG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Take a smooth map from a compact manifold to a connected manifold of the same dimension, both without boundary. Its degree modulo two is the parity of the number of preimages of a regular value, a point at whose preimages the derivative is invertible. The count uses no signs, so it needs no orientation.

**Problem.** The degree modulo two is independent of the regular value and stays the same under smooth homotopy. It exists even when the manifolds have no orientation.

**How the definition helps.** The preimage of a regular value under a homotopy is a compact curve, and each of its arcs has two ends (our own). The ends are the preimages under the two end maps, so the two counts have the same parity (our own). Sard’s theorem supplies a value that is regular for both end maps and for the homotopy (our own). An isotopy of the target moving one regular value to another gives independence of the value (our own).

**Wikipedia:** [Degree of a continuous mapping](https://en.wikipedia.org/wiki/Degree_of_a_continuous_mapping). It says: “the manifolds need not be orientable”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Absolute retracts extend every closed-subset map and are contractible

**Remember:** Requiring X to retract from every closed embedding makes all closed-subset maps extend and forces X contractible.

*True by definition.* Rank \#9788. MSC 55M15 (Absolute neighborhood retracts), 54C55. arXiv math.AT, math.GN. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A space X in a class C (such as normal or metrizable spaces) is an absolute retract, written AR(C), if whenever X embeds as a closed subspace of any Y in C, there is a continuous retraction r: Y → X fixing X pointwise.

**Problem.** A metrizable space is an absolute retract if and only if it is an absolute extensor for metrizable spaces (every map from a closed subset extends globally), and every absolute retract is contractible; convex subsets of Banach spaces are ARs by Dugundji's theorem.

**How the definition helps.** Phrasing the property as retraction from every closed embedding immediately yields global map extension and, by embedding into a cone or Banach space, contractibility (our own). The hard work goes into Urysohn–Tietze and Dugundji extension theorems constructing retractions for convex sets.

**Wikipedia:** [Retraction (topology)](https://en.wikipedia.org/wiki/Retraction_%28topology%29). It says: “Following Borsuk (starting in 1931), a space X is called an absolute retract for the class C, written AR(C), if X is in C and whenever X is a closed subset of a space Y in C, X is a retract of Y.”

**Sources:**

- Borsuk, Theory of Retracts (1967)

### Continuous singular simplices make homology functorial on all spaces

**Remember:** Allowing arbitrary continuous maps Δ<sup>n</sup> → X as chains lets every continuous map induce homomorphisms on H<sub>n</sub>.

*True by definition.* Rank \#628. MSC 55N10 (Singular homology and cohomology theory), 55U15. arXiv math.AT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A singular simplex in X is any continuous map from a standard simplex into X, with no condition that it be injective or fit a triangulation.

**Problem.** Every continuous map induces homomorphisms on singular homology. The identity induces the identity, and composition induces composition.

**How the definition helps.** Composing a singular simplex with a continuous map from X to Y always gives a singular simplex in Y (our own). Composition with a map commutes with taking faces, so it is a chain map and acts on homology (our own). Composing with the identity, or with two maps in turn, gives the identity and the composite (our own).

**Paper or page:** [Homomorphism of Chain Complexes induces Homomorphism of Homology](https://proofwiki.org/wiki/Homomorphism_of_Chain_Complexes_induces_Homomorphism_of_Homology). It says: “Then for every n, f induces a morphism”

**Sources:** none listed.

### The cup product turns cohomology into a ring distinguishing ℂP<sup>2</sup> from S<sup>2</sup> ∨ S<sup>4</sup>

**Remember:** Evaluating φ on the front p-face and ψ on the back q-face makes H<sup>\*</sup>(X; R) a graded-commutative ring.

*True by definition.* Rank \#164. MSC 55N45 (Products and intersections in homology and cohomology), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a singular p-cochain φ and q-cochain ψ with values in a ring R, their cup product (φ ⌣ ψ)(σ) multiplies φ on the front p-face of σ by ψ on the back q-face of σ. This descends to an associative, graded-commutative product on H<sup>\*</sup>(X; R).

**Problem.** The cup product makes H<sup>\*</sup>(X; R) a contravariant graded-commutative ring. It distinguishes ℂP<sup>2</sup> (where the degree-2 generator has nonzero square) from S<sup>2</sup> ∨ S<sup>4</sup>, even though both have identical homology groups.

**How the definition helps.** Homotopic maps induce the same map on cohomology, and f<sup>\*</sup> respects products. So a homotopy equivalence induces an isomorphism of cohomology rings, and one product settles the question. On S² ∨ S⁴, each class b of degree 2 is pulled back from S² along the map that collapses S⁴ to the base point. So b ⌣ b is pulled back from H⁴(S²; ℤ) = 0 (our own account). The work is the computation H<sup>\*</sup>(ℂP²; ℤ) = ℤ\[a\]/(a³), which uses Poincaré duality. So the Hopf map S³ → S², which attaches the 4-cell of ℂP², is not homotopic to a constant map: otherwise ℂP² would be homotopy equivalent to S² ∨ S⁴ (our own).

**Wikipedia:** [Cup product](https://en.wikipedia.org/wiki/Cup_product). It says: “Cup products may be used to distinguish manifolds from wedges of spaces with identical cohomology groups.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Defining relative chains as a quotient makes the exact sequence automatic

**Remember:** Setting C<sub>•</sub>(X, A) = C<sub>•</sub>(X)/C<sub>•</sub>(A) builds a short exact sequence of chains, giving the pair long exact sequence at once.

*True by definition.* Rank \#233. MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a subspace A of X, the relative singular chain complex C•(X, A) is the quotient C•(X)/C•(A), with boundary induced from X. Its homology is the relative homology Hₙ(X, A).

**Problem.** Every pair (X, A) has a natural long exact sequence … → Hₙ(A) → Hₙ(X) → Hₙ(X, A) → Hₙ₋₁(A) → …

**How the definition helps.** By definition, 0 → C•(A) → C•(X) → C•(X, A) → 0 is a short exact sequence of chain complexes. The zigzag lemma turns every short exact sequence of chain complexes into a natural long exact homology sequence (our own).

**nLab:** [relative homology](https://ncatlab.org/nlab/show/relative+homology). It says: “The cokernel of this inclusion, hence the quotient C•(X)/C•(A) of C•(X) by the image of C•(A) under the inclusion”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §2.1](https://pi.math.cornell.edu/~hatcher/AT/ATch2.pdf)

### Small singular chains turn excision into a literal quotient identity

**Remember:** Restricting to chains with simplices inside U or V makes C<sub>•</sub>(V, U ∩ V) equal to small C<sub>•</sub>(X, U) before subdividing.

*True by definition.* Rank \#1999. MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For open sets U and V covering X, a singular chain is small if each of its simplices lies in U or in V.

**Problem.** Suppose open sets U and V cover X. Then the inclusion of (V, U ∩ V) into (X, U) induces isomorphisms on relative homology.

**How the definition helps.** On small chains the two relative chain complexes are equal, since both have the simplices in V but not in U as a basis (our own). Repeated subdivision makes every chain small, and a chain homotopy shows that this does not change homology (our own).

**Wikipedia:** [Excision theorem](https://en.wikipedia.org/wiki/Excision_theorem). It says: “subdivide the simplices in a relative cycle”

**Sources:** none listed.

### The Eilenberg–Steenrod axioms prove Mayer–Vietoris once for all theories

**Remember:** Five axioms (homotopy, exactness, excision, additivity, dimension) fix ordinary homology and yield Mayer–Vietoris.

*Makes the theorem clean to state or prove.* Rank \#1249. MSC 55N40 (Axioms for homology theory and uniqueness theorems in algebraic topology), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** An ordinary homology theory assigns graded abelian groups functorially to pairs of spaces, with natural boundary maps. It satisfies the Eilenberg–Steenrod axioms: homotopy invariance, exactness for pairs, excision, additivity and dimension, so any proof from the axioms holds in every such theory.

**Problem.** Every ordinary homology theory gives Mayer–Vietoris for open covers by two sets and computes sphere homology from its coefficient group. With nonzero coefficients, the disk Dⁿ has no retraction onto Sⁿ⁻¹ for n ≥ 1, which gives Brouwer’s fixed point theorem.

**How the definition helps.** Excision and exactness give Mayer–Vietoris, and covering a sphere by two contractible caps shifts reduced homology down to the equator (our own). Induction then gives H̃ₙ₋₁(Sⁿ⁻¹) ≠ 0 with nonzero coefficients, while H̃ₙ₋₁(Dⁿ) = 0, so no retraction Dⁿ → Sⁿ⁻¹ exists (our own). A fixed-point-free map of the disk would give such a retraction by radial projection (our own).

**Wikipedia:** [Eilenberg–Steenrod axioms](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Steenrod_axioms). It says: “The axiomatic approach, which was developed in 1945, allows one to prove results, such as the Mayer–Vietoris sequence, that are common to all homology theories satisfying the axioms.”

**Sources:**

- [Samuel Eilenberg and Norman E. Steenrod, Axiomatic approach to homology theory, Proceedings of the National Academy of Sciences 31 (1945) 117–120](https://doi.org/10.1073/pnas.31.4.117)

### Chain homotopy makes homotopic maps induce identical homology maps

**Remember:** Writing f − g = ∂P + P∂ for degree-raising maps P kills f\_\* − g\_\* on cycles modulo boundaries.

*True by definition.* Rank \#1308. MSC 55N10 (Singular homology and cohomology theory), 55U15. arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Two chain maps f and g are chain homotopic if f − g = ∂P + P∂ for some maps P that raise degree by one.

**Problem.** Homotopic continuous maps induce the same homomorphism on singular homology. In particular homotopy equivalences induce isomorphisms.

**How the definition helps.** On a cycle z the formula gives f(z) − g(z) = ∂(Pz), a boundary (our own). Homology identifies cycles that differ by a boundary, so chain homotopic maps agree on homology (our own). The prism construction turns a homotopy of continuous maps into a chain homotopy of the induced singular chain maps (our own).

**Paper or page:** [Homotopic Chain Maps Induce Equal Maps on Homology](https://proofwiki.org/wiki/Homotopic_Chain_Maps_Induce_Equal_Maps_on_Homology). It says: “Then f and g induce equal maps on homology.”

**Sources:** none listed.

### Cellular chains via relative homology make ∂<sup>2</sup> = 0 and CW computations easy

**Remember:** Defining C<sub>n</sub>(X) = H<sub>n</sub>(X<sup>n</sup>, X<sup>n−1</sup>) with exact-sequence boundary makes ∂<sup>2</sup> = 0 automatic and computes CW homology.

*True by definition.* Rank \#1354. MSC 55N10 (Singular homology and cohomology theory), 55U05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The cellular chain group Cₙ of a CW complex X is Hₙ(Xⁿ, Xⁿ⁻¹), the homology of the n-skeleton relative to the (n − 1)-skeleton. The boundary is the connecting map into Hₙ₋₁(Xⁿ⁻¹) followed by the map into Hₙ₋₁(Xⁿ⁻¹, Xⁿ⁻²), both maps from exact sequences of pairs.

**Problem.** In the cellular chain complex of a CW complex, dₙ ∘ dₙ₊₁ = 0.

**How the definition helps.** In dₙ ∘ dₙ₊₁ the middle maps Hₙ(Xⁿ) → Hₙ(Xⁿ, Xⁿ⁻¹) → Hₙ₋₁(Xⁿ⁻¹) are consecutive in the exact sequence of the pair, so they compose to zero (our own).

**nLab:** [cellular homology](https://ncatlab.org/nlab/show/cellular+homology). It says: “On representative singular chains the morphism iₙ acts as the identity”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §2.2, Cellular Homology](https://pi.math.cornell.edu/~hatcher/AT/ATch2.pdf)

### Good open covers make the combinatorial nerve homotopy equivalent to the space

**Remember:** Recording nonempty cover intersections as simplices makes a good cover's nerve homotopy equivalent to the union.

*True by definition.* Rank \#3230. MSC 55N05 (?ech types), 55U10, 57Q05. arXiv math.AT, math.CO. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given a family C = {U<sub>i</sub>}<sub>i∈I</sub> of subsets of X, its nerve N(C) is the abstract simplicial complex whose simplices are all finite subsets J ⊆ I with nonempty intersection ⋂<sub>i∈J</sub> U<sub>i</sub> ≠ ∅; the cover is good when every nonempty finite intersection is contractible (our own).

**Problem.** If C is an open cover of a paracompact space X such that every nonempty finite intersection of sets in C is contractible, then the geometric realization \|N(C)\| is homotopy equivalent to X (the Nerve Theorem).

**How the definition helps.** Replacing each contractible overlap by a single simplex collapses all local geometry while preserving the exact gluing pattern of the cover (our own). The hard work goes into building the homotopy equivalence via partitions of unity or homotopy colimits over the nerve poset.

**Wikipedia:** [Nerve complex](https://en.wikipedia.org/wiki/Nerve_complex). It says: “Let I be a set of indices and C be a family of sets (U<sub>i</sub>)<sub>i∈I</sub>. The nerve of C is a set of finite subsets of the index set I. It contains all finite subsets J ⊆ I such that the intersection of the U<sub>i</sub> whose sub-indices are in J is non-empty.”

**Sources:**

- Hatcher, Algebraic Topology (2002), §4.G

### Augmentation makes one suspension formula work in every degree

**Remember:** Augmenting C<sub>0</sub>(X) → ℤ gives a point zero reduced homology so suspension shifts H̃<sub>n</sub> uniformly in all degrees.

*Makes the theorem clean to state or prove.* Rank \#5019. MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Reduced homology extends the singular chain complex by ℤ in degree −1, sending each point to 1. The suspension of X collapses each end of X × \[0, 1\] to its own point, so it is two cones glued along X.

**Problem.** For a nonempty space, suspension shifts reduced homology from degree n to n + 1 for every n ≥ 0. So a sphere has reduced homology ℤ in its dimension and zero in other nonnegative degrees.

**How the definition helps.** The complements of the two tips are open cones, which are contractible and so have zero reduced homology (our own). Their overlap deforms onto X (our own). The Mayer–Vietoris sequence in reduced homology then gives the shift, with no exception in degree zero (our own). Starting with two points gives the sphere calculation (our own).

**Wikipedia:** [Mayer–Vietoris sequence](https://en.wikipedia.org/wiki/Mayer%E2%80%93Vietoris_sequence). It says: “with A and B contractible. Also, the intersection A ∩ B is homotopy equivalent to Y.”

**Sources:** none listed.

### Local homology makes manifold dimension visible at a single point

**Remember:** Relative homology H<sub>n</sub>(X, X ∖ {x}) isolates local dimension at x, proving Brouwer's invariance of domain.

*Makes the theorem clean to state or prove.* Rank \#8714. MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The local homology of X at a point x is the relative homology Hₙ(X, X ∖ {x}). In relative homology, chains that avoid x count as zero.

**Problem.** Homeomorphic nonempty open subsets of Euclidean spaces have the same dimension, which local homology detects at any point.

**How the definition helps.** Chains that avoid x count as zero, so by excision local homology sees only a small ball around x (our own). For a ball in ℝⁿ it is ℤ in degree n and zero in other degrees (our own). A homeomorphism preserves local homology, so it preserves n (our own).

**Wikipedia:** [Excision theorem](https://en.wikipedia.org/wiki/Excision_theorem). It says: “This follows from the excision theorem, the long exact sequence for the pair”

**Sources:** none listed.

### The Eckmann–Hilton argument forces two commuting unital products to agree and commute

**Remember:** Two unital operations obeying interchange (a ∘ b) ⊗ (c ∘ d) = (a ⊗ c) ∘ (b ⊗ d) collapse into one commutative monoid.

*True by definition.* Rank \#3393. MSC 55P30 (Eckmann-Hilton duality), 55P45, 55Q05. arXiv math.AT, math.CT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Two binary operations ∘ and ⊗ on a set X form an Eckmann–Hilton pair when each has a two-sided unit and they satisfy the interchange law (a ∘ b) ⊗ (c ∘ d) = (a ⊗ c) ∘ (b ⊗ d) (one is a homomorphism for the other).

**Problem.** Whenever ∘ and ⊗ satisfy the Eckmann–Hilton hypotheses, their units coincide, the two operations are identical, and the common operation is associative and commutative; this proves in three lines that π<sub>n</sub>(X) (n ≥ 2) and π<sub>1</sub> of any H-space are abelian.

**How the definition helps.** Inserting units into the interchange law immediately gives a ∘ b = a ⊗ b = b ∘ a with no extra topology needed once two compatible multiplications exist (our own). The hard work goes into verifying the interchange law up to homotopy in concrete spaces like double loop spaces Ω<sup>2</sup> X.

**Wikipedia:** [Eckmann–Hilton argument](https://en.wikipedia.org/wiki/Eckmann%E2%80%93Hilton_argument). It says: “the Eckmann–Hilton argument (or Eckmann–Hilton principle or Eckmann–Hilton theorem) is an argument about two unital magma structures on a set where one is a homomorphism for the other. Given this, the structures are the same, and the resulting magma is a commutative monoid.”

**Sources:**

- Eckmann &amp; Hilton, Group-like structures in general categories I, Math. Ann. (1962)

### The suspension-loop adjunction gives π<sub>n+1</sub>(Y) ≅ π<sub>n</sub>(ΩY) immediately

**Remember:** Based loops ΩY with the compact-open topology are right adjoint to reduced suspension Σ, shifting all homotopy groups.

*True by definition.* Rank \#853. MSC 55P35 (Loop spaces), 55P40, 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The loop space ΩY of a pointed space (Y, y<sub>0</sub>) is the space of based loops \[0, 1\] → Y with the compact-open topology and constant loop as basepoint. Reduced suspension ΣX is S<sup>1</sup> ∧ X.

**Problem.** Pointed maps ΣX → Y correspond naturally to pointed maps X → ΩY, inducing natural bijections \[ΣX, Y\]\_\* ≅ \[X, ΩY\]\_\* and isomorphisms π<sub>n+1</sub>(Y) ≅ π<sub>n</sub>(ΩY).

**How the definition helps.** A loop for each point of X is a function on X × \[0, 1\]. The collapsed parts of ΣX say exactly that each g(x) is a loop at y₀ and that g(x₀) is the constant loop (our own account). The work is the continuity: f is continuous on X × \[0, 1\] exactly when g is continuous for the compact-open topology. This holds for every space X because \[0, 1\] is compact Hausdorff. For homotopies, ΣX × \[0, 1\] is again a quotient of X × \[0, 1\] × \[0, 1\], for the same reason. Conditions on X enter only if one asks the bijection to be a homeomorphism between spaces of maps (our own).

**Wikipedia:** [Loop space](https://en.wikipedia.org/wiki/Loop_space), [Suspension (topology)](https://en.wikipedia.org/wiki/Suspension_%28topology%29). It says: “As a functor, the free loop space construction is right adjoint to cartesian product with the circle, while the loop space construction is right adjoint to the reduced suspension.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Cofibrations let you collapse contractible subspaces without changing homotopy type

**Remember:** A cofibration A ↪︎ X has the homotopy extension property, so quotienting a contractible A preserves homotopy type.

*Rules out counterexamples. Confidence: medium.* Rank \#835. MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 55P10, 54C20. arXiv math.AT. Level 2: later undergraduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An inclusion A ↪︎ X is a cofibration (or (X, A) has the homotopy extension property) if every homotopy on A starting at the restriction of a map F : X → Y extends to a homotopy on all of X starting at F.

**Problem.** If A ↪︎ X is a cofibration and A is contractible, then the quotient map X → X/A is a homotopy equivalence. Every CW pair (X, A) is a cofibration.

**How the definition helps.** The property is exactly what the proof uses. Extend the contraction of A to a homotopy g<sub>t</sub> : X → X that starts at the identity of X. Each g<sub>t</sub> maps A into A, so it gives a map of X/A to itself. The last map g₁ sends A to one point, so it gives a map X/A → X. This map is a homotopy inverse of the quotient map, and the maps g<sub>t</sub> give both homotopies (our own account, after Hatcher). The work is to prove that a pair has the property; a CW complex with a subcomplex does. The property excludes this pair. Let X be the closed topologist's sine curve: the graph of sin(1/x) for 0 &lt; x ≤ 1 with the segment A = {0} × \[−1, 1\]. Then A is contractible, and the x-coordinate makes X/A homeomorphic to \[0, 1\]. But X is not path-connected. So X → X/A is not a homotopy equivalence (our own).

**Wikipedia:** [Homotopy extension property](https://en.wikipedia.org/wiki/Homotopy_extension_property), [Cofibration](https://en.wikipedia.org/wiki/Cofibration). It says: “That is, the pair (X,A) has the homotopy extension property if any map G : ((X×{0}) ∪ (A×I)) → Y can be extended to a map G′ : X×I → Y (i.e. G and G′ agree on their common domain).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)
- [T. tom Dieck, Algebraic Topology, EMS Textbooks in Mathematics, European Mathematical Society, 2008](https://doi.org/10.4171/048)

### A map is a homology equivalence iff its mapping cone has trivial reduced homology

**Remember:** Gluing CX onto Y along f turns f into a pair whose relative homology is H̃\_\*(C<sub>f</sub>), giving an exact test.

*True by definition.* Rank \#1641. MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let f : X → Y be a continuous map, with X nonempty. The cone CX is X × \[0, 1\] with the bottom end, the points (x, 0), collapsed to one point. The mapping cone C(f), also called the homotopy cofibre of f, is the disjoint union of CX and Y with each point (x, 1) identified with f(x). So C(f) contains Y, and a map out of C(f) is a map g out of Y together with a deformation of g ∘ f to a constant map.

**Problem.** Write H̃ₙ for reduced singular homology: H̃ₙ = Hₙ for n ≥ 1, and H̃₀(X) is the kernel of H₀(X) → H₀(point). For every map f : X → Y there is a long exact sequence … → H̃ₙ(X) → H̃ₙ(Y) → H̃ₙ(C(f)) → H̃ₙ₋₁(X) → …. Exact means that the image of each map is the kernel of the next. The first map is f<sub>\*</sub>, the map that f induces. So f induces isomorphisms on all homology groups exactly when all groups H̃ₙ(C(f)) are zero. For the map f(z) = z² of the circle, C(f) is the real projective plane ℝP², and the sequence gives H₁(ℝP²) ≅ ℤ/2 and H₂(ℝP²) = 0.

**How the definition helps.** The mapping cone replaces the quotient of Y by the image of f, which loses too much: for f(z) = z² that quotient is one point (our own account). First replace Y by the mapping cylinder M(f), which is X × \[0, 1\] glued to Y by sending (x, 1) to f(x). It can be pushed down onto Y, so it has the homology of Y. The mapping cone is M(f) with the far end, the points (x, 0), collapsed. That end has the neighbourhood X × \[0, ½), which can be pushed back onto it. So the excision theorem, which is where the work is, turns the long exact sequence of the pair (M(f), X) into the sequence above. In the example, f<sub>\*</sub> on H̃₁(S¹) = ℤ is multiplication by 2, which is injective with cokernel ℤ/2.

**Wikipedia:** [Mapping cone (topology)](https://en.wikipedia.org/wiki/Mapping_cone_%28topology%29). It says: “Let H<sub>\*</sub> be a fixed homology theory. The map f: X → Y induces isomorphisms on H<sub>\*</sub>, if and only if the map {pt} ↪︎ C<sub>f</sub> induces an isomorphism on H<sub>\*</sub>, i.e., H<sub>\*</sub>(C<sub>f</sub>, pt) = 0.”

**Sources:**

- [D. Puppe, Homotopiemengen und ihre induzierten Abbildungen. I, Mathematische Zeitschrift 69 (1958) 299–344](https://doi.org/10.1007/BF01187411)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The fundamental group of an H-space is abelian without associativity or inverses

**Remember:** A homotopy unit e for μ: X × X → X lets loops slide past each other, forcing π<sub>1</sub>(X, e) abelian.

*True by definition.* Rank \#5949. MSC 55P45 (H-spaces and duals), 55Q05, 55Q25. arXiv math.AT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** An H-space is a space X with a point e and a continuous map μ : X × X → X such that μ(e, e) = e, and the maps x ↦ μ(x, e) and x ↦ μ(e, x) are both homotopic to the identity of X through maps that send e to e. Homotopic means joined by a continuous deformation. So e is a two-sided unit up to homotopy. The definition asks neither for inverses nor for associativity. Some books ask that e is an exact unit; for a CW complex with e a 0-cell, the two definitions give the same spaces.

**Problem.** The fundamental group π₁(X, e) of an H-space is abelian. This covers every topological group, and also spaces that are not groups: the sphere S⁷ with the product of octonions of norm 1, and the space of loops in any pointed space with the composition of loops. By a theorem of Adams, the sphere Sⁿ is an H-space only for n = 0, 1, 3 and 7.

**How the definition helps.** The unit is all that the proof uses (our own account; it is the Eckmann–Hilton argument). Write α · β for the loop α followed by the loop β, c for the constant loop at e, and μ(α, β) for the loop t ↦ μ(α(t), β(t)). Then μ(α · c, c · β) = μ(α, c) · μ(c, β), and the unit condition deforms the right side to α · β. In the same way μ(c · α, β · c) deforms to β · α. Both left sides deform to μ(α, β), because α · c and c · α deform to α. So α · β and β · α have the same class. The definition does none of the work for Adams's theorem. For n ≥ 2, an H-space structure on Sⁿ⁻¹ gives a map S²ⁿ⁻¹ → Sⁿ of Hopf invariant ±1, an integer invariant of such maps. Adams proved that such a map exists only for n = 2, 4 and 8.

**Wikipedia:** [H-space](https://en.wikipedia.org/wiki/H-space), [Hopf invariant](https://en.wikipedia.org/wiki/Hopf_invariant). It says: “The fundamental group of an H-space is abelian. … Adams' Hopf invariant one theorem, named after Frank Adams, states that S⁰, S¹, S³, and S⁷ are the only spheres that are H-spaces.”

**Sources:**

- [J. F. Adams, On the non-existence of elements of Hopf invariant one, Annals of Mathematics 72 (1960), from page 20](https://doi.org/10.2307/1970147)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Smash products of one-point compactifications give S<sup>m</sup> ∧ S<sup>n</sup> ≅ S<sup>m+n</sup>

**Remember:** Collapsing axes X ∨ Y inside X × Y matches (X × Y)<sup>+</sup> = X<sup>+</sup> ∧ Y<sup>+</sup>, proving S<sup>m</sup> ∧ S<sup>n</sup> ≅ S<sup>m+n</sup> at once.

*True by definition.* Rank \#2442. MSC 55P40 (Suspensions), 54D35, 54B15. arXiv math.AT, math.GN. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let X and Y be pointed spaces, that is, spaces with chosen base points x₀ and y₀. Inside X × Y, the two axes are the points (x, y₀) and the points (x₀, y). Together they form the wedge sum X ∨ Y, the two spaces glued at their base points. The smash product X ∧ Y is the quotient space (X × Y)/(X ∨ Y), in which the two axes become one point. That point is the base point of X ∧ Y.

**Problem.** Let X and Y be locally compact Hausdorff spaces. The one-point compactification X⁺ is X with one new point, whose neighbourhoods are the complements of the compact subsets of X. Take the new points as base points. Then X⁺ ∧ Y⁺ is homeomorphic to (X × Y)⁺. The sphere Sⁿ is the one-point compactification of ℝⁿ, so the smash product Sᵐ ∧ Sⁿ is homeomorphic to Sᵐ⁺ⁿ for all m, n ≥ 0. In particular S¹ ∧ S¹, the torus with a figure eight collapsed, is the sphere S².

**How the definition helps.** The definition collapses exactly the points that have a coordinate at infinity, and what is left is X × Y (our own account). The space X⁺ × Y⁺ is compact Hausdorff and X⁺ ∨ Y⁺ is closed in it, so the quotient X⁺ ∧ Y⁺ is compact Hausdorff. It contains X × Y as an open subspace whose complement is one point. A compact Hausdorff space is the one-point compactification of the complement of any one of its points, so X⁺ ∧ Y⁺ is (X × Y)⁺. The work is this uniqueness of the one-point compactification. A sphere has a homeomorphism that takes any point to any other point, so every choice of base points gives the same result. Without local compactness the smash product misbehaves: it is not associative for X = Y = ℚ and Z = ℕ (Puppe's example).

**Wikipedia:** [Smash product](https://en.wikipedia.org/wiki/Smash_product), [Alexandroff extension](https://en.wikipedia.org/wiki/Alexandroff_extension). It says: “More generally, the smash product of two spheres Sᵐ and Sⁿ is homeomorphic to the sphere Sᵐ⁺ⁿ. … If X and Y are locally compact Hausdorff, then (X × Y)\* = X\* ∧ Y\* where ∧ is the smash product.”

**Sources:**

- [D. Puppe, Homotopiemengen und ihre induzierten Abbildungen. I, Mathematische Zeitschrift 69 (1958) 299–344](https://doi.org/10.1007/BF01187411)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The mapping cylinder replaces any continuous map by a cofibration

**Remember:** Gluing X × \[0, 1\] to Y along f turns any map f : X → Y into an inclusion X ↪︎ M<sub>f</sub> with M<sub>f</sub> ≃ Y.

*True by definition.* Rank \#4013. MSC 55P10 (Homotopy equivalences in algebraic topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The mapping cylinder of f from X to Y glues the bottom end of X × \[0, 1\] to Y by f. Its top end stays a free copy of X.

**Problem.** Every continuous map factors through its mapping cylinder as an inclusion followed by a retraction onto its target.

**How the definition helps.** Sliding each vertical segment down to its bottom end retracts the cylinder onto Y (our own). Including X as the top and then sliding down gives f, so f factors as an inclusion followed by a retraction (our own). The slide fixes Y throughout, so the retraction is a homotopy equivalence (our own).

**nLab:** [mapping cylinder](https://ncatlab.org/nlab/show/mapping+cylinder). It says: “In particular every continuous function factors as a map into its mapping cylinder followed by a deformation retraction.”

**Sources:** none listed.

### Free loops drop basepoints so free homotopy classes match π<sub>1</sub> conjugacy classes

**Remember:** Forgetting the basepoint turns maps S<sup>1</sup> → X into the free loop space LX whose components match π<sub>1</sub> conjugacy classes.

*True by definition.* Rank \#5681. MSC 55P35 (Loop spaces), 55P50. arXiv math.AT, math.DG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The free loop space LX = Map(S<sup>1</sup>, X) is the space of all continuous maps from S<sup>1</sup> to X without requiring a basepoint to be fixed, carrying a natural S<sup>1-rotation</sup> action.

**Problem.** For a path-connected space X, the path components π<sub>0</sub>(LX) are in bijection with conjugacy classes of π<sub>1</sub>(X), and the homology of LX computes Hochschild homology of chains on ΩX and detects closed geodesics on Riemannian manifolds.

**How the definition helps.** Dropping the basepoint constraint removes arbitrary conjugation choices and exposes the circle symmetry S<sup>1</sup> ↷ LX needed for closed-geodesic Morse theory and string topology (our own). The hard work goes into computing H\_\*(LX) via the fibration ΩX → LX → X and Gromoll–Meyer's geodesic theorem.

**Wikipedia:** [Free loop](https://en.wikipedia.org/wiki/Free_loop). It says: “Thus, a free loop, as opposed to a based loop used in the definition of the fundamental group, is a map from the circle to the space without the basepoint-preserving restriction. Assuming the space is path-connected, free homotopy classes of free loops correspond to conjugacy classes in the fundamental group.”

**Sources:**

- Sullivan &amp; Vigué-Poirrier, The homology theory of the closed geodesic problem, J. Diff. Geom. (1976)

### The cube definition of homotopy groups makes π<sub>n</sub> abelian for n ≥ 2

**Remember:** Defining π<sub>n</sub>(X) by maps \[0, 1\]<sup>n</sup> → X collapsing ∂\[0, 1\]<sup>n</sup> lets cubes slide past each other for n ≥ 2, forcing commutativity.

*True by definition.* Rank \#130. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For n ≥ 1, πₙ(X) is the set of homotopy classes of maps from the cube \[0,1\]ⁿ to X that send the boundary to the base point, using homotopies that fix the boundary. Multiply two classes by placing their cubes side by side along a coordinate; when n ≥ 2 there are at least two coordinates to choose from.

**Problem.** For n ≥ 2, the homotopy group πₙ(X) is abelian.

**How the definition helps.** The two coordinate directions give two products with the same unit, the constant map (our own explanation). Splitting a cube into four rectangles gives the interchange law, so the Eckmann–Hilton argument makes the products equal and commutative.

**Wikipedia:** [Homotopy group](https://en.wikipedia.org/wiki/Homotopy_group). It says: “Equivalently, define πₙ(X) to be the group of homotopy classes of maps”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §4.1](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### The Hurewicz map links the first nonzero homotopy group to homology

**Remember:** Sending \[f : S<sup>n</sup> → X\] to f\_\*\[S<sup>n</sup>\] abelianizes π<sub>1</sub> into H<sub>1</sub> and gives π<sub>n</sub> ≅ H<sub>n</sub> for (n − 1)-connected spaces.

*Makes the theorem clean to state or prove.* Rank \#1391. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Hurewicz homomorphism h : π<sub>n</sub>(X, x<sub>0</sub>) → H<sub>n</sub>(X; ℤ) sends the homotopy class of f : S<sup>n</sup> → X to f\_\*(u<sub>n</sub>), where u<sub>n</sub> is a fixed generator of H<sub>n</sub>(S<sup>n</sup>; ℤ) ≅ ℤ.

**Problem.** For path-connected X, h identifies H<sub>1</sub>(X) with the abelianization of π<sub>1</sub>(X). If X is (n − 1)-connected with n ≥ 2, then h : π<sub>n</sub>(X) → H<sub>n</sub>(X) is an isomorphism.

**How the definition helps.** The definition gives one map for all spaces at once, so the theorem is a statement about that map. The map h commutes with every map g : X → Y, because (g ∘ f)<sub>\*</sub> = g<sub>\*</sub> ∘ f<sub>\*</sub>. It is additive because the sum of two classes factors through the map from Sⁿ to two copies of Sⁿ joined at a point that crushes the equator, and this map sends u to (u, u) (our own account). The work is the proof that h is an isomorphism. One replaces X by a CW complex, a space built from cells, with one 0-cell and no other cells below dimension n. Then both groups are computed from the n-cells and the (n + 1)-cells (our own summary of Hatcher's proof).

**Wikipedia:** [Hurewicz theorem](https://en.wikipedia.org/wiki/Hurewicz_theorem). It says: “It is given in the following way: choose a canonical generator uₙ ∈ Hₙ(Sⁿ), then a homotopy class of maps f ∈ πₙ(X) is taken to f<sub>\*</sub>(uₙ) ∈ Hₙ(X).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Relative homotopy groups join a pair in a long exact sequence

**Remember:** Defining π<sub>n</sub>(X, A) as maps (D<sup>n</sup>, S<sup>n−1</sup>) → (X, A) makes boundary restriction yield an exact sequence.

*True by definition.* Rank \#364. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let A be a subspace of X, x₀ a point of A, and s₀ a point of the boundary sphere Sⁿ⁻¹ of the disc Dⁿ. For n ≥ 1, πₙ(X, A, x₀) is the set of maps Dⁿ → X that send Sⁿ⁻¹ into A and s₀ to x₀, up to homotopy through such maps. It is a group for n ≥ 2 and abelian for n ≥ 3. For n = 1 it is only a set with a base point, the class of the constant map. If A is the point x₀, it is the homotopy group πₙ(X, x₀) of classes of maps Sⁿ → X that send a chosen point to x₀.

**Problem.** The sequence … → πₙ(A, x₀) → πₙ(X, x₀) → πₙ(X, A, x₀) → πₙ₋₁(A, x₀) → … → π₁(X, A, x₀) → π₀(A) → π₀(X) is exact: the image of each map is the kernel of the next. The first two maps come from inclusions, and the third restricts a map of Dⁿ to Sⁿ⁻¹. Here π₀ is the set of path components. The last three terms are only sets with a base point, and there the kernel is the preimage of the base point. For example, πₙ(Dⁿ, Sⁿ⁻¹, s₀) ≅ πₙ₋₁(Sⁿ⁻¹, s₀) for n ≥ 2, because the disc is contractible.

**How the definition helps.** The definition makes exactness a direct translation. A map Sⁿ⁻¹ → A deforms to a constant map inside X exactly when it extends to a map Dⁿ → X, and such an extension is a class in πₙ(X, A, x₀). This is exactness at πₙ₋₁(A, x₀). A class in πₙ(X, A, x₀) is trivial exactly when its map deforms, with Sⁿ⁻¹ held in A, into A; this is the compression criterion. It gives exactness at πₙ(X, x₀). At πₙ(X, A, x₀), a class comes from πₙ(X, x₀) exactly when its boundary map deforms to a constant map inside A (our own account of the proof). The work is the compression criterion, and the check that the maps are homomorphisms.

**Wikipedia:** [Homotopy group](https://en.wikipedia.org/wiki/Homotopy_group). It says: “These groups are abelian for n ≥ 3 but for n = 2 form the top group of a crossed module with bottom group π₁(A). There is also a long exact sequence of relative homotopy groups that can be obtained via the Puppe sequence: ⋯ → πₙ(A) → πₙ(X) → πₙ(X,A) → πₙ₋₁(A) → ⋯”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The fundamental groupoid makes Van Kampen work on disconnected overlaps

**Remember:** Keeping paths between a set A of basepoints gives Π<sub>1</sub>(X, A), making Van Kampen compute π<sub>1</sub>(S<sup>1</sup>) cleanly.

*Makes the theorem clean to state or prove.* Rank \#1123. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 18B40, 57M05. arXiv math.AT, math.CT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a set A of points of X, the fundamental groupoid Π₁(X, A) keeps only the paths that start and end in A, up to homotopy fixing both ends.

**Problem.** Suppose X = U ∪ V for open U and V, and A meets every path component of U, V and U ∩ V. Writing G(W) = Π₁(W, A ∩ W), the pushout of G(U) and G(V) over G(U ∩ V) is G(X).

**How the definition helps.** A single base point cannot reach every component of a disconnected overlap U ∩ V, but a set of base points can (our own). The groupoid van Kampen theorem gives the pushout when A meets every path component of U, V and U ∩ V (our own).

**nLab:** [van Kampen theorem](https://ncatlab.org/nlab/show/van+Kampen+theorem). It says: “Note that the version of the theorem for fundamental groups does not apply, since U ∩ V is not path-connected.”

**Sources:**

- [Ronald Brown, Groupoids and van Kampen's theorem, Proc. London Math. Soc. (3) 17 (1967) 385–401](https://doi.org/10.1112/plms/s3-17.3.385)
- [Ronald Brown, A. Razak Salleh, A van Kampen theorem for unions of non-connected spaces, Archiv der Mathematik 42 (1984) 85–88](https://doi.org/10.1007/BF01198133)

### Covering maps induce isomorphisms on π<sub>n</sub> for all n ≥ 2

**Remember:** Path and homotopy lifting through discrete fibers forces π<sub>n</sub>(E) ≅ π<sub>n</sub>(B) for n ≥ 2, killing π<sub>n</sub>(S<sup>1</sup>).

*True by definition.* Rank \#771. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55Q52, 57M10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Choose a point s₀ of the sphere Sⁿ and a point x₀ of a space X. For n ≥ 1, the homotopy group πₙ(X, x₀) is the set of maps Sⁿ → X that send s₀ to x₀, up to homotopy through such maps. To add two classes, collapse an equator through s₀ to a point, which gives two spheres joined at a point, and use one map on each sphere. For n = 1 this is the fundamental group. A map p : E → X induces a homomorphism p<sub>\*</sub> by composition.

**Problem.** Let p : E → X be a covering map: each point of X has an open neighbourhood whose preimage is a union of disjoint open sets, each mapped homeomorphically onto it. Then p<sub>\*</sub> : πₙ(E, e₀) → πₙ(X, p(e₀)) is an isomorphism for every n ≥ 2. So πₙ(S¹) = 0 for n ≥ 2, because ℝ covers the circle and is contractible. Likewise the torus, which ℝ² covers, has πₙ = 0 for n ≥ 2. Also πₙ(ℝPᵏ) ≅ πₙ(Sᵏ) for n ≥ 2.

**How the definition helps.** The sphere in the definition is the reason. For n ≥ 2 the sphere Sⁿ is path-connected, locally path-connected and simply connected: every loop in it shrinks to a point. By the lifting criterion, a map from such a space lifts through every covering map, with any allowed value at one point. So every map Sⁿ → X that sends s₀ to p(e₀) is p ∘ g with g(s₀) = e₀, and p<sub>\*</sub> is onto. A homotopy from p ∘ g to p ∘ g′ also lifts, starting from g. The lift keeps s₀ at e₀, because the points over p(e₀) form a discrete set. It ends at a lift of p ∘ g′ that agrees with g′ at s₀, so it ends at g′. So p<sub>\*</sub> is one-to-one (our own account of the proof). The work is the lifting criterion and the proof that Sⁿ is simply connected.

**Wikipedia:** [Homotopy group](https://en.wikipedia.org/wiki/Homotopy_group). It says: “In the case of a cover space, when the fiber is discrete, we have that πₙ(E) is isomorphic to πₙ(B) for n &gt; 1, that πₙ(E) embeds injectively into πₙ(B) for all positive n, and that the subgroup of π₁(B) that corresponds to the embedding of π₁(E) has cosets in bijection with the elements of the fiber.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Collapsing a spanning tree makes a connected graph's fundamental group free

**Remember:** A spanning tree is contractible, so collapsing it turns any graph into a wedge of circles with free π<sub>1</sub>.

*True by definition.* Rank \#84. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A spanning tree of a connected graph is a connected subgraph without cycles that contains every vertex.

**Problem.** A finite connected graph has free fundamental group with one generator per edge outside a spanning tree. For E edges and V vertices its rank is E − V + 1.

**How the definition helps.** A spanning tree is contractible, and collapsing it to a point leaves a wedge of circles, one for each edge outside the tree (our own). Collapsing a contractible subcomplex keeps the homotopy type, and a wedge of circles has free fundamental group with one generator per circle (our own). A tree on V vertices has V − 1 edges, so E − V + 1 edges remain (our own).

**Wikipedia:** [Fundamental group](https://en.wikipedia.org/wiki/Fundamental_group). It says: “the free product of the individual fundamental groups”

**Sources:** none listed.

### The Hopf fibration S<sup>1</sup> → S<sup>3</sup> → S<sup>2</sup> computes π<sub>3</sub>(S<sup>2</sup>) ≅ ℤ immediately

**Remember:** Projecting unit vectors in ℂ<sup>2</sup> to complex lines in ℂP<sup>1</sup> ≅ S<sup>2</sup> builds an S<sup>1-bundle</sup> whose exact sequence gives π<sub>3</sub>(S<sup>2</sup>) ≅ ℤ.

*True by definition.* Rank \#632. MSC 55Q40 (Homotopy groups of spheres), 55R10, 55R25. arXiv math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The Hopf fibration p : S<sup>3</sup> → ℂP<sup>1</sup> ≅ S<sup>2</sup> maps each unit vector (z<sub>1</sub>, z<sub>2</sub>) ∈ S<sup>3</sup> ⊂ ℂ<sup>2</sup> to the complex line it spans, making S<sup>3</sup> a principal S<sup>1-bundle</sup> over S<sup>2</sup>.

**Problem.** The Hopf map induces an isomorphism πₙ(S³) → πₙ(S²) for every n ≥ 3, and π₂(S²) ≅ π₁(S¹) ≅ ℤ. Since π₃(S³) ≅ ℤ, this gives π₃(S²) ≅ ℤ, and the class of the Hopf map is a generator. So S² has a nonzero homotopy group above its dimension, although all its homology groups above its dimension are zero.

**How the definition helps.** A fibre bundle has a long exact sequence … → πₙ(S¹) → πₙ(S³) → πₙ(S²) → πₙ₋₁(S¹) → …; exact means that the image of each map is the kernel of the next. The circle has the contractible universal cover ℝ, so πₙ(S¹) = 0 for n ≥ 2. For n ≥ 3 the groups on both sides of πₙ(S³) → πₙ(S²) vanish, so this map is an isomorphism. Since π₂(S³) = π₁(S³) = 0, the map π₂(S²) → π₁(S¹) is an isomorphism too. The identity map of S³ generates π₃(S³), and p sends its class to the class of p. The work is in three inputs: the exact sequence of a fibre bundle, πₖ(S³) = 0 for k &lt; 3, and π₃(S³) ≅ ℤ, which comes from the degree of a map or from the Hurewicz theorem (this list of inputs is our own).

**Wikipedia:** [Hopf fibration](https://en.wikipedia.org/wiki/Hopf_fibration), [Fibration](https://en.wikipedia.org/wiki/Fibration). It says: “Hopf himself proved that the Hopf map has Hopf invariant 1, and therefore is not null-homotopic. In fact it generates the homotopy group π₃(S²) and has infinite order.”

**Sources:**

- [H. Hopf, Über die Abbildungen der dreidimensionalen Sphäre auf die Kugelfläche, Mathematische Annalen 104 (1931), 637–665](https://doi.org/10.1007/BF01457962)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The Hopf circle bundle identifies π<sub>k</sub>(ℂP<sup>n</sup>) with π<sub>k</sub>(S<sup>2n+1</sup>) for all k ≥ 3

**Remember:** Writing ℂP<sup>n</sup> as S<sup>2n+1</sup>/S<sup>1</sup> puts S<sup>1</sup> in a fibration whose vanishing π<sub>k</sub> (k ≥ 2) forces π<sub>k</sub>(ℂP<sup>n</sup>) ≅ π<sub>k</sub>(S<sup>2n+1</sup>).

*True by definition.* Rank \#1983. MSC 55Q52 (Homotopy groups of special spaces), 55R10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Complex projective space ℂP<sup>n</sup> is the quotient of the unit sphere S<sup>2n+1</sup> ⊂ ℂ<sup>n+1</sup> by the free scalar action of the unit circle S<sup>1</sup>, giving the generalized Hopf fibration S<sup>1</sup> → S<sup>2n+1</sup> → ℂP<sup>n</sup>.

**Problem.** Because π<sub>k</sub>(S<sup>1</sup>) = 0 for all k ≥ 2, the homotopy long exact sequence of the Hopf bundle gives π<sub>1</sub>(ℂP<sup>n</sup>) = 0, π<sub>2</sub>(ℂP<sup>n</sup>) ≅ ℤ, and π<sub>k</sub>(ℂP<sup>n</sup>) ≅ π<sub>k</sub>(S<sup>2n+1</sup>) for every k ≥ 3 (and ℂP<sup>∞</sup> ≃ K(ℤ, 2)).

**How the definition helps.** Realizing ℂP<sup>n</sup> as the base of an S<sup>1-bundle</sup> with sphere total space kills every fiber term above degree 1 in the exact sequence, transferring homotopy groups straight from spheres (our own). The hard work lies in proving the fibration exact sequence and π<sub>k</sub>(S<sup>1</sup>) = 0 via covering space ℝ → S<sup>1</sup>.

**Wikipedia:** [Complex projective space](https://en.wikipedia.org/wiki/Complex_projective_space). It says: “The map comes from the fiber bundle S<sup>1</sup> ↪︎ S<sup>2n−1</sup> ↠ ℂP<sup>n−1</sup> giving a non-contractible map from the boundary of the 2n-disk to ℂP<sup>n−1</sup>.”

**Sources:**

- Hatcher, Algebraic Topology (2002), §4.2

### Disk homotopy lifting gives every Serre fibration a homotopy exact sequence

**Remember:** Requiring homotopies of disks D<sup>n</sup> to lift defines a Serre fibration, yielding a long exact sequence of homotopy groups.

*True by definition.* Rank \#150. MSC 55R05 (Fiber spaces in algebraic topology), 55Q05, 57T20. arXiv math.AT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A map p : E → B is a Serre fibration if every homotopy D<sup>n</sup> × \[0, 1\] → B whose restriction to D<sup>n</sup> × {0} lifts to E admits a full lift to E. (If this holds for all spaces, p is a Hurewicz fibration.)

**Problem.** Every Serre fibration p : E → B with fiber F induces a long exact sequence ⋯ → π<sub>n</sub>(F) → π<sub>n</sub>(E) → π<sub>n</sub>(B) → π<sub>n−1</sub>(F) → ⋯.

**How the definition helps.** The lifting property proves one statement, and the sequence follows: p induces a bijection πₙ(E, F, e₀) → πₙ(B, b₀) for n ≥ 1. Here πₙ(E, F, e₀) is the set of classes of maps Dⁿ → E that send the boundary sphere into F and the base point to e₀. A map Sⁿ → B at b₀ is a homotopy of maps of an (n − 1)-cube that starts and ends at the constant map. Lift it to E, from the constant map at e₀, with the sides of the cube kept at e₀; lifting for discs allows this. The lift ends in F. This gives the surjection; lifting a homotopy between two such maps gives the injection (our own account). Every pair (E, F) has a long exact sequence … → πₙ(F) → πₙ(E) → πₙ(E, F) → πₙ₋₁(F) → …, and the bijection puts πₙ(B) in the place of πₙ(E, F). The work is to check that a given map is a Serre fibration.

**Wikipedia:** [Fibration](https://en.wikipedia.org/wiki/Fibration), [Homotopy lifting property](https://en.wikipedia.org/wiki/Homotopy_lifting_property). It says: “For a Serre fibration p : E → B there exists a long exact sequence of homotopy groups.”

**Sources:**

- [J.-P. Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951)](https://doi.org/10.2307/1969485)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A principal G-bundle is trivial if and only if it admits a global section

**Remember:** A free transitive fiberwise G-action lets any continuous section s : B → P trivialize the bundle via (b, g) ↦ s(b)·g.

*True by definition.* Rank \#2426. MSC 55R10 (Fiber bundles in algebraic topology), 57R22. arXiv math.AT, math.DG. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A principal G-bundle p : P → B is a locally trivial bundle with a continuous fiber-preserving right G-action that is locally G-equivariantly homeomorphic to U × G → U.

**Problem.** A principal G-bundle is isomorphic to the trivial bundle B × G if and only if it has a global continuous section.

**How the definition helps.** A section chooses an identity element in every fibre. The map B × G → P that sends (b, g) to s(b)·g commutes with the action. It is a bijection, because G acts freely and its orbits are the fibres. Over a set U with a local trivialization φ, write φ(s(b)) = (b, h(b)). There the map is (b, g) ↦ (b, h(b)g), with the continuous inverse (b, g) ↦ (b, h(b)⁻¹g). So it is a homeomorphism. Conversely, B × G has the section b ↦ (b, 1) (our own account of the proof). The work went into the definition: the local trivializations that commute with the action make the inverse continuous. The same argument shows that every map between principal G-bundles over B that commutes with the action and with the maps to B is an isomorphism.

**Wikipedia:** [Principal bundle](https://en.wikipedia.org/wiki/Principal_bundle). It says: “A principal bundle is trivial if and only if it admits a global section.”

**Sources:**

- [D. Husemoller, Fibre Bundles, Graduate Texts in Mathematics, Springer, 1994](https://doi.org/10.1007/978-1-4757-2261-1)

### Every fibre bundle is a Serre fibration

**Remember:** Local product charts U × F → U let cube homotopies lift piece by piece, giving every fiber bundle a homotopy LES.

*True by definition.* Rank \#203. MSC 55R10 (Fiber bundles in algebraic topology), 55R05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A fibre bundle with fibre F is a map p : E → B such that every point of B has an open neighbourhood U and a homeomorphism φ : p⁻¹(U) → U × F whose first coordinate is p. Such a φ is a local trivialization. A fibre bundle with a discrete fibre is a covering map. A Serre fibration is a map p : E → B that lifts homotopies of discs: for every homotopy h : Dⁿ × \[0, 1\] → B and every map g : Dⁿ → E with p(g(x)) = h(x, 0), there is a homotopy in E that starts at g and that p sends to h.

**Problem.** Every fibre bundle p : E → B is a Serre fibration. So it has the long exact sequence of homotopy groups … → πₖ(F) → πₖ(E) → πₖ(B) → πₖ₋₁(F) → …. If B is paracompact and Hausdorff, then p lifts homotopies of all spaces: it is a Hurewicz fibration. For example, the quotient map S²ⁿ⁺¹ → ℂPⁿ is a fibre bundle with fibre S¹, and πₖ(S¹) = 0 for k ≥ 2, so πₖ(ℂPⁿ) ≅ πₖ(S²ⁿ⁺¹) for k ≥ 3.

**How the definition helps.** Local triviality lets one lift in small steps. A projection U × F → U lifts every homotopy: keep the F-coordinate of the start. For a homotopy h of a cube Iⁿ, compactness gives a subdivision of Iⁿ × \[0, 1\] into small boxes, each of which h maps into one set U with a trivialization. Lift over the boxes one at a time. Each step extends a lift that is given on some faces of a box, and this is possible because the box retracts onto those faces (our own account). The work is the order of this induction. For the Hurewicz statement one must glue lifts over an open cover of an arbitrary space; this needs partitions of unity on B, and paracompact Hausdorff spaces have them (our own).

**Wikipedia:** [Fibration](https://en.wikipedia.org/wiki/Fibration), [Fiber bundle](https://en.wikipedia.org/wiki/Fiber_bundle). It says: “Every fiber bundle p : E → B satisfies the homotopy lifting property for every CW-complex. A fiber bundle with a paracompact and Hausdorff base space satisfies the homotopy lifting property for all spaces.”

**Sources:**

- [N. Steenrod, The Topology of Fibre Bundles, Princeton University Press, 1951](https://doi.org/10.1515/9781400883875)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Associated bundles reuse one G-cocycle to switch fibers seamlessly

**Remember:** Forming P ×<sub>G</sub> F by gluing with the same G-valued cocycle lets one principal bundle control every fiber type.

*True by definition.* Rank \#1997. MSC 55R10 (Fiber bundles in algebraic topology). arXiv math.AT, math.DG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Given a principal G-bundle P → B and a left G-space F, the associated bundle P ×<sub>G</sub> F is the quotient of P × F by (p·g, f) \~ (p, g·f). Equivalently, it is glued from local products U\_α × F using the exact same G-valued transition cocycle g<sub>αβ</sub> as P.

**Problem.** Every fiber bundle with structure group G is canonically isomorphic to P ×<sub>G</sub> F for a unique principal G-bundle P, and sections of P ×<sub>G</sub> F correspond bijectively to G-equivariant maps P → F.

**How the definition helps.** Because the quotient identifies G-orbits diagonally, a G-equivariant map φ : P → F descends cleanly to b ↦ \[p, φ(p)\] independent of the choice of p over b (our own). All topological subtlety reduces once and for all to the single principal G-bundle P (our own).

**Wikipedia:** [Associated bundle](https://en.wikipedia.org/wiki/Associated_bundle). It says: “For a fiber bundle F with structure group G, the transition functions of the fiber (i.e., the cocycle) in an overlap of two coordinate systems Uα and Uβ are given as a G-valued function gαβ on Uα∩Uβ. One may then construct a fiber bundle F′ as a new fiber bundle having the same transition functions, but possibly a different fiber.”

**Sources:**

- D. Husemoller, Fibre Bundles (1994)
- N. Steenrod, The Topology of Fibre Bundles (1951)

### Semi-locally simply connected spaces classify all covering spaces

**Remember:** Asking every point's small loops to contract in X is the exact condition for Galois classification of covers.

*Rules out counterexamples.* Rank \#4316. MSC 55R15 (Classification of fiber spaces or bundles in algebraic topology), 57M10. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A space X is semi-locally simply connected if each point x has a neighborhood U whose loops at x all contract in X. The contraction may leave U.

**Problem.** Let X be locally path-connected and semi-locally simply connected. Then covering spaces of X correspond to actions on sets of its fundamental groupoid, whose arrows are paths up to deformation with fixed ends.

**How the definition helps.** Loops in U at x contract in X, so they act trivially in every action of the fundamental groupoid (our own). This lets a set with such an action be rebuilt into a covering in which U is evenly covered (our own). The Hawaiian earring fails the condition, since every neighborhood of its wedge point contains a whole essential circle (our own).

**nLab:** [semi-locally simply-connected topological space](https://ncatlab.org/nlab/show/semi-locally+simply-connected+topological+space), [fundamental theorem of covering spaces](https://ncatlab.org/nlab/show/fundamental+theorem+of+covering+spaces), [Hawaiian earring space](https://ncatlab.org/nlab/show/Hawaiian+earring+space). It says: “Semi-local simple connectedness is the crucial condition needed to have a good theory of covering spaces”

**Sources:**

- [Tammo tom Dieck, Algebraic Topology, EMS Textbooks in Mathematics (2008), Thm. 3.3.2](https://doi.org/10.4171/048)
- [Jesper M. Møller, The fundamental group and covering spaces (2011), arXiv:1106.5650](https://arxiv.org/abs/1106.5650)

### The mapping path space turns any map into a fibration with a homotopy fiber

**Remember:** Pairing x ∈ X with paths in Y starting at f(x) replaces f : X → Y by a fibration whose fiber gives a long exact sequence.

*True by definition.* Rank \#1126. MSC 55R05 (Fiber spaces in algebraic topology), 55P35. arXiv math.AT. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** The mapping path space E<sub>f</sub> of f : X → Y consists of pairs (x, γ) where γ : \[0, 1\] → Y starts at f(x), projecting by (x, γ) ↦ γ(1). Its fiber over y<sub>0</sub> is the homotopy fiber F<sub>f</sub>.

**Problem.** Every continuous map factors as a homotopy equivalence X → E<sub>f</sub> followed by the fibration E<sub>f</sub> → Y, giving every map a natural long exact sequence of homotopy groups via F<sub>f</sub>.

**How the definition helps.** To lift a homotopy, one only makes the paths longer. Given a homotopy h in Y and a lift (x, γ) of its start, keep x, and at time t take the path that runs along γ and then along h from time 0 to time t. This rule is continuous for the compact-open topology, because \[0, 1\] is locally compact and Hausdorff (our own account). The homotopy equivalence shrinks each path γ to its starting point. The exact sequence is then the one of the fibration p, with πₙ(X) in the place of πₙ(E<sub>f</sub>). So the work is the exact sequence of a fibration, which comes from the lifting property. The space PY contracts to the constant path by the same shrinking.

**Wikipedia:** [Path space fibration](https://en.wikipedia.org/wiki/Path_space_fibration), [Fibration](https://en.wikipedia.org/wiki/Fibration), [Homotopy fiber](https://en.wikipedia.org/wiki/Homotopy_fiber). It says: “Clearly, φ is a homotopy equivalence; thus, the above decomposition says that any map is a fibration up to homotopy equivalence.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Fibrewise sections turn vector fields and splittings into right inverses

**Remember:** Viewing a section as a right inverse σ : B → E to π turns vector fields and bundle splittings into lifting problems.

*True by definition.* Rank \#6305. MSC 55R70 (Fibrewise topology), 55R10. arXiv math.AT, math.DG. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A section of a fiber bundle or space over B, π : E → B, is a continuous map σ : B → E satisfying π ∘ σ = id<sub>B</sub>; equivalently, it is a morphism id<sub>B</sub> → π in the fibrewise category of spaces over B.

**Problem.** Vector fields, global framings, orientations, and splittings of short exact sequences of bundles all become existence problems for sections in the fibrewise category, where vertical homotopies classify sections up to homotopy.

**How the definition helps.** Encoding a graph x ↦ (x, g(x)) as a right inverse π ∘ σ = id<sub>B</sub> drops the need for a global product structure while keeping composition with bundle maps functorial over B (our own). Existence of sections then reduces to fibrewise homotopy theory and obstruction cohomology (our own).

**Wikipedia:** [Section (fiber bundle)](https://en.wikipedia.org/wiki/Section_%28fiber_bundle%29). It says: “In the mathematical field of topology, a section (or cross section) of a fiber bundle E is a continuous right inverse of the projection function π.”

**Sources:**

- I. M. James, Fibrewise Topology (1989)
- N. Steenrod, The Topology of Fibre Bundles (1951)

### The Hopf degree theorem classifies maps M<sup>n</sup> → S<sup>n</sup> completely by degree

**Remember:** Measuring how a map f : M<sup>n</sup> → S<sup>n</sup> scales top homology \[M\] ↦ deg(f)\[S<sup>n</sup>\] gives a bijection \[M<sup>n</sup>, S<sup>n</sup>\] ≅ ℤ.

*Makes the theorem clean to state or prove.* Rank \#3618. MSC 55S37 (Classification of mappings in algebraic topology), 55M25. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a closed connected oriented n-manifold M<sup>n</sup> and a continuous map f : M<sup>n</sup> → S<sup>n</sup>, the topological degree deg(f) ∈ ℤ is the unique integer such that f\_\*(\[M\]) = deg(f)·\[S<sup>n</sup>\] in H<sub>n</sub>(S<sup>n</sup>; ℤ) ≅ ℤ.

**Problem.** Two continuous maps from a closed connected oriented n-manifold M<sup>n</sup> to S<sup>n</sup> are homotopic if and only if they have the same degree, giving a bijection deg : \[M<sup>n</sup>, S<sup>n</sup>\] ≅ ℤ (Hopf degree theorem).

**How the definition helps.** Homotopy invariance of homology makes equal degree immediately necessary (our own). Sufficiency is the geometric work: via framed cobordism or cellular obstruction theory, two maps of equal degree have cobordant preimage point sets (or vanishing single obstruction in H<sup>n</sup>(M; π<sub>n</sub>(S<sup>n</sup>)) ≅ ℤ) and therefore deform into each other (our own).

**Wikipedia:** [Hopf theorem](https://en.wikipedia.org/wiki/Hopf_theorem). It says: “The Hopf theorem (named after Heinz Hopf) is a statement in differential topology, saying that the topological degree is the only homotopy invariant of continuous maps to spheres.”

**Sources:**

- J. Milnor, Topology from the Differentiable Viewpoint (1965)
- H. Hopf, Abbildungsklassen n-dimensionaler Mannigfaltigkeiten (1927)

### The homotopy extension property makes extensions depend only on homotopy

**Remember:** Asking homotopies on A ⊆ X to extend to X guarantees that whether f : A → Y extends to X depends only on \[f\].

*True by definition.* Rank \#4245. MSC 55S36 (Extension and compression of mappings in algebraic topology), 55P05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** A pair of spaces (X, A) has the homotopy extension property (HEP) if for every space Y, every map X → Y and homotopy A × \[0, 1\] → Y agreeing on A × {0} extend to a homotopy X × \[0, 1\] → Y (equivalently, X × {0} ∪ A × \[0, 1\] is a retract of X × \[0, 1\]).

**Problem.** If (X, A) has the homotopy extension property (for instance, every CW pair) and f, g : A → Y are homotopic, then f extends to X if and only if g extends to X, and homotopic maps X/A → Y match maps rel A.

**How the definition helps.** Given an extension F : X → Y of f and a homotopy h : A × \[0, 1\] → Y from f to g, the HEP directly extends h to H : X × \[0, 1\] → Y whose time-1 slice H(−, 1) is the required extension of g (our own). Verifying the HEP for all CW pairs is done inductively cell by cell using a retraction of D<sup>n</sup> × \[0, 1\] onto D<sup>n</sup> × {0} ∪ ∂D<sup>n</sup> × \[0, 1\] (our own).

**Wikipedia:** [Homotopy extension property](https://en.wikipedia.org/wiki/Homotopy_extension_property). It says: “In mathematics, in the area of algebraic topology, the homotopy extension property indicates which homotopies defined on a subspace can be extended to a homotopy defined on a larger space. The homotopy extension property of cofibrations is dual to the homotopy lifting property that is used to define fibrations.”

**Sources:**

- A. Hatcher, Algebraic Topology (2002)

### Antipodal equivariance forces every map S<sup>n</sup> → ℝ<sup>n</sup> to hit an antipodal pair

**Remember:** Turning f(x) ≠ f(−x) into an odd map S<sup>n</sup> → S<sup>n−1</sup> descends to ℝP<sup>n</sup> → ℝP<sup>n−1</sup>, which cohomology rings forbid.

*Makes the theorem clean to state or prove.* Rank \#5665. MSC 55S36 (Extension and compression of mappings in algebraic topology), 55M20. arXiv math.AT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A map g : S<sup>n</sup> → S<sup>m</sup> is antipodal (or odd) if g(−x) = −g(x) for all x ∈ S<sup>n</sup>; such maps descend to continuous maps between real projective spaces ℝP<sup>n</sup> → ℝP<sup>m</sup> preserving the fundamental class in H<sup>1</sup>(−; 𝔽<sub>2</sub>).

**Problem.** No continuous odd map S<sup>n</sup> → S<sup>n−1</sup> exists; equivalently, every continuous map f : S<sup>n</sup> → ℝ<sup>n</sup> maps some pair of antipodal points x and −x to the same point (Borsuk–Ulam theorem).

**How the definition helps.** If f(x) ≠ f(−x) everywhere, normalizing g(x) = (f(x) − f(−x))/‖f(x) − f(−x)‖ produces an odd map S<sup>n</sup> → S<sup>n−1</sup> and hence ḡ : ℝP<sup>n</sup> → ℝP<sup>n−1</sup> with ḡ<sup>\*</sup>(α) = α in H<sup>1</sup>(−; 𝔽<sub>2</sub>); then 0 = ḡ<sup>\*</sup>(α<sup>n</sup>) = α<sup>n</sup> ≠ 0 is an instant contradiction (our own). Computing H<sup>\*</sup>(ℝP<sup>n</sup>; 𝔽<sub>2</sub>) = 𝔽<sub>2</sub>\[α\]/(α<sup>n+1</sup>) supplies the ring structure (our own).

**Wikipedia:** [Borsuk–Ulam theorem](https://en.wikipedia.org/wiki/Borsuk%E2%80%93Ulam_theorem). It says: “In topology, the Borsuk–Ulam theorem states that every continuous map from the sphere to the plane maps some pair of antipodal points to the same point.”

**Sources:**

- J. Matoušek, Using the Borsuk–Ulam Theorem (2003)
- A. Hatcher, Algebraic Topology (2002)

### CW complexes make Whitehead's theorem and cellular induction work

**Remember:** Attaching balls by dimension with closure-finiteness and the weak topology makes weak equivalences homotopy equivalences.

*Rules out counterexamples.* Rank \#191. MSC 55U05 (Abstract complexes in algebraic topology), 55P10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Build from Canonical Atoms.

**Definition.** A CW complex is a space built by gluing balls (cells) of rising dimension along their boundary spheres. Each cell closure meets only finitely many cells, and a set is closed when it meets each closed cell in a closed set.

**Problem.** A map between connected CW complexes that induces isomorphisms on all homotopy groups is a homotopy equivalence (Whitehead's theorem). That is, it has an inverse up to homotopy.

**How the definition helps.** A homotopy inverse is built one cell at a time. The obstruction at each cell lies in a relative homotopy group, and the isomorphisms make it vanish (our own). The Warsaw circle shows that the restriction is needed: all its homotopy groups vanish, but it is not contractible. Our own description: it is a closed loop in the plane with one piece that oscillates like sin(1/x).

**Wikipedia:** [Whitehead theorem](https://en.wikipedia.org/wiki/Whitehead_theorem), [CW complex](https://en.wikipedia.org/wiki/CW_complex). It says: “For example, the Warsaw circle, a compact subset of the plane, has all homotopy groups zero, but the map from the Warsaw circle to a single point is not a homotopy equivalence.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the American Mathematical Society 55 (1949) 213–245](https://doi.org/10.1090/S0002-9904-1949-09175-9)

### Free chain groups let Tor and Ext determine homology for all coefficients

**Remember:** Free singular chains yield split exact sequences fixing H<sub>n</sub>(X; A) and H<sup>n</sup>(X; A) from H\_\*(X; ℤ) via Tor and Ext.

*Makes the theorem clean to state or prove.* Rank \#3423. MSC 55U20 (Universal coefficient theorems, Bockstein operator), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a space X and abelian group A, homology and cohomology with coefficients A are computed from C<sub>•</sub>(X) ⊗ A and Hom(C<sub>•</sub>(X), A). The derived functors Tor<sub>1</sub>(−, A) and Ext<sup>1</sup>(−, A) measure the exact failure of tensoring and Hom to preserve exactness.

**Problem.** Integral homology H\_\*(X; ℤ) completely determines H<sub>n</sub>(X; A) and H<sup>n</sup>(X; A) for every abelian group A via natural split short exact sequences with kernel/cokernel Tor<sub>1</sub>(H<sub>n−1</sub>(X), A) and Ext<sup>1</sup>(H<sub>n−1</sub>(X), A).

**How the definition helps.** Because singular chain groups C<sub>n</sub>(X) are free abelian, every subgroup of cycles and boundaries is free, giving canonical length-1 free resolutions of H<sub>n</sub>(X; ℤ) (our own). Tensoring or applying Hom to those resolutions immediately extracts Tor<sub>1</sub> and Ext<sup>1</sup>, reducing all coefficient changes to homological algebra.

**Wikipedia:** [Universal coefficient theorem](https://en.wikipedia.org/wiki/Universal_coefficient_theorem). It says: “universal coefficient theorems (UCT) establish relationships between homology groups (or cohomology groups) with different coefficients. For instance, for every topological space X, its integral homology groups H<sub>i</sub>(X, ℤ) completely determine its homology groups with coefficients in A, for any abelian group A ... at the cost of using a Tor functor.”

**Sources:**

- Allen Hatcher, Algebraic Topology, §3.1 and §3A (2002)

### A simplicial approximation supplies a straight-line homotopy

**Remember:** Mapping each vertex's open star into its image's open star keeps f(x) and g(x) in one simplex for a linear homotopy.

*True by definition.* Rank \#4472. MSC 55U10 (Simplicial sets and complexes in algebraic topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A simplicial approximation to a continuous map f sends vertices to vertices and extends linearly over each simplex. The open star of a vertex v is the union of the open simplices that have v as a vertex. The approximation must satisfy the star condition: f sends the open star of each vertex v into the open star of the image of v.

**Problem.** The realization of a simplicial approximation is homotopic to the map it approximates. The homotopy fixes every point where the two maps agree.

**How the definition helps.** By the star condition, the images of each point under f and under the approximation lie in one common simplex. Each simplex is convex, so the straight segment between the two images stays inside it. These segments give a continuous deformation that fixes every point where the two maps agree.

**nLab:** [simplicial approximation theorem](https://ncatlab.org/nlab/show/simplicial+approximation+theorem). It says: “This makes sense since if f(α) ∈ \|s\|, then \|φ\|(α) ∈ \|s\| and \|s\| is closed under convex combinations.”

**Sources:** none listed.

### Lefschetz duality makes every manifold boundary have even Euler characteristic

**Remember:** Capping with \[M\] ∈ H<sub>n</sub>(M, ∂M) equates H<sup>k</sup>(M, ∂M) with H<sub>n−k</sub>(M), forcing χ(∂M) even.

*Makes the theorem clean to state or prove.* Rank \#3353. MSC 55M05 (Duality in algebraic topology), 57N65. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A compact n-manifold with boundary M is a compact Hausdorff space in which each point has a neighbourhood homeomorphic to ℝⁿ or to a closed half-space of ℝⁿ. The points with no neighbourhood of the first kind form the boundary ∂M, a closed (n − 1)-manifold. Relative homology Hₖ(M, ∂M) uses the chains of M modulo the chains of ∂M. An orientation of M is a consistent choice of generators of the local homology groups of M ∖ ∂M, and it gives a fundamental class \[M\] in Hₙ(M, ∂M; ℤ). Lefschetz duality says that the cap product with \[M\] gives isomorphisms Hᵏ(M, ∂M; ℤ) ≅ Hₙ₋ₖ(M; ℤ) and Hᵏ(M; ℤ) ≅ Hₙ₋ₖ(M, ∂M; ℤ).

**Problem.** Lefschetz duality holds for every compact oriented manifold with boundary, and with coefficients ℤ/2 for every compact manifold with boundary. So the boundary of a compact manifold has even Euler characteristic. ℝP², ℝP⁴ and ℂP² have Euler characteristics 1, 1 and 3, so none of them is a boundary.

**How the definition helps.** Relative groups make the theorem possible to state. Without them the disc fails: for n ≥ 1, Hⁿ(Dⁿ) = 0 but H₀(Dⁿ) = ℤ, while Hⁿ(Dⁿ, Sⁿ⁻¹) = ℤ. Let χ be the Euler characteristic, the alternating sum of the dimensions of the homology groups with coefficients ℤ/2. Duality and the universal coefficient theorem over ℤ/2 give χ(M, ∂M) = (−1)ⁿ χ(M). The long exact sequence of the pair gives χ(M) = χ(∂M) + χ(M, ∂M). So χ(∂M) = (1 − (−1)ⁿ) χ(M), which is 2χ(M) for odd n and 0 for even n (our own argument). The work is the proof of duality, which a collar of ∂M reduces to Poincaré duality for M ∖ ∂M.

**Wikipedia:** [Lefschetz duality](https://en.wikipedia.org/wiki/Lefschetz_duality). It says: “Furthermore, this gives rise to isomorphisms of Hᵏ(M,∂(M); ℤ) with H<sub>n−k</sub>(M; ℤ), and of Hₖ(M,∂(M); ℤ) with H<sup>n−k</sup>(M; ℤ) for all k.”

**Sources:**

- [S. Lefschetz, Transformations of manifolds with a boundary, Proceedings of the National Academy of Sciences 12 (1926) 737–739](https://doi.org/10.1073/pnas.12.12.737)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Poincaré complexes abstract duality so surgery analyzes manifolds algebraically

**Remember:** Defining a Poincaré space by a fundamental class giving cap-product duality lets surgery test manifold existence.

*Makes the theorem clean to state or prove.* Rank \#12347. MSC 55M05 (Duality in algebraic topology), 57P10, 57R67. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Poincaré complex of formal dimension n is a finite CW complex (or chain complex) equipped with a fundamental class \[X\] in degree n whose cap product induces Poincaré duality isomorphisms H<sup>k</sup>(X; M) ≅ H<sub>n−k</sub>(X; M) for all local coefficient modules M.

**Problem.** A Poincaré complex is homotopy equivalent to a closed smooth manifold of dimension n ≥ 5 precisely when its Spivak normal fibration reduces to a vector bundle and the Browder–Novikov–Sullivan–Wall surgery obstruction vanishes.

**How the definition helps.** Abstracting Poincaré duality away from smooth charts separates the homotopy-theoretic input from manifold structure, letting Browder–Novikov–Wall surgery act on normal maps (our own). The hard work moves to constructing the Spivak spherical fibration and computing the L-group surgery obstruction.

**Wikipedia:** [Poincaré complex](https://en.wikipedia.org/wiki/Poincar%C3%A9_complex). It says: “A chain complex is called a Poincaré complex if its homology and cohomology groups have the abstract properties of Poincaré duality. A Poincaré space is a topological space whose singular chain complex is a Poincaré complex. These are used in surgery theory to analyze manifolds algebraically.”

**Sources:**

- Wall, Poincaré Complexes: I, Ann. of Math. (1967)

### Cyclic quotients of S<sup>3</sup> build lens spaces separating homotopy from homeomorphism

**Remember:** Quotienting S<sup>3</sup> by (z<sub>1</sub>, z<sub>2</sub>) ↦ (e<sup>2πi/p</sup> z<sub>1</sub>, e<sup>2πiq/p</sup> z<sub>2</sub>) gives manifolds with equal π<sub>1</sub> and H\_\* but distinct types.

*Makes the theorem clean to state or prove.* Rank \#5705. MSC 55M35 (Finite groups of transformations in algebraic topology (including Smith theory)), 57K30. arXiv math.GT, math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For coprime integers p &gt; 1 and q, the 3-dimensional lens space L(p; q) is the quotient of S<sup>3</sup> ⊂ ℂ<sup>2</sup> by the free ℤ/p-action generated by (z<sub>1</sub>, z<sub>2</sub>) ↦ (e<sup>2πi/p</sup> z<sub>1</sub>, e<sup>2πiq/p</sup> z<sub>2</sub>) (our own).

**Problem.** Lens spaces L(p; q<sub>1</sub>) and L(p; q<sub>2</sub>) have identical homology and fundamental group ℤ/p, are homotopy equivalent iff ±q<sub>1</sub> q<sub>2</sub> is a square mod p, and are homeomorphic iff q<sub>1</sub> ≡ ±q<sub>2</sub><sup>±1</sup> mod p; thus L(7; 1) and L(7; 2) are homotopy equivalent but not homeomorphic.

**How the definition helps.** Varying only the rotation weight q of a free cyclic action on S<sup>3</sup> preserves all classical homology and π<sub>1</sub> invariants while altering the linking pairing and Reidemeister torsion (our own). The hard work goes into computing Whitehead/Reidemeister torsion to separate homeomorphism classes.

**Wikipedia:** [Lens space](https://en.wikipedia.org/wiki/Lens_space). It says: “They were the first known examples of 3-manifolds which were not determined by their homology and fundamental group alone, and the simplest examples of closed manifolds whose homeomorphism type is not determined by their homotopy type.”

**Sources:**

- Milnor, Whitehead Torsion, Bull. AMS (1966)

### Local path-fibration sections define Farber's topological complexity of robotics

**Remember:** The fewest open sets of X × X admitting continuous path sections makes motion-planning complexity homotopy invariant.

*True by definition.* Rank \#9590. MSC 55M30 (Lyusternik-Shnirel'man category of a space, topological complexity à la Farber, topological robotics (topological aspects)), 68T40, 57Z20. arXiv math.AT, cs.RO. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** Let PX be the space of continuous paths \[0, 1\] → X and π: PX → X × X the endpoint evaluation π(γ) = (γ(0), γ(1)). Farber's topological complexity TC(X) is the smallest k such that X × X admits an open cover U<sub>1</sub>, …, U<sub>k</sub> with a continuous section s<sub>i</sub>: U<sub>i</sub> → PX on each U<sub>i</sub>.

**Problem.** TC(X) is a homotopy invariant equal to 1 if and only if X is contractible (TC(S<sup>n</sup>) is 2 for odd n and 3 for even n), and is bounded below by the zero-divisors cup-length of H<sup>\*</sup>(X × X).

**How the definition helps.** Casting motion planning as local sections of the path fibration π: PX → X × X turns robotic navigation discontinuities into the Schwarz genus of a fibration, automatically invariant under homotopy equivalence (our own). The hard work goes into computing exact values via cohomology zero-divisors and obstruction theory.

**Wikipedia:** [Topological complexity](https://en.wikipedia.org/wiki/Topological_complexity). It says: “Define the projection π: PX → X × X by π(γ) = (γ(0), γ(1)). The topological complexity is the minimal number k such that there exists an open cover {U<sub>i</sub>}<sub>i=1</sub><sup>k</sup> of X × X, for each i = 1, …, k, there exists a local section s<sub>i</sub>: U<sub>i</sub> → PX.”

**Sources:**

- Farber, Topological complexity of motion planning, Discrete Comput. Geom. (2003)

### Cup length bounds Lusternik–Schnirelmann category from below

**Remember:** If n open sets contractible in X cover X, every n-fold positive cup product vanishes, bounding LS category below.

*True by definition.* Rank \#7912. MSC 55M30 (Lyusternik-Shnirel'man category of a space, topological complexity à la Farber, topological robotics (topological aspects)), 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Lusternik–Schnirelmann category cat(X) is the fewest open sets contractible in X needed to cover X. The cup length of X over a ring R is the maximum k for which positive-degree classes a<sub>1</sub>, …, a<sub>k</sub> ∈ H<sup>\*</sup>(X; R) have a<sub>1</sub> ⌣ ⋯ ⌣ a<sub>k</sub> ≠ 0.

**Problem.** Every space covered by n open sets contractible in X has all n-fold products of positive-degree cohomology classes equal to zero, so cat(X) ≥ cup-length(X) + 1.

**How the definition helps.** The definition turns a question about covers into algebra. Let U<sub>i</sub> be one of the sets and a<sub>i</sub> a class of positive degree. The inclusion U<sub>i</sub> → X is homotopic to a constant map, so a<sub>i</sub> restricts to 0 on U<sub>i</sub>. By the long exact sequence of the pair (X, U<sub>i</sub>), a<sub>i</sub> comes from a class in the relative group H<sup>\*</sup>(X, U<sub>i</sub>; R), built from the cochains that vanish on chains in U<sub>i</sub>. The product of these relative classes lies in H<sup>\*</sup>(X, U<sub>1</sub> ∪ … ∪ U<sub>n</sub>; R) = H<sup>\*</sup>(X, X; R) = 0, and it maps to a<sub>1</sub> ⌣ … ⌣ a<sub>n</sub> (our own account of the proof). The work is the relative cup product H<sup>\*</sup>(X, A; R) × H<sup>\*</sup>(X, B; R) → H<sup>\*</sup>(X, A ∪ B; R) for open A and B, which needs the subdivision argument of excision. The least number of such sets is the Lusternik–Schnirelmann category of X; some authors subtract 1 (our own).

**Wikipedia:** [Cohomology ring](https://en.wikipedia.org/wiki/Cohomology_ring), [Lusternik–Schnirelmann category](https://en.wikipedia.org/wiki/Lusternik%E2%80%93Schnirelmann_category). It says: “A numerical invariant derived from the cohomology ring is the cup-length, which means the maximum number of graded elements of degree ≥ 1 that when multiplied give a non-zero result. … In the modern normalization, the cup-length is a lower bound for the LS-category.”

**Sources:**

- [O. Cornea, G. Lupton, J. Oprea and D. Tanré, Lusternik–Schnirelmann Category, Mathematical Surveys and Monographs 103, American Mathematical Society, 2003](https://doi.org/10.1090/surv/103)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Covering dimension bounds sheaf cohomology where singular cohomology fails

**Remember:** Requiring open refinements of multiplicity ≤ n + 1 defines covering dimension n, forcing H<sup>j</sup>(X, F) = 0 for all j &gt; n.

*True by definition. Confidence: medium.* Rank \#2186. MSC 55M10 (Dimension theory in algebraic topology), 55N30, 54F45. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A paracompact Hausdorff space has covering dimension at most n if every open cover has an open refinement in which each point lies in at most n + 1 sets. Its covering dimension is the least such n.

**Problem.** On a paracompact Hausdorff space of covering dimension n, Hʲ(X, E) = 0 for every j &gt; n and every abelian sheaf E.

**How the definition helps.** On such a refinement, an alternating Čech cochain of degree above n needs n + 2 sets with a common point, so it vanishes (our own summary). Čech and sheaf cohomology agree on paracompact Hausdorff spaces, and that theorem carries the work. Singular cohomology has no such bound: Barratt and Milnor found a compact subset of ℝ³ with nonzero singular cohomology in infinitely many degrees.

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “This does not hold in the same generality for singular cohomology: for example, there is a compact subset of Euclidean space R³ that has nonzero singular cohomology in infinitely many degrees.”

**Sources:**

- [M. G. Barratt and John Milnor, An example of anomalous singular homology, Proceedings of the American Mathematical Society 13 (1962) 293–297](https://doi.org/10.1090/S0002-9939-1962-0137110-9)
- [Glen E. Bredon, Sheaf Theory, 2nd edition, Graduate Texts in Mathematics 170, Springer (1997)](https://doi.org/10.1007/978-1-4612-0647-7)

### Topological K-theory turns stable vector bundles into a group

**Remember:** Taking formal differences \[E\] − \[F\] of vector bundles over compact Hausdorff X turns stable isomorphism into K(X).

*Rules out counterexamples. Confidence: medium.* Rank \#573. MSC 55N15 (Topological K-theory), 55R50. arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The topological K-theory K(X) of a compact Hausdorff space X is the Grothendieck group of vector bundles on X under direct sum. Its elements are formal differences \[E\] − \[F\] of isomorphism classes of bundles.

**Problem.** For a compact Hausdorff space X, every element of K(X) is a formal difference \[E\] − \[trivial bundle\]. Two bundles have the same class in K(X) exactly when they are stably equivalent, that is, isomorphic after adding the same trivial bundle to each.

**How the definition helps.** Over a compact Hausdorff base every bundle F has a complement G with F ⊕ G trivial (our own). Adding G to both terms turns \[E\] − \[F\] into \[E ⊕ G\] − \[trivial\] (our own). Equality in the Grothendieck group means isomorphism after adding a common bundle, and that bundle's complement makes the added bundle trivial (our own). On the noncompact discrete space ℕ, a bundle with fibre rank n at n has no complement, so the statement fails (our own).

**nLab:** [topological K-theory](https://ncatlab.org/nlab/show/topological+K-theory). It says: “For the most part below we will invoke the assumption that the base topological space X is a compact Hausdorff space. Because then the following statement holds, which is crucial in some places:”

**Sources:**

- [Allen Hatcher, Vector Bundles and K-Theory (online book), Chapter 1](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html)

### The Chern character turns topological K-theory into rational cohomology

**Remember:** Sending a line bundle L to exp(c<sub>1</sub>(L)) and summing Chern roots yields a ring isomorphism K<sup>\*</sup>(X) ⊗ ℚ ≅ H<sup>\*</sup>(X; ℚ).

*True by definition.* Rank \#2519. MSC 55N15 (Topological K-theory), 55R40. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a complex line bundle L, the Chern character is ch(L) = exp(c<sub>1</sub>(L)) = ∑ c<sub>1</sub>(L)<sup>m</sup> / m! in H<sup>even</sup>(X; ℚ); by the splitting principle, for a sum of line bundles with Chern roots x<sub>i</sub>, ch(E) = ∑ exp(x<sub>i</sub>), extending to a ring homomorphism ch: K<sup>\*</sup>(X) → H<sup>\*</sup>(X; ℚ).

**Problem.** For every finite CW complex X, the Chern character induces an isomorphism of graded rings K<sup>\*</sup>(X) ⊗ ℚ → H<sup>\*</sup>(X; ℚ), mapping K<sup>0</sup> to even cohomology and K<sup>1</sup> to odd cohomology.

**How the definition helps.** Using the exponential power series turns tensor products of line bundles (whose first Chern classes add) into products of cohomology classes while preserving Whitney sums (our own). The hard work goes into proving the isomorphism on spheres via Bott periodicity and extending to all finite CW complexes by Mayer–Vietoris induction.

**Wikipedia:** [Chern class](https://en.wikipedia.org/wiki/Chern_class). It says: “Chern classes can be used to construct a homomorphism of rings from the topological K-theory of a space to (the completion of) its rational cohomology. For a line bundle L, the Chern character ch is defined by ch(L) = exp(c<sub>1</sub>(L)) := ∑<sub>m=0</sub><sup>∞</sup> c<sub>1</sub>(L)<sup>m</sup> / m!.”

**Sources:**

- Atiyah &amp; Hirzebruch, Vector bundles and homogeneous spaces (1961)

### The dualizing complex via p<sup>!</sup> turns Poincaré duality into Verdier duality

**Remember:** Setting ω<sub>X</sub> = p<sup>!k</sup> using the right adjoint of Rp\_! makes Verdier duality D(F) = RHom(F, ω<sub>X</sub>) exchange f\_\* and f\_!.

*Makes the theorem clean to state or prove.* Rank \#930. MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let p map X to a point and let p⁽!⁾ be the right adjoint of compactly supported cohomology Rp₍!₎. The dualizing complex is ω(X) = p⁽!⁾k, and the Verdier dual of F is D(F) = RHom(F, ω(X)).

**Problem.** For a continuous map f between finite-dimensional locally compact Hausdorff spaces, D<sub>Y</sub>(Rf₍!₎F) ≅ Rf∗D<sub>X</sub>(F) for complexes F of sheaves of k-vector spaces in Verdier duality.

**How the definition helps.** Right adjoints compose, so the right adjoint f⁽!⁾ of Rf₍!₎ satisfies f⁽!⁾ω(Y) ≅ ω(X) for every map f : X → Y (our own). Local Verdier duality identifies D<sub>Y</sub>(Rf₍!₎F) with Rf∗RHom(F, f⁽!⁾ω(Y)) (our own). Substituting f⁽!⁾ω(Y) ≅ ω(X) gives Rf∗D<sub>X</sub>(F) (our own).

**Wikipedia:** [Verdier duality](https://en.wikipedia.org/wiki/Verdier_duality). It says: “(Intertwining of functors f∗ and f₍!₎). If f is a continuous map from X to Y, then there is an isomorphism D(Rf₍!₎(ℱ)) ≅ Rf∗D(ℱ).”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)
- [Masaki Kashiwara and Pierre Schapira, Sheaves on Manifolds, Grundlehren 292, Springer (1990)](https://doi.org/10.1007/978-3-662-02661-8)

### Soft sheaves make smooth differential forms acyclic, proving de Rham

**Remember:** A soft sheaf extends sections from every closed set; partitions of unity make smooth forms soft and prove de Rham's theorem.

*Makes the theorem clean to state or prove.* Rank \#5330. MSC 55N30 (Sheaf cohomology in algebraic topology), 58A12. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A sheaf on a paracompact Hausdorff space is soft when every section over a closed subset extends to the whole space.

**Problem.** For a smooth manifold X, the sheaf cohomology Hʲ(X, ℝ) is isomorphic to de Rham cohomology, the cohomology of the complex of global smooth forms.

**How the definition helps.** Soft sheaves have no higher cohomology, and smooth partitions of unity make each sheaf Ωʲ of smooth j-forms on a manifold soft. The Poincaré lemma, which says closed forms are locally exact, makes 0 → ℝ → Ω⁰ → Ω¹ → ⋯ a soft resolution of ℝ. A soft resolution computes sheaf cohomology from global sections, and here those form the de Rham complex.

**nLab:** [soft sheaf](https://ncatlab.org/nlab/show/soft+sheaf). It says: “A sheaf F of sets (or of abelian groups) over a paracompact Hausdorff space X is soft if for any closed subset V⊂X, every section of F over V can be extended to the whole X.”

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “By the results above, the sheaves Ω<sub>X</sub>ʲ are soft and therefore acyclic. It follows that the sheaf cohomology of X with real coefficients is isomorphic to the de Rham cohomology of X”

**Sources:**

- [Glen E. Bredon, Sheaf Theory, 2nd edition, Graduate Texts in Mathematics 170, Springer (1997)](https://doi.org/10.1007/978-1-4612-0647-7)

### Flasque sheaves are acyclic, so flasque resolutions compute sheaf cohomology

**Remember:** Requiring every local section to extend globally kills higher sheaf cohomology, giving exact resolutions.

*Makes the theorem clean to state or prove.* Rank \#316. MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** An abelian sheaf F is flasque if every section over an open set extends to every larger open set, so all restriction maps are surjective.

**Problem.** Every flasque sheaf F has Hⁿ(X, F) = 0 for all n &gt; 0. So any resolution of F by flasque sheaves computes Hⁿ(X, F) from its complex of global sections.

**How the definition helps.** Surjective restrictions let local lifts of a section be glued, with Zorn's lemma, so global sections stay exact on short exact sequences that begin with a flasque sheaf. Embed F in an injective sheaf, which is flasque, and the quotient is flasque too. Induction on the degree then kills all higher cohomology (our own summary of the standard proof).

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “A sheaf E on X is called flabby (French: flasque) if every section of E on an open subset of X extends to a section of E on all of X. Flabby sheaves are acyclic.”

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/09SY). It says: “Let (X, 𝒪<sub>X</sub>) be a ringed space. Any flasque 𝒪<sub>X</sub>-module is acyclic for RΓ(X, −) as well as RΓ(U, −) for any open U of X.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d'algèbre homologique, Tôhoku Mathematical Journal 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)
- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)

### The Euler class of an oriented sphere bundle drives the Gysin exact sequence

**Remember:** Cupping with the Euler class e links base and total cohomology of any oriented S<sup>k-bundle</sup> in one exact sequence.

*Makes the theorem clean to state or prove.* Rank \#9051. MSC 55N45 (Products and intersections in homology and cohomology), 55R20. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For an oriented sphere bundle S<sup>k</sup> → E → M, the Euler class e ∈ H<sup>k+1</sup>(M) is the pullback of the Thom class along the zero section (or the transgression of the fiber generator); the Gysin sequence places cup product with e between π<sup>\*</sup>: H<sup>\*</sup>(M) → H<sup>\*</sup>(E) and fiber integration π\_!: H<sup>\*</sup>(E) → H<sup>\*−k</sup>(M).

**Problem.** Every oriented S<sup>k-bundle</sup> has a long exact sequence ⋯ → H<sup>i</sup>(M) →<sup>∪e</sup> H<sup>i+k+1</sup>(M) →<sup>π<sup>\*</sup></sup> H<sup>i+k+1</sup>(E) →<sup>π\_!</sup> H<sup>i+1</sup>(M) → ⋯, which immediately computes the cohomology rings of ℂP<sup>n</sup>, ℝP<sup>n</sup>, and sphere bundles.

**How the definition helps.** Packaging the Thom isomorphism and the disk-sphere pair sequence into a single map ∪e lets you read off H<sup>\*</sup>(E) directly from H<sup>\*</sup>(M) and one class e without running a full spectral sequence (our own). The hard work goes into constructing the Thom class and proving the Thom isomorphism.

**Wikipedia:** [Gysin homomorphism](https://en.wikipedia.org/wiki/Gysin_homomorphism). It says: “The Gysin sequence is a long exact sequence which relates the cohomology classes of the base space, the fiber and the total space of a sphere bundle. The Gysin sequence is a useful tool for calculating the cohomology rings given the Euler class of the sphere bundle and vice versa.”

**Sources:**

- Bott &amp; Tu, Differential Forms in Algebraic Topology (1982), §14

### Locally finite chains make proper maps push Borel–Moore homology forward

**Remember:** Allowing infinite chains that meet each compact set finitely makes proper maps push homology forward.

*True by definition.* Rank \#7358. MSC 55N35 (Other homology theories in algebraic topology), 55P57. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a locally compact Hausdorff space, a locally finite singular chain is a formal sum of singular simplices that may be infinite. Each compact set must meet only finitely many simplices with nonzero coefficient. The boundary is taken term by term, and the homology of these chains is Borel–Moore homology.

**Problem.** A continuous proper map induces a pushforward on Borel–Moore homology in the locally finite chain model. Proper means that every compact set has compact inverse image.

**How the definition helps.** Compose every simplex with f (our own). A simplex whose image meets a compact set K itself meets the compact set f⁻¹(K), so only finitely many terms meet K (our own). Composition respects faces, so this is a chain map (our own).

**Wikipedia:** [Borel–Moore homology](https://en.wikipedia.org/wiki/Borel%E2%80%93Moore_homology). It says: “the homology of the chain complex of locally finite singular chains”

**Sources:**

- [A. Borel and J. C. Moore, Homology theory for locally compact spaces (1960)](https://doi.org/10.1307/mmj/1028998385)

### Cup-product intersection forms are symmetric in 4k and skew in 4k+2 dimensions

**Remember:** Evaluating a ∪ b on \[M\] turns middle cohomology into a unimodular form fixed by graded commutativity.

*True by definition.* Rank \#7085. MSC 55N45 (Products and intersections in homology and cohomology), 57N65. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a closed oriented 2n-manifold M, the intersection form pairs integral classes a, b ∈ Hⁿ(M) by evaluating the cup product a ⌣ b on the fundamental class \[M\].

**Problem.** The intersection form is symmetric when n is even and skew-symmetric when n is odd.

**How the definition helps.** Graded commutativity gives a ⌣ b = (−1)ⁿ² b ⌣ a for classes of degree n (our own). Evaluating on \[M\] preserves the sign, and n² has the same parity as n (our own).

**Wikipedia:** [Intersection theory](https://en.wikipedia.org/wiki/Intersection_theory). It says: “by the evaluation of the cup product on the fundamental class”

**Sources:** none listed.

### Leray covers make Čech cohomology of one cover compute sheaf cohomology

**Remember:** Picking an open cover whose finite overlaps are F-acyclic makes one Čech complex give H<sup>\*</sup>(X, F).

*Makes the theorem clean to state or prove.* Rank \#671. MSC 55N30 (Sheaf cohomology in algebraic topology), 55N05, 18G40. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An open cover is a Leray cover for a sheaf F when F has no higher cohomology on any finite intersection of cover sets. Its Čech complex uses only the sections of F over these intersections.

**Problem.** If a cover is a Leray cover for F, then its Čech cohomology with coefficients in F equals Hᵖ(X, F) for every p.

**How the definition helps.** The Čech-to-derived spectral sequence starts from Čech cochains of the presheaves U ↦ Hʲ(U, F) and converges to sheaf cohomology. The Leray condition makes these presheaves zero on every intersection when j &gt; 0, so only the row j = 0, the Čech complex of F, survives.

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “Thus Čech cohomology is an approximation to sheaf cohomology using only the sections of E on finite intersections of the open sets Uᵢ.”

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/01ET). It says: “Assume that Hⁱ(Uᵢ₀…ᵢₚ, ℱ) = 0 for all i &gt; 0, all p ≥ 0 and all i₀, …, iₚ ∈ I. Then Ȟᵖ(𝒰, ℱ) = Hᵖ(U, ℱ) as 𝒪<sub>X</sub>(U)-modules.”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)

### Generalized cohomology drops only the dimension axiom

**Remember:** Keeping homotopy, exactness, and excision without the dimension axiom unifies ordinary cohomology, K-theory, and cobordism.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8210. MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 55N40. arXiv math.AT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A generalized cohomology theory is a functor that satisfies the Eilenberg–Steenrod axioms of homotopy invariance, exactness and excision, but not the dimension axiom. So the cohomology of a point may be non-zero in degrees other than 0.

**Problem.** Every spectrum gives a generalized cohomology theory, for example K-theory and cobordism. Conversely, by Brown representability, every additive generalized cohomology theory on CW complexes comes from a spectrum.

**How the definition helps.** A spectrum gives suspension isomorphisms and exact cofiber sequences, but nothing forces its coefficients to vanish outside degree 0 (our own). Conversely, Brown representability gives a representing space in each degree for an additive theory on pointed CW complexes, and suspension links them into a spectrum (our own).

**nLab:** [Whitehead-generalized cohomology](https://ncatlab.org/nlab/show/Whitehead-generalized+cohomology), [Brown representability theorem](https://ncatlab.org/nlab/show/Brown+representability+theorem). It says: “This entry here is concerned with the generalization obtained from the Eilenberg-Steenrod axioms by just discarding the dimension axiom.”

**Sources:**

- [George W. Whitehead, Generalized homology theories, Trans. Amer. Math. Soc. 102 (1962) 227–283](https://doi.org/10.1090/s0002-9947-1962-0137117-6)
- [Edgar H. Brown, Cohomology theories, Annals of Mathematics 75 (1962) 467–484](https://doi.org/10.2307/1970209)

### The Borel construction gives free actions their quotient's cohomology

**Remember:** Ordinary cohomology of the homotopy quotient (X × EG)/G defines Borel equivariant cohomology, matching H<sup>\*</sup>(X/G) when free.

*True by definition. Confidence: medium.* Rank \#4143. MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 55R10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Borel construction of a G-space X is (X × EG)/G with the diagonal action, where EG is a contractible space with a free G-action. Borel equivariant cohomology of X is the ordinary cohomology of this space.

**Problem.** Let P → B be a principal G-bundle, so G acts freely on P with quotient B and the map is locally a product. Then the Borel equivariant cohomology of P is the ordinary cohomology of B.

**How the definition helps.** For a free action, the projection (P × EG)/G → B is a fibre bundle with contractible fibre EG (our own). So the projection is a weak equivalence and an isomorphism on singular cohomology (our own).

**nLab:** [Borel equivariant cohomology](https://ncatlab.org/nlab/show/Borel+equivariant+cohomology). It says: “For X a space and G a group acting on it, then the Borel equivariant cohomology of X is the cohomology of the homotopy quotient X//G.”

**Sources:** none listed.

### Karoubi's Clifford-module K-theory derives real Bott periodicity from algebras

**Remember:** Comparing Cℓ<sub>n+1</sub>- and Cℓ<sub>n</sub>-module bundles makes 8-fold real Bott periodicity follow from Clifford periodicity.

*True by definition. Confidence: medium.* Rank \#7094. MSC 55N15 (Topological K-theory), 15A66. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let Cℓₙ be the real Clifford algebra on n anticommuting generators with square +1. Karoubi’s degree −n group of X is built only from restricting Cℓₙ₊₁-module bundles on X to Cℓₙ-module bundles. Precisely, it is π₀ of the homotopy fiber of this restriction on topological K-theory spectra (our own).

**Problem.** Real topological K-theory of compact Hausdorff spaces repeats every eight degrees.

**How the definition helps.** Cℓₙ₊₈ is the 16 × 16 matrix algebra over Cℓₙ, so it gives the same module bundles up to Morita equivalence, compatibly with restriction. Thus the groups in degrees −n and −n − 8 agree (our own). Karoubi’s comparison theorem identifies these groups with real topological K-theory (our own).

**nLab:** [Karoubi K-theory](https://ncatlab.org/nlab/show/Karoubi+K-theory). It says: “The sequence is periodic up to Morita equivalence”

**Sources:**

- [Max Karoubi, K-Theory: An Introduction (Springer, 1978).](https://doi.org/10.1007/978-3-540-79890-3)

### Čech cohomology makes Alexander duality hold for every compact subset

**Remember:** Direct limits of nerve cohomology over refining open covers make Alexander duality hold for arbitrary compacta in S<sup>n</sup>.

*Rules out counterexamples.* Rank \#8240. MSC 55N05 (?ech types), 55M05. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Reduced Čech cohomology is the direct limit, over open covers ordered by refinement, of the reduced simplicial cohomology of their nerves. The nerve of a cover has a simplex for each finite family of members with a common point.

**Problem.** For every compact subset X of the n-sphere, the complement's reduced homology in degree q equals the reduced Čech cohomology of X in degree n − q − 1. No local condition on X is needed.

**How the definition helps.** For a compact subset of a sphere, Čech cohomology equals the limit of the cohomology of the set's open neighborhoods (our own). Alexander duality computes the complement through these shrinking neighborhoods, so no local condition is needed (our own). The Warsaw circle splits S² into two components, so its complement has reduced H₀ = ℤ (our own). Its Čech H¹ is ℤ, but its singular H¹ is zero (our own).

**Wikipedia:** [Alexander duality](https://en.wikipedia.org/wiki/Alexander_duality). It says: “Note that we can drop local contractibility as part of the hypothesis if we use reduced Čech cohomology, which is designed to deal with local pathologies.”

**Sources:**

- [J. W. Alexander, A proof and extension of the Jordan–Brouwer separation theorem, Transactions of the American Mathematical Society 23 (1922) 333–349](https://doi.org/10.1090/S0002-9947-1922-1501206-6)

### Defining local systems by transport identifies them with π<sub>1</sub>-representations

**Remember:** Assigning path-homotopy-invariant fiber isomorphisms L<sub>x</sub> → L<sub>y</sub> identifies locally constant sheaves with π<sub>1</sub>-representations.

*True by definition.* Rank \#3522. MSC 55N25 (Homology with local coefficients, equivariant cohomology), 14F35. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A local system on X is a locally constant sheaf of vector spaces; equivalently, when X has a universal cover, it assigns a fiber L<sub>x</sub> to each point and composable path-homotopy-invariant isomorphisms L<sub>x</sub> → L<sub>y</sub>.

**Problem.** Let X be path-connected with a universal cover, and let x be a point of X. Then local systems of vector spaces over a field k on X correspond, up to isomorphism, to finite-dimensional k-linear representations of the fundamental group π<sub>1</sub>(X, x).

**How the definition helps.** A loop at x transports L<sub>x</sub> to itself, and by the two rules in the definition this gives a homomorphism from π<sub>1</sub>(X, x) to the invertible linear maps of L<sub>x</sub> (our own). Conversely, transport along any path from x identifies each L<sub>y</sub> with L<sub>x</sub>, so the representation fixes the local system (our own). The work is the theorem that locally constant sheaves are the same as these transport rules, which uses the universal cover.

**Wikipedia:** [Local system](https://en.wikipedia.org/wiki/Local_system). It says: “A local system of k-vector spaces on X is equivalent to a k-linear representation of π₁(X,x).”

**Sources:** none listed.

### The wedge axiom extends uniqueness of cohomology theories to infinite CW complexes

**Remember:** Requiring E<sup>\*</sup>(∨ X<sub>i</sub>) ≅ ∏ E<sup>\*</sup>(X<sub>i</sub>) lets an isomorphism on S<sup>0</sup> determine the theory on all CW complexes.

*Rules out counterexamples. Confidence: medium.* Rank \#9813. MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 55N40. arXiv math.AT. Level 3: graduate. Mechanism: Tune the Quantifier Scope.

**Definition.** A reduced cohomology theory satisfies the wedge axiom if, for every family of pointed CW complexes Xᵢ and every degree n, restriction gives Ẽⁿ(∨ᵢ Xᵢ) ≅ ∏ᵢ Ẽⁿ(Xᵢ). So its value on an infinite wedge of spheres is fixed by its value on each sphere.

**Problem.** Suppose a suspension-compatible natural transformation between reduced additive cohomology theories is an isomorphism on S⁰ in every degree. It is then an isomorphism on every pointed CW complex.

**How the definition helps.** The wedge axiom extends the finite comparison to infinite wedges of spheres and to the telescope of the skeleta (our own). The comparison theorem then gives an isomorphism on every CW complex. Without the axiom it fails: H\*(−; ℤ) ⊗ ℚ agrees with rational cohomology on S⁰ but not on an infinite wedge of circles (our own).

**nLab:** [Whitehead-generalized cohomology](https://ncatlab.org/nlab/show/Whitehead-generalized+cohomology), [wedge axiom](https://ncatlab.org/nlab/show/wedge+axiom). It says: “Then φ(X): E(X) → F(X) is an isomorphism for X any CW-complex with a finite number of cells. If both E and F satisfy the wedge axiom, then φ(X) is an isomorphism for X any CW-complex, not necessarily finite.”

**Sources:**

- [John Milnor, On axiomatic homology theory, Pacific Journal of Mathematics 12 (1962) 337–341](https://doi.org/10.2140/pjm.1962.12.337)
- [Samuel Eilenberg, Norman Steenrod, Foundations of Algebraic Topology, Princeton University Press (1952), section III.10 (uniqueness for ordinary theories on finite complexes)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/eilestee.pdf)

### Compactly supported cohomology restores Poincaré duality on open manifolds

**Remember:** Taking the direct limit of H<sup>k</sup>(M, M ∖ K) over compact K restores Poincaré duality H<sup>k</sup><sub>c</sub>(M) ≅ H<sub>n−k</sub>(M) without compactness.

*Makes the theorem clean to state or prove.* Rank \#4715. MSC 55N10 (Singular homology and cohomology theory), 55M05, 57N65. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a manifold M, compactly supported cohomology Hᵏ<sub>c</sub>(M) is the direct limit of Hᵏ(M, M ∖ K) over compact subsets K, ordered by inclusion. It keeps only the classes that vanish away from some compact set.

**Problem.** For an oriented n-manifold M without boundary, compact or not, Hᵏ<sub>c</sub>(M) is isomorphic to Hₙ₋ₖ(M).

**How the definition helps.** A noncompact M has no fundamental class, only one in Hₙ(M, M ∖ K) for each compact K (our own). Capping with these classes defines the duality map exactly on the limit over K (our own). For n &gt; 0, ordinary Hⁿ(ℝⁿ) is zero, but Hⁿ<sub>c</sub>(ℝⁿ) = ℤ matches H₀(ℝⁿ) = ℤ (our own).

**Wikipedia:** [Poincaré duality](https://en.wikipedia.org/wiki/Poincar%C3%A9_duality). It says: “In the case where an oriented manifold is not compact, one has to replace homology by Borel–Moore homology”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Intersection homology restores Poincaré duality on singular spaces

**Remember:** Bounding how chains meet codimension-k strata by a perversity p(k) restores Poincaré duality on singular pseudomanifolds.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9966. MSC 55N33 (Intersection homology and cohomology in algebraic topology), 14F43, 14F08. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a stratified PL pseudomanifold, a perversity p gives an integer p(k) for each singular codimension k. Intersection homology is the homology of the i-chains that meet each codimension-k stratum in dimension at most i − k + p(k). The boundary of such a chain must obey the same bound with i − 1 in place of i.

**Problem.** For complementary perversities p + q = t on a compact oriented pseudomanifold X, intersection homology satisfies Poincaré duality IH<sup>p</sup><sub>i</sub>(X; ℚ) ≅ IH<sup>q</sup><sub>n−i</sub>(X; ℚ).

**How the definition helps.** Complementary perversities satisfy p(k) + q(k) = k − 2, which matches the two incidence bounds in the Goresky–MacPherson duality theorem (our own). Complex strata have even real codimension, where the two middle perversities agree, so middle perversity is its own complement (our own).

**nLab:** [intersection cohomology](https://ncatlab.org/nlab/show/intersection+cohomology), [perverse sheaf](https://ncatlab.org/nlab/show/perverse+sheaf). It says: “While for smooth manifolds there is a Poincaré duality relating singular homology and singular cohomology, this fails for singular spaces.”

**Sources:**

- [Mark Goresky, Robert MacPherson, Intersection homology theory, Topology 19 (1980) 135–162](https://doi.org/10.1016/0040-9383(80)90003-8)
- [Robert MacPherson, Intersection homology and perverse sheaves, lecture notes (1990)](https://faculty.tcu.edu/gfriedman/notes/ih.pdf)

### Viewing equivariant cohomology as an H<sup>\*</sup>(BT)-module enables localization

**Remember:** Treating H<sup>\*</sup><sub>T</sub>(M; ℚ) as an H<sup>\*</sup>(BT)-module lets inverting weights localize global invariants straight to fixed points.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11800. MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 53D20. arXiv math.AT, math.SG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a torus T, rational equivariant cohomology is a module over the polynomial ring H(BT), the equivariant cohomology of a point. This lets one discard torsion, the classes killed by some nonzero polynomial.

**Problem.** Let a torus act on a compact manifold M with fixed point set F. Restriction from M to F has torsion kernel and cokernel, so it becomes an isomorphism after inverting the nonzero polynomials.

**How the definition helps.** The statement needs a coefficient ring that can be localized, and ordinary cohomology offers nothing to invert (our own). Away from F every stabilizer is a proper subgroup, and there are finitely many, so one nonzero polynomial kills the equivariant cohomology there (our own). Integrating the inverse map gives the Atiyah–Bott–Berline–Vergne formula (our own).

**Wikipedia:** [Localization formula for equivariant cohomology](https://en.wikipedia.org/wiki/Localization_formula_for_equivariant_cohomology). It says: “The localization theorem states that the equivariant cohomology can be recovered, up to torsion elements, from the equivariant cohomology of the fixed point subset.”

**Sources:**

- [M. F. Atiyah and R. Bott, The moment map and equivariant cohomology, Topology 23 (1984) 1–28](https://doi.org/10.1016/0040-9383(84)90021-1)

### Locally zero cochains define Alexander–Spanier cohomology without open covers

**Remember:** Functions X<sup>p+1</sup> → G modulo locally zero ones give taut cohomology matching Čech without choosing covers.

*True by definition.* Rank \#8221. MSC 55N35 (Other homology theories in algebraic topology), 55N05. arXiv math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** An Alexander–Spanier p-cochain on X is a function φ: X<sup>p+1</sup> → G with alternating coboundary dφ; φ is locally zero if some open cover {U} of X satisfies φ\|\_{U<sup>p+1</sup>} = 0 for all U. Alexander–Spanier cohomology is the cohomology of the quotient complex of cochains modulo locally zero cochains.

**Problem.** Alexander–Spanier cohomology is taut (every closed subspace of a paracompact Hausdorff space has cohomology equal to the direct limit over its neighborhoods) and agrees canonically with Čech and sheaf cohomology on paracompact Hausdorff spaces.

**How the definition helps.** Quotienting out functions that vanish on some open neighborhood of the diagonal builds open-cover refinement directly into the cochain group, avoiding choices of covers or nerves (our own). The hard work goes into verifying excision and constructing the canonical comparison isomorphism with sheaf cohomology.

**Wikipedia:** [Alexander–Spanier cohomology](https://en.wikipedia.org/wiki/Alexander%E2%80%93Spanier_cohomology). It says: “An element φ ∈ C<sup>p</sup>(X) is said to be locally zero if there is a covering {U} of X by open sets such that φ vanishes on any (p + 1)-tuple of X which lies in some element of {U} (i.e. φ vanishes on ⋃\_{U∈{U}} U<sup>p+1</sup>).”

**Sources:**

- Spanier, Algebraic Topology (1966), Ch. 6

### Steenrod homology restores exactness and Alexander duality on compact metric spaces

**Remember:** Defining homology via regular cycles (or derived lim<sup>1</sup> corrections) fixes Čech's broken exactness on wild compacta.

*Rules out counterexamples. Confidence: medium.* Rank \#12176. MSC 55N07 (Steenrod-Sitnikov homologies), 55N05. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Steenrod homology H\_\*<sup>St</sup>(X) of a compact metric space X is defined from regular cycles — infinite simplicial chains on nerves whose simplex diameters shrink to zero — and is characterized by the Eilenberg–Steenrod axioms together with relative homeomorphism invariance and the cluster axiom (our own).

**Problem.** Unlike Čech homology (which fails exactness because inverse limits are not right exact), Steenrod homology satisfies the long exact sequence of every compact pair and satisfies Alexander duality H̃<sub>k</sub><sup>St</sup>(X) ≅ H̃<sup>n−k−1</sup>(S<sup>n</sup> ∖ X) for every compact subset X ⊂ S<sup>n</sup>.

**How the definition helps.** Retaining explicit chain-level bounding data across shrinking meshes keeps the lim<sup>1</sup> term that naive Čech homology drops, restoring exactness on wild spaces like the solenoid (our own). The hard work goes into Milnor's uniqueness proof and relating H\_\*<sup>St</sup>(X) to the Spanier–Whitehead dual of Čech cohomology.

**Wikipedia:** [Steenrod homology](https://en.wikipedia.org/wiki/Steenrod_homology). It says: “In algebraic topology, Steenrod homology is a homology theory for compact metric spaces introduced by Norman Steenrod (1940, 1941), based on regular cycles.”

**Sources:**

- Milnor, On the Steenrod homology theory (1961/1995)

### Interleaving distance equals barcode bottleneck distance in TDA

**Remember:** Infimal ε-shifts between persistence modules equal barcode bottleneck distance, proving algebraic stability of persistence.

*Makes the theorem clean to state or prove.* Rank \#11530. MSC 55N31 (Persistent homology and applications, topological data analysis). arXiv math.AT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Persistence modules V and W are ε-interleaved if natural maps V(t) → W(t + ε) and W(t) → V(t + ε) compose to the structure maps from t to t + 2ε. Interleaving distance is the infimum of such ε, and bottleneck distance is the infimum of ε for which the barcodes have an ε-matching. An ε-matching moves matched endpoints by at most ε and leaves unmatched only intervals of length at most 2ε.

**Problem.** For real-indexed pointwise finite-dimensional persistence modules over a field, interleaving distance equals bottleneck distance between their barcodes.

**How the definition helps.** Both distances measure a shift of ε in the parameter (our own). The algebraic stability theorem bounds bottleneck distance by interleaving distance, and an ε-matching of interval summands builds an ε-interleaving for the reverse bound (our own).

**Paper or page:** [Intrinsic Bottleneck Distance for Merge Trees](https://arxiv.org/abs/2509.02755). It says: “Then the bottleneck distance between the barcode B arising from V and the barcode B′ of W is equal to the value inf{ε ≥ 0: V and W are ε-interleaved}.”

**Sources:**

- [Intrinsic Bottleneck Distance for Merge Trees, arXiv:2509.02755 (2025)](https://arxiv.org/abs/2509.02755)
- [Ulrich Bauer, Michael Lesnick, Induced matchings of barcodes and the algebraic stability of persistence, Proc. 30th Symposium on Computational Geometry (2014) 355–364](https://doi.org/10.1145/2582112.2582168)
- [Frédéric Chazal, David Cohen-Steiner, Marc Glisse, Leonidas Guibas, Steve Oudot, Proximity of persistence modules and their diagrams, Proc. 25th Symposium on Computational Geometry (2009) 237–246](https://doi.org/10.1145/1542362.1542407)

### Ω-spectra stabilize homotopy in all integer degrees and represent cohomology

**Remember:** Spaces E<sub>k</sub> with E<sub>k</sub> ≃ ΩE<sub>k+1</sub> stabilize π<sub>n</sub>(E) = π<sub>n+k</sub>(E<sub>k</sub>) and represent generalized cohomology.

*True by definition.* Rank \#1998. MSC 55P42 (Stable homotopy theory, spectra), 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A spectrum E consists of pointed spaces E<sub>k</sub> with structure maps ΣE<sub>k</sub> → E<sub>k+1</sub>, and homotopy groups π<sub>n</sub>(E) = colim<sub>k</sub> π<sub>n+k</sub>(E<sub>k</sub>). It is an Ω-spectrum when every adjoint map E<sub>k</sub> → ΩE<sub>k+1</sub> is a weak homotopy equivalence.

**Problem.** For an Ω-spectrum E, π<sub>n</sub>(E) ≅ π<sub>n+k</sub>(E<sub>k</sub>) holds for every k without passing to a limit, and E<sup>n</sup>(X) = \[X, E<sub>n</sub>\] defines a generalized cohomology theory with automatic suspension isomorphisms.

**How the definition helps.** For an Ω-spectrum the map πₘ(Eₖ) → πₘ₊₁(Eₖ₊₁) is the map that Eₖ → ΩEₖ₊₁ induces on πₘ, followed by the isomorphism πₘ(ΩEₖ₊₁) ≅ πₘ₊₁(Eₖ₊₁). The first map is a bijection by the definition of an Ω-spectrum (our own account). The work is to build Ω-spectra. For complex K-theory, Bott periodicity gives the weak homotopy equivalence ℤ × BU → ΩU. The other map, U → Ω(ℤ × BU), needs no Bott periodicity: the loops lie in one component BU, and ΩBU ≃ U holds for every classifying space of a group (our own).

**Wikipedia:** [Spectrum (topology)](https://en.wikipedia.org/wiki/Spectrum_%28topology%29). It says: “Given a spectrum E define the homotopy group πₙ(E) as the colimit πₙ(E) = lim<sub>→k</sub> πₙ₊ₖ(Eₖ) … A spectrum is said to be connective if its πₖ are zero for negative k.”

**Sources:**

- [G. W. Whitehead, Generalized homology theories, Transactions of the American Mathematical Society 102 (1962) 227–283](https://doi.org/10.1090/S0002-9947-1962-0137117-6)

### Eilenberg–MacLane spaces K(G, n) isolate one homotopy group and classify cohomology

**Remember:** Concentrating all homotopy in π<sub>n</sub> = G builds K(G, n), unique up to homotopy with ΩK(G, n) ≃ K(G, n − 1).

*True by definition.* Rank \#1812. MSC 55P20 (Eilenberg-Mac Lane spaces), 55P35. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An Eilenberg–MacLane space K(G, n) is a path-connected CW complex with π<sub>n</sub>(K(G, n)) ≅ G and π<sub>k</sub>(K(G, n)) = 0 for all k ≠ n.

**Problem.** Every K(G, n) is unique up to homotopy equivalence, satisfies ΩK(G, n) ≃ K(G, n − 1), and represents singular cohomology H<sup>n</sup>(X; G) ≅ \[X, K(G, n)\] on CW complexes.

**How the definition helps.** The first claim is the definition and one fact: a map Sᵏ → ΩX that respects base points is the same as such a map Sᵏ⁺¹ → X. So πₖ(ΩX) ≅ πₖ₊₁(X) for k ≥ 0, and the one nonzero group moves down one degree (our own account). The work is in the other two claims. To build a K(G, n), take one n-sphere for each generator of G, attach (n + 1)-cells for the relations, and then attach higher cells to kill the higher homotopy groups. For uniqueness, one maps this complex, cell by cell, to any other CW complex of type K(G, n) by a map that is an isomorphism on πₙ. By Whitehead's theorem, a map of connected CW complexes that is an isomorphism on all homotopy groups is a homotopy equivalence (our own summary of Hatcher's proof).

**Wikipedia:** [Eilenberg–MacLane space](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93MacLane_space). It says: “Assuming that G is abelian in the case that n &gt; 1, Eilenberg–MacLane spaces of type K(G,n) always exist, and are all weak homotopy equivalent. … Since taking the loop space lowers the homotopy groups by one slot, we have a canonical homotopy equivalence K(G,n) ≃ ΩK(G,n+1), …”

**Sources:**

- [S. Eilenberg and S. MacLane, Relations between homology and homotopy groups of spaces, Annals of Mathematics 46 (1945) 480–509](https://doi.org/10.2307/1969165)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Brown representability needs connected pointed CW complexes

**Remember:** On connected pointed CW complexes, a functor turning wedges to products and pushouts to pullbacks is representable.

*Makes the theorem clean to state or prove.* Rank \#1287. MSC 55P65 (Homotopy functors in algebraic topology), 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A Brown functor is a contravariant functor from the homotopy category of connected pointed CW complexes to pointed sets that turns arbitrary wedges into products. On every homotopy pushout, two elements that agree on the common part must both come from one element on the pushout.

**Problem.** Brown representability says that every Brown functor is representable: F is \[−, Y\], the homotopy classes of maps into some space Y. In particular, a spectrum represents every additive reduced generalized cohomology theory.

**How the definition helps.** Brown builds Y cell by cell: the wedge condition handles each batch of cells, and the pushout condition glues them on (our own explanation). The construction needs connected pointed CW complexes, and the theorem fails for pointed non-connected or for unpointed spaces. Applying the theorem in each degree of a reduced cohomology theory gives spaces linked by loop equivalences, a spectrum (our own explanation).

**nLab:** [Brown representability theorem](https://ncatlab.org/nlab/show/Brown+representability+theorem). It says: “In particular, there is no Brown representability theorem for functors from the homotopy category of pointed not-necessarily-connected spaces to pointed sets, or for functors from the homotopy category of unpointed spaces to sets.”

**Sources:**

- [Edgar H. Brown, Cohomology theories, Annals of Mathematics 75 (1962) 467–484](https://doi.org/10.2307/1970209)
- [Peter Freyd, Alex Heller, Splitting homotopy idempotents II, J. Pure Appl. Algebra 89 (1993) 93–106](https://doi.org/10.1016/0022-4049(93)90088-b)
- [J. F. Adams, A variant of E. H. Brown's representability theorem, Topology 10 (1971) 185–198](https://doi.org/10.1016/0040-9383(71)90003-6)

### Homology equivalences between simply connected CW complexes are homotopy equivalences

**Remember:** With π<sub>1</sub> = 0, relative Hurewicz turns H\_\*(C<sub>f</sub>) = 0 into π\_\*(f) bijections, triggering Whitehead's theorem.

*Makes the theorem clean to state or prove.* Rank \#4809. MSC 55P10 (Homotopy equivalences in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A map f : X → Y is a homology equivalence if the induced map f<sub>\*</sub> : Hₙ(X) → Hₙ(Y) on homology with integer coefficients is an isomorphism for every n ≥ 0. A space X is acyclic if it is not empty and the map from X to a point is a homology equivalence: H₀(X) ≅ ℤ and Hₙ(X) = 0 for n ≥ 1. A homotopy equivalence is a map with an inverse up to homotopy (deformation of maps); it is always a homology equivalence.

**Problem.** Let X and Y be simply connected CW complexes (spaces built from cells): path-connected, with trivial fundamental group. Then every homology equivalence f : X → Y is a homotopy equivalence. So a simply connected acyclic CW complex is contractible. The condition that the spaces are simply connected is needed. Attach two 2-cells to a wedge of two circles a and b along the words a⁵b⁻³ and b³(ab)⁻². The result is acyclic, and its fundamental group, the binary icosahedral group, has order 120. So it is not contractible. A map is needed too: ℂP² and S² ∨ S⁴ have isomorphic homology groups, but their cohomology rings differ, so no map between them is a homology equivalence.

**How the definition helps.** Homology can be computed from cells, so the theorem gives a test that one can carry out. For the proof, one may take f to be the inclusion of a subcomplex, so the relative homology groups Hₙ(Y, X) vanish. Since X and Y are simply connected, the relative Hurewicz theorem shows, one degree at a time, that the relative homotopy groups πₙ(Y, X) vanish. So f is an isomorphism on all homotopy groups, and Whitehead's theorem makes it a homotopy equivalence (our own summary of Hatcher's proof). In the example, the exponent sums (5, −3) and (−2, 1) of the words have determinant −1, so H₁ = H₂ = 0 (our own).

**Wikipedia:** [Whitehead theorem](https://en.wikipedia.org/wiki/Whitehead_theorem), [Acyclic space](https://en.wikipedia.org/wiki/Acyclic_space). It says: “Combining this with the Hurewicz theorem yields a useful corollary: a continuous map f : X → Y between simply connected CW complexes that induces an isomorphism on all integral homology groups is a homotopy equivalence. … For example, the punctured Poincaré homology sphere is an acyclic, 3-dimensional manifold which is not contractible.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the American Mathematical Society 55 (1949) 213–245](https://doi.org/10.1090/S0002-9904-1949-09175-9)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Modules over the Eilenberg–MacLane ring spectrum HR are chain complexes

**Remember:** Lifting a ring R to its spectrum HR identifies HR-module spectra with unbounded chain complexes over R.

*Makes the theorem clean to state or prove.* Rank \#1939. MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 18G80, 13D09. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a ring R, the Eilenberg–MacLane ring spectrum HR has π₀HR = R and no other homotopy groups. A left HR-module is a spectrum M with a unital, coherently associative action HR ∧ M → M.

**Problem.** For every ring R, HR-module spectra and unbounded chain complexes of R-modules have Quillen equivalent model structures. So the homotopy category of HR-modules is the derived category D(R).

**How the definition helps.** Both theories are stable and generated by one free module whose derived endomorphisms have homotopy only in degree zero, equal to Rᵒᵖ for left modules (our own). The Schwede–Shipley Morita theorem then identifies the two module theories (our own).

**nLab:** [stable Dold-Kan correspondence](https://ncatlab.org/nlab/show/stable+Dold-Kan+correspondence). It says: “For R any ring (or ringoid, even) there is a Quillen equivalence H R ModSpectra ≃ Ch<sub>•</sub>(R Mod) between a model category of H R-module spectra over the Eilenberg-MacLane spectrum H R and the model structure on unbounded chain complexes”

**Sources:**

- [Stefan Schwede and Brooke Shipley, Stable model categories are categories of modules, Topology 42 (2003) 103–153](https://doi.org/10.1016/S0040-9383(02)00006-X)
- [Brooke Shipley, HZ-algebra spectra are differential graded algebras, American Journal of Mathematics 129 (2007) 351–379](https://doi.org/10.1353/ajm.2007.0014)

### Weak homotopy equivalences induce bijections on maps from CW complexes

**Remember:** A map inducing bijections on π<sub>0</sub> and all π<sub>n</sub> induces bijections \[Z, X\] → \[Z, Y\] for every CW complex Z.

*True by definition. Confidence: medium.* Rank \#6205. MSC 55P10 (Homotopy equivalences in algebraic topology), 55Q05. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A continuous map f : X → Y is a weak homotopy equivalence if it induces a bijection π<sub>0</sub>(X) → π<sub>0</sub>(Y) and isomorphisms π<sub>n</sub>(X, x) → π<sub>n</sub>(Y, f(x)) for every basepoint x and all n ≥ 1.

**Problem.** A weak homotopy equivalence f : X → Y induces bijections \[Z, X\] → \[Z, Y\] for every CW complex Z, and is a homotopy equivalence when X and Y are CW complexes (Whitehead's theorem).

**How the definition helps.** The definition tests f on spheres, and a CW complex is made of discs glued along spheres. So the test passes to K one cell at a time. One first replaces Y by the mapping cylinder of f, which makes f an inclusion. The long exact sequence of homotopy groups of the pair (Y, X) then shows that every map of a disc into Y with boundary in X deforms into X with the boundary fixed. Cell by cell, this deforms each map K → Y into X, and each homotopy between maps into X as well (our own account, after Hatcher's proof). The work is this cell by cell step. The theorem gives no map back from Y to X. Whitehead's theorem gives one when X and Y are CW complexes.

**Wikipedia:** [Whitehead theorem](https://en.wikipedia.org/wiki/Whitehead_theorem). It says: “For example, the Warsaw circle, a compact subset of the plane, has all homotopy groups zero, but the map from the Warsaw circle to a single point is not a homotopy equivalence.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Aspherical CW complexes have contractible universal covers and π<sub>1</sub> fixes their type

**Remember:** Vanishing π<sub>n</sub> for n ≥ 2 makes the universal cover weakly contractible, so π<sub>1</sub> alone determines homotopy type.

*True by definition.* Rank \#4937. MSC 55P20 (Eilenberg-Mac Lane spaces), 57M10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The homotopy group πₙ(X) of a space X with a base point is the set of maps Sⁿ → X that respect base points, up to homotopy (deformation). A path-connected space X is aspherical if πₙ(X) = 0 for every n ≥ 2. A CW complex is a space built from cells. The universal cover of a connected CW complex X is a simply connected space (path-connected, with trivial π₁) with a covering map to X: each point of X has an open neighbourhood U whose preimage is a disjoint union of copies of U.

**Problem.** A connected CW complex is aspherical exactly when its universal cover is contractible. So the torus Tⁿ, which ℝⁿ covers, is aspherical, and so is every closed surface other than S² and ℝP², since ℝ² covers it. Let X be a connected CW complex with a 0-cell x₀, and let Y be an aspherical connected CW complex. Then every homomorphism π₁(X, x₀) → π₁(Y, y₀) is induced by a map (X, x₀) → (Y, y₀), and this map is unique up to homotopy that fixes x₀. So aspherical CW complexes with isomorphic fundamental groups are homotopy equivalent.

**How the definition helps.** A covering map induces isomorphisms on πₙ for n ≥ 2, because maps and homotopies of spheres of dimension n ≥ 2 lift to the cover. So X is aspherical exactly when all homotopy groups of its universal cover vanish. Whitehead's theorem, which carries the work, makes such a cover contractible. The map into Y is built cell by cell. The homomorphism says where the 1-cells go. Each 2-cell extends, because its boundary loop is trivial in π₁(X) and so goes to a trivial loop. Each cell of dimension n + 1 ≥ 3 extends because πₙ(Y) = 0, which is the definition (our own summary of Hatcher's proof).

**Wikipedia:** [Aspherical space](https://en.wikipedia.org/wiki/Aspherical_space). It says: “If one works with CW complexes, one can reformulate this condition: an aspherical CW complex is a CW complex whose universal cover is contractible. Indeed, contractibility of a universal cover is the same, by Whitehead's theorem, as asphericality of it.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Quillen's plus construction kills a perfect π<sub>1</sub> subgroup while preserving homology

**Remember:** Killing a perfect normal subgroup P ◁ π<sub>1</sub>(X) via 2- and 3-cells preserves H\_\*(X) and defines K<sub>n</sub>(R) = π<sub>n</sub>(BGL(R)<sup>+</sup>).

*Makes the theorem clean to state or prove.* Rank \#2620. MSC 55P15 (Classification of homotopy type), 19D06. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a connected CW complex X and a perfect normal subgroup P = \[P, P\] of π<sub>1</sub>(X), Quillen's plus construction is an acyclic map f: X → X<sup>+</sup> inducing an isomorphism on all homology with local coefficients from π<sub>1</sub>(X)/P and having ker(π<sub>1</sub>(f)) = P.

**Problem.** X<sup>+</sup> exists uniquely up to homotopy equivalence (universal for maps into spaces where P maps trivially), and applying it to BGL(R) defines Quillen's higher algebraic K-groups K<sub>n</sub>(R) = π<sub>n</sub>(BGL(R)<sup>+</sup>) for all n ≥ 1.

**How the definition helps.** Requiring P to be perfect means attaching 2-cells to kill P creates only spherical H<sub>2</sub> classes that 3-cells can immediately cancel, leaving homology completely unchanged while abelianizing π<sub>1</sub> (our own). The hard work goes into verifying that X<sup>+</sup> is an infinite loop space when applied to BGL(R).

**Wikipedia:** [Plus construction](https://en.wikipedia.org/wiki/Plus_construction). It says: “Explicitly, if X is a based connected CW complex and P is a perfect normal subgroup of π<sub>1</sub>(X) then a map f: X → Y is called a +-construction relative to P if f induces an isomorphism on homology, and P is the kernel of π<sub>1</sub>(X) → π<sub>1</sub>(Y).”

**Sources:**

- Quillen, Cohomology of groups, ICM Nice (1970)

### Every space admits a CW approximation unique up to homotopy equivalence

**Remember:** Inductively attaching cells to kill π\_\* kernels builds a CW weak equivalent unique up to homotopy.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6394. MSC 55P10 (Homotopy equivalences in algebraic topology), 57Q05, 55P15. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A CW complex is a space built by gluing discs along their boundary spheres, in order of dimension. The homotopy group πₙ(X, x) is the set of homotopy classes of maps Sⁿ → X that send the base point to x. A map f : Z → X is a weak homotopy equivalence if it induces a bijection on path components and a bijection πₙ(Z, z) → πₙ(X, f(z)) for every n ≥ 1 and every point z. A CW approximation of X is a weak homotopy equivalence f : Z → X from a CW complex Z.

**Problem.** Every space X has a CW approximation. If f : Z → X and g : W → X are two CW approximations, there is a homotopy equivalence h : Z → W with g ∘ h homotopic to f. For example, the Cantor set with the discrete topology is a CW approximation of the Cantor set, by the identity map, and this map is not a homotopy equivalence.

**How the definition helps.** The definition asks only for what maps of spheres detect. To build Z, start with one point for each path component of X and attach cells in order of dimension. Some (n + 1)-cells kill the kernel of πₙ(Z) → πₙ(X); others, attached by constant maps, make the map on πₙ₊₁ surjective. For uniqueness, a weak homotopy equivalence W → X induces a bijection on homotopy classes of maps from every CW complex. So there is a map h : Z → W with g ∘ h homotopic to f. Then h is a weak homotopy equivalence of CW complexes, and Whitehead's theorem makes it a homotopy equivalence (our own account, after Hatcher). The work is in these two theorems. In the Cantor set every path is constant, so the identity map from the discrete set is a weak homotopy equivalence. It has no homotopy inverse. A map from the compact Cantor set to a discrete space has finite image, and homotopic maps into a discrete space are equal (our own).

**Wikipedia:** [Cellular approximation theorem](https://en.wikipedia.org/wiki/Cellular_approximation_theorem), [Weak equivalence (homotopy theory)](https://en.wikipedia.org/wiki/Weak_equivalence_%28homotopy_theory%29). It says: “For every space X one can construct a CW complex Z and a weak homotopy equivalence f : Z → X that is called a CW approximation to X.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Eckmann–Hilton duality reverses arrows to pair cofibrations with fibrations

**Remember:** Reversing arrows in homotopy diagrams pairs Σ with Ω, cofibers with fibers, and Postnikov towers with Whitehead towers.

*Makes the theorem clean to state or prove.* Rank \#9694. MSC 55P30 (Eckmann-Hilton duality), 55P05, 55R05. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Eckmann–Hilton duality is the heuristic and structural correspondence in pointed homotopy theory obtained by reversing arrows in universal diagrams: exchanging coproducts (wedges) with products, pushouts (cofibers) with pullbacks (fibers), suspensions Σ with loops Ω, and K(G, n) with Moore spaces M(G, n).

**Problem.** Dualizing any cellular/cofiber construction produces a fibration counterpart — pairing homology with cohomology, homotopy groups with cohomotopy sets, Whitehead towers with Postnikov towers, and co-H-spaces with H-spaces.

**How the definition helps.** Expressing topological constructions via arrow diagrams rather than point-set formulas reveals mirror-image theorems and exact sequences automatically, even though Top is not literally self-dual (our own). The hard work goes into proving each dual statement separately where exactness or connectivity hypotheses diverge.

**Wikipedia:** [Eckmann–Hilton duality](https://en.wikipedia.org/wiki/Eckmann%E2%80%93Hilton_duality). It says: “Eckmann–Hilton duality in its most basic form, consists of taking a given diagram for a particular concept and reversing the direction of all arrows, much as in category theory with the idea of the opposite category.”

**Sources:**

- Eckmann &amp; Hilton, Group-like structures in general categories, Math. Ann. (1962)

### The James reduced product models ΩΣX as the free topological monoid on X

**Remember:** Taking words in X with basepoint e deleted builds J(X) ≃ ΩΣX, splitting ΣΩΣX into smash powers ⋁ ΣX<sup>∧k</sup>.

*True by definition.* Rank \#9214. MSC 55P35 (Loop spaces), 55P40. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For a pointed space (X, e), the James reduced product J(X) is the quotient of ∐<sub>n≥0</sub> X<sup>n</sup> obtained by deleting any coordinate equal to the basepoint e; it is the free topological monoid generated by X with identity e.

**Problem.** For any connected CW complex X, J(X) is homotopy equivalent to ΩΣX, so the cellular homology of ΩΣX is the tensor algebra T(H̃\_\*(X)) and ΣΩΣX splits as ⋁<sub>k≥1</sub> Σ(X<sup>∧k</sup>) (the James splitting).

**How the definition helps.** Replacing the infinite-dimensional loop space ΩΣX by an explicit filtered CW complex of finite words turns loop concatenation into word juxtaposition and gives a cellular filtration whose quotients are smash powers X<sup>∧k</sup> (our own). The hard work goes into proving the canonical map J(X) → ΩΣX is a weak equivalence via quasifibrations.

**Wikipedia:** [James reduced product](https://en.wikipedia.org/wiki/James_reduced_product). It says: “the James reduced product or James construction J(X) of a topological space X with given basepoint e is the quotient of the disjoint union of all powers X, X<sup>2</sup>, X<sup>3</sup>, ... obtained by identifying points (x<sub>1</sub>,...,x<sub>k−1</sub>,e,x<sub>k+1</sub>,...,x<sub>n</sub>) with (x<sub>1</sub>,...,x<sub>k−1</sub>, x<sub>k+1</sub>,...,x<sub>n</sub>). ... For a connected CW complex X, the James reduced product J(X) has the same homotopy type as ΩΣX.”

**Sources:**

- James, Reduced product spaces, Ann. of Math. (1955)

### Freudenthal suspension stabilizes homotopy groups and proves π<sub>n</sub>(S<sup>n</sup>) ≅ ℤ

**Remember:** Suspension E : π<sub>k</sub>(X) → π<sub>k+1</sub>(ΣX) is an isomorphism for k &lt; 2n − 1 on (n − 1)-connected CW complexes.

*Makes the theorem clean to state or prove.* Rank \#8423. MSC 55P40 (Suspensions), 55Q40. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The suspension homomorphism E : π<sub>k</sub>(X) → π<sub>k+1</sub>(ΣX) sends the homotopy class of f : S<sup>k</sup> → X to that of Σf : S<sup>k+1</sup> → ΣX.

**Problem.** For an (n − 1)-connected CW complex X, E is an isomorphism for k &lt; 2n − 1 and surjective for k = 2n − 1; in particular π<sub>n</sub>(S<sup>n</sup>) ≅ ℤ for all n ≥ 1.

**How the definition helps.** Since E is defined on maps, it sends the identity of Sⁿ to the identity of Sⁿ⁺¹. The sphere Sⁿ is (n − 1)-connected. So E : πₙ(Sⁿ) → πₙ₊₁(Sⁿ⁺¹) is onto for n = 1 and an isomorphism for n ≥ 2. Since π₁(S¹) ≅ ℤ, the group π₂(S²) is cyclic and generated by the identity. The degree, the integer by which a map multiplies H₂(S²) ≅ ℤ, sends the identity to 1, so π₂(S²) ≅ ℤ (our own account of the corollary). The work is the theorem itself, which the quoted article derives from the homotopy excision theorem. The quoted statement starts from an n-connected space, so its bounds read k ≤ 2n and k = 2n + 1.

**Wikipedia:** [Freudenthal suspension theorem](https://en.wikipedia.org/wiki/Freudenthal_suspension_theorem). It says: “The theorem is a corollary of the homotopy excision theorem. … The suspension theorem then states that the induced map on homotopy groups is an isomorphism if k ≤ 2n and an epimorphism if k = 2n + 1.”

**Sources:**

- [H. Freudenthal, Über die Klassen der Sphärenabbildungen I. Große Dimensionen, Compositio Mathematica 5 (1938) 299–314](http://www.numdam.org/item?id=CM_1938__5__299_0)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Spanier–Whitehead duality is monoidal duality in the stable category

**Remember:** Pairing spectra X and D via D ∧ X → S and S → X ∧ D turns Alexander duality into a formal monoidal identity.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6644. MSC 55P25 (Spanier-Whitehead duality), 55P42. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a symmetric monoidal category, a dual of X is an object D with maps D ⊗ X → 1 and 1 → X ⊗ D whose two zigzag composites are the identities of X and D. Spanier–Whitehead duality is this duality for the smash product of spectra, with the sphere spectrum as unit. The trace of a map is coevaluation, then the map with a swap of factors, then evaluation (our own).

**Problem.** Atiyah duality identifies the S-dual of Σ∞₊X for a closed smooth manifold X with the Thom spectrum of its stable normal bundle. The trace of the identity on Σ∞₊X equals the Euler characteristic of X.

**How the definition helps.** The definition needs only the smash product, so a dual and the trace of the identity make sense for every spectrum that has a dual. Atiyah duality embeds X in a sphere and identifies the dual of Σ∞₊X with the Thom spectrum of the stable normal bundle (our own). The trace of the identity is then a map from the sphere spectrum to itself, and the Lefschetz trace formula gives its degree as the Euler characteristic of X (our own).

**nLab:** [Spanier-Whitehead duality](https://ncatlab.org/nlab/show/Spanier-Whitehead+duality). It says: “Using this one shows that the trace on the identity on Σ<sup>∞</sup>₊X -- its categorical dimension -- is the Euler characteristic of X.”

**Sources:**

- [Albrecht Dold, Dieter Puppe, Duality, trace and transfer, Proceedings of the Steklov Institute of Mathematics 1984, issue 4 (translation of Trudy Mat. Inst. Steklov 154 (1983)); earlier version in Proc. Int. Conf. Geometric Topology, Warsaw 1978, PWN (1980) 81–102](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/doldpup2.pdf)
- [Edwin H. Spanier, J. H. C. Whitehead, Duality in homotopy theory, Mathematika 2 (1955) 56–80](https://doi.org/10.1112/S002557930000070X)

### Whitehead towers kill bottom homotopy groups dual to Postnikov towers

**Remember:** Taking successive homotopy fibers over K(π<sub>n</sub>, n) kills π<sub>k</sub> for k &lt; n so Hurewicz reads off each next homotopy group.

*True by definition.* Rank \#6273. MSC 55P15 (Classification of homotopy type), 55S45. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The Whitehead tower of a connected space X is a tower of fibrations ⋯ → X⟨n+1⟩ → X⟨n⟩ → ⋯ → X where each X⟨n⟩ is (n − 1)-connected, the map X⟨n⟩ → X induces isomorphisms on π<sub>k</sub> for all k ≥ n, and the fiber of X⟨n+1⟩ → X⟨n⟩ is K(π<sub>n</sub>(X), n − 1).

**Problem.** Passing to the n-connective cover X⟨n⟩ makes π<sub>n</sub>(X) isomorphic to H<sub>n</sub>(X⟨n⟩) by Hurewicz, allowing Serre spectral sequence computations of higher homotopy groups of spheres and yielding the string/fivebrane covers of BO.

**How the definition helps.** Iteratively taking homotopy fibers of maps X⟨n⟩ → K(π<sub>n</sub>(X), n) strips off one homotopy group at a time from the bottom, turning higher homotopy into first nonzero homology (our own). The hard work goes into computing the cohomology of Eilenberg–MacLane spaces and the spectral sequence differentials.

**Wikipedia:** [Postnikov system](https://en.wikipedia.org/wiki/Postnikov_system). It says: “There is a similar construction called the Whitehead tower (defined below) where instead of having spaces X<sub>n</sub> with the homotopy type of X for degrees ≤ n, these spaces have null homotopy groups π<sub>k</sub>(X<sub>n</sub>) = 0 for 1 &lt; k &lt; n.”

**Sources:**

- Hatcher, Algebraic Topology (2002), §4.3

### Bousfield completion gives every spectrum an arithmetic fracture square

**Remember:** Gluing rationalization S\_ℚ and profinite completion over their rational overlap recovers any spectrum X.

*Makes the theorem clean to state or prove.* Rank \#6752. MSC 55P60 (Localization and completion in homotopy theory), 55P42. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Rationalization is localization at the rational sphere Sℚ, and profinite completion is the product over all primes p of localizations at the mod-p Moore spectrum S/p. Here localization at E is the universal map from X to a spectrum Z with \[Y, Z\] = 0 whenever E ∧ Y ≃ 0.

**Problem.** For every spectrum X, the square formed by X, its rationalization, its profinite completion and the rationalization of that completion is a homotopy pullback. For spaces the same square needs extra hypotheses, such as nilpotence.

**How the definition helps.** Because both corners are localizations, the square is a pullback once the completion map and its rationalization have the same fibre. That fibre is S(ℚ/ℤ)-acyclic, so it is rational and rationalization leaves it unchanged, for every X (our own outline). The work is Bousfield's theorem that S(ℚ/ℤ)-localization is the product of the p-completions.

**nLab:** [fracture theorem](https://ncatlab.org/nlab/show/fracture+theorem). It says: “the arithmetic fracture theorem says that stable homotopy types (and suitably tame plain homotopy types) canonically decompose into their rationalization and their p-completion for all primes p”

**Sources:**

- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Homotopy pushouts preserve homotopy type under equivalences of inputs

**Remember:** Gluing A and C to the ends of B × \[0, 1\] makes the pushout invariant under replacing A, B, or C by equivalent spaces.

*Rules out counterexamples.* Rank \#11226. MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 55P10, 18A30. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The homotopy pushout (double mapping cylinder) of A ← B → C glues B × \[0, 1\] to A at B × {0} via f and to C at B × {1} via g.

**Problem.** Replacing A, B, and C by homotopy equivalent spaces along commuting maps produces a homotopy equivalent homotopy pushout, unlike ordinary pushouts.

**How the definition helps.** The cylinder replaces both maps by inclusions that homotopies respect. The two ends B × {0, 1} have the homotopy extension property in B × \[0, 1\]: a homotopy on the ends extends over the cylinder as soon as its start does. So the homotopy pushout is a space glued along a subspace with this property, and for such gluings homotopy equivalences of the pieces give a homotopy equivalence of the results. This gluing theorem carries the work (our own account, after tom Dieck). In the example, the homotopy pushout of ∗ ← S¹ → ∗ is S¹ × \[0, 1\] with each end collapsed to a point. This is the suspension of S¹, a sphere S². For the two discs it is two discs joined by a cylinder, again S².

**Wikipedia:** [Homotopy colimit and limit](https://en.wikipedia.org/wiki/Homotopy_colimit_and_limit). It says: “It can be shown that the homotopy pushout does not share the defect of the ordinary pushout: replacing A, B and / or C by a homotopic space, the homotopy pushout will also be homotopic.”

**Sources:**

- [T. tom Dieck, Algebraic Topology, EMS Textbooks in Mathematics, European Mathematical Society, 2008](https://doi.org/10.4171/048)

### Defining cofibers as homotopy pushouts makes the second cofiber a suspension

**Remember:** Pasting two homotopy pushout squares identifies the cofiber of Y → C<sub>f</sub> with ΣX, building Puppe sequences.

*True by definition.* Rank \#7802. MSC 55P40 (Suspensions), 55P05. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a map f : X → Y of pointed spaces, the homotopy cofiber C(f) is the homotopy pushout of Y ← X → ∗. Concretely, attach the cone on X to Y along f.

**Problem.** Let X and Y be well-pointed, meaning that the inclusion of the base point is a cofibration. Then the homotopy cofiber of the inclusion Y → C(f) is homotopy equivalent to the reduced suspension ΣX.

**How the definition helps.** Two homotopy pushout squares placed side by side form a homotopy pushout (our own). Pasting the square for C(f) with the square for the cofiber of Y → C(f) gives a homotopy pushout of ∗ ← X → ∗ (our own). That pointed homotopy pushout is the reduced suspension ΣX.

**nLab:** [mapping cone](https://ncatlab.org/nlab/show/mapping+cone). It says: “to the terminal object is the suspension object”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §4.3, cofibration sequences](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### Dualizable spectra in the stable homotopy category are exactly the finite spectra

**Remember:** Asking for unit and counit maps with the sphere spectrum singles out finite CW spectra as the dualizables.

*Makes the theorem clean to state or prove.* Rank \#7299. MSC 55P42 (Stable homotopy theory, spectra), 55P25, 18G80. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A spectrum X is dualizable when it has a dual DX, with maps DX ∧ X → S and S → X ∧ DX for the sphere spectrum S that satisfy the two triangle identities. It is compact when maps out of it, \[X, −\], turn every wedge of spectra into the direct sum of the groups.

**Problem.** A spectrum is dualizable exactly when it is compact, and exactly when it is finite. A finite spectrum is a desuspension of the suspension spectrum of a finite CW complex.

**How the definition helps.** Duality turns maps out of X into smashing with DX, which commutes with wedges, so dualizable spectra are compact (our own). Finite spectra are dualizable, because the sphere is and duals survive cofibre sequences and retracts (our own). A compact spectrum is a retract of a finite stage of its cell filtration, and such a retract is finite (our own).

**nLab:** [dualizable object](https://ncatlab.org/nlab/show/dualizable+object). It says: “a spectrum is dualizable in the stable homotopy category with its smash product precisely if it is a finite spectrum.”

**Sources:** none listed.

### Minimal Sullivan models read off rational homotopy groups from generators

**Remember:** A free graded-commutative ℚ-DGA with decomposable differential is unique and its degree-n generators dualize π<sub>n</sub>(X) ⊗ ℚ.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#8918. MSC 55P62 (Rational homotopy theory). arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A simply connected minimal Sullivan algebra over ℚ is a free graded-commutative algebra on generators of degree at least 2, with a differential of degree +1 that squares to zero. The differential sends each generator to sums of products of at least two earlier generators, so it has no linear part.

**Problem.** Finite-type simply connected minimal Sullivan algebras classify simply connected rational homotopy types of finite type up to isomorphism. The degree-n generator space is dual to the nth rational homotopy group.

**How the definition helps.** With no linear part in the differential, a quasi-isomorphism between minimal algebras is an isomorphism, so the model is unique and its generators are invariants. Any Sullivan model gives the rational homotopy type, but non-minimal ones are far from unique. The deep part is Sullivan's theorem that these algebras model rational homotopy types.

**nLab:** [Sullivan model](https://ncatlab.org/nlab/show/Sullivan+model). It says: “Conversely, every rational space can be obtained from a dg-algebra and the minimal Sullivan algebras provide convenient representatives that correspond bijectively to rational homotopy types under this correspondence.”

**Sources:**

- [D. Sullivan, Infinitesimal computations in topology, Publications Mathématiques de l'IHÉS 47 (1977)](https://doi.org/10.1007/BF02684341)
- [K. Hess, Rational homotopy theory: a brief introduction, arXiv:math/0604626](https://arxiv.org/abs/math/0604626)

### Orthogonal spectra let naive stable homotopy groups detect stable equivalences

**Remember:** Endowing spectrum levels with continuous O(n)-actions fixes symmetric-spectrum defects so π\_\* detects equivalences.

*Rules out counterexamples.* Rank \#9752. MSC 55P42 (Stable homotopy theory, spectra), 55Q10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orthogonal spectrum is a sequence of based spaces Xₙ with structure maps Xₙ ∧ Sᵐ → Xₙ₊ₘ. Each Xₙ has a continuous action of the orthogonal group O(n), not only of a discrete symmetric group. The structure maps are O(n) × O(m)-equivariant for the block-sum action, respect iteration, and are the identity for m = 0.

**Problem.** A map of orthogonal spectra is a stable equivalence exactly when it is an isomorphism on the naive stable homotopy groups πₙ(X) = colimₖ πₖ₊ₙ(Xₖ). A stable equivalence is a map that becomes an isomorphism in the stable homotopy category.

**How the definition helps.** The quotients O(q)/O(q − n) are Stiefel manifolds that become highly connected as q grows, and this makes the naive groups detect stable equivalences (our own). For symmetric spectra the matching quotients of symmetric groups are discrete (our own). There the map λ from F₁S¹ to F₀S⁰ is a stable equivalence that the naive groups miss (our own).

**nLab:** [symmetric spectrum](https://ncatlab.org/nlab/show/symmetric+spectrum), [orthogonal spectrum](https://ncatlab.org/nlab/show/orthogonal+spectrum), [Model categories of diagram spectra](https://ncatlab.org/nlab/show/Model+categories+of+diagram+spectra), [semistable symmetric spectrum](https://ncatlab.org/nlab/show/semistable+symmetric+spectrum). It says: “Among the various (now) common models for spectra, this issue is unique to symmetric spectra”

**Sources:**

- [M. A. Mandell, J. P. May, S. Schwede, B. Shipley, Model categories of diagram spectra, Proc. London Math. Soc. 82 (2001) 441–512](https://doi.org/10.1112/S0024611501012692)
- [Mark Hovey, Brooke Shipley, Jeff Smith, Symmetric spectra, J. Amer. Math. Soc. 13 (2000) 149–208, arXiv:math/9801077](https://arxiv.org/abs/math/9801077)

### Cogroup objects (co-H-spaces) dualize H-spaces so maps out of ΣX form groups

**Remember:** A comultiplication X → X ∨ X with homotopy counit and coinverse turns \[X, Y\] into a natural group for every target Y.

*True by definition.* Rank \#6292. MSC 55P45 (H-spaces and duals), 55P30. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** In the pointed homotopy category, a co-H-space (cogroup object when coassociative with coinverse) is a pointed space X equipped with a pinch map c: X → X ∨ X whose compositions with both projections to X are homotopic to id<sub>X</sub> (our own).

**Problem.** The pinch map on any suspension ΣA makes ΣA a homotopy cogroup, so \[ΣA, Y\] is naturally a group for every pointed space Y, and every cup product in reduced cohomology of a co-H-space vanishes.

**How the definition helps.** Dualizing the axioms of a group object in the homotopy category automatically equips representable functors \[X, −\] with natural group operations, unifying all spheres S<sup>n</sup> (n ≥ 1) and suspensions under one algebraic law (our own). The hard work goes into classifying co-H-spaces that are not suspensions.

**Wikipedia:** [Group object](https://en.wikipedia.org/wiki/Group_object). It says: “Given a category C with finite coproducts, a cogroup object is an object G of C together with a "comultiplication" m: G → G ⊕ G, a "coidentity" e: G → 0, and a "coinversion" inv: G → G that satisfy the dual versions of the axioms for group objects.”

**Sources:**

- Arkowitz, Introduction to Homotopy Theory (2011), Ch. 2

### Nilpotent spaces localize cleanly at any set of primes

**Remember:** When π<sub>1</sub> is nilpotent and acts nilpotently on all π<sub>n</sub>, a space localizes cleanly at any set of primes via Postnikov towers.

*Makes the theorem clean to state or prove.* Rank \#11149. MSC 55P60 (Localization and completion in homotopy theory). arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix a set T of primes. A nilpotent group is T-local when x ↦ x<sup>q</sup> is a bijection for every prime q outside T. A connected space is nilpotent when π₁ is nilpotent and acts nilpotently on each higher πₙ.

**Problem.** For a nilpotent CW space, three conditions agree: being local for homology equivalences with ℤ localized at T, having T-local homotopy groups, and having T-local integral homology groups. Every such space has a localization, unique up to homotopy, that localizes its homotopy and homology groups.

**How the definition helps.** The Postnikov tower of a nilpotent space refines into layers with abelian fibres (our own). So one can localize the space one abelian layer at a time, and the three tests agree layer by layer (our own explanation). Sullivan's nilpotent localization theorem makes this precise and builds the localization. Outside nilpotent spaces these definitions can differ.

**nLab:** [localization of a space](https://ncatlab.org/nlab/show/localization+of+a+space), [nilpotent topological space](https://ncatlab.org/nlab/show/nilpotent+topological+space). It says: “For non-nilpotent spaces, there are multiple inequivalent definitions of localization”

**Sources:**

- [A. K. Bousfield, D. M. Kan, Homotopy Limits, Completions and Localizations, Lecture Notes in Mathematics 304, Springer (1972)](https://doi.org/10.1007/978-3-540-38117-4)
- [Emmanuel Dror, A generalization of the Whitehead theorem, Symposium on Algebraic Topology, Lecture Notes in Mathematics 249, Springer (1971) 13–22](https://doi.org/10.1007/BFb0060891)

### Testing equivalences on all fixed points gives Elmendorf's theorem

**Remember:** Defining weak G-equivalences by weak equivalences on every H-fixed space models G-spaces as orbit-category presheaves.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10759. MSC 55P91 (Equivariant homotopy theory in algebraic topology), 18N40. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Fix a compact Lie group G. A G-map f is a weak G-equivalence when, for every closed subgroup H, its restriction fᴴ to the points fixed by H is a weak homotopy equivalence. These fixed points Xᴴ are the G-maps from G/H to X, so they form a presheaf on the orbits G/H (our own).

**Problem.** Elmendorf's theorem says that G-equivariant homotopy theory is equivalent to the homotopy theory of presheaves of spaces on the orbit category of G. The orbit category has the spaces G/H as objects.

**How the definition helps.** The fixed-point presheaf lives on the orbit category, and its objectwise weak equivalences are exactly the weak G-equivalences (our own explanation). Elmendorf's theorem supplies the inverse construction up to homotopy.

**nLab:** [Elmendorf's theorem](https://ncatlab.org/nlab/show/Elmendorf%27s+theorem), [fine model structure on topological G-spaces](https://ncatlab.org/nlab/show/fine+model+structure+on+topological+G-spaces). It says: “For general G, Elmendorf's theorem asserts that the fine equivariant model structure is Quillen equivalent to the model category of simplicial presheaves on the orbit category of G.”

**Sources:**

- [A. D. Elmendorf, Systems of fixed point sets, Trans. Amer. Math. Soc. 277 (1983) 275–284](https://doi.org/10.1090/S0002-9947-1983-0690052-0)

### Proper homotopies preserve compact preimages so invariants at infinity survive

**Remember:** Requiring H: X × \[0, 1\] → Y to have compact preimages stops mass escaping to infinity, preserving H<sup>\*</sup><sub>c</sub> and ends.

*Rules out counterexamples.* Rank \#5301. MSC 55P57 (Proper homotopy theory), 54C10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous map f: X → Y is proper when the preimage f<sup>−1</sup>(K) of every compact set K ⊆ Y is compact in X; a proper homotopy is a proper map H: X × \[0, 1\] → Y, defining proper homotopy equivalence on noncompact spaces (our own).

**Problem.** Ordinary homotopy equivalence collapses ℝ<sup>n</sup> to a point, whereas proper homotopy equivalence preserves compactly supported cohomology, Borel–Moore homology, and the space of ends, distinguishing ℝ<sup>m</sup> from ℝ<sup>n</sup> for m ≠ n.

**How the definition helps.** Forbidding homotopies from pushing points off to infinity makes one-point compactification functorial (f<sup>+</sup> preserves ∞), so noncompact invariants become literal proper-homotopy invariants (our own). The hard work goes into classifying proper homotopy types via Chapman's complement theorem and Siebenmann's end obstruction.

**Wikipedia:** [Proper map](https://en.wikipedia.org/wiki/Proper_map). It says: “In mathematics, a function between topological spaces is called proper if inverse images of compact subsets are compact.”

**Sources:**

- Siebenmann, Infinite simple homotopy types, Indag. Math. (1970)

### Wedge sums of Moore spaces realize any prescribed homology groups

**Remember:** A Moore space M(G, n) has sole reduced homology G in degree n, so wedges of M(G<sub>n</sub>, n) realize any homology sequence.

*True by definition. Confidence: medium.* Rank \#9175. MSC 55P15 (Classification of homotopy type), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For an abelian group G and n ≥ 1, a Moore space M(G, n) is a CW complex (simply connected if n ≥ 2) with H̃<sub>n</sub>(M(G, n)) ≅ G and H̃<sub>k</sub> = 0 for all k ≠ n.

**Problem.** Every sequence of abelian groups G<sub>1</sub>, G<sub>2</sub>, … arises as the positive-degree homology of a CW complex, namely the wedge sum ⋁<sub>n</sub> M(G<sub>n</sub>, n).

**How the definition helps.** The second claim follows at once from the first: in each degree n ≥ 1, the homology of a wedge sum of CW complexes is the direct sum of the homology of the pieces. The work is the construction. Write G as F/R with F free abelian; then R is free abelian too. Take a wedge of n-spheres, one for each basis element of F. Attach one (n + 1)-cell for each basis element of R by a map that represents it. The cellular chain complex, which computes homology from the cells, is the injection R → F, so the homology is G in degree n only (our own account of Hatcher's construction). Uniqueness for n ≥ 2 uses the Hurewicz theorem and the homology form of Whitehead's theorem. Unlike K(G, n), maps of Moore spaces are not fixed by homology: for n ≥ 3, twice the identity of M(ℤ/2, n) induces zero on homology but is not null-homotopic, since the identity has order 4 (our own).

**Wikipedia:** [Moore space (algebraic topology)](https://en.wikipedia.org/wiki/Moore_space_%28algebraic_topology%29). It says: “In algebraic topology, a branch of mathematics, Moore space is the name given to a particular type of topological space that is the homology analogue of the Eilenberg–Maclane spaces of homotopy theory, in the sense that it has only one nonzero homology (rather than homotopy) group. … It's also sensible to require (as Moore did) that X be simply-connected if n&gt;1.”

**Sources:**

- [J. C. Moore, On homotopy groups of spaces with a single non-vanishing homology group, Annals of Mathematics 59 (1954) 549–557](https://doi.org/10.2307/1969718)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Shape theory recognizes the Warsaw circle as a circle

**Remember:** Replacing a compactum in the Hilbert cube by its pro-system of open neighborhoods fixes wild local pathologies.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9414. MSC 55P55 (Shape theory). arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Embed the compact metric space X in the Hilbert cube. Its shape is the system of homotopy types of its open neighbourhoods, linked by the inclusions of smaller into larger ones, taken as a pro-homotopy type.

**Problem.** Shape agrees with homotopy type on ANRs. The Warsaw circle has the shape of the circle S¹, although its weak homotopy type sees no circle.

**How the definition helps.** Shape sees only neighbourhoods, and the Warsaw circle has arbitrarily small nested annular neighbourhoods whose inclusions are homotopy equivalences, so its shape is S¹ (our own explanation). For a compact absolute neighbourhood retract, the neighbourhood system is pro-homotopy equivalent to the space itself (our own explanation).

**nLab:** [shape theory](https://ncatlab.org/nlab/show/shape+theory), [Warsaw circle](https://ncatlab.org/nlab/show/Warsaw+circle). It says: “the weak homotopy type fails to give useful information for 'bad' spaces, of which classical examples include the Warsaw Circle”

**Sources:**

- [S. Mardešić, J. Segal, Shapes of compacta and ANR-systems, Fund. Math. 72 (1971) 41–59](https://doi.org/10.4064/fm-72-1-41-59)

### Serre's finiteness theorem proves π<sub>k</sub>(S<sup>n</sup>) is finite outside k = n and k = 2n − 1

**Remember:** Working mod finite groups computes H<sup>\*</sup>(ΩS<sup>n</sup>; ℚ) and proves π<sub>k</sub>(S<sup>n</sup>) is finite except in degrees n and 2n − 1.

*Makes the theorem clean to state or prove.* Rank \#784. MSC 55Q40 (Homotopy groups of spheres), 55T10. arXiv math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A Serre class C of abelian groups (such as all finite abelian groups) is closed under subgroups, quotients, and extensions; mod-C homology and homotopy isomorphisms ignore torsion and reduce rational homotopy groups of spheres to rational cohomology of loop spaces (our own).

**Problem.** Every homotopy group π<sub>i</sub>(S<sup>n</sup>) is finitely generated, and is finite for all i &gt; n except when n = 2m is even and i = 4m − 1, where π<sub>4m−1</sub>(S<sup>2m</sup>) ≅ ℤ ⊕ (finite) (Serre's finiteness theorem).

**How the definition helps.** Modding out finite groups turns the Serre spectral sequence of the path-loop fibration into a trivial rational algebra calculation showing S<sup>2m+1</sup>\_ℚ ≃ K(ℚ, 2m+1) and ΩS<sup>2m</sup>\_ℚ ≃ S<sup>2m−1</sup>\_ℚ × ΩS<sup>4m−1</sup>\_ℚ (our own). The hard work goes into establishing the mod-C Hurewicz and Whitehead theorems.

**Wikipedia:** [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres). It says: “Jean-Pierre Serre used spectral sequences to show that most of these groups are finite, the exceptions being π<sub>n</sub>(S<sup>n</sup>) and π<sub>4n−1</sub>(S<sup>2n</sup>).”

**Sources:**

- Serre, Groupes d'homotopie et classes de groupes abéliens, Ann. of Math. (1953)

### Hopf invariant one restricts real division algebras to dimensions 1, 2, 4, 8

**Remember:** H(f) = 1 for S<sup>2n−1</sup> → S<sup>n</sup> holds only for n ∈ {1, 2, 4, 8}, classifying division algebras and H-space spheres.

*Makes the theorem clean to state or prove.* Rank \#2689. MSC 55Q25 (Hopf invariants), 55P45, 55N15. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a map f: S<sup>2n−1</sup> → S<sup>n</sup>, the Hopf invariant H(f) ∈ ℤ is the integer with α<sup>2</sup> = H(f)β in the integral cohomology of the mapping cone C<sub>f</sub> = S<sup>n</sup> ∪<sub>f</sub> D<sup>2n</sup>; real division algebra multiplications on ℝ<sup>n</sup> produce maps with H(f) = 1 via the Hopf construction.

**Problem.** Maps S<sup>2n−1</sup> → S<sup>n</sup> of Hopf invariant 1 exist only for n = 1, 2, 4, and 8 (Adams's theorem); equivalently, ℝ, ℂ, ℍ, 𝕆 are the only dimensions of real division algebras, and S<sup>0</sup>, S<sup>1</sup>, S<sup>3</sup>, S<sup>7</sup> are the only H-space and parallelizable spheres.

**How the definition helps.** Turning division algebras and sphere framings into a single integer H(f) = 1 on a 2-cell complex lets secondary Steenrod operations or K-theory Adams operations rule out every n ∉ {1, 2, 4, 8} (our own). The hard work lies in Adams's decomposition of Sq<sup>2<sup>k</sup></sup> or the Adams–Atiyah ψ<sup>2</sup>, ψ<sup>3</sup> K-theory proof.

**Wikipedia:** [Hopf invariant](https://en.wikipedia.org/wiki/Hopf_invariant). It says: “The Hopf invariant is 1 for the Hopf maps, where n = 1, 2, 4, 8, corresponding to the real division algebras A = ℝ, ℂ, ℍ, 𝕆, respectively ... It is a theorem, proved first by Frank Adams, and subsequently by Adams and Michael Atiyah with methods of topological K-theory, that these are the only maps with Hopf invariant 1.”

**Sources:**

- Adams, On the non-existence of elements of Hopf invariant one, Ann. of Math. (1960)

### Framed cobordism identifies stable homotopy groups of spheres with framed manifolds

**Remember:** Regular preimages of a framed point equate π<sub>n+k</sub>(S<sup>n</sup>) with framed k-manifolds, computing low stable stems.

*True by definition.* Rank \#2878. MSC 55Q10 (Stable homotopy groups), 55Q45, 57R90. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A framed k-submanifold of S<sup>n+k</sup> is a closed smooth k-manifold equipped with a trivialization of its normal bundle; two framed k-manifolds are framed cobordant if they bound a framed (k + 1)-manifold in S<sup>n+k</sup> × \[0, 1\] (our own).

**Problem.** The Pontryagin–Thom construction gives an isomorphism between the framed cobordism group Ω<sub>k</sub><sup>fr</sup> and the k-th stable homotopy group of spheres π<sub>k</sub><sup>s</sup>, immediately computing π<sub>0</sub><sup>s</sup> = ℤ, π<sub>1</sub><sup>s</sup> = ℤ/2 (the Lie-group framed circle), and π<sub>2</sub><sup>s</sup> = ℤ/2.

**How the definition helps.** Reading a smooth map S<sup>n+k</sup> → S<sup>n</sup> via the framed preimage of a regular value translates abstract sphere homotopy classes into concrete low-dimensional framed manifolds (our own). The hard work goes into Sard's theorem, transversality, and classifying framings of low-dimensional manifolds.

**Wikipedia:** [Cobordism](https://en.wikipedia.org/wiki/Cobordism). It says: “Bordism was explicitly introduced by Lev Pontryagin in geometric work on manifolds. It came to prominence when René Thom showed that cobordism groups could be computed by means of homotopy theory, via the Thom complex construction.”

**Sources:**

- Milnor, Topology from the Differentiable Viewpoint (1965), Ch. 7

### Blakers–Massey homotopy excision bounds triad homotopy and proves Freudenthal

**Remember:** Vanishing of triad groups π<sub>q</sub>(X; A, B) through m + n yields homotopy excision and Freudenthal suspension.

*Makes the theorem clean to state or prove.* Rank \#8260. MSC 55Q20 (Homotopy groups of wedges, joins, and simple spaces), 55Q70, 55P40. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a pushout triad (X; A, B) with C = A ∩ B, the triad homotopy group π<sub>q</sub>(X; A, B) measures the kernel and cokernel of the excision map i\_\*: π<sub>q</sub>(A, C) → π<sub>q</sub>(X, B) (equivalently relative homotopy of the homotopy fiber of A → X relative to C → B) (our own).

**Problem.** If (A, C) is m-connected and (B, C) is n-connected, then π<sub>q</sub>(X; A, B) = 0 for q ≤ m + n, so i\_\*: π<sub>q</sub>(A, C) → π<sub>q</sub>(X, B) is an isomorphism for q &lt; m + n and surjective for q = m + n (the Blakers–Massey theorem), immediately implying Freudenthal suspension.

**How the definition helps.** Formulating the failure of homotopy excision as vanishing of triad homotopy groups isolates the exact connectivity threshold m + n where higher homotopy behaves like homology (our own). The hard work goes into the geometric transversality or cubical induction proof for cell attachments.

**Wikipedia:** [Blakers–Massey theorem](https://en.wikipedia.org/wiki/Blakers%E2%80%93Massey_theorem). It says: “Suppose X is a topological space which is the pushout of the diagram A ←<sub>f</sub> C →<sub>g</sub> B, where f is an m-connected map and g is n-connected. Then the map of pairs (A, C) → (X, B) induces an isomorphism in relative homotopy groups in degrees k ≤ (m + n − 1) and a surjection in the next degree.”

**Sources:**

- Blakers &amp; Massey, The homotopy groups of a triad II, Ann. of Math. (1952)

### Stable homotopy groups as a colimit make suspension an isomorphism

**Remember:** Passing to π<sub>n</sub><sup>s</sup>(X) = colim<sub>k</sub> π<sub>n+k</sub>(Σ<sup>k</sup> X) stabilizes homotopy groups so suspension becomes an isomorphism in every degree.

*True by definition.* Rank \#6399. MSC 55Q10 (Stable homotopy groups), 55P40. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a based space X, the stable homotopy group πₙˢ(X) is the colimit of πₙ₊ₖ(ΣᵏX) under reduced suspension, over the k ≥ 0 with n + k ≥ 2.

**Problem.** Suspension gives a natural isomorphism from πₙˢ(X) to πₙ₊₁ˢ(ΣX).

**How the definition helps.** Suspending X and raising n by one gives a cofinal tail of the same sequence (our own explanation). Its colimit is naturally the original colimit.

**nLab:** [homotopy group of a spectrum](https://ncatlab.org/nlab/show/homotopy+group+of+a+spectrum). It says: “Given a pointed topological space X, its stable homotopy groups are the colimit of ordinary homotopy groups of its reduced suspensions”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Chapter 4, Corollary 4.24](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### The Hilton–Milnor theorem splits ΩΣ(X ∨ Y) into smash-product loop spaces

**Remember:** Indexing iterated Whitehead products by Hall basis words splits Ω(ΣX ∨ ΣY) into a weak product of ΩΣ(X<sup>∧i</sup> ∧ Y<sup>∧j</sup>).

*Makes the theorem clean to state or prove.* Rank \#11093. MSC 55Q20 (Homotopy groups of wedges, joins, and simple spaces), 55P35, 55Q15. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** For connected pointed CW complexes X and Y, the Hilton–Milnor splitting uses iterated Samelson/Whitehead products indexed by a Hall basis of the free Lie algebra on two generators to map the weak infinite product ∏ ΩΣ(X<sup>∧i</sup> ∧ Y<sup>∧j</sup>) into Ω(ΣX ∨ ΣY) (our own).

**Problem.** There is a homotopy equivalence Ω(ΣX ∨ ΣY) ≃ ΩΣX × ΩΣY × ΩΣ(⋁<sub>i,j≥1</sub> X<sup>∧i</sup> ∧ Y<sup>∧j</sup>), so every homotopy group of a wedge of spheres splits canonically as a direct sum of homotopy groups of higher spheres via iterated Whitehead products.

**How the definition helps.** Matching the free tensor algebra H\_\*(Ω(ΣX ∨ ΣY)) with the universal enveloping algebra of the free Lie algebra turns a combinatorial Hall basis into an explicit geometric product decomposition of loop spaces (our own). The hard work goes into verifying the Poincaré–Birkhoff–Witt isomorphism on homology and applying Whitehead's theorem.

**Wikipedia:** [Hilton's theorem](https://en.wikipedia.org/wiki/Hilton%27s_theorem). It says: “One version of the Hilton-Milnor theorem states that there is a homotopy-equivalence Ω(ΣX ∨ ΣY) ≃ ΩΣX × ΩΣY × ΩΣ(⋁<sub>i,j≥1</sub> X<sup>∧i</sup> ∧ Y<sup>∧j</sup>).”

**Sources:**

- Hilton, On the homotopy groups of the union of spheres, J. London Math. Soc. (1955)

### Free homotopy classes from S<sup>n</sup> are the orbits of π<sub>1</sub> acting on π<sub>n</sub>

**Remember:** Dragging the basepoint around a loop lets π<sub>1</sub> act on π<sub>n</sub> so \[S<sup>n</sup>, X\] = π<sub>n</sub>(X)/π<sub>1</sub>(X), trivial on simple spaces.

*True by definition.* Rank \#8232. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55Q20, 55S37. arXiv math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let πₙ(X, x₀) be the classes of maps Sⁿ → X that send a chosen point s₀ to x₀, up to homotopies that keep s₀ at x₀; π₁ is the fundamental group. For a loop c at x₀ and such a map f, \[c\]·\[f\] is the class of a map g joined to f by a homotopy h<sub>t</sub> that moves the base point along c: h<sub>t</sub>(s₀) = c(t). This defines an action of π₁(X, x₀) on πₙ(X, x₀) by automorphisms; for n = 1 it is conjugation. A path-connected space is simple, or abelian, if the action is trivial for every n ≥ 1.

**Problem.** Let X be path-connected and n ≥ 1. Forgetting the base point gives a bijection from the orbits of π₁(X, x₀) on πₙ(X, x₀) to the set \[Sⁿ, X\] of free homotopy classes: the classes of all maps Sⁿ → X up to all homotopies. For n = 1 these are the conjugacy classes. The real projective plane ℝP² is not simple: π₂(ℝP²) ≅ ℤ, and the nontrivial element of π₁(ℝP²) ≅ ℤ/2 acts by −1. So the free homotopy classes of maps S² → ℝP² match the integers k ≥ 0.

**How the definition helps.** The action is defined by free homotopies, so the theorem is close to the definition. If a free homotopy h<sub>t</sub> joins g to f, both sending s₀ to x₀, then t ↦ h<sub>t</sub>(s₀) is a loop c, and \[g\] = \[c\]·\[f\] by definition. So two classes become equal in \[Sⁿ, X\] exactly when they lie in one orbit. Every map is freely homotopic to one that sends s₀ to x₀: drag the image of s₀ along a path. The work is to show that the action is well defined. For ℝP², the covering map S² → ℝP² identifies π₂(ℝP²) with π₂(S²) ≅ ℤ, measured by degree. Lifting the free homotopy shows that the loop acts through the antipodal map of S², which has degree −1 (our own account).

**Wikipedia:** [Homotopy group](https://en.wikipedia.org/wiki/Homotopy_group). It says: “The set of homotopy classes of maps from a sphere to a path connected space is not the homotopy group, but is essentially the set of orbits of the fundamental group on the homotopy group, and in general has no natural group structure.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Maps from ≤ n-dimensional CW complexes into n-connected spaces are null-homotopic

**Remember:** Vanishing π<sub>k</sub> for k ≤ n lets every cell boundary extend over the next disk, contracting all ≤ n-dim maps.

*True by definition.* Rank \#8641. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 54C20. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let n ≥ 0. A space X is n-connected if it is nonempty and πₖ(X, x₀) is trivial for all k ≤ n and all x₀. Here πₖ(X, x₀) is the set of classes of maps Sᵏ → X that send a chosen point to x₀, up to homotopies that keep doing so; π₀ is the set of path components. So 0-connected means path-connected. A map f : X → Y is n-connected if the induced map πₖ(X, x₀) → πₖ(Y, f(x₀)) is a bijection for k &lt; n and onto for k = n, for every x₀. This is the convention of the quote; some authors shift n by one.

**Problem.** A nonempty space X is n-connected exactly when every map Sᵏ → X with 0 ≤ k ≤ n extends to a map of the disc Dᵏ⁺¹. So let X be n-connected, and let K be a CW complex of dimension at most n: a space built by attaching discs of dimension at most n along their boundary spheres. Then every map K → X is null-homotopic: it deforms to a constant map. For example, Sⁿ⁺¹ is n-connected.

**How the definition helps.** The extension test turns the theorem into an induction over cells. A map K → X is null-homotopic exactly when it extends to the cone on K, which is K × \[0, 1\] with its top end collapsed to a point. The cone is K and the cone point with one disc of dimension k + 1 attached for each k-cell of K. To extend the map over these discs in order of dimension, one needs only that maps Sᵏ → X with k ≤ n extend over Dᵏ⁺¹ (our own account). The work is the match between the two forms of the definition. A map of Sᵏ extends over Dᵏ⁺¹ exactly when it is null-homotopic, since the disc is the cone on the sphere. The null-homotopy can keep the base point fixed, because the disc contracts to any point of its boundary. That Sⁿ⁺¹ is n-connected is a separate theorem.

**Wikipedia:** [Homotopical connectivity](https://en.wikipedia.org/wiki/Homotopical_connectivity). It says: “n-connectivity for spaces can in turn be defined in terms of n-connectivity of maps: a space X with basepoint x₀ is an n-connected space if and only if the inclusion of the basepoint x₀ ↪︎ X is an n-connected map.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Cohomotopy sets \[X, S<sup>p</sup>\] dualize homotopy groups and match H<sup>p</sup>(X) in dim ≤ p

**Remember:** Mapping into S<sup>p</sup> defines π<sup>p</sup>(X) = \[X, S<sup>p</sup>\], a group for dim X ≤ 2p − 2 that matches H<sup>p</sup>(X) when dim X ≤ p.

*True by definition.* Rank \#11778. MSC 55Q55 (Cohomotopy groups), 55P30. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The p-th cohomotopy set of a pointed space X is π<sup>p</sup>(X) = \[X, S<sup>p</sup>\], the set of pointed homotopy classes of maps from X to the p-sphere; when dim(X) ≤ 2p − 2, cellular approximation factors X → S<sup>p</sup> × S<sup>p</sup> through S<sup>p</sup> ∨ S<sup>p</sup>, making π<sup>p</sup>(X) an abelian group (Borsuk–Spanier) (our own).

**Problem.** For a CW complex X of dimension at most p, the Hopf classification theorem identifies the cohomotopy set π<sup>p</sup>(X) bijectively with H<sup>p</sup>(X; ℤ); in the stable range, cohomotopy becomes the generalized cohomology theory represented by the sphere spectrum.

**How the definition helps.** Reversing the role of S<sup>p</sup> from domain to codomain yields the exact Eckmann–Hilton dual of homotopy groups, with the Pontryagin–Thom collapse interpreting π<sup>p</sup>(M) as framed cobordism of codimension-p submanifolds (our own). The hard work goes into obstruction theory for Hopf's theorem and proving Borsuk's group axioms.

**Wikipedia:** [Cohomotopy set](https://en.wikipedia.org/wiki/Cohomotopy_set). It says: “The p-th cohomotopy set of a pointed topological space X is defined by π<sup>p</sup>(X) = \[X, S<sup>p</sup>\] the set of pointed homotopy classes of continuous mappings from X to the p-sphere S<sup>p</sup>. ... A theorem of Heinz Hopf states that if X is a CW-complex of dimension at most p, then \[X, S<sup>p</sup>\] is in bijection with the p-th cohomology group H<sup>p</sup>(X).”

**Sources:**

- Spanier, Borsuk's cohomotopy groups, Ann. of Math. (1949)

### The Samelson product on π\_\*(ΩX) adjoins Whitehead products into a graded Lie algebra

**Remember:** Loop commutators on S<sup>p</sup> ∧ S<sup>q</sup> → ΩX define ⟨α, β⟩ adjoint to \[α, β\], making π\_\*(ΩX) a graded Lie ring.

*True by definition.* Rank \#12487. MSC 55Q15 (Whitehead products and generalizations), 55P35. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For maps α: S<sup>p</sup> → ΩX and β: S<sup>q</sup> → ΩX, their commutator (s, t) ↦ α(s)β(t)α(s)<sup>−1</sup>β(t)<sup>−1</sup> is null-homotopic on S<sup>p</sup> ∨ S<sup>q</sup> and descends to a map S<sup>p</sup> ∧ S<sup>q</sup> → ΩX defining the Samelson product ⟨α, β⟩ ∈ π<sub>p+q</sub>(ΩX).

**Problem.** Under the suspension–loop adjunction π\_\*(ΩX) ≅ π<sub>\*+1</sub>(X), the Samelson product coincides (up to sign) with the Whitehead product, satisfies graded antisymmetry and the Jacobi identity, and vanishes on H-spaces.

**How the definition helps.** Moving from X to ΩX replaces attaching maps of sphere products by ordinary group commutators of loops, making the Jacobi identity and Hurewicz homomorphism to Pontryagin commutators transparent (our own). The hard work goes into verifying the exact sign matching the Whitehead product under adjunction.

**Wikipedia:** [Generalised Whitehead product](https://en.wikipedia.org/wiki/Generalised_Whitehead_product). It says: “This is the generalised Samelson product denoted ⟨σ, τ⟩ for σ ∈ \[A, Y\] and τ ∈ \[B, Y\] (Arkowitz 1963). If λ<sub>U,V</sub>: \[U, ΩV\] → \[ΣU, V\] is the adjoint isomorphism, where Ω is the loop space functor, then λ<sub>A∧B,X</sub>⟨σ, τ⟩ = \[λ<sub>A,X</sub>(σ), λ<sub>B,X</sub>(τ)\] for Y = ΩX.”

**Sources:**

- Samelson, A connection between the Whitehead and the Pontryagin product, Amer. J. Math. (1953)

### Moore paths carry variable lengths so concatenation is strictly associative

**Remember:** Giving each path its own stopping time r ≥ 0 removes reparametrization homotopies and yields a strict category.

*Makes the theorem clean to state or prove.* Rank \#10145. MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55R05, 18F60. arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Moore path in X is a path with its own length r ≥ 0: a map γ from \[0,∞) to X that is constant on \[r,∞). Compose two paths with matching endpoints by running one after the other and adding their lengths.

**Problem.** Moore paths in a space form a strict category, with strictly associative composition and strict units. The Moore path space factors each map functorially into a trivial Hurewicz cofibration followed by a Hurewicz fibration.

**How the definition helps.** Concatenation places each path at the same time under either bracketing, and inserting a length-zero path changes nothing (our own explanation). The Moore mapping path factorization sends each starting point to the length-zero path and evaluates paths at their endpoints. Barthel and Riehl establish the required Hurewicz cofibration and fibration properties.

**nLab:** [Moore path category](https://ncatlab.org/nlab/show/Moore+path+category), [schedule](https://ncatlab.org/nlab/show/schedule). It says: “The classical Moore path category of a topological space X is a variant on the usual space of paths I → X, but one which yields a strict category (even an internal †-category in Top).”

**Sources:**

- [Tobias Barthel, Emily Riehl, On the construction of functorial factorizations for model categories, Algebr. Geom. Topol. 13 (2013), arXiv:1204.5427](https://arxiv.org/abs/1204.5427)

### Homotopy groups with coefficients via Moore spaces detect torsion directly

**Remember:** Replacing S<sup>i</sup> by the Moore space M(G, i) defines π<sub>i</sub>(X; G) = \[M(G, i), X\], giving a universal coefficient sequence.

*True by definition.* Rank \#12462. MSC 55Q70 (Homotopy groups of special types), 55P15. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For an abelian group G and i ≥ 2, the i-th homotopy group of a pointed space X with coefficients in G is π<sub>i</sub>(X; G) = \[M(G, i), X\], where M(G, i) is a Moore space with H̃<sub>i</sub> = G and all other reduced homology zero; it is a group for i ≥ 3 and abelian for i ≥ 4.

**Problem.** For finitely generated G (such as ℤ/p), homotopy groups with coefficients fit into a universal coefficient short exact sequence 0 → π<sub>i</sub>(X) ⊗ G → π<sub>i</sub>(X; G) → Tor(π<sub>i−1</sub>(X), G) → 0, cleanly isolating p-torsion in algebraic K-theory and unstable homotopy.

**How the definition helps.** Replacing the sphere S<sup>i</sup> (whose only homology is ℤ) by the cofiber M(ℤ/n, i) = S<sup>i</sup> ∪<sub>n</sub> D<sup>i+1</sup> builds multiplication by n directly into the test space, so its cofiber sequence produces the exact Tor/⊗ sequence automatically (our own). The hard work goes into constructing compatible products on mod-p homotopy groups (which fail at p = 2).

**Wikipedia:** [Homotopy group with coefficients](https://en.wikipedia.org/wiki/Homotopy_group_with_coefficients). It says: “homotopy group with coefficients in an abelian group G of a based space X is the pointed set of homotopy classes of based maps from the Moore space of type (G, i) to X, and is denoted by π<sub>i</sub>(X; G). For i ≥ 3, π<sub>i</sub>(X; G) is a group. The groups π<sub>i</sub>(X; ℤ) are the usual homotopy groups of X.”

**Sources:**

- Neisendorfer, Primary Homotopy Theory, Mem. AMS (1980)

### Shape groups via polyhedral inverse systems detect holes invisible to π<sub>n</sub>

**Remember:** Taking the inverse limit of π<sub>n</sub> over polyhedral neighborhoods replaces singular π<sub>n</sub> so the Warsaw circle gets π̌<sub>1</sub> ≅ ℤ.

*Rules out counterexamples. Confidence: medium.* Rank \#12688. MSC 55Q07 (Shape groups), 55P55. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Approximating a compact metric space X by a nested inverse system of polyhedral or ANR neighborhoods {P\_α}, the n-th shape group (or Čech homotopy group) π̌<sub>n</sub>(X) is the inverse limit lim\_α π<sub>n</sub>(P\_α) (our own).

**Problem.** Shape groups agree with ordinary homotopy groups on CW complexes and ANRs, remain invariant under shape equivalence, and distinguish non-locally-path-connected spaces like the Warsaw circle (which has π<sub>1</sub> = 0 but π̌<sub>1</sub> ≅ ℤ) from a point.

**How the definition helps.** Replacing maps from S<sup>n</sup> into X (which get stuck at bad local singularities) by compatible maps into smooth neighborhoods of X captures global loops like Čech homology does (our own). The hard work goes into handling pro-group exactness (lim<sup>1</sup> terms) in the shape Whitehead and Hurewicz theorems.

**Wikipedia:** [Shape theory (mathematics)](https://en.wikipedia.org/wiki/Shape_theory_%28mathematics%29). It says: “Shape theory is a branch of topology that provides a more global view of the topological spaces than homotopy theory. The two coincide on compacta dominated homotopically by finite polyhedra. Shape theory associates with the Čech homology theory while homotopy theory associates with the singular homology theory.”

**Sources:**

- Mardešić &amp; Segal, Shape Theory (1982)

### Toda brackets build secondary homotopy operations modulo a coset

**Remember:** Gluing null-homotopies of gf and hg defines the Toda bracket ⟨f, g, h⟩ as a coset constructing new stable stem elements.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12952. MSC 55Q45 (Stable homotopy of spheres), 55Q35. arXiv math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Take composable based maps f: W → X, g: X → Y and h: Y → Z with gf and hg nullhomotopic, and choose a based nullhomotopy of each. Gluing h applied to the first with the second precomposed with f gives a map SW → Z. The Toda bracket ⟨f, g, h⟩ is the set of all such homotopy classes, over all choices.

**Problem.** For stable maps, the Toda bracket ⟨f, g, h⟩ is a coset of the subgroup h ∘ \[SW, Y\] + \[SX, Z\] ∘ Sf. So it is a well-defined element of the quotient of \[SW, Z\] by that subgroup.

**How the definition helps.** Because the bracket collects all choices, a change of choice only moves the class. Changing the nullhomotopy of gf adds exactly the elements of h ∘ \[SW, Y\], and changing that of hg adds exactly those of \[SX, Z\] ∘ Sf (our own explanation). Stable mapping groups are abelian, so all choices form one coset of the sum.

**Wikipedia:** [Toda bracket](https://en.wikipedia.org/wiki/Toda_bracket). It says: “Changing these maps changes the Toda bracket by adding elements of h \[SW,Y\] and \[SX,Z\]C<sub>f</sub>.”

**Sources:**

- [H. Toda, Composition Methods in Homotopy Groups of Spheres, Annals of Mathematics Studies 49, Princeton University Press, 1962](https://doi.org/10.1515/9781400882625)

### Whitehead products measure the obstruction to extending maps over products

**Remember:** Composing f ∨ g with the attaching map of S<sup>m</sup> × S<sup>n</sup> defines \[f, g\], which vanishes iff f ∨ g extends to S<sup>m</sup> × S<sup>n</sup>.

*True by definition.* Rank \#13228. MSC 55Q15 (Whitehead products and generalizations), 55S36. arXiv math.AT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The product Sᵐ × Sⁿ is the wedge Sᵐ ∨ Sⁿ with one cell of dimension m + n attached by a map w. For based maps f and g from these spheres to X, the Whitehead product \[f, g\] is the class of (f ∨ g) ∘ w.

**Problem.** For m, n ≥ 1, the map f ∨ g on the wedge extends to Sᵐ × Sⁿ exactly when \[f, g\] = 0.

**How the definition helps.** An extension must fill the top disk along (f ∨ g) ∘ w (our own explanation). Such a filling is exactly a nullhomotopy of the composite, whose class is the Whitehead product.

**nLab:** [Whitehead product](https://ncatlab.org/nlab/show/Whitehead+product). It says: “as the result of a cell attachment to the wedge sum”

**Sources:** none listed.

### Chern classes via Whitney sum generate H<sup>\*</sup>(BU(n); ℤ) polynomially

**Remember:** Requiring naturality, normalization on ℂP<sup>1</sup>, and c(E ⊕ F) = c(E)c(F) uniquely fixes Chern classes and H<sup>\*</sup>(BU(n); ℤ).

*True by definition.* Rank \#125. MSC 55R40 (Homology of classifying spaces and characteristic classes in algebraic topology), 55R25. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The total Chern class c(E) = 1 + c<sub>1</sub>(E) + ⋯ + c<sub>n</sub>(E) ∈ H<sup>2\*</sup>(X; ℤ) of a rank-n complex vector bundle E is uniquely determined by naturality under pullback, the Whitney sum formula c(E ⊕ F) = c(E) ⌣ c(F), vanishing for i &gt; n, and c<sub>1</sub>(γ<sup>1</sup>) = −\[ℂP<sup>1</sup>\]<sup>\*</sup> on ℂP<sup>1</sup>.

**Problem.** The integral cohomology ring of the classifying space BU(n) is the polynomial ring ℤ\[c<sub>1</sub>, …, c<sub>n</sub>\] on the universal Chern classes, with deg(c<sub>i</sub>) = 2i.

**How the definition helps.** Under the splitting principle, the Whitney sum formula forces c<sub>k</sub>(L<sub>1</sub> ⊕ ⋯ ⊕ L<sub>n</sub>) to be the k-th elementary symmetric polynomial in c<sub>1</sub>(L<sub>i</sub>), pinning down both uniqueness and the polynomial ring H<sup>\*</sup>(BU(n)) as the symmetric invariants of H<sup>\*</sup>(BT<sup>n</sup>) (our own). Existence is constructed via Grothendieck's projective bundle relation in H<sup>\*</sup>(ℙ(E)) (our own).

**Wikipedia:** [Chern class](https://en.wikipedia.org/wiki/Chern_class). It says: “In mathematics, in particular in algebraic topology, differential geometry and algebraic geometry, the Chern classes are characteristic classes associated with complex vector bundles.”

**Sources:**

- J. Milnor and J. Stasheff, Characteristic Classes (1974)
- S.-S. Chern, Characteristic classes of Hermitian manifolds (1946)

### Naturality identifies characteristic classes with cohomology of BG

**Remember:** Requiring characteristic classes to commute with pullback matches them bijectively with universal classes in H<sup>\*</sup>(BG).

*True by definition.* Rank \#553. MSC 55R40 (Homology of classifying spaces and characteristic classes in algebraic topology), 55R35. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a topological group G, the universal bundle over BG classifies principal G-bundles over CW complexes by pullback, along maps unique up to homotopy. A characteristic class assigns a cohomology class to each bundle and commutes with pullback.

**Problem.** On CW complexes, degree-k characteristic classes of principal G-bundles with fixed coefficients correspond bijectively to degree-k cohomology classes on BG.

**How the definition helps.** Every bundle is a pullback of the universal bundle, so naturality fixes a characteristic class by its value there, a class on BG. Conversely, pulling a class on BG back along classifying maps defines a characteristic class, and homotopy invariance makes it independent of the map (our own proof). The work is building the universal bundle and proving that it classifies bundles.

**Wikipedia:** [Characteristic class](https://en.wikipedia.org/wiki/Characteristic_class). It says: “Once the cohomology H\*(BG) was calculated, once and for all, the contravariance property of cohomology meant that characteristic classes for the bundle would be defined in H\*(X) in the same dimensions.”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### Stiefel–Whitney axioms generate H<sup>\*</sup>(BO(n); 𝔽<sub>2</sub>) and obstruct immersions

**Remember:** Imposing naturality, w(E ⊕ F) = w(E)w(F), and w<sub>1</sub>(γ<sup>1</sup>) ≠ 0 fixes H<sup>\*</sup>(BO(n); 𝔽<sub>2</sub>) and yields instant immersion bounds.

*True by definition.* Rank \#2503. MSC 55R40 (Homology of classifying spaces and characteristic classes in algebraic topology), 55R25. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The total Stiefel–Whitney class w(E) = 1 + w<sub>1</sub>(E) + ⋯ + w<sub>n</sub>(E) ∈ H<sup>\*</sup>(X; 𝔽<sub>2</sub>) of a rank-n real vector bundle E is uniquely determined by naturality, the Whitney sum formula w(E ⊕ F) = w(E) ⌣ w(F), vanishing for i &gt; n, and w<sub>1</sub> ≠ 0 on the Möbius bundle over S<sup>1</sup>.

**Problem.** The mod-2 cohomology ring H<sup>\*</sup>(BO(n); 𝔽<sub>2</sub>) is 𝔽<sub>2</sub>\[w<sub>1</sub>, …, w<sub>n</sub>\], and if a smooth m-manifold M immerses in ℝ<sup>m+k</sup>, its dual Stiefel–Whitney classes w̄<sub>i</sub>(M) = w(TM)<sup>-1</sup><sub>i</sub> must vanish for all i &gt; k.

**How the definition helps.** An immersion M ↪︎ ℝ<sup>m+k</sup> gives TM ⊕ ν ≅ ε<sup>m+k</sup>, so the Whitney sum formula immediately solves w(ν) = w(TM)<sup>-1</sup> and kills every degree above rank(ν) = k (our own). Existence of w<sub>i</sub> is proved by applying Steenrod squares to the mod-2 Thom class: w<sub>i</sub>(E) = Φ<sup>-1</sup> Sq<sup>i</sup>(u) (our own).

**Wikipedia:** [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “The Stiefel–Whitney class was named for Eduard Stiefel and Hassler Whitney and is an example of a ℤ/2ℤ-characteristic class associated to real vector bundles.”

**Sources:**

- J. Milnor and J. Stasheff, Characteristic Classes (1974)

### The universal first Chern class classifies complex line bundles

**Remember:** Identifying c<sub>1</sub> : BU(1) → K(ℤ, 2) as a weak equivalence turns complex line bundles on CW complexes into H<sup>2</sup>(X; ℤ).

*True by definition.* Rank \#437. MSC 55R15 (Classification of fiber spaces or bundles in algebraic topology), 55R40, 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The universal first Chern class c₁ is the generator of H²(BU(1); ℤ) that takes the value −1 on ℂP¹ for the tautological line bundle. Here BU(1) is the classifying space of complex line bundles. The first Chern class of a line bundle is the pullback of c₁ along a classifying map.

**Problem.** For a CW complex X, the first Chern class is a bijection from isomorphism classes of complex line bundles on X to H²(X, ℤ).

**How the definition helps.** As a map BU(1) → K(ℤ,2), the class c₁ is a weak equivalence. Line bundles on X are maps X → BU(1) up to homotopy, and classes in H²(X; ℤ) are maps X → K(ℤ,2) up to homotopy. So composing with c₁ is a bijection (our own proof). The work lies in building both classifying spaces and showing that c₁ is an equivalence.

**nLab:** [first Chern class](https://ncatlab.org/nlab/show/first+Chern+class). It says: “As a universal characteristic class, the first Chern class is the weak homotopy equivalence c₁ : BU(1) ≃→ K(ℤ,2).”

**Sources:** none listed.

### Homotopic maps from paracompact spaces pull back isomorphic bundles

**Remember:** Pulling E back along a homotopy H : A × \[0, 1\] → B reduces homotopy invariance to triviality over intervals.

*True by definition. Confidence: medium.* Rank \#3839. MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 55R10, 57R22. arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A real vector bundle of rank k over B is a map p : E → B whose fibres p⁻¹(b) are real vector spaces of dimension k, such that every point of B has an open neighbourhood U and a homeomorphism p⁻¹(U) → U × ℝᵏ over U that is linear on each fibre. For a map f : A → B, the pullback f<sup>\*</sup>E is the space of pairs (a, e) in A × E with f(a) = p(e), with the map (a, e) ↦ a to A. It is a vector bundle over A, and its fibre over a is the fibre of E over f(a). Two bundles over A are isomorphic if a homeomorphism between them respects the maps to A and is linear on each fibre.

**Problem.** Let E → B be a vector bundle and let f₀, f₁ : A → B be homotopic maps, where A is paracompact and Hausdorff. Then the bundles f₀<sup>\*</sup>E and f₁<sup>\*</sup>E over A are isomorphic. So every vector bundle over a contractible paracompact Hausdorff space, such as ℝⁿ or a disc, is trivial: it is isomorphic to a product bundle.

**How the definition helps.** The pullback turns a homotopy of maps into one bundle. A homotopy F : A × \[0, 1\] → B from f₀ to f₁ gives the bundle F<sup>\*</sup>E over A × \[0, 1\]. Its restrictions to the two ends A × {0} and A × {1} are f₀<sup>\*</sup>E and f₁<sup>\*</sup>E. So the theorem follows from one statement, which carries the work: a vector bundle over A × \[0, 1\] has isomorphic restrictions to the two ends. The bundle is trivial over U × \[0, 1\] for the sets U of an open cover of A, and a partition of unity for this cover moves one end to the other in steps (our own account, after Hatcher). A paracompact Hausdorff space has such a partition for every open cover. On a contractible space the identity map is homotopic to a constant map, and a pullback along a constant map is a product.

**Wikipedia:** [Pullback bundle](https://en.wikipedia.org/wiki/Pullback_bundle), [Fiber bundle](https://en.wikipedia.org/wiki/Fiber_bundle). It says: “The fiber of f<sup>\*</sup>E over a point b′ in B′ is just the fiber of E over f(b′).”

**Sources:**

- [A. Hatcher, Vector Bundles and K-Theory, book in progress, author's web page](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html)
- [D. Husemoller, Fibre Bundles, Graduate Texts in Mathematics, Springer, 1994](https://doi.org/10.1007/978-1-4757-2261-1)

### Hurewicz fibrations lift all homotopies, making fibers homotopy equivalent

**Remember:** Requiring homotopy lifting for every space Y lets paths transport fibers into homotopy-equivalent fibers.

*True by definition.* Rank \#1743. MSC 55R05 (Fiber spaces in algebraic topology). arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A continuous map p : E → B is a Hurewicz fibration if it satisfies the homotopy lifting property with respect to all topological spaces Y: every homotopy H : Y × \[0, 1\] → B whose start H(−, 0) lifts to E admits a continuous lift to E.

**Problem.** Over a path-connected base B, all fibers of a Hurewicz fibration p : E → B are homotopy equivalent, and pulling back along homotopic maps into B yields fiber homotopy equivalent fibrations.

**How the definition helps.** Applying homotopy lifting directly to the fiber F<sub>b</sub> itself transports F<sub>b</sub> along any path from b to b′, and lifting the reverse path gives a homotopy inverse via a homotopy of the concatenated loop (our own). The hard work is verifying the lifting property for arbitrary non-CW test spaces, often via Dold's local-to-global theorem (our own).

**Wikipedia:** [Fibration](https://en.wikipedia.org/wiki/Fibration). It says: “The notion of a fibration generalizes the notion of a fiber bundle and plays an important role in algebraic topology, a branch of mathematics. Fibrations are used, for example, in Postnikov systems or obstruction theory.”

**Sources:**

- A. Hatcher, Algebraic Topology (2002)
- J. P. May, A Concise Course in Algebraic Topology (1999)

### Complexifying real bundles defines Pontryagin classes in degrees 4k

**Remember:** Setting p<sub>k</sub>(E) = (−1)<sup>k</sup> c<sub>2k</sub>(E ⊗ ℂ) kills odd classes up to 2-torsion and yields rational cobordism invariants.

*True by definition.* Rank \#2930. MSC 55R40 (Homology of classifying spaces and characteristic classes in algebraic topology), 57R20. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a real vector bundle E → X, the k-th Pontryagin class is p<sub>k</sub>(E) = (−1)<sup>k</sup> c<sub>2k</sub>(E ⊗\_ℝ ℂ) ∈ H<sup>4k</sup>(X; ℤ), where E ⊗\_ℝ ℂ is the complexification of E.

**Problem.** The odd Chern classes of E ⊗ ℂ satisfy 2 c<sub>2k+1</sub>(E ⊗ ℂ) = 0, so the rational cohomology ring H<sup>\*</sup>(BO; ℚ) is the polynomial ring ℚ\[p<sub>1</sub>, p<sub>2</sub>, …\] and Pontryagin numbers determine oriented cobordism modulo torsion.

**How the definition helps.** Complex conjugation is a conjugate-linear isomorphism E ⊗ ℂ ≅ (E ⊗ ℂ)̄, and conjugating a complex bundle flips the sign of c<sub>i</sub> by (−1)<sup>i</sup>, immediately forcing 2 c<sub>2k+1</sub>(E ⊗ ℂ) = 0 (our own). Computing the full Hirzebruch signature and cobordism ring from Pontryagin numbers takes Thom's cobordism theorem (our own).

**Wikipedia:** [Pontryagin class](https://en.wikipedia.org/wiki/Pontryagin_class). It says: “In mathematics, the Pontryagin classes, named after Lev Pontryagin, are certain characteristic classes of real vector bundles. The Pontryagin classes lie in cohomology groups with degrees a multiple of four.”

**Sources:**

- J. Milnor and J. Stasheff, Characteristic Classes (1974)

### Configuration spaces of ℂ realize braid groups as fundamental groups

**Remember:** Deleting collision diagonals from ℂ<sup>n</sup> makes Conf<sub>n</sub>(ℂ)/Σ<sub>n</sub> a K(B<sub>n</sub>, 1) via Fadell–Neuwirth projections.

*Makes the theorem clean to state or prove.* Rank \#688. MSC 55R80 (Discriminantal varieties and configuration spaces in algebraic topology), 20F36, 58D29. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The ordered configuration space Conf<sub>n</sub>(M) is the subspace of M<sup>n</sup> of n-tuples of pairwise distinct points; its quotient UConf<sub>n</sub>(M) = Conf<sub>n</sub>(M)/Σ<sub>n</sub> by the symmetric group parametrizes unordered n-point subsets.

**Problem.** For M = ℂ, the fundamental group of UConf<sub>n</sub>(ℂ) is the Artin braid group B<sub>n</sub>, and both Conf<sub>n</sub>(ℂ) and UConf<sub>n</sub>(ℂ) are aspherical spaces K(P<sub>n</sub>, 1) and K(B<sub>n</sub>, 1).

**How the definition helps.** Forgetting the last point gives a fiber bundle Conf<sub>n</sub>(ℂ) → Conf<sub>n−1</sub>(ℂ) whose fiber is ℂ minus n − 1 points, a wedge of circles with vanishing higher homotopy groups; induction along the homotopy exact sequence immediately proves asphericity (our own). Verifying local triviality of the Fadell–Neuwirth projection is the geometric step (our own).

**Wikipedia:** [Configuration space (mathematics)](https://en.wikipedia.org/wiki/Configuration_space_%28mathematics%29), [Braid group](https://en.wikipedia.org/wiki/Braid_group). It says: “More specifically, configuration spaces in mathematics are particular examples of configuration spaces in physics in the particular case of several non-colliding particles.”

**Sources:**

- E. Fadell and L. Neuwirth, Configuration spaces (1962)
- C. Kassel and V. Turaev, Braid Groups (2008)

### Quasifibrations keep the homotopy exact sequence without homotopy lifting

**Remember:** Asking each fiber to include weakly into its homotopy fiber preserves the homotopy exact sequence and proves Dold–Thom.

*Rules out counterexamples.* Rank \#10067. MSC 55R65 (Generalizations of fiber spaces and bundles in algebraic topology), 55R05. arXiv math.AT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A surjective map p : E → B is a quasifibration if for every b ∈ B and e ∈ p<sup>-1</sup>(b), the induced map p\_\* : π<sub>i</sub>(E, p<sup>-1</sup>(b), e) → π<sub>i</sub>(B, b) is an isomorphism for all i ≥ 0 (equivalently, each fiber includes by a weak equivalence into the homotopy fiber).

**Problem.** Every quasifibration has a long exact sequence of homotopy groups … → π<sub>i</sub>(F) → π<sub>i</sub>(E) → π<sub>i</sub>(B) → π<sub>i−1</sub>(F) → …, and a map that is a quasifibration over two open sets and their intersection is a global quasifibration (Dold–Thom criterion), proving π\_\*(SP<sup>∞</sup>(X)) ≅ H̃\_\*(X).

**How the definition helps.** Replacing strict homotopy lifting by its exact consequence on relative homotopy groups yields the homotopy long exact sequence literally by plugging p\_\* into the pair exact sequence of (E, F) (our own). The real work is Dold and Thom's pasting lemma for unions of distinguished open sets via the five lemma (our own).

**Wikipedia:** [Quasi-fibration](https://en.wikipedia.org/wiki/Quasi-fibration). It says: “Equivalently, one can define a quasifibration to be a continuous map such that the inclusion of each fibre into its homotopy fibre is a weak equivalence. One of the main applications of quasifibrations lies in proving the Dold-Thom theorem.”

**Sources:**

- A. Dold and R. Thom, Quasifaserungen und unendliche symmetrische Produkte (1958)

### Clifford modules graded modulo 8 give an algebraic real Bott periodicity

**Remember:** Grading Clifford modules mod 8 mirrors Cl<sub>k+8</sub> Morita equivalence, giving an algebraic real Bott periodicity.

*Makes the theorem clean to state or prove.* Rank \#8188. MSC 55R45 (Homology and homotopy of BO and BU; Bott periodicity), 55N15, 15A66. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A graded Clifford module over Cl<sub>k</sub> is a ℤ/2-graded real representation of the Clifford algebra of ℝ<sup>k</sup> with negative-definite quadratic form. Let M<sub>k</sub> be the Grothendieck group of graded Cl<sub>k</sub>-modules and A<sub>k</sub> = M<sub>k</sub> / i<sup>\*</sup> M<sub>k+1</sub> the quotient by modules extending to Cl<sub>k+1</sub>.

**Problem.** The Atiyah–Bott–Shapiro map sends a graded Cl<sub>k</sub>-module to a difference bundle on (D<sup>k</sup>, S<sup>k−1</sup>), giving a ring isomorphism A\_\* ≅ KO<sup>-\*</sup>(pt) whose 8-periodicity matches the Morita periodicity Cl<sub>k+8</sub> ≅ Cl<sub>k</sub> ⊗ ℝ(16).

**How the definition helps.** Because Cl<sub>k+8</sub> is a 16 × 16 matrix algebra over Cl<sub>k</sub>, Morita equivalence immediately identifies the module categories in degrees k and k + 8, giving algebraic 8-periodicity on the nose (our own). Proving that the Atiyah–Bott–Shapiro homomorphism is an isomorphism into KO<sup>-\*</sup>(pt) uses Bott periodicity and generates the Spin Thom class (our own).

**Wikipedia:** [Clifford module](https://en.wikipedia.org/wiki/Clifford_module). It says: “A fundamental result on Clifford modules is that the Morita equivalence class of a Clifford algebra (the equivalence class of the category of Clifford modules over it) depends only on the signature p − q (mod 8). This is an algebraic form of Bott periodicity.”

**Sources:**

- M. F. Atiyah, R. Bott, and A. Shapiro, Clifford modules (1964)

### Frame bundles turn structure group reductions into sections of G/H

**Remember:** Packaging all ordered bases of E into a principal GL<sub>k</sub>-bundle turns H-structures into sections of the G/H-bundle.

*True by definition.* Rank \#1728. MSC 55R10 (Fiber bundles in algebraic topology), 55R25. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The frame bundle F(E) of a rank-k vector bundle E → B is the principal GL(k, ℝ)-bundle whose fiber over x is the set of ordered bases of E<sub>x</sub>. A reduction of the structure group of a principal G-bundle P to a closed subgroup H is a principal H-subbundle Q ⊆ P.

**Problem.** A principal G-bundle P → B admits a reduction of structure group to H if and only if the associated bundle P ×<sub>G</sub> (G/H) → B admits a global continuous section. In particular, every real vector bundle over a paracompact base reduces from GL(k, ℝ) to O(k) (a Euclidean metric) because GL(k, ℝ)/O(k) is contractible.

**How the definition helps.** Given a section s : B → P/H, its preimage under the quotient P → P/H is immediately an H-invariant subbundle Q whose fibers are single H-cosets (our own). Conversely, an H-subbundle picks out a unique coset in each fiber; the existence work then moves entirely to the topology of the homogeneous fiber G/H (our own).

**Wikipedia:** [Frame bundle](https://en.wikipedia.org/wiki/Frame_bundle), [G-structure on a manifold](https://en.wikipedia.org/wiki/G-structure_on_a_manifold). It says: “The fiber of F(E) over a point x is the set of all ordered bases, or frames, for Ex. The general linear group acts naturally on F(E) via a change of basis, giving the frame bundle the structure of a principal GL(k,ℝ)-bundle (where k is the rank of E).”

**Sources:**

- N. Steenrod, The Topology of Fibre Bundles (1951)
- S. Kobayashi and K. Nomizu, Foundations of Differential Geometry (1963)

### The homotopy kernel of a homotopy kernel is a loop space

**Remember:** Defining ker(f) = A ×<sub>B</sub> \* and ΩB = \* ×<sub>B</sub> \* makes pasting two pullbacks turn ker(ker(f)) into ΩB automatically.

*True by definition. Confidence: medium.* Rank \#7115. MSC 55R05 (Fiber spaces in algebraic topology), 55P35, 18N60. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** In a pointed ∞-category with finite limits, the kernel of f: A → B is the homotopy pullback ker(f) = A ×<sub>B</sub> \*. The loop object ΩB is the base point pulled back along itself, \* ×<sub>B</sub> \*.

**Problem.** The homotopy kernel of ker(f) → A is equivalent to ΩB. Iteration gives the long fiber sequence … → ΩA → ΩB → ker(f) → A → B.

**How the definition helps.** Pasting the two pullback squares shows that the kernel of ker(f) → A is \* ×<sub>B</sub> \*, which is ΩB by definition. An ordinary kernel of a kernel is trivial, but a homotopy pullback of the point along itself gives loops.

**nLab:** [fiber sequence](https://ncatlab.org/nlab/show/fiber+sequence). It says: “in contrast to the ordinary kernel of a kernel, which is necessarily trivial, the homotopy kernel of a homotopy kernel is typically far from trivial, but is a loop space object.”

**Sources:**

- [R. M. Switzer, Algebraic Topology — Homotopy and Homology, Springer (1975)](https://doi.org/10.1007/978-3-642-61923-6)

### Compactifying total spaces turns bundle sums into Thom smash products

**Remember:** Defining Th(V) as the one-point compactification of V makes Th(V ⊞ W) ≅ Th(V) ∧ Th(W) directly from V<sup>+</sup> × W<sup>+</sup>.

*True by definition.* Rank \#9478. MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 55P40. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a finite-dimensional vector bundle V over a compact Hausdorff base, its Thom space Th(V) is the one-point compactification of the total space: V with one point at infinity added.

**Problem.** Let V → X and W → Y be vector bundles over compact Hausdorff bases. The Thom space of their exterior sum over X × Y, whose total space is V × W, is homeomorphic to Th(V) ∧ Th(W).

**How the definition helps.** The product V⁺ × W⁺ contains V × W as an open subspace (our own explanation). Collapsing its complement gives a compact Hausdorff space with one point at infinity. The collapsed complement consists exactly of pairs with a base point, which defines the smash product.

**nLab:** [Thom space](https://ncatlab.org/nlab/show/Thom+space). It says: “For X a compact topological space, Th(V) is a model for the one-point compactification of the total space V.”

**Sources:** none listed.

### Defining homotopy fibers as pullbacks makes base change preserve them

**Remember:** Defining the homotopy fiber of g as the homotopy pullback of g along {d} → D lets pullback pasting preserve it.

*True by definition.* Rank \#3061. MSC 55R05 (Fiber spaces in algebraic topology), 55U35. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For g: C → D and d ∈ D, the homotopy fiber over d is the homotopy pullback of C → D ← {d}. Its points are pairs (c,γ) with γ a path from g(c) to d.

**Problem.** Suppose a square with maps f: A → B, g: C → D and h: B → D is a homotopy pullback. Then for each b in B, the homotopy fiber of f over b is equivalent to the homotopy fiber of g over h(b).

**How the definition helps.** Pasting the pullback over b to the given homotopy pullback computes the homotopy pullback over h(b). The homotopy pullback pasting law therefore identifies the two fibers.

**nLab:** [homotopy pullback](https://ncatlab.org/nlab/show/homotopy+pullback). It says: “which implies the claim by the pasting law for (homotopy) pullbacks.”

**Paper or page:** [Lemma 7.8.](https://hott.github.io/book/hott-online-82-g578b85c.pdf). It says: “is a pullback square and let b : B. Then fib<sub>f</sub>(b) ≃ fib<sub>g</sub>(h(b)).”

**Sources:**

- [The Univalent Foundations Program, Homotopy Type Theory, Chapter 7](https://hott.github.io/book/hott-online-82-g578b85c.pdf)

### Lefschetz pencils slice varieties into nodal fibers to compute topology

**Remember:** Slicing a variety by a nodal hyperplane pencil lets Picard–Lefschetz monodromy and vanishing cycles compute H\_\*(V).

*Makes the theorem clean to state or prove.* Rank \#7204. MSC 55R55 (Fiberings with singularities in algebraic topology), 14D05. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Lefschetz pencil on a smooth projective variety V ⊆ ℙ<sup>N</sup> is a 1-parameter family of hyperplane sections parametrized by ℙ<sup>1</sup> whose base locus is smooth and every singular fiber has at most one ordinary double point (node).

**Problem.** Blowing up the base locus of a Lefschetz pencil produces a singular fibration Ṽ → ℙ<sup>1</sup> whose monodromy around each critical value acts by the Picard–Lefschetz reflection along a vanishing sphere, proving the Lefschetz hyperplane theorem.

**How the definition helps.** Allowing only nondegenerate quadratic singularities confines all topology change across a critical fiber to attaching a single n-cell along a vanishing sphere (our own). Showing that generic pencils in a projective embedding satisfy the Lefschetz condition uses Bertini's theorem and dual-variety dimension counts (our own).

**Wikipedia:** [Lefschetz pencil](https://en.wikipedia.org/wiki/Lefschetz_pencil). It says: “In mathematics, a Lefschetz pencil is a construction in algebraic geometry considered by Solomon Lefschetz, used to analyse the algebraic topology of an algebraic variety V.”

**Sources:**

- K. Lamotke, The topology of complex projective varieties after S. Lefschetz (1981)
- C. Voisin, Hodge Theory and Complex Algebraic Geometry II (2003)

### Numerable bundles make classification theorems work over every base

**Remember:** Requiring a partition of unity on the trivializing cover supplies weights for classifying maps B → BG over any base.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9512. MSC 55R15 (Classification of fiber spaces or bundles in algebraic topology), 55R10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An open cover is numerable when it has a subordinate partition of unity. A fibre bundle is numerable when it is trivial over each set of some numerable open cover.

**Problem.** Over any base B, homotopy classes of maps B → BG classify isomorphism classes of numerable principal G-bundles. The projection of every numerable fibre bundle is a Hurewicz fibration.

**How the definition helps.** A partition of unity on the trivializing cover gives the weights to build the classifying map B → BG (our own explanation). Dold's theorem on numerable covers glues the local fibrations into a global Hurewicz fibration.

**nLab:** [numerable fiber bundle](https://ncatlab.org/nlab/show/numerable+fiber+bundle), [numerable open cover](https://ncatlab.org/nlab/show/numerable+open+cover). It says: “For the theory of fiber bundles to be well-behaved one typically needs to restrict to those that have a local trivialization not just over any open cover but over a numerable open cover”

**Sources:**

- [Albrecht Dold, Partitions of unity in the theory of fibrations, Ann. of Math. 78 (1963) 223–255](https://doi.org/10.2307/1970341)

### Reversing fibers flips odd-rank Thom classes, killing twice the Euler class

**Remember:** Uniqueness of the fiberwise Thom class makes v ↦ −v send u to (−1)<sup>n</sup> u, forcing 2e(E) = 0 in odd rank.

*True by definition. Confidence: medium.* Rank \#3600. MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 57R20, 55R40. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let π : E → B be a real vector bundle of rank n ≥ 1 with an orientation: an orientation of each fibre that matches the standard orientation of ℝⁿ in local product charts. Let E₀ be the set of nonzero vectors of E. A Thom class is a class u in Hⁿ(E, E₀; ℤ) that restricts, on each fibre F, to the generator of Hⁿ(F, F ∖ {0}; ℤ) ≅ ℤ given by the orientation. The Thom isomorphism theorem says that exactly one such u exists, and that b ↦ π<sup>\*</sup>b ⌣ u is an isomorphism Hᵏ(B; ℤ) → Hᵏ⁺ⁿ(E, E₀; ℤ). The Euler class e(E) in Hⁿ(B; ℤ) is the pullback of u along the zero section B → E.

**Problem.** Reversing the orientation of E changes e(E) to −e(E). If the rank n is odd, then 2e(E) = 0. For example, let M be a closed, connected, oriented manifold of odd dimension n. Then Hⁿ(M; ℤ) ≅ ℤ has no element of order 2, so the Euler class of the tangent bundle of M is zero.

**How the definition helps.** Uniqueness of the Thom class does the work. The opposite orientation has the Thom class −u, so its Euler class is −e. The map v ↦ −v is an isomorphism of E onto itself. On each fibre it is minus the identity, with determinant (−1)ⁿ, so for odd n it reverses the orientation. It therefore pulls u back to −u. It fixes the zero section, so e = −e, and 2e = 0 (our own account). The work is the Thom isomorphism theorem, which gives the uniqueness of u. Its proof starts with trivial bundles and glues with Mayer–Vietoris sequences. The Euler class can also be defined as an obstruction to a nonzero section, or by a spectral sequence; with those definitions the sign rule is not so direct.

**Wikipedia:** [Euler class](https://en.wikipedia.org/wiki/Euler_class), [Orientation of a vector bundle](https://en.wikipedia.org/wiki/Orientation_of_a_vector_bundle). It says: “The Euler class e(E) is the image of u under the composition of these maps. … Orientation: If Ē is E with the opposite orientation, then e(Ē) = −e(E).”

**Sources:**

- [J. W. Milnor and J. D. Stasheff, Characteristic Classes, Annals of Mathematics Studies 76, Princeton University Press, 1974](https://doi.org/10.1515/9781400881826)

### Schedules glue Hurewicz fibrations over numerable covers

**Remember:** Partitioning \[0, 1\] by a cover schedule chains local lifts continuously, gluing local Hurewicz fibrations.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11147. MSC 55R05 (Fiber spaces in algebraic topology), 55R70. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix an open cover of B. A schedule for a path on \[0,1\] splits \[0,1\] into successive closed intervals and assigns an open set of the cover to each. The path fits it when each interval of positive length maps into its assigned set.

**Problem.** Suppose B has a locally finite numerable open cover. If p: Y → B restricts to a Hurewicz fibration over each cover member, then p is a Hurewicz fibration.

**How the definition helps.** A schedule tells a path when to switch from one local lift to the next, so the local fibrations can be chained along it (our own explanation). Dyer and Eilenberg's schedule theorem makes this choice continuous in the path, which gives a global lifting rule.

**nLab:** [schedule](https://ncatlab.org/nlab/show/schedule), [Hurewicz connection](https://ncatlab.org/nlab/show/Hurewicz+connection). It says: “The original motivation for the notion of schedules was to prove the globalisation theorem for (Hurewicz) fibrations.”

**Sources:**

- [Eldon Dyer, Samuel Eilenberg, Globalizing fibrations by schedules, Fundamenta Mathematicae 130 (1988) 125–136](https://doi.org/10.4064/fm-130-2-125-136)

### Covering-space transfer recovers quotient cohomology as group invariants

**Remember:** Summing all n lifts of each base simplex makes transfer-after-pullback multiply by n, isolating rational quotient invariants.

*True by definition. Confidence: medium.* Rank \#9143. MSC 55R12 (Transfer for fiber spaces and bundles in algebraic topology), 57M10, 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For an n-sheeted covering map p : Y → X, the transfer homomorphism τ : C<sub>k</sub>(X) → C<sub>k</sub>(Y) sends each singular simplex in X to the sum of its n distinct lifts to Y, inducing maps on homology and cohomology.

**Problem.** For an n-sheeted regular cover with deck group G, transfer after pullback multiplies by n, so H<sup>\*</sup>(X; ℚ) ≅ H<sup>\*</sup>(Y; ℚ)<sup>G</sup>.

**How the definition helps.** Both formulas hold on chains, because p sends each lift of σ back to σ. For the quotient by G, the lifts of a simplex are the images of one lift under G. So p<sup>\*</sup> ∘ τ<sup>\*</sup> is the sum of the maps g<sup>\*</sup> over G. Each p<sup>\*</sup>(a) is fixed by G, because p ∘ g = p. A class b that G fixes has p<sup>\*</sup>(τ<sup>\*</sup>(b)) = nb, so b = p<sup>\*</sup>(τ<sup>\*</sup>(b)/n). And p<sup>\*</sup> is injective because τ<sup>\*</sup> ∘ p<sup>\*</sup> = n (our own account of Hatcher's proof). The work is in lifting simplices. In the example the antipodal map has degree (−1)<sup>m+1</sup> on Sᵐ. With F = ℤ/2 the statement fails: H¹(ℝP²; ℤ/2) ≠ 0 but H¹(S²; ℤ/2) = 0. The quote is about fibre bundles; the case of a covering, whose fibre of n points has Euler characteristic n, is our own.

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “For fiber bundles, this can also be understood in terms of a transfer map τ: H<sub>\*</sub>(B) → H<sub>\*</sub>(E) – note that this is a lifting and goes "the wrong way" – whose composition with the projection map p<sub>\*</sub>: H<sub>\*</sub>(E) → H<sub>\*</sub>(B) is multiplication by the Euler class of the fiber”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Adams operations ψ<sup>k</sup> act as ring maps on K(X), solving Hopf invariant one

**Remember:** Newton polynomials in exterior powers give ring maps ψ<sup>k</sup> with ψ<sup>k</sup>(L) = L<sup>k</sup>, solving Hopf invariant one in half a page.

*Makes the theorem clean to state or prove.* Rank \#2153. MSC 55S25 (K-theory operations and generalized cohomology operations in algebraic topology), 55N15. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For each integer k ≥ 1, the Adams operation ψ<sup>k</sup> : K(X) → K(X) is the unique natural ring homomorphism sending every complex line bundle L to its k-th tensor power L<sup>⊗k</sup>, constructed on general bundles via the k-th Newton polynomial in exterior powers Λ<sup>i</sup>(E).

**Problem.** The operations ψ<sup>k</sup> satisfy ψ<sup>k</sup> ∘ ψ<sup>ℓ</sup> = ψ<sup>kℓ</sup>, ψ<sup>k</sup>(x) = k<sup>m</sup> x on K̃(S<sup>2m</sup>), and ψ<sup>p</sup>(x) ≡ x<sup>p</sup> (mod p); comparing ψ<sup>2</sup> ψ<sup>3</sup> = ψ<sup>3</sup> ψ<sup>2</sup> on a two-cell complex proves Hopf invariant one in under a page (Adams–Atiyah).

**How the definition helps.** By the splitting principle, Newton's power-sum formula makes ψ<sup>k</sup> automatically additive and multiplicative on sums of line bundles (our own). On a two-cell complex S<sup>2m</sup> ∪ e<sup>4m</sup>, the single commutativity identity ψ<sup>2</sup> ψ<sup>3</sup>(x) = ψ<sup>3</sup> ψ<sup>2</sup>(x) produces 2<sup>m</sup>(2<sup>m</sup> − 1) ≡ 0 (mod 3) and forces m ∈ {1, 2, 4} (our own).

**Wikipedia:** [Adams operation](https://en.wikipedia.org/wiki/Adams_operation). It says: “In mathematics, an Adams operation, denoted ψk for natural numbers k, is a cohomology operation in topological K-theory, or any allied operation in algebraic K-theory or other types of algebraic construction, defined on a pattern introduced by Frank Adams.”

**Sources:**

- J. F. Adams and M. F. Atiyah, K-theory and the Hopf invariant (1966)

### The infinite symmetric product turns reduced homology into homotopy

**Remember:** Taking the free commutative topological monoid SP<sup>∞</sup>(X) makes π<sub>k</sub>(SP<sup>∞</sup>(X)) satisfy the Eilenberg–Steenrod axioms for H̃<sub>k</sub>(X).

*Makes the theorem clean to state or prove.* Rank \#1959. MSC 55S15 (Symmetric products and cyclic products in algebraic topology), 55N10, 55Q10. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a pointed space (X, x<sub>0</sub>), the infinite symmetric product SP<sup>∞</sup>(X) is the colimit of the symmetric powers SP<sup>n</sup>(X) = X<sup>n</sup> / Σ<sub>n</sub> under adding x<sub>0</sub>; algebraically, it is the free commutative topological monoid on X with x<sub>0</sub> as identity.

**Problem.** For every connected CW complex X, there is a natural isomorphism π<sub>k</sub>(SP<sup>∞</sup>(X)) ≅ H̃<sub>k</sub>(X; ℤ) for all k ≥ 0, giving a purely homotopical construction of singular homology and of Eilenberg–MacLane spaces SP<sup>∞</sup>(S<sup>n</sup>) ≃ K(ℤ, n) (Dold–Thom theorem).

**How the definition helps.** Because SP<sup>∞</sup>(X) is the free abelian monoid on X, it sends cofiber sequences A → X → X/A to quasifibrations SP<sup>∞</sup>(A) → SP<sup>∞</sup>(X) → SP<sup>∞</sup>(X/A), turning the homotopy exact sequence directly into the homology exact sequence (our own). Verifying the quasifibration criterion and the sphere value SP<sup>∞</sup>(S<sup>0</sup>) = ℕ is Dold and Thom's proof (our own).

**Wikipedia:** [Dold–Thom theorem](https://en.wikipedia.org/wiki/Dold%E2%80%93Thom_theorem), [Symmetric product (topology)](https://en.wikipedia.org/wiki/Symmetric_product_%28topology%29). It says: “In algebraic topology, the Dold-Thom theorem states that the homotopy groups of the infinite symmetric product of a connected CW complex are the same as its reduced homology groups.”

**Sources:**

- A. Dold and R. Thom, Quasifaserungen und unendliche symmetrische Produkte (1958)

### Via Sq<sup>n</sup>, Hopf invariant one forces n to be a power of two

**Remember:** Writing a ∪ a = Sq<sup>n</sup>(a) mod 2 forces odd Hopf invariant maps to vanish whenever Adem relations decompose Sq<sup>n</sup>.

*True by definition.* Rank \#4422. MSC 55S10 (Steenrod algebra), 55Q25. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For n ≥ 2 and a map f: S²ⁿ⁻¹ → Sⁿ, let C be the space made by attaching a 2n-cell to Sⁿ along f. Let a and b generate the integral cohomology of C in degrees n and 2n. The Hopf invariant H(f) is the integer with a ∪ a = H(f)·b.

**Problem.** For n ≥ 2, an odd Hopf invariant for f: S²ⁿ⁻¹ → Sⁿ forces n to be a power of two.

**How the definition helps.** Modulo 2, a ∪ a is Sqⁿ(a), so H(f) is odd exactly when Sqⁿ(a) is nonzero. If n is not a power of two, the Adem relations write Sqⁿ as a sum of composites of smaller positive squares. Each composite passes through a degree strictly between n and 2n, where C has no cohomology, so Sqⁿ(a) = 0 (our own explanation).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra), [Hopf invariant](https://en.wikipedia.org/wiki/Hopf_invariant). It says: “The proof uses the fact that each Sqᵏ is decomposable for k which is not a power of 2; that is, such an element is a product of squares of strictly smaller degree.”

**Sources:**

- [J. Adem, The iteration of the Steenrod squares in algebraic topology, Proceedings of the National Academy of Sciences 38 (1952) 720–726](https://doi.org/10.1073/pnas.38.8.720)
- [J. F. Adams, On the non-existence of elements of Hopf invariant one, Annals of Mathematics 72 (1960) 20–104](https://doi.org/10.2307/1970147)

### The Euler class is the primary obstruction to a nowhere-zero section

**Remember:** Pulling the Thom class u back along a nowhere-zero section gives 0, making e(E) = s<sub>0</sub><sup>\*</sup>(u) the primary obstruction.

*True by definition.* Rank \#1193. MSC 55S40 (Sectioning fiber spaces and bundles in algebraic topology), 55R40, 57R20. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For an oriented rank-n real vector bundle E → B with nonzero-vector complement E<sub>0</sub> and Thom class u ∈ H<sup>n</sup>(E, E<sub>0</sub>; ℤ), the Euler class is e(E) = s<sub>0</sub><sup>\*</sup>(u) ∈ H<sup>n</sup>(B; ℤ), the pullback of u along the zero section s<sub>0</sub> : B → E.

**Problem.** If E admits a nowhere-zero section, then e(E) = 0; moreover, e(E) equals the primary obstruction class in H<sup>n</sup>(B; π<sub>n−1</sub>(S<sup>n−1</sup>)) to constructing a nowhere-zero section over the n-skeleton, and on TM of a closed oriented manifold ⟨e(TM), \[M\]⟩ = χ(M).

**How the definition helps.** Any section s : B → E is homotopic to the zero section s<sub>0</sub> along fibers, so if s lands in E<sub>0</sub> then s<sup>\*</sup>(u) factors through H<sup>n</sup>(E<sub>0</sub>, E<sub>0</sub>) = 0, forcing e(E) = s<sub>0</sub><sup>\*</sup>(u) = s<sup>\*</sup>(u) = 0 in one line (our own). Matching e(E) with the obstruction cocycle and Euler characteristic uses the Thom isomorphism and Poincaré–Hopf index count (our own).

**Wikipedia:** [Euler class](https://en.wikipedia.org/wiki/Euler_class). It says: “In mathematics, specifically in algebraic topology, the Euler class is a characteristic class of oriented, real vector bundles. Like other characteristic classes, it measures how "twisted" the vector bundle is. In the case of the tangent bundle of a smooth manifold, it generalizes the classical notion of Euler characteristic.”

**Sources:**

- J. Milnor and J. Stasheff, Characteristic Classes (1974)

### The total Steenrod square is a ring map computing squares on projective space

**Remember:** Packaging all Steenrod squares into Sq(a) = ∑ Sq<sup>i</sup>(a) turns Cartan's formula into a ring homomorphism.

*True by definition.* Rank \#6845. MSC 55S10 (Steenrod algebra). arXiv math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The total square of a mod 2 cohomology class a is Sq(a) = ∑ᵢ Sqⁱ(a), the sum of all its Steenrod squares. The sum is finite, because Sqⁱ(a) vanishes when i exceeds the degree of a.

**Problem.** In H\*(ℝP∞; 𝔽₂) = 𝔽₂\[x\], with x in degree 1, the square Sqⁱ(xⁿ) is the binomial coefficient C(n, i) mod 2 times xⁿ⁺ⁱ.

**How the definition helps.** The Cartan formula says exactly that the total square Sq is a ring map, and a ring map is fixed by its value on the generator. The axioms give Sq(x) = x + x², so Sq(xⁿ) = (x + x²)ⁿ. The binomial theorem gives Sqⁱ(xⁿ) as the part of degree n + i.

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “The Cartan relation implies that the total square Sq := Sq⁰ + Sq¹ + Sq² + ⋯ is a ring homomorphism”

**Sources:** none listed.

### Reduced p-th powers and Bockstein generate the odd-prime Steenrod algebra

**Remember:** Combining reduced p-th powers P<sup>i</sup> of degree 2i(p − 1) with the Bockstein β generates all stable mod-p operations.

*Makes the theorem clean to state or prove.* Rank \#8550. MSC 55S10 (Steenrod algebra), 55S05. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For an odd prime p, the Steenrod reduced powers P<sup>i</sup> : H<sup>n</sup>(X; 𝔽<sub>p</sub>) → H<sup>n+2i(p−1)</sup>(X; 𝔽<sub>p</sub>) are stable cohomology operations satisfying P<sup>0</sup> = id, P<sup>i</sup>(x) = x<sup>p</sup> for deg(x) = 2i, P<sup>i</sup>(x) = 0 for deg(x) &lt; 2i, and the Cartan formula.

**Problem.** The mod-p Steenrod algebra 𝒜<sub>p</sub> of all stable mod-p cohomology operations is the graded Hopf algebra generated by the Bockstein β and the reduced powers P<sup>i</sup> subject to the odd-prime Adem relations.

**How the definition helps.** Separating the even-degree powers P<sup>i</sup> from the odd-degree Bockstein β matches the cyclic-group cohomology H<sup>\*</sup>(Bℤ/p; 𝔽<sub>p</sub>) = Λ(u) ⊗ 𝔽<sub>p</sub>\[t\] and yields a Cartan coproduct making 𝒜<sub>p</sub> a Hopf algebra (our own). Proving that β and P<sup>i</sup> exhaust all stable operations is Cartan and Serre's computation of H<sup>\*</sup>(K(𝔽<sub>p</sub>, n); 𝔽<sub>p</sub>) (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “For a given prime number p, the Steenrod algebra Ap is the graded Hopf algebra over the field 𝔽p of order p, consisting of all stable cohomology operations for mod p cohomology. It is generated by the Steenrod squares introduced by Norman Steenrod (1947) for p=2, and by the Steenrod reduced pth powers introduced in Steenrod (1953a, 1953b) and the Bockstein homomorphism for p&gt;2.”

**Sources:**

- N. E. Steenrod and D. B. A. Epstein, Cohomology Operations (1962)

### Admissible sequences of small excess give H<sup>\*</sup>(K(ℤ/2, n); 𝔽<sub>2</sub>)

**Remember:** Filtering Steenrod monomials by excess &lt; n removes redundant squares and produces a polynomial basis for K(ℤ/2, n).

*Makes the theorem clean to state or prove.* Rank \#9738. MSC 55S10 (Steenrod algebra), 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A finite sequence I of positive integers is admissible when each term is at least twice the next. Its excess is the first term minus the sum of the others. Sqᴵ is the composite of the Steenrod squares with these exponents in order, and the empty sequence gives the identity, with excess zero.

**Problem.** For n ≥ 1, let ιₙ be the fundamental mod 2 class on K(ℤ/2,n). The mod 2 cohomology of K(ℤ/2,n) is the polynomial ring on the classes Sqᴵ(ιₙ) for admissible I of excess less than n.

**How the definition helps.** A square Sqⁱ is zero on classes of degree below i and is the cup square on classes of degree i (our own). So Sqᴵ(ιₙ) is zero when the excess of I exceeds n and is a square when it equals n (our own explanation). Serre's spectral sequence computation shows that the remaining admissible composites, including ιₙ itself, are free polynomial generators.

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “where I is an admissible sequence, form a basis (the Serre–Cartan basis) for the mod 2 Steenrod algebra, called the admissible basis.”

**Sources:**

- [J.-P. Serre, Cohomologie modulo 2 des complexes d'Eilenberg–MacLane, Commentarii Mathematici Helvetici 27 (1953) 198–232](https://doi.org/10.1007/BF02564562)

### Pontryagin–Thom collapse classifies \[M<sup>m</sup>, S<sup>n</sup>\] by framed cobordism

**Remember:** Taking a regular preimage f<sup>-1</sup>(p) with pulled-back normal framing bijects \[M<sup>m</sup>, S<sup>n</sup>\] with framed (m − n)-cobordism.

*True by definition.* Rank \#5845. MSC 55S37 (Classification of mappings in algebraic topology), 55N22. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A framed submanifold of M<sup>m</sup> of codimension n is a closed submanifold N<sup>m−n</sup> ⊆ M equipped with a trivialization of its normal bundle. Given a smooth map f : M<sup>m</sup> → S<sup>n</sup> transverse to a point p ∈ S<sup>n</sup>, the preimage f<sup>-1</sup>(p) inherits a framing by pulling back a basis of T<sub>p</sub> S<sup>n</sup>.

**Problem.** The Pontryagin–Thom correspondence induces a bijection between homotopy classes \[M<sup>m</sup>, S<sup>n</sup>\] and framed cobordism classes Ω<sup>fr</sup><sub>m−n</sub>(M); for M = S<sup>m</sup>, this identifies π<sub>m</sub>(S<sup>n</sup>) with framed (m − n)-manifolds in ℝ<sup>m</sup>.

**How the definition helps.** Given a framed submanifold N ⊆ M, collapsing the complement of a framed tubular neighborhood N × D<sup>n</sup> to the basepoint of S<sup>n</sup> = D<sup>n</sup>/∂D<sup>n</sup> builds the inverse map directly, and a framed cobordism in M × \[0, 1\] collapses to a homotopy (our own). Transversality and tubular neighborhood uniqueness do the differential-topological work (our own).

**Wikipedia:** [Thom space](https://en.wikipedia.org/wiki/Thom_space), [Cobordism](https://en.wikipedia.org/wiki/Cobordism). It says: “In mathematics, the Thom space, Thom complex, or Pontryagin–Thom construction (named after René Thom and Lev Pontryagin) of algebraic topology and differential topology is a topological space associated to a vector bundle, over any paracompact space.”

**Sources:**

- J. Milnor, Topology from the Differentiable Viewpoint (1965)
- L. S. Pontryagin, Smooth manifolds and their applications in homotopy theory (1955)

### Postnikov towers decompose every space into K(π<sub>n</sub>, n) fibrations

**Remember:** Truncating homotopy above degree n builds a tower ⋯ → X<sub>2</sub> → X<sub>1</sub> with Eilenberg–MacLane fibers K(π<sub>n</sub>, n).

*True by definition.* Rank \#4441. MSC 55S45 (Postnikov systems, k-invariants), 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Postnikov tower of a connected space X is a tower of fibrations ⋯ → X<sub>2</sub> → X<sub>1</sub> under X where X → X<sub>n</sub> induces isomorphisms on π<sub>i</sub> for i ≤ n and π<sub>i</sub>(X<sub>n</sub>) = 0 for i &gt; n.

**Problem.** The homotopy fiber of each stage X<sub>n</sub> → X<sub>n−1</sub> is an Eilenberg–MacLane space K(π<sub>n</sub>(X), n), reconstructing X inductively via k-invariants.

**How the definition helps.** The two conditions give the fibre F through one exact sequence. A fibration has a long exact sequence … → πᵢ₊₁(Xₙ₋₁) → πᵢ(F) → πᵢ(Xₙ) → πᵢ(Xₙ₋₁) → …. The map πᵢ(Xₙ) → πᵢ(Xₙ₋₁) is an isomorphism for i &lt; n, because both groups are πᵢ(X). Above n both groups vanish, and πₙ(Xₙ₋₁) = 0. So πₙ(F) ≅ πₙ(X), and the other homotopy groups of F vanish (our own account). The work is the construction: one attaches cells of dimension n + 2 and higher to X to kill the homotopy groups above n. The tower holds more than the groups: S² and S³ × ℂP<sup>∞</sup> have isomorphic homotopy groups and are not homotopy equivalent (our own).

**Wikipedia:** [Postnikov system](https://en.wikipedia.org/wiki/Postnikov_system). It says: “Each map pₙ : Xₙ → Xₙ₋₁ is a fibration, and so the fiber Fₙ is an Eilenberg–MacLane space, K(πₙ(X),n). … Postnikov systems exist on connected CW complexes, and there is a weak homotopy-equivalence between X and its inverse limit, …”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The Hopf–Whitney theorem classifies \[X<sup>n</sup>, Y\] by H<sup>n</sup>(X; π<sub>n</sub>(Y))

**Remember:** Pulling back the fundamental class ι<sub>n</sub> ∈ H<sup>n</sup>(Y; π<sub>n</sub>(Y)) identifies \[X<sup>n</sup>, Y\] ≅ H<sup>n</sup>(X; π<sub>n</sub>(Y)) for (n − 1)-connected Y.

*Makes the theorem clean to state or prove.* Rank \#9197. MSC 55S37 (Classification of mappings in algebraic topology), 55S35. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For an (n − 1)-connected space Y (n ≥ 1), the Hurewicz isomorphism H<sub>n</sub>(Y) ≅ π<sub>n</sub>(Y) and universal coefficients yield a canonical fundamental class ι<sub>n</sub> ∈ H<sup>n</sup>(Y; π<sub>n</sub>(Y)) corresponding to the identity map of π<sub>n</sub>(Y).

**Problem.** If X is a CW complex of dimension at most n and Y is (n − 1)-connected, then f ↦ f<sup>\*</sup>(ι<sub>n</sub>) is a bijection from homotopy classes \[X, Y\] to H<sup>n</sup>(X; π<sub>n</sub>(Y)) (Hopf–Whitney classification theorem); for Y = S<sup>n</sup>, \[X, S<sup>n</sup>\] ≅ H<sup>n</sup>(X; ℤ).

**How the definition helps.** Because Y has no homotopy below degree n, the first Postnikov stage Y → K(π<sub>n</sub>(Y), n) is an (n + 1)-equivalence, so maps from an n-dimensional CW complex X into Y match maps into K(π<sub>n</sub>(Y), n), which are literally H<sup>n</sup>(X; π<sub>n</sub>(Y)) (our own). Alternatively, obstruction theory sees only a single nonzero obstruction in degree n (our own).

**Wikipedia:** [Hopf–Whitney theorem](https://en.wikipedia.org/wiki/Hopf%E2%80%93Whitney_theorem). It says: “In mathematics, especially algebraic topology and homotopy theory, the Hopf–Whitney theorem is a result relating the homotopy classes between a CW complex and a multiply connected space with singular cohomology classes of the former with coefficients in the first nontrivial homotopy group of the latter.”

**Sources:**

- G. W. Whitehead, Elements of Homotopy Theory (1978)
- H. Whitney, The maps of an n-complex into an n-sphere (1937)

### Stiefel–Whitney classes obstruct linearly independent bundle sections

**Remember:** Splitting off k independent sections gives E ≅ E' ⊕ ε<sup>k</sup>, so Whitney sum immediately forces w<sub>i</sub>(E) = 0 for all i &gt; n − k.

*Makes the theorem clean to state or prove.* Rank \#7622. MSC 55S40 (Sectioning fiber spaces and bundles in algebraic topology), 55R40. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A set of k everywhere linearly independent sections of a rank-n real vector bundle E → B defines a trivial rank-k subbundle ε<sup>k</sup> ⊆ E, and equivalently a global section of the associated Stiefel manifold bundle V<sub>k</sub>(E) → B.

**Problem.** If a rank-n real vector bundle E admits k everywhere linearly independent sections, then w<sub>i</sub>(E) = 0 for all i &gt; n − k; in particular, w<sub>n−k+1</sub>(E) is the mod-2 reduction of the primary obstruction to k independent sections.

**How the definition helps.** Using a fiber metric to take the orthogonal complement splits E ≅ E' ⊕ ε<sup>k</sup> with rank(E') = n − k, so w(E) = w(E')·1 immediately vanishes above degree n − k (our own). Identifying w<sub>n−k+1</sub>(E) directly with the Stiefel-bundle obstruction cocycle in H<sup>n−k+1</sup>(B; π<sub>n−k</sub>(V<sub>k</sub>(ℝ<sup>n</sup>))) is Stiefel and Whitney's original theorem (our own).

**Wikipedia:** [Stiefel–Whitney class](https://en.wikipedia.org/wiki/Stiefel%E2%80%93Whitney_class). It says: “If the Stiefel–Whitney class of index i is nonzero, then there cannot exist (n−i+1) everywhere linearly independent sections of the vector bundle. A nonzero nth Stiefel–Whitney class indicates that every section of the bundle must vanish at some point.”

**Sources:**

- J. Milnor and J. Stasheff, Characteristic Classes (1974)
- N. Steenrod, The Topology of Fibre Bundles (1951)

### Whitehead towers build n-connected covers dual to Postnikov towers

**Remember:** Killing π<sub>i</sub> for i ≤ n while keeping higher homotopy turns universal covers and the Hopf map into Whitehead stages.

*True by definition.* Rank \#8842. MSC 55S45 (Postnikov systems, k-invariants), 57M10. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The homotopy group πᵢ(X) of a space X with a base point is the set of maps Sⁱ → X that respect base points, up to homotopy (deformation). A space is n-connected if it is path-connected and πᵢ = 0 for 1 ≤ i ≤ n. An n-connected cover of a path-connected space X is a map X⟨n⟩ → X from an n-connected space that induces isomorphisms on πᵢ for all i &gt; n. Some authors write X⟨n + 1⟩ for this space. A Whitehead tower of X is a sequence of fibrations (maps along which homotopies lift) … → X⟨2⟩ → X⟨1⟩ → X in which each composite X⟨n⟩ → X is an n-connected cover.

**Problem.** Let X be a path-connected space with a universal cover: a simply connected space with a covering map to X, a map under which each point has an open neighbourhood U whose preimage is a disjoint union of copies of U. This map is a 1-connected cover of X. The Hopf map S³ → S² is a 2-connected cover of S². Every connected CW complex (a space built from cells) has a Whitehead tower. For n ≥ 2, the fibre of X⟨n⟩ → X⟨n − 1⟩ is an Eilenberg–MacLane space K(πₙ(X), n − 1): its only nonzero homotopy group is πₙ(X), in degree n − 1.

**How the definition helps.** Both examples are checked against the definition. A covering map induces isomorphisms on πᵢ for i ≥ 2, because maps and homotopies from spheres of dimension at least 2 lift to the cover. The Hopf map is a fibre bundle with fibre S¹, and πᵢ(S¹) = 0 for i ≥ 2. So its long exact sequence of homotopy groups gives πᵢ(S³) ≅ πᵢ(S²) for i ≥ 3, and S³ is 2-connected. The same sequence gives the fibre in general (our own account). The work is the existence of the tower. One maps X⟨n − 1⟩ to a K(πₙ(X), n) by a map that is an isomorphism on πₙ, turns this map into a fibration, and takes its fibre.

**Wikipedia:** [Postnikov system](https://en.wikipedia.org/wiki/Postnikov_system). It says: “Instead of killing off all higher homotopy groups, the Whitehead tower iteratively kills off lower homotopy groups. … Notice X₁ → X is the universal cover of X since it is a covering space with a simply connected cover.”

**Sources:**

- [G. W. Whitehead, Fiber spaces and the Eilenberg homology groups, Proceedings of the National Academy of Sciences 38 (1952) 426–430](https://doi.org/10.1073/pnas.38.5.426)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Postnikov k-invariants classify each fibration stage by one cohomology class

**Remember:** Classifying the principal K(π<sub>n</sub>, n)-fibration X<sub>n</sub> → X<sub>n−1</sub> by k<sub>n+1</sub> ∈ H<sup>n+1</sup>(X<sub>n−1</sub>; π<sub>n</sub>) records a space inductively.

*True by definition.* Rank \#10388. MSC 55S45 (Postnikov systems, k-invariants), 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** In a Postnikov tower ⋯ → X<sub>n</sub> → X<sub>n−1</sub> → ⋯ of a simple connected space X, the n-th k-invariant is the cohomology class k<sub>n+1</sub> ∈ H<sup>n+1</sup>(X<sub>n−1</sub>; π<sub>n</sub>(X)) corresponding to the classifying map X<sub>n−1</sub> → K(π<sub>n</sub>(X), n + 1) whose homotopy fiber is X<sub>n</sub>.

**Problem.** A simple connected CW complex X is determined up to weak homotopy equivalence by its homotopy groups π<sub>n</sub>(X) together with its sequence of Postnikov k-invariants k<sub>n+1</sub> ∈ H<sup>n+1</sup>(X<sub>n−1</sub>; π<sub>n</sub>(X)).

**How the definition helps.** Representing H<sup>n+1</sup>(−; π<sub>n</sub>) by K(π<sub>n</sub>, n + 1) turns the principal fibration X<sub>n</sub> → X<sub>n−1</sub> with fiber ΩK(π<sub>n</sub>, n + 1) ≃ K(π<sub>n</sub>, n) into the pullback of the universal path fibration along k<sub>n+1</sub> (our own). Constructing the classifying map and handling non-simple π<sub>1</sub>-actions via local coefficients is Postnikov's theorem (our own).

**Wikipedia:** [Postnikov system](https://en.wikipedia.org/wiki/Postnikov_system). It says: “For a space X, this is a list of spaces {Xn}n≥0 where πk(Xn) = πk(X) for k≤n and 0 for k&gt;n and a series of maps ϕn:Xn→Xn−1 that are fibrations with Eilenberg-MacLane spaces K(πn(X),n) as fibers.”

**Sources:**

- A. Hatcher, Algebraic Topology (2002)
- M. M. Postnikov, Determination of the homology groups of a space by means of the homotopy invariants (1951)

### Exterior powers give K(X) a λ-ring structure generating K-operations

**Remember:** Packaging exterior powers into λ<sub>t</sub>(E) = ∑ \[Λ<sup>i</sup> E\] t<sup>i</sup> makes λ<sub>t</sub>(E ⊕ F) = λ<sub>t</sub>(E)λ<sub>t</sub>(F) and generates all K-operations.

*True by definition.* Rank \#8619. MSC 55S25 (K-theory operations and generalized cohomology operations in algebraic topology), 55N15. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A λ-ring is a commutative ring R equipped with operations λ<sup>n</sup> : R → R (n ≥ 0) such that λ<sup>0</sup>(x) = 1, λ<sup>1</sup>(x) = x, and λ<sub>t</sub>(x + y) = λ<sub>t</sub>(x) λ<sub>t</sub>(y) for the power series λ<sub>t</sub>(x) = ∑<sub>n≥0</sub> λ<sup>n</sup>(x) t<sup>n</sup>, obeying universal exterior-power identities for products and compositions.

**Problem.** Exterior powers of vector bundles make topological K-theory K(X) a special λ-ring, whose λ-operations generate all stable and unstable operations on K(X), including the Adams operations ψ<sup>k</sup> and γ-filtration.

**How the definition helps.** Because Λ<sup>n</sup>(E ⊕ F) ≅ ⨁<sub>i+j=n</sub> Λ<sup>i</sup>(E) ⊗ Λ<sup>j</sup>(F), the generating series λ<sub>t</sub> sends bundle direct sums to power-series products and extends immediately to virtual bundles x − y in K(X) via λ<sub>t</sub>(x − y) = λ<sub>t</sub>(x)/λ<sub>t</sub>(y) (our own). Verifying the product and composition axioms uses the splitting principle and symmetric functions (our own).

**Wikipedia:** [Λ-ring](https://en.wikipedia.org/wiki/%CE%9B-ring). It says: “In algebra, a λ-ring or lambda ring is a commutative ring together with some operations λn on it that behave like the exterior powers of vector spaces. Many rings considered in K-theory carry a natural λ-ring structure.”

**Sources:**

- M. F. Atiyah and D. O. Tall, Group representations, λ-rings and the J-homomorphism (1969)

### Representability turns cohomology operations into classes on K(π, n)

**Remember:** Because K(π, n) represents H<sup>n</sup>(−; π), every natural operation H<sup>n</sup>(−; π) → H<sup>m</sup>(−; G) is a single class in H<sup>m</sup>(K(π, n); G).

*True by definition.* Rank \#4490. MSC 55S05 (Primary cohomology operations in algebraic topology), 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A cohomology operation is a natural map from one cohomology functor to another. The Eilenberg–MacLane space K(π,n) is a space whose only nonzero homotopy group is π in degree n. On CW complexes, degree n cohomology with coefficients π is the set of homotopy classes of maps to K(π,n).

**Problem.** Let π and G be abelian groups and let n and q be positive. On CW complexes, natural operations from degree n with coefficients π to degree q with coefficients G correspond to the elements of H<sup>q</sup>(K(π,n); G).

**How the definition helps.** This is the Yoneda lemma: a natural operation is fixed by its value on the universal class, the identity map of K(π,n). Every input class is a pullback of the universal class, so naturality sends it to the pullback of that value. Conversely, any class in H<sup>q</sup>(K(π,n); G) defines an operation by pullback.

**nLab:** [cohomology operation](https://ncatlab.org/nlab/show/cohomology+operation). It says: “by the Yoneda lemma, (non-abelian/unstable) cohomology operations are in natural bijection with homotopy classes of maps between classifying spaces.”

**Wikipedia:** [Cohomology operation](https://en.wikipedia.org/wiki/Cohomology_operation). It says: “Cohomology of CW complexes is representable by an Eilenberg–MacLane space, so by the Yoneda lemma a cohomology operation of type (n,q,π,G) is given by a homotopy class of maps K(π,n) → K(G,q).”

**Sources:**

- [J.-P. Serre, Cohomologie modulo 2 des complexes d'Eilenberg–MacLane, Commentarii Mathematici Helvetici 27 (1953) 198–232](https://doi.org/10.1007/BF02564562)

### The Pontryagin square refines mod-2 cup squares into H<sup>4n</sup>(X; ℤ/4)

**Remember:** Lifting a mod-2 2n-cocycle to an integral cochain squares it mod 4 via u ⌣ u + u ⌣<sub>1</sub> δu, refining cup squares.

*Makes the theorem clean to state or prove.* Rank \#12670. MSC 55S05 (Primary cohomology operations in algebraic topology). arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** For a mod-2 cohomology class x ∈ H<sup>2n</sup>(X; ℤ/2) represented by an integral cochain lift u (with δu = 2v), the Pontryagin square 𝒫(x) ∈ H<sup>4n</sup>(X; ℤ/4) is the class of u ⌣ u + u ⌣<sub>1</sub> δu reduced modulo 4.

**Problem.** The Pontryagin square is a natural unstable cohomology operation H<sup>2n</sup>(X; ℤ/2) → H<sup>4n</sup>(X; ℤ/4) reducing mod 2 to x ⌣ x and obeying 𝒫(x + y) = 𝒫(x) + 𝒫(y) + 2(x ⌣ y), classifying homotopy classes of 4-complexes into S<sup>2</sup> and spin quadratic forms.

**How the definition helps.** Adding the Steenrod ⌣<sub>1</sub> correction term makes u ⌣ u + u ⌣<sub>1</sub> δu a cocycle modulo 4 independent of the integral lift u, because changing u by 2w shifts the square by a multiple of 4 plus a coboundary (our own). Proving naturality and the quadratic cross-term formula uses the cochain Leibniz rule for ⌣<sub>1</sub> (our own).

**Wikipedia:** [Pontryagin cohomology operation](https://en.wikipedia.org/wiki/Pontryagin_cohomology_operation). It says: “In mathematics, a Pontryagin cohomology operation is a cohomology operation taking cohomology classes in H2n(X,Z/prZ) to H2pn(X,Z/pr+1Z) for some prime number p. When p=2 these operations were introduced by Pontryagin (1942) and were named Pontrjagin squares by Whitehead (1949)”

**Sources:**

- J. H. C. Whitehead, On simply connected, 4-dimensional polyhedra (1949)
- E. Thomas, A generalization of the Pontrjagin square cohomology operation (1956)

### Nonzero higher Massey products obstruct formality of spaces and dg-algebras

**Remember:** Higher Massey products are quasi-isomorphism invariants vanishing on formal dg-algebras, obstructing Kähler metrics.

*Makes the theorem clean to state or prove.* Rank \#11409. MSC 55S30 (Massey products), 55P62. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A differential graded algebra A is formal if it is connected by a zigzag of quasi-isomorphisms to its cohomology algebra H<sup>\*</sup>(A) with zero differential. Higher n-fold Massey products ⟨a<sub>1</sub>, …, a<sub>n</sub>⟩ are defined recursively when lower Massey products vanish, modulo indeterminacy.

**Problem.** If a space or dg-algebra is formal (such as every compact Kähler manifold by Deligne–Griffiths–Morgan–Sullivan), then all triple and higher Massey products vanish (contain zero); hence a nonzero Massey product obstructs formality and Kähler structures.

**How the definition helps.** On a dg-algebra with zero differential, every choosing cochain for a vanishing product can be taken to be zero, so all Massey products contain zero, and quasi-isomorphisms preserve Massey products (our own). Proving that compact Kähler manifolds are actually formal requires the ∂∂̄-lemma (our own).

**Wikipedia:** [Massey product](https://en.wikipedia.org/wiki/Massey_product). It says: “In algebraic topology and homotopical algebra, a Massey product is a higher order cohomology operation on the cohomology of differential graded (dg-)algebras introduced by William S. Massey in 1958, which is closely related to the associativity of the cup product. Massey products obstruct formality and weak equivalences between dg-algebras.”

**Sources:**

- P. Deligne, P. Griffiths, J. Morgan, and D. Sullivan, Real homotopy theory of Kähler manifolds (1975)

### Obstruction theory reduces bundle sectioning to cohomology in H<sup>n+1</sup>(B; π<sub>n</sub>(F))

**Remember:** Extending a section cell by cell over a CW base turns each obstruction into a cohomology class in H<sup>n+1</sup>(B; π<sub>n</sub>(F)).

*Makes the theorem clean to state or prove.* Rank \#4356. MSC 55S35 (Obstruction theory in algebraic topology), 55S40. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a fiber bundle F → E → B over a CW complex with a section s defined on the n-skeleton B<sup>n</sup>, the obstruction cochain c(s) ∈ C<sup>n+1</sup>(B; π<sub>n</sub>(F)) assigns to each (n + 1)-cell the homotopy class in π<sub>n</sub>(F) of s restricted to its boundary sphere in a local trivialization.

**Problem.** The obstruction cochain c(s) is a cocycle whose cohomology class \[c(s)\] ∈ H<sup>n+1</sup>(B; π<sub>n</sub>(F)) vanishes if and only if s can be modified on the n-cells to extend over the (n + 1)-skeleton B<sup>n+1</sup>.

**How the definition helps.** Over a single cell D<sup>n+1</sup>, the bundle trivializes as D<sup>n+1</sup> × F, so extending a section over the cell is literally filling a sphere S<sup>n</sup> → F, measured by π<sub>n</sub>(F); altering s on n-cells shifts c(s) by the coboundary of the difference cochain (our own). Proving δc(s) = 0 uses the homotopy addition theorem on (n + 2)-cells (our own).

**Wikipedia:** [Obstruction theory](https://en.wikipedia.org/wiki/Obstruction_theory). It says: “In the original work of Stiefel and Whitney, characteristic classes were defined as obstructions to the existence of certain fields of linear independent vectors. Obstruction theory turns out to be an application of cohomology theory to the problem of constructing a section of a bundle.”

**Sources:**

- N. Steenrod, The Topology of Fibre Bundles (1951)
- G. W. Whitehead, Elements of Homotopy Theory (1978)

### Finite symmetric products SP<sup>n</sup>(X) filter homology by unordered tuples

**Remember:** Quotienting X<sup>n</sup> by Σ<sub>n</sub> filters SP<sup>∞</sup>(X) by finite unordered configurations, turning SP<sup>n</sup>(S<sup>2</sup>) into ℂP<sup>n</sup>.

*Makes the theorem clean to state or prove.* Rank \#5237. MSC 55S15 (Symmetric products and cyclic products in algebraic topology), 55R80. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The n-th symmetric product SP<sup>n</sup>(X) = X<sup>n</sup> / Σ<sub>n</sub> is the space of unordered n-tuples of points in X, with basepoint embeddings SP<sup>n</sup>(X) ↪︎ SP<sup>n+1</sup>(X) inserting the basepoint.

**Problem.** The symmetric power SP<sup>n</sup>(ℂP<sup>1</sup>) is homeomorphic to ℂP<sup>n</sup> via roots of monic polynomials, and for a compact Riemann surface C, the homology of SP<sup>n</sup>(C) is completely determined by Macdonald's generating-series formula.

**How the definition helps.** Viewing an unordered n-tuple on ℂP<sup>1</sup> as the roots of a degree-n homogeneous binary polynomial identifies SP<sup>n</sup>(S<sup>2</sup>) with ℂP<sup>n</sup> immediately (our own). Computing the rational and integral cohomology of general SP<sup>n</sup>(X) uses Steenrod's splitting of ΣSP<sup>∞</sup>(X) into subquotients SP<sup>n</sup>(X)/SP<sup>n−1</sup>(X) (our own).

**Wikipedia:** [Symmetric product (topology)](https://en.wikipedia.org/wiki/Symmetric_product_%28topology%29). It says: “In algebraic topology, the nth symmetric product of a topological space consists of the unordered n-tuples of its elements. If one fixes a basepoint, there is a canonical way of embedding the lower-dimensional symmetric products into the higher-dimensional ones.”

**Sources:**

- I. G. Macdonald, Symmetric products of an algebraic curve (1962)
- A. Hatcher, Algebraic Topology (2002)

### Obstruction cochains reduce extending maps to cohomology in H<sup>n+1</sup>(X; π<sub>n</sub>(Y))

**Remember:** Evaluating f on each (n + 1)-cell's boundary builds an obstruction cocycle vanishing iff f extends after editing n-cells.

*True by definition. Confidence: medium.* Rank \#11603. MSC 55S35 (Obstruction theory in algebraic topology), 55S36. arXiv math.AT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** For a map f : X<sup>n</sup> → Y into an n-simple space, the obstruction cochain c(f) ∈ C<sup>n+1</sup>(X; π<sub>n</sub>(Y)) assigns each oriented (n + 1)-cell the homotopy class of f on its attaching S<sup>n</sup>.

**Problem.** The obstruction cochain is a cocycle, and f extends to X<sup>n+1</sup> after modifying it on the n-cells if and only if its cohomology class \[c(f)\] ∈ H<sup>n+1</sup>(X; π<sub>n</sub>(Y)) vanishes.

**How the definition helps.** Claim (1) is the definition, cell by cell: a map on the boundary sphere of a disc extends over the disc exactly when it is null-homotopic. The work is in (2) and (3). Two maps on Xⁿ that agree on Xⁿ⁻¹ differ on each n-cell by an element of πₙ(Y). This gives a difference cochain in Cⁿ(X; πₙ(Y)), and the two obstruction cochains differ by its coboundary. Every n-cochain arises in this way (our own summary of the proof in Bredon). The quoted text numbers the skeleta one lower: its n-cochain has coefficients in πₙ₋₁(Y).

**Wikipedia:** [Obstruction theory](https://en.wikipedia.org/wiki/Obstruction_theory). It says: “These assignments define an n-cochain with coefficients in πₙ₋₁(Y). Amazingly, this cochain turns out to be a cocycle and so defines a cohomology class in the nth cohomology group of X with coefficients in πₙ₋₁(Y).”

**Sources:**

- [S. Eilenberg, Cohomology and continuous mappings, Annals of Mathematics 41 (1940)](https://doi.org/10.2307/1968828)
- [G. E. Bredon, Topology and Geometry, Graduate Texts in Mathematics 139, Springer, 1993](https://doi.org/10.1007/978-1-4757-6848-0)

### Universal n-truncation collapses iterated cutoffs to the lower degree

**Remember:** Defining n-truncation by the universal map into n-types makes τ<sub>≤m</sub> τ<sub>≤n</sub> X ≃ τ<sub>≤m</sub> X immediate for m ≤ n.

*True by definition.* Rank \#11433. MSC 55S45 (Postnikov systems, k-invariants), 55P15. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An n-type is a space with no nonzero homotopy groups above degree n. The n-truncation of a space is its universal map to an n-type. That is, every map from the space to an n-type factors through it, uniquely up to homotopy.

**Problem.** Truncating first at one nonnegative degree and then at another is equivalent to truncating once at the lower degree.

**How the definition helps.** Let m ≤ n, so every m-type is also an n-type. A map to an m-type then factors through the n-truncation and through its m-truncation, which is the universal property of the m-truncation (our own argument). In the other order, the m-truncation is already an n-type, so the n-truncation does not change it.

**nLab:** [n-truncated object of an (infinity,1)-category](https://ncatlab.org/nlab/show/n-truncated+object+of+an+%28infinity%2C1%29-category). It says: “Under mild conditions there is for each n a universal way to send an arbitrary object A to its n-truncation”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Example 4.16 and §4.3, Postnikov Towers](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### The cup square is a cohomology operation that is not a homomorphism

**Remember:** Requiring only natural set maps H<sup>n</sup>(−; π) → H<sup>m</sup>(−; G) admits the cup square x ↦ x ⌣ x even when not additive.

*True by definition.* Rank \#13344. MSC 55S05 (Primary cohomology operations in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Write Hⁿ(X; π) for the cohomology of a space X in degree n with coefficients in an abelian group π. A cohomology operation is a natural transformation θ from the functor Hⁿ(−; π) to the functor Hᵐ(−; G), where both functors take values in sets. So θ gives a function Hⁿ(X; π) → Hᵐ(X; G) for every space X, and θ(f<sup>\*</sup>y) = f<sup>\*</sup>θ(y) for every map f : X → Y and every class y on Y. Here f<sup>\*</sup> is the map that f induces on cohomology. The definition does not ask that θ is a homomorphism of groups.

**Problem.** Let R be a commutative ring, so that the cup product ⌣ makes the cohomology of a space with coefficients in R a graded ring. For every n, the cup square x ↦ x ⌣ x is a cohomology operation from Hⁿ(−; R) to H²ⁿ(−; R). For R = ℤ and n = 2 it is not a homomorphism. On S² × S², let a and b be the pullbacks of a generator of H²(S²; ℤ) along the two projections. Then a² = b² = 0 and (a + b)² = 2ab, which is not zero. For R = ℤ/2 the cup square is a homomorphism in every degree, because yx = xy and 2xy = 0 there. It is the Steenrod square Sqⁿ.

**How the definition helps.** Naturality is immediate: f<sup>\*</sup> is a ring homomorphism for the cup product, so f<sup>\*</sup>(x ⌣ x) = f<sup>\*</sup>x ⌣ f<sup>\*</sup>x. The cup square counts as an operation only because the definition asks for functions and not for homomorphisms. The work is the cup product itself: its definition on cochains and the proof that induced maps respect it. On S² × S², the Künneth formula gives the cohomology ring ℤ\[a, b\]/(a², b²), so ab generates H⁴ ≅ ℤ (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “For example, if we take cohomology with coefficients in a ring R, the cup product squaring operation yields a family of cohomology operations: Hⁿ(X;R) → H²ⁿ(X;R) x ↦ x ⌣ x. Cohomology operations need not be homomorphisms of graded rings; see the Cartan formula below.”

**Sources:**

- [J.-P. Serre, Cohomologie modulo 2 des complexes d'Eilenberg–MacLane, Commentarii Mathematici Helvetici 27 (1953) 198–232](https://doi.org/10.1007/BF02564562)

### Triple Massey products detect linking when all cup products vanish

**Remember:** When ab = bc = 0, choosing bounding cochains ds = αβ and dt = βγ yields ⟨a, b, c⟩ = \[sγ ± αt\], detecting the Borromean rings.

*Makes the theorem clean to state or prove.* Rank \#12509. MSC 55S30 (Massey products), 57K10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let a, b, c be cohomology classes of a space with ab = 0 and bc = 0, and let p be the degree of a. Choose cocycles α, β, γ for them and cochains s and t with ds = αβ and dt = βγ. Then sγ − (−1)ᵖαt is a cocycle, and the triple Massey product ⟨a, b, c⟩ is its class. Other choices change the class by an element ax + yc, so ⟨a, b, c⟩ is defined up to such elements.

**Problem.** Triple Massey products are well-defined modulo ideals generated by a and c, and a nonzero triple Massey product proves the Borromean rings are linked even though all pairwise linking numbers vanish.

**How the definition helps.** The cohomology rings of the two complements are isomorphic: the groups agree by Alexander duality, and all products of classes of positive degree are 0 (our own). So cup products cannot tell the links apart. The Massey product does not change under homotopy equivalence, and the complement of three unlinked circles is homotopy equivalent to a wedge of circles and 2-spheres, where every Massey product is 0 (our own). The ambiguity a₁x + ya₃ is 0 because all products of degree 1 classes vanish. The work is the computation of ⟨a₁, a₂, a₃⟩, which uses surfaces bounded by the rings (our own summary).

**Wikipedia:** [Massey product](https://en.wikipedia.org/wiki/Massey_product). It says: “If u, v, and w are 1-cochains dual to the 3 rings, then the cup product of any pair is a multiple of the corresponding linking number and so zero, while the Massey product of all three elements is non-zero, showing that the Borromean rings are linked.”

**Sources:**

- [W. S. Massey, Higher order linking numbers, Journal of Knot Theory and Its Ramifications 7 (1998), 393–414](https://doi.org/10.1142/S0218216598000206)

### Leibniz differentials turn the Serre spectral sequence into a ring machine

**Remember:** A multiplicative spectral sequence obeys d(xy) = d(x)y + (−1)<sup>j</sup> x d(y), computing H<sup>\*</sup>(ℂP<sup>n</sup>) and loop spaces algebraically.

*Makes the theorem clean to state or prove.* Rank \#1319. MSC 55T10 (Serre spectral sequences), 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A multiplicative cohomological spectral sequence has a bigraded algebra on each page, with product induced from the previous page. Each differential is a derivation: d(xy) = d(x)y + (−1)ʲx d(y) for x of total degree j.

**Problem.** The integral cohomology ring of complex projective space is H\*(ℂPⁿ; ℤ) = ℤ\[x\]/(xⁿ⁺¹) with x in degree 2. Letting n grow gives H\*(ℂP∞; ℤ) = ℤ\[x\].

**How the definition helps.** Differentials are derivations, so in the circle bundle S²ⁿ⁺¹ → ℂPⁿ the differential d₂ multiplies by x, its value on the fibre generator (our own calculation). The sphere has no cohomology in degrees 1 to 2n, so multiplication by x is an isomorphism up to degree 2n. Then xⁿ⁺¹ = 0 because ℂPⁿ has dimension 2n. The finite calculations stabilize degreewise for ℂP∞.

**nLab:** [multiplicative spectral sequence](https://ncatlab.org/nlab/show/multiplicative+spectral+sequence). It says: “A spectral sequence is called multiplicative or a spectral ring if there is a bi-graded algebra structure on each page such that the differentials act as graded derivations of total degree 1.”

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence). It says: “We then see that d(ix) = x² by the Leibniz rule telling us that the 4,0 coordinate must be x² since there can be no nontrivial homology until degree 2n + 1.”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Fibre-basis classes collapse the Serre spectral sequence (Leray–Hirsch)

**Remember:** Global classes restricting to a basis of H<sup>\*</sup>(F; k) are permanent cycles, forcing every Serre differential to vanish.

*Rules out counterexamples.* Rank \#5192. MSC 55T10 (Serre spectral sequences), 55R20. arXiv math.AT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** Let F → E → B be a fibre bundle over a connected base, with coefficients in a field k. The fibre is totally non-homologous to zero when the restriction H\*(E; k) → H\*(F; k) is onto. That is, some classes on E restrict to a basis of the cohomology of each fibre.

**Problem.** Let p: E → B be a fibre bundle over a path-connected CW base, with fibre F totally non-homologous to zero and each Hⁿ(F;k) finite-dimensional. For any graded linear section s of the restriction, b ⊗ f ↦ p\*(b) ∪ s(f) identifies H\*(B;k) ⊗ H\*(F;k) with H\*(E;k) as H\*(B;k)-modules.

**How the definition helps.** Classes on E that restrict to a fibre basis are permanent cycles, so by the Leibniz rule every differential of the Serre spectral sequence vanishes (our own summary). The H\*(B)-module structure then solves the extension problem, so H\*(E) is free over H\*(B). The Hopf fibration S¹ → S³ → S² shows the need, because H¹(S³) = 0 cannot map onto H¹(S¹) (our own example).

**nLab:** [Leray-Hirsch theorem](https://ncatlab.org/nlab/show/Leray-Hirsch+theorem). It says: “The Leray-Hirsch theorem states sufficient fiberwise condition for the ordinary cohomology of the total space of a fiber bundle with coefficients in a commutative ring to be free module over the cohomology ring of the base space.”

**Wikipedia:** [Leray–Hirsch theorem](https://en.wikipedia.org/wiki/Leray%E2%80%93Hirsch_theorem). It says: “In other words, if for every p, there exist classes c₁,ₚ, …, cₘₚ,ₚ ∈ Hᵖ(E) that restrict, on each fiber F, to a basis of the cohomology in degree p, the map given below is then an isomorphism of H\*(B) modules.”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press (2002)](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf)

### Defining the Euler class as a transgression gives the Gysin sequence

**Remember:** Sending the fiber generator u ∈ H<sup>k</sup>(S<sup>k</sup>) to e = d<sub>k+1</sub>(u) unrolls the two-row Serre sequence into the Gysin LES.

*True by definition.* Rank \#3134. MSC 55T10 (Serre spectral sequences), 55R25. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let E → B be an oriented Sᵏ-bundle with k ≥ 1, and let u generate Hᵏ(Sᵏ) as the orientation prescribes. The Euler class e in Hᵏ⁺¹(B) is the image of u under the differential dₖ₊₁ of the cohomology Serre spectral sequence.

**Problem.** An oriented Sᵏ-bundle over a path-connected CW base has a long exact integral Gysin sequence Hⁿ(B) → Hⁿ⁺ᵏ⁺¹(B) → Hⁿ⁺ᵏ⁺¹(E) → Hⁿ⁺¹(B). The first arrow cups with e, and the second pulls back along the projection.

**How the definition helps.** The E₂ page has only the rows q = 0 and q = k, so the spectral sequence unrolls into a long exact sequence. By the Leibniz rule dₖ₊₁(b·u) = ±b ∪ e, so the map Hⁿ(B) → Hⁿ⁺ᵏ⁺¹(B) is cup with e, and the sequence is the Gysin sequence. That this e equals the Euler class defined by the Thom class is a separate theorem (our own remark).

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence), [Gysin homomorphism](https://en.wikipedia.org/wiki/Gysin_homomorphism). It says: “We see that the only non-trivial differentials are given on the E₂ᵣ-page and are defined by cupping with the Euler class e(ℰ).”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### The Leray spectral sequence computes total cohomology from derived pushforwards

**Remember:** Factoring Γ(X, ℱ) = Γ(Y, f\_\* ℱ) as a composite of left-exact functors gives E<sub>2</sub><sup>p,q</sup> = H<sup>p</sup>(Y; R<sup>q</sup> f\_\* ℱ) ⇒ H<sup>p+q</sup>(X; ℱ).

*Makes the theorem clean to state or prove.* Rank \#2277. MSC 55T05 (General theory of spectral sequences in algebraic topology), 55N30. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a continuous map f : X → Y and a sheaf ℱ of abelian groups on X, the higher direct image R<sup>q</sup> f\_\* ℱ is the sheaf on Y associated to U ↦ H<sup>q</sup>(f<sup>-1</sup>(U); ℱ). The Leray spectral sequence is the Grothendieck composite-functor spectral sequence for Γ(X, −) = Γ(Y, −) ∘ f\_\*.

**Problem.** For any continuous map f : X → Y and sheaf ℱ on X, there is a first-quadrant spectral sequence E<sub>2</sub><sup>p,q</sup> = H<sup>p</sup>(Y; R<sup>q</sup> f\_\* ℱ) converging to H<sup>p+q</sup>(X; ℱ); in particular, if R<sup>q</sup> f\_\* ℱ = 0 for q &gt; 0, then H<sup>\*</sup>(Y; f\_\* ℱ) ≅ H<sup>\*</sup>(X; ℱ).

**How the definition helps.** Because pushforward f\_\* sends injective sheaves on X to flasque (hence Γ(Y, −)-acyclic) sheaves on Y, an injective resolution of ℱ yields a Cartan–Eilenberg resolution whose spectral sequence has E<sub>2</sub><sup>p,q</sup> = H<sup>p</sup>(Y; R<sup>q</sup> f\_\* ℱ) (our own). When f is a fiber bundle, R<sup>q</sup> f\_\* ℤ is the local system of fiber cohomology, recovering the Serre spectral sequence (our own).

**Wikipedia:** [Leray spectral sequence](https://en.wikipedia.org/wiki/Leray_spectral_sequence). It says: “In mathematics, the Leray spectral sequence was a pioneering example in homological algebra, introduced in 1946 by Jean Leray. It is usually seen nowadays as a special case of the Grothendieck spectral sequence.”

**Sources:**

- R. Godement, Topologie algébrique et théorie des faisceaux (1958)
- J. McCleary, A User's Guide to Spectral Sequences (2001)

### Local coefficients let the Serre spectral sequence work over any base

**Remember:** Packaging fiber transport as a local system H<sup>q</sup>(F) absorbs π<sub>1</sub>(B)-monodromy so Serre's sequence needs no simple connectivity.

*Makes the theorem clean to state or prove.* Rank \#4906. MSC 55T10 (Serre spectral sequences), 55N25. arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A local coefficient system on a space B assigns an abelian group to each point and an isomorphism to each homotopy class of paths. The isomorphisms respect constant paths and concatenation. For a fibration over B, the fibre cohomology Hᵗ(F) forms one by transport along paths, so it records how loops in the base act.

**Problem.** Every Serre fibration F → E → B over a path-connected base has a spectral sequence from Hᵖ(B; Hᵗ(F)), with local coefficients, to H\*(E). When π₁(B) acts trivially on H\*(F), for example when B is simply connected, the E₂ term is ordinary cohomology.

**How the definition helps.** The local coefficients absorb the action of π₁(B), so the theorem needs no hypothesis on it. Serre's construction filters E by the parts over the skeleta of B, and its first page is the cellular cochains of B with these coefficients (our own summary). When the action is trivial, the coefficients are constant and E₂ is ordinary cohomology.

**nLab:** [Serre spectral sequence](https://ncatlab.org/nlab/show/Serre+spectral+sequence). It says: “such that the canonical group action of the fundamental group π₁(X) on the ordinary cohomology of the fiber F is trivial (for instance if X is a simply connected topological space)”

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence). It says: “Strictly speaking, what is meant is cohomology with respect to the local coefficient system on B given by the cohomology of the various fibers. Assuming for example, that B is simply connected, this collapses to the usual cohomology.”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Iterating derived exact couples generates spectral sequences automatically

**Remember:** An exact triangle A → A → C → A iterates derived couples on H(C, g∘h), mechanically generating spectral sequences.

*True by definition.* Rank \#527. MSC 55T05 (General theory of spectral sequences in algebraic topology), 55T10. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** An exact couple (A, C, f, g, h) in an abelian category consists of two objects and three maps f : A → A, g : A → C, and h : C → A that are exact at every vertex of the triangle. Then d = g ∘ h satisfies d<sup>2</sup> = 0, and replacing A by im(f) and C by H(C, d) gives a new exact couple.

**Problem.** Iterating the derived couple turns any filtration or tower of long exact sequences into a spectral sequence E<sub>r</sub> = C<sup>(r−1)</sup> with differentials d<sub>r</sub> = g<sup>(r−1)</sup> ∘ h<sup>(r−1)</sup>.

**How the definition helps.** Exactness at A makes d<sup>2</sup> = g ∘ (h ∘ g) ∘ h = 0 instant and guarantees the derived couple is again exact, so the entire machinery of spectral sequences reduces to a single diagram chase (our own). Topological work moves into identifying the E<sub>2</sub> page and convergence (our own).

**Wikipedia:** [Exact couple](https://en.wikipedia.org/wiki/Exact_couple), [Spectral sequence](https://en.wikipedia.org/wiki/Spectral_sequence). It says: “An exact couple is a pair of objects (A, C), together with three homomorphisms between these objects: f : A → A, g : A → C and h : C → A subject to certain exactness conditions ... From here it is straightforward to check that (A', C', f', g', h') is an exact couple.”

**Sources:**

- William S. Massey, Exact couples in algebraic topology I, II, Annals of Mathematics 56 (1952) 363–396
- John McCleary, A User's Guide to Spectral Sequences (2001)

### A contractible path space forces the homology of loops on a sphere

**Remember:** Running the Serre spectral sequence on the contractible fibration ΩS<sup>n+1</sup> → PS<sup>n+1</sup> → S<sup>n+1</sup> forces H\_\*(ΩS<sup>n+1</sup>).

*Makes the theorem clean to state or prove.* Rank \#7006. MSC 55T10 (Serre spectral sequences), 55P35. arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The path space PX of a pointed space X is the space of paths that start at the base point. Evaluating a path at its end point is a fibration PX → X whose fibre is the loop space ΩX.

**Problem.** For n ≥ 1 and i ≥ 0, Hᵢ(ΩSⁿ⁺¹;ℤ) ≅ ℤ if n divides i and is zero otherwise.

**How the definition helps.** The path space is contractible, because each path shrinks back along itself. So the homology Serre spectral sequence of PSⁿ⁺¹ → Sⁿ⁺¹ leaves only the degree-zero corner at its limit. Its two columns force dₙ₊₁ to identify Hⱼ(ΩSⁿ⁺¹) with Hⱼ₊ₙ(ΩSⁿ⁺¹) for every j ≥ 0 (our own explanation). The group H₀(ΩSⁿ⁺¹) is ℤ, and the groups in degrees strictly between zero and n receive no differential, so they vanish.

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence). It says: “However, since the path space is contractible, we know that by the time the sequence gets to E∞, everything becomes 0 except for the group at p = q = 0.”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Transgressive exterior generators make H<sup>\*</sup>(BG; k) a polynomial ring

**Remember:** When odd-degree generators of H<sup>\*</sup>(F; k) transgress to the base row in a contractible total space, H<sup>\*</sup>(B; k) is polynomial.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10748. MSC 55T10 (Serre spectral sequences), 55R40. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** In a fibration F → E → B, a class in Hᵗ(F) is transgressive when it survives to page t+1 of the Serre spectral sequence. Its differential there lands in the base row, and a base class that represents the image is a transgression of it. A simple system of generators is a set of classes whose ordered products over finite subsets, the empty one included, form a basis.

**Problem.** Suppose E is contractible, B is simply connected, and H\*(F;k) has finite type over a field k with a simple system of odd-degree transgressive generators. Then H\*(B;k) is the polynomial ring on chosen transgressions of those generators.

**How the definition helps.** Each generator jumps straight to the base row, so the spectral sequence matches a model in which each exterior generator kills one polynomial generator (our own explanation). Zeeman's comparison theorem makes this comparison rigorous, which gives Borel's transgression theorem. For a compact connected Lie group G, H\*(G;ℚ) has such generators in the universal bundle by Hopf and Borel, so H\*(BG;ℚ) is polynomial.

**Wikipedia:** [Zeeman's comparison theorem](https://en.wikipedia.org/wiki/Zeeman%27s_comparison_theorem). It says: “A crucial point is that f is a "ring homomorphism"; this rests on the technical conditions that uᵢ are "transgressive”

**Sources:**

- [Armand Borel, Sur la cohomologie des espaces fibrés principaux et des espaces homogènes de groupes de Lie compacts, Annals of Mathematics 57 (1953) 115–207](https://doi.org/10.2307/1969728)
- [E. C. Zeeman, A proof of the comparison theorem for spectral sequences, Proc. Cambridge Philos. Soc. 53 (1957) 57–62](https://doi.org/10.1017/S0305004100031984)

### Skeletal filtration builds the Atiyah–Hirzebruch spectral sequence for any E<sup>\*</sup>

**Remember:** Filtering a CW complex X by skeleta gives E<sub>2</sub><sup>p,q</sup> = H<sup>p</sup>(X; E<sup>q</sup>(pt)) converging to any generalized cohomology E<sup>p+q</sup>(X).

*Makes the theorem clean to state or prove.* Rank \#9908. MSC 55T25 (Generalized cohomology and spectral sequences in algebraic topology), 55N20, 19L10. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For a CW complex X and a generalized cohomology theory E<sup>\*</sup>, filtering X by its n-skeleta X<sup>n</sup> produces an exact couple whose spectral sequence—the Atiyah–Hirzebruch spectral sequence—has E<sub>2</sub><sup>p,q</sup> = H<sup>p</sup>(X; E<sup>q</sup>(pt)).

**Problem.** For any finite CW complex (and conditionally in general), the Atiyah–Hirzebruch spectral sequence converges from ordinary cohomology with coefficients in E<sup>\*</sup>(pt) to E<sup>p+q</sup>(X), collapsing rationally.

**How the definition helps.** Relative cohomology of adjacent skeleta E<sup>p+q</sup>(X<sup>p</sup>, X<sup>p−1</sup>) is just cellular cochains with coefficients in E<sup>q</sup>(pt), so the E<sub>1</sub> differential is literally the cellular coboundary (our own). Computing E<sup>\*</sup>(X) moves into determining higher differentials (like Steenrod operations or k-invariants) (our own).

**Wikipedia:** [Atiyah–Hirzebruch spectral sequence](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Hirzebruch_spectral_sequence). It says: “For a CW complex X and a generalized cohomology theory E<sup>•</sup>, it relates the generalized cohomology groups E<sup>i</sup>(X) with 'ordinary' cohomology groups H<sup>j</sup> with coefficients in the generalized cohomology of a point. More precisely, the E<sub>2</sub> term of the spectral sequence is H<sup>p</sup>(X; E<sup>q</sup>(pt)), and the spectral sequence converges conditionally to E<sup>p+q</sup>(X).”

**Sources:**

- Michael F. Atiyah and Friedrich Hirzebruch, Vector bundles and homogeneous spaces, Proc. Symp. Pure Math. 3 (1961) 7–38

### Base-skeleton filtration generalizes Serre and Atiyah–Hirzebruch to E<sup>\*</sup>(F)

**Remember:** Filtering a fibration's total space by preimages of base skeleta B<sup>p</sup> yields E<sub>2</sub><sup>p,q</sup> = H<sup>p</sup>(B; E<sup>q</sup>(F)) ⇒ E<sup>p+q</sup>(X).

*Makes the theorem clean to state or prove.* Rank \#11991. MSC 55T25 (Generalized cohomology and spectral sequences in algebraic topology), 55T10. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Given a Serre fibration F → X → B over a CW base B and a generalized cohomology theory E<sup>\*</sup>, filtering X by the preimages X<sub>p</sub> = π<sup>-1</sup>(B<sup>p</sup>) of the p-skeleta of B gives an exact couple whose spectral sequence is the Atiyah–Hirzebruch–Serre spectral sequence.

**Problem.** For any Serre fibration F → X → B over a CW base and generalized cohomology theory E<sup>\*</sup>, there is a spectral sequence with E<sub>2</sub><sup>p,q</sup> = H<sup>p</sup>(B; E<sup>q</sup>(F)) (with local coefficients) converging conditionally to E<sup>p+q</sup>(X), unifying the Serre and Atiyah–Hirzebruch spectral sequences.

**How the definition helps.** Replacing ordinary cohomology by E<sup>\*</sup> in the exact couple of the skeletal filtration X<sub>p</sub> changes the relative groups E<sup>\*</sup>(X<sub>p</sub>, X<sub>p−1</sub>) directly into cellular cochains on B with coefficients in E<sup>\*</sup>(F), so E<sub>2</sub> is immediate (our own). Convergence for infinite-dimensional bases requires Boardman's conditional convergence framework (our own).

**Wikipedia:** [Atiyah–Hirzebruch spectral sequence](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Hirzebruch_spectral_sequence). It says: “In detail, assume X to be the total space of a Serre fibration with fibre F and base space B. The filtration of B by its n-skeletons Bn gives rise to a filtration of X. There is a corresponding spectral sequence with E2 term Hp(B;Eq(F))”

**Sources:**

- M. F. Atiyah and F. Hirzebruch, Vector bundles and homogeneous spaces (1961)
- R. M. Switzer, Algebraic Topology — Homotopy and Homology (1975)

### The Bockstein spectral sequence reads off p-torsion orders page by page

**Remember:** Defining d<sup>r</sup>(c) = ∂c/p<sup>r</sup> mod p on mod-p homology pairs every ℤ/p<sup>r</sup> integral torsion summand on page r.

*Makes the theorem clean to state or prove.* Rank \#10902. MSC 55T99 (Spectral sequences in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Fix a prime p and a chain complex C of torsion-free abelian groups. The Bockstein spectral sequence of C has first page E¹ = H\_∗(C/pC), the homology modulo p. Its rth differential dʳ takes a chain c with ∂c divisible by pʳ to the class of ∂c/pʳ modulo p.

**Problem.** If every Hₙ(C) is finitely generated, E∞ is the torsion-free quotient of integral homology tensored with 𝔽ₚ. Each cyclic summand ℤ/pʳ in Hₙ(C) gives classes in degrees n+1 and n paired by a nonzero dʳ.

**How the definition helps.** Let z generate a summand ℤ/pʳ of Hₙ(C), with pʳz = ∂c. Then c is a cycle modulo p in degree n+1 with dʳ\[c\] = \[z\] ≠ 0, and earlier differentials vanish on this pair (our own explanation). After page r the pair is gone. A free summand meets no differential, so with finite generation E∞ is the free part tensored with 𝔽ₚ.

**nLab:** [Bockstein spectral sequence](https://ncatlab.org/nlab/show/Bockstein+spectral+sequence). It says: “The Bockstein spectral sequence is traditionally defined by an exact couple in a way that does not manifestly come from a filtered chain complex.”

**Wikipedia:** [Bockstein spectral sequence](https://en.wikipedia.org/wiki/Bockstein_spectral_sequence). It says: “Letting r → ∞ we thus see E∞ is isomorphic to (free part of H\*(C)) ⊗ ℤ/p.”

**Sources:**

- [William Browder, Torsion in H-spaces, Annals of Mathematics 74 (1961), from page 24](https://doi.org/10.2307/1970305)

### Serre classes make Hurewicz hold modulo finite groups

**Remember:** Closing a class 𝒞 of abelian groups under subgroups, quotients, and extensions yields Hurewicz mod 𝒞 and finite π<sub>k</sub>(S<sup>n</sup>).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#11417. MSC 55T10 (Serre spectral sequences), 55Q40. arXiv math.AT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Serre class is a family 𝒞 of abelian groups that contains 0 and is closed under subgroups, quotients and extensions. The finite abelian groups are an example. A map is an isomorphism modulo 𝒞 when its kernel and cokernel lie in 𝒞, so groups in 𝒞 count as zero.

**Problem.** For i,n ≥ 1 with i ≠ n, πᵢ(Sⁿ) is finite, except that π₄ₖ₋₁(S²ᵏ) is ℤ plus a finite group. For simply connected X and n ≥ 2, finiteness of every πᵢ(X) below n makes the nth Hurewicz map an isomorphism modulo finite groups.

**How the definition helps.** A Serre class is closed under subgroups, quotients and extensions, so every step of the spectral sequence proof of the Hurewicz theorem holds modulo 𝒞 (our own explanation). Serre's spectral sequence argument applies this to successive connected covers of spheres. Finite generation and the rational cohomology of K(ℤ,n) then give the exceptional degrees.

**Wikipedia:** [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres). It says: “Jean-Pierre Serre showed that homotopy groups of spheres are all finite except for those of the form πₙ(Sⁿ) or π₄ₙ₋₁(S²ⁿ) (for positive n), when the group is the product of the infinite cyclic group with a finite abelian group.”

**Sources:**

- [Jean-Pierre Serre, Groupes d'homotopie et classes de groupes abéliens, Annals of Mathematics 58 (1953) 258–294](https://doi.org/10.2307/1969789)

### Quillen model categories axiomatize homotopy theory via lifting and factorization

**Remember:** Axiomatizing weak equivalences, fibrations, and cofibrations via lifting and factorization builds Ho(𝒞) without topology.

*True by definition.* Rank \#1413. MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 18N40. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A model category is a bicomplete category equipped with three distinguished classes of morphisms—weak equivalences, fibrations, and cofibrations—satisfying the 2-out-of-3, retract, lifting (cofibrations against trivial fibrations and vice versa), and functorial factorization axioms.

**Problem.** In any model category 𝒞, the homotopy category Ho(𝒞) obtained by inverting weak equivalences is equivalent to the category of bifibrant objects modulo cylinder-object homotopy, unifying spaces, simplicial sets, chain complexes, and spectra.

**How the definition helps.** Factorization replaces any object by a cofibrant or fibrant equivalent, and the lifting axioms let homotopies compose and give well-defined morphism sets \[QX, RY\] in Ho(𝒞) without set-theoretic explosion (our own). Verifying the lifting and factorization axioms in concrete categories (like spaces or simplicial sets) relies on Quillen's small object argument (our own).

**Wikipedia:** [Model category](https://en.wikipedia.org/wiki/Model_category). It says: “In mathematics, particularly in homotopy theory, a model category is a category with distinguished classes of morphisms ('arrows') called 'weak equivalences', 'fibrations' and 'cofibrations' satisfying certain axioms relating them.”

**Sources:**

- D. G. Quillen, Homotopical Algebra (1967)
- M. Hovey, Model Categories (1999)

### Normalized chains equate simplicial abelian groups with chain complexes

**Remember:** Modding out degenerate simplices turns simplicial abelian groups equivalently into chain complexes, matching π<sub>n</sub> with H<sub>n</sub>.

*True by definition.* Rank \#5456. MSC 55U15 (Chain complexes in algebraic topology), 55U10. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** For a simplicial abelian group A<sub>•</sub>, the normalized chain complex N(A) has degree-n group N(A)<sub>n</sub> = ⋂<sub>i&gt;0</sub> ker(d<sub>i</sub>) (equivalently A<sub>n</sub> modulo degenerate simplices) with differential d<sub>0</sub>.

**Problem.** The normalized chain functor N establishes an equivalence of categories between simplicial abelian groups and non-negatively graded chain complexes of abelian groups, under which simplicial homotopy groups π<sub>n</sub>(A) correspond to homology groups H<sub>n</sub>(N(A)) (Dold–Kan correspondence).

**How the definition helps.** Splitting off degenerate simplices removes the redundant simplicial bookkeeping so every n-simplex decomposes uniquely into degeneracies of normalized elements (our own). Rebuilding A<sub>n</sub> as the direct sum of N(A)<sub>k</sub> over surjections \[n\] ↠ \[k\] gives the explicit inverse functor Γ, and matching chain homotopies with simplicial homotopies yields π<sub>n</sub> ≅ H<sub>n</sub> (our own).

**Wikipedia:** [Dold–Kan correspondence](https://en.wikipedia.org/wiki/Dold%E2%80%93Kan_correspondence). It says: “In mathematics, more precisely, in the theory of simplicial sets, the Dold–Kan correspondence (named after Albrecht Dold and Daniel Kan) states that there is an equivalence between the category of (nonnegatively graded) chain complexes and the category of simplicial abelian groups.”

**Sources:**

- P. G. Goerss and J. F. Jardine, Simplicial Homotopy Theory (1999)
- C. A. Weibel, An Introduction to Homological Algebra (1994)

### Filling horns makes Kan complexes behave like topological spaces

**Remember:** Requiring every horn Λ<sup>k</sup>\[n\] → X to fill into an n-simplex lets simplicial homotopy groups work combinatorially like spaces.

*Makes the theorem clean to state or prove.* Rank \#788. MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18N50. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A horn Λᵏ\[n\] is the boundary of the standard simplex Δ\[n\] without its k-th face. A Kan complex is a simplicial set X in which every horn has a filler: each map Λᵏ\[n\] → X extends to Δ\[n\]. The filler supplies the missing face, which serves as a composite of the given faces, as paths compose in a space.

**Problem.** For maps into a Kan complex, simplicial homotopy is an equivalence relation. The homotopy groups of a Kan complex can be defined combinatorially, from simplices whose boundary sits at the base point.

**How the definition helps.** Horn fillers compose homotopies and invert them, so homotopy is symmetric and transitive (our own summary). Fillers in higher dimensions show that these composites are well defined, and the same composite is the group product (our own summary). That these groups agree with those of the geometric realization is a further theorem.

**nLab:** [Kan complex](https://ncatlab.org/nlab/show/Kan+complex), [simplicial homotopy group](https://ncatlab.org/nlab/show/simplicial+homotopy+group), [simplicial homotopy](https://ncatlab.org/nlab/show/simplicial+homotopy). It says: “For such complexes, usually called Kan complexes, homotopy groups may be defined, and, further, the notion of homotopy between maps of an arbitrary semi-simplicial complex into a Kan complex is an equivalence relation.”

**Sources:**

- [Daniel M. Kan, On c.s.s. complexes, American Journal of Mathematics 79 (1957) 449–476](https://doi.org/10.2307/2372558)

### The homotopy hypothesis is a tautology or a theorem, depending on definitions

**Remember:** Modeling ∞-groupoids as Kan complexes or weak homotopy types makes the homotopy hypothesis tautological or a deep theorem.

*True by definition.* Rank \#4266. MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18N50, 55P15. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** One model defines an ∞-groupoid to be a topological space, with weak homotopy equivalences inverted. Another defines it to be a Kan complex, a simplicial set in which every horn extends to a full simplex.

**Problem.** The homotopy hypothesis says that ∞-groupoids are equivalent to topological spaces up to weak homotopy equivalence. The fundamental ∞-groupoid of a space gives the equivalence.

**How the definition helps.** In the space model the hypothesis is a tautology, because the fundamental ∞-groupoid of a space is the space itself. In the Kan model the fundamental ∞-groupoid is the singular complex, and Quillen's equivalence between realization and the singular complex proves the hypothesis.

**nLab:** [homotopy hypothesis](https://ncatlab.org/nlab/show/homotopy+hypothesis), [Kan complex](https://ncatlab.org/nlab/show/Kan+complex). It says: “For instance there is some justification for defining an ∞-groupoid to be equivalently a topological space considered modulo weak homotopy equivalence (see at classical model structure on topological spaces). For this definition the homotopy hypothesis is of course a tautology.”

**Sources:**

- [Daniel Quillen, Homotopical Algebra, Lecture Notes in Mathematics 43, Springer (1967)](https://doi.org/10.1007/BFb0097438)
- [Simon Henry, Edoardo Lanari, On the homotopy hypothesis in dimension 3, Theory Appl. Categ. 39 (2023) 735–768, arXiv:1905.05625](https://arxiv.org/abs/1905.05625)

### Quillen adjunctions induce derived functors and homotopy equivalences

**Remember:** A left adjoint F preserving cofibrations and trivial cofibrations automatically yields total derived functors LF ⊣ RG.

*True by definition.* Rank \#4362. MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 18N40. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An adjunction F : 𝒞 ⇄ 𝒟 : G between model categories is a Quillen adjunction if F preserves cofibrations and trivial cofibrations (equivalently, G preserves fibrations and trivial fibrations). It is a Quillen equivalence if for cofibrant X and fibrant Y, f : F(X) → Y is a weak equivalence iff its adjunct X → G(Y) is one.

**Problem.** Every Quillen adjunction induces a total derived adjunction LF : Ho(𝒞) ⇄ Ho(𝒟) : RG on homotopy categories, which is an equivalence of homotopy categories whenever (F, G) is a Quillen equivalence (e.g., geometric realization and Sing).

**How the definition helps.** By Ken Brown's lemma, a left Quillen functor preserves weak equivalences between cofibrant objects, so precomposing F with cofibrant replacement Q yields a homotopy-invariant functor LF immediately (our own). Checking the Quillen equivalence condition for concrete models (such as simplicial sets ↔︎ topological spaces) is the nontrivial topological work (our own).

**Wikipedia:** [Quillen adjunction](https://en.wikipedia.org/wiki/Quillen_adjunction). It says: “In homotopy theory, a branch of mathematics, a Quillen adjunction between two closed model categories C and D is a special kind of adjunction between categories that induces an adjunction between the homotopy categories Ho(C) and Ho(D) via the total derived functor construction.”

**Sources:**

- D. G. Quillen, Homotopical Algebra (1967)
- M. Hovey, Model Categories (1999)

### Colimit-preserving geometric realization is left adjoint to Sing

**Remember:** Defining \|K\| as the colimit-preserving extension of Δ\[n\] ↦ Δ<sup>n</sup> makes geometric realization left adjoint to Sing.

*True by definition.* Rank \#1648. MSC 55U10 (Simplicial sets and complexes in algebraic topology). arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The geometric realization \|K\| of a simplicial set K glues one topological simplex Δⁿ for each n-simplex of K, along the face and degeneracy maps. Formally, it is the colimit-preserving functor that sends Δ\[n\] to Δⁿ. Sing X is the simplicial set whose n-simplices are the continuous maps Δⁿ → X.

**Problem.** Continuous maps \|K\| → X correspond naturally to simplicial maps K → Sing X.

**How the definition helps.** A map out of a gluing is one map per piece, agreeing on the glue. Here that is a continuous map Δⁿ → X for each n-simplex of K, compatible with the face and degeneracy maps (our own explanation). Such a family is exactly a simplicial map K → Sing X, naturally in K and X.

**nLab:** [geometric realization](https://ncatlab.org/nlab/show/geometric+realization). It says: “Geometric realization is the special case of the general notion of nerve and realization that is induced from the standard cosimplicial topological space”

**Sources:** none listed.

### Defining homotopy limits as derived functors makes them homotopy invariant

**Remember:** Taking right and left derived functors of lim and colim guarantees invariance under objectwise weak equivalences.

*True by definition.* Rank \#4812. MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 18N40, 18A30. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The homotopy category of diagrams is formed by inverting the objectwise weak equivalences. The homotopy limit is the right derived functor of the limit: the closest functor to the limit that is defined on this homotopy category. The homotopy colimit is the left derived functor of the colimit, defined in the same way.

**Problem.** Where the derived functors exist, homotopy limits and colimits send objectwise weak equivalences of diagrams to isomorphisms in the homotopy category.

**How the definition helps.** An objectwise weak equivalence is an isomorphism in the homotopy category of diagrams, and every functor sends isomorphisms to isomorphisms (our own explanation). The work is proving existence and showing that a chosen construction, such as the homotopy pushout, computes the derived functor.

**nLab:** [homotopy limit](https://ncatlab.org/nlab/show/homotopy+limit). It says: “The homotopy limit of a functor F : D → C is, if it exists, the image of F under the right derived functor of the limit functor”

**Wikipedia:** [Homotopy colimit and limit](https://en.wikipedia.org/wiki/Homotopy_colimit_and_limit). It says: “if one (or more) of the spaces used to form the pushout is replaced by a weakly equivalent space, the pushout is not guaranteed to stay weakly equivalent. The homotopy pushout rectifies this defect.”

**Sources:**

- [P. S. Hirschhorn, Model Categories and Their Localizations, Mathematical Surveys and Monographs 99, American Mathematical Society, 2003](https://doi.org/10.1090/surv/099)

### Acyclic models force natural chain maps to agree up to chain homotopy

**Remember:** Free chain functors acyclic on model spaces Δ<sup>n</sup> force natural chain maps to agree up to natural chain homotopy.

*Makes the theorem clean to state or prove.* Rank \#10238. MSC 55U15 (Chain complexes in algebraic topology), 55U25. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Given a category 𝒞 with a set of model objects ℳ, a chain-complex functor F : 𝒞 → Ch<sub>≥0</sub> is free on ℳ if each F<sub>n</sub> is a direct sum of representables ℤ Hom\_𝒞(M\_α, −) for M\_α ∈ ℳ, and acyclic on ℳ if H<sub>k</sub>(F(M)) = 0 for all k &gt; 0 and M ∈ ℳ.

**Problem.** If F is free on ℳ and G is acyclic on ℳ, then any natural transformation H<sub>0</sub>(F) → H<sub>0</sub>(G) lifts to a natural chain map F → G, unique up to natural chain homotopy (Eilenberg–MacLane acyclic models theorem), proving Eilenberg–Zilber and Alexander–Whitney in one stroke.

**How the definition helps.** Freeness on ℳ lets a natural transformation be defined simply by choosing images on the identity elements id<sub>M</sub> ∈ F<sub>n</sub>(M) of the models, where acyclicity of G(M) supplies the needed boundaries inductively in every degree n ≥ 1 (our own). Checking freeness and acyclicity on the contractible model simplices Δ<sup>p</sup> × Δ<sup>q</sup> immediately proves the Eilenberg–Zilber equivalence (our own).

**Wikipedia:** [Acyclic model](https://en.wikipedia.org/wiki/Acyclic_model). It says: “In algebraic topology, a discipline within mathematics, the acyclic models theorem can be used to show that two homology theories are isomorphic. The theorem was developed by topologists Samuel Eilenberg and Saunders MacLane.”

**Sources:**

- S. Eilenberg and S. MacLane, Acyclic models (1953)
- E. H. Spanier, Algebraic Topology (1966)

### Closure-finiteness and weak topology trap compact sets in finite subcomplexes

**Remember:** Requiring closed cells to meet finitely many cells forces infinite cell-picking sets to be discrete, confining compacta.

*Rules out counterexamples.* Rank \#2261. MSC 55U05 (Abstract complexes in algebraic topology), 55P10. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A CW complex is a space built from cells with two properties. It is closure-finite: the closure of every cell meets only finitely many cells. It has the weak topology: a set is closed exactly when it meets every cell closure in a closed set.

**Problem.** Every compact subset of a CW complex lies in a finite subcomplex. Thus a map from a sphere, or a homotopy of such maps, has image in a finite subcomplex.

**How the definition helps.** A set with at most one point in each cell meets every cell closure in a finite set, so it is closed and discrete. So a compact set meets only finitely many cells, since otherwise it would contain an infinite closed discrete subset. By closure-finiteness, each of these cells lies in a finite subcomplex, and their union is a finite subcomplex. Our own example: the Hawaiian earring with infinitely many 1-cells is compact and closure-finite, but lacks the weak topology and meets infinitely many cells.

**Wikipedia:** [CW complex](https://en.wikipedia.org/wiki/CW_complex). It says: “A compact subspace of a CW complex is always contained in a finite subcomplex.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the American Mathematical Society 55 (1949) 213–245](https://doi.org/10.1090/S0002-9904-1949-09175-9)

### The algebraic mapping cone tests quasi-isomorphisms by acyclicity

**Remember:** Combining A\[1\] ⊕ B with differential (−∂<sub>A</sub>, ∂<sub>B</sub> + f) turns any chain map f into a long exact sequence and detects quasi-isos.

*True by definition.* Rank \#4110. MSC 55U15 (Chain complexes in algebraic topology), 18G35. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a chain map f : A<sub>•</sub> → B<sub>•</sub>, the algebraic mapping cone Cone(f) has degree-n group A<sub>n−1</sub> ⊕ B<sub>n</sub> and boundary ∂(a, b) = (−∂<sub>A</sub> a, ∂<sub>B</sub> b + f(a)).

**Problem.** Every chain map f : A<sub>•</sub> → B<sub>•</sub> sits in a short exact sequence 0 → B<sub>•</sub> → Cone(f) → A\[1\]<sub>•</sub> → 0 whose connecting map is f\_\*, so f is a quasi-isomorphism if and only if Cone(f) is acyclic.

**How the definition helps.** The twisted off-diagonal entry +f(a) makes ∂<sup>2</sup> = 0 equivalent to ∂<sub>B</sub> f = f ∂A and makes the connecting homomorphism of 0 → B → Cone(f) → A\[1\] → 0 literally f\* (our own). Exactness of the resulting homology long exact sequence then turns H\_\*(Cone(f)) = 0 into the exact condition that f\_\* is an isomorphism in every degree (our own).

**Wikipedia:** [Mapping cone (homological algebra)](https://en.wikipedia.org/wiki/Mapping_cone_%28homological_algebra%29). It says: “if the chain complexes take their terms in an abelian category, so that we can talk about cohomology, then the cone of a map f being acyclic means that the map is a quasi-isomorphism”

**Sources:**

- C. A. Weibel, An Introduction to Homological Algebra (1994)

### Quillen's Theorem A is cofinality for the homotopy colimit of points

**Remember:** Defining homotopy finality by contractible comma nerves d ↓ F makes Quillen's Theorem A a one-line hocolim invariance.

*True by definition. Confidence: medium.* Rank \#8950. MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 18N40, 19D06. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let X be a diagram of spaces on a small category C. Its simplicial replacement has as n-simplices the disjoint union of one copy of X(c₀) for each string c₀ → c₁ → ⋯ → cₙ of arrows of C. The homotopy colimit of X is the geometric realization of the simplicial replacement (Bousfield and Kan). If every X(c) is a point, the simplicial replacement is the nerve of C and the homotopy colimit is the classifying space BC. A functor F: C → D is homotopy final if for each object d of D the comma category d ↓ F, of pairs of an object c and an arrow d → F(c), has a contractible classifying space.

**Problem.** If F: C → D is homotopy final, then for every diagram X of spaces on D the map from the homotopy colimit of X∘F to the homotopy colimit of X is a weak homotopy equivalence. For the diagram of points this is Quillen's Theorem A: then F induces a homotopy equivalence BC → BD.

**How the definition helps.** With this definition BC is the homotopy colimit of the diagram of points, so Theorem A is the cofinality theorem for one diagram. Check: if D has a terminal object t, the inclusion of t is homotopy final, since d ↓ F is the single arrow d → t. So the homotopy colimit of X is X(t) up to weak equivalence (our own check). For homotopy limits one needs F ↓ d instead. The work is the cofinality theorem.

**Wikipedia:** [Quillen's theorems A and B](https://en.wikipedia.org/wiki/Quillen%27s_theorems_A_and_B), [Homotopy colimit and limit](https://en.wikipedia.org/wiki/Homotopy_colimit_and_limit). It says: “If f: C → D is a functor such that the classifying space B(d ↓ f) of the comma category d ↓ f is contractible for any object d in D, then f induces a homotopy equivalence BC → BD.”

**Sources:**

- [D. Quillen, Higher algebraic K-theory: I, in Higher K-Theories, Lecture Notes in Mathematics 341, Springer, 1973, 85–147](https://doi.org/10.1007/BFb0067053)
- [A. K. Bousfield and D. M. Kan, Homotopy Limits, Completions and Localizations, Lecture Notes in Mathematics 304, Springer, 1972](https://doi.org/10.1007/978-3-540-38117-4)

### The Eilenberg–Zilber theorem splits product chains into a tensor product

**Remember:** Singular chains C<sub>•</sub>(X × Y) are naturally chain homotopy equivalent to C<sub>•</sub>(X) ⊗ C<sub>•</sub>(Y), reducing product homology to Künneth.

*True by definition.* Rank \#6534. MSC 55U25 (Homology of a product, Künneth formula), 55U15, 55N10. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The tensor product C<sub>•</sub>(X) ⊗ C<sub>•</sub>(Y) has degree-n group ⨁<sub>p+q=n</sub> C<sub>p</sub>(X) ⊗ C<sub>q</sub>(Y) with Leibniz boundary ∂(a ⊗ b) = ∂a ⊗ b + (−1)<sup>p</sup> a ⊗ ∂b.

**Problem.** For all spaces X and Y, C<sub>•</sub>(X × Y) is naturally chain homotopy equivalent to C<sub>•</sub>(X) ⊗ C<sub>•</sub>(Y), yielding the Künneth formula for H\_\*(X × Y).

**How the definition helps.** The method of acyclic models gives the maps without a formula. Both functors are free on models. A basis element of Cₙ(X × Y) is the image of the diagonal Δⁿ → Δⁿ × Δⁿ under a pair of maps. A basis element of C<sub>p</sub>(X) ⊗ C<sub>q</sub>(Y) is the image of the identity maps of Δ<sup>p</sup> and Δ<sup>q</sup>. On the models both complexes have zero homology in positive degrees, because Δ<sup>p</sup>, Δ<sup>q</sup> and Δ<sup>p</sup> × Δ<sup>q</sup> are contractible. So one builds the maps and the chain homotopies one degree at a time, from (x, y) ↦ x ⊗ y. Each step fills a cycle on a model, and naturality carries the choice to all spaces (our own account). The work is the acyclic models theorem and the algebraic Künneth theorem for free complexes. In the example ℤ/2 is Tor(H₁(ℝP²), H₁(ℝP²)), the torsion product of two copies of ℤ/2.

**Wikipedia:** [Eilenberg–Zilber theorem](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Zilber_theorem), [Künneth theorem](https://en.wikipedia.org/wiki/K%C3%BCnneth_theorem). It says: “Then the theorem says that we have chain maps F: C<sub>\*</sub>(X × Y) → C<sub>\*</sub>(X) ⊗ C<sub>\*</sub>(Y), G: C<sub>\*</sub>(X) ⊗ C<sub>\*</sub>(Y) → C<sub>\*</sub>(X × Y) such that FG is the identity and GF is chain-homotopic to the identity. Moreover, the maps are natural in X and Y.”

**Sources:**

- [S. Eilenberg and J. A. Zilber, On products of complexes, American Journal of Mathematics 75 (1953)](https://doi.org/10.2307/2372629)
- [S. Eilenberg and S. MacLane, Acyclic models, American Journal of Mathematics 75 (1953)](https://doi.org/10.2307/2372628)

### Over a field, finite type makes the cross product a Künneth isomorphism

**Remember:** Defining a × b = p<sup>\*</sup>(a) ⌣ q<sup>\*</sup>(b) gives a ring map H<sup>\*</sup>(X; F) ⊗ H<sup>\*</sup>(Y; F) → H<sup>\*</sup>(X × Y; F) that is iso under finite type.

*True by definition. Confidence: medium.* Rank \#511. MSC 55U25 (Homology of a product, Künneth formula), 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let F be a field, and let p and q be the projections of X × Y to X and to Y. The cross product of cohomology classes a on X and b on Y is a × b = p<sup>\*</sup>(a) ⌣ q<sup>\*</sup>(b). Here ⌣ is the cup product, and p<sup>\*</sup> and q<sup>\*</sup> are the induced maps. The cross product is bilinear, so it gives a map H<sup>\*</sup>(X; F) ⊗ H<sup>\*</sup>(Y; F) → H<sup>\*</sup>(X × Y; F). The tensor product is a graded ring with (a ⊗ b)(c ⊗ d) = (−1)<sup>jk</sup> ac ⊗ bd for b of degree j and c of degree k.

**Problem.** Let X and Y be CW complexes, spaces built by gluing cells, such that Hᵏ(Y; F) has finite dimension for every k. Then the cross product is an isomorphism of graded rings H<sup>\*</sup>(X; F) ⊗ H<sup>\*</sup>(Y; F) ≅ H<sup>\*</sup>(X × Y; F). The condition is needed: for infinite discrete X and Y, H⁰(X × Y; F) holds all F-valued functions on X × Y, and finite sums of products a(x)b(y) do not give them all. In homology over F no condition is needed.

**How the definition helps.** The definition by pullbacks makes the cross product a ring homomorphism at once: p<sup>\*</sup> and q<sup>\*</sup> are ring homomorphisms, and the sign (−1)<sup>jk</sup> comes from moving b past c. So the proof only has to show a bijection. Fix Y and compare two functors of X: H<sup>\*</sup>(X; F) ⊗ H<sup>\*</sup>(Y; F) and H<sup>\*</sup>(X × Y; F). Both satisfy the axioms of a cohomology theory. The first keeps exact sequences because tensoring over a field is exact. It turns disjoint unions into products because each Hᵏ(Y; F) has finite dimension. The cross product is a natural map between them and an isomorphism when X is a point, so it is an isomorphism for every CW complex X (our own account of Hatcher's proof of Theorem 3.15). The quote puts the condition on X; swapping the factors gives the same theorem.

**Wikipedia:** [Cohomology](https://en.wikipedia.org/wiki/Cohomology), [Künneth theorem](https://en.wikipedia.org/wiki/K%C3%BCnneth_theorem). It says: “More generally, let R be a commutative ring, and let X and Y be any topological spaces such that H<sup>\*</sup>(X,R) is a finitely generated free R-module in each degree. (No assumption is needed on Y.) Then the Künneth formula gives that the cohomology ring of the product space X × Y is a tensor product of R-algebras”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Poincaré complexes axiomatize cap-product duality at the chain level

**Remember:** Requiring − ⌢ \[X\] to induce H<sup>\*</sup>(X; M) ≅ H<sub>n−\*</sub>(X; M) for all local systems M axiomatizes manifold duality homotopically.

*Makes the theorem clean to state or prove.* Rank \#10711. MSC 55U30 (Duality in applied homological algebra and category theory (aspects of algebraic topology)), 57P10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A finite-type CW complex X is a Poincaré complex of formal dimension n if there exists a fundamental class \[X\] ∈ H<sub>n</sub>(X; ℤ<sup>w</sup>) (twisted by an orientation character w : π<sub>1</sub>(X) → {±1}) such that capping with \[X\] induces isomorphisms H<sup>k</sup>(X; M) → H<sub>n−k</sub>(X; M<sup>w</sup>) for all local coefficient modules M.

**Problem.** Every Poincaré complex admits a unique Spivak normal spherical fibration ν<sub>X</sub>, and a Poincaré complex of dimension n ≥ 5 is homotopy equivalent to a closed smooth manifold if and only if ν<sub>X</sub> reduces to a vector bundle with vanishing surgery obstruction (Browder–Novikov–Sullivan–Wall).

**How the definition helps.** Isolating cap-product duality with local coefficients captures the exact homotopy-theoretic shadow of a closed manifold without needing local Euclidean charts (our own). Constructing the Spivak normal fibration and computing the L-group surgery obstruction then reduce manifold existence to bundle theory and algebra (our own).

**Wikipedia:** [Poincaré complex](https://en.wikipedia.org/wiki/Poincar%C3%A9_complex). It says: “A chain complex is called a Poincaré complex if its homology and cohomology groups have the abstract properties of Poincaré duality. A Poincaré space is a topological space whose singular chain complex is a Poincaré complex. These are used in surgery theory to analyze manifolds algebraically.”

**Sources:**

- C. T. C. Wall, Poincaré complexes: I (1967)
- W. Browder, Surgery on Simply-Connected Manifolds (1972)

### The nerve of a category turns natural transformations into homotopies

**Remember:** Realizing composable arrow chains into BC makes natural transformations homotopies, so initial objects make BC contractible.

*True by definition.* Rank \#9677. MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18N50. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The nerve N(C) of a small category C is the simplicial set whose n-simplices are chains of n composable arrows c<sub>0</sub> → ⋯ → c<sub>n</sub>. Its geometric realization is the classifying space BC.

**Problem.** A natural transformation F ⇒ G induces a homotopy BF ≃ BG on classifying spaces, so any category with an initial or terminal object has a contractible classifying space.

**How the definition helps.** The definition turns a natural transformation into a homotopy. Let \[1\] be the category with objects 0 and 1 and one morphism 0 → 1 besides the identities. A natural transformation from F to G is a functor C × \[1\] → D that is F at 0 and G at 1. The nerve of a product is the product of the nerves, and B\[1\] is the interval \[0, 1\]. So one gets a homotopy BC × \[0, 1\] → BD from BF to BG. If c is an initial object, the morphisms c → x form a natural transformation from the constant functor at c to the identity functor. So the identity of BC is homotopic to a constant map (our own account of Segal's argument). The work is the fact that realization takes this product of nerves to the product BC × \[0, 1\].

**Wikipedia:** [Nerve (category theory)](https://en.wikipedia.org/wiki/Nerve_%28category_theory%29). It says: “Moreover, a natural transformation between two such functors induces a homotopy between the induced maps. … In particular, if C has an initial or final object, its nerve is contractible.”

**Sources:**

- [G. Segal, Classifying spaces and spectral sequences, Publications Mathématiques de l'IHÉS 34 (1968) 105–112](https://doi.org/10.1007/BF02684591)
- [D. Quillen, Higher algebraic K-theory: I, in Higher K-Theories, Lecture Notes in Mathematics 341, Springer, 1973, 85–147](https://doi.org/10.1007/BFb0067053)

### A convenient category of spaces makes smash products associative

**Remember:** Working in cartesian closed compactly generated spaces makes − × B preserve quotients, forcing (A ∧ B) ∧ C ≅ A ∧ (B ∧ C).

*True by definition.* Rank \#5892. MSC 55U40 (Topological categories, foundations of homotopy theory), 54D50, 18F60. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The smash product A ∧ B of pointed spaces is the quotient of A × B that collapses the pairs with at least one base point. A convenient category of spaces is, in particular, cartesian closed: each functor − × B has a right adjoint, the mapping space from B (our own).

**Problem.** In a convenient category of pointed spaces, the smash product is associative: A ∧ (B ∧ C) ≅ (A ∧ B) ∧ C.

**How the definition helps.** A functor with a right adjoint keeps quotient maps, so products keep quotient maps (our own explanation). So both A ∧ (B ∧ C) and (A ∧ B) ∧ C are quotients of A × B × C (our own explanation). Both collapse the same set, the triples with at least one base point. So the canonical bijection is a homeomorphism.

**nLab:** [smash product](https://ncatlab.org/nlab/show/smash+product). It says: “Associativity fails in general for the category Top of all topological spaces; however, it is satisfied for pointed objects in any convenient category of topological spaces, since such a category is cartesian closed.”

**Sources:**

- [Norman Steenrod, A convenient category of topological spaces, Michigan Mathematical Journal 14 (1967) 133–152](https://doi.org/10.1307/mmj/1028999711)

### Good open covers make the nerve theorem true

**Remember:** When every nonempty finite overlap of an open cover is contractible, its nerve is homotopy equivalent to X.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#6190. MSC 55U10 (Simplicial sets and complexes in algebraic topology), 54D20. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A good open cover of a space X is an open cover in which every set, and every nonempty finite intersection of sets, is contractible. The nerve of a cover has one vertex for each set and one simplex for each finite family of sets with nonempty intersection (our own).

**Problem.** For a good open cover of a paracompact space X, the geometric realization of the nerve is homotopy equivalent to X (the nerve theorem).

**How the definition helps.** The nerve replaces each piece and each overlap by a point, so it loses nothing when they are contractible. Partitions of unity on the paracompact space give a map to the nerve, and contractibility makes it an equivalence. Our own example: two arcs that cover a circle meet in two arcs, and the nerve is an interval, not a circle.

**nLab:** [nerve theorem](https://ncatlab.org/nlab/show/nerve+theorem), [good open cover](https://ncatlab.org/nlab/show/good+open+cover). It says: “The nerve theorem asserts that the homotopy type of a sufficiently nice topological space is encoded in the Čech nerve of a good open cover”

**Sources:**

- [André Weil, Sur les théorèmes de de Rham, Commentarii Mathematici Helvetici 26 (1952) 119–145](https://doi.org/10.1007/bf02564296)
- [Karol Borsuk, On the imbedding of systems of compacta in simplicial complexes, Fundamenta Mathematicae 35 (1948) 217–234](https://doi.org/10.4064/fm-35-1-217-234)

### The Bockstein homomorphism detects when mod p classes lift integrally

**Remember:** Lifting a mod p cycle to c and taking \[∂c/p\] gives the Bockstein, vanishing iff the class lifts integrally.

*True by definition.* Rank \#8505. MSC 55U20 (Universal coefficient theorems, Bockstein operator), 55S05. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The short exact sequence 0 → ℤ → ℤ → ℤ/p → 0 (first map multiplication by p) induces a connecting homomorphism B : H<sub>n</sub>(X; ℤ/p) → H<sub>n−1</sub>(X; ℤ), the integral Bockstein, sending a mod p cycle lifted to c to \[∂c/p\].

**Problem.** A mod p homology class is the reduction of an integral class if and only if its integral Bockstein vanishes.

**How the definition helps.** Defining B as a connecting map puts it in a long exact sequence, because every short exact sequence of chain complexes gives one. Tensoring keeps the coefficient sequence exact because singular chain groups are free, which is the condition in the quote. And ββ = 0, because β is B followed by reduction, and reduction followed by B is 0 by exactness (our own account). The work is to compute B in examples. For ℝP² and p = 2, the 2-cell is a mod 2 cycle whose integral boundary is twice the 1-cell. So B sends the generator of H₂(ℝP²; ℤ/2) to the generator of H₁(ℝP²; ℤ) ≅ ℤ/2. So that generator is not a reduction, in accord with H₂(ℝP²; ℤ) = 0 (our own).

**Wikipedia:** [Bockstein homomorphism](https://en.wikipedia.org/wiki/Bockstein_homomorphism). It says: “To be more precise, C should be a complex of free, or at least torsion-free, abelian groups, and the homology is of the complexes formed by tensor product with C (some flat module condition should enter). The construction of β is by the usual argument (snake lemma).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Complex orientations of a ring spectrum are ring maps from MU

**Remember:** Extending the unit on ℂP<sup>1</sup> to E<sup>2</sup>(ℂP<sup>∞</sup>) gives a formal group law and corresponds bijectively to ring maps MU → E.

*Makes the theorem clean to state or prove.* Rank \#7602. MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55P43. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A complex orientation of a homotopy commutative ring spectrum E is a class x ∈ Ẽ²(ℂℙ∞) whose restriction to ℂℙ¹ is the suspended unit. It serves as a universal first Chern class for E (our own).

**Problem.** For a homotopy commutative ring spectrum E, complex orientations of E correspond bijectively to homotopy ring maps MU → E. Here MU is the complex cobordism spectrum.

**How the definition helps.** MU carries a universal orientation, and a ring map MU → E sends it to an orientation of E (our own). Conversely, an orientation gives compatible multiplicative Thom classes, which the universal property of MU assembles into a ring map (our own).

**nLab:** [complex oriented cohomology theory](https://ncatlab.org/nlab/show/complex+oriented+cohomology+theory). It says: “For E a homotopy commutative ring spectrum, there is a bijection between complex orientations of E-cohomology and homotopy commutative ring spectrum-homomorphisms MU ⟶ E out of MU.”

**Wikipedia:** [Complex cobordism](https://en.wikipedia.org/wiki/Complex_cobordism). It says: “A complex orientation on an associative commutative ring spectrum E is an element x in E²(ℂℙ∞) whose restriction to E²(ℂℙ¹) is 1, if the latter ring is identified with the coefficient ring of E.”

**Sources:**

- [D. Quillen, On the formal group laws of unoriented and complex cobordism theory, Bulletin of the American Mathematical Society 75 (1969) 1293–1298](https://doi.org/10.1090/s0002-9904-1969-12401-8)

### p-typical formal group laws split BP off as a ring summand of p-local MU

**Remember:** Restricting formal group logarithms to x<sup>p<sup>i</sup></sup> isolates BP as an idempotent summand of MU<sub>(p)</sub>.

*Makes the theorem clean to state or prove.* Rank \#11624. MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 14L05. arXiv math.AT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Over a torsion-free ℤ₍ₚ₎-algebra R, the logarithm of a one-dimensional commutative formal group law is the power series over R ⊗ ℚ that turns the law into addition. The law is p-typical if its logarithm uses only the powers x<sup>(pⁱ)</sup>.

**Problem.** The p-local complex cobordism spectrum MU₍ₚ₎ has an idempotent ring map ε whose image BP has π\*BP = ℤ₍ₚ₎\[v₁, v₂, …\]. The formal group law of BP is the universal p-typical one, and MU₍ₚ₎ is a wedge of suspensions of BP.

**How the definition helps.** Cartier’s p-typification turns every such law into an isomorphic p-typical one and fixes p-typical laws (our own). So p-typification is an idempotent on the universal law, and Quillen realized it as an idempotent ring map ε of MU₍ₚ₎ (our own). Quillen’s splitting theorem then gives BP its polynomial coefficients, its universal p-typical law and the wedge decomposition (our own).

**nLab:** [Brown-Peterson spectrum](https://ncatlab.org/nlab/show/Brown-Peterson+spectrum). It says: “BP is related to p-typical formal groups as MU is to formal groups.”

**Wikipedia:** [Brown–Peterson cohomology](https://en.wikipedia.org/wiki/Brown%E2%80%93Peterson_cohomology). It says: “BP is the universal example of a complex oriented cohomology theory whose associated formal group law is p-typical.”

**Sources:**

- [D. Quillen, On the formal group laws of unoriented and complex cobordism theory, Bulletin of the American Mathematical Society 75 (1969) 1293–1298](https://doi.org/10.1090/s0002-9904-1969-12401-8)
- [E. H. Brown, F. P. Peterson, A spectrum whose ℤₚ cohomology is the algebra of reduced pth powers, Topology 5 (1966) 149–154](https://doi.org/10.1016/0040-9383(66)90015-2)

### Morava K-theory has graded-field coefficients, so Künneth always holds

**Remember:** Graded-field coefficients 𝔽<sub>p</sub>\[v<sub>n</sub>, v<sub>n</sub><sup>−1</sup>\] make Morava K(n) obey an exact Künneth isomorphism at height n.

*True by definition.* Rank \#11813. MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55N20. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Morava K-theory K(n), at a prime p and height n ≥ 1, has coefficients 𝔽ₚ\[vₙ, vₙ⁻¹\] with \|vₙ\| = 2(pⁿ − 1). This ring is a graded field: every nonzero homogeneous element is invertible, so every graded module over it is free (our own).

**Problem.** For all spaces X and Y, the K(n)-homology of X × Y is the tensor product over K(n)\* of the K(n)-homologies of X and Y.

**How the definition helps.** Free modules have no higher Tor groups, so the Künneth spectral sequence collapses to the tensor product given by the external product (our own).

**nLab:** [Morava K-theory](https://ncatlab.org/nlab/show/Morava+K-theory). It says: “This ring is a graded field in the sense that every graded module over it is free.”

**Wikipedia:** [Morava K-theory](https://en.wikipedia.org/wiki/Morava_K-theory). It says: “They have Künneth isomorphisms for arbitrary pairs of spaces: that is, for X and Y CW complexes, we have”

**Sources:**

- [D. C. Johnson, W. S. Wilson, BP operations and Morava's extraordinary K-theories, Mathematische Zeitschrift 144 (1975) 55–75](https://doi.org/10.1007/BF01214408)

### Landweber exactness tells when tensoring MU\_\* yields a homology theory

**Remember:** When (p, v<sub>1</sub>, v<sub>2</sub>, …) is regular on R, Landweber exactness makes MU\_\*(X) ⊗<sub>MU\_\*</sub> R a homology theory.

*Rules out counterexamples.* Rank \#10842. MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 14L05, 55N20. arXiv math.AT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A one-dimensional commutative formal group law F over a graded ring R is Landweber exact if certain multiplication maps are injective for every prime p. The maps are multiplication by p on R and by vᵢ on R/(p, v₁, …, vᵢ₋₁) for each i ≥ 1. Here vᵢ is the coefficient of x<sup>(pⁱ)</sup> in the p-series \[p\]F(x), the p-fold formal sum of x.

**Problem.** For Landweber exact F, the functor X ↦ MU∗(X) ⊗<sub>L</sub> R is a generalized homology theory represented by a spectrum. Here MU∗ is complex cobordism homology, and L = MU∗(point) is the Lazard ring, which acts on R through F.

**How the definition helps.** Landweber’s exact functor theorem says these injectivity tests make tensoring with R exact on MU-homology, so exact sequences of homology survive (our own). Brown representability then supplies the spectrum (our own). The additive law over ℤ fails, since its v₁ is 0 modulo p (our own).

**nLab:** [Landweber exact functor theorem](https://ncatlab.org/nlab/show/Landweber+exact+functor+theorem), [Landweber exactness](https://ncatlab.org/nlab/show/Landweber+exactness). It says: “Landweber exactness is a sufficient condition on R for E ≔ MU•(−) ⊗ L R to be indeed a generalized homology theory”

**Sources:**

- [Peter S. Landweber, Homological properties of comodules over MU∗(MU) and BP∗(BP), American Journal of Mathematics 98 (1976) 591–610](https://doi.org/10.2307/2373808)

### Elliptic genera via elliptic power series give modular invariants on manifolds

**Remember:** Choosing a Hirzebruch genus whose logarithm is an elliptic integral makes the genus a modular form rigid under S<sup>1-actions</sup>.

*Makes the theorem clean to state or prove.* Rank \#12980. MSC 55N34 (Elliptic cohomology), 58J26, 55N22. arXiv math.AT, math.DG. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** A Hirzebruch genus Φ: Ω\_\*<sup>SO</sup> → R is determined by its characteristic power series Q(z) = z/f(z); it is an elliptic genus when f satisfies the elliptic differential equation (f′)<sup>2</sup> = 1 − 2δ f<sup>2</sup> + ε f<sup>4</sup> (so its logarithm is an elliptic integral).

**Problem.** Every elliptic genus takes values in modular forms for Γ<sub>0</sub>(2), vanishes on the total space of any fiber bundle of compact connected Lie groups (Witten rigidity), and lifts to the ring spectrum of elliptic cohomology and tmf.

**How the definition helps.** Tying the multiplicative sequence directly to the formal group law of an elliptic curve brings modular invariance and Jacobi-form poles into cobordism (our own). The hard work goes into Taubes and Bott–Taubes proofs of Witten's rigidity theorem and Landweber–Stong's lifting to elliptic cohomology.

**Wikipedia:** [Genus of a multiplicative sequence](https://en.wikipedia.org/wiki/Genus_of_a_multiplicative_sequence). It says: “A genus is called an elliptic genus if the power series Q(z) = z/f(z) satisfies the condition (f′)<sup>2</sup> = 1 − 2δ f<sup>2</sup> + ε f<sup>4</sup> for constants δ and ε. (As usual, Q is the characteristic power series of the genus.)”

**Sources:**

- Landweber (ed.), Elliptic Curves and Modular Forms in Algebraic Topology (1988)

### The inertia orbifold adds twisted sectors to restore orbifold cohomology duality

**Remember:** Pairing orbifold points with stabilizer elements adds twisted sectors whose shifted cohomology restores duality.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13222. MSC 55N32 (Orbifold cohomology), 57R18. arXiv math.AT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** For an orbifold X modeled by a proper étale groupoid U, the inertia orbifold ΛX has objects consisting of pairs (x, g) with g ∈ Aut(x) and morphisms given by conjugation; Chen–Ruan orbifold cohomology H<sup>\*</sup><sub>orb</sub>(X) is the cohomology of ΛX with each twisted sector shifted by its age (our own).

**Problem.** Ordinary cohomology of the coarse space \|X\| loses stabilizer information and fails stringy intersection products, whereas Chen–Ruan cohomology H<sup>\*</sup><sub>orb</sub>(X) carries an associative graded-commutative cup product and satisfies Poincaré duality (and matches cohomology of crepant resolutions).

**How the definition helps.** Lifting X to its inertia orbifold ΛX keeps track of every conjugacy class of local isotropy symmetries as a separate twisted sector so orbifold singularities contribute their missing cohomology classes (our own). The hard work goes into constructing the three-point obstruction bundle that makes the Chen–Ruan product associative.

**Wikipedia:** [Inertia stack](https://en.wikipedia.org/wiki/Inertia_stack). It says: “The notion often appears in particular as an inertia orbifold. ... Let U = (U<sub>1</sub> ⇉ U<sub>0</sub>) be a groupoid. Then the inertia groupoid ΛU is a groupoid (= a category whose morphisms are all invertible) where the objects are the automorphism groups Aut(x), x ∈ U<sub>0</sub>, the morphisms from x to y are conjugations by invertible morphisms f: x → y.”

**Sources:**

- Chen &amp; Ruan, A new cohomology theory of orbifold, Comm. Math. Phys. (2004)

### Defining tmf by global sections makes q-expansion a map to Tate K-theory

**Remember:** Connective global sections of O<sup>top</sup> on the compactified elliptic moduli stack turn cusp restriction into q-expansion.

*True by definition. Confidence: medium.* Rank \#11292. MSC 55N34 (Elliptic cohomology), 55P43, 11F11. arXiv math.AT, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The spectrum tmf is the connective cover of the global sections of a sheaf O<sup>top</sup> of E∞ ring spectra on the compactified moduli stack of elliptic curves. The Tate curve is an elliptic curve over ℤ((q)). It extends to a generalized elliptic curve over ℤ\[\[q\]\], so it maps to a neighbourhood of the cusp.

**Problem.** There is a map of E∞ ring spectra tmf → KO\[\[q\]\], to Tate K-theory, which on homotopy modulo torsion is the q-expansion of modular forms. Its composite with the string orientation MString → tmf gives the Witten genus on homotopy.

**How the definition helps.** A map out of global sections is restriction to a part of the stack. So restricting O<sup>top</sup> along the Tate curve gives the map at once, and it is E∞ because O<sup>top</sup> takes values in E∞ rings (our own). The work moves into extending O<sup>top</sup> over the compactified stack and the formal neighbourhood of its cusp. There the formal group is multiplicative and gives K-theory (Hill–Lawson).

**nLab:** [tmf](https://ncatlab.org/nlab/show/tmf). It says: “Moreover, including not just the nodal curve cusp but its formal neighbourhood, which is the Tate curve, there is analogously a canonical map of E∞-rings tmf ⟶ KO\[\[q\]\] to Tate K-theory”

**Sources:**

- [Michael Hill and Tyler Lawson, Topological modular forms with level structure, Inventiones Mathematicae 203 (2016) 359–416](https://doi.org/10.1007/s00222-015-0589-5)
- [Matthew Ando, Michael J. Hopkins and Neil P. Strickland, Elliptic spectra, the Witten genus and the theorem of the cube, Inventiones Mathematicae 146 (2001) 595–687](https://doi.org/10.1007/s002220100175)

### Hopkins–Singer pullbacks unify integral cohomology and differential forms

**Remember:** Pairing an E-cocycle, a closed curvature form, and a homotopy between their real images defines differential cohomology.

*True by definition.* Rank \#12746. MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a cohomology theory E, a Hopkins–Singer differential cocycle is a triple. It has a cocycle for an E-class, a closed differential form, and a path that joins their images. The path lies in the space that represents real cohomology with the real coefficients of E.

**Problem.** On a smooth manifold, an E-class and a closed form lift together to a differential E-class whenever their real classes agree.

**How the definition helps.** Equal real classes put the two real representatives in the same path component, so a joining path exists (our own). In cochain terms, the path is a real cochain whose coboundary is their difference (our own). The form enters through the de Rham map, which sends it to a real cochain by integration (our own).

**nLab:** [differential cohomology](https://ncatlab.org/nlab/show/differential+cohomology). It says: “A standard definition of differential cohomology is in terms of a homotopy pullback of a generalized (Eilenberg-Steenrod) cohomology theory with the complex of differential forms over real cohomology:”

**Sources:**

- [Hopkins and Singer, Quadratic functions in geometry, topology, and M-theory, §4 and Appendix D](https://doi.org/10.4310/jdg/1143642908)

### E<sub>∞</sub>-ring spectra preserve coherent commutativity so elliptic theories glue

**Remember:** Coherent higher commutativity in smash products lets structured cohomology theories glue by homotopy limits into tmf.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#2813. MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55N34, 18N70. arXiv math.AT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An E∞-ring spectrum is a commutative algebra in the ∞-category of spectra under smash product, with commutativity holding up to all higher homotopies (our own).

**Problem.** The presheaf of elliptic cohomology theories on étale charts of the moduli stack of smooth elliptic curves lifts to a sheaf of E∞-ring spectra (Goerss–Hopkins–Miller). The lift is unique up to homotopy, and its global sections are periodic topological modular forms.

**How the definition helps.** Global sections of a sheaf of E∞-rings are a homotopy limit in E∞-rings, which a diagram of mere cohomology theories lacks (our own). Goerss–Hopkins–Miller lift the elliptic theories to such a sheaf, and its global sections are periodic TMF (our own).

**nLab:** [A Survey of Elliptic Cohomology - E-infinity rings and derived schemes](https://ncatlab.org/nlab/show/A+Survey+of+Elliptic+Cohomology+-+E-infinity+rings+and+derived+schemes). It says: “To get a single cohomology theory from that we want to take global sections, but there is no good way to say what a global section of a cohomology-theoy valued functor would be.”

**Sources:**

- [Paul G. Goerss, Topological modular forms (after Hopkins, Miller, and Lurie), Séminaire Bourbaki, 2009, arXiv:0910.5130](https://arxiv.org/abs/0910.5130)

### Restricting to E-local spectra turns E-equivalences into equivalences

**Remember:** X is E-local when \[f, X\] is bijective for every E\_\*-isomorphism f, making E-equivalences invertible among local spectra.

*Rules out counterexamples.* Rank \#4211. MSC 55P60 (Localization and completion in homotopy theory), 55P42. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Fix a spectrum E. A map f is an E-equivalence when it is an isomorphism on E-homology. A spectrum X is E-local when every E-equivalence f induces a bijection \[f, X\] on homotopy classes of maps into X.

**Problem.** An E-equivalence between two E-local spectra is an equivalence. Hence the E-localization X → LX, the universal map from X to an E-local spectrum, is unique up to unique equivalence.

**How the definition helps.** An E-local spectrum cannot tell an E-equivalence from an isomorphism, so the Yoneda lemma inverts an E-equivalence between local spectra. For f from X to Y, \[f, X\] gives a left inverse g, and \[f, Y\] makes g a right inverse (our own outline). Without locality the claim fails: multiplication by 2 on the sphere spectrum is a rational isomorphism but not an equivalence (our own example).

**nLab:** [Bousfield localization of spectra](https://ncatlab.org/nlab/show/Bousfield+localization+of+spectra). It says: “for every E-equivalence f then \[f,X\]• is an isomorphism;”

**Sources:**

- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### A<sub>∞</sub>-operads encode coherent associativity via associahedra to recognize loops

**Remember:** Indexing associativity homotopies by Stasheff polytopes K<sub>n</sub> recognizes connected loop spaces ΩY as A<sub>∞</sub>-spaces.

*Makes the theorem clean to state or prove.* Rank \#8345. MSC 55P48 (Loop space machines and operads in algebraic topology), 55P35, 55R35. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An A<sub>∞</sub>-operad is a nonsymmetric operad whose n-th space is contractible — classically realized by Stasheff's (n − 2)-dimensional associahedra K<sub>n</sub> — parameterizing a multiplication associative up to an infinite coherent hierarchy of higher homotopies.

**Problem.** A connected CW complex X has the homotopy type of a based loop space ΩY if and only if X admits an A<sub>∞</sub>-space structure (Stasheff's recognition theorem).

**How the definition helps.** Replacing strict associativity (which loop concatenation lacks) by a contractible polytope of coherent re-parenthesizations preserves just enough data to build a classifying space Y = BX via the bar construction (our own). The hard work goes into constructing the cell complexes K<sub>n</sub> and proving X ≃ ΩBX for grouplike algebras.

**Wikipedia:** [A∞-operad](https://en.wikipedia.org/wiki/A%E2%88%9E-operad). It says: “More formally, an A<sub>∞</sub>-operad is a parameter space for a multiplication map that is homotopy coherently associative. The "A" stands for "associative", and the infinity symbol "∞" indicates that the associativity holds up to an infinite hierarchy of higher homotopies. This concept is fundamental to the study of loop spaces.”

**Sources:**

- Stasheff, Homotopy associativity of H-spaces I &amp; II, Trans. AMS (1963)

### Barratt–Priddy–Quillen equates the sphere spectrum with group-completed BΣ<sub>∞</sub>

**Remember:** Group-completing finite sets ∐ BΣ<sub>n</sub> yields Q(S<sup>0</sup>) = Ω<sup>∞</sup>Σ<sup>∞</sup>S<sup>0</sup>, linking symmetric groups to stable stems.

*Makes the theorem clean to state or prove.* Rank \#8502. MSC 55P47 (Infinite loop spaces), 55Q45, 19D23. arXiv math.AT, math.KT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The group completion of the topological monoid ∐<sub>n≥0</sub> BΣ<sub>n</sub> (under disjoint union of finite sets) is modeled either via Quillen's plus construction ℤ × BΣ<sub>∞</sub><sup>+</sup> or via an infinite loop space machine on finite sets.

**Problem.** There is a homotopy equivalence ℤ × BΣ<sub>∞</sub><sup>+</sup> ≃ Ω<sup>∞</sup>Σ<sup>∞</sup>S<sup>0</sup> = Q(S<sup>0</sup>) (Barratt–Priddy–Quillen), identifying the homology of the infinite symmetric group with the homology of the degree-0 component of Ω<sup>∞</sup>S<sup>∞</sup> and equating K(FinSet) with the sphere spectrum.

**How the definition helps.** Viewing disjoint union of finite sets as an E<sub>∞</sub>-monoid whose virtual differences form an infinite loop space turns combinatorial permutations directly into stable maps between spheres (our own). The hard work goes into the group-completion theorem and homology calculations comparing BΣ<sub>∞</sub> with Ω<sup>∞</sup><sub>0</sub> S<sup>∞</sup>.

**Wikipedia:** [Barratt–Priddy theorem](https://en.wikipedia.org/wiki/Barratt%E2%80%93Priddy_theorem). It says: “The Barratt–Priddy theorem (also referred to as Barratt–Priddy–Quillen theorem) expresses a connection between the homology of the symmetric groups and mapping spaces of spheres. The theorem ... is also often stated as a relation between the sphere spectrum and the classifying spaces of the symmetric groups via Quillen's plus construction.”

**Sources:**

- Barratt &amp; Priddy, On the homology of non-connected monoids and their associated groups, Comment. Math. Helv. (1972)

### Grouplike E<sub>k</sub>-algebras are precisely the k-fold loop spaces

**Remember:** Little k-cubes operad actions whose π<sub>0</sub> is a group characterize k-fold loop spaces Ω<sup>k</sup> Y up to weak equivalence.

*Makes the theorem clean to state or prove.* Rank \#6380. MSC 55P48 (Loop space machines and operads in algebraic topology), 55P35. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An Eₖ-algebra is a space with a multiplication for every arrangement of disjoint small k-dimensional cubes inside one big cube, that is, an action of the little k-cubes operad. It is grouplike when its components π₀ form a group.

**Problem.** A space is a k-fold loop space up to homotopy exactly when it is a grouplike Eₖ-algebra (May 1972).

**How the definition helps.** A k-fold loop space consists of maps from a k-cube that send its boundary to the base point. So loops can run inside the small cubes, and reversing a loop gives inverses (our own). May's recognition theorem gives the converse for grouplike Eₖ-algebras in spaces.

**nLab:** [May recognition theorem](https://ncatlab.org/nlab/show/May+recognition+theorem), [little cubes operad](https://ncatlab.org/nlab/show/little+cubes+operad), [delooping hypothesis](https://ncatlab.org/nlab/show/delooping+hypothesis). It says: “iterated loop spaces as "grouplike" En-algebras in the classical homotopy theory of spaces (∞Grpd)”

**Sources:**

- [J. Peter May, The geometry of iterated loop spaces, Lecture Notes in Mathematics 271, Springer (1972)](https://doi.org/10.1007/BFb0067491)
- [Jacob Lurie, Derived Algebraic Geometry VI: E<sub>k</sub> Algebras, arXiv:0911.0018](https://arxiv.org/abs/0911.0018)

### Goodwillie functor calculus approximates homotopy functors by Taylor towers

**Remember:** Defining n-excisive functors via cartesian (n+1)-cubes builds a universal Taylor tower P<sub>n</sub> F whose fibers are spectra.

*Makes the theorem clean to state or prove.* Rank \#10969. MSC 55P65 (Homotopy functors in algebraic topology), 55P42, 18F50. arXiv math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A homotopy functor F between spaces or spectra is n-excisive (polynomial of degree ≤ n) if it carries every strongly homotopy cocartesian (n + 1)-cube to a homotopy cartesian cube; its universal n-excisive approximation P<sub>n</sub> F fits into the Goodwillie Taylor tower F → ⋯ → P<sub>2</sub> F → P<sub>1</sub> F → P<sub>0</sub> F (our own).

**Problem.** Every homotopy functor F has a functorial Taylor tower whose n-th layer D<sub>n</sub> F = hofib(P<sub>n</sub> F → P<sub>n−1</sub> F) is classified by a symmetric spectrum with Σ<sub>n</sub>-action (its n-th derivative), generalizing Waldhausen K-theory and embedding calculus.

**How the definition helps.** Mimicking finite differences by (n + 1)-dimensional cubes defines polynomial functors purely homotopy-theoretically, so the 1-excisive layer P<sub>1</sub> F is stabilization and higher layers classify symmetric multilinear spectra (our own). The hard work goes into proving convergence of the Taylor tower for analytic functors.

**Wikipedia:** [Calculus of functors](https://en.wikipedia.org/wiki/Calculus_of_functors). It says: “the calculus of functors or Goodwillie calculus is a technique for studying functors by approximating them by a sequence of simpler functors; it generalizes the sheafification of a presheaf. This sequence of approximations is formally similar to the Taylor series of a smooth function.”

**Sources:**

- Goodwillie, Calculus III: Taylor series, Geom. Topol. (2003)

### Completing the Burnside ring at its augmentation ideal makes Segal's conjecture true

**Remember:** Completing formal differences of G-sets at the cardinality kernel I matches stable cohomotopy π<sup>0</sup><sub>s</sub>(BG\_+).

*Makes the theorem clean to state or prove.* Rank \#10062. MSC 55P92 (Relations between equivariant and nonequivariant homotopy theory in algebraic topology), 55P91, 19A22. arXiv math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Burnside ring A(G) of a finite group G is the ring of formal differences of finite G-sets (our own). Its augmentation ideal I is the kernel of the map to ℤ that counts the elements of a G-set. The I-adic completion of A(G) is the inverse limit of the rings A(G)/Iⁿ.

**Problem.** Let G be a finite group, and add a disjoint base point to BG. The inverse limit over skeleta of its stable cohomotopy in degree zero is the I-adic completion of A(G) (Carlsson).

**How the definition helps.** The ideal I acts nilpotently on the stable cohomotopy of each finite skeleton of BG, so the limit sees at most the I-adic completion (our own). Carlsson's proof of the Segal conjecture shows that it sees exactly the completion (our own). For C₂, I² = 2I, so completion gives a 2-adic summand, matching Lin's calculation (our own).

**Wikipedia:** [Segal's conjecture](https://en.wikipedia.org/wiki/Segal%27s_conjecture). It says: “On the right-hand side, the hat denotes the completion of the Burnside ring with respect to its augmentation ideal.”

**Sources:**

- [G. Carlsson, Equivariant stable homotopy and Segal's Burnside ring conjecture, Annals of Mathematics 120 (1984) 189–224](https://doi.org/10.2307/2006940)
- [W. H. Lin, On conjectures of Mahowald, Segal and Sullivan, Mathematical Proceedings of the Cambridge Philosophical Society 87 (1980) 449–458](https://doi.org/10.1017/S0305004100056887)

### Homotopy fixed points make the generalized Sullivan conjecture statable and true

**Remember:** Comparing X<sup>G</sup> to equivariant maps EG → X lets Miller–Carlsson–Lannes prove (X<sup>G</sup>)<sub>p</sub><sup>∧</sup> ≃ (X<sub>p</sub><sup>∧</sup>)<sup>hG</sup>.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12306. MSC 55P92 (Relations between equivariant and nonequivariant homotopy theory in algebraic topology), 55P91, 55S10. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a group G, choose a free contractible G-CW complex EG. The homotopy fixed points Xʰᴳ are the space of equivariant maps EG → X. Each actual fixed point gives a constant map, so Xᴳ maps to Xʰᴳ (our own).

**Problem.** For a finite p-group G acting on a finite G-CW complex X, the natural map (Xᴳ)ₚ<sup>∧</sup> → (Xₚ<sup>∧</sup>)ʰᴳ is a weak equivalence. Here Yₚ<sup>∧</sup> is the p-completion of a space Y.

**How the definition helps.** The definition gives the fixed points a homotopy-invariant target, so the comparison (Xᴳ)ₚ<sup>∧</sup> → (Xₚ<sup>∧</sup>)ʰᴳ makes sense (our own). That it is an equivalence is the generalized Sullivan conjecture, proved by Dwyer–Miller–Neisendorfer, Carlsson and Lannes (our own).

**Wikipedia:** [Sullivan conjecture](https://en.wikipedia.org/wiki/Sullivan_conjecture). It says: “showing that the natural map (Xᴳ)ₚ → F(EG, (X)ₚ)ᴳ is a weak equivalence when the order of G is a power of a prime p”

**Sources:**

- [W. Dwyer, H. Miller and J. Neisendorfer, Fibrewise completion and unstable Adams spectral sequences, Israel Journal of Mathematics 66 (1989) 160–178](https://doi.org/10.1007/BF02765891)
- [G. Carlsson, Equivariant stable homotopy and Sullivan's conjecture, Inventiones Mathematicae 103 (1991) 497–525](https://doi.org/10.1007/BF01239524)
- [J. Lannes, Sur les espaces fonctionnels dont la source est le classifiant d'un p-groupe abélien élémentaire, Publications Mathématiques de l'IHÉS 75 (1992) 135–244](https://doi.org/10.1007/BF02699494)

### Quillen's rational homotopy Lie algebra encodes Whitehead products over ℚ

**Remember:** Giving π\_\*(ΩX) ⊗ ℚ the Whitehead bracket turns simply connected rational homotopy types into dg Lie algebras.

*True by definition.* Rank \#7117. MSC 55P62 (Rational homotopy theory), 55Q15, 17B70. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a simply connected space X, the rational homotopy Lie algebra is L<sub>X</sub> = π\_\*(ΩX) ⊗ ℚ (equivalently π<sub>\*+1</sub>(X) ⊗ ℚ) with Lie bracket given by the Samelson/Whitehead product; Quillen associates a reduced differential graded Lie algebra over ℚ whose homology is L<sub>X</sub>.

**Problem.** Quillen's functor establishes an equivalence between the homotopy category of simply connected rational spaces and the homotopy category of reduced differential graded Lie algebras over ℚ, dual to Sullivan's commutative dg algebra models.

**How the definition helps.** Passing to ℚ kills all torsion obstructions so the graded Lie algebra of Whitehead products captures the entire rational attaching data of cells (our own). The hard work goes into building the chain of Quillen equivalences from simplicial sets through simplicial groups and Malcev Lie algebras to dg Lie algebras.

**Wikipedia:** [Rational homotopy theory](https://en.wikipedia.org/wiki/Rational_homotopy_theory). It says: “There are two basic invariants of a space X in the rational homotopy category: the rational cohomology ring H<sup>\*</sup>(X, ℚ) and the homotopy Lie algebra π\_\*(X) ⊗ ℚ. The rational cohomology is a graded-commutative algebra over ℚ, and the homotopy groups form a graded Lie algebra via the Whitehead product.”

**Sources:**

- Quillen, Rational homotopy theory, Ann. of Math. (1969)

### Thom spectra as colimits turn n-fold loop maps into E<sub>n</sub> ring spectra

**Remember:** Defining Mf as the colimit over X → BGL<sub>1</sub>(S) makes an E<sub>n</sub>-map automatically yield an E<sub>n</sub>-ring Thom spectrum.

*True by definition.* Rank \#6799. MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55R25, 55N22. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let BGL₁(S) be the classifying space for sphere lines, the S-modules equivalent to the sphere spectrum S (our own). The Thom spectrum Mf of a map f from a space X to BGL₁(S) is the colimit over X of the sphere lines that f classifies (our own).

**Problem.** If f is a map of n-fold loop spaces, then Mf is an Eₙ ring spectrum, and infinite loop maps give E∞ ring spectra. In particular MO, MSO, MSpin, MString and MU are E∞ ring spectra.

**How the definition helps.** Smash products commute with colimits, so the Thom spectrum of a product of maps is the smash product of the Thom spectra (our own). So the Thom functor from spaces over BGL₁(S) is symmetric monoidal, and such a functor carries Eₙ algebras to Eₙ algebras (our own outline). An n-fold loop map is an Eₙ algebra over BGL₁(S), so Mf is an Eₙ ring (our own). With the classical definition by Thom spaces, Lewis needed a long point-set construction for the E∞ structure (our own).

**nLab:** [Thom spectrum](https://ncatlab.org/nlab/show/Thom+spectrum). It says: “the sufficient condition for a Thom spectrum of an ∞-module bundle (as above) to have an E-∞ ring structure is that it arises as the (∞,1)-colimit of a homomorphism of E-∞ spaces B → A Line (ABG 10, prop.6.21)”

**Sources:**

- [Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins and Charles Rezk, An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology, Journal of Topology 7 (2014) 869–893](https://doi.org/10.1112/jtopol/jtt035)
- [Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins and Charles Rezk, Units of ring spectra, orientations, and Thom spectra via rigid infinite loop space theory, Journal of Topology 7 (2014) 1077–1117](https://doi.org/10.1112/jtopol/jtu009)

### E<sub>∞</sub> cochains determine finite-type nilpotent spaces up to weak equivalence

**Remember:** Keeping all higher cup-commutativity homotopies in C<sup>\*</sup>(X; ℤ) recovers nilpotent spaces (Mandell).

*Makes the theorem clean to state or prove.* Rank \#10609. MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55P15. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An E∞ cochain algebra is a cochain complex with an action of an E∞ operad (our own). The action keeps all higher homotopies for the commutativity of the cup product, and so the Steenrod operations (our own).

**Problem.** Finite type nilpotent spaces X and Y are weakly equivalent if and only if their E∞ cochain algebras over ℤ are quasi-isomorphic (Mandell).

**How the definition helps.** The E∞ structure keeps the Steenrod operations that the cohomology ring forgets, so a complete integral invariant becomes possible to state. For example, ΣℂP² and S³ ∨ S⁵ have isomorphic cohomology rings but differ by Sq² (our own). Mandell deduces the theorem from his p-adic version over the algebraic closure of 𝔽ₚ and an arithmetic square (our own summary).

**nLab:** [E-infinity algebra](https://ncatlab.org/nlab/show/E-infinity+algebra). It says: “Finite type nilpotent spaces X and Y are weakly homotopy equivalent if and only if the E∞-algebras C<sup>\*</sup>(X,ℤ) and C<sup>\*</sup>(Y,ℤ) are quasi-isomorphic.”

**Sources:**

- [Michael A. Mandell, Cochains and homotopy type, Publications Mathématiques de l'IHÉS 103 (2006) 213–246](https://doi.org/10.1007/s10240-006-0037-6)

### The tom Dieck splitting decomposes fixed points of a suspension G-spectrum

**Remember:** Indexing genuine G-spectra on all representations splits (Σ<sup>∞</sup><sub>G</sub> X)<sup>G</sup> into Weyl orbits over conjugacy classes.

*Makes the theorem clean to state or prove.* Rank \#11324. MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P42. arXiv math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A genuine G-spectrum, for a finite group G, is indexed on all representations, so every representation sphere is invertible (our own). This gives a transfer for every orbit G/H (our own). Its fixed point spectrum is the derived G-fixed points, and W(H) = N(H)/H is the Weyl group of H, where N(H) is its normalizer.

**Problem.** For finite G and a based G-space X, the fixed point spectrum of the suspension G-spectrum of X is a wedge over conjugacy classes of subgroups H. The summand for H is the suspension spectrum of the homotopy orbits of Xᴴ under W(H).

**How the definition helps.** Each conjugacy class of subgroups H contributes a summand through its transfer, built from Xᴴ and its residual W(H)-action (our own). The tom Dieck splitting theorem identifies that summand with the suspension spectrum of the homotopy orbits of Xᴴ under W(H).

**nLab:** [tom Dieck splitting](https://ncatlab.org/nlab/show/tom+Dieck+splitting). It says: “The tom Dieck splitting (tom Dieck 75, Lewis-May-Steinberger 86, V.11) gives an explicit description of all the wedge summands appearing in fixed point spectra of equivariant suspension spectra.”

**Sources:**

- [T. tom Dieck, Orbittypen und äquivariante Homologie II, Archiv der Mathematik 26 (1975) 650–662](https://doi.org/10.1007/BF01229795)
- [L. G. Lewis, J. P. May and M. Steinberger, Equivariant Stable Homotopy Theory, Lecture Notes in Mathematics 1213, Springer, 1986](https://doi.org/10.1007/BFb0075778)

### Segal's Γ-spaces model infinite loop spaces and connective spectra

**Remember:** Functors from finite pointed sets with X(n) ≃ X(1)<sup>n</sup> and group π<sub>0</sub> X(1) deloop canonically into all connective spectra.

*Makes the theorem clean to state or prove.* Rank \#11894. MSC 55P47 (Infinite loop spaces), 55P48, 55P42. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Γ-space X is a functor from finite pointed sets to spaces. It is special when the n collapse maps from n points to one point, each keeping one point, give weak equivalences X(n) → X(1)ⁿ for all n ≥ 0. It is very special when, in addition, π₀X(1) is a group under the induced multiplication.

**Problem.** For a special Γ-space X, the maps of finite pointed sets give X(1) a multiplication that is unital, associative and commutative up to coherent homotopy. If X is very special, X presents an infinite loop space (Segal's theorem).

**How the definition helps.** The fold map from n points to one point, read through X(n) ≃ X(1)ⁿ, gives a multiplication that is coherently commutative (our own). Segal's recognition theorem deloops X(1) repeatedly when its components form a group (our own).

**nLab:** [Gamma-space](https://ncatlab.org/nlab/show/Gamma-space). It says: “In order for this to be valid, and thus for X to present an infinite loop space, a Γ-space must satisfy the further condition that all the Segal maps … are weak equivalences.”

**Sources:**

- [Graeme Segal, Categories and cohomology theories, Topology 13 (1974) 293–312](https://doi.org/10.1016/0040-9383(74)90022-6)

### Geometric fixed points preserve suspension spectra of fixed points

**Remember:** Smashing with ẼP kills proper-subgroup cells so Φ<sup>G</sup>(Σ<sup>∞</sup><sub>G</sub> X) ≃ Σ<sup>∞</sup>(X<sup>G</sup>) and stays symmetric monoidal.

*True by definition.* Rank \#11792. MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P42. arXiv math.AT. Level 4: research. Mechanism: Calibrate Singular Edge Cases.

**Definition.** For a finite group G, the geometric fixed points ΦᴳX of a G-spectrum X are the derived categorical fixed points of ẼP ∧ X (our own). Here ẼP is a based G-space whose fixed points are S⁰ under G and contractible under every proper subgroup (our own).

**Problem.** For every based G-space A, geometric fixed points of its derived suspension G-spectrum give the suspension spectrum of Aᴳ. Geometric fixed points are symmetric monoidal, while categorical fixed points of the sphere have π₀ equal to the Burnside ring of G.

**How the definition helps.** Smashing with ẼP kills suspension cells with proper isotropy, and the remaining G-fixed cells become ordinary suspension cells of Aᴳ (our own). The functor is strong monoidal after deriving, which gives the smash product formula. Categorical fixed points instead keep the transfers, so for the sphere their π₀ is the Burnside ring of G (our own).

**nLab:** [geometric fixed point spectrum](https://ncatlab.org/nlab/show/geometric+fixed+point+spectrum). It says: “The construction of geometric fixed point spectra is essentially uniquely characterized by the property Φᴳ(Σ∞<sub>G</sub> X) ≃ Σ∞(Xᴳ) and the property of being left derived strong monoidal and preserving homotopy colimits.”

**Sources:**

- [L. G. Lewis, J. P. May and M. Steinberger, Equivariant Stable Homotopy Theory, Lecture Notes in Mathematics 1213, Springer, 1986](https://doi.org/10.1007/BFb0075778)

### Rognes's Galois extensions make KO → KU a C<sub>2</sub>-Galois extension of ring spectra

**Remember:** Requiring A ≃ B<sup>hG</sup> and B ∧<sub>A</sub> B ≃ ∏<sub>G</sub> B extends Galois theory to ring spectra so KO → KU is C<sub>2</sub>-Galois.

*Makes the theorem clean to state or prove.* Rank \#13415. MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55N15. arXiv math.AT, math.KT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let a finite group G act on a commutative A-algebra B in spectra. B is G-Galois over A if A → Bʰᴳ is an equivalence and B ∧ₐ B splits as G copies of B (our own). The map to the copy for g multiplies the first factor by g applied to the second (our own).

**Problem.** Complex conjugation makes complex K-theory KU a C₂-Galois extension of real K-theory KO. This holds although π∗KO → π∗KU is not a Galois extension of graded rings.

**How the definition helps.** The definition asks for equivalences of spectra, so it can hold when the map of homotopy rings is far from Galois. A Galois extension of rings is injective, but the Hopf class η in π₁KO maps to zero in π₁KU (our own). The fixed points are KU<sup>hC₂</sup> ≃ KO, and the product condition follows from Wood's theorem KO ∧ Cη ≃ KU (our own summary of Rognes).

**Wikipedia:** [G-spectrum](https://en.wikipedia.org/wiki/G-spectrum). It says: “Example: KO → KU is a ℤ./2-Galois extension.”

**Sources:**

- [John Rognes, Galois extensions of structured ring spectra. Stably dualizable groups, Memoirs of the American Mathematical Society 192 (2008), no. 898](https://doi.org/10.1090/memo/0898)

### Injectivity of ℚ/ℤ creates the Brown–Comenetz Pontryagin-dual spectrum

**Remember:** Because ℚ/ℤ is injective, X ↦ Hom(π<sub>0</sub> X, ℚ/ℤ) is exact and represented by a spectrum I<sub>ℚ/ℤ</sub>.

*Rules out counterexamples.* Rank \#12950. MSC 55P42 (Stable homotopy theory, spectra), 55N20. arXiv math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An abelian group A is injective if Hom(−, A) turns every short exact sequence into a short exact sequence with arrows reversed (our own). For example, ℚ/ℤ is injective because it is divisible (our own).

**Problem.** For an injective group such as ℚ/ℤ, the functor X ↦ Hom(π₀X, ℚ/ℤ) is represented by a spectrum I. Then \[X, ΣⁿI\] ≅ Hom(πₙX, ℚ/ℤ) for every integer n.

**How the definition helps.** Because ℚ/ℤ is injective, X ↦ Hom(π₀X, ℚ/ℤ) turns cofibre sequences into exact sequences and wedges into products, so Brown representability gives I (our own). Shifting X gives the formula for every n (our own). Dualizing into ℤ fails: multiplication by two on ℤ is injective, but its dual is not onto (our own).

**nLab:** [Brown-Comenetz duality](https://ncatlab.org/nlab/show/Brown-Comenetz+duality). It says: “Brown-Comenetz 76 introduced the spectrum I\_ℚ/ℤ which represents the cohomology theory that assigns to a spectrum X the algebraic Pontrjagin duals Hom\_ℤ(π₋⋆X, ℚ/ℤ) of its homotopy groups with respect to ℚ/ℤ.”

**Sources:**

- [Edgar H. Brown and Michael Comenetz, Pontrjagin duality for generalized homology and cohomology theories, American Journal of Mathematics 98 (1976) 1–27](https://doi.org/10.2307/2373610)

### Genuine G-spectra identify stable equivariant sphere maps with the Burnside ring

**Remember:** Inverting all representation spheres makes π<sub>0</sub><sup>G</sup>(S) the Burnside ring A(G) of virtual finite G-sets under union and product.

*Makes the theorem clean to state or prove.* Rank \#12708. MSC 55P91 (Equivariant homotopy theory in algebraic topology), 19A22. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The Burnside ring A(G) of a finite group G is the group completion of isomorphism classes of finite G-sets under disjoint union, with product from cartesian product (our own). A G-set is determined by its marks, the numbers of points fixed by each subgroup (our own).

**Problem.** For every finite group G, the zeroth G-equivariant stable homotopy group of the genuine sphere spectrum is isomorphic to A(G) (Segal).

**How the definition helps.** A stable self-map of the G-sphere has a degree on each fixed sphere, just as a G-set has one mark per subgroup (our own). Segal's theorem shows that these degrees satisfy exactly the relations among marks, so the group is A(G) (our own).

**nLab:** [equivariant stable cohomotopy](https://ncatlab.org/nlab/show/equivariant+stable+cohomotopy), [Burnside ring](https://ncatlab.org/nlab/show/Burnside+ring). It says: “Let G be a finite group, then its Burnside ring A(G) is isomorphic to the equivariant stable cohomotopy cohomology ring 𝕊<sub>G</sub>(∗) of the point in degree 0.”

**Sources:**

- [L. G. Lewis, J. P. May and M. Steinberger, Equivariant Stable Homotopy Theory, Lecture Notes in Mathematics 1213, Springer, 1986](https://doi.org/10.1007/BFb0075778)

### The Chas–Sullivan loop product makes free loop homology a BV algebra

**Remember:** Intersecting basepoints transversely and concatenating loops equips H\_\*(LM) of an oriented manifold with a BV algebra.

*Makes the theorem clean to state or prove.* Rank \#13264. MSC 55P50 (String topology), 55P35. arXiv math.AT, math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For an oriented d-manifold M, the Chas–Sullivan loop product pairs classes in H<sub>p</sub>(LM) and H<sub>q</sub>(LM) by intersecting their basepoint evaluations transversely in M and concatenating the matching loops to produce a class in H<sub>p+q−d</sub>(LM).

**Problem.** Combined with the degree-1 S<sup>1-rotation</sup> operator Δ on free loops, the Chas–Sullivan product makes shifted homology H<sub>\*+d</sub>(LM) into a Batalin–Vilkovisky (BV) algebra, linking manifold topology to Hochschild cohomology.

**How the definition helps.** Unlike based loops ΩM, free loops LM have no pointwise multiplication, but requiring basepoints to coincide via the codimension-d diagonal uses manifold Poincaré/Thom duality to define a clean shriek map before concatenating (our own). Verifying the BV identities moves into transversality or Thom-collapse diagrams (our own).

**Wikipedia:** [String topology](https://en.wikipedia.org/wiki/String_topology). It says: “The idea of the Chas–Sullivan product is to now combine the product structures above. ... One can show that this operator interacts nicely with the Chas–Sullivan product in the sense that they form together the structure of a Batalin–Vilkovisky algebra on H\_\*(LM).”

**Sources:**

- Moira Chas and Dennis Sullivan, String Topology, arXiv:math/9911159 (1999)

### The Devinatz–Hopkins–Smith nilpotence theorem tests nilpotence by MU-homology

**Remember:** Every element of ker(π\_\*R → MU\_\*(R)) is nilpotent, reducing homotopy nilpotence across all ring spectra to complex bordism.

*Makes the theorem clean to state or prove.* Rank \#6135. MSC 55Q51 (v<sub>n</sub>-periodicity), 55N22, 55P42. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For any ring spectrum R, the complex bordism Hurewicz map h<sub>MU</sub>: π\_\*R → MU\_\*(R) tests homotopy elements against the universal complex-oriented homology theory MU.

**Problem.** For every ring spectrum R, the kernel of π\_\*R → MU\_\*(R) consists entirely of nilpotent elements (Devinatz–Hopkins–Smith), unifying Nishida's theorem and powering the thick subcategory and periodicity theorems of chromatic homotopy theory.

**How the definition helps.** Replacing ordinary homology (which misses massive non-nilpotent structure) by complex bordism MU supplies a computable algebraic detector that catches every non-nilpotent homotopy class (our own). The hard work goes into the inductive Ravenel–X(n) spectrum filtration bridging S to MU.

**Wikipedia:** [Nilpotence theorem](https://en.wikipedia.org/wiki/Nilpotence_theorem). It says: “In algebraic topology, the nilpotence theorem gives a condition for an element in the homotopy groups of a ring spectrum to be nilpotent, in terms of the complex cobordism spectrum MU. More precisely, it states that for any ring spectrum R, the kernel of the map π\_\*R → MU\_\*(R) consists of nilpotent elements.”

**Sources:**

- Devinatz, Hopkins &amp; Smith, Nilpotence and stable homotopy theory I, Ann. of Math. (1988)

### Nishida's theorem makes every positive-degree stable stem element nilpotent

**Remember:** Every element α ∈ π<sub>k</sub><sup>s</sup> (k &gt; 0) satisfies α<sup>m</sup> = 0 for some m, revealing the global ring structure of stable sphere homotopy.

*Makes the theorem clean to state or prove.* Rank \#10664. MSC 55Q45 (Stable homotopy of spheres), 55Q51. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Composition of stable maps between spheres equips the stable stems π\_\*<sup>s</sup> = ⨁<sub>k≥0</sub> π<sub>k</sub><sup>s</sup> with a graded-commutative ring structure whose degree-0 part is ℤ and whose positive-degree elements are all torsion by Serre's theorem (our own).

**Problem.** Every element α ∈ π<sub>k</sub><sup>s</sup> of strictly positive degree k &gt; 0 is nilpotent: there exists an integer m ≥ 1 such that α<sup>m</sup> = 0 in π<sub>mk</sub><sup>s</sup> (Nishida's nilpotence theorem).

**How the definition helps.** Viewing stable homotopy groups together as a graded ring under composition exposes a global algebraic finiteness law far stronger than individual torsion (our own). The hard work goes into Nishida's extended-power Steenrod-operation proof (and later the Devinatz–Hopkins–Smith MU-nilpotence theorem).

**Wikipedia:** [Nilpotence theorem](https://en.wikipedia.org/wiki/Nilpotence_theorem). It says: “Goro Nishida (1973) showed that elements of positive degree of the homotopy groups of spheres are nilpotent. This is a special case of the nilpotence theorem.”

**Sources:**

- Nishida, The nilpotency of elements of the stable homotopy groups of spheres, J. Math. Soc. Japan (1973)

### Morava K(n)-type totally orders thick subcategories of finite p-local spectra

**Remember:** Classifying finite p-local spectra by their lowest nonvanishing K(n) arranges all thick subcategories into one chain.

*Makes the theorem clean to state or prove.* Rank \#9160. MSC 55Q51 (v<sub>n</sub>-periodicity), 55P42. arXiv math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A finite p-local spectrum X has type at least n when its Morava K-theory homology K(m)∗X vanishes for every finite m &lt; n (our own). A thick subcategory is a full triangulated subcategory closed under retracts (our own).

**Problem.** Every thick subcategory of finite p-local spectra is the class of spectra of type at least n, for some n from 0 to ∞.

**How the definition helps.** The type turns each thick subcategory into one number, so the classification becomes a list. Each class is thick because each K(m)-homology has long exact sequences and respects retracts. The nilpotence theorem does the work: a thick subcategory with one spectrum of type n contains all of them.

**nLab:** [thick subcategory theorem](https://ncatlab.org/nlab/show/thick+subcategory+theorem). It says: “The thick subcategory theorem says that thick subcategories of Spectraᶠⁱⁿₚ are precisely the full subcategories on the spectra of type ≥ n, for some n.”

**Wikipedia:** [Morava K-theory](https://en.wikipedia.org/wiki/Morava_K-theory). It says: “By a theorem of Devinatz–Hopkins–Smith, every thick subcategory of the category of finite p-local spectra is the subcategory of type-n spectra for some n.”

**Sources:**

- [M. J. Hopkins, J. H. Smith, Nilpotence and stable homotopy theory II, Annals of Mathematics 148 (1998) 1–49](https://doi.org/10.2307/120991)
- [D. C. Ravenel, Localization with respect to certain periodic homology theories, American Journal of Mathematics 106 (1984) 351–414](https://doi.org/10.2307/2374308)

### The Kervaire–Arf invariant detects exotic framed (4k+2)-manifolds up to dim 126

**Remember:** The Arf invariant of the middle quadratic form detects framed (4k+2)-manifolds not cobordant to spheres.

*True by definition.* Rank \#7571. MSC 55Q45 (Stable homotopy of spheres), 57R65, 55P91. arXiv math.AT, math.GT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a framed smooth (4k + 2)-manifold M, the Kervaire invariant Φ(M) ∈ ℤ/2 is the Arf invariant of the quadratic refinement of the mod-2 intersection pairing on H<sub>2k+1</sub>(M; ℤ/2), descending to a homomorphism Φ: π<sub>4k+2</sub><sup>s</sup> → ℤ/2.

**Problem.** A framed (4k + 2)-manifold with Φ(M) = 1 can exist only in dimensions 2<sup>j+1</sup> − 2 (Browder), exists in dimensions 2, 6, 14, 30, 62, and does not exist in any dimension ≥ 254 (Hill–Hopkins–Ravenel, leaving only 126).

**How the definition helps.** Capturing the surgery obstruction to killing middle homology in a single ℤ/2 Arf invariant turns a manifold existence question into detecting specific permanent cycles h<sub>j</sub><sup>2</sup> in the Adams spectral sequence (our own). The hard work goes into Hill–Hopkins–Ravenel's C<sub>8</sub>-equivariant norm spectrum Ω solving the problem for j ≥ 7.

**Wikipedia:** [Kervaire invariant](https://en.wikipedia.org/wiki/Kervaire_invariant). It says: “The Kervaire invariant is an invariant of a framed (4k+2)-dimensional manifold that measures whether the manifold could be surgically converted into a sphere. This invariant evaluates to 0 if the manifold can be converted to a sphere, and 1 otherwise. ... The Kervaire invariant is defined as the Arf invariant of the skew-quadratic form on the middle dimensional homology group.”

**Sources:**

- Hill, Hopkins &amp; Ravenel, On the nonexistence of elements of Kervaire invariant one, Ann. of Math. (2016)

### The Adams conjecture fixes the exact cyclic order of the image of J

**Remember:** Trivializing ψ<sup>k</sup>(ξ) − ξ as a spherical fibration away from k pins down im(J) orders via Bernoulli numbers.

*Makes the theorem clean to state or prove.* Rank \#12443. MSC 55Q50 (J-morphism), 55N15. arXiv math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The stable J-homomorphism J: π<sub>r</sub>(SO) → π<sub>r</sub><sup>s</sup> maps a vector bundle framing to its stable sphere self-map; the Adams conjecture asserts that for any real vector bundle ξ and integer k, the virtual bundle ψ<sup>k</sup>(ξ) − ξ maps to 0 in J(X)\[1/k\] (stably fiber-homotopy trivial after inverting k) (our own).

**Problem.** Proved by Quillen and Sullivan, the Adams conjecture combines with Adams's e-invariant to prove that in degree 4s − 1 the image of J is cyclic of order equal to the denominator of B<sub>2s</sub>/(4s) (Bernoulli numbers).

**How the definition helps.** Relating K-theory Adams operations ψ<sup>k</sup> directly to spherical fibrations turns the image of J into the exact cokernel of (ψ<sup>k</sup> − 1) on K-theory (our own). The hard work goes into Quillen's étale-homotopy proof via Frobenius maps on finite-field algebraic bundles.

**Wikipedia:** [J-homomorphism](https://en.wikipedia.org/wiki/J-homomorphism). It says: “The image of the J-homomorphism was described by Frank Adams (1966), assuming the Adams conjecture of Adams (1963) which was proved by Daniel Quillen (1971), as follows. The group π<sub>r</sub>(SO) is given by Bott periodicity.”

**Sources:**

- Quillen, The Adams conjecture, Topology (1971)

### Mackey functors organize equivariant homotopy groups with restrictions and transfers

**Remember:** Tracking π<sub>n</sub><sup>H</sup>(X) for every H ≤ G with restrictions and transfers packages equivariant homotopy into Mackey functors.

*Makes the theorem clean to state or prove.* Rank \#12115. MSC 55Q91 (Equivariant homotopy groups), 55P91, 19A22. arXiv math.AT, math.RT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a finite group G, a Mackey functor assigns an abelian group M(H) to each subgroup H ≤ G together with restriction maps M(K) → M(H) and transfer maps M(H) → M(K) for H ⊆ K obeying conjugation and the double-coset formula; the n-th equivariant homotopy groups π<sub>n</sub><sup>H</sup>(X) = \[G/H\_+ ∧ S<sup>n</sup>, X\]<sup>G</sup> of a genuine G-spectrum form a Mackey functor (our own).

**Problem.** Equivariant homotopy Mackey functors satisfy the equivariant Whitehead theorem (isomorphisms on all π<sub>n</sub><sup>H</sup> detect G-equivalences), carry the Burnside ring as π<sub>0</sub> of the equivariant sphere spectrum, and provide the exact coefficient system for Bredon cohomology.

**How the definition helps.** Keeping the entire lattice of subgroup fixed-point groups π<sub>n</sub><sup>H</sup> together with contravariant restrictions and covariant transfers preserves all equivariant induction data that a single G-module loses (our own). The hard work goes into constructing the Wirthmüller transfer and computing Mackey functor cohomology of representation spheres.

**Wikipedia:** [Mackey functor](https://en.wikipedia.org/wiki/Mackey_functor). It says: “Let G be a finite group. A Mackey functor M for G consists of: For each subgroup H ≤ G, an abelian group M(H), For each pair of subgroups H, K ≤ G with H ⊆ K: A restriction homomorphism R<sub>H</sub><sup>K</sup>: M(K) → M(H), A transfer homomorphism I<sub>H</sub><sup>K</sup>: M(H) → M(K).”

**Sources:**

- Dress, Contributions to the theory of induced representations (1973)

### Chromatic convergence recovers finite p-local spectra from their L<sub>n</sub> tower

**Remember:** Restricting to finite p-local spectra makes X ≃ holim L<sub>n</sub> X hold, whereas infinite H𝔽<sub>p</sub> has zero tower.

*Rules out counterexamples.* Rank \#12467. MSC 55Q51 (v<sub>n</sub>-periodicity), 55P60. arXiv math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A finite p-local spectrum X is one built, up to retracts, from finitely many shifted p-local sphere cells (our own). Its chromatic tower is the sequence of localizations LₙX at Johnson–Wilson theory E(n), with a map from each Lₙ₊₁X to LₙX (our own).

**Problem.** For every finite p-local spectrum X, the homotopy limit of its chromatic tower is X. The Eilenberg–MacLane spectrum H𝔽ₚ, which is not finite, has a tower that is zero at every stage.

**How the definition helps.** Finiteness removes spectra that no Morava K-theory of finite height can see. H𝔽ₚ is K(m)-acyclic for every finite m, so every LₙH𝔽ₚ is zero and the limit is zero, not H𝔽ₚ (our own example). For finite X the theorem is due to Hopkins and Ravenel, whose proof uses the smash product theorem.

**nLab:** [chromatic convergence theorem](https://ncatlab.org/nlab/show/chromatic+convergence+theorem). It says: “The chromatic convergence theorem states mild conditions under which the homotopy limit over this tower is the p-localization”

**Wikipedia:** [Chromatic homotopy theory](https://en.wikipedia.org/wiki/Chromatic_homotopy_theory). It says: “the chromatic convergence theorem states the homotopy limit of the chromatic tower (defined below) of a finite p-local spectrum X is X itself. The theorem was proved by Hopkins and Ravenel.”

**Sources:**

- [D. C. Ravenel, Localization with respect to certain periodic homology theories, American Journal of Mathematics 106 (1984) 351–414](https://doi.org/10.2307/2374308)
- [D. C. Ravenel, Nilpotence and periodicity in stable homotopy theory, Annals of Mathematics Studies 128, Princeton University Press (1992)](https://doi.org/10.1515/9781400882489)

### Balmer's prime tensor ideals turn the thick subcategory theorem into a space

**Remember:** Prime retract-closed tensor ideals form a spectrum whose closed supports classify finite p-local spectra.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9620. MSC 55Q51 (v<sub>n</sub>-periodicity), 18G80. arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** In an essentially small tensor triangulated category, a thick tensor ideal is a triangulated subcategory closed under retracts and under tensoring with any object (our own). A prime is a proper thick tensor ideal P such that X ⊗ Y ∈ P forces X ∈ P or Y ∈ P (our own). The primes form the Balmer spectrum, with closed sets generated by the supports {P ∣ X ∉ P} (our own).

**Problem.** The Balmer spectrum of finite p-local spectra is a chain of points Pₙ, one for each n from 1 to ∞. Here Pₙ holds the spectra with zero Morava K-theory K(m)∗ for all m &lt; n, and its closure is all Pₘ with m ≥ n.

**How the definition helps.** Balmer's theorem matches radical thick tensor ideals with suitable subsets of the spectrum, so classifying ideals becomes computing a space. For finite p-local spectra the thick subcategory theorem lists the ideals, and each kernel of K(n)\* is prime by the Künneth formula for K(n) (our own outline).

**nLab:** [prime spectrum of a symmetric monoidal stable (∞,1)-category](https://ncatlab.org/nlab/show/prime+spectrum+of+a+symmetric+monoidal+stable+%28%E2%88%9E%2C1%29-category). It says: “The prime spectrum of the (∞,1)-category of spectra (p-local and finite) is labeled by the Morava K-theories (Balmer 10, prop. 9.4). This follows from the the thick subcategory theorem.”

**Sources:**

- [P. Balmer, The spectrum of prime ideals in tensor triangulated categories, Journal für die reine und angewandte Mathematik 588 (2005) 149–168](https://doi.org/10.1515/crll.2005.2005.588.149)
- [P. Balmer, Spectra, spectra, spectra – tensor triangular spectra versus Zariski spectra of endomorphism rings, Algebraic &amp; Geometric Topology 10 (2010) 1521–1563](https://doi.org/10.2140/agt.2010.10.1521)
- [M. J. Hopkins, J. H. Smith, Nilpotence and stable homotopy theory II, Annals of Mathematics 148 (1998) 1–49](https://doi.org/10.2307/120991)

### The EHP sequence links suspension, Hopf invariants, and Whitehead products

**Remember:** The 2-local fibration S<sup>n</sup> → ΩS<sup>n+1</sup> → ΩS<sup>2n+1</sup> threads E, H, and P into an inductive engine for π\_\*(S<sup>n</sup>).

*Makes the theorem clean to state or prove.* Rank \#12900. MSC 55Q35 (Operations in homotopy groups), 55Q40, 55T99. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Localized at the prime 2, the James–Hopf invariant H: ΩS<sup>n+1</sup> → ΩS<sup>2n+1</sup> sits in a fiber sequence S<sup>n</sup><sub>(2)</sub> → ΩS<sup>n+1</sup><sub>(2)</sub> → ΩS<sup>2n+1</sup><sub>(2)</sub>; its long exact homotopy sequence is the EHP sequence with maps E (suspension), H (Hopf–James invariant), and P (Whitehead product).

**Problem.** Iterating the EHP exact sequences produces the EHP spectral sequence with E<sub>1</sub><sup>k,n</sup> = π<sub>k+n</sub>(S<sup>2n−1</sup><sub>(2)</sub>) converging to the 2-local stable homotopy groups of spheres, enabling recursive calculations of both unstable and stable stems.

**How the definition helps.** Identifying the fiber of the 2-local James–Hopf map H with S<sup>n</sup><sub>(2)</sub> turns the non-isomorphism of Freudenthal suspension into a computable obstruction coming from spheres of higher odd dimension (our own). The hard work goes into proving the fiber sequence via the James splitting and resolving differentials.

**Wikipedia:** [EHP spectral sequence](https://en.wikipedia.org/wiki/EHP_spectral_sequence). It says: “For p = 2 the spectral sequence uses some exact sequences associated to the fibration (James 1957) S<sup>n</sup><sub>(2)</sub> → ΩS<sup>n+1</sup><sub>(2)</sub> → ΩS<sup>2n+1</sup><sub>(2)</sub>, where Ω stands for a loop space and the (2) is localization of a topological space at the prime 2.”

**Sources:**

- James, On the suspension sequence, Ann. of Math. (1957)

### v<sub>n</sub> self-maps defined via Morava K-theory state the periodicity theorem

**Remember:** A self-map Σ<sup>k</sup> X → X that is a K(n)-isomorphism and K(m)-nilpotent for m ≠ n generates infinite periodic families in stems.

*Makes the theorem clean to state or prove.* Rank \#7146. MSC 55Q51 (v<sub>n</sub>-periodicity), 55P42. arXiv math.AT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** For n ≥ 1, a vₙ self-map of a finite p-local spectrum X is a map f: ΣᵏX → X with k &gt; 0 and two properties (our own). It is an isomorphism on K(n)-homology and nilpotent on K(m)-homology for every m ≠ n, where K(m) is Morava K-theory (our own).

**Problem.** Every finite p-local spectrum of type n, one whose K(m)-homology vanishes exactly for m &lt; n, has a vₙ self-map. Some power of one such map equals some power of any other, so the telescope that inverts the map does not depend on the choice.

**How the definition helps.** Because the definition is a condition on Morava K-theory homology, the spectra that admit a vₙ self-map form a thick subcategory. So by the thick subcategory theorem one example of type n is enough. Hopkins and Smith build one with a vanishing line in an Adams spectral sequence. The uniqueness of powers follows from the nilpotence theorem.

**nLab:** [periodicity theorem](https://ncatlab.org/nlab/show/periodicity+theorem), [telescopic localization](https://ncatlab.org/nlab/show/telescopic+localization). It says: “A vₙ-self-map on a p-local finite spectrum X, for n ≥ 1 is a map f : Σᵏ X ⟶ X such that”

**Sources:**

- [M. J. Hopkins, J. H. Smith, Nilpotence and stable homotopy theory II, Annals of Mathematics 148 (1998) 1–49](https://doi.org/10.2307/120991)

### Defining Adams's e-invariant as a K-theory Ext class detects the image of J

**Remember:** Reading the K-theory extension of a mapping cone in ℚ/ℤ splits odd stable stems into im(J) ⊕ ker(e).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13261. MSC 55Q45 (Stable homotopy of spheres), 55Q50. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Represent an odd stable stem class by f from S²ⁿ⁺²ᵐ⁻¹ to S²ⁿ, with n and m positive (our own). Its mapping cone has K-theory extending K̃⁰(S²ⁿ) by K̃⁰(S²ⁿ⁺²ᵐ), compatibly with Adams operations (our own). The e-invariant is this extension class, read in ℚ/ℤ by Adams's identification (our own).

**Problem.** The e-invariant is a homomorphism from the odd stable stems to ℚ/ℤ, injective on the image of the J-homomorphism at odd primes. So at an odd prime each odd stem is the direct sum of the image of J and the kernel of e.

**How the definition helps.** Defining e(f) as an extension class makes it additive at once, because sums of maps give Baer sums of extensions (our own remark). The extension splits as abelian groups, so only the Adams operations carry information. Splitting off the image of J needs Adams's computation of e on it and the Adams conjecture, proved by Quillen and Sullivan.

**nLab:** [Adams e-invariant](https://ncatlab.org/nlab/show/Adams+e-invariant). It says: “Thus this short exact sequence defines an element in the Ext group formed in this category”

**Wikipedia:** [J-homomorphism](https://en.wikipedia.org/wiki/J-homomorphism). It says: “The stable homotopy groups πᵣˢ are the direct sum of the (cyclic) image of the J-homomorphism, and the kernel of the Adams e-invariant (Adams 1966), a homomorphism from the stable homotopy groups to ℚ/ℤ.”

**Sources:**

- [J. F. Adams, On the groups J(X) IV, Topology 5 (1966) 21–71](https://doi.org/10.1016/0040-9383(66)90004-8)

### Killing τ in motivic spectra turns homotopy of Cτ into the Adams–Novikov E<sub>2</sub> page

**Remember:** Taking the cofiber Cτ of the motivic map τ turns algebraic Novikov Ext groups into genuine homotopy groups.

*Makes the theorem clean to state or prove.* Rank \#8587. MSC 55Q45 (Stable homotopy of spheres), 14F42, 55T15. arXiv math.AT, math.AG. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a prime p and work over ℂ with the p-completed motivic sphere spectrum. Write π<sub>s,w</sub> for maps from the sphere S<sup>s,w</sup>, where S<sup>p,q</sup> is the smash product of p − q simplicial circles and q copies of 𝔾<sub>m</sub>. The element τ is a map S<sup>0,−1</sup> → S<sup>0,0</sup> whose image in mod p motivic cohomology is the generator τ of H<sup>0,1</sup>(ℂ;ℤ/p). The cofiber of τ, written Cτ, is the spectrum in the cofiber sequence S<sup>0,−1</sup> → S<sup>0,0</sup> → Cτ. Complex Betti realization sends τ to an equivalence, so it sends Cτ to zero.

**Problem.** For each prime p, the motivic Adams spectral sequence of Cτ is isomorphic to the algebraic Novikov spectral sequence. So π<sub>s,w</sub>(Cτ) is the Adams–Novikov E₂ group of the p-completed sphere in filtration 2w − s and internal degree 2w (Gheorghe, Wang and Xu). For example, at p = 2, η in π<sub>1,1</sub> matches the class α₁ in filtration 1 and internal degree 2.

**How the definition helps.** Realization inverts τ, so dividing by τ removes the part of motivic homotopy that looks like classical homotopy and keeps a purely algebraic part (our own gloss). For Cτ the algebraic cobordism homology sits in a single degree of the extra grading, so its homotopy is fixed by comodules over the Brown–Peterson Hopf algebroid (our own summary). Gheorghe, Wang and Xu prove this with a t-structure on a technical subcategory of Cτ-modules (the bounded harmonic ones) whose heart is the even comodules. The use is computational: algebraic differentials for Cτ lift to Adams differentials for the sphere.

**Wikipedia:** [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres). It says: “The Gheorghe–Wang–Xu theorem identifies the motivic Adams spectral sequence for the cofiber of τ as the algebraic Novikov spectral sequence”

**Paper or page:** [The special fiber of the motivic deformation of the stable homotopy category is algebraic](https://arxiv.org/abs/1809.09290). It says: “is isomorphic to the algebraic Novikov spectral sequence, which converges to the classical Adams-Novikov E₂-page for the sphere spectrum”

**Sources:**

- [B. Gheorghe, G. Wang and Z. Xu, The special fiber of the motivic deformation of the stable homotopy category is algebraic, Acta Mathematica (2021)](https://doi.org/10.4310/acta.2021.v226.n2.a2)

### Atiyah–Segal completion equates K<sup>\*</sup>(BG) with completed representations

**Remember:** Completing the representation ring R(G) at its augmentation ideal I identifies K<sup>\*</sup>(BG) ≅ R(G)<sup>∧</sup><sub>I</sub> via Borel projection.

*Makes the theorem clean to state or prove.* Rank \#10663. MSC 55R37 (Maps between classifying spaces in algebraic topology), 55N15, 55R91. arXiv math.AT, math.KT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** For a compact Lie group G, the representation ring R(G) is the Grothendieck ring of finite-dimensional complex G-representations, and its augmentation ideal I consists of virtual representations of virtual dimension zero. The I-adic completion R(G)<sup>∧</sup><sub>I</sub> is the inverse limit of R(G)/I<sup>n</sup>.

**Problem.** For any compact Lie group G and finite G-CW complex X, the Borel projection X × EG → X induces an isomorphism K<sub>G</sub><sup>\*</sup>(X)<sup>∧</sup><sub>I</sub> ≅ K<sup>\*</sup>((X × EG)/G); for X = pt this identifies K<sup>\*</sup>(BG) ≅ R(G)<sup>∧</sup><sub>I</sub> (Atiyah–Segal completion theorem).

**How the definition helps.** Passing to the I-adic completion matches the algebraic filtration by powers of I with the geometric skeletal filtration of the infinite-dimensional classifying space BG (our own). The hard work is proving that the pro-system of K-groups of finite skeleta BG<sup>n</sup> agrees with the I-adic topology using equivariant Thom isomorphisms and Hodgkin's spectral sequence (our own).

**Wikipedia:** [Atiyah–Segal completion theorem](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Segal_completion_theorem). It says: “In the special case of X being a point, the theorem specializes to give an isomorphism K∗(BG)≅R(G)I^ between the K-theory of the classifying space of G and the completion of the representation ring.”

**Sources:**

- M. F. Atiyah and G. B. Segal, Equivariant K-theory and completion (1969)

### E-orientations as Thom bundle trivializations give the Thom isomorphism

**Remember:** Trivializing E ∧ S<sup>V</sup> over X as Σ<sup>n</sup> E makes taking colimits turn the Thom spectrum directly into Σ<sup>n</sup> E ∧ X\_+.

*True by definition. Confidence: medium.* Rank \#9890. MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 55P43, 55N20. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let E be a commutative ring spectrum and V a real vector bundle of rank n over X, with fiberwise one-point compactification Sⱽ. An E-orientation of V is a trivialization of the E-module bundle E ∧ Sⱽ. That is, it is an equivalence over X with the constant bundle of fiber ΣⁿE.

**Problem.** For an E-oriented bundle, the E-module Thom spectrum is equivalent to ΣⁿE smashed with X with a disjoint base point. This gives the Thom isomorphism in E-cohomology.

**How the definition helps.** The Thom spectrum is the colimit of the bundle Sⱽ, and an equivalence of bundles gives an equivalence of their colimits (our own). Smashing with E preserves colimits, so one side is the E-module Thom spectrum and the other is ΣⁿE ∧ Σ∞X₊ (our own).

**nLab:** [orientation in generalized cohomology](https://ncatlab.org/nlab/show/orientation+in+generalized+cohomology). It says: “An E-orientation of a vector bundle V → X is a trivialization of the E-module bundle E ∧ Sⱽ”

**Sources:**

- [M. Ando, A. J. Blumberg, D. Gepner, M. J. Hopkins, C. Rezk, An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology, Journal of Topology 7 (2014) 869–893](https://doi.org/10.1112/jtopol/jtt035)

### Milnor microbundles give topological manifolds a tangent bundle

**Remember:** Keeping only germs of a section and projection gives any topological manifold a tangent microbundle via M → M × M.

*Makes the theorem clean to state or prove.* Rank \#12776. MSC 55R60 (Microbundles and block bundles in algebraic topology), 57N55. arXiv math.GT, math.AT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** An n-dimensional microbundle over B consists of maps i : B → E and p : E → B with p ∘ i = id<sub>B</sub> that are locally modeled near i(B) on the zero section and projection of U × ℝ<sup>n</sup> → U. For any topological n-manifold M, the diagonal M → M × M and first projection define its tangent microbundle.

**Problem.** Every n-microbundle over a paracompact base contains an essentially unique fiber bundle with fiber ℝ<sup>n</sup> (Kister–Mazur theorem), enabling topological Pontryagin classes and proving that homotopy-equivalent topological manifolds can carry distinct smooth structures.

**How the definition helps.** Dropping linearity and keeping only a neighborhood germ of the diagonal turns M → M × M → M into a canonical tangent object for every topological manifold without any smooth atlas (our own). The hard work is Kister and Mazur's isotopy theorem upgrading local germs to an actual ℝ<sup>n-bundle</sup> (our own).

**Wikipedia:** [Microbundle](https://en.wikipedia.org/wiki/Microbundle). It says: “In mathematics, a microbundle is a generalization of the concept of vector bundle, introduced by the American mathematician John Milnor in 1964. It allows the creation of bundle-like objects in situations where they would not ordinarily be thought to exist.”

**Sources:**

- J. Milnor, Microbundles I (1964)
- J. M. Kister, Microbundles are fibre bundles (1964)

### The Dixmier–Douady class of a ℙ(ℂ<sup>n</sup>)-bundle is killed by n

**Remember:** Lifting PU(n)-cocycles to U(n) creates a U(1) 2-cocycle whose n-th power cobounds by taking determinants.

*True by definition. Confidence: medium.* Rank \#11258. MSC 55R10 (Fiber bundles in algebraic topology), 46M20, 16K50. arXiv math.AT, math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let X be a paracompact Hausdorff space. A bundle with fibre the projective space ℙ(ℂⁿ) is glued by maps g<sub>ij</sub> from Uᵢ ∩ U<sub>j</sub> to PU(n) = U(n)/U(1), the unitary matrices up to a phase. On a fine enough cover each g<sub>ij</sub> lifts to a map ĝ<sub>ij</sub> into U(n), and ĝ<sub>ij</sub> ĝ<sub>jk</sub> = c<sub>ijk</sub> ĝ<sub>ik</sub> for circle-valued functions c<sub>ijk</sub>. The c<sub>ijk</sub> form a Čech 2-cocycle. Its class δ in H² of the sheaf of continuous circle-valued functions, which is H³(X, ℤ), is the Dixmier–Douady class.

**Problem.** The class satisfies nδ = 0. It is 0 exactly when the bundle is the bundle ℙ(E) of lines in a complex vector bundle E. On a finite CW complex every class of finite order in H³(X, ℤ) is the class of such a bundle for some n (Serre). So on the 3-sphere, where H³ = ℤ, every such bundle is some ℙ(E).

**How the definition helps.** The class is a cocycle, so one determinant gives nδ = 0. Put d<sub>ij</sub> = det ĝ<sub>ij</sub>. Determinants turn the gluing rule into (c<sub>ijk</sub>)ⁿ = d<sub>ij</sub> d<sub>jk</sub> / d<sub>ik</sub>, a coboundary (our own). If c<sub>ijk</sub> = λ<sub>ij</sub> λ<sub>jk</sub> / λ<sub>ik</sub> for circle-valued λ<sub>ij</sub>, the lifts ĝ<sub>ij</sub>/λ<sub>ij</sub> compose exactly and glue a vector bundle E (our own). The work is in Serre's converse. For the projective space of an infinite-dimensional Hilbert space every class in H³(X, ℤ) occurs, by Kuiper's theorem.

**Paper or page:** [Twisted K-theory](https://arxiv.org/abs/math/0407054). It says: “Twisted complex K-theory can be defined for a space X equipped with a bundle of complex projective spaces, or, equivalently, with a bundle of C\*-algebras. Up to equivalence, the twisting corresponds to an element of H³(X;ℤ).”

**Sources:**

- [J. Dixmier and A. Douady, Champs continus d'espaces hilbertiens et de C\*-algèbres, Bulletin de la Société mathématique de France 91 (1963), 227–284](https://doi.org/10.24033/bsmf.1596)
- [M. Atiyah and G. Segal, Twisted K-theory, arXiv:math/0407054 (2004)](https://arxiv.org/abs/math/0407054)

### Bundle gerbes geometrically realize degree-three cohomology classes

**Remember:** Placing a line bundle with associative product over Y ×<sub>M</sub> Y realizes every integral H<sup>3</sup>(M; ℤ) class geometrically.

*Makes the theorem clean to state or prove.* Rank \#10006. MSC 55R65 (Generalizations of fiber spaces and bundles in algebraic topology), 55R40. arXiv math.DG, math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** A bundle gerbe over M consists of a surjective submersion Y → M together with a Hermitian line bundle L → Y ×M Y and an associative bundle isomorphism L{(y<sub>1</sub>, y<sub>2</sub>)} ⊗ L<sub>(y<sub>2</sub>, y<sub>3</sub>)</sub> ≅ L<sub>(y<sub>1</sub>, y<sub>3</sub>)</sub> over the triple fiber product Y<sup>\[3\]</sup>.

**Problem.** Stable isomorphism classes of bundle gerbes over a manifold M are in bijection with H<sup>3</sup>(M; ℤ) via the Dixmier–Douady class, and bundle gerbes with curving realize degree-two Deligne cohomology classes.

**How the definition helps.** Pulling a local trivialization of L to triple overlaps turns the associative bundle isomorphism directly into a Čech 2-cocycle of circle-valued functions, whose cohomology class lies in H<sup>2</sup>(M; ℂ<sup>\*</sup>) ≅ H<sup>3</sup>(M; ℤ) (our own). Proving that stable equivalence classifies bundle gerbes cleanly uses Murray's classifying-space construction via path spaces (our own).

**Wikipedia:** [Bundle gerbe](https://en.wikipedia.org/wiki/Bundle_gerbe), [Gerbe](https://en.wikipedia.org/wiki/Gerbe). It says: “In mathematics, a bundle gerbe is a geometrical model of certain 1-gerbes with connection, or equivalently of a 2-class in Deligne cohomology.”

**Sources:**

- M. K. Murray, Bundle gerbes (1996)

### Internally defined equivariant principal bundles restrict to fixed loci

**Remember:** Defining equivariant Γ-bundles via the G-isomorphism P × Γ → P ×<sub>X</sub> P lets H-fixed points preserve the bundle.

*True by definition.* Rank \#13536. MSC 55R91 (Equivariant fiber spaces and bundles in algebraic topology), 55P91. arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Let Γ be a group object in G-spaces, that is, a topological group on which the group G acts by automorphisms (our own). An equivariant principal Γ-bundle is a G-map P → X with a G-equivariant right action of Γ on P over X (our own). The map (p,γ) ↦ (p,pγ) must be a G-isomorphism from P × Γ to P ×ₓ P, and fibers may be empty (our own).

**Problem.** For every subgroup H of G, the H-fixed locus Pᴴ → Xᴴ of an equivariant principal Γ-bundle is again an equivariant principal bundle. Its group is Γᴴ, and it is equivariant for the Weyl group N(H)/H, where N(H) is the normalizer of H.

**How the definition helps.** The definition uses only products, pullbacks and isomorphisms, and taking H-fixed points preserves all three (our own). So fixed points carry the defining isomorphism to one for Pᴴ → Xᴴ, with group Γᴴ (our own). The normalizer N(H) acts on the fixed points and H acts trivially, so the result is N(H)/H-equivariant (our own).

**nLab:** [equivariant bundle](https://ncatlab.org/nlab/show/equivariant+bundle). It says: “serves to make manifest that they have good behaviour under passage to fixed loci”

**Sources:**

- [Hisham Sati, Urs Schreiber, Equivariant principal ∞-bundles, arXiv:2112.13654 (2021), Cambridge University Press (2026)](https://arxiv.org/abs/2112.13654)

### Fulton–MacPherson compactifications turn configuration spaces into an operad

**Remember:** Tracking collision directions and scales compactifies k points in ℝ<sup>n</sup> into an operad giving associahedra for n = 1.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13175. MSC 55R80 (Discriminantal varieties and configuration spaces in algebraic topology), 18M75. arXiv math.AT, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Fulton–MacPherson compactification FM<sub>n</sub>(k) closes the configuration space of k ≥ 2 distinct points in ℝ<sup>n</sup> modulo translation and scaling by tracking pairwise unit directions and triple distance ratios.

**Problem.** The spaces FM<sub>n</sub>(k) form a topological operad equivalent to the little n-disks operad, and for n = 1 their connected components are Stasheff's associahedra.

**How the definition helps.** C(k) itself is no operad: a configuration has no size, so it cannot be put at a point of another. The limit points supply this, since a collided group is a configuration put at a point (our own account). Check for n = 1, k = 3: for a &lt; b &lt; c the only invariant is t = (b − a)/(c − a), and t = 0, t = 1 are the bracketings (ab)c and a(bc) (our own check). The ratios matter: with directions alone one gets Kontsevich's version, which is not a manifold with corners (Sinha).

**Wikipedia:** [Fulton–MacPherson compactification](https://en.wikipedia.org/wiki/Fulton%E2%80%93MacPherson_compactification). It says: “the Fulton–MacPherson compactification of the configuration space of n distinct labeled points in a compact complex manifold is a compact complex manifold that contains the configuration space as an open dense subset and is constructed in a canonical way.”

**Paper or page:** [Manifold theoretic compactifications of configuration spaces](https://arxiv.org/abs/math/0306385). It says: “We stratify the canonical compactification, identifying the diffeomorphism types of the strata in terms of spaces of configurations in the tangent bundle, and give completely explicit local coordinates around the strata as needed to define a manifold with corners.”

**Sources:**

- [W. Fulton and R. MacPherson, A compactification of configuration spaces, Annals of Mathematics 139 (1994) 183–225](https://doi.org/10.2307/2946631)
- [D. P. Sinha, Manifold-theoretic compactifications of configuration spaces, Selecta Mathematica 10 (2004) 391–428](https://doi.org/10.1007/s00029-004-0381-7)

### Cartan principal bundles give Palais's local triviality theorem

**Remember:** Requiring continuity of the division map (p, p·g) ↦ g characterizes when free Lie group actions are locally trivial.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#4553. MSC 55R10 (Fiber bundles in algebraic topology), 54H15. arXiv math.GN, math.AT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let a locally compact group G act freely and continuously from the right on a completely regular space P. The division map P ×<sub>P/G</sub> P → G sends each pair (p,q) in one orbit to the unique g with p·g = q (our own). The action is a Cartan principal bundle when the division map is continuous (our own).

**Problem.** A free Lie group action on a completely regular space has a locally trivial quotient map exactly when it is a Cartan principal bundle (Palais). In particular, the quotient by the translation action of a closed Lie subgroup of a Hausdorff topological group is locally trivial.

**How the definition helps.** Palais’s slice theorem turns continuous division for a free Lie group action into local trivializations (our own). Conversely a local trivialization expresses division by continuous group operations (our own). For a closed Lie subgroup of a Hausdorff topological group, division is (p,q) ↦ p⁻¹q (our own).

**nLab:** [principal bundle](https://ncatlab.org/nlab/show/principal+bundle). It says: “Then the quotient map P → P/G is a G-principal bundle -- in that it is locally trivial -- precisely if the division map”

**Sources:**

- [Richard Palais, On the Existence of Slices for Actions of Non-Compact Lie Groups, Annals of Mathematics 73 (1961) 295–323](https://doi.org/10.2307/1970335)

### Radon–Hurwitz numbers and K-theory bound vector fields on spheres

**Remember:** For n = (2a + 1)2<sup>4b+c</sup>, Radon–Hurwitz ρ(n) = 8b + 2<sup>c</sup> and KO-operations fix max vector fields on S<sup>n−1</sup> at ρ(n) − 1.

*Makes the theorem clean to state or prove.* Rank \#11304. MSC 55S40 (Sectioning fiber spaces and bundles in algebraic topology), 55R50, 55S25. arXiv math.AT, math.KT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a positive integer n = (2a + 1)2<sup>4b+c</sup> with 0 ≤ c ≤ 3, the Radon–Hurwitz number is ρ(n) = 8b + 2<sup>c</sup>. By James's theorem, k independent vector fields on S<sup>n−1</sup> exist if and only if the stunted projective space ℝP<sup>n−1</sup>/ℝP<sup>n−k−1</sup> splits off its top cell.

**Problem.** The maximum number of pointwise linearly independent continuous vector fields on S<sup>n−1</sup> is exactly ρ(n) − 1 (Adams's theorem); in particular, S<sup>n−1</sup> is parallelizable only for n = 1, 2, 4, 8.

**How the definition helps.** Clifford module multiplication constructs ρ(n) − 1 explicit linear vector fields on S<sup>n−1</sup> immediately (our own). The hard work is Adams's converse: reducing vector fields to coreducibility of stunted projective spaces and ruling out splitting above ρ(n) − 1 using Adams operations ψ<sup>k</sup> in real K-theory KO (our own).

**Wikipedia:** [Vector fields on spheres](https://en.wikipedia.org/wiki/Vector_fields_on_spheres). It says: “Adams applied homotopy theory and topological K-theory to prove that no more independent vector fields could be found. Hence ρ(n)−1 is the exact number of pointwise linearly independent vector fields that exist on an (n−1)-dimensional sphere.”

**Sources:**

- J. F. Adams, Vector fields on spheres (1962)

### Dual Steenrod elements as additive power series give Milnor's coproduct

**Remember:** Identifying ring maps from A\_\* with additive series x + ∑ a<sub>i</sub> x<sup>2<sup>i</sup></sup> turns composition into Milnor's coproduct.

*True by definition.* Rank \#12476. MSC 55S10 (Steenrod algebra), 14L05. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A ring map from the dual Steenrod algebra to a commutative 𝔽₂-algebra R is an additive power series f(x) = x + a₁x² + a₂x⁴ + ⋯ over R (our own). Additive means f(x+y) = f(x) + f(y), and the generator ξᵢ reads off the coefficient aᵢ of x<sup>(2ⁱ)</sup> (our own). The coproduct is composition of series (our own).

**Problem.** The coproduct of the dual Steenrod algebra sends ξₙ to a sum over 0 ≤ i ≤ n. The term for i is (ξₙ₋ᵢ raised to the power 2ⁱ) ⊗ ξᵢ, where ξ₀ = 1.

**How the definition helps.** In g(f(x)), the coefficient of x<sup>(2ⁿ)</sup> is ∑ aₙ₋ᵢ<sup>(2ⁱ)</sup>bᵢ over 0 ≤ i ≤ n, which is the coproduct formula in the stated tensor order (our own). Milnor's identification makes these coefficient functions the generators ξᵢ (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “For example, if p=2 then the dual Steenrod algebra is the group scheme of automorphisms of the 1-dimensional additive formal group scheme x+y that are the identity to first order.”

**Sources:**

- [J. Milnor, The Steenrod algebra and its dual, Annals of Mathematics 67 (1958) 150–171](https://doi.org/10.2307/1969932)

### Secondary cohomology operations on primary kernels solve Hopf invariant one

**Remember:** Turning an Adem relation ∑ a<sub>i</sub> b<sub>i</sub> = 0 into an operation on ⋂ ker(b<sub>i</sub>) mod ∑ im(a<sub>i</sub>) decomposes Sq<sup>2<sup>k</sup></sup> for k ≥ 4.

*Makes the theorem clean to state or prove.* Rank \#9726. MSC 55S20 (Secondary and higher cohomology operations in algebraic topology), 55S10. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Given primary cohomology operations b<sub>i</sub> and a<sub>i</sub> satisfying a relation ∑ a<sub>i</sub> b<sub>i</sub> = 0, a secondary cohomology operation Φ is a natural transformation defined on classes x with all b<sub>i</sub>(x) = 0, taking values in a cohomology group modulo the indeterminacy ∑ im(a<sub>i</sub>).

**Problem.** For every k ≥ 4, Adams decomposed Sq<sup>2<sup>k</sup></sup> = ∑ a<sub>i</sub> Φ<sub>i</sub> using secondary cohomology operations Φ<sub>i</sub>, proving that maps S<sup>2n−1</sup> → S<sup>n</sup> of Hopf invariant one exist only for n = 1, 2, 4, 8.

**How the definition helps.** When primary operations vanish on a two-cell complex S<sup>n</sup> ∪ e<sup>2n</sup>, a relation among primary operations lifts to a nullhomotopy defining Φ(x) modulo indeterminacy; decomposing Sq<sup>2<sup>k</sup></sup> into smaller a<sub>i</sub> Φ<sub>i</sub> forces Sq<sup>2<sup>k</sup></sup>(a) = 0 for dimensional reasons (our own). Constructing the universal two-stage Postnikov system and checking the decomposition for all k ≥ 4 is Adams's classic paper (our own).

**Wikipedia:** [Secondary cohomology operation](https://en.wikipedia.org/wiki/Secondary_cohomology_operation). It says: “More precisely, it is a natural transformation from the kernel of some primary cohomology operation to the cokernel of another primary operation. They were introduced by J. Frank Adams (1960) in his solution to the Hopf invariant problem.”

**Sources:**

- J. F. Adams, On the non-existence of elements of Hopf invariant one (1960)

### Duality turns indecomposable Steenrod squares into primitives

**Remember:** Pairing indecomposables I/I<sup>2</sup> dually with primitives ξ<sub>1</sub><sup>2<sup>i</sup></sup> proves immediately that Sq<sup>2<sup>i</sup></sup> generate A.

*True by definition.* Rank \#13066. MSC 55S10 (Steenrod algebra), 16T05. arXiv math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The indecomposables of the Steenrod algebra are its elements modulo sums of products of lower-degree elements, the quotient I/I² of the augmentation ideal I (our own). Under duality they pair with the primitives of the dual Hopf algebra, the x whose coproduct is x ⊗ 1 + 1 ⊗ x (our own).

**Problem.** The squares of degrees 2ⁱ for i ≥ 0 generate the mod 2 Steenrod algebra. Every positive-degree Sqᵏ with k not a power of two is a sum of products of lower-degree squares.

**How the definition helps.** Generators are needed exactly in the degrees of indecomposables, and these are dual to primitives (our own). In Milnor's dual algebra the primitives are the powers ξ₁<sup>(2ⁱ)</sup>, which pair with the squares Sq<sup>(2ⁱ)</sup>. So these squares generate, by induction on degree (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “The only primitive elements of A∗ for p=2 are the elements of the form ξ₁²ⁱ, and these are dual to the Sq²ⁱ (the only indecomposables of A).”

**Sources:**

- [J. Milnor, The Steenrod algebra and its dual, Annals of Mathematics 67 (1958) 150–171](https://doi.org/10.2307/1969932)
- [J. Adem, The iteration of the Steenrod squares in algebraic topology, Proceedings of the National Academy of Sciences 38 (1952) 720–726](https://doi.org/10.1073/pnas.38.8.720)

### Extended powers on E<sub>∞</sub>-algebras prove Dyer–Lashof and Adem relations once

**Remember:** Evaluating D<sub>2</sub>(V) → V on x ⊗ x defines Steenrod and Dyer–Lashof operations together with universal Adem relations.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10835. MSC 55S12 (Dyer-Lashof operations), 55S10. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For an 𝔽₂-chain complex V, the extended square D₂(V) is the homotopy quotient of V ⊗ V by the swap of factors (our own). A symmetric multiplication on V is a chain map D₂(V) → V. May's operations are its values on the homology classes of D₂(V) built from x ⊗ x (our own).

**Problem.** For E∞-algebras in 𝔽₂-chain complexes, which are commutative up to all higher homotopies, May's operations satisfy a Cartan formula and Adem relations. The Steenrod squares on spaces and the Dyer–Lashof operations on the homology of infinite loop spaces are special cases.

**How the definition helps.** The operations and their relations are proved from the E∞ structure alone, so they hold in every example at once. The Cartan formula compares the extended square of a tensor product with two extended squares. The Adem relations compare the two ways of iterating the square, through symmetric groups on four letters (our own summary).

**nLab:** [Steenrod square](https://ncatlab.org/nlab/show/Steenrod+square). It says: “A chain map D₂(V) ⟶ V is called a symmetric multiplication on V (a shadow of an E-infinity algebra structure).”

**Sources:**

- [J. P. May, A general algebraic approach to Steenrod operations, in The Steenrod Algebra and its Applications, Lecture Notes in Mathematics 168, Springer, 1970, 153–231](https://doi.org/10.1007/BFb0058524)

### Lannes's adjoint T-functor computes cohomology of maps from BV

**Remember:** Defining T as left adjoint to − ⊗ H<sup>\*</sup>(BV; 𝔽<sub>p</sub>) mirrors mapping spaces and computes H<sup>\*</sup>(Map(BV, X<sup>∧</sup><sub>p</sub>)).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#12259. MSC 55S10 (Steenrod algebra), 55R35. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For an elementary abelian p-group V, Lannes's T-functor on unstable mod p algebras is left adjoint to tensoring with H\*(BV; 𝔽ₚ) (our own). It mirrors how maps BV × Y → X match maps from Y to the space of maps from BV to X (our own).

**Problem.** Suppose H\*(X) and T H\*(X) are of finite type and T H\*(X) is zero in degree 1. Then T H\*(X) is the mod p cohomology of the space of maps from BV to the p-completion of X (Lannes).

**How the definition helps.** The T-adjunction matches the mapping-space adjunction through the cohomology cross product, which gives a comparison map (our own). Lannes's theorem proves this map an isomorphism under the stated finiteness and degree-one hypotheses (our own).

**Wikipedia:** [Jean Lannes (mathematician)](https://en.wikipedia.org/wiki/Jean_Lannes_%28mathematician%29), [Sullivan conjecture](https://en.wikipedia.org/wiki/Sullivan_conjecture). It says: “He introduced the T-functor on the category of unstable algebra over the Steenrod algebra.”

**Sources:**

- [J. Lannes, Sur les espaces fonctionnels dont la source est le classifiant d'un p-groupe abélien élémentaire, Publications Mathématiques de l'IHÉS 75 (1992) 135–244](https://doi.org/10.1007/BF02699494)

### Dualizing the Cartan coproduct makes the dual Steenrod algebra commutative

**Remember:** Dualizing the Cartan coproduct Sq<sup>k</sup> ↦ ∑ Sq<sup>i</sup> ⊗ Sq<sup>j</sup> turns Milnor's dual Steenrod algebra into a polynomial ring.

*True by definition.* Rank \#13448. MSC 55S10 (Steenrod algebra), 16T05. arXiv math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The Cartan coproduct on the mod 2 Steenrod algebra A is the algebra map ψ: A → A ⊗ A given by the Cartan formula. It sends each generator Sqᵏ to the sum of Sqⁱ ⊗ Sqʲ over i + j = k. The dual Steenrod algebra is the graded dual of A, with product dual to ψ.

**Problem.** The Steenrod algebra is cocommutative, so the dual Steenrod algebra is a commutative algebra. The Steenrod algebra itself is not commutative, since Sq¹Sq² = Sq³ but Sq²Sq¹ is a different basis element.

**How the definition helps.** Swapping the tensor factors fixes the defining sum for each Sqᵏ, and both coproducts are algebra maps, so they agree everywhere. Duality then makes the dual algebra commutative, while the Adem relations tell the two compositions in A apart (our own explanation).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “It is also a Hopf algebra, so that in particular there is a diagonal or comultiplication map ψ: A → A ⊗ A induced by the Cartan formula for the action of the Steenrod algebra on the cup product.”

**Sources:**

- [J. Milnor, The Steenrod algebra and its dual, Annals of Mathematics 67 (1958) 150–171](https://doi.org/10.2307/1969932)

### Bredon cohomology with orbit coefficients runs equivariant obstruction theory

**Remember:** Taking orbit-category functors 𝒪<sub>G</sub><sup>op</sup> → Ab as coefficients defines Bredon cohomology for equivariant obstructions.

*Makes the theorem clean to state or prove.* Rank \#13458. MSC 55S91 (Equivariant operations and obstructions in algebraic topology), 55N91, 55S35. arXiv math.AT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a group G, a coefficient system is a contravariant functor M : 𝒪<sub>G</sub><sup>op</sup> → Ab on the orbit category of homogeneous spaces G/H. Bredon cohomology H<sub>G</sub><sup>n</sup>(X; M) of a G-CW complex X is the cohomology of the cochain complex Hom<sub>𝒪<sub>G</sub></sub>(C<sub>n</sub><sup>G</sup>(X), M) built from equivariant cells G/H × D<sup>n</sup>.

**Problem.** Bredon cohomology satisfies the equivariant Eilenberg–Steenrod axioms with H<sub>G</sub><sup>0</sup>(G/H; M) ≅ M(G/H), and the obstruction to extending a G-map from the n-skeleton of a G-CW complex X into Y lies in H<sub>G</sub><sup>n+1</sup>(X; π<sub>n</sub>(Y<sup>−</sup>)).

**How the definition helps.** Indexing coefficients on every orbit G/H matches the exact attaching data of equivariant cells G/H × D<sup>n</sup>, so extending a G-map over G/H × D<sup>n+1</sup> is equivalent to extending a map D<sup>n+1</sup> → Y<sup>H</sup>, whose obstruction lives in π<sub>n</sub>(Y<sup>H</sup>) = M(G/H) (our own). Developing the full equivariant cellular chain complex and homotopy invariance is Bredon's monograph (our own).

**Wikipedia:** [Bredon cohomology](https://en.wikipedia.org/wiki/Bredon_cohomology). It says: “The Bredon cohomology, introduced by Glen E. Bredon, is a type of equivariant cohomology that is a contravariant functor from the category of G-complexes with equivariant homotopy maps to the category of abelian groups together with the connecting homomorphism satisfying some conditions.”

**Sources:**

- G. E. Bredon, Equivariant Cohomology Theories (1967)

### A generating series turns all Adem relations into one symmetry

**Remember:** Packaging all Steenrod squares into P(t) = ∑ t<sup>i</sup> Sq<sup>i</sup> collapses every Adem relation into one s ↔︎ t symmetry.

*Makes the theorem clean to state or prove.* Rank \#13527. MSC 55S10 (Steenrod algebra). arXiv math.AT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The generating series of the Steenrod squares Sqⁱ, which are stable operations on mod 2 cohomology, is P(t) = Sq⁰ + tSq¹ + t²Sq² + ⋯. Its coefficients lie in the Steenrod algebra, and a product of series composes the operations.

**Problem.** The Adem relations rewrite each product SqⁱSqʲ with 0 &lt; i &lt; 2j as a sum of other products. Together they are equivalent to the single identity P(s² + st)·P(t²) = P(t² + st)·P(s²).

**How the definition helps.** Comparing coefficients of each monomial in s and t on both sides gives back each Adem relation, so one identity carries them all (our own summary). Bullett and Macdonald found and proved this identity.

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “then the Adem relations are equivalent to P(s²+st)⋅P(t²)=P(t²+st)⋅P(s²)”

**Sources:**

- [S. R. Bullett and I. G. Macdonald, On the Adem relations, Topology 21 (1982) 329–332](https://doi.org/10.1016/0040-9383(82)90015-5)

### The finite subalgebra A(1) reduces the Adams spectral sequence for ko

**Remember:** Identifying H<sup>\*</sup>(ko; 𝔽<sub>2</sub>) ≅ A ⊗<sub>A(1)</sub> 𝔽<sub>2</sub> applies change-of-rings to shrink its Adams E<sub>2</sub> page to 8-dimensional A(1).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#13533. MSC 55S10 (Steenrod algebra), 55T15. arXiv math.AT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A(1) is the sub-Hopf algebra of the mod 2 Steenrod algebra A generated by Sq¹ and Sq²; it has dimension 8. The quotient A//A(1) is the A-module induced from the trivial A(1)-module 𝔽₂, that is, A tensored over A(1) with 𝔽₂.

**Problem.** The mod 2 cohomology of connective real K-theory ko is A//A(1). So the second page of its Adams spectral sequence is Ext over the finite algebra A(1) of 𝔽₂ with itself.

**How the definition helps.** Stong’s calculation identifies the cohomology of ko as the induced module A ⊗<sub>A(1)</sub> 𝔽₂ (our own). Freeness of A over A(1) gives the change-of-rings isomorphism on Ext (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “These algebras are significant because they can be used to simplify many Adams spectral sequence computations, such as for π∗(ko), and π∗(tmf).”

**Sources:** none listed.

### Adams filtration by H𝔽<sub>p</sub>-trivial factors builds the Adams spectral sequence

**Remember:** Factoring a map into s H𝔽<sub>p</sub>-trivial maps defines Adams filtration ≥ s, which adds under composition.

*True by definition. Confidence: medium.* Rank \#5758. MSC 55T15 (Adams spectral sequences), 55Q45. arXiv math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A stable map has mod p Adams filtration at least s if it factors into s maps inducing zero on mod p cohomology (our own).

**Problem.** Composing maps of Adams filtrations at least s and t gives a map of filtration at least s+t. Composition on the stable stems therefore induces a multiplication on the E∞ page of the mod p Adams spectral sequence.

**How the definition helps.** Concatenating factorizations gives s+t maps, each zero on mod p cohomology (our own). Composition therefore respects the Adams filtration and induces multiplication on its associated graded group, identified here with E∞ (our own).

**Wikipedia:** [Adams spectral sequence](https://en.wikipedia.org/wiki/Adams_spectral_sequence). It says: “For X of finite type, E∞ is a bigraded group associated with a filtration of π\*(X) ⊗ ℤₚ (the p-adic integers)”

**Sources:**

- [J. F. Adams, On the structure and applications of the Steenrod algebra, Commentarii Mathematici Helvetici 32 (1958) 180–214](https://doi.org/10.1007/BF02564578)

### Replacing H𝔽<sub>p</sub> by MU removes p-completion from Adams convergence

**Remember:** Building the Adams–Novikov tower from S → MU uses π<sub>0</sub>(MU) = ℤ to converge integrally to π\_\*(X) without p-completion.

*Makes the theorem clean to state or prove.* Rank \#5519. MSC 55T15 (Adams spectral sequences), 55N22. arXiv math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Adams–Novikov spectral sequence of a spectrum X is the Adams spectral sequence built from the unit S → MU of complex cobordism (our own). Its tower smashes X with successive smash powers of the fiber of that unit (our own).

**Problem.** For a connective spectrum X, the Adams–Novikov spectral sequence converges to π\*(X) itself, with no completion at a prime. In particular it converges to the stable homotopy groups of spheres.

**How the definition helps.** Since π₀(MU) = ℤ, Bousfield's theorem makes the MU-nilpotent completion of a connective spectrum the spectrum itself. Mod p cohomology has π₀ = 𝔽ₚ, which is why its Adams spectral sequence sees only the p-completion. The rest is Novikov's computation of MU\*MU.

**nLab:** [Adams–Novikov spectral sequence](https://ncatlab.org/nlab/show/Adams%E2%80%93Novikov+spectral+sequence), [nilpotent completion of spectra](https://ncatlab.org/nlab/show/nilpotent+completion+of+spectra). It says: “This makes the Adams-Novikov spectral sequence converge to the full homotopy groups of connective spectra, hence in particular to the full stable homotopy groups of spheres”

**Sources:**

- [S. P. Novikov, The methods of algebraic topology from the viewpoint of cobordism theory, Mathematics of the USSR-Izvestiya 1 (1967) 827–913](https://doi.org/10.1070/im1967v001n04abeh000591)
- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Flat cooperations E\_\*E give a Hopf algebroid for Adams E<sub>2</sub> pages

**Remember:** Requiring E\_\*E flat over π\_\*E splits E\_\*(E ∧ X) ≅ E\_\*E ⊗ E\_\*X, making the Adams E<sub>2</sub> page Ext over a Hopf algebroid.

*Rules out counterexamples.* Rank \#11612. MSC 55T15 (Adams spectral sequences), 55S10. arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Let E be a homotopy-commutative ring spectrum with coefficients π∗E and cooperations E∗E, the E-homology of E. Adams's condition asks that E∗E be flat over π∗E (our own). That is, tensoring with E∗E over π∗E keeps every short exact sequence of graded modules exact (our own).

**Problem.** If E∗E is flat over π∗E, the second page of the E-based Adams spectral sequence for X is Ext over E∗E from π∗E to E∗X. The condition holds for E = H𝔽ₚ, MU and KU, and it fails for E = Hℤ.

**How the definition helps.** Flatness gives the splitting E∗(E ∧ X) ≅ E∗E ⊗ E∗X, so each E∗X is a comodule over E∗E (our own). The first page is then a resolution by comodules, so the second page is an Ext group. Hℤ fails because the integral homology of Hℤ has torsion, so it is not flat over ℤ (our own example). For H𝔽ₚ flatness is automatic over a field, and Milnor computed the comodule structure.

**nLab:** [Steenrod algebra](https://ncatlab.org/nlab/show/Steenrod+algebra), [Adams spectral sequence](https://ncatlab.org/nlab/show/Adams+spectral+sequence). It says: “The dual 𝔽ₚ Steenrod algebra is a special case of a commutative Hopf algebroid structure canonically induced on the self generalized homology E•(E) of any ring spectrum E for which E• → E•(E) is a flat morphisms.”

**Sources:** none listed.

### Filtering the Steenrod algebra builds the May spectral sequence for Adams E<sub>2</sub>

**Remember:** Filtering A by augmentation powers makes gr(A) primitively generated, letting May's spectral sequence compute Ext<sub>A</sub>.

*Makes the theorem clean to state or prove.* Rank \#13395. MSC 55T15 (Adams spectral sequences), 55S10. arXiv math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The May filtration on the mod-2 Steenrod algebra A is the decreasing filtration by powers I<sup>n</sup> of its augmentation ideal I (equivalently, an increasing filtration on the dual A\_\*). Its associated graded Hopf algebra E<sub>0</sub> A is primitively generated, with dual a graded exterior algebra.

**Problem.** The May spectral sequence has E<sub>2</sub> page Ext<sub>E<sub>0</sub> A</sub>(𝔽<sub>2</sub>, 𝔽<sub>2</sub>), a polynomial algebra on generators h<sub>i,j</sub> (with computable differentials), and converges to the Adams E<sub>2</sub> page Ext<sub>A</sub>(𝔽<sub>2</sub>, 𝔽<sub>2</sub>) needed for stable homotopy groups of spheres.

**How the definition helps.** Passing to the associated graded kills the nonlinear terms in Milnor's coproduct, reducing the complicated Hopf algebra A to a primitively generated algebra whose Ext is an explicit polynomial ring (our own). Tracking the May differentials and hidden extensions to reconstruct Ext<sub>A</sub> is May's and Tangora's computational machinery (our own).

**Wikipedia:** [May spectral sequence](https://en.wikipedia.org/wiki/May_spectral_sequence). It says: “In mathematics, the May spectral sequence is a spectral sequence, introduced by J. Peter May (1965, 1966). It is used for calculating the initial term of the Adams spectral sequence, which is in turn used for calculating the stable homotopy groups of spheres.”

**Sources:**

- D. C. Ravenel, Complex Cobordism and Stable Homotopy Groups of Spheres (2003)
- J. P. May, The cohomology of restricted Lie algebras and of Hopf algebras (1966)

### Conditional convergence makes spectral sequence convergence checkable

**Remember:** Asking lim D<sup>s</sup> = lim<sup>1</sup> D<sup>s</sup> = 0 on the filtration tower lets Boardman's theorem upgrade cycle lim<sup>1</sup> = 0 to strong convergence.

*Makes the theorem clean to state or prove.* Rank \#11395. MSC 55T05 (General theory of spectral sequences in algebraic topology), 18G40. arXiv math.AT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A half-plane spectral sequence has a filtration tower of graded groups Dˢ over its specified target (our own). It converges conditionally to the target when lim Dˢ and lim¹ Dˢ vanish in every degree as s increases (our own).

**Problem.** Let a half-plane spectral sequence with entering differentials converge conditionally. If lim¹ of its cycle groups Zᵣ vanishes, then it converges strongly: E∞ is the graded group of a complete filtration of the target.

**How the definition helps.** Conditional convergence settles the tower, so only the spectral sequence itself remains to check (our own). Boardman's half-plane theorem then gives strong convergence when lim¹ of the cycle groups also vanishes (our own).

**nLab:** [conditional convergence of spectral sequences](https://ncatlab.org/nlab/show/conditional+convergence+of+spectral+sequences). It says: “that converges conditionally, then sufficient condition that it converges strongly (def.) is that also the lim¹ over its pages vanishes”

**Sources:**

- [J. Michael Boardman, Conditionally convergent spectral sequences, Contemporary Mathematics 239 (1999) 49–84](https://doi.org/10.1090/conm/239/03597)

### Nilpotent π<sub>1</sub>-action makes the Eilenberg–Moore sequence converge

**Remember:** Requiring a finite filtration of H\_\*(F; k) with trivial π<sub>1</sub>(B)-quotients guarantees strong Eilenberg–Moore convergence.

*Rules out counterexamples. Confidence: medium.* Rank \#13502. MSC 55T20 (Eilenberg-Moore spectral sequences), 55R20. arXiv math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A module M over a group π is nilpotent when it has a finite filtration by submodules with π acting trivially on each successive quotient (our own). So M is built from trivial modules by finitely many extensions (our own).

**Problem.** Dwyer's theorem: let F → E → B be a fibration over a connected base, and k a field. If π₁(B) acts nilpotently on Hᵢ(F; k) for every i, then the Eilenberg–Moore spectral sequence converges strongly to H\*(F; k).

**How the definition helps.** Nilpotence replaces simple connectivity and removes the cases where the spectral sequence computes the wrong answer. Our own counterexample is the path fibration over ℝP∞ with rational coefficients, whose fibre is two points swapped by π₁ = ℤ/2. There E₂ is Tor of ℚ with ℚ over H\*(ℝP∞; ℚ) = ℚ, which is one-dimensional, but H⁰ of two points is two-dimensional.

**Wikipedia:** [Eilenberg–Moore spectral sequence](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Moore_spectral_sequence). It says: “refined the convergence results to include spaces for which π₁(B) acts nilpotently on Hᵢ(E<sub>f</sub>) for all i ≥ 0”

**Sources:**

- [W. G. Dwyer, Strong convergence of the Eilenberg–Moore spectral sequence, Topology 13 (1974) 255–265](https://doi.org/10.1016/0040-9383(74)90018-4)

### Inner horn fillers define quasicategories modeling (∞, 1)-categories

**Remember:** Filling only inner horns Λ<sup>k</sup>\[n\] (0 &lt; k &lt; n) in a simplicial set lets morphisms compose coherently without requiring inverses.

*True by definition.* Rank \#5396. MSC 55U40 (Topological categories, foundations of homotopy theory), 18N60, 55U10. arXiv math.CT, math.AT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A quasicategory (or weak Kan complex) is a simplicial set X in which every inner horn Λ<sup>k</sup>\[n\] → X with 0 &lt; k &lt; n extends to an n-simplex Δ\[n\] → X, dropping the outer horn fillers k = 0, n that would force morphisms to be invertible.

**Problem.** Nerves of ordinary categories are precisely simplicial sets with unique inner horn fillers; relaxing uniqueness to existence defines (∞, 1)-categories where composition is associative up to a contractible space of coherent higher homotopies (Joyal, Lurie).

**How the definition helps.** An inner 2-horn Λ<sup>1</sup>\[2\] is a composable pair of arrows, so its filler supplies a composite together with a 2-simplex witness, while inner 3-horns supply associativity witnesses—without outer horns forcing arrows to invert (our own). Proving that the space of composites is contractible and building the full theory of ∞-limits and adjunctions is Joyal and Lurie's work (our own).

**Wikipedia:** [Quasi-category](https://en.wikipedia.org/wiki/Quasi-category). It says: “In mathematics, more specifically category theory, a quasi-category (also called quasicategory, weak Kan complex, inner Kan complex, infinity category, ∞-category, Boardman complex, quategory) is a generalization of the notion of a category.”

**Sources:**

- A. Joyal, Quasi-categories and Kan complexes (2002)
- J. Lurie, Higher Topos Theory (2009)

### Koszul duality pairs quadratic algebras and coalgebras via bar-cobar

**Remember:** Pairing a quadratic algebra A with its dual A<sup>!</sup> turns A ⊗ (A<sup>!</sup>)<sup>\*</sup> into a minimal resolution and equates derived categories.

*Makes the theorem clean to state or prove.* Rank \#8170. MSC 55U30 (Duality in applied homological algebra and category theory (aspects of algebraic topology)), 18M70, 16S37. arXiv math.AT, math.QA. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a quadratic algebra A = T(V)/(R) with quadratic relations R ⊆ V ⊗ V, its Koszul dual algebra is A<sup>!</sup> = T(V<sup>\*</sup>)/(R<sup>⊥</sup>), and A is Koszul if the small twisted tensor complex A ⊗ (A<sup>!</sup>)<sup>\*</sup> is acyclic (resolving the ground field k).

**Problem.** For a Koszul algebra (such as Sym(V) dual to Λ(V<sup>\*</sup>)), Koszul duality gives a minimal projective resolution computing Ext<sub>A</sub>(k, k) ≅ A<sup>!</sup> and an equivalence between bounded derived categories of graded A- and A<sup>!-modules</sup> (BGG correspondence), generalizing to operads and rational homotopy.

**How the definition helps.** Orthogonal complementation of quadratic relations makes the differential on the tiny complex A ⊗ (A<sup>!</sup>)<sup>\*</sup> square to zero automatically; acyclicity then replaces the huge bar resolution by a minimal one whose cohomology is literally A<sup>!</sup> (our own). Establishing the full derived equivalence and operadic Koszul duality (Com<sup>!</sup> = Lie, Ass<sup>!</sup> = Ass) is Beilinson–Ginzburg–Soergel and Ginzburg–Kapranov (our own).

**Wikipedia:** [Koszul duality](https://en.wikipedia.org/wiki/Koszul_duality). It says: “It establishes a duality between the derived category of a symmetric algebra and that of an exterior algebra, as well as the BGG correspondence, which links the stable category of finite-dimensional graded modules over an exterior algebra to the bounded derived category of coherent sheaves on projective space.”

**Sources:**

- A. Beilinson, V. Ginzburg, and W. Soergel, Koszul duality patterns in representation theory (1996)
- J.-L. Loday and B. Vallette, Algebraic Operads (2012)

### Left Bousfield localization enlarges weak equivalences while fixing cofibrations

**Remember:** Taking maps inducing equivalences on Map(−, Z) for S-local Z as weak equivalences builds localized model structures.

*Makes the theorem clean to state or prove.* Rank \#8733. MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 55P60, 18N40. arXiv math.AT, math.CT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a set S of morphisms in a model category 𝒞, an object Z is S-local if it is fibrant and every s : A → B in S induces a weak equivalence of homotopy mapping spaces Map(B, Z) → Map(A, Z). A map is an S-local equivalence if it induces equivalences on Map(−, Z) for all S-local Z.

**Problem.** In a left proper cellular or combinatorial model category, keeping the same cofibrations while taking S-local equivalences as weak equivalences defines a new model structure L<sub>S</sub> 𝒞 whose fibrant replacement is Bousfield localization at S.

**How the definition helps.** Defining local equivalences by testing against S-local targets automatically enforces the 2-out-of-3 property and turns fibrant replacement into the universal localization functor X → L<sub>S</sub> X (our own). The hard work is Hirschhorn and Smith's theorem proving that the localized trivial cofibrations are cofibrantly generated so factorization holds (our own).

**Wikipedia:** [Bousfield localization](https://en.wikipedia.org/wiki/Bousfield_localization). It says: “In category theory, a branch of mathematics, a (left) Bousfield localization of a model category replaces the model structure with another model structure with the same cofibrations but with more weak equivalences.”

**Sources:**

- P. S. Hirschhorn, Model Categories and Their Localizations (2003)

### Cubical sets with connections make cubical groups Kan and products right

**Remember:** Adding max/min connection degeneracies to cubes fills open boxes in cubical groups and fixes product homotopy types.

*Rules out counterexamples.* Rank \#12516. MSC 55U05 (Abstract complexes in algebraic topology), 18G45. arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A cubical set with connections is a cubical set with extra degeneracies, called connections (our own). A connection turns an n-cube into an (n+1)-cube by taking the maximum or minimum of two adjacent coordinates (our own). Formally, such a cubical set is a presheaf on the cube category generated by faces, coordinate deletions and these connections (our own).

**Problem.** Every cubical group with connections is a Kan complex, meaning that every open box has a filler (Tonks). Products of cubical sets with connections have the correct homotopy type, because their cube category is a strict test category (Maltsiniotis).

**How the definition helps.** Connections give fillers for open boxes in cubical groups, as Tonks proves. Without connections, cubical groups can lack such fillers. In plain cubical sets the product of two intervals also has the wrong homotopy type (our own). Maltsiniotis proves the strict test category result with connections (our own).

**nLab:** [cubical set](https://ncatlab.org/nlab/show/cubical+set), [connection on a cubical set](https://ncatlab.org/nlab/show/connection+on+a+cubical+set). It says: “Another reason was that cubical groups were in general not Kan complexes; however cubical groups with connection are Kan complexes.”

**Sources:**

- [A. P. Tonks, Cubical groups which are Kan, J. Pure Appl. Algebra 81 (1992) 83–87](https://doi.org/10.1016/0022-4049(92)90136-4)
- [G. Maltsiniotis, La catégorie cubique avec connexions est une catégorie test stricte, Homology Homotopy Appl. 11 (2009)](https://doi.org/10.4310/hha.2009.v11.n2.a15)
