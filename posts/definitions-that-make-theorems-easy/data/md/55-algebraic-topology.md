### Angle-lift winding numbers force complex polynomials to have roots

**Remember:** The winding number of a plane loop avoiding 0 counts the net turns made by a continuous choice of its angle.

*True by definition.* MSC 55M25 (Degree, winding number), 30C15. arXiv math.AT, math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The winding number of a loop in the plane that avoids 0 is the net number of turns made by a continuous choice of its angle.

**Problem.** Every nonconstant complex polynomial has a complex root.

**How the definition helps.** The winding number is an integer, so it cannot change while a loop deforms without touching 0. Suppose p has no root, and let the radius R of a circle shrink from large to 0 (our own). The image of the circle under p never touches 0, so its winding number stays fixed. For large R the leading term gives winding number equal to the degree, but at R = 0 the constant loop gives 0 (our own).

**Wikipedia:** [Fundamental theorem of algebra](https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra), [Winding number](https://en.wikipedia.org/wiki/Winding_number). It says: “Now changing R continuously will deform the loop continuously. At some R the winding number must change. But that can only happen if the curve P(R) includes the origin (0,0) for some R.”

**Sources:** none listed.

### Angle-lift winding numbers make Rouché’s zero counts agree

**Remember:** For a plane loop avoiding 0, its winding number is the net turns traced by a continuous choice of its angle.

*True by definition.* MSC 55M25 (Degree, winding number), 30C15. arXiv math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The winding number of a loop in the plane that avoids 0 is the net number of turns made by a continuous choice of its angle.

**Problem.** Let f and g be holomorphic on an open set containing a simple closed piecewise smooth curve C and its interior. If \|g\| &lt; \|f\| on C, then f and f + g have the same number of zeros inside C, counted with multiplicity.

**How the definition helps.** The bound \|g\| &lt; \|f\| keeps f + tg nonzero on C for 0 ≤ t ≤ 1 (our own). The winding number is an integer, so it stays fixed while the image loop deforms without touching 0. So the images of C under f and f + g have the same winding number around 0 (our own). The argument principle says that this winding number counts the zeros inside C with multiplicity (our own).

**Wikipedia:** [Rouché's theorem](https://en.wikipedia.org/wiki/Rouch%C3%A9%27s_theorem). It says: “then the person and the dog go around the tree the same number of times.”

**Paper or page:** [Rouché's Theorem](https://proofwiki.org/wiki/Rouché's_Theorem). It says: “Let \|g(z)\| &lt; \|f(z)\| on γ. Then f and f + g have the same number of zeroes in D counted up to multiplicity.”

**Sources:** none listed.

### Defining winding number by lifting the angle makes it homotopy invariant

**Remember:** The winding number of a loop γ avoiding a is s(1) − s(0) in turns for a continuous angle s(t) of γ(t) − a, an integer independent of choice.

*True by definition. Confidence: medium.* MSC 55M25 (Degree, winding number), 30E20. arXiv math.AT, math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a loop γ avoiding a point a, choose a continuous angle s(t) of γ(t) − a, measured in turns. The winding number about a is s(1) − s(0). This number is an integer and does not depend on the choice of angle (our own).

**Problem.** If two loops are homotopic through loops that avoid a, they have the same winding number about a.

**How the definition helps.** The covering homotopy theorem lifts the angle continuously over the whole homotopy (our own). The winding number then depends continuously on the homotopy parameter and takes only integer values, so it is constant (our own).

**Wikipedia:** [Winding number](https://en.wikipedia.org/wiki/Winding_number). It says: “wind(γ,a) = s(1) − s(0)”

**Sources:** none listed.

### Homology degree turns odd sphere maps into a coincidence test

**Remember:** The degree of a continuous self-map of a sphere is the integer factor by which it multiplies the top reduced homology group ℤ.

*Makes the theorem clean to state or prove.* MSC 55M25 (Degree, winding number), 55M20, 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The degree of a continuous map from a sphere to itself is the integer by which it multiplies the top reduced homology group ℤ.

**Problem.** Every continuous map from the n-sphere to Euclidean n-space agrees at some pair of opposite points when n ≥ 1. Equivalently, no continuous odd map takes the n-sphere into the sphere one dimension lower.

**How the definition helps.** If f(x) ≠ f(−x) for every x, then (f(x) − f(−x)) / \|f(x) − f(−x)\| is an odd map to the sphere one dimension lower (our own). Its restriction to the equator extends over a hemisphere, which is a ball with zero reduced homology, so the restriction has degree zero (our own). The odd-degree theorem says that this odd restriction has odd degree, a contradiction.

**Wikipedia:** [Borsuk–Ulam theorem](https://en.wikipedia.org/wiki/Borsuk%E2%80%93Ulam_theorem). It says: “any odd map Sⁿ⁻¹ → Sⁿ⁻¹ has odd degree”

**Sources:**

- [Karol Borsuk, Drei Sätze über die n-dimensionale euklidische Sphäre, Fundamenta Mathematicae 20 (1933), 177–190](https://doi.org/10.4064/fm-20-1-177-190)

### Lifting the angle makes winding number an integer

**Remember:** For a closed path γ in ℂ avoiding a, its winding number about a is s(1) − s(0) for a continuous turn-angle s(t) of γ(t) − a, with s(1) and s(0) matching in direction.

*True by definition.* MSC 55M25 (Degree, winding number), 30E20. arXiv math.AT, math.CV. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** For a closed path γ in ℂ avoiding a, choose a continuous angle s(t) of γ(t) − a, measured in turns. Its winding number about a is s(1) − s(0), where s(1) and s(0) name the same direction because γ(1) = γ(0).

**Problem.** The winding number of a closed path around a point is an integer.

**How the definition helps.** Two angles of the same direction differ by a whole number of turns, so s(1) − s(0) is an integer. The only work is the existence of a continuous angle, which is path lifting for the covering of the circle by ℝ (our own).

**Wikipedia:** [Winding number](https://en.wikipedia.org/wiki/Winding_number). It says: “all the fibers of p are of the form ρ₀ × (s₀ + ℤ) (so the above expression does not depend on the choice of the starting point). It is an integer because the path is closed.”

**Sources:** none listed.

### Parity gives a degree even without orientations

**Remember:** For a smooth map between same-dimension boundaryless manifolds, compact to connected, degree modulo two is the preimage parity of a regular value with invertible preimage derivatives.

*Makes the theorem clean to state or prove.* MSC 55M25 (Degree, winding number), 57R35. arXiv math.DG. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Take a smooth map from a compact manifold to a connected manifold of the same dimension, both without boundary. Its degree modulo two is the parity of the number of preimages of a regular value, a point at whose preimages the derivative is invertible. The count uses no signs, so it needs no orientation.

**Problem.** The degree modulo two is independent of the regular value and stays the same under smooth homotopy. It exists even when the manifolds have no orientation.

**How the definition helps.** The preimage of a regular value under a homotopy is a compact curve, and each of its arcs has two ends (our own). The ends are the preimages under the two end maps, so the two counts have the same parity (our own). Sard’s theorem supplies a value that is regular for both end maps and for the homotopy (our own). An isotopy of the target moving one regular value to another gives independence of the value (our own).

**Wikipedia:** [Degree of a continuous mapping](https://en.wikipedia.org/wiki/Degree_of_a_continuous_mapping). It says: “the manifolds need not be orientable”

**Sources:**

- [John Milnor, Topology from the Differentiable Viewpoint](https://people.dm.unipi.it/benedett/MILNOR-TDVPOINT.pdf)

### Signed preimages make boundary extensions have degree zero

**Remember:** For a smooth map between oriented boundaryless same-dimension manifolds, compact to connected, degree counts regular-value preimages with +1 if orientation-preserving, −1 if reversing.

*True by definition.* MSC 55M25 (Degree, winding number), 57R35. arXiv math.DG. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Take a smooth map between oriented manifolds of the same dimension without boundary, with compact source and connected target. Its degree counts the preimages of a regular value, each with sign +1 if the derivative preserves orientation and −1 if it reverses it.

**Problem.** Let W be a compact oriented manifold, and let N be a connected oriented manifold without boundary with dim N = dim ∂W. A smooth map from ∂W to N that extends smoothly over W has degree zero.

**How the definition helps.** Over a value regular for the map and its extension, the preimage under the extension is a compact oriented curve in W (our own). Each arc meets ∂W in two points of opposite sign, and closed loops do not meet ∂W, so the signed count is zero (our own). Sard’s theorem supplies such a regular value (our own).

**Paper or page:** [Extendability Theorem for Intersection Numbers/Corollary](https://proofwiki.org/wiki/Extendability_Theorem_for_Intersection_Numbers/Corollary). It says: “deg f = 0”

**Sources:**

- [Victor Guillemin and Alan Pollack, Differential Topology](https://web.math.ucsb.edu/~bigelow/books/guillemin_pollack.pdf)

### Augmentation makes one suspension formula work in all degrees

**Remember:** Reduced homology extends singular chains by ℤ in degree −1 sending every point to 1, while the suspension of X collapses each end of X × \[0, 1\] to its own point.

*Makes the theorem clean to state or prove.* MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Reduced homology extends the singular chain complex by ℤ in degree −1, sending each point to 1. The suspension of X collapses each end of X × \[0, 1\] to its own point, so it is two cones glued along X.

**Problem.** For a nonempty space, suspension shifts reduced homology from degree n to n + 1 for every n ≥ 0. So a sphere has reduced homology ℤ in its dimension and zero in other nonnegative degrees.

**How the definition helps.** The complements of the two tips are open cones, which are contractible and so have zero reduced homology (our own). Their overlap deforms onto X (our own). The Mayer–Vietoris sequence in reduced homology then gives the shift, with no exception in degree zero (our own). Starting with two points gives the sphere calculation (our own).

**Wikipedia:** [Mayer–Vietoris sequence](https://en.wikipedia.org/wiki/Mayer%E2%80%93Vietoris_sequence). It says: “with A and B contractible. Also, the intersection A ∩ B is homotopy equivalent to Y.”

**Sources:** none listed.

### Cell boundaries turn surface homology into signed edge counts

**Remember:** For a surface from one polygon with edges paired and one vertex, cellular chains use ℤ per edge and face, edges have boundary 0, and the face boundary sums edges signed ±1 by direction.

*True by definition.* MSC 55N10 (Singular homology and cohomology theory), 57K20. arXiv math.AT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Take a surface built from one polygon by gluing its edges in pairs, with all corners glued to one vertex. Its cellular chains have one integer generator per edge and one for the face. Each edge has boundary zero, and the face's boundary adds each edge once per traversal, with sign −1 when traversed backwards (our own).

**Problem.** The first integral homology of a connected sum of g ≥ 1 tori is free abelian of rank 2g. For k ≥ 1 projective planes, the connected sum has first homology ℤᵏ⁻¹ ⊕ ℤ/2ℤ.

**How the definition helps.** By the cellular homology theorem, H₁ is the free abelian group on the edges modulo the face's boundary (our own). For the torus sum each edge occurs once in each direction, so the boundary is zero and H₁ = ℤ²ᵍ (our own). For the projective plane sum the boundary is twice the sum of all edges, and that sum can replace one generator (our own).

**nLab:** [cellular homology](https://ncatlab.org/nlab/show/cellular+homology). It says: “Cellular homology is a very efficient tool for computing the ordinary homology groups of topological spaces which are CW complexes”

**Sources:** none listed.

### Chain homotopy makes homotopic maps agree on homology

**Remember:** Two chain maps f and g are chain homotopic when f − g = ∂P + P∂ for some maps P raising degree by one.

*True by definition.* MSC 55N10 (Singular homology and cohomology theory), 55U15. arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Two chain maps f and g are chain homotopic if f − g = ∂P + P∂ for some maps P that raise degree by one.

**Problem.** Homotopic continuous maps induce the same homomorphism on singular homology. In particular homotopy equivalences induce isomorphisms.

**How the definition helps.** On a cycle z the formula gives f(z) − g(z) = ∂(Pz), a boundary (our own). Homology identifies cycles that differ by a boundary, so chain homotopic maps agree on homology (our own). The prism construction turns a homotopy of continuous maps into a chain homotopy of the induced singular chain maps (our own).

**Paper or page:** [Homotopic Chain Maps Induce Equal Maps on Homology](https://proofwiki.org/wiki/Homotopic_Chain_Maps_Induce_Equal_Maps_on_Homology). It says: “Then f and g induce equal maps on homology.”

**Sources:** none listed.

### Continuous simplices let every continuous map act on homology

**Remember:** A singular simplex in X is any continuous map from a standard simplex into X, with no injectivity or triangulation requirement.

*True by definition.* MSC 55N10 (Singular homology and cohomology theory), 55U15. arXiv math.AT. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** A singular simplex in X is any continuous map from a standard simplex into X, with no condition that it be injective or fit a triangulation.

**Problem.** Every continuous map induces homomorphisms on singular homology. The identity induces the identity, and composition induces composition.

**How the definition helps.** Composing a singular simplex with a continuous map from X to Y always gives a singular simplex in Y (our own). Composition with a map commutes with taking faces, so it is a chain map and acts on homology (our own). Composing with the identity, or with two maps in turn, gives the identity and the composite (our own).

**Paper or page:** [Homomorphism of Chain Complexes induces Homomorphism of Homology](https://proofwiki.org/wiki/Homomorphism_of_Chain_Complexes_induces_Homomorphism_of_Homology). It says: “Then for every n, f induces a morphism”

**Sources:** none listed.

### Defining relative chains as a quotient makes the exact sequence automatic

**Remember:** For A ⊂ X, the relative singular chain complex C•(X, A) is C•(X)/C•(A) with boundary from X, and its homology is the relative homology Hₙ(X, A).

*True by definition.* MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a subspace A of X, the relative singular chain complex C•(X, A) is the quotient C•(X)/C•(A), with boundary induced from X. Its homology is the relative homology Hₙ(X, A).

**Problem.** Every pair (X, A) has a natural long exact sequence … → Hₙ(A) → Hₙ(X) → Hₙ(X, A) → Hₙ₋₁(A) → …

**How the definition helps.** By definition, 0 → C•(A) → C•(X) → C•(X, A) → 0 is a short exact sequence of chain complexes. The zigzag lemma turns every short exact sequence of chain complexes into a natural long exact homology sequence (our own).

**nLab:** [relative homology](https://ncatlab.org/nlab/show/relative+homology). It says: “The cokernel of this inclusion, hence the quotient C•(X)/C•(A) of C•(X) by the image of C•(A) under the inclusion”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §2.1](https://pi.math.cornell.edu/~hatcher/AT/ATch2.pdf)

### H₀ of a space is the free abelian group on its path components

**Remember:** Cₙ(X) is free abelian on maps Δⁿ → X with alternating face boundary ∂, Hₙ(X) = ker ∂ / im ∂, paths give end − start, and augmentation ε : C₀(X) → ℤ sums coefficients.

*True by definition. Confidence: medium.* MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A singular n-simplex of a space X is a continuous map from the standard n-simplex Δⁿ to X. The singular chain group Cₙ(X) is the free abelian group on these maps. The boundary ∂ is the alternating sum of the restrictions to the faces, and Hₙ(X) is the kernel of ∂ modulo the image of ∂. A singular 0-simplex is a point of X. A singular 1-simplex is a path, and its boundary is its end point minus its start point. The augmentation ε : C₀(X) → ℤ sends a 0-chain, an integer combination of points, to the sum of its coefficients.

**Problem.** For every space X, H₀(X) is the free abelian group with one generator for each path component of X. If X is nonempty and path-connected, ε induces an isomorphism H₀(X) ≅ ℤ. The closed topologist's sine curve is connected but has two path components, so its H₀ is ℤ².

**How the definition helps.** In degree 0 the definition leaves one thing to check: two points differ by a boundary exactly when a path joins them. Δⁿ is path-connected, so each singular simplex lies in one path component. So the chain complex of X is the direct sum of the chain complexes of its path components. It is enough to take X path-connected, with a base point x₀. Then ε is onto, and ε∂ = 0. A 0-chain c = Σ n<sub>i</sub> x<sub>i</sub> with ε(c) = 0 equals Σ n<sub>i</sub> (x<sub>i</sub> − x₀). A path from x₀ to x<sub>i</sub> has boundary x<sub>i</sub> − x₀, so c is a boundary (our own account of the proof). The work of singular homology is in higher degrees: homotopy invariance and excision.

**Wikipedia:** [Singular homology](https://en.wikipedia.org/wiki/Singular_homology). It says: “In particular, if X is a connected contractible space, then all its homology groups are 0, except H₀(X) ≅ ℤ. More generally, H₀(X) counts path components.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Local homology makes dimension visible at one point

**Remember:** The local homology of X at x is the relative homology Hₙ(X, X ∖ {x}), where chains avoiding x count as zero.

*Makes the theorem clean to state or prove.* MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** The local homology of X at a point x is the relative homology Hₙ(X, X ∖ {x}). In relative homology, chains that avoid x count as zero.

**Problem.** Homeomorphic nonempty open subsets of Euclidean spaces have the same dimension, which local homology detects at any point.

**How the definition helps.** Chains that avoid x count as zero, so by excision local homology sees only a small ball around x (our own). For a ball in ℝⁿ it is ℤ in degree n and zero in other degrees (our own). A homeomorphism preserves local homology, so it preserves n (our own).

**Wikipedia:** [Excision theorem](https://en.wikipedia.org/wiki/Excision_theorem). It says: “This follows from the excision theorem, the long exact sequence for the pair”

**Sources:** none listed.

### Opposite edge directions turn a surface orientation into a cycle

**Remember:** An orientation of a triangulated surface picks a direction around each triangle so neighbors along any shared edge run oppositely.

*True by definition.* MSC 55N10 (Singular homology and cohomology theory), 57K20. arXiv math.AT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** An orientation of a triangulated surface chooses a direction around each triangle so that two triangles sharing an edge run along it in opposite directions.

**Problem.** For a connected closed triangulated surface, the second integral homology group is ℤ if the surface is orientable and zero otherwise. Here closed means compact and without boundary.

**How the definition helps.** With an orientation, each edge appears twice with opposite signs in the boundary of the sum of all triangles, so the sum is a cycle (our own). In any 2-cycle the two triangles at an edge have coefficients of equal size, so by connectedness a nonzero cycle is a multiple of such a sum (our own). There are no 3-chains, so H₂ is the group of 2-cycles (our own).

**Wikipedia:** [Orientability](https://en.wikipedia.org/wiki/Orientability). It says: “neighboring edges are pointing in the opposite direction, then this determines an orientation of the surface.”

**Sources:** none listed.

### Small singular chains make excision a quotient identity

**Remember:** For an open cover {U, V} of X, a singular chain is small when every one of its simplices lies inside U or inside V.

*True by definition.* MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 2: later undergraduate. Mechanism: Localize or Stratify in Stages.

**Definition.** For open sets U and V covering X, a singular chain is small if each of its simplices lies in U or in V.

**Problem.** Suppose open sets U and V cover X. Then the inclusion of (V, U ∩ V) into (X, U) induces isomorphisms on relative homology.

**How the definition helps.** On small chains the two relative chain complexes are equal, since both have the simplices in V but not in U as a basis (our own). Repeated subdivision makes every chain small, and a chain homotopy shows that this does not change homology (our own).

**Wikipedia:** [Excision theorem](https://en.wikipedia.org/wiki/Excision_theorem). It says: “subdivide the simplices in a relative cycle”

**Sources:** none listed.

### The homology of a retract is a direct summand, so the Möbius band does not retract onto its boundary circle

**Remember:** A retraction of X onto a subspace A is a continuous map r : X → A fixing every point of A, making A a retract of X.

*True by definition. Confidence: medium.* MSC 55N10 (Singular homology and cohomology theory), 54C15. arXiv math.AT, math.GN. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let A be a subspace of a space X, with inclusion i : A → X. A retraction of X onto A is a continuous map r : X → A with r(a) = a for all a in A, that is, r ∘ i = id<sub>A</sub>. If a retraction exists, A is a retract of X. The definition asks for no deformation: every point of a nonempty space is a retract of it.

**Problem.** Singular homology gives each space X abelian groups Hₙ(X) and each map f homomorphisms f<sub>\*</sub>, and it respects composition. Let A be a retract of X. Then for every n the map i<sub>\*</sub> : Hₙ(A) → Hₙ(X) is injective, and Hₙ(X) is the direct sum of the image of i<sub>\*</sub> and the kernel of r<sub>\*</sub>. So the boundary circle of a Möbius band is not a retract of the band, and the sphere Sⁿ⁻¹ is not a retract of the disc Dⁿ. Also, a retract of a Hausdorff space is a closed subset.

**How the definition helps.** The definition is an equation between maps, and every functor keeps it: r<sub>\*</sub> ∘ i<sub>\*</sub> is the identity of Hₙ(A) (our own account). So i<sub>\*</sub> has a left inverse, which gives the direct sum. The work is in computing the homology groups. For the disc with n ≥ 2, the group Hₙ₋₁(Sⁿ⁻¹) ≅ ℤ cannot embed in Hₙ₋₁(Dⁿ) = 0. For n = 1, the disc is connected and S⁰ is not. For the Möbius band both groups H₁ are ℤ. The boundary circle runs twice around the core circle, so i<sub>\*</sub> is multiplication by 2. Then r<sub>\*</sub>(2) = 2 · r<sub>\*</sub>(1) can never be 1 (our own). For the last claim, A is the set where the maps i ∘ r and the identity agree, and such a set is closed in a Hausdorff space. So the open interval (0, 1) is not a retract of ℝ.

**Wikipedia:** [Retraction (topology)](https://en.wikipedia.org/wiki/Retraction_%28topology%29). It says: “If X is Hausdorff, then A must be a closed subset of X. … The boundary of the n-dimensional ball, that is, the (n−1)-sphere, is not a retract of the ball.”

**Sources:**

- [K. Borsuk, Sur les rétractes, Fundamenta Mathematicae 17 (1931) 152–170](https://doi.org/10.4064/fm-17-1-152-170)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A contractible space is homotopy equivalent to a point, and any two maps into it are homotopic

**Remember:** A homotopy continuously deforms f to g on X → Y via X × \[0, 1\] → Y, and a space is contractible when its identity map is homotopic to a constant map.

*True by definition.* MSC 55P10 (Homotopy equivalences in algebraic topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A homotopy between maps f, g : X → Y is a continuous map H : X × \[0, 1\] → Y with H(x, 0) = f(x) and H(x, 1) = g(x). A space X is contractible if its identity map is homotopic to a constant map, a map that sends all of X to one point x₀. Such a homotopy is a contraction. The definition does not ask that x₀ stays fixed during the contraction.

**Problem.** A space X is contractible exactly when the map from X to a point is a homotopy equivalence, a map with an inverse up to homotopy. Any two maps from any space into a contractible space are homotopic. The cone on a nonempty space W, which is W × \[0, 1\] with the points (w, 1) collapsed to one point, is contractible. The comb space is the union in the plane of the segment from (0, 0) to (1, 0) and the vertical segments of height 1 at x = 0 and at x = 1/n for n = 1, 2, …. It is contractible, but no contraction of it keeps the point (0, 1) fixed.

**How the definition helps.** The definition is a single homotopy, and composing with it does the easy work (our own account). If H contracts Y to y₀ and f : X → Y is a map, then (x, t) ↦ H(f(x), t) deforms f to the constant map at y₀. The cone contracts by sliding each point up to the tip. The work is in showing that a space is not contractible: for the circle one needs an invariant such as the fundamental group. In the comb space, suppose a contraction keeps (0, 1) fixed. By continuity and the compactness of \[0, 1\], points near (0, 1) then stay in a small disc around (0, 1) at all times. So for large n the point (1/n, 1) moves to (0, 1) along a path in that disc. But every such path in the comb space passes through the bottom segment (our own).

**Wikipedia:** [Contractible space](https://en.wikipedia.org/wiki/Contractible_space), [Comb space](https://en.wikipedia.org/wiki/Comb_space). It says: “A contractible space is precisely one with the homotopy type of a point. … The comb space is homotopic to a point but does not admit a strong deformation retract onto a point for every choice of basepoint that lies in the segment {0} × (0,1\]”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A functor that cannot tell homotopic maps apart sends homotopy equivalences to isomorphisms

**Remember:** Maps are homotopic via a continuous X × \[0, 1\] → Y between them, and f : X → Y is a homotopy equivalence when g : Y → X gives g ∘ f ≃ id<sub>X</sub> and f ∘ g ≃ id<sub>Y</sub>.

*True by definition.* MSC 55P10 (Homotopy equivalences in algebraic topology), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Two maps X → Y are homotopic, written ≃, if a continuous map X × \[0, 1\] → Y equals the first map at time 0 and the second at time 1. A map f : X → Y is a homotopy equivalence if there is a map g : Y → X with g ∘ f ≃ id<sub>X</sub> and f ∘ g ≃ id<sub>Y</sub>. Then X and Y are homotopy equivalent, or have the same homotopy type. In other words, f is an isomorphism in the homotopy category, whose maps are the homotopy classes of maps.

**Problem.** Let F be a functor from spaces to any category such that F(f) = F(g) whenever f ≃ g. Then F sends every homotopy equivalence to an isomorphism. Singular homology, which gives each space abelian groups Hₙ(X) that count its n-dimensional holes, is such a functor. So homotopy equivalent spaces have isomorphic homology groups. For example, ℝⁿ minus the origin is homotopy equivalent to Sⁿ⁻¹. The Möbius band and the annulus are both homotopy equivalent to the circle, but they are not homeomorphic.

**How the definition helps.** The definition is the definition of an isomorphism with = replaced by ≃. So a functor that turns ≃ into = turns a homotopy equivalence into an isomorphism. Indeed F(g) ∘ F(f) = F(g ∘ f) = F(id<sub>X</sub>), which is an identity, and in the same way F(f) ∘ F(g) is an identity (our own account). The work is to show that a given functor sends homotopic maps to equal maps. For singular homology this is a real theorem: one cuts the prism Δⁿ × \[0, 1\] into simplices to compare the two induced maps (our own). Homotopy type forgets dimension and compactness: ℝⁿ is homotopy equivalent to a point.

**Wikipedia:** [Homotopy](https://en.wikipedia.org/wiki/Homotopy). It says: “Two topological spaces X and Y are isomorphic in this category if and only if they are homotopy equivalent. Then a functor on the category of topological spaces is homotopy invariant if it can be expressed as a functor on the homotopy category.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Sliding onto a subspace gives a homotopy equivalence

**Remember:** A strong deformation retraction of X onto A continuously deforms id<sub>X</sub> to a retraction mapping X onto A while keeping every point of A fixed throughout.

*Rules out counterexamples.* MSC 55P10 (Homotopy equivalences in algebraic topology), 55Q05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A strong deformation retraction of X onto a subspace A continuously deforms the identity map of X into a map that lands in A. Every point of A stays fixed during the whole deformation. The final map is a retraction, a map from X onto A that fixes A.

**Problem.** Including a strong deformation retract gives a homotopy equivalence, a map with an inverse up to continuous deformation. It induces an isomorphism on fundamental groups at each base point in the subspace.

**How the definition helps.** The retraction after the inclusion is the identity of A, and the deformation joins the inclusion after the retraction to the identity of X (our own). An ordinary retraction is not enough: a circle retracts onto a point but has nontrivial fundamental group (our own). The deformation fixes A, so it keeps each base point in A fixed, which gives the isomorphism of fundamental groups (our own).

**nLab:** [deformation retract](https://ncatlab.org/nlab/show/deformation+retract). It says: “Hence a deformation retract is a (left) homotopy equivalence where one of the two homotopies occuring is in fact an identity.”

**Sources:** none listed.

### The mapping cylinder replaces any map by an inclusion

**Remember:** The mapping cylinder of f : X → Y glues the bottom of X × \[0, 1\] to Y via f, leaving the top as a free copy of X.

*True by definition.* MSC 55P10 (Homotopy equivalences in algebraic topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** The mapping cylinder of f from X to Y glues the bottom end of X × \[0, 1\] to Y by f. Its top end stays a free copy of X.

**Problem.** Every continuous map factors through its mapping cylinder as an inclusion followed by a retraction onto its target.

**How the definition helps.** Sliding each vertical segment down to its bottom end retracts the cylinder onto Y (our own). Including X as the top and then sliding down gives f, so f factors as an inclusion followed by a retraction (our own). The slide fixes Y throughout, so the retraction is a homotopy equivalence (our own).

**nLab:** [mapping cylinder](https://ncatlab.org/nlab/show/mapping+cylinder). It says: “In particular every continuous function factors as a map into its mapping cylinder followed by a deformation retraction.”

**Sources:** none listed.

### A group pushout makes disk attachments impose relations

**Remember:** The pushout of groups G and H over K takes their free product and equates the G-image and H-image of each element in K.

*Makes the theorem clean to state or prove.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The pushout of groups G and H over a group K is the free product of G and H, whose elements are words in both. It adds one relation for each element of K: its image in G equals its image in H.

**Problem.** Attaching a disk to a path-connected cell complex adds exactly one relation to its fundamental group. The loop along the disk boundary becomes the identity.

**How the definition helps.** Van Kampen's theorem says that the new fundamental group is the pushout of the old group and the disk's group over the group of a circle (our own). The disk's group is trivial, so the only effect is the relation that kills the boundary loop (our own).

**nLab:** [van Kampen theorem](https://ncatlab.org/nlab/show/van+Kampen+theorem). It says: “is a pushout square in Grp.”

**Sources:** none listed.

### A map is null-homotopic exactly when it factors through a contractible space

**Remember:** A map is null-homotopic if it continuously deforms to a constant map, a space is contractible when id<sub>X</sub> is, and the cone CX on nonempty X collapses X × {1} in X × \[0, 1\] to a tip.

*True by definition. Confidence: medium.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55P10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Certify by Explicit Witness.

**Definition.** A homotopy between maps f, g : X → Y is a continuous map H : X × \[0, 1\] → Y with H(x, 0) = f(x) and H(x, 1) = g(x). A map f : X → Y is null-homotopic if it is homotopic to a constant map, and such a homotopy is a null-homotopy. A space is contractible if its identity map is null-homotopic. The cone CX on a nonempty space X is X × \[0, 1\] with the top end, the points (x, 1), collapsed to one point, the tip. X lies in CX as the base, the points (x, 0).

**Problem.** Let X be a nonempty space. A map f : X → Y is null-homotopic exactly when f is a composite X → Z → Y of two maps with Z contractible, and one can always take Z = CX. So every map from any space into the sphere Sⁿ that misses at least one point is null-homotopic, because Sⁿ minus a point is homeomorphic to ℝⁿ, which is contractible.

**How the definition helps.** A null-homotopy H is constant on the top end. So, by the definition of the cone as a quotient, H is the same thing as a map CX → Y that equals f on the base. The cone is contractible, because its points slide along the segments to the tip. So f factors through a contractible space (our own account). Conversely, let f = g ∘ h with h : X → Z, and let K be a homotopy from the identity of Z to a constant map. Then (x, t) ↦ g(K(h(x), t)) is a null-homotopy of f. The theorem moves the work to finding Z. For k &lt; n every map Sᵏ → Sⁿ is null-homotopic, but the theorem does not give this at once: for k ≥ 1 such a map can be onto, by a space-filling curve. One first deforms the map until it misses a point, by simplicial or smooth approximation (our own).

**Wikipedia:** [Homotopy](https://en.wikipedia.org/wiki/Homotopy), [Cone (topology)](https://en.wikipedia.org/wiki/Cone_%28topology%29). It says: “A function f is said to be null-homotopic if it is homotopic to a constant function. … The cone is used in algebraic topology precisely because it embeds a space as a subspace of a contractible space.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A path between two base points gives an isomorphism of fundamental groups, unique up to an inner automorphism

**Remember:** π₁(X, x₀) holds endpoint-fixed continuous homotopy classes of loops at x₀ under f·g, and a path h from x₀ to x₁ moves base points via β<sub>h</sub>(\[f\]) = \[h⁻¹·f·h\].

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 57M05. arXiv math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A path in a space X is a continuous map f : \[0, 1\] → X. A path homotopy is a continuous family of paths f<sub>t</sub>, for t in \[0, 1\], with both end points held fixed. The product f·g runs f first and then g. The fundamental group π₁(X, x₀) is the set of path homotopy classes of loops at x₀, the paths from x₀ to x₀, with this product. Let h be a path from x₀ to x₁, and let h⁻¹ be h run backwards. The change of base point β<sub>h</sub> : π₁(X, x₀) → π₁(X, x₁) sends \[f\] to \[h⁻¹·f·h\].

**Problem.** Each β<sub>h</sub> is an isomorphism of groups, and it depends only on the path homotopy class of h. If k is a second path from x₀ to x₁, then β<sub>k</sub>(a) = g⁻¹·β<sub>h</sub>(a)·g for every a, where g = \[h⁻¹·k\] lies in π₁(X, x₁). So in a path-connected space the fundamental groups at any two points are isomorphic. The isomorphism is fixed up to an inner automorphism, a conjugation by one element. If the group is abelian, the isomorphism does not depend on the path.

**How the definition helps.** A path homotopy fixes the end points, so the product of classes is well defined. Three facts hold up to path homotopy: the product is associative, a constant path is a unit, and h·h⁻¹ deforms to a constant path. They make β<sub>h</sub> a homomorphism, because \[h⁻¹·f·h\]\[h⁻¹·f′·h\] = \[h⁻¹·f·f′·h\]. The map for h⁻¹ is its inverse. The formula for β<sub>k</sub> is the same cancellation (our own account of the proof). The work is the three facts, which need explicit homotopies that change the speed of a path.

**Wikipedia:** [Fundamental group](https://en.wikipedia.org/wiki/Fundamental_group). It says: “This isomorphism is, in general, not unique: it depends on the choice of path up to homotopy. However changing the path results in changing the isomorphism between the two fundamental groups only by composition with an inner automorphism.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Collapsing a spanning tree makes a graph group free

**Remember:** A spanning tree of a connected graph is a cycle-free connected subgraph containing all of its vertices.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A spanning tree of a connected graph is a connected subgraph without cycles that contains every vertex.

**Problem.** A finite connected graph has free fundamental group with one generator per edge outside a spanning tree. For E edges and V vertices its rank is E − V + 1.

**How the definition helps.** A spanning tree is contractible, and collapsing it to a point leaves a wedge of circles, one for each edge outside the tree (our own). Collapsing a contractible subcomplex keeps the homotopy type, and a wedge of circles has free fundamental group with one generator per circle (our own). A tree on V vertices has V − 1 edges, so E − V + 1 edges remain (our own).

**Wikipedia:** [Fundamental group](https://en.wikipedia.org/wiki/Fundamental_group). It says: “the free product of the individual fundamental groups”

**Sources:** none listed.

### Collapsing one end turns null homotopies into extensions

**Remember:** The cone on X collapses the top end X × {1} of X × \[0, 1\] to a single point while keeping X × {0} as its base.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55P10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The cone on X is X × \[0, 1\] with the top end X × {1} collapsed to one point, and its base is X × {0}.

**Problem.** A continuous map from a nonempty space deforms to a constant exactly when it extends continuously over the cone. For a sphere, this means it extends over the ball.

**How the definition helps.** Reading the cone's second coordinate as time matches deformations to a constant with extensions over the cone (our own). The quotient topology makes both directions continuous (our own). The cone on a sphere is a ball (our own).

**nLab:** [cone](https://ncatlab.org/nlab/show/cone). It says: “is the space obtained by taking the X-shaped cylinder X × I, where I may be an interval object, and squashing one end down to a point.”

**Sources:** none listed.

### Fixing loop endpoints lets concatenation define a group

**Remember:** A based homotopy of loops at x deforms one loop into another while keeping both endpoints fixed at x throughout.

*Rules out counterexamples.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A based homotopy of loops at a point x deforms one loop into another while both ends stay at x throughout.

**Problem.** Based homotopy classes of loops form the fundamental group under concatenation, which follows one loop after another.

**How the definition helps.** Both ends stay at x, so two based homotopies can be joined end to end at every moment, and concatenation is well defined on classes (our own). With a moving base point, b and aba⁻¹ on a wedge of two circles become equal, yet b·b and aba⁻¹·b do not (our own). The group laws follow by changing speed and cancelling a loop with its reverse (our own).

**Paper or page:** [Homotopic Paths Implies Homotopic Composition](https://proofwiki.org/wiki/Homotopic_Paths_Implies_Homotopic_Composition). It says: “Then the concatenated paths f₁ ∗ g₁ and f₂ ∗ g₂ are homotopic.”

**Sources:** none listed.

### Groupoids reveal every path component

**Remember:** The fundamental groupoid of X has points of X as objects and endpoint-fixed homotopy classes of paths as arrows.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 01A60. arXiv math.AT, math.HO. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The fundamental groupoid of X has every point of X as an object. Its arrows from x to y are the paths from x to y, up to deformations fixing both ends.

**Problem.** The components of the fundamental groupoid are exactly the path components of the space.

**How the definition helps.** Two points lie in one component of the groupoid exactly when an arrow joins them, which means exactly when a path joins them.

**nLab:** [fundamental groupoid](https://ncatlab.org/nlab/show/fundamental+groupoid). It says: “The set of connected components of Π₁(X) is precisely the set Π₀(X) of path-components of X.”

**Sources:**

- [Ronald Brown, Groupoids and Van Kampen’s Theorem (1967)](https://doi.org/10.1112/plms/s3-17.3.385)

### Homotopy is an equivalence relation that respects composition, so homotopy classes of maps form a category

**Remember:** A homotopy is one continuous map X × \[0, 1\] → Y that is f at time 0 and g at time 1.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55U40. arXiv math.AT. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let f, g : X → Y be continuous maps. A homotopy from f to g is a continuous map H : X × \[0, 1\] → Y with H(x, 0) = f(x) and H(x, 1) = g(x) for all x. The maps are homotopic, written f ≃ g, if a homotopy exists. For a subset A of X, the homotopy is relative to A if H(a, t) = f(a) for all a in A and all t. H must be continuous in both variables together, not only in x for each fixed t.

**Problem.** Being homotopic is an equivalence relation on the maps X → Y, and so is being homotopic relative to A. If f ≃ g : X → Y and h ≃ k : Y → Z, then h ∘ f ≃ k ∘ g. So spaces and homotopy classes of maps form a category, the homotopy category. Any two maps from a space X into a convex subset C of ℝⁿ are homotopic relative to the set where they agree.

**How the definition helps.** The definition puts the whole deformation into one map, so each claim is one formula (our own account). The constant homotopy H(x, t) = f(x) gives reflexivity, and H(x, 1 − t) gives symmetry. For transitivity, run a homotopy from f to g at double speed on \[0, ½\], and a homotopy from g to a third map on \[½, 1\]. The result is continuous by the gluing lemma: a function that is continuous on each of two closed sets that cover a space is continuous. This lemma is where the work is. For composition, h ∘ H is a homotopy from h ∘ f to h ∘ g. If K is a homotopy from h to k, then K(g(x), t) is a homotopy from h ∘ g to k ∘ g. In a convex set, the straight-line homotopy (1 − t) f(x) + t g(x) stays in C. It does not move the points where f and g agree.

**Wikipedia:** [Homotopy](https://en.wikipedia.org/wiki/Homotopy). It says: “Being homotopic is an equivalence relation on the set of all continuous functions from X to Y. This homotopy relation is compatible with function composition in the following sense: if f₁, g₁ : X → Y are homotopic, and f₂, g₂ : Y → Z are homotopic, then their compositions f₂ ∘ f₁ and g₂ ∘ g₁ : X → Z are also homotopic.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### In a simply connected space any two paths with the same end points are homotopic with the end points fixed

**Remember:** A space is simply connected when it is path-connected and every loop contracts to a constant loop with fixed base point.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 54D05. arXiv math.AT, math.GN. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A loop at x₀ in a space X is a continuous map f : \[0, 1\] → X with f(0) = f(1) = x₀. Two paths with the same end points are path-homotopic if one deforms into the other through paths with these end points. The space X is simply connected if it is path-connected and every loop at x₀ is path-homotopic to the constant loop. That is, the fundamental group π₁(X, x₀) is trivial. In a path-connected space the choice of x₀ does not matter.

**Problem.** In a simply connected space, any two paths with the same end points are path-homotopic. Conversely, a path-connected space with this property is simply connected. The sphere Sⁿ is simply connected for every n ≥ 2. The circle S¹ is path-connected and not simply connected: its fundamental group is ℤ.

**How the definition helps.** The definition is the case of the theorem in which one path is constant, and the general case takes one line. Let f and g be paths from x to y, and let g⁻¹ be g run backwards. The loop f·g⁻¹ is path-homotopic to the constant loop. So f is path-homotopic to f·g⁻¹·g, and then to g (our own account). The work is to show that a given space is simply connected. A loop in Sⁿ may pass through every point. So one first moves it off a point x other than the base point. Near x, one replaces finitely many pieces of the loop by paths on a small sphere around x. This small sphere is a copy of Sⁿ⁻¹, which is path-connected when n ≥ 2. Then Sⁿ without x is a copy of ℝⁿ, where straight lines shrink every loop (our own summary). For n = 1 the small sphere is two points, and the argument fails.

**Wikipedia:** [Simply connected space](https://en.wikipedia.org/wiki/Simply_connected_space). It says: “An equivalent formulation is this: X is simply connected if and only if it is path-connected, and whenever p : \[0, 1\] → X and q : \[0, 1\] → X are two paths (that is, continuous maps) with the same start and endpoint (p(0) = q(0) and p(1) = q(1)), then p can be continuously deformed into q while keeping both endpoints fixed.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Pointwise loop multiplication makes a group’s fundamental group abelian

**Remember:** The pointwise product of two loops α and β at the identity in a topological group is the loop (αβ)(t) = α(t)β(t).

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a topological group, the pointwise product of two loops α and β at the identity is the loop (αβ)(t) = α(t)β(t).

**Problem.** The fundamental group of a topological group at its identity is abelian.

**How the definition helps.** The pointwise product of two concatenations is the concatenation of the pointwise products (our own). On homotopy classes both operations have the constant class as unit (our own). By the Eckmann–Hilton argument, two operations with a common unit that satisfy this interchange law agree and are commutative.

**nLab:** [Eckmann-Hilton argument](https://ncatlab.org/nlab/show/Eckmann-Hilton+argument). It says: “then the two structures actually coincide and the resulting monoid is commutative.”

**Sources:** none listed.

### The wedge sum is the coproduct of pointed spaces, so a pointed map out of X ∨ Y is a pair of pointed maps

**Remember:** The wedge sum of pointed spaces is their disjoint union with all base points glued into one point under the quotient topology.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 54B17, 18A30. arXiv math.AT. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** A pointed space is a space with a chosen base point. A pointed map sends base point to base point. A pointed homotopy is a homotopy through pointed maps, so the base point stays fixed at all times. The wedge sum X ∨ Y of pointed spaces X and Y, with base points x₀ and y₀, is the disjoint union of X and Y with x₀ and y₀ glued to one point, the new base point. It has the quotient topology. The wedge sum of any family of pointed spaces is defined in the same way.

**Problem.** For pointed spaces X, Y and Z, restriction to X and to Y is a bijection from the pointed maps X ∨ Y → Z to the pairs of pointed maps X → Z and Y → Z. The same holds for the sets \[X, Z\]<sub>\*</sub> of pointed homotopy classes of pointed maps: \[X ∨ Y, Z\]<sub>\*</sub> = \[X, Z\]<sub>\*</sub> × \[Y, Z\]<sub>\*</sub>. So a pointed map from the figure eight S¹ ∨ S¹ to Z is a pair of loops at the base point of Z.

**How the definition helps.** The quotient topology makes the first claim true by definition. A map out of a quotient of the disjoint union X ⊔ Y is a map out of X ⊔ Y that respects the identifications, and the only identification is x₀ ∼ y₀ (our own account). Homotopy classes need one more step. Two pointed homotopies, one on X and one on Y, must glue to a continuous map on (X ∨ Y) × \[0, 1\]. They do, because the product of a quotient map with the identity of \[0, 1\] is again a quotient map, as \[0, 1\] is locally compact Hausdorff. This lemma is where the work is (our own). The quotient topology matters for infinite wedge sums. The Hawaiian earring is the union of the circles of radius 1/n in the plane that all touch at one point. It is not the wedge sum of countably many circles: it is compact, and the wedge sum is not.

**Wikipedia:** [Wedge sum](https://en.wikipedia.org/wiki/Wedge_sum), [Pointed space](https://en.wikipedia.org/wiki/Pointed_space). It says: “The wedge sum can be understood as the coproduct in the category of pointed spaces.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Van Kampen's theorem works for a set of base points

**Remember:** For a set A ⊂ X, the fundamental groupoid Π₁(X, A) keeps paths with both endpoints in A up to endpoint-fixed homotopy.

*Makes the theorem clean to state or prove.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 18B40, 57M05. arXiv math.AT, math.CT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a set A of points of X, the fundamental groupoid Π₁(X, A) keeps only the paths that start and end in A, up to homotopy fixing both ends.

**Problem.** Suppose X = U ∪ V for open U and V, and A meets every path component of U, V and U ∩ V. Writing G(W) = Π₁(W, A ∩ W), the pushout of G(U) and G(V) over G(U ∩ V) is G(X).

**How the definition helps.** A single base point cannot reach every component of a disconnected overlap U ∩ V, but a set of base points can (our own). The groupoid van Kampen theorem gives the pushout when A meets every path component of U, V and U ∩ V (our own).

**nLab:** [van Kampen theorem](https://ncatlab.org/nlab/show/van+Kampen+theorem). It says: “Note that the version of the theorem for fundamental groups does not apply, since U ∩ V is not path-connected.”

**Sources:**

- [Ronald Brown, Groupoids and van Kampen's theorem, Proc. London Math. Soc. (3) 17 (1967) 385–401](https://doi.org/10.1112/plms/s3-17.3.385)
- [Ronald Brown, A. Razak Salleh, A van Kampen theorem for unions of non-connected spaces, Archiv der Mathematik 42 (1984) 85–88](https://doi.org/10.1007/BF01198133)

### Semi-locally simply connected spaces have a full classification of covering spaces

**Remember:** A space X is semi-locally simply connected if each point x has a neighborhood whose loops at x all contract in X.

*Rules out counterexamples.* MSC 55R15 (Classification of fiber spaces or bundles in algebraic topology), 57M10. arXiv math.AT, math.GT. Level 2: later undergraduate. Mechanism: Relax Rigid Exactness.

**Definition.** A space X is semi-locally simply connected if each point x has a neighborhood U whose loops at x all contract in X. The contraction may leave U.

**Problem.** Let X be locally path-connected and semi-locally simply connected. Then covering spaces of X correspond to actions on sets of its fundamental groupoid, whose arrows are paths up to deformation with fixed ends.

**How the definition helps.** Loops in U at x contract in X, so they act trivially in every action of the fundamental groupoid (our own). This lets a set with such an action be rebuilt into a covering in which U is evenly covered (our own). The Hawaiian earring fails the condition, since every neighborhood of its wedge point contains a whole essential circle (our own).

**nLab:** [semi-locally simply-connected topological space](https://ncatlab.org/nlab/show/semi-locally+simply-connected+topological+space), [fundamental theorem of covering spaces](https://ncatlab.org/nlab/show/fundamental+theorem+of+covering+spaces), [Hawaiian earring space](https://ncatlab.org/nlab/show/Hawaiian+earring+space). It says: “Semi-local simple connectedness is the crucial condition needed to have a good theory of covering spaces”

**Sources:**

- [Tammo tom Dieck, Algebraic Topology, EMS Textbooks in Mathematics (2008), Thm. 3.3.2](https://doi.org/10.4171/048)
- [Jesper M. Møller, The fundamental group and covering spaces (2011), arXiv:1106.5650](https://arxiv.org/abs/1106.5650)

### A simplicial approximation supplies a straight line homotopy

**Remember:** A simplicial approximation to f maps vertices to vertices, extends linearly on simplices, and maps each vertex's open star into its image's open star.

*True by definition.* MSC 55U10 (Simplicial sets and complexes in algebraic topology). arXiv math.AT. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** A simplicial approximation to a continuous map f sends vertices to vertices and extends linearly over each simplex. The open star of a vertex v is the union of the open simplices that have v as a vertex. The approximation must satisfy the star condition: f sends the open star of each vertex v into the open star of the image of v.

**Problem.** The realization of a simplicial approximation is homotopic to the map it approximates. The homotopy fixes every point where the two maps agree.

**How the definition helps.** By the star condition, the images of each point under f and under the approximation lie in one common simplex. Each simplex is convex, so the straight segment between the two images stays inside it. These segments give a continuous deformation that fixes every point where the two maps agree.

**nLab:** [simplicial approximation theorem](https://ncatlab.org/nlab/show/simplicial+approximation+theorem). It says: “This makes sense since if f(α) ∈ \|s\|, then \|φ\|(α) ∈ \|s\| and \|s\| is closed under convex combinations.”

**Sources:** none listed.

### Alternating face signs make the boundary of a boundary zero

**Remember:** The boundary of an ordered simplex v₀…vₙ with n ≥ 1 is the alternating sum of faces omitting vᵢ with sign (−1)ⁱ, and 0 for a vertex.

*Rules out counterexamples.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The boundary of an ordered simplex v₀…vₙ with n ≥ 1 is the sum of its faces, the face that omits vᵢ having sign (−1)ⁱ. A vertex has boundary zero.

**Problem.** The simplicial boundary followed by another boundary is zero. Thus every boundary is a cycle, which means its own boundary is zero.

**How the definition helps.** Omitting vᵢ then vⱼ gives the same face as the other order, but with opposite sign, because the first omission shifts the later index (our own). With all signs positive, the second boundary of a triangle would count each vertex twice (our own).

**Wikipedia:** [Simplicial homology](https://en.wikipedia.org/wiki/Simplicial_homology). It says: “we declare that each oriented simplex is equal to the negative of the simplex with the opposite orientation.”

**Sources:** none listed.

### The homology of a finite simplicial complex is computed from finitely many integer matrices

**Remember:** Simplicial homology Hₖ(K) is ker ∂ on integer k-chains modulo im ∂ from (k + 1)-chains, with ∂ taking (−1)ⁱ-signed faces of ordered simplices.

*True by definition.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 55N10. arXiv math.AT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** A finite simplicial complex K is a finite set of vertices with a family of nonempty subsets, called simplices. Each one-point set is a simplex, and each nonempty subset of a simplex is a simplex. A simplex with k + 1 vertices is a k-simplex. Fix an order of the vertices. The chain group Cₖ(K) is the free abelian group on the k-simplices. The boundary map ∂ sends the simplex v₀ &lt; … &lt; vₖ to the sum over i of (−1)<sup>i</sup> times the face without v<sub>i</sub>. Then ∂∂ = 0. The homology group Hₖ(K) is the kernel of ∂ on Cₖ(K) modulo the image of ∂ on Cₖ₊₁(K).

**Problem.** For a finite simplicial complex K, each boundary map is a matrix of integers. Row and column operations over ℤ write each Hₖ(K) as a direct sum of copies of ℤ and of finite cyclic groups. For the hollow triangle, with three vertices and three edges, the one nonzero matrix is 3 × 3 of rank 2. So H₀ ≅ ℤ and H₁ ≅ ℤ, as for the circle, and the other groups are 0.

**How the definition helps.** The chain groups have finite rank, so homology is linear algebra over ℤ. The rank of Hₖ(K) is the rank of Cₖ(K) minus the ranks of the two boundary matrices next to it. Row and column operations bring the matrix of ∂ out of Cₖ₊₁(K) to a diagonal form, the Smith normal form. Its diagonal entries larger than 1 are the orders of the cyclic summands of Hₖ(K) (our own account). The work went into the theorem that Hₖ(K) depends only on the underlying space, because it agrees with singular homology. Singular chain groups have infinite rank, so they give no such algorithm (our own).

**Wikipedia:** [Simplicial homology](https://en.wikipedia.org/wiki/Simplicial_homology). It says: “Simplicial homology is defined by a simple recipe for any abstract simplicial complex. It is a remarkable fact that simplicial homology only depends on the associated topological space.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Lefschetz duality makes the Euler characteristic of a boundary even

**Remember:** Lefschetz duality on a compact oriented n-manifold M says cap product with \[M\] gives Hᵏ(M, ∂M; ℤ) ≅ Hₙ₋ₖ(M; ℤ) and Hᵏ(M; ℤ) ≅ Hₙ₋ₖ(M, ∂M; ℤ).

*Makes the theorem clean to state or prove.* MSC 55M05 (Duality in algebraic topology), 57N65. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A compact n-manifold with boundary M is a compact Hausdorff space in which each point has a neighbourhood homeomorphic to ℝⁿ or to a closed half-space of ℝⁿ. The points with no neighbourhood of the first kind form the boundary ∂M, a closed (n − 1)-manifold. Relative homology Hₖ(M, ∂M) uses the chains of M modulo the chains of ∂M. An orientation of M is a consistent choice of generators of the local homology groups of M ∖ ∂M, and it gives a fundamental class \[M\] in Hₙ(M, ∂M; ℤ). Lefschetz duality says that the cap product with \[M\] gives isomorphisms Hᵏ(M, ∂M; ℤ) ≅ Hₙ₋ₖ(M; ℤ) and Hᵏ(M; ℤ) ≅ Hₙ₋ₖ(M, ∂M; ℤ).

**Problem.** Lefschetz duality holds for every compact oriented manifold with boundary, and with coefficients ℤ/2 for every compact manifold with boundary. So the boundary of a compact manifold has even Euler characteristic. ℝP², ℝP⁴ and ℂP² have Euler characteristics 1, 1 and 3, so none of them is a boundary.

**How the definition helps.** Relative groups make the theorem possible to state. Without them the disc fails: for n ≥ 1, Hⁿ(Dⁿ) = 0 but H₀(Dⁿ) = ℤ, while Hⁿ(Dⁿ, Sⁿ⁻¹) = ℤ. Let χ be the Euler characteristic, the alternating sum of the dimensions of the homology groups with coefficients ℤ/2. Duality and the universal coefficient theorem over ℤ/2 give χ(M, ∂M) = (−1)ⁿ χ(M). The long exact sequence of the pair gives χ(M) = χ(∂M) + χ(M, ∂M). So χ(∂M) = (1 − (−1)ⁿ) χ(M), which is 2χ(M) for odd n and 0 for even n (our own argument). The work is the proof of duality, which a collar of ∂M reduces to Poincaré duality for M ∖ ∂M.

**Wikipedia:** [Lefschetz duality](https://en.wikipedia.org/wiki/Lefschetz_duality). It says: “Furthermore, this gives rise to isomorphisms of Hᵏ(M,∂(M); ℤ) with H<sub>n−k</sub>(M; ℤ), and of Hₖ(M,∂(M); ℤ) with H<sup>n−k</sup>(M; ℤ) for all k.”

**Sources:**

- [S. Lefschetz, Transformations of manifolds with a boundary, Proceedings of the National Academy of Sciences 12 (1926) 737–739](https://doi.org/10.1073/pnas.12.12.737)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Defining the Lefschetz number by the diagonal class makes fixed points necessary

**Remember:** For f : M → M on a closed oriented manifold, the Lefschetz number evaluates on \[M\] the pullback via x ↦ (x, f(x)) of the diagonal Thom class.

*True by definition. Confidence: medium.* MSC 55M20 (Fixed points and coincidences in algebraic topology), 57R19. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a continuous self-map f of a closed oriented manifold M, the Lefschetz number counts with signs where the graph of f meets the diagonal. Precisely, the diagonal has a Thom class, a cohomology class of M × M that restricts to zero away from the diagonal (our own). Pull this class back along x ↦ (x, f(x)) and evaluate it on the fundamental class \[M\] (our own).

**Problem.** If a continuous map of a closed oriented manifold to itself has nonzero Lefschetz number, then it has a fixed point.

**How the definition helps.** The graph of f meets the diagonal only at fixed points (our own). The Thom class restricts to zero away from the diagonal, so if f has no fixed point the pullback is zero (our own). The Lefschetz trace formula equates this number with the alternating sum of homology traces (our own).

**Wikipedia:** [Lefschetz fixed-point theorem](https://en.wikipedia.org/wiki/Lefschetz_fixed-point_theorem). It says: “as the alternating sum of traces of maps induced on homologies by f”

**Sources:** none listed.

### Rational traces define the Lefschetz number and give Brouwer's theorem at once

**Remember:** The Lefschetz number Λ(f) on a compact triangulable space is the alternating sum ∑ₙ (−1)ⁿ tr(Hₙ(f; ℚ)) of traces on rational homology.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55M20 (Fixed points and coincidences in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a continuous self-map f of a compact triangulable space, the Lefschetz number Λ(f) is the alternating sum of its traces on rational homology. In symbols, Λ(f) = ∑ₙ (−1)ⁿ tr(Hₙ(f; ℚ)), a finite sum because the homology vanishes above some degree.

**Problem.** If Λ(f) is not zero, then f has a fixed point. For the disk all higher homology vanishes, so Λ(f) = 1 for every map, which gives the Brouwer fixed point theorem.

**How the definition helps.** If f has no fixed point, then on a fine triangulation a simplicial approximation of f moves every simplex off itself (our own). So every trace on simplicial chains is zero, and the Hopf trace formula says chains and homology give the same alternating sum (our own). On a disk only H₀ contributes, and every self-map acts there as the identity, giving trace one (our own).

**Wikipedia:** [Lefschetz fixed-point theorem](https://en.wikipedia.org/wiki/Lefschetz_fixed-point_theorem). It says: “since for compact and triangulable space from some point the homologies are trivial and traces are zeros, this sum is finite and well-defined.”

**Sources:**

- [Solomon Lefschetz, Intersections and transformations of complexes and manifolds, Transactions of the American Mathematical Society 28 (1926) 1–49](https://doi.org/10.1090/S0002-9947-1926-1501331-3)

### Defining degree by relative homology makes it equal the boundary degree

**Remember:** For a map f : (M, ∂M) → (N, ∂N) of compact connected oriented n-manifolds, the degree is d with f∗\[M\] = d\[N\] in Hₙ(N, ∂N).

*True by definition. Confidence: medium.* MSC 55M25 (Degree, winding number), 57R19. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let f be a continuous map between compact connected oriented n-manifolds M and N that sends ∂M into ∂N. Its degree is the integer d with f∗\[M\] = d\[N\] in Hₙ(N, ∂N), for the relative fundamental classes \[M\] and \[N\].

**Problem.** Suppose that ∂M and ∂N are nonempty and connected. Then f and its restriction ∂M → ∂N have the same degree.

**How the definition helps.** The connecting map sends the relative fundamental classes to the fundamental classes of the boundaries (our own). The connecting map commutes with f, so (f\|∂M)∗\[∂M\] = d\[∂N\] (our own). This says that the restriction to the boundary also has degree d (our own).

**Wikipedia:** [Degree of a continuous mapping](https://en.wikipedia.org/wiki/Degree_of_a_continuous_mapping). It says: “The same definition works for compact manifolds with boundary but then f should send the boundary of X to the boundary of Y.”

**Sources:** none listed.

### Defining degree by top homology makes degrees of composites multiply

**Remember:** The degree of f : X → Y between connected closed oriented n-manifolds is the integer d satisfying f∗\[X\] = d\[Y\] on top homology.

*True by definition.* MSC 55M25 (Degree, winding number), 57R19. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let X and Y be connected closed oriented n-manifolds, with fundamental classes \[X\] and \[Y\] in top homology. The degree of a continuous map f from X to Y is the integer d with f∗\[X\] = d\[Y\].

**Problem.** For maps f: X → Y and g: Y → Z of such manifolds, deg(g ∘ f) = deg(g) · deg(f).

**How the definition helps.** Functoriality gives (g ∘ f)∗\[X\] = g∗(deg(f)\[Y\]) = deg(f)deg(g)\[Z\], and the coefficient of \[Z\] is the degree of g ∘ f (our own).

**nLab:** [degree of a continuous function](https://ncatlab.org/nlab/show/degree+of+a+continuous+function). It says: “Given a continuous map f : X → Y between two such manifolds, the homomorphism f∗ = Hₙ(f) : Hₙ(X) → Hₙ(Y) is therefore specified by the integer n such that f∗\[ω<sub>X</sub>\] = n\[ω<sub>Y</sub>\]. This integer is called the degree of f.”

**Sources:**

- [John W. Milnor, Topology from the Differentiable Viewpoint, §§5–6](https://press.princeton.edu/books/paperback/9780691048338/topology-from-the-differentiable-viewpoint)

### Defining degree by top homology makes it a homotopy invariant

**Remember:** For connected closed oriented n-manifolds X and Y, the degree of f : X → Y is the integer d with f∗\[X\] = d\[Y\] in top homology.

*True by definition.* MSC 55M25 (Degree, winding number), 57R19. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let X and Y be connected closed oriented n-manifolds, with fundamental classes \[X\] and \[Y\] in top homology. The degree of a continuous map f from X to Y is the integer d with f∗\[X\] = d\[Y\].

**Problem.** Homotopic maps between connected closed oriented manifolds of the same dimension have the same degree.

**How the definition helps.** Homotopic maps induce the same map on homology, so they send \[X\] to the same multiple of \[Y\] (our own).

**nLab:** [degree of a continuous function](https://ncatlab.org/nlab/show/degree+of+a+continuous+function). It says: “Given a continuous map f : X → Y between two such manifolds, the homomorphism f∗ = Hₙ(f) : Hₙ(X) → Hₙ(Y) is therefore specified by the integer n such that f∗\[ω<sub>X</sub>\] = n\[ω<sub>Y</sub>\]. This integer is called the degree of f.”

**Sources:**

- [L. E. J. Brouwer, Über Abbildung von Mannigfaltigkeiten (1911), pp. 97–115](https://doi.org/10.1007/BF01456931)
- [John W. Milnor, Topology from the Differentiable Viewpoint, §§5–6](https://press.princeton.edu/books/paperback/9780691048338/topology-from-the-differentiable-viewpoint)

### Orienting closed manifolds makes degree an integer and classifies maps to spheres

**Remember:** Orienting a connected closed n-manifold picks a top-homology generator \[X\], giving each map f : X → Y the degree d with f∗\[X\] = d\[Y\].

*Makes the theorem clean to state or prove.* MSC 55M25 (Degree, winding number), 55Q05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Orienting a connected closed n-manifold chooses a generator of its top homology group ℤ, its fundamental class. For such manifolds X and Y, the degree of a continuous map f from X to Y is the integer d with f∗\[X\] = d\[Y\].

**Problem.** For a closed connected oriented n-manifold M with n ≥ 1, two maps to Sⁿ are homotopic exactly when their degrees agree.

**How the definition helps.** Homotopic maps induce the same map on homology, so they have equal degrees (our own). The Hopf degree theorem gives the converse (our own).

**Wikipedia:** [Degree of a continuous mapping](https://en.wikipedia.org/wiki/Degree_of_a_continuous_mapping). It says: “Poincaré duality implies that the manifold's top homology group is isomorphic to Z. Choosing an orientation means choosing a generator of the top homology group.”

**Sources:**

- [Heinz Hopf, Abbildungsklassen n-dimensionaler Mannigfaltigkeiten, Mathematische Annalen 96 (1927) 209–224](https://doi.org/10.1007/BF01209163)

### Signed preimage counts make nonzero degree guarantee a solution

**Remember:** For bounded open Ω ⊂ ℝⁿ, f smooth near Ω's closure, and p ∉ f(∂Ω), deg(f, Ω, p) sums sign(det Df(x)) on f⁻¹(p) ∩ Ω at regular or nearby regular p.

*True by definition.* MSC 55M25 (Degree, winding number), 47H11. arXiv math.AT, math.FA. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The degree deg(f, Ω, p) is defined for a bounded open Ω ⊂ ℝⁿ, a map f smooth near its closure, and p outside f(∂Ω). For a regular value p, it counts the solutions of f(x) = p in Ω, each with the sign of det Df(x). For other p, use any sufficiently close regular value.

**Problem.** If deg(f, Ω, p) ≠ 0, then the equation f(x) = p has a solution in Ω.

**How the definition helps.** If f(x) = p has no solution in Ω, then p is a regular value and the signed count is an empty sum, which is zero (our own).

**Wikipedia:** [Degree of a continuous mapping](https://en.wikipedia.org/wiki/Degree_of_a_continuous_mapping). It says: “If deg(f, Ω̄, p) ≠ 0, then there exists x ∈ Ω such that f(x) = p.”

**Sources:** none listed.

### A space covered by n open sets that are contractible in it has no nonzero cup product of n classes of positive degree

**Remember:** The cup length is the largest number of classes of positive degree with a nonzero product.

*True by definition.* MSC 55M30 (Lyusternik-Shnirel'man category of a space, topological complexity à la Farber, topological robotics (topological aspects)), 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let R be a commutative ring and X a space. The cup product multiplies classes in the cohomology ring H<sup>\*</sup>(X; R) and adds their degrees. The cup length of X over R is the largest number k for which there are classes a<sub>1</sub>, …, a<sub>k</sub> of positive degree with a<sub>1</sub> ⌣ … ⌣ a<sub>k</sub> ≠ 0. A subset U of X is contractible in X if the inclusion U → X is homotopic to a constant map. The set U itself need not be contractible.

**Problem.** If X is the union of n open sets, each contractible in X, then every cup product of n classes of positive degree is 0. So the cup length of X is at most n − 1. The torus Tⁿ, a product of n circles, has n classes of degree 1 with nonzero product, so it needs at least n + 1 such sets. So do ℝPⁿ, with coefficients ℤ/2, and ℂPⁿ.

**How the definition helps.** The definition turns a question about covers into algebra. Let U<sub>i</sub> be one of the sets and a<sub>i</sub> a class of positive degree. The inclusion U<sub>i</sub> → X is homotopic to a constant map, so a<sub>i</sub> restricts to 0 on U<sub>i</sub>. By the long exact sequence of the pair (X, U<sub>i</sub>), a<sub>i</sub> comes from a class in the relative group H<sup>\*</sup>(X, U<sub>i</sub>; R), built from the cochains that vanish on chains in U<sub>i</sub>. The product of these relative classes lies in H<sup>\*</sup>(X, U<sub>1</sub> ∪ … ∪ U<sub>n</sub>; R) = H<sup>\*</sup>(X, X; R) = 0, and it maps to a<sub>1</sub> ⌣ … ⌣ a<sub>n</sub> (our own account of the proof). The work is the relative cup product H<sup>\*</sup>(X, A; R) × H<sup>\*</sup>(X, B; R) → H<sup>\*</sup>(X, A ∪ B; R) for open A and B, which needs the subdivision argument of excision. The least number of such sets is the Lusternik–Schnirelmann category of X; some authors subtract 1 (our own).

**Wikipedia:** [Cohomology ring](https://en.wikipedia.org/wiki/Cohomology_ring), [Lusternik–Schnirelmann category](https://en.wikipedia.org/wiki/Lusternik%E2%80%93Schnirelmann_category). It says: “A numerical invariant derived from the cohomology ring is the cup-length, which means the maximum number of graded elements of degree ≥ 1 that when multiplied give a non-zero result. … In the modern normalization, the cup-length is a lower bound for the LS-category.”

**Sources:**

- [O. Cornea, G. Lupton, J. Oprea and D. Tanré, Lusternik–Schnirelmann Category, Mathematical Surveys and Monographs 103, American Mathematical Society, 2003](https://doi.org/10.1090/surv/103)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Two arcs that cover the circle give first Čech cohomology ℤ, read off from the sections on the overlap

**Remember:** A Čech 1-cocycle is a section f<sub>ij</sub> on each overlap U<sub>i</sub> ∩ U<sub>j</sub> with f<sub>ij</sub> + f<sub>jk</sub> = f<sub>ik</sub> on triple overlaps; it is a coboundary when f<sub>ij</sub> = h<sub>j</sub> − h<sub>i</sub>.

*True by definition. Confidence: medium.* MSC 55N05 (?ech types), 55N30, 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let F be a sheaf of abelian groups on a space X: each open set U has a group F(U) of sections, and sections that agree on overlaps glue in exactly one way. Let open sets U<sub>i</sub> cover X. A Čech 0-cochain is a family h<sub>i</sub> in F(U<sub>i</sub>). A 1-cochain is a family f<sub>ij</sub> in F(U<sub>i</sub> ∩ U<sub>j</sub>), one for each ordered pair of indices. The coboundaries are (δh)<sub>ij</sub> = h<sub>j</sub> − h<sub>i</sub> and (δf)<sub>ijk</sub> = f<sub>jk</sub> − f<sub>ik</sub> + f<sub>ij</sub> on U<sub>i</sub> ∩ U<sub>j</sub> ∩ U<sub>k</sub>. A cocycle is a cochain with coboundary 0. The Čech cohomology of the cover in degree q is the q-cocycles modulo the coboundaries of (q − 1)-cochains.

**Problem.** For a cover of X by two open sets U and V, the first Čech cohomology is F(U ∩ V) modulo the differences h<sub>V</sub> − h<sub>U</sub> with h<sub>U</sub> in F(U) and h<sub>V</sub> in F(V). Cover the circle by two open arcs that meet in two disjoint arcs. For the sheaf of locally constant integer functions, the first Čech cohomology of this cover is ℤ. For the sheaf of continuous real functions it is 0.

**How the definition helps.** The definition reduces the computation to the overlap. For two sets the cocycle condition gives f<sub>UU</sub> = f<sub>VV</sub> = 0 and f<sub>VU</sub> = −f<sub>UV</sub>, so a 1-cocycle is one section over U ∩ V. On the circle, a locally constant function on the overlap is a pair of integers (a, b). The differences h<sub>V</sub> − h<sub>U</sub> are the pairs (c, c), so the quotient is ℤ. A continuous function f on the overlap is always a difference: take a partition of unity ρ<sub>U</sub> + ρ<sub>V</sub> = 1, and put h<sub>V</sub> = ρ<sub>U</sub> f and h<sub>U</sub> = −ρ<sub>V</sub> f, extended by zero (these computations are our own). The work is the comparison with sheaf cohomology. The two agree when the sheaf has no higher cohomology on the finite intersections of the cover.

**Wikipedia:** [Čech cohomology](https://en.wikipedia.org/wiki/%C4%8Cech_cohomology). It says: “A 0-cocycle f is a collection of local sections of ℱ satisfying a compatibility relation on every intersecting A, B ∈ 𝒰: f(A)\|<sub>A∩B</sub> = f(B)\|<sub>A∩B</sub>. A 1-cocycle f satisfies for every non-empty U = A∩B∩C with A, B, C ∈ 𝒰: f(B∩C)\|<sub>U</sub> − f(A∩C)\|<sub>U</sub> + f(A∩B)\|<sub>U</sub> = 0”

**Sources:**

- [R. Bott and L. W. Tu, Differential Forms in Algebraic Topology, Graduate Texts in Mathematics, Springer, 1982](https://doi.org/10.1007/978-1-4757-3951-0)

### Čech cohomology makes Alexander duality hold for every compact subset

**Remember:** Reduced Čech cohomology is the direct limit over refining open covers of the reduced simplicial cohomology of their nerves of intersecting sets.

*Rules out counterexamples.* MSC 55N05 (?ech types), 55M05. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Reduced Čech cohomology is the direct limit, over open covers ordered by refinement, of the reduced simplicial cohomology of their nerves. The nerve of a cover has a simplex for each finite family of members with a common point.

**Problem.** For every compact subset X of the n-sphere, the complement's reduced homology in degree q equals the reduced Čech cohomology of X in degree n − q − 1. No local condition on X is needed.

**How the definition helps.** For a compact subset of a sphere, Čech cohomology equals the limit of the cohomology of the set's open neighborhoods (our own). Alexander duality computes the complement through these shrinking neighborhoods, so no local condition is needed (our own). The Warsaw circle splits S² into two components, so its complement has reduced H₀ = ℤ (our own). Its Čech H¹ is ℤ, but its singular H¹ is zero (our own).

**Wikipedia:** [Alexander duality](https://en.wikipedia.org/wiki/Alexander_duality). It says: “Note that we can drop local contractibility as part of the hypothesis if we use reduced Čech cohomology, which is designed to deal with local pathologies.”

**Sources:**

- [J. W. Alexander, A proof and extension of the Jordan–Brouwer separation theorem, Transactions of the American Mathematical Society 23 (1922) 333–349](https://doi.org/10.1090/S0002-9947-1922-1501206-6)

### Augmented chains give the empty space reduced homology in degree −1

**Remember:** Reduced homology extends the singular chain complex by ℤ in degree −1 via the map sending every point 0-chain to 1.

*True by definition. Confidence: medium.* MSC 55N10 (Singular homology and cohomology theory), 55U15. arXiv math.AT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Reduced homology is the homology of the singular chain complex extended by ℤ in degree −1, where each point, as a 0-chain, maps to 1. So reduced homology in degree −1 is ℤ modulo the image of the 0-chains.

**Problem.** The empty space has reduced homology ℤ in degree −1 and zero in all other degrees. Every nonempty space has zero reduced homology in degree −1.

**How the definition helps.** The empty space has no chains at all, so the image is zero, giving ℤ in degree −1 and zero elsewhere (our own). For a nonempty space a single point already maps onto ℤ, so degree −1 gives zero (our own).

**nLab:** [reduced homology](https://ncatlab.org/nlab/show/reduced+homology). It says: “is the chain homology of the augmented chain complex”

**Sources:** none listed.

### Cellular chains show that a CW complex without n-cells has zero Hₙ

**Remember:** The degree-n integral cellular chain group of a CW complex is the free abelian group generated by its n-cells.

*True by definition.* MSC 55N10 (Singular homology and cohomology theory), 55U05. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** The integral cellular chain group of a CW complex in degree n is the free abelian group on its n-cells.

**Problem.** If a CW complex X has no cells of dimension n, with n ≥ 1, then the singular homology group Hₙ(X) is zero.

**How the definition helps.** With no n-cells the cellular chain group is zero, so its degree-n homology vanishes (our own). The cellular homology theorem identifies this group with singular homology (our own).

**Wikipedia:** [Cellular homology](https://en.wikipedia.org/wiki/Cellular_homology). It says: “is free abelian, with generators that can be identified with the n-cells of X”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §2.2, Cellular Homology](https://pi.math.cornell.edu/~hatcher/AT/ATch2.pdf)

### Compact supports make Poincaré duality hold on noncompact manifolds

**Remember:** Compactly supported cohomology Hᵏ<sub>c</sub>(M) is the direct limit of Hᵏ(M, M ∖ K) over compact subsets K ⊂ M ordered by inclusion.

*Makes the theorem clean to state or prove.* MSC 55N10 (Singular homology and cohomology theory), 55M05, 57N65. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a manifold M, compactly supported cohomology Hᵏ<sub>c</sub>(M) is the direct limit of Hᵏ(M, M ∖ K) over compact subsets K, ordered by inclusion. It keeps only the classes that vanish away from some compact set.

**Problem.** For an oriented n-manifold M without boundary, compact or not, Hᵏ<sub>c</sub>(M) is isomorphic to Hₙ₋ₖ(M).

**How the definition helps.** A noncompact M has no fundamental class, only one in Hₙ(M, M ∖ K) for each compact K (our own). Capping with these classes defines the duality map exactly on the limit over K (our own). For n &gt; 0, ordinary Hⁿ(ℝⁿ) is zero, but Hⁿ<sub>c</sub>(ℝⁿ) = ℤ matches H₀(ℝⁿ) = ℤ (our own).

**Wikipedia:** [Poincaré duality](https://en.wikipedia.org/wiki/Poincar%C3%A9_duality). It says: “In the case where an oriented manifold is not compact, one has to replace homology by Borel–Moore homology”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Defining cellular boundaries by exact sequences makes them square to zero

**Remember:** Cellular chains are Cₙ = Hₙ(Xⁿ, Xⁿ⁻¹), with boundary factoring through the connecting map to Hₙ₋₁(Xⁿ⁻¹) and then into Hₙ₋₁(Xⁿ⁻¹, Xⁿ⁻²).

*True by definition.* MSC 55N10 (Singular homology and cohomology theory), 55U05. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The cellular chain group Cₙ of a CW complex X is Hₙ(Xⁿ, Xⁿ⁻¹), the homology of the n-skeleton relative to the (n − 1)-skeleton. The boundary is the connecting map into Hₙ₋₁(Xⁿ⁻¹) followed by the map into Hₙ₋₁(Xⁿ⁻¹, Xⁿ⁻²), both maps from exact sequences of pairs.

**Problem.** In the cellular chain complex of a CW complex, dₙ ∘ dₙ₊₁ = 0.

**How the definition helps.** In dₙ ∘ dₙ₊₁ the middle maps Hₙ(Xⁿ) → Hₙ(Xⁿ, Xⁿ⁻¹) → Hₙ₋₁(Xⁿ⁻¹) are consecutive in the exact sequence of the pair, so they compose to zero (our own).

**nLab:** [cellular homology](https://ncatlab.org/nlab/show/cellular+homology). It says: “On representative singular chains the morphism iₙ acts as the identity”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §2.2, Cellular Homology](https://pi.math.cornell.edu/~hatcher/AT/ATch2.pdf)

### Defining cellular chains by relative homology makes cellular maps act functorially

**Remember:** The cellular chain group Cₙ(X) is Hₙ(Xⁿ, Xⁿ⁻¹), with boundary composing the connecting map to Hₙ₋₁(Xⁿ⁻¹) and the pair map into Cₙ₋₁(X).

*True by definition. Confidence: medium.* MSC 55N10 (Singular homology and cohomology theory), 55U05. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The cellular chain group Cₙ(X) of a CW complex X is Hₙ(Xⁿ, Xⁿ⁻¹), the homology of each skeleton relative to the one below. Its boundary is the connecting map into Hₙ₋₁(Xⁿ⁻¹) followed by the map into Cₙ₋₁(X), so every ingredient is a natural map of pairs of skeleta (our own).

**Problem.** A cellular map, one that sends each skeleton into the matching skeleton, induces a chain map of cellular chain complexes. This rule respects composition and identities.

**How the definition helps.** A cellular map sends each pair (Xⁿ, Xⁿ⁻¹) into the matching pair, so it acts on each Cₙ (our own). Both boundary maps are natural, so this action commutes with the boundary, and relative homology respects composition and identities (our own).

**Wikipedia:** [Cellular homology](https://en.wikipedia.org/wiki/Cellular_homology). It says: “Cellular homology is a functor from the category of CW complexes with cellular maps”

**Sources:** none listed.

### Defining the Euler characteristic by Betti numbers makes it invariant

**Remember:** The Euler characteristic of a finite CW complex X is ∑ₙ (−1)ⁿ bₙ, where the Betti number bₙ = dim Hₙ(X; ℚ) counts n-dimensional holes.

*Makes the theorem clean to state or prove.* MSC 55N10 (Singular homology and cohomology theory), 57Q05. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Euler characteristic of a finite CW complex X is ∑ₙ (−1)ⁿ bₙ, where the Betti number bₙ = dim Hₙ(X; ℚ) counts the n-dimensional holes. Betti numbers depend only on the space, not on how it is cut into cells (our own).

**Problem.** Every bounded three-dimensional convex polyhedron has V − E + F = 2.

**How the definition helps.** The surface of a convex polyhedron is homeomorphic to S², whose Betti numbers b₀ = b₂ = 1 and b₁ = 0 give 2. The Euler–Poincaré formula equates this sum with the cell count V − E + F of the surface (our own).

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “any convex polyhedron is homeomorphic to the three-dimensional ball, so its surface is homeomorphic (hence homotopy equivalent) to the two-dimensional sphere, which has Euler characteristic 2. This explains why the surface of a convex polyhedron has Euler characteristic 2.”

**Sources:** none listed.

### Good pairs make the homology of a quotient equal to relative homology

**Remember:** A pair (X, A) is good when A is a nonempty closed subspace of X that is a deformation retract of some neighborhood in X.

*Rules out counterexamples. Confidence: medium.* MSC 55N10 (Singular homology and cohomology theory), 55P05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A pair (X, A) is good when A is a nonempty closed subspace with a neighborhood that slides continuously onto A, that is, has A as a deformation retract.

**Problem.** For a good pair, the reduced homology of the quotient X/A equals the relative homology Hₙ(X, A). With the disk and its boundary sphere, this gives the homology of all spheres by induction.

**How the definition helps.** A neighborhood that slides onto A lets excision identify Hₙ(X, A) with the reduced homology of X/A (our own). In \[0, 1\], the closed set A = {0} ∪ {1/n ∣ n ≥ 1} has no such neighborhood (our own). Each neighborhood contains an interval from 0 to some 1/n, which cannot slide into the totally disconnected A (our own). The quotient \[0, 1\]/A is the Hawaiian earring, whose first homology is uncountable, while the relative group is countable (our own).

**Wikipedia:** [Relative homology](https://en.wikipedia.org/wiki/Relative_homology). It says: “In the case that A is a subspace of X fulfilling the mild regularity condition that there exists a neighborhood of A that has A as a deformation retract, then the group H̃ₙ(X/A) is isomorphic to Hₙ(X,A).”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Homology groups, not Betti numbers, give invariants of maps

**Remember:** Singular homology Hₙ(X) is n-cycles modulo boundaries, and a continuous map f acts on it as a homomorphism by composing each simplex with f.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N10 (Singular homology and cohomology theory), 55N40. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The integral singular homology group Hₙ(X) is the group of n-cycles modulo boundaries. A continuous map f acts on it by composing each simplex with f. So homology gives a homomorphism for each map, not only a number for each space (our own).

**Problem.** Integral homology takes continuous maps to homomorphisms and preserves identities and composition. Consequently, for n ≥ 2 the disk Dⁿ has no retraction onto Sⁿ⁻¹ (our own).

**How the definition helps.** Composition respects faces, identities and composites, so the induced maps are functorial (our own). A retraction of Dⁿ onto Sⁿ⁻¹ would factor the identity of Hₙ₋₁(Sⁿ⁻¹) ≅ ℤ through Hₙ₋₁(Dⁿ) = 0 (our own).

**nLab:** [decategorification](https://ncatlab.org/nlab/show/decategorification). It says: “Noether noted that if we work with homology groups rather than Betti numbers, we can solve more problems, because we obtain invariants not only of spaces, but also of maps.”

**Sources:**

- [J. Baez, This Week's Finds in Mathematical Physics (Week 121), 1998](https://math.ucr.edu/home/baez/week121.html)

### Reduced homology gives the point no homology, so wedge sums split

**Remember:** Reduced singular homology H̃•(X) appends ℤ to singular chains in degree −1, mapping every 0-chain to the sum of its coefficients.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** Reduced singular homology H̃•(X) is the homology of the singular chain complex with ℤ added in degree −1, where each 0-chain maps to the sum of its coefficients. This removes the one ℤ that a point gives in degree zero, so a point has zero reduced homology.

**Problem.** Contractible spaces have zero reduced homology in every degree. A wedge of well-pointed spaces has reduced homology equal to the direct sum of the reduced homologies of its summands.

**How the definition helps.** A point has zero reduced homology, and homotopy invariance passes this to every contractible space (our own). For well-pointed spaces, whose base point inclusions are cofibrations, the reduced homology wedge theorem gives the direct sum in every degree (our own).

**nLab:** [reduced homology](https://ncatlab.org/nlab/show/reduced+homology). It says: “For some applications, though, it is convenient to divide out that contribution such as to have the homology of the point be entirely trivial.”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press (2002), Corollary 2.25](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The first cohomology group of a path-connected space is the group of homomorphisms out of its fundamental group

**Remember:** Singular n-cochains map singular n-simplices to G, δφ sums alternating face values, and Hⁿ(X; G) is cocycles modulo coboundaries.

*True by definition.* MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be an abelian group. A singular n-simplex of a space X is a continuous map from the n-simplex Δⁿ to X. A singular n-cochain is any function from the singular n-simplices to G; it need not be continuous. The coboundary δφ of an n-cochain φ takes a simplex to the alternating sum of the values of φ on its faces. Then δδ = 0. The cohomology group Hⁿ(X; G) is the cocycles, the φ with δφ = 0, modulo the coboundaries δψ. A map f : X → Y sends φ to σ ↦ φ(f ∘ σ), so it induces f<sup>\*</sup> : Hⁿ(Y; G) → Hⁿ(X; G) in the opposite direction.

**Problem.** For a path-connected space X with base point x₀, H¹(X; G) ≅ Hom(π₁(X, x₀), G), the group of homomorphisms from the fundamental group to G. So H¹(S¹; ℤ) ≅ ℤ, H¹(ℝP²; ℤ) = 0 and H¹(ℝP²; ℤ/2) ≅ ℤ/2. Also H¹(X; ℤ) has no elements of finite order.

**How the definition helps.** A 1-cochain is a function φ on paths. The cocycle condition on 2-simplices makes φ additive on composite paths and equal on paths that are homotopic with fixed end points. So φ gives a homomorphism on loops at x₀. A coboundary δψ takes the value ψ(end) − ψ(start) on a path, so it is 0 on loops. If φ is 0 on all loops, then ψ(x) = φ(a path from x₀ to x) is well defined and φ = δψ. Each homomorphism extends to a cocycle once a path from x₀ to each point is chosen (our own account of the proof). The work is small. The usual proof uses H¹(X; G) ≅ Hom(H₁(X), G) and the Hurewicz theorem that H₁(X) is π₁ made abelian. The quoted article states the result for connected CW complexes.

**Wikipedia:** [Cohomology](https://en.wikipedia.org/wiki/Cohomology). It says: “(Equivalently, an i-cochain on X can be identified with a function from the set of singular i-simplices in X to A.) … For X connected, it follows that H¹(X,A) is isomorphic to Hom(π₁(X),A), where π₁(X) is the fundamental group of X.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The homology of a mapping telescope is the direct limit of the homology groups

**Remember:** A mapping telescope glues Xᵢ × \[i, i + 1\] via (x, i + 1) ∼ (fᵢ(x), i + 1), while a direct limit equates group elements with a shared later image.

*True by definition. Confidence: medium.* MSC 55N10 (Singular homology and cohomology theory), 55P60. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let X₀ → X₁ → X₂ → … be a sequence of maps fᵢ : Xᵢ → Xᵢ₊₁. Its mapping telescope T is the disjoint union of the cylinders Xᵢ × \[i, i + 1\], with each point (x, i + 1) of the cylinder on Xᵢ identified with the point (fᵢ(x), i + 1) of the next cylinder. The direct limit of a sequence of abelian groups G₀ → G₁ → … consists of the elements of all the Gᵢ, where two elements are equal when they have the same image in some later group.

**Problem.** For every sequence of spaces and maps and every k, the singular homology group Hₖ(T) is the direct limit of the sequence Hₖ(X₀) → Hₖ(X₁) → …. For example, let every Xᵢ be the sphere Sⁿ with n ≥ 1, and let every fᵢ be a map of degree p ≥ 2. Then Hₙ(T) ≅ ℤ\[1/p\], the group of rational numbers whose denominator is a power of p, and the other homology groups of T are those of a point.

**How the definition helps.** The telescope is an increasing union of simple pieces. Let Tₘ be the part of T at heights at most m. It deformation retracts onto its last end, a copy of Xₘ, by sliding along the cylinders. Under these retractions the inclusion of Tₘ in Tₘ₊₁ becomes the map fₘ. So Hₖ(Tₘ) ≅ Hₖ(Xₘ). The interiors of the Tₘ are open sets that increase and cover T, so every compact subset of T lies in some Tₘ. A singular chain lies in a compact subset, so Hₖ(T) is the direct limit of the groups Hₖ(Tₘ) (our own account, after Hatcher). This last step carries the work. In the example a map of degree p induces multiplication by p on Hₙ(Sⁿ) ≅ ℤ. The direct limit of ℤ → ℤ → …, each map multiplication by p, is ℤ\[1/p\].

**Wikipedia:** [Mapping cylinder](https://en.wikipedia.org/wiki/Mapping_cylinder). It says: “The mapping telescope is a sequence of mapping cylinders, joined end-to-end.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The Mayer–Vietoris sequence computes the homology of the Klein bottle from two Möbius bands

**Remember:** When interiors of A and B cover X, the Mayer–Vietoris sequence maps Hₙ(A ∩ B) → Hₙ(A) ⊕ Hₙ(B) → Hₙ(X) → Hₙ₋₁(A ∩ B) via (i∗x, j∗x), k∗a − l∗b, and \[∂u\].

*True by definition.* MSC 55N10 (Singular homology and cohomology theory). arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let A and B be subspaces of a space X whose interiors cover X. Let i and j include A ∩ B in A and in B, and let k and l include A and B in X. The Mayer–Vietoris sequence is the sequence of singular homology groups, the homology built from continuous maps of simplices: … → Hₙ(A ∩ B) → Hₙ(A) ⊕ Hₙ(B) → Hₙ(X) → Hₙ₋₁(A ∩ B) → … → H₀(X) → 0. The first map is x ↦ (i<sub>\*</sub>x, j<sub>\*</sub>x), and the second is (a, b) ↦ k<sub>\*</sub>a − l<sub>\*</sub>b. The third map sends the class of a cycle u + v, with u a chain in A and v a chain in B, to the class of ∂u.

**Problem.** The Mayer–Vietoris sequence is exact: the image of each map is the kernel of the next. The Klein bottle K is the union of two Möbius bands A and B that overlap in an annulus around their common boundary circle. A, B and A ∩ B are each homotopy equivalent to a circle, and the sequence gives H₁(K) ≅ ℤ ⊕ ℤ/2 and H₂(K) = 0.

**How the definition helps.** The sequence is the long exact sequence of the short exact sequence of chain complexes 0 → C(A ∩ B) → C(A) ⊕ C(B) → C(A + B) → 0, so exactness is formal. Here C(A + B) holds the sums of a chain in A and a chain in B (our own account). The work is the theorem that C(A + B) and the singular chains of X have the same homology. Its proof cuts each simplex into small pieces, and it needs the interiors to cover X. For K, the map H₁(A ∩ B) → H₁(A) ⊕ H₁(B) is 1 ↦ (2, −2), because the boundary circle wraps twice around the core. It is injective, so H₂(K) = 0. The map on H₀ is injective, so H₁(K) is its cokernel ℤ ⊕ ℤ/2. Without the condition on interiors the sequence fails: for A one point of the circle and B its complement, it would give H₁(S¹) = 0 (our own).

**Wikipedia:** [Mayer–Vietoris sequence](https://en.wikipedia.org/wiki/Mayer%E2%80%93Vietoris_sequence). It says: “The central map α sends 1 to (2,−2) since the boundary circle of a Möbius band wraps twice around the core circle. In particular, α is injective, so the homology of dimension 2 also vanishes.”

**Sources:**

- [W. Mayer, Über abstrakte Topologie, Monatshefte für Mathematik und Physik 36 (1929) 1–42](https://doi.org/10.1007/BF02307601)
- [L. Vietoris, Über die Homologiegruppen der Vereinigung zweier Komplexe, Monatshefte für Mathematik und Physik 37 (1930) 159–162](https://doi.org/10.1007/BF01696765)

### With ℤ/2 coefficients, real projective n-space has homology ℤ/2 in every degree from 0 to n

**Remember:** Singular homology with coefficients Hₙ(X; G) is the homology of the tensor complex Cₙ(X) ⊗ G with boundary ∂ ⊗ id.

*True by definition.* MSC 55N10 (Singular homology and cohomology theory), 55U20. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A chain complex is a sequence of abelian groups Cₙ with maps ∂ : Cₙ → Cₙ₋₁ such that ∂∂ = 0. Its homology is the kernel of ∂ modulo the image of ∂. The singular chain group Cₙ(X) is the free abelian group on the continuous maps from the n-simplex to X. For an abelian group G, the homology with coefficients Hₙ(X; G) is the homology of the groups Cₙ(X) ⊗ G with the maps ∂ ⊗ id. In general Hₙ(X; G) is not Hₙ(X; ℤ) ⊗ G.

**Problem.** Let ℝPⁿ be the space of lines through the origin in ℝⁿ⁺¹. Then Hₖ(ℝPⁿ; ℤ/2) ≅ ℤ/2 for every k from 0 to n. The integral groups Hₖ(ℝPⁿ; ℤ) are less regular: ℤ for k = 0, ℤ/2 for odd k with 0 &lt; k &lt; n, ℤ for k = n when n is odd, and 0 otherwise.

**How the definition helps.** The coefficients enter before homology is taken, so they can kill boundary maps. ℝPⁿ is a CW complex, a space built by gluing cells, with one cell in each dimension from 0 to n. Its cellular chain complex has ℤ in each of these degrees. The boundary map out of degree k is multiplication by 1 + (−1)<sup>k</sup>: by 2 for even k and by 0 for odd k. Tensoring with ℤ/2 makes every boundary map 0, so each degree keeps ℤ/2. Over ℤ, multiplication by 2 leaves no cycles in even degrees and leaves ℤ/2 in odd degrees below n (our own account). The work is the theorem that the cellular chain complex tensored with G computes Hₖ(X; G). The universal coefficient theorem, Hₖ(X; G) ≅ Hₖ(X; ℤ) ⊗ G ⊕ Tor(Hₖ₋₁(X; ℤ), G), explains the difference. The torsion product Tor(ℤ/2, ℤ/2) ≅ ℤ/2 gives the classes in even degrees.

**Wikipedia:** [Real projective space](https://en.wikipedia.org/wiki/Real_projective_space). It says: “The cellular chain complex associated to the above CW structure has 1 cell in each dimension 0, ..., n. … In odd (resp. even) dimensions, this has degree 0 (resp. 2)”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Chiral symmetry makes one-dimensional gapped Hamiltonians loops of invertible matrices

**Remember:** On ℂⁿ ⊕ ℂⁿ, a Hermitian matrix H has chiral symmetry when S H S⁻¹ = −H for S = diag(1, −1), and is gapped when 0 is not an eigenvalue.

*True by definition.* MSC 55N15 (Topological K-theory), 81Q10. arXiv math-ph, cond-mat.mes-hall. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hermitian matrix H on ℂⁿ ⊕ ℂⁿ has chiral symmetry if S H S⁻¹ = −H for S = diag(1, −1), that is, if its diagonal blocks vanish. Its off-diagonal blocks are then h and h\*. The matrix H is gapped if 0 is not an eigenvalue of H.

**Problem.** Gapped chiral Bloch Hamiltonians k ↦ H(k) over the circle are classified, up to gapped chiral deformation, by the winding number of det h(k) around 0. So the phases form ℤ.

**How the definition helps.** Anticommuting with S kills the diagonal blocks, and H² = diag(h\*h, hh\*), so gapped chiral families are exactly loops in GL<sub>n</sub>(ℂ). The group GL<sub>n</sub>(ℂ) is connected with abelian fundamental group ℤ, detected by det, so free homotopy classes of loops are winding numbers (our own). The work moves into the stable statement K¹(S¹) ≅ ℤ and into the count of edge states, which is the Toeplitz index theorem.

**nLab:** [Su-Schrieffer-Heeger model](https://ncatlab.org/nlab/show/Su-Schrieffer-Heeger+model). It says: “has a non-trivial homotopy class and hence describes a topological insulator phase, namely it has Hopf degree ("winding number") equal to ±1 (depending on conventions)”

**Sources:** none listed.

### Defining reduced K-theory as a kernel makes it a direct summand

**Remember:** Reduced complex K-theory K̃(X) of a based compact Hausdorff space X is the kernel of restriction K(X) → K(point) ≅ ℤ to the base point.

*True by definition.* MSC 55N15 (Topological K-theory). arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a based compact Hausdorff space X, reduced complex K-theory K̃(X) is the kernel of restriction to the base point, K(X) → K(point) ≅ ℤ. Pulling back along the constant map from X to the point splits this restriction.

**Problem.** For a based compact Hausdorff space X, K(X) ≅ K̃(X) ⊕ ℤ.

**How the definition helps.** A restriction with a right inverse is onto, and its kernel is a direct summand. The constant map gives that right inverse, because the base point followed by the constant map is the identity of the point (our own).

**nLab:** [topological K-theory](https://ncatlab.org/nlab/show/topological+K-theory). It says: “The kernel of this map is called the reduced K-theory group”

**Sources:** none listed.

### Defining Â through the KO orientation makes it even in dimensions 8k+4

**Remember:** For 4 dividing n, the Â-genus of a closed spin n-manifold is the complexification in πₙKU ≅ ℤ of its image in πₙKO under the ring spectrum map MSpin → KO.

*True by definition.* MSC 55N15 (Topological K-theory), 57R15, 58J20. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Atiyah–Bott–Shapiro orientation is a map of ring spectra MSpin → KO from spin bordism to real K-theory. It sends a closed spin n-manifold M to a class \[M\] in πₙKO. Define the Â-genus of M as the image of \[M\] in πₙKU ≅ ℤ under complexification, for n divisible by 4.

**Problem.** The Â-genus of a closed spin manifold of dimension 8k+4 is an even integer. In dimension 4 the signature is −8 times Â, so 16 divides the signature (Rokhlin's theorem).

**How the definition helps.** In degree 8k+4, π₈ₖ₊₄KO ≅ ℤ and complexification π₈ₖ₊₄KO → π₈ₖ₊₄KU ≅ ℤ is multiplication by 2, so the image is even (our own). The work moves into Bott periodicity, which gives these homotopy groups and this map. It also moves into showing that the homotopy image equals the characteristic number ⟨Â(M), \[M\]⟩, a Riemann–Roch statement for the orientation (our own).

**nLab:** [A-hat genus](https://ncatlab.org/nlab/show/A-hat+genus). It says: “More abstractly, there is the universal orientation in generalized cohomology of KO over spin structure, known as the Atiyah-Bott-Shapiro orientation, which is a homomorphism of E-∞ rings of the form MSpin ⟶ KO”

**Wikipedia:** [Rokhlin's theorem](https://en.wikipedia.org/wiki/Rokhlin%27s_theorem). It says: “If X is a smooth compact spin manifold of dimension divisible by 4 then the Â genus is an integer, and is even if the dimension of X is 4 mod 8.”

**Sources:**

- [Michael F. Atiyah, Raoul Bott and Arnold Shapiro, Clifford modules, Topology 3 (1964) 3–38](https://doi.org/10.1016/0040-9383(64)90003-5)

### Karoubi's Clifford-module K-theory makes real Bott periodicity follow from Clifford periodicity

**Remember:** Karoubi's degree −n group of X is π₀ of the K-theory-spectra homotopy fiber restricting Cℓₙ₊₁- to Cℓₙ-module bundles, with Cℓₙ real on n anticommuting generators squaring to +1.

*True by definition. Confidence: medium.* MSC 55N15 (Topological K-theory), 15A66. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Let Cℓₙ be the real Clifford algebra on n anticommuting generators with square +1. Karoubi’s degree −n group of X is built only from restricting Cℓₙ₊₁-module bundles on X to Cℓₙ-module bundles. Precisely, it is π₀ of the homotopy fiber of this restriction on topological K-theory spectra (our own).

**Problem.** Real topological K-theory of compact Hausdorff spaces repeats every eight degrees.

**How the definition helps.** Cℓₙ₊₈ is the 16 × 16 matrix algebra over Cℓₙ, so it gives the same module bundles up to Morita equivalence, compatibly with restriction. Thus the groups in degrees −n and −n − 8 agree (our own). Karoubi’s comparison theorem identifies these groups with real topological K-theory (our own).

**nLab:** [Karoubi K-theory](https://ncatlab.org/nlab/show/Karoubi+K-theory). It says: “The sequence is periodic up to Morita equivalence”

**Sources:**

- [Max Karoubi, K-Theory: An Introduction (Springer, 1978).](https://doi.org/10.1007/978-3-540-79890-3)

### Over a compact Hausdorff base, K-theory classes are stable classes of bundles

**Remember:** The topological K-theory K(X) of a compact Hausdorff space X is the Grothendieck group of vector bundles under direct sum, with elements \[E\] − \[F\].

*Rules out counterexamples. Confidence: medium.* MSC 55N15 (Topological K-theory), 55R50. arXiv math.KT, math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The topological K-theory K(X) of a compact Hausdorff space X is the Grothendieck group of vector bundles on X under direct sum. Its elements are formal differences \[E\] − \[F\] of isomorphism classes of bundles.

**Problem.** For a compact Hausdorff space X, every element of K(X) is a formal difference \[E\] − \[trivial bundle\]. Two bundles have the same class in K(X) exactly when they are stably equivalent, that is, isomorphic after adding the same trivial bundle to each.

**How the definition helps.** Over a compact Hausdorff base every bundle F has a complement G with F ⊕ G trivial (our own). Adding G to both terms turns \[E\] − \[F\] into \[E ⊕ G\] − \[trivial\] (our own). Equality in the Grothendieck group means isomorphism after adding a common bundle, and that bundle's complement makes the added bundle trivial (our own). On the noncompact discrete space ℕ, a bundle with fibre rank n at n has no complement, so the statement fails (our own).

**nLab:** [topological K-theory](https://ncatlab.org/nlab/show/topological+K-theory). It says: “For the most part below we will invoke the assumption that the base topological space X is a compact Hausdorff space. Because then the following statement holds, which is crucial in some places:”

**Sources:**

- [Allen Hatcher, Vector Bundles and K-Theory (online book), Chapter 1](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html)

### Representing K-theory by maps to ℤ × BU makes it homotopy invariant

**Remember:** For a compact Hausdorff space X, K⁰(X) is the set of homotopy classes of maps X → ℤ × BU, with pullback along f : Y → X given by composing with f.

*True by definition. Confidence: medium.* MSC 55N15 (Topological K-theory), 55R50. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a compact Hausdorff space X, K⁰(X) is the set of homotopy classes of maps from X to ℤ × BU, the space that classifies complex bundles up to adding trivial ones. Pulling a class back along f : Y → X is composing its map with f.

**Problem.** Homotopic maps f, g : Y → X between compact Hausdorff spaces induce the same pullback map K⁰(X) → K⁰(Y).

**How the definition helps.** A homotopy from f to g, composed with a map c : X → ℤ × BU, is a homotopy from c∘f to c∘g (our own). So f and g pull back every class to the same class (our own). Representability identifies these homotopy classes with bundle K-theory.

**nLab:** [topological K-theory](https://ncatlab.org/nlab/show/topological+K-theory). It says: “by homotopy classes of continuous functions into the classifying spaces BO × ℤ and BU × ℤ, respectively”

**Sources:** none listed.

### Representing reduced K-theory by based maps makes it split over wedges

**Remember:** For a based finite CW complex X, reduced complex K-theory K̃(X) is based homotopy classes of maps X → ℤ × BU sending the base point to 0, with pointwise group operation.

*True by definition. Confidence: medium.* MSC 55N15 (Topological K-theory). arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a based finite CW complex X, reduced complex K-theory K̃(X) is the group of based homotopy classes of maps X → ℤ × BU that send the base point to zero. The group operation is pointwise in ℤ × BU.

**Problem.** The wedge X ∨ Y joins two based spaces at their base points. Its reduced K-group is the direct sum K̃(X) ⊕ K̃(Y).

**How the definition helps.** A based map or based homotopy out of X ∨ Y is exactly a pair of them out of X and Y (our own). The operation is pointwise, so this bijection is a group isomorphism (our own). That this mapping model agrees with the bundle model is a separate theorem (our own).

**nLab:** [topological K-theory](https://ncatlab.org/nlab/show/topological+K-theory). It says: “Then there is an isomorphism K̃(X ∨ Y) ≃ K̃(X) ⊕ K̃(Y)”

**Sources:** none listed.

### Flat differential classes are homotopy invariant

**Remember:** A differential cohomology class x on a smooth manifold refines an integral cohomology class by a closed curvature form R(x), and x is flat when R(x) = 0.

*Rules out counterexamples.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 53C08. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A differential cohomology class x on a smooth manifold refines an integral cohomology class by a closed differential form R(x), called its curvature. The class is flat when R(x) = 0.

**Problem.** Smoothly homotopic maps give the same pullback on flat differential classes. They can give different pullbacks on classes with nonzero curvature.

**How the definition helps.** For a smooth homotopy H from f₀ to f₁, the difference f₁\*x − f₀\*x comes from the integral of H\*R(x) along the interval (our own). For a flat class that integral is zero, so the two pullbacks agree (our own). In degree one, classes are smooth functions to ℝ/ℤ, with curvature their derivative (our own). The function t ↦ t mod ℤ on ℝ is not flat, and its pullbacks along the homotopic constant maps to 0 and to ½ differ (our own).

**nLab:** [differential cohomology](https://ncatlab.org/nlab/show/differential+cohomology). It says: “(i.e. flat cohomology) is a homotopy invariant functor.”

**Sources:**

- [Hopkins and Singer, Quadratic functions in geometry, topology, and M-theory, §4 and Appendix D](https://doi.org/10.4310/jdg/1143642908)
- [Bunke, Nikolaus and Völkl, Differential cohomology theories as sheaves of spectra](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/BNV.pdf)

### Generalized cohomology drops only the dimension axiom

**Remember:** A generalized cohomology theory is a functor satisfying the Eilenberg–Steenrod axioms of homotopy invariance, exactness, and excision without the dimension axiom.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 55N40. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A generalized cohomology theory is a functor that satisfies the Eilenberg–Steenrod axioms of homotopy invariance, exactness and excision, but not the dimension axiom. So the cohomology of a point may be non-zero in degrees other than 0.

**Problem.** Every spectrum gives a generalized cohomology theory, for example K-theory and cobordism. Conversely, by Brown representability, every additive generalized cohomology theory on CW complexes comes from a spectrum.

**How the definition helps.** A spectrum gives suspension isomorphisms and exact cofiber sequences, but nothing forces its coefficients to vanish outside degree 0 (our own). Conversely, Brown representability gives a representing space in each degree for an additive theory on pointed CW complexes, and suspension links them into a spectrum (our own).

**nLab:** [Whitehead-generalized cohomology](https://ncatlab.org/nlab/show/Whitehead-generalized+cohomology), [Brown representability theorem](https://ncatlab.org/nlab/show/Brown+representability+theorem). It says: “This entry here is concerned with the generalization obtained from the Eilenberg-Steenrod axioms by just discarding the dimension axiom.”

**Sources:**

- [George W. Whitehead, Generalized homology theories, Trans. Amer. Math. Soc. 102 (1962) 227–283](https://doi.org/10.1090/s0002-9947-1962-0137117-6)
- [Edgar H. Brown, Cohomology theories, Annals of Mathematics 75 (1962) 467–484](https://doi.org/10.2307/1970209)

### Suspension-defined connecting maps make cohomology exact in all degrees

**Remember:** A reduced cohomology theory is a contravariant graded functor to abelian groups taking coproducts to products, middle-exact on cofibers, with natural Hⁿ(X) ≅ Hⁿ⁺¹(ΣX) → Hⁿ⁺¹(Z).

*True by definition. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 55U35. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A reduced cohomology theory is a graded contravariant functor to abelian groups that sends coproducts to products. It sends each cofiber sequence X → Y → Z to a sequence that is exact in the middle. It has natural suspension isomorphisms Hⁿ(X) ≅ Hⁿ⁺¹(ΣX), and the connecting map is this isomorphism followed by pullback along Z → ΣX.

**Problem.** In a pointed ∞-category with finite colimits, a reduced cohomology theory sends each cofiber sequence X → Y → Z to a long exact sequence. Its connecting map from Hⁿ(X) to Hⁿ⁺¹(Z) is the suspension isomorphism followed by pullback along Z → ΣX.

**How the definition helps.** Each consecutive triple of X → Y → Z → ΣX → ΣY → ⋯ is a cofiber sequence, so middle exactness holds at every term (our own). The suspension isomorphisms turn the maps out of the groups of ΣX into the connecting maps, so the pieces join into one long exact sequence.

**nLab:** [Whitehead-generalized cohomology](https://ncatlab.org/nlab/show/Whitehead-generalized+cohomology). It says: “using that σ is by definition an isomorphism.”

**Sources:** none listed.

### The wedge axiom extends uniqueness of cohomology theories to infinite complexes

**Remember:** A reduced cohomology theory satisfies the wedge axiom when restriction gives Ẽⁿ(∨ᵢ Xᵢ) ≅ ∏ᵢ Ẽⁿ(Xᵢ) for every family of pointed CW complexes Xᵢ and every degree n.

*Rules out counterexamples. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 55N40. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A reduced cohomology theory satisfies the wedge axiom if, for every family of pointed CW complexes Xᵢ and every degree n, restriction gives Ẽⁿ(∨ᵢ Xᵢ) ≅ ∏ᵢ Ẽⁿ(Xᵢ). So its value on an infinite wedge of spheres is fixed by its value on each sphere.

**Problem.** Suppose a suspension-compatible natural transformation between reduced additive cohomology theories is an isomorphism on S⁰ in every degree. It is then an isomorphism on every pointed CW complex.

**How the definition helps.** The wedge axiom extends the finite comparison to infinite wedges of spheres and to the telescope of the skeleta (our own). The comparison theorem then gives an isomorphism on every CW complex. Without the axiom it fails: H\*(−; ℤ) ⊗ ℚ agrees with rational cohomology on S⁰ but not on an infinite wedge of circles (our own).

**nLab:** [Whitehead-generalized cohomology](https://ncatlab.org/nlab/show/Whitehead-generalized+cohomology), [wedge axiom](https://ncatlab.org/nlab/show/wedge+axiom). It says: “Then φ(X): E(X) → F(X) is an isomorphism for X any CW-complex with a finite number of cells. If both E and F satisfy the wedge axiom, then φ(X) is an isomorphism for X any CW-complex, not necessarily finite.”

**Sources:**

- [John Milnor, On axiomatic homology theory, Pacific Journal of Mathematics 12 (1962) 337–341](https://doi.org/10.2140/pjm.1962.12.337)
- [Samuel Eilenberg, Norman Steenrod, Foundations of Algebraic Topology, Princeton University Press (1952), section III.10 (uniqueness for ordinary theories on finite complexes)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/eilestee.pdf)

### Ω-spectrum cohomology has natural suspension isomorphisms by adjunction

**Remember:** An Ω-spectrum is pointed spaces Eₙ with weak equivalences Eₙ → ΩEₙ₊₁, and its degree-n cohomology of a pointed CW complex X is pointed homotopy classes of maps X → Eₙ.

*True by definition.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 55P42. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An Ω-spectrum is a sequence of pointed spaces Eₙ with weak equivalences Eₙ → ΩEₙ₊₁ to the loop space of the next one. Its degree n cohomology of a pointed CW complex X is the set of pointed homotopy classes of maps X → Eₙ.

**Problem.** For an Ω-spectrum, the degree n cohomology of X is naturally isomorphic to the degree n + 1 cohomology of its reduced suspension.

**How the definition helps.** Suspension–loop adjunction turns pointed maps ΣX → Eₙ₊₁ into pointed maps X → ΩEₙ₊₁, also on homotopy classes (our own). Since X is a CW complex, the weak equivalence Eₙ → ΩEₙ₊₁ gives a bijection on these classes, naturally in X (our own).

**nLab:** [Whitehead-generalized cohomology](https://ncatlab.org/nlab/show/Whitehead-generalized+cohomology). It says: “In (Whitehead 62) it was observed that every spectrum induces a generalized homology theory. The Brown representability theorem (Brown 62) asserts that every generalized (co)homology arises this way”

**Wikipedia:** [Spectrum (topology)](https://en.wikipedia.org/wiki/Spectrum_%28topology%29). It says: “An Ω-spectrum is a spectrum such that the adjoint of the structure map (i.e., the map Xₙ → ΩXₙ₊₁) is a weak equivalence.”

**Sources:**

- [E. H. Brown, Cohomology theories, Annals of Mathematics 75 (1962) 467–484](https://doi.org/10.2307/1970209)

### Complex orientations of a ring spectrum are exactly ring maps from MU

**Remember:** A complex orientation of a homotopy commutative ring spectrum E is a class x ∈ Ẽ²(ℂℙ∞) restricting on ℂℙ¹ to the suspended unit.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55P43. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A complex orientation of a homotopy commutative ring spectrum E is a class x ∈ Ẽ²(ℂℙ∞) whose restriction to ℂℙ¹ is the suspended unit. It serves as a universal first Chern class for E (our own).

**Problem.** For a homotopy commutative ring spectrum E, complex orientations of E correspond bijectively to homotopy ring maps MU → E. Here MU is the complex cobordism spectrum.

**How the definition helps.** MU carries a universal orientation, and a ring map MU → E sends it to an orientation of E (our own). Conversely, an orientation gives compatible multiplicative Thom classes, which the universal property of MU assembles into a ring map (our own).

**nLab:** [complex oriented cohomology theory](https://ncatlab.org/nlab/show/complex+oriented+cohomology+theory). It says: “For E a homotopy commutative ring spectrum, there is a bijection between complex orientations of E-cohomology and homotopy commutative ring spectrum-homomorphisms MU ⟶ E out of MU.”

**Wikipedia:** [Complex cobordism](https://en.wikipedia.org/wiki/Complex_cobordism). It says: “A complex orientation on an associative commutative ring spectrum E is an element x in E²(ℂℙ∞) whose restriction to E²(ℂℙ¹) is 1, if the latter ring is identified with the coefficient ring of E.”

**Sources:**

- [D. Quillen, On the formal group laws of unoriented and complex cobordism theory, Bulletin of the American Mathematical Society 75 (1969) 1293–1298](https://doi.org/10.1090/s0002-9904-1969-12401-8)

### Defining bordism by the Thom spectrum makes its long exact sequence automatic

**Remember:** Degree-n oriented bordism of a CW pair (X, A) is the stable homotopy group πₙ(MSO ∧ Σ∞(X₊/A₊)), with MSO the oriented Thom spectrum and plus adding base points.

*True by definition. Confidence: medium.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 57R75. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a CW pair (X, A), oriented bordism in degree n is the stable homotopy group πₙ(MSO ∧ Σ∞(X₊/A₊)). Here MSO is the oriented Thom spectrum, and the plus signs add base points.

**Problem.** For a CW pair (X, A), oriented bordism has a long exact sequence of the pair.

**How the definition helps.** Smashing the cofiber sequence A₊ → X₊ → X₊/A₊ with MSO gives a cofiber sequence of spectra, and its homotopy groups form a long exact sequence (our own). The Pontryagin–Thom theorem identifies this construction with geometric oriented bordism (our own).

**nLab:** [bordism homology theory](https://ncatlab.org/nlab/show/bordism+homology+theory). It says: “A generalized homology theory represented by a Thom spectrum.”

**Sources:**

- [M. F. Atiyah, Bordism and Cobordism (1961), pp. 200–208](https://doi.org/10.1017/S0305004100035064)
- [René Thom, Quelques propriétés globales des variétés différentiables (1954), pp. 17–86](https://doi.org/10.1007/BF02566923)

### Defining the Todd genus through complex K-theory makes it an integer

**Remember:** The Todd genus of a closed stably almost complex 2n-manifold is the image of its cobordism class in π₂ₙKU ≅ ℤ under the Conner–Floyd ring spectrum map MU → KU.

*True by definition.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 57R77, 19L41. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Conner–Floyd orientation is a map of ring spectra MU → KU from complex cobordism to complex K-theory. Define the Todd genus of a closed stably almost complex 2n-manifold as the image of its cobordism class in π₂ₙ KU ≅ ℤ.

**Problem.** For every closed stably almost complex manifold M, the Todd genus ⟨Td(M), \[M\]⟩, a rational combination of Chern numbers, is an integer.

**How the definition helps.** In this definition the value lies in π₂ₙKU ≅ ℤ, so integrality is free. The work moves into showing that this value equals ⟨Td(M), \[M\]⟩. That holds because the Chern character of the K-theory Thom class is the Todd class, under the Thom isomorphisms. The multiplicative formal group of K-theory, with exponential 1 − e⁻ᶻ, gives the Todd series z/(1 − e⁻ᶻ) (our own).

**nLab:** [rational Todd class is Chern character of Thom class](https://ncatlab.org/nlab/show/rational+Todd+class+is+Chern+character+of+Thom+class). It says: “In particular, on cohomology rings E• ≔ π•(E) ≔ Ẽ(S•) this composite of ring spectrum maps is the Todd genus on the complex cobordism ring”

**Sources:**

- [Pierre E. Conner and Edwin E. Floyd, The Relation of Cobordism to K-Theories, Lecture Notes in Mathematics 28, Springer (1966)](https://doi.org/10.1007/BFb0071091)

### Even ring spectra are always complex orientable, unlike KO

**Remember:** A ring spectrum E is even if πₖE = 0 for every odd k, and complex orientable if the unit class on ℂℙ¹ extends to E²(ℂℙ∞).

*Rules out counterexamples.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55N15. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A ring spectrum E is even if its homotopy groups πₖE vanish for every odd k. It is complex orientable if the unit class on ℂℙ¹ extends to a class in E²(ℂℙ∞).

**Problem.** Every even ring spectrum is complex orientable. Real K-theory KO, which has π₁KO = ℤ/2, is not complex orientable.

**How the definition helps.** ℂℙ∞ is built from ℂℙ¹ by cells of even dimension, and extending over a cell of dimension 2m meets an obstruction in π₂ₘ₋₃E (our own). This is an odd homotopy group, which is zero for even E (our own). Compatible extensions give an orientation on ℂℙ∞ (our own). For KO, the Hopf map that attaches the 4-cell sends the unit to the nonzero element of π₁KO (our own).

**nLab:** [complex oriented cohomology theory](https://ncatlab.org/nlab/show/complex+oriented+cohomology+theory). It says: “A sufficient condition for this is, evidently, that the reduced E-cohomology of all odd-dimensional spheres vanishes, hence, that the graded E-cohomology ring E• is trivial in odd degrees (an even cohomology theory).”

**Sources:** none listed.

### Landweber exactness says when tensoring complex cobordism gives a homology theory

**Remember:** A 1-dimensional commutative formal group law over graded R is Landweber exact when for each prime p, p on R and \[p\]F(x)'s pⁱ-coefficient vᵢ on R/(p, v₁, …, vᵢ₋₁) act injectively.

*Rules out counterexamples.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 14L05, 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A one-dimensional commutative formal group law F over a graded ring R is Landweber exact if certain multiplication maps are injective for every prime p. The maps are multiplication by p on R and by vᵢ on R/(p, v₁, …, vᵢ₋₁) for each i ≥ 1. Here vᵢ is the coefficient of x<sup>(pⁱ)</sup> in the p-series \[p\]F(x), the p-fold formal sum of x.

**Problem.** For Landweber exact F, the functor X ↦ MU∗(X) ⊗<sub>L</sub> R is a generalized homology theory represented by a spectrum. Here MU∗ is complex cobordism homology, and L = MU∗(point) is the Lazard ring, which acts on R through F.

**How the definition helps.** Landweber’s exact functor theorem says these injectivity tests make tensoring with R exact on MU-homology, so exact sequences of homology survive (our own). Brown representability then supplies the spectrum (our own). The additive law over ℤ fails, since its v₁ is 0 modulo p (our own).

**nLab:** [Landweber exact functor theorem](https://ncatlab.org/nlab/show/Landweber+exact+functor+theorem), [Landweber exactness](https://ncatlab.org/nlab/show/Landweber+exactness). It says: “Landweber exactness is a sufficient condition on R for E ≔ MU•(−) ⊗ L R to be indeed a generalized homology theory”

**Sources:**

- [Peter S. Landweber, Homological properties of comodules over MU∗(MU) and BP∗(BP), American Journal of Mathematics 98 (1976) 591–610](https://doi.org/10.2307/2373808)

### Morava K-theory has a graded field of coefficients, so Künneth always holds

**Remember:** At prime p and height n ≥ 1, Morava K-theory K(n) has coefficient ring 𝔽ₚ\[vₙ, vₙ⁻¹\] with \|vₙ\| = 2(pⁿ − 1), a graded field where every nonzero homogeneous element is invertible.

*True by definition.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Morava K-theory K(n), at a prime p and height n ≥ 1, has coefficients 𝔽ₚ\[vₙ, vₙ⁻¹\] with \|vₙ\| = 2(pⁿ − 1). This ring is a graded field: every nonzero homogeneous element is invertible, so every graded module over it is free (our own).

**Problem.** For all spaces X and Y, the K(n)-homology of X × Y is the tensor product over K(n)\* of the K(n)-homologies of X and Y.

**How the definition helps.** Free modules have no higher Tor groups, so the Künneth spectral sequence collapses to the tensor product given by the external product (our own).

**nLab:** [Morava K-theory](https://ncatlab.org/nlab/show/Morava+K-theory). It says: “This ring is a graded field in the sense that every graded module over it is free.”

**Wikipedia:** [Morava K-theory](https://en.wikipedia.org/wiki/Morava_K-theory). It says: “They have Künneth isomorphisms for arbitrary pairs of spaces: that is, for X and Y CW complexes, we have”

**Sources:**

- [D. C. Johnson, W. S. Wilson, BP operations and Morava's extraordinary K-theories, Mathematische Zeitschrift 144 (1975) 55–75](https://doi.org/10.1007/BF01214408)

### One class on ℂP∞ gives a formal group law

**Remember:** A complex orientation of a homotopy commutative ring spectrum E is a class x ∈ Ẽ²(ℂℙ∞) restricting to the suspended unit on ℂℙ¹, serving as first Chern class.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A complex orientation of a homotopy commutative ring spectrum E is a class x ∈ Ẽ²(ℂℙ∞) that restricts on ℂℙ¹ to the suspended unit. It acts as a first Chern class for E (our own).

**Problem.** Every complex oriented cohomology theory carries a formal group law, from the first Chern class of a tensor product of line bundles. For a homotopy commutative ring spectrum E, complex orientations correspond exactly to homotopy ring maps from the complex cobordism spectrum MU to E.

**How the definition helps.** With an orientation x, E\*(ℂℙ∞ × ℂℙ∞) is the ring of power series in the two copies x₁ and x₂ of x (our own). The class of the tensor product of the two universal line bundles is therefore a power series F(x₁, x₂) (our own). The laws of tensor product make F a formal group law (our own). The universal property of MU identifies orientations with homotopy ring maps from MU, so MU is the universal complex oriented theory.

**nLab:** [complex oriented cohomology theory](https://ncatlab.org/nlab/show/complex+oriented+cohomology+theory), [Milnor-Quillen theorem on MU](https://ncatlab.org/nlab/show/Milnor-Quillen+theorem+on+MU). It says: “For E a homotopy commutative ring spectrum, there is a bijection between complex orientations of E-cohomology and homotopy commutative ring spectrum-homomorphisms MU ⟶ E out of MU.”

**Sources:**

- [Daniel Quillen, On the formal group laws of unoriented and complex cobordism theory, Bulletin of the American Mathematical Society 75 (1969) 1293–1298](https://doi.org/10.1090/S0002-9904-1969-12401-8)

### p-typical formal group laws make BP a ring summand of p-local MU

**Remember:** Over a torsion-free ℤ₍ₚ₎-algebra R, a 1D commutative formal group law is p-typical when its logarithm over R ⊗ ℚ, converting it to addition, uses only pⁱ-th powers of x.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 14L05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Over a torsion-free ℤ₍ₚ₎-algebra R, the logarithm of a one-dimensional commutative formal group law is the power series over R ⊗ ℚ that turns the law into addition. The law is p-typical if its logarithm uses only the powers x<sup>(pⁱ)</sup>.

**Problem.** The p-local complex cobordism spectrum MU₍ₚ₎ has an idempotent ring map ε whose image BP has π\*BP = ℤ₍ₚ₎\[v₁, v₂, …\]. The formal group law of BP is the universal p-typical one, and MU₍ₚ₎ is a wedge of suspensions of BP.

**How the definition helps.** Cartier’s p-typification turns every such law into an isomorphic p-typical one and fixes p-typical laws (our own). So p-typification is an idempotent on the universal law, and Quillen realized it as an idempotent ring map ε of MU₍ₚ₎ (our own). Quillen’s splitting theorem then gives BP its polynomial coefficients, its universal p-typical law and the wedge decomposition (our own).

**nLab:** [Brown-Peterson spectrum](https://ncatlab.org/nlab/show/Brown-Peterson+spectrum). It says: “BP is related to p-typical formal groups as MU is to formal groups.”

**Wikipedia:** [Brown–Peterson cohomology](https://en.wikipedia.org/wiki/Brown%E2%80%93Peterson_cohomology). It says: “BP is the universal example of a complex oriented cohomology theory whose associated formal group law is p-typical.”

**Sources:**

- [D. Quillen, On the formal group laws of unoriented and complex cobordism theory, Bulletin of the American Mathematical Society 75 (1969) 1293–1298](https://doi.org/10.1090/s0002-9904-1969-12401-8)
- [E. H. Brown, F. P. Peterson, A spectrum whose ℤₚ cohomology is the algebra of reduced pth powers, Topology 5 (1966) 149–154](https://doi.org/10.1016/0040-9383(66)90015-2)

### Defining local systems by transport makes them representations of the fundamental group

**Remember:** A local system on X is a locally constant sheaf of finite-dimensional vector spaces, or if X has a universal cover, composable path-homotopy-invariant isomorphisms L<sub>x</sub> → L<sub>y</sub>.

*True by definition.* MSC 55N25 (Homology with local coefficients, equivariant cohomology), 14F35. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A local system on a space X is a locally constant sheaf of finite-dimensional vector spaces. On a space with a universal cover, it is the same as a vector space L<sub>x</sub> at each point x and an invertible linear map L<sub>x</sub> → L<sub>y</sub> for each path from x to y, called transport. Transport depends only on the path up to deformation with its endpoints fixed, and transport along two paths in a row is the composite of the two transports.

**Problem.** Let X be path-connected with a universal cover, and let x be a point of X. Then local systems of vector spaces over a field k on X correspond, up to isomorphism, to finite-dimensional k-linear representations of the fundamental group π<sub>1</sub>(X, x).

**How the definition helps.** A loop at x transports L<sub>x</sub> to itself, and by the two rules in the definition this gives a homomorphism from π<sub>1</sub>(X, x) to the invertible linear maps of L<sub>x</sub> (our own). Conversely, transport along any path from x identifies each L<sub>y</sub> with L<sub>x</sub>, so the representation fixes the local system (our own). The work is the theorem that locally constant sheaves are the same as these transport rules, which uses the universal cover.

**Wikipedia:** [Local system](https://en.wikipedia.org/wiki/Local_system). It says: “A local system of k-vector spaces on X is equivalent to a k-linear representation of π₁(X,x).”

**Sources:** none listed.

### On a locally connected space, the locally constant sheaves of sets are the sheaves of sections of covering spaces

**Remember:** The sections of a constant sheaf are the locally constant functions to a fixed set; a locally constant sheaf is of this form near every point.

*True by definition.* MSC 55N25 (Homology with local coefficients, equivariant cohomology), 54B40, 57M10. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sheaf of sets on a space X gives a set of sections for each open set, with restriction maps, such that sections that agree on overlaps glue in exactly one way. For a set A, the sections of the constant sheaf with value A over U are the locally constant functions U → A. A sheaf F is locally constant if every point has an open neighbourhood on which F is isomorphic to a constant sheaf.

**Problem.** Let X be a locally connected space. A covering space of X is a map p : E → X such that every point has an open neighbourhood U whose preimage is a disjoint union of open sets, each mapped homeomorphically onto U. The sheaf of continuous sections of a covering space is locally constant. Every locally constant sheaf of sets on X arises in this way, and this is an equivalence of categories. On the circle, the sections of the covering z ↦ z² form a locally constant sheaf that is not constant.

**How the definition helps.** The two definitions say the same thing near a point. Over U as above, the preimage is U × A for a discrete set A. A continuous section over an open V ⊆ U is a locally constant function V → A. So on U the sheaf of sections is the constant sheaf with value A. Conversely, a locally constant sheaf F gives the space of all its germs, where a germ at x is a section near x up to agreement near x. Over U this space is U × A, so it is a covering space, and its sheaf of sections is F (our own account of the proof). The work is this space of germs. The sheaf of z ↦ z² is not constant: a section over the whole circle would be a continuous square root of z, and there is none.

**Wikipedia:** [Local system](https://en.wikipedia.org/wiki/Local_system), [Constant sheaf](https://en.wikipedia.org/wiki/Constant_sheaf). It says: “If X is locally connected, the adjunction between the category of presheaves and bundles restricts to an equivalence between the category of locally constant sheaves and the category of covering spaces of X.”

**Sources:**

- [T. Szamuely, Galois Groups and Fundamental Groups, Cambridge University Press, 2009](https://doi.org/10.1017/CBO9780511627064)

### A sheaf that is constant with perfect stalks on the strata of a good stratification is equal to its double Verdier dual

**Remember:** On an open-ℝⁿ retract, a derived sheaf is constructible on locally finite locally closed strata with neighbourhood-retract stratum-union closures if constant on a perfect complex on each.

*Rules out counterexamples.* MSC 55N30 (Sheaf cohomology in algebraic topology), 32S60, 14F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Classically, a sheaf on X is constructible if X is a finite union of locally closed subsets on each of which it is locally constant. Lecture VII uses this derived version. Let X be a euclidean neighbourhood retract: a retract of an open subset of some ℝⁿ. Let A be in the derived category of sheaves of abelian groups on X. Suppose that X has a locally finite decomposition into locally closed subsets X<sub>i</sub>, the strata, such that the closure of each stratum is a union of strata and a neighbourhood retract. Suppose also that A restricted to each X<sub>i</sub> is the constant sheaf on a perfect complex, that is, on a bounded complex of finitely generated free abelian groups.

**Problem.** Let p: X → pt be the map to a point, ω<sub>X</sub> = p<sup>!</sup>ℤ the dualizing complex and D(A) = Hom(A, ω<sub>X</sub>) the Verdier dual, with the internal Hom. Every A as above is p-suave. So the natural map A → D(D(A)) is an isomorphism, and Hom(A, p<sup>!</sup>B) ≅ D(A) ⊗ p<sup>\*</sup>B for every complex of abelian groups B.

**How the definition helps.** An object is p-suave if it is a left adjoint in the 2-category of kernels, whose maps from X to Y are the objects of D(X × Y) (Lecture VI). Its right adjoint is D(A), and the right adjoint of D(A) is A again. The work is to show that A is p-suave, and this is formal. The constant sheaf is suave on a euclidean neighbourhood retract, suaveness is local and closed under exact triangles, and pushforward along a closed immersion keeps it. Smallest cases (our own). On a point the condition means perfect, and RHom(−, ℤ) is a duality on perfect complexes. On ℝ with strata {0} and ℝ∖{0}, with inclusions i and j: D(i<sub>\*</sub>ℤ) = i<sub>\*</sub>ℤ, and D exchanges j<sub>!</sub>ℤ\[1\] and j<sub>\*</sub>ℤ.

**Wikipedia:** [Constructible sheaf](https://en.wikipedia.org/wiki/Constructible_sheaf), [Verdier duality](https://en.wikipedia.org/wiki/Verdier_duality). It says: “a constructible sheaf is a sheaf of abelian groups over some topological space X, such that X is the union of a finite number of locally closed subsets on each of which the sheaf is a locally constant sheaf”

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “Let X be a euclidean neighborhood retract, and let A ∈ D(X) be such that there is a locally finite stratification of X into locally closed subsets X<sub>i</sub> ⊂ X whose closures X̄<sub>i</sub> ⊂ X are neighborhood retracts, and such that A\|<sub>X<sub>i</sub></sub> is a constant sheaf on a perfect complex of abelian groups. Then A is f-suave for f: X → ∗.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)

### Base change and the projection formula give the Künneth formula for cohomology with compact support

**Remember:** On finite-dimensional locally compact Hausdorff X, Y with A ∈ D(X), B ∈ D(Y), the compact-support Künneth formula is RΓ<sub>c</sub>(X × Y, p<sub>1</sub><sup>∗A</sup> ⊗ p<sub>2</sub><sup>∗B</sup>) ≅ RΓ<sub>c</sub>(X, A) ⊗ RΓ<sub>c</sub>(Y, B).

*True by definition. Confidence: medium.* MSC 55N30 (Sheaf cohomology in algebraic topology), 55U25. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let X and Y be finite-dimensional locally compact Hausdorff spaces. Let p<sub>1</sub> and p<sub>2</sub> be the projections of X × Y, and p<sub>X</sub> and p<sub>Y</sub> the maps from X and Y to a point. For A in D(X) and B in D(Y), derived categories of sheaves of abelian groups, the exterior tensor product is A ⊠ B = p<sub>1</sub><sup>\*</sup>A ⊗ p<sub>2</sub><sup>\*</sup>B in D(X × Y). Write RΓ<sub>c</sub>(X, A) for the direct image with compact support of A along p<sub>X</sub>. The Künneth formula is the isomorphism RΓ<sub>c</sub>(X × Y, A ⊠ B) ≅ RΓ<sub>c</sub>(X, A) ⊗ RΓ<sub>c</sub>(Y, B), with the derived tensor product of complexes of abelian groups.

**Problem.** The Künneth formula holds for all such X, Y, A and B. For A = B = ℤ it computes Hᵏ<sub>c</sub>(X × Y; ℤ) from the groups Hⁱ<sub>c</sub>(X; ℤ) ⊗ Hʲ<sub>c</sub>(Y; ℤ) with i + j = k and from Tor groups. For compact X and Y it is the Künneth formula for ordinary cohomology.

**How the definition helps.** The proof uses only the rules for lower shriek. The map from X × Y to a point is p<sub>X</sub> ∘ p<sub>1</sub>. So the left side is RΓ<sub>c</sub> of X applied to (p<sub>1</sub>)<sub>!</sub>(p<sub>1</sub><sup>\*</sup>A ⊗ p<sub>2</sub><sup>\*</sup>B). The projection formula for p<sub>1</sub> makes this A ⊗ (p<sub>1</sub>)<sub>!</sub>p<sub>2</sub><sup>\*</sup>B. Base change for the square of X × Y, X, Y and the point gives (p<sub>1</sub>)<sub>!</sub>p<sub>2</sub><sup>\*</sup>B ≅ p<sub>X</sub><sup>\*</sup>RΓ<sub>c</sub>(Y, B). The projection formula for p<sub>X</sub> finishes. Scholze writes these steps for compact X and Y, with direct images; with lower shriek they work for all X and Y (our own). The work is in base change and the projection formula. Check on ℝᵐ × ℝⁿ: ℤ\[−m\] ⊗ ℤ\[−n\] = ℤ\[−m−n\]. Without compact supports the formula fails (our own): for the discrete space ℕ, H⁰(ℕ × ℕ; ℤ) holds all integer matrices, but the tensor square of H⁰(ℕ; ℤ) gives only the matrices of finite rank.

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “For proper X and Y, there is a natural isomorphism RΓ(X,ℤ) ⊗ RΓ(Y,ℤ) ≅ RΓ(X × Y,ℤ).”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)

### Base change reads the stalk of a direct image on the fibre, so a proper map with acyclic fibres preserves cohomology

**Remember:** For maps f: X → Y, g: Y′ → Y of finite-dimensional locally compact Hausdorff spaces with pullback projections f′, g′, base change is the natural isomorphism g<sup>∗f\_!</sup> ≅ f′\_!g′<sup>∗</sup>.

*True by definition. Confidence: medium.* MSC 55N30 (Sheaf cohomology in algebraic topology), 14F08. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let f: X → Y and g: Y′ → Y be continuous maps of finite-dimensional locally compact Hausdorff spaces. Let X′ = X ×<sub>Y</sub> Y′ be the fibre product, with projections f′: X′ → Y′ and g′: X′ → X. Base change is the natural isomorphism g<sup>\*</sup>f<sub>!</sub> ≅ f′<sub>!</sub>g′<sup>\*</sup> of functors on derived categories of sheaves of abelian groups, with f<sub>!</sub> the direct image with compact support. For a proper f, where f<sub>!</sub> = f<sub>\*</sub>, this is the proper base change theorem. When g is the inclusion of a point y, it says that the stalk of f<sub>!</sub>A at y is the cohomology with compact support of the fibre X<sub>y</sub> = f⁻¹(y).

**Problem.** Let f: X → Y be a proper map of such spaces. Suppose that every fibre has the cohomology of a point: H⁰(X<sub>y</sub>; ℤ) = ℤ and Hⁱ(X<sub>y</sub>; ℤ) = 0 for i &gt; 0. Then f<sup>\*</sup>: Hⁱ(Y; ℤ) → Hⁱ(X; ℤ) is an isomorphism for all i. This is the Vietoris–Begle theorem for sheaf cohomology. For the projection Y × \[0, 1\] → Y it gives the homotopy invariance of cohomology.

**How the definition helps.** Base change turns a question about the sheaf f<sub>\*</sub>ℤ into one question for each fibre. The unit map ℤ → f<sub>\*</sub>f<sup>\*</sup>ℤ on Y has stalk ℤ → RΓ(X<sub>y</sub>, ℤ) at y, and the condition says that this is an isomorphism. A map of complexes of sheaves that is an isomorphism on all stalks is an isomorphism. So ℤ ≅ f<sub>\*</sub>ℤ, and global sections over Y give the theorem (our own account of a classical proof). For Y × \[0, 1\] → Y, the two ends of the cylinder are sections of the projection, so they induce the same map on cohomology. The work is proper base change, which Scholze proves in Lecture VII. Properness is needed: for the inclusion j of ℝ∖{0} in ℝ, the stalk of j<sub>\*</sub>ℤ at 0 is ℤ², but the fibre is empty.

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems), [Vietoris–Begle mapping theorem](https://en.wikipedia.org/wiki/Vietoris%E2%80%93Begle_mapping_theorem). It says: “The proper base change theorem mentioned above has the following generalization: there is a quasi-isomorphism g<sup>\*</sup> Rf<sub>!</sub> ℱ → Rf′<sub>!</sub> g′<sup>\*</sup> ℱ.”

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “In fact, if one replaces f<sub>\*</sub> by f<sub>!</sub> in proper base change and the projection formula, they are true without the hypothesis that f is proper!”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)
- [B. Iversen, Cohomology of Sheaves, Universitext, Springer, 1986](https://doi.org/10.1007/978-3-642-82783-9)

### Borel–Moore homology is the dual of cohomology with compact support, by the adjunction between lower shriek and upper shriek

**Remember:** For p: X → pt on finite-dimensional locally compact Hausdorff X, Borel–Moore homology is p\_∗p<sup>!ℤ</sup>, with p\_∗ global sections, p\_! compact support, and p<sup>!</sup> right adjoint to p\_!.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 55N35, 55M05. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let X be a finite-dimensional locally compact Hausdorff space, such as a locally closed subset of ℝⁿ, and p: X → pt the map to a point. Sheaves on a point are complexes of abelian groups. Cohomology is p<sub>\*</sub>p<sup>\*</sup>ℤ. Cohomology with compact support is p<sub>!</sub>p<sup>\*</sup>ℤ. Borel–Moore homology is p<sub>\*</sub>p<sup>!</sup>ℤ. Homology is p<sub>!</sub>p<sup>!</sup>ℤ. Here p<sup>\*</sup>ℤ is the constant sheaf, p<sub>\*</sub> takes derived global sections, p<sub>!</sub> takes derived sections with compact support, and p<sup>!</sup> is the right adjoint of p<sub>!</sub>. A homology group of degree k sits in degree −k. For a retract of an open subset of ℝⁿ, p<sub>!</sub>p<sup>!</sup>ℤ is singular homology.

**Problem.** For every such X, Borel–Moore homology is the derived dual of cohomology with compact support: p<sub>\*</sub>p<sup>!</sup>ℤ ≅ RHom(p<sub>!</sub>p<sup>\*</sup>ℤ, ℤ). So for each k there is an exact sequence 0 → Ext¹(Hᵏ⁺¹<sub>c</sub>(X; ℤ), ℤ) → B<sub>k</sub>(X) → Hom(Hᵏ<sub>c</sub>(X; ℤ), ℤ) → 0, where B<sub>k</sub>(X) is the Borel–Moore homology group of degree k. No manifold condition is needed.

**How the definition helps.** The theorem is the adjunction between p<sub>!</sub> and p<sup>!</sup> in its internal form, RHom(p<sub>!</sub>A, B) ≅ p<sub>\*</sub>Hom(A, p<sup>!</sup>B), with A = p<sup>\*</sup>ℤ and B = ℤ. The exact sequence is the universal coefficient sequence for the dual of a complex; Wikipedia states it for Borel–Moore homology. Smallest cases (our own). For a point all four are ℤ. For X = ℝⁿ, p<sup>!</sup>ℤ = ℤ\[n\]. Cohomology and homology are ℤ in degree 0, and the other two are ℤ in degree n. On an oriented n-manifold p<sup>!</sup> = p<sup>\*</sup>\[n\], which matches the four theories in pairs: this is Poincaré duality. On a compact space p<sub>!</sub> = p<sub>\*</sub>, which matches them the other way.

**Wikipedia:** [Borel–Moore homology](https://en.wikipedia.org/wiki/Borel%E2%80%93Moore_homology). It says: “For any locally compact space X, Borel–Moore homology with integral coefficients is defined as the cohomology of the dual of the chain complex which computes sheaf cohomology with compact support.”

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “Note first that if X is a euclidean neighborhood retract, then the homology of X is given by f<sub>!</sub> f<sup>!</sup> ℤ (where f: X → ∗ denotes the projection).”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)
- [A. Borel and J. C. Moore, Homology theory for locally compact spaces, Michigan Mathematical Journal 7 (1960)](https://doi.org/10.1307/mmj/1028998385)

### Cohomology with supports in a closed set depends only near it

**Remember:** For closed Z ⊆ X, cohomology with support in Z is the right derived functors of Γ<sub>Z</sub>(X, −), the sections of an abelian sheaf vanishing on X ∖ Z.

*True by definition. Confidence: medium.* MSC 55N30 (Sheaf cohomology in algebraic topology), 14B15. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a sheaf F of abelian groups on X and a closed Z ⊆ X, Γ<sub>Z</sub>(X, F) is the group of sections of F that vanish on X ∖ Z. Cohomology with support in Z is the family of right derived functors of Γ<sub>Z</sub>(X, −).

**Problem.** For every open U containing Z, restriction induces an isomorphism on cohomology with support in Z for every sheaf of abelian groups on X.

**How the definition helps.** A section over an open U ⊇ Z that vanishes off Z glues with zero on X ∖ Z to a section over X. So Γ<sub>Z</sub>(X, −) and Γ<sub>Z</sub>(U, −) are the same functor up to restriction. Restriction to an open set keeps injective sheaves injective, so one injective resolution computes both derived functors (our own summary).

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “(So cohomology with support in a closed subset Y only depends on the behavior of the space X and the sheaf E near Y.)”

**Sources:**

- [Glen E. Bredon, Sheaf Theory, 2nd edition, Graduate Texts in Mathematics 170, Springer (1997)](https://doi.org/10.1007/978-1-4612-0647-7)

### Compactly supported Euler characteristic adds across open and closed pieces

**Remember:** The compactly supported Euler characteristic χ<sub>c</sub> of a locally compact semialgebraic set is the alternating sum of dimensions of its compactly supported cohomology over ℚ.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 14P10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The compactly supported Euler characteristic χ<sub>c</sub> of a locally compact semialgebraic set is the alternating sum of the dimensions of its compactly supported cohomology over ℚ. A semialgebraic set is one built from finitely many polynomial equations and inequalities.

**Problem.** Let U be an open semialgebraic subset of X with complement Z. Then the compactly supported Euler characteristic of X is the sum of those of U and Z.

**How the definition helps.** Compact supports put an open subset U, its closed complement Z and the whole set X into one long exact sequence (our own). Alternating sums of dimensions add along a long exact sequence of finite-dimensional groups (our own). Semialgebraic finiteness makes the groups finite-dimensional and zero outside finitely many degrees (our own).

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic), [Euler calculus](https://en.wikipedia.org/wiki/Euler_calculus). It says: “if X is a locally compact space, and one uses Euler characteristics with compact supports, no assumptions on M or N are needed.”

**Sources:** none listed.

### Defining the exceptional inverse image as an adjoint makes Poincaré duality formal

**Remember:** On derived sheaves of k-vector spaces for p: X → pt on finite-dimensional locally compact Hausdorff X, exceptional inverse image p⁽!⁾ is right adjoint to compact-support Rp₍!⁾.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20, 55M05. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let p map a finite-dimensional locally compact Hausdorff space X to a point, so Rp₍!₎ is compactly supported cohomology. The exceptional inverse image p⁽!⁾ is defined as the right adjoint of Rp₍!₎ on derived categories of sheaves of k-vector spaces.

**Problem.** For an oriented n-manifold X without boundary and a field k, the dual of Hⁱ<sub>c</sub>(X;k) is isomorphic to Hⁿ⁻ⁱ(X;k).

**How the definition helps.** Adjunction identifies Hom(Rp₍!₎k, k\[−i\]) with Hom(k, p⁽!⁾k\[−i\]). Over a field the first group is the dual of Hⁱ<sub>c</sub>(X;k) (our own). On an oriented n-manifold p⁽!⁾k ≅ k\[n\], so the second group is Hⁿ⁻ⁱ(X;k) (our own).

**nLab:** [Verdier duality](https://ncatlab.org/nlab/show/Verdier+duality). It says: “The analog of Poincaré duality is then the statement that the abelian sheaf cohomology with coefficients in V is dual to the abelian sheaf cohomology with compact support with coefficients in 𝔻V.”

**Wikipedia:** [Verdier duality](https://en.wikipedia.org/wiki/Verdier_duality). It says: “for a continuous map f: X → Y of locally compact Hausdorff spaces, the derived functor of the direct image with compact (or proper) supports Rf₍!₎ has a right adjoint f⁽!⁾ in the derived category of sheaves”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)
- [Masaki Kashiwara and Pierre Schapira, Sheaves on Manifolds, Grundlehren 292, Springer (1990)](https://doi.org/10.1007/978-3-662-02661-8)

### Direct images with proper supports satisfy base change along every map

**Remember:** For continuous f : X → Y between locally compact Hausdorff spaces, the direct image with proper supports f₍!₎F assigns open V ⊆ Y sections on f⁻¹(V) whose support maps properly to V.

*Rules out counterexamples.* MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let f : X → Y be a continuous map between locally compact Hausdorff spaces, and let F be a sheaf on X. The direct image with proper supports f₍!₎F has, on an open V ⊆ Y, the sections over f⁻¹(V) whose support maps properly to V. Its stalk at y is the group of compactly supported sections on the fibre f⁻¹(y).

**Problem.** Take a cartesian square of locally compact Hausdorff spaces, in which f′ and g′ are the base changes of f and g. For direct images with proper supports, the base change map g⁻¹Rf₍!₎F → Rf′₍!₎g′⁻¹F is an isomorphism for every f.

**How the definition helps.** Proper support stays proper after base change, and the stalk sees only the fibre, so the proper base change argument needs no hypothesis on f (our own summary). The plain direct image fails: for the inclusion f of ℂ ∖ {0} into ℂ, f∗ℤ has stalk ℤ at 0, though the fibre over 0 is empty. Extension by zero has stalk 0 there, which matches the empty fibre.

**nLab:** [direct image with compact support](https://ncatlab.org/nlab/show/direct+image+with+compact+support). It says: “If y∈Y, then the fiber (f₍!₎F)<sub>y</sub> is isomorphic to Γ<sub>c</sub>(f⁻¹y, F\|f⁻¹(y)).”

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems). It says: “If the map f is not closed, the base change map need not be an isomorphism, as the following example shows”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)
- [Masaki Kashiwara and Pierre Schapira, Sheaves on Manifolds, Grundlehren 292, Springer (1990)](https://doi.org/10.1007/978-3-662-02661-8)

### Disjoint clopen covers make all higher sheaf cohomology of profinite spaces vanish

**Remember:** A profinite space is a totally disconnected compact Hausdorff space, so every open cover refines to finitely many disjoint open-and-closed sets.

*True by definition. Confidence: medium.* MSC 55N30 (Sheaf cohomology in algebraic topology), 55N05. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A profinite space is a compact Hausdorff space that is totally disconnected, such as the Cantor set or the p-adic integers. Every open cover of it has a finite refinement by disjoint sets that are both open and closed, so pieces never overlap.

**Problem.** Every abelian sheaf F on a profinite space X has Hⁿ(X, F) = 0 for all n &gt; 0.

**How the definition helps.** On disjoint clopen pieces, local lifts of a section to a quotient sheaf glue with no compatibility check, so global sections keep surjections surjective (our own). Hence global sections form an exact functor, and its higher derived functors vanish (our own).

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/0A3F), [Cohomology](https://stacks.math.columbia.edu/tag/09V2). It says: “Let X be a profinite topological space. Then H<sup>q</sup>(X, ℱ) = 0 for all q &gt; 0 and all abelian sheaves ℱ.”

**Sources:**

- [The Stacks Project, Cohomology of Sheaves, Lemma 20.22.3 (Tag 0A3F)](https://stacks.math.columbia.edu/tag/0A3F)

### Duality through the dualizing complex exchanges direct images and proper direct images

**Remember:** With p⁽!⁾ right adjoint to compactly supported cohomology Rp₍!⁾ for p : X → pt, the dualizing complex is ω(X) = p⁽!⁾k and the Verdier dual of F is D(F) = RHom(F, ω(X)).

*Makes the theorem clean to state or prove.* MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let p map X to a point and let p⁽!⁾ be the right adjoint of compactly supported cohomology Rp₍!₎. The dualizing complex is ω(X) = p⁽!⁾k, and the Verdier dual of F is D(F) = RHom(F, ω(X)).

**Problem.** For a continuous map f between finite-dimensional locally compact Hausdorff spaces, D<sub>Y</sub>(Rf₍!₎F) ≅ Rf∗D<sub>X</sub>(F) for complexes F of sheaves of k-vector spaces in Verdier duality.

**How the definition helps.** Right adjoints compose, so the right adjoint f⁽!⁾ of Rf₍!₎ satisfies f⁽!⁾ω(Y) ≅ ω(X) for every map f : X → Y (our own). Local Verdier duality identifies D<sub>Y</sub>(Rf₍!₎F) with Rf∗RHom(F, f⁽!⁾ω(Y)) (our own). Substituting f⁽!⁾ω(Y) ≅ ω(X) gives Rf∗D<sub>X</sub>(F) (our own).

**Wikipedia:** [Verdier duality](https://en.wikipedia.org/wiki/Verdier_duality). It says: “(Intertwining of functors f∗ and f₍!₎). If f is a continuous map from X to Y, then there is an isomorphism D(Rf₍!₎(ℱ)) ≅ Rf∗D(ℱ).”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)
- [Masaki Kashiwara and Pierre Schapira, Sheaves on Manifolds, Grundlehren 292, Springer (1990)](https://doi.org/10.1007/978-3-662-02661-8)

### Extension by zero makes injective sheaves flasque, giving Mayer–Vietoris sequences

**Remember:** For open U ⊆ X, ℤ\[U\] is the constant sheaf ℤ on U extended by zero to X, representing F(U) as sheaf maps ℤ\[U\] → F with ℤ\[U′\] ⊆ ℤ\[U\] for U′ ⊆ U.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For an open set U, ℤ\[U\] is the constant sheaf ℤ on U extended by zero to X. Sheaf maps ℤ\[U\] → F are the same as sections in F(U), and ℤ\[U′\] ⊆ ℤ\[U\] when U′ ⊆ U.

**Problem.** Let X = U ∪ V with U and V open, and let F be an abelian sheaf. Then there is a long exact sequence 0 → H⁰(X, F) → H⁰(U) ⊕ H⁰(V) → H⁰(U ∩ V) → H¹(X, F) → ⋯.

**How the definition helps.** An injective sheaf I extends every map ℤ\[U′\] → I across ℤ\[U′\] ⊆ ℤ\[U\], so its restriction maps are surjective (our own). With this surjectivity, the sheaf axiom gives a short exact sequence of sections of I over X, U ⊕ V and U ∩ V (our own). Applying this to an injective resolution of F and taking cohomology gives Mayer–Vietoris (our own).

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “Namely, let X be a topological space which is a union of two open subsets U and V, and let E be a sheaf on X. Then there is a long exact sequence of abelian groups:”

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/01EA), [Cohomology](https://stacks.math.columbia.edu/tag/01EB). It says: “Let U′ ⊂ U ⊂ X be open subspaces. For any injective 𝒪<sub>X</sub>-module ℐ the restriction mapping ℐ(U) → ℐ(U′) is surjective.”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)

### Fine resolutions by smooth forms identify Dolbeault cohomology with sheaf cohomology

**Remember:** A sheaf is fine if on every locally finite open cover, the identity is a sum of sheaf endomorphisms each supported in one cover member.

*Makes the theorem clean to state or prove.* MSC 55N30 (Sheaf cohomology in algebraic topology), 32L10. arXiv math.CV, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sheaf is fine if, for every locally finite open cover, the identity splits as a sum of sheaf endomorphisms, each supported inside one member of the cover. Smooth partitions of unity make the sheaves of smooth (p, q)-forms fine (our own).

**Problem.** For a complex manifold X, the q-th sheaf cohomology of the sheaf Ωᵖ of holomorphic p-forms equals the q-th Dolbeault cohomology. That is the cohomology of the operator ∂̄ on global smooth forms of type (p, q).

**How the definition helps.** Fine sheaves have no higher cohomology on a paracompact space, so a fine resolution computes sheaf cohomology from global sections. The local ∂̄-Poincaré lemma makes the smooth (p, q)-forms, with ∂̄ in q, a resolution of Ωᵖ (our own). Its global sections form the Dolbeault complex (our own).

**nLab:** [fine sheaf](https://ncatlab.org/nlab/show/fine+sheaf). It says: “For any fine sheaf J over a paracompact Hausdorff space M, the sheaf cohomology groups of positive degree j are all trivial”

**Wikipedia:** [Dolbeault cohomology](https://en.wikipedia.org/wiki/Dolbeault_cohomology). It says: “If E is a holomorphic vector bundle on a complex manifold X, then one can define likewise a fine resolution of the sheaf 𝒪(E) of holomorphic sections of E, using the Dolbeault operator of E.”

**Sources:**

- [Phillip Griffiths and Joseph Harris, Principles of Algebraic Geometry, Wiley (1978; reprinted 1994)](https://doi.org/10.1002/9781118032527)

### Flasque sheaves are acyclic, so flasque resolutions compute sheaf cohomology

**Remember:** An abelian sheaf is flasque if every section over an open set extends to any larger open set, so all restriction maps are surjective.

*Makes the theorem clean to state or prove.* MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An abelian sheaf F is flasque if every section over an open set extends to every larger open set, so all restriction maps are surjective.

**Problem.** Every flasque sheaf F has Hⁿ(X, F) = 0 for all n &gt; 0. So any resolution of F by flasque sheaves computes Hⁿ(X, F) from its complex of global sections.

**How the definition helps.** Surjective restrictions let local lifts of a section be glued, with Zorn's lemma, so global sections stay exact on short exact sequences that begin with a flasque sheaf. Embed F in an injective sheaf, which is flasque, and the quotient is flasque too. Induction on the degree then kills all higher cohomology (our own summary of the standard proof).

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “A sheaf E on X is called flabby (French: flasque) if every section of E on an open subset of X extends to a section of E on all of X. Flabby sheaves are acyclic.”

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/09SY). It says: “Let (X, 𝒪<sub>X</sub>) be a ringed space. Any flasque 𝒪<sub>X</sub>-module is acyclic for RΓ(X, −) as well as RΓ(U, −) for any open U of X.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d'algèbre homologique, Tôhoku Mathematical Journal 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)
- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)

### Leray covers make Čech cohomology of one cover compute sheaf cohomology

**Remember:** A Leray cover for a sheaf F is an open cover on whose finite intersections F has no higher cohomology.

*Makes the theorem clean to state or prove.* MSC 55N30 (Sheaf cohomology in algebraic topology), 55N05, 18G40. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An open cover is a Leray cover for a sheaf F when F has no higher cohomology on any finite intersection of cover sets. Its Čech complex uses only the sections of F over these intersections.

**Problem.** If a cover is a Leray cover for F, then its Čech cohomology with coefficients in F equals Hᵖ(X, F) for every p.

**How the definition helps.** The Čech-to-derived spectral sequence starts from Čech cochains of the presheaves U ↦ Hʲ(U, F) and converges to sheaf cohomology. The Leray condition makes these presheaves zero on every intersection when j &gt; 0, so only the row j = 0, the Čech complex of F, survives.

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “Thus Čech cohomology is an approximation to sheaf cohomology using only the sections of E on finite intersections of the open sets Uᵢ.”

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/01ET). It says: “Assume that Hⁱ(Uᵢ₀…ᵢₚ, ℱ) = 0 for all i &gt; 0, all p ≥ 0 and all i₀, …, iₚ ∈ I. Then Ȟᵖ(𝒰, ℱ) = Hᵖ(U, ℱ) as 𝒪<sub>X</sub>(U)-modules.”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)

### Local contractibility makes sheaf cohomology agree with singular cohomology

**Remember:** A space is weakly locally contractible when each point's neighbourhood U contains a neighbourhood V whose inclusion into U is homotopic to a constant map.

*Rules out counterexamples.* MSC 55N30 (Sheaf cohomology in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A space is weakly locally contractible when every neighbourhood U of a point contains a smaller neighbourhood V whose inclusion into U is homotopic to a constant map.

**Problem.** For every paracompact Hausdorff weakly locally contractible space and abelian group A, constant-sheaf cohomology agrees with singular cohomology with coefficients in A.

**How the definition helps.** Local contractibility makes the sheafified singular cochains a resolution of the constant sheaf A, and these sheaves are acyclic on paracompact spaces (our own summary of Bredon's proof). Without the condition the two differ in degree 0. On the Cantor set, sheaf H⁰ is the countable group of locally constant integer functions, but singular H⁰ is all integer functions on its points.

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “whereas sheaf cohomology H⁰(X,Z<sub>X</sub>) is the group of locally constant functions from X to Z. These are different, for example, when X is the Cantor set.”

**Sources:**

- [Glen E. Bredon, Sheaf Theory, 2nd edition, Graduate Texts in Mathematics 170, Springer (1997)](https://doi.org/10.1007/978-1-4612-0647-7)

### Lower shriek preserves all direct sums, so it has a right adjoint; the plain direct image does not

**Remember:** For f = g ∘ j on finite-dimensional locally compact Hausdorff spaces, lower shriek f<sub>!</sub> = g<sub>\*</sub>j<sub>!</sub> extends by zero along open j then pushes forward along proper g.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 14F08. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let f: X → Y be a continuous map of finite-dimensional locally compact Hausdorff spaces, and D(X) the derived category of sheaves of abelian groups on X. Lower shriek, the direct image with compact support, is a functor f<sub>!</sub>: D(X) → D(Y). It is the derived functor of sections with proper support. Write f = g ∘ j with j: X → W an open immersion and g: W → Y proper: preimages of compact sets are compact. Then f<sub>!</sub> = g<sub>\*</sub>j<sub>!</sub>. Here j<sub>!</sub> is extension by zero, the left adjoint of the restriction j<sup>\*</sup>, and g<sub>\*</sub> is the direct image, the right adjoint of g<sup>\*</sup>. So f<sub>!</sub> = f<sub>\*</sub> for a proper f, and f<sub>!</sub> = j<sub>!</sub> for an open immersion.

**Problem.** The functor f<sub>!</sub> does not depend on the factorization, and it preserves all direct sums. So it has a right adjoint, the functor f<sup>!</sup>. The direct image f<sub>\*</sub> does not preserve infinite direct sums in general, and then it has no right adjoint.

**How the definition helps.** A functor with a right adjoint preserves direct sums. Here the converse holds too, by the adjoint functor theorem. The factorization shows the property: j<sub>!</sub> is a left adjoint, and g<sub>\*</sub> preserves all colimits when g is proper. The second fact is the work. Scholze proves it in part (1) of the proper base change theorem of Lecture VII. Lecture IV shows that f<sub>!</sub> does not depend on the factorization. Smallest cases (our own). For ℝ → pt, take for W the closed interval or the circle: both give p<sub>!</sub>ℤ = ℤ\[−1\]. On the discrete space ℕ a sheaf is a family (A<sub>n</sub>). Then p<sub>!</sub> is the direct sum of the A<sub>n</sub>, and p<sub>\*</sub> is the product. The right adjoint p<sup>!</sup> sends B to the family with B at every point.

**Wikipedia:** [Direct image with compact support](https://en.wikipedia.org/wiki/Direct_image_with_compact_support). It says: “If f is proper, then f<sub>!</sub> equals f<sub>\*</sub>. If f is an open embedding, then f<sub>!</sub> identifies with the extension by zero functor.”

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “Let f: X → Y be a proper map of locally compact Hausdorff spaces. … The functor f<sub>\*</sub>: D(X) → D(Y) commutes with all colimits.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)
- [B. Iversen, Cohomology of Sheaves, Universitext, Springer, 1986](https://doi.org/10.1007/978-3-642-82783-9)

### On irreducible spaces constant sheaves are flasque, so their higher cohomology vanishes

**Remember:** A topological space is irreducible when it is nonempty and any two nonempty open subsets meet.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 14F06. arXiv math.AG, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A topological space is irreducible when it is nonempty and any two nonempty open subsets meet. Then every nonempty open set is connected, so the constant sheaf A has A(U) = A and every restriction between nonempty open sets is the identity.

**Problem.** If X is irreducible, then Hⁿ(X, A) = 0 for every n &gt; 0 and every abelian group A. This holds, for example, for any irreducible variety with the Zariski topology.

**How the definition helps.** So the constant sheaf is flasque, and flasque sheaves have no higher cohomology. On the circle the constant sheaf is not flasque, and H¹(S¹, ℤ) = ℤ (our own example).

**nLab:** [hypercohomology](https://ncatlab.org/nlab/show/hypercohomology). It says: “Note that, in the algebraic category, the cohomology of the constant sheaf ℂ is not the right thing to consider, for constant sheaves on irreducible spaces are flasque, hence acyclic.”

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/02UW). It says: “Let X be an irreducible topological space. Then Hᵖ(X, A) = 0 for all p &gt; 0 and any abelian group A.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d'algèbre homologique, Tôhoku Mathematical Journal 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)

### Partitions of unity make smooth forms soft, which proves de Rham's theorem

**Remember:** A soft sheaf on a paracompact Hausdorff space extends every section from any closed subset to the whole space.

*Makes the theorem clean to state or prove.* MSC 55N30 (Sheaf cohomology in algebraic topology), 58A12. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A sheaf on a paracompact Hausdorff space is soft when every section over a closed subset extends to the whole space.

**Problem.** For a smooth manifold X, the sheaf cohomology Hʲ(X, ℝ) is isomorphic to de Rham cohomology, the cohomology of the complex of global smooth forms.

**How the definition helps.** Soft sheaves have no higher cohomology, and smooth partitions of unity make each sheaf Ωʲ of smooth j-forms on a manifold soft. The Poincaré lemma, which says closed forms are locally exact, makes 0 → ℝ → Ω⁰ → Ω¹ → ⋯ a soft resolution of ℝ. A soft resolution computes sheaf cohomology from global sections, and here those form the de Rham complex.

**nLab:** [soft sheaf](https://ncatlab.org/nlab/show/soft+sheaf). It says: “A sheaf F of sets (or of abelian groups) over a paracompact Hausdorff space X is soft if for any closed subset V⊂X, every section of F over V can be extended to the whole X.”

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “By the results above, the sheaves Ω<sub>X</sub>ʲ are soft and therefore acyclic. It follows that the sheaf cohomology of X with real coefficients is isomorphic to the de Rham cohomology of X”

**Sources:**

- [Glen E. Bredon, Sheaf Theory, 2nd edition, Graduate Texts in Mathematics 170, Springer (1997)](https://doi.org/10.1007/978-1-4612-0647-7)

### Proper maps make stalks of higher direct images equal fibre cohomology

**Remember:** A continuous map is proper when it is closed, has quasi-compact fibres, and puts disjoint neighbourhoods around distinct points of each fibre.

*Makes the theorem clean to state or prove.* MSC 55N30 (Sheaf cohomology in algebraic topology), 54C10. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous map f : X → Y is proper when it is closed, has quasi-compact fibres and is separated. Separated means that two distinct points of one fibre have disjoint neighbourhoods in X.

**Problem.** For a proper map f, a sheaf F on X and a point y of Y, the stalk of Rⁱf∗F at y is Hⁱ(f⁻¹(y), F). Hence higher direct images commute with every base change Y′ → Y.

**How the definition helps.** Closedness makes the sets f⁻¹(W), for neighbourhoods W of y, cofinal among neighbourhoods of the fibre f⁻¹(y) (our own). So the stalk of Rⁱf∗F at y is the limit of cohomology over neighbourhoods of the fibre (our own). For a quasi-compact fibre with separated points, that limit is the cohomology of the fibre itself (our own). Properness survives base change and the fibres stay the same, so base change follows.

**Wikipedia:** [Base change theorems](https://en.wikipedia.org/wiki/Base_change_theorems). It says: “the base change map g\* Rʳf∗ℱ → Rʳf′∗g′\*ℱ is an isomorphism.”

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/09V5), [Cohomology](https://stacks.math.columbia.edu/tag/09V6). It says: “Assume that f is closed, f is separated, and f⁻¹(y) is quasi-compact. Then for E in D⁺(𝒪<sub>X</sub>) we have (Rf∗E)<sub>y</sub> = RΓ(f⁻¹(y), E\|f⁻¹(y)) in D⁺(𝒪\_(Y, y)).”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)

### Reading sheaves on closed subsets makes proper pushforward commute with colimits, which gives locally compact Hausdorff spaces six functors

**Remember:** On locally compact Hausdorff spaces, D(ℤ)-valued sheaves D(X) carry f<sup>\*</sup> left adjoint to f<sub>\*</sub> and f<sub>!</sub> = p<sub>\*</sub>j<sub>!</sub> left adjoint to f<sup>!</sup> for open j and proper p.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The spaces are the locally compact Hausdorff spaces. D(X) is the category of sheaves on X with values in D(ℤ), the derived category of abelian groups. Each map f has a pullback f<sup>\*</sup> with right adjoint f<sub>\*</sub>. Every map also has a lower shriek f<sub>!</sub>, the pushforward with compact support: write f = p∘j with j an open immersion and p proper, and set f<sub>!</sub> = p<sub>\*</sub>j<sub>!</sub>, where j<sub>!</sub> is extension by zero. Its right adjoint is f<sup>!</sup>. Manifold bundles are cohomologically smooth: f<sup>!</sup>A ≅ f<sup>\*</sup>A ⊗ f<sup>!</sup>ℤ with f<sup>!</sup>ℤ invertible. For an n-manifold over a point, f<sup>!</sup>ℤ is the orientation sheaf in degree −n.

**Problem.** Let f: X → Y be a proper map of locally compact Hausdorff spaces: preimages of compact sets are compact. Then f<sub>\*</sub> commutes with all colimits, satisfies the projection formula f<sub>\*</sub>A ⊗ B ≅ f<sub>\*</sub>(A ⊗ f<sup>\*</sup>B), and commutes with base change along every map Y′ → Y. So the construction theorem of Liu–Zheng and Mann applies, and X ↦ D(X) is a six-functor formalism.

**How the definition helps.** On a compact space a sheaf F has a value F(K) on each closed subset K, the colimit of F(U) over the open sets U ⊃ K. Sheaves are the functors on closed subsets for which F(K ∪ L) is the fibre product of F(K) and F(L) over F(K ∩ L) and F of a decreasing intersection is the colimit of the values. Here (f<sub>\*</sub>F)(K) = F(f⁻¹(K)), and colimits keep both properties, so f<sub>\*</sub> commutes with colimits. The projection formula then needs a check only on the generators j<sub>!</sub>ℤ. Base change follows from it and a check on stalks. The work is this description by closed subsets. The formalism adds this: three facts give f<sub>!</sub> for all maps with all its compatibilities (our own summary). Smoothness of manifold bundles reduces to ℝ → point, where f<sup>!</sup>ℤ = ℤ\[1\].

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “In this alternative description, the pushforward is given by (f<sub>\*</sub>ℱ)(K)=ℱ(f<sup>-1</sup>(K)), noting that this does in fact satisfy all required conditions. Moreover, arbitrary colimits in ℱ also respect the conditions, yielding (1).”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)
- [M. Volpe, The six operations in topology, arXiv:2110.10212](https://arxiv.org/abs/2110.10212)

### Sheaf cohomology vanishes above covering dimension, which singular cohomology fails

**Remember:** A paracompact Hausdorff space has covering dimension at most n when every open cover has an open refinement putting each point in at most n + 1 sets.

*True by definition. Confidence: medium.* MSC 55N30 (Sheaf cohomology in algebraic topology), 54F45. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A paracompact Hausdorff space has covering dimension at most n if every open cover has an open refinement in which each point lies in at most n + 1 sets. Its covering dimension is the least such n.

**Problem.** On a paracompact Hausdorff space of covering dimension n, Hʲ(X, E) = 0 for every j &gt; n and every abelian sheaf E.

**How the definition helps.** On such a refinement, an alternating Čech cochain of degree above n needs n + 2 sets with a common point, so it vanishes (our own summary). Čech and sheaf cohomology agree on paracompact Hausdorff spaces, and that theorem carries the work. Singular cohomology has no such bound: Barratt and Milnor found a compact subset of ℝ³ with nonzero singular cohomology in infinitely many degrees.

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “This does not hold in the same generality for singular cohomology: for example, there is a compact subset of Euclidean space R³ that has nonzero singular cohomology in infinitely many degrees.”

**Sources:**

- [M. G. Barratt and John Milnor, An example of anomalous singular homology, Proceedings of the American Mathematical Society 13 (1962) 293–297](https://doi.org/10.1090/S0002-9939-1962-0137110-9)
- [Glen E. Bredon, Sheaf Theory, 2nd edition, Graduate Texts in Mathematics 170, Springer (1997)](https://doi.org/10.1007/978-1-4612-0647-7)

### Skyscraper sheaves of injective groups give abelian sheaves enough injectives

**Remember:** For an abelian group I, the skyscraper sheaf Sky(x, I) has sections I on opens containing x and 0 elsewhere, so maps F → Sky(x, I) match maps Fₓ → I.

*True by definition. Confidence: medium.* MSC 55N30 (Sheaf cohomology in algebraic topology), 18F20. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a point x and an abelian group I, the skyscraper sheaf Sky(x, I) has sections I over open sets that contain x and 0 over the others. Sheaf maps F → Sky(x, I) are the same as group maps from the stalk Fₓ to I.

**Problem.** Every abelian sheaf F on a topological space embeds in an injective sheaf. One choice is the product over all points x of Sky(x, Iₓ), where Iₓ is an injective group containing Fₓ.

**How the definition helps.** Stalks are exact, so this adjunction makes Sky(x, I) injective whenever I is injective (our own). Embedding each Fₓ in an injective group Iₓ gives a map from F to the product of the Sky(x, Iₓ), and it is injective because each germ shows in its own coordinate (our own). Products of injectives are injective (our own).

**Wikipedia:** [Injective sheaf](https://en.wikipedia.org/wiki/Injective_sheaf). It says: “The category of abelian sheaves has enough injective objects: this means that any sheaf is a subsheaf of an injective sheaf.”

**Paper or page:** [Injectives](https://stacks.math.columbia.edu/tag/01DG). It says: “Let X be a topological space. The category of abelian sheaves on X has enough injectives. In fact it has functorial injective embeddings.”

**Sources:**

- [Alexander Grothendieck, Sur quelques points d'algèbre homologique, Tôhoku Mathematical Journal 9 (1957) 119–221](https://doi.org/10.2748/tmj/1178244839)

### The canonical Godement resolution gives long exact sequences with no choices

**Remember:** The Godement sheaf of F assigns to U the product of stalks Fₓ for x ∈ U, and repeating this on cokernels gives an exact canonical flasque resolution.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 18G10. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Godement sheaf of F assigns to an open set U the product of the stalks Fₓ over x in U, that is, sections of F that need not be continuous. Repeating this on cokernels gives a canonical flasque resolution of F, and each step is an exact functor of F.

**Problem.** Godement cohomology, the cohomology of global sections of the Godement resolution, equals derived functor cohomology. Each short exact sequence of sheaves gives a natural long exact sequence of these groups.

**How the definition helps.** The construction is exact and needs no choices, so a short exact sequence of sheaves gives a short exact sequence of resolutions, and global sections ∏ₓ Fₓ keep it exact. The long exact sequence is then the usual one for complexes. The resolution is flasque, and flasque sheaves are acyclic, so these groups equal derived functor cohomology.

**Wikipedia:** [Godement resolution](https://en.wikipedia.org/wiki/Godement_resolution). It says: “This is manifestly well-defined as the resolution is canonically given for any sheaf, and since the functors Gᵏ are exact, the existence of the long exact sequence follows from a simple argument.”

**Paper or page:** [Cohomology](https://stacks.math.columbia.edu/tag/0FKS). It says: “functorial in ℱ such that each term f∗f\* … f∗f\*ℱ is a flasque 𝒪<sub>X</sub>-module”

**Sources:**

- [Glen E. Bredon, Sheaf Theory, 2nd edition, Graduate Texts in Mathematics 170, Springer (1997)](https://doi.org/10.1007/978-1-4612-0647-7)

### The projection formula for lower shriek gives the universal coefficient theorem for cohomology with compact support

**Remember:** On finite-dimensional locally compact Hausdorff spaces, the projection formula naturally identifies f<sub>!</sub>A ⊗ B ≅ f<sub>!</sub>(A ⊗ f<sup>\*</sup>B) for derived ⊗.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 14F08. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let f: X → Y be a continuous map of finite-dimensional locally compact Hausdorff spaces. On derived categories of sheaves of abelian groups, let f<sup>\*</sup> be the pullback, ⊗ the derived tensor product and f<sub>!</sub> the direct image with compact support. The projection formula is the natural isomorphism f<sub>!</sub>A ⊗ B ≅ f<sub>!</sub>(A ⊗ f<sup>\*</sup>B), for A in D(X) and B in D(Y). For a proper map, where f<sub>!</sub> = f<sub>\*</sub>, it says that the natural map f<sub>\*</sub>A ⊗ B → f<sub>\*</sub>(A ⊗ f<sup>\*</sup>B) is an isomorphism.

**Problem.** Let p: X → pt be the map to a point, so that p<sub>!</sub> = RΓ<sub>c</sub> takes derived sections with compact support. For every complex of abelian groups M, RΓ<sub>c</sub>(X; M) ≅ RΓ<sub>c</sub>(X; ℤ) ⊗ M. So for an abelian group M there are exact sequences 0 → Hᵏ<sub>c</sub>(X; ℤ) ⊗ M → Hᵏ<sub>c</sub>(X; M) → Tor(Hᵏ⁺¹<sub>c</sub>(X; ℤ), M) → 0. For cohomology without supports the natural map RΓ(X; ℤ) ⊗ M → RΓ(X; M) is not an isomorphism in general.

**How the definition helps.** Put A = ℤ and B = M in the formula for p: p<sub>!</sub>p<sup>\*</sup>M ≅ p<sub>!</sub>ℤ ⊗ M. The exact sequences are the Künneth sequences for the derived tensor product of a complex with M (our own step). Smallest cases (our own). For X = ℝⁿ, p<sub>!</sub>ℤ = ℤ\[−n\], so Hⁿ<sub>c</sub>(ℝⁿ; M) = M. For the discrete space ℕ, p<sub>!</sub>ℤ is a direct sum of copies of ℤ, and the formula holds. But p<sub>\*</sub>ℤ is the product. With M = ℚ, the product of copies of ℤ, tensored with ℚ, misses the element (1, 1/2, 1/3, …) of the product of copies of ℚ. The work: for an open immersion j the formula is formal, because j<sub>!</sub> is left adjoint to j<sup>\*</sup>. For a proper map Scholze proves it in Lecture VII, by reducing to B = j<sub>!</sub>ℤ for open subsets of Y.

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “For A ∈ D(X) and B ∈ D(Y), the projection formula map f<sub>\*</sub> A ⊗ B → f<sub>\*</sub>(A ⊗ f<sup>\*</sup> B) is an isomorphism.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)

### The stalks of the dualizing complex are the local homology groups, so a space with the local homology of a manifold has Poincaré duality

**Remember:** For p: X → pt, the dualizing complex ω<sub>X</sub> = p<sup>!</sup>ℤ uses the right adjoint of p<sub>!</sub>, and for a retract of an open set in ℝⁿ its stalk at x has H<sub>i</sub>(X, X∖{x}) in degree −i.

*True by definition.* MSC 55N30 (Sheaf cohomology in algebraic topology), 57P05, 55M05. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let X be a finite-dimensional locally compact Hausdorff space and p: X → pt the map to a point. The dualizing complex of X is ω<sub>X</sub> = p<sup>!</sup>ℤ. Here p<sup>!</sup> is the right adjoint of p<sub>!</sub>, the functor of derived sections with compact support. The Verdier dual of A is the internal Hom(A, ω<sub>X</sub>). Suppose that X is a euclidean neighbourhood retract, that is, a retract of an open subset of some ℝⁿ. Then the stalk of ω<sub>X</sub> at x is the relative homology of the pair (X, X∖{x}), with H<sub>i</sub> in degree −i. For a point ω = ℤ, and for ℝⁿ ω = ℤ\[n\].

**Problem.** Let X be a euclidean neighbourhood retract. Suppose that for one d and all x, H<sub>i</sub>(X, X∖{x}; ℤ) is ℤ for i = d and zero for i ≠ d. Then ω<sub>X</sub> is locally isomorphic to ℤ\[d\]. So ω<sub>X</sub> is invertible for ⊗, and X → pt is cohomologically smooth: p<sup>!</sup>B ≅ p<sup>\*</sup>B ⊗ ω<sub>X</sub> for all B, also after base change. Such an X is called a homology manifold, and it need not be a manifold.

**How the definition helps.** The definition makes ω<sub>X</sub> local: an open immersion j has j<sup>!</sup> = j<sup>\*</sup>, so ω<sub>X</sub> restricts to ω<sub>U</sub> on an open subset U. For a euclidean neighbourhood retract, p<sub>!</sub>p<sup>!</sup>ℤ is the homology of X, and this gives the stalks. The work is to pass from stalks to a local isomorphism. Scholze uses that the constant sheaf ℤ on such an X is suave, a finiteness condition of Lecture VI, which gives Hom(ω<sub>X</sub>, ω<sub>X</sub>) = ℤ. A smallest case that fails (our own): for the closed half-line \[0, ∞), ω = j<sub>!</sub>ℤ\[1\], the extension by zero from the open half-line (0, ∞). Its stalk at 0 is zero, because \[0, ∞) and (0, ∞) are both contractible. So ω is not invertible, and the closed half-line is not cohomologically smooth.

**Wikipedia:** [Verdier duality](https://en.wikipedia.org/wiki/Verdier_duality), [Homology manifold](https://en.wikipedia.org/wiki/Homology_manifold). It says: “The dualizing complex D<sub>X</sub> on X is defined to be ω<sub>X</sub> = p<sup>!</sup>(k), where p is the map from X to a point.”

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “It follows that the stalk (f<sup>!</sup> ℤ)<sub>x</sub> at a point x ∈ X is given by the relative homology of the pair (X, X ∖ {x}). … Then f<sup>!</sup>ℤ is locally isomorphic to ℤ\[d\], and hence invertible.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)

### The triangle for sections with support in a closed set gives Alexander duality for every closed subset of ℝⁿ

**Remember:** Open j: U → X and closed complement i: Z → X give exact triangles j<sub>!</sub>j<sup>\*</sup>A → A → i<sub>\*</sub>i<sup>\*</sup>A and i<sub>\*</sub>i<sup>!</sup>A → A → j<sub>\*</sub>j<sup>\*</sup>A for extension by zero j<sub>!</sub> and Z-support i<sup>!</sup>.

*True by definition. Confidence: medium.* MSC 55N30 (Sheaf cohomology in algebraic topology), 55M05. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let X be a finite-dimensional locally compact Hausdorff space, j: U → X the inclusion of an open subset and i: Z → X the inclusion of its closed complement. For every A in the derived category of sheaves of abelian groups on X there are two exact triangles. The first is j<sub>!</sub>j<sup>\*</sup>A → A → i<sub>\*</sub>i<sup>\*</sup>A. The second is i<sub>\*</sub>i<sup>!</sup>A → A → j<sub>\*</sub>j<sup>\*</sup>A. Here j<sub>!</sub> is extension by zero, left adjoint to j<sup>\*</sup> = j<sup>!</sup>, and i<sup>!</sup> takes sections with support in Z, right adjoint to i<sub>\*</sub> = i<sub>!</sub>. The first gives the long exact sequence … → Hᵏ<sub>c</sub>(U) → Hᵏ<sub>c</sub>(X) → Hᵏ<sub>c</sub>(Z) → … of cohomology with compact support. The second gives … → Hᵏ<sub>Z</sub>(X) → Hᵏ(X) → Hᵏ(U) → …, where Hᵏ<sub>Z</sub> is cohomology with support in Z.

**Problem.** Let Z be a closed subset of ℝⁿ and k ≥ 1. Then Hᵏ(ℝⁿ∖Z; ℤ) is isomorphic to the Borel–Moore homology of Z in degree n − k − 1, that is, to the cohomology in degree k + 1 − n of q<sub>\*</sub>q<sup>!</sup>ℤ for q: Z → pt. So it depends only on Z, and not on how Z lies in ℝⁿ. For a knot Z in ℝ³, a closed subset homeomorphic to a circle, the complement has H¹ = ℤ and H² = ℤ.

**How the definition helps.** Take derived sections over ℝⁿ of the second triangle for A = ℤ. The middle term is RΓ(ℝⁿ, ℤ) = ℤ, and the third is RΓ(ℝⁿ∖Z, ℤ). For the first term, upper shriek composes. Let p: ℝⁿ → pt, so q = p ∘ i and q<sup>!</sup>ℤ = i<sup>!</sup>p<sup>!</sup>ℤ = i<sup>!</sup>ℤ\[n\]. So RΓ(Z, i<sup>!</sup>ℤ) is q<sub>\*</sub>q<sup>!</sup>ℤ shifted by −n. Since Hᵏ(ℝⁿ) = 0 for k ≥ 1, the long exact sequence gives the theorem (our own account). Smallest case: Z = {0}. Then q<sub>\*</sub>q<sup>!</sup>ℤ = ℤ, and among the degrees k ≥ 1 only k = n − 1 has Hᵏ(ℝⁿ∖{0}) = ℤ, as for a sphere. The work is in p<sup>!</sup>ℤ = ℤ\[n\], which is Poincaré duality for ℝⁿ.

**Wikipedia:** [Image functors for sheaves](https://en.wikipedia.org/wiki/Image_functors_for_sheaves), [Borel–Moore homology](https://en.wikipedia.org/wiki/Borel%E2%80%93Moore_homology), [Alexander duality](https://en.wikipedia.org/wiki/Alexander_duality). It says: “In the particular situation of a closed subspace i: Z ⊂ X and the complementary open subset j: U ⊂ X, the situation simplifies insofar that for j<sup>\*</sup>=j<sup>!</sup> and i<sub>!</sub>=i<sub>\*</sub> and for any sheaf F on X, one gets exact sequences 0 → j<sub>!</sub>j<sup>\*</sup> F → F → i<sub>\*</sub>i<sup>\*</sup> F → 0. Its Verdier dual reads i<sub>\*</sub>Ri<sup>!</sup> F → F → Rj<sub>\*</sub>j<sup>\*</sup> F → i<sub>\*</sub>Ri<sup>!</sup> F\[1\], a distinguished triangle in the derived category of sheaves on X.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)
- [B. Iversen, Cohomology of Sheaves, Universitext, Springer, 1986](https://doi.org/10.1007/978-3-642-82783-9)

### Twisting by the orientation sheaf gives Poincaré duality on non-orientable manifolds

**Remember:** On an n-manifold X without boundary, the orientation sheaf o over a field k is locally k and has stalk Hₙ(X, X ∖ {x}; k) at each x.

*Rules out counterexamples.* MSC 55N30 (Sheaf cohomology in algebraic topology), 55M05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For an n-manifold X without boundary and a field k, the orientation sheaf o has stalk Hₙ(X, X ∖ {x}; k) at x, the local orientations at x. It is locally isomorphic to the constant sheaf k.

**Problem.** For any n-manifold X without boundary and field k, Hʲ(X,o) is dual to compactly supported cohomology in degree n − j.

**How the definition helps.** The sheaf o shifted by n is the dualizing complex of X (our own). Verdier duality pairs cohomology with coefficients in the dualizing complex against compactly supported cohomology, so no orientation is needed. Without the twist it fails on ℝP² over ℚ: H²(ℝP²; ℚ) = 0, but compactly supported H⁰ is ℚ (our own example). With the twist, H²(ℝP², o) ≅ ℚ, as duality requires.

**Wikipedia:** [Sheaf cohomology](https://en.wikipedia.org/wiki/Sheaf_cohomology). It says: “For any manifold X and field k, there is a sheaf o<sub>X</sub> on X, the orientation sheaf, which is locally (but perhaps not globally) isomorphic to the constant sheaf k.”

**Sources:**

- [Birger Iversen, Cohomology of Sheaves, Universitext, Springer (1986)](https://doi.org/10.1007/978-3-642-82783-9)

### Upper shriek composes, so cohomology with support in a closed submanifold is the cohomology of the submanifold shifted by the codimension

**Remember:** Upper shriek is the right adjoint of lower shriek: j<sup>\*</sup> for an open immersion, sections with support for a closed one, p<sup>\*</sup>\[n\] for an oriented n-manifold over a point.

*True by definition. Confidence: medium.* MSC 55N30 (Sheaf cohomology in algebraic topology), 57N65, 14F08. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a continuous map f: X → Y of finite-dimensional locally compact Hausdorff spaces, on derived categories of sheaves of abelian groups: upper shriek, the exceptional inverse image f<sup>!</sup>: D(Y) → D(X), is the right adjoint of the direct image with compact support f<sub>!</sub>. Three cases. For an open immersion j, j<sub>!</sub> is extension by zero, the left adjoint of j<sup>\*</sup>, so j<sup>!</sup> = j<sup>\*</sup>. For a closed immersion i: Z → X, i<sub>!</sub> = i<sub>\*</sub>, and i<sup>!</sup>A takes the sections of A with support in Z. So RΓ(Z, i<sup>!</sup>A) is the cohomology of X with support in Z. For the map p from an oriented n-manifold to a point, p<sup>!</sup>B = p<sup>\*</sup>B\[n\].

**Problem.** Let X be an oriented manifold of dimension n, and i: Z → X the inclusion of a closed subset that is an oriented manifold of dimension m. Then i<sup>!</sup>ℤ ≅ ℤ\[m − n\]. So the cohomology of X with support in Z in degree k is H<sup>k−c</sup>(Z; ℤ), where c = n − m is the codimension. For a point of ℝⁿ: the cohomology of ℝⁿ with support in {0} is ℤ in degree n and zero in all other degrees.

**How the definition helps.** Lower shriek composes, (g ∘ f)<sub>!</sub> = g<sub>!</sub>f<sub>!</sub>, so the right adjoints compose in the opposite order: (g ∘ f)<sup>!</sup> = f<sup>!</sup>g<sup>!</sup>. Let p and q be the maps from X and Z to a point. Then q = p ∘ i, so q<sup>!</sup> = i<sup>!</sup>p<sup>!</sup>, and ℤ\[m\] = q<sup>!</sup>ℤ = i<sup>!</sup>(ℤ\[n\]). This gives i<sup>!</sup>ℤ = ℤ\[m − n\] (our own account). This is the Thom isomorphism, with no tubular neighbourhood needed. Check for {0} in ℝ: the cohomology with support in {0} is the fibre of the restriction RΓ(ℝ, ℤ) → RΓ(ℝ∖{0}, ℤ), the diagonal map ℤ → ℤ². So it is ℤ in degree 1. The work is the existence of f<sup>!</sup> and the value p<sup>!</sup>ℤ = ℤ\[n\], which is Poincaré duality in the form of Verdier.

**Wikipedia:** [Exceptional inverse image functor](https://en.wikipedia.org/wiki/Exceptional_inverse_image_functor), [Image functors for sheaves](https://en.wikipedia.org/wiki/Image_functors_for_sheaves). It says: “It is defined to be the right adjoint of the total derived functor Rf<sub>!</sub> of the direct image with compact support.”

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “Again, there is a right adjoint f<sup>!</sup>: D(Y,ℤ) → D(X,ℤ) (the final sixth functor!) called the “exceptional inverse image” functor.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)
- [B. Iversen, Cohomology of Sheaves, Universitext, Springer, 1986](https://doi.org/10.1007/978-3-642-82783-9)

### Interleaving distance equals bottleneck distance for pointwise finite-dimensional modules

**Remember:** Interleaving distance is the infimal ε with maps V(t) → W(t + ε), W(t) → V(t + ε) composing to t → t + 2ε maps; bottleneck distance is the infimal ε for a barcode ε-matching.

*Makes the theorem clean to state or prove.* MSC 55N31 (Persistent homology and applications, topological data analysis). arXiv math.AT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** Persistence modules V and W are ε-interleaved if natural maps V(t) → W(t + ε) and W(t) → V(t + ε) compose to the structure maps from t to t + 2ε. Interleaving distance is the infimum of such ε, and bottleneck distance is the infimum of ε for which the barcodes have an ε-matching. An ε-matching moves matched endpoints by at most ε and leaves unmatched only intervals of length at most 2ε.

**Problem.** For real-indexed pointwise finite-dimensional persistence modules over a field, interleaving distance equals bottleneck distance between their barcodes.

**How the definition helps.** Both distances measure a shift of ε in the parameter (our own). The algebraic stability theorem bounds bottleneck distance by interleaving distance, and an ε-matching of interval summands builds an ε-interleaving for the reverse bound (our own).

**Paper or page:** [Intrinsic Bottleneck Distance for Merge Trees](https://arxiv.org/abs/2509.02755). It says: “Then the bottleneck distance between the barcode B arising from V and the barcode B′ of W is equal to the value inf{ε ≥ 0: V and W are ε-interleaved}.”

**Sources:**

- [Intrinsic Bottleneck Distance for Merge Trees, arXiv:2509.02755 (2025)](https://arxiv.org/abs/2509.02755)
- [Ulrich Bauer, Michael Lesnick, Induced matchings of barcodes and the algebraic stability of persistence, Proc. 30th Symposium on Computational Geometry (2014) 355–364](https://doi.org/10.1145/2582112.2582168)
- [Frédéric Chazal, David Cohen-Steiner, Marc Glisse, Leonidas Guibas, Steve Oudot, Proximity of persistence modules and their diagrams, Proc. 25th Symposium on Computational Geometry (2009) 237–246](https://doi.org/10.1145/1542362.1542407)

### Pointwise finite-dimensional persistence modules always split into intervals

**Remember:** A persistence module is a functor from ordered S ⊆ ℝ to vector spaces, and an interval module puts the field with identity maps on one nonempty interval and 0 elsewhere.

*Makes the theorem clean to state or prove.* MSC 55N31 (Persistent homology and applications, topological data analysis), 16G20. arXiv math.AT, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A persistence module on S ⊆ ℝ is a functor from the ordered set S to vector spaces over a fixed field. It is pointwise finite-dimensional if every value is finite-dimensional. An interval module is the field on one nonempty interval of S and zero elsewhere, with identity maps inside the interval.

**Problem.** Every pointwise finite-dimensional persistence module over a subset of the real line is a direct sum of interval modules. The multiset of intervals, called the barcode, is unique.

**How the definition helps.** Finite dimension at each parameter gives the chain conditions that Crawley-Boevey's theorem needs to split the module into interval modules (our own). Uniqueness of the interval multiplicities makes the barcode well defined.

**Paper or page:** [The Extended Persistent Homology Transform of manifolds with boundary](https://arxiv.org/abs/2208.14583), [Stabilization of codimension of persistence barcodes](https://arxiv.org/abs/2311.01610). It says: “A pointwise finite dimensional persistence module over any subset of ℝ admits an interval decomposition. … This decomposition is unique up to isomorphism.”

**Sources:**

- [The Extended Persistent Homology Transform of manifolds with boundary, arXiv:2208.14583 (2022)](https://arxiv.org/abs/2208.14583)
- [William Crawley-Boevey, Decomposition of pointwise finite-dimensional persistence modules, J. Algebra Appl. 14 (2015) 1550066](https://doi.org/10.1142/s0219498815500668)

### Intersection cohomology restores Poincaré duality for singular spaces

**Remember:** For perversity p on a stratified PL pseudomanifold, intersection homology takes i-chains meeting codimension-k strata in dimension ≤ i − k + p(k) whose boundaries obey the i − 1 bound.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N33 (Intersection homology and cohomology in algebraic topology), 14F43, 14F08. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** On a stratified PL pseudomanifold, a perversity p gives an integer p(k) for each singular codimension k. Intersection homology is the homology of the i-chains that meet each codimension-k stratum in dimension at most i − k + p(k). The boundary of such a chain must obey the same bound with i − 1 in place of i.

**Problem.** On a compact oriented n-dimensional PL pseudomanifold without boundary, intersection homology over a field pairs degrees i and n − i perfectly for complementary perversities p and q. On a compact complex variety of pure dimension, the middle perversity is its own complement, which gives Poincaré duality.

**How the definition helps.** Complementary perversities satisfy p(k) + q(k) = k − 2, which matches the two incidence bounds in the Goresky–MacPherson duality theorem (our own). Complex strata have even real codimension, where the two middle perversities agree, so middle perversity is its own complement (our own).

**nLab:** [intersection cohomology](https://ncatlab.org/nlab/show/intersection+cohomology), [perverse sheaf](https://ncatlab.org/nlab/show/perverse+sheaf). It says: “While for smooth manifolds there is a Poincaré duality relating singular homology and singular cohomology, this fails for singular spaces.”

**Sources:**

- [Mark Goresky, Robert MacPherson, Intersection homology theory, Topology 19 (1980) 135–162](https://doi.org/10.1016/0040-9383(80)90003-8)
- [Robert MacPherson, Intersection homology and perverse sheaves, lecture notes (1990)](https://faculty.tcu.edu/gfriedman/notes/ih.pdf)

### Locally finite chains make proper maps push Borel–Moore homology forward

**Remember:** On a locally compact Hausdorff space, Borel–Moore homology uses locally finite singular chains, possibly infinite sums meeting each compact set in finitely many simplices.

*True by definition.* MSC 55N35 (Other homology theories in algebraic topology), 55P57. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** On a locally compact Hausdorff space, a locally finite singular chain is a formal sum of singular simplices that may be infinite. Each compact set must meet only finitely many simplices with nonzero coefficient. The boundary is taken term by term, and the homology of these chains is Borel–Moore homology.

**Problem.** A continuous proper map induces a pushforward on Borel–Moore homology in the locally finite chain model. Proper means that every compact set has compact inverse image.

**How the definition helps.** Compose every simplex with f (our own). A simplex whose image meets a compact set K itself meets the compact set f⁻¹(K), so only finitely many terms meet K (our own). Composition respects faces, so this is a chain map (our own).

**Wikipedia:** [Borel–Moore homology](https://en.wikipedia.org/wiki/Borel%E2%80%93Moore_homology). It says: “the homology of the chain complex of locally finite singular chains”

**Sources:**

- [A. Borel and J. C. Moore, Homology theory for locally compact spaces (1960)](https://doi.org/10.1307/mmj/1028998385)

### The Eilenberg–Steenrod axioms prove Mayer–Vietoris once for every homology theory

**Remember:** An ordinary homology theory sends space pairs to graded abelian groups with boundary maps, obeying the Eilenberg–Steenrod axioms: homotopy, exactness, excision, additivity, dimension.

*Makes the theorem clean to state or prove.* MSC 55N40 (Axioms for homology theory and uniqueness theorems in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** An ordinary homology theory assigns graded abelian groups functorially to pairs of spaces, with natural boundary maps. It satisfies the Eilenberg–Steenrod axioms: homotopy invariance, exactness for pairs, excision, additivity and dimension, so any proof from the axioms holds in every such theory.

**Problem.** Every ordinary homology theory gives Mayer–Vietoris for open covers by two sets and computes sphere homology from its coefficient group. With nonzero coefficients, the disk Dⁿ has no retraction onto Sⁿ⁻¹ for n ≥ 1, which gives Brouwer’s fixed point theorem.

**How the definition helps.** Excision and exactness give Mayer–Vietoris, and covering a sphere by two contractible caps shifts reduced homology down to the equator (our own). Induction then gives H̃ₙ₋₁(Sⁿ⁻¹) ≠ 0 with nonzero coefficients, while H̃ₙ₋₁(Dⁿ) = 0, so no retraction Dⁿ → Sⁿ⁻¹ exists (our own). A fixed-point-free map of the disk would give such a retraction by radial projection (our own).

**Wikipedia:** [Eilenberg–Steenrod axioms](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Steenrod_axioms). It says: “The axiomatic approach, which was developed in 1945, allows one to prove results, such as the Mayer–Vietoris sequence, that are common to all homology theories satisfying the axioms.”

**Sources:**

- [Samuel Eilenberg and Norman E. Steenrod, Axiomatic approach to homology theory, Proceedings of the National Academy of Sciences 31 (1945) 117–120](https://doi.org/10.1073/pnas.31.4.117)

### By the projection formula, a map of degree 1 between closed connected oriented manifolds is onto in homology

**Remember:** For q ≤ n, the cap product σ ⌢ φ is φ(front q-face of σ) times the back (n − q)-face of σ, pairing Hₙ(X; R) × H<sup>q</sup>(X; R) → H<sub>n−q</sub>(X; R).

*True by definition.* MSC 55N45 (Products and intersections in homology and cohomology), 55M05, 57N65. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let R be a commutative ring. A singular n-simplex of X is a continuous map σ : Δⁿ → X. An n-chain is a finite sum of n-simplices with coefficients in R, and a q-cochain is an R-valued function on q-simplices. For q ≤ n, the cap product σ ⌢ φ is the (n − q)-chain φ(front q-face of σ) · (back (n − q)-face of σ). It induces a product Hₙ(X; R) × H<sup>q</sup>(X; R) → H<sub>n−q</sub>(X; R).

**Problem.** For a map f : X → Y, a homology class x of X and a cohomology class a of Y, the projection formula f<sub>\*</sub>(x ⌢ f<sup>\*</sup>a) = f<sub>\*</sub>(x) ⌢ a holds. Let M and N be closed connected oriented n-manifolds. Their orientations pick generators \[M\] and \[N\] of the top groups Hₙ(−; ℤ) ≅ ℤ, the fundamental classes. If f : M → N has degree 1, that is f<sub>\*</sub>\[M\] = \[N\], then f<sub>\*</sub> is surjective on every Hₖ(−; ℤ) and f<sup>\*</sup> is injective on every Hᵏ(−; ℤ).

**How the definition helps.** The projection formula holds already for chains and cochains, by the definition: the faces of f ∘ σ are f composed with the faces of σ. Poincaré duality says that a ↦ \[N\] ⌢ a is an isomorphism Hᵏ(N; ℤ) → Hₙ₋ₖ(N; ℤ). So each homology class y of N is \[N\] ⌢ a for some a. Then y = f<sub>\*</sub>\[M\] ⌢ a = f<sub>\*</sub>(\[M\] ⌢ f<sup>\*</sup>a) lies in the image of f<sub>\*</sub>. If f<sup>\*</sup>a = 0, the same formula gives \[N\] ⌢ a = 0, so a = 0 (our own account of the proof). The work is Poincaré duality. For example, no map from S² to the torus T² has degree 1, because H₁(S²) = 0 and H₁(T²) = ℤ². Collapsing the complement of an open disc gives a map T² → S² of degree 1 (our own).

**Wikipedia:** [Cap product](https://en.wikipedia.org/wiki/Cap_product). It says: “For a closed R-orientable n-manifold M with fundamental class \[M\] in Hₙ(M; R) (which we can choose to be any generator of Hₙ(M; R)), the cap product map Hᵏ(M; R) → H<sub>n−k</sub>(M; R), α ↦ \[M\] ⌢ α is an isomorphism for all k.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)
- [G. E. Bredon, Topology and Geometry, Graduate Texts in Mathematics 139, Springer, 1993](https://doi.org/10.1007/978-1-4757-6848-0)

### Cup-product intersection forms are symmetric in even and skew in odd degree

**Remember:** The intersection form of a closed oriented 2n-manifold M pairs integral classes a, b ∈ Hⁿ(M) by evaluating a ⌣ b on the fundamental class \[M\].

*True by definition.* MSC 55N45 (Products and intersections in homology and cohomology), 57N65. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a closed oriented 2n-manifold M, the intersection form pairs integral classes a, b ∈ Hⁿ(M) by evaluating the cup product a ⌣ b on the fundamental class \[M\].

**Problem.** The intersection form is symmetric when n is even and skew-symmetric when n is odd.

**How the definition helps.** Graded commutativity gives a ⌣ b = (−1)ⁿ² b ⌣ a for classes of degree n (our own). Evaluating on \[M\] preserves the sign, and n² has the same parity as n (our own).

**Wikipedia:** [Intersection theory](https://en.wikipedia.org/wiki/Intersection_theory). It says: “by the evaluation of the cup product on the fundamental class”

**Sources:** none listed.

### Lax monoidal homology turns space multiplication into a ring

**Remember:** A lax monoidal functor F has natural maps F(A) ⊗ F(B) → F(A ⊗ B) and a map from the unit to F of the unit obeying associativity and unit coherence.

*True by definition. Confidence: medium.* MSC 55N45 (Products and intersections in homology and cohomology), 18M05. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A lax monoidal functor F has natural maps F(A) ⊗ F(B) → F(A ⊗ B) and a map from the unit to F of the unit, satisfying the associativity and unit coherence diagrams. These diagrams are what carry a monoid in the source to a monoid in the target.

**Problem.** The homology of a topological monoid with coefficients in a commutative ring is a unital, associative graded ring. The same holds for a space with a multiplication that is associative and unital up to homotopy.

**How the definition helps.** Homology with the cross product is lax monoidal, so it carries the monoid's multiplication and its laws to a graded ring. Homotopic maps induce the same map on homology, so the laws need hold only up to homotopy (our own). The work lies in showing that the cross product is natural, associative and unital.

**nLab:** [monoidal functor](https://ncatlab.org/nlab/show/monoidal+functor). It says: “Lax monoidal functors send monoids to monoids”

**Wikipedia:** [Pontryagin product](https://en.wikipedia.org/wiki/Pontryagin_product). It says: “is a product on the homology of a topological space induced by a product on the topological space.”

**Sources:** none listed.

### The cup product is commutative up to a sign, so twice the square of a class of odd degree is zero

**Remember:** A graded ring ⨁ A<sup>p</sup> with A<sup>p</sup> · A<sup>q</sup> ⊆ A<sup>p+q</sup> is graded commutative when ab = (−1)<sup>pq</sup>ba for a ∈ A<sup>p</sup>, b ∈ A<sup>q</sup>, as for H<sup>\*</sup>(X; R) under cup product.

*Makes the theorem clean to state or prove.* MSC 55N45 (Products and intersections in homology and cohomology). arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A graded ring is a ring that is a direct sum of groups A⁰, A¹, A², … with the product of A<sup>p</sup> and A<sup>q</sup> inside A<sup>p+q</sup>. It is graded commutative if ab = (−1)<sup>pq</sup> ba for a in A<sup>p</sup> and b in A<sup>q</sup>. Here the ring is H<sup>\*</sup>(X; R), the cohomology of a space X with coefficients in a commutative ring R. Its product is the cup product: φ ⌣ ψ takes a singular simplex σ, a continuous map from a simplex to X, to φ(front p-face of σ) times ψ(back q-face of σ).

**Problem.** For every space X and every commutative ring R, a ⌣ b = (−1)<sup>pq</sup> b ⌣ a for a of degree p and b of degree q. So a class a of odd degree has a ⌣ a = −(a ⌣ a), that is, 2(a ⌣ a) = 0. The factor 2 is needed: the generator of H¹(ℝP²; ℤ/2) has a nonzero square.

**How the definition helps.** The sign rule is the right statement, because the cup product is neither commutative nor anticommutative. It turns computations into algebra: when H<sup>\*</sup>(X; R) has no elements of order 2, classes of odd degree square to 0 (our own). The work is the proof, because the product of cochains is not commutative: φ ⌣ ψ evaluates φ on the front face. The proof reverses the order of the vertices of each simplex and multiplies by a sign that depends only on its dimension. This chain map is chain homotopic to the identity. It relates φ ⌣ ψ to ψ ⌣ φ with the sign (−1)<sup>pq</sup> (our own account of Hatcher's proof of Theorem 3.11).

**Wikipedia:** [Cup product](https://en.wikipedia.org/wiki/Cup_product), [Cohomology ring](https://en.wikipedia.org/wiki/Cohomology_ring). It says: “The cup product operation in cohomology satisfies the identity α<sup>p</sup> ⌣ β<sup>q</sup> = (−1)<sup>pq</sup>(β<sup>q</sup> ⌣ α<sup>p</sup>) so that the corresponding multiplication is graded-commutative.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The cup product is the exterior product pulled back along the diagonal, so pullback is a homomorphism of graded-commutative rings

**Remember:** A ⊠ B = p<sub>1</sub><sup>\*</sup>A ⊗ p<sub>2</sub><sup>\*</sup>B on X × Y, and A ⊗ B = Δ<sup>\*</sup>(A ⊠ B): the cup product is the exterior product restricted to the diagonal.

*True by definition. Confidence: medium.* MSC 55N45 (Products and intersections in homology and cohomology), 55N30, 18M05. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let X and Y be topological spaces, p<sub>1</sub> and p<sub>2</sub> the projections of X × Y, and D(X) the derived category of sheaves of abelian groups with its derived tensor product. The exterior tensor product of A in D(X) and B in D(Y) is A ⊠ B = p<sub>1</sub><sup>\*</sup>A ⊗ p<sub>2</sub><sup>\*</sup>B in D(X × Y). Let Δ: X → X × X be the diagonal. Then Δ<sup>\*</sup>(A ⊠ B) ≅ A ⊗ B, because pullback commutes with ⊗ and p<sub>1</sub> ∘ Δ and p<sub>2</sub> ∘ Δ are the identity. A class in Hⁱ(X; ℤ) is a map a: ℤ → ℤ\[i\] in D(X). The cup product of a with b: ℤ → ℤ\[j\] is Δ<sup>\*</sup>(a ⊠ b) = a ⊗ b, a map ℤ → ℤ\[i + j\].

**Problem.** For every continuous map f: X → Y, the pullback f<sup>\*</sup> from H<sup>•</sup>(Y; ℤ) to H<sup>•</sup>(X; ℤ) respects cup products and units, so it is a ring homomorphism. The cup product is associative and graded commutative: a ∪ b = (−1)<sup>ij</sup> b ∪ a for a of degree i and b of degree j.

**How the definition helps.** Each property is a property of ⊗ and of f<sup>\*</sup>, read on maps ℤ → ℤ\[i\] (our own account). Pullback commutes with ⊗ and f<sup>\*</sup>ℤ = ℤ, so f<sup>\*</sup>(a ⊗ b) = f<sup>\*</sup>a ⊗ f<sup>\*</sup>b. Associativity is that of ⊗. Graded commutativity is the symmetry of ⊗: the swap of ℤ\[i\] ⊗ ℤ\[j\] is multiplication by (−1)<sup>ij</sup> on ℤ\[i + j\], the sign rule for complexes. With singular cochains the product is not commutative on the nose, and the proof needs a chain homotopy. The work is to build D(X) with a symmetric tensor product that pullback respects, and to compare it with singular cohomology. Smallest example: on the torus S¹ × S¹, let x and y generate H¹ of the two circles. Then x ⊠ y = p<sub>1</sub><sup>\*</sup>x ∪ p<sub>2</sub><sup>\*</sup>y generates H², and the square of p<sub>1</sub><sup>\*</sup>x is p<sub>1</sub><sup>\*</sup>(x ∪ x) = 0.

**Wikipedia:** [Cup product](https://en.wikipedia.org/wiki/Cup_product). It says: “The cup product is functorial, in the following sense: if f: X → Y is a continuous function, and f<sup>\*</sup>: H<sup>\*</sup>(Y) → H<sup>\*</sup>(X) is the induced homomorphism in cohomology, then f<sup>\*</sup>(α ⌣ β) = f<sup>\*</sup>(α) ⌣ f<sup>\*</sup>(β), for all classes α, β in H<sup>\*</sup>(Y).”

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf), [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “The lax symmetric monoidal structure defines a natural “exterior tensor product” functor D(X) ⊗ D(X) → D(X × X). Together with the (diagonal) pullback defined just below, this defines the tensor product ⊗ on D(X).”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)

### The cup product tells ℂP² from S² ∨ S⁴, which have the same homology groups

**Remember:** The cup product φ ⌣ ψ of a p-cochain φ and q-cochain ψ evaluates φ(front p-face of σ) · ψ(back q-face of σ) on singular simplices σ, making H<sup>\*</sup>(X; R) a ring.

*True by definition.* MSC 55N45 (Products and intersections in homology and cohomology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let R be a commutative ring. A singular n-cochain on X is a function to R on the singular n-simplices, the continuous maps Δⁿ → X. Hⁿ(X; R) is the cocycles modulo the coboundaries. The cup product φ ⌣ ψ of a p-cochain φ and a q-cochain ψ takes a simplex σ to φ(front p-face of σ) times ψ(back q-face of σ). The rule δ(φ ⌣ ψ) = δφ ⌣ ψ + (−1)<sup>p</sup> φ ⌣ δψ makes the product pass to classes. So H<sup>\*</sup>(X; R), the direct sum of all Hⁿ(X; R), is a ring, and each map f induces a ring homomorphism f<sup>\*</sup>.

**Problem.** The complex projective plane ℂP² and the wedge S² ∨ S⁴, two spheres joined at one point, have the same homology and cohomology groups: ℤ in degrees 0, 2 and 4, and 0 otherwise. They are not homotopy equivalent. A generator a of H²(ℂP²; ℤ) has a ⌣ a ≠ 0, and every class of degree 2 on S² ∨ S⁴ has square 0.

**How the definition helps.** Homotopic maps induce the same map on cohomology, and f<sup>\*</sup> respects products. So a homotopy equivalence induces an isomorphism of cohomology rings, and one product settles the question. On S² ∨ S⁴, each class b of degree 2 is pulled back from S² along the map that collapses S⁴ to the base point. So b ⌣ b is pulled back from H⁴(S²; ℤ) = 0 (our own account). The work is the computation H<sup>\*</sup>(ℂP²; ℤ) = ℤ\[a\]/(a³), which uses Poincaré duality. So the Hopf map S³ → S², which attaches the 4-cell of ℂP², is not homotopic to a constant map: otherwise ℂP² would be homotopy equivalent to S² ∨ S⁴ (our own).

**Wikipedia:** [Cup product](https://en.wikipedia.org/wiki/Cup_product). It says: “Cup products may be used to distinguish manifolds from wedges of spaces with identical cohomology groups.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Equivariant formality makes fixed points carry all the Betti numbers

**Remember:** A torus action on M is equivariantly formal when its rational equivariant cohomology is a free H(BT)-module, isomorphic to H(M) ⊗ H(BT).

*Rules out counterexamples. Confidence: medium.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 53D20. arXiv math.SG, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A torus action on M is equivariantly formal when its rational equivariant cohomology is a free module over the polynomial ring H(BT). Equivalently, it is isomorphic as a module to H(M) tensored with H(BT).

**Problem.** For an equivariantly formal torus action on a compact manifold, the total rational Betti number of the fixed point set equals that of M. Compact Hamiltonian torus actions are equivariantly formal, so this holds for them.

**How the definition helps.** By localization, the rank of equivariant cohomology over H(BT) is the total Betti number of the fixed point set (our own). Freeness makes that rank the total Betti number of M (our own). Freeness excludes the circle rotating one factor of the 2-torus, which has no fixed points (our own). Its equivariant cohomology is that of the quotient circle, a torsion module (our own).

**Paper or page:** [Equivariant formality in complex-oriented theories](https://arxiv.org/abs/2405.05821). It says: “Let (M,ω) be a compact symplectic manifold equipped with a Hamiltonian G-action. Then M is equivariantly formal over any ℚ-algebra R.”

**Sources:** none listed.

### Grading by representations gives equivariant suspension isomorphisms

**Remember:** For a compact Lie group G, RO(G) is formal differences of finite-dimensional real G-representations under ⊕, whose grading matches suspension by one-point compactified Sⱽ.

*Makes the theorem clean to state or prove.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 55P91, 19A22. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a compact Lie group G, RO(G) is the group of formal differences of finite-dimensional real G-representations, added by direct sum. Grading by RO(G) gives a degree shift by each representation V, to match suspension by the representation sphere Sⱽ, the one-point compactification of V.

**Problem.** In genuine reduced G-equivariant cohomology, Ẽᴳᵅ(X) ≅ Ẽᴳᵅ⁺ⱽ(Sⱽ ∧ X) for every pointed G-space X, degree α and finite-dimensional real G-representation V. The action on Sⱽ may be nontrivial.

**How the definition helps.** The suspension axiom of a genuine theory says that suspension by Sⱽ is an isomorphism shifting degree by V. Grading by RO(G) is what makes the degree α + V exist.

**nLab:** [RO(G)-grading](https://ncatlab.org/nlab/show/RO%28G%29-grading). It says: “this leads one to demand that E• is graded not just by the integers, but by any linear representation V, so that one has equivariant suspension isomorphisms”

**Sources:**

- [J. P. May et al., Equivariant Homotopy and Cohomology Theory, CBMS Regional Conference Series in Mathematics 91, AMS (1996)](https://doi.org/10.1090/cbms/091)

### Localisation applied to the constant 1 shows that a circle action cannot have exactly one fixed point

**Remember:** On a compact oriented 2n-manifold with isolated circle fixed points, an equivariantly closed form with dα = u·ι<sub>X</sub> α localises to ∫<sub>M</sub> α = (2π)ⁿ ∑ α₀(p)/(uⁿw₁(p)⋯wₙ(p)).

*True by definition. Confidence: medium.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 57S15, 53D20. arXiv math.DG, math.SG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let the circle ℝ/2πℤ act smoothly on a compact oriented manifold M of dimension 2n, with vector field X. An equivariant form is a polynomial α in a variable u whose coefficients are invariant differential forms. It is equivariantly closed if dα = u·ι<sub>X</sub> α, where ι<sub>X</sub> is contraction with X. If the fixed points are isolated, the localisation formula of Atiyah–Bott and Berline–Vergne says ∫<sub>M</sub> α = (2π)ⁿ ∑ α₀(p)/(uⁿw₁(p)⋯wₙ(p)) over the fixed points p. Here ∫<sub>M</sub> takes the part of degree 2n, α₀ is the part of degree 0, and the weights wᵢ(p) are the integer speeds at which the circle turns n planes spanning the tangent space at p, oriented to match M.

**Problem.** If the circle acts smoothly on a compact oriented manifold of dimension 2n ≥ 2 with isolated fixed points, then ∑ 1/(w₁(p)⋯wₙ(p)) = 0 over the fixed points p. So there cannot be exactly one fixed point. For the rotation of the 2-sphere the sum is 1/1 + 1/(−1).

**How the definition helps.** The constant α = 1 is equivariantly closed. Its integral is 0, since it has no part of degree 2n, and α₀ = 1 at each fixed point, so the formula gives the identity (our own). Orientation is needed: the rotation of the 2-sphere passes to the real projective plane with one fixed point (our own). The definition lets Stokes' theorem prove the formula: off the fixed points, once division by u is allowed, α is d − u·ι<sub>X</sub> applied to another form. So only small spheres around the fixed points remain, and their limit gives the weights.

**Wikipedia:** [Localization formula for equivariant cohomology](https://en.wikipedia.org/wiki/Localization_formula_for_equivariant_cohomology). It says: “In differential geometry, the localization formula states that for an equivariantly closed equivariant differential form α on an orbifold M with a torus action and for a sufficient small ξ in the Lie algebra of the torus T, we have (1/d<sub>M</sub>)∫<sub>M</sub> α(ξ) = ∑<sub>F</sub> (1/d<sub>F</sub>)∫<sub>F</sub> α(ξ)/e<sub>T</sub>(F)(ξ) where the sum runs over all connected components F of the set Mᵀ of fixed points”

**Sources:**

- [M. F. Atiyah and R. Bott, The moment map and equivariant cohomology, Topology 23 (1984), 1–28](https://doi.org/10.1016/0040-9383(84)90021-1)
- [N. Berline and M. Vergne, Zéros d'un champ de vecteurs et classes caractéristiques équivariantes, Duke Mathematical Journal 50 (1983), 539–549](https://doi.org/10.1215/S0012-7094-83-05024-X)

### Localizing the equivariant Euler class makes the Euler characteristic count fixed points

**Remember:** The equivariant Euler class e<sub>T</sub>(TM) of a torus T on M is the Euler class of the bundle TM induces on the homotopy quotient, restricting at fixed p to the weight product on T<sub>pM</sub>.

*True by definition.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 57S15. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The equivariant Euler class e<sub>T</sub>(TM) of a torus T acting on a manifold M is the Euler class of the bundle that TM induces on the homotopy quotient. At a fixed point p it restricts to e<sub>T</sub>(T<sub>pM</sub>), the product of the weights of T on T<sub>pM</sub>.

**Problem.** If a torus acts on a compact oriented even-dimensional manifold M with only isolated fixed points, then χ(M) is the number of fixed points.

**How the definition helps.** The localization formula says that ∫<sub>M</sub> α = Σ<sub>p</sub> α\|<sub>p</sub> / e<sub>T</sub>(T<sub>pM</sub>) for an equivariant class α, when the fixed points p are isolated. Apply it to α = e<sub>T</sub>(TM): each fixed point contributes e<sub>T</sub>(T<sub>pM</sub>)/e<sub>T</sub>(T<sub>pM</sub>) = 1 (our own). The left side is the number ∫<sub>M</sub> e<sub>T</sub>(TM), which is χ(M) by Gauss–Bonnet–Hopf. The usual proof instead applies the Poincaré–Hopf theorem to a generating vector field; here the work went into the localization theorem (our own).

**Wikipedia:** [Localization formula for equivariant cohomology](https://en.wikipedia.org/wiki/Localization_formula_for_equivariant_cohomology). It says: “where the sum runs over all connected components F of the set Mᵀ of fixed points”

**Sources:**

- [M. F. Atiyah and R. Bott, The moment map and equivariant cohomology, Topology 23 (1984) 1–28](https://doi.org/10.1016/0040-9383(84)90021-1)

### The Borel construction gives free actions the cohomology of their quotient

**Remember:** The Borel construction of a G-space X is the diagonal quotient (X × EG)/G for a free contractible G-space EG, whose ordinary cohomology is Borel equivariant cohomology.

*True by definition. Confidence: medium.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 55R10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The Borel construction of a G-space X is (X × EG)/G with the diagonal action, where EG is a contractible space with a free G-action. Borel equivariant cohomology of X is the ordinary cohomology of this space.

**Problem.** Let P → B be a principal G-bundle, so G acts freely on P with quotient B and the map is locally a product. Then the Borel equivariant cohomology of P is the ordinary cohomology of B.

**How the definition helps.** For a free action, the projection (P × EG)/G → B is a fibre bundle with contractible fibre EG (our own). So the projection is a weak equivalence and an isomorphism on singular cohomology (our own).

**nLab:** [Borel equivariant cohomology](https://ncatlab.org/nlab/show/Borel+equivariant+cohomology). It says: “For X a space and G a group acting on it, then the Borel equivariant cohomology of X is the cohomology of the homotopy quotient X//G.”

**Sources:** none listed.

### Viewing equivariant cohomology as a module makes localization to fixed points statable

**Remember:** For a torus T, rational equivariant cohomology is a module over H(BT), the polynomial cohomology of a point, whose torsion is classes killed by nonzero polynomials.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 53D20. arXiv math.AT, math.SG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a torus T, rational equivariant cohomology is a module over the polynomial ring H(BT), the equivariant cohomology of a point. This lets one discard torsion, the classes killed by some nonzero polynomial.

**Problem.** Let a torus act on a compact manifold M with fixed point set F. Restriction from M to F has torsion kernel and cokernel, so it becomes an isomorphism after inverting the nonzero polynomials.

**How the definition helps.** The statement needs a coefficient ring that can be localized, and ordinary cohomology offers nothing to invert (our own). Away from F every stabilizer is a proper subgroup, and there are finitely many, so one nonzero polynomial kills the equivariant cohomology there (our own). Integrating the inverse map gives the Atiyah–Bott–Berline–Vergne formula (our own).

**Wikipedia:** [Localization formula for equivariant cohomology](https://en.wikipedia.org/wiki/Localization_formula_for_equivariant_cohomology). It says: “The localization theorem states that the equivariant cohomology can be recovered, up to torsion elements, from the equivariant cohomology of the fixed point subset.”

**Sources:**

- [M. F. Atiyah and R. Bott, The moment map and equivariant cohomology, Topology 23 (1984) 1–28](https://doi.org/10.1016/0040-9383(84)90021-1)

### A CW complex and any subcomplex have the homotopy extension property

**Remember:** A CW complex is built by gluing discs Dⁿ along boundary spheres in dimension order, and a subcomplex A is a closed union of cells forming a CW pair (X, A).

*Rules out counterexamples.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 57Q05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A CW complex X is a space built by gluing discs Dⁿ, the n-cells, along their boundary spheres, in order of dimension. A subcomplex is a closed subspace A of X that is a union of cells of X. Then A is a CW complex, and X arises from A by gluing on the other cells in order of dimension. The pair (X, A) is called a CW pair. A homotopy is a continuous map A × \[0, 1\] → Y, seen as a family of maps f<sub>t</sub> : A → Y.

**Problem.** Every CW pair (X, A) has the homotopy extension property: for every space Y, every map F : X → Y and every homotopy f<sub>t</sub> : A → Y with f₀ equal to F on A, there is a homotopy F<sub>t</sub> : X → Y with F₀ = F that restricts to f<sub>t</sub> on A. So if one map A → Y extends over X, then every map homotopic to it extends over X.

**How the definition helps.** The definition reduces the theorem to one disc. The cylinder Dⁿ × \[0, 1\] retracts onto its bottom and its side, Dⁿ × {0} ∪ Sⁿ⁻¹ × \[0, 1\], by projection from the point (0, 2) above the centre. Compose with this retraction to extend a homotopy over one cell. Do this for all n-cells outside A at once, for n = 0, 1, 2, … in turn. The union of these extensions is continuous, because X × \[0, 1\] has the weak topology of its cells (our own account, after Hatcher). That fact carries the work. A closed subspace that is not a subcomplex can fail. Take X = \[0, 1\] and A = {0, 1, 1/2, 1/3, …}. A pair with the property has a retraction of X × \[0, 1\] onto X × {0} ∪ A × \[0, 1\]. Such a retraction must send a point of the top edge between 1/(n + 1) and 1/n to the bottom edge, and these points tend to the fixed point (0, 1). So there is none (our own).

**Wikipedia:** [Homotopy extension property](https://en.wikipedia.org/wiki/Homotopy_extension_property), [CW complex](https://en.wikipedia.org/wiki/CW_complex). It says: “Any CW pair (X,A) (that is, X is a cell complex and A is a subcomplex of X) has the homotopy extension property.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A map induces isomorphisms on homology exactly when its mapping cone has no reduced homology

**Remember:** For nonempty X and f : X → Y, the mapping cone C(f) collapses X × {0} in X × \[0, 1\] and glues (x, 1) to f(x) in Y.

*True by definition.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let f : X → Y be a continuous map, with X nonempty. The cone CX is X × \[0, 1\] with the bottom end, the points (x, 0), collapsed to one point. The mapping cone C(f), also called the homotopy cofibre of f, is the disjoint union of CX and Y with each point (x, 1) identified with f(x). So C(f) contains Y, and a map out of C(f) is a map g out of Y together with a deformation of g ∘ f to a constant map.

**Problem.** Write H̃ₙ for reduced singular homology: H̃ₙ = Hₙ for n ≥ 1, and H̃₀(X) is the kernel of H₀(X) → H₀(point). For every map f : X → Y there is a long exact sequence … → H̃ₙ(X) → H̃ₙ(Y) → H̃ₙ(C(f)) → H̃ₙ₋₁(X) → …. Exact means that the image of each map is the kernel of the next. The first map is f<sub>\*</sub>, the map that f induces. So f induces isomorphisms on all homology groups exactly when all groups H̃ₙ(C(f)) are zero. For the map f(z) = z² of the circle, C(f) is the real projective plane ℝP², and the sequence gives H₁(ℝP²) ≅ ℤ/2 and H₂(ℝP²) = 0.

**How the definition helps.** The mapping cone replaces the quotient of Y by the image of f, which loses too much: for f(z) = z² that quotient is one point (our own account). First replace Y by the mapping cylinder M(f), which is X × \[0, 1\] glued to Y by sending (x, 1) to f(x). It can be pushed down onto Y, so it has the homology of Y. The mapping cone is M(f) with the far end, the points (x, 0), collapsed. That end has the neighbourhood X × \[0, ½), which can be pushed back onto it. So the excision theorem, which is where the work is, turns the long exact sequence of the pair (M(f), X) into the sequence above. In the example, f<sub>\*</sub> on H̃₁(S¹) = ℤ is multiplication by 2, which is injective with cokernel ℤ/2.

**Wikipedia:** [Mapping cone (topology)](https://en.wikipedia.org/wiki/Mapping_cone_%28topology%29). It says: “Let H<sub>\*</sub> be a fixed homology theory. The map f: X → Y induces isomorphisms on H<sub>\*</sub>, if and only if the map {pt} ↪︎ C<sub>f</sub> induces an isomorphism on H<sub>\*</sub>, i.e., H<sub>\*</sub>(C<sub>f</sub>, pt) = 0.”

**Sources:**

- [D. Puppe, Homotopiemengen und ihre induzierten Abbildungen. I, Mathematische Zeitschrift 69 (1958) 299–344](https://doi.org/10.1007/BF01187411)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Collapsing a contractible subspace with the homotopy extension property keeps the homotopy type

**Remember:** A pair (X, A) has the homotopy extension property, or A → X is a cofibration, when any homotopy on A starting at the restriction of F : X → Y extends to X starting at F.

*Rules out counterexamples. Confidence: medium.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 55P10, 54C20. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A homotopy is a continuous map A × \[0, 1\] → Y, seen as a family of maps from A to Y. A pair (X, A), a space X with a subspace A, has the homotopy extension property if, for every space Y and every map F : X → Y, every homotopy on A that starts at the restriction of F extends to a homotopy on X that starts at F. An inclusion A → X with this property is a cofibration. This is the Hurewicz convention; some books also ask that A be closed in X.

**Problem.** Let (X, A) have the homotopy extension property, and let A be contractible: the identity map of A is homotopic to a constant map. Then the quotient map X → X/A, which collapses A to a point, is a homotopy equivalence. For example, let X be the sphere S² with an arc A attached that joins the two poles. Then X is homotopy equivalent to X/A, the sphere with its two poles identified.

**How the definition helps.** The property is exactly what the proof uses. Extend the contraction of A to a homotopy g<sub>t</sub> : X → X that starts at the identity of X. Each g<sub>t</sub> maps A into A, so it gives a map of X/A to itself. The last map g₁ sends A to one point, so it gives a map X/A → X. This map is a homotopy inverse of the quotient map, and the maps g<sub>t</sub> give both homotopies (our own account, after Hatcher). The work is to prove that a pair has the property; a CW complex with a subcomplex does. The property excludes this pair. Let X be the closed topologist's sine curve: the graph of sin(1/x) for 0 &lt; x ≤ 1 with the segment A = {0} × \[−1, 1\]. Then A is contractible, and the x-coordinate makes X/A homeomorphic to \[0, 1\]. But X is not path-connected. So X → X/A is not a homotopy equivalence (our own).

**Wikipedia:** [Homotopy extension property](https://en.wikipedia.org/wiki/Homotopy_extension_property), [Cofibration](https://en.wikipedia.org/wiki/Cofibration). It says: “That is, the pair (X,A) has the homotopy extension property if any map G : ((X×{0}) ∪ (A×I)) → Y can be extended to a map G′ : X×I → Y (i.e. G and G′ agree on their common domain).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)
- [T. tom Dieck, Algebraic Topology, EMS Textbooks in Mathematics, European Mathematical Society, 2008](https://doi.org/10.4171/048)

### For a well-pointed space the reduced suspension is homotopy equivalent to the suspension

**Remember:** A pointed space is well-pointed when any homotopy of its base point extends to the whole space.

*Rules out counterexamples. Confidence: medium.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 55P40. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A pointed space is a space X with a chosen base point x₀. It is well-pointed, or x₀ is a nondegenerate base point, if the pair (X, {x₀}) has the homotopy extension property: for every map F : X → Y and every path in Y that starts at F(x₀), there is a homotopy F<sub>t</sub> : X → Y with F₀ = F that moves x₀ along the path. Some books also ask that x₀ be a closed point, as in every Hausdorff space. The suspension SX is X × \[0, 1\] with X × {0} collapsed to one point and X × {1} to another. The reduced suspension ΣX is SX with the segment {x₀} × \[0, 1\] collapsed as well.

**Problem.** If X is well-pointed, then the quotient map SX → ΣX is a homotopy equivalence. A CW complex with a 0-cell as base point is well-pointed. The convergent sequence X = {0, 1, 1/2, 1/3, …} with base point 0 is not: ΣX is the Hawaiian earring, whose fundamental group is uncountable, and the fundamental group of SX is countable.

**How the definition helps.** The definition gives the hypothesis of the collapsing theorem: if a pair (Z, J) has the homotopy extension property and J is contractible, then Z → Z/J is a homotopy equivalence. Take Z = SX and J the segment. If X is well-pointed, then the pair (X × \[0, 1\], X × {0, 1} ∪ {x₀} × \[0, 1\]) has the property, by a product theorem of Strøm. The property passes to the quotient pair (SX, J) (our own account). The work is in the product theorem. In the example, ΣX is compact, and its circles shrink to the base point, so it is the Hawaiian earring. SX is a union of arcs between two cone points, one arc for each point of X. By uniform continuity a loop runs from one cone point to the other only finitely often, and the rest of it deforms into the cone points. So every loop is homotopic to a finite chain of arcs, and the fundamental group of SX is countable (our own).

**Wikipedia:** [Glossary of algebraic topology](https://en.wikipedia.org/wiki/Glossary_of_algebraic_topology), [Suspension (topology)](https://en.wikipedia.org/wiki/Suspension_%28topology%29), [Hawaiian earring](https://en.wikipedia.org/wiki/Hawaiian_earring). It says: “A based space is well pointed (or non-degenerately based) if the inclusion of the base point is a cofibration.”

**Sources:**

- [A. Strøm, Note on cofibrations II, Mathematica Scandinavica 22 (1968)](https://doi.org/10.7146/math.scand.a-10877)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The homotopy pushout keeps its homotopy type when its three spaces are replaced by homotopy equivalent ones

**Remember:** The homotopy pushout of f : B → A and g : B → C glues B × \[0, 1\] to A at B × {0} via f and to C at B × {1} via g.

*Rules out counterexamples.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 55P10, 18A30. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let f : B → A and g : B → C be maps. The ordinary pushout is the disjoint union of A and C with f(b) identified with g(b) for every b in B. The homotopy pushout, or double mapping cylinder, is the disjoint union of A, B × \[0, 1\] and C with (b, 0) identified with f(b) and (b, 1) with g(b). The homotopy pullback of two maps X → Z and Y → Z is the dual construction: the space of triples of a point x, a point y and a path in Z from the image of x to the image of y.

**Problem.** Take maps A → A′, B → B′ and C → C′ that are homotopy equivalences and that commute with the maps of two diagrams A ← B → C and A′ ← B′ → C′. Then the induced map of homotopy pushouts is a homotopy equivalence. The ordinary pushout fails this. For D² ← S¹ → D², with both maps the inclusion of the boundary circle, it is S². For ∗ ← S¹ → ∗ it is a point. The homotopy pushout is S² in both cases.

**How the definition helps.** The cylinder replaces both maps by inclusions that homotopies respect. The two ends B × {0, 1} have the homotopy extension property in B × \[0, 1\]: a homotopy on the ends extends over the cylinder as soon as its start does. So the homotopy pushout is a space glued along a subspace with this property, and for such gluings homotopy equivalences of the pieces give a homotopy equivalence of the results. This gluing theorem carries the work (our own account, after tom Dieck). In the example, the homotopy pushout of ∗ ← S¹ → ∗ is S¹ × \[0, 1\] with each end collapsed to a point. This is the suspension of S¹, a sphere S². For the two discs it is two discs joined by a cylinder, again S².

**Wikipedia:** [Homotopy colimit and limit](https://en.wikipedia.org/wiki/Homotopy_colimit_and_limit). It says: “It can be shown that the homotopy pushout does not share the defect of the ordinary pushout: replacing A, B and / or C by a homotopic space, the homotopy pushout will also be homotopic.”

**Sources:**

- [T. tom Dieck, Algebraic Topology, EMS Textbooks in Mathematics, European Mathematical Society, 2008](https://doi.org/10.4171/048)

### The path-space test makes Hurewicz cofibrations stable under pushout

**Remember:** A Hurewicz cofibration has the homotopy extension property for all spaces, which in compactly generated spaces is lifting against path evaluation at 0.

*True by definition.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 55U35. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A map A → X is a Hurewicz cofibration if it has the homotopy extension property for every space Y. In compactly generated spaces a homotopy into Y is a map into the path space of Y, so this is a left lifting property against evaluation at time zero.

**Problem.** In compactly generated spaces, the pushout of a Hurewicz cofibration along any map is a Hurewicz cofibration.

**How the definition helps.** Maps defined by a left lifting property are always stable under pushout (our own explanation). A lifting square for the pushout restricts to one for the original map, and its filler extends over the pushout by the pushout's universal property.

**nLab:** [Hurewicz cofibration](https://ncatlab.org/nlab/show/Hurewicz+cofibration). It says: “A map (continuous function) i : A → X between topological spaces is a Hurewicz cofibration if it satisfies the homotopy extension property for all spaces”

**Sources:**

- [A. Strøm, Note on cofibrations, Mathematica Scandinavica 19 (1966) 11–14](https://doi.org/10.7146/math.scand.a-10791)

### The retraction criterion makes products of cofibrations with spaces cofibrations

**Remember:** A closed inclusion A ⊆ X is a Hurewicz cofibration precisely when X × \[0, 1\] retracts onto X × {0} ∪ A × \[0, 1\].

*True by definition.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology). arXiv math.AT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A closed inclusion A ⊆ X is a Hurewicz cofibration exactly when X × \[0,1\] retracts onto X × {0} ∪ A × \[0,1\]. So one map, the retraction, witnesses the homotopy extension property for all targets.

**Problem.** Let A → X be a closed Hurewicz cofibration in compactly generated spaces. For every compactly generated Y, the product inclusion Y × A → Y × X is a Hurewicz cofibration.

**How the definition helps.** The identity of Y times that retraction is a retraction of Y × X × \[0,1\] onto Y × (X × {0} ∪ A × \[0,1\]) (our own). Compactly generated spaces form a cartesian closed category, so Y × (−) preserves the gluing that builds this subspace.

**nLab:** [Hurewicz cofibration](https://ncatlab.org/nlab/show/Hurewicz+cofibration). It says: “to yield a retract that exhibits the cofibration property of Y × i.”

**Sources:** none listed.

### Weak Hausdorff spaces make every Hurewicz cofibration closed

**Remember:** A space is weak Hausdorff when every map into it from a compact Hausdorff space has closed image.

*Rules out counterexamples. Confidence: medium.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 54D50. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A space is weak Hausdorff if every map from a compact Hausdorff space into it has closed image. In particular every point is closed, which rules out spaces such as the indiscrete two-point space (our own).

**Problem.** In compactly generated weak Hausdorff spaces, the image of every Hurewicz cofibration is closed. So the retraction and NDR-pair characterizations, proved for closed inclusions, apply to every cofibration.

**How the definition helps.** A cofibration A → X makes X × {0} ∪ A × \[0,1\] a retract of X × \[0,1\] (our own). A retract of a compactly generated weak Hausdorff space is closed, so its slice at height 1, the image of A, is closed (our own). So the closed-inclusion criteria apply to every cofibration. The condition is needed: the point inclusion into the indiscrete two-point space is a cofibration with nonclosed image (our own).

**nLab:** [Hurewicz cofibration](https://ncatlab.org/nlab/show/Hurewicz+cofibration). It says: “In the category of weakly Hausdorff compactly generated spaces, the image i(A) of a Hurewicz cofibration is always closed.”

**Sources:**

- [Arne Strøm, Note on cofibrations, Math. Scand. 19 (1966) 11–14](https://doi.org/10.7146/math.scand.a-10791)

### Well-pointed groups make plain and fat realization agree

**Remember:** A topological group is well-pointed when the inclusion of its identity element is a closed Hurewicz cofibration.

*True by definition. Confidence: medium.* MSC 55P05 (Homotopy extension properties, cofibrations in algebraic topology), 18N50, 55R35. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A topological group is well-pointed if the inclusion of its identity element is a closed Hurewicz cofibration, a closed inclusion with the homotopy extension property. Each degeneracy of its nerve inserts the identity, so well-pointedness controls all degeneracies (our own).

**Problem.** For a well-pointed topological group in compactly generated weak Hausdorff spaces, the plain geometric realization of its nerve is homotopy equivalent to the fat realization. So the plain realization computes the homotopy colimit.

**How the definition helps.** Products with a space preserve closed Hurewicz cofibrations here, so every degeneracy is a closed cofibration and the nerve is good (our own). Segal's comparison theorem for good simplicial spaces then identifies fat and plain realization up to homotopy equivalence (our own).

**nLab:** [well-pointed topological space](https://ncatlab.org/nlab/show/well-pointed+topological+space). It says: “These facts explain the key role of well-pointedness in classifying space-theory, where it ensures that plain topological realization of simplicial topological spaces coincides, up to weak homotopy equivalence, with fat geometric realization”

**Sources:**

- [Tammo tom Dieck, Algebraic Topology, EMS Textbooks in Mathematics, 2008](https://doi.org/10.4171/048)
- [Graeme Segal, Categories and cohomology theories, Topology 13 (1974) 293–312, appendix A](https://doi.org/10.1016/0040-9383(74)90022-6)

### A homology equivalence between simply connected CW complexes is a homotopy equivalence

**Remember:** A homology equivalence induces isomorphisms on all integral homology groups, and an acyclic space has the homology of a point.

*Makes the theorem clean to state or prove.* MSC 55P10 (Homotopy equivalences in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map f : X → Y is a homology equivalence if the induced map f<sub>\*</sub> : Hₙ(X) → Hₙ(Y) on homology with integer coefficients is an isomorphism for every n ≥ 0. A space X is acyclic if it is not empty and the map from X to a point is a homology equivalence: H₀(X) ≅ ℤ and Hₙ(X) = 0 for n ≥ 1. A homotopy equivalence is a map with an inverse up to homotopy (deformation of maps); it is always a homology equivalence.

**Problem.** Let X and Y be simply connected CW complexes (spaces built from cells): path-connected, with trivial fundamental group. Then every homology equivalence f : X → Y is a homotopy equivalence. So a simply connected acyclic CW complex is contractible. The condition that the spaces are simply connected is needed. Attach two 2-cells to a wedge of two circles a and b along the words a⁵b⁻³ and b³(ab)⁻². The result is acyclic, and its fundamental group, the binary icosahedral group, has order 120. So it is not contractible. A map is needed too: ℂP² and S² ∨ S⁴ have isomorphic homology groups, but their cohomology rings differ, so no map between them is a homology equivalence.

**How the definition helps.** Homology can be computed from cells, so the theorem gives a test that one can carry out. For the proof, one may take f to be the inclusion of a subcomplex, so the relative homology groups Hₙ(Y, X) vanish. Since X and Y are simply connected, the relative Hurewicz theorem shows, one degree at a time, that the relative homotopy groups πₙ(Y, X) vanish. So f is an isomorphism on all homotopy groups, and Whitehead's theorem makes it a homotopy equivalence (our own summary of Hatcher's proof). In the example, the exponent sums (5, −3) and (−2, 1) of the words have determinant −1, so H₁ = H₂ = 0 (our own).

**Wikipedia:** [Whitehead theorem](https://en.wikipedia.org/wiki/Whitehead_theorem), [Acyclic space](https://en.wikipedia.org/wiki/Acyclic_space). It says: “Combining this with the Hurewicz theorem yields a useful corollary: a continuous map f : X → Y between simply connected CW complexes that induces an isomorphism on all integral homology groups is a homotopy equivalence. … For example, the punctured Poincaré homology sphere is an acyclic, 3-dimensional manifold which is not contractible.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the American Mathematical Society 55 (1949) 213–245](https://doi.org/10.1090/S0002-9904-1949-09175-9)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A weak homotopy equivalence induces a bijection on homotopy classes of maps from every CW complex

**Remember:** A weak homotopy equivalence induces a bijection on path components and isomorphisms on πₙ at every base point for all n ≥ 1.

*True by definition. Confidence: medium.* MSC 55P10 (Homotopy equivalences in algebraic topology), 55Q05. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** The homotopy group πₙ(X, x), for n ≥ 1, is the group of classes of maps Sⁿ → X that send a chosen point to x, up to homotopies that keep doing so. The set π₀(X) is the set of path components. A map f : X → Y is a weak homotopy equivalence if it induces a bijection π₀(X) → π₀(Y) and an isomorphism πₙ(X, x) → πₙ(Y, f(x)) for every n ≥ 1 and every x in X. Every homotopy equivalence, a map with an inverse up to homotopy, is one. The converse fails.

**Problem.** Let f : X → Y be a weak homotopy equivalence, and let K be a CW complex, a space built by attaching discs along their boundary spheres in order of dimension. Then composition with f is a bijection \[K, X\] → \[K, Y\], where \[K, X\] is the set of homotopy classes of maps K → X. The Warsaw circle W shows that K must be a CW complex. It is the graph of sin(1/x) for 0 &lt; x ≤ 1 with its limit segment, closed up by an arc. The map from W to a point is a weak homotopy equivalence, so every map from a CW complex to W is null-homotopic. But the identity map of W is not.

**How the definition helps.** The definition tests f on spheres, and a CW complex is made of discs glued along spheres. So the test passes to K one cell at a time. One first replaces Y by the mapping cylinder of f, which makes f an inclusion. The long exact sequence of homotopy groups of the pair (Y, X) then shows that every map of a disc into Y with boundary in X deforms into X with the boundary fixed. Cell by cell, this deforms each map K → Y into X, and each homotopy between maps into X as well (our own account, after Hatcher's proof). The work is this cell by cell step. The theorem gives no map back from Y to X. Whitehead's theorem gives one when X and Y are CW complexes.

**Wikipedia:** [Whitehead theorem](https://en.wikipedia.org/wiki/Whitehead_theorem). It says: “For example, the Warsaw circle, a compact subset of the plane, has all homotopy groups zero, but the map from the Warsaw circle to a single point is not a homotopy equivalence.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Attaching a cell along homotopic maps gives homotopy equivalent spaces, so the dunce hat is contractible

**Remember:** Attaching an n-cell to X along f : Sⁿ⁻¹ → X forms X ∪<sub>f</sub> Dⁿ by identifying each boundary point a ∈ Sⁿ⁻¹ with f(a).

*True by definition. Confidence: medium.* MSC 55P10 (Homotopy equivalences in algebraic topology), 54B17, 57Q05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be a subspace of Y and f : A → X a continuous map. The adjunction space X ∪<sub>f</sub> Y is the disjoint union of X and Y with each point a of A identified with f(a). It has the quotient topology, so a continuous map out of it is a pair of continuous maps on X and on Y that agree under f. To attach an n-cell to X along f : Sⁿ⁻¹ → X is to form X ∪<sub>f</sub> Dⁿ, where Sⁿ⁻¹ is the boundary of the disc Dⁿ.

**Problem.** Let X be any space, and let f, g : Sⁿ⁻¹ → X be homotopic, that is, joined by a continuous map H : Sⁿ⁻¹ × \[0, 1\] → X. Then X ∪<sub>f</sub> Dⁿ and X ∪<sub>g</sub> Dⁿ are homotopy equivalent: there are maps both ways that are inverse to each other up to homotopy. For example, the dunce hat is a triangle with its three sides glued to one circle, two sides in one direction and the third in the reverse direction. Its attaching map S¹ → S¹ is homotopic to the identity, so the dunce hat is homotopy equivalent to the disc, and so to a point.

**How the definition helps.** A map out of an adjunction space is a pair of maps, so the homotopy H is itself an attaching map. It glues Dⁿ × \[0, 1\] to X along Sⁿ⁻¹ × \[0, 1\] (our own account, after Hatcher). Call the result W. The part of W at time 0 is X ∪<sub>f</sub> Dⁿ, and the part at time 1 is X ∪<sub>g</sub> Dⁿ. Projection from a point above the top of the cylinder Dⁿ × \[0, 1\] pushes it onto its bottom and its side, and keeps these fixed at all times. In the same way it can be pushed onto its top and its side. Both deformations pass to W, so W is homotopy equivalent to each of the two spaces. The work is the picture of the cylinder. In this way one may replace an attaching map by a simpler homotopic map, as for the dunce hat.

**Wikipedia:** [Dunce hat (topology)](https://en.wikipedia.org/wiki/Dunce_hat_%28topology%29), [Adjunction space](https://en.wikipedia.org/wiki/Adjunction_space). It says: “Alternatively, note that the dunce hat is the CW-complex obtained by gluing the boundary of a 2-cell onto the circle. The gluing map is homotopic to the identity map on the circle and so the complex is homotopy equivalent to the disc.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)
- [E. C. Zeeman, On the dunce hat, Topology 2 (1963) 341–358](https://doi.org/10.1016/0040-9383(63)90014-4)

### Defining the join as a homotopy pushout makes it the suspension of the smash product

**Remember:** The join A ∗ B is the homotopy pushout of the projections A ← A × B → B, gluing A and B to the ends of (A × B) × \[0, 1\].

*True by definition.* MSC 55P10 (Homotopy equivalences in algebraic topology), 55P40, 14F42. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The homotopy pushout of maps A ← C → B of spaces is the double mapping cylinder: A, C × \[0, 1\] and B glued by attaching C × 0 to A and C × 1 to B along the two maps. Unlike the ordinary pushout, it does not change, up to weak equivalence, when A, B or C is replaced by a weakly equivalent space. The join A ∗ B is the homotopy pushout of the two projections A ← A × B → B.

**Problem.** For pointed CW complexes A and B, the join A ∗ B is homotopy equivalent to Σ(A ∧ B), the reduced suspension of the smash product, while the ordinary pushout of A ← A × B → B is a point. In motivic homotopy theory over a field, the same argument for the Zariski cover of 𝔸² − 0 by 𝔾<sub>m</sub> × 𝔸¹ and 𝔸¹ × 𝔾<sub>m</sub> gives 𝔸² − 0 ≃ S¹ ∧ 𝔾<sub>m</sub> ∧ 𝔾<sub>m</sub>.

**How the definition helps.** The double mapping cylinder of the projections is A × B × \[0, 1\] with each end collapsed onto A or onto B, which is the classical join (our own). It contains the subspace A ∗ b₀ ∪ a₀ ∗ B, two cones glued along a segment, which is contractible. The quotient by it is Σ(A ∧ B), and collapsing a contractible subcomplex of a CW complex is a homotopy equivalence. In the motivic case the intersection of the cover is 𝔾<sub>m</sub> × 𝔾<sub>m</sub>, and 𝔸¹ is equivalent to a point, so homotopy invariance turns the square into the join 𝔾<sub>m</sub> ∗ 𝔾<sub>m</sub> (our own). The work moves into showing that the Zariski square is a homotopy pushout, which is Nisnevich descent (our own).

**Wikipedia:** [Homotopy colimit and limit](https://en.wikipedia.org/wiki/Homotopy_colimit_and_limit), [Join (topology)](https://en.wikipedia.org/wiki/Join_%28topology%29). It says: “the join is not weakly equivalent to the pushout of X<sub>0</sub> ← X<sub>0</sub> × X<sub>1</sub> → X<sub>1</sub>, which is a point.”

**Sources:**

- [F. Morel and V. Voevodsky, 𝔸¹-homotopy theory of schemes, Publ. Math. IHÉS 90 (1999), 45–143](https://doi.org/10.1007/BF02698831)

### Every space has a CW approximation, unique up to homotopy equivalence

**Remember:** A CW approximation of X is a CW complex Z with a map Z → X that is a bijection on path components and on all homotopy groups.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P10 (Homotopy equivalences in algebraic topology), 57Q05, 55P15. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A CW complex is a space built by gluing discs along their boundary spheres, in order of dimension. The homotopy group πₙ(X, x) is the set of homotopy classes of maps Sⁿ → X that send the base point to x. A map f : Z → X is a weak homotopy equivalence if it induces a bijection on path components and a bijection πₙ(Z, z) → πₙ(X, f(z)) for every n ≥ 1 and every point z. A CW approximation of X is a weak homotopy equivalence f : Z → X from a CW complex Z.

**Problem.** Every space X has a CW approximation. If f : Z → X and g : W → X are two CW approximations, there is a homotopy equivalence h : Z → W with g ∘ h homotopic to f. For example, the Cantor set with the discrete topology is a CW approximation of the Cantor set, by the identity map, and this map is not a homotopy equivalence.

**How the definition helps.** The definition asks only for what maps of spheres detect. To build Z, start with one point for each path component of X and attach cells in order of dimension. Some (n + 1)-cells kill the kernel of πₙ(Z) → πₙ(X); others, attached by constant maps, make the map on πₙ₊₁ surjective. For uniqueness, a weak homotopy equivalence W → X induces a bijection on homotopy classes of maps from every CW complex. So there is a map h : Z → W with g ∘ h homotopic to f. Then h is a weak homotopy equivalence of CW complexes, and Whitehead's theorem makes it a homotopy equivalence (our own account, after Hatcher). The work is in these two theorems. In the Cantor set every path is constant, so the identity map from the discrete set is a weak homotopy equivalence. It has no homotopy inverse. A map from the compact Cantor set to a discrete space has finite image, and homotopic maps into a discrete space are equal (our own).

**Wikipedia:** [Cellular approximation theorem](https://en.wikipedia.org/wiki/Cellular_approximation_theorem), [Weak equivalence (homotopy theory)](https://en.wikipedia.org/wiki/Weak_equivalence_%28homotopy_theory%29). It says: “For every space X one can construct a CW complex Z and a weak homotopy equivalence f : Z → X that is called a CW approximation to X.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Defining weak homotopy type by zigzags makes it an equivalence relation

**Remember:** Two spaces have the same weak homotopy type when a finite zigzag of weak homotopy equivalences joins them.

*True by definition.* MSC 55P15 (Classification of homotopy type), 55P10. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A weak homotopy equivalence induces a bijection on path components and isomorphisms on every positive homotopy group at every base point. Two spaces have the same weak homotopy type if a finite zigzag of weak homotopy equivalences joins them.

**Problem.** The relation "X and Y have the same weak homotopy type" is an equivalence relation.

**How the definition helps.** Identity maps give reflexivity, reversing the list of arrows gives symmetry, and joining lists gives transitivity (our own).

**nLab:** [weak homotopy equivalence](https://ncatlab.org/nlab/show/weak+homotopy+equivalence). It says: “There is a continuous function S¹ → 𝕊 which is a weak homotopy equivalence, hence in particular π₁(𝕊) ≃ ℤ. But every continuous map the other way round has to induce the trivial map on π₁.”

**Sources:**

- [Michael C. McCord, Singular homology groups and homotopy groups of finite topological spaces, Duke Math. J. 33 (1966) 465–474](https://doi.org/10.1215/S0012-7094-66-03352-7)

### Wedge sums of Moore spaces realize every sequence of abelian groups as the homology of a CW complex

**Remember:** A Moore space M(G, n) is a path-connected CW complex, simply connected if n ≥ 2, with integral homology G in degree n and 0 in other positive degrees.

*True by definition. Confidence: medium.* MSC 55P15 (Classification of homotopy type), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let G be an abelian group and n ≥ 1. A CW complex is a space built from cells. A Moore space M(G, n) is a path-connected CW complex X whose homology groups with integer coefficients are Hₙ(X) ≅ G and Hᵢ(X) = 0 for all other i ≥ 1. For n ≥ 2 we also ask that X is simply connected, as Moore and Hatcher do. The sphere Sⁿ is an M(ℤ, n). The projective plane ℝP² is an M(ℤ/2, 1). An (n + 1)-cell attached to Sⁿ by a map of degree m ≥ 2 gives an M(ℤ/m, n).

**Problem.** For every abelian group G and every n ≥ 1 a Moore space M(G, n) exists. So for every sequence G₁, G₂, G₃, … of abelian groups there is a path-connected CW complex X with Hₙ(X) ≅ Gₙ for all n ≥ 1. It is the wedge sum of the spaces M(Gₙ, n): their union with the base points glued to one point. For n ≥ 2, any two Moore spaces M(G, n) are homotopy equivalent.

**How the definition helps.** The second claim follows at once from the first: in each degree n ≥ 1, the homology of a wedge sum of CW complexes is the direct sum of the homology of the pieces. The work is the construction. Write G as F/R with F free abelian; then R is free abelian too. Take a wedge of n-spheres, one for each basis element of F. Attach one (n + 1)-cell for each basis element of R by a map that represents it. The cellular chain complex, which computes homology from the cells, is the injection R → F, so the homology is G in degree n only (our own account of Hatcher's construction). Uniqueness for n ≥ 2 uses the Hurewicz theorem and the homology form of Whitehead's theorem. Unlike K(G, n), maps of Moore spaces are not fixed by homology: for n ≥ 3, twice the identity of M(ℤ/2, n) induces zero on homology but is not null-homotopic, since the identity has order 4 (our own).

**Wikipedia:** [Moore space (algebraic topology)](https://en.wikipedia.org/wiki/Moore_space_%28algebraic_topology%29). It says: “In algebraic topology, a branch of mathematics, Moore space is the name given to a particular type of topological space that is the homology analogue of the Eilenberg–Maclane spaces of homotopy theory, in the sense that it has only one nonzero homology (rather than homotopy) group. … It's also sensible to require (as Moore did) that X be simply-connected if n&gt;1.”

**Sources:**

- [J. C. Moore, On homotopy groups of spaces with a single non-vanishing homology group, Annals of Mathematics 59 (1954) 549–557](https://doi.org/10.2307/1969718)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A connected CW complex is aspherical exactly when its universal cover is contractible, and then its fundamental group fixes its homotopy type

**Remember:** A path-connected space X is aspherical when all its higher homotopy groups vanish: πₙ(X) = 0 for every n ≥ 2.

*True by definition.* MSC 55P20 (Eilenberg-Mac Lane spaces), 57M10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The homotopy group πₙ(X) of a space X with a base point is the set of maps Sⁿ → X that respect base points, up to homotopy (deformation). A path-connected space X is aspherical if πₙ(X) = 0 for every n ≥ 2. A CW complex is a space built from cells. The universal cover of a connected CW complex X is a simply connected space (path-connected, with trivial π₁) with a covering map to X: each point of X has an open neighbourhood U whose preimage is a disjoint union of copies of U.

**Problem.** A connected CW complex is aspherical exactly when its universal cover is contractible. So the torus Tⁿ, which ℝⁿ covers, is aspherical, and so is every closed surface other than S² and ℝP², since ℝ² covers it. Let X be a connected CW complex with a 0-cell x₀, and let Y be an aspherical connected CW complex. Then every homomorphism π₁(X, x₀) → π₁(Y, y₀) is induced by a map (X, x₀) → (Y, y₀), and this map is unique up to homotopy that fixes x₀. So aspherical CW complexes with isomorphic fundamental groups are homotopy equivalent.

**How the definition helps.** A covering map induces isomorphisms on πₙ for n ≥ 2, because maps and homotopies of spheres of dimension n ≥ 2 lift to the cover. So X is aspherical exactly when all homotopy groups of its universal cover vanish. Whitehead's theorem, which carries the work, makes such a cover contractible. The map into Y is built cell by cell. The homomorphism says where the 1-cells go. Each 2-cell extends, because its boundary loop is trivial in π₁(X) and so goes to a trivial loop. Each cell of dimension n + 1 ≥ 3 extends because πₙ(Y) = 0, which is the definition (our own summary of Hatcher's proof).

**Wikipedia:** [Aspherical space](https://en.wikipedia.org/wiki/Aspherical_space). It says: “If one works with CW complexes, one can reformulate this condition: an aspherical CW complex is a CW complex whose universal cover is contractible. Indeed, contractibility of a universal cover is the same, by Whitehead's theorem, as asphericality of it.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The loop space of a K(G, n) is a K(G, n − 1), and a CW complex of type K(G, n) is unique up to homotopy equivalence

**Remember:** An Eilenberg–MacLane space K(G, n) is a path-connected space with πₙ ≅ G and πₖ = 0 for every other k ≥ 1.

*True by definition.* MSC 55P20 (Eilenberg-Mac Lane spaces), 55P35. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The homotopy group πₖ(X) of a space X with a base point is the set of maps Sᵏ → X that respect base points, up to homotopy (deformation). Let n ≥ 1, and let G be a group, abelian if n ≥ 2. An Eilenberg–MacLane space of type K(G, n) is a path-connected space X with πₙ(X) ≅ G and πₖ(X) = 0 for every other k ≥ 1. The circle is a K(ℤ, 1). The infinite real projective space ℝP<sup>∞</sup> is a K(ℤ/2, 1). The infinite complex projective space ℂP<sup>∞</sup> is a K(ℤ, 2).

**Problem.** Let n ≥ 2 and let X be a K(G, n). Then the loop space ΩX, the space of loops in X that start and end at the base point, is a K(G, n − 1). For every n and G there is a CW complex (a space built from cells) that is a K(G, n). Any two CW complexes of type K(G, n) are homotopy equivalent: there are maps both ways whose composites are homotopic to the identity maps.

**How the definition helps.** The first claim is the definition and one fact: a map Sᵏ → ΩX that respects base points is the same as such a map Sᵏ⁺¹ → X. So πₖ(ΩX) ≅ πₖ₊₁(X) for k ≥ 0, and the one nonzero group moves down one degree (our own account). The work is in the other two claims. To build a K(G, n), take one n-sphere for each generator of G, attach (n + 1)-cells for the relations, and then attach higher cells to kill the higher homotopy groups. For uniqueness, one maps this complex, cell by cell, to any other CW complex of type K(G, n) by a map that is an isomorphism on πₙ. By Whitehead's theorem, a map of connected CW complexes that is an isomorphism on all homotopy groups is a homotopy equivalence (our own summary of Hatcher's proof).

**Wikipedia:** [Eilenberg–MacLane space](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93MacLane_space). It says: “Assuming that G is abelian in the case that n &gt; 1, Eilenberg–MacLane spaces of type K(G,n) always exist, and are all weak homotopy equivalent. … Since taking the loop space lowers the homotopy groups by one slot, we have a canonical homotopy equivalence K(G,n) ≃ ΩK(G,n+1), …”

**Sources:**

- [S. Eilenberg and S. MacLane, Relations between homology and homotopy groups of spaces, Annals of Mathematics 46 (1945) 480–509](https://doi.org/10.2307/1969165)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Spanier–Whitehead duality is monoidal duality in the stable homotopy category

**Remember:** Spanier–Whitehead duality pairs spectra X and D via maps D ∧ X → S and S → X ∧ D, for the sphere spectrum S, whose zigzag composites are identities.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P25 (Spanier-Whitehead duality), 55P42. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** In a symmetric monoidal category, a dual of X is an object D with maps D ⊗ X → 1 and 1 → X ⊗ D whose two zigzag composites are the identities of X and D. Spanier–Whitehead duality is this duality for the smash product of spectra, with the sphere spectrum as unit. The trace of a map is coevaluation, then the map with a swap of factors, then evaluation (our own).

**Problem.** Atiyah duality identifies the S-dual of Σ∞₊X for a closed smooth manifold X with the Thom spectrum of its stable normal bundle. The trace of the identity on Σ∞₊X equals the Euler characteristic of X.

**How the definition helps.** The definition needs only the smash product, so a dual and the trace of the identity make sense for every spectrum that has a dual. Atiyah duality embeds X in a sphere and identifies the dual of Σ∞₊X with the Thom spectrum of the stable normal bundle (our own). The trace of the identity is then a map from the sphere spectrum to itself, and the Lefschetz trace formula gives its degree as the Euler characteristic of X (our own).

**nLab:** [Spanier-Whitehead duality](https://ncatlab.org/nlab/show/Spanier-Whitehead+duality). It says: “Using this one shows that the trace on the identity on Σ<sup>∞</sup>₊X -- its categorical dimension -- is the Euler characteristic of X.”

**Sources:**

- [Albrecht Dold, Dieter Puppe, Duality, trace and transfer, Proceedings of the Steklov Institute of Mathematics 1984, issue 4 (translation of Trudy Mat. Inst. Steklov 154 (1983)); earlier version in Proc. Int. Conf. Geometric Topology, Warsaw 1978, PWN (1980) 81–102](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/doldpup2.pdf)
- [Edwin H. Spanier, J. H. C. Whitehead, Duality in homotopy theory, Mathematika 2 (1955) 56–80](https://doi.org/10.1112/S002557930000070X)

### Groupoid models of BG make free loop components classifying spaces of centralizers

**Remember:** The conjugation groupoid of a discrete group G has elements g ∈ G as objects and arrows h : g → hgh⁻¹ for h ∈ G, composed by multiplying labels.

*True by definition.* MSC 55P35 (Loop spaces), 55R35. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a discrete group G, the conjugation groupoid has the elements g of G as objects and an arrow h from g to hgh⁻¹ for each h, composed by multiplying labels. It is the groupoid of functors from ℤ to G and their natural isomorphisms, which models free loops in BG (our own).

**Problem.** The free loop space of BG, the space of all maps from the circle to BG, has one component for each conjugacy class of G. The component of g is homotopy equivalent to BC(g), where the centralizer C(g) is the subgroup of elements that commute with g.

**How the definition helps.** Its connected components are the conjugacy classes, and the arrows from g to itself form the centralizer C(g) (our own). A connected groupoid is equivalent to the automorphism group of one object, so each component has classifying space BC(g) (our own).

**nLab:** [free loop space of classifying space](https://ncatlab.org/nlab/show/free+loop+space+of+classifying+space). It says: “This shows that the hom-groupoid is the action groupoid of the conjugation action”

**Sources:** none listed.

### Pointed maps out of the reduced suspension are pointed maps into the loop space, so πₙ₊₁(Y) is πₙ of the loop space

**Remember:** The loop space ΩY is all loops \[0, 1\] → Y based at y₀, with the compact-open topology and the constant loop as base point.

*True by definition.* MSC 55P35 (Loop spaces), 55P40, 55Q05. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let Y be a pointed space, a space with a base point y₀. The loop space ΩY is the set of loops at y₀, the continuous maps γ : \[0, 1\] → Y with γ(0) = γ(1) = y₀. It has the compact-open topology, generated by the sets of loops that send a given compact subset of \[0, 1\] into a given open subset of Y. Its base point is the constant loop. For a pointed space X, the reduced suspension ΣX is X × \[0, 1\] with the two ends, the points (x, 0) and (x, 1), and the segment of points (x₀, t) collapsed to one point.

**Problem.** For all pointed spaces X and Y, with no further condition, the rule g(x)(t) = f(x, t) is a bijection between the pointed maps f : ΣX → Y and the pointed maps g : X → ΩY. Here pointed means that base points go to base points. The bijection respects homotopy through pointed maps. Since ΣSⁿ is Sⁿ⁺¹, this gives πₙ₊₁(Y) ≅ πₙ(ΩY) for every n ≥ 0, where πₙ is the set of pointed homotopy classes of maps from Sⁿ. For n ≥ 1 this is an isomorphism of groups. For n = 0 it says that the path components of ΩY are the elements of the fundamental group π₁(Y).

**How the definition helps.** A loop for each point of X is a function on X × \[0, 1\]. The collapsed parts of ΣX say exactly that each g(x) is a loop at y₀ and that g(x₀) is the constant loop (our own account). The work is the continuity: f is continuous on X × \[0, 1\] exactly when g is continuous for the compact-open topology. This holds for every space X because \[0, 1\] is compact Hausdorff. For homotopies, ΣX × \[0, 1\] is again a quotient of X × \[0, 1\] × \[0, 1\], for the same reason. Conditions on X enter only if one asks the bijection to be a homeomorphism between spaces of maps (our own).

**Wikipedia:** [Loop space](https://en.wikipedia.org/wiki/Loop_space), [Suspension (topology)](https://en.wikipedia.org/wiki/Suspension_%28topology%29). It says: “As a functor, the free loop space construction is right adjoint to cartesian product with the circle, while the loop space construction is right adjoint to the reduced suspension.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Defining cofibers as homotopy pushouts makes the second cofiber a suspension

**Remember:** The homotopy cofiber C(f) of a pointed map f : X → Y is the homotopy pushout of Y ← X → ∗, attaching the cone on X to Y along f.

*True by definition.* MSC 55P40 (Suspensions), 55P05. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For a map f : X → Y of pointed spaces, the homotopy cofiber C(f) is the homotopy pushout of Y ← X → ∗. Concretely, attach the cone on X to Y along f.

**Problem.** Let X and Y be well-pointed, meaning that the inclusion of the base point is a cofibration. Then the homotopy cofiber of the inclusion Y → C(f) is homotopy equivalent to the reduced suspension ΣX.

**How the definition helps.** Two homotopy pushout squares placed side by side form a homotopy pushout (our own). Pasting the square for C(f) with the square for the cofiber of Y → C(f) gives a homotopy pushout of ∗ ← X → ∗ (our own). That pointed homotopy pushout is the reduced suspension ΣX.

**nLab:** [mapping cone](https://ncatlab.org/nlab/show/mapping+cone). It says: “to the terminal object is the suspension object”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §4.3, cofibration sequences](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### Defining suspension as smashing with a circle makes maps out of it a group

**Remember:** The smash product X ∧ Y collapses the base-point axes X ∨ Y in X × Y to a point, so the reduced suspension is ΣX = S¹ ∧ X.

*True by definition. Confidence: low.* MSC 55P40 (Suspensions), 55Q05, 14F42. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For pointed spaces X and Y, the wedge X ∨ Y is their disjoint union with the two base points identified. The smash product X ∧ Y is X × Y with the subspace X ∨ Y, the two axes through the base point, collapsed to one point. The reduced suspension of X is ΣX = S¹ ∧ X, where S¹ is the circle with a base point.

**Problem.** For pointed CW complexes X and Y, the set \[ΣX, Y\] of pointed homotopy classes of maps is a group, natural in X and Y, and \[Σ²X, Y\] is an abelian group. In the pointed motivic homotopy category over a field, write S<sup>p,q</sup> = S<sup>p−q</sup> ∧ 𝔾<sub>m</sub><sup>∧q</sup>, with p − q simplicial circles, so that ℙ¹ ≃ S<sup>2,1</sup>. Then \[S<sup>p,q</sup> ∧ X, Y\] is a group when p − q ≥ 1 and an abelian group when p − q ≥ 2.

**How the definition helps.** The circle has a pinch map S¹ → S¹ ∨ S¹ that identifies the point opposite the base point with the base point. Smashing with X distributes over the wedge, so the pinch gives a map ΣX → ΣX ∨ ΣX, and two maps ΣX → Y combine into one (our own). The group laws hold up to homotopy because they hold for the circle, where the sum is the composite of loops (our own). For Σ²X = S¹ ∧ S¹ ∧ X there are two such sums, one for each circle, that satisfy the interchange law, so they agree and commute by the Eckmann–Hilton argument (our own). The argument uses a simplicial circle, so the motivic statement counts p − q (our own). The work is point-set topology: the smash product is associative and distributes over the wedge in a convenient category, such as compactly generated spaces.

**Wikipedia:** [Suspension (topology)](https://en.wikipedia.org/wiki/Suspension_%28topology%29). It says: “One can show that the reduced suspension of X is homeomorphic to the smash product of X with the unit circle S¹.”

**Sources:**

- [F. Morel and V. Voevodsky, 𝔸¹-homotopy theory of schemes, Publ. Math. IHÉS 90 (1999), 45–143](https://doi.org/10.1007/BF02698831)

### Suspension is an isomorphism on πₖ of an (n − 1)-connected CW complex for k &lt; 2n − 1, so πₙ(Sⁿ) ≅ ℤ

**Remember:** The suspension homomorphism E : πₖ(X) → πₖ₊₁(ΣX) sends the homotopy class of f to that of Σf, and the stable range is where E is an isomorphism.

*Makes the theorem clean to state or prove.* MSC 55P40 (Suspensions), 55Q40. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let X be a space with base point x₀. Its reduced suspension ΣX is X × \[0, 1\] with the two ends X × 0 and X × 1 and the segment x₀ × \[0, 1\] crushed to one point. So ΣSᵏ is the sphere Sᵏ⁺¹, and a map f : Sᵏ → X gives a map Σf : Sᵏ⁺¹ → ΣX. The homotopy group πₖ(X) is the set of maps Sᵏ → X that respect base points, up to homotopy (deformation). The suspension homomorphism E : πₖ(X) → πₖ₊₁(ΣX) sends the class of f to the class of Σf. The stable range is the range of k in which E is an isomorphism.

**Problem.** This is the Freudenthal suspension theorem. Let X be a CW complex, a space built from cells, with a 0-cell as base point. Let n ≥ 1, and suppose that X is (n − 1)-connected: X is path-connected and πᵢ(X) = 0 for 1 ≤ i &lt; n. Then E : πₖ(X) → πₖ₊₁(ΣX) is an isomorphism for k &lt; 2n − 1 and is onto for k = 2n − 1. So πₙ(Sⁿ) ≅ ℤ for every n ≥ 1, generated by the identity map. At the edge of the range, E : π₃(S²) → π₄(S³) is a map from ℤ onto ℤ/2.

**How the definition helps.** Since E is defined on maps, it sends the identity of Sⁿ to the identity of Sⁿ⁺¹. The sphere Sⁿ is (n − 1)-connected. So E : πₙ(Sⁿ) → πₙ₊₁(Sⁿ⁺¹) is onto for n = 1 and an isomorphism for n ≥ 2. Since π₁(S¹) ≅ ℤ, the group π₂(S²) is cyclic and generated by the identity. The degree, the integer by which a map multiplies H₂(S²) ≅ ℤ, sends the identity to 1, so π₂(S²) ≅ ℤ (our own account of the corollary). The work is the theorem itself, which the quoted article derives from the homotopy excision theorem. The quoted statement starts from an n-connected space, so its bounds read k ≤ 2n and k = 2n + 1.

**Wikipedia:** [Freudenthal suspension theorem](https://en.wikipedia.org/wiki/Freudenthal_suspension_theorem). It says: “The theorem is a corollary of the homotopy excision theorem. … The suspension theorem then states that the induced map on homotopy groups is an isomorphism if k ≤ 2n and an epimorphism if k = 2n + 1.”

**Sources:**

- [H. Freudenthal, Über die Klassen der Sphärenabbildungen I. Große Dimensionen, Compositio Mathematica 5 (1938) 299–314](http://www.numdam.org/item?id=CM_1938__5__299_0)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The suspension of Sⁿ is Sⁿ⁺¹, and for a CW complex the reduced suspension has the same homotopy type

**Remember:** The suspension SX glues two cones on X along their bases by collapsing both ends of X × \[0, 1\], and ΣX also collapses {x₀} × \[0, 1\].

*True by definition.* MSC 55P40 (Suspensions), 55P05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The suspension SX of a space X is X × \[0, 1\] with the bottom end, the points (x, 0), collapsed to one point, and the top end, the points (x, 1), collapsed to another point. It is two cones on X glued along their bases. If X has a base point x₀, the reduced suspension ΣX is SX with the segment of points (x₀, t) also collapsed to a point, which is the base point of ΣX.

**Problem.** The suspension of the sphere Sⁿ is homeomorphic to Sⁿ⁺¹ for every n ≥ 0. Let X be a CW complex, a space built by attaching discs of growing dimension along their boundary spheres, and let the base point x₀ be one of its 0-dimensional cells. Then the quotient map SX → ΣX is a homotopy equivalence, a map with an inverse up to homotopy. The reduced suspension ΣSⁿ is also homeomorphic to Sⁿ⁺¹.

**How the definition helps.** The two collapsed ends are the two poles of the sphere (our own account). The map (x, t) ↦ (sin(πt) x, cos(πt)) sends Sⁿ × \[0, 1\] onto the unit sphere in ℝⁿ⁺¹ × ℝ. It identifies only the points that SSⁿ identifies. So it gives a continuous bijection from the compact space SSⁿ to the Hausdorff space Sⁿ⁺¹, and such a map is a homeomorphism. ΣSⁿ is this sphere with an arc from pole to pole collapsed, which is again a sphere (our own). For the second claim, SX is a CW complex, and the segment over x₀ is a contractible subcomplex. Collapsing a contractible subcomplex of a CW complex is a homotopy equivalence. The work is in that theorem. It rests on the homotopy extension property: a homotopy of maps given on a subcomplex extends to the whole complex.

**Wikipedia:** [Suspension (topology)](https://en.wikipedia.org/wiki/Suspension_%28topology%29). It says: “In rough terms, S increases the dimension of a space by one: for example, it takes an n-sphere to an (n + 1)-sphere for n ≥ 0. … For well-behaved spaces, such as CW complexes, the reduced suspension of X is homotopy equivalent to the unbased suspension.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Adding infinite spectra makes Brown representability hold in the stable homotopy category

**Remember:** The stable homotopy category of spectra enlarges finite CW complexes and formal desuspensions with infinite spectra so every family has a wedge.

*Makes the theorem clean to state or prove.* MSC 55P42 (Stable homotopy theory, spectra), 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The stable homotopy category of spectra enlarges the Spanier–Whitehead category of finite CW complexes and their formal desuspensions. It adds infinite spectra, so every family of spectra, even an infinite one, has a wedge.

**Problem.** Let h be a contravariant functor from the stable homotopy category to abelian groups. If h turns wedges into products and cofiber sequences into exact sequences, then h(X) ≅ \[X, E\] for some spectrum E.

**How the definition helps.** Brown's proof builds the representing spectrum E by attaching cells infinitely often, so it needs infinite spectra and arbitrary wedges (our own). The Spanier–Whitehead category lacks these wedges, and the theorem fails there.

**nLab:** [Spanier-Whitehead category](https://ncatlab.org/nlab/show/Spanier-Whitehead+category). It says: “As a consequence, in particular a Brown representability theorem does not hold in the SW-category.”

**Wikipedia:** [Brown's representability theorem](https://en.wikipedia.org/wiki/Brown%27s_representability_theorem). It says: “A similar statement does, however, hold for spectra instead of CW complexes.”

**Sources:**

- [Edgar H. Brown, Cohomology theories, Annals of Mathematics 75 (1962) 467–484](https://doi.org/10.2307/1970209)

### Dualizable spectra are exactly the finite spectra

**Remember:** A spectrum X is dualizable if maps DX ∧ X → S and S → X ∧ DX with the sphere spectrum S satisfy the triangle identities, and compact if \[X, −\] takes wedges to direct sums.

*Makes the theorem clean to state or prove.* MSC 55P42 (Stable homotopy theory, spectra), 55P25, 18G80. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A spectrum X is dualizable when it has a dual DX, with maps DX ∧ X → S and S → X ∧ DX for the sphere spectrum S that satisfy the two triangle identities. It is compact when maps out of it, \[X, −\], turn every wedge of spectra into the direct sum of the groups.

**Problem.** A spectrum is dualizable exactly when it is compact, and exactly when it is finite. A finite spectrum is a desuspension of the suspension spectrum of a finite CW complex.

**How the definition helps.** Duality turns maps out of X into smashing with DX, which commutes with wedges, so dualizable spectra are compact (our own). Finite spectra are dualizable, because the sphere is and duals survive cofibre sequences and retracts (our own). A compact spectrum is a retract of a finite stage of its cell filtration, and such a retract is finite (our own).

**nLab:** [dualizable object](https://ncatlab.org/nlab/show/dualizable+object). It says: “a spectrum is dualizable in the stable homotopy category with its smash product precisely if it is a finite spectrum.”

**Sources:** none listed.

### For an Ω-spectrum E the group πₙ(E) is πₙ₊ₖ(Eₖ) for every k, so complex K-theory has homotopy groups in negative degrees

**Remember:** A spectrum E has pointed spaces Eₖ and maps ΣEₖ → Eₖ₊₁ with πₙ(E) the direct limit of πₙ₊ₖ(Eₖ), and is an Ω-spectrum when each Eₖ → ΩEₖ₊₁ is a weak homotopy equivalence.

*True by definition.* MSC 55P42 (Stable homotopy theory, spectra), 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A spectrum E is a sequence of spaces with base points E₀, E₁, E₂, … and structure maps ΣEₖ → Eₖ₊₁. Here ΣX is the reduced suspension: X × \[0, 1\] with both ends and the segment over the base point crushed to a point. The homotopy group πₘ(X) is the set of maps Sᵐ → X that respect base points, up to homotopy. Suspending a map Sᵐ → Eₖ and then applying the structure map gives a map πₘ(Eₖ) → πₘ₊₁(Eₖ₊₁). For every integer n, positive or negative, πₙ(E) is the direct limit of the groups πₙ₊ₖ(Eₖ) as k grows. A structure map is the same as a map Eₖ → ΩEₖ₊₁ into the space of loops at the base point. E is an Ω-spectrum if each of these maps is a weak homotopy equivalence: a bijection on path components and an isomorphism on all homotopy groups.

**Problem.** Let E be an Ω-spectrum. Then every map in the direct limit is a bijection, so πₙ(E) ≅ πₙ₊ₖ(Eₖ) for every k ≥ 0 with n + k ≥ 0. The spectrum of complex K-theory is an Ω-spectrum with E₂ₖ = ℤ × BU and E₂ₖ₊₁ = U, where U is the infinite unitary group and BU is its classifying space. So it has πₙ ≅ ℤ for every even n and πₙ = 0 for every odd n, in negative degrees as well. By contrast the sphere spectrum, with Eₖ = Sᵏ, has πₙ = 0 for all n &lt; 0.

**How the definition helps.** For an Ω-spectrum the map πₘ(Eₖ) → πₘ₊₁(Eₖ₊₁) is the map that Eₖ → ΩEₖ₊₁ induces on πₘ, followed by the isomorphism πₘ(ΩEₖ₊₁) ≅ πₘ₊₁(Eₖ₊₁). The first map is a bijection by the definition of an Ω-spectrum (our own account). The work is to build Ω-spectra. For complex K-theory, Bott periodicity gives the weak homotopy equivalence ℤ × BU → ΩU. The other map, U → Ω(ℤ × BU), needs no Bott periodicity: the loops lie in one component BU, and ΩBU ≃ U holds for every classifying space of a group (our own).

**Wikipedia:** [Spectrum (topology)](https://en.wikipedia.org/wiki/Spectrum_%28topology%29). It says: “Given a spectrum E define the homotopy group πₙ(E) as the colimit πₙ(E) = lim<sub>→k</sub> πₙ₊ₖ(Eₖ) … A spectrum is said to be connective if its πₖ are zero for negative k.”

**Sources:**

- [G. W. Whitehead, Generalized homology theories, Transactions of the American Mathematical Society 102 (1962) 227–283](https://doi.org/10.1090/S0002-9947-1962-0137117-6)

### For orthogonal spectra, naive stable homotopy groups detect stable equivalences

**Remember:** An orthogonal spectrum is based spaces Xₙ with continuous O(n)-actions and O(n) × O(m)-equivariant maps Xₙ ∧ Sᵐ → Xₙ₊ₘ respecting iteration and m = 0.

*Rules out counterexamples.* MSC 55P42 (Stable homotopy theory, spectra), 55Q10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** An orthogonal spectrum is a sequence of based spaces Xₙ with structure maps Xₙ ∧ Sᵐ → Xₙ₊ₘ. Each Xₙ has a continuous action of the orthogonal group O(n), not only of a discrete symmetric group. The structure maps are O(n) × O(m)-equivariant for the block-sum action, respect iteration, and are the identity for m = 0.

**Problem.** A map of orthogonal spectra is a stable equivalence exactly when it is an isomorphism on the naive stable homotopy groups πₙ(X) = colimₖ πₖ₊ₙ(Xₖ). A stable equivalence is a map that becomes an isomorphism in the stable homotopy category.

**How the definition helps.** The quotients O(q)/O(q − n) are Stiefel manifolds that become highly connected as q grows, and this makes the naive groups detect stable equivalences (our own). For symmetric spectra the matching quotients of symmetric groups are discrete (our own). There the map λ from F₁S¹ to F₀S⁰ is a stable equivalence that the naive groups miss (our own).

**nLab:** [symmetric spectrum](https://ncatlab.org/nlab/show/symmetric+spectrum), [orthogonal spectrum](https://ncatlab.org/nlab/show/orthogonal+spectrum), [Model categories of diagram spectra](https://ncatlab.org/nlab/show/Model+categories+of+diagram+spectra), [semistable symmetric spectrum](https://ncatlab.org/nlab/show/semistable+symmetric+spectrum). It says: “Among the various (now) common models for spectra, this issue is unique to symmetric spectra”

**Sources:**

- [M. A. Mandell, J. P. May, S. Schwede, B. Shipley, Model categories of diagram spectra, Proc. London Math. Soc. 82 (2001) 441–512](https://doi.org/10.1112/S0024611501012692)
- [Mark Hovey, Brooke Shipley, Jeff Smith, Symmetric spectra, J. Amer. Math. Soc. 13 (2000) 149–208, arXiv:math/9801077](https://arxiv.org/abs/math/9801077)

### Spanier–Whitehead duality makes Alexander duality a formal consequence

**Remember:** A Spanier–Whitehead dual of a spectrum A is a spectrum D with maps D ∧ A → S and S → A ∧ D satisfying the triangle identities for the sphere spectrum S.

*True by definition.* MSC 55P42 (Stable homotopy theory, spectra), 55P25, 55M05. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A Spanier–Whitehead dual of a spectrum A is a spectrum D with maps D ∧ A → S and S → A ∧ D that satisfy the two triangle identities. Here S is the sphere spectrum.

**Problem.** Let X be a proper, nonempty compact neighbourhood retract in the sphere Sⁿ. Then H̃ᵢ(Sⁿ ∖ X) ≅ H̃ⁿ⁻ⁱ⁻¹(X) for reduced homology and cohomology (Alexander duality).

**How the definition helps.** For a compact neighbourhood retract X in Sⁿ, the suspension spectrum of Sⁿ ∖ X, desuspended n − 1 times, is a dual of that of X (our own). Homology with coefficients in a spectrum turns into cohomology of its dual, so applying the integral Eilenberg–MacLane spectrum gives Alexander duality. The shift n − 1 produces the complementary degree n − i − 1 (our own).

**Wikipedia:** [Spanier–Whitehead duality](https://en.wikipedia.org/wiki/Spanier%E2%80%93Whitehead_duality). It says: “Taking homology and cohomology with respect to an Eilenberg–MacLane spectrum recovers Alexander duality formally.”

**Sources:**

- [Edwin H. Spanier and J. H. C. Whitehead, Duality in homotopy theory, Mathematika 2 (1955) 56–80](https://doi.org/10.1112/s002557930000070x)

### Flat ring spectra make the Adams E₂-term an Ext of comodules

**Remember:** A homotopy commutative ring spectrum E is flat when E∗E = π∗(E ∧ E) is a flat module over E∗ = π∗E.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55T15, 16T05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A homotopy commutative ring spectrum E is flat when E∗E = π∗(E ∧ E) is a flat module over E∗ = π∗E. Then E∗(E ∧ X) ≅ E∗E ⊗ E∗X over E∗, and this gives each E∗X a coaction of E∗E (our own).

**Problem.** For a flat E, the pair (E∗, E∗E) is a Hopf algebroid. If also E∗X is projective over E∗, the E-Adams spectral sequence for maps X → Y has E₂-term given by comodule Ext from E∗X to E∗Y.

**How the definition helps.** Flatness turns iterated E-homology into iterated tensor products, so (E∗, E∗E) is a Hopf algebroid and each E∗X is a comodule (our own). When E∗X is projective over E∗, the Adams cobar complex computes comodule Ext from E∗X to E∗Y (our own).

**nLab:** [Adams spectral sequence](https://ncatlab.org/nlab/show/Adams+spectral+sequence). It says: “the d₁-cohomology of the first page computes the Ext-groups from the E-homology of Y to the E-homology of X, regarded as E•(E)-comodules.”

**Sources:**

- [Douglas Ravenel, A novice's guide to the Adams–Novikov spectral sequence, in Geometric Applications of Homotopy Theory II, Lecture Notes in Mathematics 658, Springer 1978](https://doi.org/10.1007/BFb0068728)

### Modules over the Eilenberg–MacLane ring spectrum HR are chain complexes

**Remember:** The Eilenberg–MacLane ring spectrum HR has π₀HR = R and other πₙ = 0, and a left HR-module is a spectrum M with a unital, coherently associative action HR ∧ M → M.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 18G80, 13D09. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For a ring R, the Eilenberg–MacLane ring spectrum HR has π₀HR = R and no other homotopy groups. A left HR-module is a spectrum M with a unital, coherently associative action HR ∧ M → M.

**Problem.** For every ring R, HR-module spectra and unbounded chain complexes of R-modules have Quillen equivalent model structures. So the homotopy category of HR-modules is the derived category D(R).

**How the definition helps.** Both theories are stable and generated by one free module whose derived endomorphisms have homotopy only in degree zero, equal to Rᵒᵖ for left modules (our own). The Schwede–Shipley Morita theorem then identifies the two module theories (our own).

**nLab:** [stable Dold-Kan correspondence](https://ncatlab.org/nlab/show/stable+Dold-Kan+correspondence). It says: “For R any ring (or ringoid, even) there is a Quillen equivalence H R ModSpectra ≃ Ch<sub>•</sub>(R Mod) between a model category of H R-module spectra over the Eilenberg-MacLane spectrum H R and the model structure on unbounded chain complexes”

**Sources:**

- [Stefan Schwede and Brooke Shipley, Stable model categories are categories of modules, Topology 42 (2003) 103–153](https://doi.org/10.1016/S0040-9383(02)00006-X)
- [Brooke Shipley, HZ-algebra spectra are differential graded algebras, American Journal of Mathematics 129 (2007) 351–379](https://doi.org/10.1353/ajm.2007.0014)

### The fundamental group of an H-space is abelian, with no need for inverses or associativity

**Remember:** An H-space is a pointed space (X, e) with a continuous map μ : X × X → X making e a two-sided unit up to base-point-preserving homotopy.

*True by definition.* MSC 55P45 (H-spaces and duals), 55Q05, 55Q25. arXiv math.AT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An H-space is a space X with a point e and a continuous map μ : X × X → X such that μ(e, e) = e, and the maps x ↦ μ(x, e) and x ↦ μ(e, x) are both homotopic to the identity of X through maps that send e to e. Homotopic means joined by a continuous deformation. So e is a two-sided unit up to homotopy. The definition asks neither for inverses nor for associativity. Some books ask that e is an exact unit; for a CW complex with e a 0-cell, the two definitions give the same spaces.

**Problem.** The fundamental group π₁(X, e) of an H-space is abelian. This covers every topological group, and also spaces that are not groups: the sphere S⁷ with the product of octonions of norm 1, and the space of loops in any pointed space with the composition of loops. By a theorem of Adams, the sphere Sⁿ is an H-space only for n = 0, 1, 3 and 7.

**How the definition helps.** The unit is all that the proof uses (our own account; it is the Eckmann–Hilton argument). Write α · β for the loop α followed by the loop β, c for the constant loop at e, and μ(α, β) for the loop t ↦ μ(α(t), β(t)). Then μ(α · c, c · β) = μ(α, c) · μ(c, β), and the unit condition deforms the right side to α · β. In the same way μ(c · α, β · c) deforms to β · α. Both left sides deform to μ(α, β), because α · c and c · α deform to α. So α · β and β · α have the same class. The definition does none of the work for Adams's theorem. For n ≥ 2, an H-space structure on Sⁿ⁻¹ gives a map S²ⁿ⁻¹ → Sⁿ of Hopf invariant ±1, an integer invariant of such maps. Adams proved that such a map exists only for n = 2, 4 and 8.

**Wikipedia:** [H-space](https://en.wikipedia.org/wiki/H-space), [Hopf invariant](https://en.wikipedia.org/wiki/Hopf_invariant). It says: “The fundamental group of an H-space is abelian. … Adams' Hopf invariant one theorem, named after Frank Adams, states that S⁰, S¹, S³, and S⁷ are the only spheres that are H-spaces.”

**Sources:**

- [J. F. Adams, On the non-existence of elements of Hopf invariant one, Annals of Mathematics 72 (1960), from page 20](https://doi.org/10.2307/1970147)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Evaluating a Γ-space on spheres gives a spectrum, and every connective spectrum arises in this way

**Remember:** A Γ-space is a functor from finite pointed sets to pointed spaces with X(⟨0⟩) = ∗, very special when each X(⟨n⟩) → X(⟨1⟩)ⁿ is a weak equivalence and π₀X(⟨1⟩) is a group.

*True by definition. Confidence: medium.* MSC 55P47 (Infinite loop spaces), 55P42, 19D23. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let ⟨n⟩ be the pointed set {∗, 1, …, n}. A Γ-space is a functor X from finite pointed sets to pointed spaces with X(⟨0⟩) a point. It is very special if the maps ⟨n⟩ → ⟨1⟩ that keep one element give a weak homotopy equivalence X(⟨n⟩) → X(⟨1⟩)ⁿ, and the components of X(⟨1⟩) form a group. An abelian group A gives the Γ-space ⟨n⟩ ↦ Aⁿ, in which a map adds the entries sent to the same element. A Γ-space extends, degree by degree, to pointed simplicial sets, so it has a value X(Sⁿ) on each sphere. A spectrum is a sequence of pointed spaces with a map from the suspension of each one to the next.

**Problem.** For every Γ-space X the spaces X(S⁰), X(S¹), … form a connective spectrum, one with no homotopy groups in negative degrees. Every connective spectrum arises from a very special Γ-space, and the homotopy category of Γ-spaces, with stable equivalences inverted, is equivalent to that of connective spectra (Segal; Bousfield and Friedlander).

**How the definition helps.** Functoriality gives the maps from the suspension of X(Sⁿ) to X(Sⁿ⁺¹), so the spectrum comes for free. Check: for an abelian group A, the value on Sⁿ is the free simplicial A-module on Sⁿ with the base point set to 0. By the Dold–Kan correspondence its only homotopy group is A in degree n, so it is K(A, n) (our own check). The work is the proof of Bousfield and Friedlander that no information is lost.

**Paper or page:** [Units of equivariant ring spectra](https://arxiv.org/abs/0912.4346). It says: “It is well known that very special Γ-spaces and grouplike E<sub>∞</sub> spaces both model connective spectra.”

**Sources:**

- [G. Segal, Categories and cohomology theories, Topology 13 (1974) 293–312](https://doi.org/10.1016/0040-9383(74)90022-6)
- [A. K. Bousfield and E. M. Friedlander, Homotopy theory of Γ-spaces, spectra, and bisimplicial sets, in Geometric Applications of Homotopy Theory II, Lecture Notes in Mathematics 658, Springer, 1978, 80–130](https://doi.org/10.1007/BFb0068711)

### Segal's condition makes Γ-spaces model infinite loop spaces

**Remember:** A Γ-space X is a functor from finite pointed sets to spaces, special when collapse maps give weak equivalences X(n) → X(1)ⁿ, and very special when π₀X(1) is a group.

*Makes the theorem clean to state or prove.* MSC 55P47 (Infinite loop spaces), 55P48, 55P42. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A Γ-space X is a functor from finite pointed sets to spaces. It is special when the n collapse maps from n points to one point, each keeping one point, give weak equivalences X(n) → X(1)ⁿ for all n ≥ 0. It is very special when, in addition, π₀X(1) is a group under the induced multiplication.

**Problem.** For a special Γ-space X, the maps of finite pointed sets give X(1) a multiplication that is unital, associative and commutative up to coherent homotopy. If X is very special, X presents an infinite loop space (Segal's theorem).

**How the definition helps.** The fold map from n points to one point, read through X(n) ≃ X(1)ⁿ, gives a multiplication that is coherently commutative (our own). Segal's recognition theorem deloops X(1) repeatedly when its components form a group (our own).

**nLab:** [Gamma-space](https://ncatlab.org/nlab/show/Gamma-space). It says: “In order for this to be valid, and thus for X to present an infinite loop space, a Γ-space must satisfy the further condition that all the Segal maps … are weak equivalences.”

**Sources:**

- [Graeme Segal, Categories and cohomology theories, Topology 13 (1974) 293–312](https://doi.org/10.1016/0040-9383(74)90022-6)

### Grouplike Eₖ-algebras are exactly the k-fold loop spaces

**Remember:** An Eₖ-algebra is a space with a multiplication for every configuration of disjoint little k-cubes in a big cube, and is grouplike when π₀ forms a group.

*Makes the theorem clean to state or prove.* MSC 55P48 (Loop space machines and operads in algebraic topology), 55P35. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** An Eₖ-algebra is a space with a multiplication for every arrangement of disjoint small k-dimensional cubes inside one big cube, that is, an action of the little k-cubes operad. It is grouplike when its components π₀ form a group.

**Problem.** A space is a k-fold loop space up to homotopy exactly when it is a grouplike Eₖ-algebra (May 1972).

**How the definition helps.** A k-fold loop space consists of maps from a k-cube that send its boundary to the base point. So loops can run inside the small cubes, and reversing a loop gives inverses (our own). May's recognition theorem gives the converse for grouplike Eₖ-algebras in spaces.

**nLab:** [May recognition theorem](https://ncatlab.org/nlab/show/May+recognition+theorem), [little cubes operad](https://ncatlab.org/nlab/show/little+cubes+operad), [delooping hypothesis](https://ncatlab.org/nlab/show/delooping+hypothesis). It says: “iterated loop spaces as "grouplike" En-algebras in the classical homotopy theory of spaces (∞Grpd)”

**Sources:**

- [J. Peter May, The geometry of iterated loop spaces, Lecture Notes in Mathematics 271, Springer (1972)](https://doi.org/10.1007/BFb0067491)
- [Jacob Lurie, Derived Algebraic Geometry VI: E<sub>k</sub> Algebras, arXiv:0911.0018](https://arxiv.org/abs/0911.0018)

### Shape theory sees the Warsaw circle as a circle

**Remember:** The shape of a compact metric space embedded in the Hilbert cube is the pro-homotopy type of its open neighbourhoods linked by inclusions.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P55 (Shape theory). arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Embed the compact metric space X in the Hilbert cube. Its shape is the system of homotopy types of its open neighbourhoods, linked by the inclusions of smaller into larger ones, taken as a pro-homotopy type.

**Problem.** Shape agrees with homotopy type on ANRs. The Warsaw circle has the shape of the circle S¹, although its weak homotopy type sees no circle.

**How the definition helps.** Shape sees only neighbourhoods, and the Warsaw circle has arbitrarily small nested annular neighbourhoods whose inclusions are homotopy equivalences, so its shape is S¹ (our own explanation). For a compact absolute neighbourhood retract, the neighbourhood system is pro-homotopy equivalent to the space itself (our own explanation).

**nLab:** [shape theory](https://ncatlab.org/nlab/show/shape+theory), [Warsaw circle](https://ncatlab.org/nlab/show/Warsaw+circle). It says: “the weak homotopy type fails to give useful information for 'bad' spaces, of which classical examples include the Warsaw Circle”

**Sources:**

- [S. Mardešić, J. Segal, Shapes of compacta and ANR-systems, Fund. Math. 72 (1971) 41–59](https://doi.org/10.4064/fm-72-1-41-59)

### Completion as localization gives every spectrum an arithmetic fracture square

**Remember:** Rationalization localizes at Sℚ and profinite completion is the product of localizations at S/p, where E-localization universally maps X to Z with \[Y, Z\] = 0 for E ∧ Y ≃ 0.

*Makes the theorem clean to state or prove.* MSC 55P60 (Localization and completion in homotopy theory), 55P42. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Rationalization is localization at the rational sphere Sℚ, and profinite completion is the product over all primes p of localizations at the mod-p Moore spectrum S/p. Here localization at E is the universal map from X to a spectrum Z with \[Y, Z\] = 0 whenever E ∧ Y ≃ 0.

**Problem.** For every spectrum X, the square formed by X, its rationalization, its profinite completion and the rationalization of that completion is a homotopy pullback. For spaces the same square needs extra hypotheses, such as nilpotence.

**How the definition helps.** Because both corners are localizations, the square is a pullback once the completion map and its rationalization have the same fibre. That fibre is S(ℚ/ℤ)-acyclic, so it is rational and rationalization leaves it unchanged, for every X (our own outline). The work is Bousfield's theorem that S(ℚ/ℤ)-localization is the product of the p-completions.

**nLab:** [fracture theorem](https://ncatlab.org/nlab/show/fracture+theorem). It says: “the arithmetic fracture theorem says that stable homotopy types (and suitably tame plain homotopy types) canonically decompose into their rationalization and their p-completion for all primes p”

**Sources:**

- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Defining p-completion as Moore spectrum localization gives an Ext formula

**Remember:** The p-completion of X is its universal map to a spectrum Z with \[Y, Z\] = 0 whenever S/p ∧ Y ≃ 0 for the mod-p Moore spectrum S/p.

*Makes the theorem clean to state or prove.* MSC 55P60 (Localization and completion in homotopy theory), 55P42. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a prime p, let S/p be the mod-p Moore spectrum, the cofibre of multiplication by p on the sphere spectrum. The p-completion of X is its universal map to a spectrum Z that S/p-acyclic spectra cannot see: \[Y, Z\] = 0 whenever S/p ∧ Y ≃ 0.

**Problem.** For every spectrum X, the p-completion of X is the function spectrum F(Σ⁻¹Sℤ/p∞, X), with Sℤ/p∞ the Moore spectrum of the Prüfer group ℤ/p∞. Its homotopy fits into a short exact sequence 0 → Ext(ℤ/p∞, πₙX) → πₙ(completion) → Hom(ℤ/p∞, πₙ₋₁X) → 0.

**How the definition helps.** Bousfield shows that F(Σ⁻¹Sℤ/p∞, X) is S/p-local and that X maps to it by an S/p-equivalence, so the universal property makes it the completion. The universal coefficient sequence for maps out of a Moore spectrum then gives the exact sequence (our own explanation).

**nLab:** [Bousfield localization of spectra](https://ncatlab.org/nlab/show/Bousfield+localization+of+spectra). It says: “The localization of spectra at the Moore spectrum S𝔽ₚ is given by the mapping spectrum out of S⁻¹ℤ/p<sup>∞</sup>”

**Sources:**

- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Localization at a set of primes works well for nilpotent spaces

**Remember:** A nilpotent group is T-local when x ↦ x<sup>q</sup> is bijective for every prime q ∉ T, and a connected space is nilpotent when π₁ is nilpotent and acts nilpotently on each higher πₙ.

*Makes the theorem clean to state or prove.* MSC 55P60 (Localization and completion in homotopy theory). arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix a set T of primes. A nilpotent group is T-local when x ↦ x<sup>q</sup> is a bijection for every prime q outside T. A connected space is nilpotent when π₁ is nilpotent and acts nilpotently on each higher πₙ.

**Problem.** For a nilpotent CW space, three conditions agree: being local for homology equivalences with ℤ localized at T, having T-local homotopy groups, and having T-local integral homology groups. Every such space has a localization, unique up to homotopy, that localizes its homotopy and homology groups.

**How the definition helps.** The Postnikov tower of a nilpotent space refines into layers with abelian fibres (our own). So one can localize the space one abelian layer at a time, and the three tests agree layer by layer (our own explanation). Sullivan's nilpotent localization theorem makes this precise and builds the localization. Outside nilpotent spaces these definitions can differ.

**nLab:** [localization of a space](https://ncatlab.org/nlab/show/localization+of+a+space), [nilpotent topological space](https://ncatlab.org/nlab/show/nilpotent+topological+space). It says: “For non-nilpotent spaces, there are multiple inequivalent definitions of localization”

**Sources:**

- [A. K. Bousfield, D. M. Kan, Homotopy Limits, Completions and Localizations, Lecture Notes in Mathematics 304, Springer (1972)](https://doi.org/10.1007/978-3-540-38117-4)
- [Emmanuel Dror, A generalization of the Whitehead theorem, Symposium on Algebraic Topology, Lecture Notes in Mathematics 249, Springer (1971) 13–22](https://doi.org/10.1007/BFb0060891)

### Localizing at a subring of ℚ just tensors homotopy groups with it

**Remember:** With SR the sphere inverting primes invertible in a unital subring R ⊆ ℚ, SR-localization of X is its universal map to Z with \[Y, Z\] = 0 whenever SR ∧ Y ≃ 0.

*Makes the theorem clean to state or prove.* MSC 55P60 (Localization and completion in homotopy theory), 55P62. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a unital subring R ⊆ ℚ, let SR be the sphere spectrum with the primes invertible in R inverted. SR-localization is the universal map from X to a spectrum Z with \[Y, Z\] = 0 whenever SR ∧ Y ≃ 0.

**Problem.** For a subring R of ℚ, the SR-localization of every spectrum X is X ∧ SR, and its homotopy groups are πₙX ⊗ R. For R = ℚ this is rationalization, and the rational stable homotopy category is equivalent to graded ℚ-vector spaces.

**How the definition helps.** Smashing with SR inverts the same primes on every homotopy group, so πₙ(X ∧ SR) = πₙX ⊗ R by filtered colimits (our own outline). The map X → X ∧ SR is an SR-equivalence since SR ∧ SR ≃ SR, and its target is an SR-module, hence SR-local. For R = ℚ, Serre's finiteness theorem makes Sℚ the rational Eilenberg–MacLane spectrum, whose modules are graded rational vector spaces.

**nLab:** [smashing localization](https://ncatlab.org/nlab/show/smashing+localization). It says: “For G a group without torsion, then localization at the Moore spectrum E = SG (in particular p-localization) is smashing”

**Sources:**

- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Restricting to E-local spectra makes every E-equivalence an equivalence

**Remember:** A map f is an E-equivalence if it is an isomorphism on E-homology, and a spectrum X is E-local if every E-equivalence f induces a bijection \[f, X\].

*Rules out counterexamples.* MSC 55P60 (Localization and completion in homotopy theory), 55P42. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Fix a spectrum E. A map f is an E-equivalence when it is an isomorphism on E-homology. A spectrum X is E-local when every E-equivalence f induces a bijection \[f, X\] on homotopy classes of maps into X.

**Problem.** An E-equivalence between two E-local spectra is an equivalence. Hence the E-localization X → LX, the universal map from X to an E-local spectrum, is unique up to unique equivalence.

**How the definition helps.** An E-local spectrum cannot tell an E-equivalence from an isomorphism, so the Yoneda lemma inverts an E-equivalence between local spectra. For f from X to Y, \[f, X\] gives a left inverse g, and \[f, Y\] makes g a right inverse (our own outline). Without locality the claim fails: multiplication by 2 on the sphere spectrum is a rational isomorphism but not an equivalence (our own example).

**nLab:** [Bousfield localization of spectra](https://ncatlab.org/nlab/show/Bousfield+localization+of+spectra). It says: “for every E-equivalence f then \[f,X\]• is an isomorphism;”

**Sources:**

- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Iterated integrals detect the commutator of two loops, which ordinary line integrals cannot

**Remember:** Chen's iterated integral ∫\_γ ω₁…ωₙ of smooth 1-forms along a piecewise smooth path γ integrates their \[0, 1\]-pullbacks f₁(t₁)…fₙ(tₙ) over 0 ≤ t₁ ≤ … ≤ tₙ ≤ 1.

*True by definition. Confidence: medium.* MSC 55P62 (Rational homotopy theory), 58A10, 14F35. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let ω₁, …, ωₙ be smooth 1-forms on a manifold, and let γ be a piecewise smooth path with parameter t in \[0, 1\]. Write the pullback of ω<sub>i</sub> to \[0, 1\] as f<sub>i</sub>(t) dt. Chen's iterated integral ∫<sub>γ</sub> ω₁…ωₙ is the integral of f₁(t₁)f₂(t₂)…fₙ(tₙ) over the region 0 ≤ t₁ ≤ t₂ ≤ … ≤ tₙ ≤ 1. For n = 1 it is the usual line integral.

**Problem.** Let ω₁, ω₂ be closed 1-forms and let α, β be loops at one base point. The iterated integral of ω₁ω₂ over the commutator loop αβα⁻¹β⁻¹, run with α first, is ∫<sub>α</sub> ω₁ · ∫<sub>β</sub> ω₂ − ∫<sub>β</sub> ω₁ · ∫<sub>α</sub> ω₂. On the plane minus 0 and 1, take ω₁ = dz/z, ω₂ = dz/(z − 1), α once counterclockwise around 0 only and β once counterclockwise around 1 only. The value is (2πi)² = −4π², so the commutator loop cannot be shrunk to a point, although every line integral of a closed 1-form over it is 0.

**How the definition helps.** For γ followed by δ, the ordered times both lie on γ, both lie on δ, or the first lies on γ and the second on δ. So ∫<sub>γδ</sub> ω₁ω₂ = ∫<sub>γ</sub> ω₁ω₂ + ∫<sub>γ</sub> ω₁ · ∫<sub>δ</sub> ω₂ + ∫<sub>δ</sub> ω₁ω₂. Reversing a path reverses the order of the forms, and ∫<sub>γ</sub> ω₁ω₂ + ∫<sub>γ</sub> ω₂ω₁ = ∫<sub>γ</sub> ω₁ · ∫<sub>γ</sub> ω₂. With these rules every term for αβα⁻¹β⁻¹ cancels except the two products (our own calculation). The work is the invariance under homotopy. By Stokes' theorem it holds when both forms are closed and ω₁ ∧ ω₂ = 0, as for any two multiples of dz (our own check).

**Paper or page:** [Iterated integrals on the Legendre family of elliptic curves](https://arxiv.org/abs/2507.13790). It says: “K.T. Chen showed that iterated integrals give comparison isomorphisms between the cohomologies of bar complexes and fundamental group rings.”

**Sources:**

- [K.-T. Chen, Iterated path integrals, Bull. Amer. Math. Soc. 83 (1977), 831–879](https://doi.org/10.1090/S0002-9904-1977-14320-6)

### Minimal Sullivan models are unique and show the rational homotopy groups

**Remember:** A simply connected minimal Sullivan ℚ-algebra is free graded-commutative on degree-≥2 generators with degree-+1 d² = 0 sending each generator to sums of products of ≥2 earlier ones.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P62 (Rational homotopy theory). arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A simply connected minimal Sullivan algebra over ℚ is a free graded-commutative algebra on generators of degree at least 2, with a differential of degree +1 that squares to zero. The differential sends each generator to sums of products of at least two earlier generators, so it has no linear part.

**Problem.** Finite-type simply connected minimal Sullivan algebras classify simply connected rational homotopy types of finite type up to isomorphism. The degree-n generator space is dual to the nth rational homotopy group.

**How the definition helps.** With no linear part in the differential, a quasi-isomorphism between minimal algebras is an isomorphism, so the model is unique and its generators are invariants. Any Sullivan model gives the rational homotopy type, but non-minimal ones are far from unique. The deep part is Sullivan's theorem that these algebras model rational homotopy types.

**nLab:** [Sullivan model](https://ncatlab.org/nlab/show/Sullivan+model). It says: “Conversely, every rational space can be obtained from a dg-algebra and the minimal Sullivan algebras provide convenient representatives that correspond bijectively to rational homotopy types under this correspondence.”

**Sources:**

- [D. Sullivan, Infinitesimal computations in topology, Publications Mathématiques de l'IHÉS 47 (1977)](https://doi.org/10.1007/BF02684341)
- [K. Hess, Rational homotopy theory: a brief introduction, arXiv:math/0604626](https://arxiv.org/abs/math/0604626)

### Rational homotopy theory needs nilpotent spaces of finite type

**Remember:** A connected space is nilpotent if π₁ is nilpotent and acts nilpotently on each higher πₙ, and of finite rational type if its rational homology is finite-dimensional in each degree.

*Rules out counterexamples.* MSC 55P62 (Rational homotopy theory), 55P60. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A connected space X is nilpotent when π₁X is a nilpotent group and acts nilpotently on each higher πₙX, so the action is trivial on the quotients of some finite filtration of πₙX. It has finite rational type when its rational homology is finite-dimensional in each degree.

**Problem.** For nilpotent spaces of finite rational type, rational homotopy types correspond to finite-type minimal Sullivan algebras up to isomorphism. A minimal Sullivan algebra is a free graded-commutative differential algebra over ℚ whose differential has no linear part.

**How the definition helps.** Nilpotence excludes classifying spaces of nontrivial acyclic groups, whose rational cohomology agrees with that of a point (our own explanation). Such groups are perfect, so their lower central series never reaches the identity (our own explanation). Sullivan's classification theorem, through piecewise polynomial forms, then gives the correspondence on the stated class.

**nLab:** [rational homotopy theory](https://ncatlab.org/nlab/show/rational+homotopy+theory), [nilpotent topological space](https://ncatlab.org/nlab/show/nilpotent+topological+space). It says: “But by Hurewicz theorem asking that all spaces be simply connected precisely makes all "acyclic spaces" be contractible.”

**Sources:**

- [Dennis Sullivan, Infinitesimal computations in topology, Publ. Math. IHÉS 47 (1977) 269–331](https://doi.org/10.1007/BF02684341)
- [A. K. Bousfield, V. K. A. M. Gugenheim, On PL de Rham theory and rational homotopy type, Memoirs of the AMS 179 (1976)](https://doi.org/10.1090/memo/0179)
- [Daniel Quillen, Rational homotopy theory, Annals of Mathematics 90 (1969) 205–295](https://doi.org/10.2307/1970725)

### Brown representability needs connected pointed spaces

**Remember:** A Brown functor maps the homotopy category of connected pointed CW complexes contravariantly to pointed sets, taking wedges to products and lifting agreeing pairs on homotopy pushouts.

*Makes the theorem clean to state or prove.* MSC 55P65 (Homotopy functors in algebraic topology), 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Brown functor is a contravariant functor from the homotopy category of connected pointed CW complexes to pointed sets that turns arbitrary wedges into products. On every homotopy pushout, two elements that agree on the common part must both come from one element on the pushout.

**Problem.** Brown representability says that every Brown functor is representable: F is \[−, Y\], the homotopy classes of maps into some space Y. In particular, a spectrum represents every additive reduced generalized cohomology theory.

**How the definition helps.** Brown builds Y cell by cell: the wedge condition handles each batch of cells, and the pushout condition glues them on (our own explanation). The construction needs connected pointed CW complexes, and the theorem fails for pointed non-connected or for unpointed spaces. Applying the theorem in each degree of a reduced cohomology theory gives spaces linked by loop equivalences, a spectrum (our own explanation).

**nLab:** [Brown representability theorem](https://ncatlab.org/nlab/show/Brown+representability+theorem). It says: “In particular, there is no Brown representability theorem for functors from the homotopy category of pointed not-necessarily-connected spaces to pointed sets, or for functors from the homotopy category of unpointed spaces to sets.”

**Sources:**

- [Edgar H. Brown, Cohomology theories, Annals of Mathematics 75 (1962) 467–484](https://doi.org/10.2307/1970209)
- [Peter Freyd, Alex Heller, Splitting homotopy idempotents II, J. Pure Appl. Algebra 89 (1993) 93–106](https://doi.org/10.1016/0022-4049(93)90088-b)
- [J. F. Adams, A variant of E. H. Brown's representability theorem, Topology 10 (1971) 185–198](https://doi.org/10.1016/0040-9383(71)90003-6)

### Testing weak equivalences on all fixed points gives Elmendorf's theorem

**Remember:** For a compact Lie group G, a G-map f is a weak G-equivalence when its fixed-point restriction fᴴ is a weak homotopy equivalence for every closed subgroup H.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 18N40. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Fix a compact Lie group G. A G-map f is a weak G-equivalence when, for every closed subgroup H, its restriction fᴴ to the points fixed by H is a weak homotopy equivalence. These fixed points Xᴴ are the G-maps from G/H to X, so they form a presheaf on the orbits G/H (our own).

**Problem.** Elmendorf's theorem says that G-equivariant homotopy theory is equivalent to the homotopy theory of presheaves of spaces on the orbit category of G. The orbit category has the spaces G/H as objects.

**How the definition helps.** The fixed-point presheaf lives on the orbit category, and its objectwise weak equivalences are exactly the weak G-equivalences (our own explanation). Elmendorf's theorem supplies the inverse construction up to homotopy.

**nLab:** [Elmendorf's theorem](https://ncatlab.org/nlab/show/Elmendorf%27s+theorem), [fine model structure on topological G-spaces](https://ncatlab.org/nlab/show/fine+model+structure+on+topological+G-spaces). It says: “For general G, Elmendorf's theorem asserts that the fine equivariant model structure is Quillen equivalent to the model category of simplicial presheaves on the orbit category of G.”

**Sources:**

- [A. D. Elmendorf, Systems of fixed point sets, Trans. Amer. Math. Soc. 277 (1983) 275–284](https://doi.org/10.1090/S0002-9947-1983-0690052-0)

### The join of the spheres Sᵐ and Sⁿ is the sphere Sᵐ⁺ⁿ⁺¹, and the join with two points is the suspension

**Remember:** The join X ∗ Y of nonempty spaces quotients X × Y × \[0, 1\] by identifying (x, y, 0) with the same x and (x, y, 1) with the same y.

*True by definition. Confidence: medium.* MSC 55P99 (Homotopy theory), 54B17, 55P40. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let X and Y be nonempty spaces. The join X ∗ Y is the quotient of X × Y × \[0, 1\] in which all points (x, y, 0) with the same x are identified, and all points (x, y, 1) with the same y are identified. So X ∗ Y contains X at t = 0 and Y at t = 1, and the points (x, y, t) with x and y fixed form a segment from x to y. One writes the point (x, y, t) as the formal sum (1 − t)x + ty.

**Problem.** The join Sᵐ ∗ Sⁿ is homeomorphic to the sphere Sᵐ⁺ⁿ⁺¹ for all m, n ≥ 0. The join of X with one point is the cone on X. The join of X with the two-point space S⁰ is the suspension of X, which is two cones on X glued along X. So the suspension of Sⁿ is Sⁿ⁺¹. The case S¹ ∗ S¹ shows the sphere S³ as two solid tori glued along the torus t = ½.

**How the definition helps.** The formal sum (1 − t)x + ty is close to a formula for a point of a sphere (our own account). Send (x, y, t) to the point (cos(πt/2) x, sin(πt/2) y) of ℝᵐ⁺¹ × ℝⁿ⁺¹. The image is the unit sphere Sᵐ⁺ⁿ⁺¹. At t = 0 the image forgets y, at t = 1 it forgets x, and no other points have the same image. So the map gives a continuous bijection from the compact space Sᵐ ∗ Sⁿ to a Hausdorff space, and such a map is a homeomorphism. The cone and the suspension come from the definition: if Y is one point, nothing is identified at t = 0, and the end t = 1 becomes one point. In S¹ ∗ S¹ the part with t ≤ ½ is S¹ times a cone on S¹, which is a solid torus. The join is associative for locally compact Hausdorff spaces, but not for all spaces.

**Wikipedia:** [Join (topology)](https://en.wikipedia.org/wiki/Join_%28topology%29). It says: “The cone of a topological space X, denoted CX, is a join of X with a single point. The suspension of a topological space X, denoted SX, is a join of X with S⁰ (the 0-dimensional sphere, or, the discrete space with two points).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The smash product of one-point compactifications is the one-point compactification of the product, so Sᵐ ∧ Sⁿ is Sᵐ⁺ⁿ

**Remember:** The smash product X ∧ Y of pointed spaces is (X × Y)/(X ∨ Y), collapsing the wedge sum of the two base-point axes to a single base point.

*True by definition.* MSC 55P99 (Homotopy theory), 54D35, 54B15. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let X and Y be pointed spaces, that is, spaces with chosen base points x₀ and y₀. Inside X × Y, the two axes are the points (x, y₀) and the points (x₀, y). Together they form the wedge sum X ∨ Y, the two spaces glued at their base points. The smash product X ∧ Y is the quotient space (X × Y)/(X ∨ Y), in which the two axes become one point. That point is the base point of X ∧ Y.

**Problem.** Let X and Y be locally compact Hausdorff spaces. The one-point compactification X⁺ is X with one new point, whose neighbourhoods are the complements of the compact subsets of X. Take the new points as base points. Then X⁺ ∧ Y⁺ is homeomorphic to (X × Y)⁺. The sphere Sⁿ is the one-point compactification of ℝⁿ, so the smash product Sᵐ ∧ Sⁿ is homeomorphic to Sᵐ⁺ⁿ for all m, n ≥ 0. In particular S¹ ∧ S¹, the torus with a figure eight collapsed, is the sphere S².

**How the definition helps.** The definition collapses exactly the points that have a coordinate at infinity, and what is left is X × Y (our own account). The space X⁺ × Y⁺ is compact Hausdorff and X⁺ ∨ Y⁺ is closed in it, so the quotient X⁺ ∧ Y⁺ is compact Hausdorff. It contains X × Y as an open subspace whose complement is one point. A compact Hausdorff space is the one-point compactification of the complement of any one of its points, so X⁺ ∧ Y⁺ is (X × Y)⁺. The work is this uniqueness of the one-point compactification. A sphere has a homeomorphism that takes any point to any other point, so every choice of base points gives the same result. Without local compactness the smash product misbehaves: it is not associative for X = Y = ℚ and Z = ℕ (Puppe's example).

**Wikipedia:** [Smash product](https://en.wikipedia.org/wiki/Smash_product), [Alexandroff extension](https://en.wikipedia.org/wiki/Alexandroff_extension). It says: “More generally, the smash product of two spheres Sᵐ and Sⁿ is homeomorphic to the sphere Sᵐ⁺ⁿ. … If X and Y are locally compact Hausdorff, then (X × Y)\* = X\* ∧ Y\* where ∧ is the smash product.”

**Sources:**

- [D. Puppe, Homotopiemengen und ihre induzierten Abbildungen. I, Mathematische Zeitschrift 69 (1958) 299–344](https://doi.org/10.1007/BF01187411)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A covering map induces isomorphisms on πₙ for n ≥ 2, so the circle and the torus have no higher homotopy groups

**Remember:** For n ≥ 1, the homotopy group πₙ(X, x₀) is based homotopy classes of maps (Sⁿ, s₀) → (X, x₀), added by collapsing an equator through s₀.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 57M10, 55Q52. arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Choose a point s₀ of the sphere Sⁿ and a point x₀ of a space X. For n ≥ 1, the homotopy group πₙ(X, x₀) is the set of maps Sⁿ → X that send s₀ to x₀, up to homotopy through such maps. To add two classes, collapse an equator through s₀ to a point, which gives two spheres joined at a point, and use one map on each sphere. For n = 1 this is the fundamental group. A map p : E → X induces a homomorphism p<sub>\*</sub> by composition.

**Problem.** Let p : E → X be a covering map: each point of X has an open neighbourhood whose preimage is a union of disjoint open sets, each mapped homeomorphically onto it. Then p<sub>\*</sub> : πₙ(E, e₀) → πₙ(X, p(e₀)) is an isomorphism for every n ≥ 2. So πₙ(S¹) = 0 for n ≥ 2, because ℝ covers the circle and is contractible. Likewise the torus, which ℝ² covers, has πₙ = 0 for n ≥ 2. Also πₙ(ℝPᵏ) ≅ πₙ(Sᵏ) for n ≥ 2.

**How the definition helps.** The sphere in the definition is the reason. For n ≥ 2 the sphere Sⁿ is path-connected, locally path-connected and simply connected: every loop in it shrinks to a point. By the lifting criterion, a map from such a space lifts through every covering map, with any allowed value at one point. So every map Sⁿ → X that sends s₀ to p(e₀) is p ∘ g with g(s₀) = e₀, and p<sub>\*</sub> is onto. A homotopy from p ∘ g to p ∘ g′ also lifts, starting from g. The lift keeps s₀ at e₀, because the points over p(e₀) form a discrete set. It ends at a lift of p ∘ g′ that agrees with g′ at s₀, so it ends at g′. So p<sub>\*</sub> is one-to-one (our own account of the proof). The work is the lifting criterion and the proof that Sⁿ is simply connected.

**Wikipedia:** [Homotopy group](https://en.wikipedia.org/wiki/Homotopy_group). It says: “In the case of a cover space, when the fiber is discrete, we have that πₙ(E) is isomorphic to πₙ(B) for n &gt; 1, that πₙ(E) embeds injectively into πₙ(B) for all positive n, and that the subgroup of π₁(B) that corresponds to the embedding of π₁(E) has cosets in bijection with the elements of the fiber.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Every map from a CW complex of dimension at most n to an n-connected space is null-homotopic

**Remember:** For n ≥ 0, a space is n-connected if it is nonempty with trivial πₖ for k ≤ n at every base point, and a map is n-connected if it is πₖ-bijective for k &lt; n and surjective for k = n.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 54C20. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Let n ≥ 0. A space X is n-connected if it is nonempty and πₖ(X, x₀) is trivial for all k ≤ n and all x₀. Here πₖ(X, x₀) is the set of classes of maps Sᵏ → X that send a chosen point to x₀, up to homotopies that keep doing so; π₀ is the set of path components. So 0-connected means path-connected. A map f : X → Y is n-connected if the induced map πₖ(X, x₀) → πₖ(Y, f(x₀)) is a bijection for k &lt; n and onto for k = n, for every x₀. This is the convention of the quote; some authors shift n by one.

**Problem.** A nonempty space X is n-connected exactly when every map Sᵏ → X with 0 ≤ k ≤ n extends to a map of the disc Dᵏ⁺¹. So let X be n-connected, and let K be a CW complex of dimension at most n: a space built by attaching discs of dimension at most n along their boundary spheres. Then every map K → X is null-homotopic: it deforms to a constant map. For example, Sⁿ⁺¹ is n-connected.

**How the definition helps.** The extension test turns the theorem into an induction over cells. A map K → X is null-homotopic exactly when it extends to the cone on K, which is K × \[0, 1\] with its top end collapsed to a point. The cone is K and the cone point with one disc of dimension k + 1 attached for each k-cell of K. To extend the map over these discs in order of dimension, one needs only that maps Sᵏ → X with k ≤ n extend over Dᵏ⁺¹ (our own account). The work is the match between the two forms of the definition. A map of Sᵏ extends over Dᵏ⁺¹ exactly when it is null-homotopic, since the disc is the cone on the sphere. The null-homotopy can keep the base point fixed, because the disc contracts to any point of its boundary. That Sⁿ⁺¹ is n-connected is a separate theorem.

**Wikipedia:** [Homotopical connectivity](https://en.wikipedia.org/wiki/Homotopical_connectivity). It says: “n-connectivity for spaces can in turn be defined in terms of n-connectivity of maps: a space X with basepoint x₀ is an n-connected space if and only if the inclusion of the basepoint x₀ ↪︎ X is an n-connected map.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Every map of CW complexes is homotopic to a cellular map, so πₖ(Sⁿ) = 0 for k &lt; n

**Remember:** A cellular map sends the n-skeleton into the n-skeleton for every n.

*Makes the theorem clean to state or prove.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 57Q05, 55Q40. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A CW complex X is a space built by gluing discs Dⁿ, called n-cells, along their boundary spheres, in order of dimension. Its n-skeleton Xⁿ is the union of the cells of dimension at most n. A map f : X → Y of CW complexes is cellular if f(Xⁿ) ⊆ Yⁿ for every n. Two maps are homotopic if a continuous family of maps joins them.

**Problem.** Every map f : X → Y of CW complexes is homotopic to a cellular map. If f is already cellular on a subcomplex A, a closed union of cells, then the homotopy can be chosen to be fixed on A. So πₖ(Sⁿ) = 0 for k &lt; n: every map Sᵏ → Sⁿ that sends base point to base point is homotopic, with the base point fixed, to a constant map.

**How the definition helps.** The definition lets one compare dimensions. Give Sᵏ one 0-cell and one k-cell, and Sⁿ one 0-cell and one n-cell, with the base points as 0-cells. A map of base points is cellular on the 0-cell. A cellular map Sᵏ → Sⁿ sends Sᵏ into the k-skeleton of Sⁿ, and for k &lt; n this is the base point alone. The work is in the theorem. A map of a k-cell can cover a cell of higher dimension, as a space-filling curve covers a square (our own remark). The main step deforms the map, with no change on the lower skeleton, until it misses one point of the higher cell. Then one pushes the image off that cell. Compactness shows that the image of a cell meets only finitely many cells, so finitely many such steps are enough.

**Wikipedia:** [Cellular approximation theorem](https://en.wikipedia.org/wiki/Cellular_approximation_theorem). It says: “The cellular approximation theorem states that any continuous map f : X → Y between CW-complexes X and Y is homotopic to a cellular map, and if f is already cellular on a subcomplex A of X, then we can furthermore choose the homotopy to be stationary on A.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Free homotopy classes of maps from Sⁿ to a path-connected space are the orbits of π₁ on πₙ

**Remember:** A loop acts on a map of a sphere by dragging the base point of the map once around the loop; a space is simple when this never changes the class.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55S37. arXiv math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let πₙ(X, x₀) be the classes of maps Sⁿ → X that send a chosen point s₀ to x₀, up to homotopies that keep s₀ at x₀; π₁ is the fundamental group. For a loop c at x₀ and such a map f, \[c\]·\[f\] is the class of a map g joined to f by a homotopy h<sub>t</sub> that moves the base point along c: h<sub>t</sub>(s₀) = c(t). This defines an action of π₁(X, x₀) on πₙ(X, x₀) by automorphisms; for n = 1 it is conjugation. A path-connected space is simple, or abelian, if the action is trivial for every n ≥ 1.

**Problem.** Let X be path-connected and n ≥ 1. Forgetting the base point gives a bijection from the orbits of π₁(X, x₀) on πₙ(X, x₀) to the set \[Sⁿ, X\] of free homotopy classes: the classes of all maps Sⁿ → X up to all homotopies. For n = 1 these are the conjugacy classes. The real projective plane ℝP² is not simple: π₂(ℝP²) ≅ ℤ, and the nontrivial element of π₁(ℝP²) ≅ ℤ/2 acts by −1. So the free homotopy classes of maps S² → ℝP² match the integers k ≥ 0.

**How the definition helps.** The action is defined by free homotopies, so the theorem is close to the definition. If a free homotopy h<sub>t</sub> joins g to f, both sending s₀ to x₀, then t ↦ h<sub>t</sub>(s₀) is a loop c, and \[g\] = \[c\]·\[f\] by definition. So two classes become equal in \[Sⁿ, X\] exactly when they lie in one orbit. Every map is freely homotopic to one that sends s₀ to x₀: drag the image of s₀ along a path. The work is to show that the action is well defined. For ℝP², the covering map S² → ℝP² identifies π₂(ℝP²) with π₂(S²) ≅ ℤ, measured by degree. Lifting the free homotopy shows that the loop acts through the antipodal map of S², which has degree −1 (our own account).

**Wikipedia:** [Homotopy group](https://en.wikipedia.org/wiki/Homotopy_group). It says: “The set of homotopy classes of maps from a sphere to a path connected space is not the homotopy group, but is essentially the set of orbits of the fundamental group on the homotopy group, and in general has no natural group structure.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Moore paths have variable length, so they compose strictly

**Remember:** A Moore path of length r ≥ 0 is a map \[0, ∞) → X constant on \[r, ∞); matching paths compose by running one after the other and adding lengths.

*Makes the theorem clean to state or prove.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55R05, 18F60. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A Moore path in X is a path with its own length r ≥ 0: a map γ from \[0,∞) to X that is constant on \[r,∞). Compose two paths with matching endpoints by running one after the other and adding their lengths.

**Problem.** Moore paths in a space form a strict category, with strictly associative composition and strict units. The Moore path space factors each map functorially into a trivial Hurewicz cofibration followed by a Hurewicz fibration.

**How the definition helps.** Concatenation places each path at the same time under either bracketing, and inserting a length-zero path changes nothing (our own explanation). The Moore mapping path factorization sends each starting point to the length-zero path and evaluates paths at their endpoints. Barthel and Riehl establish the required Hurewicz cofibration and fibration properties.

**nLab:** [Moore path category](https://ncatlab.org/nlab/show/Moore+path+category), [schedule](https://ncatlab.org/nlab/show/schedule). It says: “The classical Moore path category of a topological space X is a variant on the usual space of paths I → X, but one which yields a strict category (even an internal †-category in Top).”

**Sources:**

- [Tobias Barthel, Emily Riehl, On the construction of functorial factorizations for model categories, Algebr. Geom. Topol. 13 (2013), arXiv:1204.5427](https://arxiv.org/abs/1204.5427)

### The cube definition of homotopy groups makes them abelian from dimension two

**Remember:** For n ≥ 1, πₙ(X) is classes of maps \[0, 1\]ⁿ → X sending the boundary to the base point up to boundary-fixing homotopy, multiplied by placing cubes side by side.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For n ≥ 1, πₙ(X) is the set of homotopy classes of maps from the cube \[0,1\]ⁿ to X that send the boundary to the base point, using homotopies that fix the boundary. Multiply two classes by placing their cubes side by side along a coordinate; when n ≥ 2 there are at least two coordinates to choose from.

**Problem.** For n ≥ 2, the homotopy group πₙ(X) is abelian.

**How the definition helps.** The two coordinate directions give two products with the same unit, the constant map (our own explanation). Splitting a cube into four rectangles gives the interchange law, so the Eckmann–Hilton argument makes the products equal and commutative.

**Wikipedia:** [Homotopy group](https://en.wikipedia.org/wiki/Homotopy_group). It says: “Equivalently, define πₙ(X) to be the group of homotopy classes of maps”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §4.1](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### The Hurewicz homomorphism makes H₁ the abelianized fundamental group, and it is an isomorphism πₙ → Hₙ for an (n − 1)-connected space with n ≥ 2

**Remember:** The Hurewicz homomorphism πₙ(X) → Hₙ(X) into integral homology sends the based homotopy class of f : Sⁿ → X to f\_\*(u) for a fixed generator u of Hₙ(Sⁿ) ≅ ℤ.

*Makes the theorem clean to state or prove.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let X be a path-connected space with a base point. The homotopy group πₙ(X) is the set of maps Sⁿ → X that respect base points, up to homotopy (deformation) through such maps. The homology group Hₙ(X) has integer coefficients here. Fix a generator u of Hₙ(Sⁿ) ≅ ℤ. The Hurewicz homomorphism h : πₙ(X) → Hₙ(X) sends the class of f to f<sub>\*</sub>(u), where f<sub>\*</sub> is the map that f induces on homology. Homotopic maps induce the same map on homology, so h is well defined.

**Problem.** Let X be path-connected. For n = 1, the map h is onto and its kernel is the commutator subgroup, so H₁(X) is π₁(X) made abelian. For n ≥ 2, suppose that X is (n − 1)-connected: πᵢ(X) = 0 for 1 ≤ i &lt; n. Then Hᵢ(X) = 0 for 0 &lt; i &lt; n, and h : πₙ(X) → Hₙ(X) is an isomorphism. The sphere Sⁿ is (n − 1)-connected, so πₙ(Sⁿ) ≅ ℤ for n ≥ 2. The condition is needed: the torus has π₂ = 0 and H₂ ≅ ℤ.

**How the definition helps.** The definition gives one map for all spaces at once, so the theorem is a statement about that map. The map h commutes with every map g : X → Y, because (g ∘ f)<sub>\*</sub> = g<sub>\*</sub> ∘ f<sub>\*</sub>. It is additive because the sum of two classes factors through the map from Sⁿ to two copies of Sⁿ joined at a point that crushes the equator, and this map sends u to (u, u) (our own account). The work is the proof that h is an isomorphism. One replaces X by a CW complex, a space built from cells, with one 0-cell and no other cells below dimension n. Then both groups are computed from the n-cells and the (n + 1)-cells (our own summary of Hatcher's proof).

**Wikipedia:** [Hurewicz theorem](https://en.wikipedia.org/wiki/Hurewicz_theorem). It says: “It is given in the following way: choose a canonical generator uₙ ∈ Hₙ(Sⁿ), then a homotopy class of maps f ∈ πₙ(X) is taken to f<sub>\*</sub>(uₙ) ∈ Hₙ(X).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The n-skeleton of a CW complex has the homotopy groups of the complex below degree n

**Remember:** The n-skeleton of a CW complex is the union of its cells of dimension ≤ n, and its dimension is the largest cell dimension or ∞.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes), 57Q05. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A CW complex X is a space built by gluing discs Dᵏ, called k-cells, along their boundary spheres, in order of dimension. The n-skeleton Xⁿ is the union of the cells of dimension at most n. The dimension of X is the largest dimension of a cell of X, or infinity if there is no largest one. The homotopy group πₖ(X, x₀) is the set of maps Sᵏ → X that send the base point to x₀, up to homotopy through such maps. For k = 1 it is the fundamental group.

**Problem.** Let X be a CW complex and x₀ a point of Xⁿ. The inclusion Xⁿ → X induces a bijection πₖ(Xⁿ, x₀) → πₖ(X, x₀) for k &lt; n and a surjection for k = n. So the fundamental group of X is that of its 2-skeleton. For example, ℝP² is the 2-skeleton of ℝPⁿ, so π₁(ℝPⁿ) ≅ π₁(ℝP²) ≅ ℤ/2 for n ≥ 2.

**How the definition helps.** The definition reduces the theorem to cellular approximation: every map of CW complexes is homotopic to a cellular map, one that sends each skeleton into the skeleton of the same dimension, by a homotopy fixed on a subcomplex where the map is cellular already. Let x₀ be a 0-cell; a path in Xⁿ moves any other base point to one. A map Sᵏ → X with k ≤ n is homotopic to a map into Xᵏ ⊆ Xⁿ. This gives the surjection. Two maps Sᵏ → Xⁿ may be taken cellular. A homotopy between them in X that fixes the base point is a map of the CW complex Sᵏ × \[0, 1\], of dimension k + 1. For k &lt; n it deforms into Xᵏ⁺¹ ⊆ Xⁿ, fixed on the two ends and on the segment of the base point. This gives the injection (our own account; the quote uses the exact sequence of the pair). The work is the approximation theorem. The 1-skeleton does not give π₁: the disc D² has 1-skeleton S¹.

**Wikipedia:** [Cellular approximation theorem](https://en.wikipedia.org/wiki/Cellular_approximation_theorem), [N-skeleton](https://en.wikipedia.org/wiki/N-skeleton). It says: “We have in particular that (X,Xⁿ) is n-connected, so it follows from the long exact sequence of homotopy groups for the pair (X,Xⁿ) that we have isomorphisms πᵢ(Xⁿ) → πᵢ(X) for all i &lt; n and a surjection πₙ(Xⁿ) → πₙ(X).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The relative homotopy groups of a pair join the homotopy groups of the space and of the subspace in a long exact sequence

**Remember:** For n ≥ 1, the relative homotopy group πₙ(X, A, x₀) is classes of maps Dⁿ → X sending Sⁿ⁻¹ into A and s₀ ∈ Sⁿ⁻¹ to x₀ ∈ A, up to homotopies preserving both.

*True by definition.* MSC 55Q05 (Homotopy groups, general; sets of homotopy classes). arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let A be a subspace of X, x₀ a point of A, and s₀ a point of the boundary sphere Sⁿ⁻¹ of the disc Dⁿ. For n ≥ 1, πₙ(X, A, x₀) is the set of maps Dⁿ → X that send Sⁿ⁻¹ into A and s₀ to x₀, up to homotopy through such maps. It is a group for n ≥ 2 and abelian for n ≥ 3. For n = 1 it is only a set with a base point, the class of the constant map. If A is the point x₀, it is the homotopy group πₙ(X, x₀) of classes of maps Sⁿ → X that send a chosen point to x₀.

**Problem.** The sequence … → πₙ(A, x₀) → πₙ(X, x₀) → πₙ(X, A, x₀) → πₙ₋₁(A, x₀) → … → π₁(X, A, x₀) → π₀(A) → π₀(X) is exact: the image of each map is the kernel of the next. The first two maps come from inclusions, and the third restricts a map of Dⁿ to Sⁿ⁻¹. Here π₀ is the set of path components. The last three terms are only sets with a base point, and there the kernel is the preimage of the base point. For example, πₙ(Dⁿ, Sⁿ⁻¹, s₀) ≅ πₙ₋₁(Sⁿ⁻¹, s₀) for n ≥ 2, because the disc is contractible.

**How the definition helps.** The definition makes exactness a direct translation. A map Sⁿ⁻¹ → A deforms to a constant map inside X exactly when it extends to a map Dⁿ → X, and such an extension is a class in πₙ(X, A, x₀). This is exactness at πₙ₋₁(A, x₀). A class in πₙ(X, A, x₀) is trivial exactly when its map deforms, with Sⁿ⁻¹ held in A, into A; this is the compression criterion. It gives exactness at πₙ(X, x₀). At πₙ(X, A, x₀), a class comes from πₙ(X, x₀) exactly when its boundary map deforms to a constant map inside A (our own account of the proof). The work is the compression criterion, and the check that the maps are homomorphisms.

**Wikipedia:** [Homotopy group](https://en.wikipedia.org/wiki/Homotopy_group). It says: “These groups are abelian for n ≥ 3 but for n = 2 form the top group of a crossed module with bottom group π₁(A). There is also a long exact sequence of relative homotopy groups that can be obtained via the Puppe sequence: ⋯ → πₙ(A) → πₙ(X) → πₙ(X,A) → πₙ₋₁(A) → ⋯”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Defining stable homotopy groups as a colimit makes suspension an isomorphism

**Remember:** For a based space X, the stable homotopy group πₙˢ(X) is the colimit of πₙ₊ₖ(ΣᵏX) under reduced suspension over k ≥ 0 with n + k ≥ 2.

*True by definition.* MSC 55Q10 (Stable homotopy groups), 55P40. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a based space X, the stable homotopy group πₙˢ(X) is the colimit of πₙ₊ₖ(ΣᵏX) under reduced suspension, over the k ≥ 0 with n + k ≥ 2.

**Problem.** Suspension gives a natural isomorphism from πₙˢ(X) to πₙ₊₁ˢ(ΣX).

**How the definition helps.** Suspending X and raising n by one gives a cofinal tail of the same sequence (our own explanation). Its colimit is naturally the original colimit.

**nLab:** [homotopy group of a spectrum](https://ncatlab.org/nlab/show/homotopy+group+of+a+spectrum). It says: “Given a pointed topological space X, its stable homotopy groups are the colimit of ordinary homotopy groups of its reduced suspensions”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Chapter 4, Corollary 4.24](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### Suspension spectra defined by adjunction give stable homotopy exact sequences

**Remember:** The suspension spectrum functor from pointed spaces to spectra is left adjoint to taking a spectrum's zeroth space, and its homotopy groups are the space's stable homotopy groups.

*True by definition. Confidence: medium.* MSC 55Q10 (Stable homotopy groups), 55P42, 55N20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The suspension spectrum functor sends a pointed space to a spectrum and is left adjoint to taking a spectrum's zeroth space, so it preserves homotopy cofibre sequences. The stable homotopy groups of the space are the homotopy groups of its suspension spectrum.

**Problem.** For a pointed CW pair A ⊆ X, the stable homotopy groups of A, X and X/A form a long exact sequence.

**How the definition helps.** As a left adjoint, the suspension spectrum functor turns the cofibre sequence A → X → X/A of the CW pair into a cofibre sequence of spectra (our own explanation). In spectra every cofibre sequence is also a fibre sequence, so its homotopy groups form a long exact sequence.

**nLab:** [stabilization](https://ncatlab.org/nlab/show/stabilization). It says: “Under mild conditions, notably when C is a presentable (∞,1)-category, this functor has a left adjoint”

**Sources:** none listed.

### Defining Whitehead products by attaching maps makes them obstructions to extension

**Remember:** With w attaching the (m + n)-cell of Sᵐ × Sⁿ to Sᵐ ∨ Sⁿ, the Whitehead product \[f, g\] of based maps f : Sᵐ → X and g : Sⁿ → X is the class of (f ∨ g) ∘ w.

*True by definition.* MSC 55Q15 (Whitehead products and generalizations), 55S36. arXiv math.AT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** The product Sᵐ × Sⁿ is the wedge Sᵐ ∨ Sⁿ with one cell of dimension m + n attached by a map w. For based maps f and g from these spheres to X, the Whitehead product \[f, g\] is the class of (f ∨ g) ∘ w.

**Problem.** For m, n ≥ 1, the map f ∨ g on the wedge extends to Sᵐ × Sⁿ exactly when \[f, g\] = 0.

**How the definition helps.** An extension must fill the top disk along (f ∨ g) ∘ w (our own explanation). Such a filling is exactly a nullhomotopy of the composite, whose class is the Whitehead product.

**nLab:** [Whitehead product](https://ncatlab.org/nlab/show/Whitehead+product). It says: “as the result of a cell attachment to the wedge sum”

**Sources:** none listed.

### Cup-product Hopf invariants scale by d² under degree-d target maps

**Remember:** Attaching an oriented 2n-cell to Sⁿ along f : S²ⁿ⁻¹ → Sⁿ for n ≥ 2, the Hopf invariant H(f) is the integer with α ∪ α = H(f)β on oriented Hⁿ, H²ⁿ integral generators.

*True by definition.* MSC 55Q25 (Hopf invariants), 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For n ≥ 2 and f: S²ⁿ⁻¹ → Sⁿ, attach an oriented 2n-cell to Sⁿ along f to form C(f). The Hopf invariant H(f) is the integer with α ∪ α = H(f)β. Here α and β are the integral cohomology generators of C(f) in degrees n and 2n given by the oriented sphere and the oriented cell.

**Problem.** Let n ≥ 2 and let g: Sⁿ → Sⁿ have degree d. Then H(g ∘ f) = d² H(f).

**How the definition helps.** The cone map C(f) → C(g ∘ f) uses g on the sphere and the identity on the disk (our own explanation). Its pullback multiplies the lower generator by d and preserves the top generator. Naturality of cup products gives H(g ∘ f)β = (dα) ∪ (dα) = d²H(f)β.

**nLab:** [Hopf invariant](https://ncatlab.org/nlab/show/Hopf+invariant). It says: “there exists an integer HI(f) which expresses the cup product square”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §4.B, Exercise 1](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf)

### The cup-square Hopf invariant vanishes for odd target dimensions

**Remember:** Attaching an oriented 2n-cell to Sⁿ along φ : S²ⁿ⁻¹ → Sⁿ for n &gt; 1, the Hopf invariant h(φ) ∈ ℤ satisfies α ⌣ α = h(φ)β on integral cohomology generators in degrees n, 2n.

*True by definition.* MSC 55Q25 (Hopf invariants), 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For n &gt; 1 and φ: S²ⁿ⁻¹ → Sⁿ, attach an oriented 2n-cell to Sⁿ along φ. The Hopf invariant h(φ) is the integer with α ⌣ α = h(φ)β, where α and β generate the integral cohomology in degrees n and 2n.

**Problem.** For odd n &gt; 1, every map from the (2n−1)-sphere to the n-sphere has Hopf invariant zero.

**How the definition helps.** An odd-degree class α satisfies α ⌣ α = −α ⌣ α by graded commutativity, so 2h(φ)β = 0 (our own proof). Since β generates a copy of ℤ, h(φ) = 0.

**Wikipedia:** [Hopf invariant](https://en.wikipedia.org/wiki/Hopf_invariant). It says: “The integer h(φ) is the Hopf invariant of the map φ.”

**Sources:**

- [Hopf, H. (1931). Über die Abbildungen der dreidimensionalen Sphäre auf die Kugelfläche. Mathematische Annalen 104, 637–665.](https://doi.org/10.1007/BF01457962)

### The Hopf fibration S¹ → S³ → S² gives π₃(S²) ≅ ℤ

**Remember:** The Hopf fibration p : S³ → ℂP¹ ≅ S² sends each unit vector (z₁, z₂) ∈ S³ ⊂ ℂ² to its complex line, forming an S¹-bundle over S².

*True by definition.* MSC 55Q40 (Homotopy groups of spheres), 55R10, 55R25. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Hopf map p : S³ → S² sends a point (z₁, z₂) of the unit sphere S³ of ℂ² to the complex line through it. This line is a point of the complex projective line ℂP¹, which is homeomorphic to S². Two points have the same image exactly when they differ by a factor λ in the unit circle S¹. So every fibre is a circle. The map p is a fibre bundle with fibre S¹: over the set where z₁ ≠ 0, and over the set where z₂ ≠ 0, it is the projection of a product with S¹. The homotopy group πₙ(X) is the set of maps Sⁿ → X that preserve base points, up to homotopy that fixes the base point.

**Problem.** The Hopf map induces an isomorphism πₙ(S³) → πₙ(S²) for every n ≥ 3, and π₂(S²) ≅ π₁(S¹) ≅ ℤ. Since π₃(S³) ≅ ℤ, this gives π₃(S²) ≅ ℤ, and the class of the Hopf map is a generator. So S² has a nonzero homotopy group above its dimension, although all its homology groups above its dimension are zero.

**How the definition helps.** A fibre bundle has a long exact sequence … → πₙ(S¹) → πₙ(S³) → πₙ(S²) → πₙ₋₁(S¹) → …; exact means that the image of each map is the kernel of the next. The circle has the contractible universal cover ℝ, so πₙ(S¹) = 0 for n ≥ 2. For n ≥ 3 the groups on both sides of πₙ(S³) → πₙ(S²) vanish, so this map is an isomorphism. Since π₂(S³) = π₁(S³) = 0, the map π₂(S²) → π₁(S¹) is an isomorphism too. The identity map of S³ generates π₃(S³), and p sends its class to the class of p. The work is in three inputs: the exact sequence of a fibre bundle, πₖ(S³) = 0 for k &lt; 3, and π₃(S³) ≅ ℤ, which comes from the degree of a map or from the Hurewicz theorem (this list of inputs is our own).

**Wikipedia:** [Hopf fibration](https://en.wikipedia.org/wiki/Hopf_fibration), [Fibration](https://en.wikipedia.org/wiki/Fibration). It says: “Hopf himself proved that the Hopf map has Hopf invariant 1, and therefore is not null-homotopic. In fact it generates the homotopy group π₃(S²) and has infinite order.”

**Sources:**

- [H. Hopf, Über die Abbildungen der dreidimensionalen Sphäre auf die Kugelfläche, Mathematische Annalen 104 (1931), 637–665](https://doi.org/10.1007/BF01457962)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Defining Toda brackets as sets makes their indeterminacy a coset

**Remember:** For composable based maps with gf, hg nullhomotopic, the Toda bracket ⟨f, g, h⟩ is all classes SW → Z glued from h∘H₁ and H₂∘f over all based nullhomotopies H₁ of gf and H₂ of hg.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55Q45 (Stable homotopy of spheres), 55Q35. arXiv math.AT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Take composable based maps f: W → X, g: X → Y and h: Y → Z with gf and hg nullhomotopic, and choose a based nullhomotopy of each. Gluing h applied to the first with the second precomposed with f gives a map SW → Z. The Toda bracket ⟨f, g, h⟩ is the set of all such homotopy classes, over all choices.

**Problem.** For stable maps, the Toda bracket ⟨f, g, h⟩ is a coset of the subgroup h ∘ \[SW, Y\] + \[SX, Z\] ∘ Sf. So it is a well-defined element of the quotient of \[SW, Z\] by that subgroup.

**How the definition helps.** Because the bracket collects all choices, a change of choice only moves the class. Changing the nullhomotopy of gf adds exactly the elements of h ∘ \[SW, Y\], and changing that of hg adds exactly those of \[SX, Z\] ∘ Sf (our own explanation). Stable mapping groups are abelian, so all choices form one coset of the sum.

**Wikipedia:** [Toda bracket](https://en.wikipedia.org/wiki/Toda_bracket). It says: “Changing these maps changes the Toda bracket by adding elements of h \[SW,Y\] and \[SX,Z\]C<sub>f</sub>.”

**Sources:**

- [H. Toda, Composition Methods in Homotopy Groups of Spheres, Annals of Mathematics Studies 49, Princeton University Press, 1962](https://doi.org/10.1515/9781400882625)

### A Serre fibration has a long exact sequence of homotopy groups

**Remember:** A map p : E → B has homotopy lifting for X if any h : X × \[0, 1\] → B lifted at 0 lifts to E; it is Hurewicz if this holds for all spaces and Serre if it holds for all discs Dⁿ.

*True by definition.* MSC 55R05 (Fiber spaces in algebraic topology), 55Q05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A map p : E → B has the homotopy lifting property for a space X if, for every homotopy h : X × \[0, 1\] → B and every map g : X → E with p(g(x)) = h(x, 0), there is a homotopy X × \[0, 1\] → E that starts at g and that p sends to h. A Hurewicz fibration has this property for all spaces X. A Serre fibration has it for all discs Dⁿ, or equivalently for all CW complexes. The fibre over b₀ is F = p⁻¹(b₀). The homotopy group πₙ(X, x) is the set of homotopy classes of maps Sⁿ → X that send the base point to x.

**Problem.** Let p : E → B be a Serre fibration, b₀ a point of B, F the fibre over b₀ and e₀ a point of F. Then there is an exact sequence … → πₙ(F, e₀) → πₙ(E, e₀) → πₙ(B, b₀) → πₙ₋₁(F, e₀) → … → π₀(F, e₀) → π₀(E, e₀) → π₀(B, b₀). The first two maps come from the inclusion of F and from p. The sets π₀ are not groups; there, exact means that the image of one map is the preimage of the base point under the next.

**How the definition helps.** The lifting property proves one statement, and the sequence follows: p induces a bijection πₙ(E, F, e₀) → πₙ(B, b₀) for n ≥ 1. Here πₙ(E, F, e₀) is the set of classes of maps Dⁿ → E that send the boundary sphere into F and the base point to e₀. A map Sⁿ → B at b₀ is a homotopy of maps of an (n − 1)-cube that starts and ends at the constant map. Lift it to E, from the constant map at e₀, with the sides of the cube kept at e₀; lifting for discs allows this. The lift ends in F. This gives the surjection; lifting a homotopy between two such maps gives the injection (our own account). Every pair (E, F) has a long exact sequence … → πₙ(F) → πₙ(E) → πₙ(E, F) → πₙ₋₁(F) → …, and the bijection puts πₙ(B) in the place of πₙ(E, F). The work is to check that a given map is a Serre fibration.

**Wikipedia:** [Fibration](https://en.wikipedia.org/wiki/Fibration), [Homotopy lifting property](https://en.wikipedia.org/wiki/Homotopy_lifting_property). It says: “For a Serre fibration p : E → B there exists a long exact sequence of homotopy groups.”

**Sources:**

- [J.-P. Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951)](https://doi.org/10.2307/1969485)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Defining homotopy fibers as pullbacks makes base change preserve them

**Remember:** For g : C → D and d ∈ D, the homotopy fiber over d is the homotopy pullback of C → D ← {d}, whose points are pairs (c, γ) with γ a path from g(c) to d.

*True by definition.* MSC 55R05 (Fiber spaces in algebraic topology), 55U35. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For g: C → D and d ∈ D, the homotopy fiber over d is the homotopy pullback of C → D ← {d}. Its points are pairs (c,γ) with γ a path from g(c) to d.

**Problem.** Suppose a square with maps f: A → B, g: C → D and h: B → D is a homotopy pullback. Then for each b in B, the homotopy fiber of f over b is equivalent to the homotopy fiber of g over h(b).

**How the definition helps.** Pasting the pullback over b to the given homotopy pullback computes the homotopy pullback over h(b). The homotopy pullback pasting law therefore identifies the two fibers.

**nLab:** [homotopy pullback](https://ncatlab.org/nlab/show/homotopy+pullback). It says: “which implies the claim by the pasting law for (homotopy) pullbacks.”

**Paper or page:** [Lemma 7.8.](https://hott.github.io/book/hott-online-82-g578b85c.pdf). It says: “is a pullback square and let b : B. Then fib<sub>f</sub>(b) ≃ fib<sub>g</sub>(h(b)).”

**Sources:**

- [The Univalent Foundations Program, Homotopy Type Theory, Chapter 7](https://hott.github.io/book/hott-online-82-g578b85c.pdf)

### Defining Serre fibrations by disk lifting gives lifting for all CW complexes

**Remember:** A Serre fibration is a map p : E → B that lifts every homotopy Dⁿ × \[0, 1\] → B to E once a lift on Dⁿ × {0} is given.

*True by definition. Confidence: medium.* MSC 55R05 (Fiber spaces in algebraic topology), 55P05. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A Serre fibration is a map p: E → B that lifts homotopies of disks: every homotopy Dⁿ × \[0,1\] → B lifts to E once a lift at time 0 is given.

**Problem.** A Serre fibration lifts every homotopy of a CW complex, once a lift at time 0 is given.

**How the definition helps.** A CW complex is built from disks, so extend the lift one skeleton at a time (our own argument). On each cell the lift is given on the bottom and sides of the cylinder, a pair homeomorphic to the bottom alone, so disk lifting extends it. The CW topology glues the compatible lifts.

**nLab:** [Serre fibration](https://ncatlab.org/nlab/show/Serre+fibration). It says: “A Serre fibration has the right lifting property against all retracts”

**Sources:**

- [Allen Hatcher, Algebraic Topology, §4.2](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### Schedules glue Hurewicz fibrations over numerable covers

**Remember:** A schedule splits \[0, 1\] into successive closed intervals assigned to sets of an open cover, and a path fits it when each positive-length interval maps into its set.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55R05 (Fiber spaces in algebraic topology), 55R70. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** Fix an open cover of B. A schedule for a path on \[0,1\] splits \[0,1\] into successive closed intervals and assigns an open set of the cover to each. The path fits it when each interval of positive length maps into its assigned set.

**Problem.** Suppose B has a locally finite numerable open cover. If p: Y → B restricts to a Hurewicz fibration over each cover member, then p is a Hurewicz fibration.

**How the definition helps.** A schedule tells a path when to switch from one local lift to the next, so the local fibrations can be chained along it (our own explanation). Dyer and Eilenberg's schedule theorem makes this choice continuous in the path, which gives a global lifting rule.

**nLab:** [schedule](https://ncatlab.org/nlab/show/schedule), [Hurewicz connection](https://ncatlab.org/nlab/show/Hurewicz+connection). It says: “The original motivation for the notion of schedules was to prove the globalisation theorem for (Hurewicz) fibrations.”

**Sources:**

- [Eldon Dyer, Samuel Eilenberg, Globalizing fibrations by schedules, Fundamenta Mathematicae 130 (1988) 125–136](https://doi.org/10.4064/fm-130-2-125-136)

### The homotopy kernel of a homotopy kernel is a loop space

**Remember:** In a pointed ∞-category with finite limits, the kernel of f : A → B is the homotopy pullback A ×<sub>B</sub> \*, and the loop object ΩB is \* ×<sub>B</sub> \*.

*True by definition. Confidence: medium.* MSC 55R05 (Fiber spaces in algebraic topology), 55P35, 18N60. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** In a pointed ∞-category with finite limits, the kernel of f: A → B is the homotopy pullback ker(f) = A ×<sub>B</sub> \*. The loop object ΩB is the base point pulled back along itself, \* ×<sub>B</sub> \*.

**Problem.** The homotopy kernel of ker(f) → A is equivalent to ΩB. Iteration gives the long fiber sequence … → ΩA → ΩB → ker(f) → A → B.

**How the definition helps.** Pasting the two pullback squares shows that the kernel of ker(f) → A is \* ×<sub>B</sub> \*, which is ΩB by definition. An ordinary kernel of a kernel is trivial, but a homotopy pullback of the point along itself gives loops.

**nLab:** [fiber sequence](https://ncatlab.org/nlab/show/fiber+sequence). It says: “in contrast to the ordinary kernel of a kernel, which is necessarily trivial, the homotopy kernel of a homotopy kernel is typically far from trivial, but is a loop space object.”

**Sources:**

- [R. M. Switzer, Algebraic Topology — Homotopy and Homology, Springer (1975)](https://doi.org/10.1007/978-3-642-61923-6)

### The path model of homotopy fibers makes fibers over joined points equivalent

**Remember:** For f : A → B and b ∈ B, the homotopy fiber over b is the pairs (a, γ) with γ a path from f(a) to b, topologized as a subspace of A times the path space of B.

*True by definition.* MSC 55R05 (Fiber spaces in algebraic topology), 55P10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** For f: A → B and b ∈ B, the homotopy fiber over b is the space of pairs (a, γ) with γ a path from f(a) to b. It has the subspace topology from A times the path space of B.

**Problem.** If a path joins two points b and b′ of B, then the homotopy fibers over b and b′ are homotopy equivalent.

**How the definition helps.** Appending a path δ from b to b′ moves each pair into the fiber over b′, and appending the reversed path gives a map back (our own argument). Contracting each backtracking segment and reparametrizing gives the two inverse homotopies.

**Wikipedia:** [Homotopy fiber](https://en.wikipedia.org/wiki/Homotopy_fiber). It says: “their homotopy fibers are homotopy equivalent.”

**Sources:** none listed.

### The path space turns every map into a fibration, so every map has a long exact sequence of homotopy groups

**Remember:** The mapping path space E<sub>f</sub> of f : X → Y is pairs (x, γ) with γ : \[0, 1\] → Y starting at f(x), projecting by p(x, γ) = γ(1) so the homotopy fibre F<sub>f</sub> = p⁻¹(y₀) ends at y₀.

*True by definition.* MSC 55R05 (Fiber spaces in algebraic topology), 55P35. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let f : X → Y be a map. The mapping path space E<sub>f</sub> is the space of pairs (x, γ), where x is a point of X and γ is a path \[0, 1\] → Y that starts at f(x). Spaces of paths have the compact-open topology. The map p : E<sub>f</sub> → Y sends (x, γ) to the end point γ(1). Take base points x₀ of X and y₀ = f(x₀) of Y. The fibre F<sub>f</sub> = p⁻¹(y₀) is the homotopy fibre of f: its points are the pairs (x, γ) with γ a path from f(x) to y₀. If X is a point that f sends to y₀, then E<sub>f</sub> is the space PY of paths that start at y₀, and the fibre is the loop space ΩY.

**Problem.** The map p : E<sub>f</sub> → Y is a Hurewicz fibration: it lifts every homotopy whose start is lifted. The map X → E<sub>f</sub> that sends x to the pair of x and the constant path at f(x) is a homotopy equivalence, and p composed with it is f. So every map f has an exact sequence … → πₙ(F<sub>f</sub>) → πₙ(X) → πₙ(Y) → πₙ₋₁(F<sub>f</sub>) → … of homotopy groups. For X a point this gives πₙ(ΩY) ≅ πₙ₊₁(Y), because PY is contractible.

**How the definition helps.** To lift a homotopy, one only makes the paths longer. Given a homotopy h in Y and a lift (x, γ) of its start, keep x, and at time t take the path that runs along γ and then along h from time 0 to time t. This rule is continuous for the compact-open topology, because \[0, 1\] is locally compact and Hausdorff (our own account). The homotopy equivalence shrinks each path γ to its starting point. The exact sequence is then the one of the fibration p, with πₙ(X) in the place of πₙ(E<sub>f</sub>). So the work is the exact sequence of a fibration, which comes from the lifting property. The space PY contracts to the constant path by the same shrinking.

**Wikipedia:** [Path space fibration](https://en.wikipedia.org/wiki/Path_space_fibration), [Fibration](https://en.wikipedia.org/wiki/Fibration), [Homotopy fiber](https://en.wikipedia.org/wiki/Homotopy_fiber). It says: “Clearly, φ is a homotopy equivalence; thus, the above decomposition says that any map is a fibration up to homotopy equivalence.”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### A principal bundle is trivial exactly when it has a section

**Remember:** A principal G-bundle p : P → B has a continuous fibre-preserving right G-action and, over an open cover of B, G-equivariant homeomorphisms p⁻¹(U) → U × G over U.

*True by definition.* MSC 55R10 (Fiber bundles in algebraic topology), 57R22. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a topological group. A principal G-bundle is a map p : P → B with a continuous right action of G on P that maps each fibre p⁻¹(b) to itself, such that every point of B has an open neighbourhood U and a homeomorphism φ : p⁻¹(U) → U × G with first coordinate p and with φ(y·g) = φ(y)·g. Here G acts on U × G by right multiplication on G. So G acts freely on P, and its orbits are the fibres. The bundle is trivial if a homeomorphism P → B × G commutes with the action and with the maps to B. A section is a map s : B → P with p ∘ s the identity.

**Problem.** A principal G-bundle p : P → B is trivial exactly when it has a section. For example, the Hopf map S³ → S² is a principal bundle for the circle group, and it has no section: otherwise S³ would be homeomorphic to S² × S¹, which has fundamental group ℤ. Vector bundles behave differently: each one has the zero section.

**How the definition helps.** A section chooses an identity element in every fibre. The map B × G → P that sends (b, g) to s(b)·g commutes with the action. It is a bijection, because G acts freely and its orbits are the fibres. Over a set U with a local trivialization φ, write φ(s(b)) = (b, h(b)). There the map is (b, g) ↦ (b, h(b)g), with the continuous inverse (b, g) ↦ (b, h(b)⁻¹g). So it is a homeomorphism. Conversely, B × G has the section b ↦ (b, 1) (our own account of the proof). The work went into the definition: the local trivializations that commute with the action make the inverse continuous. The same argument shows that every map between principal G-bundles over B that commutes with the action and with the maps to B is an isomorphism.

**Wikipedia:** [Principal bundle](https://en.wikipedia.org/wiki/Principal_bundle). It says: “A principal bundle is trivial if and only if it admits a global section.”

**Sources:**

- [D. Husemoller, Fibre Bundles, Graduate Texts in Mathematics, Springer, 1994](https://doi.org/10.1007/978-1-4757-2261-1)

### Every fibre bundle is a Serre fibration

**Remember:** A fibre bundle is locally a projection U × F → U, and a Serre fibration lifts homotopies of discs Dⁿ.

*True by definition.* MSC 55R10 (Fiber bundles in algebraic topology), 55R05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A fibre bundle with fibre F is a map p : E → B such that every point of B has an open neighbourhood U and a homeomorphism φ : p⁻¹(U) → U × F whose first coordinate is p. Such a φ is a local trivialization. A fibre bundle with a discrete fibre is a covering map. A Serre fibration is a map p : E → B that lifts homotopies of discs: for every homotopy h : Dⁿ × \[0, 1\] → B and every map g : Dⁿ → E with p(g(x)) = h(x, 0), there is a homotopy in E that starts at g and that p sends to h.

**Problem.** Every fibre bundle p : E → B is a Serre fibration. So it has the long exact sequence of homotopy groups … → πₖ(F) → πₖ(E) → πₖ(B) → πₖ₋₁(F) → …. If B is paracompact and Hausdorff, then p lifts homotopies of all spaces: it is a Hurewicz fibration. For example, the quotient map S²ⁿ⁺¹ → ℂPⁿ is a fibre bundle with fibre S¹, and πₖ(S¹) = 0 for k ≥ 2, so πₖ(ℂPⁿ) ≅ πₖ(S²ⁿ⁺¹) for k ≥ 3.

**How the definition helps.** Local triviality lets one lift in small steps. A projection U × F → U lifts every homotopy: keep the F-coordinate of the start. For a homotopy h of a cube Iⁿ, compactness gives a subdivision of Iⁿ × \[0, 1\] into small boxes, each of which h maps into one set U with a trivialization. Lift over the boxes one at a time. Each step extends a lift that is given on some faces of a box, and this is possible because the box retracts onto those faces (our own account). The work is the order of this induction. For the Hurewicz statement one must glue lifts over an open cover of an arbitrary space; this needs partitions of unity on B, and paracompact Hausdorff spaces have them (our own).

**Wikipedia:** [Fibration](https://en.wikipedia.org/wiki/Fibration), [Fiber bundle](https://en.wikipedia.org/wiki/Fiber_bundle). It says: “Every fiber bundle p : E → B satisfies the homotopy lifting property for every CW-complex. A fiber bundle with a paracompact and Hausdorff base space satisfies the homotopy lifting property for all spaces.”

**Sources:**

- [N. Steenrod, The Topology of Fibre Bundles, Princeton University Press, 1951](https://doi.org/10.1515/9781400883875)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Transfer after pullback is multiplication by the number of sheets, so rational cohomology of a quotient is the invariant part

**Remember:** For an n-sheeted covering map, the transfer sends each base simplex to the sum of its n lifts.

*True by definition. Confidence: medium.* MSC 55R12 (Transfer for fiber spaces and bundles in algebraic topology), 57M10, 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A covering map p : Y → X is a map such that each point of X has an open neighbourhood U whose preimage is a disjoint union of open sets, each mapped homeomorphically onto U. It is n-sheeted if each point has n preimages. A singular simplex σ : Δᵏ → X then has exactly n lifts to Y, because Δᵏ is simply connected and locally path-connected. The transfer on chains sends σ to the sum of its n lifts. It commutes with the boundary, so it induces τ<sub>\*</sub> : Hₖ(X; A) → Hₖ(Y; A) and τ<sup>\*</sup> : Hᵏ(Y; A) → Hᵏ(X; A) for each abelian group A.

**Problem.** For an n-sheeted covering map p, p<sub>\*</sub> ∘ τ<sub>\*</sub> and τ<sup>\*</sup> ∘ p<sup>\*</sup> are multiplication by n. Let a group G of order n act on Y so that each point has a neighbourhood U whose images g(U) are disjoint, and let X = Y/G. Let F be a field of characteristic 0 or a prime that does not divide n. Then p<sup>\*</sup> maps Hᵏ(X; F) isomorphically onto the classes in Hᵏ(Y; F) that G fixes. For Sᵐ → ℝPᵐ with m ≥ 1, this gives Hᵐ(ℝPᵐ; ℚ) ≅ ℚ for odd m and 0 for even m.

**How the definition helps.** Both formulas hold on chains, because p sends each lift of σ back to σ. For the quotient by G, the lifts of a simplex are the images of one lift under G. So p<sup>\*</sup> ∘ τ<sup>\*</sup> is the sum of the maps g<sup>\*</sup> over G. Each p<sup>\*</sup>(a) is fixed by G, because p ∘ g = p. A class b that G fixes has p<sup>\*</sup>(τ<sup>\*</sup>(b)) = nb, so b = p<sup>\*</sup>(τ<sup>\*</sup>(b)/n). And p<sup>\*</sup> is injective because τ<sup>\*</sup> ∘ p<sup>\*</sup> = n (our own account of Hatcher's proof). The work is in lifting simplices. In the example the antipodal map has degree (−1)<sup>m+1</sup> on Sᵐ. With F = ℤ/2 the statement fails: H¹(ℝP²; ℤ/2) ≠ 0 but H¹(S²; ℤ/2) = 0. The quote is about fibre bundles; the case of a covering, whose fibre of n points has Euler characteristic n, is our own.

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “For fiber bundles, this can also be understood in terms of a transfer map τ: H<sub>\*</sub>(B) → H<sub>\*</sub>(E) – note that this is a lifting and goes "the wrong way" – whose composition with the projection map p<sub>\*</sub>: H<sub>\*</sub>(E) → H<sub>\*</sub>(B) is multiplication by the Euler class of the fiber”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Numerable bundles let the classification theorems work over every base space

**Remember:** Numerable means the trivializing cover comes with a partition of unity.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55R15 (Classification of fiber spaces or bundles in algebraic topology), 55R10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** An open cover is numerable when it has a subordinate partition of unity. A fibre bundle is numerable when it is trivial over each set of some numerable open cover.

**Problem.** Over any base B, homotopy classes of maps B → BG classify isomorphism classes of numerable principal G-bundles. The projection of every numerable fibre bundle is a Hurewicz fibration.

**How the definition helps.** A partition of unity on the trivializing cover gives the weights to build the classifying map B → BG (our own explanation). Dold's theorem on numerable covers glues the local fibrations into a global Hurewicz fibration.

**nLab:** [numerable fiber bundle](https://ncatlab.org/nlab/show/numerable+fiber+bundle), [numerable open cover](https://ncatlab.org/nlab/show/numerable+open+cover). It says: “For the theory of fiber bundles to be well-behaved one typically needs to restrict to those that have a local trivialization not just over any open cover but over a numerable open cover”

**Sources:**

- [Albrecht Dold, Partitions of unity in the theory of fibrations, Ann. of Math. 78 (1963) 223–255](https://doi.org/10.2307/1970341)

### The universal first Chern class classifies complex line bundles

**Remember:** The universal first Chern class c₁ generates H²(BU(1); ℤ) with value −1 on ℂP¹'s tautological bundle, pulling back along classifying maps.

*True by definition.* MSC 55R15 (Classification of fiber spaces or bundles in algebraic topology), 55R40, 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The universal first Chern class c₁ is the generator of H²(BU(1); ℤ) that takes the value −1 on ℂP¹ for the tautological line bundle. Here BU(1) is the classifying space of complex line bundles. The first Chern class of a line bundle is the pullback of c₁ along a classifying map.

**Problem.** For a CW complex X, the first Chern class is a bijection from isomorphism classes of complex line bundles on X to H²(X, ℤ).

**How the definition helps.** As a map BU(1) → K(ℤ,2), the class c₁ is a weak equivalence. Line bundles on X are maps X → BU(1) up to homotopy, and classes in H²(X; ℤ) are maps X → K(ℤ,2) up to homotopy. So composing with c₁ is a bijection (our own proof). The work lies in building both classifying spaces and showing that c₁ is an equivalence.

**nLab:** [first Chern class](https://ncatlab.org/nlab/show/first+Chern+class). It says: “As a universal characteristic class, the first Chern class is the weak homotopy equivalence c₁ : BU(1) ≃→ K(ℤ,2).”

**Sources:** none listed.

### Complex vector bundles of rank k over Sⁿ match homotopy classes of maps Sⁿ⁻¹ → GLₖ(ℂ)

**Remember:** A clutching function f : Sⁿ⁻¹ → GL<sub>k</sub>(ℂ) glues two trivial rank-k complex bundles over the hemispheres of Sⁿ along the equator.

*True by definition. Confidence: medium.* MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 55R15, 57R22. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A complex vector bundle of rank k over B is a map E → B whose fibres are complex vector spaces of dimension k and which is locally a product with ℂᵏ. Write Sⁿ as the union of two closed hemispheres D₊ and D₋ that meet in the equator Sⁿ⁻¹. A clutching function is a map f : Sⁿ⁻¹ → GL<sub>k</sub>(ℂ) to the group of invertible k × k matrices. It gives a bundle E<sub>f</sub> over Sⁿ: glue D₊ × ℂᵏ to D₋ × ℂᵏ by identifying (x, v) with (x, f(x)v) for x on the equator.

**Problem.** For n ≥ 1 and k ≥ 1, the rule f ↦ E<sub>f</sub> is a bijection from the homotopy classes of maps Sⁿ⁻¹ → GL<sub>k</sub>(ℂ) to the isomorphism classes of complex vector bundles of rank k over Sⁿ. The homotopies need not fix a base point; based classes give the same set, since GL<sub>k</sub>(ℂ) is a path-connected group. For example, complex line bundles over S² match the homotopy classes of maps from S¹ to the nonzero complex numbers, that is, the integers. For real bundles the same holds for oriented bundles, isomorphisms that keep the orientation, and real matrices of positive determinant; GL<sub>k</sub>(ℝ) has two components.

**How the definition helps.** The construction reduces a bundle to one map. Every bundle over a hemisphere is trivial, because it is contractible and compact. Choose a trivialization over each hemisphere. On the equator the two differ by a map f to GL<sub>k</sub>(ℂ), and the bundle is E<sub>f</sub>. A homotopy of clutching functions gives a bundle over Sⁿ × \[0, 1\], so homotopic functions give isomorphic bundles. Another choice of trivializations multiplies f by maps that extend over a hemisphere. Such a map is homotopic to the constant map at the identity, because GL<sub>k</sub>(ℂ) is path-connected. So the homotopy class of f depends only on the bundle (our own account, after Hatcher). The work is the homotopy invariance of bundles over compact Hausdorff spaces.

**Wikipedia:** [Clutching construction](https://en.wikipedia.org/wiki/Clutching_construction). It says: “Given trivialized fiber bundles with fiber F and structure group G over the two hemispheres, then given a map f : Sⁿ⁻¹ → G (called the clutching map), glue the two trivial bundles together via f.”

**Sources:**

- [A. Hatcher, Vector Bundles and K-Theory, book in progress, author's web page](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html)

### Defining Thom spaces by compactification turns exterior sums into smash products

**Remember:** The Thom space Th(V) of a finite-dimensional vector bundle over a compact Hausdorff base is the one-point compactification of V.

*True by definition.* MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 55P40. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** For a finite-dimensional vector bundle V over a compact Hausdorff base, its Thom space Th(V) is the one-point compactification of the total space: V with one point at infinity added.

**Problem.** Let V → X and W → Y be vector bundles over compact Hausdorff bases. The Thom space of their exterior sum over X × Y, whose total space is V × W, is homeomorphic to Th(V) ∧ Th(W).

**How the definition helps.** The product V⁺ × W⁺ contains V × W as an open subspace (our own explanation). Collapsing its complement gives a compact Hausdorff space with one point at infinity. The collapsed complement consists exactly of pairs with a base point, which defines the smash product.

**nLab:** [Thom space](https://ncatlab.org/nlab/show/Thom+space). It says: “For X a compact topological space, Th(V) is a model for the one-point compactification of the total space V.”

**Sources:** none listed.

### Every real vector bundle over a simply connected, locally path-connected space is orientable

**Remember:** An orientable real vector bundle of rank n ≥ 1 admits fibre orientations matching the standard orientation of ℝⁿ in local product charts.

*True by definition. Confidence: medium.* MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 57R22, 57M10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** An orientation of a real vector space of dimension n ≥ 1 is one of its two classes of ordered bases; two bases are in one class if the change of basis matrix has positive determinant. Let E → B be a real vector bundle of rank n ≥ 1: a family of n-dimensional vector spaces E<sub>x</sub> that is a product U × ℝⁿ over small open sets U. An orientation of E is a choice of orientation of every fibre E<sub>x</sub> such that every point has a neighbourhood U with a product chart that carries the chosen orientations to the standard orientation of ℝⁿ. The bundle is orientable if it has an orientation.

**Problem.** The orientations of all fibres of E form a two-sheeted covering space of B, and an orientation of E is a continuous section of it. So every real vector bundle over a simply connected, locally path-connected space is orientable, for example over Sⁿ with n ≥ 2. An orientable bundle over a connected base has exactly two orientations. The open Möbius band, a line bundle over the circle, is not orientable.

**How the definition helps.** The definition is local, so it builds a covering space. Over an open set U with a product chart, the orientations of the fibres form two copies of U, one for each orientation of ℝⁿ. The local condition in the definition says that a choice of orientations is a continuous section of this covering (our own account). Over a simply connected, locally path-connected space every covering space is trivial, by the lifting criterion, so a section exists. A trivial double cover of a connected space has exactly two sections. Over the circle, one turn reverses the orientation of the fibre of the Möbius band. So its covering is connected and has no section (our own).

**Wikipedia:** [Orientation of a vector bundle](https://en.wikipedia.org/wiki/Orientation_of_a_vector_bundle). It says: “given a real vector bundle π: E →B, an orientation of E means: for each fiber E<sub>x</sub>, there is an orientation of the vector space E<sub>x</sub> and one demands that each trivialization map (which is a bundle map) φ<sub>U</sub> : π⁻¹(U) → U × ℝⁿ is fiberwise orientation-preserving, where ℝⁿ is given the standard orientation.”

**Sources:**

- [J. W. Milnor and J. D. Stasheff, Characteristic Classes, Annals of Mathematics Studies 76, Princeton University Press, 1974](https://doi.org/10.1515/9781400881826)

### In odd rank the map v ↦ −v reverses the Thom class, so twice the Euler class is zero

**Remember:** The Thom class restricts to the orientation generator on every fibre; the Euler class is the Thom class pulled back along the zero section.

*True by definition. Confidence: medium.* MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 57R20, 55R40. arXiv math.AT, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let π : E → B be a real vector bundle of rank n ≥ 1 with an orientation: an orientation of each fibre that matches the standard orientation of ℝⁿ in local product charts. Let E₀ be the set of nonzero vectors of E. A Thom class is a class u in Hⁿ(E, E₀; ℤ) that restricts, on each fibre F, to the generator of Hⁿ(F, F ∖ {0}; ℤ) ≅ ℤ given by the orientation. The Thom isomorphism theorem says that exactly one such u exists, and that b ↦ π<sup>\*</sup>b ⌣ u is an isomorphism Hᵏ(B; ℤ) → Hᵏ⁺ⁿ(E, E₀; ℤ). The Euler class e(E) in Hⁿ(B; ℤ) is the pullback of u along the zero section B → E.

**Problem.** Reversing the orientation of E changes e(E) to −e(E). If the rank n is odd, then 2e(E) = 0. For example, let M be a closed, connected, oriented manifold of odd dimension n. Then Hⁿ(M; ℤ) ≅ ℤ has no element of order 2, so the Euler class of the tangent bundle of M is zero.

**How the definition helps.** Uniqueness of the Thom class does the work. The opposite orientation has the Thom class −u, so its Euler class is −e. The map v ↦ −v is an isomorphism of E onto itself. On each fibre it is minus the identity, with determinant (−1)ⁿ, so for odd n it reverses the orientation. It therefore pulls u back to −u. It fixes the zero section, so e = −e, and 2e = 0 (our own account). The work is the Thom isomorphism theorem, which gives the uniqueness of u. Its proof starts with trivial bundles and glues with Mayer–Vietoris sequences. The Euler class can also be defined as an obstruction to a nonzero section, or by a spectral sequence; with those definitions the sign rule is not so direct.

**Wikipedia:** [Euler class](https://en.wikipedia.org/wiki/Euler_class), [Orientation of a vector bundle](https://en.wikipedia.org/wiki/Orientation_of_a_vector_bundle). It says: “The Euler class e(E) is the image of u under the composition of these maps. … Orientation: If Ē is E with the opposite orientation, then e(Ē) = −e(E).”

**Sources:**

- [J. W. Milnor and J. D. Stasheff, Characteristic Classes, Annals of Mathematics Studies 76, Princeton University Press, 1974](https://doi.org/10.1515/9781400881826)

### Pullbacks of a vector bundle along homotopic maps from a paracompact space are isomorphic

**Remember:** The pullback f\*E of a vector bundle p : E → B along f : A → B is the bundle of pairs (a, e) in A × E with f(a) = p(e).

*True by definition. Confidence: medium.* MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 55R10, 57R22. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A real vector bundle of rank k over B is a map p : E → B whose fibres p⁻¹(b) are real vector spaces of dimension k, such that every point of B has an open neighbourhood U and a homeomorphism p⁻¹(U) → U × ℝᵏ over U that is linear on each fibre. For a map f : A → B, the pullback f<sup>\*</sup>E is the space of pairs (a, e) in A × E with f(a) = p(e), with the map (a, e) ↦ a to A. It is a vector bundle over A, and its fibre over a is the fibre of E over f(a). Two bundles over A are isomorphic if a homeomorphism between them respects the maps to A and is linear on each fibre.

**Problem.** Let E → B be a vector bundle and let f₀, f₁ : A → B be homotopic maps, where A is paracompact and Hausdorff. Then the bundles f₀<sup>\*</sup>E and f₁<sup>\*</sup>E over A are isomorphic. So every vector bundle over a contractible paracompact Hausdorff space, such as ℝⁿ or a disc, is trivial: it is isomorphic to a product bundle.

**How the definition helps.** The pullback turns a homotopy of maps into one bundle. A homotopy F : A × \[0, 1\] → B from f₀ to f₁ gives the bundle F<sup>\*</sup>E over A × \[0, 1\]. Its restrictions to the two ends A × {0} and A × {1} are f₀<sup>\*</sup>E and f₁<sup>\*</sup>E. So the theorem follows from one statement, which carries the work: a vector bundle over A × \[0, 1\] has isomorphic restrictions to the two ends. The bundle is trivial over U × \[0, 1\] for the sets U of an open cover of A, and a partition of unity for this cover moves one end to the other in steps (our own account, after Hatcher). A paracompact Hausdorff space has such a partition for every open cover. On a contractible space the identity map is homotopic to a constant map, and a pullback along a constant map is a product.

**Wikipedia:** [Pullback bundle](https://en.wikipedia.org/wiki/Pullback_bundle), [Fiber bundle](https://en.wikipedia.org/wiki/Fiber_bundle). It says: “The fiber of f<sup>\*</sup>E over a point b′ in B′ is just the fiber of E over f(b′).”

**Sources:**

- [A. Hatcher, Vector Bundles and K-Theory, book in progress, author's web page](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html)
- [D. Husemoller, Fibre Bundles, Graduate Texts in Mathematics, Springer, 1994](https://doi.org/10.1007/978-1-4757-2261-1)

### For a discrete group G, the classifying space BG is a K(G, 1), and maps into it classify principal G-bundles

**Remember:** For discrete G, the classifying space BG = EG/G quotients a contractible CW complex with free cellular G-action; principal G-bundles are covers with free transitive fibre action.

*True by definition.* MSC 55R35 (Classifying spaces of groups and H-spaces in algebraic topology), 57M10. arXiv math.AT, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** Let G be a discrete group. Let EG be a contractible CW complex (a space built from cells) on which G acts by permuting the cells, so that only the identity element maps a cell to itself. The classifying space is the quotient BG = EG/G. A principal G-bundle over X is a covering map P → X (each point of X has an open neighbourhood U whose preimage is a disjoint union of copies of U) with an action of G on P that maps each fibre to itself, freely and transitively. The quotient map EG → BG is one.

**Problem.** BG is an Eilenberg–MacLane space K(G, 1): it is path-connected, its fundamental group is G, and πₙ(BG) = 0 for n ≥ 2. The pullback of EG along a map φ : X → BG is the space of pairs (x, y) in X × EG with y over φ(x). For every CW complex X, pullback gives a one-to-one correspondence between homotopy classes of maps X → BG and isomorphism classes of principal G-bundles over X. For connected X with base point x₀, both sets match the homomorphisms π₁(X, x₀) → G up to conjugation in G. For G = ℤ/2, take EG = S<sup>∞</sup> and BG = ℝP<sup>∞</sup>: double covers of X match H¹(X; ℤ/2).

**How the definition helps.** The first claim is covering space theory applied to the definition. By the condition on the cells, EG → BG is a covering map. Since EG is simply connected, π₁(BG) ≅ G. A covering map induces isomorphisms on πₙ for n ≥ 2, and πₙ(EG) = 0. The work is in two places. First, EG must exist: one model has an n-simplex for each list (g₀, …, gₙ) of elements of G, and G acts by left multiplication. Second, homotopic maps give isomorphic pullbacks, and for a bundle P a map P → EG that commutes with G is built cell by cell, because EG is contractible. A bundle gives a homomorphism by lifting loops at x₀; another choice of lift of x₀ conjugates it (our own summary).

**Wikipedia:** [Classifying space](https://en.wikipedia.org/wiki/Classifying_space). It says: “Thus the action of G on EG is a covering space action and the quotient map EG → EG/G is the universal cover of the orbit space BG = EG/G, and BG is a K(G,1).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)
- [J. Milnor, Construction of universal bundles, II, Annals of Mathematics 63 (1956)](https://doi.org/10.2307/1970012)

### Naturality identifies characteristic classes with classes on the classifying space

**Remember:** A characteristic class assigns a cohomology class to each principal G-bundle commuting with pullback, and the universal bundle over BG classifies bundles over CW complexes.

*True by definition.* MSC 55R40 (Homology of classifying spaces and characteristic classes in algebraic topology), 55R35. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** For a topological group G, the universal bundle over BG classifies principal G-bundles over CW complexes by pullback, along maps unique up to homotopy. A characteristic class assigns a cohomology class to each bundle and commutes with pullback.

**Problem.** On CW complexes, degree-k characteristic classes of principal G-bundles with fixed coefficients correspond bijectively to degree-k cohomology classes on BG.

**How the definition helps.** Every bundle is a pullback of the universal bundle, so naturality fixes a characteristic class by its value there, a class on BG. Conversely, pulling a class on BG back along classifying maps defines a characteristic class, and homotopy invariance makes it independent of the map (our own proof). The work is building the universal bundle and proving that it classifies bundles.

**Wikipedia:** [Characteristic class](https://en.wikipedia.org/wiki/Characteristic_class). It says: “Once the cohomology H\*(BG) was calculated, once and for all, the contravariance property of cohomology meant that characteristic classes for the bundle would be defined in H\*(X) in the same dimensions.”

**Sources:**

- [Milnor, J. W.; Stasheff, J. D. (1974). Characteristic Classes. Annals of Mathematics Studies 76. Princeton University Press.](https://doi.org/10.1515/9781400881826)

### Defining a phase by its valence bundle makes gapped deformations change nothing

**Remember:** For continuous Hermitian H(k) over 𝕋<sup>d</sup> avoiding eigenvalue μ, the valence bundle is the bundle of eigenvectors below μ, and the phase is its K-theory class.

*True by definition.* MSC 55R50 (Stable classes of vector space bundles in algebraic topology and relations to K-theory), 81Q10. arXiv math-ph, math.KT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let k ↦ H(k) be a continuous family of Hermitian matrices over the Brillouin torus 𝕋<sup>d</sup> with no eigenvalue equal to the Fermi level μ. Its valence bundle is the bundle of eigenvectors with eigenvalues below μ, and its phase is the K-theory class of this bundle.

**Problem.** If H<sub>t</sub> is a continuous path of such families and μ is never an eigenvalue, then H₀ and H₁ have isomorphic valence bundles, so they have the same K-theory class.

**How the definition helps.** The valence bundles of the path form one vector bundle over 𝕋<sup>d</sup> × \[0,1\], and a bundle over a product with an interval is isomorphic at its two ends. The work moves into continuity of the spectral projection, the Riesz integral of (z − H)⁻¹ over a contour around the spectrum below μ; the gap lets one contour serve nearby H (our own).

**nLab:** [valence bundle](https://ncatlab.org/nlab/show/valence+bundle). It says: “If the chemical potential of the electrons lies in a gap between two such electronic energy bands, then this Hilbert space bundle has a well-defined sub-bundle of Bloch states with energy below the chemical potential.”

**Sources:** none listed.

### Represented cohomology classifies operations by classes on Eilenberg–MacLane spaces

**Remember:** A cohomology operation is a natural map between cohomology functors, and K(π,n) has sole nonzero homotopy group π in degree n, representing Hⁿ(−; π) on CW complexes.

*True by definition.* MSC 55S05 (Primary cohomology operations in algebraic topology), 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A cohomology operation is a natural map from one cohomology functor to another. The Eilenberg–MacLane space K(π,n) is a space whose only nonzero homotopy group is π in degree n. On CW complexes, degree n cohomology with coefficients π is the set of homotopy classes of maps to K(π,n).

**Problem.** Let π and G be abelian groups and let n and q be positive. On CW complexes, natural operations from degree n with coefficients π to degree q with coefficients G correspond to the elements of H<sup>q</sup>(K(π,n); G).

**How the definition helps.** This is the Yoneda lemma: a natural operation is fixed by its value on the universal class, the identity map of K(π,n). Every input class is a pullback of the universal class, so naturality sends it to the pullback of that value. Conversely, any class in H<sup>q</sup>(K(π,n); G) defines an operation by pullback.

**nLab:** [cohomology operation](https://ncatlab.org/nlab/show/cohomology+operation). It says: “by the Yoneda lemma, (non-abelian/unstable) cohomology operations are in natural bijection with homotopy classes of maps between classifying spaces.”

**Wikipedia:** [Cohomology operation](https://en.wikipedia.org/wiki/Cohomology_operation). It says: “Cohomology of CW complexes is representable by an Eilenberg–MacLane space, so by the Yoneda lemma a cohomology operation of type (n,q,π,G) is given by a homotopy class of maps K(π,n) → K(G,q).”

**Sources:**

- [J.-P. Serre, Cohomologie modulo 2 des complexes d'Eilenberg–MacLane, Commentarii Mathematici Helvetici 27 (1953) 198–232](https://doi.org/10.1007/BF02564562)

### Representing cohomology by Eilenberg–MacLane spaces makes operations classes on K(G,m)

**Remember:** For abelian G and m &gt; 0, K(G,m) is a connected CW complex with sole nonzero homotopy group πₘ ≅ G, representing Hᵐ(−;G) on CW complexes via the identity map's universal class ι.

*True by definition.* MSC 55S05 (Primary cohomology operations in algebraic topology), 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An Eilenberg–MacLane space K(G,m), for abelian G and m &gt; 0, is a connected CW complex whose only nonzero homotopy group is πₘ ≅ G. On CW complexes X, homotopy classes of maps X → K(G,m) are the classes in Hᵐ(X;G). The identity map of K(G,m) gives the universal class ι.

**Problem.** For abelian G and H, natural operations Hᵐ(−;G) → Hⁿ(−;H) on CW complexes correspond to classes in Hⁿ(K(G,m);H). The correspondence sends Θ to Θ(ι), where ι is the universal degree-m class.

**How the definition helps.** With a representing space, the Yoneda lemma fixes a natural operation by its value on the universal class ι. Each class α is ϕ\*(ι) for a map ϕ: X → K(G,m), so Θ(α) = ϕ\*(Θ(ι)), and the operations need not be additive. The work moves to the theorem that maps to K(G,m) represent cohomology.

**nLab:** [cohomology operation](https://ncatlab.org/nlab/show/cohomology+operation). It says: “(non-abelian/unstable) cohomology operations are in natural bijection with homotopy classes of maps between classifying spaces.”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Theorem 4.57](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)
- [Allen Hatcher, Algebraic Topology, §4.L, Proposition 4L.1](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf)

### The cup square is a cohomology operation that is not a homomorphism

**Remember:** A cohomology operation gives a set map Hⁿ(X; π) → Hᵐ(X; G) for every space X commuting with f\*, not necessarily a group homomorphism.

*True by definition.* MSC 55S05 (Primary cohomology operations in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Write Hⁿ(X; π) for the cohomology of a space X in degree n with coefficients in an abelian group π. A cohomology operation is a natural transformation θ from the functor Hⁿ(−; π) to the functor Hᵐ(−; G), where both functors take values in sets. So θ gives a function Hⁿ(X; π) → Hᵐ(X; G) for every space X, and θ(f<sup>\*</sup>y) = f<sup>\*</sup>θ(y) for every map f : X → Y and every class y on Y. Here f<sup>\*</sup> is the map that f induces on cohomology. The definition does not ask that θ is a homomorphism of groups.

**Problem.** Let R be a commutative ring, so that the cup product ⌣ makes the cohomology of a space with coefficients in R a graded ring. For every n, the cup square x ↦ x ⌣ x is a cohomology operation from Hⁿ(−; R) to H²ⁿ(−; R). For R = ℤ and n = 2 it is not a homomorphism. On S² × S², let a and b be the pullbacks of a generator of H²(S²; ℤ) along the two projections. Then a² = b² = 0 and (a + b)² = 2ab, which is not zero. For R = ℤ/2 the cup square is a homomorphism in every degree, because yx = xy and 2xy = 0 there. It is the Steenrod square Sqⁿ.

**How the definition helps.** Naturality is immediate: f<sup>\*</sup> is a ring homomorphism for the cup product, so f<sup>\*</sup>(x ⌣ x) = f<sup>\*</sup>x ⌣ f<sup>\*</sup>x. The cup square counts as an operation only because the definition asks for functions and not for homomorphisms. The work is the cup product itself: its definition on cochains and the proof that induced maps respect it. On S² × S², the Künneth formula gives the cohomology ring ℤ\[a, b\]/(a², b²), so ab generates H⁴ ≅ ℤ (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “For example, if we take cohomology with coefficients in a ring R, the cup product squaring operation yields a family of cohomology operations: Hⁿ(X;R) → H²ⁿ(X;R) x ↦ x ⌣ x. Cohomology operations need not be homomorphisms of graded rings; see the Cartan formula below.”

**Sources:**

- [J.-P. Serre, Cohomologie modulo 2 des complexes d'Eilenberg–MacLane, Commentarii Mathematici Helvetici 27 (1953) 198–232](https://doi.org/10.1007/BF02564562)

### Admissible sequences of small excess give the cohomology of K(ℤ/2, n)

**Remember:** A finite positive-integer sequence I is admissible when each term is at least twice the next, with excess its first term minus the rest and Sqᴵ the composite of Steenrod squares.

*Makes the theorem clean to state or prove.* MSC 55S10 (Steenrod algebra), 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A finite sequence I of positive integers is admissible when each term is at least twice the next. Its excess is the first term minus the sum of the others. Sqᴵ is the composite of the Steenrod squares with these exponents in order, and the empty sequence gives the identity, with excess zero.

**Problem.** For n ≥ 1, let ιₙ be the fundamental mod 2 class on K(ℤ/2,n). The mod 2 cohomology of K(ℤ/2,n) is the polynomial ring on the classes Sqᴵ(ιₙ) for admissible I of excess less than n.

**How the definition helps.** A square Sqⁱ is zero on classes of degree below i and is the cup square on classes of degree i (our own). So Sqᴵ(ιₙ) is zero when the excess of I exceeds n and is a square when it equals n (our own explanation). Serre's spectral sequence computation shows that the remaining admissible composites, including ιₙ itself, are free polynomial generators.

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “where I is an admissible sequence, form a basis (the Serre–Cartan basis) for the mod 2 Steenrod algebra, called the admissible basis.”

**Sources:**

- [J.-P. Serre, Cohomologie modulo 2 des complexes d'Eilenberg–MacLane, Commentarii Mathematici Helvetici 27 (1953) 198–232](https://doi.org/10.1007/BF02564562)

### Defining squares through the total power makes the Cartan formula multiplicativity

**Remember:** For a degree-n mod 2 class a, the Steenrod square Sqⁱ(a) is the coefficient of xⁿ⁻ⁱ in the total power P(a) in H\*(ℝP∞ × X) = H\*(X)\[x\].

*True by definition.* MSC 55S10 (Steenrod algebra), 55S05. arXiv math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let a be a mod 2 cohomology class of degree n on a space X. Steenrod's equivariant square, restricted along the diagonal, gives its total power P(a) in H\*(ℝP∞ × X) = H\*(X)\[x\], with x of degree 1. The Steenrod square Sqⁱ(a) is the coefficient of xⁿ⁻ⁱ in P(a), so Sqⁱ(a) = 0 when i &gt; n.

**Problem.** The squares defined this way satisfy the Cartan formula: Sqᵏ(a ∪ b) is the sum of Sqⁱ(a) ∪ Sqʲ(b) over i + j = k. They also satisfy Sqⁱ(a) = 0 for i &gt; n and Sqⁿ(a) = a ∪ a.

**How the definition helps.** Steenrod’s total power construction is multiplicative, so comparing coefficients in P(ab) = P(a)P(b) gives the Cartan formula (our own explanation). Negative exponents give zero for i &gt; n. The constant coefficient restricts the external square along the ordinary diagonal, giving Sqⁿ(a) = a ∪ a.

**nLab:** [power operation](https://ncatlab.org/nlab/show/power+operation). It says: “the second (symmetric) power of a ∈ H(X,ℤ₂) is an element in H•(ℝP∞ × X, ℤ₂) ≃ H•(X,ℤ₂)\[x\] and the coefficients of this polynomial in x are the Steenrod operations on a.”

**Sources:** none listed.

### Defining the coproduct by Cartan's formula makes the dual Steenrod algebra commutative

**Remember:** The Cartan coproduct ψ: A → A ⊗ A is the algebra map sending Sqᵏ to ∑ Sqⁱ ⊗ Sqʲ over i + j = k, and the dual Steenrod algebra is A's graded dual with dual product.

*True by definition.* MSC 55S10 (Steenrod algebra), 16T05. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The Cartan coproduct on the mod 2 Steenrod algebra A is the algebra map ψ: A → A ⊗ A given by the Cartan formula. It sends each generator Sqᵏ to the sum of Sqⁱ ⊗ Sqʲ over i + j = k. The dual Steenrod algebra is the graded dual of A, with product dual to ψ.

**Problem.** The Steenrod algebra is cocommutative, so the dual Steenrod algebra is a commutative algebra. The Steenrod algebra itself is not commutative, since Sq¹Sq² = Sq³ but Sq²Sq¹ is a different basis element.

**How the definition helps.** Swapping the tensor factors fixes the defining sum for each Sqᵏ, and both coproducts are algebra maps, so they agree everywhere. Duality then makes the dual algebra commutative, while the Adem relations tell the two compositions in A apart (our own explanation).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “It is also a Hopf algebra, so that in particular there is a diagonal or comultiplication map ψ: A → A ⊗ A induced by the Cartan formula for the action of the Steenrod algebra on the cup product.”

**Sources:**

- [J. Milnor, The Steenrod algebra and its dual, Annals of Mathematics 67 (1958) 150–171](https://doi.org/10.2307/1969932)

### Making the total square a ring map computes squares on projective space

**Remember:** The total square Sq(a) of a mod 2 cohomology class a is the finite sum ∑ᵢ Sqⁱ(a) of all its Steenrod squares.

*True by definition.* MSC 55S10 (Steenrod algebra). arXiv math.AT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The total square of a mod 2 cohomology class a is Sq(a) = ∑ᵢ Sqⁱ(a), the sum of all its Steenrod squares. The sum is finite, because Sqⁱ(a) vanishes when i exceeds the degree of a.

**Problem.** In H\*(ℝP∞; 𝔽₂) = 𝔽₂\[x\], with x in degree 1, the square Sqⁱ(xⁿ) is the binomial coefficient C(n, i) mod 2 times xⁿ⁺ⁱ.

**How the definition helps.** The Cartan formula says exactly that the total square Sq is a ring map, and a ring map is fixed by its value on the generator. The axioms give Sq(x) = x + x², so Sq(xⁿ) = (x + x²)ⁿ. The binomial theorem gives Sqⁱ(xⁿ) as the part of degree n + i.

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “The Cartan relation implies that the total square Sq := Sq⁰ + Sq¹ + Sq² + ⋯ is a ring homomorphism”

**Sources:** none listed.

### Via Sqⁿ, Hopf invariant one forces n to be 2ᵏ

**Remember:** Attaching a 2n-cell to Sⁿ along f: S²ⁿ⁻¹ → Sⁿ for n ≥ 2 gives integral generators a, b in degrees n, 2n, and the Hopf invariant H(f) satisfies a ∪ a = H(f)·b.

*True by definition.* MSC 55S10 (Steenrod algebra), 55Q25. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For n ≥ 2 and a map f: S²ⁿ⁻¹ → Sⁿ, let C be the space made by attaching a 2n-cell to Sⁿ along f. Let a and b generate the integral cohomology of C in degrees n and 2n. The Hopf invariant H(f) is the integer with a ∪ a = H(f)·b.

**Problem.** For n ≥ 2, an odd Hopf invariant for f: S²ⁿ⁻¹ → Sⁿ forces n to be a power of two.

**How the definition helps.** Modulo 2, a ∪ a is Sqⁿ(a), so H(f) is odd exactly when Sqⁿ(a) is nonzero. If n is not a power of two, the Adem relations write Sqⁿ as a sum of composites of smaller positive squares. Each composite passes through a degree strictly between n and 2n, where C has no cohomology, so Sqⁿ(a) = 0 (our own explanation).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra), [Hopf invariant](https://en.wikipedia.org/wiki/Hopf_invariant). It says: “The proof uses the fact that each Sqᵏ is decomposable for k which is not a power of 2; that is, such an element is a product of squares of strictly smaller degree.”

**Sources:**

- [J. Adem, The iteration of the Steenrod squares in algebraic topology, Proceedings of the National Academy of Sciences 38 (1952) 720–726](https://doi.org/10.1073/pnas.38.8.720)
- [J. F. Adams, On the non-existence of elements of Hopf invariant one, Annals of Mathematics 72 (1960) 20–104](https://doi.org/10.2307/1970147)

### The triple Massey product shows that the Borromean rings are linked although every linking number is 0

**Remember:** When ab = 0 and bc = 0, choose s with ds = αβ and t with dt = βγ; the Massey product is the class of sγ ± αt.

*Makes the theorem clean to state or prove.* MSC 55S30 (Massey products), 57K10. arXiv math.AT, math.GT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let a, b, c be cohomology classes of a space with ab = 0 and bc = 0, and let p be the degree of a. Choose cocycles α, β, γ for them and cochains s and t with ds = αβ and dt = βγ. Then sγ − (−1)ᵖαt is a cocycle, and the triple Massey product ⟨a, b, c⟩ is its class. Other choices change the class by an element ax + yc, so ⟨a, b, c⟩ is defined up to such elements.

**Problem.** Let a₁, a₂, a₃ be the classes of degree 1 of the complement of the Borromean rings in 3-space, where aᵢ sends a loop to its linking number with ring i. Every product aᵢaⱼ is 0, because each two rings have linking number 0. But ⟨a₁, a₂, a₃⟩ is defined with no ambiguity and is not 0, while for three unlinked circles it is 0. So the Borromean rings cannot be pulled apart.

**How the definition helps.** The cohomology rings of the two complements are isomorphic: the groups agree by Alexander duality, and all products of classes of positive degree are 0 (our own). So cup products cannot tell the links apart. The Massey product does not change under homotopy equivalence, and the complement of three unlinked circles is homotopy equivalent to a wedge of circles and 2-spheres, where every Massey product is 0 (our own). The ambiguity a₁x + ya₃ is 0 because all products of degree 1 classes vanish. The work is the computation of ⟨a₁, a₂, a₃⟩, which uses surfaces bounded by the rings (our own summary).

**Wikipedia:** [Massey product](https://en.wikipedia.org/wiki/Massey_product). It says: “If u, v, and w are 1-cochains dual to the 3 rings, then the cup product of any pair is a multiple of the corresponding linking number and so zero, while the Massey product of all three elements is non-zero, showing that the Borromean rings are linked.”

**Sources:**

- [W. S. Massey, Higher order linking numbers, Journal of Knot Theory and Its Ramifications 7 (1998), 393–414](https://doi.org/10.1142/S0218216598000206)

### A map on the n-skeleton extends over the (n + 1)-skeleton, after a change on the n-cells, exactly when its obstruction class in Hⁿ⁺¹(X; πₙ(Y)) is zero

**Remember:** For f : Xⁿ → Y into an n-simple space Y, the obstruction cochain c(f) in Cⁿ⁺¹(X; πₙ(Y)) sends each oriented (n + 1)-cell to the class of f on its attaching Sⁿ.

*True by definition. Confidence: medium.* MSC 55S35 (Obstruction theory in algebraic topology), 55S36. arXiv math.AT. Level 3: graduate. Mechanism: Certify by Explicit Witness.

**Definition.** A CW complex X is a space built from cells. Its n-skeleton Xⁿ is the union of the cells of dimension at most n, and each (n + 1)-cell e is attached by a map φ<sub>e</sub> : Sⁿ → Xⁿ. Let n ≥ 1, and let Y be a path-connected space that is n-simple: π₁(Y) acts trivially on πₙ(Y), the group of homotopy classes of maps Sⁿ → Y. Then each map Sⁿ → Y has a class in πₙ(Y) that does not depend on base points. Simply connected spaces are n-simple. For a map f : Xⁿ → Y, the obstruction cochain c(f) sends each oriented (n + 1)-cell e to the class of f ∘ φ<sub>e</sub>. It is a cellular cochain in Cⁿ⁺¹(X; πₙ(Y)).

**Problem.** Let X, Y, n and f be as above. (1) c(f) = 0 exactly when f extends to Xⁿ⁺¹. (2) c(f) is a cocycle. (3) Its class in Hⁿ⁺¹(X; πₙ(Y)) is zero exactly when the restriction of f to Xⁿ⁻¹ extends to a map Xⁿ⁺¹ → Y. Example: ℂP² is S² with a 4-cell attached by the Hopf map η, a generator of π₃(S²) ≅ ℤ. Take n = 3, so Xⁿ = S², and let f be the identity of S². Then c(f) sends the 4-cell to η. There are no 3-cells, so its class is not zero. By (3), S² is not a retract of ℂP².

**How the definition helps.** Claim (1) is the definition, cell by cell: a map on the boundary sphere of a disc extends over the disc exactly when it is null-homotopic. The work is in (2) and (3). Two maps on Xⁿ that agree on Xⁿ⁻¹ differ on each n-cell by an element of πₙ(Y). This gives a difference cochain in Cⁿ(X; πₙ(Y)), and the two obstruction cochains differ by its coboundary. Every n-cochain arises in this way (our own summary of the proof in Bredon). The quoted text numbers the skeleta one lower: its n-cochain has coefficients in πₙ₋₁(Y).

**Wikipedia:** [Obstruction theory](https://en.wikipedia.org/wiki/Obstruction_theory). It says: “These assignments define an n-cochain with coefficients in πₙ₋₁(Y). Amazingly, this cochain turns out to be a cocycle and so defines a cohomology class in the nth cohomology group of X with coefficients in πₙ₋₁(Y).”

**Sources:**

- [S. Eilenberg, Cohomology and continuous mappings, Annals of Mathematics 41 (1940)](https://doi.org/10.2307/1968828)
- [G. E. Bredon, Topology and Geometry, Graduate Texts in Mathematics 139, Springer, 1993](https://doi.org/10.1007/978-1-4757-6848-0)

### In a Postnikov tower of fibrations, the fibre of the n-th stage over the stage below is a K(πₙ(X), n)

**Remember:** A Postnikov tower of a path-connected space X is a compatible sequence … → X₂ → X₁ under X whose maps X → Xₙ are isomorphisms on πᵢ for i ≤ n and πᵢ(Xₙ) = 0 for i &gt; n.

*True by definition.* MSC 55S45 (Postnikov systems, k-invariants), 55P20. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The homotopy group πᵢ(X) of a space X with a base point is the set of maps Sⁱ → X that respect base points, up to homotopy (deformation). A Postnikov tower of a path-connected space X is a sequence of spaces and maps … → X₃ → X₂ → X₁ with maps X → Xₙ that commute with the maps of the sequence. Two conditions hold for each n ≥ 1. The map X → Xₙ induces isomorphisms on πᵢ for i ≤ n, and πᵢ(Xₙ) = 0 for i &gt; n. This follows Hatcher; some authors also ask that each map Xₙ → Xₙ₋₁ is a fibration.

**Problem.** Every connected CW complex X (a space built from cells) has a Postnikov tower. The maps Xₙ → Xₙ₋₁ can be chosen to be fibrations, maps along which homotopies lift. Then for n ≥ 2 the fibre of Xₙ → Xₙ₋₁, the preimage of the base point, is an Eilenberg–MacLane space K(πₙ(X), n): it is path-connected, and its only nonzero homotopy group is πₙ(X) in degree n. The stage X₁ is a K(π₁(X), 1). For X = S², one can take X₂ = ℂP<sup>∞</sup>.

**How the definition helps.** The two conditions give the fibre F through one exact sequence. A fibration has a long exact sequence … → πᵢ₊₁(Xₙ₋₁) → πᵢ(F) → πᵢ(Xₙ) → πᵢ(Xₙ₋₁) → …. The map πᵢ(Xₙ) → πᵢ(Xₙ₋₁) is an isomorphism for i &lt; n, because both groups are πᵢ(X). Above n both groups vanish, and πₙ(Xₙ₋₁) = 0. So πₙ(F) ≅ πₙ(X), and the other homotopy groups of F vanish (our own account). The work is the construction: one attaches cells of dimension n + 2 and higher to X to kill the homotopy groups above n. The tower holds more than the groups: S² and S³ × ℂP<sup>∞</sup> have isomorphic homotopy groups and are not homotopy equivalent (our own).

**Wikipedia:** [Postnikov system](https://en.wikipedia.org/wiki/Postnikov_system). It says: “Each map pₙ : Xₙ → Xₙ₋₁ is a fibration, and so the fiber Fₙ is an Eilenberg–MacLane space, K(πₙ(X),n). … Postnikov systems exist on connected CW complexes, and there is a weak homotopy-equivalence between X and its inverse limit, …”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The universal cover is the 1-connected cover, and the Hopf map S³ → S² is the 2-connected cover of the 2-sphere

**Remember:** The n-connected cover kills the homotopy groups up to degree n and keeps those above.

*True by definition.* MSC 55S45 (Postnikov systems, k-invariants), 57M10. arXiv math.AT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The homotopy group πᵢ(X) of a space X with a base point is the set of maps Sⁱ → X that respect base points, up to homotopy (deformation). A space is n-connected if it is path-connected and πᵢ = 0 for 1 ≤ i ≤ n. An n-connected cover of a path-connected space X is a map X⟨n⟩ → X from an n-connected space that induces isomorphisms on πᵢ for all i &gt; n. Some authors write X⟨n + 1⟩ for this space. A Whitehead tower of X is a sequence of fibrations (maps along which homotopies lift) … → X⟨2⟩ → X⟨1⟩ → X in which each composite X⟨n⟩ → X is an n-connected cover.

**Problem.** Let X be a path-connected space with a universal cover: a simply connected space with a covering map to X, a map under which each point has an open neighbourhood U whose preimage is a disjoint union of copies of U. This map is a 1-connected cover of X. The Hopf map S³ → S² is a 2-connected cover of S². Every connected CW complex (a space built from cells) has a Whitehead tower. For n ≥ 2, the fibre of X⟨n⟩ → X⟨n − 1⟩ is an Eilenberg–MacLane space K(πₙ(X), n − 1): its only nonzero homotopy group is πₙ(X), in degree n − 1.

**How the definition helps.** Both examples are checked against the definition. A covering map induces isomorphisms on πᵢ for i ≥ 2, because maps and homotopies from spheres of dimension at least 2 lift to the cover. The Hopf map is a fibre bundle with fibre S¹, and πᵢ(S¹) = 0 for i ≥ 2. So its long exact sequence of homotopy groups gives πᵢ(S³) ≅ πᵢ(S²) for i ≥ 3, and S³ is 2-connected. The same sequence gives the fibre in general (our own account). The work is the existence of the tower. One maps X⟨n − 1⟩ to a K(πₙ(X), n) by a map that is an isomorphism on πₙ, turns this map into a fibration, and takes its fibre.

**Wikipedia:** [Postnikov system](https://en.wikipedia.org/wiki/Postnikov_system). It says: “Instead of killing off all higher homotopy groups, the Whitehead tower iteratively kills off lower homotopy groups. … Notice X₁ → X is the universal cover of X since it is a covering space with a simply connected cover.”

**Sources:**

- [G. W. Whitehead, Fiber spaces and the Eilenberg homology groups, Proceedings of the National Academy of Sciences 38 (1952) 426–430](https://doi.org/10.1073/pnas.38.5.426)
- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Truncation keeps lower cutoff

**Remember:** An n-type has trivial homotopy groups above degree n, and the n-truncation of a space is a map to an n-type through which every map to an n-type factors uniquely up to homotopy.

*True by definition.* MSC 55S45 (Postnikov systems, k-invariants), 55P15. arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** An n-type is a space with no nonzero homotopy groups above degree n. The n-truncation of a space is its universal map to an n-type. That is, every map from the space to an n-type factors through it, uniquely up to homotopy.

**Problem.** Truncating first at one nonnegative degree and then at another is equivalent to truncating once at the lower degree.

**How the definition helps.** Let m ≤ n, so every m-type is also an n-type. A map to an m-type then factors through the n-truncation and through its m-truncation, which is the universal property of the m-truncation (our own argument). In the other order, the m-truncation is already an n-type, so the n-truncation does not change it.

**nLab:** [n-truncated object of an (infinity,1)-category](https://ncatlab.org/nlab/show/n-truncated+object+of+an+%28infinity%2C1%29-category). It says: “Under mild conditions there is for each n a universal way to send an arbitrary object A to its n-truncation”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Example 4.16 and §4.3, Postnikov Towers](https://pi.math.cornell.edu/~hatcher/AT/ATch4.pdf)

### A contractible path space forces the homology of loops on a sphere

**Remember:** The path space PX of a pointed space X consists of paths starting at the base point, and endpoint evaluation gives a fibration PX → X with fibre the loop space ΩX.

*Makes the theorem clean to state or prove.* MSC 55T10 (Serre spectral sequences), 55P35. arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The path space PX of a pointed space X is the space of paths that start at the base point. Evaluating a path at its end point is a fibration PX → X whose fibre is the loop space ΩX.

**Problem.** For n ≥ 1 and i ≥ 0, Hᵢ(ΩSⁿ⁺¹;ℤ) ≅ ℤ if n divides i and is zero otherwise.

**How the definition helps.** The path space is contractible, because each path shrinks back along itself. So the homology Serre spectral sequence of PSⁿ⁺¹ → Sⁿ⁺¹ leaves only the degree-zero corner at its limit. Its two columns force dₙ₊₁ to identify Hⱼ(ΩSⁿ⁺¹) with Hⱼ₊ₙ(ΩSⁿ⁺¹) for every j ≥ 0 (our own explanation). The group H₀(ΩSⁿ⁺¹) is ℤ, and the groups in degrees strictly between zero and n receive no differential, so they vanish.

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence). It says: “However, since the path space is contractible, we know that by the time the sequence gets to E∞, everything becomes 0 except for the group at p = q = 0.”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Classes restricting to a fibre basis make the Serre spectral sequence collapse

**Remember:** In a fibre bundle F → E → B over a connected base with field coefficients k, the fibre is totally non-homologous to zero when H\*(E; k) → H\*(F; k) is onto.

*Rules out counterexamples.* MSC 55T10 (Serre spectral sequences), 55R20. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let F → E → B be a fibre bundle over a connected base, with coefficients in a field k. The fibre is totally non-homologous to zero when the restriction H\*(E; k) → H\*(F; k) is onto. That is, some classes on E restrict to a basis of the cohomology of each fibre.

**Problem.** Let p: E → B be a fibre bundle over a path-connected CW base, with fibre F totally non-homologous to zero and each Hⁿ(F;k) finite-dimensional. For any graded linear section s of the restriction, b ⊗ f ↦ p\*(b) ∪ s(f) identifies H\*(B;k) ⊗ H\*(F;k) with H\*(E;k) as H\*(B;k)-modules.

**How the definition helps.** Classes on E that restrict to a fibre basis are permanent cycles, so by the Leibniz rule every differential of the Serre spectral sequence vanishes (our own summary). The H\*(B)-module structure then solves the extension problem, so H\*(E) is free over H\*(B). The Hopf fibration S¹ → S³ → S² shows the need, because H¹(S³) = 0 cannot map onto H¹(S¹) (our own example).

**nLab:** [Leray-Hirsch theorem](https://ncatlab.org/nlab/show/Leray-Hirsch+theorem). It says: “The Leray-Hirsch theorem states sufficient fiberwise condition for the ordinary cohomology of the total space of a fiber bundle with coefficients in a commutative ring to be free module over the cohomology ring of the base space.”

**Wikipedia:** [Leray–Hirsch theorem](https://en.wikipedia.org/wiki/Leray%E2%80%93Hirsch_theorem). It says: “In other words, if for every p, there exist classes c₁,ₚ, …, cₘₚ,ₚ ∈ Hᵖ(E) that restrict, on each fiber F, to a basis of the cohomology in degree p, the map given below is then an isomorphism of H\*(B) modules.”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press (2002)](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf)

### Derivation differentials compute the cohomology ring of complex projective space

**Remember:** A multiplicative cohomological spectral sequence has bigraded algebras on each page with induced products and differentials d(xy) = d(x)y + (−1)ʲx d(y) for x of total degree j.

*Makes the theorem clean to state or prove.* MSC 55T10 (Serre spectral sequences), 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A multiplicative cohomological spectral sequence has a bigraded algebra on each page, with product induced from the previous page. Each differential is a derivation: d(xy) = d(x)y + (−1)ʲx d(y) for x of total degree j.

**Problem.** The integral cohomology ring of complex projective space is H\*(ℂPⁿ; ℤ) = ℤ\[x\]/(xⁿ⁺¹) with x in degree 2. Letting n grow gives H\*(ℂP∞; ℤ) = ℤ\[x\].

**How the definition helps.** Differentials are derivations, so in the circle bundle S²ⁿ⁺¹ → ℂPⁿ the differential d₂ multiplies by x, its value on the fibre generator (our own calculation). The sphere has no cohomology in degrees 1 to 2n, so multiplication by x is an isomorphism up to degree 2n. Then xⁿ⁺¹ = 0 because ℂPⁿ has dimension 2n. The finite calculations stabilize degreewise for ℂP∞.

**nLab:** [multiplicative spectral sequence](https://ncatlab.org/nlab/show/multiplicative+spectral+sequence). It says: “A spectral sequence is called multiplicative or a spectral ring if there is a bi-graded algebra structure on each page such that the differentials act as graded derivations of total degree 1.”

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence). It says: “We then see that d(ix) = x² by the Leibniz rule telling us that the 4,0 coordinate must be x² since there can be no nontrivial homology until degree 2n + 1.”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Killing π₃ with K(ℤ,3) makes π₄ of the 3-sphere a homology group

**Remember:** The 3-connected cover of S³ is the homotopy fibre of a map S³ → K(ℤ,3) isomorphic on π₃, where K(ℤ,3) has sole nonzero homotopy group ℤ in degree 3.

*Makes the theorem clean to state or prove.* MSC 55T10 (Serre spectral sequences), 55Q40. arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The 3-connected cover X of S³ is the homotopy fibre of a map S³ → K(ℤ,3) that is an isomorphism on π₃. Here K(ℤ,3) is a space whose only nonzero homotopy group is ℤ in degree 3 (our own). So X keeps the homotopy groups of S³ above degree 3, loses π₃, and fibres over S³ with fibre ΩK(ℤ,3) ≃ ℂP∞.

**Problem.** The fourth homotopy group of the 3-sphere is π₄(S³) ≅ ℤ/2. With the Hopf fibration S¹ → S³ → S², this also gives π₄(S²) ≅ ℤ/2.

**How the definition helps.** X is 3-connected with π₄(X) = π₄(S³), so Hurewicz turns π₄(S³) into H₄(X) (our own outline). In the Serre spectral sequence of X → S³, 3-connectivity forces d₃(a) = ι for generators a of H²(ℂP∞) and ι of H³(S³). So d₃(a²) = 2aι, which gives H⁴(X) = 0 and H⁵(X) ≅ ℤ/2, and universal coefficients give H₄(X) ≅ ℤ/2. The Hopf fibration identifies π₄(S²) with π₄(S³).

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence). It says: “But now since we killed off the lower homotopy groups of X (i.e., the groups in degrees less than 4) by using the iterated fibration, we know that H₄(X) = π₄(X) by the Hurewicz theorem”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Local coefficients let the Serre spectral sequence work over any connected base

**Remember:** A local coefficient system on B assigns an abelian group to each point and an isomorphism to each homotopy class of paths, respecting constant paths and concatenation.

*Makes the theorem clean to state or prove.* MSC 55T10 (Serre spectral sequences), 55N25. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A local coefficient system on a space B assigns an abelian group to each point and an isomorphism to each homotopy class of paths. The isomorphisms respect constant paths and concatenation. For a fibration over B, the fibre cohomology Hᵗ(F) forms one by transport along paths, so it records how loops in the base act.

**Problem.** Every Serre fibration F → E → B over a path-connected base has a spectral sequence from Hᵖ(B; Hᵗ(F)), with local coefficients, to H\*(E). When π₁(B) acts trivially on H\*(F), for example when B is simply connected, the E₂ term is ordinary cohomology.

**How the definition helps.** The local coefficients absorb the action of π₁(B), so the theorem needs no hypothesis on it. Serre's construction filters E by the parts over the skeleta of B, and its first page is the cellular cochains of B with these coefficients (our own summary). When the action is trivial, the coefficients are constant and E₂ is ordinary cohomology.

**nLab:** [Serre spectral sequence](https://ncatlab.org/nlab/show/Serre+spectral+sequence). It says: “such that the canonical group action of the fundamental group π₁(X) on the ordinary cohomology of the fiber F is trivial (for instance if X is a simply connected topological space)”

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence). It says: “Strictly speaking, what is meant is cohomology with respect to the local coefficient system on B given by the cohomology of the various fibers. Assuming for example, that B is simply connected, this collapses to the usual cohomology.”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Orientable fibrations multiply Euler characteristics

**Remember:** A fibration over a path-connected base is orientable over a field K when transport around every base loop induces the identity on fibre cohomology over K.

*Makes the theorem clean to state or prove.* MSC 55T10 (Serre spectral sequences), 55R20. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Moving the fibre of a fibration around a loop in the base gives a map on the cohomology of the fibre. A fibration over a path-connected base is orientable over a field K when every such map on cohomology over K is the identity.

**Problem.** Let F → E → B be a fibration orientable over K, with B path-connected and the K-homology of B and F finite-dimensional. Then the Euler characteristics over K satisfy χ(E) = χ(F)·χ(B).

**How the definition helps.** Orientability makes the E₂ page of the Serre spectral sequence H\*(B) ⊗ H\*(F), so its Euler characteristic is χ(B)·χ(F). Taking homology does not change the Euler characteristic, so E∞ has the same value (our own summary). E∞ is the associated graded of H\*(E), so χ(E) = χ(B)·χ(F).

**Wikipedia:** [Euler characteristic](https://en.wikipedia.org/wiki/Euler_characteristic). It says: “If p: E → B is a fibration with fiber F, with the base B path-connected, and the fibration is orientable over a field K, then the Euler characteristic with coefficients in the field K satisfies the product property”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Serre classes make the Hurewicz theorem hold modulo finite groups

**Remember:** A Serre class 𝒞 of abelian groups contains 0 and is closed under subgroups, quotients, and extensions, and maps with kernel and cokernel in 𝒞 are isomorphisms mod 𝒞.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55T10 (Serre spectral sequences), 55Q40. arXiv math.AT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** A Serre class is a family 𝒞 of abelian groups that contains 0 and is closed under subgroups, quotients and extensions. The finite abelian groups are an example. A map is an isomorphism modulo 𝒞 when its kernel and cokernel lie in 𝒞, so groups in 𝒞 count as zero.

**Problem.** For i,n ≥ 1 with i ≠ n, πᵢ(Sⁿ) is finite, except that π₄ₖ₋₁(S²ᵏ) is ℤ plus a finite group. For simply connected X and n ≥ 2, finiteness of every πᵢ(X) below n makes the nth Hurewicz map an isomorphism modulo finite groups.

**How the definition helps.** A Serre class is closed under subgroups, quotients and extensions, so every step of the spectral sequence proof of the Hurewicz theorem holds modulo 𝒞 (our own explanation). Serre's spectral sequence argument applies this to successive connected covers of spheres. Finite generation and the rational cohomology of K(ℤ,n) then give the exceptional degrees.

**Wikipedia:** [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres). It says: “Jean-Pierre Serre showed that homotopy groups of spheres are all finite except for those of the form πₙ(Sⁿ) or π₄ₙ₋₁(S²ⁿ) (for positive n), when the group is the product of the infinite cyclic group with a finite abelian group.”

**Sources:**

- [Jean-Pierre Serre, Groupes d'homotopie et classes de groupes abéliens, Annals of Mathematics 58 (1953) 258–294](https://doi.org/10.2307/1969789)

### The Euler class as a transgression gives the Gysin sequence at once

**Remember:** For an oriented Sᵏ-bundle E → B with k ≥ 1, the Euler class e in Hᵏ⁺¹(B) is the image of the orientation generator u of Hᵏ(Sᵏ) under the Serre differential dₖ₊₁.

*True by definition.* MSC 55T10 (Serre spectral sequences), 55R25. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let E → B be an oriented Sᵏ-bundle with k ≥ 1, and let u generate Hᵏ(Sᵏ) as the orientation prescribes. The Euler class e in Hᵏ⁺¹(B) is the image of u under the differential dₖ₊₁ of the cohomology Serre spectral sequence.

**Problem.** An oriented Sᵏ-bundle over a path-connected CW base has a long exact integral Gysin sequence Hⁿ(B) → Hⁿ⁺ᵏ⁺¹(B) → Hⁿ⁺ᵏ⁺¹(E) → Hⁿ⁺¹(B). The first arrow cups with e, and the second pulls back along the projection.

**How the definition helps.** The E₂ page has only the rows q = 0 and q = k, so the spectral sequence unrolls into a long exact sequence. By the Leibniz rule dₖ₊₁(b·u) = ±b ∪ e, so the map Hⁿ(B) → Hⁿ⁺ᵏ⁺¹(B) is cup with e, and the sequence is the Gysin sequence. That this e equals the Euler class defined by the Thom class is a separate theorem (our own remark).

**Wikipedia:** [Serre spectral sequence](https://en.wikipedia.org/wiki/Serre_spectral_sequence), [Gysin homomorphism](https://en.wikipedia.org/wiki/Gysin_homomorphism). It says: “We see that the only non-trivial differentials are given on the E₂ᵣ-page and are defined by cupping with the Euler class e(ℰ).”

**Sources:**

- [Jean-Pierre Serre, Homologie singulière des espaces fibrés, Annals of Mathematics 54 (1951) 425–505](https://doi.org/10.2307/1969485)

### Transgression as a coboundary makes it commute with Steenrod squares

**Remember:** In a fibration p: E → B with fibre F over b and 𝔽₂ coefficients, x in Hᵗ(F) transgresses to y in Hᵗ⁺¹(B, b) when δx = p\*y in Hᵗ⁺¹(E, F).

*True by definition. Confidence: medium.* MSC 55T10 (Serre spectral sequences), 55S10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let p: E → B be a fibration with fibre F over the base point b, with coefficients 𝔽₂. A class x in Hᵗ(F) transgresses to y in Hᵗ⁺¹(B, b) when δx = p\*y in Hᵗ⁺¹(E, F). Here δ is the coboundary of the pair (E, F) and p\* is pullback along p.

**Problem.** If x transgresses to y, then each Steenrod square Sqⁱx transgresses to Sqⁱy. This is the main step in Serre's computation of the mod 2 cohomology of the Eilenberg–MacLane spaces K(ℤ/2, n).

**How the definition helps.** Steenrod squares commute with the coboundary δ and with the pullback p\*, so applying Sqⁱ to δx = p\*y gives δ(Sqⁱx) = p\*(Sqⁱy) (our own summary). Serre proved that this transgression is the differential of the spectral sequence from the fibre column to the base row. With Borel's theorem on transgressive generators, this gives the cohomology of K(ℤ/2, n).

**nLab:** [transgression](https://ncatlab.org/nlab/show/transgression). It says: “This construction really exhibits transgression as a special case of the connecting homomorphism in cohomology”

**Wikipedia:** [Spectral sequence](https://en.wikipedia.org/wiki/Spectral_sequence). It says: “The transgression is a partially defined map (more precisely, a map from a subobject to a quotient)”

**Sources:**

- [Jean-Pierre Serre, Cohomologie modulo 2 des complexes d'Eilenberg-MacLane, Commentarii Mathematici Helvetici 27 (1953) 198–232](https://doi.org/10.1007/BF02564562)

### Transgressive exterior generators make classifying space cohomology polynomial

**Remember:** In F → E → B, a class in Hᵗ(F) is transgressive if it survives to page t+1 where its differential gives a base transgression; a simple system has finite ordered products as a basis.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55T10 (Serre spectral sequences), 55R40. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** In a fibration F → E → B, a class in Hᵗ(F) is transgressive when it survives to page t+1 of the Serre spectral sequence. Its differential there lands in the base row, and a base class that represents the image is a transgression of it. A simple system of generators is a set of classes whose ordered products over finite subsets, the empty one included, form a basis.

**Problem.** Suppose E is contractible, B is simply connected, and H\*(F;k) has finite type over a field k with a simple system of odd-degree transgressive generators. Then H\*(B;k) is the polynomial ring on chosen transgressions of those generators.

**How the definition helps.** Each generator jumps straight to the base row, so the spectral sequence matches a model in which each exterior generator kills one polynomial generator (our own explanation). Zeeman's comparison theorem makes this comparison rigorous, which gives Borel's transgression theorem. For a compact connected Lie group G, H\*(G;ℚ) has such generators in the universal bundle by Hopf and Borel, so H\*(BG;ℚ) is polynomial.

**Wikipedia:** [Zeeman's comparison theorem](https://en.wikipedia.org/wiki/Zeeman%27s_comparison_theorem). It says: “A crucial point is that f is a "ring homomorphism"; this rests on the technical conditions that uᵢ are "transgressive”

**Sources:**

- [Armand Borel, Sur la cohomologie des espaces fibrés principaux et des espaces homogènes de groupes de Lie compacts, Annals of Mathematics 57 (1953) 115–207](https://doi.org/10.2307/1969728)
- [E. C. Zeeman, A proof of the comparison theorem for spectral sequences, Proc. Cambridge Philos. Soc. 53 (1957) 57–62](https://doi.org/10.1017/S0305004100031984)

### The Bockstein spectral sequence reads off orders of p-torsion page by page

**Remember:** For a torsion-free complex C, the Bockstein spectral sequence has E¹ = H\_∗(C/pC) and dʳ sending c to ∂c/pʳ mod p when pʳ divides ∂c.

*Makes the theorem clean to state or prove.* MSC 55T99 (Spectral sequences in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Fix a prime p and a chain complex C of torsion-free abelian groups. The Bockstein spectral sequence of C has first page E¹ = H\_∗(C/pC), the homology modulo p. Its rth differential dʳ takes a chain c with ∂c divisible by pʳ to the class of ∂c/pʳ modulo p.

**Problem.** If every Hₙ(C) is finitely generated, E∞ is the torsion-free quotient of integral homology tensored with 𝔽ₚ. Each cyclic summand ℤ/pʳ in Hₙ(C) gives classes in degrees n+1 and n paired by a nonzero dʳ.

**How the definition helps.** Let z generate a summand ℤ/pʳ of Hₙ(C), with pʳz = ∂c. Then c is a cycle modulo p in degree n+1 with dʳ\[c\] = \[z\] ≠ 0, and earlier differentials vanish on this pair (our own explanation). After page r the pair is gone. A free summand meets no differential, so with finite generation E∞ is the free part tensored with 𝔽ₚ.

**nLab:** [Bockstein spectral sequence](https://ncatlab.org/nlab/show/Bockstein+spectral+sequence). It says: “The Bockstein spectral sequence is traditionally defined by an exact couple in a way that does not manifestly come from a filtered chain complex.”

**Wikipedia:** [Bockstein spectral sequence](https://en.wikipedia.org/wiki/Bockstein_spectral_sequence). It says: “Letting r → ∞ we thus see E∞ is isomorphic to (free part of H\*(C)) ⊗ ℤ/p.”

**Sources:**

- [William Browder, Torsion in H-spaces, Annals of Mathematics 74 (1961), from page 24](https://doi.org/10.2307/1970305)

### Closure-finiteness and the weak topology put compact sets in finite subcomplexes

**Remember:** A CW complex has each cell closure meeting finitely many cells, and a set is closed exactly when it meets each cell closure in a closed set.

*Rules out counterexamples.* MSC 55U05 (Abstract complexes in algebraic topology), 55P10. arXiv math.AT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A CW complex is a space built from cells with two properties. It is closure-finite: the closure of every cell meets only finitely many cells. It has the weak topology: a set is closed exactly when it meets every cell closure in a closed set.

**Problem.** Every compact subset of a CW complex lies in a finite subcomplex. Thus a map from a sphere, or a homotopy of such maps, has image in a finite subcomplex.

**How the definition helps.** A set with at most one point in each cell meets every cell closure in a finite set, so it is closed and discrete. So a compact set meets only finitely many cells, since otherwise it would contain an infinite closed discrete subset. By closure-finiteness, each of these cells lies in a finite subcomplex, and their union is a finite subcomplex. Our own example: the Hawaiian earring with infinitely many 1-cells is compact and closure-finite, but lacks the weak topology and meets infinitely many cells.

**Wikipedia:** [CW complex](https://en.wikipedia.org/wiki/CW_complex). It says: “A compact subspace of a CW complex is always contained in a finite subcomplex.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the American Mathematical Society 55 (1949) 213–245](https://doi.org/10.1090/S0002-9904-1949-09175-9)

### Restricting to CW complexes makes Whitehead's theorem true

**Remember:** A CW complex glues balls along boundary spheres in rising dimension so each closed cell meets finitely many cells and closed sets are closed on each.

*Rules out counterexamples.* MSC 55U05 (Abstract complexes in algebraic topology), 55P10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A CW complex is a space built by gluing balls (cells) of rising dimension along their boundary spheres. Each cell closure meets only finitely many cells, and a set is closed when it meets each closed cell in a closed set.

**Problem.** A map between connected CW complexes that induces isomorphisms on all homotopy groups is a homotopy equivalence (Whitehead's theorem). That is, it has an inverse up to homotopy.

**How the definition helps.** A homotopy inverse is built one cell at a time. The obstruction at each cell lies in a relative homotopy group, and the isomorphisms make it vanish (our own). The Warsaw circle shows that the restriction is needed: all its homotopy groups vanish, but it is not contractible. Our own description: it is a closed loop in the plane with one piece that oscillates like sin(1/x).

**Wikipedia:** [Whitehead theorem](https://en.wikipedia.org/wiki/Whitehead_theorem), [CW complex](https://en.wikipedia.org/wiki/CW_complex). It says: “For example, the Warsaw circle, a compact subset of the plane, has all homotopy groups zero, but the map from the Warsaw circle to a single point is not a homotopy equivalence.”

**Sources:**

- [J. H. C. Whitehead, Combinatorial homotopy. I, Bulletin of the American Mathematical Society 55 (1949) 213–245](https://doi.org/10.1090/S0002-9904-1949-09175-9)

### A natural transformation gives a homotopy of classifying spaces, so a category with an initial object has a contractible classifying space

**Remember:** The classifying space BC realizes the nerve N(C) of composable n-arrow strings, whose faces compose or drop ends and degeneracies insert identities.

*True by definition.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18N50. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The nerve N(C) of a small category C is the simplicial set whose n-simplices are the strings c₀ → c₁ → … → cₙ of n composable morphisms; the 0-simplices are the objects. A simplicial set is a sequence of sets with face and degeneracy maps between them. Here a face map leaves out one object: inside the string it composes the two morphisms that meet there, and at an end it drops a morphism. A degeneracy map puts in an identity morphism. The classifying space BC is the geometric realization of N(C): one simplex Δⁿ for each n-simplex, glued along these maps.

**Problem.** A functor F : C → D of small categories induces a map of nerves and a continuous map BF : BC → BD. Every map of simplicial sets N(C) → N(D) comes from exactly one functor. A natural transformation from F to G induces a homotopy from BF to BG. So adjoint functors induce homotopy equivalences. If C has an initial object (one with exactly one morphism to each object) or, dually, a terminal object, then BC is contractible.

**How the definition helps.** The definition turns a natural transformation into a homotopy. Let \[1\] be the category with objects 0 and 1 and one morphism 0 → 1 besides the identities. A natural transformation from F to G is a functor C × \[1\] → D that is F at 0 and G at 1. The nerve of a product is the product of the nerves, and B\[1\] is the interval \[0, 1\]. So one gets a homotopy BC × \[0, 1\] → BD from BF to BG. If c is an initial object, the morphisms c → x form a natural transformation from the constant functor at c to the identity functor. So the identity of BC is homotopic to a constant map (our own account of Segal's argument). The work is the fact that realization takes this product of nerves to the product BC × \[0, 1\].

**Wikipedia:** [Nerve (category theory)](https://en.wikipedia.org/wiki/Nerve_%28category_theory%29). It says: “Moreover, a natural transformation between two such functors induces a homotopy between the induced maps. … In particular, if C has an initial or final object, its nerve is contractible.”

**Sources:**

- [G. Segal, Classifying spaces and spectral sequences, Publications Mathématiques de l'IHÉS 34 (1968) 105–112](https://doi.org/10.1007/BF02684591)
- [D. Quillen, Higher algebraic K-theory: I, in Higher K-Theories, Lecture Notes in Mathematics 341, Springer, 1973, 85–147](https://doi.org/10.1007/BFb0067053)

### Allowing subdivision lets every continuous map become simplicial up to homotopy

**Remember:** Subdivision compatibly partitions simplices without changing the space; a simplicial map takes vertices to vertices and extends linearly onto target simplices.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 57Q55. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A subdivision of a simplicial complex cuts each simplex into smaller simplices, compatibly on faces, without changing the space. A simplicial map sends vertices to vertices and extends linearly from each simplex onto a target simplex.

**Problem.** Every continuous map between finite simplicial complexes is homotopic to a simplicial map from a subdivision of the domain. As a consequence, the homotopy group πₖ(Sⁿ) is zero when k is less than n.

**How the definition helps.** After enough barycentric subdivisions, the map f sends the open star of each vertex into the open star of a target vertex (our own). The map g sends each vertex v to such a target vertex w, with f(star v) ⊆ star w. It is simplicial, and f(x) and g(x) lie in one closed simplex, so a straight-line homotopy joins them. For k &lt; n, a simplicial map Sᵏ → Sⁿ misses a point of Sⁿ, whose complement is contractible (our own explanation).

**Wikipedia:** [Simplicial approximation theorem](https://en.wikipedia.org/wiki/Simplicial_approximation_theorem). It says: “In short, the theorem says any continuous map between simplicial complexes is the geometric realization of a simplicial mapping up to homotopy and subdivision.”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Building simplicial sets from nondegenerate simplices makes realizations CW complexes

**Remember:** A simplex of a simplicial set is nondegenerate when no degeneracy map produces it from a lower-dimensional simplex.

*True by definition. Confidence: medium.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 55U05. arXiv math.AT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A simplex of a simplicial set is nondegenerate if no degeneracy map, which repeats a vertex, produces it from a simplex of lower dimension.

**Problem.** The geometric realization of a simplicial set is a CW complex with one n-cell for each nondegenerate n-simplex.

**How the definition helps.** A simplicial set is built by attaching one standard simplex Δ\[n\] along its boundary for each nondegenerate n-simplex, in order of rising n. Realization is a left adjoint, so it keeps these attachments and turns each Δ\[n\] into an n-cell attached along its boundary sphere. The attaching description rests on the Eilenberg–Zilber lemma: each simplex is a degeneracy of exactly one nondegenerate simplex, in exactly one way.

**nLab:** [geometric realization](https://ncatlab.org/nlab/show/geometric+realization). It says: “can be seen as the result of iteratively adjoining nondegenerate n-simplices.”

**Sources:**

- [Allen Hatcher, Algebraic Topology, Appendix, Simplicial CW Structures](https://pi.math.cornell.edu/~hatcher/AT/ATapp.pdf)

### Defining realization as a colimit-preserving extension makes it left adjoint to Sing

**Remember:** Geometric realization \|K\| is the colimit-preserving functor sending Δ\[n\] to Δⁿ, and Sing X has continuous maps Δⁿ → X as n-simplices.

*True by definition.* MSC 55U10 (Simplicial sets and complexes in algebraic topology). arXiv math.AT. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The geometric realization \|K\| of a simplicial set K glues one topological simplex Δⁿ for each n-simplex of K, along the face and degeneracy maps. Formally, it is the colimit-preserving functor that sends Δ\[n\] to Δⁿ. Sing X is the simplicial set whose n-simplices are the continuous maps Δⁿ → X.

**Problem.** Continuous maps \|K\| → X correspond naturally to simplicial maps K → Sing X.

**How the definition helps.** A map out of a gluing is one map per piece, agreeing on the glue. Here that is a continuous map Δⁿ → X for each n-simplex of K, compatible with the face and degeneracy maps (our own explanation). Such a family is exactly a simplicial map K → Sing X, naturally in K and X.

**nLab:** [geometric realization](https://ncatlab.org/nlab/show/geometric+realization). It says: “Geometric realization is the special case of the general notion of nerve and realization that is induced from the standard cosimplicial topological space”

**Sources:** none listed.

### Delta-complexes compute the homology of the torus with six simplices

**Remember:** A Δ-complex glues ordered simplices along faces, allowing self-gluings, using face maps dᵢ satisfying dᵢdⱼ = dⱼ₋₁dᵢ for i &lt; j.

*Makes the theorem clean to state or prove.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 55N10. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Δ-complex is a space glued from ordered simplices along their faces. Faces of one simplex may be glued to each other, so vertices and edges may repeat. Formally, it is a family of sets of n-simplices with face maps dᵢ that satisfy dᵢdⱼ = dⱼ₋₁dᵢ whenever i &lt; j.

**Problem.** The torus is a Δ-complex with one vertex, three edges and two triangles. Its homology is ℤ in degree 0, ℤ² in degree 1 and ℤ in degree 2.

**How the definition helps.** Cut a square along a diagonal and glue opposite sides: this gives one vertex, three edges a, b, c and two triangles (our own calculation). Every edge is a loop, so its boundary is zero, and both triangles have boundary a + b − c. So their difference spans H₂ = ℤ, and H₁ = ℤ³/ℤ(a + b − c) = ℤ².

**Wikipedia:** [Delta set](https://en.wikipedia.org/wiki/Delta_set). It says: “It is worth highlighting that the minimum number of simplices needed to endow T² with the structure of a simplicial complex is 7 vertices, 21 edges, and 14 2-simplices, for a total of 42 simplices.”

**Sources:**

- [Samuel Eilenberg and J. A. Zilber, Semi-simplicial complexes and singular homology, Annals of Mathematics 51 (1950) 499–513](https://doi.org/10.2307/1969364)
- [Allen Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Dowker's two complexes from one relation have the same homotopy type

**Remember:** For R ⊆ X × Y, the first Dowker complex has simplices the finite nonempty subsets of X all related to some y ∈ Y, and the second swaps X and Y.

*Makes the theorem clean to state or prove.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 05E45. arXiv math.CO, math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A relation R ⊆ X × Y gives two Dowker complexes. In the first, a finite nonempty subset of X is a simplex when some y ∈ Y is related to all its elements. The second swaps the roles of X and Y.

**Problem.** The geometric realizations of the two Dowker complexes of a relation are homotopy equivalent.

**How the definition helps.** Each y gives a full simplex on its neighbour set, the elements of X related to y, and these simplices cover the first complex. A finite family of them meets in the full simplex on the common neighbours, which is contractible when nonempty (our own argument). A family meets exactly when its elements of Y share a neighbour in X, so the nerve of the cover is the second complex. The nerve theorem for simplicial complexes gives the equivalence.

**Paper or page:** [Dowker Complexes and filtrations on self-relations](https://arxiv.org/abs/2301.03739v1), [Dowker Complexes and filtrations on self-relations](https://arxiv.org/abs/2301.03739v1). It says: “Given a relation on X × Y, we can construct two abstract simplicial complexes called Dowker complexes. The geometric realizations of these simplicial complexes are homotopically equivalent.”

**Sources:**

- [Dominic Desjardins Côté, Dowker Complexes and filtrations on self-relations, arXiv:2301.03739 (2023)](https://arxiv.org/abs/2301.03739v1)
- [Clifford H. Dowker, Homology Groups of Relations, Annals of Mathematics 56 (1952)](https://doi.org/10.2307/1969768)

### Filling horns makes simplicial homotopy behave as it does for spaces

**Remember:** A Kan complex is a simplicial set where every horn Λᵏ\[n\] → X, a boundary of Δ\[n\] missing its k-th face, extends to a full simplex Δ\[n\].

*Makes the theorem clean to state or prove.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18N50. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A horn Λᵏ\[n\] is the boundary of the standard simplex Δ\[n\] without its k-th face. A Kan complex is a simplicial set X in which every horn has a filler: each map Λᵏ\[n\] → X extends to Δ\[n\]. The filler supplies the missing face, which serves as a composite of the given faces, as paths compose in a space.

**Problem.** For maps into a Kan complex, simplicial homotopy is an equivalence relation. The homotopy groups of a Kan complex can be defined combinatorially, from simplices whose boundary sits at the base point.

**How the definition helps.** Horn fillers compose homotopies and invert them, so homotopy is symmetric and transitive (our own summary). Fillers in higher dimensions show that these composites are well defined, and the same composite is the group product (our own summary). That these groups agree with those of the geometric realization is a further theorem.

**nLab:** [Kan complex](https://ncatlab.org/nlab/show/Kan+complex), [simplicial homotopy group](https://ncatlab.org/nlab/show/simplicial+homotopy+group), [simplicial homotopy](https://ncatlab.org/nlab/show/simplicial+homotopy). It says: “For such complexes, usually called Kan complexes, homotopy groups may be defined, and, further, the notion of homotopy between maps of an arbitrary semi-simplicial complex into a Kan complex is an equivalence relation.”

**Sources:**

- [Daniel M. Kan, On c.s.s. complexes, American Journal of Mathematics 79 (1957) 449–476](https://doi.org/10.2307/2372558)

### For the décalage, the fibration property is a single horn filler

**Remember:** The upper décalage Dec₀ X has the (n+1)-simplices of X as n-simplices, forgets the last face and degeneracy, and projects to X via that last face.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18N50. arXiv math.AT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** The upper décalage Dec₀ X of a simplicial set X has the (n+1)-simplices of X as its n-simplices. It forgets the last face map and the last degeneracy map, and the forgotten last face gives the projection Dec₀ X → X. Equivalently, a map K → Dec₀ X is a map into X from K joined with one extra last vertex.

**Problem.** For a Kan complex X, the projection Dec₀ X → X is a Kan fibration, and Dec₀ X deformation retracts onto the vertex set X₀. So the projection replaces the inclusion of vertices X₀ → X by a Kan fibration.

**How the definition helps.** By the join description, a lifting problem for a horn Λᵏ\[n\] against the projection is the same as a horn Λᵏ\[n+1\] → X (our own explanation). One horn filler in the Kan complex X solves it, and solving all such problems is what a Kan fibration means. The forgotten last degeneracy is an extra degeneracy that contracts each component onto its last vertex, so Dec₀ X deformation retracts onto X₀.

**nLab:** [decalage](https://ncatlab.org/nlab/show/decalage). It says: “As a result, the décalage construction is often more convenient than forming X<sup>I</sup> ×<sub>X</sub> X<sub>0</sub>.”

**Sources:**

- [Danny Stevenson, Décalage and Kan's simplicial loop group functor, Theory and Applications of Categories 26 (2012) no. 28, 768–787, arXiv:1112.0474](https://arxiv.org/abs/1112.0474)

### Good open covers make the nerve theorem true

**Remember:** A good open cover has every set and nonempty finite intersection contractible; its nerve gives a simplex to each finite family with nonempty intersection.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 54D20. arXiv math.AT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A good open cover of a space X is an open cover in which every set, and every nonempty finite intersection of sets, is contractible. The nerve of a cover has one vertex for each set and one simplex for each finite family of sets with nonempty intersection (our own).

**Problem.** For a good open cover of a paracompact space X, the geometric realization of the nerve is homotopy equivalent to X (the nerve theorem).

**How the definition helps.** The nerve replaces each piece and each overlap by a point, so it loses nothing when they are contractible. Partitions of unity on the paracompact space give a map to the nerve, and contractibility makes it an equivalence. Our own example: two arcs that cover a circle meet in two arcs, and the nerve is an interval, not a circle.

**nLab:** [nerve theorem](https://ncatlab.org/nlab/show/nerve+theorem), [good open cover](https://ncatlab.org/nlab/show/good+open+cover). It says: “The nerve theorem asserts that the homotopy type of a sufficiently nice topological space is encoded in the Čech nerve of a good open cover”

**Sources:**

- [André Weil, Sur les théorèmes de de Rham, Commentarii Mathematici Helvetici 26 (1952) 119–145](https://doi.org/10.1007/bf02564296)
- [Karol Borsuk, On the imbedding of systems of compacta in simplicial complexes, Fundamenta Mathematicae 35 (1948) 217–234](https://doi.org/10.4064/fm-35-1-217-234)

### The components of a simplicial set are its vertices modulo its edges, which gives naive 𝔸¹-homotopy

**Remember:** A simplicial set K is a functor Δ<sup>op</sup> → Set on finite ordered sets \[n\], whose realization \|K\| glues one n-cell per nondegenerate n-simplex along face maps.

*True by definition. Confidence: medium.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18N50, 14F42. arXiv math.AT, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let Δ be the category of the ordered sets \[n\] = {0, 1, …, n} and the order-preserving maps between them. A simplicial set K is a functor from Δ<sup>op</sup> to sets: a set K<sub>n</sub> of n-simplices for each n, with face maps d<sub>i</sub> from K<sub>n</sub> to K<sub>n−1</sub> and degeneracy maps. Its geometric realization \|K\| is a CW complex with one n-cell for each nondegenerate n-simplex, glued along the face maps.

**Problem.** For every simplicial set K, the set of path components of \|K\| is the quotient of the vertex set K<sub>0</sub> by the equivalence relation generated by d<sub>1</sub> (y) \~ d<sub>0</sub> (y) for each 1-simplex y. No Kan condition is needed. For a presheaf F on smooth schemes over a field k and a smooth X, apply this to n ↦ F(X × Δⁿ), where Δⁿ = Spec k\[t<sub>0</sub>, …, t<sub>n</sub>\] / (t<sub>0</sub> + ⋯ + t<sub>n</sub> − 1): its components are F(X) modulo the relation generated by f(0) \~ f(1) for f in F(X × 𝔸¹).

**How the definition helps.** Cells of dimension two or more are attached along connected spheres, so they do not change the path components (our own). So the components of \|K\| are those of its 1-skeleton, a graph with vertex set K<sub>0</sub> and an edge from d<sub>1</sub> (y) to d<sub>0</sub> (y) for each nondegenerate 1-simplex y (our own). The components of a graph are its vertices modulo its edges. In the example, Δ¹ ≅ 𝔸¹, the 1-simplices are the elements of F(X × 𝔸¹), and d<sub>1</sub> and d<sub>0</sub> restrict them to t = 0 and t = 1; this is naive 𝔸¹-homotopy (our own). The relation must be generated, because this simplicial set need not be Kan, so two edges need not compose to an edge. The work went into the realization and its CW structure, proved by Milnor.

**Wikipedia:** [Simplicial set](https://en.wikipedia.org/wiki/Simplicial_set). It says: “the realization of X is the topological space (in fact a CW complex) obtained if every n-simplex of X is replaced by a topological n-simplex”

**Sources:**

- [J. Milnor, The geometric realization of a semi-simplicial complex, Ann. of Math. 65 (1957), 357–362](https://doi.org/10.2307/1969967)
- [P. G. Goerss and J. F. Jardine, Simplicial Homotopy Theory, Birkhäuser, 2009 (reprint of the 1999 edition)](https://doi.org/10.1007/978-3-0346-0189-4)
- [F. Morel and V. Voevodsky, 𝔸¹-homotopy theory of schemes, Publ. Math. IHÉS 90 (1999), 45–143](https://doi.org/10.1007/BF02698831)

### The homotopy hypothesis is a tautology or a theorem, depending on definitions

**Remember:** An ∞-groupoid is modeled either as a topological space up to weak homotopy equivalence or as a Kan complex, a simplicial set filling every horn.

*True by definition.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18N50, 55P15. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** One model defines an ∞-groupoid to be a topological space, with weak homotopy equivalences inverted. Another defines it to be a Kan complex, a simplicial set in which every horn extends to a full simplex.

**Problem.** The homotopy hypothesis says that ∞-groupoids are equivalent to topological spaces up to weak homotopy equivalence. The fundamental ∞-groupoid of a space gives the equivalence.

**How the definition helps.** In the space model the hypothesis is a tautology, because the fundamental ∞-groupoid of a space is the space itself. In the Kan model the fundamental ∞-groupoid is the singular complex, and Quillen's equivalence between realization and the singular complex proves the hypothesis.

**nLab:** [homotopy hypothesis](https://ncatlab.org/nlab/show/homotopy+hypothesis), [Kan complex](https://ncatlab.org/nlab/show/Kan+complex). It says: “For instance there is some justification for defining an ∞-groupoid to be equivalently a topological space considered modulo weak homotopy equivalence (see at classical model structure on topological spaces). For this definition the homotopy hypothesis is of course a tautology.”

**Sources:**

- [Daniel Quillen, Homotopical Algebra, Lecture Notes in Mathematics 43, Springer (1967)](https://doi.org/10.1007/BFb0097438)
- [Simon Henry, Edoardo Lanari, On the homotopy hypothesis in dimension 3, Theory Appl. Categ. 39 (2023) 735–768, arXiv:1905.05625](https://arxiv.org/abs/1905.05625)

### A mod p homology class is the reduction of an integral class exactly when the integral Bockstein homomorphism sends it to zero

**Remember:** The integral Bockstein B : Hₙ(X; ℤ/p) → Hₙ₋₁(X; ℤ) lifts a mod p cycle to an integral chain c and maps it to \[∂c/p\], whose mod p reduction is β.

*True by definition.* MSC 55U20 (Universal coefficient theorems, Bockstein operator), 55S05. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Fix a prime p. Hₙ(X; G) is the homology of the singular chain groups of X tensored with G. Tensoring them with 0 → ℤ → ℤ → ℤ/p → 0, whose first map is multiplication by p, gives a short exact sequence of chain complexes. The integral Bockstein homomorphism B : Hₙ(X; ℤ/p) → Hₙ₋₁(X; ℤ) is its connecting map. Lift a mod p cycle to an integral chain c; then ∂c is divisible by p, and B sends the class of the cycle to the class of ∂c/p. The Bockstein β : Hₙ(X; ℤ/p) → Hₙ₋₁(X; ℤ/p) is the connecting map of 0 → ℤ/p → ℤ/p² → ℤ/p → 0. It equals B followed by reduction mod p.

**Problem.** The sequence … → Hₙ(X; ℤ) → Hₙ(X; ℤ) → Hₙ(X; ℤ/p) → Hₙ₋₁(X; ℤ) → … is exact, with maps multiplication by p, reduction mod p and B. So a mod p class is the reduction of an integral class exactly when B sends it to 0. The image of B is the set of x in Hₙ₋₁(X; ℤ) with px = 0. Also ββ = 0.

**How the definition helps.** Defining B as a connecting map puts it in a long exact sequence, because every short exact sequence of chain complexes gives one. Tensoring keeps the coefficient sequence exact because singular chain groups are free, which is the condition in the quote. And ββ = 0, because β is B followed by reduction, and reduction followed by B is 0 by exactness (our own account). The work is to compute B in examples. For ℝP² and p = 2, the 2-cell is a mod 2 cycle whose integral boundary is twice the 1-cell. So B sends the generator of H₂(ℝP²; ℤ/2) to the generator of H₁(ℝP²; ℤ) ≅ ℤ/2. So that generator is not a reduction, in accord with H₂(ℝP²; ℤ) = 0 (our own).

**Wikipedia:** [Bockstein homomorphism](https://en.wikipedia.org/wiki/Bockstein_homomorphism). It says: “To be more precise, C should be a complex of free, or at least torsion-free, abelian groups, and the homology is of the complexes formed by tensor product with C (some flat module condition should enter). The construction of β is by the usual argument (snake lemma).”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### Over a field, the cross product gives H\*(X × Y) as a tensor product when each Hᵏ(Y) has finite dimension

**Remember:** The cross product a × b = p<sup>∗</sup>(a) ⌣ q<sup>∗</sup>(b) pulls back and cups cohomology classes, mapping H<sup>∗</sup>(X; F) ⊗ H<sup>∗</sup>(Y; F) → H<sup>∗</sup>(X × Y; F).

*True by definition. Confidence: medium.* MSC 55U25 (Homology of a product, Künneth formula), 55N45. arXiv math.AT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let F be a field, and let p and q be the projections of X × Y to X and to Y. The cross product of cohomology classes a on X and b on Y is a × b = p<sup>\*</sup>(a) ⌣ q<sup>\*</sup>(b). Here ⌣ is the cup product, and p<sup>\*</sup> and q<sup>\*</sup> are the induced maps. The cross product is bilinear, so it gives a map H<sup>\*</sup>(X; F) ⊗ H<sup>\*</sup>(Y; F) → H<sup>\*</sup>(X × Y; F). The tensor product is a graded ring with (a ⊗ b)(c ⊗ d) = (−1)<sup>jk</sup> ac ⊗ bd for b of degree j and c of degree k.

**Problem.** Let X and Y be CW complexes, spaces built by gluing cells, such that Hᵏ(Y; F) has finite dimension for every k. Then the cross product is an isomorphism of graded rings H<sup>\*</sup>(X; F) ⊗ H<sup>\*</sup>(Y; F) ≅ H<sup>\*</sup>(X × Y; F). The condition is needed: for infinite discrete X and Y, H⁰(X × Y; F) holds all F-valued functions on X × Y, and finite sums of products a(x)b(y) do not give them all. In homology over F no condition is needed.

**How the definition helps.** The definition by pullbacks makes the cross product a ring homomorphism at once: p<sup>\*</sup> and q<sup>\*</sup> are ring homomorphisms, and the sign (−1)<sup>jk</sup> comes from moving b past c. So the proof only has to show a bijection. Fix Y and compare two functors of X: H<sup>\*</sup>(X; F) ⊗ H<sup>\*</sup>(Y; F) and H<sup>\*</sup>(X × Y; F). Both satisfy the axioms of a cohomology theory. The first keeps exact sequences because tensoring over a field is exact. It turns disjoint unions into products because each Hᵏ(Y; F) has finite dimension. The cross product is a natural map between them and an isomorphism when X is a point, so it is an isomorphism for every CW complex X (our own account of Hatcher's proof of Theorem 3.15). The quote puts the condition on X; swapping the factors gives the same theorem.

**Wikipedia:** [Cohomology](https://en.wikipedia.org/wiki/Cohomology), [Künneth theorem](https://en.wikipedia.org/wiki/K%C3%BCnneth_theorem). It says: “More generally, let R be a commutative ring, and let X and Y be any topological spaces such that H<sup>\*</sup>(X,R) is a finitely generated free R-module in each degree. (No assumption is needed on Y.) Then the Künneth formula gives that the cohomology ring of the product space X × Y is a tensor product of R-algebras”

**Sources:**

- [A. Hatcher, Algebraic Topology, Cambridge University Press, 2002](https://pi.math.cornell.edu/~hatcher/AT/ATpage.html)

### The singular chains of X × Y are chain homotopy equivalent to the tensor product of the singular chains

**Remember:** Singular chains Cₙ(X) are free on Δⁿ → X, tensor chains use ∂(a ⊗ b) = ∂a ⊗ b + (−1)<sup>p</sup> a ⊗ ∂b for deg a = p, and chain homotopy means f − g = ∂h + h∂.

*True by definition.* MSC 55U25 (Homology of a product, Künneth formula), 55U15, 55N10. arXiv math.AT, math.KT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** A chain complex is a sequence of abelian groups Cₙ with maps ∂ : Cₙ → Cₙ₋₁ such that ∂∂ = 0. The singular chain complex C(X) has in degree n the free abelian group on the continuous maps Δⁿ → X. The tensor product C(X) ⊗ C(Y) has in degree n the direct sum of the groups C<sub>p</sub>(X) ⊗ C<sub>q</sub>(Y) with p + q = n, and ∂(a ⊗ b) = ∂a ⊗ b + (−1)<sup>p</sup> a ⊗ ∂b for a of degree p. Two chain maps f and g are chain homotopic if f − g = ∂h + h∂ for maps h that raise degree by 1.

**Problem.** For all spaces X and Y there are chain maps C(X × Y) → C(X) ⊗ C(Y) and back, natural in X and Y, whose two composites are chain homotopic to the identity maps. So Hₙ(X × Y) is the homology of the tensor product complex, which algebra computes from the homology of X and of Y. For example H₃(ℝP² × ℝP²; ℤ) ≅ ℤ/2, although ℝP² has no homology above degree 1.

**How the definition helps.** The method of acyclic models gives the maps without a formula. Both functors are free on models. A basis element of Cₙ(X × Y) is the image of the diagonal Δⁿ → Δⁿ × Δⁿ under a pair of maps. A basis element of C<sub>p</sub>(X) ⊗ C<sub>q</sub>(Y) is the image of the identity maps of Δ<sup>p</sup> and Δ<sup>q</sup>. On the models both complexes have zero homology in positive degrees, because Δ<sup>p</sup>, Δ<sup>q</sup> and Δ<sup>p</sup> × Δ<sup>q</sup> are contractible. So one builds the maps and the chain homotopies one degree at a time, from (x, y) ↦ x ⊗ y. Each step fills a cycle on a model, and naturality carries the choice to all spaces (our own account). The work is the acyclic models theorem and the algebraic Künneth theorem for free complexes. In the example ℤ/2 is Tor(H₁(ℝP²), H₁(ℝP²)), the torsion product of two copies of ℤ/2.

**Wikipedia:** [Eilenberg–Zilber theorem](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Zilber_theorem), [Künneth theorem](https://en.wikipedia.org/wiki/K%C3%BCnneth_theorem). It says: “Then the theorem says that we have chain maps F: C<sub>\*</sub>(X × Y) → C<sub>\*</sub>(X) ⊗ C<sub>\*</sub>(Y), G: C<sub>\*</sub>(X) ⊗ C<sub>\*</sub>(Y) → C<sub>\*</sub>(X × Y) such that FG is the identity and GF is chain-homotopic to the identity. Moreover, the maps are natural in X and Y.”

**Sources:**

- [S. Eilenberg and J. A. Zilber, On products of complexes, American Journal of Mathematics 75 (1953)](https://doi.org/10.2307/2372629)
- [S. Eilenberg and S. MacLane, Acyclic models, American Journal of Mathematics 75 (1953)](https://doi.org/10.2307/2372628)

### Defining homotopy limits as derived functors makes them homotopy invariant

**Remember:** The homotopy limit and colimit are the right and left derived functors of limit and colimit on the homotopy category inverting objectwise weak equivalences.

*True by definition.* MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 18N40, 18A30. arXiv math.AT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** The homotopy category of diagrams is formed by inverting the objectwise weak equivalences. The homotopy limit is the right derived functor of the limit: the closest functor to the limit that is defined on this homotopy category. The homotopy colimit is the left derived functor of the colimit, defined in the same way.

**Problem.** Where the derived functors exist, homotopy limits and colimits send objectwise weak equivalences of diagrams to isomorphisms in the homotopy category.

**How the definition helps.** An objectwise weak equivalence is an isomorphism in the homotopy category of diagrams, and every functor sends isomorphisms to isomorphisms (our own explanation). The work is proving existence and showing that a chosen construction, such as the homotopy pushout, computes the derived functor.

**nLab:** [homotopy limit](https://ncatlab.org/nlab/show/homotopy+limit). It says: “The homotopy limit of a functor F : D → C is, if it exists, the image of F under the right derived functor of the limit functor”

**Wikipedia:** [Homotopy colimit and limit](https://en.wikipedia.org/wiki/Homotopy_colimit_and_limit). It says: “if one (or more) of the spaces used to form the pushout is replaced by a weakly equivalent space, the pushout is not guaranteed to stay weakly equivalent. The homotopy pushout rectifies this defect.”

**Sources:**

- [P. S. Hirschhorn, Model Categories and Their Localizations, Mathematical Surveys and Monographs 99, American Mathematical Society, 2003](https://doi.org/10.1090/surv/099)

### Quillen's Theorem A is the cofinality theorem for the homotopy colimit of a diagram of points

**Remember:** The homotopy colimit of X realizes X(c₀) indexed by strings c₀ → ⋯ → cₙ; F: C → D is homotopy final when every d ↓ F has contractible classifying space.

*True by definition. Confidence: medium.* MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 18N40, 19D06. arXiv math.AT, math.CT. Level 3: graduate. Mechanism: Keep Derived Higher Data.

**Definition.** Let X be a diagram of spaces on a small category C. Its simplicial replacement has as n-simplices the disjoint union of one copy of X(c₀) for each string c₀ → c₁ → ⋯ → cₙ of arrows of C. The homotopy colimit of X is the geometric realization of the simplicial replacement (Bousfield and Kan). If every X(c) is a point, the simplicial replacement is the nerve of C and the homotopy colimit is the classifying space BC. A functor F: C → D is homotopy final if for each object d of D the comma category d ↓ F, of pairs of an object c and an arrow d → F(c), has a contractible classifying space.

**Problem.** If F: C → D is homotopy final, then for every diagram X of spaces on D the map from the homotopy colimit of X∘F to the homotopy colimit of X is a weak homotopy equivalence. For the diagram of points this is Quillen's Theorem A: then F induces a homotopy equivalence BC → BD.

**How the definition helps.** With this definition BC is the homotopy colimit of the diagram of points, so Theorem A is the cofinality theorem for one diagram. Check: if D has a terminal object t, the inclusion of t is homotopy final, since d ↓ F is the single arrow d → t. So the homotopy colimit of X is X(t) up to weak equivalence (our own check). For homotopy limits one needs F ↓ d instead. The work is the cofinality theorem.

**Wikipedia:** [Quillen's theorems A and B](https://en.wikipedia.org/wiki/Quillen%27s_theorems_A_and_B), [Homotopy colimit and limit](https://en.wikipedia.org/wiki/Homotopy_colimit_and_limit). It says: “If f: C → D is a functor such that the classifying space B(d ↓ f) of the comma category d ↓ f is contractible for any object d in D, then f induces a homotopy equivalence BC → BD.”

**Sources:**

- [D. Quillen, Higher algebraic K-theory: I, in Higher K-Theories, Lecture Notes in Mathematics 341, Springer, 1973, 85–147](https://doi.org/10.1007/BFb0067053)
- [A. K. Bousfield and D. M. Kan, Homotopy Limits, Completions and Localizations, Lecture Notes in Mathematics 304, Springer, 1972](https://doi.org/10.1007/978-3-540-38117-4)

### Smash products are associative in a convenient category of spaces

**Remember:** The smash product A ∧ B quotients A × B by pairs with a basepoint, and a convenient category is cartesian closed so − × B has a mapping-space right adjoint.

*True by definition.* MSC 55U40 (Topological categories, foundations of homotopy theory), 54D50, 18F60. arXiv math.AT, math.GN. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** The smash product A ∧ B of pointed spaces is the quotient of A × B that collapses the pairs with at least one base point. A convenient category of spaces is, in particular, cartesian closed: each functor − × B has a right adjoint, the mapping space from B (our own).

**Problem.** In a convenient category of pointed spaces, the smash product is associative: A ∧ (B ∧ C) ≅ (A ∧ B) ∧ C.

**How the definition helps.** A functor with a right adjoint keeps quotient maps, so products keep quotient maps (our own explanation). So both A ∧ (B ∧ C) and (A ∧ B) ∧ C are quotients of A × B × C (our own explanation). Both collapse the same set, the triples with at least one base point. So the canonical bijection is a homeomorphism.

**nLab:** [smash product](https://ncatlab.org/nlab/show/smash+product). It says: “Associativity fails in general for the category Top of all topological spaces; however, it is satisfied for pointed objects in any convenient category of topological spaces, since such a category is cartesian closed.”

**Sources:**

- [Norman Steenrod, A convenient category of topological spaces, Michigan Mathematical Journal 14 (1967) 133–152](https://doi.org/10.1307/mmj/1028999711)

### Cl<sup>1,1</sup> being a matrix algebra makes Karoubi groups depend only on p−q

**Remember:** Karoubi's group K<sup>p,q</sup>(X) compares graded Cl<sup>p,q+1</sup>-module bundles identified as Cl<sup>p,q</sup>-modules, where Cl<sup>p,q</sup> has p generators squaring to +1 and q to −1.

*True by definition.* MSC 55N15 (Topological K-theory), 15A66. arXiv math.KT, math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Karoubi's group K<sup>p,q</sup>(X) is built from bundles of graded Cl<sup>p,q+1</sup>-modules that are identified as Cl<sup>p,q</sup>-modules. Here Cl<sup>p,q</sup> has p generators with square +1 and q with square −1.

**Problem.** For every compact space X, K<sup>p+1,q+1</sup>(X) ≅ K<sup>p,q</sup>(X), so Karoubi's groups depend only on p − q.

**How the definition helps.** Cl<sup>1,1</sup> is isomorphic, as a graded algebra, to the endomorphisms of the graded plane ℝ<sup>1\|1</sup>. So tensoring with ℝ<sup>1\|1</sup> matches graded modules over Cl<sup>p,q</sup> and Cl<sup>p+1,q+1</sup>, together with the forgetful functors (our own). The work moves into Karoubi's Theorem 4.12, which identifies K<sup>p,q</sup> with topological K-theory in degree p − q.

**nLab:** [Karoubi K-theory](https://ncatlab.org/nlab/show/Karoubi+K-theory). It says: “According to K78 Thm. 4.12 this definition reproduces the ordinary definition of topological K-theory groups in degree p-q.”

**Wikipedia:** [Clifford module](https://en.wikipedia.org/wiki/Clifford_module). It says: “the Morita equivalence class of a Clifford algebra (the equivalence class of the category of Clifford modules over it) depends only on the signature p − q (mod 8)”

**Sources:** none listed.

### Kitaev's Clifford extension problem makes the periodic table shift along diagonals

**Remember:** Kitaev models a gapped free-fermion phase as extending anticommuting symmetry and momentum Clifford generators by one more anticommuting mass term.

*True by definition. Confidence: medium.* MSC 55N15 (Topological K-theory), 15A66. arXiv math-ph, cond-mat.mes-hall. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** Kitaev states a gapped free-fermion phase as a Clifford extension problem. The symmetries and the momentum directions give anticommuting Clifford generators, and a phase is a choice of one more generator, the mass term, that anticommutes with all of them.

**Problem.** With Kitaev's labelling of the classes, the group of strong invariants for class s in dimension d depends only on s − d, modulo 8 for real classes and modulo 2 for complex ones. So the table repeats along diagonals.

**How the definition helps.** A new momentum direction adds one Clifford generator to the problem, which is the same change as one step around the Bott clock. In rigorous K-theory form this shift is Atiyah's (1,1)-periodicity for KR-theory, with momentum space carrying k ↦ −k (our own). The work moves into showing that every gapped Hamiltonian is stably deformable to a Dirac form, and into identifying the spaces of extensions with classifying spaces of K-theory.

**Wikipedia:** [Periodic table of topological insulators and topological superconductors](https://en.wikipedia.org/wiki/Periodic_table_of_topological_insulators_and_topological_superconductors). It says: “The Bott clock can be understood by considering the problem of Clifford algebra extensions.”

**Sources:**

- [Alexei Kitaev, Periodic table for topological insulators and superconductors, AIP Conf. Proc. 1134 (2009) 22–30](https://doi.org/10.1063/1.3149495)

### Bordism holonomy forces integral periods

**Remember:** A differential bordism character pairs closed curvature ω with ℝ/ℤ holonomy h on geometric (n−1)-cycles, satisfying h(∂W) ≡ ∫<sub>W</sub> cw(ω) mod ℤ on n-bordisms W.

*True by definition.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 55N22. arXiv math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A geometric cycle is a closed manifold with a chosen tangential structure and connection, and a geometric bordism is such a manifold with boundary (our own). A degree-n differential bordism character is closed curvature data ω with an additive ℝ/ℤ-valued holonomy h on geometric (n−1)-cycles. Its rule is that for every geometric n-bordism W, h(∂W) is the integral over W of the Chern–Weil form cw(ω), modulo ℤ.

**Problem.** The integrals of the Chern–Weil form cw(ω) over closed geometric n-manifolds give an integer-valued homomorphism on the bordism group of the chosen tangential structure.

**How the definition helps.** A closed W has empty boundary, so the additive h gives 0 = h(∂W), and the integral is an integer (our own argument). Integration adds under disjoint union, and by Stokes' theorem the closed form integrates to zero on boundaries, so the map descends to bordism.

**Paper or page:** [Differential models for the Anderson dual to bordism theories and invertible QFT's, I](https://arxiv.org/abs/2106.09270). It says: “induces a ℤ-valued homomorphism cw(ω) : Ω∗ᴳ(X, Y) → ℤ.”

**Sources:**

- [Yamashita and Yonekura, Differential models for the Anderson dual to bordism theories and invertible QFT’s, I, Lemma 4.77](https://arxiv.org/abs/2106.09270)

### Circle suspension preserves underlying theory

**Remember:** Reduced circle evaluation of F at M is the homotopy fibre of restricting F(S¹ × M) → F(M) to a basepoint slice, and geometric suspension suspends this fibre once.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let F be a sheaf of spectra on manifolds. Its reduced circle evaluation at M is the homotopy fibre of the restriction F(S¹ × M) → F(M) to a basepoint slice. Geometric suspension of F suspends this fibre once.

**Problem.** Geometric suspension does not change the underlying cohomology theory of F, which is the homotopy-invariant approximation of F.

**How the definition helps.** On a homotopy-invariant sheaf, reduced circle evaluation is the loop object of the theory, and suspension undoes that loop (our own). Bunke, Nikolaus and Völkl prove that the homotopy-invariant approximation commutes with reduced circle evaluation (our own). So the underlying theory of the geometric suspension is the underlying theory of F.

**nLab:** [fiber integration in differential cohomology](https://ncatlab.org/nlab/show/fiber+integration+in+differential+cohomology). It says: “for integration over circle fibers in (Bunke-Nikolaus-Völkl 13, section 4.5).”

**Sources:**

- [Bunke, Nikolaus and Völkl, Differential cohomology theories as sheaves of spectra](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/BNV.pdf)

### Cofiber curvature gives homotopy formulas

**Remember:** For a sheaf of spectra F with homotopy-invariant part H(F), curvature is the cofiber from the constant sheaf F(\*) to F, and deformations are the fiber of F → H(F).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let F be a sheaf of spectra on manifolds, and let H(F) be its homotopy-invariant approximation. The curvature data of F are the cofiber of the map from the constant sheaf on F(\*) to F. The deformations of F are the fiber of the map F → H(F).

**Problem.** For data on M × \[0,1\], the difference of endpoint restrictions factors naturally through curvature data on the cylinder and then through deformations on M.

**How the definition helps.** The constant sheaf and H(F) are homotopy invariant, so the two endpoint restrictions agree on them up to homotopy (our own). So their difference factors through curvature data, and it lifts to deformations (our own). Bunke, Nikolaus and Völkl construct compatible homotopies for these two steps in Theorem 3.2 (our own).

**nLab:** [smooth spectrum](https://ncatlab.org/nlab/show/smooth+spectrum). It says: “every smooth spectrum sits in a hexagonal differential cohomology diagram”

**Sources:**

- [Bunke, Nikolaus and Völkl, Differential cohomology theories as sheaves of spectra](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/BNV.pdf)

### Curvature and topology reconstruct smooth spectra

**Remember:** A smooth spectrum is a sheaf of spectra F with flat part constant F(\*), curvature target the cofiber from it to F, and universal homotopy-invariant sheaf target.

*Makes the theorem clean to state or prove.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A smooth spectrum is a sheaf of spectra F on smooth manifolds. Its flat part is the constant sheaf on F(\*), and its curvature target is the cofiber of the map from the flat part to F. Its homotopy-invariant approximation is the universal map from F to a sheaf that is invariant under M × \[0,1\] → M (our own).

**Problem.** A smooth spectrum F is the homotopy pullback of its curvature target and its homotopy-invariant approximation over the homotopy-invariant approximation of the curvature target.

**How the definition helps.** The map from F to its curvature target has the flat part as its fiber (our own). The homotopy-invariant approximation keeps fiber sequences and fixes the invariant flat part, so the approximated map has the same fiber (our own). A square of spectra whose two parallel maps have the same fiber is a homotopy pullback (our own).

**nLab:** [differential cohomology diagram](https://ncatlab.org/nlab/show/differential+cohomology+diagram). It says: “where both rows are homotopy fiber sequences.”

**Sources:**

- [Bunke, Nikolaus and Völkl, Differential cohomology theories as sheaves of spectra](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/BNV.pdf)

### Filtering fixes curvature along paths

**Remember:** The differential function complex has simplices of cocycle families on M parameterized by a simplex, where filtration zero forces curvature to vanish on simplex inputs.

*Rules out counterexamples. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** The differential function complex is a simplicial set whose simplices are families of cocycles on a manifold M with a simplex as parameter space. At filtration zero, the closed curvature form must vanish whenever one input points along the simplex, so it has no component in the parameter directions.

**Problem.** Curvature is constant on each connected component of the filtration-zero complex. In the unrestricted complex, a path can join distinct curvatures.

**How the definition helps.** A closed form on M × Δᵏ with no parameter components is constant in the parameters, because its parameter derivatives appear in its exterior derivative (our own). Without the restriction, the exact form d(tf) on M × \[0,1\] joins zero to df for any nonconstant smooth function f (our own). The function tf modulo integers gives the matching family of degree-one differential classes (our own).

**nLab:** [differential function complex](https://ncatlab.org/nlab/show/differential+function+complex). It says: “the sub-simplicial set of differential forms that vanish when evaluated on more than s vector fields tangent to the simplex;”

**Sources:**

- [Hopkins and Singer, Quadratic functions in geometry, topology, and M-theory, §4 and Appendix D](https://doi.org/10.4310/jdg/1143642908)

### Hodge pullbacks give generalized Jacobians

**Remember:** The weight-p Hodge pullback pairs an E-cocycle with a form of holomorphic degree ≥ p+j in degree 2j, joined by a path between their complex images.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let E be a connective spectrum with finitely generated homotopy groups and rational homotopy only in even degrees. The weight-p Hodge pullback of E pairs an E-cocycle with a Hodge-filtered complex form, joined by a path between their complex images. A form is Hodge-filtered when its part in coefficient degree 2j has holomorphic degree at least p+j.

**Problem.** On a compact Kähler manifold, the degree-2p classes of the weight-p Hodge pullback map onto the E-classes with complex image in the Hodge filtration. The kernel is complexified E-cohomology of degree 2p−1 modulo the filtered subgroup and the image of E-cohomology.

**How the definition helps.** A class needs matching complex images, which gives the image (our own). The choice of matching path is a complex class one degree lower (our own). It counts modulo the filtered part and the image of E-cohomology, and this gives the kernel (our own). Hodge decomposition on a compact Kähler manifold makes filtered cohomology a subgroup of complex cohomology, so the pullback exact sequence gives exactly these groups (our own).

**nLab:** [Hodge-filtered differential cohomology](https://ncatlab.org/nlab/show/Hodge-filtered+differential+cohomology). It says: “the Hodge-filtered variant pairs instead with the Hodge filtered E• ⊗ ℂ-valued Dolbeault complexes”

**Sources:**

- [Hopkins and Quick, Hodge filtered complex bordism, §4](https://doi.org/10.1112/jtopol/jtu021)

### Hodge pullbacks recover Deligne cohomology

**Remember:** On a complex manifold, the weight-p Hodge pullback is the homotopy pullback of (2πi)ᵖℤ and forms FᵖΩ• of degree at least p over the holomorphic de Rham complex Ω•.

*True by definition.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** On a complex manifold, let Ω• be the holomorphic de Rham complex and FᵖΩ• its subcomplex of forms of degree at least p. The weight-p Hodge pullback is the homotopy pullback of the constant sheaf (2πi)ᵖℤ and FᵖΩ• over Ω•.

**Problem.** For every positive integer p, the weight-p Hodge pullback computes analytic Deligne cohomology in every degree. The Deligne complex starts with (2πi)ᵖℤ and continues through the holomorphic forms of degrees 0 to p−1.

**How the definition helps.** Since FᵖΩ• is a subcomplex, the pullback is the homotopy fiber of the map from (2πi)ᵖℤ to the quotient Ω•/FᵖΩ• (our own). This quotient is the complex of holomorphic forms of degrees 0 to p−1 (our own). So the pullback is the fiber of (2πi)ᵖℤ → (𝒪 → Ω¹ → ⋯ → Ωᵖ⁻¹), which is the Deligne complex (our own).

**nLab:** [Hodge-filtered differential cohomology](https://ncatlab.org/nlab/show/Hodge-filtered+differential+cohomology). It says: “reproduces the Deligne complex in its original form”

**Wikipedia:** [Deligne cohomology](https://en.wikipedia.org/wiki/Deligne_cohomology). It says: “An alternative definition of this complex is given as the homotopy limit”

**Sources:**

- [Hopkins and Quick, Hodge filtered complex bordism, §4](https://doi.org/10.1112/jtopol/jtu021)

### In a cohesive ∞-topos, every differential cohomology theory has the hexagon

**Remember:** A cohesive ∞-topos equips spaces with shape and flat functors for homotopy type and constant object, with differential cohomology classes as homotopy classes X → Ω∞ΣⁿE.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 18N60, 53C08. arXiv math.AT, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A cohesive ∞-topos is an ∞-category of generalized spaces with a shape functor and a flat functor (our own). The shape of an object is its homotopy type, and its flat part is its underlying constant object (our own). Differential cohomology is intrinsic cohomology: degree-n classes of X with coefficients in a spectrum object E are homotopy classes of maps X → Ω∞ΣⁿE.

**Problem.** Every stable homotopy type in a cohesive ∞-topos sits in a differential cohomology hexagon (Bunke, Nikolaus and Völkl). The hexagon is a diagram of two fibre sequences that link curvature, characteristic class, flat classes and forms.

**How the definition helps.** The flat part of E maps naturally to E, and the cofiber of this map is the curvature target. This map gives one fiber sequence, and applying the shape functor gives its topological counterpart (our own explanation). Naturality links these two sequences, and their fibers give the remaining terms of the hexagon. The differential cohomology diagram theorem does this for every stable homotopy type, including the smooth spectra of Bunke, Nikolaus and Völkl.

**nLab:** [differential cohomology](https://ncatlab.org/nlab/show/differential+cohomology), [ordinary differential cohomology](https://ncatlab.org/nlab/show/ordinary+differential+cohomology). It says: “It is therefore natural to define differential cohomology to be the intrinsic cohomology of cohesive (∞,1)-toposes.”

**Sources:**

- [Ulrich Bunke, Thomas Nikolaus, Michael Völkl, Differential cohomology theories as sheaves of spectra, J. Homotopy Relat. Struct. 11 (2016) 1–66, arXiv:1311.3188](https://arxiv.org/abs/1311.3188)
- [James Simons, Dennis Sullivan, Axiomatic Characterization of Ordinary Differential Cohomology, J. Topology 1 (2008) 45–56, arXiv:math/0701077](https://arxiv.org/abs/math/0701077)
- [M. J. Hopkins, I. M. Singer, Quadratic functions in geometry, topology, and M-theory, J. Differential Geom. 70 (2005) 329–452, arXiv:math/0211216](https://arxiv.org/abs/math/0211216)

### Looping lowers both filtration indices

**Remember:** In the differential function complex of an Ω-spectrum Eₙ₋₁ ≃ ΩEₙ, filtration s lets curvature forms take at most s inputs along the parameter simplex.

*Makes the theorem clean to state or prove.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** The degree-n differential function complex of an Ω-spectrum E is a simplicial set whose simplices are families of differential cocycles over a parameter simplex. At filtration s, the curvature form of a simplex may take at most s inputs along the parameter simplex. An Ω-spectrum is a sequence of spaces Eₙ with Eₙ₋₁ equivalent to the loop space of Eₙ.

**Problem.** The degree-(n−1) differential function complex at filtration s is weakly equivalent to the loop space of the degree-n complex at filtration s+1. This holds for all n ≥ 1 and s ≥ 0.

**How the definition helps.** A loop is a 1-simplex with both ends at the base point, so its curvature uses one more parameter direction, which filtration s+1 allows (our own). Hopkins and Singer prove that the comparison map is an isomorphism on all homotopy groups by an analysis of the filtered forms (our own).

**nLab:** [differential function complex](https://ncatlab.org/nlab/show/differential+function+complex). It says: “identifying the loop space object (at the canonical base point) of the differential function complex of Eₙ at filtration level s+1 with that differential function complex of Eₙ₋₁ at filtration level s.”

**Sources:**

- [Hopkins and Singer, Quadratic functions in geometry, topology, and M-theory, §4 and Appendix D](https://doi.org/10.4310/jdg/1143642908)

### Matching classes and curvature lift

**Remember:** A Hopkins–Singer differential cocycle is a triple of an E-cocycle, a closed form, and a path joining their images in the real cohomology space of E.

*True by definition.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a cohomology theory E, a Hopkins–Singer differential cocycle is a triple. It has a cocycle for an E-class, a closed differential form, and a path that joins their images. The path lies in the space that represents real cohomology with the real coefficients of E.

**Problem.** On a smooth manifold, an E-class and a closed form lift together to a differential E-class whenever their real classes agree.

**How the definition helps.** Equal real classes put the two real representatives in the same path component, so a joining path exists (our own). In cochain terms, the path is a real cochain whose coboundary is their difference (our own). The form enters through the de Rham map, which sends it to a real cochain by integration (our own).

**nLab:** [differential cohomology](https://ncatlab.org/nlab/show/differential+cohomology). It says: “A standard definition of differential cohomology is in terms of a homotopy pullback of a generalized (Eilenberg-Steenrod) cohomology theory with the complex of differential forms over real cohomology:”

**Sources:**

- [Hopkins and Singer, Quadratic functions in geometry, topology, and M-theory, §4 and Appendix D](https://doi.org/10.4310/jdg/1143642908)

### Paths retain flat information

**Remember:** A Hopkins–Singer differential class is a homotopy pullback pairing an E-cocycle and a closed form with a path joining their real representatives.

*True by definition. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Hopkins–Singer differential class is an E-cocycle and a closed form, together with a path between their real representatives. A pullback of groups would keep only the pair, but this homotopy pullback also keeps the path.

**Problem.** The differential classes of degree n with both entries zero form a quotient of degree-(n−1) cohomology with the graded real coefficients of E. The denominator is the real image of E-cohomology in degree n−1.

**How the definition helps.** With both entries zero, the path becomes a loop at zero, and such loops are real cohomology one degree lower (our own). The exact sequence of the pullback identifies two loops that differ by the real image of an E-class of degree n−1 (our own).

**nLab:** [differential cohomology diagram](https://ncatlab.org/nlab/show/differential+cohomology+diagram). It says: “The characterization/construction of differential cohomology via homotopy fiber products (of mapping spectra with differential form data)”

**Sources:**

- [Hopkins and Singer, Quadratic functions in geometry, topology, and M-theory, §4 and Appendix D](https://doi.org/10.4310/jdg/1143642908)

### Purity preserves curvature data

**Remember:** A sheaf of spectra P is pure if P(\*) = 0, and H(P) is its universal map to a sheaf invariant under M × \[0,1\] → M.

*Rules out counterexamples.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A sheaf of spectra P on manifolds is pure if its value on a point is zero, so it has no constant part. Its homotopy-invariant approximation H(P) is the universal map from P to a sheaf that is invariant under M × \[0,1\] → M.

**Problem.** The homotopy pullback of a pure sheaf P and a constant sheaf over H(P) is a sheaf of spectra whose curvature data are P. Here the curvature data of a sheaf are what remains after its constant part is removed (our own).

**How the definition helps.** Removing the constant part preserves the pullback and kills both homotopy-invariant entries, while the pure input P has no constant part to lose (our own). So the curvature data, which Proposition 3.5 identifies with this quotient, are P (our own). For a nonzero constant P, the same construction gives zero curvature data instead (our own).

**nLab:** [differential cohomology diagram](https://ncatlab.org/nlab/show/differential+cohomology+diagram). It says: “♭-anti-modal types are called "pure”

**Sources:**

- [Bunke, Nikolaus and Völkl, Differential cohomology theories as sheaves of spectra](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/BNV.pdf)

### Smooth spectra give Mayer–Vietoris sequences

**Remember:** A smooth spectrum is a contravariant functor from manifolds to spectra satisfying descent: F(M) is the homotopy limit over all cover intersections.

*True by definition.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology), 55N30. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A smooth spectrum is a contravariant functor F from smooth manifolds to spectra that satisfies descent. Descent means that for every open cover of M, F(M) is the homotopy limit of the values of F on all multiple intersections. For a cover by U and V, this says F(M) is the homotopy pullback of F(U) and F(V) over F(U ∩ V) (our own).

**Problem.** For a cover of a manifold by two open sets, the homotopy groups of a smooth spectrum form a long exact Mayer–Vietoris sequence. It relates the values on the manifold, on the two sets and on their intersection.

**How the definition helps.** In spectra this pullback makes F(M) the fiber of the difference of restrictions F(U) ⊕ F(V) → F(U ∩ V) (our own). A fiber sequence of spectra gives a long exact sequence of homotopy groups (our own). A model built from geometric cocycles must first prove descent (our own).

**nLab:** [smooth spectrum](https://ncatlab.org/nlab/show/smooth+spectrum). It says: “A sheaf of spectra on the site of all smooth manifolds may be thought of as a spectrum equipped with generalized smooth structure,”

**Sources:**

- [Bunke, Nikolaus and Völkl, Differential cohomology theories as sheaves of spectra](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/BNV.pdf)

### The curvature fiber gives flat coefficients

**Remember:** A Hopkins–Singer differential class of degree n joins an E-cocycle, a closed form of total degree ≥ n, and a path between their real images, and is flat when the form is zero.

*Makes the theorem clean to state or prove.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Hopkins–Singer differential class of degree n is an E-cocycle and a closed real form, with a path between their real images. The construction keeps only forms of total degree at least n. A flat class is one whose form, called its curvature, is zero.

**Problem.** On a smooth manifold, flat differential E-classes of degree n form the E-cohomology group with ℝ/ℤ coefficients in degree n−1.

**How the definition helps.** With zero curvature, a class is an E-cocycle with a path from its real image to zero (our own). This is a point of the fiber of the map from E to E with real coefficients (our own). The degree cutoff leaves no forms of degree n−1 to change this (our own). That fiber is the degree shift of the cofiber that defines ℝ/ℤ coefficients, so flat classes form E-cohomology with ℝ/ℤ coefficients in degree n−1 (our own).

**nLab:** [differential cohomology](https://ncatlab.org/nlab/show/differential+cohomology). It says: “Moreover Ê(flat)⁎ = E ℝ/ℤ•⁻¹.”

**Sources:**

- [Hopkins and Singer, Quadratic functions in geometry, topology, and M-theory, §4 and Appendix D](https://doi.org/10.4310/jdg/1143642908)

### The pullback lifts circle integration

**Remember:** A Hopkins–Singer cocycle of degree n consists of a topological cocycle, a closed form of total degree ≥ n, and a path between their real representatives.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N20 (Generalized (extraordinary) homology and cohomology theories in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A Hopkins–Singer cocycle of degree n has a topological cocycle, a closed form and a path between their real representatives. The form has total degree at least n.

**Problem.** Integration around the oriented circle is a natural map from Hopkins–Singer classes of degree n on S¹ × M to those of degree n−1 on M. It respects both curvature and the underlying topological class.

**How the definition helps.** The topological cocycle and the form each have their own circle integration, so a map on cocycles needs only a compatible way to carry the path. It integrates the form over the circle, suspends the topological cocycle, and carries the path through the homotopy that compares these two operations (our own). Circle integration lowers form degree by one, which matches the cutoff in degree n−1 (our own).

**nLab:** [fiber integration in differential cohomology](https://ncatlab.org/nlab/show/fiber+integration+in+differential+cohomology). It says: “General discussion of fiber integration for Hopkins-Singer coefficients is in (HopkinsSinger, section 4.10) and for integration over circle fibers in (Bunke-Nikolaus-Völkl 13, section 4.5).”

**Sources:**

- [Bunke, Nikolaus and Völkl, Differential cohomology theories as sheaves of spectra](https://math.mit.edu/juvitop/pastseminars/notes_2019_Fall/BNV.pdf)
- [Hopkins and Singer, Quadratic functions in geometry, topology, and M-theory, §4 and Appendix D](https://doi.org/10.4310/jdg/1143642908)

### Anderson duality splits anomalies into perturbative and global parts

**Remember:** The Anderson dual I\_ℤ is the fibre of I\_ℂ → I\_ℂˣ induced by exp(2πiz), where I<sub>A</sub> satisfies \[X, Σᵏ I<sub>A</sub>\] = Hom(πₖX, A) for divisible A.

*True by definition.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 81T50, 55P42. arXiv math.AT, hep-th. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a divisible group A, such as ℂ or ℂˣ, Brown representability gives a spectrum I<sub>A</sub> with \[X, Σᵏ I<sub>A</sub>\] = Hom(πₖX, A). The Anderson dual I\_ℤ is the fibre of the map I\_ℂ → I\_ℂˣ induced by z ↦ exp(2πiz).

**Problem.** Let Ωᴴₖ = πₖMTH be the bordism group of k-manifolds with tangential structure H. Then \[MTH, Σⁿ⁺² I\_ℤ\], the group Freed and Hopkins use for anomalies of n-dimensional theories, is an extension of Hom(Ωᴴₙ₊₂, ℤ) by Ext(Ωᴴₙ₊₁, ℤ).

**How the definition helps.** Defining I\_ℤ as the fibre of I\_ℂ → I\_ℂˣ gives a long exact sequence, because 0 → ℤ → ℂ → ℂˣ → 0 is an injective resolution of ℤ (our own). Its kernel term is Hom(Ωᴴₙ₊₂, ℤ), and its cokernel term is Ext(Ωᴴₙ₊₁, ℤ) (our own). The quotient Hom holds integer bordism invariants, such as integrals of the anomaly polynomial. The subgroup Ext is Hom(tors Ωᴴₙ₊₁, ℚ/ℤ) for finitely generated bordism groups, and it holds the global anomalies.

**Wikipedia:** [Anomaly (physics)](https://en.wikipedia.org/wiki/Anomaly_%28physics%29). It says: “the Feynman-Dyson graphs only captures the perturbative local anomalies classified by integer Z classes also known as the free part”

**Sources:**

- [Daniel S. Freed and Michael J. Hopkins, Reflection positivity and invertible topological phases, Geometry &amp; Topology 25 (2021) 1165–1330](https://doi.org/10.2140/gt.2021.25.1165)
- [Edgar H. Brown and Michael Comenetz, Pontrjagin duality for generalized homology and cohomology theories, American Journal of Mathematics 98 (1976) 1–27](https://doi.org/10.2307/2373610)

### Bordism corrections preserve curvature

**Remember:** A corrected cycle for smooth complex cobordism is a proper cycle map, a stable complex normal connection, and a current α modulo exact currents making pushforward T − dα smooth.

*True by definition. Confidence: medium.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 57R77. arXiv math.AT, math.DG. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** A corrected cycle for smooth complex cobordism is a proper cycle map with a connection on its stable complex normal bundle and a correction current α. A current is a differential form with distribution coefficients, and α counts modulo exact currents (our own). The pushforward T of the characteristic form is a current, and α is chosen to make the curvature T − dα smooth.

**Problem.** Curvature depends only on the smooth complex cobordism class of a corrected cycle.

**How the definition helps.** Across a bordism, Stokes' theorem changes T by the derivative of the bordism current, and the bordism relation changes α by that same current (our own explanation). The two changes cancel in T − dα.

**nLab:** [differential cobordism cohomology](https://ncatlab.org/nlab/show/differential+cobordism+cohomology). It says: “A model for a multiplicative differential refinement of complex cobordism cohomology theory, the theory represented by the Thom spectrum MU:”

**Sources:**

- [Bunke, Schick, Schröder, and Wiethaup, Landweber exact formal group laws and smooth cohomology theories (2009)](https://doi.org/10.2140/agt.2009.9.1751)

### Bordism pushforward uses pullback cycles

**Remember:** A differential bordism character combines a closed form and an additive ℝ/ℤ-map on closed cycles equal mod ℤ to curvature integrals on boundaries; pushforward pulls test cycles back.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology). arXiv math.AT, math.DG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A differential bordism character is a closed curvature form with an additive ℝ/ℤ-valued function on closed geometric test cycles. The value of the function on a boundary is the weighted curvature integral over the bordism, modulo ℤ. The pushforward of a character along a proper oriented submersion evaluates it on the pullback of each test cycle, its fibre product with the source.

**Problem.** For a proper submersion with a compatible geometric orientation, the pushforward of characters lifts the topological pushforward on the Anderson dual of bordism. The Anderson dual of bordism is the cohomology theory that pairs its classes with bordism cycles.

**How the definition helps.** Pulling back commutes with taking boundaries of test bordisms, and fibre integration of the curvature matches the boundary rule (our own argument). So the pushforward is again a character. The geometric pushforward theorem identifies its underlying map with the topological Anderson-dual pushforward.

**Paper or page:** [Differential models for the Anderson dual to bordism theories and invertible QFT's, I](https://arxiv.org/abs/2106.09270v3). It says: “refines the topological pushforward map”

**Sources:**

- [Mayuko Yamashita and Kazuya Yonekura, Differential models for the Anderson dual to bordism theories and invertible QFT's, I](https://arxiv.org/abs/2106.09270v3)

### Eta invariants fit one anomaly character

**Remember:** A degree-2k differential spin-c bordism character pairs closed curvature data with an additive ℝ/ℤ phase on closed (2k−1)-cycles matching curvature integrals mod ℤ on boundaries.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 81T50. arXiv hep-th, math-ph. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A degree-2k differential spin-c bordism character is closed curvature data with an additive phase in ℝ/ℤ on closed geometric spin-c (2k−1)-cycles. Its rule is that on the boundary of every geometric spin-c bordism, the phase equals the curvature integral modulo integers.

**Problem.** For a Hermitian bundle with unitary connection, the reduced eta phase and its local index form make up a degree-2k differential spin-c bordism character. This character represents the spin-c index image of the bundle in differential Anderson duality.

**How the definition helps.** The Atiyah–Patodi–Singer index theorem gives exactly the boundary rule for this pair (our own explanation). The curvature form is the degree-2k part of the Chern character form times the Todd form. On a closed cycle the phase is half the sum of the twisted Dirac eta invariant and the kernel dimension, modulo integers. Proposition 3.52 of the source identifies this pair with the differential spin-c index image.

**Paper or page:** [Differential models for the Anderson dual to bordism theories and invertible QFT's, II](https://arxiv.org/abs/2110.14828v2). It says: “((\\mathrm{Ch}(\\nabla ^W)\\otimes \\mathrm{Todd})\|<sub>2k</sub>, \\bar{\\eta }<sub>\\nabla ^W</sub>)= \\Phi \_{\\mathrm{ABS}}(\[W, h<sup>E</sup>, \\nabla ^E, 0\]\\otimes \\gamma \_K).”

**Sources:**

- [Mayuko Yamashita, Differential models for the Anderson dual to bordism theories and invertible QFTs, II](https://arxiv.org/abs/2110.14828v2)

### Eta invariants realize spinᶜ orientations

**Remember:** A degree-2k differential spinᶜ bordism character is closed curvature data plus an additive ℝ/ℤ phase on closed spinᶜ (2k−1)-cycles equaling curvature integrals mod ℤ on boundaries.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 57R15, 58J20. arXiv math.AT, math.DG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A degree-2k differential spinᶜ bordism character is closed curvature data with an additive ℝ/ℤ-valued phase on closed geometric spinᶜ (2k−1)-cycles over the base. Its rule is that on the boundary of every geometric bordism, the phase equals the curvature integral modulo integers.

**Problem.** For a Hermitian bundle with compatible connection, the differential Atiyah–Bott–Shapiro pairing gives a degree-2k differential spinᶜ bordism character. Its curvature is the degree-2k part of Chern character times Todd form, and its phase is the twisted Dirac operator's reduced eta invariant.

**How the definition helps.** The index theorem for manifolds with boundary shows that the local index form and the reduced eta invariant obey this rule modulo integers (our own). So they form a character (our own). Here the reduced eta invariant measures the spectral asymmetry of the twisted Dirac operator and includes the kernel contribution. Identifying the character with the differential Atiyah–Bott–Shapiro pairing takes the differential orientation theorem (our own).

**Wikipedia:** [Atiyah–Bott–Shapiro orientation](https://en.wikipedia.org/wiki/Atiyah%E2%80%93Bott%E2%80%93Shapiro_orientation). It says: “These represent the Â genus and the Todd genus.”

**Paper or page:** [Differential models for the Anderson dual to bordism theories and invertible QFT's, II](https://arxiv.org/abs/2110.14828v2). It says: “(Ch(∇ᵂ) ⊗ Todd)\|₂ₖ”

**Sources:**

- [Mayuko Yamashita, Differential models for the Anderson dual to bordism theories and invertible QFT's, II](https://arxiv.org/abs/2110.14828v2)

### Flat anomaly characters give the extension group

**Remember:** A flat character on the (n−1)-bordism group B is an additive map B → ℝ/ℤ, and is topologically trivial when it lifts to a map B → ℝ.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 81T50. arXiv hep-th, math-ph. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Fix a tangential structure, and let B be the bordism group of closed (n−1)-dimensional backgrounds with that structure. A flat character is an additive map B → ℝ/ℤ, and it is trivial in topology when it lifts to a map B → ℝ.

**Problem.** Flat characters modulo those trivial in topology form a group naturally isomorphic to Ext¹(B, ℤ), which classifies abelian extensions of B by ℤ. It is a subgroup of the degree n topological Anderson dual of bordism.

**How the definition helps.** The flat characters modulo those that lift to ℝ are Hom(B, ℝ/ℤ) modulo the image of Hom(B, ℝ) (our own derivation). Since ℝ is divisible, the sequence ℤ → ℝ → ℝ/ℤ identifies this quotient with Ext¹(B, ℤ). Comparing the character model with the spectrum definition of Anderson duality takes a separate theorem.

**Paper or page:** [Differential models for the Anderson dual to bordism theories and invertible QFT's, I](https://arxiv.org/abs/2106.09270v3). It says: “\\mathrm{Hom}(\\Omega ^G<sub>n-1</sub>(X, Y), \\mathbb {R})\\to \\mathrm{Hom}(\\Omega ^G<sub>n-1</sub>(X, Y), \\mathbb {R}/\\mathbb {Z}) \\xrightarrow {p} (I\\Omega ^G\_{\\mathrm{dR}})<sup>n</sup>(X, Y)”

**Sources:**

- [Mayuko Yamashita and Kazuya Yonekura, Differential models for the Anderson dual to bordism theories and invertible QFTs, I](https://arxiv.org/abs/2106.09270v3)

### Gerbe isomorphisms transport spinᶜ bordism

**Remember:** A differential stable isomorphism of bundle gerbes with connection uses local line bundles Kᵢ with connection matching multiplications whose curvatures give the curving difference.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 57R15. arXiv math.AT, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A bundle gerbe with connection consists of line bundles with connection on the overlaps of a cover, a multiplication, and a curving 2-form (our own). A differential stable isomorphism of two such gerbes is a family of local line bundles Kᵢ with connection whose transition maps match both multiplications and connections. The curvatures of the Kᵢ account for the difference of the two curvings (our own).

**Problem.** A differential stable isomorphism of bundle gerbes gives an isomorphism between the differential spinᶜ bordism groups that they twist. It preserves the maps relating cycles to forms and underlying bordism classes.

**How the definition helps.** Tensoring each local spinor module of a cycle with the dual line bundle makes its gluing fit the new twist (our own explanation). The Clifford action survives, and the curving condition keeps the corrected characteristic forms, so the maps to forms and to bordism classes are kept. The operation respects boundaries, and the inverse isomorphism reverses it.

**Paper or page:** [Differential Models for Anderson Dual to Twisted Spinᶜ-Bordism and Twisted Anomaly Map](https://arxiv.org/abs/2510.27286v1). It says: “If (K, ∇ᴷ) is a differential stable isomorphism of bundle gerbes”

**Sources:**

- [Fei Han and Yuanchu Li, Differential Models for Anderson Dual to Twisted Spinᶜ-Bordism and Twisted Anomaly Map](https://arxiv.org/abs/2510.27286v1)
- [Differential Models for Anderson Dual to Twisted Spinᶜ-Bordism and Twisted Anomaly Map, Proposition 4.7](https://bpb-us-w2.wpmucdn.com/blog.nus.edu.sg/dist/4/12585/files/2025/11/2510.27286v1.pdf)

### Hodge cobordism gives Abel–Jacobi invariants

**Remember:** A weight-p Hodge-filtered complex cobordism class is a cocycle, a closed form of holomorphic degree ≥ p+j in coefficient degree 2j, and a path between their weighted images.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 14C30. arXiv math.AT, math.DG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** A class in weight-p Hodge-filtered complex cobordism is a complex cobordism cocycle, a closed filtered form, and a path between their weighted complex images. A form is filtered when its part in coefficient degree 2j has holomorphic degree at least p+j.

**Problem.** On a smooth projective complex variety, a codimension-p algebraic cobordism class that vanishes in topological complex cobordism has an Abel–Jacobi invariant. Its target is complexified cobordism in degree 2p−1 modulo the integral image and the shifted filtration p.

**How the definition helps.** For a topologically trivial class only the path is left, and it gives a class one degree lower, in the stated quotient (our own). The proof builds the filtered cycle map from algebraic cobordism and identifies its topologically trivial values with elements of this quotient (our own).

**nLab:** [Center for Quantum and Topological Systems](https://ncatlab.org/nlab/show/Center+for+Quantum+and+Topological+Systems). It says: “This allows us to give a concrete description of an Abel-Jacobi type secondary invariant for topologically trivial cobordism cycles.”

**Sources:**

- [Gereon Quick, An Abel-Jacobi invariant for cobordant cycles (2016)](https://gereonq.folk.ntnu.no/AbelJacobi_Documenta.pdf)
- [Michael J. Hopkins and Gereon Quick, Hodge filtered complex bordism (2015)](https://doi.org/10.1112/jtopol/jtu021)

### Landweber base change preserves differential exactness

**Remember:** A graded commutative MU\_∗-algebra R is Landweber exact when tensoring over MU\_∗ with R preserves every short exact sequence of graded MU\_∗MU-comodules.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 57R77. arXiv math.AT, math.DG. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Let MU\_∗ be the coefficient ring of complex cobordism, and MU\_∗MU its ring of cooperations (our own). A graded commutative MU\_∗-algebra R is Landweber exact if tensoring over MU\_∗ with R preserves every short exact sequence of graded MU\_∗MU-comodules.

**Problem.** On compact smooth manifolds, tensoring smooth complex cobordism with R gives a multiplicative differential extension of the corresponding cohomology theory when R is Landweber exact.

**How the definition helps.** Because R is Landweber exact, tensoring the structure maps of smooth complex cobordism with R keeps the differential extension sequence exact (our own outline). The Landweber exact base-change theorem for smooth complex cobordism proves this on compact manifolds. The multiplication of R gives the product.

**nLab:** [differential cobordism cohomology](https://ncatlab.org/nlab/show/differential+cobordism+cohomology). It says: “By tensoring with a Landweber exact ring, this induces various other differential cohomology theories, such as differential elliptic cohomology.”

**Sources:**

- [Bunke, Schick, Schröder, and Wiethaup, Landweber exact formal group laws and smooth cohomology theories (2009)](https://doi.org/10.2140/agt.2009.9.1751)

### Landweber exact vₙ-periodic theories all have the Bousfield class of E(n)

**Remember:** A Landweber exact BP\_∗-homology theory E is vₙ-periodic when E\_∗/(p, v₁, …, vₙ₋₁) is nonzero and vₙ acts invertibly on it.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55P60. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a prime p, and let BP\_∗ be the coefficient ring of Brown–Peterson theory, with ideals Iₙ = (p, v₁, …, vₙ₋₁) (our own). A Landweber exact BP\_∗-algebra E\_∗ gives a homology theory E by tensoring BP-homology with E\_∗ (our own). The theory E is vₙ-periodic when E\_∗/Iₙ is nonzero and vₙ acts invertibly on it.

**Problem.** Let E be Landweber exact and vₙ-periodic, and let X be a spectrum. Then E\_∗(X) vanishes exactly when K(m)\_∗(X) vanishes for every Morava K-theory K(m) with 0 ≤ m ≤ n.

**How the definition helps.** By Landweber's filtration of comodules, the spectra on which a Landweber exact theory vanishes depend only on which heights its formal group reaches (our own summary of Hovey's argument). Every vₙ-periodic theory reaches exactly the heights 0 to n, like the Johnson–Wilson theory E(n). So all these theories, Morava E-theory Eₙ among them, vanish on the same spectra as E(n) and give the same localization Lₙ.

**Paper or page:** [An elementary proof of the chromatic Smith fixed point theorem](https://arxiv.org/abs/2303.02022). It says: “Let E∗ be Landweber exact and vₙ–periodic. A spectrum is E∗–acyclic if and only if it is K(m)∗–acyclic for 0 ≤ m ≤ n.”

**Sources:**

- [M. Hovey, Bousfield localization functors and Hopkins' chromatic splitting conjecture, Contemporary Mathematics 181 (1995) 225–250](https://doi.org/10.1090/conm/181/02036)
- [An elementary proof of the chromatic Smith fixed point theorem, arXiv:2303.02022](https://arxiv.org/abs/2303.02022)

### Morava's change of rings turns chromatic Ext groups into group cohomology

**Remember:** The extended stabilizer 𝔾ₕ is automorphisms of the height-h Honda formal group over 𝔽ₚʰ semidirect Gal(𝔽ₚʰ/𝔽ₚ); a BP\_∗BP-comodule is Iₕ-nilpotent if a power of Iₕ kills each element.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55T25. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** At a prime p and height h ≥ 1, the extended stabilizer group 𝔾ₕ is the symmetry group of the Honda formal group over 𝔽ₚʰ. It combines the automorphisms of the formal group with Gal(𝔽ₚʰ/𝔽ₚ) by semidirect product. A BP\_∗BP-comodule is Iₕ-nilpotent if a power of Iₕ = (p, v₁, …, vₕ₋₁) kills each element.

**Problem.** For an Iₕ-nilpotent comodule M, the Ext groups over BP\_∗BP from BP\_∗ to vₕ⁻¹M are the continuous cohomology groups of 𝔾ₕ. The coefficients are Eₕ\_∗ ⊗ M, tensored over BP\_∗, where Eₕ\_∗ is the coefficient ring of Morava E-theory.

**How the definition helps.** After inverting vₕ, an Iₕ-nilpotent comodule lives at height exactly h, and there every formal group is locally the Honda one (our own explanation). So only its symmetry group 𝔾ₕ is left. Morava's change-of-rings theorem makes this precise.

**nLab:** [Morava stabilizer group](https://ncatlab.org/nlab/show/Morava+stabilizer+group). It says: “This is called the Morava stabilizer group.”

**Paper or page:** [Exotic Picard groups and chromatic vanishing via the Gross-Hopkins duality](https://arxiv.org/abs/2203.09455). It says: “Let M be a BP∗BP-comodule that is Iₕ=(p,v₁,⋯,vₕ₋₁)-nilpotent. Then there is a natural isomorphism”

**Sources:**

- [Exotic Picard groups and chromatic vanishing via the Gross-Hopkins duality, arXiv:2203.09455](https://arxiv.org/abs/2203.09455)

### The only invariant prime ideals of BP are the height ideals

**Remember:** A homogeneous ideal of BP\_∗ is invariant when the BP\_∗BP-coaction maps it into itself.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 14L05. arXiv math.AT. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a prime p, and let BP\_∗ = ℤ₍ₚ₎\[v₁, v₂, …\] be the coefficient ring of Brown–Peterson theory (our own). A homogeneous ideal of BP\_∗ is invariant if the BP\_∗BP-coaction maps it into itself. This means it does not depend on the choice of coordinate on the formal group (our own gloss).

**Problem.** The invariant prime ideals of BP\_∗ are 0, the ideals Iₙ = (p, v₁, …, vₙ₋₁) for n ≥ 1, and their union. So Landweber's exactness test needs to check only these ideals.

**How the definition helps.** Over an algebraically closed field, height classifies formal groups (Lazard), so an invariant closed set is cut out by height conditions (our own explanation). The ideal Iₙ cuts out height at least n, and these loci are the irreducible ones. Landweber's proof makes this algebraic, using the generators vᵢ of Hazewinkel or Araki.

**Wikipedia:** [Landweber exact functor theorem](https://en.wikipedia.org/wiki/Landweber_exact_functor_theorem). It says: “the only prime ideals of BP∗ which are invariant under coaction of BP∗BP are the Iₙ = (p,v₁,…, vₙ).”

**Sources:**

- [P. S. Landweber, Homological properties of comodules over MU\*(MU) and BP\*(BP), American Journal of Mathematics 98 (1976) 591–610](https://doi.org/10.2307/2373808)

### The p-series makes Morava E-theory of BCₚ free of rank pⁿ

**Remember:** The p-series \[p\](y) adds y to itself p times in a formal group law, and has height n over a complete local ring when its characteristic-p residue reduction starts in degree pⁿ.

*Makes the theorem clean to state or prove.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 55R35. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The p-series \[p\](y) of a one-dimensional formal group law adds the variable y to itself p times with the group law. Over a complete local ring of residue characteristic p, it has height n when \[p\](y) over the residue field starts in degree pⁿ.

**Problem.** Let BCₚ be the classifying space of the cyclic group of order p. For Morava E-theory at height n, Eₙ\*(BCₚ) ≅ Eₙ\*\[\[y\]\]/(\[p\](y)) is free of rank pⁿ over Eₙ\*.

**How the definition helps.** The Gysin sequence gives E\*(BCₚ) as E\*\[\[y\]\] modulo \[p\](y), the Euler class of the p-th tensor power of the universal line bundle (our own outline). Weierstrass preparation writes \[p\](y) as a unit times a monic polynomial of degree pⁿ, the height degree. So the quotient is free of rank pⁿ. For Morava K-theory K(n), \[p\](y) is a unit times y to the power pⁿ, so K(n)\*(BCₚ) is K(n)\*\[y\] modulo that power.

**Paper or page:** [An elementary proof of the chromatic Smith fixed point theorem](https://arxiv.org/abs/2303.02022), [An elementary proof of the chromatic Smith fixed point theorem](https://arxiv.org/abs/2303.02022). It says: “If A is a finite abelian p-group, then Eₙ\*(BA) is a free Eₙ\*–module of rank \|A\|ⁿ”

**Sources:**

- [An elementary proof of the chromatic Smith fixed point theorem, arXiv:2303.02022](https://arxiv.org/abs/2303.02022)

### The universal property of the Lubin–Tate ring makes the stabilizer group act

**Remember:** The Lubin–Tate ring of a finite-height formal group f over a perfect field k classifies deformations to complete local rings with residue k up to reduction-preserving isomorphism.

*True by definition.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 14L05. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Fix a formal group f of finite height over a perfect field k of characteristic p. A deformation of f is a formal group over a complete local ring with residue field k, with its reduction identified with f. The Lubin–Tate ring is the ring whose maps to such a ring correspond to deformations over it, up to isomorphisms that respect the identification.

**Problem.** The automorphism group of f acts on the Lubin–Tate ring by ring maps. Through the Landweber exact functor theorem it acts on the homology theory given by Morava E-theory Eₙ.

**How the definition helps.** Composing the identification with a symmetry of f acts on deformation classes, naturally in the ring (our own explanation). Representability turns these operations into ring automorphisms, with inverses to turn a right action into a left one. The action lifts to the universal deformation, so Landweber's construction turns it into operations on Eₙ.

**nLab:** [Lubin-Tate theory](https://ncatlab.org/nlab/show/Lubin-Tate+theory). It says: “The Lubin-Tate formal group f̄ is the universal deformation of f in that for every infinitesimal thickening A of k, f̄ induces a bijection”

**Sources:**

- [P. G. Goerss, M. J. Hopkins, Moduli spaces of commutative ring spectra, in Structured Ring Spectra, Cambridge University Press (2004)](https://doi.org/10.1017/cbo9780511529955.009)

### Thom spectra of minus the universal bundle give tangential bordism

**Remember:** For a tangential structure B → BO, a B-structure lifts a bundle's map to B, and the Madsen–Tillmann spectrum MTB is the Thom spectrum of minus the universal bundle pulled back to B.

*True by definition.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 57R90, 57R15. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A tangential structure is a map B → BO, such as BSpin → BO, and a B-structure on a bundle is a lift of its classifying map to B. The Madsen–Tillmann spectrum MTB is the Thom spectrum of minus the universal bundle pulled back to B.

**Problem.** πₙMTB is the bordism group of n-manifolds with B-structure on the tangent bundle. In particular MTPin⁺ is MPin⁻, so pin⁺ bordism groups are the homotopy groups of the Thom spectrum of the universal pin⁻ bundle.

**How the definition helps.** The stable normal bundle of M is −TM, so a B-structure on TM is the structure on the normal bundle that MTB encodes (our own). The Pontryagin–Thom theorem computes the homotopy groups of a Thom spectrum as bordism of manifolds with that structure on the stable normal bundle. For pin⁺, the work is the fact that V has a pin⁺ structure exactly when −V has a pin⁻ structure. It follows from w₁(−V) = w₁(V) and w₂(−V) = w₂(V) + w₁(V)², with pin⁺ meaning w₂ = 0 and pin⁻ meaning w₂ + w₁² = 0 (our own).

**nLab:** [pin⁺ bordism](https://ncatlab.org/nlab/show/pin%E2%81%BA+bordism). It says: “Thus the homotopy groups of MTB are naturally isomorphic to the bordism groups of manifolds with (B, f)-structures on their tangent bundles.”

**Sources:** none listed.

### Transversality allows correction current pullback

**Remember:** A current's wavefront set is its singular covectors, and a cycle map f chooses a correcting current with wavefront set inside f's nonzero normal covectors ξ satisfying ξ ∘ dfₓ = 0.

*Rules out counterexamples. Confidence: medium.* MSC 55N22 (Bordism and cobordism theories and formal group laws in algebraic topology), 57R77, 58A25. arXiv math.AT, math.DG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** The wavefront set of a current is the set of covectors that give the directions in which it is singular. The normal covectors of a smooth map f are the nonzero covectors ξ at a point f(x) with ξ ∘ dfₓ = 0. The correcting current of a cycle map f is chosen with its wavefront set inside the normal covectors of f.

**Problem.** A correcting current with wavefront set in the normal covectors of the cycle map f has a pullback along every smooth map transverse to f.

**How the definition helps.** If g is transverse to f, no nonzero covector annihilates both dg and df, so the wavefront set misses the normal covectors of g (our own). Hörmander's pullback theorem for distributions then defines the pullback (our own). The paper finds such a current by changing a given one by an exact current.

**nLab:** [differential cobordism cohomology](https://ncatlab.org/nlab/show/differential+cobordism+cohomology). It says: “A model for a multiplicative differential refinement of complex cobordism cohomology theory, the theory represented by the Thom spectrum MU:”

**Sources:**

- [Bunke, Schick, Schröder, and Wiethaup, Landweber exact formal group laws and smooth cohomology theories (2009)](https://doi.org/10.2140/agt.2009.9.1751)

### q-tame modules keep diagram stability without pointwise finite dimension

**Remember:** A persistence module over ℝ is q-tame when every s &lt; t map has finite rank, and two are δ-interleaved via shift-δ maps composing to shift-2δ structure maps.

*Makes the theorem clean to state or prove.* MSC 55N31 (Persistent homology and applications, topological data analysis). arXiv math.AT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A real-indexed persistence module over a field is a family of vector spaces with compatible linear maps for s ≤ t. It is q-tame if the map for every s &lt; t has finite rank, even when the spaces themselves are infinite-dimensional. Two modules are δ-interleaved when maps that shift the parameter by δ go each way and compose to the structure maps for shift 2δ (our own).

**Problem.** The persistence diagrams of two δ-interleaved q-tame persistence modules have a δ-matching, a partial pairing that moves each point by at most δ. So the bottleneck distance between their diagrams is at most δ.

**How the definition helps.** The persistence diagram counts bars by ranks of maps between separated parameters, so finite ranks are all it needs (our own explanation). The algebraic stability theorem for q-tame modules then turns a δ-interleaving into a δ-matching. This matching bounds the bottleneck distance by δ by definition.

**Paper or page:** [Persistent Stanley–Reisner Theory](https://arxiv.org/abs/2503.23482). It says: “Let 𝕌 and 𝕍 be q-tame persistence modules that are δ-interleaved. Then there exists a δ-matching between the multisets dgm(𝕌) and dgm(𝕍).”

**Sources:**

- [Persistent Stanley–Reisner Theory, arXiv:2503.23482 (2025)](https://arxiv.org/abs/2503.23482)
- [Frédéric Chazal, David Cohen-Steiner, Marc Glisse, Leonidas Guibas, Steve Oudot, Proximity of persistence modules and their diagrams, Proc. 25th Symposium on Computational Geometry (2009) 237–246](https://doi.org/10.1145/1542362.1542407)
- [Frédéric Chazal, Vin de Silva, Marc Glisse, Steve Oudot, Persistence modules, in The Structure and Stability of Persistence Modules, SpringerBriefs in Mathematics (2016) 15–29](https://doi.org/10.1007/978-3-319-42545-0_2)

### An oriented derived elliptic curve forces its base ring to be elliptic

**Remember:** A preorientation of a derived elliptic curve E over A lies in π₂(E(A)), and is an orientation when π₀E is smooth of relative dimension one and ω ⊗ πₙA → πₙ₊₂A is an isomorphism.

*True by definition. Confidence: medium.* MSC 55N34 (Elliptic cohomology), 14A30, 55P43. arXiv math.AT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let E be a derived elliptic curve over an E∞ ring A, and let ω be its cotangent line at the identity. Following Lurie, a preorientation is a class in π₂ of the space of A-points of E. It is an orientation when π₀E is smooth of relative dimension one and each induced map ω ⊗ πₙA → πₙ₊₂A is an isomorphism.

**Problem.** If an E∞ ring A carries an oriented derived elliptic curve, then A is weakly 2-periodic and complex orientable. Its formal group Spf A⁰(ℂP∞) is the formal completion of the curve, so A is an elliptic cohomology theory.

**How the definition helps.** For n = 0 the condition says π₂A ≅ ω ⊗ π₀A, an invertible module (our own). The other n give πₙ₊₂A ≅ πₙA ⊗ π₂A, which is weak 2-periodicity. Lurie shows that the orientation also makes A complex orientable, with formal group the formal completion of the curve (our own summary). The work moves into Lurie's moduli stack of oriented derived elliptic curves, whose global sections give tmf.

**nLab:** [A Survey of Elliptic Cohomology - derived group schemes and (pre-)orientations](https://ncatlab.org/nlab/show/A+Survey+of+Elliptic+Cohomology+-+derived+group+schemes+and+%28pre-%29orientations). It says: “Note that (2) implies that A is weakly periodic. Conversely, if A is weakly periodic then (2) is equivalent to β being an isomorphism.”

**Sources:**

- [Jacob Lurie, A survey of elliptic cohomology, in Algebraic Topology, Abel Symposia 4, Springer (2009) 219–277](https://doi.org/10.1007/978-3-642-01200-6_9)

### Building Ell from oriented cobordism makes the elliptic genus a spectrum map

**Remember:** Elliptic homology Ell is the Baas quotient of MSO\[1/2\] killing the cobordism generators x₄ₖ for k ≥ 3, leaving coefficients ℤ\[1/2\]\[δ, ε\] from \[ℂP²\] and \[ℍP²\].

*True by definition. Confidence: medium.* MSC 55N34 (Elliptic cohomology), 58J26, 55N22. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The elliptic homology theory Ell is the quotient of oriented cobordism MSO\[1/2\] by Baas's construction, which kills the classes x₄ₖ for k ≥ 3. Here the oriented cobordism ring with 2 inverted is polynomial on \[ℂP²\], \[ℍP²\] and classes x₄ₖ on which all elliptic genera vanish. So Ell has coefficients ℤ\[1/2\]\[δ, ε\], where δ and ε are the images of \[ℂP²\] and \[ℍP²\].

**Problem.** The universal Ochanine elliptic genus Ω<sup>SO</sup> → ℤ\[1/2\]\[δ, ε\] is the effect on homotopy groups of a map of ring spectra MSO\[1/2\] → Ell.

**How the definition helps.** Ell is made by killing the generators on which the genus vanishes. So the quotient map from MSO\[1/2\] exists by construction and induces the genus on homotopy. The work moves into showing that the quotient is a homology theory, by Baas's construction or, after inverting Δ = ε(δ² − ε)², by Landweber exactness. It also moves into choosing the generators and into Mironov's proof that the map is multiplicative.

**nLab:** [SO orientation of elliptic cohomology](https://ncatlab.org/nlab/show/SO+orientation+of+elliptic+cohomology). It says: “By construction, this comes with a quotient map MSO\[½\] ⟶ Ell which is a map of ring spectra by (Mironov 78).”

**Sources:**

- [Peter S. Landweber, Douglas C. Ravenel and Robert E. Stong, Periodic cohomology theories defined by elliptic curves, Contemporary Mathematics 181 (1995) 317–337](https://doi.org/10.1090/conm/181/02040)

### Defining tmf by global sections makes q-expansion a map to Tate K-theory

**Remember:** The spectrum tmf is the connective cover of global sections of O<sup>top</sup> on the compactified elliptic-curve moduli stack, where the Tate curve over ℤ((q)) extends over ℤ\[\[q\]\].

*True by definition. Confidence: medium.* MSC 55N34 (Elliptic cohomology), 55P43, 11F11. arXiv math.AT, math.AG. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The spectrum tmf is the connective cover of the global sections of a sheaf O<sup>top</sup> of E∞ ring spectra on the compactified moduli stack of elliptic curves. The Tate curve is an elliptic curve over ℤ((q)). It extends to a generalized elliptic curve over ℤ\[\[q\]\], so it maps to a neighbourhood of the cusp.

**Problem.** There is a map of E∞ ring spectra tmf → KO\[\[q\]\], to Tate K-theory, which on homotopy modulo torsion is the q-expansion of modular forms. Its composite with the string orientation MString → tmf gives the Witten genus on homotopy.

**How the definition helps.** A map out of global sections is restriction to a part of the stack. So restricting O<sup>top</sup> along the Tate curve gives the map at once, and it is E∞ because O<sup>top</sup> takes values in E∞ rings (our own). The work moves into extending O<sup>top</sup> over the compactified stack and the formal neighbourhood of its cusp. There the formal group is multiplicative and gives K-theory (Hill–Lawson).

**nLab:** [tmf](https://ncatlab.org/nlab/show/tmf). It says: “Moreover, including not just the nodal curve cusp but its formal neighbourhood, which is the Tate curve, there is analogously a canonical map of E∞-rings tmf ⟶ KO\[\[q\]\] to Tate K-theory”

**Sources:**

- [Michael Hill and Tyler Lawson, Topological modular forms with level structure, Inventiones Mathematicae 203 (2016) 359–416](https://doi.org/10.1007/s00222-015-0589-5)
- [Matthew Ando, Michael J. Hopkins and Neil P. Strickland, Elliptic spectra, the Witten genus and the theorem of the cube, Inventiones Mathematicae 146 (2001) 595–687](https://doi.org/10.1007/s002220100175)

### The theorem of the cube gives every elliptic spectrum its sigma orientation

**Remember:** An elliptic spectrum is an even periodic ring spectrum E whose formal group matches an elliptic curve over π₀E; a cubical structure symmetrically trivializes Θ(L).

*True by definition.* MSC 55N34 (Elliptic cohomology), 55N22, 14K25. arXiv math.AT, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An elliptic spectrum is an even periodic ring spectrum E with an elliptic curve C over π₀E, whose formal completion is identified with the formal group of E. A cubical structure on a line bundle L over a group scheme is a symmetric trivialization, with a cocycle rule, of a bundle Θ(L) on the triple product. The fibre of Θ(L) at (x, y, z) tensors the fibres of L at x+y+z, x, y, z with the duals at x+y, x+z, y+z, 0.

**Problem.** Every elliptic spectrum has a canonical MU⟨6⟩-orientation, the sigma orientation, natural in maps of elliptic spectra; MU⟨6⟩ is the Thom spectrum of the 5-connected cover of BU. For the Tate curve, its characteristic series is that of the Witten genus.

**How the definition helps.** Ando, Hopkins and Strickland show that ring maps MU⟨6⟩ → E up to homotopy are exactly cubical structures. These live on the line bundle of functions vanishing at zero, restricted to the formal group. The theorem of the cube (Breen) gives each such bundle on an elliptic curve exactly one cubical structure, and restricting it gives the orientation (our own summary). The work moves into computing E⁰(BU⟨6⟩); on the Tate curve the Weierstrass sigma function gives the Witten series (our own).

**nLab:** [cubical structure on a line bundle](https://ncatlab.org/nlab/show/cubical+structure+on+a+line+bundle). It says: “In particular, homotopy classes of morphisms of E-infinity ring spectra MU⟨6⟩ → E from the Thom spectrum to E, and hence universal MU⟨6⟩-orientations (see there) of E are in natural bijection with these cubical structures.”

**Sources:**

- [Matthew Ando, Michael J. Hopkins and Neil P. Strickland, Elliptic spectra, the Witten genus and the theorem of the cube, Inventiones Mathematicae 146 (2001) 595–687](https://doi.org/10.1007/s002220100175)
- [Michael J. Hopkins, Topological modular forms, the Witten genus, and the theorem of the cube, Proceedings of the ICM Zürich 1994, Birkhäuser (1995) 554–565](https://doi.org/10.1007/978-3-0348-9078-6_49)

### Cartan-model forms are exact off the fixed points, which gives localization

**Remember:** Cartan's model computes T-equivariant cohomology via invariant polynomial maps α from the Lie algebra to differential forms with differential (d\_𝔤α)(X) = dα(X) − ι<sub>X\#</sub>α(X).

*True by definition.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 58J20, 53D20. arXiv math.DG, math.SG. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** For a torus T acting on M, an equivariant form is a polynomial map α from the Lie algebra to differential forms. The equivariant differential is (d\_𝔤α)(X) = dα(X) − ι<sub>X\#</sub>α(X), where X\# is the vector field generated by X. Equivariant cohomology is the cohomology of d\_𝔤 on invariant forms (Cartan's model).

**Problem.** Let a torus act on a compact oriented manifold M, and let α be equivariantly closed. Then ∫<sub>M</sub> α = Σ<sub>F</sub> ∫<sub>F</sub> α\|<sub>F</sub> / e<sub>T</sub>(N<sub>F</sub>), summed over fixed components F, where e<sub>T</sub>(N<sub>F</sub>) is the equivariant Euler class of the normal bundle of F.

**How the definition helps.** Pick an invariant 1-form θ with θ(X\#) ≠ 0 off the fixed set. Then d\_𝔤θ = dθ − θ(X\#) has an invertible degree-zero part, so off the fixed set α = d\_𝔤(θα/d\_𝔤θ) (our own). Stokes' theorem on M minus small tubes around the fixed set leaves only boundary terms, which tend to the fixed-point contributions as the tubes shrink. The work moves into this local calculation on a normal fibre, which produces the Euler class.

**Wikipedia:** [Equivariant differential form](https://en.wikipedia.org/wiki/Equivariant_differential_form), [Localization formula for equivariant cohomology](https://en.wikipedia.org/wiki/Localization_formula_for_equivariant_cohomology). It says: “The integral of an equivariantly closed form may be evaluated from its restriction to the fixed point by means of the localization formula.”

**Sources:**

- [M. F. Atiyah and R. Bott, The moment map and equivariant cohomology, Topology 23 (1984) 1–28](https://doi.org/10.1016/0040-9383(84)90021-1)

### Grading Bredon cohomology by representations restores equivariant Poincaré duality

**Remember:** An RO(G)-graded cohomology theory is indexed by formal differences of finite-dimensional real G-representations, where smashing with Sⱽ shifts degree by V.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 55P91. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** An RO(G)-graded cohomology theory has groups indexed by formal differences of finite-dimensional real G-representations, not just by integers. Smashing with Sⱽ, the one-point compactification of a representation V, shifts degree by V.

**Problem.** Let G be a finite group and M a closed smooth G-manifold whose tangent bundle is oriented, in RO(G)-graded Bredon cohomology, with representation degree V. Then equivariant Poincaré duality with the given Mackey functor coefficients exchanges cohomological degree α with homological degree V−α.

**How the definition helps.** The equivariant fundamental class of M has degree V, so only a representation grading can hold it (our own explanation). Equivariant Atiyah duality uses the stable normal bundle of an equivariant embedding. The orientation gives a Thom isomorphism that turns this bundle shift into the shift by V.

**nLab:** [equivariant cohomology](https://ncatlab.org/nlab/show/equivariant+cohomology), [RO(G)-grading](https://ncatlab.org/nlab/show/RO%28G%29-grading). It says: “It would also be nice to have a Poincare duality theorem for G-manifolds, but that fails with these theories. The solution people have come up with is to widen the notion of "looping" and "delooping" and thereby the grading”

**Sources:**

- [J. Peter May et al., Equivariant Homotopy and Cohomology Theory, CBMS Regional Conference Series in Mathematics 91, AMS (1996)](https://doi.org/10.1090/cbms/091)

### On the classifying space of a finite group, lower shriek is group homology, lower star is group cohomology, and the map between them is the norm

**Remember:** On anima, D(X) = Fun(X, V) defines a six-functor formalism where lower shriek is left adjoint to f<sup>\*</sup> and f<sup>!</sup> = f<sup>\*</sup>, making D(BG) the V-objects with a G-action.

*True by definition. Confidence: medium.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 20J06, 18N60. arXiv math.AT, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let V be a presentable stable ∞-category with a tensor product, such as the derived category D(ℤ) of abelian groups; an ∞-category is a category whose maps between two objects form a space. The notes define a six-functor formalism on anima (spaces up to homotopy) by D(X) = Fun(X, V), the families of objects of V parametrized by X. Every map f has a lower shriek, the left adjoint of f<sup>\*</sup>. So f<sup>!</sup> = f<sup>\*</sup>: every map is cohomologically étale, and the dualizing object is the unit. For a finite group G, the classifying space BG is the quotient of a point by G. D(BG) is the objects of V with a G-action; for V = D(ℤ) it is the derived category of G-modules.

**Problem.** Let f: BG → ∗. Then f<sub>!</sub> is group homology and f<sub>\*</sub> is group cohomology. There is a natural map f<sub>!</sub> → f<sub>\*</sub>, and it is the norm map; in degree 0 it sends m to the sum of gm over g in G. If the order of G is invertible in the endomorphisms of the unit of V, the norm map is an isomorphism, so f is cohomologically proper: f<sub>!</sub> = f<sub>\*</sub>. The notes state this without proof.

**How the definition helps.** The two adjoints of f<sup>\*</sup> are, by definition, derived coinvariants and derived invariants. The diagonal of BG → ∗ has the finite set G as fibre. A finite covering is cohomologically proper when V is stable, because finite sums are finite products. By Lecture VI, a map with cohomologically proper diagonal has a natural map f<sub>!</sub> → f<sub>\*</sub>, an isomorphism exactly when the map is cohomologically proper. Smallest case: G of order 2 acting trivially on ℤ. The norm ℤ → ℤ is multiplication by 2, so f is not cohomologically proper for V = D(ℤ); it is for V = D(ℚ) (our own example). A group acting on a space gives equivariant sheaves on the quotient stack in the same way (our own gloss). The work is the formalism on anima.

**Paper or page:** [P. Scholze, Six-Functor Formalisms (lecture notes, October 2025)](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf). It says: “In particular, for a finite group G and f: BG→∗, one has an identification between D(BG) and G-equivariant objects in D (in practice, this is the derived category of G-representations), and f<sub>!</sub> is G-homology, f<sub>\*</sub> is G-cohomology, and f<sub>!</sub>→f<sub>\*</sub> yields the norm map from G-homology to G-cohomology.”

**Sources:**

- [P. Scholze, Six-Functor Formalisms, lecture notes for a course in Winter 2022/23, updated October 2025](https://people.mpim-bonn.mpg.de/scholze/SixFunctors.pdf)

### The GKM condition turns equivariant cohomology into polynomials on a graph

**Remember:** A torus action on a compact manifold is GKM when equivariant cohomology is free over H\*(BT) with finitely many fixed points and pairwise independent weights giving the GKM graph.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55N91 (Equivariant homology and cohomology in algebraic topology), 53D20, 14M15. arXiv math.AT, math.SG. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A torus action on a compact manifold is GKM when it is equivariantly formal, with finitely many fixed points and pairwise independent weights at each. Equivariantly formal means that the equivariant cohomology is a free module over the polynomial ring H\*(BT) of the torus T (our own). The GKM graph has the fixed points as vertices and the invariant 2-spheres, each labelled by its weight, as edges.

**Problem.** For a GKM action, rational equivariant cohomology is a ring of tuples of polynomials in H\*(BT; ℚ), one for each fixed point. A tuple belongs to it exactly when, across each edge, the difference of the two polynomials is divisible by the weight of the edge.

**How the definition helps.** By localization, formality makes restriction to the fixed points injective, and the Chang–Skjelbred lemma cuts out the image using the one-dimensional orbits (our own). Pairwise independent weights make those orbits a union of 2-spheres with two fixed points each, so the condition becomes one divisibility per edge (our own). The work is in localization and the Chang–Skjelbred lemma, and the GKM condition makes their output combinatorial (our own).

**Wikipedia:** [GKM variety](https://en.wikipedia.org/wiki/GKM_variety). It says: “The torus action of a GKM variety must be skeletal: both the set of fixed points of the action, and the number of one-dimensional orbits of the action, must be finite.”

**Sources:**

- [M. Goresky, R. Kottwitz and R. MacPherson, Equivariant cohomology, Koszul duality, and the localization theorem, Inventiones Mathematicae 131 (1998) 25–83](https://doi.org/10.1007/s002220050197)

### The loop-group model makes the homology of the affine Grassmannian commutative

**Remember:** For compact connected K with complexification G, the affine Grassmannian Gr<sub>G</sub> = G(ℂ((t)))/G(ℂ\[\[t\]\]) has loop-group model ΩK with pointwise and concatenation products.

*True by definition.* MSC 55P35 (Loop spaces), 22E67, 14M15. arXiv math.AT, math.RT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a compact connected Lie group with complexification G. The affine Grassmannian Gr<sub>G</sub> is the quotient G(ℂ((t)))/G(ℂ\[\[t\]\]). Its loop-group model is the based loop group ΩK, which has two products: pointwise multiplication and concatenation of loops.

**Problem.** The homology H\_\*(Gr<sub>G</sub>; ℤ) of the affine Grassmannian, with the Pontryagin product from the loop-group model, is a commutative ring.

**How the definition helps.** Pointwise product and concatenation satisfy the interchange law, so the Eckmann–Hilton argument makes the product homotopy commutative (our own). The homology lies in even degrees, from the Schubert cells, so graded commutativity is plain commutativity (our own). The work moves into the Pressley–Segal homotopy equivalence between the affine Grassmannian and ΩK (our own).

**Wikipedia:** [Loop group](https://en.wikipedia.org/wiki/Loop_group). It says: “Its pointwise product and the usual concatenation of based loops are different operations, but they induce the same multiplication up to homotopy; this is a manifestation of the Eckmann–Hilton argument.”

**Sources:** none listed.

### As a sheaf on Gestalten, GL₁ is the Brown–Comenetz dual of the sphere

**Remember:** In complex Gestalten, GL<sub>1</sub> sends Y to the invertible objects at every level of O(Y), while the ℂ×-valued Brown–Comenetz dual of 𝕊 has (−n)-th homotopy Hom(π<sub>n</sub> 𝕊, ℂ×).

*Makes the theorem clean to state or prove.* MSC 55P42 (Stable homotopy theory, spectra), 14A30, 81T45. arXiv math.AT, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Over the complex numbers, GL<sub>1</sub> is the spectrum object in Gestalten that sends Y to the invertible objects of every level of O(Y). Its global sections form the spectrum of invertible ℂ-linear higher categories: nonzero numbers, invertible complexes, invertible linear categories, and so on. The Brown–Comenetz dual of the sphere spectrum 𝕊 with values in ℂ× is the spectrum whose homotopy group in degree −n is the group of homomorphisms from π<sub>n</sub> 𝕊 to ℂ×.

**Problem.** Inside Gestalten over D(ℂ), the object of maps from ℤ to GL<sub>1</sub> is G<sub>m</sub>, and for all n &gt; 0 the homotopy sheaf π<sub>−n</sub> GL<sub>1</sub> is the finite group of homomorphisms from π<sub>n</sub> 𝕊 to ℂ×. The global sections give a different answer: their π<sub>−1</sub> is ℤ, generated by the shift ℂ\[1\], and their π<sub>−2</sub> is 0 by a theorem of Stefanich, while π<sub>1</sub> 𝕊 and π<sub>2</sub> 𝕊 are both ℤ/2.

**How the definition helps.** Physicists expect invertible topological field theories with values in higher linear categories to be classified by the Brown–Comenetz dual. The spectrum of global sections does not match this: π<sub>−1</sub> is too large, because the shifts ℂ\[n\] are invertible complexes not isomorphic to the unit, and π<sub>−2</sub> is too small. As a sheaf on Gestalten the answer is the expected one. In degree −1 this generalizes the computation of Pic, where the even shifts become trivial on a cover by a periodic ring. The first statement is Cartier duality between ℤ and G<sub>m</sub>, and that duality theorem holds the work. The homotopy sheaves then follow from a general fact about Brown–Comenetz duality, because the higher homotopy of G<sub>m</sub> is rational.

**Paper or page:** [P. Scholze, Geometry and Higher Category Theory (lecture notes, February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf). It says: “rather at GL<sub>1</sub> as a sheaf on Gestalten, we get the expected answer”

**Sources:**

- [P. Scholze, Geometry and Higher Category Theory, lecture notes for a course in Winter 2025/26 on joint work with G. Stefanich (February 2026)](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf)

### Defining stabilization as a limit makes it commute with functor categories

**Remember:** The stabilization Stab(D) of a finitely complete ∞-category D is the limit of the tower ⋯ → D∗ → D∗ of pointed objects along the loop functor Ω.

*True by definition.* MSC 55P42 (Stable homotopy theory, spectra), 18N60. arXiv math.AT, math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let D be an ∞-category with finite limits, and D∗ its ∞-category of pointed objects. The stabilization Stab(D) is the limit of the tower ⋯ → D∗ → D∗ in which every map is the loop functor Ω. For spaces this gives spectra, sequences of pointed spaces each the loop space of the next.

**Problem.** For an ∞-category C and an ∞-category D with finite limits, Stab(Fun(C, D)) is equivalent to Fun(C, Stab(D)). In particular, the stabilization of presheaves of spaces on C is the ∞-category of presheaves of spectra on C.

**How the definition helps.** Loops in Fun(C, D) are computed objectwise, so the tower for Fun(C, D) is Fun(C, −) applied to the tower for D (our own). Fun(C, −) preserves limits of ∞-categories, so the equivalence follows (our own). If spectra are defined by a model category instead, the same statement needs a comparison of model structures (our own).

**nLab:** [stable (infinity,1)-category](https://ncatlab.org/nlab/show/stable+%28infinity%2C1%29-category). It says: “Its stabilization is equivalent to the functor category into the stabilization of D”

**Sources:**

- [Jacob Lurie, Stable infinity categories, arXiv:math/0608228, Example 10.13](https://arxiv.org/abs/math/0608228) (link not checked)

### Duality over a ring spectrum makes Poincaré duality hold for oriented theories

**Remember:** Over a commutative ring spectrum R, N's R-dual is Fᴿ(N, R), and an R-orientation of a rank-r bundle is a degree-r Thom-space R-cohomology class restricting to a fibre generator.

*Makes the theorem clean to state or prove.* MSC 55P42 (Stable homotopy theory, spectra), 55P25, 55N20. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a commutative ring spectrum R, the R-dual of an R-module N is the function module Fᴿ(N, R). An R-orientation of a rank-r bundle is a degree-r class in the R-cohomology of its Thom space that restricts to a generator on every fibre.

**Problem.** If a closed smooth n-manifold M has an R-orientation of its normal bundle, then the R-dual of R ∧ M₊ is R ∧ Σ⁻ⁿM₊. Taking homotopy groups gives Poincaré duality Rᵏ(M) ≅ Rₙ₋ₖ(M).

**How the definition helps.** Atiyah duality identifies the R-dual of R ∧ M₊ with R smashed with the Thom spectrum of the stable normal bundle (our own explanation). An R-orientation gives a Thom isomorphism: R smashed with the Thom spectrum is R smashed with the base, shifted by the rank. The stable normal bundle has rank −n, so the R-dual is R ∧ Σ⁻ⁿM₊. Taking π₋ₖ gives Rᵏ(M) ≅ Rₙ₋ₖ(M).

**nLab:** [Thom spectrum](https://ncatlab.org/nlab/show/Thom+spectrum). It says: “In that case Th(N X) -- the Thom spectrum of its stable normal bundle is the corresponding dual object.”

**Paper or page:** [Homotopy theory of modules over a commutative S-algebra: some tools and examples](https://arxiv.org/abs/2003.12003). It says: “Suppose that M is a compact closed smooth n-manifold whose normal bundle admits an orientation in R-cohomology. Then R∧M₊ is a stably Spanier-Whitehead self R-module and D<sub>R</sub>(R∧M₊) ∼ R∧Σ⁻ⁿ(M₊).”

**Sources:**

- [Michael F. Atiyah, Thom complexes, Proceedings of the London Mathematical Society (3) 11 (1961) 291–310](https://doi.org/10.1112/plms/s3-11.1.291)
- [Homotopy theory of modules over a commutative S-algebra: some tools and examples, arXiv:2003.12003](https://arxiv.org/abs/2003.12003)

### Excisive-functor spectra give Mayer–Vietoris sequences on finite pointed spaces

**Remember:** An excisive functor from finite pointed homotopy types to spaces turns homotopy pushouts into homotopy pullbacks, modeling a spectrum when a point maps to a contractible space.

*True by definition. Confidence: medium.* MSC 55P42 (Stable homotopy theory, spectra), 55N20, 55P65. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An excisive functor is a functor from finite pointed homotopy types to spaces that sends every homotopy pushout square to a homotopy pullback square. A spectrum can be modeled by an excisive functor that also sends the point to a contractible space.

**Problem.** An excisive functor E sends a homotopy pushout square of finite pointed homotopy types to a homotopy pullback square of values. The values of the associated spectrum-valued functor then form a Mayer–Vietoris long exact sequence of homotopy groups.

**How the definition helps.** The theorem is the excision condition itself: a pushout of inputs becomes a pullback of values. Excision on the suspension square gives E(X) ≃ ΩE(ΣX), so the values on successive suspensions form a spectrum (our own explanation). A pullback square of spectra gives a Mayer–Vietoris long exact sequence of homotopy groups.

**nLab:** [excisive (∞,1)-functor](https://ncatlab.org/nlab/show/excisive+%28%E2%88%9E%2C1%29-functor). It says: “then excisive functors that send the point to the point (up to equivalence) are still equivalent to spectra (spectrum objects)”

**Sources:** none listed.

### Finite homotopy groups make Brown–Comenetz double duality an equivalence

**Remember:** The Brown–Comenetz spectrum I satisfies \[X, I\] ≅ Hom(π₀X, ℚ/ℤ), and the Brown–Comenetz dual IX = F(X, I) has homotopy groups πₙ(IX) ≅ Hom(π₋ₙX, ℚ/ℤ).

*Rules out counterexamples.* MSC 55P42 (Stable homotopy theory, spectra), 55N20. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Brown–Comenetz spectrum I is the spectrum with \[X, I\] ≅ Hom(π₀X, ℚ/ℤ) for all spectra X. The Brown–Comenetz dual of X is the function spectrum IX = F(X, I). Its homotopy groups are the Pontryagin duals πₙ(IX) ≅ Hom(π₋ₙX, ℚ/ℤ).

**Problem.** If every stable homotopy group of a spectrum X is finite, then the double-duality map X → I(IX) is an equivalence.

**How the definition helps.** The double-duality map X → I(IX) acts on each homotopy group A as the double-dual map A → Hom(Hom(A, ℚ/ℤ), ℚ/ℤ) (our own). A finite abelian group equals its Pontryagin double dual, so the map is an isomorphism on every homotopy group (our own). For A = ℤ the double dual is the profinite integers ℤ̂, so Hℤ is not its own double dual (our own).

**nLab:** [Brown-Comenetz duality](https://ncatlab.org/nlab/show/Brown-Comenetz+duality). It says: “If X is a spectrum whose stable homotopy groups are finite groups, then the natural "double-duality" map X → I\_ℚ/ℤ I\_ℚ/ℤ X (the unit of the corresponding continuation monad) is an equivalence”

**Sources:**

- [Edgar H. Brown and Michael Comenetz, Pontrjagin duality for generalized homology and cohomology theories, American Journal of Mathematics 98 (1976) 1–27](https://doi.org/10.2307/2373610)

### Injectivity of ℚ/ℤ makes the Brown–Comenetz spectrum exist

**Remember:** An abelian group A is injective when Hom(−, A) turns every short exact sequence into one with arrows reversed, such as divisible ℚ/ℤ.

*Rules out counterexamples.* MSC 55P42 (Stable homotopy theory, spectra), 55N20. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An abelian group A is injective if Hom(−, A) turns every short exact sequence into a short exact sequence with arrows reversed (our own). For example, ℚ/ℤ is injective because it is divisible (our own).

**Problem.** For an injective group such as ℚ/ℤ, the functor X ↦ Hom(π₀X, ℚ/ℤ) is represented by a spectrum I. Then \[X, ΣⁿI\] ≅ Hom(πₙX, ℚ/ℤ) for every integer n.

**How the definition helps.** Because ℚ/ℤ is injective, X ↦ Hom(π₀X, ℚ/ℤ) turns cofibre sequences into exact sequences and wedges into products, so Brown representability gives I (our own). Shifting X gives the formula for every n (our own). Dualizing into ℤ fails: multiplication by two on ℤ is injective, but its dual is not onto (our own).

**nLab:** [Brown-Comenetz duality](https://ncatlab.org/nlab/show/Brown-Comenetz+duality). It says: “Brown-Comenetz 76 introduced the spectrum I\_ℚ/ℤ which represents the cohomology theory that assigns to a spectrum X the algebraic Pontrjagin duals Hom\_ℤ(π₋⋆X, ℚ/ℤ) of its homotopy groups with respect to ℚ/ℤ.”

**Sources:**

- [Edgar H. Brown and Michael Comenetz, Pontrjagin duality for generalized homology and cohomology theories, American Journal of Mathematics 98 (1976) 1–27](https://doi.org/10.2307/2373610)

### Pre-excisive functors give a symmetric monoidal smash product almost for free

**Remember:** A pre-excisive functor is a pointed functor from finite pointed CW complexes to pointed spaces that is continuous on mapping spaces.

*True by definition.* MSC 55P42 (Stable homotopy theory, spectra), 18M05. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A pre-excisive functor is a pointed functor from finite pointed CW complexes to pointed spaces, continuous on mapping spaces (our own). Unlike a sequential spectrum, it is indexed by a category with its own smash product (our own).

**Problem.** Day convolution gives pre-excisive functors a closed symmetric monoidal smash product, with unit the sphere functor 𝕊. Restricting to sequential spectra loses this symmetric monoidal product.

**How the definition helps.** The indexing category has a symmetric monoidal smash product, so Day convolution extends it to the functors (our own). The unit is the functor represented by S⁰, which sends each complex to itself, so it is the sphere functor 𝕊 (our own). Sequential spectra are indexed by the natural numbers with only shifts, so they get no such product (our own).

**nLab:** [model structure on orthogonal spectra](https://ncatlab.org/nlab/show/model+structure+on+orthogonal+spectra), [Introduction to Stable homotopy theory -- 1-2](https://ncatlab.org/nlab/show/Introduction+to+Stable+homotopy+theory+--+1-2), [symmetric smash product of spectra](https://ncatlab.org/nlab/show/symmetric+smash+product+of+spectra). It says: “We consider an almost tautological construction of a pointed topologically enriched category equipped with a closed symmetric monoidal product: the category of pre-excisive functors.”

**Sources:**

- [M. A. Mandell, J. P. May, S. Schwede, B. Shipley, Model categories of diagram spectra, Proc. London Math. Soc. 82 (2001) 441–512](https://doi.org/10.1112/S0024611501012692)

### Spanier–Whitehead duality turns representability of cohomology into representability of homology

**Remember:** The Spanier–Whitehead dual DX of a finite spectrum X is the function spectrum F(X, S) into the sphere spectrum S.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P42 (Stable homotopy theory, spectra), 55N20, 55P25. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Spanier–Whitehead dual DX of a finite spectrum X is the function spectrum F(X, S) into the sphere spectrum S. The functor D reverses maps and satisfies D(DX) ≃ X (our own).

**Problem.** Every reduced generalized homology theory h on finite pointed CW complexes has a representing spectrum E (Adams). Thus hₙ(X) ≅ πₙ(E ∧ X) naturally in finite pointed X.

**How the definition helps.** Through D, the functor Y ↦ h₋ₙ(DY) is a cohomology theory on finite spectra, so homology representability becomes cohomology representability (our own). If that theory is \[−, ΣⁿE\], then hₙ(X) ≅ \[DX, Σ⁻ⁿE\] ≅ πₙ(E ∧ X) for finite X (our own). Plain Brown representability needs infinite wedges, so this step uses Adams' variant for functors defined only on finite complexes (our own).

**nLab:** [Brown representability theorem](https://ncatlab.org/nlab/show/Brown+representability+theorem). It says: “But by way of Spanier-Whitehead duality it implies at least over finite CW-complexes that dually every additive generalized homology theory E<sub>•</sub> is representable by a spectrum E”

**Sources:**

- [J. Frank Adams, A variant of E. H. Brown's representability theorem, Topology 10 (1971) 185–198](https://doi.org/10.1016/0040-9383(71)90003-6)

### The loop-tower definition of stabilization makes looping invertible

**Remember:** The stabilization of a pointed ∞-category C with finite limits is the limit of ⋯ → C → C along Ω, giving sequences Xₙ ≃ ΩXₙ₊₁.

*True by definition. Confidence: medium.* MSC 55P42 (Stable homotopy theory, spectra), 18N60. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let C be a pointed ∞-category with finite limits and loop functor Ω. The stabilization of C is the limit of the tower ⋯ → C → C in which every map is Ω. So an object is a sequence X₀, X₁, … with equivalences Xₙ ≃ ΩXₙ₊₁ for all n ≥ 0 (our own).

**Problem.** The loop functor on the stabilization is an equivalence. Its inverse sends X₀, X₁, … to X₁, X₂, ….

**How the definition helps.** Loops act entry by entry, so looping the shifted sequence X₁, X₂, … gives ΩX₁, ΩX₂, … (our own). The defining equivalences identify this with X₀, X₁, …, and the other composite works the same way (our own).

**nLab:** [stabilization](https://ncatlab.org/nlab/show/stabilization). It says: “The stabilization Stab(C) of C is the (∞,1)-limit (in the (∞,1)-category of (∞,1)-categories) of the tower of applications of the loop space functor”

**Sources:** none listed.

### Commutative S-algebras make the smash product the coproduct of E∞ rings

**Remember:** A commutative S-algebra is a commutative monoid in S-modules, a category of spectra with strictly associative, commutative, unital smash product.

*True by definition.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55P42. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** S-modules are a category of spectra whose smash product is strictly associative, commutative and unital (our own). A commutative S-algebra is a commutative monoid in S-modules: it has a unit and an associative, commutative multiplication (our own gloss).

**Problem.** For commutative S-algebras A and B under a commutative S-algebra R, the smash product A ∧ B over R is their coproduct in commutative R-algebras. For cofibrant inputs it is also the homotopy pushout of E∞ rings.

**How the definition helps.** Among commutative monoids, the monoidal product is the coproduct (our own). Two maps of commutative R-algebras from A and B to C combine uniquely into A ∧ B → C ∧ C → C (our own). Cofibrant inputs make this point-set coproduct compute the derived one (our own).

**Wikipedia:** [Highly structured ring spectrum](https://en.wikipedia.org/wiki/Highly_structured_ring_spectrum). It says: “Therefore, is it possible to define A<sub>∞</sub>-ring spectra and E<sub>∞</sub>-ring spectra as (commutative) monoids in the category of S-modules, so called (commutative) S-algebras.”

**Sources:**

- [A. D. Elmendorf, I. Kriz, M. A. Mandell and J. P. May, Rings, Modules, and Algebras in Stable Homotopy Theory, Mathematical Surveys and Monographs 47, American Mathematical Society (1997)](https://doi.org/10.1090/surv/047)

### Defining A\[a⁻¹\] as a telescope makes its homotopy groups the localized ones

**Remember:** For an E∞-ring A and a ∈ π₀A, the localization A\[a⁻¹\] is the colimit of A → A → A → ⋯ along multiplication by a.

*True by definition. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 14A30, 55P60. arXiv math.AT, math.AG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let A be an E∞-ring (a ring spectrum that is commutative up to all higher homotopies) and let a be an element of π₀A. The localization A\[a⁻¹\] is the colimit of the sequence A → A → A → ⋯ in which every map is multiplication by a. The other definition is by a universal property: A\[a⁻¹\] is the initial E∞-algebra over A in which a is invertible.

**Problem.** The homotopy groups of the localization are π\_\*(A\[a⁻¹\]) ≅ (π\_\*A)\[a⁻¹\], so the map A → A\[a⁻¹\] is flat.

**How the definition helps.** Homotopy groups commute with sequential colimits, so π\_\*(A\[a⁻¹\]) is the colimit of π\_\*A under multiplication by a, which is the ordinary localization (our own). The work moves into showing that this colimit of modules is an E∞-ring with the universal property. One way is to lift the étale map π₀A → (π₀A)\[a⁻¹\] to an étale map of E∞-rings.

**nLab:** [localization of a module](https://ncatlab.org/nlab/show/localization+of+a+module). It says: “is given by the (∞,1)-colimit over the sequence of right-multiplication with a”

**Sources:**

- [Jacob Lurie, Derived Algebraic Geometry XII: Proper Morphisms, Completions, and the Grothendieck Existence Theorem (2011 preprint)](https://www.math.ias.edu/~lurie/papers/DAG-XII.pdf)
- [Jacob Lurie, Higher Algebra (2017 preprint)](https://www.math.ias.edu/~lurie/papers/HA.pdf)

### Defining K-theory of ring spectra through perfect modules makes it Morita invariant

**Remember:** For a ring spectrum R, K(R) is the algebraic K-theory of Perf(R), the compact objects of Mod(R) out of which maps commute with filtered colimits.

*True by definition.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 19D10. arXiv math.KT, math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For a ring spectrum R, K(R) is the algebraic K-theory of Perf(R), the perfect R-modules. A perfect module is a compact object of the ∞-category Mod(R) of R-modules: maps out of it commute with filtered colimits (our own).

**Problem.** If ring spectra R and R′ have equivalent module ∞-categories, then K(R) ≃ K(R′). For example, K(R) ≃ K(End(P)) for each compact generator P of Mod(R), such as Rⁿ with its matrix ring.

**How the definition helps.** Compactness is defined inside the module ∞-category, so an equivalence of module ∞-categories restricts to Perf(R) ≃ Perf(R′) and the K-theories agree (our own). Schwede–Shipley Morita theory identifies Mod(R) with modules over End(P) for a compact generator P, which gives the example (our own).

**Wikipedia:** [Module spectrum](https://en.wikipedia.org/wiki/Module_spectrum). It says: “Lurie defines the K-theory of a ring spectrum R to be the K-theory of the ∞-category of perfect modules over R (a perfect module being defined as a compact object in the ∞-category of module spectra).”

**Sources:**

- [Andrew J. Blumberg, David Gepner and Gonçalo Tabuada, A universal characterization of higher algebraic K-theory, Geometry &amp; Topology 17 (2013) 733–838](https://doi.org/10.2140/gt.2013.17.733)
- [Stefan Schwede and Brooke Shipley, Stable model categories are categories of modules, Topology 42 (2003) 103–153](https://doi.org/10.1016/S0040-9383(02)00006-X)

### Defining orientations as trivializations makes universal orientations into ring maps

**Remember:** For an E∞ ring R, an E∞ R-orientation of a connective-spectrum map f: bg → Σgl₁(S) is a null-homotopy of its composite with Σgl₁(S) → Σgl₁(R).

*True by definition. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55N22, 55R25. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let gl₁(R) be the spectrum of units of an E∞ ring R (our own). Let a map f: bg → Σgl₁(S) of connective spectra classify a spherical bundle on BG, where bg is a spectrum with underlying space BG. An E∞ R-orientation of f is a null-homotopy of its composite with Σgl₁(S) → Σgl₁(R), which trivializes the induced R-line bundle (our own).

**Problem.** Let G → O be a map of groups that deloops to a map of spectra, as for SO, Spin, String and U. Then E∞ R-orientations correspond to E∞ ring maps from the Thom spectrum MG to R.

**How the definition helps.** The Thom spectrum MG is universal among E∞ rings with such a trivialization, so E∞ maps MG → R are exactly these null-homotopies (our own). The adjunction between E∞ rings and their unit spectra gl₁ turns trivializations into the defining null-homotopies (our own).

**nLab:** [orientation in generalized cohomology](https://ncatlab.org/nlab/show/orientation+in+generalized+cohomology). It says: “If here G → GL₁(𝕊) is the Ω<sup>∞</sup>-component of a map of spectra then this σ is a homomorphism of E-∞ rings and in this case there is a bijection between universal orientations and such E∞-ring homomorphisms”

**Sources:**

- [Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins and Charles Rezk, Units of ring spectra, orientations, and Thom spectra via rigid infinite loop space theory, Journal of Topology 7 (2014) 1077–1117](https://doi.org/10.1112/jtopol/jtu009)
- [Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins and Charles Rezk, An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology, Journal of Topology 7 (2014) 869–893](https://doi.org/10.1112/jtopol/jtt035)

### E₂ Thom spectra make H𝔽ₚ the free E₂ ring with p zero

**Remember:** For a prime p, the Thom spectrum Mf of the double loop map f: Ω²S³ → BGL₁(𝕊ₚ) extending 1 − p on S¹ is the colimit of the 𝕊ₚ-lines f classifies.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55R25. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For a prime p, let 𝕊ₚ be the p-complete sphere spectrum. Let f: Ω²S³ → BGL₁(𝕊ₚ) be the double loop map that extends the loop S¹ → BGL₁(𝕊ₚ) of the unit 1 − p. Its Thom spectrum Mf is the colimit of the 𝕊ₚ-lines that f classifies (our own).

**Problem.** The Thom spectrum Mf is an E₂ ring equivalent to the Eilenberg–MacLane spectrum H𝔽ₚ (Hopkins–Mahowald). Equivalently, H𝔽ₚ is the free E₂ ring over the p-complete sphere on a null-homotopy of p.

**How the definition helps.** The space Ω²S³ is the free double loop space on S¹, so f is the free E₂ extension of the loop 1 − p (our own). The Thom universal property then says that E₂ maps out of Mf are null-homotopies of p in the target (our own). So Mf is the free E₂ ring with p null-homotopic, and Hopkins–Mahowald identify Mf with H𝔽ₚ (our own).

**Paper or page:** [Perfectoid rings as Thom spectra](https://arxiv.org/abs/2003.08697v2), [Perfectoid rings as Thom spectra](https://arxiv.org/abs/2003.08697v2). It says: “For all 𝔼₂-W⁺(k)-algebras A, the mapping space Map\_{Alg<sub>W⁺(k)</sub><sup>𝔼₂</sup>}(M f<sub>k,pu</sub>, A) could be naturally identified with the space of null-homotopies of the composite map W⁺(k) →m<sub>pu</sub> W⁺(k) →η A”

**Sources:**

- [Mark Mahowald, Ring spectra which are Thom complexes, Duke Mathematical Journal 46 (1979) 549–559](https://doi.org/10.1215/S0012-7094-79-04628-3)

### E∞ cochains determine finite type nilpotent spaces up to weak equivalence

**Remember:** An E∞ cochain algebra is a cochain complex with an E∞ operad action keeping all higher homotopies for cup-product commutativity.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55P15. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An E∞ cochain algebra is a cochain complex with an action of an E∞ operad (our own). The action keeps all higher homotopies for the commutativity of the cup product, and so the Steenrod operations (our own).

**Problem.** Finite type nilpotent spaces X and Y are weakly equivalent if and only if their E∞ cochain algebras over ℤ are quasi-isomorphic (Mandell).

**How the definition helps.** The E∞ structure keeps the Steenrod operations that the cohomology ring forgets, so a complete integral invariant becomes possible to state. For example, ΣℂP² and S³ ∨ S⁵ have isomorphic cohomology rings but differ by Sq² (our own). Mandell deduces the theorem from his p-adic version over the algebraic closure of 𝔽ₚ and an arithmetic square (our own summary).

**nLab:** [E-infinity algebra](https://ncatlab.org/nlab/show/E-infinity+algebra). It says: “Finite type nilpotent spaces X and Y are weakly homotopy equivalent if and only if the E∞-algebras C<sup>\*</sup>(X,ℤ) and C<sup>\*</sup>(Y,ℤ) are quasi-isomorphic.”

**Sources:**

- [Michael A. Mandell, Cochains and homotopy type, Publications Mathématiques de l'IHÉS 103 (2006) 213–246](https://doi.org/10.1007/s10240-006-0037-6)

### E∞-ring spectra let elliptic cohomology theories glue into tmf

**Remember:** An E∞-ring spectrum is a commutative algebra in spectra under the smash product, with commutativity holding up to all higher homotopies.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55N34, 18N70. arXiv math.AT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An E∞-ring spectrum is a commutative algebra in the ∞-category of spectra under smash product, with commutativity holding up to all higher homotopies (our own).

**Problem.** The presheaf of elliptic cohomology theories on étale charts of the moduli stack of smooth elliptic curves lifts to a sheaf of E∞-ring spectra (Goerss–Hopkins–Miller). The lift is unique up to homotopy, and its global sections are periodic topological modular forms.

**How the definition helps.** Global sections of a sheaf of E∞-rings are a homotopy limit in E∞-rings, which a diagram of mere cohomology theories lacks (our own). Goerss–Hopkins–Miller lift the elliptic theories to such a sheaf, and its global sections are periodic TMF (our own).

**nLab:** [A Survey of Elliptic Cohomology - E-infinity rings and derived schemes](https://ncatlab.org/nlab/show/A+Survey+of+Elliptic+Cohomology+-+E-infinity+rings+and+derived+schemes). It says: “To get a single cohomology theory from that we want to take global sections, but there is no good way to say what a global section of a cohomology-theoy valued functor would be.”

**Sources:**

- [Paul G. Goerss, Topological modular forms (after Hopkins, Miller, and Lurie), Séminaire Bourbaki, 2009, arXiv:0910.5130](https://arxiv.org/abs/0910.5130)

### Faithful Galois extensions of ring spectra survive every base change

**Remember:** A G-Galois extension A → B of E∞ rings is faithful when B ∧ₐ M ≃ 0 implies M ≃ 0 for every A-module M.

*Rules out counterexamples. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)). arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** In a G-Galois extension A → B of E∞ rings, a finite group G acts on B with homotopy fixed points A (our own). Also B ∧ₐ B splits as a product of copies of B, one for each element of G (our own). The extension is faithful if B ∧ₐ M ≃ 0 implies M ≃ 0 for every A-module M (our own).

**Problem.** Let A → B be a faithful G-Galois extension and A → A′ any map of E∞ rings. Then A′ → A′ ∧ B over A is again a faithful G-Galois extension.

**How the definition helps.** Faithfulness lets one check the Galois conditions after extension to B, where the splitting B ∧ₐ B ≃ ∏B makes them hold (our own). Faithfulness itself survives base change, so this check also works for A′ → A′ ∧ B over A (our own). Without it, base change from C∗(BC₂; 𝔽₂) to its Tate ring kills the covering algebra 𝔽₂ (our own).

**Paper or page:** [Endotrivial modules for cyclic p-groups and generalized quaternion groups via Galois descent](https://arxiv.org/abs/2107.06308v2), [Endotrivial modules for cyclic p-groups and generalized quaternion groups via Galois descent](https://arxiv.org/abs/2107.06308v2). It says: “G-Galois extensions are stable under dualizable base-change. Faithful G-Galois extensions are stable under arbitrary base-change.”

**Sources:**

- [John Rognes, Galois extensions of structured ring spectra. Stably dualizable groups, Memoirs of the American Mathematical Society 192 (2008), no. 898](https://doi.org/10.1090/memo/0898)

### Faithfulness makes Galois descent hold and excludes cochains on BG

**Remember:** A G-Galois extension A → B of E∞ rings is faithful when only the zero A-module M satisfies B ∧ₐ M ≃ 0.

*Rules out counterexamples. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 20C20. arXiv math.AT, math.RT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In a G-Galois extension A → B of E∞ rings, a finite group G acts on B with homotopy fixed points A (our own). Also B ∧ₐ B splits as a product of copies of B, one for each element of G (our own). The extension is faithful if B ∧ₐ M ≃ 0 implies M ≃ 0 for every A-module M (our own).

**Problem.** For a faithful G-Galois extension A → B, A-modules are the same as B-modules with a homotopy-coherent semilinear G-action. In symbols, Mod(A) is the homotopy fixed points of G acting on Mod(B).

**How the definition helps.** Faithfulness makes extension to B detect equivalences, which is what descent needs (our own). Mathew's descendability theorem then gives module descent, and the Galois equivalences turn its diagram into the G-action diagram (our own). Cochains on BC₂ over 𝔽₂ fail: their Tate module is nonzero but becomes zero over 𝔽₂ (our own).

**Paper or page:** [Endotrivial modules for cyclic p-groups and generalized quaternion groups via Galois descent](https://arxiv.org/abs/2107.06308v2), [Endotrivial modules for cyclic p-groups and generalized quaternion groups via Galois descent](https://arxiv.org/abs/2107.06308v2), [Endotrivial modules for cyclic p-groups and generalized quaternion groups via Galois descent](https://arxiv.org/abs/2107.06308v2), [The inverse limit topology and profinite descent on Picard groups in K(n)-local homotopy theory](https://arxiv.org/abs/2309.05039v3). It says: “If f : R → S is a faithful G-Galois extension of 𝔼<sub>∞</sub>-rings, then we have a natural equivalence of ∞-categories Mod(R) ≃ Mod(S)<sup>hG</sup>.”

**Sources:**

- [John Rognes, Galois extensions of structured ring spectra. Stably dualizable groups, Memoirs of the American Mathematical Society 192 (2008), no. 898](https://doi.org/10.1090/memo/0898)
- [Akhil Mathew, The Galois group of a stable homotopy theory, Advances in Mathematics 291 (2016) 403–541](https://doi.org/10.1016/j.aim.2015.12.017)

### Lubin–Tate spectra defined by a moduli problem carry the Morava stabilizer action by construction

**Remember:** For a finite-height formal group Γ over a perfect field k of characteristic p, the Lubin–Tate spectrum E(k, Γ) is the E∞-ring classifying oriented deformations of Γ.

*True by definition. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55N22, 14L05. arXiv math.AT, math.AG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let Γ be a formal group of finite height over a perfect field k of characteristic p. Lurie defines the Lubin–Tate spectrum E(k, Γ) by a moduli problem: it is the E∞-ring (commutative ring spectrum) that classifies oriented deformations of Γ, that is, deformations of Γ over E∞-rings together with an identification of the deformation with the formal group that the ring spectrum itself carries. The older definition makes a cohomology theory from the Lubin–Tate ring by Landweber’s exact functor theorem.

**Problem.** The assignment (k, Γ) ↦ E(k, Γ) is a functor from pairs (k, Γ) to E∞-rings, and the formal group over π₀E(k, Γ) is the universal deformation of Γ. So the automorphism group of the pair (k, Γ) acts on E(k, Γ) by maps of E∞-rings; for the Honda formal group over a finite field this is the extended Morava stabilizer group.

**How the definition helps.** A ring defined by a moduli problem about (k, Γ) depends on (k, Γ) as a functor by its universal property, so the group action needs no separate construction (our own summary of Lurie). The work moves into the construction itself: Lurie first builds the spectral deformation ring of Γ and then its orientation classifier, and he must show that the result is even periodic with π₀ the Lubin–Tate ring. With the Landweber definition, the E∞ structure and the action are the Goerss–Hopkins–Miller theorem, which is proved by obstruction theory.

**nLab:** [Goerss-Hopkins-Miller theorem](https://ncatlab.org/nlab/show/Goerss-Hopkins-Miller+theorem). It says: “the corresponding formal group law over π₀E<sub>k,Γ</sub> is the universal deformation of (k,Γ)”

**Sources:**

- [Paul G. Goerss and Michael J. Hopkins, Moduli spaces of commutative ring spectra, in Structured Ring Spectra, London Mathematical Society Lecture Note Series 315, Cambridge University Press (2004) 151–200](https://doi.org/10.1017/CBO9780511529955.009)
- [Jacob Lurie, Elliptic Cohomology II: Orientations (2018 preprint)](https://www.math.ias.edu/~lurie/papers/Elliptic-II.pdf)

### Nullstellensatzian rings are the algebraically closed fields, and the same test finds the Lubin–Tate theories

**Remember:** A non-terminal object A is Nullstellensatzian if every non-terminal compact object B under A has a map B → A under A.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55N22, 13B25. arXiv math.AT, math.AC. Level 4: research. Mechanism: Test Against Probes.

**Definition.** An object of a category is compact if maps out of it commute with filtered colimits. For commutative algebras over a ring A, the compact objects are the finitely presented algebras A\[x₁, …, xₙ\]/(f₁, …, fₘ). An object A that is not terminal is Nullstellensatzian if every compact object B under A that is not terminal has a map B → A under A (Burklund, Schlank and Yuan). For commutative rings the terminal object is the zero ring.

**Problem.** A nonzero commutative ring is Nullstellensatzian exactly when it is an algebraically closed field. Chromatic Nullstellensatz (Burklund, Schlank and Yuan): fix a prime p and a height n ≥ 1. A commutative ring spectrum (E∞-ring) that is local for the telescope T(n) is Nullstellensatzian among such ring spectra exactly when it is the Lubin–Tate theory E(L) of an algebraically closed field L of characteristic p, built from the universal deformation of a formal group of height n over L.

**How the definition helps.** For rings the proof is short (our own). An algebraically closed field passes by Hilbert's Nullstellensatz. Conversely, if A passes and a ≠ 0, a map A/(a) → A under A would send a to 0 and to a, so A/(a) = 0 and a is a unit. For monic f of degree at least 1, A\[x\]/(f) is nonzero, so it maps to A and f has a root. The definition needs no polynomials, so it makes sense for ring spectra. The work is the proof that E(L) passes and nothing else does.

**Paper or page:** [The Chromatic Nullstellensatz](https://arxiv.org/abs/2207.09929). It says: “We show that Lubin–Tate theories attached to algebraically closed fields are characterized among T(n)-local 𝔼<sub>∞</sub>-rings as those that satisfy an analogue of Hilbert's Nullstellensatz.”

**Sources:**

- [R. Burklund, T. M. Schlank and A. Yuan, The Chromatic Nullstellensatz, arXiv:2207.09929 (2022)](https://arxiv.org/abs/2207.09929)

### Picard spectra let Galois descent compute Picard groups of ring spectra

**Remember:** For an E∞ ring A, the Picard spectrum pic(A) is the connective spectrum of invertible A-modules and their equivalences under tensor product.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55P42. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For an E∞ ring A, the Picard spectrum pic(A) is the connective spectrum of invertible A-modules and their equivalences, added by tensor product (our own). Its group π₀ is the Picard group Pic(A) of invertible A-modules up to equivalence (our own).

**Problem.** For a faithful finite G-Galois extension A → B, pic(A) is the connective cover of pic(B)ʰᴳ. Under strong convergence, its homotopy fixed-point spectral sequence from Hˢ(G; πₜpic(B)) computes Pic(A) in total degree zero.

**How the definition helps.** Galois descent gives Mod(A) ≃ Mod(B)ʰᴳ, and pic preserves limits of symmetric monoidal ∞-categories, so pic(A) is the connective cover of pic(B)ʰᴳ (our own). The homotopy fixed-point spectral sequence of this limit then computes Pic(A) in total degree zero. For KO → KU this gives Pic(KO) ≅ ℤ/8 (our own summary of Mathew and Stojanoska).

**Paper or page:** [The inverse limit topology and profinite descent on Picard groups in K(n)-local homotopy theory](https://arxiv.org/abs/2309.05039v3). It says: “If A → B is a faithful G-Galois extension of 𝔼<sub>∞</sub>-ring spectra, then there is a natural equivalence of symmetric monoidal ∞-categories: Mod(A) ≃ (Mod(B))<sup>hG</sup>”

**Sources:**

- [Akhil Mathew and Vesna Stojanoska, The Picard group of topological modular forms via descent theory, Geometry &amp; Topology 20 (2016) 3133–3217](https://doi.org/10.2140/gt.2016.20.3133)

### Principal bundles give Galois extensions of cochain ring spectra

**Remember:** For a finite group Γ acting on a commutative A-algebra B in spectra, B is Γ-Galois over A if A → BʰΓ is an equivalence and B ∧ₐ B splits into Γ copies of B.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55R20. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let a finite group Γ act on a commutative A-algebra B in spectra. B is Γ-Galois over A if A → BʰΓ is an equivalence and B ∧ₐ B splits as Γ copies of B (our own). The map to the copy for g multiplies the first factor by g applied to the second (our own).

**Problem.** Let P → X be a principal Γ-bundle, with Γ finite, X path-connected, and π₁(X) acting nilpotently on k\[Γ\], the homology of the fibre. Then the map of cochain rings F(X₊, k) → F(P₊, k) is a Γ-Galois extension.

**How the definition helps.** Both conditions concern spectra, so a covering space supplies them even when cohomology rings are not Galois (our own). Γ acts freely on P over X, giving the fixed points, and P ×<sub>X</sub> P is Γ copies of P, giving the product. The Eilenberg–Moore theorem, which needs the nilpotence hypothesis, turns that fibre product into a smash product of cochains (our own).

**Paper or page:** [Endotrivial modules for cyclic p-groups and generalized quaternion groups via Galois descent](https://arxiv.org/abs/2107.06308v2). It says: “Let Γ be a finite discrete group, and P → X a principal Γ-bundle. Suppose that X is path-connected and π<sub>1</sub>(X) acts nilpotently on H\_\*(Γ;k). Then the map of cochain k-algebras F(X\_+,k) → F(P\_+,k) is a Γ-Galois extension.”

**Sources:**

- [John Rognes, Galois extensions of structured ring spectra. Stably dualizable groups, Memoirs of the American Mathematical Society 192 (2008), no. 898](https://doi.org/10.1090/memo/0898)

### Profinite Galois extensions make Morava E-theory Galois over the K(n)-local sphere

**Remember:** A K(n)-local profinite G-Galois extension of A is the K(n)-localized colimit of a compatible system of faithful G/U-Galois extensions over open normal subgroups U.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55P60. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A K(n)-local profinite G-Galois extension of A is a compatible system of faithful G/U-Galois extensions of A, one for each open normal subgroup U (our own). Its target B is the K(n)-localization of their colimit (our own).

**Problem.** The unit map from the K(n)-local sphere to Morava E-theory Eₙ is a K(n)-local profinite Galois extension. The group is the Morava stabilizer group 𝔾ₙ, acting by the Goerss–Hopkins–Miller action.

**How the definition helps.** The definition makes the Devinatz–Hopkins fixed-point spectra the finite stages of one Galois extension, so their results become a single statement (our own). The work is the Devinatz–Hopkins construction of homotopy fixed points of Eₙ for closed subgroups of 𝔾ₙ. It also needs their proof that the fixed points of all of 𝔾ₙ form the K(n)-local sphere.

**Paper or page:** [Picard and Brauer groups of K(n)-local spectra via profinite Galois descent](https://arxiv.org/abs/2306.05393v2). It says: “The unit L<sub>K(h)</sub> 𝕊 → E<sub>h</sub> is a K(h)-local profinite Galois extension for the Goerss-Hopkins-Miller action of 𝔾<sub>h</sub>.”

**Sources:**

- [Ethan S. Devinatz and Michael J. Hopkins, Homotopy fixed point spectra for closed subgroups of the Morava stabilizer groups, Topology 43 (2004) 1–47](https://doi.org/10.1016/S0040-9383(03)00029-6)
- [John Rognes, Galois extensions of structured ring spectra. Stably dualizable groups, Memoirs of the American Mathematical Society 192 (2008), no. 898](https://doi.org/10.1090/memo/0898)

### Ring spectra let one compact generator make a stable category modules

**Remember:** An object P of a stable model category is a compact generator if \[P, −\] preserves coproducts and \[ΣⁿP, X\] = 0 for all n ∈ ℤ implies X ≃ 0.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55U35, 18G80. arXiv math.AT, math.CT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An object P of a stable model category is a compact generator if \[P, −\] on the homotopy category preserves arbitrary coproducts (our own). It must also detect zero: X ≃ 0 whenever \[ΣⁿP, X\] = 0 for all integers n (our own). Its self-maps in all degrees form a ring spectrum End(P) (our own).

**Problem.** Let a stable model category be simplicial, cofibrantly generated and proper, with one compact generator P. Then it is Quillen equivalent to the category of modules over the ring spectrum End(P) (Schwede–Shipley).

**How the definition helps.** Ring spectra let End(P) have homotopy in every degree, so mapping out of P lands in End(P)-modules with no condition on those degrees (our own). Rickard's Morita theory for rings instead needs a tilting complex, whose self-maps lie only in degree zero. The work went into Schwede and Shipley's construction of mapping spectra in a model category.

**nLab:** [stable model category](https://ncatlab.org/nlab/show/stable+model+category), [derived Morita equivalence](https://ncatlab.org/nlab/show/derived+Morita+equivalence). It says: “there is just one compact generator P ∈ 𝒞, then there is a one-object Sp-enriched category, hence an A-infinity algebra A, which is the endomorphisms A ≃ End\_𝒞(P), and the stable model category is its category of modules”

**Sources:**

- [Stefan Schwede and Brooke Shipley, Stable model categories are categories of modules, Topology 42 (2003) 103–153](https://doi.org/10.1016/S0040-9383(02)00006-X)

### Rognes's Galois extensions make KO → KU a Galois extension

**Remember:** For a finite group G acting on a commutative A-algebra B in spectra, B is G-Galois over A if A → Bʰᴳ is an equivalence and B ∧ₐ B splits into G copies of B.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55N15. arXiv math.AT, math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let a finite group G act on a commutative A-algebra B in spectra. B is G-Galois over A if A → Bʰᴳ is an equivalence and B ∧ₐ B splits as G copies of B (our own). The map to the copy for g multiplies the first factor by g applied to the second (our own).

**Problem.** Complex conjugation makes complex K-theory KU a C₂-Galois extension of real K-theory KO. This holds although π∗KO → π∗KU is not a Galois extension of graded rings.

**How the definition helps.** The definition asks for equivalences of spectra, so it can hold when the map of homotopy rings is far from Galois. A Galois extension of rings is injective, but the Hopf class η in π₁KO maps to zero in π₁KU (our own). The fixed points are KU<sup>hC₂</sup> ≃ KO, and the product condition follows from Wood's theorem KO ∧ Cη ≃ KU (our own summary of Rognes).

**Wikipedia:** [G-spectrum](https://en.wikipedia.org/wiki/G-spectrum). It says: “Example: KO → KU is a ℤ./2-Galois extension.”

**Sources:**

- [John Rognes, Galois extensions of structured ring spectra. Stably dualizable groups, Memoirs of the American Mathematical Society 192 (2008), no. 898](https://doi.org/10.1090/memo/0898)

### Square-zero extensions defined by derivations make every Postnikov stage one

**Remember:** For an E∞-ring A and A-module M, a square-zero extension of A by M is the pullback of a derivation A → A ⊕ ΣM along the zero derivation.

*Makes the theorem clean to state or prove.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 14A30, 13D10. arXiv math.AT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For an E∞-ring A (a commutative ring spectrum) and an A-module M, a derivation from A to M is a ring map A → A ⊕ M that splits the projection from the trivial square-zero extension A ⊕ M. A square-zero extension of A by M is the pullback of a derivation A → A ⊕ ΣM along the zero derivation. The classical definition, a surjection whose kernel I has I² = 0, cannot be stated for ring spectra.

**Problem.** For a connective E∞-ring A, each stage τ<sub>≤n+1</sub>A → τ<sub>≤n</sub>A of the Postnikov tower is a square-zero extension of τ<sub>≤n</sub>A by the module Σ<sup>n+1</sup>π<sub>n+1</sub>A.

**How the definition helps.** The definition by derivations uses only ring maps and pullbacks, so it makes sense for ring spectra and the theorem can be stated (our own). The proof is real work, due to Kriz and Basterra and given in Lurie’s Higher Algebra, Section 7.4.1. Its use is this: a derivation is a map out of the cotangent complex, so moving up the tower is a linear problem at each stage.

**nLab:** [E-infinity-ring](https://ncatlab.org/nlab/show/E-infinity-ring). It says: “The Postnikov tower of a connective E-infinity-ring is a sequence of square-zero extensions”

**Sources:**

- [Maria Basterra, André–Quillen cohomology of commutative S-algebras, Journal of Pure and Applied Algebra 144 (1999) 111–143](https://doi.org/10.1016/S0022-4049(98)00051-6)
- [Jacob Lurie, Higher Algebra (2017 preprint)](https://www.math.ias.edu/~lurie/papers/HA.pdf)

### The even filtration is the Postnikov filtration for even rings and the Adams–Novikov filtration for the sphere

**Remember:** The nth step of the even filtration of an E∞-ring A is the limit of ≥2n Postnikov covers of B over all E∞-ring maps A → B with zero odd homotopy groups.

*True by definition. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 19D55, 55T15. arXiv math.AT, math.KT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A commutative ring spectrum A, or E∞-ring, has a homotopy group πₖ(A) for each integer k. It is even if πₖ(A) = 0 for all odd k. Complex bordism MU is even, and so is every commutative ring. The sphere spectrum 𝕊 is not, since π₁(𝕊) = ℤ/2. For a spectrum B let P(n, B) be its Postnikov cover that keeps the homotopy groups in degrees 2n and above. The even filtration of A has as its nth step filⁿ(A) the limit of P(n, B) over all maps of commutative ring spectra A → B with B even (Hahn, Raksit and Wilson).

**Problem.** If A is even, filⁿ(A) = P(n, A). For the sphere, filⁿ(𝕊) is the limit of P(n, −) over the cosimplicial diagram MU, MU ⊗ MU, …, and its spectral sequence is the Adams–Novikov spectral sequence, reindexed. For a p-quasisyntomic commutative ring R, the p-complete even filtration on THH(R) is the motivic filtration of Bhatt, Morrow and Scholze (Hahn, Raksit and Wilson).

**How the definition helps.** If A is even, the identity of A is an initial object of the diagram, so the limit is P(n, A) with no proof. The other cases reduce to this by descent along evenly faithfully flat maps A → B: the filtration of A is the limit of the filtrations of the tensor powers of B over A. The map 𝕊 → MU is such a map, and all tensor powers of MU are even. The work is this descent theorem.

**Paper or page:** [A motivic filtration on the topological cyclic homology of commutative ring spectra](https://arxiv.org/abs/2206.11208). It says: “We give an alternate construction of these filtrations that applies also when R is a well-behaved commutative ring spectrum; for example, we can take R to be 𝕊, MU, ku, ko, or tmf.”

**Sources:**

- [J. Hahn, A. Raksit and D. Wilson, A motivic filtration on the topological cyclic homology of commutative ring spectra, arXiv:2206.11208 (2022)](https://arxiv.org/abs/2206.11208)

### Thom spectra as colimits make n-fold loop maps give Eₙ ring spectra

**Remember:** The Thom spectrum Mf of a map f: X → BGL₁(S) from a space X to the classifying space for sphere lines is the colimit over X of the sphere lines f classifies.

*True by definition.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55R25, 55N22. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let BGL₁(S) be the classifying space for sphere lines, the S-modules equivalent to the sphere spectrum S (our own). The Thom spectrum Mf of a map f from a space X to BGL₁(S) is the colimit over X of the sphere lines that f classifies (our own).

**Problem.** If f is a map of n-fold loop spaces, then Mf is an Eₙ ring spectrum, and infinite loop maps give E∞ ring spectra. In particular MO, MSO, MSpin, MString and MU are E∞ ring spectra.

**How the definition helps.** Smash products commute with colimits, so the Thom spectrum of a product of maps is the smash product of the Thom spectra (our own). So the Thom functor from spaces over BGL₁(S) is symmetric monoidal, and such a functor carries Eₙ algebras to Eₙ algebras (our own outline). An n-fold loop map is an Eₙ algebra over BGL₁(S), so Mf is an Eₙ ring (our own). With the classical definition by Thom spaces, Lewis needed a long point-set construction for the E∞ structure (our own).

**nLab:** [Thom spectrum](https://ncatlab.org/nlab/show/Thom+spectrum). It says: “the sufficient condition for a Thom spectrum of an ∞-module bundle (as above) to have an E-∞ ring structure is that it arises as the (∞,1)-colimit of a homomorphism of E-∞ spaces B → A Line (ABG 10, prop.6.21)”

**Sources:**

- [Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins and Charles Rezk, An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology, Journal of Topology 7 (2014) 869–893](https://doi.org/10.1112/jtopol/jtt035)
- [Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins and Charles Rezk, Units of ring spectra, orientations, and Thom spectra via rigid infinite loop space theory, Journal of Topology 7 (2014) 1077–1117](https://doi.org/10.1112/jtopol/jtu009)

### Thom spectrum models make THH of perfectoid rings polynomial

**Remember:** The topological Hochschild homology THH(A) of an associative ring spectrum A is the realization of the cyclic bar construction, smashing n+1 copies of A in degree n.

*True by definition. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 19D55, 14F30. arXiv math.AT, math.KT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The topological Hochschild homology THH(A) of an associative ring spectrum A is the realization of the cyclic bar construction (our own). In degree n, this construction has n+1 copies of A smashed around a circle (our own).

**Problem.** For every perfectoid ring R, a class of p-complete rings that includes 𝔽ₚ, the p-completed THH(HR) is HR smashed with ΩS³₊. So its homotopy ring is the polynomial ring R\[u\] with u in degree 2, which is Bökstedt's theorem when R = 𝔽ₚ.

**How the definition helps.** When A is the Thom spectrum of a loop map, THH(A) is again a Thom spectrum, over a free loop space (our own). Writing HR as such a Thom spectrum reduces THH(HR) to HR smashed with ΩS³₊ (our own outline). The homology of ΩS³ is polynomial on one class of degree 2, which gives R\[u\]. Bökstedt's original proof for 𝔽ₚ needed a hard spectral sequence computation with Dyer–Lashof operations (our own).

**Wikipedia:** [Topological Hochschild homology](https://en.wikipedia.org/wiki/Topological_Hochschild_homology). It says: “In contrast, the Topological Hochschild Homology ring has the isomorphism THH\_\*(𝔽<sub>p</sub>) = 𝔽<sub>p</sub>\[u\] giving a less pathological theory.”

**Paper or page:** [Perfectoid rings as Thom spectra](https://arxiv.org/abs/2003.08697v2), [Perfectoid rings as Thom spectra](https://arxiv.org/abs/2003.08697v2), [Perfectoid rings as Thom spectra](https://arxiv.org/abs/2003.08697v2). It says: “The (absolute) topological Hochschild homology THH(H R)<sub>p</sub><sup>∧</sup> ≃ H R ⊗ Ω S³ as 𝔼₁-ring spectra.”

**Sources:**

- [Andrew J. Blumberg, Ralph L. Cohen and Christian Schlichtkrull, Topological Hochschild homology of Thom spectra and the free loop space, Geometry &amp; Topology 14 (2010) 1165–1242](https://doi.org/10.2140/gt.2010.14.1165)

### Twisted spectra over a connected space are modules over a Thom spectrum

**Remember:** For a twist σ: B → BPic(S) classifying a bundle of ∞-categories of spectra over B, a σ-twisted spectrum is a section of that bundle.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P43 (Spectra with additional structure (E<sub>∞</sub>, A<sub>∞</sub>, ring spectra, etc.)), 55R70. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A twist on B is a map σ from B to BPic(S), the delooping of the space Pic(S) of invertible spectra (our own). A σ-twisted spectrum is a section of the bundle of ∞-categories of spectra that σ classifies (our own).

**Problem.** For a connected space B with a twist σ, σ-twisted spectra on B are the modules over the Thom spectrum of Ωσ. For the trivial twist, spectra parametrized over B are modules over the spherical group ring Σ∞₊ΩB.

**How the definition helps.** For connected B, the twisted spectrum induced from a point generates, so Morita theory makes twisted spectra modules over its endomorphism ring (our own outline). That endomorphism ring is the Thom spectrum of the loop map Ωσ from ΩB to Pic(S) (our own). For the trivial twist this ring is Σ∞₊ΩB (our own).

**Paper or page:** [Twisted Spectra Revisited](https://arxiv.org/abs/2312.07403v2). It says: “Let B be a connected space and consider a haunt σ : B → BPic(𝕊). Then, there is a natural equivalence TwSp(B,σ) ≃ Mod<sub>Th(Ω σ)</sub> of ∞-categories.”

**Sources:**

- [Matthew Ando, Andrew J. Blumberg, David Gepner, Michael J. Hopkins and Charles Rezk, An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology, Journal of Topology 7 (2014) 869–893](https://doi.org/10.1112/jtopol/jtt035)

### Cofinal completion changes only components

**Remember:** An inclusion A ⊆ B of E∞-monoids onto a union of components is cofinal if for every b ∈ π₀B there exists c ∈ π₀B with b + c ∈ π₀A.

*Makes the theorem clean to state or prove.* MSC 55P48 (Loop space machines and operads in algebraic topology), 19D23. arXiv math.KT, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An inclusion A ⊆ B of E∞-monoids onto a union of components is cofinal if every component of B can be added into A (our own). That is, for each b ∈ π₀B some c ∈ π₀B has b + c ∈ π₀A (our own).

**Problem.** After group completion, which universally adds inverses, a cofinal inclusion gives an injection on components and isomorphisms on all higher homotopy groups.

**How the definition helps.** Each component of B lands in A after adding something, so group completion adds no new homotopy above degree zero (our own). Lehner's cofinality theorem proves this. For example, free modules are cofinal among finitely generated projective modules, since each projective is a summand of a free one (our own).

**Paper or page:** [Group completion via the action ∞-category](https://arxiv.org/abs/2405.12118). It says: “is injective in degree 0 and an isomorphism for i &gt; 0.”

**Sources:**

- [Georg Lehner, Group completion via the action ∞-category](https://arxiv.org/abs/2405.12118)

### Group-like fixed points recognize equivariant V-fold loop spaces

**Remember:** For a finite group G and real G-representation V, an 𝔼ᵥ-algebra A is group-like at H with dim Vᴴ ≥ 1 when π₀(Aᴴ) is a group.

*Makes the theorem clean to state or prove.* MSC 55P48 (Loop space machines and operads in algebraic topology), 55P91. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite group G and a real G-representation V, an 𝔼ᵥ-algebra is a G-space with multiplications given by embeddings of V-framed G-disks. When dim Vᴴ ≥ 1 its fixed points Aᴴ inherit a multiplication, and A is group-like at H if π₀(Aᴴ) is then a group (our own). A V-fold loop space is the space of based maps from the one-point compactification Sⱽ of V to a based G-space (our own).

**Problem.** An 𝔼ᵥ-algebra A is equivalent to a V-fold loop space exactly when Aᴴ is group-like for every subgroup H with dim Vᴴ ≥ 1. This holds for every V; earlier results needed a trivial summand in V.

**How the definition helps.** A loop space is group-like in each direction it can loop, so a V-fold loop space has group-like Aᴴ exactly where Vᴴ is nonzero (our own). Where Vᴴ is zero, Aᴴ has no multiplication and no condition is asked (our own). The hard part is the equivariant approximation theorem for all V and all based G-spaces.

**Paper or page:** [A genuine equivariant recognition principle for finite groups](https://arxiv.org/abs/2508.04421). It says: “We prove that an 𝔼ᵥ-algebra is equivalent to a V-fold loop space if and only if Aᴴ is group-like for all H such that dim Vᴴ ≥ 1. This generalizes a result by Guillou and May”

**Sources:**

- [Branko Juran, A genuine equivariant recognition principle for finite groups, arXiv:2508.04421 (2025)](https://arxiv.org/abs/2508.04421)
- [Bertrand Guillou, J. Peter May, Equivariant iterated loop space theory and permutative G-categories, Algebr. Geom. Topol. 17 (2017) 3259–3339](https://doi.org/10.2140/agt.2017.17.3259)

### Stable automorphisms recover completion loops

**Remember:** The action category of an Eₙ-monoid has its points as objects, and arrows from x to y are multipliers k with a path from kx to y and higher homotopies.

*Makes the theorem clean to state or prove.* MSC 55P48 (Loop space machines and operads in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** An Eₙ-monoid is a space with multiplications parametrized by configurations of little n-cubes. Its action category has the points as objects. An arrow from x to y is a multiplier k with a path from kx to y, with higher homotopies kept.

**Problem.** Let X be an Eₙ-monoid with n ≥ 2, and let Xᵍᵖ be its group completion. Then the loop space ΩXᵍᵖ is the colimit, in E₁-groups, of the automorphism groups Aut(x) over the action category.

**How the definition helps.** Each arrow compares a loop at x with one at y: multiply by k, then transport along the path (our own). Lehner's theorem identifies the universal group built from these comparisons with ΩXᵍᵖ.

**Paper or page:** [Group completion via the action ∞-category](https://arxiv.org/abs/2405.12118). It says: “There is a natural equivalence of E₁-groups ΩXᵍᵖ ≃ colimₓ∈𝐄𝐗 Aut(x) where the colimit is taken in the ∞-category of E₁-groups.”

**Sources:**

- [Georg Lehner, Group completion via the action ∞-category](https://arxiv.org/abs/2405.12118)

### Transfer systems classify N∞ operads up to homotopy

**Remember:** A transfer system on a finite group G is a conjugation-invariant partial order ≼ on subgroups refining ⊆ such that K ≼ H and L ≤ H imply K ∩ L ≼ L.

*Makes the theorem clean to state or prove.* MSC 55P48 (Loop space machines and operads in algebraic topology), 55P91. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A transfer system on a finite group G is a partial order ≼ on its subgroups, read as allowed transfers (our own). It refines inclusion, is conjugation invariant, and is closed under restriction: K ≼ H and L ≤ H give K ∩ L ≼ L (our own).

**Problem.** The homotopy category of G-N∞ operads is equivalent to the lattice of transfer systems on G. An N∞ operad encodes a commutative multiplication with a chosen set of equivariant norm maps (our own).

**How the definition helps.** Up to homotopy an N∞ operad is determined by which norms its algebras have, and a transfer system records exactly those norms (our own). Blumberg and Hill set up this comparison. The hard part, that every transfer system comes from an operad, is due to Rubin and to others (our own).

**Paper or page:** [Transfer systems for rank two elementary Abelian groups: characteristic functions and matchstick games](https://arxiv.org/abs/2310.13835). It says: “There is a functor from the category of G-N∞ operads to (the category induced by) the lattice Tr(G) that induces an equivalence between the homotopy category of G-N∞ operads and Tr(G).”

**Sources:**

- [Linus Bao, Christy Hazel, Tia Karkos, Alice Kessler, Austin Nicolas, Kyle Ormsby, Jeremie Park, Cait Schleff, Scotty Tilton, Transfer systems for rank two elementary abelian groups: characteristic functions and matchstick games, Tunisian J. Math. 7 (2025) 167–191, arXiv:2310.13835](https://doi.org/10.2140/tunis.2025.7.167)
- [Andrew J. Blumberg, Michael A. Hill, Operadic multiplications in equivariant spectra, norms, and transfers, Adv. Math. 285 (2015) 658–708](https://doi.org/10.1016/j.aim.2015.07.013)

### Complex K-theory cannot see the mod p Eilenberg–MacLane spectrum, so L₁ kills its modules

**Remember:** The KU-localization X → L₁X is the universal map to a spectrum receiving no nonzero map from any KU-acyclic spectrum, where Y is KU-acyclic if KU ⊗ Y = 0.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P60 (Localization and completion in homotopy theory), 55N22, 55N15. arXiv math.AT, math.KT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A spectrum X is acyclic for complex K-theory KU if KU ⊗ X = 0. The localization L₁ kills exactly the acyclic spectra: X → L₁X is the universal map to a spectrum that receives no nonzero map from an acyclic one, and L₁X = 0 exactly when X is acyclic.

**Problem.** The Eilenberg–MacLane spectrum H𝔽ₚ is acyclic for KU. So L₁ sends every module over H𝔽ₚ to zero, and L₁Hℤ = Hℚ.

**How the definition helps.** The definition of L₁ reduces the claim to the one equation KU ⊗ H𝔽ₚ = 0, but the definition does not prove it. A formal group law is a power series F(x, y) that behaves like addition, and each complex-oriented ring spectrum carries one. The ring spectrum KU ⊗ H𝔽ₚ carries two that are isomorphic: the multiplicative law x + y + uxy from KU, with u the invertible Bott class, and the additive law x + y from H𝔽ₚ. The ring is an 𝔽ₚ-algebra, so the p-series, the sum of p copies of x, is 0 for the additive law and u<sup>p−1</sup>xᵖ for the multiplicative law. An isomorphism of formal group laws matches the p-series, so u<sup>p−1</sup> = 0, and the ring is zero because u is a unit (our own argument, which is standard). A module M over H𝔽ₚ is a retract of H𝔽ₚ ⊗ M, so KU ⊗ M = 0 as well (our own). The fiber of Hℤ → Hℚ is a shift of H(ℚ/ℤ), a colimit of spectra Hℤ/pⁿ built from H𝔽ₚ by extensions. L₁ commutes with colimits, so it kills this fiber, and Hℚ is already local (our own).

**Paper or page:** [Hyperdescent and étale K-theory](https://arxiv.org/abs/1905.06611). It says: “L₁ annihilates the thick subcategory of Sp generated by 𝔽ₚ-modules”

**Sources:**

- [D. Clausen and A. Mathew, Hyperdescent and étale K-theory, Inventiones Mathematicae 225 (2021) 981–1076](https://doi.org/10.1007/s00222-021-01043-3)
- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Defining invertibility with the K(n)-local smash product gives an algebraic test

**Remember:** A K(n)-local spectrum X is invertible if some K(n)-local spectrum Y satisfies L(X ∧ Y) ≃ L(S) for K(n)-localization L.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P60 (Localization and completion in homotopy theory), 55P42. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a prime p and a height n, and let L be localization at the Morava K-theory K(n). A K(n)-local spectrum X is invertible if some K(n)-local spectrum Y has L(X ∧ Y) ≃ L(S), the K(n)-local sphere (our own).

**Problem.** A K(n)-local spectrum X is invertible exactly when its completed Morava E-theory is an invertible graded module over Eₙ\*. That theory is the homotopy of the K(n)-localization of Eₙ ∧ X.

**How the definition helps.** The definition uses the K(n)-local smash product, the product that completed Morava E-theory sees, so invertibility can be tested in E-theory (our own). The Hopkins–Mahowald–Sadofsky criterion shows the test works in both directions (our own).

**Paper or page:** [Exotic Picard groups and chromatic vanishing via the Gross-Hopkins duality](https://arxiv.org/abs/2203.09455), [Exotic Picard groups and chromatic vanishing via the Gross-Hopkins duality](https://arxiv.org/abs/2203.09455). It says: “The followings are equivalent: X ∈ Sp<sub>K</sub>(h) is invertible. (Eₕ)\*(X) is an invertible graded (Eₕ)\*-module.”

**Sources:**

- [M. J. Hopkins, M. Mahowald and H. Sadofsky, Constructions of elements in Picard groups, Contemporary Mathematics 158 (1994) 89–126](https://doi.org/10.1090/conm/158/01454)

### Defining local objects as those that cannot tell X × 𝔸¹ from X makes the projections equivalences

**Remember:** In a simplicial model category, left Bousfield localization at S keeps cofibrations and inverts f if Map(f, W) is an equivalence for fibrant W whose Map(s, W) are weak equivalences.

*True by definition.* MSC 55P60 (Localization and completion in homotopy theory), 18N40, 14F42. arXiv math.AT, math.AG. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let M be a simplicial model category and S a set of maps between cofibrant objects. A fibrant object W is S-local if, for each s: A → B in S, the map of mapping spaces Map(B, W) → Map(A, W) is a weak equivalence. A map f is an S-local equivalence if Map(f, W) is a weak equivalence for every S-local W, after cofibrant replacement. The left Bousfield localization of M at S has the same cofibrations as M, and its weak equivalences are the S-local equivalences.

**Problem.** Over a field k, localize simplicial presheaves on smooth k-schemes, with Nisnevich local weak equivalences, at the projections X × 𝔸¹ → X for all smooth X. Then each projection, and so each 𝔸ⁿ → Spec k, is an isomorphism in the new homotopy category. Every left Quillen functor out of the old model category that sends these projections to weak equivalences factors through the new one. The local objects are the fibrant F with F(X) → F(X × 𝔸¹) a weak equivalence for every smooth X.

**How the definition helps.** The S-local objects are defined as those that cannot tell A from B, so each map in S is an S-local equivalence by definition (our own). By the Yoneda lemma, Map(h<sub>X</sub>, F) is F(X) for fibrant F, which turns the local condition into F(X) ≃ F(X × 𝔸¹) (our own). For the factorization, a left Quillen functor that inverts S has a right adjoint that sends fibrant objects to S-local ones (our own). The work is the existence of the model structure, in particular the factorization axiom. It holds when M is left proper and cellular or combinatorial and S is a set (Hirschhorn; Smith).

**Wikipedia:** [A¹ homotopy theory](https://en.wikipedia.org/wiki/A%C2%B9_homotopy_theory), [Bousfield localization](https://en.wikipedia.org/wiki/Bousfield_localization). It says: “Note that by construction, for any X in Sm/S, there is an isomorphism X ×<sub>S</sub> 𝔸¹<sub>S</sub> ≅ X, in the homotopy category.”

**Sources:**

- [P. S. Hirschhorn, Model Categories and Their Localizations, Mathematical Surveys and Monographs 99, AMS, 2003](https://doi.org/10.1090/surv/099)
- [F. Morel and V. Voevodsky, 𝔸¹-homotopy theory of schemes, Publ. Math. IHÉS 90 (1999), 45–143](https://doi.org/10.1007/BF02698831)

### Finite localizations are smashing because their acyclics are built from compact spectra

**Remember:** For a set A of finite spectra, Z is local if \[ΣᵏF, Z\] = 0 for all F ∈ A and k ∈ ℤ, and finite localization away from A maps each spectrum to its universal local target.

*True by definition.* MSC 55P60 (Localization and completion in homotopy theory), 55Q51. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For a set A of finite spectra, call a spectrum Z local if no suspension of a member of A maps nontrivially to Z (our own). That is, \[ΣᵏF, Z\] = 0 for all F ∈ A and integers k. Finite localization away from A sends each spectrum to its universal local target (our own).

**Problem.** Every finite localization is smashing, that is, smash product with the localized sphere, so it commutes with all homotopy colimits. In particular, finite localization away from the finite spectra on which K(0), …, K(n) vanish is smashing, where K(i) are the Morava K-theories.

**How the definition helps.** Maps out of a finite spectrum commute with infinite sums, so sums of local spectra are local (our own outline). So the localization preserves sums and hence is smashing (our own outline). Localization at a homology theory can fail this: p-completion is not smashing, and for Morava E-theory smashing is the deep Hopkins–Ravenel theorem.

**nLab:** [smashing localization](https://ncatlab.org/nlab/show/smashing+localization). It says: “finite localizations" are smashing”

**Sources:**

- [H. R. Miller, Finite localizations, Boletín de la Sociedad Matemática Mexicana 37 (1992) 383–390](http://hopf.math.purdue.edu/cgi-bin/generate?/MillerH/finite-localization)

### Generalized Moore spectra make K(n)-localization a completion of Lₙ

**Remember:** A generalized Moore spectrum of type n is a finite p-local spectrum M with Eₙ∗M ≅ Eₙ∗/J for a proper homogeneous invariant ideal J containing a power of the maximal ideal.

*Makes the theorem clean to state or prove.* MSC 55P60 (Localization and completion in homotopy theory), 55Q51. arXiv math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Fix a prime p and a height n ≥ 1, and let Eₙ be Morava E-theory. A generalized Moore spectrum of type n is a finite p-local spectrum M with Eₙ∗M ≅ Eₙ∗/J (our own). Here J is a proper homogeneous invariant ideal that contains a power of the maximal ideal (our own).

**Problem.** With Lₙ the localization at Eₙ, there is a tower of generalized Moore spectra Mⱼ of type n whose ideals intersect in zero. For every spectrum X, its K(n)-localization is the homotopy limit of LₙX ∧ Mⱼ.

**How the definition helps.** A tower of such spectra with ideals shrinking to zero makes K(n)-localization a completion of Lₙ, as p-completion is a limit of X ∧ S/pᵏ. Each LₙX ∧ Mⱼ is K(n)-local, and the map from X to the limit is a K(n)-equivalence (our own summary). The tower, with compatible multiplications, is due to Hovey and Strickland.

**Paper or page:** [The inverse limit topology and profinite descent on Picard groups in K(n)-local homotopy theory](https://arxiv.org/abs/2309.05039). It says: “Denote the Bousfield localization at the height n Morava E-theory Eₙ by Lₙ. For any spectrum X, we have a natural equivalence: L<sub>K</sub>(n)X ≃ holimⱼ(LₙX ∧ Mⱼ).”

**Sources:**

- [M. Hovey and N. P. Strickland, Morava K-theories and localisation, Memoirs of the AMS 139 (1999), no. 666](https://doi.org/10.1090/memo/0666)

### Moore spectrum localizations depend only on invertible primes and torsion

**Remember:** A Moore spectrum SA of an abelian group A is a connective spectrum with integral homology A in degree 0 only, and SA-localization inverts maps whose cofiber Y has SA ∧ Y ≃ 0.

*Makes the theorem clean to state or prove.* MSC 55P60 (Localization and completion in homotopy theory), 55P42. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A Moore spectrum SA of an abelian group A is a connective spectrum with integral homology A in degree zero and zero elsewhere (our own). Localization at SA inverts exactly the maps whose cofiber Y has SA ∧ Y ≃ 0 (our own).

**Problem.** The localizations at SA₁ and SA₂ agree exactly when the same primes are invertible in A₁ and A₂ and both or neither are torsion. So each such localization is either localization at a subring of ℚ or completion at a set of primes.

**How the definition helps.** The spectra Y with SA ∧ Y ≃ 0 are the acyclic spectra of SA, and the localization depends only on them. So two Moore spectra with the same acyclic spectra give the same localization. Bousfield showed that the acyclic spectra of SA depend only on which primes are invertible in A and on whether A is torsion. The work is that computation of acyclic spectra.

**nLab:** [Bousfield localization of spectra](https://ncatlab.org/nlab/show/Bousfield+localization+of+spectra). It says: “A₁ and A₂ have the same type of acyclicity, meaning that every prime number p is invertible in A₁ precisely if it is in A₂; A₁ is a torsion group precisely if A₂ is.”

**Sources:**

- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Enriched Lie models extend Sullivan theory to all connected spaces

**Remember:** An enriched differential graded Lie algebra over ℚ is the inverse limit of its finite-dimensional nilpotent quotients by a directed system of differential ideals.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P62 (Rational homotopy theory), 17B70. arXiv math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** An enriched differential graded Lie algebra over ℚ equals the inverse limit of its quotients by a directed system of differential ideals (our own). Each of these quotients is finite-dimensional and nilpotent (our own).

**Problem.** Every connected space has a minimal enriched Lie model unique up to isomorphism. An algebraic process connects it to the minimal Sullivan model, the standard commutative cochain algebra model of the space.

**How the definition helps.** An inverse limit of finite-dimensional nilpotent quotients can hold the completed Lie algebra that a connected space needs in degree zero, whatever its fundamental group (our own). The enriched Lie minimal-model theorem gives existence, uniqueness up to isomorphism, and the comparison with Sullivan models.

**Paper or page:** [Enriched Differential Lie Algebras in Topology](https://arxiv.org/abs/2208.12171). It says: “Each connected space has a unique minimal edgl model, and an algebraic process connects this to the minimal Sullivan model.”

**Sources:**

- [Yves Félix, Steve Halperin, Enriched Differential Lie Algebras in Topology, arXiv:2208.12171 (2022)](https://arxiv.org/abs/2208.12171)

### Away from the group order, geometric fixed points split G-spectra by subgroups

**Remember:** The geometric H-fixed points ΦᴴX of a genuine G-spectrum X are the derived H-fixed points after killing cells induced from proper subgroups of H, carrying a W(H)-action.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 19A22. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The geometric H-fixed points ΦᴴX of a genuine G-spectrum X are the derived H-fixed points after killing the cells induced from proper subgroups of H (our own). They carry an action of the Weyl group W(H), the normalizer of H in G modulo H (our own).

**Problem.** If a prime p does not divide the order of the finite group G, the functors Φᴴ together give a symmetric monoidal equivalence of homotopy categories. It goes from p-local G-spectra to the product, over conjugacy classes of subgroups H, of p-local spectra with a W(H)-action.

**How the definition helps.** Inverting the group order splits the Burnside ring into idempotents, one per conjugacy class of subgroups, and these split every p-local G-spectrum (our own). On the summand for H, Φᴴ is an equivalence onto spectra with a W(H)-action (our own).

**nLab:** [tom Dieck splitting](https://ncatlab.org/nlab/show/tom+Dieck+splitting). It says: “For G finite and for rational equivariant stable homotopy theory this becomes”

**Paper or page:** [On the KU<sub>G</sub>-local equivariant sphere](https://arxiv.org/abs/2204.03797). It says: “Let p be a prime not dividing the order of the group G. Then the collection of geometric fixed point functors, as (H) runs over conjugacy classes of subgroups, yields a symmetric monoidal equivalence of categories”

**Sources:**

- [On the KU<sub>G</sub>-local equivariant sphere, arXiv:2204.03797](https://arxiv.org/abs/2204.03797)

### Completing the Burnside ring at its augmentation ideal makes Segal's conjecture true

**Remember:** The I-adic completion of A(G), formal differences of finite G-sets, is the inverse limit of A(G)/Iⁿ for the element-count kernel I.

*Makes the theorem clean to state or prove.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 19A22, 55Q55. arXiv math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** The Burnside ring A(G) of a finite group G is the ring of formal differences of finite G-sets (our own). Its augmentation ideal I is the kernel of the map to ℤ that counts the elements of a G-set. The I-adic completion of A(G) is the inverse limit of the rings A(G)/Iⁿ.

**Problem.** Let G be a finite group, and add a disjoint base point to BG. The inverse limit over skeleta of its stable cohomotopy in degree zero is the I-adic completion of A(G) (Carlsson).

**How the definition helps.** The ideal I acts nilpotently on the stable cohomotopy of each finite skeleton of BG, so the limit sees at most the I-adic completion (our own). Carlsson's proof of the Segal conjecture shows that it sees exactly the completion (our own). For C₂, I² = 2I, so completion gives a 2-adic summand, matching Lin's calculation (our own).

**Wikipedia:** [Segal's conjecture](https://en.wikipedia.org/wiki/Segal%27s_conjecture). It says: “On the right-hand side, the hat denotes the completion of the Burnside ring with respect to its augmentation ideal.”

**Sources:**

- [G. Carlsson, Equivariant stable homotopy and Segal's Burnside ring conjecture, Annals of Mathematics 120 (1984) 189–224](https://doi.org/10.2307/2006940)
- [W. H. Lin, On conjectures of Mahowald, Segal and Sullivan, Mathematical Proceedings of the Cambridge Philosophical Society 87 (1980) 449–458](https://doi.org/10.1017/S0305004100056887)

### Equivariant suspensions give group completions

**Remember:** For a real representation V of finite G, a little V-disks algebra A is grouplike when π₀(Aᴴ) is a group for dim Vᴴ ≥ 1, and group completion maps universally to one.

*True by definition.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P48. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** Let V be a real representation of a finite group G. A little V-disks algebra A is grouplike if π₀(Aᴴ) is a group whenever dim Vᴴ ≥ 1 (our own). Group completion is the universal map to a grouplike algebra (our own).

**Problem.** For any based G-space X, the group completion of the free little V-disks algebra on X is equivalent to ΩⱽΣⱽX. Here Σⱽ smashes with the one-point compactification Sⱽ of V, and Ωⱽ takes based maps from Sⱽ.

**How the definition helps.** Both sides are the free grouplike algebra on X (our own). Freely adding operations and then inverses gives the left side this property. Juran's recognition theorem and the suspension–loop adjunction give ΩⱽΣⱽX the same universal property (our own).

**Paper or page:** [A genuine equivariant recognition principle for finite groups](https://arxiv.org/abs/2508.04421). It says: “exhibits the target as the group completion of the source.”

**Sources:**

- [Branko Juran, A genuine equivariant recognition principle for finite groups](https://arxiv.org/abs/2508.04421)

### Genuine Cₚ-spectra are Borel spectra glued to geometric fixed points through Tate

**Remember:** The Tate spectrum of a Cₚ-spectrum is the norm cofiber from homotopy orbits to homotopy fixed points, and geometric fixed points Φ are fixed points with the free part killed.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P42. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let Cₚ be the cyclic group of prime order p, acting on a spectrum X. The Tate spectrum of X is the cofibre of the norm map from homotopy orbits to homotopy fixed points (our own). The geometric fixed points Φ of a genuine Cₚ-spectrum are its fixed points after the free part is killed (our own).

**Problem.** Genuine Cₚ-spectra are equivalent to triples: a spectrum X with a Cₚ-action, a spectrum Φ, and a map from Φ to the Tate spectrum of X. The genuine fixed points are the pullback of Φ and the homotopy fixed points of X over the Tate spectrum.

**How the definition helps.** Cₚ has only two orbit types, so isotropy separation cuts a genuine spectrum into its free part and Φ (our own summary). The two parts meet in the Tate spectrum, so the gluing is one map from Φ to the Tate spectrum of X (our own summary). The work went into proving that this gluing recovers the genuine category.

**nLab:** [G-spectrum](https://ncatlab.org/nlab/show/G-spectrum). It says: “genuine G-spectra admit a simple model which amounts to specifying a spectrum E, a G-action on E, a genuine fixed point spectrum Eᴳ, and a diagram E<sub>hG</sub> → Eᴳ → Eʰᴳ.”

**Sources:**

- [T. Nikolaus and P. Scholze, On topological cyclic homology, Acta Mathematica 221 (2018) 203–409](https://doi.org/10.4310/ACTA.2018.v221.n2.a1)

### Genuine fixed points of a suspension G-spectrum split over conjugacy classes

**Remember:** A genuine G-spectrum for finite G is indexed on all representations, making representation spheres invertible, with derived G-fixed points and Weyl group W(H) = N(H)/H.

*Makes the theorem clean to state or prove.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P42. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A genuine G-spectrum, for a finite group G, is indexed on all representations, so every representation sphere is invertible (our own). This gives a transfer for every orbit G/H (our own). Its fixed point spectrum is the derived G-fixed points, and W(H) = N(H)/H is the Weyl group of H, where N(H) is its normalizer.

**Problem.** For finite G and a based G-space X, the fixed point spectrum of the suspension G-spectrum of X is a wedge over conjugacy classes of subgroups H. The summand for H is the suspension spectrum of the homotopy orbits of Xᴴ under W(H).

**How the definition helps.** Each conjugacy class of subgroups H contributes a summand through its transfer, built from Xᴴ and its residual W(H)-action (our own). The tom Dieck splitting theorem identifies that summand with the suspension spectrum of the homotopy orbits of Xᴴ under W(H).

**nLab:** [tom Dieck splitting](https://ncatlab.org/nlab/show/tom+Dieck+splitting). It says: “The tom Dieck splitting (tom Dieck 75, Lewis-May-Steinberger 86, V.11) gives an explicit description of all the wedge summands appearing in fixed point spectra of equivariant suspension spectra.”

**Sources:**

- [T. tom Dieck, Orbittypen und äquivariante Homologie II, Archiv der Mathematik 26 (1975) 650–662](https://doi.org/10.1007/BF01229795)
- [L. G. Lewis, J. P. May and M. Steinberger, Equivariant Stable Homotopy Theory, Lecture Notes in Mathematics 1213, Springer, 1986](https://doi.org/10.1007/BFb0075778)

### Genuine stable maps between representation spheres form the Burnside ring

**Remember:** The Burnside ring A(G) of a finite group G group-completes finite G-sets under disjoint union and cartesian product, with marks counting each subgroup's fixed points.

*Makes the theorem clean to state or prove.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 19A22. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The Burnside ring A(G) of a finite group G is the group completion of isomorphism classes of finite G-sets under disjoint union, with product from cartesian product (our own). A G-set is determined by its marks, the numbers of points fixed by each subgroup (our own).

**Problem.** For every finite group G, the zeroth G-equivariant stable homotopy group of the genuine sphere spectrum is isomorphic to A(G) (Segal).

**How the definition helps.** A stable self-map of the G-sphere has a degree on each fixed sphere, just as a G-set has one mark per subgroup (our own). Segal's theorem shows that these degrees satisfy exactly the relations among marks, so the group is A(G) (our own).

**nLab:** [equivariant stable cohomotopy](https://ncatlab.org/nlab/show/equivariant+stable+cohomotopy), [Burnside ring](https://ncatlab.org/nlab/show/Burnside+ring). It says: “Let G be a finite group, then its Burnside ring A(G) is isomorphic to the equivariant stable cohomotopy cohomology ring 𝕊<sub>G</sub>(∗) of the point in degree 0.”

**Sources:**

- [L. G. Lewis, J. P. May and M. Steinberger, Equivariant Stable Homotopy Theory, Lecture Notes in Mathematics 1213, Springer, 1986](https://doi.org/10.1007/BFb0075778)

### Geometric fixed points detect nilpotence in the C₂-equivariant stable stems

**Remember:** For G of order 2, a G-spectrum has two geometric fixed point spectra: its underlying spectrum and Φᴳ, its fixed points after the free part is killed.

*True by definition.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55Q91. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be the group of order 2. A G-spectrum has two geometric fixed point spectra: its underlying spectrum, and Φᴳ, its fixed points after the free part is killed.

**Problem.** Take an element of the stable homotopy groups of the G-sphere, graded by representations of G. It is nilpotent exactly when its underlying image and its geometric fixed point image are both nilpotent.

**How the definition helps.** Both geometric fixed point functors are symmetric monoidal, so they preserve smash products, and together they detect equivalences. An element α is nilpotent exactly when the telescope that inverts α vanishes (our own). Both functors also preserve colimits, so they carry this telescope to the telescopes of the images, and together they detect its vanishing (our own).

**Paper or page:** [The reduced ring of the RO(C₂)-graded C₂-equivariant stable stems](https://arxiv.org/abs/2211.04611). It says: “An element α ∈ π\_⋆<sup>C₂</sup> is nilpotent if and only if both its geometric fixed points Φ<sup>C₂</sup>(α) ∈ π\_\*<sup>s</sup> and its underlying non-equivariant map Φ<sup>e</sup>(α) ∈ π\_\*<sup>s</sup> are nilpotent.”

**Sources:**

- [The reduced ring of the RO(C₂)-graded C₂-equivariant stable stems, arXiv:2211.04611](https://arxiv.org/abs/2211.04611)

### Geometric fixed points take suspension spectra to suspension spectra of fixed points

**Remember:** For finite G, geometric fixed points ΦᴳX are derived categorical fixed points of ẼP ∧ X, where ẼP has G-fixed points S⁰ and contractible proper-subgroup fixed points.

*True by definition.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P42. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a finite group G, the geometric fixed points ΦᴳX of a G-spectrum X are the derived categorical fixed points of ẼP ∧ X (our own). Here ẼP is a based G-space whose fixed points are S⁰ under G and contractible under every proper subgroup (our own).

**Problem.** For every based G-space A, geometric fixed points of its derived suspension G-spectrum give the suspension spectrum of Aᴳ. Geometric fixed points are symmetric monoidal, while categorical fixed points of the sphere have π₀ equal to the Burnside ring of G.

**How the definition helps.** Smashing with ẼP kills suspension cells with proper isotropy, and the remaining G-fixed cells become ordinary suspension cells of Aᴳ (our own). The functor is strong monoidal after deriving, which gives the smash product formula. Categorical fixed points instead keep the transfers, so for the sphere their π₀ is the Burnside ring of G (our own).

**nLab:** [geometric fixed point spectrum](https://ncatlab.org/nlab/show/geometric+fixed+point+spectrum). It says: “The construction of geometric fixed point spectra is essentially uniquely characterized by the property Φᴳ(Σ∞<sub>G</sub> X) ≃ Σ∞(Xᴳ) and the property of being left derived strong monoidal and preserving homotopy colimits.”

**Sources:**

- [L. G. Lewis, J. P. May and M. Steinberger, Equivariant Stable Homotopy Theory, Lecture Notes in Mathematics 1213, Springer, 1986](https://doi.org/10.1007/BFb0075778)

### Homotopy fixed points defined by Kan extension compose in stages

**Remember:** A coherent G-action on X sends the one-object groupoid BG of automorphisms G to X, and its homotopy fixed points are its limit, the right Kan extension along BG → ∗.

*True by definition. Confidence: medium.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 18N60. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A coherent G-action on a space X is a functor from BG, the one-object groupoid with automorphisms G, to spaces with value X (our own). Its homotopy fixed points are the limit of this functor, that is, the right Kan extension along BG → ∗.

**Problem.** Let H be a normal subgroup of G. The H-homotopy fixed points inherit a coherent G/H-action, whose homotopy fixed points are the G-homotopy fixed points of X.

**How the definition helps.** Kan extensions compose, so the limit along BG → ∗ is the extension along BG → B(G/H) followed by the limit along B(G/H) → ∗ (our own). The first stage has value Xʰᴴ, since the fibre of BG → B(G/H) is BH, and it carries the G/H-action (our own).

**nLab:** [homotopy fixed point](https://ncatlab.org/nlab/show/homotopy+fixed+point). It says: “Generally, for G an ∞-group and X equipped with an ∞-action, then the homotopy fixed points is the base change along/dependent product over the delooping 𝐁G”

**Sources:** none listed.

### Homotopy fixed points make the generalized Sullivan conjecture statable and true

**Remember:** For a free contractible G-CW complex EG, the homotopy fixed points Xʰᴳ are the space of equivariant maps EG → X, receiving Xᴳ via constant maps.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55S10. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For a group G, choose a free contractible G-CW complex EG. The homotopy fixed points Xʰᴳ are the space of equivariant maps EG → X. Each actual fixed point gives a constant map, so Xᴳ maps to Xʰᴳ (our own).

**Problem.** For a finite p-group G acting on a finite G-CW complex X, the natural map (Xᴳ)ₚ<sup>∧</sup> → (Xₚ<sup>∧</sup>)ʰᴳ is a weak equivalence. Here Yₚ<sup>∧</sup> is the p-completion of a space Y.

**How the definition helps.** The definition gives the fixed points a homotopy-invariant target, so the comparison (Xᴳ)ₚ<sup>∧</sup> → (Xₚ<sup>∧</sup>)ʰᴳ makes sense (our own). That it is an equivalence is the generalized Sullivan conjecture, proved by Dwyer–Miller–Neisendorfer, Carlsson and Lannes (our own).

**Wikipedia:** [Sullivan conjecture](https://en.wikipedia.org/wiki/Sullivan_conjecture). It says: “showing that the natural map (Xᴳ)ₚ → F(EG, (X)ₚ)ᴳ is a weak equivalence when the order of G is a power of a prime p”

**Sources:**

- [W. Dwyer, H. Miller and J. Neisendorfer, Fibrewise completion and unstable Adams spectral sequences, Israel Journal of Mathematics 66 (1989) 160–178](https://doi.org/10.1007/BF02765891)
- [G. Carlsson, Equivariant stable homotopy and Sullivan's conjecture, Inventiones Mathematicae 103 (1991) 497–525](https://doi.org/10.1007/BF01239524)
- [J. Lannes, Sur les espaces fonctionnels dont la source est le classifiant d'un p-groupe abélien élémentaire, Publications Mathématiques de l'IHÉS 75 (1992) 135–244](https://doi.org/10.1007/BF02699494)

### Periodic K-theory breaks Tate vanishing

**Remember:** A spectrum X is bounded below if πₖX = 0 for all k &lt; N, and the Tate spectrum of a finite group action is the norm cofiber from homotopy orbits to homotopy fixed points.

*Rules out counterexamples.* MSC 55P91 (Equivariant homotopy theory in algebraic topology). arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A spectrum X is bounded below if its homotopy groups vanish below some degree N: πₖX = 0 for every k &lt; N (our own). The Tate spectrum of a finite group action on a spectrum is the cofiber of the norm map from homotopy orbits to homotopy fixed points.

**Problem.** Let a cyclic group of order p², for a prime p, act on a bounded-below spectrum. Taking homotopy orbits under the subgroup of order p, and then the Tate spectrum for the quotient group, gives zero.

**How the definition helps.** The lower bound excludes periodic complex K-theory, whose homotopy is nonzero in arbitrarily negative degrees (our own). With trivial action, that spectrum fails the vanishing at every prime (our own). Under the bound, vanishing is Nikolaus and Scholze's Tate orbit lemma (our own).

**nLab:** [Tate spectrum](https://ncatlab.org/nlab/show/Tate+spectrum). It says: “the homotopy cofiber Xᵗᴳ of the norm map is called the Tate construction”

**Sources:**

- [Thomas Nikolaus and Peter Scholze, On topological cyclic homology](https://people.mpim-bonn.mpg.de/scholze/CyclotomicSpectra.pdf)

### Prime Tate powers preserve sums

**Remember:** The m-th Tate power of a spectrum X is the norm cofiber from homotopy orbits to homotopy fixed points for Cₘ permuting the m-fold smash power of X.

*Rules out counterexamples.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P43. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a positive integer m, the cyclic group Cₘ permutes the factors of the m-fold smash power of a spectrum X (our own). The m-th Tate power of X is the Tate spectrum of this action (our own). The Tate spectrum of a group action is the cofiber of the norm map from homotopy orbits to homotopy fixed points (our own).

**Problem.** For prime m, the m-th Tate power preserves finite direct sums. For m = 4 it does not, even on the sum of two sphere spectra.

**How the definition helps.** The smash power of a sum X ∨ Y splits into words of length m in X and Y, which Cₘ rotates (our own). For prime m, every nonconstant word has a free rotation orbit, and free orbits have zero Tate spectrum, so only the two constant words remain (our own). For m = 4 and two spheres, the word XYXY has stabilizer C₂, so it contributes a C₂-Tate spectrum of a sphere (our own). The Segal conjecture for C₂ shows that this spectrum is nonzero (our own).

**nLab:** [Tate spectrum](https://ncatlab.org/nlab/show/Tate+spectrum). It says: “Tate spectra for cyclic groups play a role in the characterization of cyclotomic spectra.”

**Sources:**

- [Thomas Nikolaus and Peter Scholze, On topological cyclic homology](https://people.mpim-bonn.mpg.de/scholze/CyclotomicSpectra.pdf)

### Smashing with Ẽ𝓕\[N\] identifies G/N-spectra with a localization of G-spectra

**Remember:** For normal N in finite G, Ẽ𝓕\[N\] is the based G-space with H-fixed points S⁰ when H contains N and a point otherwise, whose suspension spectrum is idempotent.

*Makes the theorem clean to state or prove.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P42. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let N be a normal subgroup of a finite group G, and 𝓕\[N\] the family of subgroups that do not contain N. The space Ẽ𝓕\[N\] is the based G-space whose H-fixed points are S⁰ when H contains N and a point otherwise. The suspension spectrum of Ẽ𝓕\[N\] is an idempotent ring: smashing it with itself gives it back.

**Problem.** The localization of G-spectra that inverts the maps that become equivalences after smashing with Ẽ𝓕\[N\] is given by smashing with Ẽ𝓕\[N\]. The local G-spectra are equivalent to G/N-spectra, and the geometric fixed point functor for N becomes extension of scalars to this idempotent ring.

**How the definition helps.** Because the ring is idempotent, its modules are exactly the local objects, and base change to it is just smashing with it. So the geometric fixed points for N are symmetric monoidal and preserve colimits (our own summary). The identification of the local G-spectra with G/N-spectra is due to Lewis, May and Steinberger.

**nLab:** [geometric fixed point spectrum](https://ncatlab.org/nlab/show/geometric+fixed+point+spectrum). It says: “is a smashing localization, given by smashing with the equivariant suspension spectrum of Ẽ𝓕\[N\]”

**Paper or page:** [Modular fixed points in equivariant homotopy theory](https://arxiv.org/abs/2506.21413). It says: “In particular, geometric fixed points Φ<sup>H</sup>: Sp<sup>G</sup> → Sp<sup>G//H</sup> under the above equivalence identify with the extension of scalars Sp<sup>G</sup> → Mod<sub>Φ<sub>H</sub>(𝕊)</sub>(Sp<sup>G</sup>) along 𝕊 → Φ<sub>H</sub>(𝕊).”

**Sources:**

- [L. G. Lewis, J. P. May and M. Steinberger, Equivariant Stable Homotopy Theory, Lecture Notes in Mathematics 1213, Springer, 1986](https://doi.org/10.1007/BFb0075778)
- [Y. Fuhrmann, Modular fixed points in equivariant homotopy theory, arXiv:2506.21413 (2025)](https://arxiv.org/abs/2506.21413)

### The Tate construction states the Segal conjecture for Cₚ as p-completion

**Remember:** For a finite group G acting on a spectrum X, the Tate spectrum is the cofiber of the norm map from homotopy orbits to homotopy fixed points.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55P91 (Equivariant homotopy theory in algebraic topology), 55P42. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a finite group G act on a spectrum X. Its Tate spectrum is the cofiber of the norm from homotopy orbits to homotopy fixed points, so it measures how far the norm is from an equivalence (our own).

**Problem.** For the cyclic group Cₚ of prime order p, the unit map from the sphere spectrum 𝕊 to its Cₚ-Tate spectrum is a p-completion. This is Lin's theorem for p = 2 and Gunawardena's for odd p, and it is equivalent to the Segal conjecture for Cₚ.

**How the definition helps.** The Cₚ-fixed points of the genuine sphere are the pullback of the geometric fixed points 𝕊 and the homotopy fixed points 𝕊ʰᶜᵖ over 𝕊ᵗᶜᵖ (our own). So the Segal conjecture for Cₚ becomes a statement about the map 𝕊 → 𝕊ᵗᶜᵖ (our own). Lin and Gunawardena compute that this map is p-completion, for p = 2 and for odd p (our own).

**nLab:** [Tate spectrum](https://ncatlab.org/nlab/show/Tate+spectrum). It says: “then the homotopy cofiber Xᵗᴳ of the norm map is called the Tate construction”

**Wikipedia:** [Segal's conjecture](https://en.wikipedia.org/wiki/Segal%27s_conjecture). It says: “The theorem relates the Burnside ring of a finite group G to the stable cohomotopy of the classifying space BG.”

**Sources:**

- [W. H. Lin, On conjectures of Mahowald, Segal and Sullivan, Mathematical Proceedings of the Cambridge Philosophical Society 87 (1980) 449–458](https://doi.org/10.1017/S0305004100056887)
- [T. Nikolaus and P. Scholze, On topological cyclic homology, Acta Mathematica 221 (2018) 203–409](https://doi.org/10.4310/ACTA.2018.v221.n2.a1)

### Defining the e-invariant as an Ext class detects the image of J

**Remember:** For an odd stem map S²ⁿ⁺²ᵐ⁻¹ → S²ⁿ, the e-invariant is its mapping cone's Adams-compatible K-theory extension class in ℚ/ℤ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55Q45 (Stable homotopy of spheres), 55Q50. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Represent an odd stable stem class by f from S²ⁿ⁺²ᵐ⁻¹ to S²ⁿ, with n and m positive (our own). Its mapping cone has K-theory extending K̃⁰(S²ⁿ) by K̃⁰(S²ⁿ⁺²ᵐ), compatibly with Adams operations (our own). The e-invariant is this extension class, read in ℚ/ℤ by Adams's identification (our own).

**Problem.** The e-invariant is a homomorphism from the odd stable stems to ℚ/ℤ, injective on the image of the J-homomorphism at odd primes. So at an odd prime each odd stem is the direct sum of the image of J and the kernel of e.

**How the definition helps.** Defining e(f) as an extension class makes it additive at once, because sums of maps give Baer sums of extensions (our own remark). The extension splits as abelian groups, so only the Adams operations carry information. Splitting off the image of J needs Adams's computation of e on it and the Adams conjecture, proved by Quillen and Sullivan.

**nLab:** [Adams e-invariant](https://ncatlab.org/nlab/show/Adams+e-invariant). It says: “Thus this short exact sequence defines an element in the Ext group formed in this category”

**Wikipedia:** [J-homomorphism](https://en.wikipedia.org/wiki/J-homomorphism). It says: “The stable homotopy groups πᵣˢ are the direct sum of the (cyclic) image of the J-homomorphism, and the kernel of the Adams e-invariant (Adams 1966), a homomorphism from the stable homotopy groups to ℚ/ℤ.”

**Sources:**

- [J. F. Adams, On the groups J(X) IV, Topology 5 (1966) 21–71](https://doi.org/10.1016/0040-9383(66)90004-8)

### Killing τ leaves an algebraic object: the homotopy of Cτ is the Adams–Novikov E₂ page

**Remember:** Over ℂ at p, S<sup>p,q</sup> smashes p−q simplicial circles with q copies of 𝔾<sub>m</sub>, τ: S<sup>0,−1</sup> → S<sup>0,0</sup> lifts H<sup>0,1</sup>(ℂ;ℤ/p)'s generator, and Cτ is its cofiber.

*Makes the theorem clean to state or prove.* MSC 55Q45 (Stable homotopy of spheres), 14F42, 55T15. arXiv math.AT, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Fix a prime p and work over ℂ with the p-completed motivic sphere spectrum. Write π<sub>s,w</sub> for maps from the sphere S<sup>s,w</sup>, where S<sup>p,q</sup> is the smash product of p − q simplicial circles and q copies of 𝔾<sub>m</sub>. The element τ is a map S<sup>0,−1</sup> → S<sup>0,0</sup> whose image in mod p motivic cohomology is the generator τ of H<sup>0,1</sup>(ℂ;ℤ/p). The cofiber of τ, written Cτ, is the spectrum in the cofiber sequence S<sup>0,−1</sup> → S<sup>0,0</sup> → Cτ. Complex Betti realization sends τ to an equivalence, so it sends Cτ to zero.

**Problem.** For each prime p, the motivic Adams spectral sequence of Cτ is isomorphic to the algebraic Novikov spectral sequence. So π<sub>s,w</sub>(Cτ) is the Adams–Novikov E₂ group of the p-completed sphere in filtration 2w − s and internal degree 2w (Gheorghe, Wang and Xu). For example, at p = 2, η in π<sub>1,1</sub> matches the class α₁ in filtration 1 and internal degree 2.

**How the definition helps.** Realization inverts τ, so dividing by τ removes the part of motivic homotopy that looks like classical homotopy and keeps a purely algebraic part (our own gloss). For Cτ the algebraic cobordism homology sits in a single degree of the extra grading, so its homotopy is fixed by comodules over the Brown–Peterson Hopf algebroid (our own summary). Gheorghe, Wang and Xu prove this with a t-structure on a technical subcategory of Cτ-modules (the bounded harmonic ones) whose heart is the even comodules. The use is computational: algebraic differentials for Cτ lift to Adams differentials for the sphere.

**Wikipedia:** [Homotopy groups of spheres](https://en.wikipedia.org/wiki/Homotopy_groups_of_spheres). It says: “The Gheorghe–Wang–Xu theorem identifies the motivic Adams spectral sequence for the cofiber of τ as the algebraic Novikov spectral sequence”

**Paper or page:** [The special fiber of the motivic deformation of the stable homotopy category is algebraic](https://arxiv.org/abs/1809.09290). It says: “is isomorphic to the algebraic Novikov spectral sequence, which converges to the classical Adams-Novikov E₂-page for the sphere spectrum”

**Sources:**

- [B. Gheorghe, G. Wang and Z. Xu, The special fiber of the motivic deformation of the stable homotopy category is algebraic, Acta Mathematica (2021)](https://doi.org/10.4310/acta.2021.v226.n2.a2)

### Localizing the sphere at K-theory makes image-of-J orders zeta denominators

**Remember:** A spectrum is KU-local if every map from any Y with KU ∧ Y ≃ 0 is null, and the KU-local sphere is the universal KU-local target of the sphere.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55Q45 (Stable homotopy of spheres), 55P60, 55Q50. arXiv math.AT, math.NT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The KU-local sphere is the target of the universal map from the sphere spectrum to a KU-local spectrum, where KU is complex K-theory (our own). A spectrum is KU-local if it receives only null maps from spectra Y with KU ∧ Y ≃ 0 (our own).

**Problem.** For each n ≥ 1, π₂ₙ₋₁ of the KU-local sphere has order the denominator of ζ(1 − n), up to a power of 2. Away from 2, they are the image of the J-homomorphism, which maps homotopy of the orthogonal group to stable homotopy of spheres.

**How the definition helps.** At an odd prime p, the p-complete KU-local sphere is the fibre of ψᵍ − 1 on p-complete KU, where g generates ℤₚ<sup>×</sup> topologically (our own). The Adams operation ψᵍ acts on π₂ₙ by gⁿ, so π₂ₙ₋₁ of the fibre is the cokernel of gⁿ − 1 on ℤₚ (our own outline). This cokernel is zero unless p − 1 divides n, and then its order is the p-part of the denominator of ζ(1 − n) (our own remark). The fibre description and its link to the image of J rest on Adams operations and on Quillen's proof of the Adams conjecture.

**Paper or page:** [Denominators of special values of zeta-functions count KU-local homotopy groups of mod p Moore spectra](https://arxiv.org/abs/2303.09550). It says: “the order \#(π₂ₙ(L<sub>KU</sub> S)) of the 2nth stable homotopy group π₂ₙ(L<sub>KU</sub> S) is a power of 2, and \#(π₂ₙ₋₁(L<sub>KU</sub> S)) = denom(ζ(1−n)) up to multiplication by a power of 2”

**Sources:**

- [D. C. Ravenel, Localization with respect to certain periodic homology theories, American Journal of Mathematics 106 (1984) 351–414](https://doi.org/10.2307/2374308)

### Balmer's prime tensor ideals turn the thick subcategory theorem into a space

**Remember:** A prime P is a proper retract-closed triangulated tensor ideal with X ⊗ Y ∈ P forcing X ∈ P or Y ∈ P, forming the Balmer spectrum with closed supports {P ∣ X ∉ P}.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55Q51 (v<sub>n</sub>-periodicity), 18G80. arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** In an essentially small tensor triangulated category, a thick tensor ideal is a triangulated subcategory closed under retracts and under tensoring with any object (our own). A prime is a proper thick tensor ideal P such that X ⊗ Y ∈ P forces X ∈ P or Y ∈ P (our own). The primes form the Balmer spectrum, with closed sets generated by the supports {P ∣ X ∉ P} (our own).

**Problem.** The Balmer spectrum of finite p-local spectra is a chain of points Pₙ, one for each n from 1 to ∞. Here Pₙ holds the spectra with zero Morava K-theory K(m)∗ for all m &lt; n, and its closure is all Pₘ with m ≥ n.

**How the definition helps.** Balmer's theorem matches radical thick tensor ideals with suitable subsets of the spectrum, so classifying ideals becomes computing a space. For finite p-local spectra the thick subcategory theorem lists the ideals, and each kernel of K(n)\* is prime by the Künneth formula for K(n) (our own outline).

**nLab:** [prime spectrum of a symmetric monoidal stable (∞,1)-category](https://ncatlab.org/nlab/show/prime+spectrum+of+a+symmetric+monoidal+stable+%28%E2%88%9E%2C1%29-category). It says: “The prime spectrum of the (∞,1)-category of spectra (p-local and finite) is labeled by the Morava K-theories (Balmer 10, prop. 9.4). This follows from the the thick subcategory theorem.”

**Sources:**

- [P. Balmer, The spectrum of prime ideals in tensor triangulated categories, Journal für die reine und angewandte Mathematik 588 (2005) 149–168](https://doi.org/10.1515/crll.2005.2005.588.149)
- [P. Balmer, Spectra, spectra, spectra – tensor triangular spectra versus Zariski spectra of endomorphism rings, Algebraic &amp; Geometric Topology 10 (2010) 1521–1563](https://doi.org/10.2140/agt.2010.10.1521)
- [M. J. Hopkins, J. H. Smith, Nilpotence and stable homotopy theory II, Annals of Mathematics 148 (1998) 1–49](https://doi.org/10.2307/120991)

### Because Lₙ is smashing, E(n)-local spectra are modules over LₙS

**Remember:** A Bousfield localization L is smashing if LX ≃ X ∧ LS for all spectra X, where Lₙ localizes at Johnson–Wilson theory E(n).

*True by definition.* MSC 55Q51 (v<sub>n</sub>-periodicity), 55P60. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Bousfield localization L is smashing if it is smashing with the localized sphere: LX ≃ X ∧ LS for every spectrum X. Lₙ is localization at Johnson–Wilson theory E(n).

**Problem.** Lₙ preserves all homotopy colimits, and Lₙ(X ∧ Y) ≃ LₙX ∧ Y for all spectra X and Y. A spectrum is E(n)-local exactly when it is a module over LₙS up to homotopy.

**How the definition helps.** Once Lₙ is smashing, each claim follows from LX ≃ X ∧ LS, because X ∧ − preserves colimits. Also LS ∧ LS ≃ LS makes LS an idempotent ring, whose modules are the local objects. The p-completion functor is not smashing, and it fails these formulas. That Lₙ is smashing is the Hopkins–Ravenel smash product theorem.

**nLab:** [smashing localization](https://ncatlab.org/nlab/show/smashing+localization). It says: “Localization with respect to Morava E-theory is smashing (Hopkins-Ravenel).”

**Sources:**

- [D. C. Ravenel, Nilpotence and periodicity in stable homotopy theory, Annals of Mathematics Studies 128, Princeton University Press (1992)](https://doi.org/10.1515/9781400882489)

### Bousfield classes split E(n)-localization into a K(n) piece and a lower piece

**Remember:** The Bousfield class of E is all Y with E ∧ Y ≃ 0, fixing E-localization, which universally inverts maps f with E ∧ f an equivalence, like Lₙ at E(n) and L<sub>K</sub>(n) at K(n).

*True by definition. Confidence: medium.* MSC 55Q51 (v<sub>n</sub>-periodicity), 55P60. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** The Bousfield class of a spectrum E is the class of spectra Y with E ∧ Y ≃ 0 (our own). It fixes E-localization, which universally inverts the maps f with E ∧ f an equivalence (our own). Lₙ is localization at Johnson–Wilson theory E(n), and L<sub>K</sub>(n) is localization at Morava K-theory K(n) (our own).

**Problem.** For n ≥ 1 and every spectrum X, LₙX is the homotopy pullback of Lₙ₋₁X → Lₙ₋₁L<sub>K</sub>(n)X ← L<sub>K</sub>(n)X.

**How the definition helps.** E(n) has the Bousfield class of E(n−1) ∨ K(n), so a map is an E(n)-equivalence exactly when it is both an E(n−1)- and a K(n)-equivalence (our own). So it suffices to check the pullback comparison after smashing with E(n−1) and with K(n) (our own). After K(n), the Lₙ₋₁ corners vanish, because Lₙ₋₁ is smashing and K(n) ∧ Lₙ₋₁S ≃ 0 (our own). After E(n−1), the map L<sub>K</sub>(n)X → Lₙ₋₁L<sub>K</sub>(n)X becomes an equivalence, so the square is a pullback (our own).

**nLab:** [smash product theorem](https://ncatlab.org/nlab/show/smash+product+theorem). It says: “For X a homotopy type/spectrum and for all n, there is a homotopy pullback”

**Sources:**

- [D. C. Ravenel, Localization with respect to certain periodic homology theories, American Journal of Mathematics 106 (1984) 351–414](https://doi.org/10.2307/2374308)
- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Chromatic convergence needs finite spectra, which excludes mod p homology

**Remember:** A finite p-local spectrum X is built up to retracts from finitely many shifted p-local spheres, and its chromatic tower is the sequence of E(n)-localizations Lₙ₊₁X → LₙX.

*Rules out counterexamples.* MSC 55Q51 (v<sub>n</sub>-periodicity), 55P60. arXiv math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A finite p-local spectrum X is one built, up to retracts, from finitely many shifted p-local sphere cells (our own). Its chromatic tower is the sequence of localizations LₙX at Johnson–Wilson theory E(n), with a map from each Lₙ₊₁X to LₙX (our own).

**Problem.** For every finite p-local spectrum X, the homotopy limit of its chromatic tower is X. The Eilenberg–MacLane spectrum H𝔽ₚ, which is not finite, has a tower that is zero at every stage.

**How the definition helps.** Finiteness removes spectra that no Morava K-theory of finite height can see. H𝔽ₚ is K(m)-acyclic for every finite m, so every LₙH𝔽ₚ is zero and the limit is zero, not H𝔽ₚ (our own example). For finite X the theorem is due to Hopkins and Ravenel, whose proof uses the smash product theorem.

**nLab:** [chromatic convergence theorem](https://ncatlab.org/nlab/show/chromatic+convergence+theorem). It says: “The chromatic convergence theorem states mild conditions under which the homotopy limit over this tower is the p-localization”

**Wikipedia:** [Chromatic homotopy theory](https://en.wikipedia.org/wiki/Chromatic_homotopy_theory). It says: “the chromatic convergence theorem states the homotopy limit of the chromatic tower (defined below) of a finite p-local spectrum X is X itself. The theorem was proved by Hopkins and Ravenel.”

**Sources:**

- [D. C. Ravenel, Localization with respect to certain periodic homology theories, American Journal of Mathematics 106 (1984) 351–414](https://doi.org/10.2307/2374308)
- [D. C. Ravenel, Nilpotence and periodicity in stable homotopy theory, Annals of Mathematics Studies 128, Princeton University Press (1992)](https://doi.org/10.1515/9781400882489)

### Closure under retracts is needed for the thick subcategory theorem

**Remember:** A thick subcategory is a full retract-closed triangulated subcategory, and a finite p-local spectrum has type at least n when Morava K(m)∗ vanishes for all m &lt; n.

*Rules out counterexamples. Confidence: medium.* MSC 55Q51 (v<sub>n</sub>-periodicity), 18G80. arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** A thick subcategory is a full triangulated subcategory closed under retracts, so it contains every direct summand of each of its objects. A finite p-local spectrum has type at least n if its Morava K-theory homology K(m)∗ vanishes for all m &lt; n (our own).

**Problem.** The thick subcategories of finite p-local spectra are exactly the classes of spectra of type at least n. Without closure under retracts this fails: spectra of even rational Euler characteristic form a triangulated subcategory not on the list.

**How the definition helps.** The Hopkins–Smith theorem classifies only the subcategories that contain all summands (our own). Even rational Euler characteristic is closed under shifts and cofiber sequences, because Euler characteristic is additive (our own). It contains S ∨ S but not its summand S, so it is not thick (our own).

**nLab:** [thick subcategory](https://ncatlab.org/nlab/show/thick+subcategory). It says: “A non-empty full (pre-)triangulated subcategory T is called thick (or épaisse) if it is "closed under direct summands”

**Sources:**

- [M. J. Hopkins, J. H. Smith, Nilpotence and stable homotopy theory II, Annals of Mathematics 148 (1998) 1–49](https://doi.org/10.2307/120991)
- [R. W. Thomason, The classification of triangulated subcategories, Compositio Mathematica 105 (1997) 1–27](https://doi.org/10.1023/a:1017932514274)

### Defining vₙ self maps through Morava K-theory makes the periodicity theorem statable

**Remember:** For n ≥ 1, a vₙ self-map of a finite p-local spectrum X is a map ΣᵏX → X with k &gt; 0 that is an isomorphism on Morava K(n)-homology and nilpotent on K(m)-homology for m ≠ n.

*Makes the theorem clean to state or prove.* MSC 55Q51 (v<sub>n</sub>-periodicity), 55P42. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For n ≥ 1, a vₙ self-map of a finite p-local spectrum X is a map f: ΣᵏX → X with k &gt; 0 and two properties (our own). It is an isomorphism on K(n)-homology and nilpotent on K(m)-homology for every m ≠ n, where K(m) is Morava K-theory (our own).

**Problem.** Every finite p-local spectrum of type n, one whose K(m)-homology vanishes exactly for m &lt; n, has a vₙ self-map. Some power of one such map equals some power of any other, so the telescope that inverts the map does not depend on the choice.

**How the definition helps.** Because the definition is a condition on Morava K-theory homology, the spectra that admit a vₙ self-map form a thick subcategory. So by the thick subcategory theorem one example of type n is enough. Hopkins and Smith build one with a vanishing line in an Adams spectral sequence. The uniqueness of powers follows from the nilpotence theorem.

**nLab:** [periodicity theorem](https://ncatlab.org/nlab/show/periodicity+theorem), [telescopic localization](https://ncatlab.org/nlab/show/telescopic+localization). It says: “A vₙ-self-map on a p-local finite spectrum X, for n ≥ 1 is a map f : Σᵏ X ⟶ X such that”

**Sources:**

- [M. J. Hopkins, J. H. Smith, Nilpotence and stable homotopy theory II, Annals of Mathematics 148 (1998) 1–49](https://doi.org/10.2307/120991)

### Finite spectra of the same type have the same Bousfield class

**Remember:** The Bousfield class ⟨X⟩ is all Y with X ∧ Y ≃ 0, and a finite p-local spectrum has type n when Morava K(m) kills it exactly when m &lt; n.

*Makes the theorem clean to state or prove.* MSC 55Q51 (v<sub>n</sub>-periodicity), 55P60. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Bousfield class ⟨X⟩ of a spectrum X is the class of spectra Y that X kills, meaning X ∧ Y ≃ 0. A finite p-local spectrum has type n if the Morava K-theory K(m) kills it exactly when m &lt; n (our own).

**Problem.** If F and F′ are finite p-local spectra of the same type n, then ⟨F⟩ = ⟨F′⟩. A spectrum of type n + 1 kills strictly more spectra than one of type n.

**How the definition helps.** For a fixed Y, the finite spectra that kill Y are closed under cofiber sequences and retracts, so they form a thick subcategory (our own). By the thick subcategory theorem, F and F′ generate the same thick subcategory, so each kills Y exactly when the other does. The same theorem puts a type n + 1 spectrum in the thick subcategory of a type n spectrum, so it kills at least as much. It kills strictly more, because K(n) kills a type n + 1 spectrum but not one of type n.

**nLab:** [Bousfield lattice](https://ncatlab.org/nlab/show/Bousfield+lattice), [thick subcategory theorem](https://ncatlab.org/nlab/show/thick+subcategory+theorem). It says: “let the Bousfield class of an object X, denoted ⟨X⟩, be the class { Y∈obj(T): X⊗Y=0}.”

**Sources:**

- [M. J. Hopkins, J. H. Smith, Nilpotence and stable homotopy theory II, Annals of Mathematics 148 (1998) 1–49](https://doi.org/10.2307/120991)
- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Thick subcategories of finite p-local spectra form a single chain by type

**Remember:** A finite p-local spectrum X has type at least n if Morava K(m)∗X = 0 for all finite m &lt; n, and a thick subcategory is full, triangulated, and retract-closed.

*Makes the theorem clean to state or prove.* MSC 55Q51 (v<sub>n</sub>-periodicity), 55P42. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A finite p-local spectrum X has type at least n when its Morava K-theory homology K(m)∗X vanishes for every finite m &lt; n (our own). A thick subcategory is a full triangulated subcategory closed under retracts (our own).

**Problem.** Every thick subcategory of finite p-local spectra is the class of spectra of type at least n, for some n from 0 to ∞.

**How the definition helps.** The type turns each thick subcategory into one number, so the classification becomes a list. Each class is thick because each K(m)-homology has long exact sequences and respects retracts. The nilpotence theorem does the work: a thick subcategory with one spectrum of type n contains all of them.

**nLab:** [thick subcategory theorem](https://ncatlab.org/nlab/show/thick+subcategory+theorem). It says: “The thick subcategory theorem says that thick subcategories of Spectraᶠⁱⁿₚ are precisely the full subcategories on the spectra of type ≥ n, for some n.”

**Wikipedia:** [Morava K-theory](https://en.wikipedia.org/wiki/Morava_K-theory). It says: “By a theorem of Devinatz–Hopkins–Smith, every thick subcategory of the category of finite p-local spectra is the subcategory of type-n spectra for some n.”

**Sources:**

- [M. J. Hopkins, J. H. Smith, Nilpotence and stable homotopy theory II, Annals of Mathematics 148 (1998) 1–49](https://doi.org/10.2307/120991)
- [D. C. Ravenel, Localization with respect to certain periodic homology theories, American Journal of Mathematics 106 (1984) 351–414](https://doi.org/10.2307/2374308)

### Cartan principal bundles give a clean form of Palais's local triviality theorem

**Remember:** A free continuous right action of locally compact G on completely regular P is a Cartan principal bundle when the division map (p, p·g) ↦ g on P ×<sub>P/G</sub> P → G is continuous.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55R10 (Fiber bundles in algebraic topology), 54H15. arXiv math.GN, math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let a locally compact group G act freely and continuously from the right on a completely regular space P. The division map P ×<sub>P/G</sub> P → G sends each pair (p,q) in one orbit to the unique g with p·g = q (our own). The action is a Cartan principal bundle when the division map is continuous (our own).

**Problem.** A free Lie group action on a completely regular space has a locally trivial quotient map exactly when it is a Cartan principal bundle (Palais). In particular, the quotient by the translation action of a closed Lie subgroup of a Hausdorff topological group is locally trivial.

**How the definition helps.** Palais’s slice theorem turns continuous division for a free Lie group action into local trivializations (our own). Conversely a local trivialization expresses division by continuous group operations (our own). For a closed Lie subgroup of a Hausdorff topological group, division is (p,q) ↦ p⁻¹q (our own).

**nLab:** [principal bundle](https://ncatlab.org/nlab/show/principal+bundle). It says: “Then the quotient map P → P/G is a G-principal bundle -- in that it is locally trivial -- precisely if the division map”

**Sources:**

- [Richard Palais, On the Existence of Slices for Actions of Non-Compact Lie Groups, Annals of Mathematics 73 (1961) 295–323](https://doi.org/10.2307/1970335)

### Semi-simplicial triangulations of circle bundles have an exact Euler class criterion

**Remember:** A semi-simplicial set is a simplicial set without degeneracies, giving sets of n-simplices for n ≥ 0 joined only by face maps.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55R10 (Fiber bundles in algebraic topology), 55R15, 18N50. arXiv math.AT, math.GT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A semi-simplicial set is a simplicial set without degeneracies: a set of n-simplices for each n ≥ 0, joined only by face maps (our own). Unlike a simplicial complex, a simplex may repeat a vertex and several simplices may share the same boundary, so more triangulations exist (our own).

**Problem.** An oriented circle bundle over a finite semi-simplicial set B has a semi-simplicial triangulation over B exactly when one condition holds (Mnëv). Its integral Euler class must have a simplicial cocycle representative that takes only the values 0 and 1 on the 2-simplices of B.

**How the definition helps.** The looser notion admits more triangulations, so the criterion reduces to a cocycle with values 0 and 1 (our own reading). For classical simplicial triangulations the same condition is necessary but not sufficient. The theorem is due to Mnëv.

**Paper or page:** [Minimal triangulations of circle bundles](https://arxiv.org/abs/2311.04214). It says: “A circle bundle can be semi-simplicially triangulated over a finite semi-simplicial base B iff its integer Euler class can be represented by a simplicial cocycle having values 0 and 1 on 2-simplices of the base.”

**Sources:**

- [Gaiane Panina, Maksim Turevskii, Minimal triangulations of circle bundles, Funct. Anal. Appl. 59 (2025) 430–439, arXiv:2311.04214](https://arxiv.org/abs/2311.04214)
- [N. Mnëv, Minimal triangulations of circle bundles, circular permutations, and the binary Chern cocycle, J. Math. Sci. 247 (2020) 696–710](https://doi.org/10.1007/s10958-020-04832-y)

### The Dixmier–Douady class of a bundle of projective spaces ℙ(ℂⁿ) is killed by n

**Remember:** The Dixmier–Douady class of a ℙ(ℂⁿ)-bundle on paracompact Hausdorff X is the H³(X, ℤ) cocycle class measuring how U(n)-lifts of PU(n) gluing maps fail to compose.

*True by definition. Confidence: medium.* MSC 55R10 (Fiber bundles in algebraic topology), 46M20, 16K50. arXiv math.AT, math.KT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let X be a paracompact Hausdorff space. A bundle with fibre the projective space ℙ(ℂⁿ) is glued by maps g<sub>ij</sub> from Uᵢ ∩ U<sub>j</sub> to PU(n) = U(n)/U(1), the unitary matrices up to a phase. On a fine enough cover each g<sub>ij</sub> lifts to a map ĝ<sub>ij</sub> into U(n), and ĝ<sub>ij</sub> ĝ<sub>jk</sub> = c<sub>ijk</sub> ĝ<sub>ik</sub> for circle-valued functions c<sub>ijk</sub>. The c<sub>ijk</sub> form a Čech 2-cocycle. Its class δ in H² of the sheaf of continuous circle-valued functions, which is H³(X, ℤ), is the Dixmier–Douady class.

**Problem.** The class satisfies nδ = 0. It is 0 exactly when the bundle is the bundle ℙ(E) of lines in a complex vector bundle E. On a finite CW complex every class of finite order in H³(X, ℤ) is the class of such a bundle for some n (Serre). So on the 3-sphere, where H³ = ℤ, every such bundle is some ℙ(E).

**How the definition helps.** The class is a cocycle, so one determinant gives nδ = 0. Put d<sub>ij</sub> = det ĝ<sub>ij</sub>. Determinants turn the gluing rule into (c<sub>ijk</sub>)ⁿ = d<sub>ij</sub> d<sub>jk</sub> / d<sub>ik</sub>, a coboundary (our own). If c<sub>ijk</sub> = λ<sub>ij</sub> λ<sub>jk</sub> / λ<sub>ik</sub> for circle-valued λ<sub>ij</sub>, the lifts ĝ<sub>ij</sub>/λ<sub>ij</sub> compose exactly and glue a vector bundle E (our own). The work is in Serre's converse. For the projective space of an infinite-dimensional Hilbert space every class in H³(X, ℤ) occurs, by Kuiper's theorem.

**Paper or page:** [Twisted K-theory](https://arxiv.org/abs/math/0407054). It says: “Twisted complex K-theory can be defined for a space X equipped with a bundle of complex projective spaces, or, equivalently, with a bundle of C\*-algebras. Up to equivalence, the twisting corresponds to an element of H³(X;ℤ).”

**Sources:**

- [J. Dixmier and A. Douady, Champs continus d'espaces hilbertiens et de C\*-algèbres, Bulletin de la Société mathématique de France 91 (1963), 227–284](https://doi.org/10.24033/bsmf.1596)
- [M. Atiyah and G. Segal, Twisted K-theory, arXiv:math/0407054 (2004)](https://arxiv.org/abs/math/0407054)

### Covering spaces as families of sets make classification follow from 1-truncation

**Remember:** In homotopy type theory, a covering space of a type X is a family of sets C(x) indexed by x in X, with total space the pairs (x, c) for c in C(x).

*True by definition. Confidence: medium.* MSC 55R15 (Classification of fiber spaces or bundles in algebraic topology), 03B38. arXiv math.AT, math.LO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In univalent homotopy type theory, a covering space of a type X is a family of sets C(x) indexed by the points x of X (our own). Its total space is the type of pairs (x,c) with c in C(x) (our own).

**Problem.** Covering spaces of X are equivalent to sets with an action of the fundamental groupoid of X (the fundamental theorem of covering spaces).

**How the definition helps.** The type of all sets is a 1-type, meaning it has no homotopy above dimension 1 (our own). So a family of sets on X factors through the fundamental groupoid of X, by the universal property of 1-truncation (our own). Transport along paths gives the groupoid action, and such an action defines a family on the groupoid (our own).

**nLab:** [fundamental theorem of covering spaces](https://ncatlab.org/nlab/show/fundamental+theorem+of+covering+spaces). It says: “In homotopy type theory, the fundamental theorem of covering spaces is really just a special case of the universal property of 1-truncation.”

**Sources:**

- [Felix Cherubini, Egbert Rijke, Modal descent, Mathematical Structures in Computer Science (2020), arXiv:2003.09713](https://arxiv.org/abs/2003.09713)

### Define real projective spaces in homotopy type theory with their bundles

**Remember:** In homotopy type theory, ℝPⁿ and its 2-element-set bundle grow together from the empty type by making ℝPⁿ⁺¹ the mapping cone of the bundle projection onto ℝPⁿ.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 03B38, 55P20. arXiv math.AT, math.LO. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In homotopy type theory, ℝPⁿ and its tautological bundle of 2-element sets are defined together by induction on n, starting from the empty type (our own). The space ℝPⁿ⁺¹ is the mapping cone of the bundle's projection onto ℝPⁿ (our own). The new bundle is the old one on ℝPⁿ and a standard pair at the cone point, with a gluing rule that we omit (our own).

**Problem.** In homotopy type theory, ℝPⁿ⁺¹ is ℝPⁿ with one (n+1)-cell attached. The colimit ℝP∞ is K(ℤ/2, 1), the space whose only nonzero homotopy group is ℤ/2 in degree 1.

**How the definition helps.** Each step is a mapping cone, so the cell attachment is built into the definition. The work left is to show that the total space of the bundle over ℝPⁿ is the n-sphere. Then ℝP∞ is the type of 2-element types, which is K(ℤ/2, 1).

**nLab:** [The real projective spaces in homotopy type theory](https://ncatlab.org/nlab/show/The+real+projective+spaces+in+homotopy+type+theory). It says: “The classical definition of ℝPⁿ, as the quotient space identifying antipodal points of the n-sphere, does not translate directly to homotopy type theory. Instead, we define ℝPⁿ by induction on n simultaneously with its tautological bundle of 2-element sets.”

**Sources:**

- [Ulrik Buchholtz, Egbert Rijke, The real projective spaces in homotopy type theory, LICS 2017, arXiv:1704.05770](https://arxiv.org/abs/1704.05770)

### Orientations as Thom bundle trivializations give the Thom isomorphism

**Remember:** For a commutative ring spectrum E and rank-n vector bundle V over X, an E-orientation of V trivializes E ∧ Sⱽ over X as the constant bundle with fiber ΣⁿE.

*True by definition. Confidence: medium.* MSC 55R25 (Sphere bundles and vector bundles in algebraic topology), 55P43, 55N20. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let E be a commutative ring spectrum and V a real vector bundle of rank n over X, with fiberwise one-point compactification Sⱽ. An E-orientation of V is a trivialization of the E-module bundle E ∧ Sⱽ. That is, it is an equivalence over X with the constant bundle of fiber ΣⁿE.

**Problem.** For an E-oriented bundle, the E-module Thom spectrum is equivalent to ΣⁿE smashed with X with a disjoint base point. This gives the Thom isomorphism in E-cohomology.

**How the definition helps.** The Thom spectrum is the colimit of the bundle Sⱽ, and an equivalence of bundles gives an equivalence of their colimits (our own). Smashing with E preserves colimits, so one side is the E-module Thom spectrum and the other is ΣⁿE ∧ Σ∞X₊ (our own).

**nLab:** [orientation in generalized cohomology](https://ncatlab.org/nlab/show/orientation+in+generalized+cohomology). It says: “An E-orientation of a vector bundle V → X is a trivialization of the E-module bundle E ∧ Sⱽ”

**Sources:**

- [M. Ando, A. J. Blumberg, D. Gepner, M. J. Hopkins, C. Rezk, An ∞-categorical approach to R-line bundles, R-module Thom spectra, and twisted R-homology, Journal of Topology 7 (2014) 869–893](https://doi.org/10.1112/jtopol/jtt035)

### The Euler class sorts surface group representations into connected components

**Remember:** The Euler number of ρ: π₁Σ → PSL(2,ℝ) for a closed oriented surface Σ evaluates the Euler class of its flat circle bundle on the fundamental class of Σ.

*Makes the theorem clean to state or prove.* MSC 55R40 (Homology of classifying spaces and characteristic classes in algebraic topology), 57K20. arXiv math.GT, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let Σ be a closed oriented surface and ρ a representation of π₁Σ into PSL(2,ℝ), which acts on the circle (our own). The Euler number of ρ is the Euler class of the flat circle bundle that ρ defines, evaluated on the fundamental class of Σ (our own). It is an integer that depends continuously on ρ (our own).

**Problem.** For a closed oriented surface Σ of genus at least two, the Euler number classifies connected components of its PSL(2,ℝ) representation space (Goldman). The integers that occur are exactly those between χ(Σ) and −χ(Σ), inclusive.

**How the definition helps.** A continuous integer is constant on each connected component (our own remark). Goldman proved the converse: each value allowed by the Milnor–Wood inequality gives exactly one nonempty component.

**Paper or page:** [Connected components of the space of type-preserving representations](https://arxiv.org/abs/2507.07391), [Connected components of the space of type-preserving representations](https://arxiv.org/abs/2507.07391). It says: “We show that the connected components are indexed by the relative Euler classes and the signs of the images of the peripheral elements satisfying a generalized Milnor-Wood inequality”

**Sources:**

- [I. Ryu, T. Yang, Connected components of the space of type-preserving representations, arXiv:2507.07391 (2025)](https://arxiv.org/abs/2507.07391)
- [W. M. Goldman, Topological components of spaces of representations, Invent. Math. 93 (1988) 557-607](https://doi.org/10.1007/bf01410200)

### The Fulton–MacPherson compactification makes configuration spaces an operad, and on a line it gives the associahedra

**Remember:** The Fulton–MacPherson compactification FM(k) closes k ≥ 2 distinct labelled points of ℝⁿ modulo translation and scaling via pairwise unit vectors and triple distance ratios.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55R80 (Discriminantal varieties and configuration spaces in algebraic topology), 18M75. arXiv math.AT, math.GT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Let C(k) be the space of k ≥ 2 distinct labelled points of ℝⁿ up to translation and positive scaling. Send a configuration to the unit vector from p to q for each two of its points, and to \|p − q\| / \|p − r\| for each three. This lands in a product of spheres and copies of \[0, ∞\]. The Fulton–MacPherson compactification FM(k) is the closure of the image. A boundary point records which points have collided and, for each group of collided points, its shape under a microscope.

**Problem.** FM(k) is a compact manifold with corners of dimension nk − n − 1, with interior C(k), so it is homotopy equivalent to C(k) (Sinha). Putting one configuration at a point of another makes the FM(k) an operad (Getzler and Jones), weakly equivalent to the little n-discs operad (Salvatore). For n = 1 each of the k! components is an associahedron: a point, an interval, a pentagon for k = 2, 3, 4.

**How the definition helps.** C(k) itself is no operad: a configuration has no size, so it cannot be put at a point of another. The limit points supply this, since a collided group is a configuration put at a point (our own account). Check for n = 1, k = 3: for a &lt; b &lt; c the only invariant is t = (b − a)/(c − a), and t = 0, t = 1 are the bracketings (ab)c and a(bc) (our own check). The ratios matter: with directions alone one gets Kontsevich's version, which is not a manifold with corners (Sinha).

**Wikipedia:** [Fulton–MacPherson compactification](https://en.wikipedia.org/wiki/Fulton%E2%80%93MacPherson_compactification). It says: “the Fulton–MacPherson compactification of the configuration space of n distinct labeled points in a compact complex manifold is a compact complex manifold that contains the configuration space as an open dense subset and is constructed in a canonical way.”

**Paper or page:** [Manifold theoretic compactifications of configuration spaces](https://arxiv.org/abs/math/0306385). It says: “We stratify the canonical compactification, identifying the diffeomorphism types of the strata in terms of spaces of configurations in the tangent bundle, and give completely explicit local coordinates around the strata as needed to define a manifold with corners.”

**Sources:**

- [W. Fulton and R. MacPherson, A compactification of configuration spaces, Annals of Mathematics 139 (1994) 183–225](https://doi.org/10.2307/2946631)
- [D. P. Sinha, Manifold-theoretic compactifications of configuration spaces, Selecta Mathematica 10 (2004) 391–428](https://doi.org/10.1007/s00029-004-0381-7)

### Internally defined equivariant principal bundles restrict to fixed loci

**Remember:** An equivariant principal Γ-bundle for a G-group Γ is a G-map P → X with G-equivariant right Γ-action over X making (p, γ) ↦ (p, pγ) a G-isomorphism P × Γ → P ×ₓ P.

*True by definition.* MSC 55R91 (Equivariant fiber spaces and bundles in algebraic topology), 55P91. arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Let Γ be a group object in G-spaces, that is, a topological group on which the group G acts by automorphisms (our own). An equivariant principal Γ-bundle is a G-map P → X with a G-equivariant right action of Γ on P over X (our own). The map (p,γ) ↦ (p,pγ) must be a G-isomorphism from P × Γ to P ×ₓ P, and fibers may be empty (our own).

**Problem.** For every subgroup H of G, the H-fixed locus Pᴴ → Xᴴ of an equivariant principal Γ-bundle is again an equivariant principal bundle. Its group is Γᴴ, and it is equivariant for the Weyl group N(H)/H, where N(H) is the normalizer of H.

**How the definition helps.** The definition uses only products, pullbacks and isomorphisms, and taking H-fixed points preserves all three (our own). So fixed points carry the defining isomorphism to one for Pᴴ → Xᴴ, with group Γᴴ (our own). The normalizer N(H) acts on the fixed points and H acts trivially, so the result is N(H)/H-equivariant (our own).

**nLab:** [equivariant bundle](https://ncatlab.org/nlab/show/equivariant+bundle). It says: “serves to make manifest that they have good behaviour under passage to fixed loci”

**Sources:**

- [Hisham Sati, Urs Schreiber, Equivariant principal ∞-bundles, arXiv:2112.13654 (2021), Cambridge University Press (2026)](https://arxiv.org/abs/2112.13654)

### A generating series turns all Adem relations into one symmetry

**Remember:** The generating series of the stable mod 2 Steenrod squares Sqⁱ is P(t) = Sq⁰ + tSq¹ + t²Sq² + ⋯, where multiplication composes operations in the Steenrod algebra.

*Makes the theorem clean to state or prove.* MSC 55S10 (Steenrod algebra). arXiv math.AT. Level 4: research. Mechanism: Diagonalize via Transforms.

**Definition.** The generating series of the Steenrod squares Sqⁱ, which are stable operations on mod 2 cohomology, is P(t) = Sq⁰ + tSq¹ + t²Sq² + ⋯. Its coefficients lie in the Steenrod algebra, and a product of series composes the operations.

**Problem.** The Adem relations rewrite each product SqⁱSqʲ with 0 &lt; i &lt; 2j as a sum of other products. Together they are equivalent to the single identity P(s² + st)·P(t²) = P(t² + st)·P(s²).

**How the definition helps.** Comparing coefficients of each monomial in s and t on both sides gives back each Adem relation, so one identity carries them all (our own summary). Bullett and Macdonald found and proved this identity.

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “then the Adem relations are equivalent to P(s²+st)⋅P(t²)=P(t²+st)⋅P(s²)”

**Sources:**

- [S. R. Bullett and I. G. Macdonald, On the Adem relations, Topology 21 (1982) 329–332](https://doi.org/10.1016/0040-9383(82)90015-5)

### Bidegrees force the motivic Adem relation Sq²Sq² = τSq³Sq¹ over ℂ

**Remember:** Over ℂ, the mod 2 motivic Steenrod algebra of stable H<sup>p,q</sup>-operations has 𝔽₂\[τ\]-basis of admissible Sq<sup>2i</sup> and Sq<sup>2i+1</sup> in bidegrees (2i,i) and (2i+1,i), with τ in (0,1).

*True by definition. Confidence: medium.* MSC 55S10 (Steenrod algebra), 14F42. arXiv math.AT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Write H<sup>p,q</sup>(X) for mod 2 motivic cohomology in degree p and weight q. Over ℂ, the cohomology of a point is 𝔽₂\[τ\], with τ in bidegree (0,1). The mod 2 motivic Steenrod algebra is the algebra of all stable operations on mod 2 motivic cohomology. Voevodsky shows that, over ℂ, it has a basis over 𝔽₂\[τ\] of admissible monomials in Sq<sup>2i</sup>, of bidegree (2i,i), and Sq<sup>2i+1</sup>, of bidegree (2i+1,i), as in topology. Complex Betti realization sends τ to 1 and each Sq<sup>i</sup> to the classical Steenrod square Sq<sup>i</sup>.

**Problem.** Over ℂ the motivic Steenrod algebra has the Adem relation Sq²Sq² = τSq³Sq¹, while the classical relation is Sq²Sq² = Sq³Sq¹.

**How the definition helps.** Sq²Sq² has bidegree (4,2). The admissible monomials of degree 4 are Sq⁴, of bidegree (4,2), and Sq³Sq¹, of bidegree (4,1). So the only elements of bidegree (4,2) are aSq⁴ + bτSq³Sq¹ with a and b in 𝔽₂ (our own). Realization gives the classical relation, so a = 0 and b = 1 (our own). The weight grading is what makes the τ appear. The work is Voevodsky's construction of the operations, his proof of the Adem relations, and the basis theorem. Hoyois, Kelly and Østvær extend the basis theorem to perfect fields of positive characteristic other than 2.

**Paper or page:** [Reduced power operations in motivic cohomology](https://arxiv.org/abs/math/0107109). It says: “In this paper we construct an analog of Steenrod operations in motivic cohomology and prove their basic properties including the Cartan formula, the Adem relations and the realtions to characteristic classes.”

**Sources:**

- [V. Voevodsky, Reduced power operations in motivic cohomology, Publications Mathématiques de l'IHÉS (2003)](https://doi.org/10.1007/s10240-003-0009-z)
- [M. Hoyois, S. Kelly and P. A. Østvær, The motivic Steenrod algebra in positive characteristic, Journal of the European Mathematical Society (2017)](https://doi.org/10.4171/jems/754)

### Defining Steenrod operations for E∞-algebras proves Adem relations once for all

**Remember:** For an 𝔽₂-chain complex V, May's operations evaluate a chain map D₂(V) → V from the swap homotopy quotient of V ⊗ V on homology classes built from x ⊗ x.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55S10 (Steenrod algebra), 55S12. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** For an 𝔽₂-chain complex V, the extended square D₂(V) is the homotopy quotient of V ⊗ V by the swap of factors (our own). A symmetric multiplication on V is a chain map D₂(V) → V. May's operations are its values on the homology classes of D₂(V) built from x ⊗ x (our own).

**Problem.** For E∞-algebras in 𝔽₂-chain complexes, which are commutative up to all higher homotopies, May's operations satisfy a Cartan formula and Adem relations. The Steenrod squares on spaces and the Dyer–Lashof operations on the homology of infinite loop spaces are special cases.

**How the definition helps.** The operations and their relations are proved from the E∞ structure alone, so they hold in every example at once. The Cartan formula compares the extended square of a tensor product with two extended squares. The Adem relations compare the two ways of iterating the square, through symmetric groups on four letters (our own summary).

**nLab:** [Steenrod square](https://ncatlab.org/nlab/show/Steenrod+square). It says: “A chain map D₂(V) ⟶ V is called a symmetric multiplication on V (a shadow of an E-infinity algebra structure).”

**Sources:**

- [J. P. May, A general algebraic approach to Steenrod operations, in The Steenrod Algebra and its Applications, Lecture Notes in Mathematics 168, Springer, 1970, 153–231](https://doi.org/10.1007/BFb0058524)

### Dualizing turns indecomposable Steenrod squares into primitives, so Sq²ⁱ generate

**Remember:** Indecomposables are the quotient I/I² modulo lower-degree products, pairing dually with primitives whose coproduct is x ⊗ 1 + 1 ⊗ x.

*True by definition.* MSC 55S10 (Steenrod algebra), 16T05. arXiv math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** The indecomposables of the Steenrod algebra are its elements modulo sums of products of lower-degree elements, the quotient I/I² of the augmentation ideal I (our own). Under duality they pair with the primitives of the dual Hopf algebra, the x whose coproduct is x ⊗ 1 + 1 ⊗ x (our own).

**Problem.** The squares of degrees 2ⁱ for i ≥ 0 generate the mod 2 Steenrod algebra. Every positive-degree Sqᵏ with k not a power of two is a sum of products of lower-degree squares.

**How the definition helps.** Generators are needed exactly in the degrees of indecomposables, and these are dual to primitives (our own). In Milnor's dual algebra the primitives are the powers ξ₁<sup>(2ⁱ)</sup>, which pair with the squares Sq<sup>(2ⁱ)</sup>. So these squares generate, by induction on degree (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “The only primitive elements of A∗ for p=2 are the elements of the form ξ₁²ⁱ, and these are dual to the Sq²ⁱ (the only indecomposables of A).”

**Sources:**

- [J. Milnor, The Steenrod algebra and its dual, Annals of Mathematics 67 (1958) 150–171](https://doi.org/10.2307/1969932)
- [J. Adem, The iteration of the Steenrod squares in algebraic topology, Proceedings of the National Academy of Sciences 38 (1952) 720–726](https://doi.org/10.1073/pnas.38.8.720)

### Lannes' T, defined as an adjoint, computes cohomology of maps from BV

**Remember:** For an elementary abelian p-group V, Lannes's T-functor on unstable mod p algebras is left adjoint to tensoring with H\*(BV; 𝔽ₚ).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55S10 (Steenrod algebra), 55R35. arXiv math.AT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** For an elementary abelian p-group V, Lannes's T-functor on unstable mod p algebras is left adjoint to tensoring with H\*(BV; 𝔽ₚ) (our own). It mirrors how maps BV × Y → X match maps from Y to the space of maps from BV to X (our own).

**Problem.** Suppose H\*(X) and T H\*(X) are of finite type and T H\*(X) is zero in degree 1. Then T H\*(X) is the mod p cohomology of the space of maps from BV to the p-completion of X (Lannes).

**How the definition helps.** The T-adjunction matches the mapping-space adjunction through the cohomology cross product, which gives a comparison map (our own). Lannes's theorem proves this map an isomorphism under the stated finiteness and degree-one hypotheses (our own).

**Wikipedia:** [Jean Lannes (mathematician)](https://en.wikipedia.org/wiki/Jean_Lannes_%28mathematician%29), [Sullivan conjecture](https://en.wikipedia.org/wiki/Sullivan_conjecture). It says: “He introduced the T-functor on the category of unstable algebra over the Steenrod algebra.”

**Sources:**

- [J. Lannes, Sur les espaces fonctionnels dont la source est le classifiant d'un p-groupe abélien élémentaire, Publications Mathématiques de l'IHÉS 75 (1992) 135–244](https://doi.org/10.1007/BF02699494)

### Reading the dual Steenrod algebra as power series automorphisms gives Milnor's coproduct

**Remember:** Ring maps from the dual Steenrod algebra are additive series x + a₁x² + a₂x⁴ + ⋯, with ξᵢ reading aᵢ and composition as coproduct.

*True by definition.* MSC 55S10 (Steenrod algebra), 14L05. arXiv math.AT. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A ring map from the dual Steenrod algebra to a commutative 𝔽₂-algebra R is an additive power series f(x) = x + a₁x² + a₂x⁴ + ⋯ over R (our own). Additive means f(x+y) = f(x) + f(y), and the generator ξᵢ reads off the coefficient aᵢ of x<sup>(2ⁱ)</sup> (our own). The coproduct is composition of series (our own).

**Problem.** The coproduct of the dual Steenrod algebra sends ξₙ to a sum over 0 ≤ i ≤ n. The term for i is (ξₙ₋ᵢ raised to the power 2ⁱ) ⊗ ξᵢ, where ξ₀ = 1.

**How the definition helps.** In g(f(x)), the coefficient of x<sup>(2ⁿ)</sup> is ∑ aₙ₋ᵢ<sup>(2ⁱ)</sup>bᵢ over 0 ≤ i ≤ n, which is the coproduct formula in the stated tensor order (our own). Milnor's identification makes these coefficient functions the generators ξᵢ (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “For example, if p=2 then the dual Steenrod algebra is the group scheme of automorphisms of the 1-dimensional additive formal group scheme x+y that are the identity to first order.”

**Sources:**

- [J. Milnor, The Steenrod algebra and its dual, Annals of Mathematics 67 (1958) 150–171](https://doi.org/10.2307/1969932)

### The finite subalgebra A(1) reduces the Adams spectral sequence for ko

**Remember:** A(1) is the sub-Hopf algebra of the Steenrod algebra A generated by Sq¹ and Sq², and A//A(1) is the induced A-module A tensored over A(1) with 𝔽₂.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55S10 (Steenrod algebra), 55T15. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A(1) is the sub-Hopf algebra of the mod 2 Steenrod algebra A generated by Sq¹ and Sq²; it has dimension 8. The quotient A//A(1) is the A-module induced from the trivial A(1)-module 𝔽₂, that is, A tensored over A(1) with 𝔽₂.

**Problem.** The mod 2 cohomology of connective real K-theory ko is A//A(1). So the second page of its Adams spectral sequence is Ext over the finite algebra A(1) of 𝔽₂ with itself.

**How the definition helps.** Stong’s calculation identifies the cohomology of ko as the induced module A ⊗<sub>A(1)</sub> 𝔽₂ (our own). Freeness of A over A(1) gives the change-of-rings isomorphism on Ext (our own).

**Wikipedia:** [Steenrod algebra](https://en.wikipedia.org/wiki/Steenrod_algebra). It says: “These algebras are significant because they can be used to simplify many Adams spectral sequence computations, such as for π∗(ko), and π∗(tmf).”

**Sources:** none listed.

### Conditional convergence gives a usable notion of convergence for spectral sequences

**Remember:** A half-plane spectral sequence converges conditionally when its filtration tower Dˢ over the target has vanishing lim and lim¹ in every degree.

*Makes the theorem clean to state or prove.* MSC 55T05 (General theory of spectral sequences in algebraic topology), 18G40. arXiv math.AT. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A half-plane spectral sequence has a filtration tower of graded groups Dˢ over its specified target (our own). It converges conditionally to the target when lim Dˢ and lim¹ Dˢ vanish in every degree as s increases (our own).

**Problem.** Let a half-plane spectral sequence with entering differentials converge conditionally. If lim¹ of its cycle groups Zᵣ vanishes, then it converges strongly: E∞ is the graded group of a complete filtration of the target.

**How the definition helps.** Conditional convergence settles the tower, so only the spectral sequence itself remains to check (our own). Boardman's half-plane theorem then gives strong convergence when lim¹ of the cycle groups also vanishes (our own).

**nLab:** [conditional convergence of spectral sequences](https://ncatlab.org/nlab/show/conditional+convergence+of+spectral+sequences). It says: “that converges conditionally, then sufficient condition that it converges strongly (def.) is that also the lim¹ over its pages vanishes”

**Sources:**

- [J. Michael Boardman, Conditionally convergent spectral sequences, Contemporary Mathematics 239 (1999) 49–84](https://doi.org/10.1090/conm/239/03597)

### Converging to the E-nilpotent completion makes Adams convergence a theorem

**Remember:** The E-nilpotent completion of X is the homotopy limit over s of cofibers of s-fold smash powers of the S → E fiber smashed with X.

*Makes the theorem clean to state or prove.* MSC 55T15 (Adams spectral sequences), 55P60. arXiv math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** For a ring spectrum E, let Ē → S be the fiber of the unit map S → E. The E-nilpotent completion of X is the homotopy limit over s of the cofibers of Ē<sup>∧s</sup> ∧ X → X (our own). The core of a ring R is the subring of elements r with r ⊗ 1 = 1 ⊗ r in R ⊗ R (our own).

**Problem.** Bousfield's theorem: let E and X be connective, and let the core of π₀(E) be ℤ/n or ℤ with a set of primes inverted. Then the E-nilpotent completion of X is the E-localization of X, which for E = H𝔽ₚ is the p-completion of X.

**How the definition helps.** The E-Adams spectral sequence comes from the tower that defines the completion. So it converges conditionally to that completion by construction. What it computes then reduces to identifying the completion with a localization. Bousfield's theorem does this from the connectivity of X and the arithmetic of π₀(E).

**nLab:** [nilpotent completion of spectra](https://ncatlab.org/nlab/show/nilpotent+completion+of+spectra), [Adams spectral sequence](https://ncatlab.org/nlab/show/Adams+spectral+sequence). It says: “The E-Adams spectral sequence induced by the given Adams tower conditionally converges to the E-nilpotent completion.”

**Sources:**

- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Defining Adams filtration by factorization makes it add under composition

**Remember:** A stable map has mod p Adams filtration at least s when it factors into s maps that induce zero on mod p cohomology.

*True by definition. Confidence: medium.* MSC 55T15 (Adams spectral sequences), 55Q45. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A stable map has mod p Adams filtration at least s if it factors into s maps inducing zero on mod p cohomology (our own).

**Problem.** Composing maps of Adams filtrations at least s and t gives a map of filtration at least s+t. Composition on the stable stems therefore induces a multiplication on the E∞ page of the mod p Adams spectral sequence.

**How the definition helps.** Concatenating factorizations gives s+t maps, each zero on mod p cohomology (our own). Composition therefore respects the Adams filtration and induces multiplication on its associated graded group, identified here with E∞ (our own).

**Wikipedia:** [Adams spectral sequence](https://en.wikipedia.org/wiki/Adams_spectral_sequence). It says: “For X of finite type, E∞ is a bigraded group associated with a filtration of π\*(X) ⊗ ℤₚ (the p-adic integers)”

**Sources:**

- [J. F. Adams, On the structure and applications of the Steenrod algebra, Commentarii Mathematici Helvetici 32 (1958) 180–214](https://doi.org/10.1007/BF02564578)

### Ext¹ classes turn the Hopf invariant one problem into one differential

**Remember:** In the mod 2 Adams spectral sequence, hⱼ is the filtration-one class in stem 2<sup>j</sup> − 1 dual to the indecomposable square of degree 2<sup>j</sup>.

*Makes the theorem clean to state or prove.* MSC 55T15 (Adams spectral sequences), 55Q25. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In the mod 2 Adams spectral sequence, hⱼ is the class in filtration one dual to the indecomposable square Sq<sup>(2ʲ)</sup>, for j ≥ 0 (our own). It lies in stem 2ʲ − 1 (our own).

**Problem.** In the mod 2 Adams spectral sequence, hⱼ survives to the last page E∞ only for j ≤ 3 (our own). So maps S²ⁿ⁻¹ → Sⁿ of Hopf invariant one, and division algebra structures on ℝⁿ, exist only for n = 1, 2, 4 and 8 (Adams).

**How the definition helps.** A map S²ⁿ⁻¹ → Sⁿ of Hopf invariant one forces n = 2ʲ, and it exists exactly when hⱼ survives to E∞ (our own). Adams showed d₂(hⱼ₊₁) = h₀hⱼ² for j ≥ 3, and this target is nonzero, so hⱼ dies for every j ≥ 4. Computing that d₂ needs secondary cohomology operations.

**nLab:** [Hopf invariant one](https://ncatlab.org/nlab/show/Hopf+invariant+one). It says: “A celebrated theorem due to (Adams 60, introducing and using the Adams spectral sequence) states that maps of Hopf invariant one correspond precisely to the the Hopf constructions on the four normed division algebras”

**Wikipedia:** [Adams spectral sequence](https://en.wikipedia.org/wiki/Adams_spectral_sequence). It says: “Adams' original use for his spectral sequence was the first proof of the Hopf invariant 1 problem: ℝⁿ admits a division algebra structure only for n = 1, 2, 4, or 8.”

**Sources:**

- [J. F. Adams, On the non-existence of elements of Hopf invariant one, Annals of Mathematics 72 (1960) 20–104](https://doi.org/10.2307/1970147)

### Finite type and connectivity make Adams spectral sequences compute p-adic homotopy

**Remember:** A spectrum X is connective if πᵢ(X) = 0 for i &lt; 0, and of finite type if every πᵢ(X) is finitely generated.

*Rules out counterexamples.* MSC 55T15 (Adams spectral sequences), 55P42. arXiv math.AT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A spectrum X is connective when πᵢ(X) = 0 for i &lt; 0. It is of finite type when each πᵢ(X) is a finitely generated abelian group.

**Problem.** Let X be a connective spectrum of finite type, and ℤₚ the p-adic integers. Then the mod p Adams spectral sequence, with E₂ = Ext over the Steenrod algebra of H\*(X; 𝔽ₚ) and 𝔽ₚ, converges to π\*(X) ⊗ ℤₚ.

**How the definition helps.** Finite type rules out homotopy that mod p cohomology cannot see. For the rational spectrum Hℚ, mod p cohomology is zero, so the E₂ page is zero, yet π₀(Hℚ) = ℚ (our own example). The theorem is Adams's, and Bousfield identified the target as the p-completion.

**Wikipedia:** [Adams spectral sequence](https://en.wikipedia.org/wiki/Adams_spectral_sequence). It says: “The classical Adams spectral sequence can be stated for any connective spectrum X of finite type, meaning πᵢ(X)=0 for i &lt; 0 and πᵢ(X) is a finitely generated Abelian group in each degree.”

**Sources:**

- [J. F. Adams, On the structure and applications of the Steenrod algebra, Commentarii Mathematici Helvetici 32 (1958) 180–214](https://doi.org/10.1007/BF02564578)
- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Morava K-theory Adams spectral sequences converge for every spectrum

**Remember:** The K(n)-nilpotent completion of X is the totalization of (q+1)-fold smash powers of K(n) with X using K(n)'s unit and multiplication.

*Makes the theorem clean to state or prove.* MSC 55T15 (Adams spectral sequences), 55P60. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let K(n) be Morava K-theory at a fixed prime and height n. The K(n)-nilpotent completion of a spectrum X is the totalization of the cosimplicial spectrum with terms K(n)<sup>∧</sup>(q+1) ∧ X (our own). Its cofaces come from the unit of K(n) and its codegeneracies from the multiplication (our own).

**Problem.** For every spectrum X, the K(n)-nilpotent completion of X is its K(n)-localization. So the K(n)-based Adams spectral sequence converges conditionally to π\* of the K(n)-localization of X, and completely when X is K(n)-locally dualizable.

**How the definition helps.** The Adams spectral sequence built from this cosimplicial spectrum converges conditionally to its totalization, which is the completion by definition (our own). Since the completion equals the localization for every X, convergence needs no connectivity or finiteness hypothesis on X. Bousfield's theorem for H𝔽ₚ, by contrast, is stated for connective X (our own comparison).

**Paper or page:** [Morava K-theory and Filtrations by Powers](https://arxiv.org/abs/2111.06379), [Morava K-theory and Filtrations by Powers](https://arxiv.org/abs/2111.06379). It says: “For any spectrum X, the K-nilpotent completion of X is equivalent to the K-localization of X”

**Sources:**

- [Tobias Barthel and Piotr Pstrągowski, Morava K-theory and Filtrations by Powers, arXiv:2111.06379](https://arxiv.org/abs/2111.06379)

### Replacing mod p cohomology by complex cobordism removes p-completion from Adams

**Remember:** The Adams–Novikov spectral sequence of X is the Adams spectral sequence built by smashing X with powers of the fiber of the complex cobordism unit S → MU.

*Makes the theorem clean to state or prove.* MSC 55T15 (Adams spectral sequences), 55N22. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The Adams–Novikov spectral sequence of a spectrum X is the Adams spectral sequence built from the unit S → MU of complex cobordism (our own). Its tower smashes X with successive smash powers of the fiber of that unit (our own).

**Problem.** For a connective spectrum X, the Adams–Novikov spectral sequence converges to π\*(X) itself, with no completion at a prime. In particular it converges to the stable homotopy groups of spheres.

**How the definition helps.** Since π₀(MU) = ℤ, Bousfield's theorem makes the MU-nilpotent completion of a connective spectrum the spectrum itself. Mod p cohomology has π₀ = 𝔽ₚ, which is why its Adams spectral sequence sees only the p-completion. The rest is Novikov's computation of MU\*MU.

**nLab:** [Adams–Novikov spectral sequence](https://ncatlab.org/nlab/show/Adams%E2%80%93Novikov+spectral+sequence), [nilpotent completion of spectra](https://ncatlab.org/nlab/show/nilpotent+completion+of+spectra). It says: “This makes the Adams-Novikov spectral sequence converge to the full homotopy groups of connective spectra, hence in particular to the full stable homotopy groups of spheres”

**Sources:**

- [S. P. Novikov, The methods of algebraic topology from the viewpoint of cobordism theory, Mathematics of the USSR-Izvestiya 1 (1967) 827–913](https://doi.org/10.1070/im1967v001n04abeh000591)
- [A. K. Bousfield, The localization of spectra with respect to homology, Topology 18 (1979) 257–281](https://doi.org/10.1016/0040-9383(79)90018-1)

### Requiring E∗E flat makes cooperations a Hopf algebroid for Adams spectral sequences

**Remember:** For a homotopy-commutative ring spectrum E, Adams's condition asks that cooperations E∗E be flat over π∗E, keeping exact sequences exact under tensoring.

*Rules out counterexamples.* MSC 55T15 (Adams spectral sequences), 55S10. arXiv math.AT. Level 4: research. Mechanism: Close Under Key Operations.

**Definition.** Let E be a homotopy-commutative ring spectrum with coefficients π∗E and cooperations E∗E, the E-homology of E. Adams's condition asks that E∗E be flat over π∗E (our own). That is, tensoring with E∗E over π∗E keeps every short exact sequence of graded modules exact (our own).

**Problem.** If E∗E is flat over π∗E, the second page of the E-based Adams spectral sequence for X is Ext over E∗E from π∗E to E∗X. The condition holds for E = H𝔽ₚ, MU and KU, and it fails for E = Hℤ.

**How the definition helps.** Flatness gives the splitting E∗(E ∧ X) ≅ E∗E ⊗ E∗X, so each E∗X is a comodule over E∗E (our own). The first page is then a resolution by comodules, so the second page is an Ext group. Hℤ fails because the integral homology of Hℤ has torsion, so it is not flat over ℤ (our own example). For H𝔽ₚ flatness is automatic over a field, and Milnor computed the comodule structure.

**nLab:** [Steenrod algebra](https://ncatlab.org/nlab/show/Steenrod+algebra), [Adams spectral sequence](https://ncatlab.org/nlab/show/Adams+spectral+sequence). It says: “The dual 𝔽ₚ Steenrod algebra is a special case of a commutative Hopf algebroid structure canonically induced on the self generalized homology E•(E) of any ring spectrum E for which E• → E•(E) is a flat morphisms.”

**Sources:** none listed.

### Synthetic spectra turn Adams differentials into powers of λ

**Remember:** Mod 2 synthetic spectra are sheaves on finite spectra sending finite sums to products for mod 2 homology surjections, with λ recording Adams filtration.

*Makes the theorem clean to state or prove.* MSC 55T15 (Adams spectral sequences), 55P42. arXiv math.AT. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Mod 2 synthetic spectra are sheaves of spectra on the category of finite spectra that take finite sums to products (our own). Here a covering is a map that is onto in mod 2 homology (our own). Synthetic spectra carry a deformation parameter λ that records Adams filtration (our own).

**Problem.** For the mod 2 synthetic analogue νX, the synthetic Adams E₂ page is the classical Adams E₂ page tensored with 𝔽₂\[λ\]. Each classical dᵣ(x) = y gives dᵣ(x) = λʳ⁻¹y, and all synthetic differentials follow by λ-linearity.

**How the definition helps.** λ records the filtration jump of a classical differential, so a dᵣ appears with the factor λʳ⁻¹ (our own). The Burklund–Hahn–Senger comparison proves this and shows that λ-linearity gives all synthetic differentials.

**Paper or page:** [On the Last Kervaire Invariant Problem](https://arxiv.org/abs/2412.10879), [On the Last Kervaire Invariant Problem](https://arxiv.org/abs/2412.10879). It says: “Given a classical Adams differential dᶜˡᵣ(x)=y, the corresponding synthetic differential is dᵣ(x)=λʳ⁻¹y, which is λ-linear, and all synthetic Adams differentials arise in this way.”

**Sources:**

- [Weinan Lin, Guozhen Wang and Zhouli Xu, On the Last Kervaire Invariant Problem, arXiv:2412.10879](https://arxiv.org/abs/2412.10879)

### The weight grading puts τ into an Adams relation, and h₁ stays non-nilpotent over ℂ

**Remember:** The mod 2 motivic Adams spectral sequence over ℂ starts at Ext of 𝔽₂\[τ\] over the motivic Steenrod algebra, graded by (s,f,w) for S<sup>s,w</sup> spheres with τ in (0,0,−1).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 55T15 (Adams spectral sequences), 14F42, 55Q45. arXiv math.AT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Over ℂ and at the prime 2, the motivic Adams spectral sequence for the sphere spectrum has as E₂ page the Ext groups over the motivic Steenrod algebra of the mod 2 motivic cohomology of a point, 𝔽₂\[τ\]. It converges to the homotopy groups of the completion of the motivic sphere with respect to the mod 2 motivic Eilenberg–MacLane spectrum. Each class has a stem s, an Adams filtration f and a weight w, where s and w refer to maps from the sphere S<sup>s,w</sup>, with S<sup>p,q</sup> the smash product of p − q simplicial circles and q copies of 𝔾<sub>m</sub>. In (s,f,w) the class h₀ is in (0,1,0) and detects 2, h₁ is in (1,1,1) and detects the Hopf map η, h₂ is in (3,1,2), and τ is in (0,0,−1). Complex Betti realization sends τ to 1 and gives the classical Adams E₂ page.

**Problem.** Over ℂ the motivic E₂ page has h₁ⁿ ≠ 0 for every n ≥ 1, although in the classical Adams spectral sequence h₁⁴ = 0. The classical relation h₁³ = h₀²h₂ becomes τh₁³ = h₀²h₂, and with h₀h₁ = 0 it gives only τh₁⁴ = 0.

**How the definition helps.** The weight grading explains why τ must appear. The classes h₁³ and h₀²h₂ are both in stem 3 and filtration 3, but h₁³ has weight 3 and h₀²h₂ has weight 2, so they cannot be equal (our own). Multiplying τh₁³ = h₀²h₂ by h₁ and using h₀h₁ = 0 gives τh₁⁴ = 0, which does not force h₁⁴ = 0 (our own). Dugger and Isaksen compute the E₂ page and show that h₁ is not nilpotent. These are among the exotic classes of the quote. The work is the computation of Ext, by a motivic May spectral sequence.

**Paper or page:** [The motivic Adams spectral sequence](https://arxiv.org/abs/0901.1632). It says: “Also, the considerations reveal the existence of certain "exotic" motivic homotopy classes which have no classical analogues.”

**Sources:**

- [D. Dugger and D. C. Isaksen, The motivic Adams spectral sequence, Geometry &amp; Topology (2010)](https://doi.org/10.2140/gt.2010.14.967)

### A nilpotent action of the fundamental group makes the Eilenberg–Moore sequence converge

**Remember:** A module over a group π is nilpotent when it has a finite submodule filtration on whose successive quotients π acts trivially.

*Rules out counterexamples. Confidence: medium.* MSC 55T20 (Eilenberg-Moore spectral sequences), 55R20. arXiv math.AT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** A module M over a group π is nilpotent when it has a finite filtration by submodules with π acting trivially on each successive quotient (our own). So M is built from trivial modules by finitely many extensions (our own).

**Problem.** Dwyer's theorem: let F → E → B be a fibration over a connected base, and k a field. If π₁(B) acts nilpotently on Hᵢ(F; k) for every i, then the Eilenberg–Moore spectral sequence converges strongly to H\*(F; k).

**How the definition helps.** Nilpotence replaces simple connectivity and removes the cases where the spectral sequence computes the wrong answer. Our own counterexample is the path fibration over ℝP∞ with rational coefficients, whose fibre is two points swapped by π₁ = ℤ/2. There E₂ is Tor of ℚ with ℚ over H\*(ℝP∞; ℚ) = ℚ, which is one-dimensional, but H⁰ of two points is two-dimensional.

**Wikipedia:** [Eilenberg–Moore spectral sequence](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Moore_spectral_sequence). It says: “refined the convergence results to include spaces for which π₁(B) acts nilpotently on Hᵢ(E<sub>f</sub>) for all i ≥ 0”

**Sources:**

- [W. G. Dwyer, Strong convergence of the Eilenberg–Moore spectral sequence, Topology 13 (1974) 255–265](https://doi.org/10.1016/0040-9383(74)90018-4)

### Tor over the base cohomology turns Künneth into the Eilenberg–Moore spectral sequence

**Remember:** For modules M and N over a graded commutative algebra A, Tor over A is the bigraded homology of P ⊗ₐ N for a free A-resolution P of M.

*Makes the theorem clean to state or prove.* MSC 55T20 (Eilenberg-Moore spectral sequences), 55R20. arXiv math.AT. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let M and N be modules over a graded commutative algebra A, and let P be a resolution of M by free A-modules. Tor over A of M and N is the homology of P ⊗ₐ N (our own). It is graded by resolution degree and internal degree, and Tor₀ is M ⊗ₐ N (our own).

**Problem.** Let E → B be a fibration over a simply connected space and X → B a map, with all spaces connected of finite type over a field k. Then the Eilenberg–Moore spectral sequence runs from Tor over H∗(B;k) of H∗(X;k) and H∗(E;k) to H∗(X ×ᵦ E;k).

**How the definition helps.** Tor₀ is the tensor product, so when B is a point only Tor₀ survives and the theorem becomes the Künneth formula. The higher Tor groups correct for the failure of exactness, so no vanishing of Tor is assumed. The work is Eilenberg and Moore's comparison of the cobar construction on singular chains with the chains of the pullback.

**nLab:** [Eilenberg–Moore spectral sequence](https://ncatlab.org/nlab/show/Eilenberg%E2%80%93Moore+spectral+sequence). It says: “it applies without assumption on vanishing of Tor-groups;”

**Wikipedia:** [Eilenberg–Moore spectral sequence](https://en.wikipedia.org/wiki/Eilenberg%E2%80%93Moore_spectral_sequence). It says: “This is a generalization insofar as the zeroeth Tor functor is just the tensor product and in the above special case the cohomology of the point B is just the coefficient field k (in degree 0).”

**Sources:**

- [Samuel Eilenberg and John C. Moore, Limits and spectral sequences, Topology 1 (1962) 1–23](https://doi.org/10.1016/0040-9383(62)90093-9)
- [Samuel Eilenberg and John C. Moore, Homology and fibrations I: Coalgebras, cotensor product and its derived functors, Commentarii Mathematici Helvetici 40 (1965) 199–236](https://doi.org/10.1007/BF02564371)

### With connections, cubical groups are Kan and cubical products behave correctly

**Remember:** A cubical set with connections adds extra degeneracies that turn an n-cube into an (n+1)-cube via the max or min of two adjacent coordinates.

*Rules out counterexamples.* MSC 55U05 (Abstract complexes in algebraic topology), 18G45. arXiv math.AT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A cubical set with connections is a cubical set with extra degeneracies, called connections (our own). A connection turns an n-cube into an (n+1)-cube by taking the maximum or minimum of two adjacent coordinates (our own). Formally, such a cubical set is a presheaf on the cube category generated by faces, coordinate deletions and these connections (our own).

**Problem.** Every cubical group with connections is a Kan complex, meaning that every open box has a filler (Tonks). Products of cubical sets with connections have the correct homotopy type, because their cube category is a strict test category (Maltsiniotis).

**How the definition helps.** Connections give fillers for open boxes in cubical groups, as Tonks proves. Without connections, cubical groups can lack such fillers. In plain cubical sets the product of two intervals also has the wrong homotopy type (our own). Maltsiniotis proves the strict test category result with connections (our own).

**nLab:** [cubical set](https://ncatlab.org/nlab/show/cubical+set), [connection on a cubical set](https://ncatlab.org/nlab/show/connection+on+a+cubical+set). It says: “Another reason was that cubical groups were in general not Kan complexes; however cubical groups with connection are Kan complexes.”

**Sources:**

- [A. P. Tonks, Cubical groups which are Kan, J. Pure Appl. Algebra 81 (1992) 83–87](https://doi.org/10.1016/0022-4049(92)90136-4)
- [G. Maltsiniotis, La catégorie cubique avec connexions est une catégorie test stricte, Homology Homotopy Appl. 11 (2009)](https://doi.org/10.4310/hha.2009.v11.n2.a15)

### Connections on cubical sets give the equivalence with crossed complexes

**Remember:** A cubical set with connections is a cubical presheaf with extra degeneracies taking the maximum or minimum of two adjacent coordinates.

*Makes the theorem clean to state or prove.* MSC 55U10 (Simplicial sets and complexes in algebraic topology), 18G45. arXiv math.AT, math.CT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A cubical set with connections is a cubical set with extra degeneracies, called connections (our own). A connection turns an n-cube into an (n+1)-cube by taking the maximum or minimum of two adjacent coordinates (our own). Formally, such a cubical set is a presheaf on cubes whose maps include faces, projections and these connections (our own).

**Problem.** Cubical ω-groupoids with connections, which also have invertible compositions in every direction, are equivalent to crossed complexes (Brown and Higgins). A crossed complex is like a chain complex, with a groupoid at the bottom and groupoid actions above it.

**How the definition helps.** The connections supply the thin cells used to fold cubes into the globular pieces of a crossed complex (our own). Brown and Higgins prove that this folding gives the equivalence for cubical ω-groupoids with connections.

**nLab:** [connection on a cubical set](https://ncatlab.org/nlab/show/connection+on+a+cubical+set). It says: “Such connections on cubical sets were introduced in 1981 by Brown and Higgins in order to obtain the equivalence of their "cubical ∞-groupoids" with crossed complexes.”

**Sources:**

- [Ronald Brown, Philip J. Higgins, On the algebra of cubes, Journal of Pure and Applied Algebra 21 (1981) 233–260](https://doi.org/10.1016/0022-4049(81)90018-9)

### Cogroup generators make equivalences of spectra detectable at one base point

**Remember:** Cogroup generators are suspension-closed compact objects Sᵢ generating a pointed cocomplete ∞-category under colimits with each \[Sᵢ, X\] a group.

*Rules out counterexamples.* MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 55P42, 18N60. arXiv math.AT, math.CT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A cogroup in a pointed ∞-category is an object S with a structure that makes each set \[S, X\] of homotopy classes of maps a group (our own). Cogroup generators of a pointed cocomplete ∞-category are compact cogroups Sᵢ that generate it under colimits and include the suspension of each Sᵢ (our own).

**Problem.** With cogroup generators Sᵢ, a map X → Y is an equivalence when every induced map \[Sᵢ, X\] → \[Sᵢ, Y\] is a bijection. For spectra, a map is an equivalence exactly when it is an isomorphism on πₙ for every integer n.

**How the definition helps.** The cogroup structure makes each mapping space out of Sᵢ an H-group, so all its components look alike and one base point is enough (nLab). In pointed spaces S⁰ is not a cogroup, so the test can fail for X not connected (nLab). For example, the inclusion of S⁰ into a point plus a disjoint circle passes the test but is not an equivalence (our own).

**nLab:** [Brown representability theorem](https://ncatlab.org/nlab/show/Brown+representability+theorem). It says: “It is this last condition of testing on all basepoints that the assumed cogroup structure on the S<sub>i</sub> allows to do away with”

**Sources:**

- [Jacob Lurie, Higher Algebra, Section 1.4.1 (the lemma in the proof of Theorem 1.4.1.2)](https://www.math.ias.edu/~lurie/papers/HA.pdf) (link not checked)

### Quillen idempotent monads give the stable model structure on spectra

**Remember:** A Quillen idempotent monad Q with η: Id → Q preserves weak equivalences, makes Qηₓ and η<sub>QX</sub> weak equivalences, and keeps Q-equivalences along fibrant pullbacks where η is one.

*Makes the theorem clean to state or prove.* MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 55P42, 18N40. arXiv math.AT, math.CT. Level 4: research. Mechanism: Define by Universal Property.

**Definition.** A Quillen idempotent monad on a right proper model category is an endofunctor Q with a natural map η: Id → Q and three properties (our own). First, Q preserves weak equivalences, and second, Qηₓ and η<sub>QX</sub> are weak equivalences for every X (our own). Third, pullback along fibrations between fibrant objects where η is a weak equivalence preserves maps that Q sends to weak equivalences (our own).

**Problem.** For a Quillen idempotent monad Q, the original cofibrations and the maps that Q sends to weak equivalences form part of a model structure (Bousfield–Friedlander). For Q the Ω-spectrification of topological sequential spectra, this is the stable model structure, whose weak equivalences are the stable weak homotopy equivalences.

**How the definition helps.** The definition turns building a localized model structure into three checks on one functor (our own). For sequential spectra these are properties of Ω-spectrification, which preserves homotopy pullbacks (our own). The general Bousfield–Friedlander theorem, proved once for all such Q, does the rest.

**nLab:** [Introduction to Stable homotopy theory -- 1-1](https://ncatlab.org/nlab/show/Introduction+to+Stable+homotopy+theory+--+1-1). It says: “this establishes the stable model structure on topological sequential spectra”

**Sources:**

- [A. K. Bousfield and E. M. Friedlander, Homotopy theory of Γ-spaces, spectra, and bisimplicial sets, Lecture Notes in Mathematics 658 (1978) 80–130](https://doi.org/10.1007/BFb0068711)

### Test categories make presheaves model homotopy types almost by definition

**Remember:** A small category A is a weak test category if for every D with a terminal object, the category of elements of a ↦ Fun(A/a, D) has a weakly contractible nerve.

*True by definition. Confidence: medium.* MSC 55U35 (Abstract and axiomatic homotopy theory in algebraic topology), 55P15, 18F20. arXiv math.AT, math.CT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For small categories A and D, the presheaf i\*D on A sends an object a to the set of functors A/a → D (our own). The category A is a weak test category when, for every D with a terminal object, the category of elements of i\*D has a weakly contractible nerve (our own). Such D are contractible, so the test asks that presheaves on A keep them contractible (our own).

**Problem.** For a weak test category A, localizing presheaves at category-of-elements nerve equivalences gives the homotopy category of small categories localized at nerve equivalences. Thus presheaves on a test category model homotopy types.

**How the definition helps.** Taking the category of elements is left adjoint to D ↦ i\*D (our own). The test makes the counit of this adjunction a nerve equivalence when D has a terminal object, and Quillen's Theorem A extends this to every D (our own). So the two functors induce inverse equivalences after localization (Maltsiniotis, Lemme 1.3.8 and Proposition 1.3.9). The real work is proving that small categories model homotopy types through nerves, and checking that categories such as Δ are test categories.

**nLab:** [test category](https://ncatlab.org/nlab/show/test+category), [Pursuing Stacks](https://ncatlab.org/nlab/show/Pursuing+Stacks). It says: “In other words, presheaves over a (weak) test category are models for homotopy types of ∞-groupoids.”

**Sources:**

- [Georges Maltsiniotis, La théorie de l'homotopie de Grothendieck, Astérisque 301 (2005)](https://webusers.imj-prg.fr/~georges.maltsiniotis/textes.html)
