### Continuous group operations make every open subgroup automatically closed

**Remember:** Left translations are homeomorphisms, so an open subgroup's complement is a union of open cosets and hence closed.

*True by definition.* Rank \#1461. MSC 22A05 (Structure of general topological groups), 54H11. arXiv math.GR, math.GN. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A topological group is a group G equipped with a topology making multiplication (x, y) ↦ xy and inversion x ↦ x⁻¹ continuous.

**Problem.** Every open subgroup H of a topological group G is automatically closed; in particular, a connected topological group has no proper open subgroups.

**How the definition helps.** Continuity of multiplication makes each left translation x ↦ gx a homeomorphism, so every left coset gH of an open subgroup H is open (our own). The complement of H is the union of all cosets gH with g ∉ H, hence open, so H is closed. The same homogeneity shows that checking continuity or separation at the single point e determines them everywhere (our own).

**Wikipedia:** [Topological group](https://en.wikipedia.org/wiki/Topological_group). It says: “Every open subgroup H is also closed in G, since the complement of H is the open set given by the union of the cosets gH for g ∈ G ∖ H, which are open.”

**Sources:**

- L. S. Pontryagin, Topological Groups, 2nd ed., Gordon and Breach (1966)
- N. Bourbaki, General Topology, Chapter III: Topological Groups, Springer (1989)

### The equation AᵀA = I makes the orthogonal group compact

**Remember:** O(n) = {A : AᵀA = I} is defined by polynomial equations with unit columns, so Heine–Borel makes it compact at once.

*True by definition.* Rank \#3535. MSC 22C05 (Compact groups), 15B10, 20G20. arXiv math.GR, math.RA. Level 1: early undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The orthogonal group of a nondegenerate quadratic form consists of the invertible matrices that preserve the form. For the Euclidean form x<sub>1</sub><sup>2</sup> + ⋯ + x<sub>n</sub><sup>2</sup> on ℝ<sup>n</sup>, the condition is AᵀA = I, and the group is written O(n). The equation says that the columns of A are orthonormal.

**Problem.** The orthogonal group O(n) of the Euclidean form is compact. The orthogonal group of an indefinite real form, such as x<sup>2</sup> − y<sup>2</sup>, is not compact.

**How the definition helps.** The equation AᵀA = I gives both halves of the proof (our own). It is a system of polynomial equations in the entries, so O(n) is closed in the space of n × n real matrices. It makes every column a unit vector, so every entry lies between −1 and 1 and O(n) is bounded. The Heine–Borel theorem then gives compactness. For x<sup>2</sup> − y<sup>2</sup>, the matrices with rows (cosh t, sinh t) and (sinh t, cosh t) preserve the form and are unbounded (our own).

**Wikipedia:** [Orthogonal group](https://en.wikipedia.org/wiki/Orthogonal_group). It says: “The groups O(n) and SO(n) are real compact Lie groups of dimension n(n − 1) / 2.”

**Sources:** none listed.

### The unitary equation A\*A = I makes its Lie algebra skew-Hermitian at a glance

**Remember:** Defining U(n) by A\*A = I makes differentiating γ(t)\*γ(t) = I at t = 0 yield X\* + X = 0 in one line.

*True by definition.* Rank \#3597. MSC 22C05 (Compact groups), 22E60, 15B57. arXiv math.GR, math.RT. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The unitary group U(n) consists of all n × n complex matrices A satisfying A\*A = I, where A\* is the conjugate transpose. Its Lie algebra 𝔲(n) is the tangent space at the identity matrix I.

**Problem.** The Lie algebra of U(n) is the real vector space of n × n skew-Hermitian matrices (X\* = −X), so U(n) has real dimension n².

**How the definition helps.** Differentiating the defining equation γ(t)\*γ(t) = I along a smooth curve γ in U(n) with γ(0) = I and γ′(0) = X gives X\* + X = 0 immediately by the product rule (our own). Conversely, if X\* = −X, then exp(tX)\*exp(tX) = exp(−tX)exp(tX) = I, so every skew-Hermitian matrix is tangent to U(n) (our own). Counting real diagonal imaginary parts and upper-triangular entries gives dimension n².

**Wikipedia:** [Unitary group](https://en.wikipedia.org/wiki/Unitary_group). It says: “The unitary group U(n) is a real Lie group of dimension n². The Lie algebra of U(n) consists of n×n skew-Hermitian matrices, with the Lie bracket given by the commutator.”

**Sources:**

- B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Springer (2015)

### Smooth left translation makes every Lie group parallelizable and orientable

**Remember:** A Lie group's smooth left translations push one basis of T<sub>e</sub> G everywhere, trivializing its tangent bundle globally.

*True by definition.* Rank \#220. MSC 22E15 (General properties and structure of real Lie groups), 57R25, 57T10. arXiv math.DG, math.GR. Level 1: early undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Lie group is a smooth manifold G that is also a group such that multiplication G × G → G and inversion G → G are smooth maps.

**Problem.** Every Lie group G has a trivial tangent bundle TG ≅ G × T<sub>e</sub> G (it is parallelizable) and is therefore orientable. Consequently, spheres such as S² cannot carry a Lie group structure.

**How the definition helps.** For each g ∈ G, left translation L<sub>g</sub>(h) = gh is a diffeomorphism with smooth inverse L<sub>g⁻¹</sub>, so its differential d(L<sub>g</sub>)<sub>e</sub> maps the identity tangent space T<sub>e</sub> G isomorphically onto T<sub>g</sub> G (our own). Sending (g, X) to d(L<sub>g</sub>)<sub>e</sub>(X) gives a global smooth bundle isomorphism G × T<sub>e</sub> G → TG (our own). By the hairy ball theorem, S² has no nonvanishing vector field, so it cannot be parallelizable or a Lie group (our own).

**Wikipedia:** [Lie group](https://en.wikipedia.org/wiki/Lie_group). It says: “Every Lie group is parallelizable, and hence an orientable manifold (there is a bundle isomorphism between its tangent bundle and the product of itself with the tangent space at the identity)”

**Sources:**

- F. W. Warner, Foundations of Differentiable Manifolds and Lie Groups, Springer (1983)
- J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Springer (2012)

### Symmetric identity neighbourhoods make every T₀ topological group Hausdorff

**Remember:** Continuity of xy⁻¹ supplies symmetric neighbourhoods V = V⁻¹ with V² ⊂ U, upgrading T₀ separation straight to Hausdorff.

*True by definition.* Rank \#8290. MSC 22A05 (Structure of general topological groups), 54H11. arXiv math.GN, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A topological group G is T₀ if any two distinct points have an open neighbourhood containing one but not the other. A neighbourhood V of the identity e is symmetric if V = V⁻¹.

**Problem.** Every T₀ topological group is automatically Hausdorff (T₂) and in fact completely regular (T<sub>3½</sub>); equivalently, G is Hausdorff as soon as {e} is closed.

**How the definition helps.** Because (x, y) ↦ xy⁻¹ is continuous, any open neighbourhood U of e contains a symmetric open neighbourhood V with V² ⊂ U (our own). If x ≠ y in a T₀ group, translating gives a neighbourhood U of e missing x⁻¹y, and then xV and yV are disjoint because xv = yw would place x⁻¹y = vw⁻¹ ∈ V² ⊂ U (our own). Upgrading further to complete regularity uses the canonical uniform structure of the group.

**Wikipedia:** [Topological group](https://en.wikipedia.org/wiki/Topological_group). It says: “Consequently, for a multiplicative topological group G with identity element 1, the following are equivalent: G is a T0-space (Kolmogorov); G is a T2-space (Hausdorff); G is a T31⁄2 (Tychonoff); { 1 } is closed in G”

**Sources:**

- N. Bourbaki, General Topology, Chapter III: Topological Groups, Springer (1989)
- E. Hewitt and K. A. Ross, Abstract Harmonic Analysis I, Springer (1963)

### Conjugation preserves the identity component, so components form a group

**Remember:** Defining G⁰ as the connected component of the identity makes conjugation fix it, so G/G⁰ is a group immediately.

*True by definition.* Rank \#9160. MSC 22A05 (Structure of general topological groups), 22E15. arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** The identity component G⁰ of a topological group G is the connected component that contains the identity. The component group is the quotient G/G⁰. Its elements are the connected components of G, each collapsed to one point. For the real orthogonal group O(n) with n ≥ 1, the identity component is SO(n), and the two components are the matrices of determinant +1 and the matrices of determinant −1.

**Problem.** The identity component of a topological group is a closed normal subgroup, so the connected components form a group. For O(n) with n ≥ 1 this group has two elements, and the determinant identifies it with {+1, −1}.

**How the definition helps.** Because G⁰ is defined by connectedness, normality is immediate. Conjugation by any g is a continuous map that fixes the identity, so it maps G⁰ onto a connected set that contains the identity, which lies in G⁰. The same argument with multiplication and inversion shows that G⁰ is a subgroup, and each coset gG⁰ is the component of g, since multiplication by g is a homeomorphism (our own). A proof that starts from equations for G⁰, such as determinant +1 for O(n), must check normality case by case (our own). For O(n) the determinant is continuous with values ±1, so there are at least two components, and the work is the proof that SO(n) is connected (our own).

**Wikipedia:** [Identity component](https://en.wikipedia.org/wiki/Identity_component). It says: “The quotient group G/G⁰ is called the group of components or component group of G.”

**Sources:** none listed.

### Continuous field operations classify every non-discrete locally compact field

**Remember:** Haar scaling under multiplication turns a locally compact field into a valued local field and classifies all of them.

*True by definition.* Rank \#9233. MSC 22A30 (Other topological algebraic systems and their representations), 12J05, 11S99. arXiv math.NT, math.GN. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological ring (or field) has continuous addition and multiplication (and continuous inversion on nonzero elements). A locally compact field is a topological field whose topology is locally compact Hausdorff.

**Problem.** Pontryagin–Kowalsky classification: every non-discrete locally compact field is a local field—isomorphic to ℝ, ℂ, a finite extension of ℚ<sub>p</sub>, or a finite Laurent series field 𝔽<sub>q</sub>((t))—and every connected locally compact division ring is ℝ, ℂ, or ℍ.

**How the definition helps.** For any nonzero a in a locally compact field K, multiplication x ↦ ax scales additive Haar measure by a constant modulus \|a\| = mod<sub>K</sub>(a), turning local compactness directly into a complete absolute value on K (our own). Ostrowski's theorem and local compactness of the closed unit ball then force the residue field to be finite in the non-Archimedean case and leave only ℝ or ℂ in the Archimedean case (our own).

**Wikipedia:** [Locally compact field](https://en.wikipedia.org/wiki/Locally_compact_field), [Topological ring](https://en.wikipedia.org/wiki/Topological_ring). It says: “In algebra, a locally compact field is a topological field whose topology forms a locally compact Hausdorff space. A locally compact field that is not discrete is known as a local field.”

**Sources:**

- L. S. Pontryagin, Über stetige algebraische Körper, Ann. of Math. 33 (1932), 163–174
- A. Weil, Basic Number Theory, 3rd ed., Springer (1974)

### Closed normal subgroups give Hausdorff quotients

**Remember:** In the quotient topology on G/N, the identity coset is closed iff N is closed, making G/N Hausdorff.

*Rules out counterexamples.* Rank \#11690. MSC 22A05 (Structure of general topological groups). arXiv math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let N be a normal subgroup of a topological group G. In the quotient topology on G/N, a set is open exactly when its preimage in G is open.

**Problem.** The quotient of a Hausdorff topological group by a normal subgroup is Hausdorff exactly when the subgroup is closed.

**How the definition helps.** The identity point of G/N has preimage N, so it is a closed point exactly when N is closed. Translation then makes every point of G/N closed, and a topological group with closed points is Hausdorff (our own argument). Conversely, a Hausdorff quotient has closed points, so N is closed. For example, ℝ/ℚ has only two open sets because ℚ is dense.

**nLab:** [closed subgroup](https://ncatlab.org/nlab/show/closed+subgroup). It says: “A common condition on subgroups of a topological group is that they be closed.”

**Sources:** none listed.

### Continuous circle characters make Pontryagin biduality canonical

**Remember:** Defining Ĝ = Hom<sub>cont</sub>(G, 𝕋) with the compact-open topology makes evaluation G → Ĝ̂ a canonical isomorphism.

*Makes the theorem clean to state or prove.* Rank \#422. MSC 22B05 (General properties and structure of LCA groups), 43A40, 20K45. arXiv math.FA, math.GR. Level 2: later undergraduate. Mechanism: Test Against Probes.

**Definition.** The Pontryagin dual Ĝ of a locally compact abelian group G is the group of continuous homomorphisms χ : G → 𝕋 (the unit circle), under pointwise multiplication and uniform convergence on compact sets.

**Problem.** Pontryagin–van Kampen duality: for every locally compact abelian group G, the canonical evaluation map ev<sub>G</sub> : G → Ĝ̂, sending x to (χ ↦ χ(x)), is an isomorphism of topological groups. Fourier inversion on ℝ, ℤ, 𝕋, and finite abelian groups are all special cases.

**How the definition helps.** Testing G against circle-valued characters gives a functorial dual in the same category of LCA groups, so evaluation ev<sub>G</sub> requires no choice of basis or generators (our own). The hard work lies in proving that characters separate points (via Gelfand–Raikov or structure theory) and that Fourier inversion identifies G with Ĝ̂ (our own).

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “The Pontryagin duality theorem establishes Pontryagin duality by stating that any locally compact abelian group is naturally isomorphic with its bidual (the dual of its dual).”

**Sources:**

- L. S. Pontryagin, The theory of topological commutative groups, Ann. of Math. 35 (1934), 361–388
- W. Rudin, Fourier Analysis on Groups, Interscience (1962)

### Even unit products in the Clifford algebra build the universal cover of SO(n)

**Remember:** Even products of unit vectors in Cl(n) turn reflections into conjugation, building the universal double cover of SO(n).

*Makes the theorem clean to state or prove.* Rank \#3821. MSC 22C05 (Compact groups), 15A66, 22E70. arXiv math.GR, math.DG. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** In the Clifford algebra Cl(n) of Euclidean ℝⁿ (where v² = −‖v‖²), the spin group Spin(n) is the multiplicative group of products v₁v₂⋯v<sub>2k</sub> of an even number of unit vectors, acting on ℝⁿ by twisted conjugation x ↦ gxg⁻¹.

**Problem.** For every n ≥ 3, Spin(n) is a compact simply connected Lie group fitting into a short exact sequence 1 → {±1} → Spin(n) → SO(n) → 1, making Spin(n) the universal double cover of SO(n).

**How the definition helps.** In Cl(n), conjugating by a unit vector v reflects across v⊥, so multiplying an even number of unit vectors automatically produces every rotation in SO(n) by Cartan–Dieudonné (our own). Both +1 and −1 conjugate trivially, giving kernel {±1}, while path-lifting shows Spin(n) is connected and simply connected for n ≥ 3 (our own).

**Wikipedia:** [Spin group](https://en.wikipedia.org/wiki/Spin_group). It says: “For n &gt; 2, Spin(n) is simply connected and so coincides with the universal cover of SO(n). ... Spin(n) can be constructed as a subgroup of the invertible elements in the Clifford algebra Cl(n).”

**Sources:**

- H. B. Lawson and M.-L. Michelsohn, Spin Geometry, Princeton University Press (1989)

### Quaternionic unitarity makes the compact symplectic group Sp(n) compact

**Remember:** Defining Sp(n) as quaternionic matrices preserving ⟨x, y⟩ = ∑ x̄<sub>i</sub> y<sub>i</sub> makes it compact, simply connected, and Sp(1) ≅ S³.

*True by definition.* Rank \#6046. MSC 22C05 (Compact groups), 22E15, 15B57. arXiv math.GR, math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The compact symplectic group Sp(n) (also written USp(n)) is the group of n × n quaternionic matrices A satisfying A\*A = I, preserving the standard quaternionic Hermitian form ⟨x, y⟩ = ∑ x̄<sub>i</sub> y<sub>i</sub> on ℍⁿ.

**Problem.** Sp(n) is a compact, connected, simply connected Lie group of real dimension n(2n + 1), completing the three classical compact families O(n), U(n), Sp(n), with Sp(1) isomorphic to the unit quaternions S³ ≅ SU(2).

**How the definition helps.** Just as AᵀA = I bounds real columns and A\*A = I bounds complex columns, quaternionic unitarity A\*A = I makes every column a unit vector in ℍⁿ ≅ ℝ<sup>4n</sup>, giving compactness immediately by Heine–Borel (our own). The transitive action on the unit sphere S<sup>4n-1</sup> ⊂ ℍⁿ yields the fibration Sp(n − 1) → Sp(n) → S<sup>4n-1</sup>, from which connectedness and simple connectedness follow by induction starting at Sp(1) = S³ (our own).

**Wikipedia:** [Symplectic group](https://en.wikipedia.org/wiki/Symplectic_group). It says: “Alternatively, Sp(n) can be described as the subgroup of GL(n,ℍ) (invertible quaternionic matrices) that preserves the standard hermitian form on ℍn: ⟨x,y⟩=x¯1y1+⋯+x¯nyn. That is, Sp(n) is just the quaternionic unitary group, U(n,ℍ).”

**Sources:**

- B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Springer (2015)
- T. Bröcker and T. tom Dieck, Representations of Compact Lie Groups, Springer (1985)

### Left-translation invariance fixes Haar measure uniquely up to scale

**Remember:** Asking a nonzero Radon measure on locally compact G to satisfy μ(gS) = μ(S) fixes it uniquely up to a positive scale.

*Makes the theorem clean to state or prove.* Rank \#38. MSC 22D05 (General properties and structure of locally compact groups), 28C10, 54H11. arXiv math.FA, math.GR. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A left Haar measure on a locally compact Hausdorff group G is a nonzero Radon measure μ on Borel sets such that μ(gS) = μ(S) for all g ∈ G and Borel S ⊆ G.

**Problem.** Every locally compact Hausdorff group admits a left Haar measure, unique up to multiplication by a positive constant. On a compact group, normalizing μ(G) = 1 makes Haar probability canonical and lets one average functions and inner products.

**How the definition helps.** Translation invariance forces every nonempty open set to have positive measure and turns integration into a single invariant tool generalizing Lebesgue measure on ℝⁿ and counting measure on discrete groups (our own). Uniqueness follows from Fubini's theorem applied to two invariant measures on G × G, while existence is the deep compactness/covering argument of Haar, Weil, and Cartan (our own).

**Wikipedia:** [Haar measure](https://en.wikipedia.org/wiki/Haar_measure). It says: “There is, up to a positive multiplicative constant, a unique countably additive, nontrivial measure μ on the Borel subsets of G satisfying the following properties: The measure μ is left-translation-invariant: μ(gS)=μ(S) for every g∈G and all Borel sets S⊆G.”

**Sources:**

- A. Haar, Der Massbegriff in der Theorie der kontinuierlichen Gruppen, Ann. of Math. 34 (1933), 147–169
- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2016)

### An invariant inner product makes complete reducibility immediate

**Remember:** Preserving a Hermitian inner product keeps orthogonal complements invariant, splitting finite reps into irreducibles.

*True by definition.* Rank \#1312. MSC 22D10 (Unitary representations of locally compact groups), 20C15, 43A65. arXiv math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A finite-dimensional unitary representation of a compact group G is a continuous linear action preserving a positive definite Hermitian inner product.

**Problem.** Every continuous finite-dimensional complex representation of a compact group is a direct sum of irreducible representations, which have no proper nonzero invariant subspaces.

**How the definition helps.** A unitary action preserves orthogonality, so the orthogonal complement of an invariant subspace is again invariant. Induction on dimension then splits a unitary representation into a direct sum of irreducibles (our own). Every continuous finite-dimensional representation of a compact group is unitary for some inner product (our own). Averaging any inner product over G with Haar probability measure gives an invariant one (our own).

**Wikipedia:** [Unitary representation](https://en.wikipedia.org/wiki/Unitary_representation). It says: “A unitary representation is completely reducible, in the sense that for any closed invariant subspace, the orthogonal complement is again a closed invariant subspace.”

**Sources:** none listed.

### Defining exp via one-parameter subgroups makes homomorphisms commute with it

**Remember:** Setting exp(X) = γ<sub>X</sub>(1) for the unique homomorphism γ<sub>X</sub> : ℝ → G with velocity X makes φ(exp X) = exp(dφ(X)) instant.

*True by definition.* Rank \#643. MSC 22E15 (General properties and structure of real Lie groups). arXiv math.DG, math.GR. Level 2: later undergraduate. Mechanism: Define by Universal Property.

**Definition.** The exponential map of a Lie group G sends a tangent vector X at the identity to exp X = γ<sub>X</sub>(1). Here γ<sub>X</sub> is the unique smooth homomorphism from ℝ to G with initial velocity X, called a one-parameter subgroup.

**Problem.** Let φ be a smooth homomorphism of Lie groups, with derivative dφ at the identity. Then φ(exp X) = exp(dφ(X)) for every X in the Lie algebra.

**How the definition helps.** The composite φ ∘ γ<sub>X</sub> is a smooth homomorphism with initial velocity dφ(X) by the chain rule (our own). Uniqueness identifies it with γ<sub>d</sub>φ(X), and evaluation at time one gives the formula.

**Wikipedia:** [Exponential map (Lie theory)](https://en.wikipedia.org/wiki/Exponential_map_%28Lie_theory%29). It says: “is the unique one-parameter subgroup of G whose tangent vector at the identity is equal to X.”

**Sources:** none listed.

### Left-invariant vector fields make the Jacobi identity free for Lie groups

**Remember:** Identifying Lie(G) with left-invariant derivations with bracket XY − YX makes the Jacobi identity automatic.

*True by definition.* Rank \#660. MSC 22E60 (Lie algebras of Lie groups), 17B66. arXiv math.DG, math.RT. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** The Lie algebra of a Lie group G consists of its left-invariant vector fields, viewed as differential operators on smooth functions. Its bracket is the commutator \[X,Y\] = XY − YX.

**Problem.** The bracket of left-invariant vector fields satisfies the Jacobi identity.

**How the definition helps.** Commutators of linear operators always satisfy the Jacobi identity, as expanding the twelve terms shows (our own). The commutator of two left-invariant fields is again left-invariant, so the bracket stays inside the Lie algebra.

**Wikipedia:** [Lie group](https://en.wikipedia.org/wiki/Lie_group). It says: “Vector fields on any smooth manifold M can be thought of as derivations X of the ring of smooth functions on the manifold”

**Sources:** none listed.

### Topological closedness alone makes a subgroup of a Lie group a Lie subgroup

**Remember:** Asking only that H ≤ G be topologically closed forces H to be a smooth embedded Lie subgroup without checking charts.

*Rules out counterexamples.* Rank \#1056. MSC 22E15 (General properties and structure of real Lie groups), 22E05. arXiv math.DG, math.GR. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A closed subgroup of a Lie group G is an abstract subgroup H ⊆ G that is closed in the manifold topology of G.

**Problem.** Cartan's closed-subgroup theorem: every closed subgroup H of a Lie group G is automatically an embedded smooth submanifold and hence a Lie group. In particular, every matrix group defined by closed equations in GL<sub>n</sub>(ℂ)—such as O(n), U(n), SL<sub>n</sub>(ℝ), Sp<sub>2n</sub>(ℝ)—is a Lie group.

**How the definition helps.** Closedness prevents dense windings like an irrational line on a torus and forces the tangent cone {X ∈ 𝔤 : exp(tX) ∈ H for all t ∈ ℝ} to be a Lie subalgebra whose exponential fills a neighbourhood of e in H (our own). Thus one verifies a Lie group structure purely by topological closedness instead of constructing smooth local charts by hand (our own).

**Wikipedia:** [Closed-subgroup theorem](https://en.wikipedia.org/wiki/Closed-subgroup_theorem). It says: “It states that if H is a closed subgroup of a Lie group G, then H is an embedded Lie group with the smooth structure (and hence the group topology) agreeing with the embedding.”

**Sources:**

- É. Cartan, La théorie des groupes finis et continus et l'analysis situs, Gauthier-Villars (1930)

### The double cover SL(2, ℂ) → SO⁺(1, 3) makes spinors linear from Minkowski vectors

**Remember:** Acting by X ↦ AXA\* on 2×2 Hermitian matrices preserves det(X) = t² − x² − y² − z², building SL(2,ℂ) → SO⁺(1,3).

*True by definition.* Rank \#2506. MSC 22E43 (Structure and representation of the Lorentz group), 81R05. arXiv math.RT, math-ph. Level 2: later undergraduate. Mechanism: Lift to Enriched Space.

**Definition.** Identify a Minkowski vector (t, x, y, z) ∈ ℝ<sup>1,3</sup> with the 2 × 2 Hermitian matrix X = \[\[t + z, x − iy\], \[x + iy, t − z\]\], whose determinant is t² − x² − y² − z². The group SL(2, ℂ) acts on these matrices by X ↦ A X A\*.

**Problem.** The action X ↦ A X A\* is a surjective 2-to-1 Lie group homomorphism SL(2, ℂ) → SO⁺(1, 3) with kernel {±I}, realizing SL(2, ℂ) as the universal spin cover Spin⁺(1, 3) and classifying all finite-dimensional spinor representations as Sym<sup>m</sup>(ℂ²) ⊗ Sym<sup>n</sup>(ℂ̄²).

**How the definition helps.** Because det(AXA\*) = \|det A\|² det(X) = det(X) and A X A\* stays Hermitian with positive trace when X = I, every A ∈ SL(2, ℂ) lands directly in the restricted Lorentz group SO⁺(1, 3) (our own). Computing the kernel AXA\* = X for all X gives A = ±I in two lines, while simple connectedness of SL(2, ℂ) makes it the universal cover carrying half-integer spinors (our own).

**Wikipedia:** [Lorentz group](https://en.wikipedia.org/wiki/Lorentz_group). It says: “The special linear group SL(2, C) is a double covering of the restricted Lorentz group. This relationship is widely used to express the Lorentz invariance of the Dirac equation and the covariance of spinors.”

**Sources:**

- I. M. Gelfand, R. A. Minlos, and Z. Ya. Shapiro, Representations of the Rotation and Lorentz Groups, Pergamon (1963)
- B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Springer (2015)

### The Poincaré group combines translations and Lorentz symmetry for spacetime fields

**Remember:** Defining the Poincaré group as ℝ<sup>1,3</sup> ⋊ O(1, 3) makes relativistic wave equations and field bundles equivariant invariants.

*True by definition.* Rank \#3899. MSC 22E70 (Applications of Lie groups to the sciences; explicit representations), 22E43, 81R05. arXiv math-ph, math.RT. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The Poincaré group is the 10-dimensional semidirect product ℝ<sup>1,3</sup> ⋊ O(1, 3), the full isometry group of Minkowski spacetime combining spacetime translations with homogeneous Lorentz transformations.

**Problem.** Classical relativistic fields are sections of Poincaré-equivariant vector bundles over Minkowski space, and the two Casimir invariants P² (mass squared) and W² (Pauli–Lubanski spin squared) classify elementary relativistic particles.

**How the definition helps.** Encoding full spacetime symmetry as the semidirect product of translations and Lorentz maps ensures that translating a relativistic field commutes consistently with boosting it (our own). Forming the induced equivariant bundles and their quadratic Casimir operators directly isolates mass and spin as symmetry invariants of the equations of motion (our own).

**Wikipedia:** [Poincaré group](https://en.wikipedia.org/wiki/Poincar%C3%A9_group), [Representation theory of the Poincaré group](https://en.wikipedia.org/wiki/Representation_theory_of_the_Poincar%C3%A9_group). It says: “The Poincaré group, named after Henri Poincaré (1905), was first defined by Hermann Minkowski (1908) as the isometry group of Minkowski spacetime. It is a ten-dimensional non-abelian Lie group”

**Sources:**

- E. P. Wigner, On unitary representations of the inhomogeneous Lorentz group, Ann. of Math. 40 (1939), 149–204
- S. Weinberg, The Quantum Theory of Fields, Vol. I, Cambridge Univ. Press (1995)

### Defining Lorentz maps as interval isometries makes them a group automatically

**Remember:** Defining Lorentz maps as linear maps preserving Q(x) = x₀² − x₁² − x₂² − x₃² makes composition and inversion immediate.

*True by definition. Confidence: medium.* Rank \#7404. MSC 22E43 (Structure and representation of the Lorentz group), 83A05. arXiv math-ph, gr-qc. Level 2: later undergraduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The spacetime interval of a vector x in ℝ⁴ is Q(x) = x₀² − x₁² − x₂² − x₃². A Lorentz transformation is a linear map L of ℝ⁴ with Q(Lx) = Q(x) for every x.

**Problem.** The Lorentz transformations form a group: composites and inverses of them preserve the spacetime interval.

**How the definition helps.** If L and M preserve Q, then Q(LMx) = Q(Mx) = Q(x), so the composite LM preserves Q. Polarization shows that L preserves the associated nondegenerate bilinear form, so L has zero kernel and is invertible. Substituting x = L⁻¹y gives Q(L⁻¹y) = Q(y) (our own).

**Wikipedia:** [Lorentz group](https://en.wikipedia.org/wiki/Lorentz_group). It says: “Mathematically, the Lorentz group may be described as the indefinite orthogonal group O(1, 3), the matrix Lie group that preserves the quadratic form”

**Sources:** none listed.

### Transitive actions identify homogeneous spaces with coset spaces G/H

**Remember:** Identifying a transitive G-space with cosets G/H of a stabilizer H reduces global geometry to H-actions at one point.

*True by definition.* Rank \#2044. MSC 22F30 (Homogeneous spaces), 22E15. arXiv math.DG, math.GR. Level 2: later undergraduate. Mechanism: Quotient Out Redundancy.

**Definition.** A homogeneous space for a group G is a nonempty space X equipped with a transitive G-action. Fixing a basepoint x₀ ∈ X with stabilizer H = {g ∈ G : g·x₀ = x₀} gives the orbit map gH ↦ g·x₀ from G/H onto X.

**Problem.** For a transitive smooth action of a Lie group G on a manifold X, the map G/H → X is a G-equivariant diffeomorphism. Invariant metrics, forms, and tensors on X correspond bijectively to H-invariant linear data on T<sub>x₀</sub>X ≅ 𝔤/𝔥.

**How the definition helps.** Because G acts transitively, every point of X is g·x₀, and g₁·x₀ = g₂·x₀ holds precisely when g₂⁻¹g₁ ∈ H, giving a G-equivariant bijection G/H → X immediately (our own). Pushing linear data at x₀ around by G succeeds without ambiguity exactly when H stabilizes that data at x₀ (our own). The analytical work is proving that G/H carries a unique smooth manifold structure making the bijection a diffeomorphism (our own).

**Wikipedia:** [Homogeneous space](https://en.wikipedia.org/wiki/Homogeneous_space). It says: “More precisely, a homogeneous space for a group G is a non-empty manifold or topological space X on which G acts transitively.”

**Sources:**

- S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, AMS (2001)

### Free proper Lie group actions yield smooth quotient manifolds

**Remember:** Making (g, x) ↦ (x, g·x) proper keeps orbits closed and M/G Hausdorff, turning free Lie actions into smooth bundles.

*Rules out counterexamples.* Rank \#5233. MSC 22F05 (General theory of group and pseudogroup actions), 57S15. arXiv math.DG, math.GT. Level 2: later undergraduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A continuous action of a topological group G on a space M is proper if the map G × M → M × M given by (g, x) ↦ (x, g·x) is proper (preimages of compact sets are compact). An action is free if every point stabilizer is trivial.

**Problem.** Quotient Manifold Theorem: if a Lie group G acts smoothly, freely, and properly on a smooth manifold M, then the orbit space M/G is a Hausdorff smooth manifold and M → M/G is a smooth principal G-bundle.

**How the definition helps.** Properness makes the orbit equivalence relation a closed subset of M × M, which immediately ensures that M/G is Hausdorff and every orbit is an embedded closed submanifold (our own). Freeness eliminates singular stabilizer points, so local slices give smooth charts on M/G (our own). Without properness, an irrational flow of ℝ on a torus is free yet yields a non-Hausdorff indiscrete quotient (our own).

**Wikipedia:** [Lie group action](https://en.wikipedia.org/wiki/Lie_group_action). It says: “if the action is free and proper, then M/G has a unique smooth structure such that the projection M→M/G is a submersion (in fact, M→M/G is a principal G-bundle).”

**Sources:**

- J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Springer (2012)

### Fundamental vector fields turn smooth Lie group actions into Lie algebra maps

**Remember:** Differentiating t ↦ exp(tX)·p sends 𝔤 into vector fields 𝔛(M), turning global group invariance into linear PDEs X<sub>M</sub>(f) = 0.

*True by definition.* Rank \#6715. MSC 22F05 (General theory of group and pseudogroup actions), 22E60, 57S20. arXiv math.DG, math.GR. Level 2: later undergraduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a smooth action of a Lie group G on a manifold M and X ∈ 𝔤, the fundamental vector field (infinitesimal generator) X<sub>M</sub> at p ∈ M is X<sub>M</sub>(p) = d/dt\|<sub>t=0</sub> (exp(tX)·p).

**Problem.** The assignment X ↦ X<sub>M</sub> is a Lie algebra anti-homomorphism (or homomorphism for right actions) 𝔤 → 𝔛(M), and a smooth function on M is invariant under connected G if and only if X<sub>M</sub>(f) = 0 for all X ∈ 𝔤.

**How the definition helps.** Because the flow of X<sub>M</sub> is literally the one-parameter group action p ↦ exp(tX)·p, differentiating f(exp(tX)·p) = f(p) reduces global group invariance to first-order linear equations X<sub>M</sub>(f) = 0 immediately (our own). Conversely, integrating a Lie algebra of complete vector fields back to a global Lie group action is the Palais integration theorem (our own).

**Wikipedia:** [Fundamental vector field](https://en.wikipedia.org/wiki/Fundamental_vector_field). It says: “In the study of mathematics, and especially of differential geometry, fundamental vector fields are instruments that describe the infinitesimal behaviour of a smooth Lie group action on a smooth manifold.”

**Sources:**

- J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Chapter 20, Springer (2012)
- R. S. Palais, A global formulation of the Lie theory of transformation groups, Mem. AMS 22 (1957)

### A countable identity basis gives a Hausdorff group a left-invariant metric

**Remember:** A decreasing countable symmetric basis U<sub>n+1</sub>² ⊂ U<sub>n</sub> builds a dyadic subadditive gauge, giving a left-invariant metric.

*True by definition.* Rank \#4660. MSC 22A05 (Structure of general topological groups), 54E35. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A metric d on a topological group G is left-invariant if d(gx, gy) = d(x, y) for all g, x, y ∈ G. A group is first-countable if the identity e admits a countable neighbourhood basis.

**Problem.** Birkhoff–Kakutani theorem: a Hausdorff topological group is metrizable if and only if it is first-countable, in which case its topology is induced by a left-invariant metric.

**How the definition helps.** A countable basis at e yields nested symmetric open sets U<sub>n</sub> with U<sub>n+1</sub>³ ⊂ U<sub>n</sub>, from which a dyadic scale φ(g) = inf{2⁻ⁿ : g ∈ U<sub>n</sub>} and its infimal path-sum d(x, y) = inf ∑ φ(z<sub>i-1</sub>⁻¹z<sub>i</sub>) produce a left-invariant metric matching the topology (our own). The key step is the chaining inequality showing a finite chain of small steps cannot jump much farther than the sum of their dyadic scales (our own).

**Wikipedia:** [Topological group](https://en.wikipedia.org/wiki/Topological_group). It says: “The Birkhoff–Kakutani theorem (named after mathematicians Garrett Birkhoff and Shizuo Kakutani) states that the following three conditions on a topological group G are equivalent: G is (Hausdorff and) first countable”

**Sources:**

- G. Birkhoff, A note on topological groups, Compositio Math. 3 (1936), 427–430
- S. Kakutani, Über die Metrisation der topologischen Gruppen, Proc. Imp. Acad. Tokyo 12 (1936), 82–84

### Positive-definite functions turn group translates into Hilbert inner products

**Remember:** Requiring ∑ c<sub>i</sub> c̄<sub>j</sub> φ(g<sub>i</sub>⁻¹g<sub>j</sub>) ≥ 0 defines a G-invariant inner product on translates, building a unitary rep at once.

*True by definition.* Rank \#5470. MSC 22A10 (Analysis on general topological groups), 22D10, 43A35. arXiv math.FA, math.RT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** A complex-valued function φ on a topological group G is positive-definite if ∑<sub>i,j=1</sub><sup>n</sup> c<sub>i</sub> c̄<sub>j</sub> φ(g<sub>i</sub>⁻¹g<sub>j</sub>) ≥ 0 for every finite choice of group elements g<sub>i</sub> ∈ G and scalars c<sub>i</sub> ∈ ℂ.

**Problem.** GNS construction for groups: a continuous function φ on a topological group G is positive-definite if and only if φ(g) = ⟨π(g)ξ, ξ⟩ for a strongly continuous unitary representation π on a Hilbert space with cyclic vector ξ.

**How the definition helps.** The positivity sum says directly that ⟨∑ c<sub>i</sub> δ<sub>g<sub>i</sub></sub>, ∑ d<sub>j</sub> δ<sub>g<sub>j</sub></sub>⟩ = ∑ c<sub>i</sub> d̄<sub>j</sub> φ(g<sub>i</sub>⁻¹g<sub>j</sub>) is a positive semidefinite Hermitian form on finitely supported functions, and because φ(g<sub>i</sub>⁻¹g<sub>j</sub>) depends only on g<sub>i</sub>⁻¹g<sub>j</sub>, left translation preserves it identically (our own). Quotienting by null vectors and completing produces the Hilbert space and unitary action, while continuity of φ at e makes the action strongly continuous (our own).

**Wikipedia:** [Positive-definite function on a group](https://en.wikipedia.org/wiki/Positive-definite_function_on_a_group). It says: “In mathematics, and specifically in operator theory, a positive-definite function on a group relates the notions of positivity, in the context of Hilbert spaces, and algebraic groups.”

**Sources:**

- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2015)
- B. Bekka, P. de la Harpe, and A. Valette, Kazhdan's Property (T), Cambridge Univ. Press (2008)

### Projective representations turn ray symmetries into central group extensions

**Remember:** Defining a projective rep as G → PGL(V) turns scalar phases c(g,h) into a 2-cocycle lifting to a central extension.

*Makes the theorem clean to state or prove.* Rank \#7663. MSC 22A25 (Representations of general topological groups and semigroups), 22E41, 81R05. arXiv math.RT, math-ph. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A projective representation of a topological group G on a vector space V (or Hilbert space H) is a continuous homomorphism from G to PGL(V) = GL(V)/F\* (or PU(H) = U(H)/S¹); lifted to operators, it obeys ρ(g)ρ(h) = c(g, h)ρ(gh) for scalars c(g, h).

**Problem.** Every continuous projective unitary representation of G lifts to an ordinary unitary representation of a central circle extension G̃ of G, classified up to equivalence by the Borel cohomology group H²(G, S¹); for simply connected semisimple Lie groups, Bargmann's theorem makes every such lift trivializable.

**How the definition helps.** Working modulo scalars lets a group act on quantum rays (lines in Hilbert space) without forcing an artificial phase choice, and associativity of ρ(g)ρ(h)ρ(k) immediately forces c(g, h) to satisfy the 2-cocycle identity (our own). Pulling back the central extension U(H) → PU(H) along G → PU(H) builds the lifting group G̃ canonically (our own).

**Wikipedia:** [Projective representation](https://en.wikipedia.org/wiki/Projective_representation). It says: “In more concrete terms, a projective representation of G can be represented as a collection of operators ρ(g)∈GL(V),g∈G satisfying the homomorphism property up to a constant: ρ(g)ρ(h)=c(g,h)ρ(gh), for some constant c(g,h)∈F.”

**Sources:**

- V. Bargmann, On unitary ray representations of continuous groups, Ann. of Math. 59 (1954), 1–46
- V. S. Varadarajan, Geometry of Quantum Theory, 2nd ed., Springer (1985)

### Precompact translate orbits give almost periodic functions an invariant mean

**Remember:** Defining almost periodicity by precompact orbits of translates in C<sub>b</sub>(G) yields a unique invariant mean on any group.

*True by definition.* Rank \#8535. MSC 22A10 (Analysis on general topological groups), 43A60. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A bounded continuous function f on a topological group G is almost periodic (in von Neumann's sense) if the set of all its left translates {L<sub>g</sub> f : g ∈ G} is relatively compact in the supremum norm on C<sub>b</sub>(G).

**Problem.** Von Neumann's mean value theorem: the algebra of almost periodic functions on any topological group—even non-locally compact—admits a unique two-sided invariant mean M(f) lying in the closed convex hull of its translates.

**How the definition helps.** Relative compactness of the orbit of translates makes its closed convex hull a compact convex set on which G acts by affine isometries, so a fixed-point argument (or Ryll-Nardzewski) produces a constant function in that hull, which is the invariant mean (our own). Uniqueness follows immediately because left and right convex averages of translates must both approximate every constant in the hull (our own). No Haar measure or local compactness is needed.

**Wikipedia:** [Almost periodic function](https://en.wikipedia.org/wiki/Almost_periodic_function). It says: “There is also a notion of almost periodic functions on locally compact abelian groups, first studied by John von Neumann.”

**Sources:**

- J. von Neumann, Almost periodic functions in a group I, Trans. Amer. Math. Soc. 36 (1934), 445–492

### Polish completeness turns Baire-measurable group homomorphisms continuous

**Remember:** Polish completeness lets Baire category put an open ball in A⁻¹A, making Baire homomorphisms continuous.

*True by definition.* Rank \#9467. MSC 22A05 (Structure of general topological groups), 54E52, 54H05. arXiv math.GN, math.LO. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A Polish group is a topological group whose underlying topology is Polish, meaning separable and completely metrizable. A subset has the Baire property if it differs from an open set by a meager set.

**Problem.** Pettis's automatic continuity theorem: every Baire-measurable homomorphism between Polish groups is automatically continuous.

**How the definition helps.** By Pettis's lemma, if a set A with the Baire property is non-meager (approximated by a nonempty open set U), then A⁻¹A contains an open identity neighbourhood because U⁻¹U does and meager errors cannot cover a nonempty open set in a Baire space (our own). Pulling back countably many small balls around the identity via a separable Polish target gives a non-meager preimage A, forcing the homomorphism to map an open identity neighbourhood into any target ball (our own).

**Wikipedia:** [Polish space](https://en.wikipedia.org/wiki/Polish_space). It says: “In mathematics, a Polish space is a separable, completely metrizable topological space; i.e., a space homeomorphic to a complete metric space that has a countable dense subset.”

**Sources:**

- B. J. Pettis, On continuity and openness of homomorphisms in topological groups, Ann. of Math. 51 (1950), 293–298
- A. S. Kechris, Classical Descriptive Set Theory, Springer (1995)

### The two-sided uniformity keeps group inversion continuous after completion

**Remember:** Requiring nets to be Cauchy for both left and right uniformities keeps inversion uniformly continuous on the completion.

*Rules out counterexamples.* Rank \#10493. MSC 22A05 (Structure of general topological groups), 54E15. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a topological group G, the two-sided (Raikov) uniformity is the coarsest uniformity finer than both the left uniformity (entourages {(x, y) : x⁻¹y ∈ U}) and the right uniformity (entourages {(x, y) : xy⁻¹ ∈ U}).

**Problem.** Every Hausdorff topological group embeds densely into a complete Hausdorff topological group—its Raikov completion—whereas completion in the left uniformity alone can fail to be a topological group.

**How the definition helps.** Symmetrizing left and right entourages makes inversion x ↦ x⁻¹ a uniform isomorphism of G, so Cauchy nets map to Cauchy nets and both multiplication and inversion extend continuously to the uniform completion (our own). By contrast, in Homeo(\[0, 1\]) a left-Cauchy sequence of homeomorphisms can converge to a non-invertible map, breaking the one-sided Weil completion (our own).

**Wikipedia:** [Uniform space](https://en.wikipedia.org/wiki/Uniform_space). It says: “Uniform spaces generalize metric spaces and topological groups, but the concept is designed to formulate the weakest axioms needed for most proofs in analysis.”

**Sources:**

- D. A. Raikov, On the completion of topological groups, Izv. Akad. Nauk SSSR 10 (1946), 513–528
- A. Arhangel'skii and M. Tkachenko, Topological Groups and Related Structures, Atlantis Press (2008)

### Compactness and one-sided continuity force an idempotent in any semigroup

**Remember:** In a compact Hausdorff right-topological semigroup, Zorn's lemma finds a minimal closed subsemigroup {p} with p² = p.

*True by definition.* Rank \#12349. MSC 22A15 (Structure of topological semigroups), 54H15. arXiv math.GN, math.DS. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A compact right-topological semigroup is a nonempty compact Hausdorff space S with an associative multiplication such that x ↦ xs is continuous for every fixed s ∈ S.

**Problem.** Ellis–Numakura lemma: every nonempty compact Hausdorff right-topological semigroup S contains an idempotent element p satisfying p² = p. Applied to βℕ, this yields Hindman's finite-sums theorem.

**How the definition helps.** Compactness lets Zorn's lemma pick a minimal nonempty closed subsemigroup T ⊆ S (our own). For any p ∈ T, right-continuity makes Tp a closed subsemigroup inside T, so Tp = T, and the preimage {x ∈ T : xp = p} is a nonempty closed subsemigroup, which by minimality equals T and contains p, forcing p² = p (our own).

**Wikipedia:** [Ellis–Numakura lemma](https://en.wikipedia.org/wiki/Ellis%E2%80%93Numakura_lemma). It says: “the Ellis–Numakura lemma states that if S is a non-empty semigroup with a topology such that S is a compact space and the product is semi-continuous, then S has an idempotent element p, (that is, with pp = p).”

**Sources:**

- R. Ellis, Distal transformation groups, Pacific J. Math. 8 (1958), 401–405
- N. Hindman and D. Strauss, Algebra in the Stone–Čech Compactification, de Gruyter (2012)

### Measure convolution turns a compact semigroup into a Banach algebra of laws

**Remember:** Pushing product measures forward along multiplication turns Radon measures on a compact semigroup into a convolution algebra.

*True by definition.* Rank \#12385. MSC 22A20 (Analysis on topological semigroups), 43A10, 60B15. arXiv math.FA, math.PR. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** On a compact Hausdorff topological semigroup S, the convolution μ \* ν of two finite Radon measures is the pushforward of the product measure μ × ν under multiplication (x, y) ↦ xy, so ∫ f d(μ \* ν) = ∬ f(xy) dμ(x) dν(y).

**Problem.** Kawada–Itô / Wendel theorem: the probability measures P(S) form a compact topological semigroup under weak\* convolution, and the support of any idempotent probability measure μ \* μ = μ on a compact group is a compact subgroup on which μ is normalized Haar measure.

**How the definition helps.** Defining convolution by pairing against C(S) makes associativity immediate from associativity of S, and Banach–Alaoglu makes P(S) compact in the weak\* topology (our own). When μ \* μ = μ on a compact group, the support H = supp(μ) satisfies H · H = H and compactness forces H to be a subgroup, while integrating continuous functions shows μ is translation-invariant on H (our own).

**Wikipedia:** [Topological semigroup](https://en.wikipedia.org/wiki/Topological_semigroup), [Radon measure](https://en.wikipedia.org/wiki/Radon_measure). It says: “In mathematics, a topological semigroup is a semigroup that is simultaneously a topological space, and whose semigroup operation is continuous.”

**Sources:**

- J. G. Wendel, Haar measure and the semigroup of measures on a compact group, Proc. Amer. Math. Soc. 5 (1954), 923–929
- A. Mukherjea and N. A. Tserpes, Measures on Topological Semigroups, Springer (1976)

### Left group uniformities make continuous homomorphisms uniformly continuous

**Remember:** Measuring closeness by x⁻¹y ∈ U lets any homomorphism continuous at one point transfer uniformity globally.

*True by definition.* Rank \#13086. MSC 22A05 (Structure of general topological groups), 54E15, 54H11. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The left uniformity on a topological group G calls x and y close when x⁻¹y lies in a small identity neighbourhood U. Its members are the subsets of G² containing {(x,y) ∣ x⁻¹y ∈ U} for some U.

**Problem.** A group homomorphism continuous at one point is uniformly continuous for the left uniformities.

**How the definition helps.** A homomorphism sends x⁻¹y to f(x)⁻¹f(y), so it suffices that f maps some U into each target identity neighbourhood V. Continuity at g gives U with f(gU) ⊆ f(g)V, and cancellation gives f(U) ⊆ V (our own).

**nLab:** [topological group](https://ncatlab.org/nlab/show/topological+group). It says: “Since f is a homomorphism, it follows immediately from cancellation that f(U) ⊆ V.”

**Sources:** none listed.

### Source-simply-connected groupoids exclude the circle counterexample to Lie II

**Remember:** Making every source fibre of a Lie groupoid simply connected eliminates monodromy, integrating algebroid morphisms.

*Rules out counterexamples.* Rank \#13243. MSC 22A22 (Topological groupoids (including differentiable and Lie groupoids)), 58H05. arXiv math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Lie groupoid is source-simply-connected when every source fibre, the set of arrows that start at one point, is connected and simply connected.

**Problem.** Every morphism of Lie algebroids, the infinitesimal versions of Lie groupoids, from a source-simply-connected groupoid's algebroid integrates to a unique morphism of Lie groupoids.

**How the definition helps.** Simple connectivity of the source fibres lets one integrate the morphism along paths with no monodromy, as for simply connected Lie groups (our own). Without it the theorem fails already for Lie groups (our own). The identity map, from the Lie algebra of the circle to that of ℝ, integrates to no homomorphism from the circle to ℝ (our own).

**Paper or page:** [Graded Bundles in the Category of Lie Groupoids](https://arxiv.org/abs/1502.06092v2). It says: “Suppose that G is source simply-connected and that φ: A(G) → A(H) is a Lie algebroid morphism between the associated Lie algebroids. Then, φ integrates to a unique Lie groupoid morphisms Φ: G → H such that Φ′ = φ.”

**Sources:**

- [A. J. Bruce, K. Grabowska, J. Grabowski, Graded bundles in the category of Lie groupoids, arXiv:1502.06092](https://arxiv.org/abs/1502.06092v2)

### Dual Haar normalization makes the LCA Fourier transform a unitary L² isometry

**Remember:** Pairing Haar measure on G with its dual Haar measure on Ĝ makes f ↦ f̂ a unitary isomorphism L²(G) → L²(Ĝ).

*True by definition.* Rank \#1784. MSC 22B05 (General properties and structure of LCA groups), 43A25. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For f ∈ L¹(G) on a locally compact abelian group G with Haar measure μ, the Fourier transform is f̂(χ) = ∫<sub>G</sub> f(x) χ̄(x) dμ(x) for χ ∈ Ĝ, and the dual Haar measure μ̂ on Ĝ is normalized to satisfy Fourier inversion.

**Problem.** Plancherel theorem for LCA groups: the Fourier transform on L¹(G) ∩ L²(G) extends uniquely to a unitary isomorphism from L²(G, μ) onto L²(Ĝ, μ̂), preserving L² norms and inner products.

**How the definition helps.** For f ∈ L¹ ∩ L², the autocorrelation φ = f \* f\* is continuous and positive-definite with φ(0) = ‖f‖₂², and Bochner's theorem identifies its spectral measure with \|f̂(χ)\|² dμ̂(χ), giving ‖f‖₂² = ‖f̂‖₂² at once (our own). Density of L¹ ∩ L² in L²(G) and Pontryagin inversion then extend the isometry to a surjective unitary map (our own).

**Wikipedia:** [Plancherel theorem](https://en.wikipedia.org/wiki/Plancherel_theorem). It says: “The theorem states that the integral of a function's squared modulus is equal to the integral of the squared modulus of its frequency spectrum.”

**Sources:**

- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2015)
- W. Rudin, Fourier Analysis on Groups, Interscience (1962)

### Periodization over a subgroup turns Poisson summation into annihilator duality

**Remember:** Integrating a function over a closed subgroup H projects it onto G/H, whose Fourier coefficients live on the annihilator H⊥.

*True by definition.* Rank \#3166. MSC 22B05 (General properties and structure of LCA groups), 43A25, 11F72. arXiv math.CA, math.NT. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For a closed subgroup H of a locally compact abelian group G (such as a lattice Λ ⊂ ℝⁿ), the periodization of f ∈ L¹(G) is F(x + H) = ∫<sub>H</sub> f(x + h) dμ<sub>H</sub>(h), a function on the quotient G/H.

**Problem.** Poisson summation formula on LCA groups: for suitably regular f on G, integrating f over H equals integrating its Fourier transform f̂ over the annihilator H⊥; on ℝⁿ with a unimodular lattice Λ, ∑<sub>λ∈Λ</sub> f(x + λ) = ∑<sub>ξ∈Λ⊥</sub> f̂(ξ) e<sup>2πi⟨ξ, x⟩</sup>.

**How the definition helps.** By Weil's quotient integration formula, the Fourier transform of the periodization F on G/H at a character χ ∈ (G/H)̂ = H⊥ is literally f̂(χ), because averaging over H kills every character outside H⊥ (our own). Applying Fourier inversion to F on G/H then equates the H-integral with the H⊥-integral immediately, with convergence hypotheses carrying the analytic work (our own).

**Wikipedia:** [Poisson summation formula](https://en.wikipedia.org/wiki/Poisson_summation_formula). It says: “Suppose that f∈L1(ℝn) (L1 for L1 space) and Λ is a unimodular lattice in ℝn. Then the periodization of f, which is defined as the sum fΛ(x)=∑λ∈Λf(x+λ), converges in the L1 norm of ℝn/Λ to an L1(ℝn/Λ) function having Fourier series fΛ(x)∼∑λ′∈Λ′f̂(λ′)e2πi”

**Sources:**

- A. Weil, L'intégration dans les groupes topologiques et ses applications, Hermann (1940)
- A. Deitmar and S. Echterhoff, Principles of Harmonic Analysis, 2nd ed., Springer (2014)

### Nonvanishing Fourier transforms characterize translation generators of L¹(G)

**Remember:** Since Ĝ is the maximal ideal space of L¹(G), translates of f span L¹(G) iff f̂ never vanishes on Ĝ.

*True by definition.* Rank \#4139. MSC 22B10 (Structure of group algebras of LCA groups), 43A45, 40E05. arXiv math.CA, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For f ∈ L¹(G) on an LCA group G, its Fourier transform f̂(χ) = ∫ f(x) χ̄(x) dx is a continuous function on Ĝ vanishing at infinity; its zero set Z(f) = {χ ∈ Ĝ : f̂(χ) = 0} is the hull of the closed ideal generated by f.

**Problem.** Wiener's Tauberian theorem: the closed linear span of all translates of f ∈ L¹(G) equals all of L¹(G) if and only if f̂(χ) ≠ 0 for every χ ∈ Ĝ.

**How the definition helps.** Closed translation-invariant subspaces of L¹(G) are precisely its closed ideals, and if f̂(χ) = 0 then every translate and convolution with f lies inside the maximal ideal ker(χ) (our own). Conversely, if f̂ never vanishes then f lies in no regular maximal ideal of L¹(G), and proving the closed ideal must be all of L¹(G) is the heart of Wiener–Gelfand Tauberian theory using local inverses and regularity of L¹(G) (our own).

**Wikipedia:** [Wiener's Tauberian theorem](https://en.wikipedia.org/wiki/Wiener%27s_Tauberian_theorem). It says: “Wiener's theorems make this precise, stating that linear combinations of translations of f are dense if and only if the zero set of the Fourier transform of f is empty (in the case of L1) or of Lebesgue measure zero (in the case of L2).”

**Sources:**

- N. Wiener, Tauberian theorems, Ann. of Math. 33 (1932), 1–100
- W. Rudin, Fourier Analysis on Groups, Chapter 7, Interscience (1962)

### The annihilator makes Pontryagin duality exact on subgroups and quotients

**Remember:** Defining H⊥ = {χ ∈ Ĝ : χ(H) = 1} identifies (G/H)̂ ≅ H⊥ and Ĥ ≅ Ĝ/H⊥, making Pontryagin duality exact.

*True by definition.* Rank \#5535. MSC 22B05 (General properties and structure of LCA groups), 43A40. arXiv math.GR, math.CA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a closed subgroup H of a locally compact abelian group G, the annihilator H⊥ is the closed subgroup of the Pontryagin dual Ĝ consisting of all continuous characters χ : G → S¹ that equal 1 on H.

**Problem.** Exactness of Pontryagin duality: for every closed subgroup H ⊂ G, there are canonical topological isomorphisms (G/H)̂ ≅ H⊥ and Ĥ ≅ Ĝ/H⊥, and (H⊥)⊥ = H under biduality.

**How the definition helps.** By the universal property of the quotient topology, continuous characters of G/H are literally the continuous characters of G trivial on H, giving (G/H)̂ ≅ H⊥ by definition (our own). Applying Pontryagin biduality turns that closed-subgroup correspondence around to yield Ĥ ≅ Ĝ/H⊥ and (H⊥)⊥ = H, while the nontrivial work is knowing every character of H extends to G (our own).

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “The duality theorem implies that for any group (not necessarily finite) the dualization functor is an exact functor.”

**Sources:**

- W. Rudin, Fourier Analysis on Groups, Interscience (1962)
- S. A. Morris, Pontryagin Duality and the Structure of Locally Compact Abelian Groups, Cambridge Univ. Press (1977)

### Compact generation splits LCA groups into Euclidean, lattice, and compact parts

**Remember:** Requiring one compact generating set reduces any LCA group to ℝᵃ × ℤᵇ × K with K compact abelian.

*True by definition.* Rank \#7738. MSC 22B05 (General properties and structure of LCA groups). arXiv math.GR, math.GN. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** A topological group G is compactly generated if it is algebraically generated by some compact subset C ⊂ G.

**Problem.** Structure theorem for compactly generated LCA groups: every compactly generated locally compact abelian group is topologically isomorphic to ℝᵃ × ℤᵇ × K for unique integers a, b ≥ 0 and a compact abelian group K.

**How the definition helps.** Choosing a compact symmetric generating neighbourhood U of 0 gives a discrete finitely generated subgroup Λ ≅ ℤ<sup>m</sup> such that G/Λ is compact, generalizing the finitely generated abelian group theorem (our own). Pontryagin duality then converts the compactly generated condition into its dual, where splitting off ℝᵃ and a discrete free factor ℤᵇ isolates the maximal compact subgroup K (our own).

**Wikipedia:** [Compactly generated group](https://en.wikipedia.org/wiki/Compactly_generated_group), [Locally compact abelian group](https://en.wikipedia.org/wiki/Locally_compact_abelian_group). It says: “In mathematics, a compactly generated (topological) group is a topological group G which is algebraically generated by one of its compact subsets.”

**Sources:**

- E. Hewitt and K. A. Ross, Abstract Harmonic Analysis I, Theorem 9.8, Springer (1963)
- S. A. Morris, Pontryagin Duality and the Structure of Locally Compact Abelian Groups, Cambridge Univ. Press (1977)

### Convolution on L¹(G) turns characters into the Gelfand spectrum

**Remember:** Multiplying L¹(G) by Haar convolution makes Fourier evaluation f ↦ ∫ f(x)χ̄(x) dx match every character of L¹(G).

*Makes the theorem clean to state or prove.* Rank \#8597. MSC 22B10 (Structure of group algebras of LCA groups), 43A20, 46J05. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** The group algebra L¹(G) of a locally compact abelian group G is the Banach space of Haar-integrable functions equipped with convolution (f ∗ h)(x) = ∫ f(y)h(x − y) dy as commutative multiplication.

**Problem.** Every nonzero continuous multiplicative linear functional on L¹(G) has the form f ↦ ∫ f(x)χ̄(x) dx for a unique character χ ∈ Ĝ. Thus the Fourier transform L¹(G) → C₀(Ĝ) is precisely the Gelfand transform of the commutative Banach algebra L¹(G).

**How the definition helps.** Because χ(x + y) = χ(x)χ(y), Fubini's theorem turns convolution into pointwise multiplication of Fourier transforms at once (our own). Conversely, every multiplicative functional on L¹(G) corresponds to a bounded function in L<sup>∞</sup>(G) whose multiplicativity forces it to equal a continuous character χ almost everywhere (our own). Commutative Banach algebra theory then yields Wiener's Tauberian theorem and Plancherel.

**Wikipedia:** [Pontryagin duality](https://en.wikipedia.org/wiki/Pontryagin_duality). It says: “The Fourier transform takes convolution to multiplication, i.e. it is a homomorphism of abelian Banach algebras L¹(G)→C₀(Ĝ) ... these exhaust the set of non-trivial (that is, not identically zero) multiplicative linear functionals on the group algebra”

**Sources:**

- L. H. Loomis, An Introduction to Abstract Harmonic Analysis, Van Nostrand (1953)
- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2016)

### Splitting off ℝⁿ gives every LCA group a compact open subgroup factor

**Remember:** Every LCA group splits as ℝⁿ × G₀ where G₀ has a compact open subgroup, separating Euclidean from compact-discrete parts.

*True by definition.* Rank \#8666. MSC 22B05 (General properties and structure of LCA groups). arXiv math.GR, math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A compact open subgroup K of a locally compact abelian group G₀ is a subgroup that is both compact and open, so G₀/K is discrete while K is compact.

**Problem.** Principal structure theorem (van Kampen): every locally compact abelian group G is topologically isomorphic to ℝⁿ × G₀ for a unique integer n ≥ 0 and a locally compact abelian group G₀ containing a compact open subgroup.

**How the definition helps.** Picking any compact neighbourhood U of 0 generates a compactly generated open subgroup H = ℝⁿ × ℤᵐ × K, and because ℝⁿ is divisible and projective in the LCA category, the ℝⁿ factor splits off directly from all of G (our own). The complementary factor G₀ then contains the compact subgroup K as an open subgroup, isolating all non-Euclidean structure (our own).

**Wikipedia:** [Locally compact abelian group](https://en.wikipedia.org/wiki/Locally_compact_abelian_group). It says: “In several mathematical areas, including harmonic analysis, topology, and number theory, locally compact abelian groups are abelian groups which have a particularly convenient topology on them.”

**Sources:**

- E. R. van Kampen, Locally bicompact abelian groups and their character groups, Ann. of Math. 36 (1935), 448–463
- E. Hewitt and K. A. Ross, Abstract Harmonic Analysis I, Theorem 24.30, Springer (1963)

### The Radon measure algebra M(G) adjoins the Dirac identity to L¹(G)

**Remember:** Convolving all finite complex Radon measures embeds L¹(G) as a closed ideal inside a unital Banach algebra with unit δ<sub>e</sub>.

*True by definition.* Rank \#9844. MSC 22B10 (Structure of group algebras of LCA groups), 43A10. arXiv math.FA, math.CA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The measure algebra M(G) of an LCA group G is the Banach space of finite complex regular Borel (Radon) measures with total variation norm and convolution (μ \* ν)(E) = ∬ 1<sub>E</sub>(x + y) dμ(x) dν(y).

**Problem.** M(G) is a unital commutative Banach \*-algebra with unit δ<sub>0</sub> containing L¹(G) (identified with measures absolutely continuous to Haar measure) as a closed two-sided ideal, and every Fourier–Stieltjes transform μ̂(χ) = ∫ χ̄ dμ is a bounded continuous function on Ĝ.

**How the definition helps.** Enlarging L¹(G) to all Radon measures supplies the missing Dirac point mass δ<sub>0</sub> as multiplicative unit and makes translation by x simply convolution with δ<sub>x</sub> (our own). Absolute continuity is preserved under convolution with any finite measure, keeping L¹(G) a closed ideal, while singular continuous measures in M(G) reveal subtle spectral structure like the Wiener–Pitt phenomenon (our own).

**Wikipedia:** [Radon measure](https://en.wikipedia.org/wiki/Radon_measure), [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “In mathematics, specifically measure theory, a Radon measure, named after Johann Radon, is a measure on the σ-algebra of Borel sets of a Hausdorff space that is finite on all compact sets, outer regular on all Borel sets, and inner regular on open sets.”

**Sources:**

- W. Rudin, Fourier Analysis on Groups, Chapter 1 &amp; 5, Interscience (1962)
- E. Hewitt and K. A. Ross, Abstract Harmonic Analysis I, Springer (1963)

### The compact-open dual topology turns compact abelian groups into discrete duals

**Remember:** When G is compact, compact-open convergence on Ĝ is uniform convergence on G, isolating the trivial character.

*True by definition.* Rank \#11815. MSC 22B05 (General properties and structure of LCA groups), 43A40. arXiv math.GR, math.FA. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Pontryagin dual Ĝ of a locally compact abelian group G carries the topology of uniform convergence on compact subsets of G: a basic neighbourhood of 1 in Ĝ asks \|χ(x) − 1\| &lt; ε on a compact set K ⊆ G.

**Problem.** If G is compact abelian, its dual group Ĝ is discrete; conversely, if G is discrete abelian, Ĝ is compact. For example, 𝕋̂ ≅ ℤ and ℤ̂ ≅ 𝕋.

**How the definition helps.** When G is compact, taking K = G and ε = 1 gives a neighbourhood of 1 in Ĝ containing every character with \|χ(x) − 1\| &lt; 1 on all of G (our own). Because the open arc around 1 in 𝕋 contains no nontrivial subgroup, χ(G) = {1}, so {1} is open and Ĝ is discrete (our own). For discrete G, compact sets are finite, so Ĝ is a closed subset of the compact product 𝕋<sup>G</sup> by Tychonoff's theorem (our own).

**Wikipedia:** [Locally compact abelian group](https://en.wikipedia.org/wiki/Locally_compact_abelian_group). It says: “The dual of 𝕋 is canonically isomorphic with ℤ. ... Since 𝕋 is compact, the topology on the dual group is that of uniform convergence, which turns out to be the discrete topology.”

**Sources:**

- W. Rudin, Fourier Analysis on Groups, Interscience (1962)

### Matrix coefficients form dense algebras on compact groups

**Remember:** Functions g ↦ ℓ(π(g)v) close under products via tensor products, so Stone–Weierstrass makes them dense in C(G).

*Makes the theorem clean to state or prove.* Rank \#958. MSC 22C05 (Compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let π be a finite-dimensional continuous complex representation of a group on V. A matrix coefficient of π is a function g ↦ ℓ(π(g)v), for v in V and a linear functional ℓ on V.

**Problem.** The matrix coefficients of a compact Hausdorff group span an algebra dense in the continuous functions in the uniform norm.

**How the definition helps.** A product of two matrix coefficients is a matrix coefficient of the tensor product representation. The trivial representation gives constants, and conjugate representations give complex conjugates, so the span is a unital algebra closed under conjugation (our own). Peter–Weyl gives enough finite-dimensional representations to separate points. Stone–Weierstrass then gives uniform density (our own).

**nLab:** [Peter-Weyl theorem](https://ncatlab.org/nlab/show/Peter-Weyl+theorem). It says: “Representative functions on a compact topological group form a dense subspace of the space of all continuous functions.”

**Sources:** none listed.

### Schur orthogonality turns irreducible matrix coefficients into an L²(G) basis

**Remember:** Haar-averaging intertwiners makes irreducible matrix coefficients orthogonal in L²(G), splitting L²(G) = ⨁ V\_π ⊗ V\_π\*.

*True by definition.* Rank \#2709. MSC 22C05 (Compact groups), 43A77. arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** For an irreducible unitary representation π of a compact group G of dimension d\_π with orthonormal basis {e<sub>i</sub>}, its matrix coefficients are the functions π<sub>ij</sub>(g) = ⟨π(g)e<sub>j</sub>, e<sub>i</sub>⟩.

**Problem.** Schur orthogonality and Peter–Weyl L² decomposition: the scaled matrix coefficients √(d\_π) π<sub>ij</sub> over all inequivalent irreducible unitary representations π form an orthonormal basis of L²(G), decomposing the regular representation as ⨁\_π V\_π ⊗ V\_π\*.

**How the definition helps.** Averaging any linear map T : V\_σ → V\_π over Haar measure produces a G-intertwiner T̃ = ∫ π(g) T σ(g)⁻¹ dg, which Schur's lemma forces to be 0 if π ≇ σ and (tr(T)/d\_π)I if π = σ; reading off matrix entries gives ⟨π<sub>ij</sub>, σ<sub>kl</sub>⟩ = δ<sub>πσ</sub> δ<sub>ik</sub> δ<sub>jl</sub> / d\_π immediately (our own). Combined with density of matrix coefficients from Peter–Weyl, orthogonality completes the orthonormal basis of L²(G) (our own).

**Wikipedia:** [Schur orthogonality relations](https://en.wikipedia.org/wiki/Schur_orthogonality_relations), [Peter–Weyl theorem](https://en.wikipedia.org/wiki/Peter%E2%80%93Weyl_theorem). It says: “Moreover, the matrix coefficients of the irreducible unitary representations form an orthonormal basis of L2(G).”

**Sources:**

- F. Peter and H. Weyl, Die Vollständigkeit der primitiven Darstellungen einer geschlossenen kontinuierlichen Gruppe, Math. Ann. 97 (1927), 737–755
- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2015)

### Weyl orbits on a maximal torus classify conjugacy in compact Lie groups

**Remember:** Quotienting the normalizer N(T) by the maximal torus T makes each conjugacy class meet T in a single Weyl orbit.

*Makes the theorem clean to state or prove.* Rank \#6956. MSC 22C05 (Compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Fix a maximal torus T in a compact connected Lie group G, a maximal subgroup isomorphic to a product of circles. The Weyl group is the group of elements whose conjugation maps T to itself, divided by T, and it acts on T by conjugation.

**Problem.** Every conjugacy class in G meets T, and its intersection with T is exactly one Weyl group orbit.

**How the definition helps.** The maximal torus theorem conjugates every element into T, and Weyl group elements act by conjugation, so each Weyl orbit lies in one class. If gtg⁻¹ = t′ in T, then T and gTg⁻¹ are maximal tori in the identity component of the centralizer of t′ (our own). Conjugating them together by some c there makes cg normalize T, and cg still sends t to t′ (our own).

**nLab:** [maximal torus](https://ncatlab.org/nlab/show/maximal+torus). It says: “Any two elements of a maximal torus T ↪︎ G are conjugate in G precisely if they are conjugate via the Weyl group.”

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “The following map between the set of Weyl orbits in T and the set of conjugacy classes of T in G is a bijection.”

**Sources:** none listed.

### The torus normalizer shows why Weyl symmetry preserves weight multiplicities

**Remember:** Defining the Weyl group as N(T)/T makes conjugation by n ∈ N(T) carry each weight space isomorphically onto another.

*True by definition. Confidence: medium.* Rank \#8745. MSC 22C05 (Compact groups), 17B10. arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let T be a maximal torus of a compact connected Lie group G, a maximal subgroup isomorphic to a product of circles. The normalizer N(T) is the set of elements n of G with nTn⁻¹ = T. The Weyl group is the quotient N(T)/T.

**Problem.** Let π be a continuous finite-dimensional complex representation of G, and call the common eigenspaces of π(T) its weight spaces. The Weyl group permutes the weights, which are the eigenvalue functions μ on T, and preserves the dimensions of the weight spaces.

**How the definition helps.** If n is in N(T) and v has weight μ, then π(n)v has weight t ↦ μ(n⁻¹tn), because π(t)π(n) = π(n)π(n⁻¹tn) (our own). So π(n) carries each weight space onto another weight space, and π(n)⁻¹ carries it back, so the dimensions agree (our own). Since T is abelian, changing n by an element of T does not change this weight (our own).

**nLab:** [Weyl group](https://ncatlab.org/nlab/show/Weyl+group). It says: “The Weyl group of a compact Lie group G is equivalently the quotient group of the normalizer of any maximal torus T by that torus.”

**Wikipedia:** [Semisimple Lie algebra](https://en.wikipedia.org/wiki/Semisimple_Lie_algebra). It says: “The Weyl group is an important symmetry of the problem; for example, the weights of any finite-dimensional representation of 𝔤 are invariant under the Weyl group.”

**Sources:** none listed.

### Analytically integral weights match representations of a compact group

**Remember:** Asking λ(H) ∈ ℤ whenever exp(2πH) = 1 picks out exactly the weights that integrate to characters of the compact torus.

*Makes the theorem clean to state or prove.* Rank \#8809. MSC 22C05 (Compact groups), 17B10. arXiv math.RT. Level 3: graduate. Mechanism: Calibrate Singular Edge Cases.

**Definition.** Let T be a maximal torus of a connected compact Lie group K, with Lie algebra 𝔱. A real linear functional λ on 𝔱 is analytically integral if λ(H) ∈ ℤ whenever exp(2πH) = 1, so that λ comes from a character of T. Lie algebra integrality only requires 2⟨λ,α⟩/⟨α,α⟩ ∈ ℤ for every root α.

**Problem.** The irreducible representations of a connected compact Lie group K match its dominant analytically integral weights. If K is simply connected, the two notions of integral agree.

**How the definition helps.** The highest weight theorem classifies irreducible representations of K by dominant weights that are characters of T, and analytic integrality picks out exactly those (our own). For simply connected K, the coroots generate the scaled period lattice, so the two integrality tests agree (our own).

**Wikipedia:** [Theorem of the highest weight](https://en.wikipedia.org/wiki/Theorem_of_the_highest_weight). It says: “This distinction reflects the fact that if K is not simply connected, there may be representations of 𝔤 that do not come from representations of K.”

**Sources:**

- [H. Weyl, Theorie der Darstellung kontinuierlicher halb-einfacher Gruppen durch lineare Transformationen. I, Math. Z. 23 (1925) 271–309](https://doi.org/10.1007/BF01506234)

### Profinite inverse limits make matrix representations factor finitely

**Remember:** Inverse limits of finite groups have arbitrarily small open kernels, so continuous matrix reps factor finitely.

*True by definition.* Rank \#9905. MSC 22C05 (Compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A profinite group is a topological group isomorphic to an inverse limit of finite discrete groups.

**Problem.** Every continuous finite-dimensional unitary representation of a profinite group factors through a finite quotient.

**How the definition helps.** The kernels of the maps from a profinite group to these finite groups are arbitrarily small open subgroups (our own). A unitary group has an identity neighbourhood that contains no nontrivial subgroup. The preimage of this neighbourhood contains one of these kernels, which the representation must then send to the identity (our own). So the representation factors through the finite image of that projection (our own).

**nLab:** [profinite group](https://ncatlab.org/nlab/show/profinite+group). It says: “A profinite group is an inverse limit of a system of finite groups.”

**Paper or page:** [Stationary random subgroups in negative curvature](https://arxiv.org/abs/2303.04237v4). It says: “For example, Lie groups as well as discrete groups have no small subgroups.”

**Sources:** none listed.

### Haar measure pushforward gives compact homogeneous spaces a unique invariant law

**Remember:** Pushing compact Haar probability along the orbit map g ↦ gx gives the unique invariant regular probability measure.

*True by definition.* Rank \#10553. MSC 22C05 (Compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** Let a compact Hausdorff group G act continuously and transitively on a compact Hausdorff space X, and fix a point x. The orbit measure of a Borel set B is the Haar probability of the set of group elements g with gx ∈ B.

**Problem.** The orbit measure is the unique invariant regular probability measure on X, and it does not depend on the chosen point x.

**How the definition helps.** Translating B by k left-translates that set of group elements, so invariance of Haar measure makes the measure invariant (our own). Changing x right-translates the set, which Haar probability on a compact group also ignores, and the continuous orbit map keeps regularity. By Fubini, any invariant probability integrates each continuous function to its constant orbit average, which fixes the regular measure (our own).

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “There exists a G-invariant measure on Oλ.”

**Sources:**

- [Alfréd Haar, Der Massbegriff in der Theorie der Kontinuierlichen Gruppen (1933), for existence of Haar measure](https://doi.org/10.2307/1968346)

### Conjugation-averaged matrix coefficients span class functions by characters

**Remember:** Averaging π(hgh⁻¹) over compact G yields a scalar χ(g)/dim π by Schur's lemma, lifting Peter–Weyl to characters.

*True by definition. Confidence: medium.* Rank \#12417. MSC 22C05 (Compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let G be a compact Hausdorff group with Haar probability measure dh. The conjugation average of a continuous function f on G is the class function Af(g) = ∫ f(hgh⁻¹) dh. A matrix coefficient of a unitary representation π is a function g ↦ ⟨π(g)v,w⟩ for vectors v and w.

**Problem.** For a continuous irreducible unitary representation, the conjugation average of a matrix coefficient is a multiple of its character, the trace function. Finite linear combinations of these characters approximate every continuous complex class function uniformly.

**How the definition helps.** Averaging π(g) over conjugation gives an operator commuting with π(G), so Schur's lemma makes it the scalar χ(g)/dim π (our own). Hence A sends matrix coefficients to multiples of the character. A fixes class functions and does not increase uniform error, so it turns Peter–Weyl approximations by matrix coefficients into approximations by characters (our own).

**Wikipedia:** [Class function](https://en.wikipedia.org/wiki/Class_function). It says: “the irreducible characters form a Hilbert basis of the Hilbert space of square-integrable class functions”

**Sources:** none listed.

### Coincident uniformities give compact groups conjugation-invariant neighbourhoods

**Remember:** Compact Hausdorff spaces have one uniformity, so matching left and right shifts yields conjugation-invariant hoods.

*True by definition.* Rank \#13183. MSC 22C05 (Compact groups), 54E15. arXiv math.GN, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** In a topological group G, the left uniformity consists of the relations that contain {(x,y) ∈ G² ∣ x⁻¹y ∈ U} for some identity neighbourhood U. The right uniformity uses xy⁻¹ ∈ U instead.

**Problem.** In a compact Hausdorff group, every neighbourhood of the identity contains an open neighbourhood invariant under conjugation by every group element.

**How the definition helps.** A compact Hausdorff space carries only one compatible uniformity, so the left and right uniformities of a compact Hausdorff group coincide. So each identity neighbourhood U has an open symmetric identity neighbourhood V such that x⁻¹y ∈ V implies xy⁻¹ ∈ U. Taking y = xv⁻¹ puts xvx⁻¹ in U for every x ∈ G and v ∈ V. So the union of all conjugates of V is an open conjugation-invariant neighbourhood inside U (our own).

**nLab:** [topological group](https://ncatlab.org/nlab/show/topological+group). It says: “They also coincide if G is compact Hausdorff, since in that case there is only one uniformity whose uniform topology reproduces the given topology.”

**Sources:** none listed.

### No small subgroups makes a locally compact connected group a Lie group

**Remember:** Forbidding nontrivial subgroups in one identity hood kills Gleason–Yamabe compact kernels, forcing G to be Lie.

*True by definition.* Rank \#1469. MSC 22D05 (General properties and structure of locally compact groups), 22E15. arXiv math.GR, math.GN. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A topological group has no small subgroups if some identity neighbourhood contains only one subgroup, the trivial subgroup.

**Problem.** A locally compact connected Hausdorff group is a Lie group exactly when it has no small subgroups. Every locally compact connected Hausdorff group is an inverse limit of Lie groups.

**How the definition helps.** The Gleason–Yamabe theorem supplies arbitrarily small compact normal subgroups with Lie quotients, giving the inverse limit description (our own). Under the neighbourhood condition, one such kernel must be trivial, so the group itself is Lie. Conversely, the local exponential chart gives every Lie group an identity neighbourhood containing no nontrivial subgroup (our own).

**Wikipedia:** [Hilbert's fifth problem](https://en.wikipedia.org/wiki/Hilbert%27s_fifth_problem). It says: “Every locally compact connected group is the projective limit of a sequence of Lie groups. Further, it is a Lie group if it has no small subgroups.”

**Sources:**

- [A. M. Gleason, Groups without small subgroups, Annals of Mathematics 56 (1952) 193](https://doi.org/10.2307/1969795)
- [D. Montgomery and L. Zippin, Small subgroups of finite-dimensional groups, Annals of Mathematics 56 (1952) 213](https://doi.org/10.2307/1969796)
- [J. von Neumann, Die Einführung analytischer Parameter in topologischen Gruppen, Annals of Mathematics 34 (1933) 170–190](https://doi.org/10.2307/1968347)

### A left-invariant mean makes amenable groups yield fixed points and block paradoxes

**Remember:** A left-invariant positive mean on L<sup>∞</sup>(G) forbids Banach–Tarski paradoxes and yields Day fixed points.

*True by definition.* Rank \#1834. MSC 22D05 (General properties and structure of locally compact groups), 43A07. arXiv math.GR, math.FA. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A locally compact Hausdorff group G is amenable if L<sup>∞</sup>(G) admits a left-invariant mean: a positive linear functional m with m(1) = 1 and m(g·f) = m(f) for all g ∈ G.

**Problem.** Day's fixed-point theorem: G is amenable if and only if every continuous affine action of G on a nonempty compact convex set in a locally convex space has a fixed point. In particular, no amenable discrete group admits a paradoxical decomposition or contains the free group F₂.

**How the definition helps.** Evaluating an invariant mean on the orbit of any point x averages the orbit into a G-fixed barycentre inside the compact convex set (our own). On a discrete group, a finitely additive invariant probability on subsets assigns equal mass to pieces, directly contradicting a paradoxical doubling (our own). The hard work is proving the equivalence of invariant means with Følner sets and fixed-point properties.

**Wikipedia:** [Amenable group](https://en.wikipedia.org/wiki/Amenable_group). It says: “A locally compact Hausdorff group is called amenable if it admits a left- (or right-)invariant mean. ... Any action of the group by continuous affine transformations on a compact convex subset of a (separable) locally convex topological vector space has a fixed point.”

**Sources:**

- J. von Neumann, Zur allgemeinen Theorie des Masses, Fund. Math. 13 (1929), 73–116
- F. P. Greenleaf, Invariant Means on Topological Groups, Van Nostrand (1969)

### Systems of imprimitivity reduce Wigner's particles to orbits and little groups

**Remember:** Pairing a unitary rep of N ⋊ H with a covariant spectral measure on N̂ reduces irreps to orbits and little groups.

*Makes the theorem clean to state or prove.* Rank \#1882. MSC 22D30 (Induced representations for locally compact groups), 22E43, 81R05. arXiv math.RT, math-ph. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** Let G = N ⋊ H be a semidirect product with N abelian. The group H acts on the characters of N, the continuous homomorphisms from N to the unit circle. The little group H<sub>χ</sub> of a character χ is the subgroup of H that fixes χ. A system of imprimitivity for a unitary representation U of G is a projection-valued measure P on the characters with U(h)P(E)U(h)\* = P(h·E) for h in H.

**Problem.** Let G be second countable and locally compact, and let every orbit of H on the characters of N be locally closed. Then every irreducible unitary representation of G is induced from a representation of N ⋊ H<sub>χ</sub> that acts as χ on N and as an irreducible unitary representation σ of the little group H<sub>χ</sub>. This matches the irreducible representations of G one-to-one with the pairs of an orbit and such a σ, up to equivalence. For the Poincaré group, the orbit fixes the mass and the sign of the energy, and σ fixes the spin or, for massless particles of finite spin, the helicity (Wigner).

**How the definition helps.** The restriction of a representation of G to N gives, by the spectral theorem, a projection-valued measure on the characters of N, and it is a system of imprimitivity (our own). If the representation is irreducible, H acts ergodically on this measure, and because the orbits are locally closed, the measure lives on one orbit, which is the coset space H/H<sub>χ</sub> (our own). Then Mackey's imprimitivity theorem says that the representation is induced from the little group (our own). The work moves into the imprimitivity theorem and into the proof that the measure lives on one orbit.

**Wikipedia:** [System of imprimitivity](https://en.wikipedia.org/wiki/System_of_imprimitivity), [Wigner's classification](https://en.wikipedia.org/wiki/Wigner%27s_classification). It says: “Systems of imprimitivity arise naturally in the determination of the representations of a group G which is the semi-direct product of an abelian group N by a group H that acts by automorphisms of N.”

**Sources:**

- [E. Wigner, On unitary representations of the inhomogeneous Lorentz group, Annals of Mathematics 40 (1939) 149–204](https://doi.org/10.2307/1968551)
- [George W. Mackey, Imprimitivity for representations of locally compact groups I, Proceedings of the National Academy of Sciences 35 (1949) 537–545](https://doi.org/10.1073/pnas.35.9.537)

### Integrated forms identify unitary group actions with nondegenerate L¹(G) \*-reps

**Remember:** Integrating U into π<sub>U</sub>(f) = ∫ f(g) U(g) dμ(g) turns unitary group reps bijectively into nondegenerate L¹(G) \*-reps.

*True by definition.* Rank \#3216. MSC 22D20 (Representations of group algebras), 22D10, 43A65. arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** The integrated form of a strongly continuous unitary representation U : G → U(H) is the operator representation π<sub>U</sub>(f) = ∫<sub>G</sub> f(g) U(g) dμ(g) of L¹(G). A \*-representation π of L¹(G) is nondegenerate if {π(f)ξ : f ∈ L¹(G), ξ ∈ H} spans a dense subspace of H.

**Problem.** The map U ↦ π<sub>U</sub> is a bijection between strongly continuous unitary representations of G and nondegenerate bounded \*-representations of L¹(G), preserving invariant subspaces, irreducibility, and unitary equivalence.

**How the definition helps.** Integrating against f ∈ L¹(G) turns group multiplication into convolution, adjoints into the modular involution, and group invariance into algebra invariance (our own). Nondegeneracy excludes dead zero summands so an approximate identity recovers U(x) uniquely as the strong limit of π(L<sub>x</sub> e\_α), transferring all Banach-algebra tools to group representations (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “If U is a strongly continuous unitary representation of G on a Hilbert space H, then πU(f)=∫Gf(g)U(g)dμ(g) is a non-degenerate bounded \*-representation of the normed algebra Cc(G). The map U↦πU is a bijection between the set of strongly continuous unitary representations of G and non-degenerate bounded \*-representations of Cc(G).”

**Sources:**

- J. Dixmier, C\*-Algebras, Chapter 13, North-Holland (1977)
- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2015)

### The Gelfand–Raikov theorem separates points by irreducible unitary reps

**Remember:** Extreme normalized positive-definite functions separate points via Krein–Milman, giving separating irreducible unitary reps.

*True by definition.* Rank \#4198. MSC 22D10 (Unitary representations of locally compact groups), 43A65. arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** A unitary representation ρ : G → U(H) is irreducible if H has no nontrivial closed invariant subspace; a family of representations separates points of G if for every g ≠ h some ρ satisfies ρ(g) ≠ ρ(h).

**Problem.** Gelfand–Raikov theorem: every locally compact Hausdorff group admits enough irreducible unitary representations to separate its points (unlike general non-locally compact topological groups).

**How the definition helps.** Convolving compactly supported functions in L²(G) supplies continuous positive-definite functions distinguishing any g ≠ e, and by GNS those correspond to states of L¹(G) (our own). The Krein–Milman theorem then supplies an extreme positive-definite function separating g from e, and extreme positive-definite functions correspond precisely to irreducible GNS unitary representations (our own).

**Wikipedia:** [Gelfand–Raikov theorem](https://en.wikipedia.org/wiki/Gelfand%E2%80%93Raikov_theorem). It says: “The Gel'fand–Raikov theorem now states that the points of G are separated by its irreducible unitary representations, i.e. for any two group elements g,h∈G there exist a Hilbert space H and an irreducible unitary representation ρ:G→U(H) such that ρ(g)≠ρ(h).”

**Sources:**

- I. M. Gelfand and D. A. Raikov, Irreducible unitary representations of locally bicompact groups, Mat. Sb. 13 (1943), 301–316
- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2015)

### Van Dantzig's theorem gives totally disconnected groups compact open subgroups

**Remember:** In a totally disconnected locally compact group, compact open sets near e shrink to compact open subgroups at every scale.

*True by definition.* Rank \#4730. MSC 22D05 (General properties and structure of locally compact groups), 20E18. arXiv math.GR, math.GN. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A topological group is totally disconnected if its connected components are single points. A compact open subgroup is a subgroup that is simultaneously compact and open (hence profinite).

**Problem.** Van Dantzig's theorem: every totally disconnected locally compact topological group has a neighbourhood basis at the identity consisting of compact open subgroups (so it is locally profinite).

**How the definition helps.** Because the identity component is {e}, every compact neighbourhood of e contains a compact open neighbourhood V of e; the stabilizer U = {g ∈ V : gV ⊂ V} is then a compact open subsemigroup, and compactness forces U to be closed under inverses—hence a compact open subgroup inside V (our own). This theorem anchors all structure and smooth representation theory of p-adic and t.d.l.c. groups (our own).

**Wikipedia:** [Totally disconnected group](https://en.wikipedia.org/wiki/Totally_disconnected_group). It says: “A theorem of van Dantzig from the 1930s, stating that every such group contains a compact open subgroup, was all that was known.”

**Sources:**

- D. van Dantzig, Zur topologischen Algebra III: Brouwersche und Cantorsche Gruppen, Compositio Math. 3 (1936), 408–426
- P.-E. Caprace and N. Monod, Decomposing locally compact groups into simple pieces, Math. Proc. Cambridge Philos. Soc. 150 (2011), 97–128

### Tensor automorphisms of representations reconstruct a compact group

**Remember:** Recovering G as tensor automorphisms of the forgetful functor on Rep(G) extends Pontryagin duality to compact groups.

*Makes the theorem clean to state or prove.* Rank \#4793. MSC 22D35 (Duality theorems for locally compact groups), 22C05, 18M05. arXiv math.RT, math.CT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** For a compact group G, let Rep(G) be the tensor category of finite-dimensional continuous unitary representations with forgetful functor F : Rep(G) → Vect. A tensor automorphism of F assigns to each representation π a linear map α\_π on V\_π commuting with intertwiners and satisfying α<sub>π⊗σ</sub> = α\_π ⊗ α\_σ.

**Problem.** Tannaka–Krein duality: every compact Hausdorff group G is canonically isomorphic to the group of unitary tensor automorphisms of the forgetful functor on Rep(G).

**How the definition helps.** When G is nonabelian, its irreducible representations no longer form a group, so Pontryagin duality breaks down; keeping the tensor product on all representations supplies the missing multiplication structure (our own). Each g ∈ G clearly acts as a tensor automorphism via π(g), and Peter–Weyl plus the algebra of matrix coefficients shows every tensor automorphism comes from a unique g ∈ G (our own).

**Wikipedia:** [Tannaka–Krein duality](https://en.wikipedia.org/wiki/Tannaka%E2%80%93Krein_duality). It says: “Duality theorems of Tannaka and Krein describe the converse passage from the category Π(G) back to the group G, allowing one to recover the group from its category of representations.”

**Sources:**

- T. Tannaka, Über den Dualitätssatz der nichtkommutativen topologischen Gruppen, Tohoku Math. J. 45 (1938), 1–12
- A. Joyal and R. Street, An introduction to Tannaka duality and quantum groups, Lecture Notes in Math. 1488 (1991)

### Infinite conjugacy classes make the group von Neumann algebra a II₁ factor

**Remember:** Infinite nontrivial conjugacy classes force central L(G) coefficients to vanish off e, making L(G) a II₁ factor.

*True by definition.* Rank \#5607. MSC 22D25 (C<sup>\*-algebras</sup> and W<sup>\*-algebras</sup> in relation to group representations), 46L10. arXiv math.OA, math.GR. Level 3: graduate. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** A discrete group G has the infinite conjugacy class (ICC) property if the conjugacy class {hgh⁻¹ : h ∈ G} of every element g ≠ e is infinite. The group von Neumann algebra L(G) is the weak-operator closure of the left regular representation on ℓ²(G).

**Problem.** Murray–von Neumann theorem: for a nontrivial discrete group G, the group von Neumann algebra L(G) is a factor (has trivial center ℂI)—and hence a type II₁ factor with unique faithful trace τ(T) = ⟨Tδ<sub>e</sub>, δ<sub>e</sub>⟩—if and only if G is ICC.

**How the definition helps.** An operator T ∈ L(G) is determined by its Fourier vector Tδ<sub>e</sub> = ∑ c<sub>g</sub> δ<sub>g</sub> ∈ ℓ²(G), and commuting with every λ(h) forces c<sub>hgh⁻¹</sub> = c<sub>g</sub> to be constant on each conjugacy class (our own). Square-summability ∑ \|c<sub>g</sub>\|² &lt; ∞ then forces c<sub>g</sub> = 0 on every infinite conjugacy class, leaving only scalars c<sub>e</sub> I when G is ICC (our own).

**Wikipedia:** [Infinite conjugacy class property](https://en.wikipedia.org/wiki/Infinite_conjugacy_class_property). It says: “The von Neumann group algebra of a group is a factor if and only if the group has the infinite conjugacy class property. It will then be, provided the group is nontrivial, of type II1, i.e. it will possess a unique, faithful, tracial state.”

**Sources:**

- F. J. Murray and J. von Neumann, On rings of operators IV, Ann. of Math. 44 (1943), 716–808
- C. Anantharaman and S. Popa, An Introduction to II₁ Factors, preprint (2017)

### Completing ℂ\[G\] over all unitary reps makes every rep extend to C\*(G)

**Remember:** Norming ℂ\[G\] by sup\_π ‖π(x)‖ over all unitary reps makes every unitary representation extend continuously to C\*(G).

*True by definition.* Rank \#6274. MSC 22D25 (C<sup>\*-algebras</sup> and W<sup>\*-algebras</sup> in relation to group representations), 46L05. arXiv math.OA. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The full group C\*-algebra C\*(G) of a discrete group G is the completion of the complex group algebra ℂ\[G\] in a norm. The norm of x is the supremum of ‖π(x)‖ over all unitary representations π of G, extended linearly to ℂ\[G\].

**Problem.** Every unitary representation of a discrete group G extends uniquely to a representation of C\*(G) that preserves adjoints.

**How the definition helps.** By construction every π satisfies ‖π(x)‖ ≤ ‖x‖, so π extends uniquely by continuity from the dense group algebra (our own). Multiplication and adjoints pass to limits (our own). The supremum is finite because the sum of the absolute values of the coefficients bounds it. It is a norm because the left regular representation is faithful on ℂ\[G\] (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “It follows from the definition that, when G is a discrete group, C\*(G) has the following universal property”

**Sources:** none listed.

### A finite Kazhdan set makes every discrete property-(T) group finitely generated

**Remember:** A Kazhdan pair (Q, ε) with finite Q gives ⟨Q⟩-fixed vectors a G-invariant limit in ℓ²(G/⟨Q⟩), forcing finite index.

*True by definition.* Rank \#6342. MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 20F05. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A countable discrete group G has property (T) if it has a Kazhdan pair (Q, ε): a finite set Q ⊂ G and a number ε &gt; 0 such that every unitary representation with a unit vector moved by less than ε by each element of Q has a nonzero invariant vector.

**Problem.** Every countable discrete group with property (T) is finitely generated.

**How the definition helps.** The point mass at the coset H in ℓ²(G/H), where H is the subgroup generated by Q, is fixed exactly by every element of Q, so the Kazhdan pair gives a nonzero G-invariant vector there. Such a vector is constant on G/H and square-summable, so G/H is finite, and G is generated by Q and finitely many coset representatives (our own). The work went into showing that the almost-invariant-vector definition of (T) gives a Kazhdan pair with Q finite.

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “Any countable discrete group with property (T) is finitely generated.”

**Sources:**

- [D. A. Kazhdan, Connection of the dual space of a group with the structure of its close subgroups, Functional Analysis and Its Applications 1 (1967), 63–65](https://doi.org/10.1007/BF01075866)
- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### Twisting L¹(G) involution by the modular function makes it an isometric \*-algebra

**Remember:** Defining f\*(s) = Δ(s⁻¹) f̄(s⁻¹) compensates for Haar inversion so L¹(G) becomes an isometric involutive Banach algebra.

*True by definition.* Rank \#7028. MSC 22D15 (Group algebras of locally compact groups), 43A20. arXiv math.FA, math.RT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** On a locally compact group G with left Haar measure μ and modular function Δ, the involution on L¹(G) is defined by f\*(s) = Δ(s⁻¹) f̄(s⁻¹), paired with convolution (f \* g)(x) = ∫ f(y) g(y⁻¹x) dμ(y).

**Problem.** With the modular-weighted involution f\*(s) = Δ(s⁻¹) f̄(s⁻¹), L¹(G) is an isometric Banach \*-algebra: ‖f\*‖₁ = ‖f‖₁, (f\*)\* = f, and (f \* g)\* = g\* \* f\*.

**How the definition helps.** Inverting variables in a left Haar integral multiplies the measure by Δ(s⁻¹) (since dμ(s⁻¹) = Δ(s⁻¹) dμ(s)), so inserting that exact factor into f\* cancels the Jacobian identically (our own). That makes ‖f\*‖₁ = ‖f‖₁ and ensures π<sub>U</sub>(f\*) = π<sub>U</sub>(f)\* for every unitary representation U (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “Cc(G) also has a natural involution defined by: f∗(s)=f(s−1)‾Δ(s−1) where Δ is the modular function on G. With this involution, it is a \*-algebra.”

**Sources:**

- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2015)
- J. Dixmier, C\*-Algebras, North-Holland (1977)

### Direct integrals make the Plancherel theorem statable

**Remember:** Integrating measurable Hilbert spaces H(x) over Plancherel measure decomposes L²(G) even when no irreps sit inside.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#7095. MSC 22D10 (Unitary representations of locally compact groups), 43A30, 46C05. arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Diagonalize via Transforms.

**Definition.** A direct integral glues Hilbert spaces H(x), one for each point x of a measure space (X, μ) and varying measurably with x. Its vectors are the measurable choices s(x) ∈ H(x) with ∫ ‖s(x)‖² dμ(x) finite, where choices that agree almost everywhere are equal. The inner product of s and t is ∫ ⟨s(x), t(x)⟩ dμ(x).

**Problem.** Let G be a second countable unimodular locally compact group of type I, a technical condition that we omit. Then L²(G) is a direct integral of the spaces π ⊗ π\* over the irreducible unitary representations π, for a measure μ called the Plancherel measure.

**How the definition helps.** A direct integral lets irreducible pieces appear with a continuous distribution, none of them a subspace. For ℤ, no character lies in ℓ²(ℤ), so no direct sum of character spaces works. For a fixed Haar measure, the type I Plancherel theorem supplies the unique μ with ‖f‖₂² = ∫ ‖π(f)‖² dμ(π), with Hilbert–Schmidt norms on the right (our own).

**nLab:** [Plancherel measure](https://ncatlab.org/nlab/show/Plancherel+measure). It says: “while it's not always possible to decompose L²(G) as a direct sum of irreducible reprenentations (this already fails for G=ℤ), it is always possible to decompose it as a direct integral of irreducible representations”

**Sources:**

- [I. E. Segal, An extension of Plancherel's formula to separable unimodular groups, Annals of Mathematics 52 (1950) 272–292](https://doi.org/10.2307/1969470)

### Fixed points against proper Hilbert actions make Haagerup Kazhdan groups compact

**Remember:** Property FH fixes a point x in a proper Hilbert action, so every g maps {x} to {x} and properness forces compactness.

*True by definition.* Rank \#7162. MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations). arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** A locally compact group has the Haagerup property (a-T-menability) if it has a proper continuous affine isometric action on a Hilbert space: for every bounded set B, the elements g with gB meeting B form a relatively compact set. It has property FH if every continuous affine isometric action on a real Hilbert space has a fixed point.

**Problem.** A σ-compact locally compact group with both property (T) and the Haagerup property is compact. In particular an infinite discrete group cannot have both.

**How the definition helps.** Property (T) gives FH, so the proper action has a fixed point x. Every element g then sends the bounded set {x} to itself, and properness says that the elements with this property form a relatively compact set, so the whole group is compact (our own). The work went into the Delorme–Guichardet theorem, which gives FH from (T), and into the equivalence of the proper-action definition with the other definitions of the Haagerup property.

**Wikipedia:** [Haagerup property](https://en.wikipedia.org/wiki/Haagerup_property), [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “if a group has both property (T) and the Haagerup property, then it is compact.”

**Sources:**

- [P.-A. Cherix, M. Cowling, P. Jolissaint, P. Julg, A. Valette, Groups with the Haagerup Property, Birkhäuser, 2001](https://doi.org/10.1007/978-3-0348-8237-8)
- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### Strong operator continuity makes regular representations continuous

**Remember:** Asking g ↦ π(g)v to be continuous for each vector v—not in operator norm—makes left translation on L²(G) continuous.

*Makes the theorem clean to state or prove.* Rank \#8867. MSC 22D10 (Unitary representations of locally compact groups), 22D05. arXiv math.RT, math.FA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A unitary representation of a group G is a strongly continuous homomorphism π from G into the unitary operators on a Hilbert space. Strongly continuous means that g ↦ π(g)v is norm-continuous for each fixed vector v. Uniform continuity over all unit vectors is not required.

**Problem.** For a locally compact Hausdorff group G, the left regular action on L²(G) is a unitary representation. It sends f(x) to f(g⁻¹x) and uses left Haar measure, a measure unchanged by left translations.

**How the definition helps.** Strong continuity asks only that each fixed function move continuously under translation. Haar invariance makes translations unitary, and small translations move a compactly supported continuous function little in L², which extends to L²(G) by density (our own). On ℝ, unit vectors supported on intervals shorter than the shift move distance √2, so operator norm continuity fails (our own).

**nLab:** [topological group](https://ncatlab.org/nlab/show/topological+group). It says: “The reason that in the definition of a unitary representation, the strong operator topology on 𝒰(ℋ) is used and not the norm topology, is that only few homomorphisms turn out to be continuous in the norm topology.”

**Sources:** none listed.

### Weak containment equips the unitary dual with the Fell topology from C\*(G)

**Remember:** Defining closure in Ĝ by compact-uniform limits of matrix coefficients matches the hull-kernel topology of C\*(G).

*True by definition.* Rank \#8926. MSC 22D20 (Representations of group algebras), 22D25, 46L05. arXiv math.RT, math.OA. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A unitary representation π of a locally compact group G is weakly contained in a set S of representations if every positive-definite function ⟨π(·)ξ, ξ⟩ is a uniform limit on compact sets of finite sums of functions ⟨σ(·)η, η⟩ with σ ∈ S. This closure operation defines the Fell topology on the unitary dual Ĝ.

**Problem.** The Fell topology on Ĝ coincides with the Jacobson hull-kernel topology on the spectrum of the full group C\*-algebra C\*(G); in it, G is amenable iff the trivial representation lies in the closure of the left regular representation, and G has property (T) iff the trivial representation is isolated.

**How the definition helps.** Relaxing exact subrepresentation containment to compact-uniform approximation of diagonal matrix coefficients matches inclusion of C\*(G)-kernels (ker S ⊂ ker π) (our own). That turns analytic approximation properties like amenability and Kazhdan's spectral gap into single-line topological statements about the point 1<sub>G</sub> ∈ Ĝ (our own).

**Wikipedia:** [Spectrum of a C\*-algebra](https://en.wikipedia.org/wiki/Spectrum_of_a_C%2A-algebra). It says: “In the case where A is the group C\*-algebra of a locally compact group, the topology on dual space of the group C\*-algebra C\*(G) of G is called the Fell topology, named after J. M. G. Fell.”

**Sources:**

- J. M. G. Fell, The dual spaces of C\*-algebras, Trans. Amer. Math. Soc. 94 (1960), 365–403
- B. Bekka, P. de la Harpe, and A. Valette, Kazhdan's Property (T), Appendix F, Cambridge Univ. Press (2008)

### Finite-covolume lattices force the ambient group to be unimodular

**Remember:** A finite G-invariant measure on G/Γ pushes log Δ to a translation-invariant probability on ℝ, forcing Δ ≡ 1.

*Rules out counterexamples.* Rank \#9962. MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A lattice in a locally compact Hausdorff group G is a discrete subgroup Γ such that G/Γ admits a nonzero finite G-invariant Radon measure.

**Problem.** A locally compact Hausdorff group with a lattice is unimodular: its left Haar measure is also unchanged by right translations.

**How the definition helps.** Let Δ be the modular function of G, which records how right translations scale left Haar measure. A G-invariant measure on G/Γ forces Δ = 1 on Γ, so log Δ descends to G/Γ (our own). Its pushforward is a probability on ℝ invariant under translation by each log Δ(g), and only the zero translation preserves a probability. Integer translations in the real affine group show that discreteness alone does not suffice (our own).

**Wikipedia:** [Lattice (discrete subgroup)](https://en.wikipedia.org/wiki/Lattice_%28discrete_subgroup%29). It says: “a necessary condition for a group to contain a lattice is that the group must be unimodular.”

**Sources:** none listed.

### The reduced group C\*-algebra turns amenability into equality with C\*(G)

**Remember:** Completing C<sub>c</sub>(G) in the left-regular norm on L²(G) gives C\*<sub>r</sub>(G), which equals the full C\*(G) iff G is amenable.

*Makes the theorem clean to state or prove.* Rank \#10013. MSC 22D25 (C<sup>\*-algebras</sup> and W<sup>\*-algebras</sup> in relation to group representations), 46L05. arXiv math.OA, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The reduced group C\*-algebra C\*<sub>r</sub>(G) of a locally compact group G is the norm closure of C<sub>c</sub>(G) acting by convolution operators on L²(G) via the left regular representation λ.

**Problem.** Hulanicki–Reiter theorem: the canonical quotient map C\*(G) → C\*<sub>r</sub>(G) from the full to the reduced group C\*-algebra is an isomorphism if and only if G is amenable.

**How the definition helps.** Because the full norm maximizes over all unitary representations while the reduced norm tests only λ on L²(G), equality C\*(G) ≅ C\*<sub>r</sub>(G) means λ weakly contains every unitary representation—in particular the trivial one (our own). Weak containment of the trivial representation in L²(G) gives almost invariant vectors, which is equivalent to amenability (our own).

**Wikipedia:** [Group algebra of a locally compact group](https://en.wikipedia.org/wiki/Group_algebra_of_a_locally_compact_group). It says: “The reduced group C\*-algebra is isomorphic to the non-reduced group C\*-algebra defined above if and only if G is amenable.”

**Sources:**

- J. Dixmier, C\*-Algebras, North-Holland (1977)
- B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press (2008)

### Double-coset reversal makes Gelfand-pair convolution commutative

**Remember:** An anti-involution preserving every double coset KgK fixes bi-K-invariant functions while reversing convolution.

*True by definition.* Rank \#11027. MSC 22D15 (Group algebras of locally compact groups), 43A90. arXiv math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** Let K be a closed subgroup of a compact Hausdorff group G. The pair (G, K) is a Gelfand pair if convolution commutes on the continuous complex functions that are constant on each double coset KgK. Here (f ∗ h)(x) = ∫ f(y)h(y⁻¹x) dy for the Haar probability measure dy.

**Problem.** Suppose a continuous involution σ of G preserves each double coset and satisfies σ(xy) = σ(y)σ(x) for all x,y ∈ G. Then (G,K) is a Gelfand pair.

**How the definition helps.** Composing with σ fixes every function constant on double cosets, and it reverses the order of convolution (our own). So f ∗ h = (f ∗ h)∘σ = (h∘σ) ∗ (f∘σ) = h ∗ f. The reversal uses that σ preserves the Haar probability measure (our own).

**Wikipedia:** [Gelfand pair](https://en.wikipedia.org/wiki/Gelfand_pair). It says: “Suppose that there exists an involutive anti-automorphism σ of G such that any (K, K) double coset is σ-invariant.”

**Sources:** none listed.

### Compact open subgroups make finite-dimensional locally profinite reps smooth

**Remember:** Compact open subgroups map into the subgroup-free ball of GL<sub>n</sub>(ℂ), making every kernel open and rep smooth.

*True by definition. Confidence: medium.* Rank \#11074. MSC 22D12 (Other representations of locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A locally profinite group is a Hausdorff topological group in which every identity neighbourhood contains a compact open subgroup. A representation is smooth if every vector has an open stabilizer.

**Problem.** Every finite-dimensional continuous complex representation of a locally profinite group has open kernel and is smooth.

**How the definition helps.** The group of invertible complex matrices has an identity neighbourhood that contains no nontrivial subgroup (our own). Its preimage contains a compact open subgroup, which must map to the identity (our own). So the kernel contains an open subgroup, and every vector stabilizer contains the kernel (our own).

**Wikipedia:** [Locally profinite group](https://en.wikipedia.org/wiki/Locally_profinite_group). It says: “every neighborhood of the identity element contains a compact open subgroup.”

**Sources:** none listed.

### Shrinking conjugates force invariant unitary vectors to fix the limit element

**Remember:** If y<sub>n</sub> x y<sub>n</sub>⁻¹ → e in a unitary rep and π(y<sub>n</sub>)v = v, unitarity keeps ‖π(x)v − v‖ = ‖π(y<sub>n</sub> x y<sub>n</sub>⁻¹)v − v‖ → 0.

*True by definition.* Rank \#11862. MSC 22D40 (Ergodic theory on groups), 22D10, 37A15. arXiv math.DS, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a subgroup H of a topological group G, the contracting (horospherical) set consists of elements x ∈ G such that y<sub>n</sub> x y<sub>n</sub>⁻¹ → e for some net (y<sub>n</sub>) in H.

**Problem.** Mautner's lemma: in any strongly continuous unitary representation π of G, every vector v fixed by H is automatically fixed by every contracting element x. Applied to SL₂(ℝ), this implies ergodicity of geodesic and horocycle flows on finite-volume quotients.

**How the definition helps.** Because π(y<sub>n</sub>) is unitary and fixes v, ‖π(x)v − v‖ = ‖π(y<sub>n</sub>)(π(x)v − v)‖ = ‖π(y<sub>n</sub> x y<sub>n</sub>⁻¹)v − v‖ (our own). As y<sub>n</sub> x y<sub>n</sub>⁻¹ → e, strong continuity drives the right-hand side to 0, forcing π(x)v = v in two lines (our own). For SL₂(ℝ), diagonal matrices contract upper-triangular unipotents, forcing geodesic-invariant functions on L²(G/Γ) to be full-G-invariant (our own).

**Wikipedia:** [Mautner's lemma](https://en.wikipedia.org/wiki/Mautner%27s_lemma). It says: “if G is a topological group and π a unitary representation of G on a Hilbert space H, then for any x in G, which has conjugates yxy⁻¹ converging to the identity element e, for a net of elements y, then any vector v of H invariant under all the π(y) is also invariant under π(x).”

**Sources:**

- F. I. Mautner, Geodesic flows on symmetric Riemann spaces, Ann. of Math. 65 (1957), 416–431
- R. J. Zimmer, Ergodic Theory and Semisimple Groups, Birkhäuser (1984)

### Admissibility makes smooth representation character traces finite

**Remember:** Finite-dimensional K-fixed spaces for all compact open K force every smoothed operator π(f) to have finite rank.

*Rules out counterexamples.* Rank \#12113. MSC 22D12 (Other representations of locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Let G be a totally disconnected locally compact Hausdorff group. A complex representation is smooth if every vector has an open stabilizer. It is admissible if the vectors fixed by each compact open subgroup form a finite-dimensional space.

**Problem.** Let π be an admissible smooth complex representation of G. For every compactly supported locally constant function f on G, the operator π(f) = ∫ f(g)π(g) dg has finite rank.

**How the definition helps.** Compact support and local constancy give a compact open subgroup K fixing the test function under left translation (our own). Left invariance of Haar measure then puts the operator's image in the K-fixed space, which admissibility makes finite-dimensional. On infinitely many trivial summands, a function of integral one acts as the identity, of infinite rank (our own).

**Wikipedia:** [Admissible representation](https://en.wikipedia.org/wiki/Admissible_representation). It says: “the space of vectors fixed by any compact open subgroup is finite dimensional”

**Sources:** none listed.

### Equivariant functions describe homogeneous line bundle sections

**Remember:** Defining the line bundle G ×<sub>H</sub> ℂ via (gh, z) \~ (g, χ(h)z) matches smooth sections to maps f(gh) = χ(h)⁻¹f(g).

*True by definition.* Rank \#12447. MSC 22D30 (Induced representations for locally compact groups). arXiv math.RT. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** Let χ be a smooth homomorphism from a closed subgroup H of a Lie group G to the nonzero complex numbers. The line bundle of χ over G/H consists of the pairs (g, z) in G × ℂ, with (gh, z) identified with (g, χ(h)z). A section chooses, for each coset gH, one class \[g, z\].

**Problem.** Smooth sections of this line bundle correspond to smooth functions f on G with f(gh) = χ(h)⁻¹f(g). The correspondence respects the G-actions.

**How the definition helps.** Writing the section’s point over gH as \[g, f(g)\] defines f, and the rule for changing representatives forces f(gh) = χ(h)⁻¹f(g) (our own). Smooth local coset representatives match smoothness on both sides. Left translation moves g on both sides, so the correspondence respects the G-actions (our own).

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “f ↦ (gH ↦ \[g, f(g)\]) is G-equivariant bijection.”

**Sources:** none listed.

### The universal property of Bohr compactification preserves quotients

**Remember:** Factoring all maps to compact groups through bG lets G/N inherit b(G/N) = bG / cl(i(N)) by universality alone.

*True by definition.* Rank \#13100. MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Define by Universal Property.

**Definition.** The Bohr compactification of G consists of a compact Hausdorff group bG and a continuous homomorphism i from G with dense image in bG. Every continuous homomorphism f from G to a compact Hausdorff group factors uniquely as f = h ∘ i through a continuous homomorphism h.

**Problem.** Let N be a closed normal subgroup of a locally compact group G. The Bohr compactification of G/N is the Bohr compactification of G divided by the closure of the image of N.

**How the definition helps.** bG divided by the closure of i(N) has the universal property for G/N, so it is the Bohr compactification of G/N (our own). A continuous homomorphism from G/N to a compact Hausdorff group is one from G that kills N. Its extension to bG kills the closure of i(N) by continuity. So it factors uniquely through the quotient, where G/N has dense image (our own).

**nLab:** [Bohr compactification](https://ncatlab.org/nlab/show/Bohr+compactification). It says: “The Bohr compactification exists for any topological group G.”

**Paper or page:** [On Bohr compactifications and profinite completions of group extensions](https://arxiv.org/abs/2305.04803v1). It says: “Bohr(p) is surjective and its kernel is $\\overline{\\beta \_G(N)}$.”

**Sources:** none listed.

### Including all closed subgroups makes the Chabauty space compact

**Remember:** Topologizing all closed subgroups inside closed subsets of G ∪ {∞} keeps subgroup limits closed, giving compactness.

*Rules out counterexamples.* Rank \#13112. MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** The Chabauty space of a locally compact Hausdorff group G is the set of all its closed subgroups, discrete or not. Represent each H by the compact set H ∪ {∞} in the one-point compactification. Use the topology in which basic conditions ask a set to meet given open sets and miss given closed sets.

**Problem.** The Chabauty space of a locally compact Hausdorff group is compact. The subspace of discrete subgroups need not be compact.

**How the definition helps.** Limits of closed subgroups are closed subgroups, so they form a closed subset of a compact space (our own argument). In the compact space of closed sets containing ∞, a limit of subgroups contains the identity and is closed under quotients by continuity of division. Discreteness is not preserved, since (1/n)ℤ converges to ℝ.

**Paper or page:** [Computably locally compact groups and their closed subgroups](https://arxiv.org/abs/2407.19440). It says: “For a computably locally compact group G, the Chabauty space 𝒮(G) is Π⁰₁ (effectively closed) in the computably compact hyperspace 𝒦(G\*)”

**Sources:**

- [Computably locally compact groups and their closed subgroups, Proposition 4.2](https://arxiv.org/abs/2407.19440)
- [Claude Chabauty, Limite d’ensembles et géométrie des nombres (1950)](https://doi.org/10.24033/bsmf.1412)

### Simply connected Lie groups are determined by their Lie algebras

**Remember:** Contracting every loop removes path monodromy, making G ↦ Lie(G) an equivalence on simply connected Lie groups.

*Rules out counterexamples.* Rank \#792. MSC 22E15 (General properties and structure of real Lie groups), 22E60. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Lift to Enriched Space.

**Definition.** A Lie group is simply connected if it is connected and every loop in it contracts to a point.

**Problem.** Passing to the Lie algebra is an equivalence from the category of simply connected Lie groups to the category of finite-dimensional real Lie algebras.

**How the definition helps.** Because every loop contracts, continuing a local homomorphism along paths does not depend on the path chosen (our own). So Lie’s second theorem integrates each Lie algebra homomorphism to a unique group homomorphism, and the functor is fully faithful. Lie’s third theorem and the universal cover give a simply connected group for each finite-dimensional real Lie algebra (our own). Without simple connectivity it fails: the inverse of the differential of SU(2) → SO(3) does not integrate to a homomorphism SO(3) → SU(2).

**nLab:** [Lie's three theorems](https://ncatlab.org/nlab/show/Lie%27s+three+theorems), [Lie group](https://ncatlab.org/nlab/show/Lie+group), [Lie integration](https://ncatlab.org/nlab/show/Lie+integration). It says: “The category of local Lie groups is equivalent to the category of connected and simply connected Lie groups.”

**Sources:**

- [Jean-Pierre Serre, Lie Algebras and Lie Groups, 1964 lectures at Harvard, Lecture Notes in Math. 1500 (1992)](https://doi.org/10.1007/978-3-540-70634-2)
- [Hans Duistermaat, Johan A. C. Kolk, Lie groups, Springer (2000), Chapter 1](https://doi.org/10.1007/978-3-642-56936-4)

### The Weyl character formula gives every irreducible dimension as a product

**Remember:** Shifting weights by ρ expresses χ\_λ as a ratio of alternating sums whose limit at the identity factors into dim V(λ).

*Makes the theorem clean to state or prove.* Rank \#1198. MSC 22E46 (Semisimple Lie groups and their representations), 17B10. arXiv math.RT. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** The character of a representation V of the unitary group U(n) sends g to the trace of g on V; its values at the diagonal matrices t, with entries t₁, …, tₙ, determine it. The irreducible representations V(λ) are indexed by their highest weights, integers λ₁ ≥ ⋯ ≥ λₙ. The Weyl character formula says that the character of V(λ) at t is a quotient of two n × n determinants, with (j, k) entry tⱼ<sup>λₖ+n−k</sup> above and tⱼ<sup>n−k</sup> below. For a compact connected Lie group it is the sum of sgn(w) e<sup>w(λ+ρ)</sup> over the Weyl group divided by the sum of sgn(w) e<sup>wρ</sup>, with ρ half the sum of the positive roots.

**Problem.** The Weyl dimension formula: the dimension of V(λ) is the product of (λⱼ − λₖ + k − j)/(k − j) over the pairs j &lt; k, and in general the product of ⟨λ + ρ, α⟩/⟨ρ, α⟩ over the positive roots α. For SU(2) the representation of highest weight m has character sin((m + 1)θ)/sin θ and dimension m + 1. For U(3) and λ = (2, 1, 0) the formula gives 2 · 2 · 2 = 8.

**How the definition helps.** The dimension is the character at the identity, but there both determinants are zero. The character is a polynomial in t, so put tⱼ = x<sup>n−j</sup> for a real number x. Then both determinants are Vandermonde determinants, in the numbers x<sup>λₖ+n−k</sup> and x<sup>n−k</sup>, and each is a product of differences. For a pair j &lt; k the quotient of the two factors tends to (λⱼ − λₖ + k − j)/(k − j) as x → 1 (our own calculation). The work is the character formula itself, which Weyl proved with his integration formula.

**Wikipedia:** [Weyl character formula](https://en.wikipedia.org/wiki/Weyl_character_formula). It says: “The specialization is not completely trivial, because both the numerator and denominator of the Weyl character formula vanish to high order at the identity element, so it is necessary to take a limit of the trace of an element tending to the identity, using a version of L'Hôpital's rule.”

**Sources:**

- [H. Weyl, Theorie der Darstellung kontinuierlicher halb-einfacher Gruppen durch lineare Transformationen. I, II, III, Math. Z. 23 (1925), 271–309, and 24 (1926), 328–376 and 377–395](https://doi.org/10.1007/BF01506234)
- [B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd edition, Graduate Texts in Mathematics 222, Springer, 2015](https://doi.org/10.1007/978-3-319-13467-3)

### The Weyl discriminant reduces class integrals over U(n) to diagonal matrices

**Remember:** The Jacobian D(t) = det(1 − Ad t)\|<sub>𝔤/𝔱</sub> = ∏\|t<sub>j</sub> − t<sub>k</sub>\|² turns class integrals on U(n) into torus integrals.

*True by definition. Confidence: medium.* Rank \#1933. MSC 22E30 (Analysis on real and complex Lie groups), 28C10, 60B20. arXiv math.RT, math.PR. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** Let G be a compact connected Lie group and T a maximal torus, each with its invariant measure of total mass 1. For the unitary group U(n), T is the group of diagonal matrices t with entries t₁, …, tₙ on the unit circle. Every element of G is conjugate to an element of T. The Weyl discriminant D(t) is the determinant of 1 − Ad(t) on the tangent space of G at 1 modulo that of T, where Ad(t) is conjugation by t. It is the Jacobian of the map (gT, t) ↦ gtg⁻¹ from (G/T) × T to G. For U(n), D(t) is the product of \|tⱼ − tₖ\|² over j &lt; k.

**Problem.** The Weyl integration formula: if f is continuous on G and constant on conjugacy classes, the integral of f over G is 1/\|W\| times the integral of f(t)D(t) over T, where W is the Weyl group, of order n! for U(n). So the eigenvalues of a random unitary matrix have density (1/n!) ∏\|tⱼ − tₖ\|² on T. For SU(2), with eigenvalues e<sup>iθ</sup> and e<sup>−iθ</sup>, θ in \[0, π\] has density (2/π) sin²θ.

**How the definition helps.** Since D is a Jacobian, the formula is the change of variables for the map (gT, t) ↦ gtg⁻¹. A matrix with distinct eigenvalues has \|W\| preimages, one for each order of the eigenvalues, and the other matrices have measure 0. The work is to compute the Jacobian. For U(n), Ad(t) multiplies the matrix entry in place (j, k) by tⱼ/tₖ, so D(t) is the product of 1 − tⱼ/tₖ over j ≠ k, and the factors for (j, k) and (k, j) multiply to \|tⱼ − tₖ\|² (our own calculation).

**Wikipedia:** [Weyl integration formula](https://en.wikipedia.org/wiki/Weyl_integration_formula). It says: “In mathematics, the Weyl integration formula, introduced by Hermann Weyl, is an integration formula for a compact connected Lie group G in terms of a maximal torus T.”

**Sources:**

- [H. Weyl, Theorie der Darstellung kontinuierlicher halb-einfacher Gruppen durch lineare Transformationen. I, II, III, Math. Z. 23 (1925), 271–309, and 24 (1926), 328–376 and 377–395](https://doi.org/10.1007/BF01506234)
- [B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd edition, Graduate Texts in Mathematics 222, Springer, 2015](https://doi.org/10.1007/978-3-319-13467-3)

### The Baker–Campbell–Hausdorff series recovers local group multiplication from brackets

**Remember:** Writing log(e<sup>X</sup> e<sup>Y</sup>) = X + Y + ½\[X,Y\] + ⋯ purely in iterated brackets shows Lie(G) determines G locally.

*Makes the theorem clean to state or prove.* Rank \#2245. MSC 22E05 (Local Lie groups), 22E60, 20F40. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** The Baker–Campbell–Hausdorff series B(X, Y) = X + Y + ½\[X, Y\] + (1/12)\[X, \[X, Y\]\] + (1/12)\[Y, \[Y, X\]\] + ⋯ is the universal Lie-bracket expansion solving exp(X)exp(Y) = exp(B(X, Y)) for small X, Y ∈ 𝔤.

**Problem.** In exponential coordinates near the identity of a Lie group G, group multiplication depends solely on the Lie bracket of 𝔤. In particular, two Lie groups with isomorphic Lie algebras are locally isomorphic, and for nilpotent Lie groups the series terminates to a polynomial group law.

**How the definition helps.** Pulling multiplication back through the local diffeomorphism exp : 𝔤 → G reduces local Lie group structure to a single convergent power series whose coefficients use only nested commutators (our own). For nilpotent algebras, high commutators vanish, so B(X, Y) is an exact global polynomial defining a simply connected Lie group directly on 𝔤 (our own).

**Wikipedia:** [Baker–Campbell–Hausdorff formula](https://en.wikipedia.org/wiki/Baker%E2%80%93Campbell%E2%80%93Hausdorff_formula). It says: “Thus, we can say that near the identity the group multiplication in G—written as e<sup>X</sup> e<sup>Y</sup> = e<sup>Z—can</sup> be expressed in purely Lie algebraic terms.”

**Sources:**

- J.-P. Serre, Lie Algebras and Lie Groups, Lecture Notes in Math. 1500, Springer (1992)
- B. C. Hall, Lie Groups, Lie Algebras, and Representations, 2nd ed., Springer (2015)

### Fixing a nontrivial central character makes the Heisenberg unitary rep unique

**Remember:** Imposing the Weyl relation U(a)V(b) = e<sup>iℏa·b</sup>V(b)U(a) pins down the irreducible Heisenberg rep uniquely up to equivalence.

*True by definition.* Rank \#2311. MSC 22E27 (Representations of nilpotent and solvable Lie groups (special orbital integrals, non-type I representations, etc.)), 81R05. arXiv math.RT, math-ph. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** In the real Heisenberg group H<sub>2n+1</sub>, the central elements commute with everything and satisfy the exponentiated canonical commutation (Weyl) relations U(a)V(b) = e<sup>iℏ a·b</sup> V(b)U(a) in a unitary representation with central character e<sup>iℏ z</sup>.

**Problem.** Stone–von Neumann theorem: for every nonzero ℏ ∈ ℝ, there is up to unitary equivalence a unique irreducible strongly continuous unitary representation of the Heisenberg group with central character z ↦ e<sup>iℏ z</sup>—namely the Schrödinger representation on L²(ℝⁿ).

**How the definition helps.** Integrating the Weyl relations against Gaussian test functions produces a rank-one orthogonal projection onto a canonical vacuum line, and acting by U(a) and V(b) on that line reconstructs an explicit intertwiner with L²(ℝⁿ) (our own). Exponentiating unbounded operators p, q to bounded unitary groups avoids domain pathologies where formal commutation relations admit inequivalent representations (our own).

**Wikipedia:** [Stone–von Neumann theorem](https://en.wikipedia.org/wiki/Stone%E2%80%93von_Neumann_theorem). It says: “In mathematics and in theoretical physics, the Stone–von Neumann theorem refers to any one of a number of different formulations of the uniqueness of the canonical commutation relations between position and momentum operators.”

**Sources:**

- J. von Neumann, Die Eindeutigkeit der Schrödingerschen Operatoren, Math. Ann. 104 (1931), 570–578
- G. B. Folland, Harmonic Analysis in Phase Space, Princeton Univ. Press (1989)

### Cartan decomposition G = K exp(𝔭) makes semisimple Lie groups diffeomorphic to K × ℝᵈ

**Remember:** Splitting 𝔤 = 𝔨 ⊕ 𝔭 by a Cartan involution makes (k, X) ↦ k exp(X) a global diffeomorphism K × 𝔭 → G.

*True by definition.* Rank \#2774. MSC 22E15 (General properties and structure of real Lie groups), 22E46. arXiv math.DG, math.RT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Cartan involution θ of a real semisimple Lie algebra 𝔤 is an involution whose symmetric bilinear form B\_θ(X, Y) = −B(X, θY) (built from the Killing form B) is positive definite, splitting 𝔤 = 𝔨 ⊕ 𝔭 into +1 and −1 eigenspaces.

**Problem.** Global Cartan decomposition: for a connected semisimple Lie group G with finite center, the fixed subgroup K of θ is maximal compact and the map K × 𝔭 → G, (k, X) ↦ k exp(X), is a global diffeomorphism (generalizing matrix polar decomposition).

**How the definition helps.** Positive definiteness of B\_θ turns ad(𝔭) into self-adjoint operators and ad(𝔨) into skew-adjoint operators, reproducing symmetric-times-orthogonal polar factorization globally (our own). Consequently, every connected semisimple Lie group has the exact homotopy type of its maximal compact subgroup K (our own).

**Wikipedia:** [Cartan decomposition](https://en.wikipedia.org/wiki/Cartan_decomposition). It says: “In mathematics, the Cartan decomposition is a decomposition of a semisimple Lie group or Lie algebra, which plays an important role in their structure theory and representation theory. It generalizes the polar decomposition or singular value decomposition of matrices.”

**Sources:**

- S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Academic Press (1978)
- A. W. Knapp, Lie Groups Beyond an Introduction, 2nd ed., Birkhäuser (2002)

### Iwasawa factorization G = KAN retracts every semisimple Lie group onto K

**Remember:** Factoring connected semisimple G diffeomorphically as K × A × N contracts A and N, reducing G's topology to K.

*Makes the theorem clean to state or prove.* Rank \#2837. MSC 22E15 (General properties and structure of real Lie groups), 22E46. arXiv math.RT, math.DG. Level 3: graduate. Mechanism: Build from Canonical Atoms.

**Definition.** An Iwasawa decomposition of a connected semisimple Lie group G factors G = KAN, where K is a maximal compact subgroup (when Z(G) is finite), A ≅ ℝ<sup>r</sup> is an abelian vector subgroup, and N is a simply connected nilpotent subgroup (generalizing QR factorization of GL<sub>n</sub>(ℝ)).

**Problem.** The multiplication map K × A × N → G is a global analytic diffeomorphism. Consequently, G deformation-retracts onto K, so all homotopy and cohomology of G agree with those of the compact group K.

**How the definition helps.** Because A and N are diffeomorphic to Euclidean spaces via the exponential map, writing G ≅ K × A × N immediately contracts the noncompact directions away (our own). The same factorization reduces integration on G and spherical functions on G/K to the solvable group AN (our own). The work lies in the restricted root-space decomposition of 𝔤 (our own).

**Wikipedia:** [Iwasawa decomposition](https://en.wikipedia.org/wiki/Iwasawa_decomposition). It says: “there is an analytic diffeomorphism (but not a group homomorphism) from the manifold K×A×N to the Lie group G, sending (k,a,n)↦kan.”

**Sources:**

- K. Iwasawa, On some types of topological groups, Ann. of Math. 50 (1949), 507–558
- A. W. Knapp, Lie Groups Beyond an Introduction, 2nd ed., Birkhäuser (2002)

### The Maurer–Cartan form turns group integrability into dω + ½\[ω, ω\] = 0

**Remember:** Pulling tangents to T<sub>e</sub> G via ω<sub>g</sub> = d(L<sub>g⁻¹</sub>) turns the Lie bracket into the flatness equation dω + ½\[ω, ω\] = 0.

*True by definition.* Rank \#3267. MSC 22E15 (General properties and structure of real Lie groups), 22E60, 53C05. arXiv math.DG, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The left Maurer–Cartan form of a Lie group G is the 𝔤-valued 1-form ω on G defined by ω<sub>g</sub>(v) = d(L<sub>g⁻¹</sub>)<sub>g</sub>(v) ∈ T<sub>e</sub> G = 𝔤 (for matrix groups, ω = g⁻¹ dg).

**Problem.** The Maurer–Cartan form satisfies dω + ½\[ω, ω\] = 0. Conversely (Cartan–Darboux theorem), a 𝔤-valued 1-form θ on a simply connected manifold M equals f\*ω for a smooth map f : M → G (unique up to left translation) if and only if dθ + ½\[θ, θ\] = 0.

**How the definition helps.** Evaluated on left-invariant vector fields X, Y, the functions ω(X) and ω(Y) are constant, so Cartan's formula dω(X, Y) = X(ω(Y)) − Y(ω(X)) − ω(\[X, Y\]) collapses to −\[ω(X), ω(Y)\], giving dω + ½\[ω, ω\] = 0 in one line (our own). The converse translates flatness into Frobenius integrability of a distribution on M × G (our own).

**Wikipedia:** [Maurer–Cartan form](https://en.wikipedia.org/wiki/Maurer%E2%80%93Cartan_form). It says: “The Maurer–Cartan form ω is thus a one-form defined globally on G, that is, a linear mapping of the tangent space T<sub>g</sub> G at each g ∈ G into T<sub>e</sub> G. It is given as the pushforward of a vector in T<sub>g</sub> G along the left-translation in the group”

**Sources:**

- R. W. Sharpe, Differential Geometry: Cartan's Generalization of Klein's Erlangen Program, Springer (1997)

### Weyl's unitary trick passes complete reducibility from compact to complex groups

**Remember:** A compact real form K inside complex reductive G\_ℂ lets Haar averaging on K split every holomorphic rep of G\_ℂ.

*True by definition.* Rank \#3326. MSC 22E10 (General properties and structure of complex Lie groups), 22E46. arXiv math.RT, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A compact real form of a complex Lie group G is a compact real Lie subgroup K whose Lie algebra 𝔨 satisfies 𝔤 = 𝔨 ⊕ i𝔨 (for example, SU(n) inside SL(n, ℂ)).

**Problem.** Weyl's unitarian trick: every finite-dimensional holomorphic representation of a complex reductive (or semisimple) Lie group G is completely reducible, matching the representations of its compact real form K.

**How the definition helps.** Because 𝔤 = 𝔨 ⊗ ℂ, a subspace of a holomorphic representation is G-invariant if and only if it is K-invariant (our own). Averaging an inner product over compact K gives every K-invariant subspace an orthogonal K-invariant complement, which is therefore also G-invariant—yielding complete reducibility without direct Lie-algebra cohomology (our own).

**Wikipedia:** [Unitarian trick](https://en.wikipedia.org/wiki/Unitarian_trick). It says: “From the fact that the representations of K are completely reducible, the same is concluded for the complex-analytic representations of G, at least in finite dimensions.”

**Sources:**

- H. Weyl, Theorie der Darstellung kontinuierlicher halb-einfacher Gruppen durch lineare Transformationen, Math. Z. 23–24 (1925–1926)
- A. W. Knapp, Lie Groups Beyond an Introduction, 2nd ed., Birkhäuser (2002)

### The Lie bracket equips coadjoint orbits with canonical symplectic forms

**Remember:** Pairing orbit tangents by ω\_ξ(X♯, Y♯) = ξ(\[X, Y\]) kills the stabilizer and turns the Jacobi identity into dω = 0.

*Makes the theorem clean to state or prove.* Rank \#3392. MSC 22E60 (Lie algebras of Lie groups). arXiv math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A coadjoint orbit is an orbit of a Lie group acting on the dual of its Lie algebra. Each Lie algebra element X generates a tangent vector X♯ at each point ξ of the orbit. The Kirillov–Kostant–Souriau form on the orbit is ω\_ξ(X♯,Y♯) = ξ(\[X,Y\]).

**Problem.** The Kirillov–Kostant–Souriau form is a well-defined symplectic form on each coadjoint orbit. That is, it is an alternating pairing of tangent vectors with zero kernel and zero exterior derivative.

**How the definition helps.** The tangent vector X♯ at ξ is zero exactly when ξ(\[X,Y\]) = 0 for all Y. So the formula does not depend on the choice of X and Y, and it has zero kernel (our own). Closedness holds because dω expands into a sum of three nested brackets, which vanishes by the Jacobi identity.

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “ω is a symplectic 2-form on Oλ and the coadjoint action is Hamiltonian with Lie algebra homomorphism μ.”

**Sources:** none listed.

### Integer points of semisimple ℚ-groups automatically form lattices in G(ℝ)

**Remember:** Commensurability with G(ℤ) makes every semisimple ℚ-group produce a finite-covolume arithmetic lattice in G(ℝ).

*True by definition.* Rank \#3468. MSC 22E40 (Discrete subgroups of Lie groups), 11F06, 20G30. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Encode in Richer Algebra.

**Definition.** For a linear algebraic group G defined over ℚ, a subgroup Γ ⊂ G(ℝ) is arithmetic if it is commensurable with the integer points G(ℤ) = G(ℝ) ∩ GL<sub>n</sub>(ℤ) (meaning Γ ∩ G(ℤ) has finite index in both).

**Problem.** Borel–Harish-Chandra theorem: for every semisimple algebraic group G defined over ℚ, the integer points G(ℤ) form a lattice in G(ℝ) (finite covolume), and G(ℝ)/G(ℤ) is compact iff G has no nontrivial unipotent ℚ-elements.

**How the definition helps.** Integrality makes G(ℤ) discrete in GL<sub>n</sub>(ℝ) immediately, and commensurability keeps the lattice property independent of the chosen ℚ-embedding into GL<sub>n</sub> (our own). The deep work is constructing Siegel reduction sets in G(ℝ) to bound the Haar volume of G(ℝ)/G(ℤ) and prove finite covolume (our own).

**Wikipedia:** [Arithmetic group](https://en.wikipedia.org/wiki/Arithmetic_group), [Lattice (discrete subgroup)](https://en.wikipedia.org/wiki/Lattice_%28discrete_subgroup%29). It says: “In mathematics, an arithmetic group is a group obtained as the integer points of an algebraic group, for example SL2(ℤ).”

**Sources:**

- A. Borel and Harish-Chandra, Arithmetic subgroups of algebraic groups, Ann. of Math. 75 (1962), 485–535
- D. Witte Morris, Introduction to Arithmetic Groups, Deductive Press (2015)

### The Levi decomposition splits Lie groups into solvable radical and semisimple part

**Remember:** Isolating the maximal solvable ideal 𝔯 splits every Lie algebra as 𝔯 ⋊ 𝔰, lifting to R ⋊ S on simply connected Lie groups.

*True by definition.* Rank \#4870. MSC 22E25 (Nilpotent and solvable Lie groups), 22E15, 17B05. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** The radical 𝔯 of a finite-dimensional Lie algebra 𝔤 is its unique largest solvable ideal. A Levi subalgebra 𝔰 ⊂ 𝔤 is a complementary semisimple subalgebra with 𝔤 = 𝔯 ⊕ 𝔰.

**Problem.** Levi–Malcev decomposition: every finite-dimensional real or complex Lie algebra splits as a semidirect product 𝔤 = 𝔯 ⋊ 𝔰 (unique up to inner conjugation by the nilradical), and every simply connected Lie group splits globally as G = R ⋊ S.

**How the definition helps.** By quotienting out the maximal solvable ideal 𝔯, the quotient 𝔤/𝔯 has zero radical and is automatically semisimple, and Whitehead's cohomology lemmas split the short exact sequence 0 → 𝔯 → 𝔤 → 𝔤/𝔯 → 0 (our own). Integrating the splitting on a simply connected Lie group reduces general Lie group structure to solvable groups and semisimple groups separately (our own).

**Wikipedia:** [Levi decomposition](https://en.wikipedia.org/wiki/Levi_decomposition). It says: “the Levi decomposition, conjectured by Wilhelm Killing and Élie Cartan and proved by Eugenio Elia Levi (1905), states that any finite-dimensional Lie algebra g over a field of characteristic zero is the semidirect product of a solvable ideal and a semisimple subalgebra.”

**Sources:**

- N. Bourbaki, Lie Groups and Lie Algebras, Chapter I &amp; III, Springer (1989)
- V. S. Varadarajan, Lie Groups, Lie Algebras, and Their Representations, Springer (1984)

### Nonpositive curvature of G/K makes all maximal compact subgroups conjugate

**Remember:** Any compact subgroup has bounded orbits in Hadamard G/K and fixes their circumcentre, lying in a conjugate of K.

*True by definition.* Rank \#4940. MSC 22E46 (Semisimple Lie groups and their representations), 53C35. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Cast as Extremal Principle.

**Definition.** A Hadamard manifold is a complete, simply connected Riemannian manifold of nonpositive sectional curvature. For a connected semisimple Lie group G with finite centre, let K be the compact subgroup fixed by a Cartan involution; for SL<sub>n</sub>(ℝ) the involution is the inverse transpose and K = SO(n). The symmetric space of G is G/K with a G-invariant Riemannian metric.

**Problem.** Let G be a connected semisimple Lie group with finite centre. Every compact subgroup of G lies in a conjugate of K, so K is a maximal compact subgroup and all maximal compact subgroups of G are conjugate.

**How the definition helps.** The symmetric space G/K is a Hadamard manifold on which G acts by isometries, so a compact subgroup H has bounded orbits and fixes the circumcentre g·o of one of them, where o is the point with stabilizer K. The stabilizer of g·o is gKg<sup>-1</sup>, so H lies in gKg<sup>-1</sup> (our own). The work went into showing that G/K is a Hadamard space, which the page derives from Mostow's estimate on the exponential map, and into the fixed point theorem of Cartan and of Bruhat and Tits.

**Wikipedia:** [Maximal compact subgroup](https://en.wikipedia.org/wiki/Maximal_compact_subgroup). It says: “In particular a compact group acting by isometries must fix the circumcenter of each of its orbits.”

**Sources:**

- [M. R. Bridson and A. Haefliger, Metric Spaces of Non-Positive Curvature, Grundlehren der mathematischen Wissenschaften 319, Springer, 1999](https://doi.org/10.1007/978-3-662-12494-9)

### Restricted direct products keep infinite adèle groups locally compact

**Remember:** Asking coordinates to lie in compact open K<sub>v</sub> almost everywhere keeps an infinite product locally compact.

*True by definition.* Rank \#5010. MSC 22E55 (Representations of Lie and linear algebraic groups over global fields and adèle rings), 22D05, 11R56. arXiv math.NT, math.GR. Level 3: graduate. Mechanism: Complete, Close, or Compactify.

**Definition.** Given locally compact groups G<sub>v</sub> with compact open subgroups K<sub>v</sub> for almost all v, the restricted direct product ∏′ G<sub>v</sub> consists of tuples (g<sub>v</sub>) with g<sub>v</sub> ∈ K<sub>v</sub> for all but finitely many v, topologized by basic open sets ∏ U<sub>v</sub> with U<sub>v</sub> = K<sub>v</sub> almost everywhere.

**Problem.** Every restricted direct product is a locally compact Hausdorff group, whereas the full Cartesian product of infinitely many noncompact groups is never locally compact. Thus the adèle ring 𝔸<sub>K</sub> and adelic groups G(𝔸<sub>K</sub>) carry Haar measure and support global harmonic analysis.

**How the definition helps.** Around any element, fixing a finite set S of places gives an open neighbourhood ∏<sub>v ∈ S</sub> C<sub>v</sub> × ∏<sub>v ∉ S</sub> K<sub>v</sub>, which is compact by Tychonoff's theorem because each C<sub>v</sub> and K<sub>v</sub> is compact (our own). This single topological tweak unites ℝ and all ℚ<sub>p</sub> into one locally compact group in which ℚ sits discretely with compact quotient 𝔸\_ℚ/ℚ (our own).

**Wikipedia:** [Restricted product](https://en.wikipedia.org/wiki/Restricted_product). It says: “One can easily prove that the restricted product is itself a locally compact group. The best known example of this construction is that of the adele ring and idele group of a global field.”

**Sources:**

- J. Tate, Fourier analysis in number fields and Hecke's zeta-functions, thesis (1950), in Algebraic Number Theory, Cassels–Fröhlich (1967)

### Terminating brackets make exp a global diffeomorphism on nilpotent Lie groups

**Remember:** When the lower central series hits zero, BCH terminates as a polynomial, making exp : 𝔫 → N a global diffeomorphism.

*True by definition.* Rank \#6404. MSC 22E25 (Nilpotent and solvable Lie groups), 22E60. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** A Lie algebra 𝔫 is nilpotent if its lower central series 𝔫⁰ = 𝔫, 𝔫<sup>k+1</sup> = \[𝔫, 𝔫<sup>k</sup>\] vanishes for some k. A connected Lie group N is nilpotent if its Lie algebra is nilpotent.

**Problem.** For every connected simply connected nilpotent Lie group N, the exponential map exp : 𝔫 → N is a global diffeomorphism whose pullback group law is polynomial, and Lebesgue measure on 𝔫 pushes forward to bi-invariant Haar measure on N.

**How the definition helps.** Because iterated brackets vanish past step k, the Baker–Campbell–Hausdorff series truncates to a finite polynomial map X ∗ Y on 𝔫, equipping 𝔫 itself with a simply connected Lie group structure whose exponential map is the identity (our own). By uniqueness of simply connected Lie groups with Lie algebra 𝔫, exp : 𝔫 → N is a global diffeomorphism with unit Jacobian (our own).

**Wikipedia:** [Nilpotent Lie algebra](https://en.wikipedia.org/wiki/Nilpotent_Lie_algebra). It says: “In mathematics, a Lie algebra 𝔤 is nilpotent if its lower central series terminates in the zero subalgebra.”

**Sources:**

- L. J. Corwin and F. P. Greenleaf, Representations of Nilpotent Lie Groups and Their Applications, Cambridge Univ. Press (1990)

### Uniformly powerful pro-p open subgroups characterize compact p-adic Lie groups

**Remember:** An open uniformly powerful pro-p subgroup yields convergent p-adic log/exp charts, characterizing p-adic Lie groups.

*True by definition.* Rank \#7229. MSC 22E20 (General properties and structure of other Lie groups), 20E18. arXiv math.GR, math.NT. Level 3: graduate. Mechanism: Localize or Stratify in Stages.

**Definition.** A p-adic Lie group is a topological group carrying a ℚ<sub>p</sub>-analytic manifold structure with analytic group operations. A finitely generated pro-p group is uniformly powerful if it is torsion-free and \[G, G\] ⊂ G<sup>p</sup> (or G<sup>4</sup> for p = 2).

**Problem.** Lazard's theorem (p-adic Hilbert's fifth problem): a topological group admits a p-adic Lie group structure if and only if it contains an open subgroup that is a uniformly powerful pro-p group; equivalently, a pro-p group is p-adic analytic iff it has finite rank.

**How the definition helps.** Because the p-adic exponential series only converges on a small ball pℤ<sub>p</sub> (or 4ℤ<sub>2</sub>), the congruence condition \[G, G\] ⊂ G<sup>p</sup> forces commutators deep enough for the Baker–Campbell–Hausdorff series to converge globally on the open subgroup (our own). That turns a purely group-theoretic pro-p condition into analytic ℤ<sub>p</sub>-coordinates and a Lie algebra over ℚ<sub>p</sub> (our own).

**Wikipedia:** [Pro-p group](https://en.wikipedia.org/wiki/Pro-p_group). It says: “More generally it was shown that a finitely generated profinite group is a compact p-adic Lie group if and only if it has an open subgroup that is a uniformly powerful pro-p group.”

**Sources:**

- M. Lazard, Groupes analytiques p-adiques, Publ. Math. IHÉS 26 (1965), 389–603
- J. D. Dixon, M. P. F. du Sautoy, A. Mann, and D. Segal, Analytic Pro-p Groups, 2nd ed., Cambridge Univ. Press (1999)

### Immersed Lie subgroups let every Lie subalgebra integrate to a subgroup

**Remember:** Allowing Lie subgroups with a finer topology lets Frobenius integrate every subalgebra—even dense irrational lines.

*Makes the theorem clean to state or prove.* Rank \#8986. MSC 22E15 (General properties and structure of real Lie groups), 22E60. arXiv math.GR, math.DG. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** An immersed Lie subgroup of a Lie group G is a subgroup H with its own Lie group structure. The inclusion of H into G must be a smooth immersion, but the topology of H may be finer than the subspace topology. So a line of irrational slope wound densely in the two-torus counts.

**Problem.** Connected immersed Lie subgroups of G correspond one-to-one with Lie subalgebras of its Lie algebra.

**How the definition helps.** Each Lie subalgebra gives a left-invariant distribution that is closed under bracket (our own). The Frobenius theorem integrates it to a unique connected leaf through the identity, which is an immersed Lie subgroup (our own). Closed subgroups alone would not suffice. The irrational-slope line in the Lie algebra of the two-torus integrates to a dense leaf, not a closed subgroup.

**Wikipedia:** [Lie group–Lie algebra correspondence](https://en.wikipedia.org/wiki/Lie_group%E2%80%93Lie_algebra_correspondence), [Closed-subgroup theorem](https://en.wikipedia.org/wiki/Closed-subgroup_theorem). It says: “If G is a Lie group and 𝔥 is a Lie subalgebra of Lie(G), then there is a unique connected Lie subgroup (not necessarily closed) H of G with Lie algebra 𝔥.”

**Sources:** none listed.

### Discrete central quotients classify connected Lie groups with one algebra

**Remember:** Connected groups centralize discrete normal kernels, so quotients G̃/D by discrete central D give all Lie groups.

*Rules out counterexamples.* Rank \#10626. MSC 22E15 (General properties and structure of real Lie groups). arXiv math.GR. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A subgroup D of a Lie group G is central if its elements commute with every element of G. It is discrete if some identity neighbourhood meets D only at the identity.

**Problem.** Let G̃ be the simply connected Lie group with a given finite-dimensional real Lie algebra. The connected Lie groups with that Lie algebra are exactly the quotients of G̃ by discrete central subgroups.

**How the definition helps.** The quotient map by a discrete subgroup D is a covering map, a local isomorphism, so it leaves the Lie algebra unchanged (our own). Conversely, a connected Lie group is the quotient of its universal covering group by a discrete normal kernel. The kernel is central, because conjugation by a connected group cannot move a point of a discrete set. A non-discrete kernel fails: ℝ² modulo a line has a smaller Lie algebra (our own).

**Wikipedia:** [Lie group–Lie algebra correspondence](https://en.wikipedia.org/wiki/Lie_group%E2%80%93Lie_algebra_correspondence). It says: “there is a one-to-one correspondence between quotients of G̃ by discrete central subgroups and connected Lie groups having Lie algebra 𝔤”

**Sources:** none listed.

### The spherical Hecke algebra labels unramified representations by scalars

**Remember:** Bi-K-invariant compactly supported functions form a commutative algebra whose scalar characters label spherical reps.

*True by definition. Confidence: medium.* Rank \#10684. MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F70, 20G05. arXiv math.RT, math.NT. Level 3: graduate. Mechanism: Test Against Probes.

**Definition.** Let G = GLₙ(F) for a p-adic field F with integer ring O, and K = GLₙ(O). The spherical Hecke algebra H(G, K) consists of the compactly supported functions on G that are invariant under K on both sides, with convolution as product. A function f acts on any smooth representation by v ↦ ∫ f(g) gv dg, and this operator sends every vector to a K-fixed vector. So the owner's operators on K-fixed vectors are the action of this one algebra, which is the same for all representations.

**Problem.** Two irreducible unramified representations of GLₙ(F) are isomorphic exactly when every element of the spherical Hecke algebra acts by the same scalar on their lines of K-fixed vectors.

**How the definition helps.** Sending a representation to its K-fixed vectors is a bijection from irreducible representations with a nonzero K-fixed vector to simple modules over H(G, K), up to isomorphism. The algebra is commutative, so a simple module is a line, and a line is known by its scalars (our own). The work is the bijection, and the Satake isomorphism, which gives the commutativity. For GL₂ the scalars amount to an unordered pair of nonzero complex numbers.

**Wikipedia:** [Hecke algebra of a pair](https://en.wikipedia.org/wiki/Hecke_algebra_of_a_pair). It says: “can be endowed with a structure of an associative algebra under the operation of convolution”

**Sources:**

- [Martin H. Weissman, Representations of p-adic groups for the modularity seminar, lecture notes (8 January 2010), Section 5 (the case GL₂)](https://math.stanford.edu/~conrad/modseminar/pdf/L09.pdf)
- [Ichirō Satake, Theory of spherical functions on reductive algebraic groups over p-adic fields, Publ. Math. IHÉS 18 (1963) 5–69](https://doi.org/10.1007/BF02684781)

### Differentiating conjugation makes ad the derivative of Ad

**Remember:** Defining \[X, Y\] as the derivative of Ad(exp(tX))Y at t = 0 makes dAd(X) = ad(X) immediate by the chain rule.

*True by definition. Confidence: medium.* Rank \#11132. MSC 22E60 (Lie algebras of Lie groups), 22E15. arXiv math.DG, math.RT. Level 3: graduate. Mechanism: Reparametrize to Linearize.

**Definition.** For g in a Lie group G, the adjoint map Ad(g) is the derivative at the identity of h ↦ ghg⁻¹. The Lie bracket \[X,Y\] of tangent vectors X, Y at the identity is the derivative of Ad(exp(tX))Y at t = 0.

**Problem.** The derivative of Ad at the identity is ad, the map sending X to the operator Y ↦ \[X, Y\].

**How the definition helps.** The curve exp(tX) starts at the identity with velocity X, so differentiating Ad along it gives dAd(X). Evaluating on Y gives \[X,Y\] directly. The equivalence with the vector-field bracket follows from the flow formula for left-invariant fields (our own).

**nLab:** [adjoint action](https://ncatlab.org/nlab/show/adjoint+action). It says: “Differentiating the above example also in the second argument, yields the adjoint action of a Lie algebra on itself”

**Sources:** none listed.

### Modding out the center makes Heisenberg matrix coefficients square-integrable

**Remember:** Requiring \|⟨π(g)v, w⟩\| ∈ L²(G/Z) removes constant central phases so the Schrödinger rep becomes square-integrable.

*Rules out counterexamples. Confidence: medium.* Rank \#11436. MSC 22E27 (Representations of nilpotent and solvable Lie groups (special orbital integrals, non-type I representations, etc.)). arXiv math.RT. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** Let π be an irreducible unitary representation of a locally compact group G with center Z. The representation π is square integrable modulo the center if some nonzero coefficient g ↦ ⟨π(g)v,w⟩ has absolute value in L²(G/Z). This makes sense because central elements act by unit scalars, so the absolute value is constant along each coset of Z.

**Problem.** The Schrödinger representation of the real Heisenberg group is square integrable modulo its center, but not square integrable on the full group.

**How the definition helps.** The absolute value of a coefficient is constant along the center, a copy of ℝ, so its square integral over G is infinite (our own). The Schrödinger representation acts on L²(ℝ) by translations and multiplications by phases. Over G/Z, Parseval’s identity makes the square integral proportional to the product of the squared norms of v and w.

**Paper or page:** [Characteristically nilpotent Lie groups with flat coadjoint orbits](https://arxiv.org/abs/2408.10660v2). It says: “π is square-integrable modulo Z”

**Sources:** none listed.

### Bi-invariant metrics make one-parameter subgroups geodesics

**Remember:** Left- and right-invariance forces ∇<sub>X</sub> Y = ½\[X, Y\], so ∇<sub>X</sub> X = 0 and every one-parameter subgroup is a geodesic.

*Rules out counterexamples.* Rank \#11912. MSC 22E15 (General properties and structure of real Lie groups). arXiv math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A bi-invariant Riemannian metric on a Lie group is a metric that both left and right translations preserve.

**Problem.** For a bi-invariant metric, the geodesics through the identity are exactly the one-parameter subgroups t ↦ exp(tX), with their usual parameter.

**How the definition helps.** For a bi-invariant metric, the Levi-Civita connection on left-invariant fields is ∇ₓY = ½\[X,Y\], so ∇ₓX = 0. So the one-parameter subgroup of X, an integral curve of X, has zero acceleration (our own). A geodesic is unique for each initial velocity, so these are all the geodesics through the identity. A left-invariant metric is not enough: on the real affine group, with orthonormal A, B and \[A,B\] = B, ⟨∇ᵦB,A⟩ = 1 (our own).

**Paper or page:** [Dirichlet-Voronoi domain and injectivity radius of flag manifolds -- equivariant cell structure on O(3)/O(1)³](https://arxiv.org/abs/2011.06338v4). It says: “If g is a bi-invariant Riemannian metric on a Lie group G and if ∇ is the associated Levi-Civita connection, then ∀ X,Y ∈ 𝒳ₗ(G), ∇ₓ Y = ½\[X,Y\].”

**Sources:** none listed.

### The determinant formula makes connected nilpotent Lie groups unimodular

**Remember:** Haar volume scales by \|det Ad(g)\|; for nilpotent Lie groups ad(X) has trace 0, so det(exp ad X) = 1 automatically.

*True by definition.* Rank \#12479. MSC 22E25 (Nilpotent and solvable Lie groups), 22E15, 28C10. arXiv math.GR, math.RT. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Lie group is unimodular when conjugation by every element preserves Haar volume. This happens exactly when \|det Ad(g)\| = 1 for every g, where Ad(g) is the derivative of conjugation by g at the identity.

**Problem.** Every connected nilpotent Lie group is unimodular, where nilpotent means that sufficiently long iterated commutators are trivial.

**How the definition helps.** For X in the Lie algebra, Ad(exp X) is the exponential of the nilpotent map ad X (our own). Its determinant is e to the power of the trace of ad X, and that trace is 0 (our own). Exponentials generate a connected Lie group, so every element has \|det Ad(g)\| = 1 (our own). The determinant formula itself comes from how conjugation changes a left-invariant volume form.

**Wikipedia:** [Haar measure](https://en.wikipedia.org/wiki/Haar_measure). It says: “This means also that the modular function can be computed, as the absolute value of the determinant of the adjoint representation.”

**Sources:** none listed.

### Positive roots give compact flag manifolds invariant complex structures

**Remember:** Choosing positive roots via ℓ(α) &gt; 0 closes them under addition, making the +i eigenspace on G/T integrable.

*Makes the theorem clean to state or prove.* Rank \#12779. MSC 22E15 (General properties and structure of real Lie groups), 22C05. arXiv math.RT. Level 3: graduate. Mechanism: Close Under Key Operations.

**Definition.** Let G be a compact connected Lie group with maximal torus T, whose roots are the nonzero weights of T on the complexified Lie algebra. Choose a real linear functional ℓ that is nonzero on every root, and call a root α positive when ℓ(α) &gt; 0.

**Problem.** Use the positive root spaces as the +i eigenspace on the complexified tangent space of G/T at the identity coset. Translating this choice gives an invariant complex structure on G/T.

**How the definition helps.** Since ℓ is additive, a sum of two positive roots is positive when it is a root. The bracket of the root spaces for α and β lies in the root space for α + β (our own). So the positive root spaces, together with the complexified torus algebra, are closed under bracket. By the integrability criterion, this closure makes the translated eigenspaces an integrable complex structure (our own).

**Paper or page:** [The Orbit Method for Compact Connected Lie Groups](https://arxiv.org/abs/0906.4915v1). It says: “Then J is integrable if and only if P is closed under the Lie bracket.”

**Sources:** none listed.

### Pointwise geodesic symmetries make symmetric spaces have parallel curvature

**Remember:** An isometry s<sub>p</sub> reversing tangent vectors at every p flips the sign of ∇R while preserving it, forcing ∇R = 0 in one line.

*True by definition.* Rank \#2371. MSC 22F30 (Homogeneous spaces), 53C35, 22E46. arXiv math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** A Riemannian symmetric space is a connected Riemannian manifold M such that for every point p ∈ M there is an isometry s<sub>p</sub> fixing p whose differential at p is −I on T<sub>p</sub> M (reversing every geodesic through p).

**Problem.** Every Riemannian symmetric space is geodesically complete, homogeneous (M = G/K), and locally symmetric with parallel curvature tensor (∇R = 0), whose curvature is given algebraically by R(X, Y)Z = −\[\[X, Y\], Z\] in the Lie triple system 𝔭.

**How the definition helps.** Because s<sub>p</sub> is an isometry, it preserves the 5-tensor ∇R, yet acting by −I on five tangent arguments multiplies (∇R)<sub>p</sub> by (−1)⁵ = −1, forcing ∇R = 0 identically (our own). Reflecting geodesics across their endpoints extends them forever for completeness, while Cartan's classification turns symmetric spaces into involutive Lie pairs (G, K, σ) (our own).

**Wikipedia:** [Symmetric space](https://en.wikipedia.org/wiki/Symmetric_space). It says: “More generally, a Riemannian manifold (M, g) is said to be symmetric if and only if, for each point p of M, there exists an isometry of M fixing p and acting on the tangent space TpM as minus the identity (every symmetric space is complete, since any geodesic can be extended indefinitely via symmetries about the endpoints).”

**Sources:**

- S. Helgason, Differential Geometry, Lie Groups, and Symmetric Spaces, Academic Press (1978)
- O. Loos, Symmetric Spaces I: General Theory, Benjamin (1969)

### The moment map of a Hamiltonian action yields a canonical symplectic quotient

**Remember:** Encoding symplectic symmetries as an equivariant map μ : M → 𝔤\* with d⟨μ, X⟩ = ι<sub>X<sub>M</sub></sub>ω makes μ⁻¹(0)/G symplectic.

*True by definition.* Rank \#3548. MSC 22F50 (Groups as automorphisms of other structures), 53D20. arXiv math.SG, math.DG. Level 3: graduate. Mechanism: Quotient Out Redundancy.

**Definition.** A symplectic Lie group action on (M, ω) is Hamiltonian if it admits a G-equivariant momentum (moment) map μ : M → 𝔤\* satisfying d⟨μ, X⟩ = ι<sub>X<sub>M</sub></sub> ω for every X ∈ 𝔤.

**Problem.** Marsden–Weinstein symplectic reduction: if G acts freely and properly on the zero level set μ⁻¹(0), then the quotient μ⁻¹(0)/G inherits a unique symplectic form ω<sub>red</sub> whose pullback to μ⁻¹(0) agrees with the restriction of ω.

**How the definition helps.** The defining equation d⟨μ, X⟩ = ι<sub>X<sub>M</sub></sub> ω says directly that the kernel of ω restricted to T(μ⁻¹(0)) is exactly the tangent space to the G-orbits, so modding out G kills the degeneracy precisely and leaves a nondegenerate closed 2-form on μ⁻¹(0)/G (our own). Moreover, Noether's conservation law becomes one line: any G-invariant Hamiltonian preserves μ along its flow (our own).

**Wikipedia:** [Momentum map](https://en.wikipedia.org/wiki/Momentum_map). It says: “In mathematics, specifically in symplectic geometry, the momentum map (or, by false etymology, moment map) is a tool associated with a Hamiltonian action of a Lie group on a symplectic manifold, used to construct conserved quantities for the action. It is an essential ingredient in various constructions of symplectic manifolds, including symplectic (Marsden–Weinstein) quotients”

**Sources:**

- J. Marsden and A. Weinstein, Reduction of symplectic manifolds with symmetry, Rep. Math. Phys. 5 (1974), 121–130
- A. Cannas da Silva, Lectures on Symplectic Geometry, Springer (2001)

### Matching modular functions Δ<sub>G</sub>\|<sub>H</sub> = Δ<sub>H</sub> characterizes invariant measures on G/H

**Remember:** A homogeneous space G/H carries a nonzero G-invariant Radon measure iff the modular function of G restricts to that of H.

*True by definition.* Rank \#5681. MSC 22F30 (Homogeneous spaces), 22D05, 28C10. arXiv math.CA, math.GR. Level 3: graduate. Mechanism: Compensate with Signs or Baselines.

**Definition.** For a closed subgroup H of a locally compact group G, a G-invariant Radon measure μ on the homogeneous space G/H satisfies μ(gE) = μ(E) for all g ∈ G and Borel sets E ⊂ G/H.

**Problem.** Weil's quotient integral theorem: G/H admits a nonzero G-invariant Radon measure (unique up to scale) if and only if Δ<sub>G</sub>(h) = Δ<sub>H</sub>(h) for every h ∈ H, in which case ∫<sub>G</sub> f(g) dg = ∫<sub>G/H</sub> (∫<sub>H</sub> f(gh) dh) dμ(gH).

**How the definition helps.** Averaging a function f ∈ C<sub>c</sub>(G) over right H-cosets via Pf(gH) = ∫<sub>H</sub> f(gh) dh defines a functional on C<sub>c</sub>(G/H) that descends well from ∫<sub>G</sub> f dg precisely when right translation by h scales dg and dh identically, i.e., Δ<sub>G</sub>(h) = Δ<sub>H</sub>(h) (our own). When they disagree—as for a parabolic subgroup P ⊂ SL(2, ℝ)—only a quasi-invariant measure exists on G/P (our own).

**Wikipedia:** [Haar measure](https://en.wikipedia.org/wiki/Haar_measure). It says: “In particular an invariant measure on G/H exists if and only if the modular function Δ of G restricted to H is the modular function δ of H.”

**Sources:**

- A. Weil, L'intégration dans les groupes topologiques et ses applications, Hermann (1940)
- G. B. Folland, A Course in Abstract Harmonic Analysis, 2nd ed., CRC Press (2015)

### Angle preservation in dimension n ≥ 3 forces the conformal group to be O⁺(n+1, 1)

**Remember:** Angle preservation φ\*g = λg in dimension n ≥ 3 collapses conformal maps to finite-dimensional O⁺(n+1, 1).

*True by definition.* Rank \#6476. MSC 22F50 (Groups as automorphisms of other structures), 53C18, 22E46. arXiv math.DG, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** The conformal group of a Riemannian manifold (M, g) consists of diffeomorphisms φ satisfying φ\*g = λg for a positive smooth function λ (preserving angles without necessarily preserving lengths).

**Problem.** Liouville's conformal rigidity theorem: while conformal maps in dimension 2 are the infinite-dimensional holomorphic maps, for every n ≥ 3 every local conformal map of ℝⁿ is a Möbius transformation generated by sphere inversions, making Conf(Sⁿ) ≅ O⁺(n + 1, 1) finite-dimensional.

**How the definition helps.** For n ≥ 3, the conformal Killing PDE is overdetermined—differentiating twice fixes all third derivatives of the scale factor λ, cutting the solution space down to dimension (n + 1)(n + 2)/2 (our own). Realizing Sⁿ as the projectivized light cone in ℝ<sup>n+1, 1</sup> linearizes all sphere inversions as orthogonal transformations in O⁺(n + 1, 1) (our own).

**Wikipedia:** [Conformal group](https://en.wikipedia.org/wiki/Conformal_group). It says: “In mathematics, the conformal group of a space is the group of one-to-one transformations from the space to itself that preserve angles, that is, the conformal transformations on that space. In Euclidean space En, n &gt; 2, the conformal group is generated by inversions in hyperspheres.”

**Sources:**

- J. Liouville, Extension au cas des trois dimensions de la question du tracé géographique, Note VI in Monge (1850)
- S. Kobayashi, Transformation Groups in Differential Geometry, Springer (1972)

### Quasi-invariant measure classes let noncompact groups act on compact boundaries

**Remember:** Relaxing strict invariance to preserving null sets gives Radon–Nikodym cocycles and unitary reps on compact boundaries.

*Makes the theorem clean to state or prove.* Rank \#7806. MSC 22F10 (Measurable group actions), 22D40, 28D15. arXiv math.DS, math.RT. Level 3: graduate. Mechanism: Relax Rigid Exactness.

**Definition.** A measure μ on a G-space X is quasi-invariant if every translate g\_\*μ has the same null sets as μ (mutually absolutely continuous, g\_\*μ \~ μ), yielding the Radon–Nikodym cocycle ρ(g, x) = d(g\_\*μ)/dμ(x).

**Problem.** Even when a noncompact group like SL(2, ℝ) admits no invariant probability measure on a compact space such as ℝℙ¹, Lebesgue measure is quasi-invariant and the square-root cocycle (U(g)f)(x) = √ρ(g, x) f(g⁻¹x) produces a unitary representation on L²(X, μ).

**How the definition helps.** Multiplying by √(d(g\_\*μ)/dμ) cancels the Jacobian distortion in ∫ \|f(g⁻¹x)\|² dμ(x) identically, preserving L² norms without requiring μ itself to be invariant (our own). The chain rule for Radon–Nikodym derivatives makes ρ(gh, x) = ρ(g, hx)ρ(h, x) automatically, turning U into a genuine group homomorphism (our own).

**Wikipedia:** [Quasi-invariant measure](https://en.wikipedia.org/wiki/Quasi-invariant_measure). It says: “To express this idea more formally in measure theory terms, the idea is that the Radon–Nikodym derivative of the transformed measure μ′ with respect to μ should exist everywhere; or that the two measures should be equivalent (i.e. mutually absolutely continuous)”

**Sources:**

- R. J. Zimmer, Ergodic Theory and Semisimple Groups, Birkhäuser (1984)
- G. W. Mackey, Unitary Group Representations in Physics, Probability, and Number Theory, Benjamin (1978)

### The Bergman metric makes biholomorphisms of a bounded domain into isometries

**Remember:** Deriving the Bergman metric canonically from L² holomorphic functions turns every biholomorphism into a Riemannian isometry.

*True by definition.* Rank \#7873. MSC 22F50 (Groups as automorphisms of other structures), 32M05, 32A25. arXiv math.CV, math.DG. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** On a bounded domain Ω ⊂ ℂⁿ, the Bergman kernel K\_Ω(z, w) is the reproducing kernel of L² holomorphic functions, and the Bergman metric is the Hermitian metric g<sub>ij</sub> = ∂² log K\_Ω(z, z) / (∂z<sub>i</sub> ∂z̄<sub>j</sub>).

**Problem.** Cartan's theorem on automorphism groups: every biholomorphism of a bounded domain Ω ⊂ ℂⁿ is an isometry of the Bergman metric, so Aut(Ω) in the compact-open topology is a finite-dimensional real Lie group acting properly on Ω.

**How the definition helps.** Because the Bergman kernel transforms by the holomorphic Jacobian determinant under biholomorphisms, taking ∂∂̄ log K\_Ω annihilates the holomorphic factor identically, making g<sub>ij</sub> biholomorphically invariant in one calculation (our own). Myers–Steenrod's theorem then makes the closed subgroup Aut(Ω) ⊂ Iso(Ω, g) a finite-dimensional Lie group automatically (our own).

**Wikipedia:** [Bergman metric](https://en.wikipedia.org/wiki/Bergman_metric). It says: “The Bergman distance dG is invariant under biholomorphic mappings of G to another domain G′. That is if f is a biholomorphism of G and G′, then dG(p,q)=dG′(f(p),f(q)).”

**Sources:**

- H. Cartan, Sur les groupes de transformations analytiques, Hermann (1935)
- S. G. Krantz, Function Theory of Several Complex Variables, 2nd ed., AMS (2001)

### Metric isometries of a Riemannian manifold automatically form a Lie group

**Remember:** Metric isometries of a connected Riemannian manifold with the compact-open topology automatically form a Lie group.

*True by definition.* Rank \#10076. MSC 22F50 (Groups as automorphisms of other structures), 53C20, 22E15. arXiv math.DG, math.GR. Level 3: graduate. Mechanism: Keep Symmetry and Invariance.

**Definition.** For a connected Riemannian manifold M with induced distance d, the isometry group Isom(M) is the group of all bijections f : M → M preserving d(f(x), f(y)) = d(x, y), equipped with the compact-open topology.

**Problem.** Myers–Steenrod theorem: every metric isometry of a connected Riemannian manifold is smooth, and Isom(M) is a finite-dimensional Lie group acting smoothly and properly on M, with compact point stabilizers.

**How the definition helps.** Preserving distances forces an isometry to preserve geodesics, so its value and differential at a single point p determine it globally via the Riemannian exponential map (our own). Thus Isom(M) embeds as a closed subgroup inside the orthonormal frame bundle over M, turning metric symmetry into finite-dimensional Lie theory via Gleason–Yamabe or Palais's proof (our own).

**Wikipedia:** [Myers–Steenrod theorem](https://en.wikipedia.org/wiki/Myers%E2%80%93Steenrod_theorem). It says: “the isometry group Isom(M) of a connected C² Riemannian manifold M is a Lie group in a way that is compatible with the compact-open topology”

**Sources:**

- S. B. Myers and N. E. Steenrod, The group of isometries of a Riemannian manifold, Ann. of Math. 40 (1939), 400–416

### Extreme amenability turns compact topological dynamics into structural Ramsey theory

**Remember:** Asking every continuous action on a compact space to fix a point equates extreme amenability of Aut(F) with Ramsey theory.

*True by definition.* Rank \#10395. MSC 22A25 (Representations of general topological groups and semigroups), 37B05, 05D10. arXiv math.GR, math.LO. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A topological group G is extremely amenable if every continuous action of G on a nonempty compact Hausdorff space X (a compact G-flow) has a global fixed point x ∈ X.

**Problem.** Kechris–Pestov–Todorčević correspondence: the automorphism group Aut(F) of a Fraïssé limit F is extremely amenable if and only if the age of F has the Ramsey property (for instance, Aut(ℚ, &lt;) is extremely amenable).

**How the definition helps.** Saying every compact flow fixes a point means the universal minimal flow of G is a single point, which dualizes to saying every finite colouring of finite embeddings into F becomes monochromatic on a translated copy (our own). Showing concrete Polish groups like U(ℓ²) or Homeo⁺(ℝ) are extremely amenable uses concentration of measure or Ramsey combinatorics (our own).

**Wikipedia:** [Structural Ramsey theory](https://en.wikipedia.org/wiki/Structural_Ramsey_theory). It says: “We say that G is extremely amenable if any G-flow G↷X on a compact space X admits a fixed point x∈X, i.e. the stabiliser of x is G itself.”

**Sources:**

- A. S. Kechris, V. G. Pestov, and S. Todorčević, Fraïssé limits, Ramsey theory, and topological dynamics of automorphism groups, Geom. Funct. Anal. 15 (2005), 106–189
- V. Pestov, Dynamics of Infinite-Dimensional Groups, AMS (2006)

### Contraction operators of the oscillator semigroup extend symplectic symmetry

**Remember:** Representing a complex contraction semigroup by Gaussian kernels extends the metaplectic rep into the complex plane.

*True by definition.* Rank \#12267. MSC 22A20 (Analysis on topological semigroups), 22E46, 47D06. arXiv math.RT, math.FA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** Howe's oscillator semigroup is the complex Olshanski semigroup of symplectic transformations mapping the Siegel upper half-space into itself, represented on L²(ℝⁿ) by contraction operators with Gaussian integral kernels.

**Problem.** The unitary metaplectic (oscillator) representation of the double cover of Sp(2n, ℝ) arises as the boundary values of a holomorphic contraction representation of the oscillator semigroup, unifying Mehler's heat kernel with symplectic symmetry.

**How the definition helps.** Moving from the real symplectic boundary into the open complex contraction cone replaces oscillatory phases with exponentially decaying Gaussian kernels, making operator boundedness, trace-class properties, and holomorphic dependence immediate (our own). Taking boundary limits recovers the projective unitary Segal–Shale–Weil representation while the heavy work checks the exact sign cocycle on the double cover (our own).

**Wikipedia:** [Oscillator representation](https://en.wikipedia.org/wiki/Oscillator_representation). It says: “A natural extension of the representation leads to a semigroup of contraction operators, introduced as the oscillator semigroup by Roger Howe in 1988.”

**Sources:**

- R. Howe, The oscillator semigroup, Proc. Symp. Pure Math. 48 (1988), 61–132
- J. Hilgert and K.-H. Neeb, Lie Semigroups and Their Applications, Springer (1993)

### Property (τ) asks for a spectral gap only where expanders need one

**Remember:** Restricting the Kazhdan gap to reps factoring through finite quotients G/N<sub>i</sub> characterizes expander Cayley graphs.

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#10984. MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 05C48, 11F72. arXiv math.GR, math.NT. Level 4: research. Mechanism: Tune the Quantifier Scope.

**Definition.** Let G be a group with finite generating set S, and let N<sub>i</sub> be a family of normal subgroups of finite index. G has property (τ) with respect to the N<sub>i</sub> if there is ε &gt; 0 such that, in every unitary representation of G that factors through some quotient G/N<sub>i</sub> and has no nonzero invariant vector, every unit vector is moved a distance at least ε by some element of S. Property (T) asks the same of all unitary representations of G.

**Problem.** The Cayley graphs of the quotients G/N<sub>i</sub> with respect to the image of S form an expander family (each vertex set with at most half the vertices has at least c times its size in edges leaving it, for one c &gt; 0) exactly when G has property (τ) with respect to the N<sub>i</sub>. By Selberg's theorem SL<sub>2</sub>(ℤ) has property (τ) with respect to its principal congruence subgroups, so the Cayley graphs of the groups SL<sub>2</sub>(ℤ/pℤ) for a fixed generating set of SL<sub>2</sub>(ℤ) are expanders, although SL<sub>2</sub>(ℤ) does not have property (T).

**How the definition helps.** A representation that factors through the finite group G/N<sub>i</sub> is built from pieces of the functions on G/N<sub>i</sub>, so property (τ) is one Kazhdan constant for the mean-zero functions on all the quotients, which is the only place where expansion needs it (our own). The constant gives expansion by testing it on indicator functions, and the converse is the discrete Cheeger inequality. Property (T) fails for SL<sub>2</sub>(ℤ) because it has a free subgroup of finite index, which maps onto ℤ (our own). The work went into Selberg's 3/16 theorem on the Laplacian of congruence quotients of the hyperbolic plane, and into its transfer to the Cayley graphs.

**Wikipedia:** [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “although SL(2,Z) has property (τ) with respect to principal congruence subgroups, by Selberg's theorem”

**Sources:**

- [A. Lubotzky, Discrete Groups, Expanding Graphs and Invariant Measures, Birkhäuser, 1994](https://doi.org/10.1007/978-3-0346-0332-4)

### Proper affine Hilbert actions give coarse embeddings of a-T-menable groups

**Remember:** Defining a-T-menability by a proper affine isometric Hilbert action makes the orbit map g ↦ g·0 a coarse embedding.

*True by definition.* Rank \#11671. MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 46B85, 20F65. arXiv math.GR, math.OA. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A countable group is a-T-menable, or has the Haagerup property, if it has a proper affine isometric action on a Hilbert space: g·v = π(g)v + b(g) with π a unitary representation, and ‖b(g)‖ → ∞ as g leaves every finite set. A coarse embedding of a metric space into a Hilbert space is a map f with ρ\_−(d(x,y)) ≤ ‖f(x) − f(y)‖ ≤ ρ\_+(d(x,y)) for nondecreasing functions ρ\_− and ρ\_+, where ρ\_−(t) → ∞ as t → ∞.

**Problem.** Every finitely generated a-T-menable group, with a word metric, has a coarse embedding into a Hilbert space. This covers finitely generated amenable groups, Coxeter groups, and groups that act properly on trees or on CAT(0) cube complexes.

**How the definition helps.** The orbit map g ↦ b(g) = g·0 is the embedding: since the action is isometric, ‖b(g) − b(h)‖ = ‖b(h<sup>-1</sup>g)‖, which depends only on h<sup>-1</sup>g (our own). The triangle inequality bounds this by a constant times the word length of h<sup>-1</sup>g, and properness makes it tend to infinity with that length, which gives ρ\_+ and ρ\_− (our own). The other definitions, by positive definite functions or by unitary representations whose coefficients vanish at infinity, do not show a map into Hilbert space directly (our own). The work went into the equivalence of the definitions and into building a proper action for each class, for example from walls in trees and cube complexes (our own).

**Wikipedia:** [Haagerup property](https://en.wikipedia.org/wiki/Haagerup_property). It says: “Groups with the Haagerup property are also uniformly embeddable into a Hilbert space.”

**Sources:**

- [P.-A. Cherix, M. Cowling, P. Jolissaint, P. Julg and A. Valette, Groups with the Haagerup Property: Gromov's a-T-menability, Progress in Mathematics 197, Birkhäuser (2001)](https://doi.org/10.1007/978-3-0348-8237-8)

### Fixed points on Hilbert space give Kazhdan groups fixed points on trees

**Remember:** Embedding a tree isometrically into ℓ² of its oriented edges turns property FH into a fixed vertex (Serre's FA).

*True by definition.* Rank \#12729. MSC 22D55 (Kazhdan's property (T), the Haagerup property, and generalizations), 20E08. arXiv math.GR. Level 4: research. Mechanism: Encode in Richer Algebra.

**Definition.** A group has property FH if every affine isometric action of it on a real Hilbert space has a fixed point; for countable groups this is equivalent to property (T), by the Delorme–Guichardet theorem. A group has Serre's property FA if every action of it on a tree that inverts no edge fixes a vertex.

**Problem.** Watatani's theorem: every countable group with property (T) has property FA. So it is not an amalgamated free product or an HNN extension in a nontrivial way.

**How the definition helps.** A tree embeds in a Hilbert space with squared distance equal to twice the tree distance: send each vertex x to the indicator of the oriented edges that point towards x. Two such indicators differ on exactly the oriented edges between the two vertices, so the tree action becomes an affine isometric action on ℓ² of the oriented edges (our own). FH gives a fixed point there, so every orbit in the tree is bounded, and a group with a bounded orbit in a tree fixes a vertex when it inverts no edge. The work went into the Delorme–Guichardet theorem, which links FH to the almost-invariant-vector definition of (T).

**Wikipedia:** [Serre's property FA](https://en.wikipedia.org/wiki/Serre%27s_property_FA), [Kazhdan's property (T)](https://en.wikipedia.org/wiki/Kazhdan%27s_property_%28T%29). It says: “It is a theorem of Watatani that Kazhdan's property (T) implies property FA, but not conversely.”

**Sources:**

- [B. Bekka, P. de la Harpe, A. Valette, Kazhdan's Property (T), Cambridge University Press, 2008](https://doi.org/10.1017/CBO9780511542749)

### Tidy subgroups make the modular function a ratio of scales

**Remember:** Minimizing \[xUx⁻¹ : xUx⁻¹ ∩ U\] over compact open U defines the scale s(x), making Δ(x) = s(x)/s(x⁻¹) a coset count.

*True by definition. Confidence: medium.* Rank \#13297. MSC 22D45 (Automorphism groups of locally compact groups), 22D05. arXiv math.GR. Level 4: research. Mechanism: Cast as Extremal Principle.

**Definition.** In a totally disconnected locally compact group G, the scale s(x) of an element x is the least value of the index \[xUx<sup>-1</sup> : xUx<sup>-1</sup> ∩ U\] over all compact open subgroups U. A compact open subgroup is tidy for x if it attains this least value.

**Problem.** For every element x of a totally disconnected locally compact group, the modular function is Δ(x) = s(x)/s(x<sup>-1</sup>), where Δ(x) is the factor by which conjugation by x multiplies Haar measure. So the group is unimodular exactly when s(x) = s(x<sup>-1</sup>) for every x.

**How the definition helps.** For every compact open subgroup U, counting cosets of xUx<sup>-1</sup> ∩ U gives Δ(x) = \[xUx<sup>-1</sup> : xUx<sup>-1</sup> ∩ U\] / \[U : xUx<sup>-1</sup> ∩ U\], and the second index equals \[x<sup>-1</sup>Ux : x<sup>-1</sup>Ux ∩ U\], the index that defines s(x<sup>-1</sup>) (our own). The ratio is the same for every U, so a subgroup that is tidy for x gives the least value of both indices, and these are s(x) and s(x<sup>-1</sup>) (our own). The work goes into van Dantzig's theorem that compact open subgroups exist, and into Willis's theorem that the tidy subgroups are exactly those with the structure U = U\_+U\_− = U\_−U\_+ by which Wikipedia defines them; that theorem is what makes the scale computable.

**Wikipedia:** [Totally disconnected group](https://en.wikipedia.org/wiki/Totally_disconnected_group). It says: “The modular function on G is given by Δ(x)=s(x)s(x<sup>-1</sup>)<sup>-1</sup>.”

**Sources:**

- [G. A. Willis, The structure of totally disconnected, locally compact groups, Mathematische Annalen 300 (1994), 341–363](https://doi.org/10.1007/BF01450491)
- [G. A. Willis, Further properties of the scale function on a totally disconnected group, Journal of Algebra 237 (2001), 142–164](https://doi.org/10.1006/jabr.2000.8584)

### Compact generation builds connected Cayley–Abels coset graphs

**Remember:** Covering a compact generating set by finitely many double cosets UsU builds a connected finite-valency graph on G/U.

*Rules out counterexamples.* Rank \#13429. MSC 22D05 (General properties and structure of locally compact groups). arXiv math.GR. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A group is compactly generated if some compact subset generates it as an abstract group. A Cayley–Abels graph of G is a connected graph of finite valency on which G acts transitively on vertices with compact open vertex stabilizers.

**Problem.** A locally compact group whose connected components are singletons admits a Cayley–Abels graph exactly when it is compactly generated.

**How the definition helps.** Van Dantzig’s theorem gives a compact open subgroup U, and finitely many double cosets UsU cover the compact generating set (our own). Joining gU to gusU for each such s and each u in U gives a connected graph of finite valency on G/U (our own). Conversely, connectivity makes U and finitely many neighbour representatives generate G, and that set is compact. An infinite discrete direct sum of two-element groups is not compactly generated and has no such graph (our own).

**Paper or page:** [Discretisable quasi-actions I: Topological completions and hyperbolicity](https://arxiv.org/abs/2207.04401v2). It says: “Let G be a compactly generated locally compact group containing a compact open subgroup. Then G acts geometrically on its Cayley–Abels graph.”

**Sources:** none listed.

### The commensurator lets Margulis state arithmeticity as density

**Remember:** Collecting g ∈ G where gΓg⁻¹ ∩ Γ has finite index in both lets Margulis characterize arithmetic lattices by density.

*Makes the theorem clean to state or prove.* Rank \#4551. MSC 22E40 (Discrete subgroups of Lie groups), 20G30, 20F65. arXiv math.GR. Level 4: research. Mechanism: Relax Rigid Exactness.

**Definition.** The commensurator of a subgroup Γ of a group G is Comm<sub>G</sub>(Γ) = {g ∈ G : gΓg<sup>−1</sup> ∩ Γ has finite index in both Γ and gΓg<sup>−1</sup>}. It is the set of elements whose conjugation changes Γ only up to finite index.

**Problem.** Let Γ be an irreducible lattice (a discrete subgroup of finite covolume) in a connected semisimple Lie group G with trivial centre and no compact factors. Then Γ is arithmetic if and only if its commensurator is dense in G (Margulis).

**How the definition helps.** Arithmetic lattices are defined only up to commensurability, and commensurable subgroups have the same commensurator (our own), so density of the commensurator is a condition that fits the notion. One direction is short: the commensurator of SL(n, ℤ) in SL(n, ℝ) contains SL(n, ℚ), which is dense, and other arithmetic lattices behave the same way. The converse carries the work: Margulis proves a superrigidity theorem for lattices with dense commensurator and uses it to build the ℚ-structure that makes Γ arithmetic.

**Wikipedia:** [Commensurability (group theory)](https://en.wikipedia.org/wiki/Commensurability_%28group_theory%29). It says: “Grigory Margulis showed that the commensurator of a lattice Γ in a semisimple Lie group G is dense in G if and only if Γ is an arithmetic subgroup of G.”

**Sources:**

- [G. A. Margulis, Discrete Subgroups of Semisimple Lie Groups (1991)](https://doi.org/10.1007/978-3-642-51445-6)

### Distribution characters define traces when operators have none

**Remember:** Testing f ↦ tr(∫ f(g)π(g) dg) on smooth compactly supported f gives trace-class characters for infinite-dim reps.

*Makes the theorem clean to state or prove.* Rank \#4612. MSC 22E46 (Semisimple Lie groups and their representations), 22E30. arXiv math.RT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let π be an irreducible unitary representation of a connected real semisimple Lie group G with finite centre. The distribution character of π sends each smooth compactly supported function f on G to tr(∫ f(g)π(g) dg), for a fixed Haar measure dg.

**Problem.** The distribution character of π exists and is invariant under conjugation. It is given by a locally integrable function, one that is integrable on every compact subset.

**How the definition helps.** In infinite dimensions π(g) has no trace, but Harish-Chandra’s trace-class theorem makes the averaged operator trace class, so the formula defines a distribution. Conjugating the test function conjugates the averaged operator and keeps its trace (our own). Harish-Chandra’s regularity theorem represents this distribution by a locally integrable function (our own).

**Wikipedia:** [Harish-Chandra character](https://en.wikipedia.org/wiki/Harish-Chandra_character). It says: “is a distribution on the group G that is analogous to the character of a finite-dimensional representation of a compact group.”

**Sources:**

- [Harish-Chandra, Representations of Semisimple Lie Groups. III. Characters, in Collected Papers, Springer (1984) 370–373](https://doi.org/10.1007/978-1-4899-7407-5_23)
- [Harish-Chandra, Invariant Eigendistributions on a Semisimple Lie Group, in Collected Papers, Springer (1984) 1457–1508](https://doi.org/10.1007/978-1-4899-7407-5_63)

### Vanishing unipotent constant terms make the cuspidal automorphic spectrum discrete

**Remember:** Requiring ∫<sub>N(ℚ)\\N(𝔸)</sub> φ(ng) dn = 0 along proper unipotent radicals forces rapid decay and discrete L² decomposition.

*Rules out counterexamples.* Rank \#5358. MSC 22E55 (Representations of Lie and linear algebraic groups over global fields and adèle rings), 11F70. arXiv math.NT, math.RT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** An automorphic form φ on G(ℚ)\\G(𝔸) is cuspidal (a cusp form) if its constant term ∫<sub>N(ℚ)\\N(𝔸)</sub> φ(ng) dn vanishes identically for the unipotent radical N of every proper rational parabolic subgroup of G.

**Problem.** Gelfand–Piatetski-Shapiro theorem: the Hilbert space L²<sub>cusp</sub>(G(ℚ)\\G(𝔸)) of cuspidal automorphic functions decomposes as a discrete direct sum of irreducible unitary representations of G(𝔸), each with finite multiplicity.

**How the definition helps.** Killing the constant terms along every boundary cusp removes the slowly decaying Eisenstein waves that generate continuous spectrum, forcing cusp forms to decay rapidly toward every cusp (our own). Consequently, convolution operators by smooth compactly supported test functions become compact operators on L²<sub>cusp</sub>, yielding discrete spectrum with finite multiplicities (our own).

**Wikipedia:** [Cusp form](https://en.wikipedia.org/wiki/Cusp_form), [Automorphic form](https://en.wikipedia.org/wiki/Automorphic_form). It says: “In number theory, a cusp form is a particular kind of modular form with zero constant coefficient in its Fourier series expansion.”

**Sources:**

- I. M. Gelfand, M. I. Graev, and I. I. Piatetski-Shapiro, Representation Theory and Automorphic Functions, Saunders (1969)
- J. W. Cogdell, Lectures on L-functions, Converse Theorems, and Functoriality for GL<sub>n</sub>, AMS (2007)

### Harish-Chandra (𝔤, K)-modules turn analytic representations into pure algebra

**Remember:** Restricting a real reductive rep to K-finite vectors replaces Hilbert-space analysis by an algebraic (𝔤, K)-module.

*Makes the theorem clean to state or prove.* Rank \#6038. MSC 22E47 (Representations of Lie and real algebraic groups: algebraic methods (Verma modules, etc.)), 22E46. arXiv math.RT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** For a real reductive Lie group G with maximal compact subgroup K and complexified Lie algebra 𝔤, a (𝔤, K)-module is a vector space carrying compatible actions of 𝔤 and K such that every vector spans a finite-dimensional K-subspace whose differential agrees with the 𝔨-action.

**Problem.** Harish-Chandra's theorem: passing to the dense subspace of K-finite vectors is a bijection between infinitesimal equivalence classes of irreducible admissible Banach (or unitary) representations of G and irreducible admissible (𝔤, K)-modules.

**How the definition helps.** Because K is compact, K-finite vectors split into algebraic direct sums of finite-dimensional K-types where 𝔤 acts without topology or unbounded-operator issues (our own). Harish-Chandra's subquotient and admissibility theorems show that this purely algebraic shadow remembers the entire analytic representation up to infinitesimal equivalence (our own).

**Wikipedia:** [(g,K)-module](https://en.wikipedia.org/wiki/%28g%2CK%29-module). It says: “Harish-Chandra showed that the study of irreducible unitary representations of a real reductive Lie group, G, could be reduced to the study of irreducible (𝔤,K)-modules, where 𝔤 is the Lie algebra of G and K is a maximal compact subgroup of G.”

**Sources:**

- N. R. Wallach, Real Reductive Groups I, Academic Press (1988)
- A. W. Knapp and D. A. Vogan, Cohomological Induction and Unitary Representations, Princeton University Press (1995)

### Discrete series exist exactly when a semisimple group has a compact Cartan

**Remember:** Defining discrete series as L²(G) summands lets Harish-Chandra characterize their existence by rank(G) = rank(K).

*Makes the theorem clean to state or prove.* Rank \#6106. MSC 22E45 (Representations of Lie and linear algebraic groups over real fields: analytic methods), 22E46. arXiv math.RT. Level 4: research. Mechanism: Complete, Close, or Compactify.

**Definition.** A discrete series representation of a unimodular locally compact group G is an irreducible unitary representation occurring as a direct summand of the left regular representation on L²(G) (equivalently, having square-integrable matrix coefficients).

**Problem.** Harish-Chandra's existence theorem: a connected semisimple Lie group G with finite centre admits discrete series representations if and only if rank(G) = rank(K), i.e., G contains a compact Cartan subgroup T ⊆ K. Thus SL₂(ℝ) has discrete series, while SL₃(ℝ) and SL₂(ℂ) do not.

**How the definition helps.** Discrete series are the atomic building blocks of the Plancherel decomposition—points of positive Plancherel mass—from which all tempered representations are parabolically induced (our own). Harish-Chandra constructed their distribution characters explicitly on the compact Cartan subgroup T via an analogue of the Weyl character formula (our own).

**Wikipedia:** [Discrete series representation](https://en.wikipedia.org/wiki/Discrete_series_representation). It says: “such a group has discrete series representations if and only if it has the same rank as a maximal compact subgroup K. In other words, a maximal torus T in K must be a Cartan subgroup in G.”

**Sources:**

- Harish-Chandra, Discrete series for semisimple Lie groups. I, II, Acta Math. 113 (1965), 241–318; 116 (1966), 1–111

### Geometric Satake turns lattice-space cohomology into dual-group reps

**Remember:** Equivariant perverse sheaves on the affine Grassmannian under convolution recover Rep(Ĝ) via their total cohomology.

*Makes the theorem clean to state or prove.* Rank \#6168. MSC 22E57 (Geometric Langlands program: representation-theoretic aspects), 14M15, 14D24. arXiv math.RT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let Gr be the affine Grassmannian of a connected complex reductive group G, and let G(𝒪) be the group of points of G in power series. The Satake category consists of the G(𝒪)-equivariant perverse sheaves on Gr, and its product is convolution, which comes from doing one modification after another. The geometric Satake equivalence identifies this category, with convolution, with the finite-dimensional representations of the Langlands dual group, with tensor product, and the total cohomology of a sheaf becomes the vector space of the representation.

**Problem.** The geometric Satake equivalence holds for every connected complex reductive group. For GLₙ, the lattices Λ with tΛ<sub>0</sub> ⊂ Λ ⊂ Λ<sub>0</sub> and Λ<sub>0</sub>/Λ of dimension one form a projective space of dimension n − 1, whose cohomology has dimension n. With the usual conventions, its shifted constant sheaf corresponds to the standard n-dimensional representation of the dual group GLₙ.

**How the definition helps.** Without the equivalence, the cohomology of an orbit closure is only a graded vector space. With it, each such space is a representation, and the dimension count in the example becomes a check of the theorem (our own). The classical Satake isomorphism compares two algebras of functions, and this statement replaces functions by sheaves. The work is the proof of Mirković and Vilonen, which builds the dual group from the category.

**Wikipedia:** [Satake isomorphism](https://en.wikipedia.org/wiki/Satake_isomorphism). It says: “The geometric Satake equivalence is a geometric version of the Satake isomorphism”

**Paper or page:** [Geometric Langlands duality and representations of algebraic groups over commutative rings](https://arxiv.org/abs/math/0401222). It says: “we show that the category of representations of its Langlands dual is naturally equivalent to a certain category of perverse sheaves on the complex affine Grassmannian”

**Sources:**

- [I. Mirković, K. Vilonen, Geometric Langlands duality and representations of algebraic groups over commutative rings, Ann. of Math. 166 (2007)](https://arxiv.org/abs/math/0401222)

### Parabolic induction builds the principal series covering the continuous unitary dual

**Remember:** Inducing characters from a minimal parabolic P = MAN builds the principal series into which every admissible irrep embeds.

*True by definition.* Rank \#6832. MSC 22E45 (Representations of Lie and linear algebraic groups over real fields: analytic methods), 22E46. arXiv math.RT. Level 4: research. Mechanism: Build from Canonical Atoms.

**Definition.** For a real semisimple Lie group G with minimal parabolic subgroup P = MAN, a principal series representation is obtained by inducing a finite-dimensional representation σ ⊗ e<sup>ν</sup> ⊗ 1 of P to G (acting by right translation on equivariant functions on G, equivalently on compact K).

**Problem.** Casselman's subrepresentation theorem and Plancherel continuous spectrum: every irreducible admissible representation of G embeds as a subrepresentation of some principal series representation, and unitary principal series fill out the continuous part of the Plancherel decomposition of L²(G).

**How the definition helps.** Using the Iwasawa decomposition G = KAN restricts functions in the induced space cleanly to compact K, giving immediate control of K-types and analytic families parametrized by ν ∈ 𝔞\_ℂ\* (our own). The deep work is Casselman's algebraic embedding theorem and Harish-Chandra's Plancherel formula weighing each family by the c-function (our own).

**Wikipedia:** [Principal series representation](https://en.wikipedia.org/wiki/Principal_series_representation). It says: “The principal series representations are some induced representations constructed in a uniform way, in order to fill out the continuous part of the spectrum.”

**Sources:**

- A. W. Knapp, Representation Theory of Semisimple Groups, Princeton Univ. Press (1986)
- N. R. Wallach, Real Reductive Groups I, Academic Press (1988)

### The Van Est isomorphism reduces smooth Lie group cohomology to Lie algebra cohomology

**Remember:** Differentiating smooth group cochains at the identity gives the Van Est isomorphism H<sub>c</sub>\*(G, V) ≅ H\*(𝔤, 𝔨; V).

*True by definition.* Rank \#8201. MSC 22E41 (Continuous cohomology of Lie groups), 17B56. arXiv math.DG, math.KT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** The Van Est morphism differentiates smooth (differentiable) group cochains of a Lie group G (or Lie groupoid) with values in a representation V at the identity to produce relative Lie algebra cochains in H\*(𝔤, 𝔨; V), where K is maximal compact.

**Problem.** Van Est isomorphism: for a connected Lie group G with maximal compact subgroup K, continuous cohomology H<sub>c</sub><sup>k</sup>(G, V) is canonically isomorphic to relative Lie algebra cohomology H<sup>k</sup>(𝔤, 𝔨; V) (and for a Lie groupoid with n-connected source fibers, up to degree n).

**How the definition helps.** Because the symmetric space G/K is contractible, the smooth bar resolution on G/K computes H<sub>c</sub>\*(G, V) via G-invariant differential forms on G/K, which evaluate at the basepoint eK to relative Chevalley–Eilenberg cochains of (𝔤, 𝔨) (our own). This collapses infinite-dimensional continuous group cohomology to finite-dimensional linear algebra (our own).

**Wikipedia:** [Lie algebroid](https://en.wikipedia.org/wiki/Lie_algebroid). It says: “there is a morphism VEk:Hdk(G,E)→Hk(A,E), called Van Est morphism, from the differentiable cohomology of G with coefficients in some representation on E to the cohomology of A with coefficients in the induced representation on E.”

**Sources:**

- W. T. van Est, Group cohomology and Lie algebra cohomology in Lie groups I–II, Indag. Math. 15 (1953), 484–504
- A. Guichardet, Cohomologie des groupes topologiques et des algèbres de Lie, CEDIC (1980)

### Kirillov's orbit method matches nilpotent representations to coadjoint orbits

**Remember:** Inducing from polarizing subalgebras at ξ ∈ 𝔤\* matches nilpotent Lie group irreps bijectively to coadjoint orbits.

*Makes the theorem clean to state or prove.* Rank \#8268. MSC 22E27 (Representations of nilpotent and solvable Lie groups (special orbital integrals, non-type I representations, etc.)), 22E25. arXiv math.RT, math.SG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** For a simply connected nilpotent Lie group G with Lie algebra 𝔤, a coadjoint orbit is an orbit of G on the dual 𝔤\* under the coadjoint action (Ad\*(g)ξ)(X) = ξ(Ad(g⁻¹)X).

**Problem.** Kirillov's orbit theorem: coadjoint orbits in 𝔤\*/G are in canonical bijection with equivalence classes of irreducible unitary representations of G, and their Plancherel measure and distribution characters are given directly by symplectic integrals over the orbits.

**How the definition helps.** For each ξ ∈ 𝔤\*, a maximal subalgebra 𝔪 subordinate to ξ (meaning ξ(\[𝔪, 𝔪\]) = 0) turns exp(X) ↦ e<sup>2πiξ(X)</sup> into a 1D character of exp(𝔪), and inducing it to G gives an irreducible representation depending only on the orbit G·ξ (our own). The hard work is proving that every irreducible representation arises this way and that distinct orbits yield inequivalent representations (our own).

**Wikipedia:** [Orbit method](https://en.wikipedia.org/wiki/Orbit_method). It says: “the orbit method ... establishes a correspondence between irreducible unitary representations of a Lie group and its coadjoint orbits: orbits of the action of the group on the dual space of its Lie algebra.”

**Sources:**

- A. A. Kirillov, Unitary representations of nilpotent Lie groups, Russian Math. Surveys 17 (1962), 53–104
- A. A. Kirillov, Lectures on the Orbit Method, Graduate Studies in Math. 64, AMS (2004)

### Dual-group centralizers name the endoscopic group in the fundamental lemma

**Remember:** Taking a quasi-split group whose dual is a semisimple centralizer in Ĝ names the companion group for orbital transfer.

*Makes the theorem clean to state or prove.* Rank \#8341. MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F72, 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let G be a reductive group over a local field, with dual group Ĝ. Choose a semisimple element s of Ĝ, for example a diagonal matrix, and take the identity component of its centralizer. An endoscopic group H of G is a quasi-split group whose dual group is this identity component, with a matching action of the field symmetries. For s = diag(1, 1, −1) in GL₃(ℂ) the centralizer is the block group GL₂(ℂ) × GL₁(ℂ). When G is the unitary group U(3), whose dual group is GL₃(ℂ), this s gives the endoscopic group U(2) × U(1). In general H is not a subgroup of G.

**Problem.** The fundamental lemma holds for an unramified group G over a p-adic field of large enough residue characteristic and an unramified endoscopic group H. At matching regular semisimple elements, a sum of orbital integrals on G of the characteristic function of the integer points, weighted by a character κ, equals a stable orbital integral on H of the characteristic function of its integer points, times an explicit transfer factor.

**How the definition helps.** The lemma compares orbital integrals on two groups, and the definition is what names the second group, so the lemma cannot be stated without it. The element s also gives the weights: it defines the character κ on the conjugacy classes inside one stable conjugacy class (our own). The block form shows how a smaller group enters: the centralizer of diag(1, 1, −1) keeps all the diagonal matrices of GL₃ and loses the entries that mix the third coordinate with the first two (our own). For G = GL₃ itself, conjugacy and stable conjugacy agree, so this s gives nothing new (our own). The work is Ngô's proof for Lie algebras, with reductions by Waldspurger and others to reach the groups.

**Wikipedia:** [Endoscopic group](https://en.wikipedia.org/wiki/Endoscopic_group), [Fundamental lemma (Langlands program)](https://en.wikipedia.org/wiki/Fundamental_lemma_%28Langlands_program%29). It says: “an endoscopic group H of G is a quasi-split group whose L-group is the connected component of the centralizer of a semisimple element of the L-group of G”

**Sources:**

- [Ngô Bảo Châu, Le lemme fondamental pour les algèbres de Lie, Publ. Math. Inst. Hautes Études Sci. 111 (2010), 1–169](https://doi.org/10.1007/s10240-010-0026-7)

### The Bott–Virasoro central extension lifts circle diffeomorphisms to unitary reps

**Remember:** Centrally extending Diff⁺(S¹) by the Bott–Thurston cocycle builds the Virasoro group whose unitary reps govern 2D CFT.

*Makes the theorem clean to state or prove.* Rank \#8408. MSC 22E66 (Analysis on and representations of infinite-dimensional Lie groups), 22E65, 17B68. arXiv math.RT, math-ph. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** The Virasoro (or Bott–Virasoro) group is the universal central ℝ-extension of the orientation-preserving circle diffeomorphism group Diff⁺(S¹), defined by the Bott–Thurston 2-cocycle B(φ, ψ) = ∫<sub>S¹</sub> log(φ∘ψ)′ d log(ψ′).

**Problem.** While Diff⁺(S¹) itself has no nontrivial irreducible projective-free unitary positive-energy representations, the Virasoro group admits a rich discrete and continuous family of unitary highest-weight representations labelled by central charge c and conformal weight h (Friedan–Qiu–Shenker).

**How the definition helps.** Extending Diff⁺(S¹) by the unique nontrivial continuous 2-cocycle integrates the Virasoro Lie algebra with central charge c ≠ 0, resolving the anomaly that blocks genuine unitary representations of Diff⁺(S¹) (our own). The central charge enters directly into the Kac determinant formula classifying unitarity (our own).

**Wikipedia:** [Virasoro group](https://en.wikipedia.org/wiki/Virasoro_group). It says: “In abstract algebra, the Virasoro group or Bott–Virasoro group (often denoted by Vir) is an infinite-dimensional Lie group defined as the universal central extension of the group of diffeomorphisms of the circle.”

**Sources:**

- R. Bott, On the characteristic classes of groups of diffeomorphisms, Enseign. Math. 23 (1977), 209–220
- B. Khesin and R. Wendt, The Geometry of Infinite-Dimensional Groups, Springer (2009)

### A nondegenerate unipotent character leaves at most one Whittaker functional

**Remember:** Requiring L(π(u)v) = χ(u)L(v) for a generic upper-unipotent character χ yields multiplicity at most one on GL<sub>n</sub>(F).

*Makes the theorem clean to state or prove. Confidence: medium.* Rank \#9781. MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Require Nondegeneracy or Transversality.

**Definition.** Let F be a local field, U the group of upper triangular unipotent matrices in GL<sub>n</sub>(F), and ψ a nontrivial character of the additive group of F. Define a character χ of U by χ(u) = ψ(u<sub>12</sub> + u<sub>23</sub> + ⋯ + u<sub>n−1,n</sub>), using the entries just above the diagonal. A Whittaker functional on a representation π of GL<sub>n</sub>(F) is a linear functional L with L(π(u)v) = χ(u)L(v) for every u in U and every vector v; in short, L(uv) = ψ(u)L(v). Over ℝ or ℂ, L is defined on the smooth vectors and must be continuous. For a modular form the model is the functional that extracts the first Fourier coefficient.

**Problem.** For an irreducible unitary representation of GL<sub>n</sub>(F), the space of Whittaker functionals has dimension at most 1. So the representation has at most one Whittaker model, a copy of itself inside the functions W on GL<sub>n</sub>(F) with W(ug) = χ(u)W(g).

**How the definition helps.** The definition makes the question a count of linear functionals with a transformation rule, like a count of eigenvectors for one eigenvalue (our own). The functions g ↦ L(π(g)v) give the Whittaker model, so one functional gives one model (our own). For a p-adic field, Gelfand and Kazhdan proved the bound for every irreducible admissible representation, with the transpose along the other diagonal, which preserves U and χ (our own). Shalika proved it for irreducible unitary representations over every local field, including ℝ and ℂ (our own). The character must be nontrivial on every entry above the diagonal: for an irreducible principal series of GL<sub>2</sub> over a p-adic field, the functionals fixed by U form a space of dimension 2 (our own).

**Wikipedia:** [Whittaker model](https://en.wikipedia.org/wiki/Whittaker_model). It says: “the space of Whittaker functionals has dimension at most equal to one”

**Sources:**

- [I. M. Gelfand and D. A. Kazhdan, On the representation of the group GL(n, K) where K is a local field, Funct. Anal. Appl. 6 (1972)](https://doi.org/10.1007/BF01077652)
- [J. A. Shalika, The multiplicity one theorem for GL<sub>n</sub>, Ann. of Math. 100 (1974)](https://doi.org/10.2307/1971071)

### Locally constant functions make the p-adic Hecke algebra purely algebraic

**Remember:** Locally constant test functions turn p-adic Hecke convolution into finite algebraic sums matching smooth reps.

*True by definition.* Rank \#10436. MSC 22E35 (Analysis on p-adic Lie groups), 22E50. arXiv math.RT, math.NT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** On a reductive p-adic group G (such as GL<sub>n</sub>(ℚ<sub>p</sub>)), the Hecke algebra H(G) = C<sub>c</sub><sup>∞</sup>(G) is the convolution algebra of locally constant, compactly supported complex functions, equipped with idempotents e<sub>K</sub> for compact open subgroups K.

**Problem.** Smooth representations of a reductive p-adic group G correspond bijectively to nondegenerate (idempotent-exhausted) algebraic modules over the Hecke algebra H(G), eliminating all analytic topology from the representation category.

**How the definition helps.** Because every compact open subgroup K gives a finite-sum averaging idempotent e<sub>K</sub> ∈ H(G), smoothness (every vector fixed by some K) translates identically into V = H(G)·V (our own). Thus harmonic analysis on p-adic Lie groups becomes exact module theory over the union of finite-level Hecke algebras e<sub>K</sub> H(G) e<sub>K</sub> (our own).

**Wikipedia:** [Hecke algebra of a pair](https://en.wikipedia.org/wiki/Hecke_algebra_of_a_pair). It says: “In mathematics, the Hecke algebra of a pair (G, K) of locally compact or reductive Lie groups is an algebra of measures under convolution.”

**Sources:**

- I. N. Bernstein and A. V. Zelevinsky, Representations of the group GL(n, F) where F is a non-Archimedean local field, Russian Math. Surveys 31 (1976), 1–68
- C. J. Bushnell and G. Henniart, The Local Langlands Conjecture for GL(2), Springer (2006)

### L-packets pair the two discrete series of SL₂(ℝ) of each weight

**Remember:** Grouping irreducible reps that share one Langlands parameter resolves L-indistinguishability into finite packets.

*Makes the theorem clean to state or prove.* Rank \#11390. MSC 22E45 (Representations of Lie and linear algebraic groups over real fields: analytic methods), 22E50, 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** An L-packet is the set of irreducible representations of a reductive group over a local field that have the same Langlands parameter. Each member of a packet is itself a representation. The elementary analogy is a set of matrices that share one invariant, such as the characteristic polynomial: the invariant does not tell the members apart. This is only an analogy. For GLₙ every packet has one member.

**Problem.** Langlands proved that the irreducible admissible representations of a real reductive group fall into finite L-packets, one for each parameter. For SL₂(ℝ) and each integer k ≥ 2, the holomorphic and the antiholomorphic discrete series representations of weight k form one L-packet with two members.

**How the definition helps.** The statement needs the packet, because the parameter cannot separate the two representations. Conjugation by the matrix diag(1, −1), which has determinant −1 and so is not in SL₂(ℝ), swaps the two (our own). They are the two halves of one irreducible representation of the larger group of real 2 by 2 matrices with determinant ±1, and so they get the same parameter (our own). The centralizer of this parameter in the dual group PGL₂(ℂ) has two components, which matches the two members (our own). The work is the Langlands classification for real groups.

**Wikipedia:** [L-packet](https://en.wikipedia.org/wiki/L-packet). It says: “the discrete series representations of SL₂(R) are grouped into L-packets with two elements”

**Sources:**

- [R. P. Langlands, On the classification of irreducible representations of real algebraic groups, in Representation Theory and Harmonic Analysis on Semisimple Lie Groups, Math. Surveys Monogr. 31 (1989), 101–170](https://doi.org/10.1090/surv/031/03)
- [J.-P. Labesse and R. P. Langlands, L-indistinguishability for SL(2), Canad. J. Math. 31 (1979), 726–785](https://doi.org/10.4153/CJM-1979-070-3)

### Decreasing exponents select unique Langlands quotients

**Remember:** Ordering tempered block twists by s₁ &gt; ⋯ &gt; sᵣ gives each standard module a unique irreducible Langlands quotient.

*Rules out counterexamples.* Rank \#11706. MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 11F70. arXiv math.RT, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** A standard module for GLₙ over a p-adic field is a representation induced from an upper block triangular subgroup by normalized parabolic induction. The inducing data are irreducible tempered complex representations σ₁,…,σᵣ of the diagonal blocks, where tempered is a growth bound that we omit. Each σᵢ is twisted by \|det\| raised to a real exponent sᵢ, with s₁ &gt; ⋯ &gt; sᵣ.

**Problem.** Each standard module has a unique irreducible quotient. Every irreducible smooth complex representation of GLₙ, one where every vector has an open stabilizer, occurs this way with ordered data unique up to isomorphism.

**How the definition helps.** The order of the exponents decides which irreducible piece is the quotient (our own). For two trivial one-dimensional blocks with exponents ½ and −½, this order gives the trivial representation, while the reverse order gives the Steinberg representation (our own). The Langlands classification proves existence and uniqueness for the ordered data.

**Paper or page:** [The local Langlands conjecture](https://arxiv.org/abs/2510.00632v1). It says: “admits a unique irreducible quotient J(P,σ,ν).”

**Sources:** none listed.

### The Iwahori subgroup has two orbits on ℙ¹(ℚₚ), seeing the Steinberg rep

**Remember:** Matrices in GL₂(ℤₚ) upper-triangular mod p have two orbits on ℙ¹(ℚₚ), giving a 1D fixed line in the Steinberg rep.

*True by definition. Confidence: medium.* Rank \#11749. MSC 22E50 (Representations of Lie and linear algebraic groups over local fields), 20G25, 20C08. arXiv math.RT, math.NT. Level 4: research. Mechanism: Localize or Stratify in Stages.

**Definition.** In GLₙ(ℚₚ), the standard Iwahori subgroup I is the set of matrices in GLₙ(ℤₚ) that are upper triangular modulo p. A parahoric subgroup of GLₙ(ℚₚ) is a conjugate of the inverse image in GLₙ(ℤₚ) of a group of block upper triangular matrices in GLₙ(𝔽ₚ). Write K for GLₙ(ℤₚ), the largest one. For a general reductive group the parahoric subgroups come from the facets of its Bruhat–Tits building.

**Problem.** Let GL₂(ℚₚ) act on the locally constant complex functions on the projective line ℙ¹(ℚₚ). The Steinberg representation is this space modulo the constant functions. It has no nonzero vector fixed by K, and its vectors fixed by I form a line.

**How the definition helps.** The definition makes this an orbit count (our own account). K acts transitively on ℙ¹(ℚₚ), so the K-fixed functions are constant. I is the stabiliser in K of the point (1 : 0) modulo p and has two orbits: the points that reduce to (1 : 0) and the rest. So the I-fixed functions form a plane. Taking vectors fixed by a compact open subgroup is exact, so the quotient has an I-fixed line and no K-fixed vector. The general theorems carry the work. Iwahori and Matsumoto showed that a Chevalley group over a p-adic field is the disjoint union of the double cosets IwI, with w in its affine Weyl group. Borel showed that an irreducible admissible representation has a nonzero I-fixed vector exactly when it is a subquotient of a principal series induced from an unramified character.

**Wikipedia:** [Iwahori subgroup](https://en.wikipedia.org/wiki/Iwahori_subgroup). It says: “Roughly speaking, an Iwahori subgroup of an algebraic group G(K), for a local field K with integers O and residue field k, is the inverse image in G(O) of a Borel subgroup of G(k).”

**Sources:**

- [N. Iwahori and H. Matsumoto, On some Bruhat decomposition and the structure of the Hecke rings of p-adic Chevalley groups, Publ. Math. IHÉS 25 (1965), 5–48](https://doi.org/10.1007/BF02684396)
- [A. Borel, Admissible representations of a semi-simple group over a local field with vectors fixed under an Iwahori subgroup, Invent. Math. 35 (1976), 233–259](https://doi.org/10.1007/BF01390139)

### Locally smooth cochains let Lie group cohomology see all central extensions

**Remember:** Allowing cochains smooth only on open covers lets H²(G, A) see nontrivial principal bundles like SU(2) → SO(3).

*Makes the theorem clean to state or prove.* Rank \#12297. MSC 22E41 (Continuous cohomology of Lie groups), 20J06. arXiv math.GR, math.AT. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let A be an abelian Lie group with trivial action of a Lie group G. Smooth Lie group cohomology Hⁿ(G,A) uses cochains that are smooth only locally, on the sets of open covers of the powers Gᵖ. In technical terms, it is the sheaf hypercohomology of the simplicial manifold with pieces Gᵖ, with coefficients in smooth A-valued functions.

**Problem.** The group H²(G, A) classifies all central extensions A → Ĝ → G that are locally trivial principal A-bundles. For discrete A, Hⁿ(G, A) equals the cohomology of the classifying space BG.

**How the definition helps.** Locally smooth cochains let one degree-two cocycle record both the bundle’s transition functions and the local multiplication law, so nontrivial bundles are allowed (our own). Globally smooth cochains miss the double cover SU(2) → SO(3), which has no global smooth section. For discrete A the sheaves are locally constant, and a comparison theorem identifies the result with Hⁿ(BG,A) (our own).

**nLab:** [Lie group cohomology](https://ncatlab.org/nlab/show/Lie+group+cohomology), [group cohomology](https://ncatlab.org/nlab/show/group+cohomology), [group extension](https://ncatlab.org/nlab/show/group+extension). It says: “But this does \*\*not\*\* in general give the right answer for structured groups”

**Sources:**

- [Jean-Luc Brylinski, Differentiable Cohomology of Gauge Groups (2000), arXiv:math/0011069](https://arxiv.org/abs/math/0011069)
- [Christopher Schommer-Pries, Central extensions of smooth 2-groups and a finite-dimensional string 2-group, Geom. Topol. 15 (2011), arXiv:0911.2483](https://arxiv.org/abs/0911.2483)

### Fusion over two moving points makes spherical convolution commutative

**Remember:** Extending sheaves across two distinct points of a curve and colliding them makes swapping points prove commutativity.

*True by definition.* Rank \#12319. MSC 22E57 (Geometric Langlands program: representation-theoretic aspects), 14D24, 14M15. arXiv math.RT, math.AG. Level 4: research. Mechanism: Lift to Enriched Space.

**Definition.** Let Gr = G(𝒦)/G(𝒪) be the affine Grassmannian, with 𝒪 = ℂ\[\[t\]\] and 𝒦 = ℂ((t)). Over two points x, y of a curve, the Beilinson–Drinfeld Grassmannian has fibre Gr × Gr when x ≠ y and Gr when x = y. The fusion product of two perverse sheaves on Gr extends their external product from the locus x ≠ y and restricts it to the diagonal.

**Problem.** G(𝒪)-equivariant perverse sheaves on Gr, with convolution as product, form a symmetric monoidal category with the commutativity constraint from fusion. After a sign change in this constraint, it is equivalent to representations of the Langlands dual group.

**How the definition helps.** Swapping the two points is an automorphism of X × X that lifts to the Beilinson–Drinfeld Grassmannian. It exchanges A ⊠ B with B ⊠ A, so the fusion product is commutative by construction (our own summary). Convolution on Gr alone shows no such swap. The work moves into the theorem of Mirković and Vilonen that fusion agrees with convolution.

**nLab:** [geometric Satake equivalence](https://ncatlab.org/nlab/show/geometric+Satake+equivalence). It says: “The construction of the correct commutativity constraint on the left hand side of this equivalence is subtle--we warn that this is an additional data and not merely a property of the monoidal structure.”

**Sources:**

- [Ivan Mirković, Kari Vilonen, Geometric Langlands duality and representations of algebraic groups over commutative rings, Annals of Mathematics 166 (2007)](https://doi.org/10.4007/annals.2007.166.95)

### The compact dual embeds its cohomology into every compact quotient

**Remember:** Replacing 𝔭 by i𝔭 gives a compact dual X<sub>u</sub> with identical invariant forms, injecting H\*(X<sub>u</sub>) into every H\*(Γ∖X).

*True by definition. Confidence: medium.* Rank \#12745. MSC 22E40 (Discrete subgroups of Lie groups), 11F75, 22E46. arXiv math.RT, math.DG. Level 4: research. Mechanism: Test Against Probes.

**Definition.** Let G be a connected semisimple Lie group with finite centre, K a maximal compact subgroup, and X = G/K its symmetric space. Write the Lie algebra as 𝔤 = 𝔨 ⊕ 𝔭, where 𝔨 is the Lie algebra of K and 𝔭 is its orthogonal complement for the Killing form. The compact dual X<sub>u</sub> is the compact symmetric space G<sub>u</sub>/K, where G<sub>u</sub> is a compact group with Lie algebra 𝔨 ⊕ i𝔭. For the hyperbolic plane SL₂(ℝ)/SO(2), the compact dual is the sphere S² = SU(2)/SO(2). Matsushima's formula, for a discrete torsion-free subgroup Γ with Γ\\G compact, writes H<sup>i</sup>(Γ\\X; ℂ) as the direct sum over the irreducible unitary representations π of G of m(π) copies of the relative Lie algebra cohomology H<sup>i</sup>(𝔤, K; π), where m(π) is the multiplicity of π in L²(Γ\\G).

**Problem.** Let Γ be a discrete torsion-free subgroup of G such that Γ\\G is compact. Then the G-invariant differential forms on X give an injective map from H<sup>i</sup>(X<sub>u</sub>; ℂ) to H<sup>i</sup>(Γ\\X; ℂ), so the Betti numbers satisfy b<sub>i</sub>(Γ\\X) ≥ b<sub>i</sub>(X<sub>u</sub>). For a compact Riemann surface of genus g ≥ 2, the compact dual S² gives the classes in degrees 0 and 2. The other 2g dimensions of H¹ come from the two discrete series representations of weight 2, each with multiplicity g.

**How the definition helps.** By definition X and X<sub>u</sub> share K and 𝔭, so they have the same invariant forms: the K-invariant alternating forms on 𝔭 (our own). On X<sub>u</sub> these forms compute H<sup>\*</sup>(X<sub>u</sub>; ℂ), by a theorem of Cartan. On X they are closed, and they pass to Γ\\X. In Matsushima's formula they are the summand of the trivial representation: the constant functions lie in L²(Γ\\G) because Γ\\G is compact, they have multiplicity one, and for the trivial representation the relative complex is the space of these forms with differential zero (our own). A direct summand injects, so H<sup>\*</sup>(X<sub>u</sub>; ℂ) injects (our own). The injection also follows from Hodge theory, since invariant forms are harmonic on the compact manifold Γ\\X (our own). The work is Matsushima's formula, which decomposes the harmonic forms on Γ\\X by the decomposition of L²(Γ\\G). The genus count checks it: the multiplicity of each discrete series of weight 2 is the dimension g of the space of holomorphic differentials (our own).

**Wikipedia:** [Matsushima's formula](https://en.wikipedia.org/wiki/Matsushima%27s_formula). It says: “Matsushima's formula, introduced by Matsushima (1967), is a formula for the Betti numbers of a quotient of a symmetric space G/H by a discrete group, in terms of unitary representations of the group G.”

**Paper or page:** [Non-vanishing cohomology classes in uniform lattices of SO(n,ℍ) and automorphic representations](https://arxiv.org/abs/1610.01368). It says: “the Matsushima homomorphism H\*(X<sub>u</sub>; ℂ)→H\*(X<sub>Γ</sub>;ℂ), where X<sub>u</sub>=SO(2n)/U(n) is the compact dual of X”

**Sources:**

- [Y. Matsushima, A formula for the Betti numbers of compact locally symmetric Riemannian manifolds, Journal of Differential Geometry 1 (1967) 99–109](https://doi.org/10.4310/jdg/1214427883)

### Normalized parabolic induction preserves smooth duals

**Remember:** Twisting parabolic induction by the modular square root δ<sub>B</sub><sup>1/2</sup> makes dualizing commute cleanly with induction.

*Makes the theorem clean to state or prove.* Rank \#12869. MSC 22E50 (Representations of Lie and linear algebraic groups over local fields). arXiv math.RT. Level 4: research. Mechanism: Compensate with Signs or Baselines.

**Definition.** Let B be the upper triangular subgroup of G = SL₂(F), for a nonarchimedean local field F. Normalized induction from a character χ of the diagonal subgroup is the space of locally constant f: G → ℂ with f(bg) = \|a\|χ(diag(a,a⁻¹))f(g). Here a is the first diagonal entry of b in B, and G acts by right translation.

**Problem.** For a character χ with open kernel, the smooth dual of normalized induction from χ is normalized induction from χ⁻¹. The smooth dual consists of linear functionals with open stabilizer.

**How the definition helps.** The factor \|a\| is the square root of the modular character \|a\|² of B. So the product of a function for χ and a function for χ⁻¹ picks up exactly \|a\|² (our own explanation). That is the factor that makes its integral over a maximal compact subgroup a G-invariant pairing (our own explanation). Identifying every smooth functional through this pairing takes a separate duality theorem.

**Wikipedia:** [Induced representation](https://en.wikipedia.org/wiki/Induced_representation). It says: “With the addition of the normalizing factors this induction functor takes unitary representations to unitary representations.”

**Paper or page:** [Representations of SL₂(F)](https://arxiv.org/abs/2404.11188). It says: “The smooth dual of iᴳ′₍B′₎(χ) is iᴳ′₍B′₎(χ⁻¹).”

**Sources:** none listed.

### The p-adic orbital integral of the integer-matrix function counts lattices

**Remember:** Integrating 1<sub>K</sub>(g⁻¹Ag) over centralizer cosets counts A-stable lattices g·ℤₚⁿ directly without coordinate integration.

*True by definition. Confidence: medium.* Rank \#12978. MSC 22E35 (Analysis on p-adic Lie groups), 11F72, 22E50. arXiv math.RT, math.NT. Level 4: research. Mechanism: Quotient Out Redundancy.

**Definition.** Let G be a group of invertible matrices, A an element of G and G<sub>A</sub> the centralizer of A. The orbital integral of a test function f at A is the integral of f(g⁻¹Ag) over the cosets G<sub>A</sub>·g, with an invariant measure. The matrix g⁻¹Ag is the same linear map written in the basis formed by the columns of g, so the integral adds up f over the ways to write A in different bases. For a finite group it is the sum of f over the conjugates of A. It is an average in the strict sense only when the set of conjugates has finite measure.

**Problem.** Let G = GLₙ(ℚₚ), give K = GLₙ(ℤₚ) measure 1, and let f be the characteristic function of K. Let A in G be diagonalizable over an algebraic closure of ℚₚ, with distinct eigenvalues. Then the orbital integral of f at A is a count of the lattices L in ℚₚⁿ with AL = L: one term for each orbit of G<sub>A</sub> on these lattices, equal to 1 divided by the measure of the subgroup of G<sub>A</sub> that fixes L.

**How the definition helps.** The definition turns the integral into a count in one step. The matrix g⁻¹Ag lies in K exactly when A maps the lattice g·ℤₚⁿ onto itself, because g⁻¹Ag is A written in a basis of this lattice (our own). The cosets gK correspond to the lattices, so the integral becomes a sum over lattices (our own). For A = diag(a, b) with a, b and a − b units of ℤₚ, each such lattice is the sum of a lattice in each coordinate line, the invertible diagonal matrices carry any one of them to any other, and the orbital integral is 1 when the diagonal matrices in K have measure 1 (our own). The usual route writes g in coordinates, for example by the Iwasawa decomposition, and integrates, which is much longer (our own).

**Wikipedia:** [Selberg trace formula](https://en.wikipedia.org/wiki/Selberg_trace_formula). It says: “The terms ∫<sub>Gᵞ∖G</sub> φ(x⁻¹γx) dx are orbital integrals.”

**Sources:** none listed.
