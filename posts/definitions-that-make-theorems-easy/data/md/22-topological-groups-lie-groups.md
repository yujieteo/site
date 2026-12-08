### Closed normal subgroups give Hausdorff quotients

**Remember:** In the quotient topology on G/N for a normal subgroup N of a topological group G, a set is open exactly when its preimage in G is open.

*Rules out counterexamples. Confidence: medium.* MSC 22A05 (Structure of general topological groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let N be a normal subgroup of a topological group G. In the quotient topology on G/N, a set is open exactly when its preimage in G is open.

**Problem.** The quotient of a Hausdorff topological group by a normal subgroup is Hausdorff exactly when the subgroup is closed.

**How the definition helps.** The identity point of G/N has preimage N, so it is a closed point exactly when N is closed. Translation then makes every point of G/N closed, and a topological group with closed points is Hausdorff (our own argument). Conversely, a Hausdorff quotient has closed points, so N is closed. For example, ℝ/ℚ has only two open sets because ℚ is dense.

**nLab:** [closed subgroup](https://ncatlab.org/nlab/show/closed+subgroup). It says: “A common condition on subgroups of a topological group is that they be closed.”

**Sources:** none listed.

### Conjugation preserves the identity component, so the components form a group

**Remember:** The component group of a topological group G is the quotient G/G⁰ by its identity component G⁰, the connected component containing the identity.

*True by definition.* MSC 22A05 (Structure of general topological groups), 22E15. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The identity component G⁰ of a topological group G is the connected component that contains the identity. The component group is the quotient G/G⁰. Its elements are the connected components of G, each collapsed to one point. For the real orthogonal group O(n) with n ≥ 1, the identity component is SO(n), and the two components are the matrices of determinant +1 and the matrices of determinant −1.

**Problem.** The identity component of a topological group is a closed normal subgroup, so the connected components form a group. For O(n) with n ≥ 1 this group has two elements, and the determinant identifies it with {+1, −1}.

**How the definition helps.** Because G⁰ is defined by connectedness, normality is immediate. Conjugation by any g is a continuous map that fixes the identity, so it maps G⁰ onto a connected set that contains the identity, which lies in G⁰. The same argument with multiplication and inversion shows that G⁰ is a subgroup, and each coset gG⁰ is the component of g, since multiplication by g is a homeomorphism (our own). A proof that starts from equations for G⁰, such as determinant +1 for O(n), must check normality case by case (our own). For O(n) the determinant is continuous with values ±1, so there are at least two components, and the work is the proof that SO(n) is connected (our own).

**Wikipedia:** [Identity component](https://en.wikipedia.org/wiki/Identity_component). It says: “The quotient group G/G⁰ is called the group of components or component group of G.”

**Sources:** none listed.

### The equation AᵀA = I makes the orthogonal group compact

**Remember:** The orthogonal group consists of invertible matrices preserving a nondegenerate quadratic form; for Euclidean ℝ<sup>n</sup> it is O(n), matrices with AᵀA = I.

*True by definition.* MSC 22C05 (Compact groups), 15B10, 20G20. arXiv math.GR, math.RA. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The orthogonal group of a nondegenerate quadratic form consists of the invertible matrices that preserve the form. For the Euclidean form x<sub>1</sub><sup>2</sup> + ⋯ + x<sub>n</sub><sup>2</sup> on ℝ<sup>n</sup>, the condition is AᵀA = I, and the group is written O(n). The equation says that the columns of A are orthonormal.

**Problem.** The orthogonal group O(n) of the Euclidean form is compact. The orthogonal group of an indefinite real form, such as x<sup>2</sup> − y<sup>2</sup>, is not compact.

**How the definition helps.** The equation AᵀA = I gives both halves of the proof (our own). It is a system of polynomial equations in the entries, so O(n) is closed in the space of n × n real matrices. It makes every column a unit vector, so every entry lies between −1 and 1 and O(n) is bounded. The Heine–Borel theorem then gives compactness. For x<sup>2</sup> − y<sup>2</sup>, the matrices with rows (cosh t, sinh t) and (sinh t, cosh t) preserve the form and are unbounded (our own).

**Wikipedia:** [Orthogonal group](https://en.wikipedia.org/wiki/Orthogonal_group). It says: “The groups O(n) and SO(n) are real compact Lie groups of dimension n(n − 1) / 2.”

**Sources:** none listed.

### An invariant inner product makes complete reducibility immediate

**Remember:** A finite-dimensional unitary representation of compact G is a continuous linear action preserving a positive definite Hermitian inner product.

*True by definition.* MSC 22D10 (Unitary representations of locally compact groups), 20C15. arXiv math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A finite-dimensional unitary representation of a compact group G is a continuous linear action preserving a positive definite Hermitian inner product.

**Problem.** Every continuous finite-dimensional complex representation of a compact group is a direct sum of irreducible representations, which have no proper nonzero invariant subspaces.

**How the definition helps.** A unitary action preserves orthogonality, so the orthogonal complement of an invariant subspace is again invariant. Induction on dimension then splits a unitary representation into a direct sum of irreducibles (our own). Every continuous finite-dimensional representation of a compact group is unitary for some inner product (our own). Averaging any inner product over G with Haar probability measure gives an invariant one (our own).

**Wikipedia:** [Unitary representation](https://en.wikipedia.org/wiki/Unitary_representation). It says: “A unitary representation is completely reducible, in the sense that for any closed invariant subspace, the orthogonal complement is again a closed invariant subspace.”

**Sources:** none listed.

### Lorentz transformations as isometries are closed under composition and inversion

**Remember:** A Lorentz transformation is a linear map of ℝ⁴ preserving the spacetime interval Q(x) = x₀² − x₁² − x₂² − x₃².

*True by definition. Confidence: medium.* MSC 22E43 (Structure and representation of the Lorentz group), 83A05. arXiv math-ph, gr-qc. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The spacetime interval of a vector x in ℝ⁴ is Q(x) = x₀² − x₁² − x₂² − x₃². A Lorentz transformation is a linear map L of ℝ⁴ with Q(Lx) = Q(x) for every x.

**Problem.** The Lorentz transformations form a group: composites and inverses of them preserve the spacetime interval.

**How the definition helps.** If L and M preserve Q, then Q(LMx) = Q(Mx) = Q(x), so the composite LM preserves Q. Polarization shows that L preserves the associated nondegenerate bilinear form, so L has zero kernel and is invertible. Substituting x = L⁻¹y gives Q(L⁻¹y) = Q(y) (our own).

**Wikipedia:** [Lorentz group](https://en.wikipedia.org/wiki/Lorentz_group). It says: “Mathematically, the Lorentz group may be described as the indefinite orthogonal group O(1, 3), the matrix Lie group that preserves the quadratic form”

**Sources:** none listed.

### Left group uniformities make continuous homomorphisms uniformly continuous

**Remember:** The left uniformity on a topological group G consists of all subsets of G² containing {(x, y) ∣ x⁻¹y ∈ U} for some identity neighbourhood U.

*True by definition.* MSC 22A05 (Structure of general topological groups), 54E15, 54H11. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The left uniformity on a topological group G calls x and y close when x⁻¹y lies in a small identity neighbourhood U. Its members are the subsets of G² containing {(x,y) ∣ x⁻¹y ∈ U} for some U.

**Problem.** A group homomorphism continuous at one point is uniformly continuous for the left uniformities.

**How the definition helps.** A homomorphism sends x⁻¹y to f(x)⁻¹f(y), so it suffices that f maps some U into each target identity neighbourhood V. Continuity at g gives U with f(gU) ⊆ f(g)V, and cancellation gives f(U) ⊆ V (our own).

**nLab:** [topological group](https://ncatlab.org/nlab/show/topological+group). It says: “Since f is a homomorphism, it follows immediately from cancellation that f(U) ⊆ V.”

**Sources:** none listed.

### Source-simply-connected groupoids exclude the circle counterexample to Lie II

**Remember:** A Lie groupoid is source-simply-connected when the set of arrows starting at each point is connected and simply connected.

*Rules out counterexamples.* MSC 22A22 (Topological groupoids (including differentiable and Lie groupoids)), 58H05. arXiv math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Lie groupoid is source-simply-connected when every source fibre, the set of arrows that start at one point, is connected and simply connected.

**Problem.** Every morphism of Lie algebroids, the infinitesimal versions of Lie groupoids, from a source-simply-connected groupoid's algebroid integrates to a unique morphism of Lie groupoids.

**How the definition helps.** Simple connectivity of the source fibres lets one integrate the morphism along paths with no monodromy, as for simply connected Lie groups (our own). Without it the theorem fails already for Lie groups (our own). The identity map, from the Lie algebra of the circle to that of ℝ, integrates to no homomorphism from the circle to ℝ (our own).

**Paper or page:** [Graded Bundles in the Category of Lie Groupoids](https://arxiv.org/abs/1502.06092v2). It says: “Suppose that G is source simply-connected and that φ: A(G) → A(H) is a Lie algebroid morphism between the associated Lie algebroids. Then, φ integrates to a unique Lie groupoid morphisms Φ: G → H such that Φ′ = φ.”

**Sources:**

- [A. J. Bruce, K. Grabowska, J. Grabowski, Graded bundles in the category of Lie groupoids, arXiv:1502.06092](https://arxiv.org/abs/1502.06092v2)

### Analytically integral weights match representations of a compact group

**Remember:** A real functional λ on a maximal torus Lie algebra 𝔱 is analytically integral if λ(H) ∈ ℤ whenever exp(2πH) = 1, while Lie algebra integrality only requires 2⟨λ,α⟩/⟨α,α⟩ ∈ ℤ.

*Makes the theorem clean to state or prove.* MSC 22C05 (Compact groups), 17B10. arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let T be a maximal torus of a connected compact Lie group K, with Lie algebra 𝔱. A real linear functional λ on 𝔱 is analytically integral if λ(H) ∈ ℤ whenever exp(2πH) = 1, so that λ comes from a character of T. Lie algebra integrality only requires 2⟨λ,α⟩/⟨α,α⟩ ∈ ℤ for every root α.

**Problem.** The irreducible representations of a connected compact Lie group K match its dominant analytically integral weights. If K is simply connected, the two notions of integral agree.

**How the definition helps.** The highest weight theorem classifies irreducible representations of K by dominant weights that are characters of T, and analytic integrality picks out exactly those (our own). For simply connected K, the coroots generate the scaled period lattice, so the two integrality tests agree (our own).

**Wikipedia:** [Theorem of the highest weight](https://en.wikipedia.org/wiki/Theorem_of_the_highest_weight). It says: “This distinction reflects the fact that if K is not simply connected, there may be representations of 𝔤 that do not come from representations of K.”

**Sources:**

- [H. Weyl, Theorie der Darstellung kontinuierlicher halb-einfacher Gruppen durch lineare Transformationen. I, Math. Z. 23 (1925) 271–309](https://doi.org/10.1007/BF01506234)

### Averaged matrix coefficients give characters

**Remember:** On a compact Hausdorff group G with Haar probability dh, conjugation averaging gives Af(g) = ∫ f(hgh⁻¹) dh, and matrix coefficients of unitary π are g ↦ ⟨π(g)v, w⟩.

*True by definition. Confidence: medium.* MSC 22C05 (Compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let G be a compact Hausdorff group with Haar probability measure dh. The conjugation average of a continuous function f on G is the class function Af(g) = ∫ f(hgh⁻¹) dh. A matrix coefficient of a unitary representation π is a function g ↦ ⟨π(g)v,w⟩ for vectors v and w.

**Problem.** For a continuous irreducible unitary representation, the conjugation average of a matrix coefficient is a multiple of its character, the trace function. Finite linear combinations of these characters approximate every continuous complex class function uniformly.

**How the definition helps.** Averaging π(g) over conjugation gives an operator commuting with π(G), so Schur's lemma makes it the scalar χ(g)/dim π (our own). Hence A sends matrix coefficients to multiples of the character. A fixes class functions and does not increase uniform error, so it turns Peter–Weyl approximations by matrix coefficients into approximations by characters (our own).

**Wikipedia:** [Class function](https://en.wikipedia.org/wiki/Class_function). It says: “the irreducible characters form a Hilbert basis of the Hilbert space of square-integrable class functions”

**Sources:** none listed.

### Coincident group uniformities give compact groups conjugation-invariant neighbourhoods

**Remember:** In a topological group G, the left uniformity comprises relations containing {(x, y) ∈ G² ∣ x⁻¹y ∈ U} for some identity neighbourhood U, while the right uses xy⁻¹ ∈ U.

*True by definition.* MSC 22C05 (Compact groups), 54E15. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In a topological group G, the left uniformity consists of the relations that contain {(x,y) ∈ G² ∣ x⁻¹y ∈ U} for some identity neighbourhood U. The right uniformity uses xy⁻¹ ∈ U instead.

**Problem.** In a compact Hausdorff group, every neighbourhood of the identity contains an open neighbourhood invariant under conjugation by every group element.

**How the definition helps.** A compact Hausdorff space carries only one compatible uniformity, so the left and right uniformities of a compact Hausdorff group coincide. So each identity neighbourhood U has an open symmetric identity neighbourhood V such that x⁻¹y ∈ V implies xy⁻¹ ∈ U. Taking y = xv⁻¹ puts xvx⁻¹ in U for every x ∈ G and v ∈ V. So the union of all conjugates of V is an open conjugation-invariant neighbourhood inside U (our own).

**nLab:** [topological group](https://ncatlab.org/nlab/show/topological+group). It says: “They also coincide if G is compact Hausdorff, since in that case there is only one uniformity whose uniform topology reproduces the given topology.”

**Sources:** none listed.

### Distinct eigenvalues give covering sheets

**Remember:** A regular matrix in U(n) has n distinct eigenvalues, and the quotient U(n)/T by the diagonal subgroup T parametrizes ordered lists of n mutually orthogonal lines in ℂⁿ.

*Rules out counterexamples.* MSC 22C05 (Compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A matrix in U(n) is regular if its n eigenvalues are distinct. Let T be the subgroup of diagonal matrices in U(n). The quotient U(n)/T parametrizes the ordered lists of n mutually orthogonal lines in ℂⁿ.

**Problem.** Send an ordered list of orthogonal lines and a diagonal unitary matrix with distinct entries to the unitary matrix with those eigenlines and eigenvalues. Onto the regular matrices, this map is a covering with n! sheets.

**How the definition helps.** Distinct eigenvalues fix the eigenlines, so a regular matrix has exactly n! preimages, one for each ordering. Near a regular matrix, disjoint disks around the eigenvalues give continuously varying spectral projections, so each ordering gives one sheet (our own). The identity in U(2) instead has infinitely many orthogonal decompositions into lines (our own).

**Wikipedia:** [Weyl integration formula](https://en.wikipedia.org/wiki/Weyl_integration_formula). It says: “is a smooth covering with fiber W when it is restricted to regular points”

**Sources:** none listed.

### Haar measure gives invariant orbit measures

**Remember:** When a compact Hausdorff group G acts continuously and transitively on compact Hausdorff X, the orbit measure of a Borel set B is the Haar probability of {g ∈ G ∣ gx ∈ B}.

*True by definition.* MSC 22C05 (Compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let a compact Hausdorff group G act continuously and transitively on a compact Hausdorff space X, and fix a point x. The orbit measure of a Borel set B is the Haar probability of the set of group elements g with gx ∈ B.

**Problem.** The orbit measure is the unique invariant regular probability measure on X, and it does not depend on the chosen point x.

**How the definition helps.** Translating B by k left-translates that set of group elements, so invariance of Haar measure makes the measure invariant (our own). Changing x right-translates the set, which Haar probability on a compact group also ignores, and the continuous orbit map keeps regularity. By Fubini, any invariant probability integrates each continuous function to its constant orbit average, which fixes the regular measure (our own).

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “There exists a G-invariant measure on Oλ.”

**Sources:**

- [Alfréd Haar, Der Massbegriff in der Theorie der Kontinuierlichen Gruppen (1933), for existence of Haar measure](https://doi.org/10.2307/1968346)

### Matrix coefficients form dense algebras

**Remember:** For a finite-dimensional continuous complex representation π on V, a matrix coefficient is a function g ↦ ℓ(π(g)v) for a vector v ∈ V and linear functional ℓ on V.

*Makes the theorem clean to state or prove.* MSC 22C05 (Compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let π be a finite-dimensional continuous complex representation of a group on V. A matrix coefficient of π is a function g ↦ ℓ(π(g)v), for v in V and a linear functional ℓ on V.

**Problem.** The matrix coefficients of a compact Hausdorff group span an algebra dense in the continuous functions in the uniform norm.

**How the definition helps.** A product of two matrix coefficients is a matrix coefficient of the tensor product representation. The trivial representation gives constants, and conjugate representations give complex conjugates, so the span is a unital algebra closed under conjugation (our own). Peter–Weyl gives enough finite-dimensional representations to separate points. Stone–Weierstrass then gives uniform density (our own).

**nLab:** [Peter-Weyl theorem](https://ncatlab.org/nlab/show/Peter-Weyl+theorem). It says: “Representative functions on a compact topological group form a dense subspace of the space of all continuous functions.”

**Sources:** none listed.

### Profinite matrix representations factor finitely

**Remember:** Profinite groups are topological groups isomorphic to inverse limits of finite discrete groups.

*True by definition.* MSC 22C05 (Compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A profinite group is a topological group isomorphic to an inverse limit of finite discrete groups.

**Problem.** Every continuous finite-dimensional unitary representation of a profinite group factors through a finite quotient.

**How the definition helps.** The kernels of the maps from a profinite group to these finite groups are arbitrarily small open subgroups (our own). A unitary group has an identity neighbourhood that contains no nontrivial subgroup. The preimage of this neighbourhood contains one of these kernels, which the representation must then send to the identity (our own). So the representation factors through the finite image of that projection (our own).

**nLab:** [profinite group](https://ncatlab.org/nlab/show/profinite+group). It says: “A profinite group is an inverse limit of a system of finite groups.”

**Paper or page:** [Stationary random subgroups in negative curvature](https://arxiv.org/abs/2303.04237v4). It says: “For example, Lie groups as well as discrete groups have no small subgroups.”

**Sources:** none listed.

### The normalizer shows why Weyl symmetry preserves weight multiplicities

**Remember:** For a maximal product-of-circles torus T in compact connected Lie group G, the normalizer N(T) = {n ∈ G ∣ nTn⁻¹ = T} gives the Weyl group N(T)/T.

*True by definition. Confidence: medium.* MSC 22C05 (Compact groups), 17B10. arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let T be a maximal torus of a compact connected Lie group G, a maximal subgroup isomorphic to a product of circles. The normalizer N(T) is the set of elements n of G with nTn⁻¹ = T. The Weyl group is the quotient N(T)/T.

**Problem.** Let π be a continuous finite-dimensional complex representation of G, and call the common eigenspaces of π(T) its weight spaces. The Weyl group permutes the weights, which are the eigenvalue functions μ on T, and preserves the dimensions of the weight spaces.

**How the definition helps.** If n is in N(T) and v has weight μ, then π(n)v has weight t ↦ μ(n⁻¹tn), because π(t)π(n) = π(n)π(n⁻¹tn) (our own). So π(n) carries each weight space onto another weight space, and π(n)⁻¹ carries it back, so the dimensions agree (our own). Since T is abelian, changing n by an element of T does not change this weight (our own).

**nLab:** [Weyl group](https://ncatlab.org/nlab/show/Weyl+group). It says: “The Weyl group of a compact Lie group G is equivalently the quotient group of the normalizer of any maximal torus T by that torus.”

**Wikipedia:** [Semisimple Lie algebra](https://en.wikipedia.org/wiki/Semisimple_Lie_algebra). It says: “The Weyl group is an important symmetry of the problem; for example, the weights of any finite-dimensional representation of 𝔤 are invariant under the Weyl group.”

**Sources:** none listed.

### Weyl orbits classify conjugacy

**Remember:** The Weyl group of a maximal torus T in G is the elements conjugating T to itself modulo T, acting on T by conjugation.

*Makes the theorem clean to state or prove.* MSC 22C05 (Compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a maximal torus T in a compact connected Lie group G, a maximal subgroup isomorphic to a product of circles. The Weyl group is the group of elements whose conjugation maps T to itself, divided by T, and it acts on T by conjugation.

**Problem.** Every conjugacy class in G meets T, and its intersection with T is exactly one Weyl group orbit.

**How the definition helps.** The maximal torus theorem conjugates every element into T, and Weyl group elements act by conjugation, so each Weyl orbit lies in one class. If gtg⁻¹ = t′ in T, then T and gTg⁻¹ are maximal tori in the identity component of the centralizer of t′ (our own). Conjugating them together by some c there makes cg normalize T, and cg still sends t to t′ (our own).

**nLab:** [maximal torus](https://ncatlab.org/nlab/show/maximal+torus). It says: “Any two elements of a maximal torus T ↪︎ G are conjugate in G precisely if they are conjugate via the Weyl group.”

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “The following map between the set of Weyl orbits in T and the set of conjugacy classes of T in G is a bijection.”

**Sources:** none listed.

### Bohr compactification preserves quotients

**Remember:** The Bohr compactification of G is a dense continuous homomorphism G → bG to a compact Hausdorff group factoring every such homomorphism uniquely.

*True by definition.* MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Bohr compactification of G consists of a compact Hausdorff group bG and a continuous homomorphism i from G with dense image in bG. Every continuous homomorphism f from G to a compact Hausdorff group factors uniquely as f = h ∘ i through a continuous homomorphism h.

**Problem.** Let N be a closed normal subgroup of a locally compact group G. The Bohr compactification of G/N is the Bohr compactification of G divided by the closure of the image of N.

**How the definition helps.** bG divided by the closure of i(N) has the universal property for G/N, so it is the Bohr compactification of G/N (our own). A continuous homomorphism from G/N to a compact Hausdorff group is one from G that kills N. Its extension to bG kills the closure of i(N) by continuity. So it factors uniquely through the quotient, where G/N has dense image (our own).

**nLab:** [Bohr compactification](https://ncatlab.org/nlab/show/Bohr+compactification). It says: “The Bohr compactification exists for any topological group G.”

**Paper or page:** [On Bohr compactifications and profinite completions of group extensions](https://arxiv.org/abs/2305.04803v1). It says: “Bohr(p) is surjective and its kernel is $\\overline{\\beta \_G(N)}$.”

**Sources:** none listed.

### Closed subgroups make Chabauty compact

**Remember:** The Chabauty space of a locally compact Hausdorff group G topologizes its closed subgroups H by asking H ∪ {∞} in the one-point compactification to meet open and miss closed sets.

*Rules out counterexamples. Confidence: medium.* MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Chabauty space of a locally compact Hausdorff group G is the set of all its closed subgroups, discrete or not. Represent each H by the compact set H ∪ {∞} in the one-point compactification. Use the topology in which basic conditions ask a set to meet given open sets and miss given closed sets.

**Problem.** The Chabauty space of a locally compact Hausdorff group is compact. The subspace of discrete subgroups need not be compact.

**How the definition helps.** Limits of closed subgroups are closed subgroups, so they form a closed subset of a compact space (our own argument). In the compact space of closed sets containing ∞, a limit of subgroups contains the identity and is closed under quotients by continuity of division. Discreteness is not preserved, since (1/n)ℤ converges to ℝ.

**Paper or page:** [Computably locally compact groups and their closed subgroups](https://arxiv.org/abs/2407.19440). It says: “For a computably locally compact group G, the Chabauty space 𝒮(G) is Π⁰₁ (effectively closed) in the computably compact hyperspace 𝒦(G\*)”

**Sources:**

- [Computably locally compact groups and their closed subgroups, Proposition 4.2](https://arxiv.org/abs/2407.19440)
- [Claude Chabauty, Limite d’ensembles et géométrie des nombres (1950)](https://doi.org/10.24033/bsmf.1412)

### Coset counts give rational modular values

**Remember:** The modular function Δ(g) = μ(U)/μ(g⁻¹Ug) of a locally compact group measures how conjugation scales a left Haar measure μ, for measurable U of positive finite measure.

*True by definition.* MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The modular function Δ of a locally compact group measures how conjugation scales a left Haar measure μ, a measure unchanged by left translations. It is Δ(g) = μ(U)/μ(g⁻¹Ug), for any measurable set U of positive finite measure.

**Problem.** The modular function of a totally disconnected locally compact group takes values in the positive rational numbers.

**How the definition helps.** Van Dantzig’s theorem gives a compact open subgroup U, and g⁻¹Ug is another (our own). Both are finite unions of left cosets of their intersection V, and all these cosets have the same Haar measure. So Δ(g) = \[U : V\]/\[g⁻¹Ug : V\], a ratio of two finite indices (our own).

**Paper or page:** [Cayley--Abels graphs and invariants of totally disconnected, locally compact groups](https://arxiv.org/abs/2105.12630v1). It says: “the image of the modular function is a subgroup of the multiplicative group of positive rational numbers.”

**Sources:** none listed.

### Finite stabilizer orbits give compactness

**Remember:** In a pointwise-closed transitive permutation group on a countable set, a suborbit is a point-stabilizer orbit, and finite suborbits means all are finite.

*Rules out counterexamples.* MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let G be a transitive group of permutations of a countable set, closed in the topology of pointwise convergence. A suborbit of G is an orbit of the stabilizer of a point. G has finite suborbits if every suborbit is finite.

**Problem.** If G has finite suborbits, each point stabilizer is compact and open. So G is locally compact.

**How the definition helps.** Finite orbits put a point stabilizer inside a compact product of finite permutation groups, one per orbit, and closedness makes it compact (our own argument). Fixing one point is an open condition, so the stabilizer is open. In the full permutation group of a countably infinite set, every finite-set stabilizer has an infinite orbit, so no basic neighbourhood is compact.

**Paper or page:** [Cayley--Abels graphs and invariants of totally disconnected, locally compact groups](https://arxiv.org/abs/2105.12630). It says: “Assume G is closed in the permutation topology. Assume also that all suborbits are finite.”

**Sources:** none listed.

### Lattices force ambient unimodularity

**Remember:** A lattice in a locally compact Hausdorff group G is a discrete subgroup Γ whose quotient G/Γ carries a nonzero finite G-invariant Radon measure.

*Rules out counterexamples.* MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A lattice in a locally compact Hausdorff group G is a discrete subgroup Γ such that G/Γ admits a nonzero finite G-invariant Radon measure.

**Problem.** A locally compact Hausdorff group with a lattice is unimodular: its left Haar measure is also unchanged by right translations.

**How the definition helps.** Let Δ be the modular function of G, which records how right translations scale left Haar measure. A G-invariant measure on G/Γ forces Δ = 1 on Γ, so log Δ descends to G/Γ (our own). Its pushforward is a probability on ℝ invariant under translation by each log Δ(g), and only the zero translation preserves a probability. Integer translations in the real affine group show that discreteness alone does not suffice (our own).

**Wikipedia:** [Lattice (discrete subgroup)](https://en.wikipedia.org/wiki/Lattice_%28discrete_subgroup%29). It says: “a necessary condition for a group to contain a lattice is that the group must be unimodular.”

**Sources:** none listed.

### No small subgroups makes a locally compact group a Lie group

**Remember:** A topological group has no small subgroups if some identity neighbourhood contains only the trivial subgroup.

*True by definition.* MSC 22D05 (General properties and structure of locally compact groups), 22E15. arXiv math.GR, math.GN. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A topological group has no small subgroups if some identity neighbourhood contains only one subgroup, the trivial subgroup.

**Problem.** A locally compact connected Hausdorff group is a Lie group exactly when it has no small subgroups. Every locally compact connected Hausdorff group is an inverse limit of Lie groups.

**How the definition helps.** The Gleason–Yamabe theorem supplies arbitrarily small compact normal subgroups with Lie quotients, giving the inverse limit description (our own). Under the neighbourhood condition, one such kernel must be trivial, so the group itself is Lie. Conversely, the local exponential chart gives every Lie group an identity neighbourhood containing no nontrivial subgroup (our own).

**Wikipedia:** [Hilbert's fifth problem](https://en.wikipedia.org/wiki/Hilbert%27s_fifth_problem). It says: “Every locally compact connected group is the projective limit of a sequence of Lie groups. Further, it is a Lie group if it has no small subgroups.”

**Sources:**

- [A. M. Gleason, Groups without small subgroups, Annals of Mathematics 56 (1952) 193](https://doi.org/10.2307/1969795)
- [D. Montgomery and L. Zippin, Small subgroups of finite-dimensional groups, Annals of Mathematics 56 (1952) 213](https://doi.org/10.2307/1969796)
- [J. von Neumann, Die Einführung analytischer Parameter in topologischen Gruppen, Annals of Mathematics 34 (1933) 170–190](https://doi.org/10.2307/1968347)

### Direct integrals make the Plancherel theorem statable

**Remember:** A direct integral of measurable Hilbert spaces H(x) over (X, μ) has measurable s(x) ∈ H(x) up to a.e. equality with ∫ ‖s(x)‖² dμ(x) &lt; ∞ and inner product ∫ ⟨s(x), t(x)⟩ dμ(x).

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 22D10 (Unitary representations of locally compact groups), 43A30, 46C05. arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A direct integral glues Hilbert spaces H(x), one for each point x of a measure space (X, μ) and varying measurably with x. Its vectors are the measurable choices s(x) ∈ H(x) with ∫ ‖s(x)‖² dμ(x) finite, where choices that agree almost everywhere are equal. The inner product of s and t is ∫ ⟨s(x), t(x)⟩ dμ(x).

**Problem.** Let G be a second countable unimodular locally compact group of type I, a technical condition that we omit. Then L²(G) is a direct integral of the spaces π ⊗ π\* over the irreducible unitary representations π, for a measure μ called the Plancherel measure.

**How the definition helps.** A direct integral lets irreducible pieces appear with a continuous distribution, none of them a subspace. For ℤ, no character lies in ℓ²(ℤ), so no direct sum of character spaces works. For a fixed Haar measure, the type I Plancherel theorem supplies the unique μ with ‖f‖₂² = ∫ ‖π(f)‖² dμ(π), with Hilbert–Schmidt norms on the right (our own).

**nLab:** [Plancherel measure](https://ncatlab.org/nlab/show/Plancherel+measure). It says: “while it's not always possible to decompose L²(G) as a direct sum of irreducible reprenentations (this already fails for G=ℤ), it is always possible to decompose it as a direct integral of irreducible representations”

**Sources:**

- [I. E. Segal, An extension of Plancherel's formula to separable unimodular groups, Annals of Mathematics 52 (1950) 272–292](https://doi.org/10.2307/1969470)

### The strong operator topology makes regular representations continuous

**Remember:** A unitary representation of G is a strongly continuous homomorphism π to unitary operators, meaning g ↦ π(g)v is norm-continuous for every fixed Hilbert space vector v.

*Makes the theorem clean to state or prove.* MSC 22D10 (Unitary representations of locally compact groups), 22D05. arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A unitary representation of a group G is a strongly continuous homomorphism π from G into the unitary operators on a Hilbert space. Strongly continuous means that g ↦ π(g)v is norm-continuous for each fixed vector v. Uniform continuity over all unit vectors is not required.

**Problem.** For a locally compact Hausdorff group G, the left regular action on L²(G) is a unitary representation. It sends f(x) to f(g⁻¹x) and uses left Haar measure, a measure unchanged by left translations.

**How the definition helps.** Strong continuity asks only that each fixed function move continuously under translation. Haar invariance makes translations unitary, and small translations move a compactly supported continuous function little in L², which extends to L²(G) by density (our own). On ℝ, unit vectors supported on intervals shorter than the shift move distance √2, so operator norm continuity fails (our own).

**nLab:** [topological group](https://ncatlab.org/nlab/show/topological+group). It says: “The reason that in the definition of a unitary representation, the strong operator topology on 𝒰(ℋ) is used and not the norm topology, is that only few homomorphisms turn out to be continuous in the norm topology.”

**Sources:** none listed.

### Admissibility gives smooth biduality

**Remember:** On a totally disconnected locally compact group, smooth vectors and smooth-dual functionals have open stabilizers, and admissible means compact-open fixed spaces are finite-dimensional.

*Rules out counterexamples. Confidence: medium.* MSC 22D12 (Other representations of locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A complex representation of a totally disconnected locally compact group is smooth if every vector has an open stabilizer. A smooth representation is admissible if the vectors fixed by each compact open subgroup form a finite-dimensional space. Its smooth dual is the space of linear functionals with open stabilizers.

**Problem.** The evaluation map from a smooth admissible representation to its double smooth dual is an isomorphism.

**How the definition helps.** Averaging over a compact open subgroup K projects onto the K-fixed space, so the K-fixed functionals are the dual of that space (our own argument). Applying this twice, evaluation is an isomorphism on each finite-dimensional K-fixed space, and these spaces exhaust the representation. For the trivial group, an infinite-dimensional space fails algebraic double duality.

**Wikipedia:** [Admissible representation](https://en.wikipedia.org/wiki/Admissible_representation). It says: “the space of vectors fixed by any compact open subgroup is finite dimensional”

**Sources:** none listed.

### Admissibility makes character traces finite

**Remember:** On a totally disconnected locally compact Hausdorff group, smooth complex representations have open stabilizers and admissible ones have finite-dimensional compact-open fixed spaces.

*Rules out counterexamples. Confidence: medium.* MSC 22D12 (Other representations of locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let G be a totally disconnected locally compact Hausdorff group. A complex representation is smooth if every vector has an open stabilizer. It is admissible if the vectors fixed by each compact open subgroup form a finite-dimensional space.

**Problem.** Let π be an admissible smooth complex representation of G. For every compactly supported locally constant function f on G, the operator π(f) = ∫ f(g)π(g) dg has finite rank.

**How the definition helps.** Compact support and local constancy give a compact open subgroup K fixing the test function under left translation (our own). Left invariance of Haar measure then puts the operator's image in the K-fixed space, which admissibility makes finite-dimensional. On infinitely many trivial summands, a function of integral one acts as the identity, of infinite rank (our own).

**Wikipedia:** [Admissible representation](https://en.wikipedia.org/wiki/Admissible_representation). It says: “the space of vectors fixed by any compact open subgroup is finite dimensional”

**Sources:** none listed.

### Compact open subgroups give smoothness

**Remember:** A locally profinite group is a Hausdorff topological group with a compact open subgroup in every identity neighbourhood, and a smooth representation has open vector stabilizers.

*True by definition. Confidence: medium.* MSC 22D12 (Other representations of locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A locally profinite group is a Hausdorff topological group in which every identity neighbourhood contains a compact open subgroup. A representation is smooth if every vector has an open stabilizer.

**Problem.** Every finite-dimensional continuous complex representation of a locally profinite group has open kernel and is smooth.

**How the definition helps.** The group of invertible complex matrices has an identity neighbourhood that contains no nontrivial subgroup (our own). Its preimage contains a compact open subgroup, which must map to the identity (our own). So the kernel contains an open subgroup, and every vector stabilizer contains the kernel (our own).

**Wikipedia:** [Locally profinite group](https://en.wikipedia.org/wiki/Locally_profinite_group). It says: “every neighborhood of the identity element contains a compact open subgroup.”

**Sources:** none listed.

### Double cosets turn reversal into commutativity

**Remember:** For a closed subgroup K of a compact Hausdorff group G, (G, K) is a Gelfand pair if Haar-probability convolution commutes on continuous complex functions constant on double cosets KgK.

*True by definition.* MSC 22D15 (Group algebras of locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let K be a closed subgroup of a compact Hausdorff group G. The pair (G, K) is a Gelfand pair if convolution commutes on the continuous complex functions that are constant on each double coset KgK. Here (f ∗ h)(x) = ∫ f(y)h(y⁻¹x) dy for the Haar probability measure dy.

**Problem.** Suppose a continuous involution σ of G preserves each double coset and satisfies σ(xy) = σ(y)σ(x) for all x,y ∈ G. Then (G,K) is a Gelfand pair.

**How the definition helps.** Composing with σ fixes every function constant on double cosets, and it reverses the order of convolution (our own). So f ∗ h = (f ∗ h)∘σ = (h∘σ) ∗ (f∘σ) = h ∗ f. The reversal uses that σ preserves the Haar probability measure (our own).

**Wikipedia:** [Gelfand pair](https://en.wikipedia.org/wiki/Gelfand_pair). It says: “Suppose that there exists an involutive anti-automorphism σ of G such that any (K, K) double coset is σ-invariant.”

**Sources:** none listed.

### Defining the full group C\*-algebra by all representations makes every representation extend

**Remember:** The full group C\*-algebra C\*(G) of a discrete group G completes ℂ\[G\] in the norm sup\_π ‖π(x)‖ over all linearly extended unitary representations π of G.

*True by definition.* MSC 22D25 (C<sup>\*-algebras</sup> and W<sup>\*-algebras</sup> in relation to group representations), 46L05. arXiv math.OA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The full group C\*-algebra C\*(G) of a discrete group G is the completion of the complex group algebra ℂ\[G\] in a norm. The norm of x is the supremum of ‖π(x)‖ over all unitary representations π of G, extended linearly to ℂ\[G\].

**Problem.** Every unitary representation of a discrete group G extends uniquely to a representation of C\*(G) that preserves adjoints.

**How the definition helps.** By construction every π satisfies ‖π(x)‖ ≤ ‖x‖, so π extends uniquely by continuity from the dense group algebra (our own). Multiplication and adjoints pass to limits (our own). The supremum is finite because the sum of the absolute values of the coefficients bounds it. It is a norm because the left regular representation is faithful on ℂ\[G\] (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “It follows from the definition that, when G is a discrete group, C\*(G) has the following universal property”

**Sources:** none listed.

### Compact induction preserves exactness

**Remember:** For open H in locally profinite G and smooth H-representation V, compact induction is right translation on f : G → V with f(hg) = hf(g) vanishing outside finitely many cosets Hg.

*True by definition. Confidence: medium.* MSC 22D30 (Induced representations for locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let H be an open subgroup of a locally profinite group G, and let V be a smooth representation of H. The compact induction of V consists of the functions f from G to V with f(hg) = hf(g) that vanish outside finitely many cosets Hg. G acts on these functions by right translation.

**Problem.** Compact induction from H is exact on smooth representations over a field, those where each vector is fixed by an open subgroup.

**How the definition helps.** Evaluation at one representative per coset identifies compact induction of V with a direct sum of copies of V, and maps act coordinatewise (our own). Direct sums preserve exactness. Every finitely supported assignment is allowed, because the finite intersection of conjugates of its values’ open stabilizers fixes it (our own).

**Wikipedia:** [Induced representation](https://en.wikipedia.org/wiki/Induced_representation). It says: “φ has compact support mod H”

**Sources:** none listed.

### Equivariant functions describe bundle sections

**Remember:** For a smooth homomorphism χ : H → ℂ∖{0} on closed H ≤ Lie group G, the line bundle of χ over G/H identifies (gh, z) with (g, χ(h)z) in G × ℂ, and a section picks one \[g, z\] per gH.

*True by definition.* MSC 22D30 (Induced representations for locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let χ be a smooth homomorphism from a closed subgroup H of a Lie group G to the nonzero complex numbers. The line bundle of χ over G/H consists of the pairs (g, z) in G × ℂ, with (gh, z) identified with (g, χ(h)z). A section chooses, for each coset gH, one class \[g, z\].

**Problem.** Smooth sections of this line bundle correspond to smooth functions f on G with f(gh) = χ(h)⁻¹f(g). The correspondence respects the G-actions.

**How the definition helps.** Writing the section’s point over gH as \[g, f(g)\] defines f, and the rule for changing representatives forces f(gh) = χ(h)⁻¹f(g) (our own). Smooth local coset representatives match smoothness on both sides. Left translation moves g on both sides, so the correspondence respects the G-actions (our own).

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “f ↦ (gH ↦ \[g, f(g)\]) is G-equivariant bijection.”

**Sources:** none listed.

### Systems of imprimitivity turn Wigner's classification of particles into orbits and little groups

**Remember:** In G = N ⋊ H, N abelian, little group H\_χ fixes continuous χ : N → S¹, and unitary U's system of imprimitivity is a projection-valued measure P on such χ with U(h)P(E)U(h)\* = P(h·E).

*Makes the theorem clean to state or prove.* MSC 22D30 (Induced representations for locally compact groups), 22E43, 81R05. arXiv math.RT, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let G = N ⋊ H be a semidirect product with N abelian. The group H acts on the characters of N, the continuous homomorphisms from N to the unit circle. The little group H<sub>χ</sub> of a character χ is the subgroup of H that fixes χ. A system of imprimitivity for a unitary representation U of G is a projection-valued measure P on the characters with U(h)P(E)U(h)\* = P(h·E) for h in H.

**Problem.** Let G be second countable and locally compact, and let every orbit of H on the characters of N be locally closed. Then every irreducible unitary representation of G is induced from a representation of N ⋊ H<sub>χ</sub> that acts as χ on N and as an irreducible unitary representation σ of the little group H<sub>χ</sub>. This matches the irreducible representations of G one-to-one with the pairs of an orbit and such a σ, up to equivalence. For the Poincaré group, the orbit fixes the mass and the sign of the energy, and σ fixes the spin or, for massless particles of finite spin, the helicity (Wigner).

**How the definition helps.** The restriction of a representation of G to N gives, by the spectral theorem, a projection-valued measure on the characters of N, and it is a system of imprimitivity (our own). If the representation is irreducible, H acts ergodically on this measure, and because the orbits are locally closed, the measure lives on one orbit, which is the coset space H/H<sub>χ</sub> (our own). Then Mackey's imprimitivity theorem says that the representation is induced from the little group (our own). The work moves into the imprimitivity theorem and into the proof that the measure lives on one orbit.

**Wikipedia:** [System of imprimitivity](https://en.wikipedia.org/wiki/System_of_imprimitivity), [Wigner's classification](https://en.wikipedia.org/wiki/Wigner%27s_classification). It says: “Systems of imprimitivity arise naturally in the determination of the representations of a group G which is the semi-direct product of an abelian group N by a group H that acts by automorphisms of N.”

**Sources:**

- [E. Wigner, On unitary representations of the inhomogeneous Lorentz group, Annals of Mathematics 40 (1939) 149–204](https://doi.org/10.2307/1968551)
- [George W. Mackey, Imprimitivity for representations of locally compact groups I, Proceedings of the National Academy of Sciences 35 (1949) 537–545](https://doi.org/10.1073/pnas.35.9.537)

### A finite Kazhdan set makes every discrete Kazhdan group finitely generated

**Remember:** Countable discrete G has property (T) via Kazhdan pair (Q, ε), finite Q ⊂ G and ε &gt; 0, if every unitary representation with a unit vector moved &lt; ε by Q has a nonzero invariant vector.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 20F05. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A countable discrete group G has property (T) if it has a Kazhdan pair (Q, ε): a finite set Q ⊂ G and a number ε &gt; 0 such that every unitary representation with a unit vector moved by less than ε by each element of Q has a nonzero invariant vector.

**Problem.** Every countable discrete group with property (T) is finitely generated.

**How the definition helps.** The point mass at the coset H in ℓ²(G/H), where H is the subgroup generated by Q, is fixed exactly by every element of Q, so the Kazhdan pair gives a nonzero G-invariant vector there. Such a vector is constant on G/H and square-summable, so G/H is finite, and G is generated by Q and finitely many coset representatives (our own). The work went into showing that the almost-invariant-vector definition of (T) gives a Kazhdan pair with Q finite.

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “Any countable discrete group with property (T) is finitely generated.”

**Sources:**

- [D. A. Kazhdan, Connection of the dual space of a group with the structure of its close subgroups, Functional Analysis and Its Applications 1 (1967), 63–65](https://doi.org/10.1007/BF01075866)
- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### A Kazhdan constant makes the finite quotients of a Kazhdan group expanders

**Remember:** Kazhdan constant ε &gt; 0 on finite generating S moves unit v ≥ ε in invariant-free unitary reps; bounded-degree finite graphs are expanders if \|A\| ≤ \|V\|/2 cuts ≥ c\|A\| edges for one c &gt; 0.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 05C48, 05C25. arXiv math.GR, math.CO. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A group G with finite generating set S has property (T) with Kazhdan constant ε &gt; 0 if, in every unitary representation of G without nonzero invariant vectors, every unit vector is moved a distance at least ε by some element of S. A family of finite graphs of bounded degree is an expander family if, for one c &gt; 0, every vertex set A with at most half the vertices of its graph has at least c\|A\| edges leaving it.

**Problem.** Margulis's theorem: if G has property (T), then the Cayley graphs of its finite quotients G/N with respect to the image of S form an expander family. In particular, for a fixed finite generating set of SL<sub>3</sub>(ℤ), the Cayley graphs of the groups SL<sub>3</sub>(ℤ/pℤ) for primes p form an expander family.

**How the definition helps.** The functions of mean zero on G/N form a unitary representation of G with no nonzero invariant vector, so one Kazhdan constant ε applies to every quotient at once. Testing it on the indicator function of a vertex set A, minus its mean, gives some s in S for which at least ε²\|A\|/4 elements a of A have sa outside A, whenever A has at most half the vertices (our own). The work went into proving that SL<sub>3</sub>(ℤ) has property (T), which Kazhdan did through the Lie group SL<sub>3</sub>(ℝ).

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29), [Expander graph](https://en.wikipedia.org/wiki/Expander_graph). It says: “Grigory Margulis used the fact that SL(n, Z) (for n ≥ 3) has property (T) to construct explicit families of expanding graphs”

**Sources:**

- [D. A. Kazhdan, Connection of the dual space of a group with the structure of its close subgroups, Functional Analysis and Its Applications 1 (1967), 63–65](https://doi.org/10.1007/BF01075866)
- [A. Lubotzky, Discrete Groups, Expanding Graphs and Invariant Measures, Birkhäuser, 1994](https://doi.org/10.1007/978-3-0346-0332-4)

### Almost invariant vectors make amenable Kazhdan groups finite

**Remember:** Almost invariant vectors give unit vectors moved &lt; ε by finite Q ⊂ G; countable discrete G has property (T) if unitary reps with them fix a nonzero vector, and is amenable if ℓ²(G) does.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 43A07. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A countable discrete group G has Kazhdan's property (T) if every unitary representation of G with almost invariant vectors has a nonzero invariant vector. A representation has almost invariant vectors if for every finite set Q ⊂ G and every ε &gt; 0 some unit vector is moved by less than ε by each element of Q. G is amenable, in Dixmier's form, if its regular representation on ℓ²(G) has almost invariant vectors.

**Problem.** A countable discrete group that is both amenable and has property (T) is finite.

**How the definition helps.** Amenability gives almost invariant vectors in ℓ²(G), so (T) gives a nonzero invariant vector there. An invariant function on G is constant, and a nonzero constant is square-summable only when G is finite (our own). The work went into the equivalence of Dixmier's condition with the invariant-mean definition.

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29), [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “An amenable group which has property (T) is necessarily compact.”

**Sources:**

- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### Fixed points against proper actions show that Haagerup and Kazhdan groups are compact

**Remember:** Locally compact G has the Haagerup property via a continuous affine isometric Hilbert action with precompact {g : gB ∩ B ≠ ∅} for bounded B, and property FH if all real ones fix a point.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations). arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A locally compact group has the Haagerup property (a-T-menability) if it has a proper continuous affine isometric action on a Hilbert space: for every bounded set B, the elements g with gB meeting B form a relatively compact set. It has property FH if every continuous affine isometric action on a real Hilbert space has a fixed point.

**Problem.** A σ-compact locally compact group with both property (T) and the Haagerup property is compact. In particular an infinite discrete group cannot have both.

**How the definition helps.** Property (T) gives FH, so the proper action has a fixed point x. Every element g then sends the bounded set {x} to itself, and properness says that the elements with this property form a relatively compact set, so the whole group is compact (our own). The work went into the Delorme–Guichardet theorem, which gives FH from (T), and into the equivalence of the proper-action definition with the other definitions of the Haagerup property.

**Wikipedia:** [Haagerup property](https://en.wikipedia.org/wiki/Haagerup_property), [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “if a group has both property (T) and the Haagerup property, then it is compact.”

**Sources:**

- [P.-A. Cherix, M. Cowling, P. Jolissaint, P. Julg, A. Valette, Groups with the Haagerup Property, Birkhäuser, 2001](https://doi.org/10.1007/978-3-0348-8237-8)
- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### Fixed points on Hilbert space make property (T) survive group extensions

**Remember:** A group has property FH if every affine isometric action on a real Hilbert space has a fixed point, matching property (T) for countable discrete groups.

*True by definition. Confidence: medium.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 20E22. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A group has property FH if every affine isometric action of it on a real Hilbert space has a fixed point. For countable discrete groups FH is the same as property (T), by the Delorme–Guichardet theorem.

**Problem.** Let N be a normal subgroup of a countable discrete group G. If N and G/N both have property (T), then G has property (T).

**How the definition helps.** With FH the proof is two fixed-point steps: given an affine isometric action of G, the points fixed by N form a nonempty closed affine subspace, by FH for N. Because N is normal, G maps this subspace to itself, and N acts trivially on it, so G/N acts on it by affine isometries and has a fixed point there, which G fixes (our own). The work went into the Delorme–Guichardet theorem. With the almost-invariant-vector definition one must also show that almost invariant vectors can be found among the vectors fixed by N (our own).

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “The equivalence of (4) and (5) (Property (FH)) is the Delorme-Guichardet theorem.”

**Sources:**

- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### Quotients keep property (T), so a Kazhdan group has finite abelianization

**Remember:** Countable discrete G has property (T) if unitary representations with almost invariant vectors, unit vectors moved &lt; ε by any finite Q ⊂ G and ε &gt; 0, have nonzero invariant vectors.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 20F65. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A countable discrete group G has property (T) if every unitary representation of G with almost invariant vectors has a nonzero invariant vector. A representation has almost invariant vectors if for every finite set Q ⊂ G and every ε &gt; 0 some unit vector is moved by less than ε by each element of Q.

**Problem.** Every quotient of a countable discrete group with property (T) has property (T). Hence such a group has finite abelianization, so neither ℤ nor any nonabelian free group has (T).

**How the definition helps.** A representation of a quotient G/N is a representation of G that is trivial on N, with the same almost invariant vectors and the same invariant vectors, so (T) passes down at once (our own). The abelianization is an abelian, hence amenable, quotient with (T), and an amenable discrete group with (T) is finite. The work went into the facts that abelian groups are amenable and that amenability with (T) forces finiteness.

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “If G has property (T) then G/\[G, G\] is compact.”

**Sources:**

- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### A positive complex structure J makes conjugation by J a Cartan involution of the symplectic group

**Remember:** A Cartan involution of a real polynomial matrix group G is a polynomial automorphism θ with θ∘θ = id whose fixed-point set {g ∈ G(ℂ) : θ(ḡ) = g} is compact.

*True by definition. Confidence: medium.* MSC 22E15 (General properties and structure of real Lie groups), 20G20, 32M15. arXiv math.GR, math.AG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a group of real matrices that polynomial equations define, such as SL<sub>n</sub>(ℝ) or a symplectic group. Let G(ℂ) be the group of complex matrices that satisfy the same equations, and write ḡ for the complex conjugate of g. An involution θ of G is an automorphism that polynomials define and that has θ∘θ equal to the identity. It is a Cartan involution if the group of all g in G(ℂ) with θ(ḡ) = g is compact. For SL<sub>n</sub>(ℝ), the map that sends g to the inverse of its transpose is a Cartan involution, and the compact group is SU(n). On the Lie algebra this map sends X to −Xᵀ.

**Problem.** Let ψ be a symplectic form on a real vector space V, and let J be a linear map with J² = −1, ψ(Jx, Jy) = ψ(x, y) and ψ(x, Jx) &gt; 0 for x ≠ 0. Then the map that sends g to JgJ⁻¹ is a Cartan involution of the symplectic group Sp(ψ). So the group of symplectic maps that commute with J is compact. For V = ℝ², ψ(x, y) = x₁y₂ − x₂y₁ and J with rows (0, −1), (1, 0), this involution of SL₂(ℝ) sends g to the inverse of its transpose, and the compact group is SO(2).

**How the definition helps.** By the definition, the task is to show that the group K of all g in Sp(ψ)(ℂ) with JḡJ⁻¹ = g is compact. Extend ψ to a complex bilinear form on V ⊗ ℂ and put H(x, y) = ψ(x, Jȳ). Then H is a Hermitian form, and H(a + ib, a + ib) = ψ(a, Ja) + ψ(b, Jb), so H is positive definite. For g in K we have gJ = Jḡ, so H(gx, gy) = ψ(gx, gJȳ) = H(x, y). So K is a closed subgroup of the unitary group of H, and it is compact (our own proof). The real matrices in K are the symplectic maps that commute with J. This proof is complete. The general theory gives more: any two Cartan involutions of a semisimple group, a group with no normal connected commutative subgroup, are conjugate, and the real points fixed by a Cartan involution form a maximal compact subgroup. One axiom of a Shimura datum asks that conjugation by h(i) is a Cartan involution of the adjoint group, the quotient of the group by its center.

**Wikipedia:** [Shimura variety](https://en.wikipedia.org/wiki/Shimura_variety). It says: “The adjoint action of h(i) induces a Cartan involution on the adjoint group of G<sub>ℝ</sub>.”

**Sources:**

- [P. Deligne, Variétés de Shimura: interprétation modulaire, et techniques de construction de modèles canoniques, Proc. Sympos. Pure Math. 33, part 2, Amer. Math. Soc., 1979](https://doi.org/10.1090/pspum/033.2/546620)
- [S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Graduate Studies in Mathematics 34, Amer. Math. Soc., 2001](https://doi.org/10.1090/gsm/034)

### Allowing immersed Lie subgroups makes every Lie subalgebra come from a subgroup

**Remember:** An immersed Lie subgroup of G is a subgroup H with a Lie group structure whose inclusion into G is a smooth immersion, allowing a topology finer than the subspace topology.

*Makes the theorem clean to state or prove.* MSC 22E15 (General properties and structure of real Lie groups), 22E60. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An immersed Lie subgroup of a Lie group G is a subgroup H with its own Lie group structure. The inclusion of H into G must be a smooth immersion, but the topology of H may be finer than the subspace topology. So a line of irrational slope wound densely in the two-torus counts.

**Problem.** Connected immersed Lie subgroups of G correspond one-to-one with Lie subalgebras of its Lie algebra.

**How the definition helps.** Each Lie subalgebra gives a left-invariant distribution that is closed under bracket (our own). The Frobenius theorem integrates it to a unique connected leaf through the identity, which is an immersed Lie subgroup (our own). Closed subgroups alone would not suffice. The irrational-slope line in the Lie algebra of the two-torus integrates to a dense leaf, not a closed subgroup.

**Wikipedia:** [Lie group–Lie algebra correspondence](https://en.wikipedia.org/wiki/Lie_group%E2%80%93Lie_algebra_correspondence), [Closed-subgroup theorem](https://en.wikipedia.org/wiki/Closed-subgroup_theorem). It says: “If G is a Lie group and 𝔥 is a Lie subalgebra of Lie(G), then there is a unique connected Lie subgroup (not necessarily closed) H of G with Lie algebra 𝔥.”

**Sources:** none listed.

### Bi-invariant metrics give subgroup geodesics

**Remember:** A bi-invariant Riemannian metric on a Lie group is one preserved by both left and right translations.

*Rules out counterexamples.* MSC 22E15 (General properties and structure of real Lie groups). arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bi-invariant Riemannian metric on a Lie group is a metric that both left and right translations preserve.

**Problem.** For a bi-invariant metric, the geodesics through the identity are exactly the one-parameter subgroups t ↦ exp(tX), with their usual parameter.

**How the definition helps.** For a bi-invariant metric, the Levi-Civita connection on left-invariant fields is ∇ₓY = ½\[X,Y\], so ∇ₓX = 0. So the one-parameter subgroup of X, an integral curve of X, has zero acceleration (our own). A geodesic is unique for each initial velocity, so these are all the geodesics through the identity. A left-invariant metric is not enough: on the real affine group, with orthonormal A, B and \[A,B\] = B, ⟨∇ᵦB,A⟩ = 1 (our own).

**Paper or page:** [Dirichlet-Voronoi domain and injectivity radius of flag manifolds -- equivariant cell structure on O(3)/O(1)³](https://arxiv.org/abs/2011.06338v4). It says: “If g is a bi-invariant Riemannian metric on a Lie group G and if ∇ is the associated Levi-Civita connection, then ∀ X,Y ∈ 𝒳ₗ(G), ∇ₓ Y = ½\[X,Y\].”

**Sources:** none listed.

### Defining exp by one-parameter subgroups makes homomorphisms commute with it

**Remember:** On a Lie group G, the exponential map sends identity tangent vector X to γ<sub>X</sub>(1) for the unique smooth one-parameter subgroup γ<sub>X</sub> : ℝ → G with initial velocity X.

*True by definition. Confidence: medium.* MSC 22E15 (General properties and structure of real Lie groups). arXiv math.DG, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The exponential map of a Lie group G sends a tangent vector X at the identity to exp X = γ<sub>X</sub>(1). Here γ<sub>X</sub> is the unique smooth homomorphism from ℝ to G with initial velocity X, called a one-parameter subgroup.

**Problem.** Let φ be a smooth homomorphism of Lie groups, with derivative dφ at the identity. Then φ(exp X) = exp(dφ(X)) for every X in the Lie algebra.

**How the definition helps.** The composite φ ∘ γ<sub>X</sub> is a smooth homomorphism with initial velocity dφ(X) by the chain rule (our own). Uniqueness identifies it with γ<sub>d</sub>φ(X), and evaluation at time one gives the formula.

**Wikipedia:** [Exponential map (Lie theory)](https://en.wikipedia.org/wiki/Exponential_map_%28Lie_theory%29). It says: “is the unique one-parameter subgroup of G whose tangent vector at the identity is equal to X.”

**Sources:** none listed.

### Discrete central quotients preserve Lie algebras

**Remember:** A subgroup D of a Lie group G is central if it commutes with all of G, and discrete if some identity neighbourhood meets D only at the identity.

*Rules out counterexamples.* MSC 22E15 (General properties and structure of real Lie groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A subgroup D of a Lie group G is central if its elements commute with every element of G. It is discrete if some identity neighbourhood meets D only at the identity.

**Problem.** Let G̃ be the simply connected Lie group with a given finite-dimensional real Lie algebra. The connected Lie groups with that Lie algebra are exactly the quotients of G̃ by discrete central subgroups.

**How the definition helps.** The quotient map by a discrete subgroup D is a covering map, a local isomorphism, so it leaves the Lie algebra unchanged (our own). Conversely, a connected Lie group is the quotient of its universal covering group by a discrete normal kernel. The kernel is central, because conjugation by a connected group cannot move a point of a discrete set. A non-discrete kernel fails: ℝ² modulo a line has a smaller Lie algebra (our own).

**Wikipedia:** [Lie group–Lie algebra correspondence](https://en.wikipedia.org/wiki/Lie_group%E2%80%93Lie_algebra_correspondence). It says: “there is a one-to-one correspondence between quotients of G̃ by discrete central subgroups and connected Lie groups having Lie algebra 𝔤”

**Sources:** none listed.

### Positive roots give complex flags

**Remember:** For maximal torus T of compact connected G, roots are nonzero T-weights on the complexified Lie algebra; a root α is positive if ℓ(α) &gt; 0 for real linear ℓ nonzero on every root.

*Makes the theorem clean to state or prove.* MSC 22E15 (General properties and structure of real Lie groups), 22C05. arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a compact connected Lie group with maximal torus T, whose roots are the nonzero weights of T on the complexified Lie algebra. Choose a real linear functional ℓ that is nonzero on every root, and call a root α positive when ℓ(α) &gt; 0.

**Problem.** Use the positive root spaces as the +i eigenspace on the complexified tangent space of G/T at the identity coset. Translating this choice gives an invariant complex structure on G/T.

**How the definition helps.** Since ℓ is additive, a sum of two positive roots is positive when it is a root. The bracket of the root spaces for α and β lies in the root space for α + β (our own). So the positive root spaces, together with the complexified torus algebra, are closed under bracket. By the integrability criterion, this closure makes the translated eigenspaces an integrable complex structure (our own).

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “Then J is integrable if and only if P is closed under the Lie bracket.”

**Sources:** none listed.

### Simply connected Lie groups are determined by their Lie algebras

**Remember:** A Lie group is simply connected when it is connected and every loop contracts to a point.

*Rules out counterexamples.* MSC 22E15 (General properties and structure of real Lie groups), 22E60. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Lie group is simply connected if it is connected and every loop in it contracts to a point.

**Problem.** Passing to the Lie algebra is an equivalence from the category of simply connected Lie groups to the category of finite-dimensional real Lie algebras.

**How the definition helps.** Because every loop contracts, continuing a local homomorphism along paths does not depend on the path chosen (our own). So Lie’s second theorem integrates each Lie algebra homomorphism to a unique group homomorphism, and the functor is fully faithful. Lie’s third theorem and the universal cover give a simply connected group for each finite-dimensional real Lie algebra (our own). Without simple connectivity it fails: the inverse of the differential of SU(2) → SO(3) does not integrate to a homomorphism SO(3) → SU(2).

**nLab:** [Lie's three theorems](https://ncatlab.org/nlab/show/Lie%27s+three+theorems), [Lie group](https://ncatlab.org/nlab/show/Lie+group), [Lie integration](https://ncatlab.org/nlab/show/Lie+integration). It says: “The category of local Lie groups is equivalent to the category of connected and simply connected Lie groups.”

**Sources:**

- [Jean-Pierre Serre, Lie Algebras and Lie Groups, 1964 lectures at Harvard, Lecture Notes in Math. 1500 (1992)](https://doi.org/10.1007/978-3-540-70634-2)
- [Hans Duistermaat, Johan A. C. Kolk, Lie groups, Springer (2000), Chapter 1](https://doi.org/10.1007/978-3-642-56936-4)

### The determinant formula makes connected nilpotent Lie groups unimodular

**Remember:** A Lie group is unimodular when conjugation by every g preserves Haar volume, meaning \|det Ad(g)\| = 1 where Ad(g) is the derivative of conjugation at the identity.

*True by definition.* MSC 22E15 (General properties and structure of real Lie groups), 28C10. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Lie group is unimodular when conjugation by every element preserves Haar volume. This happens exactly when \|det Ad(g)\| = 1 for every g, where Ad(g) is the derivative of conjugation by g at the identity.

**Problem.** Every connected nilpotent Lie group is unimodular, where nilpotent means that sufficiently long iterated commutators are trivial.

**How the definition helps.** For X in the Lie algebra, Ad(exp X) is the exponential of the nilpotent map ad X (our own). Its determinant is e to the power of the trace of ad X, and that trace is 0 (our own). Exponentials generate a connected Lie group, so every element has \|det Ad(g)\| = 1 (our own). The determinant formula itself comes from how conjugation changes a left-invariant volume form.

**Wikipedia:** [Haar measure](https://en.wikipedia.org/wiki/Haar_measure). It says: “This means also that the modular function can be computed, as the absolute value of the determinant of the adjoint representation.”

**Sources:** none listed.

### Universal complexification extends complex representations uniquely

**Remember:** Universal complexification of real Lie group G is a continuous homomorphism G → C to a complex Lie group factoring any continuous homomorphism to such a group uniquely and holomorphically.

*True by definition.* MSC 22E15 (General properties and structure of real Lie groups), 22E46. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** A universal complexification of a real Lie group G is a continuous homomorphism j from G to a complex Lie group C. Every continuous homomorphism f from G to a complex Lie group must factor as f = h ∘ j for a unique holomorphic homomorphism h.

**Problem.** Each continuous finite-dimensional complex representation of a real Lie group extends uniquely to a holomorphic representation of its universal complexification.

**How the definition helps.** A finite-dimensional complex representation is a continuous homomorphism to GL(V), a complex Lie group, so the universal property is exactly the extension statement (our own). The real work is proving that the universal complexification exists, or that a model such as SL(n,ℂ) for SU(n) has the property (our own).

**Wikipedia:** [Complexification (Lie group)](https://en.wikipedia.org/wiki/Complexification_%28Lie_group%29). It says: “every continuous homomorphism of the original group into another complex Lie group extends compatibly to a complex analytic homomorphism between the complex Lie groups”

**Sources:** none listed.

### Positive gradings give group dilations

**Remember:** A positive grading decomposes a Lie algebra as V₁ ⊕ V₂ ⊕ … with \[Vᵢ, Vⱼ\] ⊂ Vᵢ₊ⱼ, and its dilation by r &gt; 0 scales each vector of Vⱼ by rʲ.

*True by definition.* MSC 22E25 (Nilpotent and solvable Lie groups). arXiv math.GR. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A positive grading of a Lie algebra writes it as a direct sum of subspaces V₁, V₂, … with \[Vᵢ, Vⱼ\] inside Vᵢ₊ⱼ. The dilation with factor r &gt; 0 multiplies each vector of Vⱼ by rʲ.

**Problem.** The dilations of a positively graded finite-dimensional real Lie algebra lift to automorphisms of its simply connected Lie group. The lifts of the dilations by r and s compose to the lift of the dilation by rs.

**How the definition helps.** A dilation preserves brackets because rⁱrʲ = rⁱ⁺ʲ, so it is a Lie algebra automorphism (our own). The dilations by r and s compose to the dilation by rs (our own). Lie’s integration theorem lifts each dilation to a unique automorphism of the simply connected group. Uniqueness carries composition along (our own).

**Paper or page:** [Characteristically nilpotent Lie groups with flat coadjoint orbits](https://arxiv.org/abs/2408.10660v2). It says: “𝔤 admits a family of dilations.”

**Sources:** none listed.

### Heisenberg coefficients integrate modulo the center

**Remember:** An irreducible unitary representation π of locally compact G with center Z is square integrable modulo the center if \|⟨π(g)v, w⟩\| ∈ L²(G/Z) for some nonzero coefficient ⟨π(g)v, w⟩.

*Rules out counterexamples. Confidence: medium.* MSC 22E27 (Representations of nilpotent and solvable Lie groups (special orbital integrals, non-type I representations, etc.)). arXiv math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let π be an irreducible unitary representation of a locally compact group G with center Z. The representation π is square integrable modulo the center if some nonzero coefficient g ↦ ⟨π(g)v,w⟩ has absolute value in L²(G/Z). This makes sense because central elements act by unit scalars, so the absolute value is constant along each coset of Z.

**Problem.** The Schrödinger representation of the real Heisenberg group is square integrable modulo its center, but not square integrable on the full group.

**How the definition helps.** The absolute value of a coefficient is constant along the center, a copy of ℝ, so its square integral over G is infinite (our own). The Schrödinger representation acts on L²(ℝ) by translations and multiplications by phases. Over G/Z, Parseval’s identity makes the square integral proportional to the product of the squared norms of v and w.

**Paper or page:** [Characteristically nilpotent Lie groups with flat coadjoint orbits](https://arxiv.org/abs/2408.10660v2). It says: “π is square-integrable modulo Z”

**Sources:** none listed.

### The squared Vandermonde density turns integrals over U(n) into integrals over diagonal matrices

**Remember:** For maximal torus T of compact connected G, Weyl discriminant D(t) = det(1 − Ad(t)) on G's tangent space at 1 mod T is the Jacobian of (gT, t) ↦ gtg⁻¹, and ∏<sub>j&lt;k</sub> \|tⱼ − tₖ\|² on U(n).

*True by definition. Confidence: medium.* MSC 22E30 (Analysis on real and complex Lie groups), 28C10, 60B20. arXiv math.RT, math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let G be a compact connected Lie group and T a maximal torus, each with its invariant measure of total mass 1. For the unitary group U(n), T is the group of diagonal matrices t with entries t₁, …, tₙ on the unit circle. Every element of G is conjugate to an element of T. The Weyl discriminant D(t) is the determinant of 1 − Ad(t) on the tangent space of G at 1 modulo that of T, where Ad(t) is conjugation by t. It is the Jacobian of the map (gT, t) ↦ gtg⁻¹ from (G/T) × T to G. For U(n), D(t) is the product of \|tⱼ − tₖ\|² over j &lt; k.

**Problem.** The Weyl integration formula: if f is continuous on G and constant on conjugacy classes, the integral of f over G is 1/\|W\| times the integral of f(t)D(t) over T, where W is the Weyl group, of order n! for U(n). So the eigenvalues of a random unitary matrix have density (1/n!) ∏\|tⱼ − tₖ\|² on T. For SU(2), with eigenvalues e<sup>iθ</sup> and e<sup>−iθ</sup>, θ in \[0, π\] has density (2/π) sin²θ.

**How the definition helps.** Since D is a Jacobian, the formula is the change of variables for the map (gT, t) ↦ gtg⁻¹. A matrix with distinct eigenvalues has \|W\| preimages, one for each order of the eigenvalues, and the other matrices have measure 0. The work is to compute the Jacobian. For U(n), Ad(t) multiplies the matrix entry in place (j, k) by tⱼ/tₖ, so D(t) is the product of 1 − tⱼ/tₖ over j ≠ k, and the factors for (j, k) and (k, j) multiply to \|tⱼ − tₖ\|² (our own calculation).

**Wikipedia:** [Weyl integration formula](https://en.wikipedia.org/wiki/Weyl_integration_formula). It says: “In mathematics, the Weyl integration formula, introduced by Hermann Weyl, is an integration formula for a compact connected Lie group G in terms of a maximal torus T.”

**Sources:**

- [H. Weyl, Theorie der Darstellung kontinuierlicher halb-einfacher Gruppen durch lineare Transformationen. I, II, III, Math. Z. 23 (1925), 271–309, and 24 (1926), 328–376 and 377–395](https://doi.org/10.1007/BF01506234)
- [B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd edition, Graduate Texts in Mathematics 222, Springer, 2015](https://doi.org/10.1007/978-3-319-13467-3)

### The orbital integral of the integer-matrix function counts lattices

**Remember:** The orbital integral of f at A integrates f(g⁻¹Ag) over the centralizer cosets G<sub>A</sub>·g using an invariant measure.

*True by definition. Confidence: medium.* MSC 22E35 (Analysis on p-adic Lie groups), 11F72, 22E50. arXiv math.RT, math.NT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let G be a group of invertible matrices, A an element of G and G<sub>A</sub> the centralizer of A. The orbital integral of a test function f at A is the integral of f(g⁻¹Ag) over the cosets G<sub>A</sub>·g, with an invariant measure. The matrix g⁻¹Ag is the same linear map written in the basis formed by the columns of g, so the integral adds up f over the ways to write A in different bases. For a finite group it is the sum of f over the conjugates of A. It is an average in the strict sense only when the set of conjugates has finite measure.

**Problem.** Let G = GLₙ(ℚₚ), give K = GLₙ(ℤₚ) measure 1, and let f be the characteristic function of K. Let A in G be diagonalizable over an algebraic closure of ℚₚ, with distinct eigenvalues. Then the orbital integral of f at A is a count of the lattices L in ℚₚⁿ with AL = L: one term for each orbit of G<sub>A</sub> on these lattices, equal to 1 divided by the measure of the subgroup of G<sub>A</sub> that fixes L.

**How the definition helps.** The definition turns the integral into a count in one step. The matrix g⁻¹Ag lies in K exactly when A maps the lattice g·ℤₚⁿ onto itself, because g⁻¹Ag is A written in a basis of this lattice (our own). The cosets gK correspond to the lattices, so the integral becomes a sum over lattices (our own). For A = diag(a, b) with a, b and a − b units of ℤₚ, each such lattice is the sum of a lattice in each coordinate line, the invertible diagonal matrices carry any one of them to any other, and the orbital integral is 1 when the diagonal matrices in K have measure 1 (our own). The usual route writes g in coordinates, for example by the Iwasawa decomposition, and integrates, which is much longer (our own).

**Wikipedia:** [Selberg trace formula](https://en.wikipedia.org/wiki/Selberg_trace_formula). It says: “The terms ∫<sub>Gᵞ∖G</sub> φ(x⁻¹γx) dx are orbital integrals.”

**Sources:** none listed.

### Nonpositive curvature of G/K makes all maximal compact subgroups of a semisimple Lie group conjugate

**Remember:** A Hadamard manifold is complete, simply connected, and nonpositively curved, while G/K is the G-invariant symmetric space for K fixed by a Cartan involution.

*True by definition.* MSC 22E46 (Semisimple Lie groups and their representations), 53C35. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** A Hadamard manifold is a complete, simply connected Riemannian manifold of nonpositive sectional curvature. For a connected semisimple Lie group G with finite centre, let K be the compact subgroup fixed by a Cartan involution; for SL<sub>n</sub>(ℝ) the involution is the inverse transpose and K = SO(n). The symmetric space of G is G/K with a G-invariant Riemannian metric.

**Problem.** Let G be a connected semisimple Lie group with finite centre. Every compact subgroup of G lies in a conjugate of K, so K is a maximal compact subgroup and all maximal compact subgroups of G are conjugate.

**How the definition helps.** The symmetric space G/K is a Hadamard manifold on which G acts by isometries, so a compact subgroup H has bounded orbits and fixes the circumcentre g·o of one of them, where o is the point with stabilizer K. The stabilizer of g·o is gKg<sup>-1</sup>, so H lies in gKg<sup>-1</sup> (our own). The work went into showing that G/K is a Hadamard space, which the page derives from Mostow's estimate on the exponential map, and into the fixed point theorem of Cartan and of Bruhat and Tits.

**Wikipedia:** [Maximal compact subgroup](https://en.wikipedia.org/wiki/Maximal_compact_subgroup). It says: “In particular a compact group acting by isometries must fix the circumcenter of each of its orbits.”

**Sources:**

- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### The Weyl character formula gives the dimension of every irreducible representation as a product

**Remember:** The Weyl character formula expresses the character of irreducible representation V(λ) as ∑ sgn(w)e<sup>w(λ+ρ)</sup> divided by ∑ sgn(w)e<sup>wρ</sup>, with ρ half the sum of positive roots.

*Makes the theorem clean to state or prove.* MSC 22E46 (Semisimple Lie groups and their representations), 17B10. arXiv math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** The character of a representation V of the unitary group U(n) sends g to the trace of g on V; its values at the diagonal matrices t, with entries t₁, …, tₙ, determine it. The irreducible representations V(λ) are indexed by their highest weights, integers λ₁ ≥ ⋯ ≥ λₙ. The Weyl character formula says that the character of V(λ) at t is a quotient of two n × n determinants, with (j, k) entry tⱼ<sup>λₖ+n−k</sup> above and tⱼ<sup>n−k</sup> below. For a compact connected Lie group it is the sum of sgn(w) e<sup>w(λ+ρ)</sup> over the Weyl group divided by the sum of sgn(w) e<sup>wρ</sup>, with ρ half the sum of the positive roots.

**Problem.** The Weyl dimension formula: the dimension of V(λ) is the product of (λⱼ − λₖ + k − j)/(k − j) over the pairs j &lt; k, and in general the product of ⟨λ + ρ, α⟩/⟨ρ, α⟩ over the positive roots α. For SU(2) the representation of highest weight m has character sin((m + 1)θ)/sin θ and dimension m + 1. For U(3) and λ = (2, 1, 0) the formula gives 2 · 2 · 2 = 8.

**How the definition helps.** The dimension is the character at the identity, but there both determinants are zero. The character is a polynomial in t, so put tⱼ = x<sup>n−j</sup> for a real number x. Then both determinants are Vandermonde determinants, in the numbers x<sup>λₖ+n−k</sup> and x<sup>n−k</sup>, and each is a product of differences. For a pair j &lt; k the quotient of the two factors tends to (λⱼ − λₖ + k − j)/(k − j) as x → 1 (our own calculation). The work is the character formula itself, which Weyl proved with his integration formula.

**Wikipedia:** [Weyl character formula](https://en.wikipedia.org/wiki/Weyl_character_formula). It says: “The specialization is not completely trivial, because both the numerator and denominator of the Weyl character formula vanish to high order at the identity element, so it is necessary to take a limit of the trace of an element tending to the identity, using a version of L'Hôpital's rule.”

**Sources:**

- [H. Weyl, Theorie der Darstellung kontinuierlicher halb-einfacher Gruppen durch lineare Transformationen. I, II, III, Math. Z. 23 (1925), 271–309, and 24 (1926), 328–376 and 377–395](https://doi.org/10.1007/BF01506234)
- [B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd edition, Graduate Texts in Mathematics 222, Springer, 2015](https://doi.org/10.1007/978-3-319-13467-3)

### A commutative Hecke algebra gives an irreducible spherical representation one line of fixed vectors

**Remember:** A spherical representation of GLₙ(F) has every vector fixed by some open subgroup and contains a nonzero vector fixed by GLₙ(O).

*True by definition.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F70, 43A90. arXiv math.RT, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let F be a p-adic field with integer ring O, G = GLₙ(F) and K = GLₙ(O). A spherical representation, also called unramified, is a smooth representation of G that contains a nonzero vector v with kv = v for every k in K. Smooth means that each vector is fixed by some open subgroup.

**Problem.** In an irreducible spherical representation of GLₙ(F), the K-fixed vectors form a line.

**How the definition helps.** The K-fixed vectors are a module over the spherical Hecke algebra, and for an irreducible representation this module has no proper submodule except zero (our own). The spherical Hecke algebra is commutative. The module has countable dimension, so by Schur's lemma each operator of the algebra acts on it by a scalar. Then every line is a submodule and the module is one line (our own). The work is the commutativity, which follows from the Satake isomorphism or from Gelfand's transpose argument (our own). Without irreducibility the statement fails, since a direct sum of two such representations has a plane of fixed vectors (our own).

**Wikipedia:** [Gelfand pair](https://en.wikipedia.org/wiki/Gelfand_pair). It says: “For any continuous locally convex irreducible representation π of G, the space π<sup>K</sup> of K-invariant vectors in π is no more than one-dimensional.”

**Sources:**

- [Martin H. Weissman, Representations of p-adic groups for the modularity seminar, lecture notes (8 January 2010), Section 5 (the case GL₂)](https://math.stanford.edu/~conrad/modseminar/pdf/L09.pdf)
- [P. Cartier, Representations of p-adic groups: a survey, Proc. Sympos. Pure Math. 33, part 1 (1979) 111–155](https://doi.org/10.1090/pspum/033.1/546593)

### The Iwasawa decomposition leaves one line of spherical vectors in an unramified principal series

**Remember:** A spherical vector for a group G with compact subgroup K, such as GLₙ(O) inside GLₙ(F), is a vector v satisfying kv = v for every k in K.

*True by definition. Confidence: medium.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F70. arXiv math.RT, math.NT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** Let a group G act linearly on a space V, and let K be a chosen compact subgroup. A spherical vector is a vector v with kv = v for every k in K. In the Langlands setting, G = GLₙ(F) for a p-adic field F with integer ring O, and K = GLₙ(O).

**Problem.** Let B be the upper triangular subgroup of GLₙ(F), and let χ be a character of B that is trivial on B ∩ K and on the matrices with 1s on the diagonal. Let G act by right translation on the locally constant functions f with f(bg) = χ(b)f(g) for all b in B. Then the spherical vectors of this representation form a line.

**How the definition helps.** A spherical vector here is a function with f(bk) = χ(b)f(1), because kv = v means f(gk) = f(g) (our own). The Iwasawa decomposition says that every g is a product bk, so f(1) determines f (our own). The formula is consistent because χ is trivial on B ∩ K, so the line is not zero (our own). The work is the Iwasawa decomposition, which is column reduction over O (our own).

**Wikipedia:** [Iwasawa decomposition](https://en.wikipedia.org/wiki/Iwasawa_decomposition). It says: “the group GLₙ(F) can be written as a product of the subgroup of upper-triangular matrices and the (maximal compact) subgroup GLₙ(O<sub>F</sub>)”

**Sources:**

- [Daniel Bump, Automorphic Forms and Representations, Cambridge University Press (1997)](https://doi.org/10.1017/CBO9780511609572)
- [P. Cartier, Representations of p-adic groups: a survey, Proc. Sympos. Pure Math. 33, part 1 (1979) 111–155](https://doi.org/10.1090/pspum/033.1/546593)

### The spherical Hecke algebra labels each unramified representation by a list of scalars

**Remember:** The spherical Hecke algebra H(G, K) for G = GLₙ(F) and K = GLₙ(O) is the convolution algebra of compactly supported, bi-K-invariant functions on G.

*True by definition. Confidence: medium.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F70, 20G05. arXiv math.RT, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let G = GLₙ(F) for a p-adic field F with integer ring O, and K = GLₙ(O). The spherical Hecke algebra H(G, K) consists of the compactly supported functions on G that are invariant under K on both sides, with convolution as product. A function f acts on any smooth representation by v ↦ ∫ f(g) gv dg, and this operator sends every vector to a K-fixed vector. So the owner's operators on K-fixed vectors are the action of this one algebra, which is the same for all representations.

**Problem.** Two irreducible unramified representations of GLₙ(F) are isomorphic exactly when every element of the spherical Hecke algebra acts by the same scalar on their lines of K-fixed vectors.

**How the definition helps.** Sending a representation to its K-fixed vectors is a bijection from irreducible representations with a nonzero K-fixed vector to simple modules over H(G, K), up to isomorphism. The algebra is commutative, so a simple module is a line, and a line is known by its scalars (our own). The work is the bijection, and the Satake isomorphism, which gives the commutativity. For GL₂ the scalars amount to an unordered pair of nonzero complex numbers.

**Wikipedia:** [Hecke algebra of a pair](https://en.wikipedia.org/wiki/Hecke_algebra_of_a_pair). It says: “can be endowed with a structure of an associative algebra under the operation of convolution”

**Sources:**

- [Martin H. Weissman, Representations of p-adic groups for the modularity seminar, lecture notes (8 January 2010), Section 5 (the case GL₂)](https://math.stanford.edu/~conrad/modseminar/pdf/L09.pdf)
- [Ichirō Satake, Theory of spherical functions on reductive algebraic groups over p-adic fields, Publ. Math. IHÉS 18 (1963) 5–69](https://doi.org/10.1007/BF02684781)

### Brackets give coadjoint symplectic forms

**Remember:** On a coadjoint orbit in the dual Lie algebra, the Kirillov–Kostant–Souriau form pairs generated tangent vectors X♯ and Y♯ at ξ via ω\_ξ(X♯, Y♯) = ξ(\[X, Y\]).

*Makes the theorem clean to state or prove.* MSC 22E60 (Lie algebras of Lie groups). arXiv math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A coadjoint orbit is an orbit of a Lie group acting on the dual of its Lie algebra. Each Lie algebra element X generates a tangent vector X♯ at each point ξ of the orbit. The Kirillov–Kostant–Souriau form on the orbit is ω\_ξ(X♯,Y♯) = ξ(\[X,Y\]).

**Problem.** The Kirillov–Kostant–Souriau form is a well-defined symplectic form on each coadjoint orbit. That is, it is an alternating pairing of tangent vectors with zero kernel and zero exterior derivative.

**How the definition helps.** The tangent vector X♯ at ξ is zero exactly when ξ(\[X,Y\]) = 0 for all Y. So the formula does not depend on the choice of X and Y, and it has zero kernel (our own). Closedness holds because dω expands into a sum of three nested brackets, which vanishes by the Jacobi identity.

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “ω is a symplectic 2-form on Oλ and the coadjoint action is Hamiltonian with Lie algebra homomorphism μ.”

**Sources:** none listed.

### Defining the bracket by differentiating conjugation makes ad the derivative of Ad

**Remember:** The adjoint map Ad(g) differentiates conjugation h ↦ ghg⁻¹ at the identity, and the Lie bracket \[X, Y\] differentiates Ad(exp(tX))Y at t = 0.

*True by definition. Confidence: medium.* MSC 22E60 (Lie algebras of Lie groups), 22E15. arXiv math.DG, math.RT. Level 3: graduate. Mechanism: Bespoke (domain-specific).

**Definition.** For g in a Lie group G, the adjoint map Ad(g) is the derivative at the identity of h ↦ ghg⁻¹. The Lie bracket \[X,Y\] of tangent vectors X, Y at the identity is the derivative of Ad(exp(tX))Y at t = 0.

**Problem.** The derivative of Ad at the identity is ad, the map sending X to the operator Y ↦ \[X, Y\].

**How the definition helps.** The curve exp(tX) starts at the identity with velocity X, so differentiating Ad along it gives dAd(X). Evaluating on Y gives \[X,Y\] directly. The equivalence with the vector-field bracket follows from the flow formula for left-invariant fields (our own).

**nLab:** [adjoint action](https://ncatlab.org/nlab/show/adjoint+action). It says: “Differentiating the above example also in the second argument, yields the adjoint action of a Lie algebra on itself”

**Sources:** none listed.

### Left-invariant fields preserve brackets under differentiation

**Remember:** Extending tangent vectors at the identity by left translation yields left-invariant vector fields, and their operator commutator XY − YX is the Lie bracket \[X, Y\].

*True by definition.* MSC 22E60 (Lie algebras of Lie groups). arXiv math.GR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** Each tangent vector X at the identity of a Lie group extends by left translations to a left-invariant vector field. The Lie bracket \[X,Y\] is the commutator XY − YX of these fields, viewed as differential operators on smooth functions.

**Problem.** The derivative at the identity of a smooth Lie group homomorphism preserves the Lie bracket.

**How the definition helps.** A homomorphism φ carries left translations to left translations, so X(f∘φ) = (dφ(X)f)∘φ for every smooth f (our own). So composing with φ turns the field of dφ(X) into the field of X, and hence turns commutators into commutators (our own). Evaluating at the identity gives dφ\[X,Y\] = \[dφ(X), dφ(Y)\] (our own).

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “Then by taking the derivative of φ at e we obtain a homomorphism of Lie algebras”

**Sources:** none listed.

### Left-invariant vector fields make the Jacobi identity free for Lie groups

**Remember:** The Lie algebra of a Lie group G consists of its left-invariant vector fields as differential operators on smooth functions, with bracket \[X, Y\] = XY − YX.

*True by definition.* MSC 22E60 (Lie algebras of Lie groups), 17B66. arXiv math.DG, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Lie algebra of a Lie group G consists of its left-invariant vector fields, viewed as differential operators on smooth functions. Its bracket is the commutator \[X,Y\] = XY − YX.

**Problem.** The bracket of left-invariant vector fields satisfies the Jacobi identity.

**How the definition helps.** Commutators of linear operators always satisfy the Jacobi identity, as expanding the twelve terms shows (our own). The commutator of two left-invariant fields is again left-invariant, so the bracket stays inside the Lie algebra.

**Wikipedia:** [Lie group](https://en.wikipedia.org/wiki/Lie_group). It says: “Vector fields on any smooth manifold M can be thought of as derivations X of the ring of smooth functions on the manifold”

**Sources:** none listed.

### Compact generation connects coset graphs

**Remember:** A compactly generated group has a compact generating set, and its Cayley–Abels graph is connected of finite valency with transitive G-action and compact open vertex stabilizers.

*Rules out counterexamples.* MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A group is compactly generated if some compact subset generates it as an abstract group. A Cayley–Abels graph of G is a connected graph of finite valency on which G acts transitively on vertices with compact open vertex stabilizers.

**Problem.** A locally compact group whose connected components are singletons admits a Cayley–Abels graph exactly when it is compactly generated.

**How the definition helps.** Van Dantzig’s theorem gives a compact open subgroup U, and finitely many double cosets UsU cover the compact generating set (our own). Joining gU to gusU for each such s and each u in U gives a connected graph of finite valency on G/U (our own). Conversely, connectivity makes U and finitely many neighbour representatives generate G, and that set is compact. An infinite discrete direct sum of two-element groups is not compactly generated and has no such graph (our own).

**Paper or page:** [Discretisable quasi-actions I: Topological completions and hyperbolicity](https://arxiv.org/abs/2207.04401v2). It says: “Let G be a compactly generated locally compact group containing a compact open subgroup. Then G acts geometrically on its Cayley–Abels graph.”

**Sources:** none listed.

### Lie quotients detect dense powers

**Remember:** A Lie quotient of a connected locally compact Hausdorff group G is any Lie group G/K formed modulo a compact normal subgroup K.

*True by definition.* MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 4: research. Mechanism: Test Against Probes.

**Definition.** A Lie quotient of a connected locally compact Hausdorff group G is a quotient G/K, by a compact normal subgroup K, that is a Lie group.

**Problem.** Fix a connected locally compact Hausdorff group G and a positive integer k. The kth powers are dense in G exactly when they are dense in every Lie quotient of G.

**How the definition helps.** By the Gleason–Yamabe theorem, G carries the inverse limit topology of its Lie quotients. So every nonempty open set of G contains the preimage of a nonempty open set of one Lie quotient. If xᵏK lies in an open set V of G/K, then xᵏ lies in the preimage of V (our own). Conversely, each quotient map sends dense sets onto dense sets and kth powers to kth powers (our own).

**Paper or page:** [Cartan subgroups in connected locally compact groups](https://arxiv.org/abs/2310.15564v1). It says: “Then Pₖ(G) is dense in G if and only if Pₖ(Gα) is dense in Gα for every α.”

**Sources:**

- [Arunava Mandal and Riddhi Shah, Cartan subgroups in connected locally compact groups (2023), Lemma 8.1](https://arxiv.org/abs/2310.15564v1)

### Tidy subgroups make the modular function a ratio of scales

**Remember:** In a totally disconnected locally compact group, the scale s(x) minimizes \[xUx⁻¹ : xUx⁻¹ ∩ U\] over compact open subgroups U, and a U attaining this minimum is tidy for x.

*True by definition. Confidence: medium.* MSC 22D05 (General properties and structure of locally compact groups), 22D45. arXiv math.GR. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** In a totally disconnected locally compact group G, the scale s(x) of an element x is the least value of the index \[xUx<sup>-1</sup> : xUx<sup>-1</sup> ∩ U\] over all compact open subgroups U. A compact open subgroup is tidy for x if it attains this least value.

**Problem.** For every element x of a totally disconnected locally compact group, the modular function is Δ(x) = s(x)/s(x<sup>-1</sup>), where Δ(x) is the factor by which conjugation by x multiplies Haar measure. So the group is unimodular exactly when s(x) = s(x<sup>-1</sup>) for every x.

**How the definition helps.** For every compact open subgroup U, counting cosets of xUx<sup>-1</sup> ∩ U gives Δ(x) = \[xUx<sup>-1</sup> : xUx<sup>-1</sup> ∩ U\] / \[U : xUx<sup>-1</sup> ∩ U\], and the second index equals \[x<sup>-1</sup>Ux : x<sup>-1</sup>Ux ∩ U\], the index that defines s(x<sup>-1</sup>) (our own). The ratio is the same for every U, so a subgroup that is tidy for x gives the least value of both indices, and these are s(x) and s(x<sup>-1</sup>) (our own). The work goes into van Dantzig's theorem that compact open subgroups exist, and into Willis's theorem that the tidy subgroups are exactly those with the structure U = U\_+U\_− = U\_−U\_+ by which Wikipedia defines them; that theorem is what makes the scale computable.

**Wikipedia:** [Totally disconnected group](https://en.wikipedia.org/wiki/Totally_disconnected_group). It says: “The modular function on G is given by Δ(x)=s(x)s(x<sup>-1</sup>)<sup>-1</sup>.”

**Sources:**

- [G. A. Willis, The structure of totally disconnected, locally compact groups, Mathematische Annalen 300 (1994), 341–363](https://doi.org/10.1007/BF01450491)
- [G. A. Willis, Further properties of the scale function on a totally disconnected group, Journal of Algebra 237 (2001), 142–164](https://doi.org/10.1006/jabr.2000.8584)

### Translation-like actions make a Burnside-type theorem true for locally compact groups

**Remember:** A translation-like ℤ-action on G is free, right-translating finite-partition pieces; Borel and clopen versions take Borel or clopen pieces and a Borel set meeting each orbit once.

*Makes the theorem clean to state or prove.* MSC 22D05 (General properties and structure of locally compact groups), 20F65. arXiv math.GR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** A translation-like action of ℤ on G is free, and each integer acts by right translations on the pieces of a finite partition of G. In the Borel version the pieces are Borel and some Borel set meets each orbit exactly once. The clopen version is a Borel version whose pieces are also open and closed.

**Problem.** Let G be a locally compact group generated by a compact set. G is noncompact exactly when it admits a Borel, or equivalently clopen, translation-like action of ℤ.

**How the definition helps.** Piecewise translations give free integer steps even in groups with no element of infinite order (our own). They preserve right Haar measure, so the disjoint translates of a set meeting each orbit once would give compact G measure zero or infinity. The locally compact geometric Burnside theorem supplies a clopen action for every noncompact compactly generated G (our own).

**Paper or page:** [The Burnside problem for locally compact groups](https://arxiv.org/abs/1812.11743v1). It says: “G is non-compact. G admits a Borel (or equivalently clopen) translation-like action by ℤ.”

**Sources:**

- [Thibaut Dumont, Thibault Pillon, The Burnside problem for locally compact groups, arXiv:1812.11743v1 (2018)](https://arxiv.org/abs/1812.11743v1)

### Compact normal quotients preserve scale

**Remember:** The scale s(g) in a totally disconnected locally compact group is the U-independent limit of the nth roots of the number of right cosets Ugⁿu for u in a compact open subgroup U.

*True by definition.* MSC 22D45 (Automorphism groups of locally compact groups). arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The scale s(g) of an element g of a totally disconnected locally compact group measures how fast g spreads a compact open subgroup U. It is the limit of the nth roots of the number of right cosets Ugⁿu with u in U. The limit does not depend on U.

**Problem.** Quotienting a totally disconnected locally compact group by a compact normal subgroup does not change the scale of any element.

**How the definition helps.** The scale counts cosets, and the quotient map by a compact normal subgroup matches these counts exactly (our own). The preimage of a compact open subgroup of the quotient is compact open, because the quotient map is proper. Projection identifies the coset spaces and their orbits, so the limits agree (our own).

**Paper or page:** [Cayley--Abels graphs and invariants of totally disconnected, locally compact groups](https://arxiv.org/abs/2105.12630), [Cayley--Abels graphs and invariants of totally disconnected, locally compact groups](https://arxiv.org/abs/2105.12630). It says: “If g ∈ G, then s₍G⁄K₎(gK) = s(g).”

**Sources:** none listed.

### Growth makes scale exponentiate

**Remember:** For a compact open subgroup U of a totally disconnected locally compact Hausdorff group, the scale s(g) is the limit of the nth roots of the number of right cosets Ugⁿu for u ∈ U.

*True by definition.* MSC 22D45 (Automorphism groups of locally compact groups). arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let U be a compact open subgroup of a totally disconnected locally compact Hausdorff group G. The scale s(g) of an element g is the limit of the nth roots of the number of right cosets Ugⁿu with u in U. It measures how fast g spreads U.

**Problem.** For every positive integer m, the scale of gᵐ is the mth power of the scale of g.

**How the definition helps.** The nth coset count for gᵐ is the (mn)th coset count for g (our own). So its nth root is the mth power of the (mn)th root, which tends to s(g)ᵐ (our own). The real work is the orbit growth theorem: the limit exists and does not depend on U.

**Paper or page:** [Cayley--Abels graphs and invariants of totally disconnected, locally compact groups](https://arxiv.org/abs/2105.12630). It says: “If g ∈ G then s(g) = limₙ→∞ \|(αgⁿ)G₍α₎\|¹⁄ⁿ”

**Sources:** none listed.

### Counting separating edges makes groups acting properly on trees a-T-menable

**Remember:** A countable group has the Haagerup property if a conditionally negative definite ψ(h⁻¹g) = ‖ξ<sub>g</sub> − ξ<sub>h</sub>‖² ≥ 0 in a real Hilbert space has ψ(e) = 0 and finite {g : ψ(g) ≤ R}.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 20E08, 43A35. arXiv math.GR, math.OA. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A countable group G has the Haagerup property if it has a proper conditionally negative definite function ψ: G → \[0, ∞). Conditionally negative definite, with ψ(e) = 0, means that ψ(h⁻¹g) = ‖ξ<sub>g</sub> − ξ<sub>h</sub>‖² for some vectors ξ<sub>g</sub> in a real Hilbert space, and proper means that each set {g : ψ(g) ≤ R} is finite.

**Problem.** Let a countable group G act on a tree so that, for each vertex v and each R, only finitely many g in G have d(v, gv) ≤ R. Then G has the Haagerup property; in particular finitely generated free groups have it (Haagerup).

**How the definition helps.** For a vertex x let χ<sub>x</sub> be the indicator of the oriented edges that point towards x. Then ‖χ<sub>x</sub> − χ<sub>y</sub>‖² is twice the number of edges that separate x from y, which is twice the tree distance (our own). So ψ(g) = d(v, gv) has the form ‖ξ<sub>g</sub> − ξ<sub>h</sub>‖² with ξ<sub>g</sub> = (χ<sub>gv</sub> − χ<sub>v</sub>)/√2, and it is proper by the condition on the action. The work went into the equivalence of this definition with the proper affine action and with Haagerup's approximation property, which is what the applications use.

**Wikipedia:** [Haagerup property](https://en.wikipedia.org/wiki/Haagerup_property). It says: “There is a proper continuous conditionally negative definite function”

**Sources:**

- [U. Haagerup, An example of a non nuclear C\*-algebra, which has the metric approximation property, Inventiones Mathematicae 50 (1978), 279–293](https://doi.org/10.1007/BF01410082)
- [P.-A. Cherix, M. Cowling, P. Jolissaint, P. Julg, A. Valette, Groups with the Haagerup Property, Birkhäuser, 2001](https://doi.org/10.1007/978-3-0348-8237-8)

### Defining a-T-menability by a proper affine action makes the orbit map a coarse embedding

**Remember:** A countable group is a-T-menable via a proper affine isometric Hilbert action, and coarse embeddings satisfy ρ\_−(d(x,y)) ≤ ‖f(x)−f(y)‖ ≤ ρ\_+(d(x,y)) with nondecreasing ρ\_± and ρ\_−(t) → ∞.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 46B85, 20F65. arXiv math.GR, math.OA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A countable group is a-T-menable, or has the Haagerup property, if it has a proper affine isometric action on a Hilbert space: g·v = π(g)v + b(g) with π a unitary representation, and ‖b(g)‖ → ∞ as g leaves every finite set. A coarse embedding of a metric space into a Hilbert space is a map f with ρ\_−(d(x,y)) ≤ ‖f(x) − f(y)‖ ≤ ρ\_+(d(x,y)) for nondecreasing functions ρ\_− and ρ\_+, where ρ\_−(t) → ∞ as t → ∞.

**Problem.** Every finitely generated a-T-menable group, with a word metric, has a coarse embedding into a Hilbert space. This covers finitely generated amenable groups, Coxeter groups, and groups that act properly on trees or on CAT(0) cube complexes.

**How the definition helps.** The orbit map g ↦ b(g) = g·0 is the embedding: since the action is isometric, ‖b(g) − b(h)‖ = ‖b(h<sup>-1</sup>g)‖, which depends only on h<sup>-1</sup>g (our own). The triangle inequality bounds this by a constant times the word length of h<sup>-1</sup>g, and properness makes it tend to infinity with that length, which gives ρ\_+ and ρ\_− (our own). The other definitions, by positive definite functions or by unitary representations whose coefficients vanish at infinity, do not show a map into Hilbert space directly (our own). The work went into the equivalence of the definitions and into building a proper action for each class, for example from walls in trees and cube complexes (our own).

**Wikipedia:** [Haagerup property](https://en.wikipedia.org/wiki/Haagerup_property). It says: “Groups with the Haagerup property are also uniformly embeddable into a Hilbert space.”

**Sources:**

- [P.-A. Cherix, M. Cowling, P. Jolissaint, P. Julg and A. Valette, Groups with the Haagerup Property: Gromov's a-T-menability, Progress in Mathematics 197, Birkhäuser (2001)](https://doi.org/10.1007/978-3-0348-8237-8)

### Fixed points on Hilbert space give Kazhdan groups fixed points on trees

**Remember:** Property FH means every affine isometric action on a real Hilbert space has a fixed point, while Serre's property FA means every edge-inversion-free action on a tree fixes a vertex.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 20E08. arXiv math.GR. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A group has property FH if every affine isometric action of it on a real Hilbert space has a fixed point; for countable groups this is equivalent to property (T), by the Delorme–Guichardet theorem. A group has Serre's property FA if every action of it on a tree that inverts no edge fixes a vertex.

**Problem.** Watatani's theorem: every countable group with property (T) has property FA. So it is not an amalgamated free product or an HNN extension in a nontrivial way.

**How the definition helps.** A tree embeds in a Hilbert space with squared distance equal to twice the tree distance: send each vertex x to the indicator of the oriented edges that point towards x. Two such indicators differ on exactly the oriented edges between the two vertices, so the tree action becomes an affine isometric action on ℓ² of the oriented edges (our own). FH gives a fixed point there, so every orbit in the tree is bounded, and a group with a bounded orbit in a tree fixes a vertex when it inverts no edge. The work went into the Delorme–Guichardet theorem, which links FH to the almost-invariant-vector definition of (T).

**Wikipedia:** [Serre's property FA](https://en.wikipedia.org/wiki/Serre%27s_property_FA), [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “It is a theorem of Watatani that Kazhdan's property (T) implies property FA, but not conversely.”

**Sources:**

- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### Property (τ) asks for a spectral gap only where expanders need one

**Remember:** Property (τ) for finite-index normal subgroups N<sub>i</sub> gives ε &gt; 0 so every unit vector moves ≥ ε under some s ∈ S in any unitary G/N<sub>i</sub>-representation with no nonzero invariant vector.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 05C48, 11F72. arXiv math.GR, math.NT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Let G be a group with finite generating set S, and let N<sub>i</sub> be a family of normal subgroups of finite index. G has property (τ) with respect to the N<sub>i</sub> if there is ε &gt; 0 such that, in every unitary representation of G that factors through some quotient G/N<sub>i</sub> and has no nonzero invariant vector, every unit vector is moved a distance at least ε by some element of S. Property (T) asks the same of all unitary representations of G.

**Problem.** The Cayley graphs of the quotients G/N<sub>i</sub> with respect to the image of S form an expander family (each vertex set with at most half the vertices has at least c times its size in edges leaving it, for one c &gt; 0) exactly when G has property (τ) with respect to the N<sub>i</sub>. By Selberg's theorem SL<sub>2</sub>(ℤ) has property (τ) with respect to its principal congruence subgroups, so the Cayley graphs of the groups SL<sub>2</sub>(ℤ/pℤ) for a fixed generating set of SL<sub>2</sub>(ℤ) are expanders, although SL<sub>2</sub>(ℤ) does not have property (T).

**How the definition helps.** A representation that factors through the finite group G/N<sub>i</sub> is built from pieces of the functions on G/N<sub>i</sub>, so property (τ) is one Kazhdan constant for the mean-zero functions on all the quotients, which is the only place where expansion needs it (our own). The constant gives expansion by testing it on indicator functions, and the converse is the discrete Cheeger inequality. Property (T) fails for SL<sub>2</sub>(ℤ) because it has a free subgroup of finite index, which maps onto ℤ (our own). The work went into Selberg's 3/16 theorem on the Laplacian of congruence quotients of the hyperbolic plane, and into its transfer to the Cayley graphs.

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “although SL(2,Z) has property (τ) with respect to principal congruence subgroups, by Selberg's theorem”

**Sources:**

- [A. Lubotzky, Discrete Groups, Expanding Graphs and Invariant Measures, Birkhäuser, 1994](https://doi.org/10.1007/978-3-0346-0332-4)

### The C<sub>0</sub>-representation definition of the Haagerup property makes amenable groups a-T-menable

**Remember:** A second countable locally compact group has the Haagerup property if a strongly continuous unitary representation weakly contains the trivial one and matrix coefficients vanish at ∞.

*True by definition.* MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 43A07. arXiv math.GR, math.RT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A second countable locally compact group G has the Haagerup property if it has a strongly continuous unitary representation with two properties. It weakly contains the trivial representation, that is, it has unit vectors that are almost invariant on every compact set, and all its matrix coefficients g ↦ ⟨π(g)ξ, η⟩ vanish at infinity on G.

**Problem.** Every amenable second countable locally compact group has the Haagerup property. So it has a proper continuous affine isometric action on a Hilbert space (Bekka, Cherix and Valette).

**How the definition helps.** The regular representation on L²(G) already has both properties when G is amenable. Its coefficients vanish at infinity, as one sees first for compactly supported functions (our own), and for an amenable group it weakly contains the trivial representation (Hulanicki–Reiter). The work went into the theorem that this definition agrees with the proper-action definition, and into the representation characterization of amenability.

**Wikipedia:** [Haagerup property](https://en.wikipedia.org/wiki/Haagerup_property), [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “There is a strongly continuous unitary representation of G which weakly contains the trivial representation and whose matrix coefficients vanish at infinity on G.”

**Sources:**

- [P.-A. Cherix, M. Cowling, P. Jolissaint, P. Julg, A. Valette, Groups with the Haagerup Property, Birkhäuser, 2001](https://doi.org/10.1007/978-3-0348-8237-8)

### Synthetic Maurer–Cartan forms make flatness the identity x⁻¹y·y⁻¹z = x⁻¹z

**Remember:** In synthetic differential geometry, the left Maurer–Cartan form θ of a Lie group assigns θ(x, y) = x⁻¹y to every pair of first-order-close neighbours x, y.

*True by definition. Confidence: medium.* MSC 22E15 (General properties and structure of real Lie groups), 58A03. arXiv math.DG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Synthetic differential geometry allows pairs of points that are infinitesimally close to first order, called neighbours. There, the left Maurer–Cartan form θ of a Lie group assigns the group element θ(x,y) = x⁻¹y to each pair of neighbours x, y.

**Problem.** The left Maurer–Cartan form θ of a Lie group satisfies the Maurer–Cartan equation dθ + ½\[θ,θ\] = 0. This equation says that θ has zero curvature when viewed as a connection, a rule for comparing nearby fibers.

**How the definition helps.** For any three pairwise neighbouring points, θ(x,y)θ(y,z) = x⁻¹yy⁻¹z = θ(x,z). The synthetic curvature formula identifies this triangle identity with vanishing curvature, equivalently dθ + ½\[θ,θ\] = 0.

**nLab:** [Maurer-Cartan form](https://ncatlab.org/nlab/show/Maurer-Cartan+form). It says: “θ(x,y) θ(y,z) = θ(x,z). This is what analytically becomes the statement of vanishing curvature.”

**Sources:** none listed.

### Differences lower group polynomial degree

**Remember:** A function f from a group to an abelian group has Leibman degree ≤ d if every composition of d + 1 differences Δₕf(x) = f(xh) − f(x) vanishes identically.

*True by definition.* MSC 22E25 (Nilpotent and solvable Lie groups). arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For a function f from a group G to an abelian group, define Δₕf(x) = f(xh) − f(x). For an integer d ≥ 0, f has Leibman degree at most d if every composition of d + 1 differences vanishes identically.

**Problem.** If f has Leibman degree at most d, with d ≥ 1, then every difference Δₕf has Leibman degree at most d − 1.

**How the definition helps.** Applying d differences to Δₕf applies d + 1 differences to f, which gives zero by the definition (our own). No computation of translations in coordinates is needed.

**Paper or page:** [Polynomial and horizontally polynomial functions on Lie groups](https://arxiv.org/abs/2011.13665v1). It says: “f is represented by a function that is polynomial in exponential chart”

**Sources:**

- [Gioacchino Antonelli and Enrico Le Donne, Polynomial and horizontally polynomial functions on Lie groups (2020), Corollary 1.4](https://arxiv.org/abs/2011.13665v1)

### Derivatives bound product degrees

**Remember:** A smooth real function f on a connected Lie group has Leibman degree ≤ d when every composition of d + 1 differences Δₕf(x) = f(xh) − f(x) sends f to zero.

*True by definition.* MSC 22E30 (Analysis on real and complex Lie groups). arXiv math.GR. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A difference of a smooth real function f on a connected Lie group is Δₕf(x) = f(xh) − f(x), for a group element h. The function f has Leibman degree at most d if every composition of d + 1 differences sends f to zero.

**Problem.** On a connected Lie group, the product of two smooth functions of Leibman degrees at most d and e has Leibman degree at most d + e.

**How the definition helps.** A theorem gives a derivative test: Leibman degree at most d means that every composition of d + 1 left-invariant vector fields annihilates f. By the product rule, d + e + 1 derivatives of fg are a sum of terms that split them between f and g (our own). Every term puts more than d derivatives on f or more than e on g, so it vanishes.

**Paper or page:** [Polynomial and horizontally polynomial functions on Lie groups](https://arxiv.org/abs/2011.13665v1). It says: “Then φ is a polynomial with degree at most d à la Leibman”

**Sources:**

- [Gioacchino Antonelli and Enrico Le Donne, Polynomial and horizontally polynomial functions on Lie groups (2020), Proposition 5.1](https://arxiv.org/abs/2011.13665v1)

### The commensurator lets Margulis state arithmeticity as a density condition

**Remember:** The commensurator Comm<sub>G</sub>(Γ) consists of all g ∈ G for which gΓg⁻¹ ∩ Γ has finite index in both Γ and gΓg⁻¹.

*Makes the theorem clean to state or prove.* MSC 22E40 (Discrete subgroups of Lie groups), 20G30, 20F65. arXiv math.GR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The commensurator of a subgroup Γ of a group G is Comm<sub>G</sub>(Γ) = {g ∈ G : gΓg<sup>−1</sup> ∩ Γ has finite index in both Γ and gΓg<sup>−1</sup>}. It is the set of elements whose conjugation changes Γ only up to finite index.

**Problem.** Let Γ be an irreducible lattice (a discrete subgroup of finite covolume) in a connected semisimple Lie group G with trivial centre and no compact factors. Then Γ is arithmetic if and only if its commensurator is dense in G (Margulis).

**How the definition helps.** Arithmetic lattices are defined only up to commensurability, and commensurable subgroups have the same commensurator (our own), so density of the commensurator is a condition that fits the notion. One direction is short: the commensurator of SL(n, ℤ) in SL(n, ℝ) contains SL(n, ℚ), which is dense, and other arithmetic lattices behave the same way. The converse carries the work: Margulis proves a superrigidity theorem for lattices with dense commensurator and uses it to build the ℚ-structure that makes Γ arithmetic.

**Wikipedia:** [Commensurability (group theory)](https://en.wikipedia.org/wiki/Commensurability_%28group_theory%29). It says: “Grigory Margulis showed that the commensurator of a lattice Γ in a semisimple Lie group G is dense in G if and only if Γ is an arithmetic subgroup of G.”

**Sources:**

- [G. A. Margulis, Discrete Subgroups of Semisimple Lie Groups (1991)](https://doi.org/10.1007/978-3-642-51445-6)

### The compact dual has the same invariant forms, so its cohomology sits inside every compact quotient, as the trivial representation in Matsushima's formula

**Remember:** For X = G/K with 𝔤 = 𝔨 ⊕ 𝔭, the compact dual X<sub>u</sub> = G<sub>u</sub>/K uses 𝔨 ⊕ i𝔭, while Matsushima's formula expands H<sup>i</sup>(Γ\\X; ℂ) as ⊕\_π m(π) H<sup>i</sup>(𝔤, K; π) with m(π) the L²(Γ\\G) multiplicity.

*True by definition. Confidence: medium.* MSC 22E40 (Discrete subgroups of Lie groups), 11F75, 22E46. arXiv math.RT, math.DG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a connected semisimple Lie group with finite centre, K a maximal compact subgroup, and X = G/K its symmetric space. Write the Lie algebra as 𝔤 = 𝔨 ⊕ 𝔭, where 𝔨 is the Lie algebra of K and 𝔭 is its orthogonal complement for the Killing form. The compact dual X<sub>u</sub> is the compact symmetric space G<sub>u</sub>/K, where G<sub>u</sub> is a compact group with Lie algebra 𝔨 ⊕ i𝔭. For the hyperbolic plane SL₂(ℝ)/SO(2), the compact dual is the sphere S² = SU(2)/SO(2). Matsushima's formula, for a discrete torsion-free subgroup Γ with Γ\\G compact, writes H<sup>i</sup>(Γ\\X; ℂ) as the direct sum over the irreducible unitary representations π of G of m(π) copies of the relative Lie algebra cohomology H<sup>i</sup>(𝔤, K; π), where m(π) is the multiplicity of π in L²(Γ\\G).

**Problem.** Let Γ be a discrete torsion-free subgroup of G such that Γ\\G is compact. Then the G-invariant differential forms on X give an injective map from H<sup>i</sup>(X<sub>u</sub>; ℂ) to H<sup>i</sup>(Γ\\X; ℂ), so the Betti numbers satisfy b<sub>i</sub>(Γ\\X) ≥ b<sub>i</sub>(X<sub>u</sub>). For a compact Riemann surface of genus g ≥ 2, the compact dual S² gives the classes in degrees 0 and 2. The other 2g dimensions of H¹ come from the two discrete series representations of weight 2, each with multiplicity g.

**How the definition helps.** By definition X and X<sub>u</sub> share K and 𝔭, so they have the same invariant forms: the K-invariant alternating forms on 𝔭 (our own). On X<sub>u</sub> these forms compute H<sup>\*</sup>(X<sub>u</sub>; ℂ), by a theorem of Cartan. On X they are closed, and they pass to Γ\\X. In Matsushima's formula they are the summand of the trivial representation: the constant functions lie in L²(Γ\\G) because Γ\\G is compact, they have multiplicity one, and for the trivial representation the relative complex is the space of these forms with differential zero (our own). A direct summand injects, so H<sup>\*</sup>(X<sub>u</sub>; ℂ) injects (our own). The injection also follows from Hodge theory, since invariant forms are harmonic on the compact manifold Γ\\X (our own). The work is Matsushima's formula, which decomposes the harmonic forms on Γ\\X by the decomposition of L²(Γ\\G). The genus count checks it: the multiplicity of each discrete series of weight 2 is the dimension g of the space of holomorphic differentials (our own).

**Wikipedia:** [Matsushima's formula](https://en.wikipedia.org/wiki/Matsushima%27s_formula). It says: “Matsushima's formula, introduced by Matsushima (1967), is a formula for the Betti numbers of a quotient of a symmetric space G/H by a discrete group, in terms of unitary representations of the group G.”

**Paper or page:** [Non-vanishing cohomology classes in uniform lattices of SO(n,ℍ) and automorphic representations](https://arxiv.org/abs/1610.01368). It says: “the Matsushima homomorphism H\*(X<sub>u</sub>; ℂ)→H\*(X<sub>Γ</sub>;ℂ), where X<sub>u</sub>=SO(2n)/U(n) is the compact dual of X”

**Sources:**

- [Y. Matsushima, A formula for the Betti numbers of compact locally symmetric Riemannian manifolds, Journal of Differential Geometry 1 (1967) 99–109](https://doi.org/10.4310/jdg/1214427883)

### Locally smooth cochains let Lie group cohomology see all central extensions

**Remember:** Smooth Lie group cohomology Hⁿ(G, A) for an abelian Lie group A with trivial G-action uses cochains that are locally smooth on open covers of the powers Gᵖ.

*Makes the theorem clean to state or prove.* MSC 22E41 (Continuous cohomology of Lie groups), 20J06. arXiv math.GR, math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let A be an abelian Lie group with trivial action of a Lie group G. Smooth Lie group cohomology Hⁿ(G,A) uses cochains that are smooth only locally, on the sets of open covers of the powers Gᵖ. In technical terms, it is the sheaf hypercohomology of the simplicial manifold with pieces Gᵖ, with coefficients in smooth A-valued functions.

**Problem.** The group H²(G, A) classifies all central extensions A → Ĝ → G that are locally trivial principal A-bundles. For discrete A, Hⁿ(G, A) equals the cohomology of the classifying space BG.

**How the definition helps.** Locally smooth cochains let one degree-two cocycle record both the bundle’s transition functions and the local multiplication law, so nontrivial bundles are allowed (our own). Globally smooth cochains miss the double cover SU(2) → SO(3), which has no global smooth section. For discrete A the sheaves are locally constant, and a comparison theorem identifies the result with Hⁿ(BG,A) (our own).

**nLab:** [Lie group cohomology](https://ncatlab.org/nlab/show/Lie+group+cohomology), [group cohomology](https://ncatlab.org/nlab/show/group+cohomology), [group extension](https://ncatlab.org/nlab/show/group+extension). It says: “But this does \*\*not\*\* in general give the right answer for structured groups”

**Sources:**

- [Jean-Luc Brylinski, Differentiable Cohomology of Gauge Groups (2000), arXiv:math/0011069](https://arxiv.org/abs/math/0011069)
- [Christopher Schommer-Pries, Central extensions of smooth 2-groups and a finite-dimensional string 2-group, Geom. Topol. 15 (2011), arXiv:0911.2483](https://arxiv.org/abs/0911.2483)

### L-packets pair the two discrete series of SL₂(ℝ) of each weight

**Remember:** An L-packet is the set of irreducible representations of a reductive group over a local field that share the same Langlands parameter.

*Makes the theorem clean to state or prove.* MSC 22E45 (Representations of Lie and linear algebraic groups over real fields: analytic methods), 22E50, 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** An L-packet is the set of irreducible representations of a reductive group over a local field that have the same Langlands parameter. Each member of a packet is itself a representation. The elementary analogy is a set of matrices that share one invariant, such as the characteristic polynomial: the invariant does not tell the members apart. This is only an analogy. For GLₙ every packet has one member.

**Problem.** Langlands proved that the irreducible admissible representations of a real reductive group fall into finite L-packets, one for each parameter. For SL₂(ℝ) and each integer k ≥ 2, the holomorphic and the antiholomorphic discrete series representations of weight k form one L-packet with two members.

**How the definition helps.** The statement needs the packet, because the parameter cannot separate the two representations. Conjugation by the matrix diag(1, −1), which has determinant −1 and so is not in SL₂(ℝ), swaps the two (our own). They are the two halves of one irreducible representation of the larger group of real 2 by 2 matrices with determinant ±1, and so they get the same parameter (our own). The centralizer of this parameter in the dual group PGL₂(ℂ) has two components, which matches the two members (our own). The work is the Langlands classification for real groups.

**Wikipedia:** [L-packet](https://en.wikipedia.org/wiki/L-packet). It says: “the discrete series representations of SL₂(R) are grouped into L-packets with two elements”

**Sources:**

- [R. P. Langlands, On the classification of irreducible representations of real algebraic groups, in Representation Theory and Harmonic Analysis on Semisimple Lie Groups, Math. Surveys Monogr. 31 (1989), 101–170](https://doi.org/10.1090/surv/031/03)
- [J.-P. Labesse and R. P. Langlands, L-indistinguishability for SL(2), Canad. J. Math. 31 (1979), 726–785](https://doi.org/10.4153/CJM-1979-070-3)

### Vogan packets of unitary groups use all 2<sup>n</sup> characters of the component group

**Remember:** A Vogan packet of a parameter unites its L-packets across pure inner forms, with members labelled by irreducible representations of the dual centralizer's component group.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 22E45 (Representations of Lie and linear algebraic groups over real fields: analytic methods), 22E50, 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** A Vogan packet of a parameter is the union of its L-packets over a family of related forms of the group, called pure inner forms. For the real unitary groups in n variables, these forms are the groups U(p, q) with p + q = n, the matrices that preserve a Hermitian form with p plus signs and q minus signs. The members of a Vogan packet are labelled by the irreducible representations of a finite group: the component group of the centralizer of the parameter in the dual group.

**Problem.** Fix a discrete series parameter of the real unitary groups in n variables. Its centralizer in the dual group GLₙ(ℂ) is the group of diagonal matrices with entries ±1, which has 2<sup>n</sup> elements. The L-packet of U(p, q) has n!/(p!·q!) discrete series representations, so the Vogan packet has 2<sup>n</sup> members, and they correspond one to one to the 2<sup>n</sup> characters of the centralizer.

**How the definition helps.** For one group the labels do not fit: U(p, q) has only n!/(p!·q!) representations in its packet, and there are 2<sup>n</sup> labels (our own). The binomial coefficients for p from 0 to n add up to 2<sup>n</sup>, so the union over all the forms can use each label exactly once (our own). Here U(p, q) and U(q, p) count as two forms (our own). The count for each group is Harish-Chandra's count of discrete series, and the matching with characters comes from the work of Langlands, Shelstad and Vogan on real groups (our own). The quoted paper constructs the packets on each inner form in a more general case, for discrete parameters of disconnected real groups.

**Paper or page:** [On the refined local Langlands conjecture for discrete L-parameters of inner forms of quasi-split disconnected real reductive groups](https://arxiv.org/abs/2605.06922). It says: “we construct for each discrete L-parameter for G a corresponding L-packet of irreducible discrete series representations on each inner forms”

**Sources:**

- [T. Kaletha and P. Mezo, On the refined local Langlands conjecture for discrete L-parameters of inner forms of quasi-split disconnected real reductive groups, arXiv:2605.06922 (2026)](https://arxiv.org/abs/2605.06922)
- [D. A. Vogan, The local Langlands conjecture, in Representation Theory of Groups and Algebras, Contemp. Math. 145 (1993), 305–379](https://doi.org/10.1090/conm/145/1216197)

### A distribution defines characters when operators have no trace

**Remember:** The distribution character of an irreducible unitary representation π of a connected real semisimple Lie group with finite centre sends smooth compactly supported f to tr(∫ f(g)π(g) dg).

*Makes the theorem clean to state or prove.* MSC 22E46 (Semisimple Lie groups and their representations), 22E30. arXiv math.RT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let π be an irreducible unitary representation of a connected real semisimple Lie group G with finite centre. The distribution character of π sends each smooth compactly supported function f on G to tr(∫ f(g)π(g) dg), for a fixed Haar measure dg.

**Problem.** The distribution character of π exists and is invariant under conjugation. It is given by a locally integrable function, one that is integrable on every compact subset.

**How the definition helps.** In infinite dimensions π(g) has no trace, but Harish-Chandra’s trace-class theorem makes the averaged operator trace class, so the formula defines a distribution. Conjugating the test function conjugates the averaged operator and keeps its trace (our own). Harish-Chandra’s regularity theorem represents this distribution by a locally integrable function (our own).

**Wikipedia:** [Harish-Chandra character](https://en.wikipedia.org/wiki/Harish-Chandra_character). It says: “is a distribution on the group G that is analogous to the character of a finite-dimensional representation of a compact group.”

**Sources:**

- [Harish-Chandra, Representations of Semisimple Lie Groups. III. Characters, in Collected Papers, Springer (1984) 370–373](https://doi.org/10.1007/978-1-4899-7407-5_23)
- [Harish-Chandra, Invariant Eigendistributions on a Semisimple Lie Group, in Collected Papers, Springer (1984) 1457–1508](https://doi.org/10.1007/978-1-4899-7407-5_63)

### A prescribed character on unipotent matrices leaves at most one Whittaker functional

**Remember:** A Whittaker functional L on a GL<sub>n</sub>(F)-representation satisfies L(π(u)v) = χ(u)L(v) for upper unipotent u, with χ(u) = ψ(u<sub>12</sub> + ⋯ + u<sub>n−1,n</sub>) and ψ nontrivial additive.

*Makes the theorem clean to state or prove. Confidence: medium.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let F be a local field, U the group of upper triangular unipotent matrices in GL<sub>n</sub>(F), and ψ a nontrivial character of the additive group of F. Define a character χ of U by χ(u) = ψ(u<sub>12</sub> + u<sub>23</sub> + ⋯ + u<sub>n−1,n</sub>), using the entries just above the diagonal. A Whittaker functional on a representation π of GL<sub>n</sub>(F) is a linear functional L with L(π(u)v) = χ(u)L(v) for every u in U and every vector v; in short, L(uv) = ψ(u)L(v). Over ℝ or ℂ, L is defined on the smooth vectors and must be continuous. For a modular form the model is the functional that extracts the first Fourier coefficient.

**Problem.** For an irreducible unitary representation of GL<sub>n</sub>(F), the space of Whittaker functionals has dimension at most 1. So the representation has at most one Whittaker model, a copy of itself inside the functions W on GL<sub>n</sub>(F) with W(ug) = χ(u)W(g).

**How the definition helps.** The definition makes the question a count of linear functionals with a transformation rule, like a count of eigenvectors for one eigenvalue (our own). The functions g ↦ L(π(g)v) give the Whittaker model, so one functional gives one model (our own). For a p-adic field, Gelfand and Kazhdan proved the bound for every irreducible admissible representation, with the transpose along the other diagonal, which preserves U and χ (our own). Shalika proved it for irreducible unitary representations over every local field, including ℝ and ℂ (our own). The character must be nontrivial on every entry above the diagonal: for an irreducible principal series of GL<sub>2</sub> over a p-adic field, the functionals fixed by U form a space of dimension 2 (our own).

**Wikipedia:** [Whittaker model](https://en.wikipedia.org/wiki/Whittaker_model). It says: “the space of Whittaker functionals has dimension at most equal to one”

**Sources:**

- [I. M. Gelfand and D. A. Kazhdan, On the representation of the group GL(n, K) where K is a local field, Funct. Anal. Appl. 6 (1972)](https://doi.org/10.1007/BF01077652)
- [J. A. Shalika, The multiplicity one theorem for GL<sub>n</sub>, Ann. of Math. 100 (1974)](https://doi.org/10.2307/1971071)

### Centralizers in the dual group name the second group of the fundamental lemma

**Remember:** An endoscopic group H of G is a quasi-split group whose dual group is the identity component of the centralizer of a semisimple element s in the dual group Ĝ, matching field symmetries.

*Makes the theorem clean to state or prove.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F72, 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let G be a reductive group over a local field, with dual group Ĝ. Choose a semisimple element s of Ĝ, for example a diagonal matrix, and take the identity component of its centralizer. An endoscopic group H of G is a quasi-split group whose dual group is this identity component, with a matching action of the field symmetries. For s = diag(1, 1, −1) in GL₃(ℂ) the centralizer is the block group GL₂(ℂ) × GL₁(ℂ). When G is the unitary group U(3), whose dual group is GL₃(ℂ), this s gives the endoscopic group U(2) × U(1). In general H is not a subgroup of G.

**Problem.** The fundamental lemma holds for an unramified group G over a p-adic field of large enough residue characteristic and an unramified endoscopic group H. At matching regular semisimple elements, a sum of orbital integrals on G of the characteristic function of the integer points, weighted by a character κ, equals a stable orbital integral on H of the characteristic function of its integer points, times an explicit transfer factor.

**How the definition helps.** The lemma compares orbital integrals on two groups, and the definition is what names the second group, so the lemma cannot be stated without it. The element s also gives the weights: it defines the character κ on the conjugacy classes inside one stable conjugacy class (our own). The block form shows how a smaller group enters: the centralizer of diag(1, 1, −1) keeps all the diagonal matrices of GL₃ and loses the entries that mix the third coordinate with the first two (our own). For G = GL₃ itself, conjugacy and stable conjugacy agree, so this s gives nothing new (our own). The work is Ngô's proof for Lie algebras, with reductions by Waldspurger and others to reach the groups.

**Wikipedia:** [Endoscopic group](https://en.wikipedia.org/wiki/Endoscopic_group), [Fundamental lemma (Langlands program)](https://en.wikipedia.org/wiki/Fundamental_lemma_%28Langlands_program%29). It says: “an endoscopic group H of G is a quasi-split group whose L-group is the connected component of the centralizer of a semisimple element of the L-group of G”

**Sources:**

- [Ngô Bảo Châu, Le lemme fondamental pour les algèbres de Lie, Publ. Math. Inst. Hautes Études Sci. 111 (2010), 1–169](https://doi.org/10.1007/s10240-010-0026-7)

### Normalized induction preserves smooth duals

**Remember:** Normalized induction of a diagonal character χ to SL₂(F) is the right-translation space of locally constant f: SL₂(F) → ℂ with f(bg) = \|a\|χ(diag(a, a⁻¹))f(g) for upper triangular b.

*Makes the theorem clean to state or prove.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields). arXiv math.RT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let B be the upper triangular subgroup of G = SL₂(F), for a nonarchimedean local field F. Normalized induction from a character χ of the diagonal subgroup is the space of locally constant f: G → ℂ with f(bg) = \|a\|χ(diag(a,a⁻¹))f(g). Here a is the first diagonal entry of b in B, and G acts by right translation.

**Problem.** For a character χ with open kernel, the smooth dual of normalized induction from χ is normalized induction from χ⁻¹. The smooth dual consists of linear functionals with open stabilizer.

**How the definition helps.** The factor \|a\| is the square root of the modular character \|a\|² of B. So the product of a function for χ and a function for χ⁻¹ picks up exactly \|a\|² (our own explanation). That is the factor that makes its integral over a maximal compact subgroup a G-invariant pairing (our own explanation). Identifying every smooth functional through this pairing takes a separate duality theorem.

**Wikipedia:** [Induced representation](https://en.wikipedia.org/wiki/Induced_representation). It says: “With the addition of the normalizing factors this induction functor takes unitary representations to unitary representations.”

**Paper or page:** [Representations of SL₂(F)](https://arxiv.org/abs/2404.11188). It says: “The smooth dual of iᴳ′₍B′₎(χ) is iᴳ′₍B′₎(χ⁻¹).”

**Sources:** none listed.

### On the classifying stack of a locally profinite group, suave means admissible and prim means compact

**Remember:** For locally profinite G, smooth representations have open stabilizers, and V in D(∗/G, Λ) is admissible when V<sup>K</sup> is perfect for all compact open K of finite Λ-cohomological dimension.

*Makes the theorem clean to state or prove.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 14F08, 20J06. arXiv math.RT, math.AG. Level 4: research. Mechanism: Keep Derived Higher Data.

**Definition.** Let G be a locally profinite group, such as GLₙ(ℚₚ), and Λ a commutative ring. A smooth representation is a Λ-module with a linear action of G in which every vector has an open stabilizer. Heyer and Mann build a six-functor formalism X ↦ D(X, Λ) on condensed anima, which contain the locally compact Hausdorff spaces and the quotient ∗/G of a point by G. Suppose G has locally finite Λ-cohomological dimension: some open profinite subgroup K has finite Λ-cohomological dimension. Then D(∗/G, Λ) is the derived category of smooth representations. An object V is admissible if V<sup>K</sup> is a perfect complex for every compact open K of finite Λ-cohomological dimension.

**Problem.** Let G have locally finite Λ-cohomological dimension, and let f: ∗/G → ∗ be the map to the point. An object V of D(∗/G, Λ) is f-suave if and only if it is admissible, and f-prim if and only if it is a compact object (Hom(V, −) commutes with filtered colimits). Here f-suave, or f-prim, means that V, as a kernel from ∗/G to the point, is a left, or a right, adjoint.

**How the definition helps.** Heyer and Mann call the proof an easy application of the general results on suave and prim objects. The representations compactly induced from the trivial representation of compact open subgroups K of finite cohomological dimension are compact and prim, and they generate. The work is the construction of the formalism. Smallest case (our own): take the discrete group ℤ and a field Λ. The only compact open subgroup is trivial, and a representation is a module over Λ\[t, 1/t\]. Prim means perfect over Λ\[t, 1/t\], and suave means perfect over Λ. The regular representation Λ\[t, 1/t\] is prim and not suave.

**Paper or page:** [6-Functor Formalisms and Smooth Representations](https://arxiv.org/abs/2410.13038), [6-Functor Formalisms and Smooth Representations](https://arxiv.org/abs/2410.13038). It says: “An object of D(∗/G, Λ) is: (i) f-prim if and only if it is compact. (ii) f-suave if and only if it is admissible.”

**Sources:**

- [C. Heyer and L. Mann, 6-Functor Formalisms and Smooth Representations, arXiv:2410.13038 (2024)](https://arxiv.org/abs/2410.13038)

### Order selects Langlands quotients

**Remember:** A standard module for p-adic GLₙ parabolically induces irreducible tempered block representations σ₁, …, σᵣ twisted by \|det\| to decreasing real exponents s₁ &gt; ⋯ &gt; sᵣ.

*Rules out counterexamples.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A standard module for GLₙ over a p-adic field is a representation induced from an upper block triangular subgroup by normalized parabolic induction. The inducing data are irreducible tempered complex representations σ₁,…,σᵣ of the diagonal blocks, where tempered is a growth bound that we omit. Each σᵢ is twisted by \|det\| raised to a real exponent sᵢ, with s₁ &gt; ⋯ &gt; sᵣ.

**Problem.** Each standard module has a unique irreducible quotient. Every irreducible smooth complex representation of GLₙ, one where every vector has an open stabilizer, occurs this way with ordered data unique up to isomorphism.

**How the definition helps.** The order of the exponents decides which irreducible piece is the quotient (our own). For two trivial one-dimensional blocks with exponents ½ and −½, this order gives the trivial representation, while the reverse order gives the Steinberg representation (our own). The Langlands classification proves existence and uniqueness for the ordered data.

**Paper or page:** [The local Langlands conjecture](https://arxiv.org/abs/2510.00632v1). It says: “admits a unique irreducible quotient J(P,σ,ν).”

**Sources:** none listed.

### The Iwahori subgroup has two orbits on the p-adic projective line, so it sees the Steinberg representation

**Remember:** In GLₙ(ℚₚ), the standard Iwahori subgroup is GLₙ(ℤₚ) matrices upper triangular mod p; parahorics are conjugates of block upper triangular preimages.

*True by definition. Confidence: medium.* MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 20G25, 20C08. arXiv math.RT, math.NT. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** In GLₙ(ℚₚ), the standard Iwahori subgroup I is the set of matrices in GLₙ(ℤₚ) that are upper triangular modulo p. A parahoric subgroup of GLₙ(ℚₚ) is a conjugate of the inverse image in GLₙ(ℤₚ) of a group of block upper triangular matrices in GLₙ(𝔽ₚ). Write K for GLₙ(ℤₚ), the largest one. For a general reductive group the parahoric subgroups come from the facets of its Bruhat–Tits building.

**Problem.** Let GL₂(ℚₚ) act on the locally constant complex functions on the projective line ℙ¹(ℚₚ). The Steinberg representation is this space modulo the constant functions. It has no nonzero vector fixed by K, and its vectors fixed by I form a line.

**How the definition helps.** The definition makes this an orbit count (our own account). K acts transitively on ℙ¹(ℚₚ), so the K-fixed functions are constant. I is the stabiliser in K of the point (1 : 0) modulo p and has two orbits: the points that reduce to (1 : 0) and the rest. So the I-fixed functions form a plane. Taking vectors fixed by a compact open subgroup is exact, so the quotient has an I-fixed line and no K-fixed vector. The general theorems carry the work. Iwahori and Matsumoto showed that a Chevalley group over a p-adic field is the disjoint union of the double cosets IwI, with w in its affine Weyl group. Borel showed that an irreducible admissible representation has a nonzero I-fixed vector exactly when it is a subquotient of a principal series induced from an unramified character.

**Wikipedia:** [Iwahori subgroup](https://en.wikipedia.org/wiki/Iwahori_subgroup). It says: “Roughly speaking, an Iwahori subgroup of an algebraic group G(K), for a local field K with integers O and residue field k, is the inverse image in G(O) of a Borel subgroup of G(k).”

**Sources:**

- [N. Iwahori and H. Matsumoto, On some Bruhat decomposition and the structure of the Hecke rings of p-adic Chevalley groups, Publ. Math. IHÉS 25 (1965), 5–48](https://doi.org/10.1007/BF02684396)
- [A. Borel, Admissible representations of a semi-simple group over a local field with vectors fixed under an Iwahori subgroup, Invent. Math. 35 (1976), 233–259](https://doi.org/10.1007/BF01390139)

### A Tannakian dual group is functorial in automorphisms of G

**Remember:** The dual group is the tensor automorphisms of cohomology on the Satake category of G(𝒪)-equivariant perverse sheaves on the affine Grassmannian.

*True by definition. Confidence: medium.* MSC 22E57 (Geometric Langlands program: representation-theoretic aspects), 20G05, 18M05. arXiv math.RT, math.AG. Level 4: research. Mechanism: Keep Symmetry and Invariance.

**Definition.** Mirković and Vilonen define the dual group as the group of tensor automorphisms of the cohomology functor on the Satake category. The Satake category consists of G(𝒪)-equivariant perverse sheaves on the affine Grassmannian, with convolution as tensor product.

**Problem.** Every automorphism of G induces an automorphism of the Mirković–Vilonen dual group, compatibly with composition. The root-datum definition only gives the dual group up to an isomorphism that is not unique.

**How the definition helps.** An automorphism of G acts on the affine Grassmannian and so on the Satake category, and it preserves convolution and cohomology (our own). A tensor autoequivalence that preserves the fibre functor induces an automorphism of the group of tensor automorphisms (our own). The work is the Mirković–Vilonen theorem that this group is reductive with the dual root datum, which uses weight functors from semi-infinite orbits (our own).

**Wikipedia:** [Satake isomorphism](https://en.wikipedia.org/wiki/Satake_isomorphism). It says: “This can be obviously simplified to Perv(Gr) ⥲ Rep(ᴸG), which is a fortiori an equivalence of Tannakian categories”

**Sources:**

- [I. Mirković, K. Vilonen, Geometric Langlands duality and representations of algebraic groups over commutative rings, Annals of Mathematics 166 (2007) 95–143](https://doi.org/10.4007/annals.2007.166.95)

### For a torus, geometric Satake holds because the affine Grassmannian is discrete

**Remember:** The affine Grassmannian of G is G(ℂ((t)))/G(ℂ\[\[t\]\]), Laurent by power-series loops, and a torus cocharacter β is a multiplicative-group map giving tᵝ.

*True by definition.* MSC 22E57 (Geometric Langlands program: representation-theoretic aspects), 14D24. arXiv math.RT, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** The affine Grassmannian of an algebraic group G is the quotient G(ℂ((t)))/G(ℂ\[\[t\]\]) of Laurent-series loops by power-series loops. A cocharacter β of a torus T is a homomorphism from the multiplicative group to T, and it gives the Laurent loop tᵝ.

**Problem.** For a complex torus T, the T(ℂ\[\[t\]\])-equivariant perverse sheaves on the affine Grassmannian, with convolution, form the tensor category of representations of the dual torus.

**How the definition helps.** Each Laurent loop of T is a power-series loop times tᵝ for a unique cocharacter β, so the reduced affine Grassmannian is the discrete set X\_\*(T). A discrete space carries only graded vector spaces, here graded by X\_\*(T), and convolution adds the grading (our own). The dual torus has X\_\*(T) as its character lattice, so its representations are also X\_\*(T)-graded vector spaces with the same tensor product (our own). The work for a general reductive group is the Mirković–Vilonen theorem, where the orbits are no longer points (our own).

**nLab:** [geometric Satake equivalence](https://ncatlab.org/nlab/show/geometric+Satake+equivalence). It says: “Then one has an equivalence of symmetric monoidal abelian categories DMod(Gr<sub>G</sub>)<sup>𝓛⁺G</sup> ≃ Rep(ᴸG)”

**Sources:**

- [I. Mirković, K. Vilonen, Geometric Langlands duality and representations of algebraic groups over commutative rings, Annals of Mathematics 166 (2007) 95–143](https://doi.org/10.4007/annals.2007.166.95)

### Fusion over two moving points makes spherical convolution commutative

**Remember:** The fusion product of two perverse sheaves on Gr extends their external product on the Beilinson–Drinfeld Grassmannian from x ≠ y and restricts to x = y.

*True by definition.* MSC 22E57 (Geometric Langlands program: representation-theoretic aspects), 14D24, 14M15. arXiv math.RT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let Gr = G(𝒦)/G(𝒪) be the affine Grassmannian, with 𝒪 = ℂ\[\[t\]\] and 𝒦 = ℂ((t)). Over two points x, y of a curve, the Beilinson–Drinfeld Grassmannian has fibre Gr × Gr when x ≠ y and Gr when x = y. The fusion product of two perverse sheaves on Gr extends their external product from the locus x ≠ y and restricts it to the diagonal.

**Problem.** G(𝒪)-equivariant perverse sheaves on Gr, with convolution as product, form a symmetric monoidal category with the commutativity constraint from fusion. After a sign change in this constraint, it is equivalent to representations of the Langlands dual group.

**How the definition helps.** Swapping the two points is an automorphism of X × X that lifts to the Beilinson–Drinfeld Grassmannian. It exchanges A ⊠ B with B ⊠ A, so the fusion product is commutative by construction (our own summary). Convolution on Gr alone shows no such swap. The work moves into the theorem of Mirković and Vilonen that fusion agrees with convolution.

**nLab:** [geometric Satake equivalence](https://ncatlab.org/nlab/show/geometric+Satake+equivalence). It says: “The construction of the correct commutativity constraint on the left hand side of this equivalence is subtle--we warn that this is an additional data and not merely a property of the monoidal structure.”

**Sources:**

- [Ivan Mirković, Kari Vilonen, Geometric Langlands duality and representations of algebraic groups over commutative rings, Annals of Mathematics 166 (2007)](https://doi.org/10.4007/annals.2007.166.95)

### Geometric Satake turns the cohomology of spaces of lattices into representations of the dual group

**Remember:** Geometric Satake equates G(𝒪)-equivariant perverse sheaves on Gr under convolution with finite-dimensional representations of the Langlands dual group via cohomology.

*Makes the theorem clean to state or prove.* MSC 22E57 (Geometric Langlands program: representation-theoretic aspects), 14M15, 14D24. arXiv math.RT, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** Let Gr be the affine Grassmannian of a connected complex reductive group G, and let G(𝒪) be the group of points of G in power series. The Satake category consists of the G(𝒪)-equivariant perverse sheaves on Gr, and its product is convolution, which comes from doing one modification after another. The geometric Satake equivalence identifies this category, with convolution, with the finite-dimensional representations of the Langlands dual group, with tensor product, and the total cohomology of a sheaf becomes the vector space of the representation.

**Problem.** The geometric Satake equivalence holds for every connected complex reductive group. For GLₙ, the lattices Λ with tΛ<sub>0</sub> ⊂ Λ ⊂ Λ<sub>0</sub> and Λ<sub>0</sub>/Λ of dimension one form a projective space of dimension n − 1, whose cohomology has dimension n. With the usual conventions, its shifted constant sheaf corresponds to the standard n-dimensional representation of the dual group GLₙ.

**How the definition helps.** Without the equivalence, the cohomology of an orbit closure is only a graded vector space. With it, each such space is a representation, and the dimension count in the example becomes a check of the theorem (our own). The classical Satake isomorphism compares two algebras of functions, and this statement replaces functions by sheaves. The work is the proof of Mirković and Vilonen, which builds the dual group from the category.

**Wikipedia:** [Satake isomorphism](https://en.wikipedia.org/wiki/Satake_isomorphism). It says: “The geometric Satake equivalence is a geometric version of the Satake isomorphism”

**Paper or page:** [Geometric Langlands duality and representations of algebraic groups over commutative rings](https://arxiv.org/abs/math/0401222). It says: “we show that the category of representations of its Langlands dual is naturally equivalent to a certain category of perverse sheaves on the complex affine Grassmannian”

**Sources:**

- [I. Mirković, K. Vilonen, Geometric Langlands duality and representations of algebraic groups over commutative rings, Ann. of Math. 166 (2007)](https://arxiv.org/abs/math/0401222)

### Lattices make the minuscule Schubert variety of GLₙ an ordinary Grassmannian

**Remember:** A GLₙ lattice is a free rank-n ℂ\[\[t\]\]-submodule Λ of ℂ((t))ⁿ, and the orbit of ωₖ with k ones is lattices tℂ\[\[t\]\]ⁿ ⊂ Λ ⊂ ℂ\[\[t\]\]ⁿ with dim ℂ\[\[t\]\]ⁿ/Λ = k.

*True by definition.* MSC 22E57 (Geometric Langlands program: representation-theoretic aspects), 14M15. arXiv math.RT, math.AG. Level 4: research. Mechanism: Bespoke (domain-specific).

**Definition.** For G = GLₙ, a point of the affine Grassmannian is a lattice: a ℂ\[\[t\]\]-submodule Λ of ℂ((t))ⁿ that is free of rank n. The orbit of the coweight ωₖ = (1,…,1,0,…,0), with k ones, consists of the lattices Λ with tℂ\[\[t\]\]ⁿ ⊂ Λ ⊂ ℂ\[\[t\]\]ⁿ and dim ℂ\[\[t\]\]ⁿ/Λ = k.

**Problem.** The orbit of ωₖ in the affine Grassmannian of GLₙ is closed and equals the Grassmannian Gr(k, n) of k-dimensional quotients of ℂⁿ. Under geometric Satake its shifted constant sheaf matches a k-th exterior power of the standard representation, and both have dimension C(n, k).

**How the definition helps.** A lattice between tℂ\[\[t\]\]ⁿ and ℂ\[\[t\]\]ⁿ is the same as a subspace of ℂ\[\[t\]\]ⁿ/tℂ\[\[t\]\]ⁿ = ℂⁿ, so the orbit is Gr(k, n) by definition (our own). The orbit is closed and smooth, so its intersection cohomology sheaf is the shifted constant sheaf (our own). Its cohomology has dimension C(n, k), the number of Schubert cells (our own). The work is in the geometric Satake equivalence, which sends this sheaf to that exterior power (our own).

**nLab:** [affine Grassmannian](https://ncatlab.org/nlab/show/affine+Grassmannian). It says: “An R-family of lattices in k((t))ⁿ is a finitely generated projective submodule Λ of R((t))ⁿ such that Λ ⊗<sub>R</sub>\[\[t\]\] R((t)) = R((t))ⁿ.”

**Sources:**

- [I. Mirković, K. Vilonen, Geometric Langlands duality and representations of algebraic groups over commutative rings, Annals of Mathematics 166 (2007) 95–143](https://doi.org/10.4007/annals.2007.166.95)
